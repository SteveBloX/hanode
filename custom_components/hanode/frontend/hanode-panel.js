var UC = Object.defineProperty;
var ay = (e) => {
  throw TypeError(e);
};
var YC = (e, t, r) => t in e ? UC(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var lc = (e, t, r) => YC(e, typeof t != "symbol" ? t + "" : t, r), ly = (e, t, r) => t.has(e) || ay("Cannot " + r);
var jt = (e, t, r) => (ly(e, t, "read from private field"), r ? r.call(e) : t.get(e)), cy = (e, t, r) => t.has(e) ? ay("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Wf = (e, t, r, i) => (ly(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function GC(e, t) {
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
function kx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Uf = { exports: {} }, oa = {}, Yf = { exports: {} }, Oe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uy;
function XC() {
  if (uy) return Oe;
  uy = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), h = Symbol.iterator;
  function g(j) {
    return j === null || typeof j != "object" ? null : (j = h && j[h] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, _ = {};
  function S(j, z, ee) {
    this.props = j, this.context = z, this.refs = _, this.updater = ee || w;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(j, z) {
    if (typeof j != "object" && typeof j != "function" && j != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, j, z, "setState");
  }, S.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function C() {
  }
  C.prototype = S.prototype;
  function M(j, z, ee) {
    this.props = j, this.context = z, this.refs = _, this.updater = ee || w;
  }
  var E = M.prototype = new C();
  E.constructor = M, b(E, S.prototype), E.isPureReactComponent = !0;
  var N = Array.isArray, D = Object.prototype.hasOwnProperty, R = { current: null }, A = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(j, z, ee) {
    var re, J = {}, Z = null, se = null;
    if (z != null) for (re in z.ref !== void 0 && (se = z.ref), z.key !== void 0 && (Z = "" + z.key), z) D.call(z, re) && !A.hasOwnProperty(re) && (J[re] = z[re]);
    var K = arguments.length - 2;
    if (K === 1) J.children = ee;
    else if (1 < K) {
      for (var oe = Array(K), ae = 0; ae < K; ae++) oe[ae] = arguments[ae + 2];
      J.children = oe;
    }
    if (j && j.defaultProps) for (re in K = j.defaultProps, K) J[re] === void 0 && (J[re] = K[re]);
    return { $$typeof: e, type: j, key: Z, ref: se, props: J, _owner: R.current };
  }
  function B(j, z) {
    return { $$typeof: e, type: j.type, key: z, ref: j.ref, props: j.props, _owner: j._owner };
  }
  function Q(j) {
    return typeof j == "object" && j !== null && j.$$typeof === e;
  }
  function G(j) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(ee) {
      return z[ee];
    });
  }
  var q = /\/+/g;
  function U(j, z) {
    return typeof j == "object" && j !== null && j.key != null ? G("" + j.key) : z.toString(36);
  }
  function I(j, z, ee, re, J) {
    var Z = typeof j;
    (Z === "undefined" || Z === "boolean") && (j = null);
    var se = !1;
    if (j === null) se = !0;
    else switch (Z) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (j.$$typeof) {
          case e:
          case t:
            se = !0;
        }
    }
    if (se) return se = j, J = J(se), j = re === "" ? "." + U(se, 0) : re, N(J) ? (ee = "", j != null && (ee = j.replace(q, "$&/") + "/"), I(J, z, ee, "", function(ae) {
      return ae;
    })) : J != null && (Q(J) && (J = B(J, ee + (!J.key || se && se.key === J.key ? "" : ("" + J.key).replace(q, "$&/") + "/") + j)), z.push(J)), 1;
    if (se = 0, re = re === "" ? "." : re + ":", N(j)) for (var K = 0; K < j.length; K++) {
      Z = j[K];
      var oe = re + U(Z, K);
      se += I(Z, z, ee, oe, J);
    }
    else if (oe = g(j), typeof oe == "function") for (j = oe.call(j), K = 0; !(Z = j.next()).done; ) Z = Z.value, oe = re + U(Z, K++), se += I(Z, z, ee, oe, J);
    else if (Z === "object") throw z = String(j), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function W(j, z, ee) {
    if (j == null) return j;
    var re = [], J = 0;
    return I(j, re, "", "", function(Z) {
      return z.call(ee, Z, J++);
    }), re;
  }
  function $(j) {
    if (j._status === -1) {
      var z = j._result;
      z = z(), z.then(function(ee) {
        (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ee);
      }, function(ee) {
        (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ee);
      }), j._status === -1 && (j._status = 0, j._result = z);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var H = { current: null }, L = { transition: null }, F = { ReactCurrentDispatcher: H, ReactCurrentBatchConfig: L, ReactCurrentOwner: R };
  function T() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: W, forEach: function(j, z, ee) {
    W(j, function() {
      z.apply(this, arguments);
    }, ee);
  }, count: function(j) {
    var z = 0;
    return W(j, function() {
      z++;
    }), z;
  }, toArray: function(j) {
    return W(j, function(z) {
      return z;
    }) || [];
  }, only: function(j) {
    if (!Q(j)) throw Error("React.Children.only expected to receive a single React element child.");
    return j;
  } }, Oe.Component = S, Oe.Fragment = r, Oe.Profiler = s, Oe.PureComponent = M, Oe.StrictMode = i, Oe.Suspense = p, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, Oe.act = T, Oe.cloneElement = function(j, z, ee) {
    if (j == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + j + ".");
    var re = b({}, j.props), J = j.key, Z = j.ref, se = j._owner;
    if (z != null) {
      if (z.ref !== void 0 && (Z = z.ref, se = R.current), z.key !== void 0 && (J = "" + z.key), j.type && j.type.defaultProps) var K = j.type.defaultProps;
      for (oe in z) D.call(z, oe) && !A.hasOwnProperty(oe) && (re[oe] = z[oe] === void 0 && K !== void 0 ? K[oe] : z[oe]);
    }
    var oe = arguments.length - 2;
    if (oe === 1) re.children = ee;
    else if (1 < oe) {
      K = Array(oe);
      for (var ae = 0; ae < oe; ae++) K[ae] = arguments[ae + 2];
      re.children = K;
    }
    return { $$typeof: e, type: j.type, key: J, ref: Z, props: re, _owner: se };
  }, Oe.createContext = function(j) {
    return j = { $$typeof: c, _currentValue: j, _currentValue2: j, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, j.Provider = { $$typeof: a, _context: j }, j.Consumer = j;
  }, Oe.createElement = O, Oe.createFactory = function(j) {
    var z = O.bind(null, j);
    return z.type = j, z;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(j) {
    return { $$typeof: u, render: j };
  }, Oe.isValidElement = Q, Oe.lazy = function(j) {
    return { $$typeof: m, _payload: { _status: -1, _result: j }, _init: $ };
  }, Oe.memo = function(j, z) {
    return { $$typeof: f, type: j, compare: z === void 0 ? null : z };
  }, Oe.startTransition = function(j) {
    var z = L.transition;
    L.transition = {};
    try {
      j();
    } finally {
      L.transition = z;
    }
  }, Oe.unstable_act = T, Oe.useCallback = function(j, z) {
    return H.current.useCallback(j, z);
  }, Oe.useContext = function(j) {
    return H.current.useContext(j);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(j) {
    return H.current.useDeferredValue(j);
  }, Oe.useEffect = function(j, z) {
    return H.current.useEffect(j, z);
  }, Oe.useId = function() {
    return H.current.useId();
  }, Oe.useImperativeHandle = function(j, z, ee) {
    return H.current.useImperativeHandle(j, z, ee);
  }, Oe.useInsertionEffect = function(j, z) {
    return H.current.useInsertionEffect(j, z);
  }, Oe.useLayoutEffect = function(j, z) {
    return H.current.useLayoutEffect(j, z);
  }, Oe.useMemo = function(j, z) {
    return H.current.useMemo(j, z);
  }, Oe.useReducer = function(j, z, ee) {
    return H.current.useReducer(j, z, ee);
  }, Oe.useRef = function(j) {
    return H.current.useRef(j);
  }, Oe.useState = function(j) {
    return H.current.useState(j);
  }, Oe.useSyncExternalStore = function(j, z, ee) {
    return H.current.useSyncExternalStore(j, z, ee);
  }, Oe.useTransition = function() {
    return H.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var dy;
function Ra() {
  return dy || (dy = 1, Yf.exports = XC()), Yf.exports;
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
var fy;
function KC() {
  if (fy) return oa;
  fy = 1;
  var e = Ra(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, p, f) {
    var m, h = {}, g = null, w = null;
    f !== void 0 && (g = "" + f), p.key !== void 0 && (g = "" + p.key), p.ref !== void 0 && (w = p.ref);
    for (m in p) i.call(p, m) && !a.hasOwnProperty(m) && (h[m] = p[m]);
    if (u && u.defaultProps) for (m in p = u.defaultProps, p) h[m] === void 0 && (h[m] = p[m]);
    return { $$typeof: t, type: u, key: g, ref: w, props: h, _owner: s.current };
  }
  return oa.Fragment = r, oa.jsx = c, oa.jsxs = c, oa;
}
var py;
function qC() {
  return py || (py = 1, Uf.exports = KC()), Uf.exports;
}
var v = qC();
const QC = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var cc = {}, Gf = { exports: {} }, qt = {}, Xf = { exports: {} }, Kf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hy;
function ZC() {
  return hy || (hy = 1, (function(e) {
    function t(L, F) {
      var T = L.length;
      L.push(F);
      e: for (; 0 < T; ) {
        var j = T - 1 >>> 1, z = L[j];
        if (0 < s(z, F)) L[j] = F, L[T] = z, T = j;
        else break e;
      }
    }
    function r(L) {
      return L.length === 0 ? null : L[0];
    }
    function i(L) {
      if (L.length === 0) return null;
      var F = L[0], T = L.pop();
      if (T !== F) {
        L[0] = T;
        e: for (var j = 0, z = L.length, ee = z >>> 1; j < ee; ) {
          var re = 2 * (j + 1) - 1, J = L[re], Z = re + 1, se = L[Z];
          if (0 > s(J, T)) Z < z && 0 > s(se, J) ? (L[j] = se, L[Z] = T, j = Z) : (L[j] = J, L[re] = T, j = re);
          else if (Z < z && 0 > s(se, T)) L[j] = se, L[Z] = T, j = Z;
          else break e;
        }
      }
      return F;
    }
    function s(L, F) {
      var T = L.sortIndex - F.sortIndex;
      return T !== 0 ? T : L.id - F.id;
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
    var p = [], f = [], m = 1, h = null, g = 3, w = !1, b = !1, _ = !1, S = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, M = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(L) {
      for (var F = r(f); F !== null; ) {
        if (F.callback === null) i(f);
        else if (F.startTime <= L) i(f), F.sortIndex = F.expirationTime, t(p, F);
        else break;
        F = r(f);
      }
    }
    function N(L) {
      if (_ = !1, E(L), !b) if (r(p) !== null) b = !0, $(D);
      else {
        var F = r(f);
        F !== null && H(N, F.startTime - L);
      }
    }
    function D(L, F) {
      b = !1, _ && (_ = !1, C(O), O = -1), w = !0;
      var T = g;
      try {
        for (E(F), h = r(p); h !== null && (!(h.expirationTime > F) || L && !G()); ) {
          var j = h.callback;
          if (typeof j == "function") {
            h.callback = null, g = h.priorityLevel;
            var z = j(h.expirationTime <= F);
            F = e.unstable_now(), typeof z == "function" ? h.callback = z : h === r(p) && i(p), E(F);
          } else i(p);
          h = r(p);
        }
        if (h !== null) var ee = !0;
        else {
          var re = r(f);
          re !== null && H(N, re.startTime - F), ee = !1;
        }
        return ee;
      } finally {
        h = null, g = T, w = !1;
      }
    }
    var R = !1, A = null, O = -1, B = 5, Q = -1;
    function G() {
      return !(e.unstable_now() - Q < B);
    }
    function q() {
      if (A !== null) {
        var L = e.unstable_now();
        Q = L;
        var F = !0;
        try {
          F = A(!0, L);
        } finally {
          F ? U() : (R = !1, A = null);
        }
      } else R = !1;
    }
    var U;
    if (typeof M == "function") U = function() {
      M(q);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), W = I.port2;
      I.port1.onmessage = q, U = function() {
        W.postMessage(null);
      };
    } else U = function() {
      S(q, 0);
    };
    function $(L) {
      A = L, R || (R = !0, U());
    }
    function H(L, F) {
      O = S(function() {
        L(e.unstable_now());
      }, F);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, e.unstable_continueExecution = function() {
      b || w || (b = !0, $(D));
    }, e.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < L ? Math.floor(1e3 / L) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(L) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = g;
      }
      var T = g;
      g = F;
      try {
        return L();
      } finally {
        g = T;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(L, F) {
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
      var T = g;
      g = L;
      try {
        return F();
      } finally {
        g = T;
      }
    }, e.unstable_scheduleCallback = function(L, F, T) {
      var j = e.unstable_now();
      switch (typeof T == "object" && T !== null ? (T = T.delay, T = typeof T == "number" && 0 < T ? j + T : j) : T = j, L) {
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
      return z = T + z, L = { id: m++, callback: F, priorityLevel: L, startTime: T, expirationTime: z, sortIndex: -1 }, T > j ? (L.sortIndex = T, t(f, L), r(p) === null && L === r(f) && (_ ? (C(O), O = -1) : _ = !0, H(N, T - j))) : (L.sortIndex = z, t(p, L), b || w || (b = !0, $(D))), L;
    }, e.unstable_shouldYield = G, e.unstable_wrapCallback = function(L) {
      var F = g;
      return function() {
        var T = g;
        g = F;
        try {
          return L.apply(this, arguments);
        } finally {
          g = T;
        }
      };
    };
  })(Kf)), Kf;
}
var my;
function JC() {
  return my || (my = 1, Xf.exports = ZC()), Xf.exports;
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
var gy;
function eE() {
  if (gy) return qt;
  gy = 1;
  var e = Ra(), t = JC();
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
  function b(n, o, l, d) {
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
  function _(n, o, l, d, y, k, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = y, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = k, this.removeEmptyString = P;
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
  function M(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var o = n.replace(
      C,
      M
    );
    S[o] = new _(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, M);
    S[o] = new _(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, M);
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
  var N = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), R = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), Q = Symbol.for("react.provider"), G = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), U = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), H = Symbol.for("react.offscreen"), L = Symbol.iterator;
  function F(n) {
    return n === null || typeof n != "object" ? null : (n = L && n[L] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var T = Object.assign, j;
  function z(n) {
    if (j === void 0) try {
      throw Error();
    } catch (l) {
      var o = l.stack.trim().match(/\n( *(at )?)/);
      j = o && o[1] || "";
    }
    return `
` + j + n;
  }
  var ee = !1;
  function re(n, o) {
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
`), k = d.stack.split(`
`), P = y.length - 1, V = k.length - 1; 1 <= P && 0 <= V && y[P] !== k[V]; ) V--;
        for (; 1 <= P && 0 <= V; P--, V--) if (y[P] !== k[V]) {
          if (P !== 1 || V !== 1)
            do
              if (P--, V--, 0 > V || y[P] !== k[V]) {
                var Y = `
` + y[P].replace(" at new ", " at ");
                return n.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", n.displayName)), Y;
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
        return n = re(n.type, !1), n;
      case 11:
        return n = re(n.type.render, !1), n;
      case 1:
        return n = re(n.type, !0), n;
      default:
        return "";
    }
  }
  function Z(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case A:
        return "Fragment";
      case R:
        return "Portal";
      case B:
        return "Profiler";
      case O:
        return "StrictMode";
      case U:
        return "Suspense";
      case I:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case G:
        return (n.displayName || "Context") + ".Consumer";
      case Q:
        return (n._context.displayName || "Context") + ".Provider";
      case q:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case W:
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
  function oe(n) {
    var o = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function ae(n) {
    var o = oe(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var y = l.get, k = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return y.call(this);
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
  function ge(n) {
    n._valueTracker || (n._valueTracker = ae(n));
  }
  function me(n) {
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
  function fe(n, o) {
    var l = o.checked;
    return T({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function xe(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = K(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Te(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Re(n, o) {
    Te(n, o);
    var l = K(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? _t(n, o.type, l) : o.hasOwnProperty("defaultValue") && _t(n, o.type, K(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function tt(n, o, l) {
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
  var dt = Array.isArray;
  function st(n, o, l, d) {
    if (n = n.options, o) {
      o = {};
      for (var y = 0; y < l.length; y++) o["$" + l[y]] = !0;
      for (l = 0; l < n.length; l++) y = o.hasOwnProperty("$" + n[l].value), n[l].selected !== y && (n[l].selected = y), y && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + K(l), o = null, y = 0; y < n.length; y++) {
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
    return T({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function Zt(n, o) {
    var l = o.value;
    if (l == null) {
      if (l = o.children, o = o.defaultValue, l != null) {
        if (o != null) throw Error(r(92));
        if (dt(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        o = l;
      }
      o == null && (o = ""), l = o;
    }
    n._wrapperState = { initialValue: K(l) };
  }
  function Dt(n, o) {
    var l = K(o.value), d = K(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function ft(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function Ht(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function At(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Ht(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var le, ve = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, y) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, y);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (le = le || document.createElement("div"), le.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = le.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function Ee(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var Ae = {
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
  }, He = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ae).forEach(function(n) {
    He.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), Ae[o] = Ae[n];
    });
  });
  function Ye(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || Ae.hasOwnProperty(n) && Ae[n] ? ("" + o).trim() : o + "px";
  }
  function Bn(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, y = Ye(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, y) : n[l] = y;
    }
  }
  var Sn = T({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Jt(n, o) {
    if (o) {
      if (Sn[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function fn(n, o) {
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
  var Cn = null;
  function Pt(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var pn = null, En = null, pt = null;
  function li(n) {
    if (n = Bs(n)) {
      if (typeof pn != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = _l(o), pn(n.stateNode, n.type, o));
    }
  }
  function Xa(n) {
    En ? pt ? pt.push(n) : pt = [n] : En = n;
  }
  function Ka() {
    if (En) {
      var n = En, o = pt;
      if (pt = En = null, li(n), o) for (n = 0; n < o.length; n++) li(o[n]);
    }
  }
  function qa(n, o) {
    return n(o);
  }
  function Qa() {
  }
  var ws = !1;
  function Za(n, o, l) {
    if (ws) return n(o, l);
    ws = !0;
    try {
      return qa(n, o, l);
    } finally {
      ws = !1, (En !== null || pt !== null) && (Qa(), Ka());
    }
  }
  function yo(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = _l(l);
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
  var bs = !1;
  if (u) try {
    var vo = {};
    Object.defineProperty(vo, "passive", { get: function() {
      bs = !0;
    } }), window.addEventListener("test", vo, vo), window.removeEventListener("test", vo, vo);
  } catch {
    bs = !1;
  }
  function Ju(n, o, l, d, y, k, P, V, Y) {
    var ie = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ie);
    } catch (de) {
      this.onError(de);
    }
  }
  var xo = !1, ci = null, ui = !1, ks = null, ed = { onError: function(n) {
    xo = !0, ci = n;
  } };
  function td(n, o, l, d, y, k, P, V, Y) {
    xo = !1, ci = null, Ju.apply(ed, arguments);
  }
  function nd(n, o, l, d, y, k, P, V, Y) {
    if (td.apply(this, arguments), xo) {
      if (xo) {
        var ie = ci;
        xo = !1, ci = null;
      } else throw Error(r(198));
      ui || (ui = !0, ks = ie);
    }
  }
  function Wn(n) {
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
  function _s(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Ss(n) {
    if (Wn(n) !== n) throw Error(r(188));
  }
  function rd(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Wn(n), o === null) throw Error(r(188));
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
          if (k === l) return Ss(y), n;
          if (k === d) return Ss(y), o;
          k = k.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = y, d = k;
      else {
        for (var P = !1, V = y.child; V; ) {
          if (V === l) {
            P = !0, l = y, d = k;
            break;
          }
          if (V === d) {
            P = !0, d = y, l = k;
            break;
          }
          V = V.sibling;
        }
        if (!P) {
          for (V = k.child; V; ) {
            if (V === l) {
              P = !0, l = k, d = y;
              break;
            }
            if (V === d) {
              P = !0, d = k, l = y;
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
  function Ja(n) {
    return n = rd(n), n !== null ? el(n) : null;
  }
  function el(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = el(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var tl = t.unstable_scheduleCallback, nl = t.unstable_cancelCallback, od = t.unstable_shouldYield, rl = t.unstable_requestPaint, nt = t.unstable_now, id = t.unstable_getCurrentPriorityLevel, Cs = t.unstable_ImmediatePriority, ol = t.unstable_UserBlockingPriority, di = t.unstable_NormalPriority, sd = t.unstable_LowPriority, il = t.unstable_IdlePriority, fi = null, en = null;
  function ad(n) {
    if (en && typeof en.onCommitFiberRoot == "function") try {
      en.onCommitFiberRoot(fi, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var tn = Math.clz32 ? Math.clz32 : ud, ld = Math.log, cd = Math.LN2;
  function ud(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (ld(n) / cd | 0) | 0;
  }
  var pi = 64, hi = 4194304;
  function wo(n) {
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
  function lr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, y = n.suspendedLanes, k = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var V = P & ~y;
      V !== 0 ? d = wo(V) : (k &= P, k !== 0 && (d = wo(k)));
    } else P = l & ~y, P !== 0 ? d = wo(P) : k !== 0 && (d = wo(k));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & y) === 0 && (y = d & -d, k = o & -o, y >= k || y === 16 && (k & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - tn(o), y = 1 << l, d |= n[l], o &= ~y;
    return d;
  }
  function dd(n, o) {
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
  function sl(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, y = n.expirationTimes, k = n.pendingLanes; 0 < k; ) {
      var P = 31 - tn(k), V = 1 << P, Y = y[P];
      Y === -1 ? ((V & l) === 0 || (V & d) !== 0) && (y[P] = dd(V, o)) : Y <= o && (n.expiredLanes |= V), k &= ~V;
    }
  }
  function Es(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function al() {
    var n = pi;
    return pi <<= 1, (pi & 4194240) === 0 && (pi = 64), n;
  }
  function bo(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function ko(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - tn(o), n[o] = l;
  }
  function fd(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var y = 31 - tn(l), k = 1 << y;
      o[y] = 0, d[y] = -1, n[y] = -1, l &= ~k;
    }
  }
  function mi(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - tn(l), y = 1 << d;
      y & o | n[d] & o && (n[d] |= o), l &= ~y;
    }
  }
  var Ge = 0;
  function $m(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Fm, pd, Hm, Vm, Bm, hd = !1, ll = [], Ar = null, zr = null, Or = null, Ns = /* @__PURE__ */ new Map(), Ms = /* @__PURE__ */ new Map(), Lr = [], pS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Wm(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Ar = null;
        break;
      case "dragenter":
      case "dragleave":
        zr = null;
        break;
      case "mouseover":
      case "mouseout":
        Or = null;
        break;
      case "pointerover":
      case "pointerout":
        Ns.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ms.delete(o.pointerId);
    }
  }
  function Ps(n, o, l, d, y, k) {
    return n === null || n.nativeEvent !== k ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: k, targetContainers: [y] }, o !== null && (o = Bs(o), o !== null && pd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, y !== null && o.indexOf(y) === -1 && o.push(y), n);
  }
  function hS(n, o, l, d, y) {
    switch (o) {
      case "focusin":
        return Ar = Ps(Ar, n, o, l, d, y), !0;
      case "dragenter":
        return zr = Ps(zr, n, o, l, d, y), !0;
      case "mouseover":
        return Or = Ps(Or, n, o, l, d, y), !0;
      case "pointerover":
        var k = y.pointerId;
        return Ns.set(k, Ps(Ns.get(k) || null, n, o, l, d, y)), !0;
      case "gotpointercapture":
        return k = y.pointerId, Ms.set(k, Ps(Ms.get(k) || null, n, o, l, d, y)), !0;
    }
    return !1;
  }
  function Um(n) {
    var o = _o(n.target);
    if (o !== null) {
      var l = Wn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = _s(l), o !== null) {
            n.blockedOn = o, Bm(n.priority, function() {
              Hm(l);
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
  function cl(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = gd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        Cn = d, l.target.dispatchEvent(d), Cn = null;
      } else return o = Bs(l), o !== null && pd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function Ym(n, o, l) {
    cl(n) && l.delete(o);
  }
  function mS() {
    hd = !1, Ar !== null && cl(Ar) && (Ar = null), zr !== null && cl(zr) && (zr = null), Or !== null && cl(Or) && (Or = null), Ns.forEach(Ym), Ms.forEach(Ym);
  }
  function Rs(n, o) {
    n.blockedOn === o && (n.blockedOn = null, hd || (hd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, mS)));
  }
  function Is(n) {
    function o(y) {
      return Rs(y, n);
    }
    if (0 < ll.length) {
      Rs(ll[0], n);
      for (var l = 1; l < ll.length; l++) {
        var d = ll[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Ar !== null && Rs(Ar, n), zr !== null && Rs(zr, n), Or !== null && Rs(Or, n), Ns.forEach(o), Ms.forEach(o), l = 0; l < Lr.length; l++) d = Lr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Lr.length && (l = Lr[0], l.blockedOn === null); ) Um(l), l.blockedOn === null && Lr.shift();
  }
  var gi = N.ReactCurrentBatchConfig, ul = !0;
  function gS(n, o, l, d) {
    var y = Ge, k = gi.transition;
    gi.transition = null;
    try {
      Ge = 1, md(n, o, l, d);
    } finally {
      Ge = y, gi.transition = k;
    }
  }
  function yS(n, o, l, d) {
    var y = Ge, k = gi.transition;
    gi.transition = null;
    try {
      Ge = 4, md(n, o, l, d);
    } finally {
      Ge = y, gi.transition = k;
    }
  }
  function md(n, o, l, d) {
    if (ul) {
      var y = gd(n, o, l, d);
      if (y === null) Td(n, o, d, dl, l), Wm(n, d);
      else if (hS(y, n, o, l, d)) d.stopPropagation();
      else if (Wm(n, d), o & 4 && -1 < pS.indexOf(n)) {
        for (; y !== null; ) {
          var k = Bs(y);
          if (k !== null && Fm(k), k = gd(n, o, l, d), k === null && Td(n, o, d, dl, l), k === y) break;
          y = k;
        }
        y !== null && d.stopPropagation();
      } else Td(n, o, d, null, l);
    }
  }
  var dl = null;
  function gd(n, o, l, d) {
    if (dl = null, n = Pt(d), n = _o(n), n !== null) if (o = Wn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = _s(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return dl = n, null;
  }
  function Gm(n) {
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
        switch (id()) {
          case Cs:
            return 1;
          case ol:
            return 4;
          case di:
          case sd:
            return 16;
          case il:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var $r = null, yd = null, fl = null;
  function Xm() {
    if (fl) return fl;
    var n, o = yd, l = o.length, d, y = "value" in $r ? $r.value : $r.textContent, k = y.length;
    for (n = 0; n < l && o[n] === y[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === y[k - d]; d++) ;
    return fl = y.slice(n, 1 < d ? 1 - d : void 0);
  }
  function pl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function hl() {
    return !0;
  }
  function Km() {
    return !1;
  }
  function nn(n) {
    function o(l, d, y, k, P) {
      this._reactName = l, this._targetInst = y, this.type = d, this.nativeEvent = k, this.target = P, this.currentTarget = null;
      for (var V in n) n.hasOwnProperty(V) && (l = n[V], this[V] = l ? l(k) : k[V]);
      return this.isDefaultPrevented = (k.defaultPrevented != null ? k.defaultPrevented : k.returnValue === !1) ? hl : Km, this.isPropagationStopped = Km, this;
    }
    return T(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = hl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = hl);
    }, persist: function() {
    }, isPersistent: hl }), o;
  }
  var yi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, vd = nn(yi), js = T({}, yi, { view: 0, detail: 0 }), vS = nn(js), xd, wd, Ts, ml = T({}, js, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: kd, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ts && (Ts && n.type === "mousemove" ? (xd = n.screenX - Ts.screenX, wd = n.screenY - Ts.screenY) : wd = xd = 0, Ts = n), xd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : wd;
  } }), qm = nn(ml), xS = T({}, ml, { dataTransfer: 0 }), wS = nn(xS), bS = T({}, js, { relatedTarget: 0 }), bd = nn(bS), kS = T({}, yi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _S = nn(kS), SS = T({}, yi, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), CS = nn(SS), ES = T({}, yi, { data: 0 }), Qm = nn(ES), NS = {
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
  }, MS = {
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
  }, PS = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function RS(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = PS[n]) ? !!o[n] : !1;
  }
  function kd() {
    return RS;
  }
  var IS = T({}, js, { key: function(n) {
    if (n.key) {
      var o = NS[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = pl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? MS[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: kd, charCode: function(n) {
    return n.type === "keypress" ? pl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? pl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), jS = nn(IS), TS = T({}, ml, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Zm = nn(TS), DS = T({}, js, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: kd }), AS = nn(DS), zS = T({}, yi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), OS = nn(zS), LS = T({}, ml, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $S = nn(LS), FS = [9, 13, 27, 32], _d = u && "CompositionEvent" in window, Ds = null;
  u && "documentMode" in document && (Ds = document.documentMode);
  var HS = u && "TextEvent" in window && !Ds, Jm = u && (!_d || Ds && 8 < Ds && 11 >= Ds), eg = " ", tg = !1;
  function ng(n, o) {
    switch (n) {
      case "keyup":
        return FS.indexOf(o.keyCode) !== -1;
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
  function rg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var vi = !1;
  function VS(n, o) {
    switch (n) {
      case "compositionend":
        return rg(o);
      case "keypress":
        return o.which !== 32 ? null : (tg = !0, eg);
      case "textInput":
        return n = o.data, n === eg && tg ? null : n;
      default:
        return null;
    }
  }
  function BS(n, o) {
    if (vi) return n === "compositionend" || !_d && ng(n, o) ? (n = Xm(), fl = yd = $r = null, vi = !1, n) : null;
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
        return Jm && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var WS = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function og(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!WS[n.type] : o === "textarea";
  }
  function ig(n, o, l, d) {
    Xa(d), o = wl(o, "onChange"), 0 < o.length && (l = new vd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var As = null, zs = null;
  function US(n) {
    _g(n, 0);
  }
  function gl(n) {
    var o = _i(n);
    if (me(o)) return n;
  }
  function YS(n, o) {
    if (n === "change") return o;
  }
  var sg = !1;
  if (u) {
    var Sd;
    if (u) {
      var Cd = "oninput" in document;
      if (!Cd) {
        var ag = document.createElement("div");
        ag.setAttribute("oninput", "return;"), Cd = typeof ag.oninput == "function";
      }
      Sd = Cd;
    } else Sd = !1;
    sg = Sd && (!document.documentMode || 9 < document.documentMode);
  }
  function lg() {
    As && (As.detachEvent("onpropertychange", cg), zs = As = null);
  }
  function cg(n) {
    if (n.propertyName === "value" && gl(zs)) {
      var o = [];
      ig(o, zs, n, Pt(n)), Za(US, o);
    }
  }
  function GS(n, o, l) {
    n === "focusin" ? (lg(), As = o, zs = l, As.attachEvent("onpropertychange", cg)) : n === "focusout" && lg();
  }
  function XS(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return gl(zs);
  }
  function KS(n, o) {
    if (n === "click") return gl(o);
  }
  function qS(n, o) {
    if (n === "input" || n === "change") return gl(o);
  }
  function QS(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var Nn = typeof Object.is == "function" ? Object.is : QS;
  function Os(n, o) {
    if (Nn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var y = l[d];
      if (!p.call(o, y) || !Nn(n[y], o[y])) return !1;
    }
    return !0;
  }
  function ug(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function dg(n, o) {
    var l = ug(n);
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
      l = ug(l);
    }
  }
  function fg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? fg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function pg() {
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
  function Ed(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function ZS(n) {
    var o = pg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && fg(l.ownerDocument.documentElement, l)) {
      if (d !== null && Ed(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var y = l.textContent.length, k = Math.min(d.start, y);
          d = d.end === void 0 ? k : Math.min(d.end, y), !n.extend && k > d && (y = d, d = k, k = y), y = dg(l, k);
          var P = dg(
            l,
            d
          );
          y && P && (n.rangeCount !== 1 || n.anchorNode !== y.node || n.anchorOffset !== y.offset || n.focusNode !== P.node || n.focusOffset !== P.offset) && (o = o.createRange(), o.setStart(y.node, y.offset), n.removeAllRanges(), k > d ? (n.addRange(o), n.extend(P.node, P.offset)) : (o.setEnd(P.node, P.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var JS = u && "documentMode" in document && 11 >= document.documentMode, xi = null, Nd = null, Ls = null, Md = !1;
  function hg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Md || xi == null || xi !== ce(d) || (d = xi, "selectionStart" in d && Ed(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Ls && Os(Ls, d) || (Ls = d, d = wl(Nd, "onSelect"), 0 < d.length && (o = new vd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = xi)));
  }
  function yl(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var wi = { animationend: yl("Animation", "AnimationEnd"), animationiteration: yl("Animation", "AnimationIteration"), animationstart: yl("Animation", "AnimationStart"), transitionend: yl("Transition", "TransitionEnd") }, Pd = {}, mg = {};
  u && (mg = document.createElement("div").style, "AnimationEvent" in window || (delete wi.animationend.animation, delete wi.animationiteration.animation, delete wi.animationstart.animation), "TransitionEvent" in window || delete wi.transitionend.transition);
  function vl(n) {
    if (Pd[n]) return Pd[n];
    if (!wi[n]) return n;
    var o = wi[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in mg) return Pd[n] = o[l];
    return n;
  }
  var gg = vl("animationend"), yg = vl("animationiteration"), vg = vl("animationstart"), xg = vl("transitionend"), wg = /* @__PURE__ */ new Map(), bg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Fr(n, o) {
    wg.set(n, o), a(o, [n]);
  }
  for (var Rd = 0; Rd < bg.length; Rd++) {
    var Id = bg[Rd], eC = Id.toLowerCase(), tC = Id[0].toUpperCase() + Id.slice(1);
    Fr(eC, "on" + tC);
  }
  Fr(gg, "onAnimationEnd"), Fr(yg, "onAnimationIteration"), Fr(vg, "onAnimationStart"), Fr("dblclick", "onDoubleClick"), Fr("focusin", "onFocus"), Fr("focusout", "onBlur"), Fr(xg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var $s = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nC = new Set("cancel close invalid load scroll toggle".split(" ").concat($s));
  function kg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, nd(d, o, void 0, n), n.currentTarget = null;
  }
  function _g(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], y = d.event;
      d = d.listeners;
      e: {
        var k = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var V = d[P], Y = V.instance, ie = V.currentTarget;
          if (V = V.listener, Y !== k && y.isPropagationStopped()) break e;
          kg(y, V, ie), k = Y;
        }
        else for (P = 0; P < d.length; P++) {
          if (V = d[P], Y = V.instance, ie = V.currentTarget, V = V.listener, Y !== k && y.isPropagationStopped()) break e;
          kg(y, V, ie), k = Y;
        }
      }
    }
    if (ui) throw n = ks, ui = !1, ks = null, n;
  }
  function Qe(n, o) {
    var l = o[$d];
    l === void 0 && (l = o[$d] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (Sg(o, n, 2, !1), l.add(d));
  }
  function jd(n, o, l) {
    var d = 0;
    o && (d |= 4), Sg(l, n, d, o);
  }
  var xl = "_reactListening" + Math.random().toString(36).slice(2);
  function Fs(n) {
    if (!n[xl]) {
      n[xl] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (nC.has(l) || jd(l, !1, n), jd(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[xl] || (o[xl] = !0, jd("selectionchange", !1, o));
    }
  }
  function Sg(n, o, l, d) {
    switch (Gm(o)) {
      case 1:
        var y = gS;
        break;
      case 4:
        y = yS;
        break;
      default:
        y = md;
    }
    l = y.bind(null, o, l, n), y = void 0, !bs || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (y = !0), d ? y !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: y }) : n.addEventListener(o, l, !0) : y !== void 0 ? n.addEventListener(o, l, { passive: y }) : n.addEventListener(o, l, !1);
  }
  function Td(n, o, l, d, y) {
    var k = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var P = d.tag;
      if (P === 3 || P === 4) {
        var V = d.stateNode.containerInfo;
        if (V === y || V.nodeType === 8 && V.parentNode === y) break;
        if (P === 4) for (P = d.return; P !== null; ) {
          var Y = P.tag;
          if ((Y === 3 || Y === 4) && (Y = P.stateNode.containerInfo, Y === y || Y.nodeType === 8 && Y.parentNode === y)) return;
          P = P.return;
        }
        for (; V !== null; ) {
          if (P = _o(V), P === null) return;
          if (Y = P.tag, Y === 5 || Y === 6) {
            d = k = P;
            continue e;
          }
          V = V.parentNode;
        }
      }
      d = d.return;
    }
    Za(function() {
      var ie = k, de = Pt(l), pe = [];
      e: {
        var ue = wg.get(n);
        if (ue !== void 0) {
          var we = vd, Se = n;
          switch (n) {
            case "keypress":
              if (pl(l) === 0) break e;
            case "keydown":
            case "keyup":
              we = jS;
              break;
            case "focusin":
              Se = "focus", we = bd;
              break;
            case "focusout":
              Se = "blur", we = bd;
              break;
            case "beforeblur":
            case "afterblur":
              we = bd;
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
              we = qm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              we = wS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              we = AS;
              break;
            case gg:
            case yg:
            case vg:
              we = _S;
              break;
            case xg:
              we = OS;
              break;
            case "scroll":
              we = vS;
              break;
            case "wheel":
              we = $S;
              break;
            case "copy":
            case "cut":
            case "paste":
              we = CS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              we = Zm;
          }
          var Ce = (o & 4) !== 0, lt = !Ce && n === "scroll", te = Ce ? ue !== null ? ue + "Capture" : null : ue;
          Ce = [];
          for (var X = ie, ne; X !== null; ) {
            ne = X;
            var ye = ne.stateNode;
            if (ne.tag === 5 && ye !== null && (ne = ye, te !== null && (ye = yo(X, te), ye != null && Ce.push(Hs(X, ye, ne)))), lt) break;
            X = X.return;
          }
          0 < Ce.length && (ue = new we(ue, Se, null, l, de), pe.push({ event: ue, listeners: Ce }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (ue = n === "mouseover" || n === "pointerover", we = n === "mouseout" || n === "pointerout", ue && l !== Cn && (Se = l.relatedTarget || l.fromElement) && (_o(Se) || Se[cr])) break e;
          if ((we || ue) && (ue = de.window === de ? de : (ue = de.ownerDocument) ? ue.defaultView || ue.parentWindow : window, we ? (Se = l.relatedTarget || l.toElement, we = ie, Se = Se ? _o(Se) : null, Se !== null && (lt = Wn(Se), Se !== lt || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (we = null, Se = ie), we !== Se)) {
            if (Ce = qm, ye = "onMouseLeave", te = "onMouseEnter", X = "mouse", (n === "pointerout" || n === "pointerover") && (Ce = Zm, ye = "onPointerLeave", te = "onPointerEnter", X = "pointer"), lt = we == null ? ue : _i(we), ne = Se == null ? ue : _i(Se), ue = new Ce(ye, X + "leave", we, l, de), ue.target = lt, ue.relatedTarget = ne, ye = null, _o(de) === ie && (Ce = new Ce(te, X + "enter", Se, l, de), Ce.target = ne, Ce.relatedTarget = lt, ye = Ce), lt = ye, we && Se) t: {
              for (Ce = we, te = Se, X = 0, ne = Ce; ne; ne = bi(ne)) X++;
              for (ne = 0, ye = te; ye; ye = bi(ye)) ne++;
              for (; 0 < X - ne; ) Ce = bi(Ce), X--;
              for (; 0 < ne - X; ) te = bi(te), ne--;
              for (; X--; ) {
                if (Ce === te || te !== null && Ce === te.alternate) break t;
                Ce = bi(Ce), te = bi(te);
              }
              Ce = null;
            }
            else Ce = null;
            we !== null && Cg(pe, ue, we, Ce, !1), Se !== null && lt !== null && Cg(pe, lt, Se, Ce, !0);
          }
        }
        e: {
          if (ue = ie ? _i(ie) : window, we = ue.nodeName && ue.nodeName.toLowerCase(), we === "select" || we === "input" && ue.type === "file") var Ne = YS;
          else if (og(ue)) if (sg) Ne = qS;
          else {
            Ne = XS;
            var Ie = GS;
          }
          else (we = ue.nodeName) && we.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Ne = KS);
          if (Ne && (Ne = Ne(n, ie))) {
            ig(pe, Ne, l, de);
            break e;
          }
          Ie && Ie(n, ue, ie), n === "focusout" && (Ie = ue._wrapperState) && Ie.controlled && ue.type === "number" && _t(ue, "number", ue.value);
        }
        switch (Ie = ie ? _i(ie) : window, n) {
          case "focusin":
            (og(Ie) || Ie.contentEditable === "true") && (xi = Ie, Nd = ie, Ls = null);
            break;
          case "focusout":
            Ls = Nd = xi = null;
            break;
          case "mousedown":
            Md = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Md = !1, hg(pe, l, de);
            break;
          case "selectionchange":
            if (JS) break;
          case "keydown":
          case "keyup":
            hg(pe, l, de);
        }
        var je;
        if (_d) e: {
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
        else vi ? ng(n, l) && (De = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (De = "onCompositionStart");
        De && (Jm && l.locale !== "ko" && (vi || De !== "onCompositionStart" ? De === "onCompositionEnd" && vi && (je = Xm()) : ($r = de, yd = "value" in $r ? $r.value : $r.textContent, vi = !0)), Ie = wl(ie, De), 0 < Ie.length && (De = new Qm(De, n, null, l, de), pe.push({ event: De, listeners: Ie }), je ? De.data = je : (je = rg(l), je !== null && (De.data = je)))), (je = HS ? VS(n, l) : BS(n, l)) && (ie = wl(ie, "onBeforeInput"), 0 < ie.length && (de = new Qm("onBeforeInput", "beforeinput", null, l, de), pe.push({ event: de, listeners: ie }), de.data = je));
      }
      _g(pe, o);
    });
  }
  function Hs(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function wl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var y = n, k = y.stateNode;
      y.tag === 5 && k !== null && (y = k, k = yo(n, l), k != null && d.unshift(Hs(n, k, y)), k = yo(n, o), k != null && d.push(Hs(n, k, y))), n = n.return;
    }
    return d;
  }
  function bi(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Cg(n, o, l, d, y) {
    for (var k = o._reactName, P = []; l !== null && l !== d; ) {
      var V = l, Y = V.alternate, ie = V.stateNode;
      if (Y !== null && Y === d) break;
      V.tag === 5 && ie !== null && (V = ie, y ? (Y = yo(l, k), Y != null && P.unshift(Hs(l, Y, V))) : y || (Y = yo(l, k), Y != null && P.push(Hs(l, Y, V)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var rC = /\r\n?/g, oC = /\u0000|\uFFFD/g;
  function Eg(n) {
    return (typeof n == "string" ? n : "" + n).replace(rC, `
`).replace(oC, "");
  }
  function bl(n, o, l) {
    if (o = Eg(o), Eg(n) !== o && l) throw Error(r(425));
  }
  function kl() {
  }
  var Dd = null, Ad = null;
  function zd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Od = typeof setTimeout == "function" ? setTimeout : void 0, iC = typeof clearTimeout == "function" ? clearTimeout : void 0, Ng = typeof Promise == "function" ? Promise : void 0, sC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ng < "u" ? function(n) {
    return Ng.resolve(null).then(n).catch(aC);
  } : Od;
  function aC(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Ld(n, o) {
    var l = o, d = 0;
    do {
      var y = l.nextSibling;
      if (n.removeChild(l), y && y.nodeType === 8) if (l = y.data, l === "/$") {
        if (d === 0) {
          n.removeChild(y), Is(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = y;
    } while (l);
    Is(o);
  }
  function Hr(n) {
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
  function Mg(n) {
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
  var ki = Math.random().toString(36).slice(2), Un = "__reactFiber$" + ki, Vs = "__reactProps$" + ki, cr = "__reactContainer$" + ki, $d = "__reactEvents$" + ki, lC = "__reactListeners$" + ki, cC = "__reactHandles$" + ki;
  function _o(n) {
    var o = n[Un];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[cr] || l[Un]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = Mg(n); n !== null; ) {
          if (l = n[Un]) return l;
          n = Mg(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Bs(n) {
    return n = n[Un] || n[cr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function _i(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function _l(n) {
    return n[Vs] || null;
  }
  var Fd = [], Si = -1;
  function Vr(n) {
    return { current: n };
  }
  function Ze(n) {
    0 > Si || (n.current = Fd[Si], Fd[Si] = null, Si--);
  }
  function Ke(n, o) {
    Si++, Fd[Si] = n.current, n.current = o;
  }
  var Br = {}, zt = Vr(Br), Ut = Vr(!1), So = Br;
  function Ci(n, o) {
    var l = n.type.contextTypes;
    if (!l) return Br;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var y = {}, k;
    for (k in l) y[k] = o[k];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = y), y;
  }
  function Yt(n) {
    return n = n.childContextTypes, n != null;
  }
  function Sl() {
    Ze(Ut), Ze(zt);
  }
  function Pg(n, o, l) {
    if (zt.current !== Br) throw Error(r(168));
    Ke(zt, o), Ke(Ut, l);
  }
  function Rg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var y in d) if (!(y in o)) throw Error(r(108, se(n) || "Unknown", y));
    return T({}, l, d);
  }
  function Cl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Br, So = zt.current, Ke(zt, n), Ke(Ut, Ut.current), !0;
  }
  function Ig(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Rg(n, o, So), d.__reactInternalMemoizedMergedChildContext = n, Ze(Ut), Ze(zt), Ke(zt, n)) : Ze(Ut), Ke(Ut, l);
  }
  var ur = null, El = !1, Hd = !1;
  function jg(n) {
    ur === null ? ur = [n] : ur.push(n);
  }
  function uC(n) {
    El = !0, jg(n);
  }
  function Wr() {
    if (!Hd && ur !== null) {
      Hd = !0;
      var n = 0, o = Ge;
      try {
        var l = ur;
        for (Ge = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        ur = null, El = !1;
      } catch (y) {
        throw ur !== null && (ur = ur.slice(n + 1)), tl(Cs, Wr), y;
      } finally {
        Ge = o, Hd = !1;
      }
    }
    return null;
  }
  var Ei = [], Ni = 0, Nl = null, Ml = 0, hn = [], mn = 0, Co = null, dr = 1, fr = "";
  function Eo(n, o) {
    Ei[Ni++] = Ml, Ei[Ni++] = Nl, Nl = n, Ml = o;
  }
  function Tg(n, o, l) {
    hn[mn++] = dr, hn[mn++] = fr, hn[mn++] = Co, Co = n;
    var d = dr;
    n = fr;
    var y = 32 - tn(d) - 1;
    d &= ~(1 << y), l += 1;
    var k = 32 - tn(o) + y;
    if (30 < k) {
      var P = y - y % 5;
      k = (d & (1 << P) - 1).toString(32), d >>= P, y -= P, dr = 1 << 32 - tn(o) + y | l << y | d, fr = k + n;
    } else dr = 1 << k | l << y | d, fr = n;
  }
  function Vd(n) {
    n.return !== null && (Eo(n, 1), Tg(n, 1, 0));
  }
  function Bd(n) {
    for (; n === Nl; ) Nl = Ei[--Ni], Ei[Ni] = null, Ml = Ei[--Ni], Ei[Ni] = null;
    for (; n === Co; ) Co = hn[--mn], hn[mn] = null, fr = hn[--mn], hn[mn] = null, dr = hn[--mn], hn[mn] = null;
  }
  var rn = null, on = null, et = !1, Mn = null;
  function Dg(n, o) {
    var l = xn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Ag(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, rn = n, on = Hr(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, rn = n, on = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = Co !== null ? { id: dr, overflow: fr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = xn(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, rn = n, on = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Wd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Ud(n) {
    if (et) {
      var o = on;
      if (o) {
        var l = o;
        if (!Ag(n, o)) {
          if (Wd(n)) throw Error(r(418));
          o = Hr(l.nextSibling);
          var d = rn;
          o && Ag(n, o) ? Dg(d, l) : (n.flags = n.flags & -4097 | 2, et = !1, rn = n);
        }
      } else {
        if (Wd(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, et = !1, rn = n;
      }
    }
  }
  function zg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    rn = n;
  }
  function Pl(n) {
    if (n !== rn) return !1;
    if (!et) return zg(n), et = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !zd(n.type, n.memoizedProps)), o && (o = on)) {
      if (Wd(n)) throw Og(), Error(r(418));
      for (; o; ) Dg(n, o), o = Hr(o.nextSibling);
    }
    if (zg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                on = Hr(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        on = null;
      }
    } else on = rn ? Hr(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Og() {
    for (var n = on; n; ) n = Hr(n.nextSibling);
  }
  function Mi() {
    on = rn = null, et = !1;
  }
  function Yd(n) {
    Mn === null ? Mn = [n] : Mn.push(n);
  }
  var dC = N.ReactCurrentBatchConfig;
  function Ws(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var y = d, k = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === k ? o.ref : (o = function(P) {
          var V = y.refs;
          P === null ? delete V[k] : V[k] = P;
        }, o._stringRef = k, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Rl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function Lg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function $g(n) {
    function o(te, X) {
      if (n) {
        var ne = te.deletions;
        ne === null ? (te.deletions = [X], te.flags |= 16) : ne.push(X);
      }
    }
    function l(te, X) {
      if (!n) return null;
      for (; X !== null; ) o(te, X), X = X.sibling;
      return null;
    }
    function d(te, X) {
      for (te = /* @__PURE__ */ new Map(); X !== null; ) X.key !== null ? te.set(X.key, X) : te.set(X.index, X), X = X.sibling;
      return te;
    }
    function y(te, X) {
      return te = Zr(te, X), te.index = 0, te.sibling = null, te;
    }
    function k(te, X, ne) {
      return te.index = ne, n ? (ne = te.alternate, ne !== null ? (ne = ne.index, ne < X ? (te.flags |= 2, X) : ne) : (te.flags |= 2, X)) : (te.flags |= 1048576, X);
    }
    function P(te) {
      return n && te.alternate === null && (te.flags |= 2), te;
    }
    function V(te, X, ne, ye) {
      return X === null || X.tag !== 6 ? (X = Lf(ne, te.mode, ye), X.return = te, X) : (X = y(X, ne), X.return = te, X);
    }
    function Y(te, X, ne, ye) {
      var Ne = ne.type;
      return Ne === A ? de(te, X, ne.props.children, ye, ne.key) : X !== null && (X.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === $ && Lg(Ne) === X.type) ? (ye = y(X, ne.props), ye.ref = Ws(te, X, ne), ye.return = te, ye) : (ye = ec(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ws(te, X, ne), ye.return = te, ye);
    }
    function ie(te, X, ne, ye) {
      return X === null || X.tag !== 4 || X.stateNode.containerInfo !== ne.containerInfo || X.stateNode.implementation !== ne.implementation ? (X = $f(ne, te.mode, ye), X.return = te, X) : (X = y(X, ne.children || []), X.return = te, X);
    }
    function de(te, X, ne, ye, Ne) {
      return X === null || X.tag !== 7 ? (X = Do(ne, te.mode, ye, Ne), X.return = te, X) : (X = y(X, ne), X.return = te, X);
    }
    function pe(te, X, ne) {
      if (typeof X == "string" && X !== "" || typeof X == "number") return X = Lf("" + X, te.mode, ne), X.return = te, X;
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case D:
            return ne = ec(X.type, X.key, X.props, null, te.mode, ne), ne.ref = Ws(te, null, X), ne.return = te, ne;
          case R:
            return X = $f(X, te.mode, ne), X.return = te, X;
          case $:
            var ye = X._init;
            return pe(te, ye(X._payload), ne);
        }
        if (dt(X) || F(X)) return X = Do(X, te.mode, ne, null), X.return = te, X;
        Rl(te, X);
      }
      return null;
    }
    function ue(te, X, ne, ye) {
      var Ne = X !== null ? X.key : null;
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return Ne !== null ? null : V(te, X, "" + ne, ye);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            return ne.key === Ne ? Y(te, X, ne, ye) : null;
          case R:
            return ne.key === Ne ? ie(te, X, ne, ye) : null;
          case $:
            return Ne = ne._init, ue(
              te,
              X,
              Ne(ne._payload),
              ye
            );
        }
        if (dt(ne) || F(ne)) return Ne !== null ? null : de(te, X, ne, ye, null);
        Rl(te, ne);
      }
      return null;
    }
    function we(te, X, ne, ye, Ne) {
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return te = te.get(ne) || null, V(X, te, "" + ye, Ne);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case D:
            return te = te.get(ye.key === null ? ne : ye.key) || null, Y(X, te, ye, Ne);
          case R:
            return te = te.get(ye.key === null ? ne : ye.key) || null, ie(X, te, ye, Ne);
          case $:
            var Ie = ye._init;
            return we(te, X, ne, Ie(ye._payload), Ne);
        }
        if (dt(ye) || F(ye)) return te = te.get(ne) || null, de(X, te, ye, Ne, null);
        Rl(X, ye);
      }
      return null;
    }
    function Se(te, X, ne, ye) {
      for (var Ne = null, Ie = null, je = X, De = X = 0, Et = null; je !== null && De < ne.length; De++) {
        je.index > De ? (Et = je, je = null) : Et = je.sibling;
        var We = ue(te, je, ne[De], ye);
        if (We === null) {
          je === null && (je = Et);
          break;
        }
        n && je && We.alternate === null && o(te, je), X = k(We, X, De), Ie === null ? Ne = We : Ie.sibling = We, Ie = We, je = Et;
      }
      if (De === ne.length) return l(te, je), et && Eo(te, De), Ne;
      if (je === null) {
        for (; De < ne.length; De++) je = pe(te, ne[De], ye), je !== null && (X = k(je, X, De), Ie === null ? Ne = je : Ie.sibling = je, Ie = je);
        return et && Eo(te, De), Ne;
      }
      for (je = d(te, je); De < ne.length; De++) Et = we(je, te, De, ne[De], ye), Et !== null && (n && Et.alternate !== null && je.delete(Et.key === null ? De : Et.key), X = k(Et, X, De), Ie === null ? Ne = Et : Ie.sibling = Et, Ie = Et);
      return n && je.forEach(function(Jr) {
        return o(te, Jr);
      }), et && Eo(te, De), Ne;
    }
    function Ce(te, X, ne, ye) {
      var Ne = F(ne);
      if (typeof Ne != "function") throw Error(r(150));
      if (ne = Ne.call(ne), ne == null) throw Error(r(151));
      for (var Ie = Ne = null, je = X, De = X = 0, Et = null, We = ne.next(); je !== null && !We.done; De++, We = ne.next()) {
        je.index > De ? (Et = je, je = null) : Et = je.sibling;
        var Jr = ue(te, je, We.value, ye);
        if (Jr === null) {
          je === null && (je = Et);
          break;
        }
        n && je && Jr.alternate === null && o(te, je), X = k(Jr, X, De), Ie === null ? Ne = Jr : Ie.sibling = Jr, Ie = Jr, je = Et;
      }
      if (We.done) return l(
        te,
        je
      ), et && Eo(te, De), Ne;
      if (je === null) {
        for (; !We.done; De++, We = ne.next()) We = pe(te, We.value, ye), We !== null && (X = k(We, X, De), Ie === null ? Ne = We : Ie.sibling = We, Ie = We);
        return et && Eo(te, De), Ne;
      }
      for (je = d(te, je); !We.done; De++, We = ne.next()) We = we(je, te, De, We.value, ye), We !== null && (n && We.alternate !== null && je.delete(We.key === null ? De : We.key), X = k(We, X, De), Ie === null ? Ne = We : Ie.sibling = We, Ie = We);
      return n && je.forEach(function(WC) {
        return o(te, WC);
      }), et && Eo(te, De), Ne;
    }
    function lt(te, X, ne, ye) {
      if (typeof ne == "object" && ne !== null && ne.type === A && ne.key === null && (ne = ne.props.children), typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            e: {
              for (var Ne = ne.key, Ie = X; Ie !== null; ) {
                if (Ie.key === Ne) {
                  if (Ne = ne.type, Ne === A) {
                    if (Ie.tag === 7) {
                      l(te, Ie.sibling), X = y(Ie, ne.props.children), X.return = te, te = X;
                      break e;
                    }
                  } else if (Ie.elementType === Ne || typeof Ne == "object" && Ne !== null && Ne.$$typeof === $ && Lg(Ne) === Ie.type) {
                    l(te, Ie.sibling), X = y(Ie, ne.props), X.ref = Ws(te, Ie, ne), X.return = te, te = X;
                    break e;
                  }
                  l(te, Ie);
                  break;
                } else o(te, Ie);
                Ie = Ie.sibling;
              }
              ne.type === A ? (X = Do(ne.props.children, te.mode, ye, ne.key), X.return = te, te = X) : (ye = ec(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ws(te, X, ne), ye.return = te, te = ye);
            }
            return P(te);
          case R:
            e: {
              for (Ie = ne.key; X !== null; ) {
                if (X.key === Ie) if (X.tag === 4 && X.stateNode.containerInfo === ne.containerInfo && X.stateNode.implementation === ne.implementation) {
                  l(te, X.sibling), X = y(X, ne.children || []), X.return = te, te = X;
                  break e;
                } else {
                  l(te, X);
                  break;
                }
                else o(te, X);
                X = X.sibling;
              }
              X = $f(ne, te.mode, ye), X.return = te, te = X;
            }
            return P(te);
          case $:
            return Ie = ne._init, lt(te, X, Ie(ne._payload), ye);
        }
        if (dt(ne)) return Se(te, X, ne, ye);
        if (F(ne)) return Ce(te, X, ne, ye);
        Rl(te, ne);
      }
      return typeof ne == "string" && ne !== "" || typeof ne == "number" ? (ne = "" + ne, X !== null && X.tag === 6 ? (l(te, X.sibling), X = y(X, ne), X.return = te, te = X) : (l(te, X), X = Lf(ne, te.mode, ye), X.return = te, te = X), P(te)) : l(te, X);
    }
    return lt;
  }
  var Pi = $g(!0), Fg = $g(!1), Il = Vr(null), jl = null, Ri = null, Gd = null;
  function Xd() {
    Gd = Ri = jl = null;
  }
  function Kd(n) {
    var o = Il.current;
    Ze(Il), n._currentValue = o;
  }
  function qd(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function Ii(n, o) {
    jl = n, Gd = Ri = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (Gt = !0), n.firstContext = null);
  }
  function gn(n) {
    var o = n._currentValue;
    if (Gd !== n) if (n = { context: n, memoizedValue: o, next: null }, Ri === null) {
      if (jl === null) throw Error(r(308));
      Ri = n, jl.dependencies = { lanes: 0, firstContext: n };
    } else Ri = Ri.next = n;
    return o;
  }
  var No = null;
  function Qd(n) {
    No === null ? No = [n] : No.push(n);
  }
  function Hg(n, o, l, d) {
    var y = o.interleaved;
    return y === null ? (l.next = l, Qd(o)) : (l.next = y.next, y.next = l), o.interleaved = l, pr(n, d);
  }
  function pr(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ur = !1;
  function Zd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Vg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function hr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function Yr(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Ve & 2) !== 0) {
      var y = d.pending;
      return y === null ? o.next = o : (o.next = y.next, y.next = o), d.pending = o, pr(n, l);
    }
    return y = d.interleaved, y === null ? (o.next = o, Qd(d)) : (o.next = y.next, y.next = o), d.interleaved = o, pr(n, l);
  }
  function Tl(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, mi(n, l);
    }
  }
  function Bg(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var y = null, k = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var P = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          k === null ? y = k = P : k = k.next = P, l = l.next;
        } while (l !== null);
        k === null ? y = k = o : k = k.next = o;
      } else y = k = o;
      l = { baseState: d.baseState, firstBaseUpdate: y, lastBaseUpdate: k, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Dl(n, o, l, d) {
    var y = n.updateQueue;
    Ur = !1;
    var k = y.firstBaseUpdate, P = y.lastBaseUpdate, V = y.shared.pending;
    if (V !== null) {
      y.shared.pending = null;
      var Y = V, ie = Y.next;
      Y.next = null, P === null ? k = ie : P.next = ie, P = Y;
      var de = n.alternate;
      de !== null && (de = de.updateQueue, V = de.lastBaseUpdate, V !== P && (V === null ? de.firstBaseUpdate = ie : V.next = ie, de.lastBaseUpdate = Y));
    }
    if (k !== null) {
      var pe = y.baseState;
      P = 0, de = ie = Y = null, V = k;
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
                pe = T({}, pe, ue);
                break e;
              case 2:
                Ur = !0;
            }
          }
          V.callback !== null && V.lane !== 0 && (n.flags |= 64, ue = y.effects, ue === null ? y.effects = [V] : ue.push(V));
        } else we = { eventTime: we, lane: ue, tag: V.tag, payload: V.payload, callback: V.callback, next: null }, de === null ? (ie = de = we, Y = pe) : de = de.next = we, P |= ue;
        if (V = V.next, V === null) {
          if (V = y.shared.pending, V === null) break;
          ue = V, V = ue.next, ue.next = null, y.lastBaseUpdate = ue, y.shared.pending = null;
        }
      } while (!0);
      if (de === null && (Y = pe), y.baseState = Y, y.firstBaseUpdate = ie, y.lastBaseUpdate = de, o = y.shared.interleaved, o !== null) {
        y = o;
        do
          P |= y.lane, y = y.next;
        while (y !== o);
      } else k === null && (y.shared.lanes = 0);
      Ro |= P, n.lanes = P, n.memoizedState = pe;
    }
  }
  function Wg(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], y = d.callback;
      if (y !== null) {
        if (d.callback = null, d = l, typeof y != "function") throw Error(r(191, y));
        y.call(d);
      }
    }
  }
  var Us = {}, Yn = Vr(Us), Ys = Vr(Us), Gs = Vr(Us);
  function Mo(n) {
    if (n === Us) throw Error(r(174));
    return n;
  }
  function Jd(n, o) {
    switch (Ke(Gs, o), Ke(Ys, n), Ke(Yn, Us), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : At(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = At(o, n);
    }
    Ze(Yn), Ke(Yn, o);
  }
  function ji() {
    Ze(Yn), Ze(Ys), Ze(Gs);
  }
  function Ug(n) {
    Mo(Gs.current);
    var o = Mo(Yn.current), l = At(o, n.type);
    o !== l && (Ke(Ys, n), Ke(Yn, l));
  }
  function ef(n) {
    Ys.current === n && (Ze(Yn), Ze(Ys));
  }
  var rt = Vr(0);
  function Al(n) {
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
  var tf = [];
  function nf() {
    for (var n = 0; n < tf.length; n++) tf[n]._workInProgressVersionPrimary = null;
    tf.length = 0;
  }
  var zl = N.ReactCurrentDispatcher, rf = N.ReactCurrentBatchConfig, Po = 0, ot = null, yt = null, St = null, Ol = !1, Xs = !1, Ks = 0, fC = 0;
  function Ot() {
    throw Error(r(321));
  }
  function of(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!Nn(n[l], o[l])) return !1;
    return !0;
  }
  function sf(n, o, l, d, y, k) {
    if (Po = k, ot = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, zl.current = n === null || n.memoizedState === null ? gC : yC, n = l(d, y), Xs) {
      k = 0;
      do {
        if (Xs = !1, Ks = 0, 25 <= k) throw Error(r(301));
        k += 1, St = yt = null, o.updateQueue = null, zl.current = vC, n = l(d, y);
      } while (Xs);
    }
    if (zl.current = Fl, o = yt !== null && yt.next !== null, Po = 0, St = yt = ot = null, Ol = !1, o) throw Error(r(300));
    return n;
  }
  function af() {
    var n = Ks !== 0;
    return Ks = 0, n;
  }
  function Gn() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return St === null ? ot.memoizedState = St = n : St = St.next = n, St;
  }
  function yn() {
    if (yt === null) {
      var n = ot.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = yt.next;
    var o = St === null ? ot.memoizedState : St.next;
    if (o !== null) St = o, yt = n;
    else {
      if (n === null) throw Error(r(310));
      yt = n, n = { memoizedState: yt.memoizedState, baseState: yt.baseState, baseQueue: yt.baseQueue, queue: yt.queue, next: null }, St === null ? ot.memoizedState = St = n : St = St.next = n;
    }
    return St;
  }
  function qs(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function lf(n) {
    var o = yn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = yt, y = d.baseQueue, k = l.pending;
    if (k !== null) {
      if (y !== null) {
        var P = y.next;
        y.next = k.next, k.next = P;
      }
      d.baseQueue = y = k, l.pending = null;
    }
    if (y !== null) {
      k = y.next, d = d.baseState;
      var V = P = null, Y = null, ie = k;
      do {
        var de = ie.lane;
        if ((Po & de) === de) Y !== null && (Y = Y.next = { lane: 0, action: ie.action, hasEagerState: ie.hasEagerState, eagerState: ie.eagerState, next: null }), d = ie.hasEagerState ? ie.eagerState : n(d, ie.action);
        else {
          var pe = {
            lane: de,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          };
          Y === null ? (V = Y = pe, P = d) : Y = Y.next = pe, ot.lanes |= de, Ro |= de;
        }
        ie = ie.next;
      } while (ie !== null && ie !== k);
      Y === null ? P = d : Y.next = V, Nn(d, o.memoizedState) || (Gt = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = Y, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      y = n;
      do
        k = y.lane, ot.lanes |= k, Ro |= k, y = y.next;
      while (y !== n);
    } else y === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function cf(n) {
    var o = yn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, y = l.pending, k = o.memoizedState;
    if (y !== null) {
      l.pending = null;
      var P = y = y.next;
      do
        k = n(k, P.action), P = P.next;
      while (P !== y);
      Nn(k, o.memoizedState) || (Gt = !0), o.memoizedState = k, o.baseQueue === null && (o.baseState = k), l.lastRenderedState = k;
    }
    return [k, d];
  }
  function Yg() {
  }
  function Gg(n, o) {
    var l = ot, d = yn(), y = o(), k = !Nn(d.memoizedState, y);
    if (k && (d.memoizedState = y, Gt = !0), d = d.queue, uf(qg.bind(null, l, d, n), [n]), d.getSnapshot !== o || k || St !== null && St.memoizedState.tag & 1) {
      if (l.flags |= 2048, Qs(9, Kg.bind(null, l, d, y, o), void 0, null), Ct === null) throw Error(r(349));
      (Po & 30) !== 0 || Xg(l, o, y);
    }
    return y;
  }
  function Xg(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function Kg(n, o, l, d) {
    o.value = l, o.getSnapshot = d, Qg(o) && Zg(n);
  }
  function qg(n, o, l) {
    return l(function() {
      Qg(o) && Zg(n);
    });
  }
  function Qg(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !Nn(n, l);
    } catch {
      return !0;
    }
  }
  function Zg(n) {
    var o = pr(n, 1);
    o !== null && jn(o, n, 1, -1);
  }
  function Jg(n) {
    var o = Gn();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qs, lastRenderedState: n }, o.queue = n, n = n.dispatch = mC.bind(null, ot, n), [o.memoizedState, n];
  }
  function Qs(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function e0() {
    return yn().memoizedState;
  }
  function Ll(n, o, l, d) {
    var y = Gn();
    ot.flags |= n, y.memoizedState = Qs(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function $l(n, o, l, d) {
    var y = yn();
    d = d === void 0 ? null : d;
    var k = void 0;
    if (yt !== null) {
      var P = yt.memoizedState;
      if (k = P.destroy, d !== null && of(d, P.deps)) {
        y.memoizedState = Qs(o, l, k, d);
        return;
      }
    }
    ot.flags |= n, y.memoizedState = Qs(1 | o, l, k, d);
  }
  function t0(n, o) {
    return Ll(8390656, 8, n, o);
  }
  function uf(n, o) {
    return $l(2048, 8, n, o);
  }
  function n0(n, o) {
    return $l(4, 2, n, o);
  }
  function r0(n, o) {
    return $l(4, 4, n, o);
  }
  function o0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function i0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, $l(4, 4, o0.bind(null, o, n), l);
  }
  function df() {
  }
  function s0(n, o) {
    var l = yn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && of(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function a0(n, o) {
    var l = yn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && of(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function l0(n, o, l) {
    return (Po & 21) === 0 ? (n.baseState && (n.baseState = !1, Gt = !0), n.memoizedState = l) : (Nn(l, o) || (l = al(), ot.lanes |= l, Ro |= l, n.baseState = !0), o);
  }
  function pC(n, o) {
    var l = Ge;
    Ge = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = rf.transition;
    rf.transition = {};
    try {
      n(!1), o();
    } finally {
      Ge = l, rf.transition = d;
    }
  }
  function c0() {
    return yn().memoizedState;
  }
  function hC(n, o, l) {
    var d = qr(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, u0(n)) d0(o, l);
    else if (l = Hg(n, o, l, d), l !== null) {
      var y = Bt();
      jn(l, n, d, y), f0(l, o, d);
    }
  }
  function mC(n, o, l) {
    var d = qr(n), y = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (u0(n)) d0(o, y);
    else {
      var k = n.alternate;
      if (n.lanes === 0 && (k === null || k.lanes === 0) && (k = o.lastRenderedReducer, k !== null)) try {
        var P = o.lastRenderedState, V = k(P, l);
        if (y.hasEagerState = !0, y.eagerState = V, Nn(V, P)) {
          var Y = o.interleaved;
          Y === null ? (y.next = y, Qd(o)) : (y.next = Y.next, Y.next = y), o.interleaved = y;
          return;
        }
      } catch {
      } finally {
      }
      l = Hg(n, o, y, d), l !== null && (y = Bt(), jn(l, n, d, y), f0(l, o, d));
    }
  }
  function u0(n) {
    var o = n.alternate;
    return n === ot || o !== null && o === ot;
  }
  function d0(n, o) {
    Xs = Ol = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function f0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, mi(n, l);
    }
  }
  var Fl = { readContext: gn, useCallback: Ot, useContext: Ot, useEffect: Ot, useImperativeHandle: Ot, useInsertionEffect: Ot, useLayoutEffect: Ot, useMemo: Ot, useReducer: Ot, useRef: Ot, useState: Ot, useDebugValue: Ot, useDeferredValue: Ot, useTransition: Ot, useMutableSource: Ot, useSyncExternalStore: Ot, useId: Ot, unstable_isNewReconciler: !1 }, gC = { readContext: gn, useCallback: function(n, o) {
    return Gn().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: gn, useEffect: t0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Ll(
      4194308,
      4,
      o0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Ll(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Ll(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = Gn();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = Gn();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = hC.bind(null, ot, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = Gn();
    return n = { current: n }, o.memoizedState = n;
  }, useState: Jg, useDebugValue: df, useDeferredValue: function(n) {
    return Gn().memoizedState = n;
  }, useTransition: function() {
    var n = Jg(!1), o = n[0];
    return n = pC.bind(null, n[1]), Gn().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ot, y = Gn();
    if (et) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Ct === null) throw Error(r(349));
      (Po & 30) !== 0 || Xg(d, o, l);
    }
    y.memoizedState = l;
    var k = { value: l, getSnapshot: o };
    return y.queue = k, t0(qg.bind(
      null,
      d,
      k,
      n
    ), [n]), d.flags |= 2048, Qs(9, Kg.bind(null, d, k, l, o), void 0, null), l;
  }, useId: function() {
    var n = Gn(), o = Ct.identifierPrefix;
    if (et) {
      var l = fr, d = dr;
      l = (d & ~(1 << 32 - tn(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = Ks++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = fC++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, yC = {
    readContext: gn,
    useCallback: s0,
    useContext: gn,
    useEffect: uf,
    useImperativeHandle: i0,
    useInsertionEffect: n0,
    useLayoutEffect: r0,
    useMemo: a0,
    useReducer: lf,
    useRef: e0,
    useState: function() {
      return lf(qs);
    },
    useDebugValue: df,
    useDeferredValue: function(n) {
      var o = yn();
      return l0(o, yt.memoizedState, n);
    },
    useTransition: function() {
      var n = lf(qs)[0], o = yn().memoizedState;
      return [n, o];
    },
    useMutableSource: Yg,
    useSyncExternalStore: Gg,
    useId: c0,
    unstable_isNewReconciler: !1
  }, vC = { readContext: gn, useCallback: s0, useContext: gn, useEffect: uf, useImperativeHandle: i0, useInsertionEffect: n0, useLayoutEffect: r0, useMemo: a0, useReducer: cf, useRef: e0, useState: function() {
    return cf(qs);
  }, useDebugValue: df, useDeferredValue: function(n) {
    var o = yn();
    return yt === null ? o.memoizedState = n : l0(o, yt.memoizedState, n);
  }, useTransition: function() {
    var n = cf(qs)[0], o = yn().memoizedState;
    return [n, o];
  }, useMutableSource: Yg, useSyncExternalStore: Gg, useId: c0, unstable_isNewReconciler: !1 };
  function Pn(n, o) {
    if (n && n.defaultProps) {
      o = T({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function ff(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : T({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Hl = { isMounted: function(n) {
    return (n = n._reactInternals) ? Wn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Bt(), y = qr(n), k = hr(d, y);
    k.payload = o, l != null && (k.callback = l), o = Yr(n, k, y), o !== null && (jn(o, n, y, d), Tl(o, n, y));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Bt(), y = qr(n), k = hr(d, y);
    k.tag = 1, k.payload = o, l != null && (k.callback = l), o = Yr(n, k, y), o !== null && (jn(o, n, y, d), Tl(o, n, y));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Bt(), d = qr(n), y = hr(l, d);
    y.tag = 2, o != null && (y.callback = o), o = Yr(n, y, d), o !== null && (jn(o, n, d, l), Tl(o, n, d));
  } };
  function p0(n, o, l, d, y, k, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, k, P) : o.prototype && o.prototype.isPureReactComponent ? !Os(l, d) || !Os(y, k) : !0;
  }
  function h0(n, o, l) {
    var d = !1, y = Br, k = o.contextType;
    return typeof k == "object" && k !== null ? k = gn(k) : (y = Yt(o) ? So : zt.current, d = o.contextTypes, k = (d = d != null) ? Ci(n, y) : Br), o = new o(l, k), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Hl, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = y, n.__reactInternalMemoizedMaskedChildContext = k), o;
  }
  function m0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Hl.enqueueReplaceState(o, o.state, null);
  }
  function pf(n, o, l, d) {
    var y = n.stateNode;
    y.props = l, y.state = n.memoizedState, y.refs = {}, Zd(n);
    var k = o.contextType;
    typeof k == "object" && k !== null ? y.context = gn(k) : (k = Yt(o) ? So : zt.current, y.context = Ci(n, k)), y.state = n.memoizedState, k = o.getDerivedStateFromProps, typeof k == "function" && (ff(n, o, k, l), y.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof y.getSnapshotBeforeUpdate == "function" || typeof y.UNSAFE_componentWillMount != "function" && typeof y.componentWillMount != "function" || (o = y.state, typeof y.componentWillMount == "function" && y.componentWillMount(), typeof y.UNSAFE_componentWillMount == "function" && y.UNSAFE_componentWillMount(), o !== y.state && Hl.enqueueReplaceState(y, y.state, null), Dl(n, l, y, d), y.state = n.memoizedState), typeof y.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Ti(n, o) {
    try {
      var l = "", d = o;
      do
        l += J(d), d = d.return;
      while (d);
      var y = l;
    } catch (k) {
      y = `
Error generating stack: ` + k.message + `
` + k.stack;
    }
    return { value: n, source: o, stack: y, digest: null };
  }
  function hf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function mf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var xC = typeof WeakMap == "function" ? WeakMap : Map;
  function g0(n, o, l) {
    l = hr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      Xl || (Xl = !0, Rf = d), mf(n, o);
    }, l;
  }
  function y0(n, o, l) {
    l = hr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var y = o.value;
      l.payload = function() {
        return d(y);
      }, l.callback = function() {
        mf(n, o);
      };
    }
    var k = n.stateNode;
    return k !== null && typeof k.componentDidCatch == "function" && (l.callback = function() {
      mf(n, o), typeof d != "function" && (Xr === null ? Xr = /* @__PURE__ */ new Set([this]) : Xr.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function v0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new xC();
      var y = /* @__PURE__ */ new Set();
      d.set(o, y);
    } else y = d.get(o), y === void 0 && (y = /* @__PURE__ */ new Set(), d.set(o, y));
    y.has(l) || (y.add(l), n = TC.bind(null, n, o, l), o.then(n, n));
  }
  function x0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function w0(n, o, l, d, y) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = hr(-1, 1), o.tag = 2, Yr(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = y, n);
  }
  var wC = N.ReactCurrentOwner, Gt = !1;
  function Vt(n, o, l, d) {
    o.child = n === null ? Fg(o, null, l, d) : Pi(o, n.child, l, d);
  }
  function b0(n, o, l, d, y) {
    l = l.render;
    var k = o.ref;
    return Ii(o, y), d = sf(n, o, l, d, k, y), l = af(), n !== null && !Gt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, mr(n, o, y)) : (et && l && Vd(o), o.flags |= 1, Vt(n, o, d, y), o.child);
  }
  function k0(n, o, l, d, y) {
    if (n === null) {
      var k = l.type;
      return typeof k == "function" && !Of(k) && k.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = k, _0(n, o, k, d, y)) : (n = ec(l.type, null, d, o, o.mode, y), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (k = n.child, (n.lanes & y) === 0) {
      var P = k.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Os, l(P, d) && n.ref === o.ref) return mr(n, o, y);
    }
    return o.flags |= 1, n = Zr(k, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function _0(n, o, l, d, y) {
    if (n !== null) {
      var k = n.memoizedProps;
      if (Os(k, d) && n.ref === o.ref) if (Gt = !1, o.pendingProps = d = k, (n.lanes & y) !== 0) (n.flags & 131072) !== 0 && (Gt = !0);
      else return o.lanes = n.lanes, mr(n, o, y);
    }
    return gf(n, o, l, d, y);
  }
  function S0(n, o, l) {
    var d = o.pendingProps, y = d.children, k = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ke(Ai, sn), sn |= l;
    else {
      if ((l & 1073741824) === 0) return n = k !== null ? k.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, Ke(Ai, sn), sn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = k !== null ? k.baseLanes : l, Ke(Ai, sn), sn |= d;
    }
    else k !== null ? (d = k.baseLanes | l, o.memoizedState = null) : d = l, Ke(Ai, sn), sn |= d;
    return Vt(n, o, y, l), o.child;
  }
  function C0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function gf(n, o, l, d, y) {
    var k = Yt(l) ? So : zt.current;
    return k = Ci(o, k), Ii(o, y), l = sf(n, o, l, d, k, y), d = af(), n !== null && !Gt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, mr(n, o, y)) : (et && d && Vd(o), o.flags |= 1, Vt(n, o, l, y), o.child);
  }
  function E0(n, o, l, d, y) {
    if (Yt(l)) {
      var k = !0;
      Cl(o);
    } else k = !1;
    if (Ii(o, y), o.stateNode === null) Bl(n, o), h0(o, l, d), pf(o, l, d, y), d = !0;
    else if (n === null) {
      var P = o.stateNode, V = o.memoizedProps;
      P.props = V;
      var Y = P.context, ie = l.contextType;
      typeof ie == "object" && ie !== null ? ie = gn(ie) : (ie = Yt(l) ? So : zt.current, ie = Ci(o, ie));
      var de = l.getDerivedStateFromProps, pe = typeof de == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      pe || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (V !== d || Y !== ie) && m0(o, P, d, ie), Ur = !1;
      var ue = o.memoizedState;
      P.state = ue, Dl(o, d, P, y), Y = o.memoizedState, V !== d || ue !== Y || Ut.current || Ur ? (typeof de == "function" && (ff(o, l, de, d), Y = o.memoizedState), (V = Ur || p0(o, l, V, d, ue, Y, ie)) ? (pe || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = Y), P.props = d, P.state = Y, P.context = ie, d = V) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, Vg(n, o), V = o.memoizedProps, ie = o.type === o.elementType ? V : Pn(o.type, V), P.props = ie, pe = o.pendingProps, ue = P.context, Y = l.contextType, typeof Y == "object" && Y !== null ? Y = gn(Y) : (Y = Yt(l) ? So : zt.current, Y = Ci(o, Y));
      var we = l.getDerivedStateFromProps;
      (de = typeof we == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (V !== pe || ue !== Y) && m0(o, P, d, Y), Ur = !1, ue = o.memoizedState, P.state = ue, Dl(o, d, P, y);
      var Se = o.memoizedState;
      V !== pe || ue !== Se || Ut.current || Ur ? (typeof we == "function" && (ff(o, l, we, d), Se = o.memoizedState), (ie = Ur || p0(o, l, ie, d, ue, Se, Y) || !1) ? (de || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Se, Y), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Se, Y)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Se), P.props = d, P.state = Se, P.context = Y, d = ie) : (typeof P.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return yf(n, o, l, d, k, y);
  }
  function yf(n, o, l, d, y, k) {
    C0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return y && Ig(o, l, !1), mr(n, o, k);
    d = o.stateNode, wC.current = o;
    var V = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = Pi(o, n.child, null, k), o.child = Pi(o, null, V, k)) : Vt(n, o, V, k), o.memoizedState = d.state, y && Ig(o, l, !0), o.child;
  }
  function N0(n) {
    var o = n.stateNode;
    o.pendingContext ? Pg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Pg(n, o.context, !1), Jd(n, o.containerInfo);
  }
  function M0(n, o, l, d, y) {
    return Mi(), Yd(y), o.flags |= 256, Vt(n, o, l, d), o.child;
  }
  var vf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function xf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function P0(n, o, l) {
    var d = o.pendingProps, y = rt.current, k = !1, P = (o.flags & 128) !== 0, V;
    if ((V = P) || (V = n !== null && n.memoizedState === null ? !1 : (y & 2) !== 0), V ? (k = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (y |= 1), Ke(rt, y & 1), n === null)
      return Ud(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, k ? (d = o.mode, k = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && k !== null ? (k.childLanes = 0, k.pendingProps = P) : k = tc(P, d, 0, null), n = Do(n, d, l, null), k.return = o, n.return = o, k.sibling = n, o.child = k, o.child.memoizedState = xf(l), o.memoizedState = vf, n) : wf(o, P));
    if (y = n.memoizedState, y !== null && (V = y.dehydrated, V !== null)) return bC(n, o, P, d, V, y, l);
    if (k) {
      k = d.fallback, P = o.mode, y = n.child, V = y.sibling;
      var Y = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== y ? (d = o.child, d.childLanes = 0, d.pendingProps = Y, o.deletions = null) : (d = Zr(y, Y), d.subtreeFlags = y.subtreeFlags & 14680064), V !== null ? k = Zr(V, k) : (k = Do(k, P, l, null), k.flags |= 2), k.return = o, d.return = o, d.sibling = k, o.child = d, d = k, k = o.child, P = n.child.memoizedState, P = P === null ? xf(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, k.memoizedState = P, k.childLanes = n.childLanes & ~l, o.memoizedState = vf, d;
    }
    return k = n.child, n = k.sibling, d = Zr(k, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function wf(n, o) {
    return o = tc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Vl(n, o, l, d) {
    return d !== null && Yd(d), Pi(o, n.child, null, l), n = wf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function bC(n, o, l, d, y, k, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = hf(Error(r(422))), Vl(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (k = d.fallback, y = o.mode, d = tc({ mode: "visible", children: d.children }, y, 0, null), k = Do(k, y, P, null), k.flags |= 2, d.return = o, k.return = o, d.sibling = k, o.child = d, (o.mode & 1) !== 0 && Pi(o, n.child, null, P), o.child.memoizedState = xf(P), o.memoizedState = vf, k);
    if ((o.mode & 1) === 0) return Vl(n, o, P, null);
    if (y.data === "$!") {
      if (d = y.nextSibling && y.nextSibling.dataset, d) var V = d.dgst;
      return d = V, k = Error(r(419)), d = hf(k, d, void 0), Vl(n, o, P, d);
    }
    if (V = (P & n.childLanes) !== 0, Gt || V) {
      if (d = Ct, d !== null) {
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
        y = (y & (d.suspendedLanes | P)) !== 0 ? 0 : y, y !== 0 && y !== k.retryLane && (k.retryLane = y, pr(n, y), jn(d, n, y, -1));
      }
      return zf(), d = hf(Error(r(421))), Vl(n, o, P, d);
    }
    return y.data === "$?" ? (o.flags |= 128, o.child = n.child, o = DC.bind(null, n), y._reactRetry = o, null) : (n = k.treeContext, on = Hr(y.nextSibling), rn = o, et = !0, Mn = null, n !== null && (hn[mn++] = dr, hn[mn++] = fr, hn[mn++] = Co, dr = n.id, fr = n.overflow, Co = o), o = wf(o, d.children), o.flags |= 4096, o);
  }
  function R0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), qd(n.return, o, l);
  }
  function bf(n, o, l, d, y) {
    var k = n.memoizedState;
    k === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: y } : (k.isBackwards = o, k.rendering = null, k.renderingStartTime = 0, k.last = d, k.tail = l, k.tailMode = y);
  }
  function I0(n, o, l) {
    var d = o.pendingProps, y = d.revealOrder, k = d.tail;
    if (Vt(n, o, d.children, l), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && R0(n, l, o);
        else if (n.tag === 19) R0(n, l, o);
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
        for (l = o.child, y = null; l !== null; ) n = l.alternate, n !== null && Al(n) === null && (y = l), l = l.sibling;
        l = y, l === null ? (y = o.child, o.child = null) : (y = l.sibling, l.sibling = null), bf(o, !1, y, l, k);
        break;
      case "backwards":
        for (l = null, y = o.child, o.child = null; y !== null; ) {
          if (n = y.alternate, n !== null && Al(n) === null) {
            o.child = y;
            break;
          }
          n = y.sibling, y.sibling = l, l = y, y = n;
        }
        bf(o, !0, l, null, k);
        break;
      case "together":
        bf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Bl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function mr(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), Ro |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = Zr(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = Zr(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function kC(n, o, l) {
    switch (o.tag) {
      case 3:
        N0(o), Mi();
        break;
      case 5:
        Ug(o);
        break;
      case 1:
        Yt(o.type) && Cl(o);
        break;
      case 4:
        Jd(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, y = o.memoizedProps.value;
        Ke(Il, d._currentValue), d._currentValue = y;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (Ke(rt, rt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? P0(n, o, l) : (Ke(rt, rt.current & 1), n = mr(n, o, l), n !== null ? n.sibling : null);
        Ke(rt, rt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return I0(n, o, l);
          o.flags |= 128;
        }
        if (y = o.memoizedState, y !== null && (y.rendering = null, y.tail = null, y.lastEffect = null), Ke(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, S0(n, o, l);
    }
    return mr(n, o, l);
  }
  var j0, kf, T0, D0;
  j0 = function(n, o) {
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
  }, kf = function() {
  }, T0 = function(n, o, l, d) {
    var y = n.memoizedProps;
    if (y !== d) {
      n = o.stateNode, Mo(Yn.current);
      var k = null;
      switch (l) {
        case "input":
          y = fe(n, y), d = fe(n, d), k = [];
          break;
        case "select":
          y = T({}, y, { value: void 0 }), d = T({}, d, { value: void 0 }), k = [];
          break;
        case "textarea":
          y = Tt(n, y), d = Tt(n, d), k = [];
          break;
        default:
          typeof y.onClick != "function" && typeof d.onClick == "function" && (n.onclick = kl);
      }
      Jt(l, d);
      var P;
      l = null;
      for (ie in y) if (!d.hasOwnProperty(ie) && y.hasOwnProperty(ie) && y[ie] != null) if (ie === "style") {
        var V = y[ie];
        for (P in V) V.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else ie !== "dangerouslySetInnerHTML" && ie !== "children" && ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && ie !== "autoFocus" && (s.hasOwnProperty(ie) ? k || (k = []) : (k = k || []).push(ie, null));
      for (ie in d) {
        var Y = d[ie];
        if (V = y != null ? y[ie] : void 0, d.hasOwnProperty(ie) && Y !== V && (Y != null || V != null)) if (ie === "style") if (V) {
          for (P in V) !V.hasOwnProperty(P) || Y && Y.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in Y) Y.hasOwnProperty(P) && V[P] !== Y[P] && (l || (l = {}), l[P] = Y[P]);
        } else l || (k || (k = []), k.push(
          ie,
          l
        )), l = Y;
        else ie === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, V = V ? V.__html : void 0, Y != null && V !== Y && (k = k || []).push(ie, Y)) : ie === "children" ? typeof Y != "string" && typeof Y != "number" || (k = k || []).push(ie, "" + Y) : ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && (s.hasOwnProperty(ie) ? (Y != null && ie === "onScroll" && Qe("scroll", n), k || V === Y || (k = [])) : (k = k || []).push(ie, Y));
      }
      l && (k = k || []).push("style", l);
      var ie = k;
      (o.updateQueue = ie) && (o.flags |= 4);
    }
  }, D0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function Zs(n, o) {
    if (!et) switch (n.tailMode) {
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
  function Lt(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, l = 0, d = 0;
    if (o) for (var y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags & 14680064, d |= y.flags & 14680064, y.return = n, y = y.sibling;
    else for (y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags, d |= y.flags, y.return = n, y = y.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function _C(n, o, l) {
    var d = o.pendingProps;
    switch (Bd(o), o.tag) {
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
        return Lt(o), null;
      case 1:
        return Yt(o.type) && Sl(), Lt(o), null;
      case 3:
        return d = o.stateNode, ji(), Ze(Ut), Ze(zt), nf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Pl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Mn !== null && (Tf(Mn), Mn = null))), kf(n, o), Lt(o), null;
      case 5:
        ef(o);
        var y = Mo(Gs.current);
        if (l = o.type, n !== null && o.stateNode != null) T0(n, o, l, d, y), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Lt(o), null;
          }
          if (n = Mo(Yn.current), Pl(o)) {
            d = o.stateNode, l = o.type;
            var k = o.memoizedProps;
            switch (d[Un] = o, d[Vs] = k, n = (o.mode & 1) !== 0, l) {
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
                for (y = 0; y < $s.length; y++) Qe($s[y], d);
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
                Zt(d, k), Qe("invalid", d);
            }
            Jt(l, k), y = null;
            for (var P in k) if (k.hasOwnProperty(P)) {
              var V = k[P];
              P === "children" ? typeof V == "string" ? d.textContent !== V && (k.suppressHydrationWarning !== !0 && bl(d.textContent, V, n), y = ["children", V]) : typeof V == "number" && d.textContent !== "" + V && (k.suppressHydrationWarning !== !0 && bl(
                d.textContent,
                V,
                n
              ), y = ["children", "" + V]) : s.hasOwnProperty(P) && V != null && P === "onScroll" && Qe("scroll", d);
            }
            switch (l) {
              case "input":
                ge(d), tt(d, k, !0);
                break;
              case "textarea":
                ge(d), ft(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof k.onClick == "function" && (d.onclick = kl);
            }
            d = y, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = y.nodeType === 9 ? y : y.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Ht(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[Un] = o, n[Vs] = d, j0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = fn(l, d), l) {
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
                  for (y = 0; y < $s.length; y++) Qe($s[y], n);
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
                  n._wrapperState = { wasMultiple: !!d.multiple }, y = T({}, d, { value: void 0 }), Qe("invalid", n);
                  break;
                case "textarea":
                  Zt(n, d), y = Tt(n, d), Qe("invalid", n);
                  break;
                default:
                  y = d;
              }
              Jt(l, y), V = y;
              for (k in V) if (V.hasOwnProperty(k)) {
                var Y = V[k];
                k === "style" ? Bn(n, Y) : k === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, Y != null && ve(n, Y)) : k === "children" ? typeof Y == "string" ? (l !== "textarea" || Y !== "") && Ee(n, Y) : typeof Y == "number" && Ee(n, "" + Y) : k !== "suppressContentEditableWarning" && k !== "suppressHydrationWarning" && k !== "autoFocus" && (s.hasOwnProperty(k) ? Y != null && k === "onScroll" && Qe("scroll", n) : Y != null && E(n, k, Y, P));
              }
              switch (l) {
                case "input":
                  ge(n), tt(n, d, !1);
                  break;
                case "textarea":
                  ge(n), ft(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + K(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, k = d.value, k != null ? st(n, !!d.multiple, k, !1) : d.defaultValue != null && st(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof y.onClick == "function" && (n.onclick = kl);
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
        return Lt(o), null;
      case 6:
        if (n && o.stateNode != null) D0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = Mo(Gs.current), Mo(Yn.current), Pl(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[Un] = o, (k = d.nodeValue !== l) && (n = rn, n !== null)) switch (n.tag) {
              case 3:
                bl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && bl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            k && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[Un] = o, o.stateNode = d;
        }
        return Lt(o), null;
      case 13:
        if (Ze(rt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (et && on !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Og(), Mi(), o.flags |= 98560, k = !1;
          else if (k = Pl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!k) throw Error(r(318));
              if (k = o.memoizedState, k = k !== null ? k.dehydrated : null, !k) throw Error(r(317));
              k[Un] = o;
            } else Mi(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Lt(o), k = !1;
          } else Mn !== null && (Tf(Mn), Mn = null), k = !0;
          if (!k) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (rt.current & 1) !== 0 ? vt === 0 && (vt = 3) : zf())), o.updateQueue !== null && (o.flags |= 4), Lt(o), null);
      case 4:
        return ji(), kf(n, o), n === null && Fs(o.stateNode.containerInfo), Lt(o), null;
      case 10:
        return Kd(o.type._context), Lt(o), null;
      case 17:
        return Yt(o.type) && Sl(), Lt(o), null;
      case 19:
        if (Ze(rt), k = o.memoizedState, k === null) return Lt(o), null;
        if (d = (o.flags & 128) !== 0, P = k.rendering, P === null) if (d) Zs(k, !1);
        else {
          if (vt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = Al(n), P !== null) {
              for (o.flags |= 128, Zs(k, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) k = l, n = d, k.flags &= 14680066, P = k.alternate, P === null ? (k.childLanes = 0, k.lanes = n, k.child = null, k.subtreeFlags = 0, k.memoizedProps = null, k.memoizedState = null, k.updateQueue = null, k.dependencies = null, k.stateNode = null) : (k.childLanes = P.childLanes, k.lanes = P.lanes, k.child = P.child, k.subtreeFlags = 0, k.deletions = null, k.memoizedProps = P.memoizedProps, k.memoizedState = P.memoizedState, k.updateQueue = P.updateQueue, k.type = P.type, n = P.dependencies, k.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Ke(rt, rt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          k.tail !== null && nt() > zi && (o.flags |= 128, d = !0, Zs(k, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Al(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), Zs(k, !0), k.tail === null && k.tailMode === "hidden" && !P.alternate && !et) return Lt(o), null;
          } else 2 * nt() - k.renderingStartTime > zi && l !== 1073741824 && (o.flags |= 128, d = !0, Zs(k, !1), o.lanes = 4194304);
          k.isBackwards ? (P.sibling = o.child, o.child = P) : (l = k.last, l !== null ? l.sibling = P : o.child = P, k.last = P);
        }
        return k.tail !== null ? (o = k.tail, k.rendering = o, k.tail = o.sibling, k.renderingStartTime = nt(), o.sibling = null, l = rt.current, Ke(rt, d ? l & 1 | 2 : l & 1), o) : (Lt(o), null);
      case 22:
      case 23:
        return Af(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (sn & 1073741824) !== 0 && (Lt(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Lt(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function SC(n, o) {
    switch (Bd(o), o.tag) {
      case 1:
        return Yt(o.type) && Sl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return ji(), Ze(Ut), Ze(zt), nf(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return ef(o), null;
      case 13:
        if (Ze(rt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          Mi();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return Ze(rt), null;
      case 4:
        return ji(), null;
      case 10:
        return Kd(o.type._context), null;
      case 22:
      case 23:
        return Af(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Wl = !1, $t = !1, CC = typeof WeakSet == "function" ? WeakSet : Set, ke = null;
  function Di(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      at(n, o, d);
    }
    else l.current = null;
  }
  function _f(n, o, l) {
    try {
      l();
    } catch (d) {
      at(n, o, d);
    }
  }
  var A0 = !1;
  function EC(n, o) {
    if (Dd = ul, n = pg(), Ed(n)) {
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
          var P = 0, V = -1, Y = -1, ie = 0, de = 0, pe = n, ue = null;
          t: for (; ; ) {
            for (var we; pe !== l || y !== 0 && pe.nodeType !== 3 || (V = P + y), pe !== k || d !== 0 && pe.nodeType !== 3 || (Y = P + d), pe.nodeType === 3 && (P += pe.nodeValue.length), (we = pe.firstChild) !== null; )
              ue = pe, pe = we;
            for (; ; ) {
              if (pe === n) break t;
              if (ue === l && ++ie === y && (V = P), ue === k && ++de === d && (Y = P), (we = pe.nextSibling) !== null) break;
              pe = ue, ue = pe.parentNode;
            }
            pe = we;
          }
          l = V === -1 || Y === -1 ? null : { start: V, end: Y };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ad = { focusedElem: n, selectionRange: l }, ul = !1, ke = o; ke !== null; ) if (o = ke, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, ke = n;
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
              var Ce = Se.memoizedProps, lt = Se.memoizedState, te = o.stateNode, X = te.getSnapshotBeforeUpdate(o.elementType === o.type ? Ce : Pn(o.type, Ce), lt);
              te.__reactInternalSnapshotBeforeUpdate = X;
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
    return Se = A0, A0 = !1, Se;
  }
  function Js(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var y = d = d.next;
      do {
        if ((y.tag & n) === n) {
          var k = y.destroy;
          y.destroy = void 0, k !== void 0 && _f(o, l, k);
        }
        y = y.next;
      } while (y !== d);
    }
  }
  function Ul(n, o) {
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
  function Sf(n) {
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
  function z0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, z0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[Un], delete o[Vs], delete o[$d], delete o[lC], delete o[cC])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function O0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function L0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || O0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Cf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = kl));
    else if (d !== 4 && (n = n.child, n !== null)) for (Cf(n, o, l), n = n.sibling; n !== null; ) Cf(n, o, l), n = n.sibling;
  }
  function Ef(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Ef(n, o, l), n = n.sibling; n !== null; ) Ef(n, o, l), n = n.sibling;
  }
  var Rt = null, Rn = !1;
  function Gr(n, o, l) {
    for (l = l.child; l !== null; ) $0(n, o, l), l = l.sibling;
  }
  function $0(n, o, l) {
    if (en && typeof en.onCommitFiberUnmount == "function") try {
      en.onCommitFiberUnmount(fi, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        $t || Di(l, o);
      case 6:
        var d = Rt, y = Rn;
        Rt = null, Gr(n, o, l), Rt = d, Rn = y, Rt !== null && (Rn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Rt.removeChild(l.stateNode));
        break;
      case 18:
        Rt !== null && (Rn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? Ld(n.parentNode, l) : n.nodeType === 1 && Ld(n, l), Is(n)) : Ld(Rt, l.stateNode));
        break;
      case 4:
        d = Rt, y = Rn, Rt = l.stateNode.containerInfo, Rn = !0, Gr(n, o, l), Rt = d, Rn = y;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!$t && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          y = d = d.next;
          do {
            var k = y, P = k.destroy;
            k = k.tag, P !== void 0 && ((k & 2) !== 0 || (k & 4) !== 0) && _f(l, o, P), y = y.next;
          } while (y !== d);
        }
        Gr(n, o, l);
        break;
      case 1:
        if (!$t && (Di(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (V) {
          at(l, o, V);
        }
        Gr(n, o, l);
        break;
      case 21:
        Gr(n, o, l);
        break;
      case 22:
        l.mode & 1 ? ($t = (d = $t) || l.memoizedState !== null, Gr(n, o, l), $t = d) : Gr(n, o, l);
        break;
      default:
        Gr(n, o, l);
    }
  }
  function F0(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new CC()), o.forEach(function(d) {
        var y = AC.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(y, y));
      });
    }
  }
  function In(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var y = l[d];
      try {
        var k = n, P = o, V = P;
        e: for (; V !== null; ) {
          switch (V.tag) {
            case 5:
              Rt = V.stateNode, Rn = !1;
              break e;
            case 3:
              Rt = V.stateNode.containerInfo, Rn = !0;
              break e;
            case 4:
              Rt = V.stateNode.containerInfo, Rn = !0;
              break e;
          }
          V = V.return;
        }
        if (Rt === null) throw Error(r(160));
        $0(k, P, y), Rt = null, Rn = !1;
        var Y = y.alternate;
        Y !== null && (Y.return = null), y.return = null;
      } catch (ie) {
        at(y, o, ie);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) H0(o, n), o = o.sibling;
  }
  function H0(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (In(o, n), Xn(n), d & 4) {
          try {
            Js(3, n, n.return), Ul(3, n);
          } catch (Ce) {
            at(n, n.return, Ce);
          }
          try {
            Js(5, n, n.return);
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 1:
        In(o, n), Xn(n), d & 512 && l !== null && Di(l, l.return);
        break;
      case 5:
        if (In(o, n), Xn(n), d & 512 && l !== null && Di(l, l.return), n.flags & 32) {
          var y = n.stateNode;
          try {
            Ee(y, "");
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        if (d & 4 && (y = n.stateNode, y != null)) {
          var k = n.memoizedProps, P = l !== null ? l.memoizedProps : k, V = n.type, Y = n.updateQueue;
          if (n.updateQueue = null, Y !== null) try {
            V === "input" && k.type === "radio" && k.name != null && Te(y, k), fn(V, P);
            var ie = fn(V, k);
            for (P = 0; P < Y.length; P += 2) {
              var de = Y[P], pe = Y[P + 1];
              de === "style" ? Bn(y, pe) : de === "dangerouslySetInnerHTML" ? ve(y, pe) : de === "children" ? Ee(y, pe) : E(y, de, pe, ie);
            }
            switch (V) {
              case "input":
                Re(y, k);
                break;
              case "textarea":
                Dt(y, k);
                break;
              case "select":
                var ue = y._wrapperState.wasMultiple;
                y._wrapperState.wasMultiple = !!k.multiple;
                var we = k.value;
                we != null ? st(y, !!k.multiple, we, !1) : ue !== !!k.multiple && (k.defaultValue != null ? st(
                  y,
                  !!k.multiple,
                  k.defaultValue,
                  !0
                ) : st(y, !!k.multiple, k.multiple ? [] : "", !1));
            }
            y[Vs] = k;
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 6:
        if (In(o, n), Xn(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          y = n.stateNode, k = n.memoizedProps;
          try {
            y.nodeValue = k;
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 3:
        if (In(o, n), Xn(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Is(o.containerInfo);
        } catch (Ce) {
          at(n, n.return, Ce);
        }
        break;
      case 4:
        In(o, n), Xn(n);
        break;
      case 13:
        In(o, n), Xn(n), y = n.child, y.flags & 8192 && (k = y.memoizedState !== null, y.stateNode.isHidden = k, !k || y.alternate !== null && y.alternate.memoizedState !== null || (Pf = nt())), d & 4 && F0(n);
        break;
      case 22:
        if (de = l !== null && l.memoizedState !== null, n.mode & 1 ? ($t = (ie = $t) || de, In(o, n), $t = ie) : In(o, n), Xn(n), d & 8192) {
          if (ie = n.memoizedState !== null, (n.stateNode.isHidden = ie) && !de && (n.mode & 1) !== 0) for (ke = n, de = n.child; de !== null; ) {
            for (pe = ke = de; ke !== null; ) {
              switch (ue = ke, we = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Js(4, ue, ue.return);
                  break;
                case 1:
                  Di(ue, ue.return);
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
                  Di(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    W0(pe);
                    continue;
                  }
              }
              we !== null ? (we.return = ue, ke = we) : W0(pe);
            }
            de = de.sibling;
          }
          e: for (de = null, pe = n; ; ) {
            if (pe.tag === 5) {
              if (de === null) {
                de = pe;
                try {
                  y = pe.stateNode, ie ? (k = y.style, typeof k.setProperty == "function" ? k.setProperty("display", "none", "important") : k.display = "none") : (V = pe.stateNode, Y = pe.memoizedProps.style, P = Y != null && Y.hasOwnProperty("display") ? Y.display : null, V.style.display = Ye("display", P));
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
        In(o, n), Xn(n), d & 4 && F0(n);
        break;
      case 21:
        break;
      default:
        In(
          o,
          n
        ), Xn(n);
    }
  }
  function Xn(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (O0(l)) {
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
            d.flags & 32 && (Ee(y, ""), d.flags &= -33);
            var k = L0(n);
            Ef(n, k, y);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, V = L0(n);
            Cf(n, V, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (Y) {
        at(n, n.return, Y);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function NC(n, o, l) {
    ke = n, V0(n);
  }
  function V0(n, o, l) {
    for (var d = (n.mode & 1) !== 0; ke !== null; ) {
      var y = ke, k = y.child;
      if (y.tag === 22 && d) {
        var P = y.memoizedState !== null || Wl;
        if (!P) {
          var V = y.alternate, Y = V !== null && V.memoizedState !== null || $t;
          V = Wl;
          var ie = $t;
          if (Wl = P, ($t = Y) && !ie) for (ke = y; ke !== null; ) P = ke, Y = P.child, P.tag === 22 && P.memoizedState !== null ? U0(y) : Y !== null ? (Y.return = P, ke = Y) : U0(y);
          for (; k !== null; ) ke = k, V0(k), k = k.sibling;
          ke = y, Wl = V, $t = ie;
        }
        B0(n);
      } else (y.subtreeFlags & 8772) !== 0 && k !== null ? (k.return = y, ke = k) : B0(n);
    }
  }
  function B0(n) {
    for (; ke !== null; ) {
      var o = ke;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              $t || Ul(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !$t) if (l === null) d.componentDidMount();
              else {
                var y = o.elementType === o.type ? l.memoizedProps : Pn(o.type, l.memoizedProps);
                d.componentDidUpdate(y, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var k = o.updateQueue;
              k !== null && Wg(o, k, d);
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
                Wg(o, P, l);
              }
              break;
            case 5:
              var V = o.stateNode;
              if (l === null && o.flags & 4) {
                l = V;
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
                    var pe = de.dehydrated;
                    pe !== null && Is(pe);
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
          $t || o.flags & 512 && Sf(o);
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
  function W0(n) {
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
  function U0(n) {
    for (; ke !== null; ) {
      var o = ke;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              Ul(4, o);
            } catch (Y) {
              at(o, l, Y);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var y = o.return;
              try {
                d.componentDidMount();
              } catch (Y) {
                at(o, y, Y);
              }
            }
            var k = o.return;
            try {
              Sf(o);
            } catch (Y) {
              at(o, k, Y);
            }
            break;
          case 5:
            var P = o.return;
            try {
              Sf(o);
            } catch (Y) {
              at(o, P, Y);
            }
        }
      } catch (Y) {
        at(o, o.return, Y);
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
  var MC = Math.ceil, Yl = N.ReactCurrentDispatcher, Nf = N.ReactCurrentOwner, vn = N.ReactCurrentBatchConfig, Ve = 0, Ct = null, ht = null, It = 0, sn = 0, Ai = Vr(0), vt = 0, ea = null, Ro = 0, Gl = 0, Mf = 0, ta = null, Xt = null, Pf = 0, zi = 1 / 0, gr = null, Xl = !1, Rf = null, Xr = null, Kl = !1, Kr = null, ql = 0, na = 0, If = null, Ql = -1, Zl = 0;
  function Bt() {
    return (Ve & 6) !== 0 ? nt() : Ql !== -1 ? Ql : Ql = nt();
  }
  function qr(n) {
    return (n.mode & 1) === 0 ? 1 : (Ve & 2) !== 0 && It !== 0 ? It & -It : dC.transition !== null ? (Zl === 0 && (Zl = al()), Zl) : (n = Ge, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Gm(n.type)), n);
  }
  function jn(n, o, l, d) {
    if (50 < na) throw na = 0, If = null, Error(r(185));
    ko(n, l, d), ((Ve & 2) === 0 || n !== Ct) && (n === Ct && ((Ve & 2) === 0 && (Gl |= l), vt === 4 && Qr(n, It)), Kt(n, d), l === 1 && Ve === 0 && (o.mode & 1) === 0 && (zi = nt() + 500, El && Wr()));
  }
  function Kt(n, o) {
    var l = n.callbackNode;
    sl(n, o);
    var d = lr(n, n === Ct ? It : 0);
    if (d === 0) l !== null && nl(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && nl(l), o === 1) n.tag === 0 ? uC(G0.bind(null, n)) : jg(G0.bind(null, n)), sC(function() {
        (Ve & 6) === 0 && Wr();
      }), l = null;
      else {
        switch ($m(d)) {
          case 1:
            l = Cs;
            break;
          case 4:
            l = ol;
            break;
          case 16:
            l = di;
            break;
          case 536870912:
            l = il;
            break;
          default:
            l = di;
        }
        l = ty(l, Y0.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function Y0(n, o) {
    if (Ql = -1, Zl = 0, (Ve & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Oi() && n.callbackNode !== l) return null;
    var d = lr(n, n === Ct ? It : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = Jl(n, d);
    else {
      o = d;
      var y = Ve;
      Ve |= 2;
      var k = K0();
      (Ct !== n || It !== o) && (gr = null, zi = nt() + 500, jo(n, o));
      do
        try {
          IC();
          break;
        } catch (V) {
          X0(n, V);
        }
      while (!0);
      Xd(), Yl.current = k, Ve = y, ht !== null ? o = 0 : (Ct = null, It = 0, o = vt);
    }
    if (o !== 0) {
      if (o === 2 && (y = Es(n), y !== 0 && (d = y, o = jf(n, y))), o === 1) throw l = ea, jo(n, 0), Qr(n, d), Kt(n, nt()), l;
      if (o === 6) Qr(n, d);
      else {
        if (y = n.current.alternate, (d & 30) === 0 && !PC(y) && (o = Jl(n, d), o === 2 && (k = Es(n), k !== 0 && (d = k, o = jf(n, k))), o === 1)) throw l = ea, jo(n, 0), Qr(n, d), Kt(n, nt()), l;
        switch (n.finishedWork = y, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            To(n, Xt, gr);
            break;
          case 3:
            if (Qr(n, d), (d & 130023424) === d && (o = Pf + 500 - nt(), 10 < o)) {
              if (lr(n, 0) !== 0) break;
              if (y = n.suspendedLanes, (y & d) !== d) {
                Bt(), n.pingedLanes |= n.suspendedLanes & y;
                break;
              }
              n.timeoutHandle = Od(To.bind(null, n, Xt, gr), o);
              break;
            }
            To(n, Xt, gr);
            break;
          case 4:
            if (Qr(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, y = -1; 0 < d; ) {
              var P = 31 - tn(d);
              k = 1 << P, P = o[P], P > y && (y = P), d &= ~k;
            }
            if (d = y, d = nt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * MC(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Od(To.bind(null, n, Xt, gr), d);
              break;
            }
            To(n, Xt, gr);
            break;
          case 5:
            To(n, Xt, gr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Kt(n, nt()), n.callbackNode === l ? Y0.bind(null, n) : null;
  }
  function jf(n, o) {
    var l = ta;
    return n.current.memoizedState.isDehydrated && (jo(n, o).flags |= 256), n = Jl(n, o), n !== 2 && (o = Xt, Xt = l, o !== null && Tf(o)), n;
  }
  function Tf(n) {
    Xt === null ? Xt = n : Xt.push.apply(Xt, n);
  }
  function PC(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var y = l[d], k = y.getSnapshot;
          y = y.value;
          try {
            if (!Nn(k(), y)) return !1;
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
  function Qr(n, o) {
    for (o &= ~Mf, o &= ~Gl, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - tn(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function G0(n) {
    if ((Ve & 6) !== 0) throw Error(r(327));
    Oi();
    var o = lr(n, 0);
    if ((o & 1) === 0) return Kt(n, nt()), null;
    var l = Jl(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = Es(n);
      d !== 0 && (o = d, l = jf(n, d));
    }
    if (l === 1) throw l = ea, jo(n, 0), Qr(n, o), Kt(n, nt()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, To(n, Xt, gr), Kt(n, nt()), null;
  }
  function Df(n, o) {
    var l = Ve;
    Ve |= 1;
    try {
      return n(o);
    } finally {
      Ve = l, Ve === 0 && (zi = nt() + 500, El && Wr());
    }
  }
  function Io(n) {
    Kr !== null && Kr.tag === 0 && (Ve & 6) === 0 && Oi();
    var o = Ve;
    Ve |= 1;
    var l = vn.transition, d = Ge;
    try {
      if (vn.transition = null, Ge = 1, n) return n();
    } finally {
      Ge = d, vn.transition = l, Ve = o, (Ve & 6) === 0 && Wr();
    }
  }
  function Af() {
    sn = Ai.current, Ze(Ai);
  }
  function jo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, iC(l)), ht !== null) for (l = ht.return; l !== null; ) {
      var d = l;
      switch (Bd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Sl();
          break;
        case 3:
          ji(), Ze(Ut), Ze(zt), nf();
          break;
        case 5:
          ef(d);
          break;
        case 4:
          ji();
          break;
        case 13:
          Ze(rt);
          break;
        case 19:
          Ze(rt);
          break;
        case 10:
          Kd(d.type._context);
          break;
        case 22:
        case 23:
          Af();
      }
      l = l.return;
    }
    if (Ct = n, ht = n = Zr(n.current, null), It = sn = o, vt = 0, ea = null, Mf = Gl = Ro = 0, Xt = ta = null, No !== null) {
      for (o = 0; o < No.length; o++) if (l = No[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var y = d.next, k = l.pending;
        if (k !== null) {
          var P = k.next;
          k.next = y, d.next = P;
        }
        l.pending = d;
      }
      No = null;
    }
    return n;
  }
  function X0(n, o) {
    do {
      var l = ht;
      try {
        if (Xd(), zl.current = Fl, Ol) {
          for (var d = ot.memoizedState; d !== null; ) {
            var y = d.queue;
            y !== null && (y.pending = null), d = d.next;
          }
          Ol = !1;
        }
        if (Po = 0, St = yt = ot = null, Xs = !1, Ks = 0, Nf.current = null, l === null || l.return === null) {
          vt = 1, ea = o, ht = null;
          break;
        }
        e: {
          var k = n, P = l.return, V = l, Y = o;
          if (o = It, V.flags |= 32768, Y !== null && typeof Y == "object" && typeof Y.then == "function") {
            var ie = Y, de = V, pe = de.tag;
            if ((de.mode & 1) === 0 && (pe === 0 || pe === 11 || pe === 15)) {
              var ue = de.alternate;
              ue ? (de.updateQueue = ue.updateQueue, de.memoizedState = ue.memoizedState, de.lanes = ue.lanes) : (de.updateQueue = null, de.memoizedState = null);
            }
            var we = x0(P);
            if (we !== null) {
              we.flags &= -257, w0(we, P, V, k, o), we.mode & 1 && v0(k, ie, o), o = we, Y = ie;
              var Se = o.updateQueue;
              if (Se === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(Y), o.updateQueue = Ce;
              } else Se.add(Y);
              break e;
            } else {
              if ((o & 1) === 0) {
                v0(k, ie, o), zf();
                break e;
              }
              Y = Error(r(426));
            }
          } else if (et && V.mode & 1) {
            var lt = x0(P);
            if (lt !== null) {
              (lt.flags & 65536) === 0 && (lt.flags |= 256), w0(lt, P, V, k, o), Yd(Ti(Y, V));
              break e;
            }
          }
          k = Y = Ti(Y, V), vt !== 4 && (vt = 2), ta === null ? ta = [k] : ta.push(k), k = P;
          do {
            switch (k.tag) {
              case 3:
                k.flags |= 65536, o &= -o, k.lanes |= o;
                var te = g0(k, Y, o);
                Bg(k, te);
                break e;
              case 1:
                V = Y;
                var X = k.type, ne = k.stateNode;
                if ((k.flags & 128) === 0 && (typeof X.getDerivedStateFromError == "function" || ne !== null && typeof ne.componentDidCatch == "function" && (Xr === null || !Xr.has(ne)))) {
                  k.flags |= 65536, o &= -o, k.lanes |= o;
                  var ye = y0(k, V, o);
                  Bg(k, ye);
                  break e;
                }
            }
            k = k.return;
          } while (k !== null);
        }
        Q0(l);
      } catch (Ne) {
        o = Ne, ht === l && l !== null && (ht = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function K0() {
    var n = Yl.current;
    return Yl.current = Fl, n === null ? Fl : n;
  }
  function zf() {
    (vt === 0 || vt === 3 || vt === 2) && (vt = 4), Ct === null || (Ro & 268435455) === 0 && (Gl & 268435455) === 0 || Qr(Ct, It);
  }
  function Jl(n, o) {
    var l = Ve;
    Ve |= 2;
    var d = K0();
    (Ct !== n || It !== o) && (gr = null, jo(n, o));
    do
      try {
        RC();
        break;
      } catch (y) {
        X0(n, y);
      }
    while (!0);
    if (Xd(), Ve = l, Yl.current = d, ht !== null) throw Error(r(261));
    return Ct = null, It = 0, vt;
  }
  function RC() {
    for (; ht !== null; ) q0(ht);
  }
  function IC() {
    for (; ht !== null && !od(); ) q0(ht);
  }
  function q0(n) {
    var o = ey(n.alternate, n, sn);
    n.memoizedProps = n.pendingProps, o === null ? Q0(n) : ht = o, Nf.current = null;
  }
  function Q0(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = _C(l, o, sn), l !== null) {
          ht = l;
          return;
        }
      } else {
        if (l = SC(l, o), l !== null) {
          l.flags &= 32767, ht = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          vt = 6, ht = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        ht = o;
        return;
      }
      ht = o = n;
    } while (o !== null);
    vt === 0 && (vt = 5);
  }
  function To(n, o, l) {
    var d = Ge, y = vn.transition;
    try {
      vn.transition = null, Ge = 1, jC(n, o, l, d);
    } finally {
      vn.transition = y, Ge = d;
    }
    return null;
  }
  function jC(n, o, l, d) {
    do
      Oi();
    while (Kr !== null);
    if ((Ve & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var y = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var k = l.lanes | l.childLanes;
    if (fd(n, k), n === Ct && (ht = Ct = null, It = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || Kl || (Kl = !0, ty(di, function() {
      return Oi(), null;
    })), k = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || k) {
      k = vn.transition, vn.transition = null;
      var P = Ge;
      Ge = 1;
      var V = Ve;
      Ve |= 4, Nf.current = null, EC(n, l), H0(l, n), ZS(Ad), ul = !!Dd, Ad = Dd = null, n.current = l, NC(l), rl(), Ve = V, Ge = P, vn.transition = k;
    } else n.current = l;
    if (Kl && (Kl = !1, Kr = n, ql = y), k = n.pendingLanes, k === 0 && (Xr = null), ad(l.stateNode), Kt(n, nt()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) y = o[l], d(y.value, { componentStack: y.stack, digest: y.digest });
    if (Xl) throw Xl = !1, n = Rf, Rf = null, n;
    return (ql & 1) !== 0 && n.tag !== 0 && Oi(), k = n.pendingLanes, (k & 1) !== 0 ? n === If ? na++ : (na = 0, If = n) : na = 0, Wr(), null;
  }
  function Oi() {
    if (Kr !== null) {
      var n = $m(ql), o = vn.transition, l = Ge;
      try {
        if (vn.transition = null, Ge = 16 > n ? 16 : n, Kr === null) var d = !1;
        else {
          if (n = Kr, Kr = null, ql = 0, (Ve & 6) !== 0) throw Error(r(331));
          var y = Ve;
          for (Ve |= 4, ke = n.current; ke !== null; ) {
            var k = ke, P = k.child;
            if ((ke.flags & 16) !== 0) {
              var V = k.deletions;
              if (V !== null) {
                for (var Y = 0; Y < V.length; Y++) {
                  var ie = V[Y];
                  for (ke = ie; ke !== null; ) {
                    var de = ke;
                    switch (de.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Js(8, de, k);
                    }
                    var pe = de.child;
                    if (pe !== null) pe.return = de, ke = pe;
                    else for (; ke !== null; ) {
                      de = ke;
                      var ue = de.sibling, we = de.return;
                      if (z0(de), de === ie) {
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
                      var lt = Ce.sibling;
                      Ce.sibling = null, Ce = lt;
                    } while (Ce !== null);
                  }
                }
                ke = k;
              }
            }
            if ((k.subtreeFlags & 2064) !== 0 && P !== null) P.return = k, ke = P;
            else e: for (; ke !== null; ) {
              if (k = ke, (k.flags & 2048) !== 0) switch (k.tag) {
                case 0:
                case 11:
                case 15:
                  Js(9, k, k.return);
              }
              var te = k.sibling;
              if (te !== null) {
                te.return = k.return, ke = te;
                break e;
              }
              ke = k.return;
            }
          }
          var X = n.current;
          for (ke = X; ke !== null; ) {
            P = ke;
            var ne = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && ne !== null) ne.return = P, ke = ne;
            else e: for (P = X; ke !== null; ) {
              if (V = ke, (V.flags & 2048) !== 0) try {
                switch (V.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ul(9, V);
                }
              } catch (Ne) {
                at(V, V.return, Ne);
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
          if (Ve = y, Wr(), en && typeof en.onPostCommitFiberRoot == "function") try {
            en.onPostCommitFiberRoot(fi, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Ge = l, vn.transition = o;
      }
    }
    return !1;
  }
  function Z0(n, o, l) {
    o = Ti(l, o), o = g0(n, o, 1), n = Yr(n, o, 1), o = Bt(), n !== null && (ko(n, 1, o), Kt(n, o));
  }
  function at(n, o, l) {
    if (n.tag === 3) Z0(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        Z0(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Xr === null || !Xr.has(d))) {
          n = Ti(l, n), n = y0(o, n, 1), o = Yr(o, n, 1), n = Bt(), o !== null && (ko(o, 1, n), Kt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function TC(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Bt(), n.pingedLanes |= n.suspendedLanes & l, Ct === n && (It & l) === l && (vt === 4 || vt === 3 && (It & 130023424) === It && 500 > nt() - Pf ? jo(n, 0) : Mf |= l), Kt(n, o);
  }
  function J0(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = hi, hi <<= 1, (hi & 130023424) === 0 && (hi = 4194304)));
    var l = Bt();
    n = pr(n, o), n !== null && (ko(n, o, l), Kt(n, l));
  }
  function DC(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), J0(n, l);
  }
  function AC(n, o) {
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
    d !== null && d.delete(o), J0(n, l);
  }
  var ey;
  ey = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Ut.current) Gt = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return Gt = !1, kC(n, o, l);
      Gt = (n.flags & 131072) !== 0;
    }
    else Gt = !1, et && (o.flags & 1048576) !== 0 && Tg(o, Ml, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Bl(n, o), n = o.pendingProps;
        var y = Ci(o, zt.current);
        Ii(o, l), y = sf(null, o, d, n, y, l);
        var k = af();
        return o.flags |= 1, typeof y == "object" && y !== null && typeof y.render == "function" && y.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Yt(d) ? (k = !0, Cl(o)) : k = !1, o.memoizedState = y.state !== null && y.state !== void 0 ? y.state : null, Zd(o), y.updater = Hl, o.stateNode = y, y._reactInternals = o, pf(o, d, n, l), o = yf(null, o, d, !0, k, l)) : (o.tag = 0, et && k && Vd(o), Vt(null, o, y, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Bl(n, o), n = o.pendingProps, y = d._init, d = y(d._payload), o.type = d, y = o.tag = OC(d), n = Pn(d, n), y) {
            case 0:
              o = gf(null, o, d, n, l);
              break e;
            case 1:
              o = E0(null, o, d, n, l);
              break e;
            case 11:
              o = b0(null, o, d, n, l);
              break e;
            case 14:
              o = k0(null, o, d, Pn(d.type, n), l);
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
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Pn(d, y), gf(n, o, d, y, l);
      case 1:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Pn(d, y), E0(n, o, d, y, l);
      case 3:
        e: {
          if (N0(o), n === null) throw Error(r(387));
          d = o.pendingProps, k = o.memoizedState, y = k.element, Vg(n, o), Dl(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, k.isDehydrated) if (k = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = k, o.memoizedState = k, o.flags & 256) {
            y = Ti(Error(r(423)), o), o = M0(n, o, d, l, y);
            break e;
          } else if (d !== y) {
            y = Ti(Error(r(424)), o), o = M0(n, o, d, l, y);
            break e;
          } else for (on = Hr(o.stateNode.containerInfo.firstChild), rn = o, et = !0, Mn = null, l = Fg(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Mi(), d === y) {
              o = mr(n, o, l);
              break e;
            }
            Vt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return Ug(o), n === null && Ud(o), d = o.type, y = o.pendingProps, k = n !== null ? n.memoizedProps : null, P = y.children, zd(d, y) ? P = null : k !== null && zd(d, k) && (o.flags |= 32), C0(n, o), Vt(n, o, P, l), o.child;
      case 6:
        return n === null && Ud(o), null;
      case 13:
        return P0(n, o, l);
      case 4:
        return Jd(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = Pi(o, null, d, l) : Vt(n, o, d, l), o.child;
      case 11:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Pn(d, y), b0(n, o, d, y, l);
      case 7:
        return Vt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Vt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Vt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, y = o.pendingProps, k = o.memoizedProps, P = y.value, Ke(Il, d._currentValue), d._currentValue = P, k !== null) if (Nn(k.value, P)) {
            if (k.children === y.children && !Ut.current) {
              o = mr(n, o, l);
              break e;
            }
          } else for (k = o.child, k !== null && (k.return = o); k !== null; ) {
            var V = k.dependencies;
            if (V !== null) {
              P = k.child;
              for (var Y = V.firstContext; Y !== null; ) {
                if (Y.context === d) {
                  if (k.tag === 1) {
                    Y = hr(-1, l & -l), Y.tag = 2;
                    var ie = k.updateQueue;
                    if (ie !== null) {
                      ie = ie.shared;
                      var de = ie.pending;
                      de === null ? Y.next = Y : (Y.next = de.next, de.next = Y), ie.pending = Y;
                    }
                  }
                  k.lanes |= l, Y = k.alternate, Y !== null && (Y.lanes |= l), qd(
                    k.return,
                    l,
                    o
                  ), V.lanes |= l;
                  break;
                }
                Y = Y.next;
              }
            } else if (k.tag === 10) P = k.type === o.type ? null : k.child;
            else if (k.tag === 18) {
              if (P = k.return, P === null) throw Error(r(341));
              P.lanes |= l, V = P.alternate, V !== null && (V.lanes |= l), qd(P, l, o), P = k.sibling;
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
          Vt(n, o, y.children, l), o = o.child;
        }
        return o;
      case 9:
        return y = o.type, d = o.pendingProps.children, Ii(o, l), y = gn(y), d = d(y), o.flags |= 1, Vt(n, o, d, l), o.child;
      case 14:
        return d = o.type, y = Pn(d, o.pendingProps), y = Pn(d.type, y), k0(n, o, d, y, l);
      case 15:
        return _0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Pn(d, y), Bl(n, o), o.tag = 1, Yt(d) ? (n = !0, Cl(o)) : n = !1, Ii(o, l), h0(o, d, y), pf(o, d, y, l), yf(null, o, d, !0, n, l);
      case 19:
        return I0(n, o, l);
      case 22:
        return S0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function ty(n, o) {
    return tl(n, o);
  }
  function zC(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xn(n, o, l, d) {
    return new zC(n, o, l, d);
  }
  function Of(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function OC(n) {
    if (typeof n == "function") return Of(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === q) return 11;
      if (n === W) return 14;
    }
    return 2;
  }
  function Zr(n, o) {
    var l = n.alternate;
    return l === null ? (l = xn(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function ec(n, o, l, d, y, k) {
    var P = 2;
    if (d = n, typeof n == "function") Of(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case A:
        return Do(l.children, y, k, o);
      case O:
        P = 8, y |= 8;
        break;
      case B:
        return n = xn(12, l, o, y | 2), n.elementType = B, n.lanes = k, n;
      case U:
        return n = xn(13, l, o, y), n.elementType = U, n.lanes = k, n;
      case I:
        return n = xn(19, l, o, y), n.elementType = I, n.lanes = k, n;
      case H:
        return tc(l, y, k, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case Q:
            P = 10;
            break e;
          case G:
            P = 9;
            break e;
          case q:
            P = 11;
            break e;
          case W:
            P = 14;
            break e;
          case $:
            P = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = xn(P, l, o, y), o.elementType = n, o.type = d, o.lanes = k, o;
  }
  function Do(n, o, l, d) {
    return n = xn(7, n, d, o), n.lanes = l, n;
  }
  function tc(n, o, l, d) {
    return n = xn(22, n, d, o), n.elementType = H, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Lf(n, o, l) {
    return n = xn(6, n, null, o), n.lanes = l, n;
  }
  function $f(n, o, l) {
    return o = xn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function LC(n, o, l, d, y) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = bo(0), this.expirationTimes = bo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bo(0), this.identifierPrefix = d, this.onRecoverableError = y, this.mutableSourceEagerHydrationData = null;
  }
  function Ff(n, o, l, d, y, k, P, V, Y) {
    return n = new LC(n, o, l, V, Y), o === 1 ? (o = 1, k === !0 && (o |= 8)) : o = 0, k = xn(3, null, null, o), n.current = k, k.stateNode = n, k.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Zd(k), n;
  }
  function $C(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function ny(n) {
    if (!n) return Br;
    n = n._reactInternals;
    e: {
      if (Wn(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Yt(o.type)) {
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
      if (Yt(l)) return Rg(n, l, o);
    }
    return o;
  }
  function ry(n, o, l, d, y, k, P, V, Y) {
    return n = Ff(l, d, !0, n, y, k, P, V, Y), n.context = ny(null), l = n.current, d = Bt(), y = qr(l), k = hr(d, y), k.callback = o ?? null, Yr(l, k, y), n.current.lanes = y, ko(n, y, d), Kt(n, d), n;
  }
  function nc(n, o, l, d) {
    var y = o.current, k = Bt(), P = qr(y);
    return l = ny(l), o.context === null ? o.context = l : o.pendingContext = l, o = hr(k, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = Yr(y, o, P), n !== null && (jn(n, y, P, k), Tl(n, y, P)), P;
  }
  function rc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function oy(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Hf(n, o) {
    oy(n, o), (n = n.alternate) && oy(n, o);
  }
  function FC() {
    return null;
  }
  var iy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Vf(n) {
    this._internalRoot = n;
  }
  oc.prototype.render = Vf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    nc(n, o, null, null);
  }, oc.prototype.unmount = Vf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Io(function() {
        nc(null, n, null, null);
      }), o[cr] = null;
    }
  };
  function oc(n) {
    this._internalRoot = n;
  }
  oc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = Vm();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Lr.length && o !== 0 && o < Lr[l].priority; l++) ;
      Lr.splice(l, 0, n), l === 0 && Um(n);
    }
  };
  function Bf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function ic(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function sy() {
  }
  function HC(n, o, l, d, y) {
    if (y) {
      if (typeof d == "function") {
        var k = d;
        d = function() {
          var ie = rc(P);
          k.call(ie);
        };
      }
      var P = ry(o, d, n, 0, null, !1, !1, "", sy);
      return n._reactRootContainer = P, n[cr] = P.current, Fs(n.nodeType === 8 ? n.parentNode : n), Io(), P;
    }
    for (; y = n.lastChild; ) n.removeChild(y);
    if (typeof d == "function") {
      var V = d;
      d = function() {
        var ie = rc(Y);
        V.call(ie);
      };
    }
    var Y = Ff(n, 0, !1, null, null, !1, !1, "", sy);
    return n._reactRootContainer = Y, n[cr] = Y.current, Fs(n.nodeType === 8 ? n.parentNode : n), Io(function() {
      nc(o, Y, l, d);
    }), Y;
  }
  function sc(n, o, l, d, y) {
    var k = l._reactRootContainer;
    if (k) {
      var P = k;
      if (typeof y == "function") {
        var V = y;
        y = function() {
          var Y = rc(P);
          V.call(Y);
        };
      }
      nc(o, P, n, y);
    } else P = HC(l, o, n, y, d);
    return rc(P);
  }
  Fm = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = wo(o.pendingLanes);
          l !== 0 && (mi(o, l | 1), Kt(o, nt()), (Ve & 6) === 0 && (zi = nt() + 500, Wr()));
        }
        break;
      case 13:
        Io(function() {
          var d = pr(n, 1);
          if (d !== null) {
            var y = Bt();
            jn(d, n, 1, y);
          }
        }), Hf(n, 1);
    }
  }, pd = function(n) {
    if (n.tag === 13) {
      var o = pr(n, 134217728);
      if (o !== null) {
        var l = Bt();
        jn(o, n, 134217728, l);
      }
      Hf(n, 134217728);
    }
  }, Hm = function(n) {
    if (n.tag === 13) {
      var o = qr(n), l = pr(n, o);
      if (l !== null) {
        var d = Bt();
        jn(l, n, o, d);
      }
      Hf(n, o);
    }
  }, Vm = function() {
    return Ge;
  }, Bm = function(n, o) {
    var l = Ge;
    try {
      return Ge = n, o();
    } finally {
      Ge = l;
    }
  }, pn = function(n, o, l) {
    switch (o) {
      case "input":
        if (Re(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var y = _l(d);
              if (!y) throw Error(r(90));
              me(d), Re(d, y);
            }
          }
        }
        break;
      case "textarea":
        Dt(n, l);
        break;
      case "select":
        o = l.value, o != null && st(n, !!l.multiple, o, !1);
    }
  }, qa = Df, Qa = Io;
  var VC = { usingClientEntryPoint: !1, Events: [Bs, _i, _l, Xa, Ka, Df] }, ra = { findFiberByHostInstance: _o, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, BC = { bundleType: ra.bundleType, version: ra.version, rendererPackageName: ra.rendererPackageName, rendererConfig: ra.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: N.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Ja(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: ra.findFiberByHostInstance || FC, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ac = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ac.isDisabled && ac.supportsFiber) try {
      fi = ac.inject(BC), en = ac;
    } catch {
    }
  }
  return qt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = VC, qt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Bf(o)) throw Error(r(200));
    return $C(n, o, null, l);
  }, qt.createRoot = function(n, o) {
    if (!Bf(n)) throw Error(r(299));
    var l = !1, d = "", y = iy;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (y = o.onRecoverableError)), o = Ff(n, 1, !1, null, null, l, !1, d, y), n[cr] = o.current, Fs(n.nodeType === 8 ? n.parentNode : n), new Vf(o);
  }, qt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = Ja(o), n = n === null ? null : n.stateNode, n;
  }, qt.flushSync = function(n) {
    return Io(n);
  }, qt.hydrate = function(n, o, l) {
    if (!ic(o)) throw Error(r(200));
    return sc(null, n, o, !0, l);
  }, qt.hydrateRoot = function(n, o, l) {
    if (!Bf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, y = !1, k = "", P = iy;
    if (l != null && (l.unstable_strictMode === !0 && (y = !0), l.identifierPrefix !== void 0 && (k = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = ry(o, null, n, 1, l ?? null, y, !1, k, P), n[cr] = o.current, Fs(n), d) for (n = 0; n < d.length; n++) l = d[n], y = l._getVersion, y = y(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, y] : o.mutableSourceEagerHydrationData.push(
      l,
      y
    );
    return new oc(o);
  }, qt.render = function(n, o, l) {
    if (!ic(o)) throw Error(r(200));
    return sc(null, n, o, !1, l);
  }, qt.unmountComponentAtNode = function(n) {
    if (!ic(n)) throw Error(r(40));
    return n._reactRootContainer ? (Io(function() {
      sc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[cr] = null;
      });
    }), !0) : !1;
  }, qt.unstable_batchedUpdates = Df, qt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!ic(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return sc(n, o, l, !1, d);
  }, qt.version = "18.3.1-next-f1338f8080-20240426", qt;
}
var yy;
function _x() {
  if (yy) return Gf.exports;
  yy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Gf.exports = eE(), Gf.exports;
}
var vy;
function tE() {
  if (vy) return cc;
  vy = 1;
  var e = _x();
  return cc.createRoot = e.createRoot, cc.hydrateRoot = e.hydrateRoot, cc;
}
var nE = tE(), x = Ra();
const Sx = /* @__PURE__ */ kx(x), ni = /* @__PURE__ */ GC({
  __proto__: null,
  default: Sx
}, [x]), rE = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function oE(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: rE(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const iE = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, sE = (e) => {
  const t = iE(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Tp = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, Li = {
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
function qf(e) {
  return e != null;
}
function aE(e, t = {}) {
  var g, w;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? Li.width, a = e.size ?? e.height ?? Li.height, c = ((g = e.aliases) == null ? void 0 : g.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((w = t.className) == null ? void 0 : w.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Tp(...p) : Tp("lucide", ...u, ...p);
  let m = t.strokeWidth ?? Li["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(m) * Number(e.size ?? e.width ?? Li.width) / Number(t.size ?? t.width ?? Li.width);
    Number.isFinite(b) && (m = b);
  }
  return [
    "svg",
    {
      ...Object.entries(Li).reduce((b, [_, S]) => (b[i(_)] = S, b), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && qf(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && qf(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && qf(t.height) && {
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
      const [_, S, C] = b, M = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...S } : S;
      return C ? [_, M, C] : [_, M];
    })
  ];
}
function lE(e, t = {}) {
  return aE(e, {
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
const cE = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, uE = x.createContext({}), dE = () => x.useContext(uE), fE = x.forwardRef(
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
      strokeWidth: b = 2,
      absoluteStrokeWidth: _ = !1,
      nonScalingStroke: S = !1,
      color: C = "currentColor",
      className: M = ""
    } = dE() ?? {}, E = !!p || cE(h), [N, D, R = []] = lE(m, {
      color: e ?? C,
      width: r ?? t ?? w,
      height: i ?? t ?? w,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? _,
      nonScalingStroke: c ?? S,
      className: Tp(M, u),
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
        ...R.map(([A, O]) => x.createElement(A, O)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function he(e, t = [], r = []) {
  const i = typeof e == "string" ? oE(e, t, r) : e, s = x.forwardRef(
    ({ className: a, ...c }, u) => x.createElement(fE, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = sE(i.name)), s;
}
const Cx = {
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
Cx.node;
const fu = he(Cx), Ex = {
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
Ex.node;
const pE = he(Ex), Nx = {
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
Nx.node;
const hE = he(Nx), Mx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Mx.node;
const mE = he(Mx), Px = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
Px.node;
const gE = he(Px), Rx = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
Rx.node;
const yE = he(Rx), Ix = {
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
Ix.node;
const vE = he(Ix), jx = {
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
jx.node;
const xE = he(jx), Tx = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
Tx.node;
const wE = he(Tx), Dx = {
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
Dx.node;
const bE = he(Dx), Ax = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
Ax.node;
const kE = he(Ax), zx = {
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
zx.node;
const _E = he(zx), Ox = {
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
Ox.node;
const kh = he(Ox), Lx = {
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
Lx.node;
const SE = he(Lx), $x = {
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
$x.node;
const CE = he($x), Fx = {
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
Fx.node;
const EE = he(Fx), Hx = {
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
Hx.node;
const NE = he(Hx), Vx = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
Vx.node;
const ME = he(Vx), Bx = {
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
Bx.node;
const PE = he(Bx), Wx = {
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
Wx.node;
const RE = he(Wx), Ux = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
Ux.node;
const IE = he(Ux), Yx = {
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
Yx.node;
const jE = he(Yx), Gx = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Gx.node;
const Xx = he(Gx), Kx = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Kx.node;
const TE = he(Kx), qx = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
qx.node;
const DE = he(qx), Qx = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
Qx.node;
const AE = he(Qx), Zx = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
Zx.node;
const zE = he(Zx), Jx = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
Jx.node;
const _h = he(Jx), ew = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
ew.node;
const OE = he(ew), tw = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
tw.node;
const Sh = he(tw), nw = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
nw.node;
const LE = he(nw), rw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
rw.node;
const $E = he(rw), ow = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
ow.node;
const iw = he(ow), sw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
sw.node;
const FE = he(sw), aw = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
aw.node;
const HE = he(aw), lw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
lw.node;
const VE = he(lw), cw = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
cw.node;
const BE = he(cw), uw = {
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
uw.node;
const WE = he(uw), dw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
dw.node;
const UE = he(dw), fw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
fw.node;
const YE = he(fw), pw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
pw.node;
const Wc = he(pw), hw = {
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
hw.node;
const GE = he(hw), mw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
mw.node;
const XE = he(mw), gw = {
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
gw.node;
const KE = he(gw), yw = {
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
yw.node;
const qE = he(yw), vw = {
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
vw.node;
const QE = he(vw), xw = {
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
xw.node;
const ZE = he(xw), ww = {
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
ww.node;
const Dp = he(ww), bw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
bw.node;
const JE = he(bw), kw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
kw.node;
const _w = he(kw), Sw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Sw.node;
const Cw = he(Sw), Ew = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
Ew.node;
const eN = he(Ew), Nw = {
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
Nw.node;
const Mw = he(Nw), Pw = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
Pw.node;
const tN = he(Pw), Rw = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
Rw.node;
const nN = he(Rw), Iw = {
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
Iw.node;
const rN = he(Iw), jw = {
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
jw.node;
const oN = he(jw), Tw = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Tw.node;
const ri = he(Tw), Dw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
Dw.node;
const iN = he(Dw), Aw = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Aw.node;
const sN = he(Aw), zw = {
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
zw.node;
const aN = he(zw), Ow = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
Ow.node;
const lN = he(Ow), Lw = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Lw.node;
const cN = he(Lw), $w = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
$w.node;
const Fw = he($w), Hw = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Hw.node;
const uN = he(Hw), Vw = {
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
Vw.node;
const dN = he(Vw), Bw = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
Bw.node;
const fN = he(Bw), Ww = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Ww.node;
const Ch = he(Ww), Uw = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Uw.node;
const pN = he(Uw), Yw = {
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
Yw.node;
const hN = he(Yw), Gw = {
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
Gw.node;
const Xw = he(Gw), Kw = {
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
const mN = he(Kw), qw = {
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
const gN = he(qw), Qw = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
Qw.node;
const yN = he(Qw), Zw = {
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
Zw.node;
const vN = he(Zw), Jw = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
Jw.node;
const xN = he(Jw), e1 = {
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
e1.node;
const wN = he(e1), t1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
t1.node;
const bN = he(t1), n1 = {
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
n1.node;
const kN = he(n1), r1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
r1.node;
const _N = he(r1), o1 = {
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
o1.node;
const SN = he(o1), i1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
i1.node;
const CN = he(i1), s1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
s1.node;
const EN = he(s1), a1 = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
a1.node;
const Uc = he(a1), l1 = {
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
l1.node;
const NN = he(l1), c1 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
c1.node;
const MN = he(c1), u1 = {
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
u1.node;
const d1 = he(u1), f1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
f1.node;
const PN = he(f1), p1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
p1.node;
const ha = he(p1), h1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
h1.node;
const RN = he(h1), m1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
m1.node;
const IN = he(m1), g1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
g1.node;
const xy = he(g1), y1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
y1.node;
const jN = he(y1), v1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
v1.node;
const x1 = he(v1), w1 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
w1.node;
const oi = he(w1), b1 = {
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
b1.node;
const Ap = he(b1);
function gt(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = gt(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var TN = { value: () => {
} };
function pu() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Tc(r);
}
function Tc(e) {
  this._ = e;
}
function DN(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Tc.prototype = pu.prototype = {
  constructor: Tc,
  on: function(e, t) {
    var r = this._, i = DN(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = AN(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = wy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = wy(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Tc(e);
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
function AN(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function wy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = TN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var zp = "http://www.w3.org/1999/xhtml", by = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: zp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function hu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), by.hasOwnProperty(t) ? { space: by[t], local: e } : e;
}
function zN(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === zp && t.documentElement.namespaceURI === zp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function ON(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function k1(e) {
  var t = hu(e);
  return (t.local ? ON : zN)(t);
}
function LN() {
}
function Eh(e) {
  return e == null ? LN : function() {
    return this.querySelector(e);
  };
}
function $N(e) {
  typeof e != "function" && (e = Eh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, m = 0; m < c; ++m)
      (p = a[m]) && (f = e.call(p, p.__data__, m, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[m] = f);
  return new cn(i, this._parents);
}
function FN(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function HN() {
  return [];
}
function _1(e) {
  return e == null ? HN : function() {
    return this.querySelectorAll(e);
  };
}
function VN(e) {
  return function() {
    return FN(e.apply(this, arguments));
  };
}
function BN(e) {
  typeof e == "function" ? e = VN(e) : e = _1(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new cn(i, s);
}
function S1(e) {
  return function() {
    return this.matches(e);
  };
}
function C1(e) {
  return function(t) {
    return t.matches(e);
  };
}
var WN = Array.prototype.find;
function UN(e) {
  return function() {
    return WN.call(this.children, e);
  };
}
function YN() {
  return this.firstElementChild;
}
function GN(e) {
  return this.select(e == null ? YN : UN(typeof e == "function" ? e : C1(e)));
}
var XN = Array.prototype.filter;
function KN() {
  return Array.from(this.children);
}
function qN(e) {
  return function() {
    return XN.call(this.children, e);
  };
}
function QN(e) {
  return this.selectAll(e == null ? KN : qN(typeof e == "function" ? e : C1(e)));
}
function ZN(e) {
  typeof e != "function" && (e = S1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new cn(i, this._parents);
}
function E1(e) {
  return new Array(e.length);
}
function JN() {
  return new cn(this._enter || this._groups.map(E1), this._parents);
}
function Yc(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Yc.prototype = {
  constructor: Yc,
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
function eM(e) {
  return function() {
    return e;
  };
}
function tM(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Yc(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function nM(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), m = t.length, h = a.length, g = new Array(m), w;
  for (u = 0; u < m; ++u)
    (p = t[u]) && (g[u] = w = c.call(p, p.__data__, u, t) + "", f.has(w) ? s[u] = p : f.set(w, p));
  for (u = 0; u < h; ++u)
    w = c.call(e, a[u], u, a) + "", (p = f.get(w)) ? (i[u] = p, p.__data__ = a[u], f.delete(w)) : r[u] = new Yc(e, a[u]);
  for (u = 0; u < m; ++u)
    (p = t[u]) && f.get(g[u]) === p && (s[u] = p);
}
function rM(e) {
  return e.__data__;
}
function oM(e, t) {
  if (!arguments.length) return Array.from(this, rM);
  var r = t ? nM : tM, i = this._parents, s = this._groups;
  typeof e != "function" && (e = eM(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var m = i[f], h = s[f], g = h.length, w = iM(e.call(m, m && m.__data__, f, i)), b = w.length, _ = u[f] = new Array(b), S = c[f] = new Array(b), C = p[f] = new Array(g);
    r(m, h, _, S, C, w, t);
    for (var M = 0, E = 0, N, D; M < b; ++M)
      if (N = _[M]) {
        for (M >= E && (E = M + 1); !(D = S[E]) && ++E < b; ) ;
        N._next = D || null;
      }
  }
  return c = new cn(c, i), c._enter = u, c._exit = p, c;
}
function iM(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function sM() {
  return new cn(this._exit || this._groups.map(E1), this._parents);
}
function aM(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function lM(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], m = i[p], h = f.length, g = u[p] = new Array(h), w, b = 0; b < h; ++b)
      (w = f[b] || m[b]) && (g[b] = w);
  for (; p < s; ++p)
    u[p] = r[p];
  return new cn(u, this._parents);
}
function cM() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function uM(e) {
  e || (e = dM);
  function t(h, g) {
    return h && g ? e(h.__data__, g.__data__) : !h - !g;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, p = s[a] = new Array(u), f, m = 0; m < u; ++m)
      (f = c[m]) && (p[m] = f);
    p.sort(t);
  }
  return new cn(s, this._parents).order();
}
function dM(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function fM() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function pM() {
  return Array.from(this);
}
function hM() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function mM() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function gM() {
  return !this.node();
}
function yM(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function vM(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function xM(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function wM(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function bM(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function kM(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function _M(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function SM(e, t) {
  var r = hu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? xM : vM : typeof t == "function" ? r.local ? _M : kM : r.local ? bM : wM)(r, t));
}
function N1(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function CM(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function EM(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function NM(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function MM(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? CM : typeof t == "function" ? NM : EM)(e, t, r ?? "")) : ns(this.node(), e);
}
function ns(e, t) {
  return e.style.getPropertyValue(t) || N1(e).getComputedStyle(e, null).getPropertyValue(t);
}
function PM(e) {
  return function() {
    delete this[e];
  };
}
function RM(e, t) {
  return function() {
    this[e] = t;
  };
}
function IM(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function jM(e, t) {
  return arguments.length > 1 ? this.each((t == null ? PM : typeof t == "function" ? IM : RM)(e, t)) : this.node()[e];
}
function M1(e) {
  return e.trim().split(/^|\s+/);
}
function Nh(e) {
  return e.classList || new P1(e);
}
function P1(e) {
  this._node = e, this._names = M1(e.getAttribute("class") || "");
}
P1.prototype = {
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
function R1(e, t) {
  for (var r = Nh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function I1(e, t) {
  for (var r = Nh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function TM(e) {
  return function() {
    R1(this, e);
  };
}
function DM(e) {
  return function() {
    I1(this, e);
  };
}
function AM(e, t) {
  return function() {
    (t.apply(this, arguments) ? R1 : I1)(this, e);
  };
}
function zM(e, t) {
  var r = M1(e + "");
  if (arguments.length < 2) {
    for (var i = Nh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? AM : t ? TM : DM)(r, t));
}
function OM() {
  this.textContent = "";
}
function LM(e) {
  return function() {
    this.textContent = e;
  };
}
function $M(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function FM(e) {
  return arguments.length ? this.each(e == null ? OM : (typeof e == "function" ? $M : LM)(e)) : this.node().textContent;
}
function HM() {
  this.innerHTML = "";
}
function VM(e) {
  return function() {
    this.innerHTML = e;
  };
}
function BM(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function WM(e) {
  return arguments.length ? this.each(e == null ? HM : (typeof e == "function" ? BM : VM)(e)) : this.node().innerHTML;
}
function UM() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function YM() {
  return this.each(UM);
}
function GM() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function XM() {
  return this.each(GM);
}
function KM(e) {
  var t = typeof e == "function" ? e : k1(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function qM() {
  return null;
}
function QM(e, t) {
  var r = typeof e == "function" ? e : k1(e), i = t == null ? qM : typeof t == "function" ? t : Eh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function ZM() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function JM() {
  return this.each(ZM);
}
function eP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function tP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function nP(e) {
  return this.select(e ? tP : eP);
}
function rP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function oP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function iP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function sP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function aP(e, t, r) {
  return function() {
    var i = this.__on, s, a = oP(t);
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
function lP(e, t, r) {
  var i = iP(e + ""), s, a = i.length, c;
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
  for (u = t ? aP : sP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function j1(e, t, r) {
  var i = N1(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function cP(e, t) {
  return function() {
    return j1(this, e, t);
  };
}
function uP(e, t) {
  return function() {
    return j1(this, e, t.apply(this, arguments));
  };
}
function dP(e, t) {
  return this.each((typeof t == "function" ? uP : cP)(e, t));
}
function* fP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var T1 = [null];
function cn(e, t) {
  this._groups = e, this._parents = t;
}
function Ia() {
  return new cn([[document.documentElement]], T1);
}
function pP() {
  return this;
}
cn.prototype = Ia.prototype = {
  constructor: cn,
  select: $N,
  selectAll: BN,
  selectChild: GN,
  selectChildren: QN,
  filter: ZN,
  data: oM,
  enter: JN,
  exit: sM,
  join: aM,
  merge: lM,
  selection: pP,
  order: cM,
  sort: uM,
  call: fM,
  nodes: pM,
  node: hM,
  size: mM,
  empty: gM,
  each: yM,
  attr: SM,
  style: MM,
  property: jM,
  classed: zM,
  text: FM,
  html: WM,
  raise: YM,
  lower: XM,
  append: KM,
  insert: QM,
  remove: JM,
  clone: nP,
  datum: rP,
  on: lP,
  dispatch: dP,
  [Symbol.iterator]: fP
};
function ln(e) {
  return typeof e == "string" ? new cn([[document.querySelector(e)]], [document.documentElement]) : new cn([[e]], T1);
}
var hP = 0;
function ky() {
  this._ = "@" + (++hP).toString(36);
}
ky.prototype = {
  constructor: ky,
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
function mP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Dn(e, t) {
  if (e = mP(e), t === void 0 && (t = e.currentTarget), t) {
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
const gP = { passive: !1 }, ma = { capture: !0, passive: !1 };
function Qf(e) {
  e.stopImmediatePropagation();
}
function Ki(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function D1(e) {
  var t = e.document.documentElement, r = ln(e).on("dragstart.drag", Ki, ma);
  "onselectstart" in t ? r.on("selectstart.drag", Ki, ma) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function A1(e, t) {
  var r = e.document.documentElement, i = ln(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Ki, ma), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var uc = (e) => () => e;
function Op(e, {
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
Op.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function yP(e) {
  return !e.ctrlKey && !e.button;
}
function vP() {
  return this.parentNode;
}
function xP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function wP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function z1() {
  var e = yP, t = vP, r = xP, i = wP, s = {}, a = pu("start", "drag", "end"), c = 0, u, p, f, m, h = 0;
  function g(N) {
    N.on("mousedown.drag", w).filter(i).on("touchstart.drag", S).on("touchmove.drag", C, gP).on("touchend.drag touchcancel.drag", M).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function w(N, D) {
    if (!(m || !e.call(this, N, D))) {
      var R = E(this, t.call(this, N, D), N, D, "mouse");
      R && (ln(N.view).on("mousemove.drag", b, ma).on("mouseup.drag", _, ma), D1(N.view), Qf(N), f = !1, u = N.clientX, p = N.clientY, R("start", N));
    }
  }
  function b(N) {
    if (Ki(N), !f) {
      var D = N.clientX - u, R = N.clientY - p;
      f = D * D + R * R > h;
    }
    s.mouse("drag", N);
  }
  function _(N) {
    ln(N.view).on("mousemove.drag mouseup.drag", null), A1(N.view, f), Ki(N), s.mouse("end", N);
  }
  function S(N, D) {
    if (e.call(this, N, D)) {
      var R = N.changedTouches, A = t.call(this, N, D), O = R.length, B, Q;
      for (B = 0; B < O; ++B)
        (Q = E(this, A, N, D, R[B].identifier, R[B])) && (Qf(N), Q("start", N, R[B]));
    }
  }
  function C(N) {
    var D = N.changedTouches, R = D.length, A, O;
    for (A = 0; A < R; ++A)
      (O = s[D[A].identifier]) && (Ki(N), O("drag", N, D[A]));
  }
  function M(N) {
    var D = N.changedTouches, R = D.length, A, O;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), A = 0; A < R; ++A)
      (O = s[D[A].identifier]) && (Qf(N), O("end", N, D[A]));
  }
  function E(N, D, R, A, O, B) {
    var Q = a.copy(), G = Dn(B || R, D), q, U, I;
    if ((I = r.call(N, new Op("beforestart", {
      sourceEvent: R,
      target: g,
      identifier: O,
      active: c,
      x: G[0],
      y: G[1],
      dx: 0,
      dy: 0,
      dispatch: Q
    }), A)) != null)
      return q = I.x - G[0] || 0, U = I.y - G[1] || 0, function W($, H, L) {
        var F = G, T;
        switch ($) {
          case "start":
            s[O] = W, T = c++;
            break;
          case "end":
            delete s[O], --c;
          // falls through
          case "drag":
            G = Dn(L || H, D), T = c;
            break;
        }
        Q.call(
          $,
          N,
          new Op($, {
            sourceEvent: H,
            subject: I,
            target: g,
            identifier: O,
            active: T,
            x: G[0] + q,
            y: G[1] + U,
            dx: G[0] - F[0],
            dy: G[1] - F[1],
            dispatch: Q
          }),
          A
        );
      };
  }
  return g.filter = function(N) {
    return arguments.length ? (e = typeof N == "function" ? N : uc(!!N), g) : e;
  }, g.container = function(N) {
    return arguments.length ? (t = typeof N == "function" ? N : uc(N), g) : t;
  }, g.subject = function(N) {
    return arguments.length ? (r = typeof N == "function" ? N : uc(N), g) : r;
  }, g.touchable = function(N) {
    return arguments.length ? (i = typeof N == "function" ? N : uc(!!N), g) : i;
  }, g.on = function() {
    var N = a.on.apply(a, arguments);
    return N === a ? g : N;
  }, g.clickDistance = function(N) {
    return arguments.length ? (h = (N = +N) * N, g) : Math.sqrt(h);
  }, g;
}
function fs(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function ja(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function fo() {
}
var Wo = 0.7, rs = 1 / Wo, qi = "\\s*([+-]?\\d+)\\s*", ga = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", tr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", bP = /^#([0-9a-f]{3,8})$/, kP = new RegExp(`^rgb\\(${qi},${qi},${qi}\\)$`), _P = new RegExp(`^rgb\\(${tr},${tr},${tr}\\)$`), SP = new RegExp(`^rgba\\(${qi},${qi},${qi},${ga}\\)$`), CP = new RegExp(`^rgba\\(${tr},${tr},${tr},${ga}\\)$`), EP = new RegExp(`^hsl\\(${ga},${tr},${tr}\\)$`), NP = new RegExp(`^hsla\\(${ga},${tr},${tr},${ga}\\)$`), _y = {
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
fs(fo, Uo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Sy,
  // Deprecated! Use color.formatHex.
  formatHex: Sy,
  formatHex8: MP,
  formatHsl: PP,
  formatRgb: Cy,
  toString: Cy
});
function Sy() {
  return this.rgb().formatHex();
}
function MP() {
  return this.rgb().formatHex8();
}
function PP() {
  return O1(this).formatHsl();
}
function Cy() {
  return this.rgb().formatRgb();
}
function Uo(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = bP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Ey(t) : r === 3 ? new Mt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? dc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? dc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = kP.exec(e)) ? new Mt(t[1], t[2], t[3], 1) : (t = _P.exec(e)) ? new Mt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = SP.exec(e)) ? dc(t[1], t[2], t[3], t[4]) : (t = CP.exec(e)) ? dc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = EP.exec(e)) ? Py(t[1], t[2] / 100, t[3] / 100, 1) : (t = NP.exec(e)) ? Py(t[1], t[2] / 100, t[3] / 100, t[4]) : _y.hasOwnProperty(e) ? Ey(_y[e]) : e === "transparent" ? new Mt(NaN, NaN, NaN, 0) : null;
}
function Ey(e) {
  return new Mt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function dc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Mt(e, t, r, i);
}
function Mh(e) {
  return e instanceof fo || (e = Uo(e)), e ? (e = e.rgb(), new Mt(e.r, e.g, e.b, e.opacity)) : new Mt();
}
function Lp(e, t, r, i) {
  return arguments.length === 1 ? Mh(e) : new Mt(e, t, r, i ?? 1);
}
function Mt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
fs(Mt, Lp, ja(fo, {
  brighter(e) {
    return e = e == null ? rs : Math.pow(rs, e), new Mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Wo : Math.pow(Wo, e), new Mt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Mt(Ho(this.r), Ho(this.g), Ho(this.b), Gc(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ny,
  // Deprecated! Use color.formatHex.
  formatHex: Ny,
  formatHex8: RP,
  formatRgb: My,
  toString: My
}));
function Ny() {
  return `#${Fo(this.r)}${Fo(this.g)}${Fo(this.b)}`;
}
function RP() {
  return `#${Fo(this.r)}${Fo(this.g)}${Fo(this.b)}${Fo((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function My() {
  const e = Gc(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ho(this.r)}, ${Ho(this.g)}, ${Ho(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Gc(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ho(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Fo(e) {
  return e = Ho(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Py(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new An(e, t, r, i);
}
function O1(e) {
  if (e instanceof An) return new An(e.h, e.s, e.l, e.opacity);
  if (e instanceof fo || (e = Uo(e)), !e) return new An();
  if (e instanceof An) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new An(c, u, p, e.opacity);
}
function IP(e, t, r, i) {
  return arguments.length === 1 ? O1(e) : new An(e, t, r, i ?? 1);
}
function An(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
fs(An, IP, ja(fo, {
  brighter(e) {
    return e = e == null ? rs : Math.pow(rs, e), new An(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Wo : Math.pow(Wo, e), new An(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Mt(
      Zf(e >= 240 ? e - 240 : e + 120, s, i),
      Zf(e, s, i),
      Zf(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new An(Ry(this.h), fc(this.s), fc(this.l), Gc(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Gc(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ry(this.h)}, ${fc(this.s) * 100}%, ${fc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ry(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function fc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Zf(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const L1 = Math.PI / 180, $1 = 180 / Math.PI, Xc = 18, F1 = 0.96422, H1 = 1, V1 = 0.82521, B1 = 4 / 29, Qi = 6 / 29, W1 = 3 * Qi * Qi, jP = Qi * Qi * Qi;
function U1(e) {
  if (e instanceof nr) return new nr(e.l, e.a, e.b, e.opacity);
  if (e instanceof br) return Y1(e);
  e instanceof Mt || (e = Mh(e));
  var t = np(e.r), r = np(e.g), i = np(e.b), s = Jf((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / H1), a, c;
  return t === r && r === i ? a = c = s : (a = Jf((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / F1), c = Jf((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / V1)), new nr(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function TP(e, t, r, i) {
  return arguments.length === 1 ? U1(e) : new nr(e, t, r, i ?? 1);
}
function nr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
fs(nr, TP, ja(fo, {
  brighter(e) {
    return new nr(this.l + Xc * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new nr(this.l - Xc * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = F1 * ep(t), e = H1 * ep(e), r = V1 * ep(r), new Mt(
      tp(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      tp(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      tp(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function Jf(e) {
  return e > jP ? Math.pow(e, 1 / 3) : e / W1 + B1;
}
function ep(e) {
  return e > Qi ? e * e * e : W1 * (e - B1);
}
function tp(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function np(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function DP(e) {
  if (e instanceof br) return new br(e.h, e.c, e.l, e.opacity);
  if (e instanceof nr || (e = U1(e)), e.a === 0 && e.b === 0) return new br(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * $1;
  return new br(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function AP(e, t, r, i) {
  return arguments.length === 1 ? DP(e) : new br(e, t, r, i ?? 1);
}
function br(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Y1(e) {
  if (isNaN(e.h)) return new nr(e.l, 0, 0, e.opacity);
  var t = e.h * L1;
  return new nr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
fs(br, AP, ja(fo, {
  brighter(e) {
    return new br(this.h, this.c, this.l + Xc * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new br(this.h, this.c, this.l - Xc * (e ?? 1), this.opacity);
  },
  rgb() {
    return Y1(this).rgb();
  }
}));
var G1 = -0.14861, Ph = 1.78277, Rh = -0.29227, mu = -0.90649, ya = 1.97294, Iy = ya * mu, jy = ya * Ph, Ty = Ph * Rh - mu * G1;
function zP(e) {
  if (e instanceof Vo) return new Vo(e.h, e.s, e.l, e.opacity);
  e instanceof Mt || (e = Mh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Ty * i + Iy * t - jy * r) / (Ty + Iy - jy), a = i - s, c = (ya * (r - s) - Rh * a) / mu, u = Math.sqrt(c * c + a * a) / (ya * s * (1 - s)), p = u ? Math.atan2(c, a) * $1 - 120 : NaN;
  return new Vo(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function $p(e, t, r, i) {
  return arguments.length === 1 ? zP(e) : new Vo(e, t, r, i ?? 1);
}
function Vo(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
fs(Vo, $p, ja(fo, {
  brighter(e) {
    return e = e == null ? rs : Math.pow(rs, e), new Vo(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Wo : Math.pow(Wo, e), new Vo(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * L1, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Mt(
      255 * (t + r * (G1 * i + Ph * s)),
      255 * (t + r * (Rh * i + mu * s)),
      255 * (t + r * (ya * i)),
      this.opacity
    );
  }
}));
var gu = (e) => () => e;
function X1(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function OP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function LP(e, t) {
  var r = t - e;
  return r ? X1(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : gu(isNaN(e) ? t : e);
}
function $P(e) {
  return (e = +e) == 1 ? Zi : function(t, r) {
    return r - t ? OP(t, r, e) : gu(isNaN(t) ? r : t);
  };
}
function Zi(e, t) {
  var r = t - e;
  return r ? X1(e, r) : gu(isNaN(e) ? t : e);
}
var Kc = (function e(t) {
  var r = $P(t);
  function i(s, a) {
    var c = r((s = Lp(s)).r, (a = Lp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Zi(s.opacity, a.opacity);
    return function(m) {
      return s.r = c(m), s.g = u(m), s.b = p(m), s.opacity = f(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function FP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function HP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function VP(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = fa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function BP(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function Zn(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function WP(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = fa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Fp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, rp = new RegExp(Fp.source, "g");
function UP(e) {
  return function() {
    return e;
  };
}
function YP(e) {
  return function(t) {
    return e(t) + "";
  };
}
function K1(e, t) {
  var r = Fp.lastIndex = rp.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Fp.exec(e)) && (s = rp.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: Zn(i, s) })), r = rp.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? YP(p[0].x) : UP(t) : (t = p.length, function(f) {
    for (var m = 0, h; m < t; ++m) u[(h = p[m]).i] = h.x(f);
    return u.join("");
  });
}
function fa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? gu(t) : (r === "number" ? Zn : r === "string" ? (i = Uo(t)) ? (t = i, Kc) : K1 : t instanceof Uo ? Kc : t instanceof Date ? BP : HP(t) ? FP : Array.isArray(t) ? VP : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? WP : Zn)(e, t);
}
var Dy = 180 / Math.PI, Hp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function q1(e, t, r, i, s, a) {
  var c, u, p;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * Dy,
    skewX: Math.atan(p) * Dy,
    scaleX: c,
    scaleY: u
  };
}
var pc;
function GP(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Hp : q1(t.a, t.b, t.c, t.d, t.e, t.f);
}
function XP(e) {
  return e == null || (pc || (pc = document.createElementNS("http://www.w3.org/2000/svg", "g")), pc.setAttribute("transform", e), !(e = pc.transform.baseVal.consolidate())) ? Hp : (e = e.matrix, q1(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Q1(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, m, h, g, w, b) {
    if (f !== h || m !== g) {
      var _ = w.push("translate(", null, t, null, r);
      b.push({ i: _ - 4, x: Zn(f, h) }, { i: _ - 2, x: Zn(m, g) });
    } else (h || g) && w.push("translate(" + h + t + g + r);
  }
  function c(f, m, h, g) {
    f !== m ? (f - m > 180 ? m += 360 : m - f > 180 && (f += 360), g.push({ i: h.push(s(h) + "rotate(", null, i) - 2, x: Zn(f, m) })) : m && h.push(s(h) + "rotate(" + m + i);
  }
  function u(f, m, h, g) {
    f !== m ? g.push({ i: h.push(s(h) + "skewX(", null, i) - 2, x: Zn(f, m) }) : m && h.push(s(h) + "skewX(" + m + i);
  }
  function p(f, m, h, g, w, b) {
    if (f !== h || m !== g) {
      var _ = w.push(s(w) + "scale(", null, ",", null, ")");
      b.push({ i: _ - 4, x: Zn(f, h) }, { i: _ - 2, x: Zn(m, g) });
    } else (h !== 1 || g !== 1) && w.push(s(w) + "scale(" + h + "," + g + ")");
  }
  return function(f, m) {
    var h = [], g = [];
    return f = e(f), m = e(m), a(f.translateX, f.translateY, m.translateX, m.translateY, h, g), c(f.rotate, m.rotate, h, g), u(f.skewX, m.skewX, h, g), p(f.scaleX, f.scaleY, m.scaleX, m.scaleY, h, g), f = m = null, function(w) {
      for (var b = -1, _ = g.length, S; ++b < _; ) h[(S = g[b]).i] = S.x(w);
      return h.join("");
    };
  };
}
var KP = Q1(GP, "px, ", "px)", "deg)"), qP = Q1(XP, ", ", ")", ")"), QP = 1e-12;
function Ay(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function ZP(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function JP(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Dc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], m = c[0], h = c[1], g = c[2], w = m - u, b = h - p, _ = w * w + b * b, S, C;
    if (_ < QP)
      C = Math.log(g / f) / t, S = function(A) {
        return [
          u + A * w,
          p + A * b,
          f * Math.exp(t * A * C)
        ];
      };
    else {
      var M = Math.sqrt(_), E = (g * g - f * f + i * _) / (2 * f * r * M), N = (g * g - f * f - i * _) / (2 * g * r * M), D = Math.log(Math.sqrt(E * E + 1) - E), R = Math.log(Math.sqrt(N * N + 1) - N);
      C = (R - D) / t, S = function(A) {
        var O = A * C, B = Ay(D), Q = f / (r * M) * (B * JP(t * O + D) - ZP(D));
        return [
          u + Q * w,
          p + Q * b,
          f * B / Ay(t * O + D)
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
function Z1(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = $p(s)).h, (a = $p(a)).h), u = Zi(s.s, a.s), p = Zi(s.l, a.l), f = Zi(s.opacity, a.opacity);
      return function(m) {
        return s.h = c(m), s.s = u(m), s.l = p(Math.pow(m, r)), s.opacity = f(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
Z1(LP);
Z1(Zi);
var os = 0, ca = 0, ia = 0, J1 = 1e3, qc, ua, Qc = 0, Yo = 0, yu = 0, va = typeof performance == "object" && performance.now ? performance : Date, eb = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ih() {
  return Yo || (eb(e4), Yo = va.now() + yu);
}
function e4() {
  Yo = 0;
}
function Zc() {
  this._call = this._time = this._next = null;
}
Zc.prototype = tb.prototype = {
  constructor: Zc,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Ih() : +r) + (t == null ? 0 : +t), !this._next && ua !== this && (ua ? ua._next = this : qc = this, ua = this), this._call = e, this._time = r, Vp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Vp());
  }
};
function tb(e, t, r) {
  var i = new Zc();
  return i.restart(e, t, r), i;
}
function t4() {
  Ih(), ++os;
  for (var e = qc, t; e; )
    (t = Yo - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --os;
}
function zy() {
  Yo = (Qc = va.now()) + yu, os = ca = 0;
  try {
    t4();
  } finally {
    os = 0, r4(), Yo = 0;
  }
}
function n4() {
  var e = va.now(), t = e - Qc;
  t > J1 && (yu -= t, Qc = e);
}
function r4() {
  for (var e, t = qc, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : qc = r);
  ua = e, Vp(i);
}
function Vp(e) {
  if (!os) {
    ca && (ca = clearTimeout(ca));
    var t = e - Yo;
    t > 24 ? (e < 1 / 0 && (ca = setTimeout(zy, Math.ceil(e - va.now() - yu) + 1)), ia && (ia = clearInterval(ia))) : (ia || (Qc = va.now(), ia = setInterval(n4, J1)), os = 1, eb(zy));
  }
}
function Oy(e, t, r) {
  var i = new Zc();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function o4(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var jh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(jh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(jh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(jh);
function Jc(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Th = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Th);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Th);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Th);
var is = 2 * Math.PI, Dh = 1, Ah = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= is);
  function s(a) {
    return t * Jc(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * is);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Dh, Ah);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= is);
  function s(a) {
    return 1 - t * Jc(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * is);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Dh, Ah);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= is);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * Jc(-a) * Math.sin((i - a) / r) : 2 - t * Jc(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * is);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Dh, Ah);
var i4 = pu("start", "end", "cancel", "interrupt"), s4 = [], nb = 0, Ly = 1, Bp = 2, Ac = 3, $y = 4, Wp = 5, zc = 6;
function vu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  a4(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: i4,
    tween: s4,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: nb
  });
}
function zh(e, t) {
  var r = Hn(e, t);
  if (r.state > nb) throw new Error("too late; already scheduled");
  return r;
}
function ir(e, t) {
  var r = Hn(e, t);
  if (r.state > Ac) throw new Error("too late; already running");
  return r;
}
function Hn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function a4(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = tb(a, 0, r.time);
  function a(f) {
    r.state = Ly, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var m, h, g, w;
    if (r.state !== Ly) return p();
    for (m in i)
      if (w = i[m], w.name === r.name) {
        if (w.state === Ac) return Oy(c);
        w.state === $y ? (w.state = zc, w.timer.stop(), w.on.call("interrupt", e, e.__data__, w.index, w.group), delete i[m]) : +m < t && (w.state = zc, w.timer.stop(), w.on.call("cancel", e, e.__data__, w.index, w.group), delete i[m]);
      }
    if (Oy(function() {
      r.state === Ac && (r.state = $y, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Bp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Bp) {
      for (r.state = Ac, s = new Array(g = r.tween.length), m = 0, h = -1; m < g; ++m)
        (w = r.tween[m].value.call(e, e.__data__, r.index, r.group)) && (s[++h] = w);
      s.length = h + 1;
    }
  }
  function u(f) {
    for (var m = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = Wp, 1), h = -1, g = s.length; ++h < g; )
      s[h].call(e, m);
    r.state === Wp && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = zc, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function Oc(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Bp && i.state < Wp, i.state = zc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function l4(e) {
  return this.each(function() {
    Oc(this, e);
  });
}
function c4(e, t) {
  var r, i;
  return function() {
    var s = ir(this, e), a = s.tween;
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
function u4(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = ir(this, e), c = a.tween;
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
function d4(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Hn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? c4 : u4)(r, e, t));
}
function Oh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = ir(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return Hn(s, i).value[t];
  };
}
function rb(e, t) {
  var r;
  return (typeof t == "number" ? Zn : t instanceof Uo ? Kc : (r = Uo(t)) ? (t = r, Kc) : K1)(e, t);
}
function f4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function p4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function h4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function m4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function g4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function y4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function v4(e, t) {
  var r = hu(e), i = r === "transform" ? qP : rb;
  return this.attrTween(e, typeof t == "function" ? (r.local ? y4 : g4)(r, i, Oh(this, "attr." + e, t)) : t == null ? (r.local ? p4 : f4)(r) : (r.local ? m4 : h4)(r, i, t));
}
function x4(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function w4(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function b4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && w4(e, a)), r;
  }
  return s._value = t, s;
}
function k4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && x4(e, a)), r;
  }
  return s._value = t, s;
}
function _4(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = hu(e);
  return this.tween(r, (i.local ? b4 : k4)(i, t));
}
function S4(e, t) {
  return function() {
    zh(this, e).delay = +t.apply(this, arguments);
  };
}
function C4(e, t) {
  return t = +t, function() {
    zh(this, e).delay = t;
  };
}
function E4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? S4 : C4)(t, e)) : Hn(this.node(), t).delay;
}
function N4(e, t) {
  return function() {
    ir(this, e).duration = +t.apply(this, arguments);
  };
}
function M4(e, t) {
  return t = +t, function() {
    ir(this, e).duration = t;
  };
}
function P4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? N4 : M4)(t, e)) : Hn(this.node(), t).duration;
}
function R4(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    ir(this, e).ease = t;
  };
}
function I4(e) {
  var t = this._id;
  return arguments.length ? this.each(R4(t, e)) : Hn(this.node(), t).ease;
}
function j4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    ir(this, e).ease = r;
  };
}
function T4(e) {
  if (typeof e != "function") throw new Error();
  return this.each(j4(this._id, e));
}
function D4(e) {
  typeof e != "function" && (e = S1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Nr(i, this._parents, this._name, this._id);
}
function A4(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], m = p.length, h = c[u] = new Array(m), g, w = 0; w < m; ++w)
      (g = p[w] || f[w]) && (h[w] = g);
  for (; u < i; ++u)
    c[u] = t[u];
  return new Nr(c, this._parents, this._name, this._id);
}
function z4(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function O4(e, t, r) {
  var i, s, a = z4(t) ? zh : ir;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function L4(e, t) {
  var r = this._id;
  return arguments.length < 2 ? Hn(this.node(), r).on.on(e) : this.each(O4(r, e, t));
}
function $4(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function F4() {
  return this.on("end.remove", $4(this._id));
}
function H4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Eh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), m, h, g = 0; g < p; ++g)
      (m = u[g]) && (h = e.call(m, m.__data__, g, u)) && ("__data__" in m && (h.__data__ = m.__data__), f[g] = h, vu(f[g], t, r, g, f, Hn(m, r)));
  return new Nr(a, this._parents, t, r);
}
function V4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = _1(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, m, h = 0; h < f; ++h)
      if (m = p[h]) {
        for (var g = e.call(m, m.__data__, h, p), w, b = Hn(m, r), _ = 0, S = g.length; _ < S; ++_)
          (w = g[_]) && vu(w, t, r, _, g, b);
        a.push(g), c.push(m);
      }
  return new Nr(a, c, t, r);
}
var B4 = Ia.prototype.constructor;
function W4() {
  return new B4(this._groups, this._parents);
}
function U4(e, t) {
  var r, i, s;
  return function() {
    var a = ns(this, e), c = (this.style.removeProperty(e), ns(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function ob(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Y4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = ns(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function G4(e, t, r) {
  var i, s, a;
  return function() {
    var c = ns(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), ns(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function X4(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = ir(this, e), f = p.on, m = p.value[a] == null ? u || (u = ob(t)) : void 0;
    (f !== r || s !== m) && (i = (r = f).copy()).on(c, s = m), p.on = i;
  };
}
function K4(e, t, r) {
  var i = (e += "") == "transform" ? KP : rb;
  return t == null ? this.styleTween(e, U4(e, i)).on("end.style." + e, ob(e)) : typeof t == "function" ? this.styleTween(e, G4(e, i, Oh(this, "style." + e, t))).each(X4(this._id, e)) : this.styleTween(e, Y4(e, i, t), r).on("end.style." + e, null);
}
function q4(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function Q4(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && q4(e, c, r)), i;
  }
  return a._value = t, a;
}
function Z4(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, Q4(e, t, r ?? ""));
}
function J4(e) {
  return function() {
    this.textContent = e;
  };
}
function eR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function tR(e) {
  return this.tween("text", typeof e == "function" ? eR(Oh(this, "text", e)) : J4(e == null ? "" : e + ""));
}
function nR(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function rR(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && nR(s)), t;
  }
  return i._value = e, i;
}
function oR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, rR(e));
}
function iR() {
  for (var e = this._name, t = this._id, r = ib(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var m = Hn(p, t);
        vu(p, e, r, f, c, {
          time: m.time + m.delay + m.duration,
          delay: 0,
          duration: m.duration,
          ease: m.ease
        });
      }
  return new Nr(i, this._parents, e, r);
}
function sR() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = ir(this, i), m = f.on;
      m !== e && (t = (e = m).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var aR = 0;
function Nr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function ib() {
  return ++aR;
}
var yr = Ia.prototype;
Nr.prototype = {
  constructor: Nr,
  select: H4,
  selectAll: V4,
  selectChild: yr.selectChild,
  selectChildren: yr.selectChildren,
  filter: D4,
  merge: A4,
  selection: W4,
  transition: iR,
  call: yr.call,
  nodes: yr.nodes,
  node: yr.node,
  size: yr.size,
  empty: yr.empty,
  each: yr.each,
  on: L4,
  attr: v4,
  attrTween: _4,
  style: K4,
  styleTween: Z4,
  text: tR,
  textTween: oR,
  remove: F4,
  tween: d4,
  delay: E4,
  duration: P4,
  ease: I4,
  easeVarying: T4,
  end: sR,
  [Symbol.iterator]: yr[Symbol.iterator]
};
var lR = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: o4
};
function cR(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function uR(e) {
  var t, r;
  e instanceof Nr ? (t = e._id, e = e._name) : (t = ib(), (r = lR).time = Ih(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && vu(p, e, t, f, c, r || cR(p, t));
  return new Nr(i, this._parents, e, t);
}
Ia.prototype.interrupt = l4;
Ia.prototype.transition = uR;
var hc = (e) => () => e;
function dR(e, {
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
function kr(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
kr.prototype = {
  constructor: kr,
  scale: function(e) {
    return e === 1 ? this : new kr(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new kr(this.k, this.x + this.k * e, this.y + this.k * t);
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
var xu = new kr(1, 0, 0);
sb.prototype = kr.prototype;
function sb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return xu;
  return e.__zoom;
}
function op(e) {
  e.stopImmediatePropagation();
}
function sa(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function fR(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function pR() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Fy() {
  return this.__zoom || xu;
}
function hR(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function mR() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function gR(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function ab() {
  var e = fR, t = pR, r = gR, i = hR, s = mR, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Dc, f = pu("start", "zoom", "end"), m, h, g, w = 500, b = 150, _ = 0, S = 10;
  function C(I) {
    I.property("__zoom", Fy).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", B).on("dblclick.zoom", Q).filter(s).on("touchstart.zoom", G).on("touchmove.zoom", q).on("touchend.zoom touchcancel.zoom", U).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, W, $, H) {
    var L = I.selection ? I.selection() : I;
    L.property("__zoom", Fy), I !== L ? D(I, W, $, H) : L.interrupt().each(function() {
      R(this, arguments).event(H).start().zoom(null, typeof W == "function" ? W.apply(this, arguments) : W).end();
    });
  }, C.scaleBy = function(I, W, $, H) {
    C.scaleTo(I, function() {
      var L = this.__zoom.k, F = typeof W == "function" ? W.apply(this, arguments) : W;
      return L * F;
    }, $, H);
  }, C.scaleTo = function(I, W, $, H) {
    C.transform(I, function() {
      var L = t.apply(this, arguments), F = this.__zoom, T = $ == null ? N(L) : typeof $ == "function" ? $.apply(this, arguments) : $, j = F.invert(T), z = typeof W == "function" ? W.apply(this, arguments) : W;
      return r(E(M(F, z), T, j), L, c);
    }, $, H);
  }, C.translateBy = function(I, W, $, H) {
    C.transform(I, function() {
      return r(this.__zoom.translate(
        typeof W == "function" ? W.apply(this, arguments) : W,
        typeof $ == "function" ? $.apply(this, arguments) : $
      ), t.apply(this, arguments), c);
    }, null, H);
  }, C.translateTo = function(I, W, $, H, L) {
    C.transform(I, function() {
      var F = t.apply(this, arguments), T = this.__zoom, j = H == null ? N(F) : typeof H == "function" ? H.apply(this, arguments) : H;
      return r(xu.translate(j[0], j[1]).scale(T.k).translate(
        typeof W == "function" ? -W.apply(this, arguments) : -W,
        typeof $ == "function" ? -$.apply(this, arguments) : -$
      ), F, c);
    }, H, L);
  };
  function M(I, W) {
    return W = Math.max(a[0], Math.min(a[1], W)), W === I.k ? I : new kr(W, I.x, I.y);
  }
  function E(I, W, $) {
    var H = W[0] - $[0] * I.k, L = W[1] - $[1] * I.k;
    return H === I.x && L === I.y ? I : new kr(I.k, H, L);
  }
  function N(I) {
    return [(+I[0][0] + +I[1][0]) / 2, (+I[0][1] + +I[1][1]) / 2];
  }
  function D(I, W, $, H) {
    I.on("start.zoom", function() {
      R(this, arguments).event(H).start();
    }).on("interrupt.zoom end.zoom", function() {
      R(this, arguments).event(H).end();
    }).tween("zoom", function() {
      var L = this, F = arguments, T = R(L, F).event(H), j = t.apply(L, F), z = $ == null ? N(j) : typeof $ == "function" ? $.apply(L, F) : $, ee = Math.max(j[1][0] - j[0][0], j[1][1] - j[0][1]), re = L.__zoom, J = typeof W == "function" ? W.apply(L, F) : W, Z = p(re.invert(z).concat(ee / re.k), J.invert(z).concat(ee / J.k));
      return function(se) {
        if (se === 1) se = J;
        else {
          var K = Z(se), oe = ee / K[2];
          se = new kr(oe, z[0] - K[0] * oe, z[1] - K[1] * oe);
        }
        T.zoom(null, se);
      };
    });
  }
  function R(I, W, $) {
    return !$ && I.__zooming || new A(I, W);
  }
  function A(I, W) {
    this.that = I, this.args = W, this.active = 0, this.sourceEvent = null, this.extent = t.apply(I, W), this.taps = 0;
  }
  A.prototype = {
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
      var W = ln(this.that).datum();
      f.call(
        I,
        this.that,
        new dR(I, {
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
    var $ = R(this, W).event(I), H = this.__zoom, L = Math.max(a[0], Math.min(a[1], H.k * Math.pow(2, i.apply(this, arguments)))), F = Dn(I);
    if ($.wheel)
      ($.mouse[0][0] !== F[0] || $.mouse[0][1] !== F[1]) && ($.mouse[1] = H.invert($.mouse[0] = F)), clearTimeout($.wheel);
    else {
      if (H.k === L) return;
      $.mouse = [F, H.invert(F)], Oc(this), $.start();
    }
    sa(I), $.wheel = setTimeout(T, b), $.zoom("mouse", r(E(M(H, L), $.mouse[0], $.mouse[1]), $.extent, c));
    function T() {
      $.wheel = null, $.end();
    }
  }
  function B(I, ...W) {
    if (g || !e.apply(this, arguments)) return;
    var $ = I.currentTarget, H = R(this, W, !0).event(I), L = ln(I.view).on("mousemove.zoom", z, !0).on("mouseup.zoom", ee, !0), F = Dn(I, $), T = I.clientX, j = I.clientY;
    D1(I.view), op(I), H.mouse = [F, this.__zoom.invert(F)], Oc(this), H.start();
    function z(re) {
      if (sa(re), !H.moved) {
        var J = re.clientX - T, Z = re.clientY - j;
        H.moved = J * J + Z * Z > _;
      }
      H.event(re).zoom("mouse", r(E(H.that.__zoom, H.mouse[0] = Dn(re, $), H.mouse[1]), H.extent, c));
    }
    function ee(re) {
      L.on("mousemove.zoom mouseup.zoom", null), A1(re.view, H.moved), sa(re), H.event(re).end();
    }
  }
  function Q(I, ...W) {
    if (e.apply(this, arguments)) {
      var $ = this.__zoom, H = Dn(I.changedTouches ? I.changedTouches[0] : I, this), L = $.invert(H), F = $.k * (I.shiftKey ? 0.5 : 2), T = r(E(M($, F), H, L), t.apply(this, W), c);
      sa(I), u > 0 ? ln(this).transition().duration(u).call(D, T, H, I) : ln(this).call(C.transform, T, H, I);
    }
  }
  function G(I, ...W) {
    if (e.apply(this, arguments)) {
      var $ = I.touches, H = $.length, L = R(this, W, I.changedTouches.length === H).event(I), F, T, j, z;
      for (op(I), T = 0; T < H; ++T)
        j = $[T], z = Dn(j, this), z = [z, this.__zoom.invert(z), j.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== z[2] && (L.touch1 = z, L.taps = 0) : (L.touch0 = z, F = !0, L.taps = 1 + !!m);
      m && (m = clearTimeout(m)), F && (L.taps < 2 && (h = z[0], m = setTimeout(function() {
        m = null;
      }, w)), Oc(this), L.start());
    }
  }
  function q(I, ...W) {
    if (this.__zooming) {
      var $ = R(this, W).event(I), H = I.changedTouches, L = H.length, F, T, j, z;
      for (sa(I), F = 0; F < L; ++F)
        T = H[F], j = Dn(T, this), $.touch0 && $.touch0[2] === T.identifier ? $.touch0[0] = j : $.touch1 && $.touch1[2] === T.identifier && ($.touch1[0] = j);
      if (T = $.that.__zoom, $.touch1) {
        var ee = $.touch0[0], re = $.touch0[1], J = $.touch1[0], Z = $.touch1[1], se = (se = J[0] - ee[0]) * se + (se = J[1] - ee[1]) * se, K = (K = Z[0] - re[0]) * K + (K = Z[1] - re[1]) * K;
        T = M(T, Math.sqrt(se / K)), j = [(ee[0] + J[0]) / 2, (ee[1] + J[1]) / 2], z = [(re[0] + Z[0]) / 2, (re[1] + Z[1]) / 2];
      } else if ($.touch0) j = $.touch0[0], z = $.touch0[1];
      else return;
      $.zoom("touch", r(E(T, j, z), $.extent, c));
    }
  }
  function U(I, ...W) {
    if (this.__zooming) {
      var $ = R(this, W).event(I), H = I.changedTouches, L = H.length, F, T;
      for (op(I), g && clearTimeout(g), g = setTimeout(function() {
        g = null;
      }, w), F = 0; F < L; ++F)
        T = H[F], $.touch0 && $.touch0[2] === T.identifier ? delete $.touch0 : $.touch1 && $.touch1[2] === T.identifier && delete $.touch1;
      if ($.touch1 && !$.touch0 && ($.touch0 = $.touch1, delete $.touch1), $.touch0) $.touch0[1] = this.__zoom.invert($.touch0[0]);
      else if ($.end(), $.taps === 2 && (T = Dn(T, this), Math.hypot(h[0] - T[0], h[1] - T[1]) < S)) {
        var j = ln(this).on("dblclick.zoom");
        j && j.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(I) {
    return arguments.length ? (i = typeof I == "function" ? I : hc(+I), C) : i;
  }, C.filter = function(I) {
    return arguments.length ? (e = typeof I == "function" ? I : hc(!!I), C) : e;
  }, C.touchable = function(I) {
    return arguments.length ? (s = typeof I == "function" ? I : hc(!!I), C) : s;
  }, C.extent = function(I) {
    return arguments.length ? (t = typeof I == "function" ? I : hc([[+I[0][0], +I[0][1]], [+I[1][0], +I[1][1]]]), C) : t;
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
const $n = {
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
}, xa = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], lb = ["Enter", " ", "Escape"], cb = {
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
var ss;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(ss || (ss = {}));
var Bo;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Bo || (Bo = {}));
var wa;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(wa || (wa = {}));
const ub = {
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
var oo;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(oo || (oo = {}));
var eu;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(eu || (eu = {}));
var Pe;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Pe || (Pe = {}));
const Hy = {
  [Pe.Left]: Pe.Right,
  [Pe.Right]: Pe.Left,
  [Pe.Top]: Pe.Bottom,
  [Pe.Bottom]: Pe.Top
}, db = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, yR = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Lh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ta = (e, t = [0, 0]) => {
  const { width: r, height: i } = Vn(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, vR = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Lh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, wu(s, tu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? bu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Da = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = wu(r, tu(s)), i = !0);
  }), i ? bu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, $h = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, m = t.height / s, h = [];
  for (const g of e.values()) {
    const { measured: w, selectable: b = !0, hidden: _ = !1 } = g;
    if (c && !b || _)
      continue;
    const S = w.width ?? g.width ?? g.initialWidth ?? 0, C = w.height ?? g.height ?? g.initialHeight ?? 0, { x: M, y: E } = g.internals.positionAbsolute, N = mb(u, p, f, m, M, E, S, C), D = S * C, R = a && N > 0;
    (!g.internals.handleBounds || R || N >= D || g.dragging) && h.push(g);
  }
  return h;
}, xR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function wR(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: c, height: u } = Vn(s);
      a = c > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function bR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = wR(e, c), p = Da(u), f = Hh(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function fb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const c = r.get(e), u = c.parentId ? r.get(c.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, m = c.origin ?? i;
  let h = c.extent || s;
  if (c.extent === "parent" && !c.expandParent)
    if (!u)
      a == null || a("005", $n.error005());
    else {
      const { width: w, height: b } = Vn(u);
      w && b && (h = [
        [p, f],
        [p + w, f + b]
      ]);
    }
  else u && Xo(c.extent) && (h = [
    [c.extent[0][0] + p, c.extent[0][1] + f],
    [c.extent[1][0] + p, c.extent[1][1] + f]
  ]);
  const g = Xo(h) ? Go(t, h, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", $n.error015())), {
    position: {
      x: g.x - p + (c.measured.width ?? 0) * m[0],
      y: g.y - f + (c.measured.height ?? 0) * m[1]
    },
    positionAbsolute: g
  };
}
async function kR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((g) => g.id)), c = [];
  for (const g of r) {
    if (g.deletable === !1)
      continue;
    const w = a.has(g.id), b = !w && g.parentId && c.find((_) => _.id === g.parentId);
    (w || b) && c.push(g);
  }
  const u = new Set(t.map((g) => g.id)), p = i.filter((g) => g.deletable !== !1), m = xR(c, p);
  for (const g of p)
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
const as = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), Go = (e = { x: 0, y: 0 }, t, r) => ({
  x: as(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: as(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function pb(e, t, r) {
  const { width: i, height: s } = Vn(r), { x: a, y: c } = r.internals.positionAbsolute;
  return Go(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const Vy = (e, t, r) => e < t ? as(Math.abs(e - t), 1, t) / t : e > r ? -as(Math.abs(e - r), 1, t) / t : 0, Fh = (e, t, r = 15, i = 40) => {
  const s = Vy(e.x, i, t.width - i) * r, a = Vy(e.y, i, t.height - i) * r;
  return [s, a];
}, wu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Up = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), bu = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), ba = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Lh(e) ? e.internals.positionAbsolute : Ta(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, tu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Lh(e) ? e.internals.positionAbsolute : Ta(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, hb = (e, t) => bu(wu(Up(e), Up(t))), mb = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, nu = (e, t) => mb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), By = (e) => On(e.width) && On(e.height) && On(e.x) && On(e.y), On = (e) => !isNaN(e) && isFinite(e), gb = (e, t) => (r, i) => {
}, Aa = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), za = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Aa(u, c) : u;
}, ls = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function $i(e, t) {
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
function _R(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = $i(e, r), s = $i(e, t);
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
    const i = $i(e.top ?? e.y ?? 0, r), s = $i(e.bottom ?? e.y ?? 0, r), a = $i(e.left ?? e.x ?? 0, t), c = $i(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function SR(e, t, r, i, s, a) {
  const { x: c, y: u } = ls(e, [t, r, i]), { x: p, y: f } = ls({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - p, h = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(h)
  };
}
const Hh = (e, t, r, i, s, a) => {
  const c = _R(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), m = as(f, i, s), h = e.x + e.width / 2, g = e.y + e.height / 2, w = t / 2 - h * m, b = r / 2 - g * m, _ = SR(e, w, b, m, t, r), S = {
    left: Math.min(_.left - c.left, 0),
    top: Math.min(_.top - c.top, 0),
    right: Math.min(_.right - c.right, 0),
    bottom: Math.min(_.bottom - c.bottom, 0)
  };
  return {
    x: w - S.left + S.right,
    y: b - S.top + S.bottom,
    zoom: m
  };
}, ka = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Xo(e) {
  return e != null && e !== "parent";
}
function Vn(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function yb(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function vb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function Wy(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function CR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function ER(e) {
  return { ...cb, ...e || {} };
}
function xb(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function pa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Ln(e), u = za({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? Aa(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const Vh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), wb = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, NR = ["INPUT", "SELECT", "TEXTAREA"];
function bb(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : NR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const kb = (e) => "clientX" in e, Ln = (e, t) => {
  var a, c;
  const r = kb(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, Uy = (e, t, r, i, s) => {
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
      ...Vh(c)
    };
  });
};
function _b({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(p - e), h = Math.abs(f - t);
  return [p, f, m, h];
}
function mc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Yy({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Pe.Left:
      return [t - mc(t - i, a), r];
    case Pe.Right:
      return [t + mc(i - t, a), r];
    case Pe.Top:
      return [t, r - mc(r - s, a)];
    case Pe.Bottom:
      return [t, r + mc(s - r, a)];
  }
}
function Sb({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, curvature: c = 0.25 }) {
  const [u, p] = Yy({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, m] = Yy({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [h, g, w, b] = _b({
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
    b
  ];
}
function Cb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function MR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function PR({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = wu(tu(e), tu(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return nu(c, bu(a)) > 0;
}
const RR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, IR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), jR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", $n.error006()), t;
  const i = r.getEdgeId || RR;
  let s;
  return db(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, IR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function Eb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = Cb({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const Gy = {
  [Pe.Left]: { x: -1, y: 0 },
  [Pe.Right]: { x: 1, y: 0 },
  [Pe.Top]: { x: 0, y: -1 },
  [Pe.Bottom]: { x: 0, y: 1 }
}, TR = ({ source: e, sourcePosition: t = Pe.Bottom, target: r }) => t === Pe.Left || t === Pe.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Xy = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), DR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function AR({ source: e, sourcePosition: t = Pe.Bottom, target: r, targetPosition: i = Pe.Top, center: s, offset: a, stepPosition: c }) {
  const u = Gy[t], p = Gy[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + p.x * a, y: r.y + p.y * a }, h = TR({
    source: f,
    sourcePosition: t,
    target: m
  }), g = h.x !== 0 ? "x" : "y", w = h[g];
  let b = [], _, S;
  const C = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [, , E, N] = Cb({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[g] * p[g] === -1) {
    g === "x" ? (_ = s.x ?? f.x + (m.x - f.x) * c, S = s.y ?? (f.y + m.y) / 2) : (_ = s.x ?? (f.x + m.x) / 2, S = s.y ?? f.y + (m.y - f.y) * c);
    const O = [
      { x: _, y: f.y },
      { x: _, y: m.y }
    ], B = [
      { x: f.x, y: S },
      { x: m.x, y: S }
    ];
    u[g] === w ? b = g === "x" ? O : B : b = g === "x" ? B : O;
  } else {
    const O = [{ x: f.x, y: m.y }], B = [{ x: m.x, y: f.y }];
    if (g === "x" ? b = u.x === w ? B : O : b = u.y === w ? O : B, t === i) {
      const I = Math.abs(e[g] - r[g]);
      if (I <= a) {
        const W = Math.min(a - 1, a - I);
        u[g] === w ? C[g] = (f[g] > e[g] ? -1 : 1) * W : M[g] = (m[g] > r[g] ? -1 : 1) * W;
      }
    }
    if (t !== i) {
      const I = g === "x" ? "y" : "x", W = u[g] === p[I], $ = f[I] > m[I], H = f[I] < m[I];
      (u[g] === 1 && (!W && $ || W && H) || u[g] !== 1 && (!W && H || W && $)) && (b = g === "x" ? O : B);
    }
    const Q = { x: f.x + C.x, y: f.y + C.y }, G = { x: m.x + M.x, y: m.y + M.y }, q = Math.max(Math.abs(Q.x - b[0].x), Math.abs(G.x - b[0].x)), U = Math.max(Math.abs(Q.y - b[0].y), Math.abs(G.y - b[0].y));
    q >= U ? (_ = (Q.x + G.x) / 2, S = b[0].y) : (_ = b[0].x, S = (Q.y + G.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, R = { x: m.x + M.x, y: m.y + M.y }, A = [];
  for (const O of [e, D, ...b, R, r]) {
    const [B, Q] = A.slice(-2);
    Q && DR(B, Q, O) && A.pop(), A.push(O);
  }
  return [A, _, S, E, N];
}
function zR(e, t, r, i) {
  const s = Math.min(Xy(e, t) / 2, Xy(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function Yp({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: m = 0.5 }) {
  const [h, g, w, b, _] = AR({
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
    S += zR(h[C - 1], h[C], h[C + 1], c);
  return S += `L${h[h.length - 1].x} ${h[h.length - 1].y}`, [S, g, w, b, _];
}
function Ky(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function OR(e) {
  var h;
  const { sourceNode: t, targetNode: r } = e;
  if (!Ky(t) || !Ky(r))
    return null;
  const i = t.internals.handleBounds || qy(t.handles), s = r.internals.handleBounds || qy(r.handles), a = Qy((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = Qy(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === ss.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (h = e.onError) == null || h.call(e, "008", $n.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || Pe.Bottom, p = (c == null ? void 0 : c.position) || Pe.Top, f = Ko(t, a, u), m = Ko(r, c, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: m.x,
    targetY: m.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function qy(e) {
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
function Ko(e, t, r = Pe.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? Vn(e);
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
function Qy(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Gp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function LR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = Gp(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const Nb = 1e3, $R = 10, Bh = {
  nodeOrigin: [0, 0],
  nodeExtent: xa,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, FR = {
  ...Bh,
  checkEquality: !0
};
function Wh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function HR(e, t, r) {
  const i = Wh(Bh, r);
  for (const s of e.values())
    if (s.parentId)
      Yh(s, e, t, i);
    else {
      const a = Ta(s, i.nodeOrigin), c = Xo(s.extent) ? s.extent : i.nodeExtent, u = Go(a, c, Vn(s));
      s.internals.positionAbsolute = u;
    }
}
function VR(e, t) {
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
function Uh(e) {
  return e === "manual";
}
function Xp(e, t, r, i = {}) {
  var m, h;
  const s = Wh(FR, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !Uh(s.zIndexMode) ? Nb : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const g of e) {
    let w = c.get(g.id);
    if (s.checkEquality && g === (w == null ? void 0 : w.internals.userNode))
      t.set(g.id, w);
    else {
      const b = Ta(g, s.nodeOrigin), _ = Xo(g.extent) ? g.extent : s.nodeExtent, S = Go(b, _, Vn(g));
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
          handleBounds: VR(g, w),
          z: Mb(g, u, s.zIndexMode),
          userNode: g
        }
      }, t.set(g.id, w);
    }
    (w.measured === void 0 || w.measured.width === void 0 || w.measured.height === void 0) && !w.hidden && (p = !1), g.parentId && Yh(w, t, r, i, a), f || (f = g.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function BR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Yh(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = Wh(Bh, i), f = e.parentId, m = t.get(f);
  if (!m) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  BR(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && p === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * $R), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const h = a && !Uh(p) ? Nb : 0, { x: g, y: w, z: b } = WR(e, m, c, u, h, p), { positionAbsolute: _ } = e.internals, S = g !== _.x || w !== _.y;
  (S || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: S ? { x: g, y: w } : _,
      z: b
    }
  });
}
function Mb(e, t, r) {
  const i = On(e.zIndex) ? e.zIndex : 0;
  return Uh(r) ? i : i + (e.selected ? t : 0);
}
function WR(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = Vn(e), f = Ta(e, r), m = Xo(e.extent) ? Go(f, e.extent, p) : f;
  let h = Go({ x: c + m.x, y: u + m.y }, i, p);
  e.extent === "parent" && (h = pb(h, p, t));
  const g = Mb(e, s, a), w = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: w >= g ? w + 1 : g
  };
}
function Gh(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? ba(p), m = hb(f, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const m = p.internals.positionAbsolute, h = Vn(p), g = p.origin ?? i, w = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, b = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, _ = Math.max(h.width, Math.round(u.width)), S = Math.max(h.height, Math.round(u.height)), C = (_ - h.width) * g[0], M = (S - h.height) * g[1];
    (w > 0 || b > 0 || C || M) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - w + C,
        y: p.position.y - b + M
      }
    }), (E = r.get(f)) == null || E.forEach((N) => {
      e.some((D) => D.id === N.id) || s.push({
        id: N.id,
        type: "position",
        position: {
          x: N.position.x + w,
          y: N.position.y + b
        }
      });
    })), (h.width < u.width || h.height < u.height || w || b) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: _ + (w ? g[0] * w - C : 0),
        height: S + (b ? g[1] * b - M : 0)
      }
    });
  }), s;
}
function UR(e, t, r, i, s, a, c) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], m = window.getComputedStyle(u), { m22: h } = new window.DOMMatrixReadOnly(m.transform), g = [];
  for (const w of e.values()) {
    const b = t.get(w.id);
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
    const _ = Vh(w.nodeElement), S = b.measured.width !== _.width || b.measured.height !== _.height;
    if (!!(_.width && _.height && (S || !b.internals.handleBounds || w.force))) {
      const M = w.nodeElement.getBoundingClientRect(), E = Xo(b.extent) ? b.extent : a;
      let { positionAbsolute: N } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const R = t.get(b.parentId);
        R && (N = pb(N, _, R));
      } else E && (N = Go(N, E, _));
      const D = {
        ...b,
        measured: _,
        internals: {
          ...b.internals,
          positionAbsolute: N,
          handleBounds: {
            source: Uy("source", w.nodeElement, M, h, b.id),
            target: Uy("target", w.nodeElement, M, h, b.id)
          }
        }
      };
      t.set(b.id, D), b.parentId && Yh(D, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, S && (f.push({
        id: b.id,
        type: "dimensions",
        dimensions: _
      }), b.expandParent && b.parentId && g.push({
        id: b.id,
        parentId: b.parentId,
        rect: ba(D, s)
      }));
    }
  }
  if (g.length > 0) {
    const w = Gh(g, t, r, s);
    f.push(...w);
  }
  return { changes: f, updatedInternals: p };
}
async function YR({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function Zy(e, t, r, i, s, a) {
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
function Pb(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, m = `${a}-${u}--${s}-${c}`;
    Zy("source", p, m, e, s, c), Zy("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function Rb(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : Rb(r, t) : !1;
}
function Jy(e, t, r) {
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
function GR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !Rb(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function ip({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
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
function XR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Aa(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function KR({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, m = null, h = !1, g = null, w = !1, b = !1, _ = null;
  function S({ noDragClassName: M, handleSelector: E, domNode: N, isSelectable: D, nodeId: R, nodeClickDistance: A = 0 }) {
    g = ln(N);
    function O({ x: q, y: U }) {
      const { nodeLookup: I, nodeExtent: W, snapGrid: $, snapToGrid: H, nodeOrigin: L, onNodeDrag: F, onSelectionDrag: T, onError: j, updateNodePositions: z } = t();
      a = { x: q, y: U };
      let ee = !1;
      const re = u.size > 1, J = re && W ? Up(Da(u)) : null, Z = re && H ? XR({
        dragItems: u,
        snapGrid: $,
        x: q,
        y: U
      }) : null;
      for (const [se, K] of u) {
        if (!I.has(se))
          continue;
        let oe = { x: q - K.distance.x, y: U - K.distance.y };
        H && (oe = Z ? {
          x: Math.round(oe.x + Z.x),
          y: Math.round(oe.y + Z.y)
        } : Aa(oe, $));
        let ae = null;
        if (re && W && !K.extent && J) {
          const { positionAbsolute: ce } = K.internals, fe = ce.x - J.x + W[0][0], xe = ce.x + K.measured.width - J.x2 + W[1][0], Te = ce.y - J.y + W[0][1], Re = ce.y + K.measured.height - J.y2 + W[1][1];
          ae = [
            [fe, Te],
            [xe, Re]
          ];
        }
        const { position: ge, positionAbsolute: me } = fb({
          nodeId: se,
          nextPosition: oe,
          nodeLookup: I,
          nodeExtent: ae || W,
          nodeOrigin: L,
          onError: j
        });
        ee = ee || K.position.x !== ge.x || K.position.y !== ge.y, K.position = ge, K.internals.positionAbsolute = me;
      }
      if (b = b || ee, !!ee && (z(u, !0), _ && (i || F || !R && T))) {
        const [se, K] = ip({
          nodeId: R,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(_, u, se, K), F == null || F(_, se, K), R || T == null || T(_, K);
      }
    }
    async function B() {
      if (!m)
        return;
      const { transform: q, panBy: U, autoPanSpeed: I, autoPanOnNodeDrag: W } = t();
      if (!W) {
        p = !1, cancelAnimationFrame(c);
        return;
      }
      const [$, H] = Fh(f, m, I);
      ($ !== 0 || H !== 0) && (a.x = (a.x ?? 0) - $ / q[2], a.y = (a.y ?? 0) - H / q[2], await U({ x: $, y: H }) && O(a)), c = requestAnimationFrame(B);
    }
    function Q(q) {
      var J, Z;
      const { nodeLookup: U, multiSelectionActive: I, nodesDraggable: W, transform: $, snapGrid: H, snapToGrid: L, selectNodesOnDrag: F, onNodeDragStart: T, onSelectionDragStart: j, unselectNodesAndEdges: z } = t();
      h = !0;
      const ee = !!R && !I && !((J = U.get(R)) != null && J.selected);
      (!F || !D) && !I && R && ((Z = U.get(R)) != null && Z.selected || z()), D && F && R && (e == null || e(R));
      const re = pa(q.sourceEvent, { transform: $, snapGrid: H, snapToGrid: L, containerBounds: m });
      if (a = re, u = GR(U, W, re, R, ee), u.size > 0 && (r || T || !R && j)) {
        const [se, K] = ip({
          nodeId: R,
          dragItems: u,
          nodeLookup: U
        });
        r == null || r(q.sourceEvent, u, se, K), T == null || T(q.sourceEvent, se, K), R || j == null || j(q.sourceEvent, K);
      }
    }
    const G = z1().clickDistance(A).on("start", (q) => {
      const { domNode: U, nodeDragThreshold: I, transform: W, snapGrid: $, snapToGrid: H } = t();
      m = (U == null ? void 0 : U.getBoundingClientRect()) || null, w = !1, b = !1, _ = q.sourceEvent, I === 0 && Q(q), a = pa(q.sourceEvent, { transform: W, snapGrid: $, snapToGrid: H, containerBounds: m }), f = Ln(q.sourceEvent, m);
    }).on("drag", (q) => {
      const { autoPanOnNodeDrag: U, transform: I, snapGrid: W, snapToGrid: $, nodeDragThreshold: H, nodeLookup: L } = t(), F = pa(q.sourceEvent, { transform: I, snapGrid: W, snapToGrid: $, containerBounds: m });
      if (_ = q.sourceEvent, (q.sourceEvent.type === "touchmove" && q.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      R && !L.has(R)) && (w = !0), !w) {
        if (!p && U && h && (p = !0, B()), !h) {
          const T = Ln(q.sourceEvent, m), j = T.x - f.x, z = T.y - f.y;
          Math.sqrt(j * j + z * z) > H && Q(q);
        }
        (a.x !== F.xSnapped || a.y !== F.ySnapped) && u && h && (f = Ln(q.sourceEvent, m), O(F));
      }
    }).on("end", (q) => {
      if (!h || w) {
        w && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, h = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: U, updateNodePositions: I, onNodeDragStop: W, onSelectionDragStop: $ } = t();
        if (b && (I(u, !1), b = !1), s || W || !R && $) {
          const [H, L] = ip({
            nodeId: R,
            dragItems: u,
            nodeLookup: U,
            dragging: !1
          });
          s == null || s(q.sourceEvent, u, H, L), W == null || W(q.sourceEvent, H, L), R || $ == null || $(q.sourceEvent, L);
        }
      }
    }).filter((q) => {
      const U = q.target;
      return !q.button && (!M || !Jy(U, `.${M}`, N)) && (!E || Jy(U, E, N));
    });
    g.call(G);
  }
  function C() {
    g == null || g.on(".drag", null);
  }
  return {
    update: S,
    destroy: C
  };
}
function qR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    nu(s, ba(a)) > 0 && i.push(a);
  return i;
}
const QR = 250;
function ZR(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = qR(e, r, t + QR);
  for (const f of c) {
    const m = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const h of m) {
      if (i.nodeId === h.nodeId && i.type === h.type && i.id === h.id)
        continue;
      const { x: g, y: w } = Ko(f, h, h.position, !0), b = Math.sqrt(Math.pow(g - e.x, 2) + Math.pow(w - e.y, 2));
      b > t || (b < a ? (s = [{ ...h, x: g, y: w }], a = b) : b === a && s.push({ ...h, x: g, y: w }));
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
function Ib(e, t, r, i, s, a = !1) {
  var f, m, h;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((m = c.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((h = c.internals.handleBounds) == null ? void 0 : h.target) ?? []], p = (r ? u == null ? void 0 : u.find((g) => g.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...Ko(c, p, p.position, !0) } : p;
}
function jb(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function JR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const Tb = () => !0;
function e5(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: m, flowId: h, panBy: g, cancelConnection: w, onConnectStart: b, onConnect: _, onConnectEnd: S, isValidConnection: C = Tb, onReconnectEnd: M, updateConnection: E, getTransform: N, getFromHandle: D, autoPanSpeed: R, dragThreshold: A = 1, handleDomNode: O }) {
  const B = wb(e.target);
  let Q = 0, G;
  const { x: q, y: U } = Ln(e), I = jb(a, O), W = u == null ? void 0 : u.getBoundingClientRect();
  let $ = !1;
  if (!W || !I)
    return;
  const H = Ib(s, I, i, p, t);
  if (!H)
    return;
  let L = Ln(e, W), F = !1, T = null, j = !1, z = null;
  function ee() {
    if (!m || !W)
      return;
    const [ge, me] = Fh(L, W, R);
    g({ x: ge, y: me }), Q = requestAnimationFrame(ee);
  }
  const re = {
    ...H,
    nodeId: s,
    type: I,
    position: H.position
  }, J = p.get(s);
  let se = {
    inProgress: !0,
    isValid: null,
    from: Ko(J, re, Pe.Left, !0),
    fromHandle: re,
    fromPosition: re.position,
    fromNode: J,
    to: L,
    toHandle: null,
    toPosition: Hy[re.position],
    toNode: null,
    pointer: L
  };
  function K() {
    $ = !0, E(se), b == null || b(e, { nodeId: s, handleId: i, handleType: I });
  }
  A === 0 && K();
  function oe(ge) {
    if (!$) {
      const { x: Re, y: tt } = Ln(ge), _t = Re - q, dt = tt - U;
      if (!(_t * _t + dt * dt > A * A))
        return;
      K();
    }
    if (!D() || !re) {
      ae(ge);
      return;
    }
    const me = N();
    L = Ln(ge, W), G = ZR(za(L, me, !1, [1, 1]), r, p, re), F || (ee(), F = !0);
    const ce = Db(ge, {
      handle: G,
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
    z = ce.handleDomNode, T = ce.connection, j = JR(!!G, ce.isValid);
    const fe = p.get(s), xe = fe ? Ko(fe, re, Pe.Left, !0) : se.from, Te = {
      ...se,
      from: xe,
      isValid: j,
      to: ce.toHandle && j ? ls({ x: ce.toHandle.x, y: ce.toHandle.y }, me) : L,
      toHandle: ce.toHandle,
      toPosition: j && ce.toHandle ? ce.toHandle.position : Hy[re.position],
      toNode: ce.toHandle ? p.get(ce.toHandle.nodeId) : null,
      pointer: L
    };
    E(Te), se = Te;
  }
  function ae(ge) {
    if (!("touches" in ge && ge.touches.length > 0)) {
      if ($) {
        (G || z) && T && j && (_ == null || _(T));
        const { inProgress: me, ...ce } = se, fe = {
          ...ce,
          toPosition: se.toHandle ? se.toPosition : null
        };
        S == null || S(ge, fe), a && (M == null || M(ge, fe));
      }
      w(), cancelAnimationFrame(Q), F = !1, j = !1, T = null, z = null, B.removeEventListener("mousemove", oe), B.removeEventListener("mouseup", ae), B.removeEventListener("touchmove", oe), B.removeEventListener("touchend", ae);
    }
  }
  B.addEventListener("mousemove", oe), B.addEventListener("mouseup", ae), B.addEventListener("touchmove", oe), B.addEventListener("touchend", ae);
}
function Db(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = Tb, nodeLookup: m }) {
  const h = a === "target", g = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: w, y: b } = Ln(e), _ = c.elementFromPoint(w, b), S = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : g, C = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const M = jb(void 0, S), E = S.getAttribute("data-nodeid"), N = S.getAttribute("data-handleid"), D = S.classList.contains("connectable"), R = S.classList.contains("connectableend");
    if (!E || !M)
      return C;
    const A = {
      source: h ? E : i,
      sourceHandle: h ? N : s,
      target: h ? i : E,
      targetHandle: h ? s : N
    };
    C.connection = A;
    const B = D && R && (r === ss.Strict ? h && M === "source" || !h && M === "target" : E !== i || N !== s);
    C.isValid = B && f(A), C.toHandle = Ib(E, M, N, m, r, !0);
  }
  return C;
}
const Kp = {
  onPointerDown: e5,
  isValid: Db
};
function t5({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = ln(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: m = 1, pannable: h = !0, zoomable: g = !0, inversePan: w = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const N = r(), D = E.sourceEvent.ctrlKey && ka() ? 10 : 1, R = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, A = N[2] * Math.pow(2, R * D);
      t.scaleTo(A);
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
      const A = i() * Math.max(N[2], Math.log(N[2])) * (w ? -1 : 1), O = {
        x: N[0] - R[0] * A,
        y: N[1] - R[1] * A
      }, B = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: O.x,
        y: O.y,
        zoom: N[2]
      }, B, u);
    }, M = ab().on("start", S).on("zoom", h ? C : null).on("zoom.wheel", g ? b : null);
    s.call(M, {});
  }
  function c() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: c,
    pointer: Dn
  };
}
const ku = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), sp = ({ x: e, y: t, zoom: r }) => xu.translate(e, t).scale(r), ro = (e, t) => e.target.closest(`.${t}`), Ab = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), n5 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, ap = (e, t = 0, r = n5, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, zb = (e) => {
  const t = e.ctrlKey && ka() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function r5({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (m) => {
    if (ro(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const h = r.property("__zoom").k || 1;
    if (m.ctrlKey && c) {
      const S = Dn(m), C = zb(m), M = h * Math.pow(2, C);
      i.scaleTo(r, M, S, m);
      return;
    }
    const g = m.deltaMode === 1 ? 20 : 1;
    let w = s === Bo.Vertical ? 0 : m.deltaX * g, b = s === Bo.Horizontal ? 0 : m.deltaY * g;
    !ka() && m.shiftKey && s !== Bo.Vertical && (w = m.deltaY * g, b = 0), i.translateBy(
      r,
      -(w / h) * a,
      -(b / h) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = ku(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(m, _) : (e.isPanScrolling = !0, u == null || u(m, _)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(m, _), e.isPanScrolling = !1;
    }, 150);
  };
}
function o5({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = ro(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function i5({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = ku(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function s5({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && Ab(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, ku(a.transform)));
  };
}
function a5({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && Ab(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = ku(c.transform);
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
function l5({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: m, connectionInProgress: h }) {
  return (g) => {
    var C;
    const w = t || r, b = i && g.ctrlKey, _ = g.type === "wheel";
    if (g.button === 1 && g.type === "mousedown" && (ro(g, `${m}-flow__node`) || ro(g, `${m}-flow__edge`) || ro(g, `${m}-flow__selection`) || ro(g, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !w && !a && !c && !i || u || h && !_ || ro(g, p) && _ || ro(g, f) && (!_ || a && _ && !t) || !i && g.ctrlKey && _)
      return !1;
    if (!i && g.type === "touchstart" && ((C = g.touches) == null ? void 0 : C.length) > 1)
      return g.preventDefault(), !1;
    if (!w && !a && !b && _ || !s && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(s) && !s.includes(g.button) && g.type === "mousedown")
      return !1;
    const S = Array.isArray(s) && s.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || _ || e) && S;
  };
}
function c5({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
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
  const g = typeof ResizeObserver < "u" ? new ResizeObserver((U) => {
    const I = U[0];
    I != null && I.contentRect && (h = [
      [0, 0],
      [I.contentRect.width, I.contentRect.height]
    ]);
  }) : null;
  g == null || g.observe(e);
  const w = ab().extent(() => h).scaleExtent([t, r]).translateExtent(i), b = ln(e).call(w);
  N({
    x: s.x,
    y: s.y,
    zoom: as(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const _ = b.on("wheel.zoom"), S = b.on("dblclick.zoom");
  w.wheelDelta(zb);
  async function C(U, I) {
    return b ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? fa : Dc).transform(ap(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), U);
    }) : !1;
  }
  function M({ noWheelClassName: U, noPanClassName: I, onPaneContextMenu: W, userSelectionActive: $, panOnScroll: H, panOnDrag: L, panOnScrollMode: F, panOnScrollSpeed: T, preventScrolling: j, zoomOnPinch: z, zoomOnScroll: ee, zoomOnDoubleClick: re, panActivationKeyPressed: J = !1, zoomActivationKeyPressed: Z, lib: se, onTransformChange: K, connectionInProgress: oe, paneClickDistance: ae, selectionOnDrag: ge }) {
    $ && !f.isZoomingOrPanning && w.on("zoom", null);
    const me = H && !Z && !$;
    w.clickDistance(ge ? 1 / 0 : !On(ae) || ae < 0 ? 0 : ae);
    const ce = me ? r5({
      zoomPanValues: f,
      noWheelClassName: U,
      d3Selection: b,
      d3Zoom: w,
      panOnScrollMode: F,
      panOnScrollSpeed: T,
      zoomOnPinch: z,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : o5({
      noWheelClassName: U,
      preventScrolling: j,
      d3ZoomHandler: _
    });
    b.on("wheel.zoom", ce, { passive: !1 });
    const fe = i5({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    w.on("start", fe);
    const xe = s5({
      zoomPanValues: f,
      panOnDrag: L,
      onPaneContextMenu: !!W,
      onPanZoom: a,
      onTransformChange: K
    });
    w.on("zoom", xe);
    const Te = a5({
      zoomPanValues: f,
      panOnDrag: L,
      panOnScroll: H,
      onPaneContextMenu: W,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    w.on("end", Te);
    const Re = l5({
      panActivationKeyPressed: J,
      zoomActivationKeyPressed: Z,
      panOnDrag: L,
      zoomOnScroll: ee,
      panOnScroll: H,
      zoomOnDoubleClick: re,
      zoomOnPinch: z,
      userSelectionActive: $,
      noPanClassName: I,
      noWheelClassName: U,
      lib: se,
      connectionInProgress: oe
    });
    w.filter(Re), re ? b.on("dblclick.zoom", S) : b.on("dblclick.zoom", null);
  }
  function E() {
    w.on("zoom", null), g == null || g.disconnect();
  }
  async function N(U, I, W) {
    const $ = sp(U), H = w == null ? void 0 : w.constrain()($, I, W);
    return H && await C(H), H;
  }
  async function D(U, I) {
    const W = sp(U);
    return await C(W, I), W;
  }
  function R(U) {
    if (b) {
      const I = sp(U), W = b.property("__zoom");
      (W.k !== U.zoom || W.x !== U.x || W.y !== U.y) && (w == null || w.transform(b, I, null, { sync: !0 }));
    }
  }
  function A() {
    const U = b ? sb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: U.x, y: U.y, zoom: U.k };
  }
  async function O(U, I) {
    return b ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? fa : Dc).scaleTo(ap(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), U);
    }) : !1;
  }
  async function B(U, I) {
    return b ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? fa : Dc).scaleBy(ap(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), U);
    }) : !1;
  }
  function Q(U) {
    w == null || w.scaleExtent(U);
  }
  function G(U) {
    w == null || w.translateExtent(U);
  }
  function q(U) {
    const I = !On(U) || U < 0 ? 0 : U;
    w == null || w.clickDistance(I);
  }
  return {
    update: M,
    destroy: E,
    setViewport: D,
    setViewportConstrained: N,
    getViewport: A,
    scaleTo: O,
    scaleBy: B,
    setScaleExtent: Q,
    setTranslateExtent: G,
    syncViewport: R,
    setClickDistance: q
  };
}
var cs;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(cs || (cs = {}));
function u5({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function ev(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function eo(e, t) {
  return Math.max(0, t - e);
}
function to(e, t) {
  return Math.max(0, e - t);
}
function gc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function tv(e, t) {
  return e ? !t : t;
}
function d5(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: m, isVertical: h } = t, g = m && h, { xSnapped: w, ySnapped: b } = r, { minWidth: _, maxWidth: S, minHeight: C, maxHeight: M } = i, { x: E, y: N, width: D, height: R, aspectRatio: A } = e;
  let O = Math.floor(m ? w - e.pointerX : 0), B = Math.floor(h ? b - e.pointerY : 0);
  const Q = D + (p ? -O : O), G = R + (f ? -B : B), q = -a[0] * D, U = -a[1] * R;
  let I = gc(Q, _, S), W = gc(G, C, M);
  if (c) {
    let L = 0, F = 0;
    p && O < 0 ? L = eo(E + O + q, c[0][0]) : !p && O > 0 && (L = to(E + Q + q, c[1][0])), f && B < 0 ? F = eo(N + B + U, c[0][1]) : !f && B > 0 && (F = to(N + G + U, c[1][1])), I = Math.max(I, L), W = Math.max(W, F);
  }
  if (u) {
    let L = 0, F = 0;
    p && O > 0 ? L = to(E + O, u[0][0]) : !p && O < 0 && (L = eo(E + Q, u[1][0])), f && B > 0 ? F = to(N + B, u[0][1]) : !f && B < 0 && (F = eo(N + G, u[1][1])), I = Math.max(I, L), W = Math.max(W, F);
  }
  if (s) {
    if (m) {
      const L = gc(Q / A, C, M) * A;
      if (I = Math.max(I, L), c) {
        let F = 0;
        !p && !f || p && !f && g ? F = to(N + U + Q / A, c[1][1]) * A : F = eo(N + U + (p ? O : -O) / A, c[0][1]) * A, I = Math.max(I, F);
      }
      if (u) {
        let F = 0;
        !p && !f || p && !f && g ? F = eo(N + Q / A, u[1][1]) * A : F = to(N + (p ? O : -O) / A, u[0][1]) * A, I = Math.max(I, F);
      }
    }
    if (h) {
      const L = gc(G * A, _, S) / A;
      if (W = Math.max(W, L), c) {
        let F = 0;
        !p && !f || f && !p && g ? F = to(E + G * A + q, c[1][0]) / A : F = eo(E + (f ? B : -B) * A + q, c[0][0]) / A, W = Math.max(W, F);
      }
      if (u) {
        let F = 0;
        !p && !f || f && !p && g ? F = eo(E + G * A, u[1][0]) / A : F = to(E + (f ? B : -B) * A, u[0][0]) / A, W = Math.max(W, F);
      }
    }
  }
  B = B + (B < 0 ? W : -W), O = O + (O < 0 ? I : -I), s && (g ? Q > G * A ? B = (tv(p, f) ? -O : O) / A : O = (tv(p, f) ? -B : B) * A : m ? (B = O / A, f = p) : (O = B * A, p = f));
  const $ = p ? E + O : E, H = f ? N + B : N;
  return {
    width: D + (p ? -O : O),
    height: R + (f ? -B : B),
    x: a[0] * O * (p ? -1 : 1) + $,
    y: a[1] * B * (f ? -1 : 1) + H
  };
}
const Ob = { width: 0, height: 0, x: 0, y: 0 }, f5 = {
  ...Ob,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function p5(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function h5({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = ln(e);
  let c = {
    controlDirection: ev("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: m, keepAspectRatio: h, resizeDirection: g, onResizeStart: w, onResize: b, onResizeEnd: _, shouldResize: S }) {
    let C = { ...Ob }, M = { ...f5 };
    c = {
      boundaries: m,
      resizeDirection: g,
      keepAspectRatio: h,
      controlDirection: ev(f)
    };
    let E, N = null, D = [], R, A, O;
    const B = z1().on("start", (Q) => {
      const { nodeLookup: G, transform: q, snapGrid: U, snapToGrid: I, nodeOrigin: W, paneDomNode: $ } = r();
      if (E = G.get(t), !E)
        return;
      N = ($ == null ? void 0 : $.getBoundingClientRect()) ?? null;
      const { xSnapped: H, ySnapped: L } = pa(Q.sourceEvent, {
        transform: q,
        snapGrid: U,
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
        pointerY: L,
        aspectRatio: C.width / C.height
      }, R = void 0, A = Xo(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (R = G.get(E.parentId)), R && E.extent === "parent" && (A = [
        [0, 0],
        [R.measured.width, R.measured.height]
      ]), D = [], O = void 0;
      for (const [F, T] of G)
        if (T.parentId === t && (D.push({
          id: F,
          position: { ...T.position },
          extent: T.extent
        }), T.extent === "parent" || T.expandParent)) {
          const j = p5(T, E, T.origin ?? W);
          O ? O = [
            [Math.min(j[0][0], O[0][0]), Math.min(j[0][1], O[0][1])],
            [Math.max(j[1][0], O[1][0]), Math.max(j[1][1], O[1][1])]
          ] : O = j;
        }
      w == null || w(Q, { ...C });
    }).on("drag", (Q) => {
      const { transform: G, snapGrid: q, snapToGrid: U, nodeOrigin: I } = r(), W = pa(Q.sourceEvent, {
        transform: G,
        snapGrid: q,
        snapToGrid: U,
        containerBounds: N
      }), $ = [];
      if (!E)
        return;
      const { x: H, y: L, width: F, height: T } = C, j = {}, z = E.origin ?? I, { width: ee, height: re, x: J, y: Z } = d5(M, c.controlDirection, W, c.boundaries, c.keepAspectRatio, z, A, O), se = ee !== F, K = re !== T, oe = J !== H && se, ae = Z !== L && K;
      if (!oe && !ae && !se && !K)
        return;
      const ge = {
        prevValues: { ...C },
        startX: M.x,
        startY: M.y,
        childNodes: D.map((xe) => ({
          ...xe,
          position: { ...xe.position }
        }))
      };
      if ((oe || ae || z[0] === 1 || z[1] === 1) && (j.x = oe ? J : C.x, j.y = ae ? Z : C.y, C.x = j.x, C.y = j.y, D.length > 0)) {
        const xe = J - H, Te = Z - L;
        for (const Re of D)
          Re.position = {
            x: Re.position.x - xe + z[0] * (ee - F),
            y: Re.position.y - Te + z[1] * (re - T)
          }, $.push(Re);
      }
      if ((se || K) && (j.width = se && (!c.resizeDirection || c.resizeDirection === "horizontal") ? ee : C.width, j.height = K && (!c.resizeDirection || c.resizeDirection === "vertical") ? re : C.height, C.width = j.width, C.height = j.height), R && E.expandParent) {
        const xe = z[0] * (j.width ?? 0);
        j.x && j.x < xe && (C.x = xe, M.x = M.x - (j.x - xe));
        const Te = z[1] * (j.height ?? 0);
        j.y && j.y < Te && (C.y = Te, M.y = M.y - (j.y - Te));
      }
      const me = u5({
        width: C.width,
        prevWidth: F,
        height: C.height,
        prevHeight: T,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: me };
      if ((S == null ? void 0 : S(Q, ce)) === !1) {
        C = ge.prevValues, M.x = ge.startX, M.y = ge.startY, D.forEach((xe, Te) => {
          xe.position = ge.childNodes[Te].position;
        });
        return;
      }
      b == null || b(Q, ce), i(j, $);
    }).on("end", (Q) => {
      _ == null || _(Q, { ...C }), s == null || s({ ...C });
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
var lp = { exports: {} }, cp = {}, up = { exports: {} }, dp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nv;
function m5() {
  if (nv) return dp;
  nv = 1;
  var e = Ra();
  function t(h, g) {
    return h === g && (h !== 0 || 1 / h === 1 / g) || h !== h && g !== g;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(h, g) {
    var w = g(), b = i({ inst: { value: w, getSnapshot: g } }), _ = b[0].inst, S = b[1];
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
  return dp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m, dp;
}
var rv;
function g5() {
  return rv || (rv = 1, up.exports = m5()), up.exports;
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
var ov;
function y5() {
  if (ov) return cp;
  ov = 1;
  var e = Ra(), t = g5();
  function r(f, m) {
    return f === m && (f !== 0 || 1 / f === 1 / m) || f !== f && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return cp.useSyncExternalStoreWithSelector = function(f, m, h, g, w) {
    var b = a(null);
    if (b.current === null) {
      var _ = { hasValue: !1, value: null };
      b.current = _;
    } else _ = b.current;
    b = u(
      function() {
        function C(R) {
          if (!M) {
            if (M = !0, E = R, R = g(R), w !== void 0 && _.hasValue) {
              var A = _.value;
              if (w(A, R))
                return N = A;
            }
            return N = R;
          }
          if (A = N, i(E, R)) return A;
          var O = g(R);
          return w !== void 0 && w(A, O) ? (E = R, A) : (E = R, N = O);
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
    var S = s(f, b[0], b[1]);
    return c(
      function() {
        _.hasValue = !0, _.value = S;
      },
      [S]
    ), p(S), S;
  }, cp;
}
var iv;
function v5() {
  return iv || (iv = 1, lp.exports = y5()), lp.exports;
}
var x5 = v5();
const w5 = /* @__PURE__ */ kx(x5), b5 = {}, sv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, h) => {
    const g = typeof m == "function" ? m(t) : m;
    if (!Object.is(g, t)) {
      const w = t;
      t = h ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((b) => b(t, w));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (b5 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, k5 = (e) => e ? sv(e) : sv, { useDebugValue: _5 } = Sx, { useSyncExternalStoreWithSelector: S5 } = w5, C5 = (e) => e;
function Lb(e, t = C5, r) {
  const i = S5(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return _5(i), i;
}
const av = (e, t) => {
  const r = k5(e), i = (s, a = t) => Lb(r, s, a);
  return Object.assign(i, r), i;
}, E5 = (e, t) => e ? av(e, t) : av;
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
var Oa = _x();
const _u = x.createContext(null), N5 = _u.Provider, $b = $n.error001("react");
function Fe(e, t) {
  const r = x.useContext(_u);
  if (r === null)
    throw new Error($b);
  return Lb(r, e, t);
}
function qe() {
  const e = x.useContext(_u);
  if (e === null)
    throw new Error($b);
  return x.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const lv = { display: "none" }, M5 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, Fb = "react-flow__node-desc", Hb = "react-flow__edge-desc", P5 = "react-flow__aria-live", R5 = (e) => e.ariaLiveMessage, I5 = (e) => e.ariaLabelConfig;
function j5({ rfId: e }) {
  const t = Fe(R5);
  return v.jsx("div", { id: `${P5}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: M5, children: t });
}
function T5({ rfId: e, disableKeyboardA11y: t }) {
  const r = Fe(I5);
  return v.jsxs(v.Fragment, { children: [v.jsx("div", { id: `${Fb}-${e}`, style: lv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), v.jsx("div", { id: `${Hb}-${e}`, style: lv, children: r["edge.a11yDescription.default"] }), !t && v.jsx(j5, { rfId: e })] });
}
const Su = x.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return v.jsx("div", { className: gt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
Su.displayName = "Panel";
const cv = "https://reactflow.dev?utm_source=attribution";
function D5({ proOptions: e, position: t = "bottom-right" }) {
  return x.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : v.jsx(Su, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${cv}`, children: v.jsx("a", { href: cv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const A5 = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, yc = (e) => e.id;
function z5(e, t) {
  return it(e.selectedNodes.map(yc), t.selectedNodes.map(yc)) && it(e.selectedEdges.map(yc), t.selectedEdges.map(yc));
}
function O5({ onSelectionChange: e }) {
  const t = qe(), { selectedNodes: r, selectedEdges: i } = Fe(A5, z5);
  return x.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const L5 = (e) => !!e.onSelectionChangeHandlers;
function $5({ onSelectionChange: e }) {
  const t = Fe(L5);
  return e || t ? v.jsx(O5, { onSelectionChange: e }) : null;
}
const Vb = [0, 0], F5 = { x: 0, y: 0, zoom: 1 }, H5 = [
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
], uv = [...H5, "rfId"], V5 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), dv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: xa,
  nodeOrigin: Vb,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function B5(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = Fe(V5, it), f = qe();
  x.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    m.current = dv, u();
  }), []);
  const m = x.useRef(dv);
  return x.useEffect(
    () => {
      for (const h of uv) {
        const g = e[h], w = m.current[h];
        g !== w && (typeof e[h] > "u" || (h === "nodes" ? t(g) : h === "edges" ? r(g) : h === "minZoom" ? i(g) : h === "maxZoom" ? s(g) : h === "translateExtent" ? a(g) : h === "nodeExtent" ? c(g) : h === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: ER(g) }) : h === "fitView" ? f.setState({ fitViewQueued: g }) : h === "fitViewOptions" ? f.setState({ fitViewOptions: g }) : f.setState({ [h]: g })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    uv.map((h) => e[h])
  ), null;
}
function fv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function W5(e) {
  var i;
  const [t, r] = x.useState(e === "system" ? null : e);
  return x.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = fv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = fv()) != null && i.matches ? "dark" : "light";
}
const pv = typeof document < "u" ? document : null;
function _a(e = null, t = { target: pv, actInsideInputWithModifier: !0 }) {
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
    const p = (t == null ? void 0 : t.target) ?? pv, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (w) => {
        var S, C;
        if (s.current = w.ctrlKey || w.metaKey || w.shiftKey || w.altKey, (!s.current || s.current && !f) && bb(w))
          return !1;
        const _ = mv(w.code, u);
        if (a.current.add(w[_]), hv(c, a.current, !1)) {
          const M = ((C = (S = w.composedPath) == null ? void 0 : S.call(w)) == null ? void 0 : C[0]) || w.target, E = (M == null ? void 0 : M.nodeName) === "BUTTON" || (M == null ? void 0 : M.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && w.preventDefault(), i(!0);
        }
      }, h = (w) => {
        const b = mv(w.code, u);
        hv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(w[b]), w.key === "Meta" && a.current.clear(), s.current = !1;
      }, g = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", m), p == null || p.addEventListener("keyup", h), window.addEventListener("blur", g), window.addEventListener("contextmenu", g), () => {
        p == null || p.removeEventListener("keydown", m), p == null || p.removeEventListener("keyup", h), window.removeEventListener("blur", g), window.removeEventListener("contextmenu", g);
      };
    }
  }, [e, i]), r;
}
function hv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function mv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const U5 = () => {
  const e = qe();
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = Hh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
      return za(f, i, h, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = ls(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function Bb(e, t) {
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
      Y5(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function Y5(e, t) {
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
function Wb(e, t) {
  return Bb(e, t);
}
function Ub(e, t) {
  return Bb(e, t);
}
function Oo(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Gi(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Oo(s.id, a));
  }
  return r;
}
function gv({ items: e = [], lookup: t }) {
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
function yv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const G5 = gb();
function Yb(e, t, r = {}) {
  return jR(e, t, {
    ...r,
    onError: r.onError ?? G5
  });
}
const vv = (e) => yR(e), X5 = (e) => db(e);
function Gb(e) {
  return x.forwardRef(e);
}
const Xb = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function xv(e) {
  const [t, r] = x.useState(BigInt(0)), [i] = x.useState(() => K5(() => r((s) => s + BigInt(1))));
  return Xb(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function K5(e) {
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
const Kb = x.createContext(null);
function q5({ children: e }) {
  const t = qe(), r = x.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: m, onNodesChange: h, nodeLookup: g, fitViewQueued: w, onNodesChangeMiddlewareMap: b } = t.getState();
    let _ = p;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let S = gv({
      items: _,
      lookup: g
    });
    for (const C of b.values())
      S = C(S);
    m && f(_), S.length > 0 ? h == null || h(S) : w && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: M, setNodes: E } = t.getState();
      C && E(M);
    });
  }, []), i = xv(r), s = x.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: m, onEdgesChange: h, edgeLookup: g } = t.getState();
    let w = p;
    for (const b of u)
      w = typeof b == "function" ? b(w) : b;
    m ? f(w) : h && h(gv({
      items: w,
      lookup: g
    }));
  }, []), a = xv(s), c = x.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return v.jsx(Kb.Provider, { value: c, children: e });
}
function Q5() {
  const e = x.useContext(Kb);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const Z5 = (e) => !!e.panZoom;
function ps() {
  const e = U5(), t = qe(), r = Q5(), i = Fe(Z5), s = x.useMemo(() => {
    const a = (h) => t.getState().nodeLookup.get(h), c = (h) => {
      r.nodeQueue.push(h);
    }, u = (h) => {
      r.edgeQueue.push(h);
    }, p = (h) => {
      var C, M;
      const { nodeLookup: g, nodeOrigin: w } = t.getState(), b = vv(h) ? h : g.get(h.id), _ = b.parentId ? vb(b.position, b.measured, b.parentId, g, w) : b.position, S = {
        ...b,
        position: _,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((M = b.measured) == null ? void 0 : M.height) ?? b.height
      };
      return ba(S, b.parentId ? void 0 : w);
    }, f = (h, g, w = { replace: !1 }) => {
      c((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return w.replace && vv(S) ? S : { ..._, ...S };
        }
        return _;
      }));
    }, m = (h, g, w = { replace: !1 }) => {
      u((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return w.replace && X5(S) ? S : { ..._, ...S };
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
        const { nodes: h = [], edges: g = [], transform: w } = t.getState(), [b, _, S] = w;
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
        const { nodes: w, edges: b, onNodesDelete: _, onEdgesDelete: S, triggerNodeChanges: C, triggerEdgeChanges: M, onDelete: E, onBeforeDelete: N } = t.getState(), { nodes: D, edges: R } = await kR({
          nodesToRemove: h,
          edgesToRemove: g,
          nodes: w,
          edges: b,
          onBeforeDelete: N
        }), A = R.length > 0, O = D.length > 0;
        if (A) {
          const B = R.map(yv);
          S == null || S(R), M(B);
        }
        if (O) {
          const B = D.map(yv);
          _ == null || _(D), C(B);
        }
        return (O || A) && (E == null || E({ nodes: D, edges: R })), { deletedNodes: D, deletedEdges: R };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (h, g = !0, w) => {
        const b = By(h), _ = b ? h : p(h), S = w !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (w || t.getState().nodes).filter((M) => {
          const E = t.getState().nodeLookup.get(M.id);
          if (E && !b && (M.id === h.id || !E.internals.positionAbsolute))
            return !1;
          const N = ba(S ? M : E, C), D = nu(N, _);
          return g && D > 0 || D >= N.width * N.height || D >= _.width * _.height;
        });
      },
      isNodeIntersecting: (h, g, w = !0) => {
        const _ = By(h) ? h : p(h);
        if (!_)
          return !1;
        const S = nu(_, g);
        return w && S > 0 || S >= g.width * g.height || S >= _.width * _.height;
      },
      updateNode: f,
      updateNodeData: (h, g, w = { replace: !1 }) => {
        f(h, (b) => {
          const _ = typeof g == "function" ? g(b) : g;
          return w.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, w);
      },
      updateEdge: m,
      updateEdgeData: (h, g, w = { replace: !1 }) => {
        m(h, (b) => {
          const _ = typeof g == "function" ? g(b) : g;
          return w.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, w);
      },
      getNodesBounds: (h) => {
        const { nodeLookup: g, nodeOrigin: w } = t.getState();
        return vR(h, { nodeLookup: g, nodeOrigin: w });
      },
      getHandleConnections: ({ type: h, id: g, nodeId: w }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${w}-${h}${g ? `-${g}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      getNodeConnections: ({ type: h, handleId: g, nodeId: w }) => {
        var b;
        return Array.from(((b = t.getState().connectionLookup.get(`${w}${h ? g ? `-${h}-${g}` : `-${h}` : ""}`)) == null ? void 0 : b.values()) ?? []);
      },
      fitView: async (h) => {
        const g = t.getState().fitViewResolver ?? CR();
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
const wv = (e) => e.selected, J5 = typeof window < "u" ? window : void 0;
function eI({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = qe(), { deleteElements: i } = ps(), s = _a(e, { actInsideInputWithModifier: !1 }), a = _a(t, { target: J5 });
  x.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(wv), edges: c.filter(wv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), x.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function tI(e) {
  const t = qe();
  x.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Vh(e.current);
      (i.height === 0 || i.width === 0) && ((u = (c = t.getState()).onError) == null || u.call(c, "004", $n.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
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
const Cu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, nI = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function rI({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = Bo.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: w, preventScrolling: b = !0, children: _, noWheelClassName: S, noPanClassName: C, onViewportChange: M, isControlledViewport: E, paneClickDistance: N, selectionOnDrag: D }) {
  const R = qe(), A = x.useRef(null), { userSelectionActive: O, lib: B, connectionInProgress: Q } = Fe(nI, it), G = _a(w), q = x.useRef();
  tI(A);
  const U = x.useCallback((I) => {
    M == null || M({ x: I[0], y: I[1], zoom: I[2] }), E || R.setState({ transform: I });
  }, [M, E]);
  return x.useEffect(() => {
    if (A.current) {
      q.current = c5({
        domNode: A.current,
        minZoom: h,
        maxZoom: g,
        translateExtent: m,
        viewport: f,
        onDraggingChange: (H) => R.setState((L) => L.paneDragging === H ? L : { paneDragging: H }),
        onPanZoomStart: (H, L) => {
          const { onViewportChangeStart: F, onMoveStart: T } = R.getState();
          T == null || T(H, L), F == null || F(L);
        },
        onPanZoom: (H, L) => {
          const { onViewportChange: F, onMove: T } = R.getState();
          T == null || T(H, L), F == null || F(L);
        },
        onPanZoomEnd: (H, L) => {
          const { onViewportChangeEnd: F, onMoveEnd: T } = R.getState();
          T == null || T(H, L), F == null || F(L);
        }
      });
      const { x: I, y: W, zoom: $ } = q.current.getViewport();
      return R.setState({
        panZoom: q.current,
        transform: [I, W, $],
        domNode: A.current.closest(".react-flow")
      }), () => {
        var H;
        (H = q.current) == null || H.destroy();
      };
    }
  }, []), x.useEffect(() => {
    var I;
    (I = q.current) == null || I.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: c,
      zoomOnDoubleClick: u,
      panOnDrag: p,
      zoomActivationKeyPressed: G,
      preventScrolling: b,
      noPanClassName: C,
      userSelectionActive: O,
      noWheelClassName: S,
      lib: B,
      onTransformChange: U,
      connectionInProgress: Q,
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
    G,
    b,
    C,
    O,
    S,
    B,
    U,
    Q,
    D,
    N
  ]), v.jsx("div", { className: "react-flow__renderer", ref: A, style: Cu, children: _ });
}
const oI = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function iI() {
  const { userSelectionActive: e, userSelectionRect: t } = Fe(oI, it);
  return e && t ? v.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const fp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, sI = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function aI({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = wa.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: w, onPaneMouseLeave: b, children: _ }) {
  const S = x.useRef(0), C = qe(), { userSelectionActive: M, elementsSelectable: E, dragging: N, panBy: D, autoPanSpeed: R } = Fe(sI, it), A = E && (e || M), O = x.useRef(null), B = x.useRef(), Q = x.useRef(/* @__PURE__ */ new Set()), G = x.useRef(/* @__PURE__ */ new Set()), q = x.useRef(!1), U = x.useRef(!1), I = x.useRef({ x: 0, y: 0 }), W = x.useRef(!1), $ = (K) => {
    if (U.current || q.current || C.getState().connection.inProgress) {
      U.current = !1, q.current = !1;
      return;
    }
    const { connectionClickStartHandle: oe, connection: ae, onClickConnectEnd: ge, resetSelectedElements: me } = C.getState();
    if (oe) {
      const ce = structuredClone(ae);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, ge == null || ge(K.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(K), me(), C.setState({ nodesSelectionActive: !1 });
  }, H = (K) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      K.preventDefault();
      return;
    }
    m == null || m(K);
  }, L = h ? (K) => h(K) : void 0, F = (K) => {
    U.current && (K.stopPropagation(), U.current = !1);
  }, T = (K) => {
    var Re, tt;
    if (K.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: oe, transform: ae } = C.getState();
    if (B.current = oe == null ? void 0 : oe.getBoundingClientRect(), !B.current)
      return;
    const ge = K.target === O.current;
    if (!ge && !!K.target.closest(".nokey") || !e || !(c && ge || t) || K.button !== 0 || !K.isPrimary)
      return;
    (tt = (Re = K.target) == null ? void 0 : Re.setPointerCapture) == null || tt.call(Re, K.pointerId), U.current = !1;
    const { x: fe, y: xe } = Ln(K.nativeEvent, B.current), Te = za({ x: fe, y: xe }, ae);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Te.x,
        startY: Te.y,
        x: fe,
        y: xe
      }
    }), ge || (K.stopPropagation(), K.preventDefault());
  };
  function j(K, oe) {
    const { userSelectionRect: ae } = C.getState();
    if (!ae)
      return;
    const { transform: ge, nodeLookup: me, edgeLookup: ce, connectionLookup: fe, triggerNodeChanges: xe, triggerEdgeChanges: Te, defaultEdgeOptions: Re } = C.getState(), tt = { x: ae.startX, y: ae.startY }, { x: _t, y: dt } = ls(tt, ge), st = {
      startX: tt.x,
      startY: tt.y,
      x: K < _t ? K : _t,
      y: oe < dt ? oe : dt,
      width: Math.abs(K - _t),
      height: Math.abs(oe - dt)
    }, Tt = Q.current, Zt = G.current;
    Q.current = new Set($h(me, st, ge, r === wa.Partial, !0).map((ft) => ft.id)), G.current = /* @__PURE__ */ new Set();
    const Dt = (Re == null ? void 0 : Re.selectable) ?? !0;
    for (const ft of Q.current) {
      const Ht = fe.get(ft);
      if (Ht)
        for (const { edgeId: At } of Ht.values()) {
          const le = ce.get(At);
          le && (le.selectable ?? Dt) && G.current.add(At);
        }
    }
    if (!Wy(Tt, Q.current)) {
      const ft = Gi(me, Q.current);
      xe(ft);
    }
    if (!Wy(Zt, G.current)) {
      const ft = Gi(ce, G.current);
      Te(ft);
    }
    C.setState({
      userSelectionRect: st,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function z() {
    if (!s || !B.current)
      return;
    const [K, oe] = Fh(I.current, B.current, R);
    D({ x: K, y: oe }).then((ae) => {
      if (!U.current || !ae) {
        S.current = requestAnimationFrame(z);
        return;
      }
      const { x: ge, y: me } = I.current;
      j(ge, me), S.current = requestAnimationFrame(z);
    });
  }
  const ee = () => {
    cancelAnimationFrame(S.current), S.current = 0, W.current = !1;
  };
  x.useEffect(() => () => ee(), []);
  const re = (K) => {
    const { userSelectionRect: oe, transform: ae, resetSelectedElements: ge } = C.getState();
    if (!B.current || !oe)
      return;
    const { x: me, y: ce } = Ln(K.nativeEvent, B.current);
    I.current = { x: me, y: ce };
    const fe = ls({ x: oe.startX, y: oe.startY }, ae);
    if (!U.current) {
      const xe = t ? 0 : a;
      if (Math.hypot(me - fe.x, ce - fe.y) <= xe)
        return;
      ge(), u == null || u(K);
    }
    U.current = !0, W.current || (z(), W.current = !0), j(me, ce);
  }, J = (K) => {
    var oe, ae;
    if (!A) {
      K.target === O.current && C.getState().connection.inProgress && (q.current = !0);
      return;
    }
    K.button === 0 && ((ae = (oe = K.target) == null ? void 0 : oe.releasePointerCapture) == null || ae.call(oe, K.pointerId), !M && K.target === O.current && C.getState().userSelectionRect && ($ == null || $(K)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), U.current && (p == null || p(K), C.setState({
      nodesSelectionActive: Q.current.size > 0
    })), ee());
  }, Z = (K) => {
    var oe, ae;
    (ae = (oe = K.target) == null ? void 0 : oe.releasePointerCapture) == null || ae.call(oe, K.pointerId), ee();
  }, se = i === !0 || Array.isArray(i) && i.includes(0);
  return v.jsxs("div", { className: gt(["react-flow__pane", { draggable: se, dragging: N, selection: e }]), onClick: A ? void 0 : fp($, O), onContextMenu: fp(H, O), onWheel: fp(L, O), onPointerEnter: A ? void 0 : g, onPointerMove: A ? re : w, onPointerUp: J, onPointerCancel: A ? Z : void 0, onPointerDownCapture: A ? T : void 0, onClickCapture: A ? F : void 0, onPointerLeave: b, ref: O, style: Cu, children: [_, v.jsx(iI, {})] });
}
function qp({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: c, nodeLookup: u, onError: p } = t.getState(), f = u.get(e);
  if (!f) {
    p == null || p("012", $n.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), f.selected ? (r || f.selected && c) && (a({ nodes: [f], edges: [] }), requestAnimationFrame(() => {
    var m;
    return (m = i == null ? void 0 : i.current) == null ? void 0 : m.blur();
  })) : s([e]);
}
function qb({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = qe(), [p, f] = x.useState(!1), m = x.useRef();
  return x.useEffect(() => {
    if (!t)
      return m.current = KR({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (h) => {
          qp({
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
const lI = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function Qb() {
  const e = qe();
  return x.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: m } = e.getState(), h = /* @__PURE__ */ new Map(), g = lI(c), w = s ? a[0] : 5, b = s ? a[1] : 5, _ = r.direction.x * w * r.factor, S = r.direction.y * b * r.factor;
    for (const [, C] of f) {
      if (!g(C))
        continue;
      let M = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + S
      };
      s && (M = Aa(M, a));
      const { position: E, positionAbsolute: N } = fb({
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
const Xh = x.createContext(null), cI = Xh.Provider;
Xh.Consumer;
const Zb = () => x.useContext(Xh), uI = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), Jb = x.createContext(null);
function dI({ children: e }) {
  const t = Fe(uI, it);
  return v.jsx(Jb.Provider, { value: t, children: e });
}
function fI() {
  const e = x.useContext(Jb);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const pI = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, hI = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return pI;
  const m = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === ss.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && f
  };
};
function mI({ type: e = "source", position: t = Pe.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: m, onTouchStart: h, ...g }, w) {
  var W, $;
  const b = c || null, _ = e === "target", S = qe(), C = Zb(), { connectOnClick: M, noPanClassName: E, rfId: N } = fI(), { connectingFrom: D, connectingTo: R, clickConnecting: A, isPossibleEndHandle: O, connectionInProcess: B, clickConnectionInProcess: Q, valid: G } = Fe(hI(C, b, e), it);
  C || ($ = (W = S.getState()).onError) == null || $.call(W, "010", $n.error010());
  const q = (H) => {
    const { defaultEdgeOptions: L, onConnect: F, hasDefaultEdges: T } = S.getState(), j = {
      ...L,
      ...H
    };
    if (T) {
      const { edges: z, setEdges: ee, onError: re } = S.getState();
      ee(Yb(j, z, { onError: re }));
    }
    F == null || F(j), u == null || u(j);
  }, U = (H) => {
    if (!C)
      return;
    const L = kb(H.nativeEvent);
    if (s && (L && H.button === 0 || !L)) {
      const F = S.getState();
      Kp.onPointerDown(H.nativeEvent, {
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
        onConnectEnd: (...T) => {
          var j, z;
          return (z = (j = S.getState()).onConnectEnd) == null ? void 0 : z.call(j, ...T);
        },
        updateConnection: F.updateConnection,
        onConnect: q,
        isValidConnection: r || ((...T) => {
          var j, z;
          return ((z = (j = S.getState()).isValidConnection) == null ? void 0 : z.call(j, ...T)) ?? !0;
        }),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: F.autoPanSpeed,
        dragThreshold: F.connectionDragThreshold
      });
    }
    L ? m == null || m(H) : h == null || h(H);
  }, I = (H) => {
    const { onClickConnectStart: L, onClickConnectEnd: F, connectionClickStartHandle: T, connectionMode: j, isValidConnection: z, lib: ee, rfId: re, nodeLookup: J, connection: Z } = S.getState();
    if (!C || !T && !s)
      return;
    if (!T) {
      L == null || L(H.nativeEvent, { nodeId: C, handleId: b, handleType: e }), S.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const se = wb(H.target), K = r || z, { connection: oe, isValid: ae } = Kp.isValid(H.nativeEvent, {
      handle: {
        nodeId: C,
        id: b,
        type: e
      },
      connectionMode: j,
      fromNodeId: T.nodeId,
      fromHandleId: T.id || null,
      fromType: T.type,
      isValidConnection: K,
      flowId: re,
      doc: se,
      lib: ee,
      nodeLookup: J
    });
    ae && oe && q(oe);
    const ge = structuredClone(Z);
    delete ge.inProgress, ge.toPosition = ge.toHandle ? ge.toHandle.position : null, F == null || F(H, ge), S.setState({ connectionClickStartHandle: null });
  };
  return v.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${N}-${C}-${b}-${e}`, className: gt([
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
      connectingfrom: D,
      connectingto: R,
      valid: G,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!B || O) && (B || Q ? a : s)
    }
  ]), onMouseDown: U, onTouchStart: U, onClick: M ? I : void 0, ref: w, ...g, children: p });
}
const Sa = x.memo(Gb(mI));
function gI({ data: e, isConnectable: t, sourcePosition: r = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [e == null ? void 0 : e.label, v.jsx(Sa, { type: "source", position: r, isConnectable: t })] });
}
function yI({ data: e, isConnectable: t, targetPosition: r = Pe.Top, sourcePosition: i = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(Sa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, v.jsx(Sa, { type: "source", position: i, isConnectable: t })] });
}
function vI() {
  return null;
}
function xI({ data: e, isConnectable: t, targetPosition: r = Pe.Top }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(Sa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const ru = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, bv = {
  input: gI,
  default: yI,
  output: xI,
  group: vI
};
function wI(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const bI = (e) => {
  const { width: t, height: r, x: i, y: s } = Da(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: On(t) ? t : null,
    height: On(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function kI({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = qe(), { width: s, height: a, transformString: c, userSelectionActive: u } = Fe(bI, it), p = Qb(), f = x.useRef(null);
  x.useEffect(() => {
    var w;
    r || (w = f.current) == null || w.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (qb({
    nodeRef: f,
    disabled: !m
  }), !m)
    return null;
  const h = e ? (w) => {
    const b = i.getState().nodes.filter((_) => _.selected);
    e(w, b);
  } : void 0, g = (w) => {
    Object.prototype.hasOwnProperty.call(ru, w.key) && (w.preventDefault(), p({
      direction: ru[w.key],
      factor: w.shiftKey ? 4 : 1
    }));
  };
  return v.jsx("div", { className: gt(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: v.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: h, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : g, style: {
    width: s,
    height: a
  } }) });
}
const kv = typeof window < "u" ? window : void 0, _I = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function ek({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: m, selectionMode: h, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: b, panActivationKeyCode: _, zoomActivationKeyCode: S, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: N, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: A, panOnDrag: O, autoPanOnSelection: B, defaultViewport: Q, translateExtent: G, minZoom: q, maxZoom: U, preventScrolling: I, onSelectionContextMenu: W, noWheelClassName: $, noPanClassName: H, disableKeyboardA11y: L, onViewportChange: F, isControlledViewport: T }) {
  const { nodesSelectionActive: j, userSelectionActive: z } = Fe(_I, it), ee = _a(f, { target: kv }), re = _a(_, { target: kv }), J = re || O, Z = re || N, se = m && J !== !0, K = ee || z || se;
  return eI({ deleteKeyCode: p, multiSelectionKeyCode: b }), v.jsx(rI, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: Z, panActivationKeyPressed: re, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: A, panOnDrag: !ee && J, defaultViewport: Q, translateExtent: G, minZoom: q, maxZoom: U, zoomActivationKeyCode: S, preventScrolling: I, noWheelClassName: $, noPanClassName: H, onViewportChange: F, isControlledViewport: T, paneClickDistance: u, selectionOnDrag: se, children: v.jsxs(aI, { onSelectionStart: g, onSelectionEnd: w, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: J, autoPanOnSelection: B, isSelecting: !!K, selectionMode: h, selectionKeyPressed: ee, paneClickDistance: u, selectionOnDrag: se, children: [e, j && v.jsx(kI, { onSelectionContextMenu: W, noPanClassName: H, disableKeyboardA11y: L })] }) });
}
ek.displayName = "FlowRenderer";
const SI = x.memo(ek), CI = (e) => (t) => e ? $h(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function EI(e) {
  return Fe(x.useCallback(CI(e), [e]), it);
}
const NI = (e) => e.updateNodeInternals;
function MI() {
  const e = Fe(NI), [t] = x.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function PI({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = qe(), a = x.useRef(null), c = x.useRef(null), u = x.useRef(e.sourcePosition), p = x.useRef(e.targetPosition), f = x.useRef(t), m = r && !!e.internals.handleBounds;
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
function RI({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: w, disableKeyboardA11y: b, rfId: _, nodeTypes: S, nodeClickDistance: C, onError: M }) {
  const { node: E, internals: N, isParent: D } = Fe((K) => {
    const oe = K.nodeLookup.get(e), ae = K.parentLookup.has(e);
    return {
      node: oe,
      internals: oe.internals,
      isParent: ae
    };
  }, it);
  let R = E.type || "default", A = (S == null ? void 0 : S[R]) || bv[R];
  A === void 0 && (M == null || M("003", $n.error003(R)), R = "default", A = (S == null ? void 0 : S.default) || bv.default);
  const O = !!(E.draggable || u && typeof E.draggable > "u"), B = !!(E.selectable || p && typeof E.selectable > "u"), Q = !!(E.connectable || f && typeof E.connectable > "u"), G = !!(E.focusable || m && typeof E.focusable > "u"), q = qe(), U = yb(E), I = PI({ node: E, nodeType: R, hasDimensions: U, resizeObserver: h }), W = qb({
    nodeRef: I,
    disabled: E.hidden || !O,
    noDragClassName: g,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: B,
    nodeClickDistance: C
  }), $ = Qb();
  if (E.hidden)
    return null;
  const H = Vn(E), L = wI(E), F = B || O || t || r || i || s, T = r ? (K) => r(K, { ...N.userNode }) : void 0, j = i ? (K) => i(K, { ...N.userNode }) : void 0, z = s ? (K) => s(K, { ...N.userNode }) : void 0, ee = a ? (K) => a(K, { ...N.userNode }) : void 0, re = c ? (K) => c(K, { ...N.userNode }) : void 0, J = (K) => {
    const { selectNodesOnDrag: oe, nodeDragThreshold: ae } = q.getState();
    B && (!oe || !O || ae > 0) && qp({
      id: e,
      store: q,
      nodeRef: I
    }), t && t(K, { ...N.userNode });
  }, Z = (K) => {
    if (!(bb(K.nativeEvent) || b)) {
      if (lb.includes(K.key) && B) {
        const oe = K.key === "Escape";
        qp({
          id: e,
          store: q,
          unselect: oe,
          nodeRef: I
        });
      } else if (O && E.selected && Object.prototype.hasOwnProperty.call(ru, K.key)) {
        K.preventDefault();
        const { ariaLabelConfig: oe } = q.getState();
        q.setState({
          ariaLiveMessage: oe["node.a11yDescription.ariaLiveMessage"]({
            direction: K.key.replace("Arrow", "").toLowerCase(),
            x: ~~N.positionAbsolute.x,
            y: ~~N.positionAbsolute.y
          })
        }), $({
          direction: ru[K.key],
          factor: K.shiftKey ? 4 : 1
        });
      }
    }
  }, se = () => {
    var fe;
    if (b || !((fe = I.current) != null && fe.matches(":focus-visible")))
      return;
    const { transform: K, width: oe, height: ae, autoPanOnNodeFocus: ge, setCenter: me } = q.getState();
    if (!ge)
      return;
    $h(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: oe, height: ae }, K, !0).length > 0 || me(E.position.x + H.width / 2, E.position.y + H.height / 2, {
      zoom: K[2]
    });
  };
  return v.jsx("div", { className: gt([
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
    visibility: U ? "visible" : "hidden",
    ...E.style,
    ...L
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: T, onMouseMove: j, onMouseLeave: z, onContextMenu: ee, onClick: J, onDoubleClick: re, onKeyDown: G ? Z : void 0, tabIndex: G ? 0 : void 0, onFocus: G ? se : void 0, role: E.ariaRole ?? (G ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${Fb}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: v.jsx(cI, { value: e, children: v.jsx(A, { id: e, data: E.data, type: R, positionAbsoluteX: N.positionAbsolute.x, positionAbsoluteY: N.positionAbsolute.y, selected: E.selected ?? !1, selectable: B, draggable: O, deletable: E.deletable ?? !0, isConnectable: Q, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: W, dragHandle: E.dragHandle, zIndex: N.z, parentId: E.parentId, ...H }) }) });
}
var II = x.memo(RI);
const jI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function tk(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = Fe(jI, it), a = EI(e.onlyRenderVisibleElements), c = MI();
  return v.jsx("div", { className: "react-flow__nodes", style: Cu, children: a.map((u) => (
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
    v.jsx(II, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
tk.displayName = "NodeRenderer";
const TI = x.memo(tk);
function DI(e) {
  return Fe(x.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && PR({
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
const AI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return v.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, zI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return v.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, _v = {
  [eu.Arrow]: AI,
  [eu.ArrowClosed]: zI
};
function OI(e) {
  const t = qe();
  return x.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(_v, e) ? _v[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", $n.error009(e)), null);
  }, [e]);
}
const LI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = OI(t);
  return p ? v.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: v.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, nk = ({ defaultColor: e, rfId: t }) => {
  const r = Fe((a) => a.edges), i = Fe((a) => a.defaultEdgeOptions), s = x.useMemo(() => LR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? v.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: v.jsx("defs", { children: s.map((a) => v.jsx(LI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
nk.displayName = "MarkerDefinitions";
var $I = x.memo(nk);
function rk({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...m }) {
  const [h, g] = x.useState({ x: 1, y: 0, width: 0, height: 0 }), w = gt(["react-flow__edge-textwrapper", f]), b = x.useRef(null);
  return x.useEffect(() => {
    if (b.current) {
      const _ = b.current.getBBox();
      g({
        x: _.x,
        y: _.y,
        width: _.width,
        height: _.height
      });
    }
  }, [r]), r ? v.jsxs("g", { transform: `translate(${e - h.width / 2} ${t - h.height / 2})`, className: w, visibility: h.width ? "visible" : "hidden", ...m, children: [s && v.jsx("rect", { width: h.width + 2 * c[0], x: -c[0], y: -c[1], height: h.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), v.jsx("text", { className: "react-flow__edge-text", y: h.height / 2, dy: "0.3em", ref: b, style: i, children: r }), p] }) : null;
}
rk.displayName = "EdgeText";
const FI = x.memo(rk);
function Eu({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...m }) {
  return v.jsxs(v.Fragment, { children: [v.jsx("path", { ...m, d: e, fill: "none", className: gt(["react-flow__edge-path", m.className]) }), f ? v.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && On(t) && On(r) ? v.jsx(FI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Sv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Pe.Left || e === Pe.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function ok({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top }) {
  const [c, u] = Sv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Sv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, h, g, w] = _b({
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
function ik(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: b, markerEnd: _, markerStart: S, interactionWidth: C }) => {
    const [M, E, N] = ok({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return v.jsx(Eu, { id: D, path: M, labelX: E, labelY: N, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: b, markerEnd: _, markerStart: S, interactionWidth: C });
  });
}
const HI = ik({ isInternal: !1 }), sk = ik({ isInternal: !0 });
HI.displayName = "SimpleBezierEdge";
sk.displayName = "SimpleBezierEdgeInternal";
function ak(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, sourcePosition: w = Pe.Bottom, targetPosition: b = Pe.Top, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = Yp({
      sourceX: r,
      sourceY: i,
      sourcePosition: w,
      targetX: s,
      targetY: a,
      targetPosition: b,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(Eu, { id: R, path: E, labelX: N, labelY: D, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: _, markerStart: S, interactionWidth: M });
  });
}
const lk = ak({ isInternal: !1 }), ck = ak({ isInternal: !0 });
lk.displayName = "SmoothStepEdge";
ck.displayName = "SmoothStepEdgeInternal";
function uk(e) {
  return x.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return v.jsx(lk, { ...r, id: i, pathOptions: x.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const VI = uk({ isInternal: !1 }), dk = uk({ isInternal: !0 });
VI.displayName = "StepEdge";
dk.displayName = "StepEdgeInternal";
function fk(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: b, interactionWidth: _ }) => {
    const [S, C, M] = Eb({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return v.jsx(Eu, { id: E, path: S, labelX: C, labelY: M, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: b, interactionWidth: _ });
  });
}
const BI = fk({ isInternal: !1 }), pk = fk({ isInternal: !0 });
BI.displayName = "StraightEdge";
pk.displayName = "StraightEdgeInternal";
function hk(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Pe.Bottom, targetPosition: u = Pe.Top, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: b, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = Sb({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(Eu, { id: R, path: E, labelX: N, labelY: D, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: b, markerEnd: _, markerStart: S, interactionWidth: M });
  });
}
const WI = hk({ isInternal: !1 }), mk = hk({ isInternal: !0 });
WI.displayName = "BezierEdge";
mk.displayName = "BezierEdgeInternal";
const Cv = {
  default: mk,
  straight: pk,
  step: dk,
  smoothstep: ck,
  simplebezier: sk
}, Ev = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, UI = (e, t, r) => r === Pe.Left ? e - t : r === Pe.Right ? e + t : e, YI = (e, t, r) => r === Pe.Top ? e - t : r === Pe.Bottom ? e + t : e, Nv = "react-flow__edgeupdater";
function Mv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return v.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: gt([Nv, `${Nv}-${u}`]), cx: UI(t, i, e), cy: YI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function GI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: m, onReconnectEnd: h, setReconnecting: g, setUpdateHover: w }) {
  const b = qe(), _ = (N, D) => {
    if (N.button !== 0)
      return;
    const { autoPanOnConnect: R, domNode: A, connectionMode: O, connectionRadius: B, lib: Q, onConnectStart: G, cancelConnection: q, nodeLookup: U, rfId: I, panBy: W, updateConnection: $ } = b.getState(), H = D.type === "target", L = (j, z) => {
      g(!1), h == null || h(j, r, D.type, z);
    }, F = (j) => f == null ? void 0 : f(r, j), T = (j, z) => {
      g(!0), m == null || m(N, r, D.type), G == null || G(j, z);
    };
    Kp.onPointerDown(N.nativeEvent, {
      autoPanOnConnect: R,
      connectionMode: O,
      connectionRadius: B,
      domNode: A,
      handleId: D.id,
      nodeId: D.nodeId,
      nodeLookup: U,
      isTarget: H,
      edgeUpdaterType: D.type,
      lib: Q,
      flowId: I,
      cancelConnection: q,
      panBy: W,
      isValidConnection: (...j) => {
        var z, ee;
        return ((ee = (z = b.getState()).isValidConnection) == null ? void 0 : ee.call(z, ...j)) ?? !0;
      },
      onConnect: F,
      onConnectStart: T,
      onConnectEnd: (...j) => {
        var z, ee;
        return (ee = (z = b.getState()).onConnectEnd) == null ? void 0 : ee.call(z, ...j);
      },
      onReconnectEnd: L,
      updateConnection: $,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: N.currentTarget
    });
  }, S = (N) => _(N, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (N) => _(N, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), M = () => w(!0), E = () => w(!1);
  return v.jsxs(v.Fragment, { children: [(e === !0 || e === "source") && v.jsx(Mv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: S, onMouseEnter: M, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && v.jsx(Mv, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: M, onMouseOut: E, type: "target" })] });
}
function XI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, rfId: b, edgeTypes: _, noPanClassName: S, onError: C, disableKeyboardA11y: M }) {
  let E = Fe((me) => me.edgeLookup.get(e));
  const N = Fe((me) => me.defaultEdgeOptions);
  E = N ? { ...N, ...E } : E;
  let D = E.type || "default", R = (_ == null ? void 0 : _[D]) || Cv[D];
  R === void 0 && (C == null || C("011", $n.error011(D)), D = "default", R = (_ == null ? void 0 : _.default) || Cv.default);
  const A = !!(E.focusable || t && typeof E.focusable > "u"), O = typeof h < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), B = !!(E.selectable || i && typeof E.selectable > "u"), Q = x.useRef(null), [G, q] = x.useState(!1), [U, I] = x.useState(!1), W = qe(), { zIndex: $ = E.zIndex, sourceX: H, sourceY: L, targetX: F, targetY: T, sourcePosition: j, targetPosition: z } = Fe(x.useCallback((me) => {
    const ce = me.nodeLookup.get(E.source), fe = me.nodeLookup.get(E.target);
    if (!ce || !fe)
      return Ev;
    const xe = OR({
      id: e,
      sourceNode: ce,
      targetNode: fe,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: me.connectionMode,
      onError: C
    }), Te = MR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: fe,
      elevateOnSelect: me.elevateEdgesOnSelect,
      zIndexMode: me.zIndexMode
    });
    return {
      ...xe || Ev,
      zIndex: Te
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), it), ee = x.useMemo(() => E.markerStart ? `url('#${Gp(E.markerStart, b)}')` : void 0, [E.markerStart, b]), re = x.useMemo(() => E.markerEnd ? `url('#${Gp(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || H === null || L === null || F === null || T === null)
    return null;
  const J = (me) => {
    var Te;
    const { addSelectedEdges: ce, unselectNodesAndEdges: fe, multiSelectionActive: xe } = W.getState();
    B && (W.setState({ nodesSelectionActive: !1 }), E.selected && xe ? (fe({ nodes: [], edges: [E] }), (Te = Q.current) == null || Te.blur()) : ce([e])), s && s(me, E);
  }, Z = a ? (me) => {
    a(me, { ...E });
  } : void 0, se = c ? (me) => {
    c(me, { ...E });
  } : void 0, K = u ? (me) => {
    u(me, { ...E });
  } : void 0, oe = p ? (me) => {
    p(me, { ...E });
  } : void 0, ae = f ? (me) => {
    f(me, { ...E });
  } : void 0, ge = (me) => {
    var ce;
    if (!M && lb.includes(me.key) && B) {
      const { unselectNodesAndEdges: fe, addSelectedEdges: xe } = W.getState();
      me.key === "Escape" ? ((ce = Q.current) == null || ce.blur(), fe({ edges: [E] })) : xe([e]);
    }
  };
  return v.jsx("svg", { style: { zIndex: $ }, children: v.jsxs("g", { className: gt([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    S,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !B && !s,
      updating: G,
      selectable: B
    }
  ]), onClick: J, onDoubleClick: Z, onContextMenu: se, onMouseEnter: K, onMouseMove: oe, onMouseLeave: ae, onKeyDown: A ? ge : void 0, tabIndex: A ? 0 : void 0, role: E.ariaRole ?? (A ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": A ? `${Hb}-${b}` : void 0, ref: Q, ...E.domAttributes, children: [!U && v.jsx(R, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: B, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: H, sourceY: L, targetX: F, targetY: T, sourcePosition: j, targetPosition: z, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ee, markerEnd: re, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), O && v.jsx(GI, { edge: E, isReconnectable: O, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, sourceX: H, sourceY: L, targetX: F, targetY: T, sourcePosition: j, targetPosition: z, setUpdateHover: q, setReconnecting: I })] }) });
}
var KI = x.memo(XI);
const qI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function gk({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: m, reconnectRadius: h, onEdgeDoubleClick: g, onReconnectStart: w, onReconnectEnd: b, disableKeyboardA11y: _ }) {
  const { edgesFocusable: S, edgesReconnectable: C, elementsSelectable: M, onError: E } = Fe(qI, it), N = DI(t);
  return v.jsxs("div", { className: "react-flow__edges", children: [v.jsx($I, { defaultColor: e, rfId: r }), N.map((D) => v.jsx(KI, { id: D, edgesFocusable: S, edgesReconnectable: C, elementsSelectable: M, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: m, reconnectRadius: h, onDoubleClick: g, onReconnectStart: w, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, D))] });
}
gk.displayName = "EdgeRenderer";
const QI = x.memo(gk), Pv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function ZI({ children: e }) {
  const t = qe(), r = x.useRef(null), [i] = x.useState(() => t.getState().transform);
  return Xb(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = Pv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), v.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Pv(i) }, children: e });
}
function JI(e) {
  const t = ps(), r = x.useRef(!1);
  x.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const ej = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function tj(e) {
  const t = Fe(ej), r = qe();
  return x.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function nj(e) {
  return e.connection.inProgress ? { ...e.connection, to: za(e.connection.to, e.transform) } : { ...e.connection };
}
function rj(e) {
  return nj;
}
function oj(e) {
  const t = rj();
  return Fe(t, it);
}
const ij = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function sj({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = Fe(ij, it);
  return !(a && s && p) ? null : v.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: v.jsx("g", { className: gt(["react-flow__connection", xb(u)]), children: v.jsx(yk, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const yk = ({ style: e, type: t = oo.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: m, toHandle: h, toPosition: g, pointer: w } = oj();
  if (!s)
    return;
  if (r)
    return v.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: g, connectionStatus: xb(i), toNode: m, toHandle: h, pointer: w });
  let b = "";
  const _ = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: g
  };
  switch (t) {
    case oo.Bezier:
      [b] = Sb(_);
      break;
    case oo.SimpleBezier:
      [b] = ok(_);
      break;
    case oo.Step:
      [b] = Yp({
        ..._,
        borderRadius: 0
      });
      break;
    case oo.SmoothStep:
      [b] = Yp(_);
      break;
    default:
      [b] = Eb(_);
  }
  return v.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
yk.displayName = "ConnectionLine";
const aj = {};
function Rv(e = aj) {
  x.useRef(e), qe(), x.useEffect(() => {
  }, [e]);
}
function lj() {
  qe(), x.useRef(!1), x.useEffect(() => {
  }, []);
}
function vk({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, onSelectionContextMenu: h, onSelectionStart: g, onSelectionEnd: w, connectionLineType: b, connectionLineStyle: _, connectionLineComponent: S, connectionLineContainerStyle: C, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: A, deleteKeyCode: O, onlyRenderVisibleElements: B, elementsSelectable: Q, defaultViewport: G, translateExtent: q, minZoom: U, maxZoom: I, preventScrolling: W, defaultMarkerColor: $, zoomOnScroll: H, zoomOnPinch: L, panOnScroll: F, panOnScrollSpeed: T, panOnScrollMode: j, zoomOnDoubleClick: z, panOnDrag: ee, autoPanOnSelection: re, onPaneClick: J, onPaneMouseEnter: Z, onPaneMouseMove: se, onPaneMouseLeave: K, onPaneScroll: oe, onPaneContextMenu: ae, paneClickDistance: ge, nodeClickDistance: me, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: Te, reconnectRadius: Re, onReconnect: tt, onReconnectStart: _t, onReconnectEnd: dt, noDragClassName: st, noWheelClassName: Tt, noPanClassName: Zt, disableKeyboardA11y: Dt, nodeExtent: ft, rfId: Ht, viewport: At, onViewportChange: le, nodesDraggable: ve }) {
  return Rv(e), Rv(t), lj(), JI(r), tj(At), v.jsx(SI, { onPaneClick: J, onPaneMouseEnter: Z, onPaneMouseMove: se, onPaneMouseLeave: K, onPaneContextMenu: ae, onPaneScroll: oe, paneClickDistance: ge, deleteKeyCode: O, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: A, elementsSelectable: Q, zoomOnScroll: H, zoomOnPinch: L, zoomOnDoubleClick: z, panOnScroll: F, panOnScrollSpeed: T, panOnScrollMode: j, panOnDrag: ee, autoPanOnSelection: re, defaultViewport: G, translateExtent: q, minZoom: U, maxZoom: I, onSelectionContextMenu: h, preventScrolling: W, noDragClassName: st, noWheelClassName: Tt, noPanClassName: Zt, disableKeyboardA11y: Dt, onViewportChange: le, isControlledViewport: !!At, children: v.jsxs(ZI, { children: [v.jsx(QI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: tt, onReconnectStart: _t, onReconnectEnd: dt, onlyRenderVisibleElements: B, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: Te, reconnectRadius: Re, defaultMarkerColor: $, noPanClassName: Zt, disableKeyboardA11y: Dt, rfId: Ht }), v.jsx(sj, { style: _, type: b, component: S, containerStyle: C }), v.jsx("div", { className: "react-flow__edgelabel-renderer" }), v.jsx(TI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, nodeClickDistance: me, onlyRenderVisibleElements: B, noPanClassName: Zt, noDragClassName: st, disableKeyboardA11y: Dt, nodeExtent: ft, rfId: Ht, nodesDraggable: ve }), v.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
vk.displayName = "GraphView";
const cj = x.memo(vk), uj = gb(), Iv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: m, nodeExtent: h, zIndexMode: g = "basic" } = {}) => {
  const w = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = i ?? t ?? [], M = r ?? e ?? [], E = m ?? [0, 0], N = h ?? xa;
  Pb(_, S, C);
  const { nodesInitialized: D } = Xp(M, w, b, {
    nodeOrigin: E,
    nodeExtent: N,
    zIndexMode: g
  });
  let R = [0, 0, 1];
  if (c && s && a) {
    const A = Da(w, {
      filter: (G) => !!((G.width || G.initialWidth) && (G.height || G.initialHeight))
    }), { x: O, y: B, zoom: Q } = Hh(A, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    R = [O, B, Q];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: R,
    nodes: M,
    nodesInitialized: D,
    nodeLookup: w,
    parentLookup: b,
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
    translateExtent: xa,
    nodeExtent: N,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: ss.Strict,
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
    connection: { ...ub },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: uj,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: cb,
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
}, dj = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g }) => E5((w, b) => {
  async function _() {
    const { nodeLookup: S, panZoom: C, fitViewOptions: M, fitViewResolver: E, width: N, height: D, minZoom: R, maxZoom: A } = b();
    C && (await bR({
      nodes: S,
      width: N,
      height: D,
      panZoom: C,
      minZoom: R,
      maxZoom: A
    }, M), E == null || E.resolve(!0), w({ fitViewResolver: null }));
  }
  return {
    ...Iv({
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
      const { nodeLookup: C, parentLookup: M, nodeOrigin: E, nodeExtent: N, elevateNodesOnSelect: D, fitViewQueued: R, zIndexMode: A, nodesSelectionActive: O } = b(), { nodesInitialized: B, hasSelectedNodes: Q } = Xp(S, C, M, {
        nodeOrigin: E,
        nodeExtent: N,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: A
      }), G = O && Q;
      R && B ? (_(), w({
        nodes: S,
        nodesInitialized: B,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: G
      })) : w({ nodes: S, nodesInitialized: B, nodesSelectionActive: G });
    },
    setEdges: (S) => {
      const { connectionLookup: C, edgeLookup: M } = b();
      Pb(C, M, S), w({ edges: S });
    },
    setDefaultNodesAndEdges: (S, C) => {
      if (S) {
        const { setNodes: M } = b();
        M(S), w({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: M } = b();
        M(C), w({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (S) => {
      const { triggerNodeChanges: C, nodeLookup: M, parentLookup: E, domNode: N, nodeOrigin: D, nodeExtent: R, debug: A, fitViewQueued: O, zIndexMode: B } = b(), { changes: Q, updatedInternals: G } = UR(S, M, E, N, D, R, B);
      G && (HR(M, E, { nodeOrigin: D, nodeExtent: R, zIndexMode: B }), O ? (_(), w({ fitViewQueued: !1, fitViewOptions: void 0 })) : w({}), (Q == null ? void 0 : Q.length) > 0 && (A && console.log("React Flow: trigger node changes", Q), C == null || C(Q)));
    },
    updateNodePositions: (S, C = !1) => {
      const M = [];
      let E = [];
      const { nodeLookup: N, triggerNodeChanges: D, connection: R, updateConnection: A, onNodesChangeMiddlewareMap: O } = b();
      for (const [B, Q] of S) {
        const G = N.get(B), q = !!(G != null && G.expandParent && (G != null && G.parentId) && (Q != null && Q.position)), U = {
          id: B,
          type: "position",
          position: q ? {
            x: Math.max(0, Q.position.x),
            y: Math.max(0, Q.position.y)
          } : Q.position,
          dragging: C
        };
        if (G && R.inProgress && R.fromNode.id === G.id) {
          const I = Ko(G, R.fromHandle, Pe.Left, !0);
          A({ ...R, from: I });
        }
        q && G.parentId && M.push({
          id: B,
          parentId: G.parentId,
          rect: {
            ...Q.internals.positionAbsolute,
            width: Q.measured.width ?? 0,
            height: Q.measured.height ?? 0
          }
        }), E.push(U);
      }
      if (M.length > 0) {
        const { parentLookup: B, nodeOrigin: Q } = b(), G = Gh(M, N, B, Q);
        E.push(...G);
      }
      for (const B of O.values())
        E = B(E);
      D(E);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: C, setNodes: M, nodes: E, hasDefaultNodes: N, debug: D } = b();
      if (S != null && S.length) {
        if (N) {
          const R = Wb(S, E);
          M(R);
        }
        D && console.log("React Flow: trigger node changes", S), C == null || C(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: C, setEdges: M, edges: E, hasDefaultEdges: N, debug: D } = b();
      if (S != null && S.length) {
        if (N) {
          const R = Ub(S, E);
          M(R);
        }
        D && console.log("React Flow: trigger edge changes", S), C == null || C(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = b();
      if (C) {
        const R = S.map((A) => Oo(A, !0));
        N(R);
        return;
      }
      N(Gi(E, /* @__PURE__ */ new Set([...S]))), D(Gi(M));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = b();
      if (C) {
        const R = S.map((A) => Oo(A, !0));
        D(R);
        return;
      }
      D(Gi(M, /* @__PURE__ */ new Set([...S]))), N(Gi(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: C } = {}) => {
      const { edges: M, nodes: E, nodeLookup: N, triggerNodeChanges: D, triggerEdgeChanges: R } = b(), A = S || E, O = C || M, B = [];
      for (const G of A)
        G.selected && B.push(Oo(G.id, !1));
      const Q = [];
      for (const G of O)
        G.selected && Q.push(Oo(G.id, !1));
      D(B), R(Q);
    },
    setMinZoom: (S) => {
      const { panZoom: C, maxZoom: M } = b();
      C == null || C.setScaleExtent([S, M]), w({ minZoom: S });
    },
    setMaxZoom: (S) => {
      const { panZoom: C, minZoom: M } = b();
      C == null || C.setScaleExtent([M, S]), w({ maxZoom: S });
    },
    setTranslateExtent: (S) => {
      var C;
      (C = b().panZoom) == null || C.setTranslateExtent(S), w({ translateExtent: S });
    },
    resetSelectedElements: () => {
      const { edges: S, nodes: C, triggerNodeChanges: M, triggerEdgeChanges: E, elementsSelectable: N } = b();
      if (!N)
        return;
      const D = C.reduce((A, O) => O.selected ? [...A, Oo(O.id, !1)] : A, []), R = S.reduce((A, O) => O.selected ? [...A, Oo(O.id, !1)] : A, []);
      M(D), E(R);
    },
    setNodeExtent: (S) => {
      const { nodes: C, nodeLookup: M, parentLookup: E, nodeOrigin: N, elevateNodesOnSelect: D, nodeExtent: R, zIndexMode: A } = b();
      S[0][0] === R[0][0] && S[0][1] === R[0][1] && S[1][0] === R[1][0] && S[1][1] === R[1][1] || (Xp(C, M, E, {
        nodeOrigin: N,
        nodeExtent: S,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: A
      }), w({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: C, width: M, height: E, panZoom: N, translateExtent: D } = b();
      return YR({ delta: S, panZoom: N, transform: C, translateExtent: D, width: M, height: E });
    },
    setCenter: async (S, C, M) => {
      const { width: E, height: N, maxZoom: D, panZoom: R } = b();
      if (!R)
        return !1;
      const A = typeof (M == null ? void 0 : M.zoom) < "u" ? M.zoom : D;
      return await R.setViewport({
        x: E / 2 - S * A,
        y: N / 2 - C * A,
        zoom: A
      }, { duration: M == null ? void 0 : M.duration, ease: M == null ? void 0 : M.ease, interpolate: M == null ? void 0 : M.interpolate }), !0;
    },
    cancelConnection: () => {
      w({
        connection: { ...ub }
      });
    },
    updateConnection: (S) => {
      w({ connection: S });
    },
    reset: () => w({ ...Iv() })
  };
}, Object.is);
function xk({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g, children: w }) {
  const [b] = x.useState(() => dj({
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
  return v.jsx(N5, { value: b, children: v.jsx(q5, { children: v.jsx(dI, { children: w }) }) });
}
function fj({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w }) {
  return x.useContext(_u) ? v.jsx(v.Fragment, { children: e }) : v.jsx(xk, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w, children: e });
}
const pj = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function hj({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: m, onMoveStart: h, onMoveEnd: g, onConnect: w, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, onNodeDragStart: A, onNodeDrag: O, onNodeDragStop: B, onNodesDelete: Q, onEdgesDelete: G, onDelete: q, onSelectionChange: U, onSelectionDragStart: I, onSelectionDrag: W, onSelectionDragStop: $, onSelectionContextMenu: H, onSelectionStart: L, onSelectionEnd: F, onBeforeDelete: T, connectionMode: j, connectionLineType: z = oo.Bezier, connectionLineStyle: ee, connectionLineComponent: re, connectionLineContainerStyle: J, deleteKeyCode: Z = "Backspace", selectionKeyCode: se = "Shift", selectionOnDrag: K = !1, selectionMode: oe = wa.Full, panActivationKeyCode: ae = "Space", multiSelectionKeyCode: ge = ka() ? "Meta" : "Control", zoomActivationKeyCode: me = ka() ? "Meta" : "Control", snapToGrid: ce, snapGrid: fe, onlyRenderVisibleElements: xe = !1, selectNodesOnDrag: Te, nodesDraggable: Re, autoPanOnNodeFocus: tt, nodesConnectable: _t, nodesFocusable: dt, nodeOrigin: st = Vb, edgesFocusable: Tt, edgesReconnectable: Zt, elementsSelectable: Dt = !0, defaultViewport: ft = F5, minZoom: Ht = 0.5, maxZoom: At = 2, translateExtent: le = xa, preventScrolling: ve = !0, nodeExtent: Ee, defaultMarkerColor: Ae = "#b1b1b7", zoomOnScroll: He = !0, zoomOnPinch: Ye = !0, panOnScroll: Bn = !1, panOnScrollSpeed: Sn = 0.5, panOnScrollMode: Jt = Bo.Free, zoomOnDoubleClick: fn = !0, panOnDrag: Cn = !0, onPaneClick: Pt, onPaneMouseEnter: pn, onPaneMouseMove: En, onPaneMouseLeave: pt, onPaneScroll: li, onPaneContextMenu: Xa, paneClickDistance: Ka = 1, nodeClickDistance: qa = 0, children: Qa, onReconnect: ws, onReconnectStart: Za, onReconnectEnd: yo, onEdgeContextMenu: bs, onEdgeDoubleClick: vo, onEdgeMouseEnter: Ju, onEdgeMouseMove: xo, onEdgeMouseLeave: ci, reconnectRadius: ui = 10, onNodesChange: ks, onEdgesChange: ed, noDragClassName: td = "nodrag", noWheelClassName: nd = "nowheel", noPanClassName: Wn = "nopan", fitView: _s, fitViewOptions: Ss, connectOnClick: rd, attributionPosition: Ja, proOptions: el, defaultEdgeOptions: tl, elevateNodesOnSelect: nl = !0, elevateEdgesOnSelect: od = !1, disableKeyboardA11y: rl = !1, autoPanOnConnect: nt, autoPanOnNodeDrag: id, autoPanOnSelection: Cs = !0, autoPanSpeed: ol, connectionRadius: di, isValidConnection: sd, onError: il, style: fi, id: en, nodeDragThreshold: ad, connectionDragThreshold: tn, viewport: ld, onViewportChange: cd, width: ud, height: pi, colorMode: hi = "light", debug: wo, onScroll: lr, ariaLabelConfig: dd, zIndexMode: sl = "basic", ...Es }, al) {
  const bo = en || "1", ko = W5(hi), fd = x.useCallback((mi) => {
    mi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), lr == null || lr(mi);
  }, [lr]);
  return v.jsx("div", { "data-testid": "rf__wrapper", ...Es, onScroll: fd, style: { ...fi, ...pj }, ref: al, className: gt(["react-flow", s, ko]), id: en, role: "application", children: v.jsxs(fj, { nodes: e, edges: t, width: ud, height: pi, fitView: _s, fitViewOptions: Ss, minZoom: Ht, maxZoom: At, nodeOrigin: st, nodeExtent: Ee, zIndexMode: sl, children: [v.jsx(B5, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: w, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, nodesDraggable: Re, autoPanOnNodeFocus: tt, nodesConnectable: _t, nodesFocusable: dt, edgesFocusable: Tt, edgesReconnectable: Zt, elementsSelectable: Dt, elevateNodesOnSelect: nl, elevateEdgesOnSelect: od, minZoom: Ht, maxZoom: At, nodeExtent: Ee, onNodesChange: ks, onEdgesChange: ed, snapToGrid: ce, snapGrid: fe, connectionMode: j, translateExtent: le, connectOnClick: rd, defaultEdgeOptions: tl, fitView: _s, fitViewOptions: Ss, onNodesDelete: Q, onEdgesDelete: G, onDelete: q, onNodeDragStart: A, onNodeDrag: O, onNodeDragStop: B, onSelectionDrag: W, onSelectionDragStart: I, onSelectionDragStop: $, onMove: m, onMoveStart: h, onMoveEnd: g, noPanClassName: Wn, nodeOrigin: st, rfId: bo, autoPanOnConnect: nt, autoPanOnNodeDrag: id, autoPanSpeed: ol, onError: il, connectionRadius: di, isValidConnection: sd, selectNodesOnDrag: Te, nodeDragThreshold: ad, connectionDragThreshold: tn, onBeforeDelete: T, debug: wo, ariaLabelConfig: dd, zIndexMode: sl }), v.jsx(cj, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, nodeTypes: a, edgeTypes: c, connectionLineType: z, connectionLineStyle: ee, connectionLineComponent: re, connectionLineContainerStyle: J, selectionKeyCode: se, selectionOnDrag: K, selectionMode: oe, deleteKeyCode: Z, multiSelectionKeyCode: ge, panActivationKeyCode: ae, zoomActivationKeyCode: me, onlyRenderVisibleElements: xe, defaultViewport: ft, translateExtent: le, minZoom: Ht, maxZoom: At, preventScrolling: ve, zoomOnScroll: He, zoomOnPinch: Ye, zoomOnDoubleClick: fn, panOnScroll: Bn, panOnScrollSpeed: Sn, panOnScrollMode: Jt, panOnDrag: Cn, autoPanOnSelection: Cs, onPaneClick: Pt, onPaneMouseEnter: pn, onPaneMouseMove: En, onPaneMouseLeave: pt, onPaneScroll: li, onPaneContextMenu: Xa, paneClickDistance: Ka, nodeClickDistance: qa, onSelectionContextMenu: H, onSelectionStart: L, onSelectionEnd: F, onReconnect: ws, onReconnectStart: Za, onReconnectEnd: yo, onEdgeContextMenu: bs, onEdgeDoubleClick: vo, onEdgeMouseEnter: Ju, onEdgeMouseMove: xo, onEdgeMouseLeave: ci, reconnectRadius: ui, defaultMarkerColor: Ae, noDragClassName: td, noWheelClassName: nd, noPanClassName: Wn, rfId: bo, disableKeyboardA11y: rl, nodeExtent: Ee, viewport: ld, onViewportChange: cd, nodesDraggable: Re }), v.jsx($5, { onSelectionChange: U }), Qa, v.jsx(D5, { proOptions: el, position: Ja }), v.jsx(T5, { rfId: bo, disableKeyboardA11y: rl })] }) });
}
var mj = Gb(hj);
function gj() {
  const e = qe();
  return x.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function yj(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => Wb(s, a)), []);
  return [t, r, i];
}
function vj(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => Ub(s, a)), []);
  return [t, r, i];
}
function xj({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return v.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: gt(["react-flow__background-pattern", r, i]) });
}
function wj({ radius: e, className: t }) {
  return v.jsx("circle", { cx: e, cy: e, r: e, className: gt(["react-flow__background-pattern", "dots", t]) });
}
var Sr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Sr || (Sr = {}));
const bj = {
  [Sr.Dots]: 1,
  [Sr.Lines]: 1,
  [Sr.Cross]: 6
}, kj = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function wk({
  id: e,
  variant: t = Sr.Dots,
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
  const h = x.useRef(null), { transform: g, patternId: w } = Fe(kj, it), b = i || bj[t], _ = t === Sr.Dots, S = t === Sr.Cross, C = Array.isArray(r) ? r : [r, r], M = [C[0] * g[2] || 1, C[1] * g[2] || 1], E = b * g[2], N = Array.isArray(a) ? a : [a, a], D = S ? [E, E] : M, R = [
    N[0] * g[2] + D[0] / 2,
    N[1] * g[2] + D[1] / 2
  ], A = `${w}${e || ""}`;
  return v.jsxs("svg", { className: gt(["react-flow__background", f]), style: {
    ...p,
    ...Cu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: h, "data-testid": "rf__background", children: [v.jsx("pattern", { id: A, x: g[0] % M[0], y: g[1] % M[1], width: M[0], height: M[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${R[0]},-${R[1]})`, children: _ ? v.jsx(wj, { radius: E / 2, className: m }) : v.jsx(xj, { dimensions: D, lineWidth: s, variant: t, className: m }) }), v.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${A})` })] });
}
wk.displayName = "Background";
const _j = x.memo(wk);
function Sj() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: v.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function Cj() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: v.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function Ej() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: v.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function Nj() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function Mj() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function vc({ children: e, className: t, ...r }) {
  return v.jsx("button", { type: "button", className: gt(["react-flow__controls-button", t]), ...r, children: e });
}
const Pj = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function bk({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: m, position: h = "bottom-left", orientation: g = "vertical", "aria-label": w }) {
  const b = qe(), { isInteractive: _, minZoomReached: S, maxZoomReached: C, ariaLabelConfig: M } = Fe(Pj, it), { zoomIn: E, zoomOut: N, fitView: D } = ps(), R = () => {
    E(), a == null || a();
  }, A = () => {
    N(), c == null || c();
  }, O = () => {
    D(s), u == null || u();
  }, B = () => {
    b.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), p == null || p(!_);
  }, Q = g === "horizontal" ? "horizontal" : "vertical";
  return v.jsxs(Su, { className: gt(["react-flow__controls", Q, f]), position: h, style: e, "data-testid": "rf__controls", "aria-label": w ?? M["controls.ariaLabel"], children: [t && v.jsxs(v.Fragment, { children: [v.jsx(vc, { onClick: R, className: "react-flow__controls-zoomin", title: M["controls.zoomIn.ariaLabel"], "aria-label": M["controls.zoomIn.ariaLabel"], disabled: C, children: v.jsx(Sj, {}) }), v.jsx(vc, { onClick: A, className: "react-flow__controls-zoomout", title: M["controls.zoomOut.ariaLabel"], "aria-label": M["controls.zoomOut.ariaLabel"], disabled: S, children: v.jsx(Cj, {}) })] }), r && v.jsx(vc, { className: "react-flow__controls-fitview", onClick: O, title: M["controls.fitView.ariaLabel"], "aria-label": M["controls.fitView.ariaLabel"], children: v.jsx(Ej, {}) }), i && v.jsx(vc, { className: "react-flow__controls-interactive", onClick: B, title: M["controls.interactive.ariaLabel"], "aria-label": M["controls.interactive.ariaLabel"], children: _ ? v.jsx(Mj, {}) : v.jsx(Nj, {}) }), m] });
}
bk.displayName = "Controls";
const Rj = x.memo(bk);
function Ij({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: m, shapeRendering: h, selected: g, onClick: w }) {
  const { background: b, backgroundColor: _ } = a || {}, S = c || b || _;
  return v.jsx("rect", { className: gt(["react-flow__minimap-node", { selected: g }, f]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: S,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: h, onClick: w ? (C) => w(C, e) : void 0 });
}
const jj = x.memo(Ij), Tj = (e) => e.nodes.map((t) => t.id), pp = (e) => e instanceof Function ? e : () => e;
function Dj({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = jj,
  onClick: c
}) {
  const u = Fe(Tj, it), p = pp(t), f = pp(e), m = pp(r), h = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return v.jsx(v.Fragment, { children: u.map((g) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    v.jsx(zj, { id: g, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: h }, g)
  )) });
}
function Aj({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: m, y: h, width: g, height: w } = Fe((b) => {
    const _ = b.nodeLookup.get(e);
    if (!_)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const S = _.internals.userNode, { x: C, y: M } = _.internals.positionAbsolute, { width: E, height: N } = Vn(S);
    return {
      node: S,
      x: C,
      y: M,
      width: E,
      height: N
    };
  }, it);
  return !f || f.hidden || !yb(f) ? null : v.jsx(u, { x: m, y: h, width: g, height: w, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const zj = x.memo(Aj);
var Oj = x.memo(Dj);
const Lj = 200, $j = 150, Fj = (e) => !e.hidden, Hj = (e) => {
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
    boundingRect: r ? hb(Da(e.nodeLookup, { filter: Fj }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, jv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, Vj = (e, t) => jv(e.viewBB, t.viewBB) && jv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, Bj = "react-flow__minimap-desc";
function kk({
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
  onNodeClick: b,
  pannable: _ = !1,
  zoomable: S = !1,
  ariaLabel: C,
  inversePan: M,
  zoomStep: E = 1,
  offsetScale: N = 5
}) {
  const D = qe(), R = x.useRef(null), { boundingRect: A, panZoom: O, viewBB: B, rfId: Q, translateExtent: G, flowWidth: q, flowHeight: U, ariaLabelConfig: I } = Fe(Hj, Vj), W = (e == null ? void 0 : e.width) ?? Lj, $ = (e == null ? void 0 : e.height) ?? $j, H = A.width / W, L = A.height / $, F = Math.max(H, L), T = F * W, j = F * $, z = N * F, ee = A.x - (T - A.width) / 2 - z, re = A.y - (j - A.height) / 2 - z, J = T + z * 2, Z = j + z * 2, se = `${Bj}-${Q}`, K = x.useRef(0), oe = x.useRef();
  K.current = F, x.useEffect(() => {
    const fe = D.getState().panZoom;
    if (R.current && fe)
      return oe.current = t5({
        domNode: R.current,
        panZoom: fe,
        getTransform: () => D.getState().transform,
        getViewScale: () => K.current
      }), () => {
        var xe;
        (xe = oe.current) == null || xe.destroy();
      };
  }, [O]), x.useEffect(() => {
    var fe;
    (fe = oe.current) == null || fe.update({
      translateExtent: G,
      width: q,
      height: U,
      inversePan: M,
      pannable: _,
      zoomStep: E,
      zoomable: S
    });
  }, [_, S, M, E, G, q, U]);
  const ae = w ? (fe) => {
    var Re;
    const [xe, Te] = ((Re = oe.current) == null ? void 0 : Re.pointer(fe)) || [0, 0];
    w(fe, { x: xe, y: Te });
  } : void 0, ge = x.useCallback((fe, xe) => {
    const Te = D.getState().nodeLookup.get(xe).internals.userNode;
    b == null || b(fe, Te);
  }, [b]), me = b ? ge : void 0, ce = C ?? I["minimap.ariaLabel"];
  return v.jsx(Su, { position: g, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof h == "number" ? h * F : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: gt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: v.jsxs("svg", { width: W, height: $, viewBox: `${ee} ${re} ${J} ${Z}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": se, ref: R, onClick: ae, children: [ce && v.jsx("title", { id: se, children: ce }), v.jsx(Oj, { onClick: me, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), v.jsx("path", { className: "react-flow__minimap-mask", d: `M${ee - z},${re - z}h${J + z * 2}v${Z + z * 2}h${-J - z * 2}z
        M${B.x},${B.y}h${B.width}v${B.height}h${-B.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
kk.displayName = "MiniMap";
const Wj = x.memo(kk), Uj = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, Yj = {
  [cs.Line]: "right",
  [cs.Handle]: "bottom-right"
};
function Gj({ nodeId: e, position: t, variant: r = cs.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, resizeDirection: g, autoScale: w = !0, shouldResize: b, onResizeStart: _, onResize: S, onResizeEnd: C }) {
  const M = Zb(), E = typeof e == "string" ? e : M, N = qe(), D = x.useRef(null), R = r === cs.Handle, A = Fe(x.useCallback(Uj(R && w), [R, w]), it), O = x.useRef(null), B = t ?? Yj[r];
  x.useEffect(() => {
    if (!(!D.current || !E))
      return O.current || (O.current = h5({
        domNode: D.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: G, transform: q, snapGrid: U, snapToGrid: I, nodeOrigin: W, domNode: $ } = N.getState();
          return {
            nodeLookup: G,
            transform: q,
            snapGrid: U,
            snapToGrid: I,
            nodeOrigin: W,
            paneDomNode: $
          };
        },
        onChange: (G, q) => {
          const { triggerNodeChanges: U, nodeLookup: I, parentLookup: W, nodeOrigin: $ } = N.getState(), H = [], L = { x: G.x, y: G.y }, F = I.get(E);
          if (F && F.expandParent && F.parentId) {
            const T = F.origin ?? $, j = G.width ?? F.measured.width ?? 0, z = G.height ?? F.measured.height ?? 0, ee = {
              id: F.id,
              parentId: F.parentId,
              rect: {
                width: j,
                height: z,
                ...vb({
                  x: G.x ?? F.position.x,
                  y: G.y ?? F.position.y
                }, { width: j, height: z }, F.parentId, I, T)
              }
            }, re = Gh([ee], I, W, $);
            H.push(...re), L.x = G.x ? Math.max(T[0] * j, G.x) : void 0, L.y = G.y ? Math.max(T[1] * z, G.y) : void 0;
          }
          if (L.x !== void 0 && L.y !== void 0) {
            const T = {
              id: E,
              type: "position",
              position: { ...L }
            };
            H.push(T);
          }
          if (G.width !== void 0 && G.height !== void 0) {
            const j = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: g ? g === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: G.width,
                height: G.height
              }
            };
            H.push(j);
          }
          for (const T of q) {
            const j = {
              ...T,
              type: "position"
            };
            H.push(j);
          }
          U(H);
        },
        onEnd: ({ width: G, height: q }) => {
          const U = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: G,
              height: q
            }
          };
          N.getState().triggerNodeChanges([U]);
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
        onResizeStart: _,
        onResize: S,
        onResizeEnd: C,
        shouldResize: b
      }), () => {
        var G;
        (G = O.current) == null || G.destroy();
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
    b
  ]);
  const Q = B.split("-");
  return v.jsx("div", { className: gt(["react-flow__resize-control", "nodrag", ...Q, r, i]), ref: D, style: {
    ...s,
    scale: A,
    ...c && { [R ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
x.memo(Gj);
function _k(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = _k(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function Sk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = _k(e)) && (i && (i += " "), i += t);
  return i;
}
const Xj = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, Kj = (e, t) => ({
  classGroupId: e,
  validator: t
}), Ck = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), ou = "-", Tv = [], qj = "arbitrary..", Qj = (e) => {
  const t = Jj(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return Zj(c);
      const u = c.split(ou), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return Ek(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? Xj(f, p) : p : f || Tv;
      }
      return r[c] || Tv;
    }
  };
}, Ek = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = Ek(e, t + 1, a);
    if (f) return f;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(ou) : e.slice(t).join(ou), p = c.length;
  for (let f = 0; f < p; f++) {
    const m = c[f];
    if (m.validator(u))
      return m.classGroupId;
  }
}, Zj = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? qj + i : void 0;
})(), Jj = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return e3(r, t);
}, e3 = (e, t) => {
  const r = Ck();
  for (const i in e) {
    const s = e[i];
    Kh(s, r, i, t);
  }
  return r;
}, Kh = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    t3(c, t, r, i);
  }
}, t3 = (e, t, r, i) => {
  if (typeof e == "string") {
    n3(e, t, r);
    return;
  }
  if (typeof e == "function") {
    r3(e, t, r, i);
    return;
  }
  o3(e, t, r, i);
}, n3 = (e, t, r) => {
  const i = e === "" ? t : Nk(t, e);
  i.classGroupId = r;
}, r3 = (e, t, r, i) => {
  if (i3(e)) {
    Kh(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(Kj(r, e));
}, o3 = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    Kh(p, Nk(t, u), r, i);
  }
}, Nk = (e, t) => {
  let r = e;
  const i = t.split(ou), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = Ck(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, i3 = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, s3 = (e) => {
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
}, da = "!", Dv = ":", a3 = [], Av = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), l3 = (e) => {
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
        if (C === Dv) {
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
          const M = s[S];
          if (M === "\\") S++;
          else if (M === C) break;
        }
    }
    const h = a.length === 0 ? s : s.slice(p);
    let g = h, w = !1;
    h.endsWith(da) ? (g = h.slice(0, -1), w = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(da) && (g = h.slice(1), w = !0)
    );
    const b = w && h.startsWith(da) ? da.length : 0, _ = f && f > p ? f - p - b : void 0;
    return Av(a, w, g, _);
  };
  if (t) {
    const s = t + Dv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Av(a3, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, c3 = (e) => {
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
}, u3 = (e) => ({
  cache: s3(e.cacheSize),
  parseClassName: l3(e),
  sortModifiers: c3(e),
  postfixLookupClassGroupIds: d3(e),
  ...Qj(e)
}), d3 = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, f3 = /\s+/, p3 = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(f3);
  let f = "";
  for (let m = p.length - 1; m >= 0; m -= 1) {
    const h = p[m], {
      isExternal: g,
      modifiers: w,
      hasImportantModifier: b,
      baseClassName: _,
      maybePostfixModifierPosition: S
    } = r(h);
    if (g) {
      f = h + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!S, M;
    if (C) {
      const A = _.substring(0, S);
      M = i(A);
      const O = M && c[M] ? i(_) : void 0;
      O && O !== M && (M = O, C = !1);
    } else
      M = i(_);
    if (!M) {
      if (!C) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (M = i(_), !M) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = w.length === 0 ? "" : w.length === 1 ? w[0] : a(w).join(":"), N = b ? E + da : E, D = N + M;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const R = s(M, C);
    for (let A = 0; A < R.length; ++A) {
      const O = R[A];
      u.push(N + O);
    }
    f = h + (f.length > 0 ? " " + f : f);
  }
  return f;
}, h3 = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = Mk(r)) && (s && (s += " "), s += i);
  return s;
}, Mk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = Mk(e[i])) && (r && (r += " "), r += t);
  return r;
}, m3 = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((m, h) => h(m), e());
    return r = u3(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const m = p3(p, r);
    return s(p, m), m;
  };
  return a = c, (...p) => a(h3(...p));
}, g3 = [], xt = (e) => {
  const t = (r) => r[e] || g3;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Pk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Rk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, y3 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, v3 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, x3 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Ik = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, w3 = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, b3 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, k3 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, no = (e) => y3.test(e), ze = (e) => !!e && !Number.isNaN(Number(e)), Kn = (e) => !!e && Number.isInteger(Number(e)), hp = (e) => e.endsWith("%") && ze(e.slice(0, -1)), vr = (e) => v3.test(e), jk = () => !0, _3 = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  x3.test(e) && !Ik.test(e)
), S3 = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  w3.test(e) && !Ik.test(e)
), qh = () => !1, C3 = (e) => b3.test(e), E3 = (e) => k3.test(e), N3 = (e) => !be(e) && !_e(e), M3 = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), P3 = (e) => jr(e, Ak, qh), be = (e) => Pk.test(e), Ao = (e) => jr(e, zk, _3), R3 = (e) => jr(e, Ok, S3), I3 = (e) => jr(e, H3, ze), j3 = (e) => jr(e, $k, jk), T3 = (e) => jr(e, Lk, qh), D3 = (e) => jr(e, Tk, qh), A3 = (e) => jr(e, Dk, E3), xc = (e) => jr(e, Fk, C3), _e = (e) => Rk.test(e), Fi = (e) => po(e, zk), z3 = (e) => po(e, Ok, !0), O3 = (e) => po(e, Lk), zv = (e) => po(e, Tk), L3 = (e) => po(e, Ak), $3 = (e) => po(e, Dk), wc = (e) => po(e, Fk, !0), F3 = (e) => po(e, $k, !0), jr = (e, t, r) => {
  const i = Pk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, po = (e, t, r = !1) => {
  const i = Rk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, Tk = (e) => e === "position" || e === "percentage", Dk = (e) => e === "image" || e === "url", Ak = (e) => e === "length" || e === "size" || e === "bg-size", zk = (e) => e === "length", Ok = (e) => e !== "color", H3 = (e) => e === "number", Lk = (e) => e === "family-name", $k = (e) => e === "number" || e === "weight", Fk = (e) => e === "shadow", V3 = () => {
  const e = xt("color"), t = xt("font"), r = xt("text"), i = xt("font-weight"), s = xt("tracking"), a = xt("leading"), c = xt("breakpoint"), u = xt("container"), p = xt("spacing"), f = xt("radius"), m = xt("shadow"), h = xt("inset-shadow"), g = xt("text-shadow"), w = xt("drop-shadow"), b = xt("blur"), _ = xt("perspective"), S = xt("aspect"), C = xt("ease"), M = xt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [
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
  ], D = () => [...N(), _e, be], R = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", "contain", "none"], O = () => [_e, be, p], B = () => [no, "full", "auto", ...O()], Q = () => [Kn, "none", "subgrid", _e, be], G = () => ["auto", {
    span: ["full", Kn, _e, be]
  }, Kn, _e, be], q = () => [Kn, "auto", _e, be], U = () => ["auto", "min", "max", "fr", _e, be], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], $ = () => ["auto", ...O()], H = () => [no, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...O()], L = () => [u, no, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...O()], F = () => [no, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...O()], T = () => [e, _e, be], j = () => [...N(), zv, D3, {
    position: [_e, be]
  }], z = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ee = () => ["auto", "cover", "contain", L3, P3, {
    size: [_e, be]
  }], re = () => [hp, Fi, Ao], J = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    _e,
    be
  ], Z = () => ["", ze, Fi, Ao], se = () => ["solid", "dashed", "dotted", "double"], K = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], oe = () => [ze, hp, z3, R3], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    _e,
    be
  ], ge = () => ["none", ze, _e, be], me = () => ["none", ze, _e, be], ce = () => [ze, _e, be], fe = () => [no, "full", ...O()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [vr],
      breakpoint: [vr],
      color: [jk],
      container: [vr],
      "drop-shadow": [vr],
      ease: ["in", "out", "in-out"],
      font: [N3],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [vr],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [vr],
      shadow: [vr],
      spacing: ["px", ze],
      text: [vr],
      "text-shadow": [vr],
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
        aspect: ["auto", "square", no, be, _e, S]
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
      "container-named": [M3],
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
        z: [Kn, "auto", _e, be]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [no, "full", "auto", u, ...O()]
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
        flex: [ze, no, "auto", "initial", "none", _e, be]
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
        order: [Kn, "first", "last", "none", _e, be]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Q()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: G()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": q()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": q()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Q()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: G()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": q()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": q()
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
        text: ["base", r, Fi, Ao]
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
        font: [i, F3, j3]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", hp, be]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [O3, T3, t]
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
        placeholder: T()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: T()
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
        decoration: [ze, "from-font", "auto", Fi, zv, Ao]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: T()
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
        indent: O()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Kn, _e, be]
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
        bg: j()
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
          }, Kn, _e, be],
          radial: ["", _e, be],
          conic: ["", Kn, _e, be]
        }, $3, A3]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: T()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: re()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: re()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: re()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: T()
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
        border: T()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": T()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": T()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": T()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": T()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": T()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": T()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": T()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": T()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": T()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": T()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: T()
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
        outline: ["", ze, Fi, Ao]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: T()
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
          wc,
          xc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: T()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", h, wc, xc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": T()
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
        ring: T()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [ze, Ao]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": T()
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
        "inset-ring": T()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", g, wc, xc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": T()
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
        "mask-linear": [ze]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": oe()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": oe()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": T()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": T()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": oe()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": oe()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": T()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": T()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": oe()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": oe()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": T()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": T()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": oe()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": oe()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": T()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": T()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": oe()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": oe()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": T()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": T()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": oe()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": oe()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": T()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": T()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": oe()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": oe()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": T()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": T()
      }],
      "mask-image-radial": [{
        "mask-radial": [_e, be]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": oe()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": oe()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": T()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": T()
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
        "mask-conic": [ze]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": oe()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": oe()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": T()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": T()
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
        mask: j()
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
          w,
          wc,
          xc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": T()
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
        perspective: [_, _e, be]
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
        rotate: ge()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ge()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ge()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ge()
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
        zoom: [Kn, _e, be]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: T()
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
        caret: T()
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
        "scrollbar-thumb": T()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": T()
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
        fill: ["none", ...T()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [ze, Fi, Ao, I3]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...T()]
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
}, B3 = /* @__PURE__ */ m3(V3), Be = (...e) => B3(Sk(e)), _r = () => Math.random().toString(36).slice(2, 10);
let Qh = null;
const Qp = /* @__PURE__ */ new Set();
function W3(e) {
  Qh = e, Qp.forEach((t) => t());
}
const U3 = (e) => (Qp.add(e), () => void Qp.delete(e));
function bn(e) {
  return x.useSyncExternalStore(U3, () => e(Qh));
}
const Lo = (e) => Qh.callWS(e), $o = (e) => (e == null ? void 0 : e.message) ?? String(e), qo = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: fu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Sh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Wc },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Uc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: Mw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Dp },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: ha }
}, Hk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, Zh = {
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
function zn(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(zn).join(", ")}]` : String(e);
}
function Nu(e, t) {
  const r = Number(e), i = e.trim() && Number.isFinite(r) ? String(Math.round(r * 100) / 100) : e;
  return t ? `${i} ${t}` : i;
}
function Y3(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
var G3 = Object.defineProperty, hs = (e, t) => G3(e, "name", { value: t, configurable: !0 }), Vk = !!(typeof window < "u" && window.document && window.document.createElement);
function Me(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ hs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
hs(Me, "composeEventHandlers");
function X3(e) {
  var t;
  if (!Vk)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
hs(X3, "getOwnerWindow");
function Zp(e) {
  if (!Vk)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
hs(Zp, "getOwnerDocument");
function Bk(e, t = !1) {
  const { activeElement: r } = Zp(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Wk(r) && r.contentDocument)
    return Bk(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = Zp(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
hs(Bk, "getActiveElement");
function Wk(e) {
  return e.tagName === "IFRAME";
}
hs(Wk, "isFrame");
var K3 = Object.defineProperty, Jh = (e, t) => K3(e, "name", { value: t, configurable: !0 });
function Jp(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Jh(Jp, "setRef");
function Qo(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = Jp(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : Jp(e[s], null);
        }
      };
  };
}
Jh(Qo, "composeRefs");
function Le(...e) {
  return x.useCallback(Qo(...e), e);
}
Jh(Le, "useComposedRefs");
var q3 = Object.defineProperty, wn = (e, t) => q3(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Q3(e, t) {
  const r = x.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ wn((a) => {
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
  return wn(s, "useContext"), [i, s];
}
wn(Q3, "createContext");
// @__NO_SIDE_EFFECTS__
function _n(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = x.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ wn((h) => {
      var C;
      const { scope: g, children: w, ...b } = h, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, S = x.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ v.jsx(_.Provider, { value: S, children: w });
    }, "Provider");
    f.displayName = a + "Provider";
    function m(h, g, w = {}) {
      var C;
      const { optional: b = !1 } = w, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, S = x.useContext(_);
      if (S) return S;
      if (c !== void 0) return c;
      if (!b)
        throw new Error(`\`${h}\` must be used within \`${a}\``);
    }
    return wn(m, "useContext"), [f, m];
  }
  wn(i, "createContext");
  const s = /* @__PURE__ */ wn(() => {
    const a = r.map((c) => x.createContext(c));
    return /* @__PURE__ */ wn(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return x.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Uk(s, ...t)];
}
wn(_n, "createContextScope");
function Uk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ wn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ wn(function(a) {
      const c = i.reduce((u, { useScope: p, scopeName: f }) => {
        const h = p(a)[`__scope${f}`];
        return { ...u, ...h };
      }, {});
      return x.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
wn(Uk, "composeContextScopes");
var ut = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, Z3 = Object.defineProperty, J3 = (e, t) => Z3(e, "name", { value: t, configurable: !0 }), eT = ni[" useId ".trim().toString()] || (() => {
}), tT = 0;
function kt(e) {
  const [t, r] = x.useState(eT());
  return ut(() => {
    e || r((i) => i ?? String(tT++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
J3(kt, "useId");
var nT = Object.defineProperty, rT = (e, t) => nT(e, "name", { value: t, configurable: !0 }), Ov = ni[" useEffectEvent ".trim().toString()], Lv = ni[" useInsertionEffect ".trim().toString()];
function Yk(e) {
  if (typeof Ov == "function")
    return Ov(e);
  const t = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Lv == "function" ? Lv(() => {
    t.current = e;
  }) : ut(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
rT(Yk, "useEffectEvent");
var oT = Object.defineProperty, La = (e, t) => oT(e, "name", { value: t, configurable: !0 }), iT = ni[" useInsertionEffect ".trim().toString()] || ut;
function Mr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ La(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = Gk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = x.useCallback(
    (m) => {
      var h;
      if (u) {
        const g = Xk(m) ? m(e) : m;
        g !== e && ((h = c.current) == null || h.call(c, g));
      } else
        a(m);
    },
    [u, e, a, c]
  );
  return [p, f];
}
La(Mr, "useControllableState");
function Gk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = x.useState(e), s = x.useRef(r), a = x.useRef(t);
  return iT(() => {
    a.current = t;
  }, [t]), x.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
La(Gk, "useUncontrolledState");
function Xk(e) {
  return typeof e == "function";
}
La(Xk, "isFunction");
var $v = Symbol("RADIX:SYNC_STATE");
function sT(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = Yk(c), m = [{ ...r, state: a }];
  i && m.push(i);
  const [h, g] = x.useReducer(
    (S, C) => {
      if (C.type === $v)
        return { ...S, state: C.state };
      const M = e(S, C);
      return p && !Object.is(M.state, S.state) && f(M.state), M;
    },
    ...m
  ), w = h.state, b = x.useRef(w);
  x.useEffect(() => {
    b.current !== w && (b.current = w, p || f(w));
  }, [w, b, p]);
  const _ = x.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return x.useEffect(() => {
    p && !Object.is(s, h.state) && g({ type: $v, state: s });
  }, [s, h.state, p]), [_, g];
}
La(sT, "useControllableStateReducer");
var aT = Object.defineProperty, un = (e, t) => aT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Fn(e) {
  const t = x.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = t2(s), x.Children.forEach(s, (g) => {
      var w;
      if (Jk(g)) {
        u = !0;
        const b = g;
        let _ = "child" in b.props ? b.props.child : b.props.children;
        for (; em(_) && typeof iu == "function"; )
          _ = iu(_._payload);
        c = cT(b, _), p.push((w = c == null ? void 0 : c.props) == null ? void 0 : w.children);
      } else
        p.push(g);
    }), c ? c = x.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && x.Children.count(s) === 1 && x.isValidElement(s) && (c = s)
    );
    const f = c ? Zk(c) : void 0, m = Le(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? fT(e) : dT(e)
        );
      return s;
    }
    const h = Qk(a, c.props ?? {});
    return c.type !== x.Fragment && (h.ref = i ? m : f), x.cloneElement(c, h);
  });
  return t.displayName = `${e}.Slot`, t;
}
un(Fn, "createSlot");
var lT = /* @__PURE__ */ Fn("Slot"), Kk = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function qk(e) {
  const t = /* @__PURE__ */ un((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Kk, t;
}
un(qk, "createSlottable");
var cT = /* @__PURE__ */ un((e, t) => "child" in e.props ? x.isValidElement(t) ? x.cloneElement(t, void 0, e.props.children(t.props.children)) : null : x.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Qk(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = n2(a, s));
  }
  return { ...e, ...r };
}
un(Qk, "mergeProps");
function Zk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
un(Zk, "getElementRef");
function Jk(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Kk;
}
un(Jk, "isSlottable");
var uT = Symbol.for("react.lazy");
function em(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === uT && "_payload" in e && e2(e._payload);
}
un(em, "isLazyComponent");
function e2(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
un(e2, "isPromiseLike");
function t2(e) {
  let t = e;
  for (; em(t) && typeof iu == "function"; )
    t = iu(t._payload);
  return t;
}
un(t2, "useUnwrappedLazy");
function n2(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
un(n2, "concatAriaDescribedby");
var dT = /* @__PURE__ */ un((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), fT = /* @__PURE__ */ un((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), iu = ni[" use ".trim().toString()], pT = Object.defineProperty, hT = (e, t) => pT(e, "name", { value: t, configurable: !0 }), mT = [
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
], $e = mT.reduce((e, t) => {
  const r = /* @__PURE__ */ Fn(`Primitive.${t}`), i = x.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function tm(e, t) {
  e && Oa.flushSync(() => e.dispatchEvent(t));
}
hT(tm, "dispatchDiscreteCustomEvent");
var gT = Object.defineProperty, yT = (e, t) => gT(e, "name", { value: t, configurable: !0 }), Fv = ni[" useInsertionEffect ".trim().toString()];
function kn(e) {
  const t = x.useRef(e);
  return typeof Fv == "function" ? Fv(() => {
    t.current = e;
  }) : ut(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
yT(kn, "useCallbackRef");
var vT = Object.defineProperty, Nt = (e, t) => vT(e, "name", { value: t, configurable: !0 }), eh = "dismissableLayer.update", xT = "dismissableLayer.pointerDownOutside", wT = "dismissableLayer.focusOutside", Hv, r2 = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), $a = /* @__PURE__ */ x.forwardRef(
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
      ...m
    } = t, h = x.useContext(r2), [g, w] = x.useState(null), b = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = x.useState({}), S = Le(r, w), C = Array.from(h.layers), [M] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = M ? C.indexOf(M) : -1, N = g ? C.indexOf(g) : -1, D = h.layersWithOutsidePointerEventsDisabled.size > 0, R = N >= E, A = x.useRef(!1), O = i2(
      (q) => {
        c == null || c(q), p == null || p(q), q.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: A,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (q) => {
            if (!(q instanceof Node))
              return !1;
            const U = [...h.branches].some(
              (I) => I.contains(q)
            );
            return R && !U;
          },
          [h.branches, R]
        )
      }
    ), B = s2((q) => {
      if (s && A.current)
        return;
      const U = q.target;
      [...h.branches].some((W) => W.contains(U)) || (u == null || u(q), p == null || p(q), q.defaultPrevented || f == null || f());
    }, b), Q = g ? N === C.length - 1 : !1, G = kn((q) => {
      q.key === "Escape" && (a == null || a(q), !q.defaultPrevented && f && (q.preventDefault(), f()));
    });
    return x.useEffect(() => {
      if (Q)
        return b.addEventListener("keydown", G, { capture: !0 }), () => b.removeEventListener("keydown", G, { capture: !0 });
    }, [b, Q, G]), x.useEffect(() => {
      if (g)
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (Hv = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(g)), h.layers.add(g), th(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(g), h.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = Hv));
        };
    }, [g, b, i, h]), x.useEffect(() => () => {
      g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), th());
    }, [g, h]), x.useEffect(() => {
      const q = /* @__PURE__ */ Nt(() => _({}), "handleUpdate");
      return document.addEventListener(eh, q), () => document.removeEventListener(eh, q);
    }, []), /* @__PURE__ */ v.jsx(
      $e.div,
      {
        ...m,
        ref: S,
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
function o2() {
  const e = x.useContext(r2), [t, r] = x.useState(null);
  return x.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Nt(o2, "useDismissableLayerSurface");
var bT = /* @__PURE__ */ Nt(() => !0, "IS_TRUE");
function i2(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = bT
  } = t, u = kn(e), p = x.useRef(!1), f = x.useRef(!1), m = x.useRef(/* @__PURE__ */ new Map()), h = x.useRef(() => {
  });
  return x.useEffect(() => {
    function g() {
      f.current = !1, s.current = !1, m.current.clear();
    }
    Nt(g, "resetOutsideInteraction");
    function w() {
      return Array.from(m.current.values()).some(Boolean);
    }
    Nt(w, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!f.current)
        return;
      const N = E.target;
      N instanceof Node && [...a].some((R) => R.contains(N)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && h.current();
      }, 0);
    }
    Nt(b, "handleInteractionCapture");
    function _(E) {
      f.current && m.current.set(E.type, !1);
    }
    Nt(_, "handleInteractionBubble");
    const S = /* @__PURE__ */ Nt((E) => {
      if (E.target && !p.current) {
        let N = function() {
          r.removeEventListener("click", h.current);
          const R = w();
          g(), R || nm(
            xT,
            u,
            D,
            { discrete: !0 }
          );
        };
        if (Nt(N, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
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
      r.addEventListener(E, b, !0), r.addEventListener(E, _);
    const M = window.setTimeout(() => {
      r.addEventListener("pointerdown", S);
    }, 0);
    return () => {
      window.clearTimeout(M), r.removeEventListener("pointerdown", S), r.removeEventListener("click", h.current);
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
    onPointerDownCapture: /* @__PURE__ */ Nt(() => p.current = !0, "onPointerDownCapture")
  };
}
Nt(i2, "usePointerDownOutside");
function s2(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = kn(e), i = x.useRef(!1);
  return x.useEffect(() => {
    const s = /* @__PURE__ */ Nt((a) => {
      a.target && !i.current && nm(wT, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Nt(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Nt(() => i.current = !1, "onBlurCapture")
  };
}
Nt(s2, "useFocusOutside");
function th() {
  const e = new CustomEvent(eh);
  document.dispatchEvent(e);
}
Nt(th, "dispatchUpdate");
function nm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? tm(s, a) : s.dispatchEvent(a);
}
Nt(nm, "handleAndDispatchCustomEvent");
var kT = Object.defineProperty, mt = (e, t) => kT(e, "name", { value: t, configurable: !0 }), mp = "focusScope.autoFocusOnMount", gp = "focusScope.autoFocusOnUnmount", Vv = { bubbles: !1, cancelable: !0 }, Mu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ mt(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, m] = x.useState(null), h = kn(c), g = kn(u), w = x.useRef(null), b = Le(r, m), _ = x.useRef(a);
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
        let E = function(A) {
          if (C.paused || !f) return;
          const O = A.target;
          S(O) ? w.current = O : xr(w.current, { select: !0 });
        }, N = function(A) {
          if (C.paused || !f) return;
          const O = A.relatedTarget;
          O !== null && (S(O) || xr(w.current, { select: !0 }));
        }, D = function(A) {
          if (document.activeElement === document.body)
            for (const B of A)
              B.removedNodes.length > 0 && xr(f);
        };
        mt(E, "handleFocusIn"), mt(N, "handleFocusOut"), mt(D, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", N);
        const R = new MutationObserver(D);
        return f && R.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", N), R.disconnect();
        };
      }
    }, [s, f, C.paused, S]), x.useEffect(() => {
      if (f) {
        Bv.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(mp, Vv);
          f.addEventListener(mp, h), f.dispatchEvent(D), D.defaultPrevented || (l2(p2(rm(f)), { select: !0 }), document.activeElement === E && xr(f));
        }
        return () => {
          f.removeEventListener(mp, h);
          const D = f.ownerDocument, R = CustomEvent;
          setTimeout(() => {
            const A = new R(gp, Vv);
            f.addEventListener(gp, g), f.dispatchEvent(A), A.defaultPrevented || xr(E ?? D.body, { select: !0 }), f.removeEventListener(gp, g), Bv.remove(C);
          }, 0);
        };
      }
    }, [f, h, g, C]);
    const M = x.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const N = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (N && D) {
          const R = E.currentTarget, [A, O] = c2(R);
          A && O ? !E.shiftKey && D === O ? (E.preventDefault(), i && xr(A, { select: !0 })) : E.shiftKey && D === A && (E.preventDefault(), i && xr(O, { select: !0 })) : D === R && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ v.jsx($e.div, { tabIndex: -1, ...p, ref: b, onKeyDown: M });
  }, "FocusScope")
), a2 = x.createContext(null);
function Pu({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ v.jsx(a2.Provider, { value: e, children: t }) : t;
}
mt(Pu, "FocusScopeBranchProvider");
function Ru() {
  const [e, t] = x.useState([]), r = x.useMemo(
    () => ({
      add: /* @__PURE__ */ mt((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ mt((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
mt(Ru, "useFocusScopeBranchRegistry");
function Iu(e) {
  const t = x.useContext(a2);
  x.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
mt(Iu, "useFocusScopeBranch");
function l2(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (xr(i, { select: t }), document.activeElement !== r) return;
}
mt(l2, "focusFirst");
function c2(e) {
  const t = rm(e), r = nh(t, e), i = nh(t.reverse(), e);
  return [r, i];
}
mt(c2, "getTabbableEdges");
function rm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ mt((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
mt(rm, "getTabbableCandidates");
function nh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : u2(i, { upTo: t })))
      return i;
}
mt(nh, "findVisible");
function u2(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
mt(u2, "isHidden");
function d2(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
mt(d2, "isSelectableInput");
function xr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && d2(e) && t && e.select();
  }
}
mt(xr, "focus");
var Bv = f2();
function f2() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = rh(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = rh(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
mt(f2, "createFocusScopesStack");
function rh(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
mt(rh, "arrayRemove");
function p2(e) {
  return e.filter((t) => t.tagName !== "A");
}
mt(p2, "removeLinks");
var _T = Object.defineProperty, ST = (e, t) => _T(e, "name", { value: t, configurable: !0 }), Fa = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ST(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = x.useState(!1);
    ut(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Oa.createPortal(/* @__PURE__ */ v.jsx($e.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), CT = Object.defineProperty, Pr = (e, t) => CT(e, "name", { value: t, configurable: !0 });
function h2(e, t) {
  return x.useReducer((r, i) => t[r][i] ?? r, e);
}
Pr(h2, "useStateMachine");
var sr = /* @__PURE__ */ Pr((e) => {
  const { present: t, children: r } = e, i = m2(t), s = typeof r == "function" ? r({ present: i.isPresent }) : x.Children.only(r), a = g2(i.ref, y2(s));
  return typeof r == "function" || i.isPresent ? x.cloneElement(s, { ref: a }) : null;
}, "Presence");
function m2(e) {
  const [t, r] = x.useState(), i = x.useRef(null), s = x.useRef(e), a = x.useRef("none"), c = x.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = h2(u, {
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
    p === "mounted" ? (a.current = c.current ?? Wi(i.current), c.current = void 0) : a.current = "none";
  }, [p]), ut(() => {
    const m = i.current, h = s.current;
    if (h !== e) {
      const w = a.current, b = Wi(m);
      e ? (c.current = b, f("MOUNT")) : b === "none" || (m == null ? void 0 : m.display) === "none" ? f("UNMOUNT") : f(h && w !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), ut(() => {
    if (t) {
      let m;
      const h = t.ownerDocument.defaultView ?? window, g = /* @__PURE__ */ Pr((b) => {
        const S = Wi(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && S && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = h.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ Pr((b) => {
        b.target === t && (a.current = Wi(i.current));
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
        i.current = h, c.current = Wi(h);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
Pr(m2, "usePresence");
function oh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Pr(oh, "setRef");
function g2(...e) {
  const t = x.useRef(e);
  return t.current = e, x.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = oh(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : oh(i[c], null);
        }
      };
  }, []);
}
Pr(g2, "useStableComposedRefs");
function Wi(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Pr(Wi, "getAnimationName");
function y2(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Pr(y2, "getElementRef");
var ET = Object.defineProperty, om = (e, t) => ET(e, "name", { value: t, configurable: !0 }), bc = 0, qn = null;
function NT(e) {
  return ms(), e.children;
}
om(NT, "FocusGuards");
function ms() {
  x.useEffect(() => {
    qn || (qn = { start: ih(), end: ih() });
    const { start: e, end: t } = qn;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), bc++, () => {
      bc === 1 && (qn == null || qn.start.remove(), qn == null || qn.end.remove(), qn = null), bc = Math.max(0, bc - 1);
    };
  }, []);
}
om(ms, "useFocusGuards");
function ih() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
om(ih, "createFocusGuard");
var Jn = function() {
  return Jn = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Jn.apply(this, arguments);
};
function v2(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function MT(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Lc = "right-scroll-bar-position", $c = "width-before-scroll-bar", PT = "with-scroll-bars-hidden", RT = "--removed-body-scroll-bar-size";
function yp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function IT(e, t) {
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
var jT = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Wv = /* @__PURE__ */ new WeakMap();
function TT(e, t) {
  var r = IT(null, function(i) {
    return e.forEach(function(s) {
      return yp(s, i);
    });
  });
  return jT(function() {
    var i = Wv.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || yp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || yp(u, c);
      });
    }
    Wv.set(r, e);
  }, [e]), r;
}
function DT(e) {
  return e;
}
function AT(e, t) {
  t === void 0 && (t = DT);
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
function zT(e) {
  e === void 0 && (e = {});
  var t = AT(null);
  return t.options = Jn({ async: !0, ssr: !1 }, e), t;
}
var x2 = function(e) {
  var t = e.sideCar, r = v2(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return x.createElement(i, Jn({}, r));
};
x2.isSideCarExport = !0;
function OT(e, t) {
  return e.useMedium(t), x2;
}
var w2 = zT(), vp = function() {
}, ju = x.forwardRef(function(e, t) {
  var r = x.useRef(null), i = x.useState({
    onScrollCapture: vp,
    onWheelCapture: vp,
    onTouchMoveCapture: vp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, m = e.enabled, h = e.shards, g = e.sideCar, w = e.noRelative, b = e.noIsolation, _ = e.inert, S = e.allowPinchZoom, C = e.as, M = C === void 0 ? "div" : C, E = e.gapMode, N = v2(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = g, R = TT([r, t]), A = Jn(Jn({}, N), s);
  return x.createElement(
    x.Fragment,
    null,
    m && x.createElement(D, { sideCar: w2, removeScrollBar: f, shards: h, noRelative: w, noIsolation: b, inert: _, setCallbacks: a, allowPinchZoom: !!S, lockRef: r, gapMode: E }),
    c ? x.cloneElement(x.Children.only(u), Jn(Jn({}, A), { ref: R })) : x.createElement(M, Jn({}, A, { className: p, ref: R }), u)
  );
});
ju.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ju.classNames = {
  fullWidth: $c,
  zeroRight: Lc
};
var LT = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function $T() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = LT();
  return t && e.setAttribute("nonce", t), e;
}
function FT(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function HT(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var VT = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = $T()) && (FT(t, r), HT(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, BT = function() {
  var e = VT();
  return function(t, r) {
    x.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, b2 = function() {
  var e = BT(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, WT = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, xp = function(e) {
  return parseInt(e || "", 10) || 0;
}, UT = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [xp(r), xp(i), xp(s)];
}, YT = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return WT;
  var t = UT(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, GT = b2(), Ji = "data-scroll-locked", XT = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(PT, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(Ji, `] {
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
  
  .`).concat(Lc, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat($c, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Lc, " .").concat(Lc, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat($c, " .").concat($c, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(Ji, `] {
    `).concat(RT, ": ").concat(u, `px;
  }
`);
}, Uv = function() {
  var e = parseInt(document.body.getAttribute(Ji) || "0", 10);
  return isFinite(e) ? e : 0;
}, KT = function() {
  x.useEffect(function() {
    return document.body.setAttribute(Ji, (Uv() + 1).toString()), function() {
      var e = Uv() - 1;
      e <= 0 ? document.body.removeAttribute(Ji) : document.body.setAttribute(Ji, e.toString());
    };
  }, []);
}, qT = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  KT();
  var a = x.useMemo(function() {
    return YT(s);
  }, [s]);
  return x.createElement(GT, { styles: XT(a, !t, s, r ? "" : "!important") });
}, sh = !1;
if (typeof window < "u")
  try {
    var kc = Object.defineProperty({}, "passive", {
      get: function() {
        return sh = !0, !0;
      }
    });
    window.addEventListener("test", kc, kc), window.removeEventListener("test", kc, kc);
  } catch {
    sh = !1;
  }
var Hi = sh ? { passive: !1 } : !1, QT = function(e) {
  return e.tagName === "TEXTAREA";
}, k2 = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !QT(e) && r[t] === "visible")
  );
}, ZT = function(e) {
  return k2(e, "overflowY");
}, JT = function(e) {
  return k2(e, "overflowX");
}, Yv = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = _2(e, i);
    if (s) {
      var a = S2(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, eD = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, tD = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, _2 = function(e, t) {
  return e === "v" ? ZT(t) : JT(t);
}, S2 = function(e, t) {
  return e === "v" ? eD(t) : tD(t);
}, nD = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, rD = function(e, t, r, i, s) {
  var a = nD(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, m = c > 0, h = 0, g = 0;
  do {
    if (!u)
      break;
    var w = S2(e, u), b = w[0], _ = w[1], S = w[2], C = _ - S - a * b;
    (b || C) && _2(e, u) && (h += C, g += b);
    var M = u.parentNode;
    u = M && M.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? M.host : M;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (m && Math.abs(h) < 1 || !m && Math.abs(g) < 1) && (f = !0), f;
}, _c = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Gv = function(e) {
  return [e.deltaX, e.deltaY];
}, Xv = function(e) {
  return e && "current" in e ? e.current : e;
}, oD = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, iD = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, sD = 0, Vi = [];
function aD(e) {
  var t = x.useRef([]), r = x.useRef([0, 0]), i = x.useRef(), s = x.useState(sD++)[0], a = x.useState(b2)[0], c = x.useRef(e);
  x.useEffect(function() {
    c.current = e;
  }, [e]), x.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = MT([e.lockRef.current], (e.shards || []).map(Xv), !0).filter(Boolean);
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
    var C = _c(_), M = r.current, E = "deltaX" in _ ? _.deltaX : M[0] - C[0], N = "deltaY" in _ ? _.deltaY : M[1] - C[1], D, R = _.target, A = Math.abs(E) > Math.abs(N) ? "h" : "v";
    if ("touches" in _ && A === "h" && R.type === "range")
      return !1;
    var O = window.getSelection(), B = O && O.anchorNode, Q = B ? B === R || B.contains(R) : !1;
    if (Q)
      return !1;
    var G = Yv(A, R);
    if (!G)
      return !0;
    if (G ? D = A : (D = A === "v" ? "h" : "v", G = Yv(A, R)), !G)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || N) && (i.current = D), !D)
      return !0;
    var q = i.current || D;
    return rD(q, S, _, q === "h" ? E : N);
  }, []), p = x.useCallback(function(_) {
    var S = _;
    if (!(!Vi.length || Vi[Vi.length - 1] !== a)) {
      var C = "deltaY" in S ? Gv(S) : _c(S), M = t.current.filter(function(D) {
        return D.name === S.type && (D.target === S.target || S.target === D.shadowParent) && oD(D.delta, C);
      })[0];
      if (M && M.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!M) {
        var E = (c.current.shards || []).map(Xv).filter(Boolean).filter(function(D) {
          return D.contains(S.target);
        }), N = E.length > 0 ? u(S, E[0]) : !c.current.noIsolation;
        N && S.cancelable && S.preventDefault();
      }
    }
  }, []), f = x.useCallback(function(_, S, C, M) {
    var E = { name: _, delta: S, target: C, should: M, shadowParent: lD(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(N) {
        return N !== E;
      });
    }, 1);
  }, []), m = x.useCallback(function(_) {
    r.current = _c(_), i.current = void 0;
  }, []), h = x.useCallback(function(_) {
    f(_.type, Gv(_), _.target, u(_, e.lockRef.current));
  }, []), g = x.useCallback(function(_) {
    f(_.type, _c(_), _.target, u(_, e.lockRef.current));
  }, []);
  x.useEffect(function() {
    return Vi.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: g
    }), document.addEventListener("wheel", p, Hi), document.addEventListener("touchmove", p, Hi), document.addEventListener("touchstart", m, Hi), function() {
      Vi = Vi.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", p, Hi), document.removeEventListener("touchmove", p, Hi), document.removeEventListener("touchstart", m, Hi);
    };
  }, []);
  var w = e.removeScrollBar, b = e.inert;
  return x.createElement(
    x.Fragment,
    null,
    b ? x.createElement(a, { styles: iD(s) }) : null,
    w ? x.createElement(qT, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function lD(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const cD = OT(w2, aD);
var Ha = x.forwardRef(function(e, t) {
  return x.createElement(ju, Jn({}, e, { ref: t, sideCar: cD }));
});
Ha.classNames = ju.classNames;
var uD = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Bi = /* @__PURE__ */ new WeakMap(), Sc = /* @__PURE__ */ new WeakMap(), Cc = {}, wp = 0, C2 = function(e) {
  return e && (e.host || C2(e.parentNode));
}, dD = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = C2(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, fD = function(e, t, r, i) {
  var s = dD(t, Array.isArray(e) ? e : [e]);
  Cc[r] || (Cc[r] = /* @__PURE__ */ new WeakMap());
  var a = Cc[r], c = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(h) {
    !h || u.has(h) || (u.add(h), f(h.parentNode));
  };
  s.forEach(f);
  var m = function(h) {
    !h || p.has(h) || Array.prototype.forEach.call(h.children, function(g) {
      if (u.has(g))
        m(g);
      else
        try {
          var w = g.getAttribute(i), b = w !== null && w !== "false", _ = (Bi.get(g) || 0) + 1, S = (a.get(g) || 0) + 1;
          Bi.set(g, _), a.set(g, S), c.push(g), _ === 1 && b && Sc.set(g, !0), S === 1 && g.setAttribute(r, "true"), b || g.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", g, C);
        }
    });
  };
  return m(t), u.clear(), wp++, function() {
    c.forEach(function(h) {
      var g = Bi.get(h) - 1, w = a.get(h) - 1;
      Bi.set(h, g), a.set(h, w), g || (Sc.has(h) || h.removeAttribute(i), Sc.delete(h)), w || h.removeAttribute(r);
    }), wp--, wp || (Bi = /* @__PURE__ */ new WeakMap(), Bi = /* @__PURE__ */ new WeakMap(), Sc = /* @__PURE__ */ new WeakMap(), Cc = {});
  };
}, Tu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = uD(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), fD(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, pD = Object.defineProperty, dn = (e, t) => pD(e, "name", { value: t, configurable: !0 }), im = "Dialog", [E2, CL] = /* @__PURE__ */ _n(im), [hD, ar] = E2(im), N2 = /* @__PURE__ */ dn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = x.useRef(null), p = x.useRef(null), { nodes: f, registry: m } = Ru(), [h, g] = Mr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: im
  }), [w, b] = x.useState(0), [_, S] = x.useState(0);
  return /* @__PURE__ */ v.jsx(
    hD,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: w > 0,
      descriptionPresent: _ > 0,
      setTitleCount: b,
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
}, "Dialog"), M2 = "DialogPortal", [mD, P2] = E2(M2, {
  forceMount: void 0
}), R2 = /* @__PURE__ */ dn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = ar(M2, t);
  return /* @__PURE__ */ v.jsx(mD, { scope: t, forceMount: r, children: x.Children.map(i, (c) => /* @__PURE__ */ v.jsx(sr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Fa, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), ah = "DialogOverlay", I2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dn(function(t, r) {
    const i = P2(ah, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ar(ah, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ v.jsx(sr, { present: s || c.open, children: /* @__PURE__ */ v.jsx(yD, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), gD = /* @__PURE__ */ Fn("DialogOverlay.RemoveScroll"), yD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ar(ah, i), c = o2(), u = Le(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ v.jsx(
        Ha,
        {
          as: gD,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ v.jsx(
            $e.div,
            {
              "data-state": sm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ca = "DialogContent", j2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dn(function(t, r) {
    const i = P2(Ca, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ar(Ca, t.__scopeDialog);
    return /* @__PURE__ */ v.jsx(sr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(vD, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(xD, { ...a, ref: r }) });
  }, "DialogContent")
), vD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dn(function(t, r) {
    const i = ar(Ca, t.__scopeDialog), s = x.useRef(null), a = Le(r, i.contentRef, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return Tu(c);
    }, []), /* @__PURE__ */ v.jsx(
      T2,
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
), xD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dn(function(t, r) {
    const i = ar(Ca, t.__scopeDialog), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      T2,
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
), T2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, m = ar(Ca, i);
    return ms(), /* @__PURE__ */ v.jsx(Pu, { registry: m.branchRegistry, children: /* @__PURE__ */ v.jsx(
      Mu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          $a,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? D2(u, m.descriptionId) : u,
            "data-state": sm(m.open),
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
), wD = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ar("DialogTitle", i), { setTitleCount: c } = a;
    return ut(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx($e.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), bD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ar("DialogDescription", i), { setDescriptionCount: c } = a;
    return ut(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx($e.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), kD = "DialogClose", _D = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ar(kD, i);
    return /* @__PURE__ */ v.jsx(
      $e.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Me(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function D2(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
dn(D2, "concatAriaDescribedby");
function sm(e) {
  return e ? "open" : "closed";
}
dn(sm, "getState");
var SD = Object.defineProperty, wt = (e, t) => SD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Du(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ _n(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ wt((_) => {
    const { scope: S, children: C } = _, M = x.useRef(null), E = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ v.jsx(s, { scope: S, itemMap: E, collectionRef: M, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ Fn(u), f = x.forwardRef(
    (_, S) => {
      const { scope: C, children: M } = _, E = a(u, C), N = Le(S, E.collectionRef);
      return /* @__PURE__ */ v.jsx(p, { ref: N, children: M });
    }
  );
  f.displayName = u;
  const m = e + "CollectionItemSlot", h = "data-radix-collection-item", g = /* @__PURE__ */ Fn(m), w = x.forwardRef(
    (_, S) => {
      const { scope: C, children: M, ...E } = _, N = x.useRef(null), D = Le(S, N), R = a(m, C);
      return x.useEffect(() => (R.itemMap.set(N, { ref: N, ...E }), () => void R.itemMap.delete(N))), /* @__PURE__ */ v.jsx(g, { [h]: "", ref: D, children: M });
    }
  );
  w.displayName = m;
  function b(_) {
    const S = a(e + "CollectionConsumer", _);
    return x.useCallback(() => {
      const M = S.collectionRef.current;
      if (!M) return [];
      const E = Array.from(M.querySelectorAll(`[${h}]`));
      return Array.from(S.itemMap.values()).sort(
        (R, A) => E.indexOf(R.ref.current) - E.indexOf(A.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return wt(b, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: w },
    b,
    i
  ];
}
wt(Du, "createCollection");
var Kv = /* @__PURE__ */ new WeakMap(), ct, an, Ec = (an = class extends Map {
  constructor(r) {
    super(r);
    cy(this, ct);
    Wf(this, ct, [...super.keys()]), Kv.set(this, !0);
  }
  set(r, i) {
    return Kv.get(this) && !this.has(r) && jt(this, ct).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = am(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
    if (a ? jt(this, ct).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = jt(this, ct).filter((h) => h !== i);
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
    const a = new an(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = jt(this, ct).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = jt(this, ct).indexOf(r);
    if (a === -1)
      return this;
    const c = jt(this, ct).indexOf(i), u = c !== -1 && c < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = jt(this, ct).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = jt(this, ct).indexOf(r);
    if (a === -1)
      return this;
    const c = jt(this, ct).indexOf(i), u = c !== -1 && c <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Wf(this, ct, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && jt(this, ct).splice(jt(this, ct).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = Fc(jt(this, ct), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = Fc(jt(this, ct), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return jt(this, ct).indexOf(r);
  }
  keyAt(r) {
    return Fc(jt(this, ct), r);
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
    return new an(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new an(s);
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
    return new an(i);
  }
  toReversed() {
    const r = new an();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new an(i);
  }
  slice(r, i) {
    const s = new an();
    for (const a of jt(this, ct).slice(r, i))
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
}, ct = new WeakMap(), wt(an, "OrderedDict"), an);
function Fc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = A2(e, t);
  return r === -1 ? void 0 : e[r];
}
wt(Fc, "at");
function A2(e, t) {
  const r = e.length, i = am(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
wt(A2, "toSafeIndex");
function am(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
wt(am, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function CD(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ _n(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ wt(({ state: R, ...A }) => R ? /* @__PURE__ */ v.jsx(m, { ...A, state: R }) : /* @__PURE__ */ v.jsx(f, { ...A }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ wt((R) => {
    const A = M();
    return /* @__PURE__ */ v.jsx(m, { ...R, state: A });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ wt((R) => {
    const { scope: A, children: O, state: B } = R, Q = x.useRef(null), [G, q] = x.useState(
      null
    ), U = Le(Q, q), [I, W] = B, $ = x.useRef(
      new Ec()
    ), H = x.useCallback(() => {
      const L = $.current;
      return L2(L) || L.sort(Hc), L;
    }, []);
    return x.useEffect(() => {
      if (!G)
        return;
      const L = $2(() => {
        W((F) => {
          const T = F.toSorted(Hc);
          return T.some(([z], ee) => F.keyAt(ee) !== z) ? T : F;
        });
      });
      return L.observe(G, {
        childList: !0,
        subtree: !0
      }), () => {
        L.disconnect();
      };
    }, [G, W]), /* @__PURE__ */ v.jsx(
      s,
      {
        scope: A,
        collectionElementRef: U,
        collectionElementRefObject: Q,
        getCollection: H,
        setCollection: W,
        registryRef: $,
        children: /* @__PURE__ */ v.jsx(
          c,
          {
            scope: A,
            collectionElement: G,
            collection: I,
            children: O
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const h = e + "CollectionSlot", g = /* @__PURE__ */ Fn(h), w = x.forwardRef(
    (R, A) => {
      const { scope: O, children: B } = R, Q = a(h, O), G = Le(A, Q.collectionElementRef);
      return /* @__PURE__ */ v.jsx(g, { ref: G, children: B });
    }
  );
  w.displayName = h;
  const b = e + "CollectionItemSlot", _ = "data-radix-collection-item", S = /* @__PURE__ */ Fn(b), C = x.forwardRef(
    (R, A) => {
      const { scope: O, children: B, ...Q } = R, G = x.useRef(null), q = a(b, O), { setCollection: U, registryRef: I } = q, W = x.useRef(Q);
      z2(W.current, Q) || (W.current = Q);
      const $ = W.current, H = x.useCallback(
        (T) => {
          const j = I.current;
          T ? j.set(T, {
            ...W.current,
            element: T
          }) : G.current && j.delete(G.current);
        },
        [I]
      ), L = Le(A, H, G);
      ut(() => {
        const T = G.current, j = I.current;
        T && j.has(T) && j.set(T, { ...$, element: T });
      }, [$, I]);
      const F = x.useRef(null);
      return x.useEffect(() => {
        const T = G.current, j = F.current;
        ((j == null ? void 0 : j.element) ?? null) === T && (!T || (j == null ? void 0 : j.itemData) === $) || (F.current = T ? { element: T, itemData: $ } : null, U((z) => {
          const ee = new Ec(z);
          return j && j.element !== T && ee.delete(j.element), T && ee.set(T, { ...$, element: T }), ee.sort(Hc);
        }));
      }), x.useEffect(() => () => {
        const T = F.current;
        F.current = null, T && U((j) => {
          if (!j.has(T.element))
            return j;
          const z = new Ec(j);
          return z.delete(T.element), z;
        });
      }, [U]), /* @__PURE__ */ v.jsx(S, { [_]: "", ref: L, children: B });
    }
  );
  C.displayName = b;
  function M() {
    return x.useState(new Ec());
  }
  wt(M, "useInitCollection");
  function E(R) {
    const { collection: A } = u(e + "CollectionConsumer", R);
    return A;
  }
  wt(E, "useCollection");
  function N(R) {
    const { getCollection: A } = a(e + "CollectionConsumer", R);
    return A;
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
wt(CD, "createCollection");
function z2(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
wt(z2, "shallowEqual");
function O2(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
wt(O2, "isElementPreceding");
function L2(e) {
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
wt(L2, "isInDocumentOrder");
function Hc(e, t) {
  return !e[1].element || !t[1].element ? 0 : O2(e[1].element, t[1].element) ? -1 : 1;
}
wt(Hc, "sortByDocumentPosition");
function $2(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
wt($2, "getChildListObserver");
var ED = Object.defineProperty, ND = (e, t) => ED(e, "name", { value: t, configurable: !0 }), MD = {
  LTR: "ltr"
}, PD = x.createContext(void 0);
function Au(e) {
  const t = x.useContext(PD);
  return e || t || MD.LTR;
}
ND(Au, "useDirection");
const RD = ["top", "right", "bottom", "left"], ao = Math.min, Cr = Math.max, su = Math.round, Nc = Math.floor, Er = (e) => ({
  x: e,
  y: e
}), ID = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function F2(e, t, r) {
  return Cr(e, ao(t, r));
}
function Rr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function lo(e) {
  return e.split("-")[0];
}
function gs(e) {
  return e.split("-")[1];
}
function lm(e) {
  return e === "x" ? "y" : "x";
}
function cm(e) {
  return e === "y" ? "height" : "width";
}
function er(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function um(e) {
  return lm(er(e));
}
function jD(e, t, r) {
  r === void 0 && (r = !1);
  const i = gs(e), s = um(e), a = cm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = au(c)), [c, au(c)];
}
function TD(e) {
  const t = au(e);
  return [lh(e), t, lh(t)];
}
function lh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const qv = ["left", "right"], Qv = ["right", "left"], DD = ["top", "bottom"], AD = ["bottom", "top"];
function zD(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? Qv : qv : t ? qv : Qv;
    case "left":
    case "right":
      return t ? DD : AD;
    default:
      return [];
  }
}
function OD(e, t, r, i) {
  const s = gs(e);
  let a = zD(lo(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(lh)))), a;
}
function au(e) {
  const t = lo(e);
  return ID[t] + e.slice(t.length);
}
function LD(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function H2(e) {
  return typeof e != "number" ? LD(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function lu(e) {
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
function Zv(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = er(t), c = um(t), u = cm(c), p = lo(t), f = a === "y", m = i.x + i.width / 2 - s.width / 2, h = i.y + i.height / 2 - s.height / 2, g = i[u] / 2 - s[u] / 2;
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
  const b = gs(t);
  return b && (w[c] += g * (b === "end" ? 1 : -1) * (r && f ? -1 : 1)), w;
}
async function $D(e, t) {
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
  } = Rr(t, e), b = H2(w), S = u[g ? h === "floating" ? "reference" : "floating" : h], C = lu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(S))) == null || r ? S : S.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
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
  }, D = lu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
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
const FD = 50, HD = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: $D
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: h
  } = Zv(f, i, p), g = i, w = 0;
  const b = {};
  for (let _ = 0; _ < a.length; _++) {
    const S = a[_];
    if (!S)
      continue;
    const {
      name: C,
      fn: M
    } = S, {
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
      middlewareData: b,
      rects: f,
      platform: u,
      elements: {
        reference: e,
        floating: t
      }
    });
    m = E ?? m, h = N ?? h, b[C] = {
      ...b[C],
      ...D
    }, R && w < FD && (w++, typeof R == "object" && (R.placement && (g = R.placement), R.rects && (f = R.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : R.rects), {
      x: m,
      y: h
    } = Zv(f, g, p)), _ = -1);
  }
  return {
    x: m,
    y: h,
    placement: g,
    strategy: s,
    middlewareData: b
  };
}, VD = (e) => ({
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
    } = Rr(e, t) || {};
    if (f == null)
      return {};
    const h = H2(m), g = {
      x: r,
      y: i
    }, w = um(s), b = cm(w), _ = await c.getDimensions(f), S = w === "y", C = S ? "top" : "left", M = S ? "bottom" : "right", E = S ? "clientHeight" : "clientWidth", N = a.reference[b] + a.reference[w] - g[w] - a.floating[b], D = g[w] - a.reference[w], R = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let A = R ? R[E] : 0;
    (!A || !await (c.isElement == null ? void 0 : c.isElement(R))) && (A = u.floating[E] || a.floating[b]);
    const O = N / 2 - D / 2, B = A / 2 - _[b] / 2 - 1, Q = ao(h[C], B), G = ao(h[M], B), q = A - _[b] - G, U = A / 2 - _[b] / 2 + O, I = F2(Q, U, q), W = !p.arrow && gs(s) != null && U !== I && a.reference[b] / 2 - (U < Q ? Q : G) - _[b] / 2 < 0, $ = W ? U < Q ? U - Q : U - q : 0;
    return {
      [w]: g[w] + $,
      data: {
        [w]: I,
        centerOffset: U - I - $,
        ...W && {
          alignmentOffset: $
        }
      },
      reset: W
    };
  }
}), BD = function(e) {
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
        fallbackAxisSideDirection: b = "none",
        flipAlignment: _ = !0,
        ...S
      } = Rr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = lo(s), M = er(u), E = lo(u) === u, N = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = g || (E || !_ ? [au(u)] : TD(u)), R = b !== "none";
      !g && R && D.push(...OD(u, _, b, N));
      const A = [u, ...D], O = await p.detectOverflow(t, S), B = [];
      let Q = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && B.push(O[C]), h) {
        const I = jD(s, c, N);
        B.push(O[I[0]], O[I[1]]);
      }
      if (Q = [...Q, {
        placement: s,
        overflows: B
      }], !B.every((I) => I <= 0)) {
        var G, q;
        const I = (((G = a.flip) == null ? void 0 : G.index) || 0) + 1, W = A[I];
        if (W && (!(h === "alignment" ? M !== er(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        Q.every((L) => er(L.placement) === M ? L.overflows[0] > 0 : !0)))
          return {
            data: {
              index: I,
              overflows: Q
            },
            reset: {
              placement: W
            }
          };
        let $ = (q = Q.filter((H) => H.overflows[0] <= 0).sort((H, L) => H.overflows[1] - L.overflows[1])[0]) == null ? void 0 : q.placement;
        if (!$)
          switch (w) {
            case "bestFit": {
              var U;
              const H = (U = Q.filter((L) => {
                if (R) {
                  const F = er(L.placement);
                  return F === M || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  F === "y";
                }
                return !0;
              }).map((L) => [L.placement, L.overflows.filter((F) => F > 0).reduce((F, T) => F + T, 0)]).sort((L, F) => L[1] - F[1])[0]) == null ? void 0 : U[0];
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
function Jv(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function ex(e) {
  return RD.some((t) => e[t] >= 0);
}
const WD = function(e) {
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
      } = Rr(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = Jv(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: ex(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = Jv(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: ex(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, V2 = /* @__PURE__ */ new Set(["left", "top"]);
async function UD(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = lo(r), u = gs(r), p = er(r) === "y", f = V2.has(c) ? -1 : 1, m = a && p ? -1 : 1, h = Rr(t, e);
  let {
    mainAxis: g,
    crossAxis: w,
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
  return u && typeof b == "number" && (w = u === "end" ? b * -1 : b), p ? {
    x: w * m,
    y: g * f
  } : {
    x: g * f,
    y: w * m
  };
}
const YD = function(e) {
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
      } = t, p = await UD(t, e);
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
}, GD = function(e) {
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
      } = Rr(e, t), m = {
        x: r,
        y: i
      }, h = await a.detectOverflow(t, f), g = er(s), w = lm(g);
      let b = m[w], _ = m[g];
      const S = (M, E) => F2(E + h[M === "y" ? "top" : "left"], E, E - h[M === "y" ? "bottom" : "right"]);
      c && (b = S(w, b)), u && (_ = S(g, _));
      const C = p.fn({
        ...t,
        [w]: b,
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
}, XD = function(e) {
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
      } = Rr(e, t), g = {
        x: s,
        y: a
      }, w = er(c), b = lm(w);
      let _ = g[b], S = g[w];
      const C = Rr(f, t), M = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const D = b === "y" ? "height" : "width", R = u.reference[b] - u.floating[D] + M.mainAxis, A = u.reference[b] + u.reference[D] - M.mainAxis;
        _ < R ? _ = R : _ > A && (_ = A);
      }
      if (h) {
        var E, N;
        const D = b === "y" ? "width" : "height", R = V2.has(lo(c)), A = u.reference[w] - u.floating[D] + (R && ((E = p.offset) == null ? void 0 : E[w]) || 0) + (R ? 0 : M.crossAxis), O = u.reference[w] + u.reference[D] + (R ? 0 : ((N = p.offset) == null ? void 0 : N[w]) || 0) - (R ? M.crossAxis : 0);
        S < A ? S = A : S > O && (S = O);
      }
      return {
        [b]: _,
        [w]: S
      };
    }
  };
}, KD = function(e) {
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
      } = Rr(e, t), p = await s.detectOverflow(t, u), f = lo(r), m = gs(r), h = er(r) === "y", {
        width: g,
        height: w
      } = i.floating;
      let b, _;
      f === "top" || f === "bottom" ? (b = f, _ = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = f, b = m === "end" ? "top" : "bottom");
      const S = w - p.top - p.bottom, C = g - p.left - p.right, M = ao(w - p[b], S), E = ao(g - p[_], C), N = t.middlewareData.shift, D = !N;
      let R = M, A = E;
      N != null && N.enabled.x && (A = C), N != null && N.enabled.y && (R = S), D && !m && (h ? A = g - 2 * Cr(p.left, p.right) : R = w - 2 * Cr(p.top, p.bottom)), await c({
        ...t,
        availableWidth: A,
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
function zu() {
  return typeof window < "u";
}
function ys(e) {
  return B2(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Qt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Tr(e) {
  var t;
  return (t = (B2(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function B2(e) {
  return zu() ? e instanceof Node || e instanceof Qt(e).Node : !1;
}
function rr(e) {
  return zu() ? e instanceof Element || e instanceof Qt(e).Element : !1;
}
function ho(e) {
  return zu() ? e instanceof HTMLElement || e instanceof Qt(e).HTMLElement : !1;
}
function tx(e) {
  return !zu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Qt(e).ShadowRoot;
}
function Ou(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = or(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function qD(e) {
  return /^(table|td|th)$/.test(ys(e));
}
function Lu(e) {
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
const QD = /transform|translate|scale|rotate|perspective|filter/, ZD = /paint|layout|strict|content/, zo = (e) => !!e && e !== "none";
let bp;
function dm(e) {
  const t = rr(e) ? or(e) : e;
  return zo(t.transform) || zo(t.translate) || zo(t.scale) || zo(t.rotate) || zo(t.perspective) || !fm() && (zo(t.backdropFilter) || zo(t.filter)) || QD.test(t.willChange || "") || ZD.test(t.contain || "");
}
function JD(e) {
  let t = Zo(e);
  for (; ho(t) && !Ea(t); ) {
    if (dm(t))
      return t;
    if (Lu(t))
      return null;
    t = Zo(t);
  }
  return null;
}
function fm() {
  return bp == null && (bp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), bp;
}
function Ea(e) {
  return /^(html|body|#document)$/.test(ys(e));
}
function or(e) {
  return Qt(e).getComputedStyle(e);
}
function $u(e) {
  return rr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Zo(e) {
  if (ys(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    tx(e) && e.host || // Fallback.
    Tr(e)
  );
  return tx(t) ? t.host : t;
}
function W2(e) {
  const t = Zo(e);
  return Ea(t) ? (e.ownerDocument || e).body : ho(t) && Ou(t) ? t : W2(t);
}
function Na(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = W2(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = Qt(s);
  if (a) {
    const u = ch(c);
    return t.concat(c, c.visualViewport || [], Ou(s) ? s : [], u && r ? Na(u) : []);
  } else
    return t.concat(s, Na(s, [], r));
}
function ch(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function U2(e) {
  const t = or(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = ho(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = su(r) !== a || su(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function pm(e) {
  return rr(e) ? e : e.contextElement;
}
function es(e) {
  const t = pm(e);
  if (!ho(t))
    return Er(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = U2(t);
  let c = (a ? su(r.width) : r.width) / i, u = (a ? su(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const eA = /* @__PURE__ */ Er(0);
function Y2(e) {
  const t = Qt(e);
  return !fm() || !t.visualViewport ? eA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function tA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Qt(e);
}
function Jo(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = pm(e);
  let c = Er(1);
  t && (i ? rr(i) && (c = es(i)) : c = es(e));
  const u = tA(a, r, i) ? Y2(a) : Er(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, m = s.width / c.x, h = s.height / c.y;
  if (a && i) {
    const g = Qt(a), w = rr(i) ? Qt(i) : i;
    let b = g, _ = ch(b);
    for (; _ && w !== b; ) {
      const S = es(_), C = _.getBoundingClientRect(), M = or(_), E = C.left + (_.clientLeft + parseFloat(M.paddingLeft)) * S.x, N = C.top + (_.clientTop + parseFloat(M.paddingTop)) * S.y;
      p *= S.x, f *= S.y, m *= S.x, h *= S.y, p += E, f += N, b = Qt(_), _ = ch(b);
    }
  }
  return lu({
    width: m,
    height: h,
    x: p,
    y: f
  });
}
function Fu(e, t) {
  const r = $u(e).scrollLeft;
  return t ? t.left + r : Jo(Tr(e)).left + r;
}
function G2(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Fu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function nA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Tr(i), u = t ? Lu(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = Er(1);
  const m = Er(0), h = ho(i);
  if ((h || !a) && ((ys(i) !== "body" || Ou(c)) && (p = $u(i)), h)) {
    const w = Jo(i);
    f = es(i), m.x = w.x + i.clientLeft, m.y = w.y + i.clientTop;
  }
  const g = c && !h && !a ? G2(c, p) : Er(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + m.x + g.x,
    y: r.y * f.y - p.scrollTop * f.y + m.y + g.y
  };
}
function rA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function oA(e) {
  const t = $u(e), r = e.ownerDocument.body, i = Cr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Cr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Fu(e);
  const c = -t.scrollTop;
  return or(r).direction === "rtl" && (a += Cr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const iA = 25;
function sA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = Qt(e), a = Tr(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, m = 0;
  if (c) {
    const g = !fm() || t === "fixed";
    i ? g || (f = -c.offsetLeft, m = -c.offsetTop) : (u = c.width, p = c.height, g && (f = c.offsetLeft, m = c.offsetTop));
  }
  if (Fu(a) <= 0) {
    const g = a.ownerDocument, w = g.body, b = getComputedStyle(w), _ = g.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, S = Math.abs(a.clientWidth - w.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? S / 2 : S;
    C <= iA && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: m
  };
}
function aA(e, t) {
  const r = Jo(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = es(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function nx(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = sA(e, r, t);
  else if (t === "document")
    i = oA(Tr(e));
  else if (rr(t))
    i = aA(t, r);
  else {
    const s = Y2(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return lu(i);
}
function lA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = Na(e, [], !1).filter((u) => rr(u) && ys(u) !== "body"), s = null;
  const a = or(e).position === "fixed";
  let c = a ? Zo(e) : e;
  for (; rr(c) && !Ea(c); ) {
    const u = or(c), p = dm(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((h) => h !== c) : s = u, c = Zo(c);
  }
  return t.set(e, i), i;
}
function cA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? Lu(t) ? [] : lA(t, this._c) : [].concat(r), i], u = nx(t, c[0], s);
  let p = u.top, f = u.right, m = u.bottom, h = u.left;
  for (let g = 1; g < c.length; g++) {
    const w = nx(t, c[g], s);
    p = Cr(w.top, p), f = ao(w.right, f), m = ao(w.bottom, m), h = Cr(w.left, h);
  }
  return {
    width: f - h,
    height: m - p,
    x: h,
    y: p
  };
}
function uA(e) {
  const {
    width: t,
    height: r
  } = U2(e);
  return {
    width: t,
    height: r
  };
}
function dA(e, t, r) {
  const i = ho(t), s = Tr(t), a = r === "fixed", c = Jo(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Er(0);
  if ((i || !a) && ((ys(t) !== "body" || Ou(s)) && (u = $u(t)), i)) {
    const g = Jo(t, !0, a, t);
    p.x = g.x + t.clientLeft, p.y = g.y + t.clientTop;
  }
  !i && s && (p.x = Fu(s));
  const f = s && !i && !a ? G2(s, u) : Er(0), m = c.left + u.scrollLeft - p.x - f.x, h = c.top + u.scrollTop - p.y - f.y;
  return {
    x: m,
    y: h,
    width: c.width,
    height: c.height
  };
}
function kp(e) {
  return or(e).position === "static";
}
function rx(e, t) {
  if (!ho(e) || or(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Tr(e) === r && (r = r.ownerDocument.body), r;
}
function X2(e, t) {
  const r = Qt(e);
  if (Lu(e))
    return r;
  if (!ho(e)) {
    let s = Zo(e);
    for (; s && !Ea(s); ) {
      if (rr(s) && !kp(s))
        return s;
      s = Zo(s);
    }
    return r;
  }
  let i = rx(e, t);
  for (; i && qD(i) && kp(i); )
    i = rx(i, t);
  return i && Ea(i) && kp(i) && !dm(i) ? r : i || JD(e) || r;
}
const fA = async function(e) {
  const t = this.getOffsetParent || X2, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: dA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function pA(e) {
  return or(e).direction === "rtl";
}
const hA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nA,
  getDocumentElement: Tr,
  getClippingRect: cA,
  getOffsetParent: X2,
  getElementRects: fA,
  getClientRects: rA,
  getDimensions: uA,
  getScale: es,
  isElement: rr,
  isRTL: pA
};
function K2(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function mA(e, t, r) {
  let i = null, s;
  const a = Tr(e);
  function c() {
    var m;
    clearTimeout(s), (m = i) == null || m.disconnect(), i = null;
  }
  function u(m, h) {
    m === void 0 && (m = !1), h === void 0 && (h = 1), c();
    const g = e.getBoundingClientRect(), {
      left: w,
      top: b,
      width: _,
      height: S
    } = g;
    if (m || t(), !_ || !S)
      return;
    const C = Nc(b), M = Nc(a.clientWidth - (w + _)), E = Nc(a.clientHeight - (b + S)), N = Nc(w), R = {
      rootMargin: -C + "px " + -M + "px " + -E + "px " + -N + "px",
      threshold: Cr(0, ao(1, h)) || 1
    };
    let A = !0;
    function O(B) {
      const Q = B[0].intersectionRatio;
      if (!K2(g, e.getBoundingClientRect()))
        return u();
      if (Q !== h) {
        if (!A)
          return u();
        Q ? u(!1, Q) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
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
  const p = Qt(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function gA(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = pm(e), m = s || a ? [...f ? Na(f) : [], ...t ? Na(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const h = f && u ? mA(f, r, a) : null;
  let g = -1, w = null;
  c && (w = new ResizeObserver((C) => {
    let [M] = C;
    M && M.target === f && w && t && (w.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
      var E;
      (E = w) == null || E.observe(t);
    })), r();
  }), f && !p && w.observe(f), t && w.observe(t));
  let b, _ = p ? Jo(e) : null;
  p && S();
  function S() {
    const C = Jo(e);
    _ && !K2(_, C) && r(), _ = C, b = requestAnimationFrame(S);
  }
  return r(), () => {
    var C;
    m.forEach((M) => {
      s && M.removeEventListener("scroll", r), a && M.removeEventListener("resize", r);
    }), h == null || h(), (C = w) == null || C.disconnect(), w = null, p && cancelAnimationFrame(b);
  };
}
const yA = YD, vA = GD, xA = BD, wA = KD, bA = WD, ox = VD, kA = XD, _A = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...hA,
    ...s.platform,
    _c: i
  };
  return HD(e, t, {
    ...s,
    platform: a
  });
};
var SA = typeof document < "u", CA = function() {
}, Vc = SA ? x.useLayoutEffect : CA;
function cu(e, t) {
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
        if (!cu(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !cu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function q2(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ix(e, t) {
  const r = q2(e);
  return Math.round(t * r) / r;
}
function _p(e) {
  const t = x.useRef(e);
  return Vc(() => {
    t.current = e;
  }), t;
}
function EA(e) {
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
  cu(g, i) || w(i);
  const [b, _] = x.useState(null), [S, C] = x.useState(null), M = x.useCallback((L) => {
    L !== R.current && (R.current = L, _(L));
  }, []), E = x.useCallback((L) => {
    L !== A.current && (A.current = L, C(L));
  }, []), N = a || b, D = c || S, R = x.useRef(null), A = x.useRef(null), O = x.useRef(m), B = p != null, Q = _p(p), G = _p(s), q = _p(f), U = x.useCallback(() => {
    if (!R.current || !A.current)
      return;
    const L = {
      placement: t,
      strategy: r,
      middleware: g
    };
    G.current && (L.platform = G.current), _A(R.current, A.current, L).then((F) => {
      const T = {
        ...F,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: q.current !== !1
      };
      I.current && !cu(O.current, T) && (O.current = T, Oa.flushSync(() => {
        h(T);
      }));
    });
  }, [g, t, r, G, q]);
  Vc(() => {
    f === !1 && O.current.isPositioned && (O.current.isPositioned = !1, h((L) => ({
      ...L,
      isPositioned: !1
    })));
  }, [f]);
  const I = x.useRef(!1);
  Vc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), Vc(() => {
    if (N && (R.current = N), D && (A.current = D), N && D) {
      if (Q.current)
        return Q.current(N, D, U);
      U();
    }
  }, [N, D, U, Q, B]);
  const W = x.useMemo(() => ({
    reference: R,
    floating: A,
    setReference: M,
    setFloating: E
  }), [M, E]), $ = x.useMemo(() => ({
    reference: N,
    floating: D
  }), [N, D]), H = x.useMemo(() => {
    const L = {
      position: r,
      left: 0,
      top: 0
    };
    if (!$.floating)
      return L;
    const F = ix($.floating, m.x), T = ix($.floating, m.y);
    return u ? {
      ...L,
      transform: "translate(" + F + "px, " + T + "px)",
      ...q2($.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: F,
      top: T
    };
  }, [r, u, $.floating, m.x, m.y]);
  return x.useMemo(() => ({
    ...m,
    update: U,
    refs: W,
    elements: $,
    floatingStyles: H
  }), [m, U, W, $, H]);
}
const NA = (e) => {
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
      return i && t(i) ? i.current != null ? ox({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? ox({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, MA = (e, t) => {
  const r = yA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, PA = (e, t) => {
  const r = vA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, RA = (e, t) => ({
  fn: kA(e).fn,
  options: [e, t]
}), IA = (e, t) => {
  const r = xA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, jA = (e, t) => {
  const r = wA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, TA = (e, t) => {
  const r = bA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, DA = (e, t) => {
  const r = NA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var AA = Object.defineProperty, zA = (e, t) => AA(e, "name", { value: t, configurable: !0 });
function hm(e) {
  const [t, r] = x.useState(void 0);
  return ut(() => {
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
zA(hm, "useSize");
var OA = Object.defineProperty, io = (e, t) => OA(e, "name", { value: t, configurable: !0 }), sx = {
  Partial: "partial"
}, ax = {
  Optimized: "optimized",
  Always: "always"
}, Q2 = "Popper", [Z2, mo] = /* @__PURE__ */ _n(Q2), [LA, J2] = Z2(Q2), Hu = /* @__PURE__ */ io((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = x.useState(null), [a, c] = x.useState(void 0);
  return /* @__PURE__ */ v.jsx(
    LA,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), $A = "PopperAnchor", Vu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ io(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = J2($A, i), u = x.useRef(null), p = c.onAnchorChange, f = x.useCallback(
      (_) => {
        u.current = _, _ && p(_);
      },
      [p]
    ), m = Le(r, f), h = x.useRef(null);
    x.useEffect(() => {
      if (!s)
        return;
      const _ = h.current;
      h.current = s.current, _ !== h.current && p(h.current);
    });
    const g = c.placementState && Wu(c.placementState), w = g == null ? void 0 : g[0], b = g == null ? void 0 : g[1];
    return s ? null : /* @__PURE__ */ v.jsx(
      $e.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": b,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), e_ = "PopperContent", [FA, EL] = Z2(e_), Bu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ io(function(t, r) {
    var oe, ae, ge, me, ce, fe, xe;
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
      sticky: g = sx.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: b = ax.Optimized,
      onPlaced: _,
      ...S
    } = t, C = J2(e_, i), [M, E] = x.useState(null), N = Le(r, E), [D, R] = x.useState(null), A = hm(D), O = (A == null ? void 0 : A.width) ?? 0, B = (A == null ? void 0 : A.height) ?? 0, Q = s + (c !== "center" ? "-" + c : ""), G = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, q = Array.isArray(m) ? m : [m], U = q.length > 0, I = {
      padding: G,
      boundary: q.filter(t_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: U
    }, { refs: W, floatingStyles: $, placement: H, isPositioned: L, middlewareData: F } = EA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: Q,
      whileElementsMounted: /* @__PURE__ */ io((...Te) => gA(...Te, {
        animationFrame: b === ax.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        MA({ mainAxis: a + B, alignmentAxis: u }),
        f && PA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...g === sx.Partial ? { limiter: RA() } : {},
          ...I
        }),
        f && IA({ ...I }),
        jA({
          ...I,
          apply: /* @__PURE__ */ io(({ elements: Te, rects: Re, availableWidth: tt, availableHeight: _t }) => {
            const { width: dt, height: st } = Re.reference, Tt = Te.floating.style;
            Tt.setProperty("--radix-popper-available-width", `${tt}px`), Tt.setProperty("--radix-popper-available-height", `${_t}px`), Tt.setProperty("--radix-popper-anchor-width", `${dt}px`), Tt.setProperty("--radix-popper-anchor-height", `${st}px`);
          }, "apply")
        }),
        D && DA({ element: D, padding: p }),
        HA({ arrowWidth: O, arrowHeight: B }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        TA(
          U ? { strategy: "referenceHidden", ...I } : {
            strategy: "referenceHidden",
            padding: I.padding,
            altBoundary: I.altBoundary
          }
        )
      ]
    }), T = C.setPlacementState;
    ut(() => (T(H), () => {
      T(void 0);
    }), [H, T]);
    const [j, z] = Wu(H), ee = kn(_);
    ut(() => {
      L && (ee == null || ee());
    }, [L, ee]);
    const re = (oe = F.arrow) == null ? void 0 : oe.x, J = (ae = F.arrow) == null ? void 0 : ae.y, Z = ((ge = F.arrow) == null ? void 0 : ge.centerOffset) !== 0, [se, K] = x.useState();
    return ut(() => {
      M && K(window.getComputedStyle(M).zIndex);
    }, [M]), /* @__PURE__ */ v.jsx(
      "div",
      {
        ref: W.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...$,
          transform: L ? $.transform : "translate(0, -200%)",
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
        children: /* @__PURE__ */ v.jsx(
          FA,
          {
            scope: i,
            placedSide: j,
            placedAlign: z,
            onArrowChange: R,
            arrowX: re,
            arrowY: J,
            shouldHideArrow: Z,
            children: /* @__PURE__ */ v.jsx(
              $e.div,
              {
                "data-side": j,
                "data-align": z,
                ...S,
                ref: N,
                style: {
                  ...S.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: L ? (xe = S.style) == null ? void 0 : xe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function t_(e) {
  return e !== null;
}
io(t_, "isNotNull");
var HA = /* @__PURE__ */ io((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var S, C, M;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((S = s.arrow) == null ? void 0 : S.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, m] = Wu(r), h = { start: "0%", center: "50%", end: "100%" }[m], g = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, w = (((M = s.arrow) == null ? void 0 : M.y) ?? 0) + p / 2;
    let b = "", _ = "";
    return f === "bottom" ? (b = c ? h : `${g}px`, _ = `${-p}px`) : f === "top" ? (b = c ? h : `${g}px`, _ = `${i.floating.height + p}px`) : f === "right" ? (b = `${-p}px`, _ = c ? h : `${w}px`) : f === "left" && (b = `${i.floating.width + p}px`, _ = c ? h : `${w}px`), { data: { x: b, y: _ } };
  }
}), "transformOrigin");
function Wu(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
io(Wu, "getSideAndAlignFromPlacement");
var VA = Object.defineProperty, mm = (e, t) => VA(e, "name", { value: t, configurable: !0 }), Sp = !1;
function n_() {
  const [e, t] = x.useState(Sp);
  return x.useEffect(() => {
    Sp || (Sp = !0, t(!0));
  }, []), e;
}
mm(n_, "useIsHydrated");
var r_ = ni[" useSyncExternalStore ".trim().toString()];
function o_() {
  return () => {
  };
}
mm(o_, "subscribe");
function i_() {
  return r_(
    o_,
    () => !0,
    () => !1
  );
}
mm(i_, "useIsHydratedModern");
var BA = typeof r_ == "function" ? i_ : n_, WA = Object.defineProperty, ii = (e, t) => WA(e, "name", { value: t, configurable: !0 }), Cp = "rovingFocusGroup.onEntryFocus", UA = { bubbles: !1, cancelable: !0 }, Uu = "RovingFocusGroup", [uh, s_, YA] = /* @__PURE__ */ Du(Uu), [GA, a_] = /* @__PURE__ */ _n(
  Uu,
  [YA]
), lx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, XA = {
  RTL: "rtl"
}, [KA, qA] = GA(Uu), QA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ii(function(t, r) {
    return /* @__PURE__ */ v.jsx(uh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx(uh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx(ZA, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), ZA = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ ii(function(t, r) {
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
  } = t, w = x.useRef(null), b = Le(r, w), _ = Au(c), [S, C] = Mr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: Uu
  }), [M, E] = x.useState(!1), N = kn(m), D = s_(i), R = x.useRef(!1), [A, O] = x.useState(0);
  return x.useEffect(() => {
    const B = w.current;
    if (B)
      return B.addEventListener(Cp, N), () => B.removeEventListener(Cp, N);
  }, [N]), /* @__PURE__ */ v.jsx(
    KA,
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
        () => O((B) => B + 1),
        []
      ),
      onFocusableItemRemove: x.useCallback(
        () => O((B) => B - 1),
        []
      ),
      children: /* @__PURE__ */ v.jsx(
        $e.div,
        {
          tabIndex: M || A === 0 ? -1 : 0,
          "data-orientation": s,
          ...g,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: Me(t.onMouseDown, () => {
            R.current = !0;
          }),
          onFocus: Me(t.onFocus, (B) => {
            const Q = !R.current;
            if (B.target === B.currentTarget && Q && !M) {
              const G = new CustomEvent(Cp, UA);
              if (B.currentTarget.dispatchEvent(G), !G.defaultPrevented) {
                const q = D().filter((H) => H.focusable), U = q.find((H) => H.active), I = q.find((H) => H.id === S), $ = [U, I, ...q].filter(
                  Boolean
                ).map((H) => H.ref.current);
                gm($, h);
              }
            }
            R.current = !1;
          }),
          onBlur: Me(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), JA = "RovingFocusGroupItem", ez = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ii(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = kt(), m = c || f, h = qA(JA, i), g = h.currentTabStopId === m, w = s_(i), { onFocusableItemAdd: b, onFocusableItemRemove: _, currentTabStopId: S } = h, C = BA();
    return ut(() => {
      if (!(!C || !s))
        return b(), () => _();
    }, [C, s, b, _]), x.useEffect(() => {
      if (!(C || !s))
        return b(), () => _();
    }, [C, s, b, _]), /* @__PURE__ */ v.jsx(
      uh.ItemSlot,
      {
        scope: i,
        id: m,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ v.jsx(
          $e.span,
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
              const E = c_(M, h.orientation, h.dir);
              if (E !== void 0) {
                if (M.metaKey || M.ctrlKey || M.altKey || M.shiftKey) return;
                M.preventDefault();
                let D = w().filter((R) => R.focusable).map((R) => R.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const R = D.indexOf(M.currentTarget);
                  D = h.loop ? u_(D, R + 1) : D.slice(R + 1);
                }
                setTimeout(() => gm(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: g, hasTabStop: S != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), tz = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function l_(e, t) {
  return t !== XA.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
ii(l_, "getDirectionAwareKey");
function c_(e, t, r) {
  const i = l_(e.key, r);
  if (!(t === lx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === lx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return tz[i];
}
ii(c_, "getFocusIntent");
function gm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
ii(gm, "focusFirst");
function u_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
ii(u_, "wrapArray");
var nz = Object.defineProperty, Je = (e, t) => nz(e, "name", { value: t, configurable: !0 }), rz = ["Enter", " "], oz = ["ArrowDown", "PageUp", "Home"], d_ = ["ArrowUp", "PageDown", "End"], iz = [...oz, ...d_], Yu = "Menu", [dh, sz, az] = /* @__PURE__ */ Du(Yu), [si, f_] = /* @__PURE__ */ _n(Yu, [
  az,
  mo,
  a_
]), ym = mo(), p_ = a_(), [lz, Va] = si(Yu), [cz, vm] = si(Yu), uz = /* @__PURE__ */ Je((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = ym(t), [p, f] = x.useState(null), m = x.useRef(!1), h = kn(a), g = Au(s);
  return x.useEffect(() => {
    const w = /* @__PURE__ */ Je(() => {
      m.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ Je(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", w, { capture: !0 }), () => {
      document.removeEventListener("keydown", w, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), x.useEffect(() => {
    if (!r)
      return;
    const w = /* @__PURE__ */ Je(() => h(!1), "handleBlur");
    return window.addEventListener("blur", w), () => window.removeEventListener("blur", w);
  }, [r, h]), /* @__PURE__ */ v.jsx(Hu, { ...u, children: /* @__PURE__ */ v.jsx(
    lz,
    {
      scope: t,
      open: r,
      onOpenChange: h,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ v.jsx(
        cz,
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
}, "Menu"), dz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = ym(i);
    return /* @__PURE__ */ v.jsx(Vu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), h_ = "MenuPortal", [fz, pz] = si(h_, {
  forceMount: void 0
}), hz = /* @__PURE__ */ Je((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = Va(h_, t);
  return /* @__PURE__ */ v.jsx(fz, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(sr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Fa, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), so = "MenuContent", [mz, m_] = si(so), gz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const i = pz(so, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = Va(so, t.__scopeMenu), u = vm(so, t.__scopeMenu);
    return /* @__PURE__ */ v.jsx(dh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ v.jsx(sr, { present: s || c.open, children: /* @__PURE__ */ v.jsx(dh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ v.jsx(yz, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(vz, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), yz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const i = Va(so, t.__scopeMenu), s = x.useRef(null), a = Le(r, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return Tu(c);
    }, []), /* @__PURE__ */ v.jsx(
      g_,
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
), vz = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Je(function(t, r) {
  const i = Va(so, t.__scopeMenu);
  return /* @__PURE__ */ v.jsx(
    g_,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), xz = /* @__PURE__ */ Fn("MenuContent.ScrollLock"), g_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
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
      onDismiss: b,
      disableOutsideScroll: _,
      ...S
    } = t, C = Va(so, i), M = vm(so, i), E = ym(i), N = p_(i), D = sz(i), [R, A] = x.useState(null), O = x.useRef(null), [B, Q] = x.useState(null);
    Iu(B);
    const { nodes: G, registry: q } = Ru(), U = !!(a || _), I = Le(
      r,
      O,
      C.onContentChange,
      Q
    ), W = x.useRef(0), $ = x.useRef(""), H = x.useRef(0), L = x.useRef(null), F = x.useRef("right"), T = x.useRef(0), j = x.useMemo(
      () => _ ? [O, ...G.map((Z) => ({ current: Z }))] : [],
      [O, G, _]
    ), z = _ ? Ha : x.Fragment, ee = _ ? {
      as: xz,
      allowPinchZoom: !0,
      shards: j
    } : void 0, re = /* @__PURE__ */ Je((Z) => {
      var xe, Te;
      const se = $.current + Z, K = D().filter((Re) => !Re.disabled), oe = document.activeElement, ae = (xe = K.find((Re) => Re.ref.current === oe)) == null ? void 0 : xe.textValue, ge = K.map((Re) => Re.textValue), me = b_(ge, se, ae), ce = (Te = K.find((Re) => Re.textValue === me)) == null ? void 0 : Te.ref.current;
      function fe(Re) {
        $.current = Re, window.clearTimeout(W.current), Re !== "" && (W.current = window.setTimeout(() => fe(""), 1e3));
      }
      Je(fe, "updateSearch"), fe(se), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    x.useEffect(() => () => window.clearTimeout(W.current), []), ms();
    const J = x.useCallback((Z) => {
      var K, oe;
      return F.current === ((K = L.current) == null ? void 0 : K.side) && __(Z, (oe = L.current) == null ? void 0 : oe.area);
    }, []);
    return /* @__PURE__ */ v.jsx(
      mz,
      {
        scope: i,
        searchRef: $,
        onItemEnter: x.useCallback(
          (Z) => {
            J(Z) && Z.preventDefault();
          },
          [J]
        ),
        onItemLeave: x.useCallback(
          (Z) => {
            var se;
            J(Z) || ((se = O.current) == null || se.focus(), A(null));
          },
          [J]
        ),
        onTriggerLeave: x.useCallback(
          (Z) => {
            J(Z) && Z.preventDefault();
          },
          [J]
        ),
        pointerGraceTimerRef: H,
        onPointerGraceIntentChange: x.useCallback((Z) => {
          L.current = Z;
        }, []),
        children: /* @__PURE__ */ v.jsx(Pu, { registry: U ? q : null, children: /* @__PURE__ */ v.jsx(z, { ...ee, children: /* @__PURE__ */ v.jsx(
          Mu,
          {
            asChild: !0,
            trapped: a,
            branches: G,
            onMountAutoFocus: Me(c, (Z) => {
              var se;
              Z.preventDefault(), (se = O.current) == null || se.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ v.jsx(
              $a,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: m,
                onPointerDownOutside: h,
                onFocusOutside: g,
                onInteractOutside: w,
                onDismiss: b,
                children: /* @__PURE__ */ v.jsx(
                  QA,
                  {
                    asChild: !0,
                    ...N,
                    dir: M.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: R,
                    onCurrentTabStopIdChange: A,
                    onEntryFocus: Me(f, (Z) => {
                      M.isUsingKeyboardRef.current || Z.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ v.jsx(
                      Bu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": y_(C.open),
                        "data-radix-menu-content": "",
                        dir: M.dir,
                        ...E,
                        ...S,
                        ref: I,
                        style: { outline: "none", ...S.style },
                        onKeyDown: Me(S.onKeyDown, (Z) => {
                          const K = Z.target.closest("[data-radix-menu-content]") === Z.currentTarget, oe = Z.ctrlKey || Z.altKey || Z.metaKey, ae = Z.key.length === 1;
                          K && (Z.key === "Tab" && Z.preventDefault(), !oe && ae && re(Z.key));
                          const ge = O.current;
                          if (Z.target !== ge || !iz.includes(Z.key)) return;
                          Z.preventDefault();
                          const ce = D().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                          d_.includes(Z.key) && ce.reverse(), x_(ce);
                        }),
                        onBlur: Me(t.onBlur, (Z) => {
                          Z.currentTarget.contains(Z.target) || (window.clearTimeout(W.current), $.current = "");
                        }),
                        onPointerMove: Me(
                          t.onPointerMove,
                          uu((Z) => {
                            const se = Z.target, K = T.current !== Z.clientX;
                            if (Z.currentTarget.contains(se) && K) {
                              const oe = Z.clientX > T.current ? "right" : "left";
                              F.current = oe, T.current = Z.clientX;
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
), fh = "MenuItem", cx = "menu.itemSelect", wz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = x.useRef(null), u = vm(fh, t.__scopeMenu), p = m_(fh, t.__scopeMenu), f = Le(r, c), m = x.useRef(!1), h = /* @__PURE__ */ Je(() => {
      const g = c.current;
      if (!i && g) {
        const w = new CustomEvent(cx, { bubbles: !0, cancelable: !0 });
        g.addEventListener(cx, (b) => s == null ? void 0 : s(b), { once: !0 }), tm(g, w), w.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ v.jsx(
      bz,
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
          i || g.target !== g.currentTarget || p.searchRef.current !== "" && g.key === " " || rz.includes(g.key) && (g.currentTarget.click(), g.preventDefault());
        })
      }
    );
  }, "MenuItem")
), bz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = m_(fh, i), p = p_(i), f = x.useRef(null), m = Le(r, f), [h, g] = x.useState(!1), [w, b] = x.useState("");
    return x.useEffect(() => {
      const _ = f.current;
      _ && b((_.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ v.jsx(
      dh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? w,
        children: /* @__PURE__ */ v.jsx(ez, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ v.jsx(
          $e.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: m,
            onPointerMove: Me(
              t.onPointerMove,
              uu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Me(
              t.onPointerLeave,
              uu((_) => u.onItemLeave(_))
            ),
            onFocus: Me(t.onFocus, () => g(!0)),
            onBlur: Me(t.onBlur, () => g(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), kz = "MenuRadioGroup", [NL, ML] = si(
  kz,
  { value: void 0, onValueChange: /* @__PURE__ */ Je(() => {
  }, "onValueChange") }
), _z = "MenuItemIndicator", [PL, RL] = si(
  _z,
  { checked: !1 }
), Sz = "MenuSub", [IL, jL] = si(Sz);
function y_(e) {
  return e ? "open" : "closed";
}
Je(y_, "getOpenState");
function v_(e) {
  return e === "indeterminate";
}
Je(v_, "isIndeterminate");
function Cz(e) {
  return v_(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
Je(Cz, "getCheckedState");
function x_(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
Je(x_, "focusFirst");
function w_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Je(w_, "wrapArray");
function b_(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = w_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Je(b_, "getNextMatch");
function k_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
Je(k_, "isPointInPolygon");
function __(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return k_(r, t);
}
Je(__, "isPointerInGraceArea");
function uu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
Je(uu, "whenMouse");
var Ez = Object.defineProperty, Ba = (e, t) => Ez(e, "name", { value: t, configurable: !0 }), xm = "DropdownMenu", [Nz, TL] = /* @__PURE__ */ _n(
  xm,
  [f_]
), Wa = f_(), [Mz, S_] = Nz(xm), Pz = /* @__PURE__ */ Ba((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = Wa(t), f = x.useRef(null), [m, h] = Mr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: xm
  });
  return /* @__PURE__ */ v.jsx(
    Mz,
    {
      scope: t,
      triggerId: kt(),
      triggerRef: f,
      contentId: kt(),
      open: m,
      onOpenChange: h,
      onOpenToggle: x.useCallback(() => h((g) => !g), [h]),
      modal: u,
      children: /* @__PURE__ */ v.jsx(uz, { ...p, open: m, onOpenChange: h, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), Rz = "DropdownMenuTrigger", Iz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ba(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = S_(Rz, i), u = Wa(i), p = Le(r, c.triggerRef);
    return /* @__PURE__ */ v.jsx(dz, { asChild: !0, ...u, children: /* @__PURE__ */ v.jsx(
      $e.button,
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
), jz = /* @__PURE__ */ Ba((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = Wa(t);
  return /* @__PURE__ */ v.jsx(hz, { ...i, ...r });
}, "DropdownMenuPortal"), Tz = "DropdownMenuContent", Dz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ba(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = S_(Tz, i), c = Wa(i), u = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      gz,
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
), Az = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ba(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = Wa(i);
    return /* @__PURE__ */ v.jsx(wz, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), zz = Object.defineProperty, Dr = (e, t) => zz(e, "name", { value: t, configurable: !0 }), wm = "Popover", [C_, DL] = /* @__PURE__ */ _n(wm, [
  mo
]), bm = mo(), [Oz, vs] = C_(wm), Lz = /* @__PURE__ */ Dr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = bm(t), p = x.useRef(null), [f, m] = x.useState(!1), [h, g] = x.useState(0), [w, b] = x.useState(0), [_, S] = Mr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: wm
  });
  return /* @__PURE__ */ v.jsx(Hu, { ...u, children: /* @__PURE__ */ v.jsx(
    Oz,
    {
      scope: t,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: h > 0,
      descriptionPresent: w > 0,
      setTitleCount: g,
      setDescriptionCount: b,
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
}, "Popover"), $z = "PopoverTrigger", Fz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Dr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = vs($z, i), c = bm(i), u = Le(r, a.triggerRef), p = /* @__PURE__ */ v.jsx(
      $e.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": km(a.open),
        ...s,
        ref: u,
        onClick: Me(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ v.jsx(Vu, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), E_ = "PopoverPortal", [Hz, Vz] = C_(E_, {
  forceMount: void 0
}), Bz = /* @__PURE__ */ Dr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = vs(E_, t);
  return /* @__PURE__ */ v.jsx(Hz, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(sr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Fa, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Ma = "PopoverContent", Wz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dr(function(t, r) {
    const i = Vz(Ma, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = vs(Ma, t.__scopePopover);
    return /* @__PURE__ */ v.jsx(sr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(Yz, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(Gz, { ...a, ref: r }) });
  }, "PopoverContent")
), Uz = /* @__PURE__ */ Fn("PopoverContent.RemoveScroll"), Yz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dr(function(t, r) {
    const i = vs(Ma, t.__scopePopover), s = x.useRef(null), a = Le(r, s), c = x.useRef(!1), { nodes: u, registry: p } = Ru();
    return x.useEffect(() => {
      const f = s.current;
      if (f) return Tu(f);
    }, []), /* @__PURE__ */ v.jsx(
      Ha,
      {
        as: Uz,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ v.jsx(
          N_,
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
), Gz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dr(function(t, r) {
    const i = vs(Ma, t.__scopePopover), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      N_,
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
), N_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dr(function(t, r) {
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
      branchRegistry: b,
      ..._
    } = t, S = vs(Ma, i), C = bm(i), [M, E] = x.useState(null), N = Le(r, E);
    return Iu(M), ms(), /* @__PURE__ */ v.jsx(Pu, { registry: b, children: /* @__PURE__ */ v.jsx(
      Mu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: w,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          $a,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: h,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: m,
            onDismiss: () => S.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ v.jsx(
              Bu,
              {
                "data-state": km(S.open),
                role: "dialog",
                id: S.contentId,
                "aria-labelledby": S.titlePresent ? S.titleId : void 0,
                "aria-describedby": S.descriptionPresent ? M_(g, S.descriptionId) : g,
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
function km(e) {
  return e ? "open" : "closed";
}
Dr(km, "getState");
function M_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Dr(M_, "concatAriaDescribedby");
var Xz = Object.defineProperty, Kz = (e, t) => Xz(e, "name", { value: t, configurable: !0 });
function ph(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
Kz(ph, "clamp");
var qz = Object.defineProperty, Qz = (e, t) => qz(e, "name", { value: t, configurable: !0 }), P_ = Object.freeze({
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
}), Zz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qz(function(t, r) {
    return /* @__PURE__ */ v.jsx(
      $e.span,
      {
        ...t,
        ref: r,
        style: { ...P_, ...t.style }
      }
    );
  }, "VisuallyHidden")
), Jz = Object.defineProperty, Xe = (e, t) => Jz(e, "name", { value: t, configurable: !0 }), ux = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, eO = {
  RTL: "rtl"
}, tO = [" ", "Enter", "ArrowUp", "ArrowDown"], nO = [" ", "Enter"], us = "Select", [Gu, _m, rO] = /* @__PURE__ */ Du(us), [ai, AL] = /* @__PURE__ */ _n(us, [
  rO,
  mo
]), Sm = mo(), [oO, go] = ai(us), [iO, sO] = ai(us);
function R_(e) {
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
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: _
  } = e, S = Sm(t), [C, M] = x.useState(null), [E, N] = x.useState(null), [D, R] = x.useState(!1), A = Au(f), [O, B] = Mr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: us
  }), [Q, G] = Mr({
    prop: c,
    defaultProp: u,
    onChange: p,
    caller: us
  }), q = x.useRef(null), U = x.useRef(!1), [I, W] = x.useState(null), $ = /* @__PURE__ */ Xe((Z) => {
    W({
      value: Z,
      hasConsumerStoppedPropagation: U.current
    }), G(Z);
  }, "handleUserSelect"), H = x.useRef(Q);
  x.useEffect(() => {
    const Z = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (Z instanceof HTMLFormElement) {
      const se = /* @__PURE__ */ Xe(() => G(H.current), "reset");
      return Z.addEventListener("reset", se), () => Z.removeEventListener("reset", se);
    }
  }, [b, C, G]);
  const L = C ? !!b || !!C.closest("form") : !0, [F, T] = x.useState(/* @__PURE__ */ new Set()), j = kt(), z = Array.from(F).map((Z) => Z.props.value).join(";"), ee = x.useCallback((Z) => {
    T((se) => new Set(se).add(Z));
  }, []), re = x.useCallback((Z) => {
    T((se) => {
      const K = new Set(se);
      return K.delete(Z), K;
    });
  }, []), J = {
    required: w,
    trigger: C,
    onTriggerChange: M,
    valueNode: E,
    onValueNodeChange: N,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: R,
    contentId: j,
    value: Q,
    onValueChange: G,
    hasConsumerStoppedPropagationRef: U,
    userSelection: I,
    onUserSelect: $,
    open: O,
    onOpenChange: B,
    dir: A,
    triggerPointerDownPosRef: q,
    disabled: g,
    name: m,
    autoComplete: h,
    form: b,
    nativeOptions: F,
    nativeSelectKey: z,
    isFormControl: L
  };
  return /* @__PURE__ */ v.jsx(Hu, { ...S, children: /* @__PURE__ */ v.jsx(oO, { scope: t, ...J, children: /* @__PURE__ */ v.jsx(Gu.Provider, { scope: t, children: /* @__PURE__ */ v.jsx(
    iO,
    {
      scope: t,
      onNativeOptionAdd: ee,
      onNativeOptionRemove: re,
      children: T_(_) ? _(J) : r
    }
  ) }) }) });
}
Xe(R_, "SelectProvider");
var aO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(
    R_,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ v.jsx(
          IO,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), lO = "SelectTrigger", cO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = Sm(i), u = go(lO, i), p = u.disabled || s, f = Le(r, u.onTriggerChange), m = _m(i), h = x.useRef("touch"), [g, w, b] = Cm((S) => {
      const C = m().filter((N) => !N.disabled), M = C.find((N) => N.value === u.value), E = Em(C, S, M);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ Xe((S) => {
      p || (u.onOpenChange(!0), b()), S && (u.triggerPointerDownPosRef.current = {
        x: Math.round(S.pageX),
        y: Math.round(S.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ v.jsx(Vu, { asChild: !0, ...c, children: /* @__PURE__ */ v.jsx(
      $e.button,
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
        "data-placeholder": Ua(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: Me(a.onClick, (S) => {
          S.currentTarget.focus(), h.current !== "mouse" && _(S);
        }),
        onPointerDown: Me(a.onPointerDown, (S) => {
          h.current = S.pointerType;
          const C = S.target;
          C.hasPointerCapture(S.pointerId) && C.releasePointerCapture(S.pointerId), S.button === 0 && S.ctrlKey === !1 && S.pointerType === "mouse" && (_(S), S.preventDefault());
        }),
        onKeyDown: Me(a.onKeyDown, (S) => {
          const C = g.current !== "";
          !(S.ctrlKey || S.altKey || S.metaKey) && S.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), w(S.key)), !(C && S.key === " ") && tO.includes(S.key) && (_(), S.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), uO = "SelectValue", dO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = go(uO, i), { onValueNodeHasChildrenChange: m } = f, h = c !== void 0, g = Le(r, f.onValueNodeChange);
    ut(() => {
      m(h);
    }, [m, h]);
    const w = Ua(f.value);
    return /* @__PURE__ */ v.jsx(
      $e.span,
      {
        ...p,
        asChild: w ? !1 : p.asChild,
        ref: g,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ v.jsx(x.Fragment, { children: w ? u : c }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), fO = "SelectPortal", [pO, hO] = ai(fO, {
  forceMount: void 0
}), mO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(pO, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ v.jsx(Fa, { asChild: !0, ...i }) });
}, "SelectPortal"), ei = "SelectContent", gO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const i = hO(ei, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = go(ei, t.__scopeSelect), [u, p] = x.useState();
    return ut(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ v.jsx(sr, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ v.jsx(xO, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(yO, { ...a, fragment: u }) });
  }, "SelectContent")
), yO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Oa.createPortal(
    /* @__PURE__ */ v.jsx(I_, { scope: i, children: /* @__PURE__ */ v.jsx(Gu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Tn = 10, [I_, Xu] = ai(ei), vO = /* @__PURE__ */ Fn("SelectContent.RemoveScroll"), xO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = ux.ItemAligned,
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
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C,
      //
      ...M
    } = t, E = go(ei, i), [N, D] = x.useState(null), [R, A] = x.useState(null), O = Le(r, D), [B, Q] = x.useState(null), [G, q] = x.useState(
      null
    ), U = _m(i), [I, W] = x.useState(!1), $ = x.useRef(!1), H = x.useRef(!1), L = x.useRef(!1);
    x.useEffect(() => {
      if (N) return Tu(N);
    }, [N]), ms();
    const F = x.useCallback(
      (ae) => {
        const [ge, ...me] = U().map((xe) => xe.ref.current), [ce] = me.slice(-1), fe = document.activeElement;
        for (const xe of ae)
          if (xe === fe || (xe == null || xe.scrollIntoView({ block: "nearest" }), xe === ge && R && (R.scrollTop = 0), xe === ce && R && (R.scrollTop = R.scrollHeight), xe == null || xe.focus(), document.activeElement !== fe)) return;
      },
      [U, R]
    ), T = x.useCallback(
      () => F([B, N]),
      [F, B, N]
    );
    x.useEffect(() => {
      I && T();
    }, [I, T]);
    const { onOpenChange: j, triggerPointerDownPosRef: z } = E;
    x.useEffect(() => {
      if (N) {
        let ae = { x: 0, y: 0 };
        const ge = /* @__PURE__ */ Xe((ce) => {
          var fe, xe;
          ae = {
            x: Math.abs(Math.round(ce.pageX) - (((fe = z.current) == null ? void 0 : fe.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((xe = z.current) == null ? void 0 : xe.y) ?? 0))
          };
        }, "handlePointerMove"), me = /* @__PURE__ */ Xe((ce) => {
          ae.x <= 10 && ae.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(N) || j(!1), document.removeEventListener("pointermove", ge), z.current = null;
        }, "handlePointerUp");
        return z.current !== null && (document.addEventListener("pointermove", ge), document.addEventListener("pointerup", me, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ge), document.removeEventListener("pointerup", me, { capture: !0 });
        };
      }
    }, [N, j, z]), x.useEffect(() => {
      const ae = /* @__PURE__ */ Xe(() => j(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [j]);
    const [ee, re] = Cm((ae) => {
      const ge = U().filter((fe) => !fe.disabled), me = ge.find((fe) => fe.ref.current === document.activeElement), ce = Em(ge, ae, me);
      ce && setTimeout(() => {
        var fe;
        return (fe = ce.ref.current) == null ? void 0 : fe.focus();
      });
    }), J = x.useCallback(
      (ae, ge, me) => {
        const ce = !H.current;
        ce && (H.current = !0);
        const fe = !$.current && !me;
        E.value !== void 0 && E.value === ge || fe ? (Q(ae), fe && ($.current = !0)) : ce && Q(ae);
      },
      [E.value]
    ), Z = x.useCallback(() => N == null ? void 0 : N.focus(), [N]), se = x.useCallback(
      (ae, ge, me) => {
        if (!ae) return;
        const ce = !L.current;
        ce && (L.current = !0);
        const fe = !$.current && !me;
        (E.value !== void 0 && E.value === ge || fe || ce) && q(ae);
      },
      [E.value]
    ), K = s === ux.Popper ? dx : wO, oe = K === dx ? {
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: w,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ v.jsx(
      I_,
      {
        scope: i,
        content: N,
        viewport: R,
        onViewportChange: A,
        itemRefCallback: J,
        selectedItem: B,
        onItemLeave: Z,
        itemTextRefCallback: se,
        focusSelectedItem: T,
        selectedItemText: G,
        position: s,
        isPositioned: I,
        searchRef: ee,
        children: /* @__PURE__ */ v.jsx(Ha, { as: vO, allowPinchZoom: !0, children: /* @__PURE__ */ v.jsx(
          Mu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Me(a, (ae) => {
              var ge;
              (ge = E.trigger) == null || ge.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ v.jsx(
              $a,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ v.jsx(
                  K,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...M,
                    ...oe,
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
                      const ge = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !ge && ae.key.length === 1 && re(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ce = U().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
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
), wO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = go(ei, i), u = Xu(ei, i), [p, f] = x.useState(null), [m, h] = x.useState(null), g = Le(r, h), w = _m(i), b = x.useRef(!1), _ = x.useRef(!0), { viewport: S, selectedItem: C, selectedItemText: M, focusSelectedItem: E } = u, N = x.useCallback(() => {
    if (c.trigger && c.valueNode && p && m && S && C && M) {
      const O = c.trigger.getBoundingClientRect(), B = m.getBoundingClientRect(), Q = c.valueNode.getBoundingClientRect(), G = M.getBoundingClientRect();
      if (c.dir !== eO.RTL) {
        const me = G.left - B.left, ce = Q.left - me, fe = O.left - ce, xe = O.width + fe, Te = Math.max(xe, B.width), Re = window.innerWidth - Tn, tt = ph(ce, [
          Tn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Tn, Re - Te)
        ]);
        p.style.minWidth = xe + "px", p.style.left = tt + "px";
      } else {
        const me = B.right - G.right, ce = window.innerWidth - Q.right - me, fe = window.innerWidth - O.right - ce, xe = O.width + fe, Te = Math.max(xe, B.width), Re = window.innerWidth - Tn, tt = ph(ce, [
          Tn,
          Math.max(Tn, Re - Te)
        ]);
        p.style.minWidth = xe + "px", p.style.right = tt + "px";
      }
      const q = w(), U = window.innerHeight - Tn * 2, I = S.scrollHeight, W = window.getComputedStyle(m), $ = parseInt(W.borderTopWidth, 10), H = parseInt(W.paddingTop, 10), L = parseInt(W.borderBottomWidth, 10), F = parseInt(W.paddingBottom, 10), T = $ + H + I + F + L, j = Math.min(C.offsetHeight * 5, T), z = window.getComputedStyle(S), ee = parseInt(z.paddingTop, 10), re = parseInt(z.paddingBottom, 10), J = O.top + O.height / 2 - Tn, Z = U - J, se = C.offsetHeight / 2, K = C.offsetTop + se, oe = $ + H + K, ae = T - oe;
      if (oe <= J) {
        const me = q.length > 0 && C === q[q.length - 1].ref.current;
        p.style.bottom = "0px";
        const ce = m.clientHeight - S.offsetTop - S.offsetHeight, fe = Math.max(
          Z,
          se + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (me ? re : 0) + ce + L
        ), xe = oe + fe;
        p.style.height = xe + "px";
      } else {
        const me = q.length > 0 && C === q[0].ref.current;
        p.style.top = "0px";
        const fe = Math.max(
          J,
          $ + S.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (me ? ee : 0) + se
        ) + ae;
        p.style.height = fe + "px", S.scrollTop = oe - J + S.offsetTop;
      }
      p.style.margin = `${Tn}px 0`, p.style.minHeight = j + "px", p.style.maxHeight = U + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    w,
    c.trigger,
    c.valueNode,
    p,
    m,
    S,
    C,
    M,
    c.dir,
    s
  ]);
  ut(() => N(), [N]);
  const [D, R] = x.useState();
  ut(() => {
    m && R(window.getComputedStyle(m).zIndex);
  }, [m]);
  const A = x.useCallback(
    (O) => {
      O && _.current === !0 && (N(), E == null || E(), _.current = !1);
    },
    [N, E]
  );
  return /* @__PURE__ */ v.jsx(
    bO,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: A,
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
            $e.div,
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
}, "SelectItemAlignedPosition")), dx = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Tn,
    ...c
  } = t, u = Sm(i);
  return /* @__PURE__ */ v.jsx(
    Bu,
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
}, "SelectPopperPosition")), [bO, kO] = ai(ei, {}), fx = "SelectViewport", _O = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = Xu(fx, i), u = kO(fx, i), p = Le(r, c.onViewportChange), f = x.useRef(0);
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
      /* @__PURE__ */ v.jsx(Gu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx(
        $e.div,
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
              const b = Math.abs(f.current - h.scrollTop);
              if (b > 0) {
                const _ = window.innerHeight - Tn * 2, S = parseFloat(g.style.minHeight), C = parseFloat(g.style.height), M = Math.max(S, C);
                if (M < _) {
                  const E = M + b, N = Math.min(_, E), D = E - N;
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
), SO = "SelectGroup", [zL, OL] = ai(SO), hh = "SelectItem", [CO, j_] = ai(hh), EO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = go(hh, i), f = Xu(hh, i), m = p.value === s, [h, g] = x.useState(c ?? ""), [w, b] = x.useState(!1), _ = kn(
      (N) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, N, s, a);
      }
    ), S = Le(r, _), C = kt(), M = x.useRef("touch");
    function E(N) {
      p.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Xe(E, "handleSelect"), /* @__PURE__ */ v.jsx(
      CO,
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
          Gu.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: h,
            children: /* @__PURE__ */ v.jsx(
              $e.div,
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
                onFocus: Me(u.onFocus, () => b(!0)),
                onBlur: Me(u.onBlur, () => b(!1)),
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
                  a || N.target !== N.currentTarget || ((R = f.searchRef) == null ? void 0 : R.current) !== "" && N.key === " " || (nO.includes(N.key) && E(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Mc = "SelectItemText", NO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = go(Mc, i), p = Xu(Mc, i), f = j_(Mc, i), m = sO(Mc, i), [h, g] = x.useState(null), w = kn(
      (E) => {
        var N;
        return (N = p.itemTextRefCallback) == null ? void 0 : N.call(p, E, f.value, f.disabled);
      }
    ), b = Le(
      r,
      g,
      f.onItemTextChange,
      w
    ), _ = h == null ? void 0 : h.textContent, S = x.useMemo(
      () => /* @__PURE__ */ v.jsx("option", { value: f.value, disabled: f.disabled, children: _ }, f.value),
      [f.disabled, f.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: M } = m;
    return ut(() => (C(S), () => M(S)), [C, M, S]), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx($e.span, { id: f.textId, ...c, ref: b }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !Ua(u.value) ? Oa.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), MO = "SelectItemIndicator", PO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return j_(MO, i).isSelected ? /* @__PURE__ */ v.jsx($e.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), RO = "SelectBubbleInput", IO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: t, ...r }, i) {
    const s = go(RO, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: m, form: h, userSelection: g } = s, { nativeOptions: w, nativeSelectKey: b } = s, _ = x.useRef(null), S = Le(i, _), C = a ?? "", M = x.useRef(C), E = x.useRef(g), N = x.useRef(!1), D = Array.from(w).some(
      (R) => (R.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const R = _.current;
      if (!R) return;
      const A = window.HTMLSelectElement.prototype, B = Object.getOwnPropertyDescriptor(
        A,
        "value"
      ).set, Q = g !== null && g !== E.current;
      E.current = g;
      const G = M.current !== C;
      M.current = C;
      const q = Q && G;
      if (Q && !G && g.value !== C && !g.hasConsumerStoppedPropagation && B) {
        N.current = !0;
        try {
          B.call(R, g.value), R.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, B.call(R, C);
        }
        return;
      }
      const U = q && !g.hasConsumerStoppedPropagation;
      if (G && B) {
        const I = new Event("change", { bubbles: U });
        B.call(R, C), R.dispatchEvent(I);
      }
    }, [C, g]), /* @__PURE__ */ v.jsxs(
      $e.select,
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
        style: { ...P_, ...r.style },
        ref: S,
        defaultValue: C,
        children: [
          Ua(a) && !D ? /* @__PURE__ */ v.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function T_(e) {
  return typeof e == "function";
}
Xe(T_, "isFunction");
function Ua(e) {
  return e === "" || e === void 0;
}
Xe(Ua, "shouldShowPlaceholder");
function Cm(e) {
  const t = kn(e), r = x.useRef(""), i = x.useRef(0), s = x.useCallback(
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
Xe(Cm, "useTypeaheadSearch");
function Em(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = D_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Xe(Em, "findNextItem");
function D_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Xe(D_, "wrapArray");
var jO = Object.defineProperty, co = (e, t) => jO(e, "name", { value: t, configurable: !0 }), Nm = "Switch", [TO, LL] = /* @__PURE__ */ _n(Nm), [DO, Mm] = TO(Nm);
function A_(e) {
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
  } = e, [g, w] = Mr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: Nm
  }), [b, _] = x.useState(null), [S, C] = x.useState(null), [M, E] = x.useState(null), N = b ? !!c || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), D = {
    checked: g,
    setChecked: w,
    disabled: a,
    control: b,
    setControl: _,
    name: u,
    form: c,
    value: m,
    userClick: M,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: N,
    bubbleInput: S,
    setBubbleInput: C
  };
  return /* @__PURE__ */ v.jsx(DO, { scope: t, ...D, children: z_(h) ? h(D) : i });
}
co(A_, "SwitchProvider");
var AO = "SwitchTrigger", zO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ co(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
      isFormControl: b,
      bubbleInput: _
    } = Mm(AO, t), S = Le(s, h), C = x.useRef(f);
    return x.useEffect(() => {
      const M = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (M instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ co(() => g(C.current), "reset");
        return M.addEventListener("reset", E), () => M.removeEventListener("reset", E);
      }
    }, [a, c, g]), /* @__PURE__ */ v.jsx(
      $e.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": m,
        "data-state": Pm(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: S,
        onClick: Me(r, (M) => {
          const E = M.isPropagationStopped();
          w({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), g((N) => !N), _ && b && (E || M.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), OO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ co(function(t, r) {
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
      A_,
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
            zO,
            {
              ...g,
              ref: r,
              __scopeSwitch: i
            }
          ),
          w && /* @__PURE__ */ v.jsx(
            HO,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), LO = "SwitchThumb", $O = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ co(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Mm(LO, i);
    return /* @__PURE__ */ v.jsx(
      $e.span,
      {
        "data-state": Pm(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), FO = "SwitchBubbleInput", HO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ co(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
      bubbleInput: b,
      setBubbleInput: _
    } = Mm(FO, t), S = Le(s, _), C = hm(a), M = x.useRef(!1), E = x.useRef(u), N = x.useRef(c), D = x.useRef(null);
    x.useEffect(() => {
      const A = b;
      if (!A) return;
      const O = window.HTMLInputElement.prototype, Q = Object.getOwnPropertyDescriptor(
        O,
        "checked"
      ).set;
      if (!Q)
        return;
      const G = E.current !== u;
      E.current = u;
      const q = c !== null && c !== N.current;
      if (N.current = c, q)
        D.current = G ? null : c, G && Q.call(A, u), A.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (G) {
        const U = D.current;
        D.current = null;
        const I = (U == null ? void 0 : U.requestedChecked) === u;
        M.current = !0, Q.call(A, u), A.dispatchEvent(
          new Event("click", {
            bubbles: !(I && U.hasConsumerStoppedPropagation)
          })
        ), M.current = !1;
      }
    }, [b, u, c]);
    const R = x.useRef(u);
    return /* @__PURE__ */ v.jsx(
      $e.input,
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
        onClick: Me(r, (A) => {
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
function z_(e) {
  return typeof e == "function";
}
co(z_, "isFunction");
function Pm(e) {
  return e ? "checked" : "unchecked";
}
co(Pm, "getState");
var VO = Object.defineProperty, bt = (e, t) => VO(e, "name", { value: t, configurable: !0 }), [Rm, $L] = /* @__PURE__ */ _n("Tooltip", [
  mo
]), Im = mo(), BO = "TooltipProvider", WO = 700, mh = "tooltip.open", [UO, jm] = Rm(BO), YO = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = WO,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = x.useRef(!0), u = x.useRef(!1), p = x.useRef(0);
  return x.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ v.jsx(
    UO,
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
}, "TooltipProvider"), gh = "Tooltip", [GO, Ya] = Rm(gh), XO = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = jm(gh, e.__scopeTooltip), f = Im(t), [m, h] = x.useState(null), [g, w] = x.useState(void 0), b = kt(), _ = x.useRef(0), S = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, M = x.useRef(!1), [E, N] = Mr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ bt((Q) => {
      Q ? (p.onOpen(), document.dispatchEvent(new CustomEvent(mh))) : p.onClose(), a == null || a(Q);
    }, "onChange"),
    caller: gh
  }), D = x.useMemo(() => E ? M.current ? "delayed-open" : "instant-open" : "closed", [E]), R = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, M.current = !1, N(!0);
  }, [N]), A = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N(!1);
  }, [N]), O = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      M.current = !0, N(!0), _.current = 0;
    }, C);
  }, [C, N]);
  x.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const B = g ?? b;
  return /* @__PURE__ */ v.jsx(Hu, { ...f, children: /* @__PURE__ */ v.jsx(
    GO,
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
        S ? A() : (window.clearTimeout(_.current), _.current = 0);
      }, [A, S]),
      onOpen: R,
      onClose: A,
      disableHoverableContent: S,
      children: r
    }
  ) });
}, "Tooltip"), px = "TooltipTrigger", KO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = Ya(px, i), u = jm(px, i), p = Im(i), f = x.useRef(null), m = Le(r, f, c.onTriggerChange), h = x.useRef(!1), g = x.useRef(!1), w = x.useCallback(() => h.current = !1, []);
    return x.useEffect(() => () => document.removeEventListener("pointerup", w), [w]), /* @__PURE__ */ v.jsx(Vu, { asChild: !0, ...p, children: /* @__PURE__ */ v.jsx(
      $e.button,
      {
        "aria-describedby": c.open ? U_(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: Me(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !g.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), g.current = !0);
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
), O_ = "TooltipPortal", [qO, QO] = Rm(O_, {
  forceMount: void 0
}), ZO = /* @__PURE__ */ bt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = Ya(O_, t);
  return /* @__PURE__ */ v.jsx(qO, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(sr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Fa, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), Pa = "TooltipContent", JO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const i = QO(Pa, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = Ya(Pa, t.__scopeTooltip);
    return /* @__PURE__ */ v.jsx(sr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ v.jsx(L_, { side: a, ...c, ref: r }) : /* @__PURE__ */ v.jsx(e8, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), e8 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ bt(function(t, r) {
  const i = Ya(Pa, t.__scopeTooltip), s = jm(Pa, t.__scopeTooltip), a = x.useRef(null), c = Le(r, a), [u, p] = x.useState(null), { trigger: f, onClose: m } = i, h = a.current, { onPointerInTransitChange: g } = s, w = x.useCallback(() => {
    p(null), g(!1);
  }, [g]), b = x.useCallback(
    (_, S) => {
      const C = _.currentTarget, M = { x: _.clientX, y: _.clientY }, E = $_(M, C.getBoundingClientRect()), N = F_(M, E), D = H_(S.getBoundingClientRect()), R = B_([...N, ...D]);
      p(R), g(!0);
    },
    [g]
  );
  return x.useEffect(() => () => w(), [w]), x.useEffect(() => {
    if (f && h) {
      const _ = /* @__PURE__ */ bt((C) => b(C, h), "handleTriggerLeave"), S = /* @__PURE__ */ bt((C) => b(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", _), h.addEventListener("pointerleave", S), () => {
        f.removeEventListener("pointerleave", _), h.removeEventListener("pointerleave", S);
      };
    }
  }, [f, h, b, w]), x.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ bt((S) => {
        const C = S.target, M = { x: S.clientX, y: S.clientY }, E = (f == null ? void 0 : f.contains(C)) || (h == null ? void 0 : h.contains(C)), N = !V_(M, u);
        E ? w() : N && (w(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [f, h, u, m, w]), /* @__PURE__ */ v.jsx(L_, { ...t, ref: c });
}, "TooltipContentHoverable")), t8 = /* @__PURE__ */ qk("TooltipContent"), L_ = /* @__PURE__ */ x.forwardRef(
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
    } = t, m = Ya(Pa, i), h = Im(i), { onClose: g } = m, [w, b] = x.useState(null), _ = Le(r, b);
    Iu(w), x.useEffect(() => (document.addEventListener(mh, g), () => document.removeEventListener(mh, g)), [g]), x.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ bt((M) => {
          M.target instanceof Node && M.target.contains(m.trigger) && g();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, g]);
    const { setContentId: S } = m;
    return ut(() => (S(c), () => {
      S(void 0);
    }), [c, S]), /* @__PURE__ */ v.jsx(
      $a,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: g,
        children: /* @__PURE__ */ v.jsxs(
          Bu,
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
              /* @__PURE__ */ v.jsx(t8, { children: s }),
              a ? /* @__PURE__ */ v.jsx(Zz, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function $_(e, t) {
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
bt($_, "getExitSideFromRect");
function F_(e, t, r = 5) {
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
bt(F_, "getPaddedExitPoints");
function H_(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
bt(H_, "getPointsFromRect");
function V_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
bt(V_, "isPointInPolygon");
function B_(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), W_(t);
}
bt(B_, "getHull");
function W_(e) {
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
bt(W_, "getHullPresorted");
function U_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
bt(U_, "concatAriaDescribedby");
const hx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, mx = Sk, n8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return mx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const m = r == null ? void 0 : r[f], h = a == null ? void 0 : a[f];
    if (m === null) return null;
    const g = hx(m) || hx(h);
    return s[f][g];
  }), u = r && Object.entries(r).reduce((f, m) => {
    let [h, g] = m;
    return g === void 0 || (f[h] = g), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, m) => {
    let { class: h, className: g, ...w } = m;
    return Object.entries(w).every((b) => {
      let [_, S] = b;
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
  return mx(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var gx = 1, r8 = 0.9, o8 = 0.8, i8 = 0.17, Ep = 0.1, Np = 0.999, s8 = 0.9999, a8 = 0.99, l8 = /[\\\/_+.#"@\[\(\{&]/, c8 = /[\\\/_+.#"@\[\(\{&]/g, u8 = /[\s-]/, Y_ = /[\s-]/g;
function yh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? gx : a8;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), m = 0, h, g, w, b; f >= 0; ) h = yh(e, t, r, i, f + 1, a + 1, c), h > m && (f === s ? h *= gx : l8.test(e.charAt(f - 1)) ? (h *= o8, w = e.slice(s, f - 1).match(c8), w && s > 0 && (h *= Math.pow(Np, w.length))) : u8.test(e.charAt(f - 1)) ? (h *= r8, b = e.slice(s, f - 1).match(Y_), b && s > 0 && (h *= Math.pow(Np, b.length))) : (h *= i8, s > 0 && (h *= Math.pow(Np, f - s))), e.charAt(f) !== t.charAt(a) && (h *= s8)), (h < Ep && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (g = yh(e, t, r, i, f + 1, a + 2, c), g * Ep > h && (h = g * Ep)), h > m && (m = h), f = r.indexOf(p, f + 1);
  return c[u] = m, m;
}
function yx(e) {
  return e.toLowerCase().replace(Y_, " ");
}
function d8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, yh(e, t, yx(e), yx(t), 0, 0, {});
}
var aa = '[cmdk-group=""]', Mp = '[cmdk-group-items=""]', f8 = '[cmdk-group-heading=""]', G_ = '[cmdk-item=""]', vx = `${G_}:not([aria-disabled="true"])`, vh = "cmdk-item-select", Ui = "data-value", p8 = (e, t, r) => d8(e, t, r), X_ = x.createContext(void 0), Ga = () => x.useContext(X_), K_ = x.createContext(void 0), Tm = () => x.useContext(K_), q_ = x.createContext(void 0), Q_ = x.forwardRef((e, t) => {
  let r = Yi(() => {
    var z, ee;
    return { search: "", value: (ee = (z = e.value) != null ? z : e.defaultValue) != null ? ee : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = Yi(() => /* @__PURE__ */ new Set()), s = Yi(() => /* @__PURE__ */ new Map()), a = Yi(() => /* @__PURE__ */ new Map()), c = Yi(() => /* @__PURE__ */ new Set()), u = Z_(e), { label: p, children: f, value: m, onValueChange: h, filter: g, shouldFilter: w, loop: b, disablePointerSelection: _ = !1, vimBindings: S = !0, ...C } = e, M = kt(), E = kt(), N = kt(), D = x.useRef(null), R = S8();
  ti(() => {
    if (m !== void 0) {
      let z = m.trim();
      r.current.value = z, A.emit();
    }
  }, [m]), ti(() => {
    R(6, U);
  }, []);
  let A = x.useMemo(() => ({ subscribe: (z) => (c.current.add(z), () => c.current.delete(z)), snapshot: () => r.current, setState: (z, ee, re) => {
    var J, Z, se, K;
    if (!Object.is(r.current[z], ee)) {
      if (r.current[z] = ee, z === "search") q(), Q(), R(1, G);
      else if (z === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let oe = document.getElementById(N);
          oe ? oe.focus() : (J = document.getElementById(M)) == null || J.focus();
        }
        if (R(7, () => {
          var oe;
          r.current.selectedItemId = (oe = I()) == null ? void 0 : oe.id, A.emit();
        }), re || R(5, U), ((Z = u.current) == null ? void 0 : Z.value) !== void 0) {
          let oe = ee ?? "";
          (K = (se = u.current).onValueChange) == null || K.call(se, oe);
          return;
        }
      }
      A.emit();
    }
  }, emit: () => {
    c.current.forEach((z) => z());
  } }), []), O = x.useMemo(() => ({ value: (z, ee, re) => {
    var J;
    ee !== ((J = a.current.get(z)) == null ? void 0 : J.value) && (a.current.set(z, { value: ee, keywords: re }), r.current.filtered.items.set(z, B(ee, re)), R(2, () => {
      Q(), A.emit();
    }));
  }, item: (z, ee) => (i.current.add(z), ee && (s.current.has(ee) ? s.current.get(ee).add(z) : s.current.set(ee, /* @__PURE__ */ new Set([z]))), R(3, () => {
    q(), Q(), r.current.value || G(), A.emit();
  }), () => {
    a.current.delete(z), i.current.delete(z), r.current.filtered.items.delete(z);
    let re = I();
    R(4, () => {
      q(), (re == null ? void 0 : re.getAttribute("id")) === z && G(), A.emit();
    });
  }), group: (z) => (s.current.has(z) || s.current.set(z, /* @__PURE__ */ new Set()), () => {
    a.current.delete(z), s.current.delete(z);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: M, inputId: N, labelId: E, listInnerRef: D }), []);
  function B(z, ee) {
    var re, J;
    let Z = (J = (re = u.current) == null ? void 0 : re.filter) != null ? J : p8;
    return z ? Z(z, r.current.search, ee) : 0;
  }
  function Q() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let z = r.current.filtered.items, ee = [];
    r.current.filtered.groups.forEach((J) => {
      let Z = s.current.get(J), se = 0;
      Z.forEach((K) => {
        let oe = z.get(K);
        se = Math.max(oe, se);
      }), ee.push([J, se]);
    });
    let re = D.current;
    W().sort((J, Z) => {
      var se, K;
      let oe = J.getAttribute("id"), ae = Z.getAttribute("id");
      return ((se = z.get(ae)) != null ? se : 0) - ((K = z.get(oe)) != null ? K : 0);
    }).forEach((J) => {
      let Z = J.closest(Mp);
      Z ? Z.appendChild(J.parentElement === Z ? J : J.closest(`${Mp} > *`)) : re.appendChild(J.parentElement === re ? J : J.closest(`${Mp} > *`));
    }), ee.sort((J, Z) => Z[1] - J[1]).forEach((J) => {
      var Z;
      let se = (Z = D.current) == null ? void 0 : Z.querySelector(`${aa}[${Ui}="${encodeURIComponent(J[0])}"]`);
      se == null || se.parentElement.appendChild(se);
    });
  }
  function G() {
    let z = W().find((re) => re.getAttribute("aria-disabled") !== "true"), ee = z == null ? void 0 : z.getAttribute(Ui);
    A.setState("value", ee || void 0);
  }
  function q() {
    var z, ee, re, J;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Z = 0;
    for (let se of i.current) {
      let K = (ee = (z = a.current.get(se)) == null ? void 0 : z.value) != null ? ee : "", oe = (J = (re = a.current.get(se)) == null ? void 0 : re.keywords) != null ? J : [], ae = B(K, oe);
      r.current.filtered.items.set(se, ae), ae > 0 && Z++;
    }
    for (let [se, K] of s.current) for (let oe of K) if (r.current.filtered.items.get(oe) > 0) {
      r.current.filtered.groups.add(se);
      break;
    }
    r.current.filtered.count = Z;
  }
  function U() {
    var z, ee, re;
    let J = I();
    J && (((z = J.parentElement) == null ? void 0 : z.firstChild) === J && ((re = (ee = J.closest(aa)) == null ? void 0 : ee.querySelector(f8)) == null || re.scrollIntoView({ block: "nearest" })), J.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var z;
    return (z = D.current) == null ? void 0 : z.querySelector(`${G_}[aria-selected="true"]`);
  }
  function W() {
    var z;
    return Array.from(((z = D.current) == null ? void 0 : z.querySelectorAll(vx)) || []);
  }
  function $(z) {
    let ee = W()[z];
    ee && A.setState("value", ee.getAttribute(Ui));
  }
  function H(z) {
    var ee;
    let re = I(), J = W(), Z = J.findIndex((K) => K === re), se = J[Z + z];
    (ee = u.current) != null && ee.loop && (se = Z + z < 0 ? J[J.length - 1] : Z + z === J.length ? J[0] : J[Z + z]), se && A.setState("value", se.getAttribute(Ui));
  }
  function L(z) {
    let ee = I(), re = ee == null ? void 0 : ee.closest(aa), J;
    for (; re && !J; ) re = z > 0 ? k8(re, aa) : _8(re, aa), J = re == null ? void 0 : re.querySelector(vx);
    J ? A.setState("value", J.getAttribute(Ui)) : H(z);
  }
  let F = () => $(W().length - 1), T = (z) => {
    z.preventDefault(), z.metaKey ? F() : z.altKey ? L(1) : H(1);
  }, j = (z) => {
    z.preventDefault(), z.metaKey ? $(0) : z.altKey ? L(-1) : H(-1);
  };
  return x.createElement($e.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (z) => {
    var ee;
    (ee = C.onKeyDown) == null || ee.call(C, z);
    let re = z.nativeEvent.isComposing || z.keyCode === 229;
    if (!(z.defaultPrevented || re)) switch (z.key) {
      case "n":
      case "j": {
        S && z.ctrlKey && T(z);
        break;
      }
      case "ArrowDown": {
        T(z);
        break;
      }
      case "p":
      case "k": {
        S && z.ctrlKey && j(z);
        break;
      }
      case "ArrowUp": {
        j(z);
        break;
      }
      case "Home": {
        z.preventDefault(), $(0);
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
          let Z = new Event(vh);
          J.dispatchEvent(Z);
        }
      }
    }
  } }, x.createElement("label", { "cmdk-label": "", htmlFor: O.inputId, id: O.labelId, style: E8 }, p), Ku(e, (z) => x.createElement(K_.Provider, { value: A }, x.createElement(X_.Provider, { value: O }, z))));
}), h8 = x.forwardRef((e, t) => {
  var r, i;
  let s = kt(), a = x.useRef(null), c = x.useContext(q_), u = Ga(), p = Z_(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  ti(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let m = J_(s, a, [e.value, e.children, a], e.keywords), h = Tm(), g = uo((R) => R.value && R.value === m.current), w = uo((R) => f || u.filter() === !1 ? !0 : R.search ? R.filtered.items.get(s) > 0 : !0);
  x.useEffect(() => {
    let R = a.current;
    if (!(!R || e.disabled)) return R.addEventListener(vh, b), () => R.removeEventListener(vh, b);
  }, [w, e.onSelect, e.disabled]);
  function b() {
    var R, A;
    _(), (A = (R = p.current).onSelect) == null || A.call(R, m.current);
  }
  function _() {
    h.setState("value", m.current, !0);
  }
  if (!w) return null;
  let { disabled: S, value: C, onSelect: M, forceMount: E, keywords: N, ...D } = e;
  return x.createElement($e.div, { ref: Qo(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!S, "aria-selected": !!g, "data-disabled": !!S, "data-selected": !!g, onPointerMove: S || u.getDisablePointerSelection() ? void 0 : _, onClick: S ? void 0 : b }, e.children);
}), m8 = x.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = kt(), u = x.useRef(null), p = x.useRef(null), f = kt(), m = Ga(), h = uo((w) => s || m.filter() === !1 ? !0 : w.search ? w.filtered.groups.has(c) : !0);
  ti(() => m.group(c), []), J_(c, u, [e.value, e.heading, p]);
  let g = x.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return x.createElement($e.div, { ref: Qo(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && x.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), Ku(e, (w) => x.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, x.createElement(q_.Provider, { value: g }, w))));
}), g8 = x.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = x.useRef(null), a = uo((c) => !c.search);
  return !r && !a ? null : x.createElement($e.div, { ref: Qo(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), y8 = x.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Tm(), c = uo((f) => f.search), u = uo((f) => f.selectedItemId), p = Ga();
  return x.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), x.createElement($e.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), v8 = x.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = x.useRef(null), c = x.useRef(null), u = uo((f) => f.selectedItemId), p = Ga();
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
  }, []), x.createElement($e.div, { ref: Qo(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, Ku(e, (f) => x.createElement("div", { ref: Qo(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), x8 = x.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return x.createElement(N2, { open: r, onOpenChange: i }, x.createElement(R2, { container: c }, x.createElement(I2, { "cmdk-overlay": "", className: s }), x.createElement(j2, { "aria-label": e.label, "cmdk-dialog": "", className: a }, x.createElement(Q_, { ref: t, ...u }))));
}), w8 = x.forwardRef((e, t) => uo((r) => r.filtered.count === 0) ? x.createElement($e.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), b8 = x.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return x.createElement($e.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, Ku(e, (c) => x.createElement("div", { "aria-hidden": !0 }, c)));
}), xs = Object.assign(Q_, { List: v8, Item: h8, Input: y8, Group: m8, Separator: g8, Dialog: x8, Empty: w8, Loading: b8 });
function k8(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function _8(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function Z_(e) {
  let t = x.useRef(e);
  return ti(() => {
    t.current = e;
  }), t;
}
var ti = typeof window > "u" ? x.useEffect : x.useLayoutEffect;
function Yi(e) {
  let t = x.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function uo(e) {
  let t = Tm(), r = () => e(t.snapshot());
  return x.useSyncExternalStore(t.subscribe, r, r);
}
function J_(e, t, r, i = []) {
  let s = x.useRef(), a = Ga();
  return ti(() => {
    var c;
    let u = (() => {
      var f;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (f = m.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (c = t.current) == null || c.setAttribute(Ui, u), s.current = u;
  }), s;
}
var S8 = () => {
  let [e, t] = x.useState(), r = Yi(() => /* @__PURE__ */ new Map());
  return ti(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function C8(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function Ku({ asChild: e, children: t }, r) {
  return e && x.isValidElement(t) ? x.cloneElement(C8(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var E8 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const N8 = n8(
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
), Ue = x.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? lT : "button";
  return /* @__PURE__ */ v.jsx(c, { ref: a, type: "button", className: Be(N8({ variant: t, size: r }), e), ...s });
}), Dm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Ft = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("input", { ref: r, className: Be(Dm, "h-9", e), ...t })
), eS = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("textarea", { ref: r, className: Be(Dm, "min-h-16 py-2", e), ...t })
);
function wr({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = x.useState(null);
  return /* @__PURE__ */ v.jsx(
    Ft,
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
function Wt({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ v.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ v.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function xh({ className: e, ...t }) {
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
function M8(e) {
  return /* @__PURE__ */ v.jsx(
    OO,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ v.jsx($O, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Am = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Pc = "__none__";
function ts({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ v.jsxs(aO, { value: e || Pc, onValueChange: (a) => t(a === Pc ? "" : a), children: [
    /* @__PURE__ */ v.jsxs(
      cO,
      {
        className: Be(Dm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ v.jsx(dO, { placeholder: s }),
          /* @__PURE__ */ v.jsx(TE, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ v.jsx(mO, { children: /* @__PURE__ */ v.jsx(
      gO,
      {
        position: "popper",
        sideOffset: 4,
        className: Be(Am, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ v.jsx(_O, { className: "p-1", children: r.map((a) => /* @__PURE__ */ v.jsxs(
          EO,
          {
            value: a.value || Pc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx(NO, { children: a.label }),
              /* @__PURE__ */ v.jsx(PO, { className: "absolute right-2", children: /* @__PURE__ */ v.jsx(Xx, { className: "size-4" }) })
            ]
          },
          a.value || Pc
        )) })
      }
    ) })
  ] });
}
const P8 = Lz, R8 = Fz;
function I8({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(Bz, { children: /* @__PURE__ */ v.jsx(
    Wz,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Be(Am, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function tS({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(xs, { className: Be("flex flex-col overflow-hidden", e), ...t });
}
function nS(e) {
  return /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ v.jsx(Ch, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ v.jsx(
      xs.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function rS({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(xs.List, { className: Be("max-h-72 overflow-y-auto p-1", e), ...t });
}
function oS(e) {
  return /* @__PURE__ */ v.jsx(xs.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function j8(e) {
  return /* @__PURE__ */ v.jsx(
    xs.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function wh({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    xs.Item,
    {
      className: Be(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function qu({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ v.jsx(N2, { open: e, onOpenChange: t, children: /* @__PURE__ */ v.jsxs(R2, { children: [
    /* @__PURE__ */ v.jsx(I2, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ v.jsxs(
      j2,
      {
        "aria-describedby": void 0,
        className: Be(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ v.jsx(wD, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ v.jsx(bD, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ v.jsxs(_D, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ v.jsx(oi, { className: "size-4" }),
            /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const T8 = Pz, D8 = Iz;
function A8(e) {
  return /* @__PURE__ */ v.jsx(jz, { children: /* @__PURE__ */ v.jsx(Dz, { sideOffset: 4, align: "end", className: Be(Am, "min-w-48 p-1"), ...e }) });
}
function la({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    Az,
    {
      className: Be(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const z8 = YO;
function ds({ label: e, children: t }) {
  return /* @__PURE__ */ v.jsxs(XO, { children: [
    /* @__PURE__ */ v.jsx(KO, { asChild: !0, children: t }),
    /* @__PURE__ */ v.jsx(ZO, { children: /* @__PURE__ */ v.jsx(
      JO,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const O8 = {
  entity: kh,
  entities: SE,
  entity_info: XE,
  number_constant: Wc,
  text_constant: ha,
  bool_constant: EN,
  clock: LE,
  current_value: Fw,
  add: ri,
  multiply: oi,
  subtract: eN,
  divide: HE,
  modulo: cN,
  power: vN,
  percentage: nN,
  function: yN,
  round: bN,
  clamp: xE,
  map_range: fN,
  agg_sum: Xw,
  agg_mean: RE,
  agg_median: Sh,
  agg_min: mE,
  agg_max: yE,
  agg_spread: vE,
  agg_stdev: jE,
  count_true: QE,
  count_available: ZE,
  integral: PE,
  window: IE,
  derivative: MN,
  low_pass: jN,
  delta: PN,
  counter: wN,
  on_time: CN,
  on_delay: pE,
  off_delay: SN,
  hysteresis: gE,
  latch: rN,
  sample_hold: NE,
  compare: zE,
  between: kE,
  and: hE,
  or: YE,
  xor: FE,
  not: wE,
  if: gN,
  lookup: xN,
  default: KE,
  is_available: OE,
  to_number: _E,
  to_bool: Uc,
  format: CE,
  text_transform: ME,
  text_contains: kN,
  jinja: $E,
  trigger_on: sN,
  trigger_off: iN,
  trigger_press: Mw,
  trigger_set: mN,
  call_service: Ap,
  branch: UE,
  wait: GE,
  output: _w
}, L8 = {
  input: kh,
  math: EE,
  stats: Xw,
  time: fu,
  logic: hN,
  text: ha,
  event: Ap,
  action: Ap,
  output: _w
};
function du({ type: e, category: t, className: r }) {
  const i = O8[e] ?? L8[t] ?? kh, s = Zh[t];
  return /* @__PURE__ */ v.jsx(
    "span",
    {
      className: Be("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ v.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const $8 = {
  light: qE,
  switch: Uc,
  input_boolean: Uc,
  binary_sensor: Sh,
  sensor: fu,
  number: Wc,
  input_number: Wc,
  climate: _N,
  fan: WE,
  lock: JE,
  person: xy,
  device_tracker: xy,
  select: Dp,
  input_select: Dp,
  text: ha,
  input_text: ha,
  notify: bE
}, Pp = 80, xx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function F8(e, t, r) {
  const i = xx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = xx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const Qu = (e) => String(e.attributes.friendly_name ?? e.entity_id), iS = (e) => `${e.state}${e.attributes.unit_of_measurement ? ` ${e.attributes.unit_of_measurement}` : ""}`, sS = x.createContext(null);
function aS() {
  const e = x.useContext(sS);
  return (t, r) => {
    if (!e) return r ? iS(r) : "?";
    const i = e[t];
    return i ? Nu(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function zm({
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
  const [f, m] = x.useState(!1), [h, g] = x.useState(""), w = x.useMemo(() => f ? r() : [], [f]), b = x.useMemo(() => F8(w, h, c), [w, h]), _ = p && h.trim() && !w.includes(h.trim()) ? h.trim() : null, S = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ v.jsxs(
    P8,
    {
      open: f,
      onOpenChange: (C) => {
        m(C), g("");
      },
      children: [
        /* @__PURE__ */ v.jsx(R8, { asChild: !0, children: e }),
        /* @__PURE__ */ v.jsx(I8, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ v.jsxs(tS, { shouldFilter: !1, children: [
          /* @__PURE__ */ v.jsx(nS, { value: h, onValueChange: g, placeholder: t }),
          /* @__PURE__ */ v.jsxs(rS, { className: "nowheel", children: [
            /* @__PURE__ */ v.jsx(oS, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ v.jsxs(wh, { value: `custom:${_}`, onSelect: () => S(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            b.slice(0, Pp).map((C) => /* @__PURE__ */ v.jsxs(wh, { value: C, onSelect: () => S(C), children: [
              a(C),
              /* @__PURE__ */ v.jsx(Xx, { className: Be("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Pp && /* @__PURE__ */ v.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Pp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function lS({ entityId: e }) {
  const t = bn((i) => i.states[e]), r = $8[e.split(".")[0]] ?? fu;
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsx("span", { className: "truncate", children: t ? Qu(t) : e }),
      /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ v.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: iS(t) })
  ] });
}
function cS() {
  const e = bn((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? Qu(e.states[t]) : ""}`
  };
}
const Om = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function H8({ value: e, onChange: t }) {
  const r = bn((a) => a.states[e]), i = cS(), s = aS();
  return /* @__PURE__ */ v.jsx(
    zm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ v.jsx(lS, { entityId: a }),
      trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Om, children: [
        e ? /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ v.jsx("span", { className: "max-w-full truncate", children: r ? Qu(r) : e }),
          /* @__PURE__ */ v.jsx("span", { className: Be("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ v.jsx(_h, { className: "opacity-50" })
      ] })
    }
  );
}
function V8({ value: e, onChange: t }) {
  const r = cS(), i = bn((c) => c.states), s = aS(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? Qu(i[c]) : c }),
      /* @__PURE__ */ v.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ v.jsx(oi, {}) })
    ] }, c)),
    /* @__PURE__ */ v.jsx(
      zm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ v.jsx(lS, { entityId: c }),
        trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Om, children: [
          /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ v.jsx(_h, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function B8({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = bn((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ v.jsx(
    ts,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function W8({ value: e, onChange: t }) {
  const r = bn((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ v.jsx(
    zm,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ v.jsx(oN, { className: "text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ v.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Om, children: [
        /* @__PURE__ */ v.jsx("span", { className: Be("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ v.jsx(_h, { className: "opacity-50" })
      ] })
    }
  );
}
const uS = x.createContext({ defs: {}, preview: null, duplicate: () => {
} }), dS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function Zu({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ v.jsx(
    Sa,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Pe.Left : Pe.Right,
      className: Be(t === "exec" && "exec"),
      style: { background: Hk[t] }
    }
  );
}
const Ir = "nodrag h-7 px-2 text-xs";
function Rp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ v.jsx(Zu, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ v.jsx("span", { className: Be("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ v.jsx(
      wr,
      {
        className: Be(Ir, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ v.jsx(
      ts,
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
      Ft,
      {
        className: Be(Ir, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function U8({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ v.jsx(
      "span",
      {
        className: Be(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: zn(t),
        children: zn(t)
      }
    ),
    /* @__PURE__ */ v.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ v.jsx(Zu, { id: e.id, type: e.type, side: "out" })
  ] });
}
function fS(e) {
  const { setEdges: t } = ps();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function Y8({ value: e, onCommit: t }) {
  const [r, i] = x.useState(e);
  return x.useEffect(() => i(e), [e]), /* @__PURE__ */ v.jsx(
    Ft,
    {
      className: Ir,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function G8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = fS(e);
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ v.jsx(Zu, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        Y8,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, m) => m === u ? p : f)));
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
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ v.jsx(oi, {})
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
          /* @__PURE__ */ v.jsx(ri, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function X8({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ v.jsx(Ft, { className: Ir, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ v.jsx(Ft, { className: Ir, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ v.jsx(oi, {}) })
    ] }, c)),
    /* @__PURE__ */ v.jsxs(Ue, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(ri, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function K8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = bn((m) => {
    var w, b;
    const [h, g] = a.split(".");
    return (b = (w = m.services[h]) == null ? void 0 : w[g]) == null ? void 0 : b.fields;
  }), u = fS(e), p = `fields-${e}`, f = (m, h) => r("data", s.map((g, w) => w === m ? { ...g, ...h } : g));
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ v.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((m) => /* @__PURE__ */ v.jsx("option", { value: m }, m)) }),
    s.map((m, h) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ v.jsx(Zu, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        Ft,
        {
          className: Ir,
          list: p,
          placeholder: "champ",
          value: m.key,
          onChange: (g) => {
            const w = g.target.value;
            m.key && u(`data:${m.key}`, w ? `data:${w}` : null), f(h, { key: w });
          }
        }
      ),
      i.has(`data:${m.key}`) ? /* @__PURE__ */ v.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ v.jsx(Ft, { className: Ir, placeholder: "valeur", value: m.value, onChange: (g) => f(h, { value: g.target.value }) }),
      /* @__PURE__ */ v.jsx(
        Ue,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((g, w) => w !== h));
          },
          children: /* @__PURE__ */ v.jsx(oi, {})
        }
      )
    ] }, h)),
    /* @__PURE__ */ v.jsxs(Ue, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(ri, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function q8(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ v.jsx(
        H8,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ v.jsx(V8, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ v.jsx(B8, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ v.jsx(W8, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ v.jsx(ts, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ v.jsx(wr, { className: Ir, value: s, onChange: a });
    case "boolean":
      return /* @__PURE__ */ v.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ v.jsx(M8, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ v.jsx(
        eS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ v.jsx(X8, { ...e });
    case "ports":
      return /* @__PURE__ */ v.jsx(G8, { ...e });
    case "service_data":
      return /* @__PURE__ */ v.jsx(K8, { ...e });
    default:
      return /* @__PURE__ */ v.jsx(Ft, { className: Ir, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const Q8 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function Z8({ id: e, data: t, selected: r }) {
  var B, Q, G, q;
  const { defs: i, preview: s, duplicate: a } = x.useContext(uS), { updateNodeData: c, deleteElements: u } = ps(), p = gj(), f = Fe(
    (U) => U.edges.filter((I) => I.target === e).map((I) => I.targetHandle).sort().join(`
`)
  ), m = new Set(f ? f.split(`
`) : []), h = i[t.type], g = h ? { ...dS(h), ...t.config } : t.config, w = Object.keys(g).filter((U) => g[U] !== void 0 && g[U] !== ""), b = [...m, ...w].map((U) => {
    var I;
    return (I = /^in(\d+)$/.exec(U)) == null ? void 0 : I[1];
  }).filter(Boolean).map(Number), _ = h != null && h.variadic ? Math.max(2, (b.length ? Math.max(...b) + 1 : 0) + 1) : 0, S = `${_}|${JSON.stringify(g.attributes)}|${JSON.stringify((Q = (B = g.data) == null ? void 0 : B.map) == null ? void 0 : Q.call(B, (U) => U.key))}`, C = x.useRef(S);
  if (x.useEffect(() => {
    C.current !== S && (C.current = S, p(e));
  }, [S]), !h)
    return /* @__PURE__ */ v.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const M = (U, I) => c(e, (W) => ({ config: { ...W.data.config, [U]: I } })), E = Zh[h.category], N = (s == null ? void 0 : s.errors[e]) ?? ((G = s == null ? void 0 : s.runtime_errors) == null ? void 0 : G[e]), D = s == null ? void 0 : s.outputs[e], R = h.inputs.filter((U) => U.kind === "exec"), A = h.inputs.filter((U) => U.kind === "value"), O = t.type === "output" && ((q = s == null ? void 0 : s.result) != null && q.has_value) ? s.result : null;
  return /* @__PURE__ */ v.jsxs(
    "div",
    {
      className: Be(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        N && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ v.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${E}14` }, children: [
          /* @__PURE__ */ v.jsx(du, { type: h.type, category: h.category }),
          /* @__PURE__ */ v.jsx(ds, { label: h.description, children: /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: h.label }) }),
          N && /* @__PURE__ */ v.jsx(ds, { label: N, children: /* @__PURE__ */ v.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ v.jsx(d1, { className: "size-4" }) }) }),
          /* @__PURE__ */ v.jsxs("span", { className: Be("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ v.jsx(iw, {}) }),
            /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => u({ nodes: [{ id: e }] }), children: /* @__PURE__ */ v.jsx(oi, {}) })
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          R.map((U) => /* @__PURE__ */ v.jsx(Rp, { port: U, connected: !0, label: U.label || "Exécuter", value: null }, U.id)),
          A.map((U) => /* @__PURE__ */ v.jsx(
            Rp,
            {
              port: U,
              connected: m.has(U.id),
              label: U.label,
              value: g[U.id],
              onChange: (I) => M(U.id, I)
            },
            U.id
          )),
          Array.from({ length: _ }, (U, I) => /* @__PURE__ */ v.jsx(
            Rp,
            {
              port: { id: `in${I}`, type: h.variadic, default: null, optional: !m.has(`in${I}`) },
              connected: m.has(`in${I}`),
              label: Q8(I),
              literal: !0,
              value: g[`in${I}`],
              onChange: (W) => M(`in${I}`, W)
            },
            `in${I}`
          )),
          h.params.length > 0 && /* @__PURE__ */ v.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: h.params.map((U) => /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ v.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: U.label }),
            /* @__PURE__ */ v.jsx(q8, { nodeId: e, param: U, config: g, set: M, connected: m }),
            U.help && /* @__PURE__ */ v.jsx("span", { className: "text-[11px] text-muted-foreground", children: U.help })
          ] }, U.id)) }),
          h.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ v.jsx("div", { className: Be("flex flex-col gap-1", (h.params.length > 0 || A.length > 0 || _ > 0) && "mt-1 border-t pt-2"), children: h.outputs.map((U) => /* @__PURE__ */ v.jsx(U8, { port: U, value: D == null ? void 0 : D[U.id], hasPreview: !!D }, U.id)) }),
          O && /* @__PURE__ */ v.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ v.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ v.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: zn(O.value), children: O.available === !1 ? "indisponible" : zn(O.value) })
          ] }),
          N && /* @__PURE__ */ v.jsx("div", { className: "px-3 text-xs text-destructive", children: N })
        ] })
      ]
    }
  );
}
const J8 = x.memo(Z8), eL = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], Xi = () => Date.now() / 1e3;
function tL(e, t) {
  const [r, i] = x.useState(null), [s, a] = x.useState(null), [c, u] = x.useState(0), [p, f] = x.useState(!1), [m, h] = x.useState(null);
  x.useEffect(() => {
    if (!r) return;
    let w = !1;
    f(!0);
    const b = setTimeout(async () => {
      const { id: _, platform: S, options: C, graph: M } = e();
      try {
        const E = await Lo({
          type: "hanode/history",
          flow: { id: _ ?? null, platform: S, options: C, graph: M },
          start: r.end - r.hours * 3600,
          end: r.end,
          ...r.at ? { at: r.at } : {}
        });
        if (w) return;
        a(E), h(null);
      } catch (E) {
        w || h($o(E));
      }
      w || f(!1);
    }, 300);
    return () => {
      w = !0, clearTimeout(b);
    };
  }, [r, t]);
  const g = x.useMemo(() => {
    const w = (s == null ? void 0 : s.frames) ?? [];
    let b = 0;
    return w.forEach((_, S) => {
      Math.abs(_.t - c) < Math.abs(w[b].t - c) && (b = S);
    }), b;
  }, [s, c]);
  return {
    active: r !== null,
    hours: (r == null ? void 0 : r.hours) ?? 24,
    data: s,
    index: g,
    frame: r ? (s == null ? void 0 : s.frames[g]) ?? null : null,
    cursor: c,
    loading: p,
    error: m,
    open() {
      const w = Xi();
      u(w), i({ hours: 24, end: w });
    },
    close() {
      i(null), a(null), h(null);
    },
    setRange(w) {
      const b = Xi(), _ = Math.max(b - w * 3600, c);
      u(_), i({ hours: w, end: b, at: _ });
    },
    seek(w) {
      const b = s == null ? void 0 : s.frames[Math.max(0, Math.min(w, s.frames.length - 1))];
      b && u(b.t);
    },
    goTo(w) {
      if (!r) return;
      const b = Math.min(w, Xi()), S = b >= r.end - r.hours * 3600 && b <= r.end ? r.end : Math.min(Xi(), b + r.hours * 1800);
      u(b), i({ hours: r.hours, end: S, at: b });
    }
  };
}
const Rc = (e) => String(e).padStart(2, "0"), wx = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Rc(t.getMonth() + 1)}-${Rc(t.getDate())}T${Rc(t.getHours())}:${Rc(t.getMinutes())}`;
}, Bc = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
}), Ic = 1e3, Qn = 48;
function nL({ values: e, index: t, onSeek: r }) {
  const i = e.map((b) => typeof b == "number" ? b : null), s = e.filter((b) => b != null), a = s.length > 0 && s.every((b) => typeof b == "number"), c = i.filter((b) => b !== null), u = Math.min(...c), p = Math.max(...c), f = Ic / Math.max(1, e.length - 1), m = (b) => p === u ? Qn / 2 : Qn - 3 - (b - u) / (p - u) * (Qn - 6);
  let h = "";
  if (a) {
    let b = null;
    i.forEach((_, S) => {
      _ !== null ? h += b === null ? `M${S * f},${m(_)}` : `H${S * f}V${m(_)}` : b !== null && (h += `H${S * f}`), b = _;
    });
  }
  const g = [];
  a || e.forEach((b, _) => {
    const S = g[g.length - 1];
    S && zn(S.value) === zn(b) ? S.to = _ : g.push({ from: _, to: _, value: b });
  });
  const w = (b) => {
    const _ = b.currentTarget.getBoundingClientRect();
    r(Math.round((b.clientX - _.left) / _.width * (e.length - 1)));
  };
  return /* @__PURE__ */ v.jsxs("div", { className: "flex items-stretch gap-2", children: [
    /* @__PURE__ */ v.jsx("div", { className: "flex w-14 shrink-0 flex-col justify-between text-right text-[10px] text-muted-foreground", children: a && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx("span", { className: "truncate", children: zn(p) }),
      /* @__PURE__ */ v.jsx("span", { className: "truncate", children: zn(u) })
    ] }) }),
    /* @__PURE__ */ v.jsxs(
      "svg",
      {
        viewBox: `0 0 ${Ic} ${Qn}`,
        preserveAspectRatio: "none",
        className: "mx-2 h-12 min-w-0 flex-1 cursor-crosshair touch-none overflow-visible",
        onPointerDown: (b) => {
          b.currentTarget.setPointerCapture(b.pointerId), w(b);
        },
        onPointerMove: (b) => b.buttons === 1 && w(b),
        children: [
          /* @__PURE__ */ v.jsx("rect", { width: Ic, height: Qn, fill: "transparent" }),
          /* @__PURE__ */ v.jsx("line", { x1: 0, x2: Ic, y1: Qn, y2: Qn, stroke: "hsl(var(--border))", vectorEffect: "non-scaling-stroke" }),
          a ? /* @__PURE__ */ v.jsx("path", { d: h, fill: "none", stroke: "#3b82f6", strokeWidth: 2, strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" }) : g.map(
            (b, _) => b.value !== null && b.value !== void 0 && /* @__PURE__ */ v.jsx(
              "rect",
              {
                x: b.from * f,
                width: Math.max(1, (b.to - b.from + 1) * f - 2),
                y: b.value === !1 ? Qn - 6 : 8,
                height: b.value === !1 ? 6 : Qn - 8,
                fill: "#3b82f6",
                opacity: b.value === !0 || _ % 2 === 0 ? 0.7 : 0.4,
                children: /* @__PURE__ */ v.jsx("title", { children: zn(b.value) })
              },
              b.from
            )
          ),
          /* @__PURE__ */ v.jsx(
            "line",
            {
              x1: t * f,
              x2: t * f,
              y1: -4,
              y2: Qn,
              stroke: "hsl(var(--foreground))",
              strokeWidth: 1.5,
              vectorEffect: "non-scaling-stroke"
            }
          )
        ]
      }
    )
  ] });
}
function rL({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: c } = e, u = bn((b) => b.states), [p, f] = x.useState(null), m = (r == null ? void 0 : r.frames) ?? [], h = m.map((b) => t.pick(b) ?? null), g = (s == null ? void 0 : s.t) ?? a, w = x.useRef(null);
  return x.useEffect(() => {
    var b;
    return (b = w.current) == null ? void 0 : b.focus();
  }, [r === null]), /* @__PURE__ */ v.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ v.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: eL.map((b) => /* @__PURE__ */ v.jsx(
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
      /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ v.jsx(DE, {}) }),
      /* @__PURE__ */ v.jsx(
        Ft,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: p ?? wx(g),
          max: wx(Xi()),
          onChange: (b) => {
            f(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > Xi() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => f(null)
        }
      ),
      /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ v.jsx(AE, {}) }),
      /* @__PURE__ */ v.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ v.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ v.jsx("span", { className: "font-mono font-semibold", children: s ? zn(t.pick(s)) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ v.jsx(ds, { label: r.warnings.map((b) => /* @__PURE__ */ v.jsx("div", { children: b }, b)), children: /* @__PURE__ */ v.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ v.jsx(d1, { className: "size-4" }) }) }),
      /* @__PURE__ */ v.jsxs(Ue, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ v.jsx(aN, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ v.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(nL, { values: h, index: i, onSeek: e.seek }),
      /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ v.jsx("span", { className: "w-14 shrink-0" }),
        /* @__PURE__ */ v.jsx(
          "input",
          {
            ref: w,
            type: "range",
            "aria-label": "Instant affiché",
            "aria-valuetext": Bc(g),
            className: "h-4 min-w-0 flex-1 cursor-pointer accent-primary",
            min: 0,
            max: Math.max(0, m.length - 1),
            value: i,
            onChange: (b) => e.seek(Number(b.target.value))
          }
        )
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "flex justify-between pl-16 text-[10px] text-muted-foreground", children: [
        /* @__PURE__ */ v.jsx("span", { children: r && Bc(r.start) }),
        /* @__PURE__ */ v.jsx("span", { children: r && Bc(r.end) })
      ] })
    ] }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ v.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, _]) => {
      var S;
      return /* @__PURE__ */ v.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ v.jsxs("span", { className: "text-muted-foreground", children: [
          ((S = u[b]) == null ? void 0 : S.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ v.jsx("span", { className: "font-mono font-medium", children: Nu(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const oL = 5;
function iL(e) {
  const [t, r] = x.useState(null), i = x.useRef(!1), s = x.useRef();
  return x.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var g;
    if (p.button !== 0) return;
    (g = s.current) == null || g.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (w) => {
      !i.current && Math.hypot(w.clientX - p.clientX, w.clientY - p.clientY) < oL || (i.current = !0, r({ def: u, x: w.clientX, y: w.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", m), r(null);
    }, h = (w) => {
      m(), i.current && e(u.type, w.clientX, w.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", h), window.addEventListener("pointercancel", m), s.current = m;
  }, wasDragged: (u) => u > 0 && i.current };
}
const sL = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function aL({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = x.useState(""), u = iL(i);
  return /* @__PURE__ */ v.jsxs("aside", { className: Be("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ v.jsx(Ch, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Ft, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => c(p.target.value) })
    ] }),
    /* @__PURE__ */ v.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((m) => m.category === p.id && sL(m, a));
      return f.length ? /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: p.label }),
        f.map((m) => /* @__PURE__ */ v.jsx(ds, { label: m.description, children: /* @__PURE__ */ v.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (h) => u.start(m, h),
            onClick: (h) => !u.wasDragged(h.detail) && r(m.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx(du, { type: m.type, category: m.category }),
              /* @__PURE__ */ v.jsx("span", { className: "truncate", children: m.label })
            ]
          }
        ) }, m.type))
      ] }, p.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ v.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ v.jsx(du, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function lL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ v.jsx(qu, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ v.jsxs(
    tS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ v.jsx(nS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ v.jsxs(rS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ v.jsx(oS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ v.jsx(j8, { heading: a.label, children: c.map((u) => /* @__PURE__ */ v.jsxs(
              wh,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ v.jsx(du, { type: u.type, category: u.category }),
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
const cL = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "s", "min", "h"];
function uL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = (h) => s({ options: { ...c, ...h } }), p = i.device_classes[a], f = (h) => [{ value: "", label: "Aucune" }, ...h.map((g) => ({ value: g, label: g }))], m = a === "sensor" || a === "number";
  return /* @__PURE__ */ v.jsxs(
    qu,
    {
      side: !0,
      open: e,
      onOpenChange: (h) => !h && t(),
      title: "Réglages de l'entité",
      description: `${qo[a].label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ v.jsx(Wt, { label: "Nom", children: /* @__PURE__ */ v.jsx(Ft, { value: r.name, onChange: (h) => s({ name: h.target.value }) }) }),
        /* @__PURE__ */ v.jsx(Wt, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ v.jsx(Ft, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (h) => u({ icon: h.target.value }) }) }),
        p && /* @__PURE__ */ v.jsx(Wt, { label: "Classe d'appareil", children: /* @__PURE__ */ v.jsx(ts, { value: c.device_class ?? "", onChange: (h) => u({ device_class: h || null }), options: f(p) }) }),
        m && /* @__PURE__ */ v.jsxs(Wt, { label: "Unité", children: [
          /* @__PURE__ */ v.jsx(Ft, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (h) => u({ unit_of_measurement: h.target.value }) }),
          /* @__PURE__ */ v.jsx("datalist", { id: "hanode-units", children: cL.map((h) => /* @__PURE__ */ v.jsx("option", { value: h }, h)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(Wt, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ v.jsx(ts, { value: c.state_class ?? "", onChange: (h) => u({ state_class: h || null }), options: f(i.state_classes) }) }),
          /* @__PURE__ */ v.jsx(Wt, { label: "Décimales affichées", children: /* @__PURE__ */ v.jsx(wr, { value: c.precision, onChange: (h) => u({ precision: h === null ? null : Math.max(0, Math.min(10, Math.round(h))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ v.jsx(Wt, { label: "Minimum", children: /* @__PURE__ */ v.jsx(wr, { value: c.min, placeholder: "0", onChange: (h) => u({ min: h }) }) }),
            /* @__PURE__ */ v.jsx(Wt, { label: "Maximum", children: /* @__PURE__ */ v.jsx(wr, { value: c.max, placeholder: "100", onChange: (h) => u({ max: h }) }) }),
            /* @__PURE__ */ v.jsx(Wt, { label: "Pas", children: /* @__PURE__ */ v.jsx(wr, { value: c.step, placeholder: "1", onChange: (h) => u({ step: h }) }) })
          ] }),
          /* @__PURE__ */ v.jsx(Wt, { label: "Affichage", children: /* @__PURE__ */ v.jsx(
            ts,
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
        a === "select" && /* @__PURE__ */ v.jsx(Wt, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ v.jsx(
          eS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (h) => u({ options: h.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ v.jsx(Wt, { label: "Longueur min.", children: /* @__PURE__ */ v.jsx(wr, { value: c.min_length, placeholder: "0", onChange: (h) => u({ min_length: h }) }) }),
          /* @__PURE__ */ v.jsx(Wt, { label: "Longueur max.", children: /* @__PURE__ */ v.jsx(wr, { value: c.max_length, placeholder: "255", onChange: (h) => u({ max_length: h }) }) })
        ] }),
        /* @__PURE__ */ v.jsx(Wt, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ v.jsx(wr, { value: c.update_interval, placeholder: "10", onChange: (h) => u({ update_interval: h }) }) }),
        /* @__PURE__ */ v.jsx(Ue, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const dL = { hanode: J8 }, Ip = (e) => e.nodes.map((t) => ({
  id: t.id,
  type: "hanode",
  position: t.position,
  data: { type: t.type, config: t.config }
})), fL = (e, t) => ({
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
}), Lm = (e) => JSON.stringify([e.name, e.options, e.graph]);
let jp = null;
function pL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function hL(e) {
  var At;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = x.useMemo(() => Object.fromEntries(t.catalog.nodes.map((le) => [le.type, le])), [t]), f = x.useMemo(
    () => t.catalog.nodes.filter((le) => !le.platforms || le.platforms.includes(r.platform)),
    [t, r.platform]
  ), [m, h, g] = yj(Ip(r.graph)), [w, b, _] = vj(r.graph.edges), { screenToFlowPosition: S } = ps(), C = x.useRef(null), [M, E] = x.useState(!1), [N, D] = x.useState(!1), [R, A] = x.useState(null), [O, B] = x.useState(null), [Q, G] = x.useState(null), q = x.useMemo(() => fL(m, w), [m, w]), U = JSON.stringify(q);
  x.useEffect(() => {
    U !== JSON.stringify(r.graph) && a({ ...r, graph: q });
  }, [U]);
  const I = x.useRef(r);
  I.current = { ...r, graph: q };
  const W = x.useCallback(async () => {
    const { id: le, platform: ve, options: Ee, graph: Ae } = I.current;
    try {
      B(await Lo({ type: "hanode/preview", flow: { id: le ?? null, platform: ve, options: Ee, graph: Ae } })), G(null);
    } catch (He) {
      B(null), G($o(He));
    }
  }, []), $ = JSON.stringify([q.nodes.map((le) => [le.id, le.type, le.config]), q.edges, r.options]);
  x.useEffect(() => {
    const le = setTimeout(W, 200);
    return () => clearTimeout(le);
  }, [$]), x.useEffect(() => {
    const le = setInterval(() => document.visibilityState === "visible" && W(), 2e3);
    return () => clearInterval(le);
  }, []);
  const H = tL(() => I.current, $), L = H.frame, F = x.useMemo(
    () => H.active ? L && { ...L, action_error: null } : O,
    [H.active, L, O]
  ), T = m.find((le) => le.selected && le.data.type !== "output"), j = (At = p[(T == null ? void 0 : T.data.type) ?? ""]) == null ? void 0 : At.outputs.find((le) => le.kind === "value"), z = T && j ? {
    label: `${p[T.data.type].label} (${j.label.toLowerCase()})`,
    pick: (le) => {
      var ve;
      return (ve = le.outputs[T.id]) == null ? void 0 : ve[j.id];
    }
  } : { label: "Résultat", pick: (le) => {
    var ve;
    return (ve = le.result) == null ? void 0 : ve.value;
  } }, ee = x.useRef({ past: [], future: [], current: U }), [, re] = x.useState(0);
  x.useEffect(() => {
    const le = setTimeout(() => {
      const ve = ee.current;
      ve.current !== U && (ve.past = [...ve.past.slice(-99), ve.current], ve.future = [], ve.current = U, re((Ee) => Ee + 1));
    }, 350);
    return () => clearTimeout(le);
  }, [U]);
  const J = x.useCallback((le) => {
    const ve = ee.current, Ae = (le === "undo" ? ve.past : ve.future).pop();
    if (Ae === void 0) return;
    (le === "undo" ? ve.future : ve.past).push(ve.current), ve.current = Ae;
    const He = JSON.parse(Ae);
    h(Ip(He)), b(He.edges), re((Ye) => Ye + 1);
  }, []), Z = () => {
    const le = C.current.getBoundingClientRect();
    return S({ x: le.x + le.width / 2, y: le.y + le.height / 2 });
  }, se = (le, ve, Ee) => {
    var Cn, Pt, pn, En;
    const Ae = p[le];
    if (le === "output" && m.some((pt) => pt.data.type === "output")) return;
    const He = ve ?? Z(), Ye = ve ? 0 : m.length % 6 * 24, Bn = {
      id: _r(),
      type: "hanode",
      position: { x: He.x - (ve ? 0 : 128) + Ye, y: He.y - (ve ? 20 : 80) + Ye },
      data: { type: le, config: dS(Ae) },
      selected: !0
    };
    if (h((pt) => [...pt.map((li) => ({ ...li, selected: !1 })), Bn]), !Ee) return;
    const Sn = m.find((pt) => pt.id === Ee.node), Jt = Ee.handle === "exec" || ((Pt = (Cn = p[(Sn == null ? void 0 : Sn.data.type) ?? ""]) == null ? void 0 : Cn.outputs.find((pt) => pt.id === Ee.handle)) == null ? void 0 : Pt.kind) === "exec", fn = Ee.side === "source" ? ((pn = Ae.inputs.find((pt) => pt.kind === "exec" === Jt)) == null ? void 0 : pn.id) ?? (!Jt && Ae.variadic ? "in0" : void 0) : (En = Ae.outputs.find((pt) => pt.kind === "exec" === Jt)) == null ? void 0 : En.id;
    fn && oe(
      Ee.side === "source" ? { source: Ee.node, sourceHandle: Ee.handle, target: Bn.id, targetHandle: fn } : { source: Bn.id, sourceHandle: fn, target: Ee.node, targetHandle: Ee.handle },
      Jt
    );
  }, K = (le, ve) => {
    var Ee, Ae, He;
    return ((He = (Ae = p[((Ee = m.find((Ye) => Ye.id === le)) == null ? void 0 : Ee.data.type) ?? ""]) == null ? void 0 : Ae.outputs.find((Ye) => Ye.id === ve)) == null ? void 0 : He.kind) === "exec";
  }, oe = (le, ve = K(le.source, le.sourceHandle)) => b(
    (Ee) => Yb(
      { ...le, id: _r() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ve ? Ee : Ee.filter((Ae) => !(Ae.target === le.target && Ae.targetHandle === le.targetHandle))
    )
  ), ae = (le) => {
    var fn, Cn;
    const { source: ve, target: Ee, sourceHandle: Ae, targetHandle: He } = le;
    if (!ve || !Ee || !Ae || !He || ve === Ee) return !1;
    const Ye = p[((fn = m.find((Pt) => Pt.id === Ee)) == null ? void 0 : fn.data.type) ?? ""], Bn = ((Cn = Ye == null ? void 0 : Ye.inputs.find((Pt) => Pt.id === He)) == null ? void 0 : Cn.kind) === "exec";
    if (!!K(ve, Ae) !== Bn) return !1;
    const Sn = [Ee], Jt = /* @__PURE__ */ new Set();
    for (; Sn.length; ) {
      const Pt = Sn.pop();
      if (Pt === ve) return !1;
      Jt.has(Pt) || (Jt.add(Pt), w.filter((pn) => pn.source === Pt).forEach((pn) => Sn.push(pn.target)));
    }
    return !0;
  }, ge = (le, ve) => {
    if (ve.isValid || ve.toNode || !ve.fromNode || !ve.fromHandle) return;
    const Ee = "changedTouches" in le ? le.changedTouches[0] : le;
    A({
      position: S({ x: Ee.clientX, y: Ee.clientY }),
      from: { node: ve.fromNode.id, handle: ve.fromHandle.id, side: ve.fromHandle.type }
    });
  }, me = (le) => {
    const ve = q.nodes.filter((Ae) => le.includes(Ae.id) && Ae.type !== "output"), Ee = new Set(ve.map((Ae) => Ae.id));
    return structuredClone({ nodes: ve, edges: q.edges.filter((Ae) => Ee.has(Ae.source) && Ee.has(Ae.target)) });
  }, ce = (le) => {
    const ve = le.nodes.filter((He) => f.some((Ye) => Ye.type === He.type)), Ee = new Map(ve.map((He) => [He.id, _r()])), Ae = ve.map((He) => ({
      ...structuredClone(He),
      id: Ee.get(He.id),
      position: { x: He.position.x + 32, y: He.position.y + 32 }
    }));
    h((He) => [
      ...He.map((Ye) => ({ ...Ye, selected: !1 })),
      ...Ip({ nodes: Ae }).map((Ye) => ({ ...Ye, selected: !0 }))
    ]), b((He) => [
      ...He,
      ...le.edges.filter((Ye) => Ee.has(Ye.source) && Ee.has(Ye.target)).map((Ye) => ({ ...Ye, id: _r(), source: Ee.get(Ye.source), target: Ee.get(Ye.target) }))
    ]);
  }, fe = () => m.filter((le) => le.selected).map((le) => le.id), xe = x.useRef(() => {
  });
  xe.current = (le) => {
    const ve = le.ctrlKey || le.metaKey, Ee = le.key.toLowerCase();
    if (ve && Ee === "s") {
      le.preventDefault(), i && c();
      return;
    }
    const Ae = le.target;
    if (!Ae.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ve && Ee === "z") J(le.shiftKey ? "redo" : "undo");
      else if (ve && Ee === "y") J("redo");
      else if (ve && Ee === "c") jp = me(fe());
      else if (ve && Ee === "v" && jp) ce(jp);
      else if (ve && Ee === "d") ce(me(fe()));
      else if (le.key === "Tab" && Ae === document.body) A({});
      else return;
      le.preventDefault();
    }
  }, x.useEffect(() => {
    const le = (ve) => xe.current(ve);
    return window.addEventListener("keydown", le), () => window.removeEventListener("keydown", le);
  }, []);
  const Te = (le, ve, Ee) => {
    var He;
    if (!((He = C.current) != null && He.contains(document.elementFromPoint(ve, Ee)))) return;
    const Ae = S({ x: ve, y: Ee });
    se(le, { x: Ae.x - 128, y: Ae.y - 20 });
  }, Re = x.useCallback((le) => ce(me([le])), [U]), tt = x.useMemo(() => ({ defs: p, preview: F, duplicate: Re }), [p, F, Re]), _t = x.useMemo(
    () => w.map((le) => {
      const ve = pL(p, m, le.source, le.sourceHandle);
      return { ...le, animated: ve === "exec", style: { stroke: Hk[ve] } };
    }),
    [w, p, m.map((le) => le.id).join()]
  ), dt = bn((le) => {
    var ve;
    return !!((ve = le.themes) != null && ve.darkMode);
  }), st = bn((le) => r.entity_id ? le.states[r.entity_id] : void 0), Tt = qo[r.platform].icon, Zt = x.useRef(null), [Dt, ft] = x.useState(null), Ht = Q ?? (O == null ? void 0 : O.action_error);
  return /* @__PURE__ */ v.jsx(uS.Provider, { value: tt, children: /* @__PURE__ */ v.jsxs(sS.Provider, { value: H.active ? (L == null ? void 0 : L.states) ?? {} : null, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(Cw, {}) }),
        /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: "Liste des entités", children: /* @__PURE__ */ v.jsx(tN, {}) }),
        /* @__PURE__ */ v.jsx(Tt, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ v.jsx(
          Ft,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (le) => a({ ...r, name: le.target.value })
          }
        ),
        /* @__PURE__ */ v.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: r.entity_id ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(xh, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-sm text-muted-foreground", children: st ? Nu(st.state, st.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ v.jsx(xh, { children: "brouillon" }) }),
        /* @__PURE__ */ v.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ v.jsx(ds, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !ee.current.past.length, onClick: () => J("undo"), children: /* @__PURE__ */ v.jsx(RN, {}) }) }),
          /* @__PURE__ */ v.jsx(ds, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !ee.current.future.length, onClick: () => J("redo"), children: /* @__PURE__ */ v.jsx(lN, {}) }) }),
          /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", size: "sm", onClick: () => E(!0), children: [
            /* @__PURE__ */ v.jsx(pN, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ v.jsxs(T8, { children: [
            /* @__PURE__ */ v.jsx(D8, { asChild: !0, children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", children: /* @__PURE__ */ v.jsx(BE, {}) }) }),
            /* @__PURE__ */ v.jsxs(A8, { children: [
              /* @__PURE__ */ v.jsxs(la, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ v.jsx(iw, {}),
                " Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ v.jsxs(la, { onSelect: () => Y3(r.name, { name: r.name, platform: r.platform, options: r.options, graph: q }), children: [
                /* @__PURE__ */ v.jsx(VE, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(la, { onSelect: () => {
                var le;
                return (le = Zt.current) == null ? void 0 : le.click();
              }, children: [
                /* @__PURE__ */ v.jsx(IN, {}),
                " Importer un JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(la, { disabled: !r.id, onSelect: () => ft("reset"), children: [
                /* @__PURE__ */ v.jsx(uN, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ v.jsxs(la, { className: "text-destructive", onSelect: () => ft("delete"), children: [
                /* @__PURE__ */ v.jsx(NN, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs(Ue, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ v.jsx(dN, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ v.jsx(
          "input",
          {
            ref: Zt,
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
      /* @__PURE__ */ v.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ v.jsx(aL, { info: t, nodes: f, onAdd: (le) => se(le), onDrop: Te, className: Be("hidden md:flex", N && "flex") }),
        /* @__PURE__ */ v.jsxs("div", { ref: C, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ v.jsxs(
            mj,
            {
              nodes: m,
              edges: _t,
              nodeTypes: dL,
              onNodesChange: g,
              onEdgesChange: _,
              onConnect: (le) => oe(le),
              onConnectEnd: ge,
              isValidConnection: ae,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: dt ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ v.jsx(_j, { variant: Sr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ v.jsx(Rj, { showInteractive: !1 }),
                !u && !H.active && /* @__PURE__ */ v.jsx(Wj, { pannable: !0, zoomable: !0, nodeColor: (le) => {
                  var ve;
                  return Zh[(ve = p[le.data.type]) == null ? void 0 : ve.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ v.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", size: "sm", onClick: () => A({}), children: [
              /* @__PURE__ */ v.jsx(ri, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => D((le) => !le), children: "Palette" }),
            /* @__PURE__ */ v.jsxs(
              Ue,
              {
                variant: H.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": H.active,
                onClick: H.active ? H.close : H.open,
                children: [
                  /* @__PURE__ */ v.jsx(Fw, {}),
                  " Historique"
                ]
              }
            )
          ] }),
          H.active && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ v.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              Bc((L == null ? void 0 : L.t) ?? H.cursor)
            ] })
          ] }),
          Ht && /* @__PURE__ */ v.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: Ht })
        ] })
      ] }),
      H.active && /* @__PURE__ */ v.jsx(rL, { timeline: H, series: z })
    ] }),
    /* @__PURE__ */ v.jsx(
      lL,
      {
        open: R !== null,
        onClose: () => A(null),
        info: t,
        nodes: f,
        onAdd: (le) => {
          se(le, R == null ? void 0 : R.position, R == null ? void 0 : R.from), A(null);
        }
      }
    ),
    /* @__PURE__ */ v.jsx(uL, { open: M, onClose: () => E(!1), flow: r, info: t, onChange: (le) => a({ ...r, graph: q, ...le }) }),
    /* @__PURE__ */ v.jsx(
      qu,
      {
        open: Dt !== null,
        onOpenChange: (le) => !le && ft(null),
        title: Dt === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: Dt === "delete" ? "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ v.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ v.jsx(Ue, { variant: "outline", onClick: () => ft(null), children: "Annuler" }),
          /* @__PURE__ */ v.jsx(
            Ue,
            {
              variant: "destructive",
              onClick: () => {
                (Dt === "delete" ? e.onDelete : e.onReset)(), ft(null);
              },
              children: Dt === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function mL(e) {
  return /* @__PURE__ */ v.jsx(xk, { children: /* @__PURE__ */ v.jsx(hL, { ...e }) });
}
const jc = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), bx = (e, t, r, i) => ({
  id: _r(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function gL(e) {
  const t = jc("output", "output", 420, 80), r = (a, c) => {
    const u = jc(_r(), a, 40, c), p = jc(_r(), "call_service", 420, c);
    return { nodes: [u, p], edges: [bx(u.id, "exec", p.id, "exec")] };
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
      const a = jc(_r(), "entity", 40, 80);
      return { nodes: [a, t], edges: [bx(a.id, "value", "output", "value")] };
    }
  }
}
const yL = (e) => ({ key: e.id, flow: e, saved: Lm(e) }), bh = (e) => e.saved !== Lm(e.flow);
function vL({
  open: e,
  onClose: t,
  onCreate: r
}) {
  return /* @__PURE__ */ v.jsx(qu, { open: e, onOpenChange: (i) => !i && t(), title: "Nouvelle entité", description: "Chaque entité possède son propre graphe.", children: /* @__PURE__ */ v.jsx(xL, { onCreate: r }) });
}
function xL({ onCreate: e }) {
  const [t, r] = x.useState(""), [i, s] = x.useState("sensor");
  return /* @__PURE__ */ v.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (a) => {
        a.preventDefault(), t.trim() && e(t.trim(), i);
      },
      children: [
        /* @__PURE__ */ v.jsx(Wt, { label: "Nom", children: /* @__PURE__ */ v.jsx(Ft, { autoFocus: !0, value: t, onChange: (a) => r(a.target.value), placeholder: "Puissance totale" }) }),
        /* @__PURE__ */ v.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(qo).map((a) => {
          const { label: c, description: u, icon: p } = qo[a];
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
        /* @__PURE__ */ v.jsx(Ue, { type: "submit", disabled: !t.trim(), children: "Continuer" })
      ]
    }
  );
}
function wL({
  drafts: e,
  selected: t,
  onSelect: r,
  onCreate: i,
  className: s,
  narrow: a,
  onMenu: c
}) {
  const [u, p] = x.useState(""), f = bn((h) => h.states), m = e.filter((h) => `${h.flow.name} ${h.flow.entity_id ?? ""}`.toLowerCase().includes(u.toLowerCase())).sort((h, g) => h.flow.name.localeCompare(g.flow.name));
  return /* @__PURE__ */ v.jsxs("nav", { className: Be("flex w-64 shrink-0 flex-col border-r bg-card", s), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      a && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: c, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(Cw, {}) }),
      /* @__PURE__ */ v.jsx(x1, { className: "size-5" }),
      /* @__PURE__ */ v.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ v.jsxs(Ue, { size: "sm", className: "ml-auto", onClick: i, children: [
        /* @__PURE__ */ v.jsx(ri, {}),
        " Entité"
      ] })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ v.jsx(Ch, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Ft, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: u, onChange: (h) => p(h.target.value) })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      Object.keys(qo).map((h) => {
        const g = m.filter((_) => _.flow.platform === h);
        if (!g.length) return null;
        const { label: w, icon: b } = qo[h];
        return /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: w }),
          g.map((_) => {
            const S = _.flow.entity_id ? f[_.flow.entity_id] : void 0;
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
                  _.flow.id ? bh(_) ? /* @__PURE__ */ v.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : h !== "button" && /* @__PURE__ */ v.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: S ? Nu(S.state, S.attributes.unit_of_measurement) : "" }) : /* @__PURE__ */ v.jsx(xh, { children: "brouillon" })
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
function bL({ narrow: e, onMenu: t }) {
  const [r, i] = x.useState(null), [s, a] = x.useState([]), [c, u] = x.useState(null), [p, f] = x.useState(!1), [m, h] = x.useState(!1), [g, w] = x.useState(!0), [b, _] = x.useState(null), [S, C] = x.useState(null), [M, E] = x.useState(0), N = x.useRef(), D = bn(($) => {
    var H;
    return !!((H = $.themes) != null && H.darkMode);
  }), R = ($, H = !1) => {
    C({ text: $, error: H }), clearTimeout(N.current), N.current = setTimeout(() => C(null), H ? 7e3 : 3e3);
  };
  x.useEffect(() => {
    document.documentElement.classList.toggle("dark", D);
  }, [D]), x.useEffect(() => {
    (async () => {
      var $;
      try {
        const [H, L] = await Promise.all([
          Lo({ type: "hanode/info" }),
          Lo({ type: "hanode/flows/list" })
        ]);
        i(H), a(L.map(yL)), u((($ = L[0]) == null ? void 0 : $.id) ?? null);
      } catch (H) {
        _($o(H));
      }
    })();
  }, []);
  const A = s.some(bh);
  x.useEffect(() => {
    if (!A) return;
    const $ = (H) => H.preventDefault();
    return window.addEventListener("beforeunload", $), () => window.removeEventListener("beforeunload", $);
  }, [A]);
  const O = s.find(($) => $.key === c) ?? null, B = ($) => {
    const H = `draft-${_r()}`;
    a((L) => [...L, { key: H, flow: $, saved: null }]), u(H), e && w(!1);
  }, Q = ($, H) => {
    B({ name: $, platform: H, options: H === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: gL(H) }), f(!1);
  }, G = ($, H) => a((L) => L.map((F) => F.key === $ ? { ...F, flow: H } : F)), q = async ($) => {
    h(!0);
    const { id: H, name: L, platform: F, options: T, graph: j } = $.flow, z = T.options ? { ...T, options: T.options.map((ee) => ee.trim()).filter(Boolean) } : T;
    try {
      const ee = await Lo({
        type: "hanode/flows/save",
        flow: { id: H ?? null, name: L, platform: F, options: z, graph: j }
      });
      a(
        (re) => re.map((J) => {
          if (J.key !== $.key) return J;
          const Z = { ...J.flow, id: ee.id, entity_id: ee.entity_id, name: J.flow.name.trim() };
          return { key: J.key, flow: Z, saved: Lm({ ...$.flow, name: $.flow.name.trim() }) };
        })
      ), R(H ? "Entité mise à jour" : `Entité créée : ${ee.entity_id ?? ee.name}`);
    } catch (ee) {
      R($o(ee), !0);
    } finally {
      h(!1);
    }
  }, U = async ($) => {
    var H;
    try {
      $.flow.id && await Lo({ type: "hanode/flows/delete", flow_id: $.flow.id });
      const L = s.filter((F) => F.key !== $.key);
      a(L), u(((H = L[0]) == null ? void 0 : H.key) ?? null), R("Entité supprimée");
    } catch (L) {
      R($o(L), !0);
    }
  }, I = ($, H) => {
    var L, F;
    try {
      const T = JSON.parse(String(H));
      if (!Array.isArray((L = T == null ? void 0 : T.graph) == null ? void 0 : L.nodes) || !Array.isArray((F = T == null ? void 0 : T.graph) == null ? void 0 : F.edges)) throw new Error("graphe manquant");
      T.platform !== $.flow.platform ? B({
        name: T.name ?? "Import",
        platform: T.platform in qo ? T.platform : "sensor",
        options: T.options ?? {},
        graph: T.graph
      }) : (G($.key, { ...$.flow, options: T.options ?? {}, graph: T.graph }), E((j) => j + 1)), R("Graphe importé : vérifiez puis enregistrez");
    } catch (T) {
      R(`Fichier invalide : ${$o(T)}`, !0);
    }
  };
  if (b) return /* @__PURE__ */ v.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    b
  ] });
  if (!r) return /* @__PURE__ */ v.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const W = g || !O;
  return /* @__PURE__ */ v.jsxs(z8, { delayDuration: 400, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full", children: [
      W && /* @__PURE__ */ v.jsx(
        wL,
        {
          className: Be(e && "w-full"),
          drafts: s,
          selected: c,
          narrow: e,
          onMenu: t,
          onSelect: ($) => {
            u($), e && w(!1);
          },
          onCreate: () => f(!0)
        }
      ),
      e && W ? null : O ? /* @__PURE__ */ v.jsx(
        mL,
        {
          info: r,
          flow: O.flow,
          dirty: bh(O),
          saving: m,
          narrow: e,
          onMenu: t,
          onToggleList: () => w(($) => !$),
          onChange: ($) => G(O.key, $),
          onSave: () => q(O),
          onDelete: () => U(O),
          onDuplicate: () => {
            const { name: $, platform: H, options: L, graph: F } = O.flow;
            B(structuredClone({ name: `${$} (copie)`, platform: H, options: L, graph: F }));
          },
          onImport: ($) => I(O, $),
          onReset: async () => {
            try {
              await Lo({ type: "hanode/flows/reset", flow_id: O.flow.id }), R("Mémoire vidée");
            } catch ($) {
              R($o($), !0);
            }
          }
        },
        `${O.key}-${M}`
      ) : /* @__PURE__ */ v.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ v.jsx(x1, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ v.jsx("h1", { className: "text-lg font-semibold", children: "Créez votre première entité" }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ v.jsxs(Ue, { onClick: () => f(!0), children: [
          /* @__PURE__ */ v.jsx(ri, {}),
          " Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(vL, { open: p, onClose: () => f(!1), onCreate: Q }),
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
const kL = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-2{margin-left:8px;margin-right:8px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-auto{margin-left:auto}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-12{height:48px}.h-14{height:56px}.h-4{height:16px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-14{width:56px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-16{padding-left:64px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.accent-primary{accent-color:hsl(var(--primary) / 1)}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class _L extends HTMLElement {
  constructor() {
    super(...arguments);
    lc(this, "root", null);
    lc(this, "ready", !1);
    lc(this, "isNarrow", !1);
  }
  set hass(r) {
    W3(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = QC + kL, document.head.appendChild(r);
    }
    this.root ?? (this.root = nE.createRoot(this)), this.render();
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
        bL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", _L);
