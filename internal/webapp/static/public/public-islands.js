var xr = { exports: {} }, dn = {};
var T0;
function Qh() {
  if (T0) return dn;
  T0 = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), d = /* @__PURE__ */ Symbol.for("react.fragment");
  function E(o, q, P) {
    var Nl = null;
    if (P !== void 0 && (Nl = "" + P), q.key !== void 0 && (Nl = "" + q.key), "key" in q) {
      P = {};
      for (var Sl in q)
        Sl !== "key" && (P[Sl] = q[Sl]);
    } else P = q;
    return q = P.ref, {
      $$typeof: f,
      type: o,
      key: Nl,
      ref: q !== void 0 ? q : null,
      props: P
    };
  }
  return dn.Fragment = d, dn.jsx = E, dn.jsxs = E, dn;
}
var E0;
function Gh() {
  return E0 || (E0 = 1, xr.exports = Qh()), xr.exports;
}
var v = Gh(), Lr = { exports: {} }, mn = {}, Yr = { exports: {} }, Br = {};
var _0;
function Xh() {
  return _0 || (_0 = 1, (function(f) {
    function d(M, p) {
      var Q = M.length;
      M.push(p);
      l: for (; 0 < Q; ) {
        var hl = Q - 1 >>> 1, rl = M[hl];
        if (0 < q(rl, p))
          M[hl] = p, M[Q] = rl, Q = hl;
        else break l;
      }
    }
    function E(M) {
      return M.length === 0 ? null : M[0];
    }
    function o(M) {
      if (M.length === 0) return null;
      var p = M[0], Q = M.pop();
      if (Q !== p) {
        M[0] = Q;
        l: for (var hl = 0, rl = M.length, Rt = rl >>> 1; hl < Rt; ) {
          var ee = 2 * (hl + 1) - 1, la = M[ee], m = ee + 1, A = M[m];
          if (0 > q(la, Q))
            m < rl && 0 > q(A, la) ? (M[hl] = A, M[m] = Q, hl = m) : (M[hl] = la, M[ee] = Q, hl = ee);
          else if (m < rl && 0 > q(A, Q))
            M[hl] = A, M[m] = Q, hl = m;
          else break l;
        }
      }
      return p;
    }
    function q(M, p) {
      var Q = M.sortIndex - p.sortIndex;
      return Q !== 0 ? Q : M.id - p.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var P = performance;
      f.unstable_now = function() {
        return P.now();
      };
    } else {
      var Nl = Date, Sl = Nl.now();
      f.unstable_now = function() {
        return Nl.now() - Sl;
      };
    }
    var ul = [], J = [], R = 1, _ = null, j = 3, Ol = !1, sl = !1, xl = !1, B = !1, V = typeof setTimeout == "function" ? setTimeout : null, fl = typeof clearTimeout == "function" ? clearTimeout : null, Gl = typeof setImmediate < "u" ? setImmediate : null;
    function pt(M) {
      for (var p = E(J); p !== null; ) {
        if (p.callback === null) o(J);
        else if (p.startTime <= M)
          o(J), p.sortIndex = p.expirationTime, d(ul, p);
        else break;
        p = E(J);
      }
    }
    function Qt(M) {
      if (xl = !1, pt(M), !sl)
        if (E(ul) !== null)
          sl = !0, it || (it = !0, ft());
        else {
          var p = E(J);
          p !== null && Ll(Qt, p.startTime - M);
        }
    }
    var it = !1, $ = -1, nl = 5, Gt = -1;
    function Tt() {
      return B ? !0 : !(f.unstable_now() - Gt < nl);
    }
    function Et() {
      if (B = !1, it) {
        var M = f.unstable_now();
        Gt = M;
        var p = !0;
        try {
          l: {
            sl = !1, xl && (xl = !1, fl($), $ = -1), Ol = !0;
            var Q = j;
            try {
              t: {
                for (pt(M), _ = E(ul); _ !== null && !(_.expirationTime > M && Tt()); ) {
                  var hl = _.callback;
                  if (typeof hl == "function") {
                    _.callback = null, j = _.priorityLevel;
                    var rl = hl(
                      _.expirationTime <= M
                    );
                    if (M = f.unstable_now(), typeof rl == "function") {
                      _.callback = rl, pt(M), p = !0;
                      break t;
                    }
                    _ === E(ul) && o(ul), pt(M);
                  } else o(ul);
                  _ = E(ul);
                }
                if (_ !== null) p = !0;
                else {
                  var Rt = E(J);
                  Rt !== null && Ll(
                    Qt,
                    Rt.startTime - M
                  ), p = !1;
                }
              }
              break l;
            } finally {
              _ = null, j = Q, Ol = !1;
            }
            p = void 0;
          }
        } finally {
          p ? ft() : it = !1;
        }
      }
    }
    var ft;
    if (typeof Gl == "function")
      ft = function() {
        Gl(Et);
      };
    else if (typeof MessageChannel < "u") {
      var _e = new MessageChannel(), Pe = _e.port2;
      _e.port1.onmessage = Et, ft = function() {
        Pe.postMessage(null);
      };
    } else
      ft = function() {
        V(Et, 0);
      };
    function Ll(M, p) {
      $ = V(function() {
        M(f.unstable_now());
      }, p);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, f.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : nl = 0 < M ? Math.floor(1e3 / M) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, f.unstable_next = function(M) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var p = 3;
          break;
        default:
          p = j;
      }
      var Q = j;
      j = p;
      try {
        return M();
      } finally {
        j = Q;
      }
    }, f.unstable_requestPaint = function() {
      B = !0;
    }, f.unstable_runWithPriority = function(M, p) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var Q = j;
      j = M;
      try {
        return p();
      } finally {
        j = Q;
      }
    }, f.unstable_scheduleCallback = function(M, p, Q) {
      var hl = f.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? hl + Q : hl) : Q = hl, M) {
        case 1:
          var rl = -1;
          break;
        case 2:
          rl = 250;
          break;
        case 5:
          rl = 1073741823;
          break;
        case 4:
          rl = 1e4;
          break;
        default:
          rl = 5e3;
      }
      return rl = Q + rl, M = {
        id: R++,
        callback: p,
        priorityLevel: M,
        startTime: Q,
        expirationTime: rl,
        sortIndex: -1
      }, Q > hl ? (M.sortIndex = Q, d(J, M), E(ul) === null && M === E(J) && (xl ? (fl($), $ = -1) : xl = !0, Ll(Qt, Q - hl))) : (M.sortIndex = rl, d(ul, M), sl || Ol || (sl = !0, it || (it = !0, ft()))), M;
    }, f.unstable_shouldYield = Tt, f.unstable_wrapCallback = function(M) {
      var p = j;
      return function() {
        var Q = j;
        j = p;
        try {
          return M.apply(this, arguments);
        } finally {
          j = Q;
        }
      };
    };
  })(Br)), Br;
}
var z0;
function Vh() {
  return z0 || (z0 = 1, Yr.exports = Xh()), Yr.exports;
}
var pr = { exports: {} }, X = {};
var N0;
function Zh() {
  if (N0) return X;
  N0 = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), d = /* @__PURE__ */ Symbol.for("react.portal"), E = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), q = /* @__PURE__ */ Symbol.for("react.profiler"), P = /* @__PURE__ */ Symbol.for("react.consumer"), Nl = /* @__PURE__ */ Symbol.for("react.context"), Sl = /* @__PURE__ */ Symbol.for("react.forward_ref"), ul = /* @__PURE__ */ Symbol.for("react.suspense"), J = /* @__PURE__ */ Symbol.for("react.memo"), R = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), Ol = Symbol.iterator;
  function sl(m) {
    return m === null || typeof m != "object" ? null : (m = Ol && m[Ol] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var xl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, B = Object.assign, V = {};
  function fl(m, A, x) {
    this.props = m, this.context = A, this.refs = V, this.updater = x || xl;
  }
  fl.prototype.isReactComponent = {}, fl.prototype.setState = function(m, A) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, A, "setState");
  }, fl.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function Gl() {
  }
  Gl.prototype = fl.prototype;
  function pt(m, A, x) {
    this.props = m, this.context = A, this.refs = V, this.updater = x || xl;
  }
  var Qt = pt.prototype = new Gl();
  Qt.constructor = pt, B(Qt, fl.prototype), Qt.isPureReactComponent = !0;
  var it = Array.isArray;
  function $() {
  }
  var nl = { H: null, A: null, T: null, S: null }, Gt = Object.prototype.hasOwnProperty;
  function Tt(m, A, x) {
    var L = x.ref;
    return {
      $$typeof: f,
      type: m,
      key: A,
      ref: L !== void 0 ? L : null,
      props: x
    };
  }
  function Et(m, A) {
    return Tt(m.type, A, m.props);
  }
  function ft(m) {
    return typeof m == "object" && m !== null && m.$$typeof === f;
  }
  function _e(m) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(x) {
      return A[x];
    });
  }
  var Pe = /\/+/g;
  function Ll(m, A) {
    return typeof m == "object" && m !== null && m.key != null ? _e("" + m.key) : A.toString(36);
  }
  function M(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then($, $) : (m.status = "pending", m.then(
          function(A) {
            m.status === "pending" && (m.status = "fulfilled", m.value = A);
          },
          function(A) {
            m.status === "pending" && (m.status = "rejected", m.reason = A);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function p(m, A, x, L, tl) {
    var el = typeof m;
    (el === "undefined" || el === "boolean") && (m = null);
    var cl = !1;
    if (m === null) cl = !0;
    else
      switch (el) {
        case "bigint":
        case "string":
        case "number":
          cl = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case f:
            case d:
              cl = !0;
              break;
            case R:
              return cl = m._init, p(
                cl(m._payload),
                A,
                x,
                L,
                tl
              );
          }
      }
    if (cl)
      return tl = tl(m), cl = L === "" ? "." + Ll(m, 0) : L, it(tl) ? (x = "", cl != null && (x = cl.replace(Pe, "$&/") + "/"), p(tl, A, x, "", function(ae) {
        return ae;
      })) : tl != null && (ft(tl) && (tl = Et(
        tl,
        x + (tl.key == null || m && m.key === tl.key ? "" : ("" + tl.key).replace(
          Pe,
          "$&/"
        ) + "/") + cl
      )), A.push(tl)), 1;
    cl = 0;
    var U = L === "" ? "." : L + ":";
    if (it(m))
      for (var G = 0; G < m.length; G++)
        L = m[G], el = U + Ll(L, G), cl += p(
          L,
          A,
          x,
          el,
          tl
        );
    else if (G = sl(m), typeof G == "function")
      for (m = G.call(m), G = 0; !(L = m.next()).done; )
        L = L.value, el = U + Ll(L, G++), cl += p(
          L,
          A,
          x,
          el,
          tl
        );
    else if (el === "object") {
      if (typeof m.then == "function")
        return p(
          M(m),
          A,
          x,
          L,
          tl
        );
      throw A = String(m), Error(
        "Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return cl;
  }
  function Q(m, A, x) {
    if (m == null) return m;
    var L = [], tl = 0;
    return p(m, L, "", "", function(el) {
      return A.call(x, el, tl++);
    }), L;
  }
  function hl(m) {
    if (m._status === -1) {
      var A = m._result, x = A();
      x.then(
        function(L) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = L, x.status === void 0 && (x.status = "fulfilled", x.value = L));
        },
        function(L) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = L, x.status === void 0 && (x.status = "rejected", x.reason = L));
        }
      ), m._status === -1 && (m._status = 0, m._result = x);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var rl = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var A = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(A)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function Rt(m) {
    var A = nl.T, x = {};
    x.types = A !== null ? A.types : null, nl.T = x;
    try {
      var L = m(), tl = nl.S;
      tl !== null && tl(x, L), typeof L == "object" && L !== null && typeof L.then == "function" && L.then($, rl);
    } catch (el) {
      rl(el);
    } finally {
      A !== null && x.types !== null && (A.types = x.types), nl.T = A;
    }
  }
  function ee(m) {
    var A = nl.T;
    if (A !== null) {
      var x = A.types;
      x === null ? A.types = [m] : x.indexOf(m) === -1 && x.push(m);
    } else Rt(ee.bind(null, m));
  }
  var la = {
    map: Q,
    forEach: function(m, A, x) {
      Q(
        m,
        function() {
          A.apply(this, arguments);
        },
        x
      );
    },
    count: function(m) {
      var A = 0;
      return Q(m, function() {
        A++;
      }), A;
    },
    toArray: function(m) {
      return Q(m, function(A) {
        return A;
      }) || [];
    },
    only: function(m) {
      if (!ft(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return X.Activity = _, X.Children = la, X.Component = fl, X.Fragment = E, X.Profiler = q, X.PureComponent = pt, X.StrictMode = o, X.Suspense = ul, X.ViewTransition = j, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = nl, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return nl.H.useMemoCache(m);
    }
  }, X.addTransitionType = ee, X.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(m, A, x) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var L = B({}, m.props), tl = m.key;
    if (A != null)
      for (el in A.key !== void 0 && (tl = "" + A.key), A)
        !Gt.call(A, el) || el === "key" || el === "__self" || el === "__source" || el === "ref" && A.ref === void 0 || (L[el] = A[el]);
    var el = arguments.length - 2;
    if (el === 1) L.children = x;
    else if (1 < el) {
      for (var cl = Array(el), U = 0; U < el; U++)
        cl[U] = arguments[U + 2];
      L.children = cl;
    }
    return Tt(m.type, tl, L);
  }, X.createContext = function(m) {
    return m = {
      $$typeof: Nl,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: P,
      _context: m
    }, m;
  }, X.createElement = function(m, A, x) {
    var L, tl = {}, el = null;
    if (A != null)
      for (L in A.key !== void 0 && (el = "" + A.key), A)
        Gt.call(A, L) && L !== "key" && L !== "__self" && L !== "__source" && (tl[L] = A[L]);
    var cl = arguments.length - 2;
    if (cl === 1) tl.children = x;
    else if (1 < cl) {
      for (var U = Array(cl), G = 0; G < cl; G++)
        U[G] = arguments[G + 2];
      tl.children = U;
    }
    if (m && m.defaultProps)
      for (L in cl = m.defaultProps, cl)
        tl[L] === void 0 && (tl[L] = cl[L]);
    return Tt(m, el, tl);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(m) {
    return { $$typeof: Sl, render: m };
  }, X.isValidElement = ft, X.lazy = function(m) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: m },
      _init: hl
    };
  }, X.memo = function(m, A) {
    return {
      $$typeof: J,
      type: m,
      compare: A === void 0 ? null : A
    };
  }, X.startTransition = Rt, X.unstable_useCacheRefresh = function() {
    return nl.H.useCacheRefresh();
  }, X.use = function(m) {
    return nl.H.use(m);
  }, X.useActionState = function(m, A, x) {
    return nl.H.useActionState(m, A, x);
  }, X.useCallback = function(m, A) {
    return nl.H.useCallback(m, A);
  }, X.useContext = function(m) {
    return nl.H.useContext(m);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(m, A) {
    return nl.H.useDeferredValue(m, A);
  }, X.useEffect = function(m, A) {
    return nl.H.useEffect(m, A);
  }, X.useEffectEvent = function(m) {
    return nl.H.useEffectEvent(m);
  }, X.useId = function() {
    return nl.H.useId();
  }, X.useImperativeHandle = function(m, A, x) {
    return nl.H.useImperativeHandle(m, A, x);
  }, X.useInsertionEffect = function(m, A) {
    return nl.H.useInsertionEffect(m, A);
  }, X.useLayoutEffect = function(m, A) {
    return nl.H.useLayoutEffect(m, A);
  }, X.useMemo = function(m, A) {
    return nl.H.useMemo(m, A);
  }, X.useOptimistic = function(m, A) {
    return nl.H.useOptimistic(m, A);
  }, X.useReducer = function(m, A, x) {
    return nl.H.useReducer(m, A, x);
  }, X.useRef = function(m) {
    return nl.H.useRef(m);
  }, X.useState = function(m) {
    return nl.H.useState(m);
  }, X.useSyncExternalStore = function(m, A, x) {
    return nl.H.useSyncExternalStore(
      m,
      A,
      x
    );
  }, X.useTransition = function() {
    return nl.H.useTransition();
  }, X.version = "19.3.0", X;
}
var A0;
function wr() {
  return A0 || (A0 = 1, pr.exports = Zh()), pr.exports;
}
var Qr = { exports: {} }, Fl = {};
var O0;
function Kh() {
  if (O0) return Fl;
  O0 = 1;
  var f = wr();
  function d(R) {
    var _ = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        _ += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + R + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var o = {
    d: {
      f: E,
      r: function() {
        throw Error(d(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, q = /* @__PURE__ */ Symbol.for("react.portal"), P = /* @__PURE__ */ Symbol.for("react.recoverable"), Nl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Sl(R, _, j) {
    var Ol = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: Ol == null ? null : Ol === Nl ? Nl : "" + Ol,
      children: R,
      containerInfo: _,
      implementation: j
    };
  }
  var ul = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function J(R, _) {
    if (R === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return Fl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Fl.browser = function(R) {
    return { $$typeof: P, _reason: R };
  }, Fl.createPortal = function(R, _) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(d(299));
    return Sl(R, _, null, j);
  }, Fl.flushSync = function(R) {
    var _ = ul.T, j = o.p;
    try {
      if (ul.T = null, o.p = 2, R) return R();
    } finally {
      ul.T = _, o.p = j, o.d.f();
    }
  }, Fl.preconnect = function(R, _) {
    typeof R == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, o.d.C(R, _));
  }, Fl.prefetchDNS = function(R) {
    typeof R == "string" && o.d.D(R);
  }, Fl.preinit = function(R, _) {
    if (typeof R == "string" && _ && typeof _.as == "string") {
      var j = _.as, Ol = J(j, _.crossOrigin), sl = typeof _.integrity == "string" ? _.integrity : void 0, xl = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      j === "style" ? o.d.S(
        R,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: Ol,
          integrity: sl,
          fetchPriority: xl
        }
      ) : j === "script" && o.d.X(R, {
        crossOrigin: Ol,
        integrity: sl,
        fetchPriority: xl,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, Fl.preinitModule = function(R, _) {
    if (typeof R == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var j = J(
            _.as,
            _.crossOrigin
          );
          o.d.M(R, {
            crossOrigin: j,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && o.d.M(R);
  }, Fl.preload = function(R, _) {
    if (typeof R == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var j = _.as, Ol = J(j, _.crossOrigin);
      o.d.L(R, j, {
        crossOrigin: Ol,
        integrity: typeof _.integrity == "string" ? _.integrity : void 0,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0,
        type: typeof _.type == "string" ? _.type : void 0,
        fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0,
        referrerPolicy: typeof _.referrerPolicy == "string" ? _.referrerPolicy : void 0,
        imageSrcSet: typeof _.imageSrcSet == "string" ? _.imageSrcSet : void 0,
        imageSizes: typeof _.imageSizes == "string" ? _.imageSizes : void 0,
        media: typeof _.media == "string" ? _.media : void 0
      });
    }
  }, Fl.preloadModule = function(R, _) {
    if (typeof R == "string")
      if (_) {
        var j = J(_.as, _.crossOrigin);
        o.d.m(R, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: j,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else o.d.m(R);
  }, Fl.requestFormReset = function(R) {
    o.d.r(R);
  }, Fl.unstable_batchedUpdates = function(R, _) {
    return R(_);
  }, Fl.useFormState = function(R, _, j) {
    return ul.H.useFormState(R, _, j);
  }, Fl.useFormStatus = function() {
    return ul.H.useHostTransitionStatus();
  }, Fl.version = "19.3.0", Fl;
}
var M0;
function C0() {
  if (M0) return Qr.exports;
  M0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (d) {
        console.error(d);
      }
  }
  return f(), Qr.exports = Kh(), Qr.exports;
}
var q0;
function Jh() {
  if (q0) return mn;
  q0 = 1;
  var f = Vh(), d = wr(), E = C0();
  function o(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function P(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Nl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Sl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ul(l) {
    if (P(l) !== l)
      throw Error(o(188));
  }
  function J(l) {
    var t = l.alternate;
    if (!t) {
      if (t = P(l), t === null) throw Error(o(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return ul(u), l;
          if (n === a) return ul(u), t;
          n = n.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, i = u.child; i; ) {
          if (i === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (i === a) {
            c = !0, a = u, e = n;
            break;
          }
          i = i.sibling;
        }
        if (!c) {
          for (i = n.child; i; ) {
            if (i === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (i === a) {
              c = !0, a = n, e = u;
              break;
            }
            i = i.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (e.alternate !== a) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? l : t;
  }
  function R(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = R(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function _(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && _(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function j(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Ol(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function sl(l) {
    var t = [null, null], e = j(l);
    return e === null || xl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function xl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && xl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function B(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var V = null, fl = null;
  function Gl(l, t, e) {
    return l === e ? !0 : l === t ? (V = l, !0) : !1;
  }
  function pt(l, t, e) {
    return l === e ? (fl = l, !1) : l === t ? (fl !== null && (V = l), !0) : !1;
  }
  function Qt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function it(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var $ = Object.assign, nl = /* @__PURE__ */ Symbol.for("react.element"), Gt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Tt = /* @__PURE__ */ Symbol.for("react.portal"), Et = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), _e = /* @__PURE__ */ Symbol.for("react.profiler"), Pe = /* @__PURE__ */ Symbol.for("react.consumer"), Ll = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), hl = /* @__PURE__ */ Symbol.for("react.memo"), rl = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), la = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), A = /* @__PURE__ */ Symbol.for("react.recoverable"), x = Symbol.iterator;
  function L(l) {
    return l === null || typeof l != "object" ? null : (l = x && l[x] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var tl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function el(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === tl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Et:
        return "Fragment";
      case _e:
        return "Profiler";
      case ft:
        return "StrictMode";
      case p:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tt:
          return "Portal";
        case Ll:
          return l.displayName || "Context";
        case Pe:
          return (l._context.displayName || "Context") + ".Consumer";
        case M:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case hl:
          return t = l.displayName || null, t !== null ? t : el(l.type) || "Memo";
        case rl:
          t = l._payload, l = l._init;
          try {
            return el(l(t));
          } catch {
          }
      }
    return null;
  }
  var cl = Array.isArray, U = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pc = [], Aa = -1;
  function Xt(l) {
    return { current: l };
  }
  function Xl(l) {
    0 > Aa || (l.current = Pc[Aa], Pc[Aa] = null, Aa--);
  }
  function bl(l, t) {
    Aa++, Pc[Aa] = l.current, l.current = t;
  }
  var Vt = Xt(null), gu = Xt(null), ze = Xt(null), Sn = Xt(null);
  function bn(l, t) {
    switch (bl(ze, t), bl(gu, l), bl(Vt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? Hm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = Hm(t), l = Dm(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Xl(Vt), bl(Vt, l);
  }
  function Oa() {
    Xl(Vt), Xl(gu), Xl(ze);
  }
  function li(l) {
    var t = l.memoizedState;
    t !== null && (mu._currentValue = t.memoizedState, bl(Sn, l)), t = Vt.current;
    var e = Dm(t, l.type);
    t !== e && (bl(gu, l), bl(Vt, e));
  }
  function Tn(l) {
    gu.current === l && (Xl(Vt), Xl(gu)), Sn.current === l && (Xl(Sn), mu._currentValue = ae);
  }
  var ti, Fr;
  function Ne(l) {
    if (ti === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        ti = t && t[1] || "", Fr = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ti + l + Fr;
  }
  var ei = !1;
  function ai(l, t) {
    if (!l || ei) return "";
    ei = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (O) {
                  var y = O;
                }
                Reflect.construct(l, [], N);
              } else {
                try {
                  N.call();
                } catch (O) {
                  y = O;
                }
                N = !1;
                try {
                  var b = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), N = !0, new l();
                } finally {
                  N && (b !== void 0 ? Object.defineProperty(l.prototype, "props", b) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                y = O;
              }
              (N = l()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (O) {
            if (O && y && typeof O.stack == "string")
              return [O.stack, y.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), c = n[0], i = n[1];
      if (c && i) {
        var r = c.split(`
`), g = i.split(`
`);
        for (u = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < g.length && !g[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === r.length || u === g.length)
          for (a = r.length - 1, u = g.length - 1; 1 <= a && 0 <= u && r[a] !== g[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (r[a] !== g[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || r[a] !== g[u]) {
                  var T = `
` + r[a].replace(" at new ", " at ");
                  return l.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", l.displayName)), T;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ei = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Ne(e) : "";
  }
  function Z0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Ne(l.type);
      case 16:
        return Ne("Lazy");
      case 13:
        return l.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
      case 19:
        return Ne("SuspenseList");
      case 0:
      case 15:
        return ai(l.type, !1);
      case 11:
        return ai(l.type.render, !1);
      case 1:
        return ai(l.type, !0);
      case 31:
        return Ne("Activity");
      case 30:
        return Ne("ViewTransition");
      default:
        return "";
    }
  }
  function Wr(l) {
    try {
      var t = "", e = null;
      do
        t += Z0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ui = Object.prototype.hasOwnProperty, ni = f.unstable_scheduleCallback, ci = f.unstable_cancelCallback, K0 = f.unstable_shouldYield, J0 = f.unstable_requestPaint, rt = f.unstable_now, w0 = f.unstable_getCurrentPriorityLevel, Ir = f.unstable_ImmediatePriority, kr = f.unstable_UserBlockingPriority, En = f.unstable_NormalPriority, $0 = f.unstable_LowPriority, Pr = f.unstable_IdlePriority, F0 = f.log, W0 = f.unstable_setDisableYieldValue, Su = null, ot = null;
  function Ae(l) {
    if (typeof F0 == "function" && W0(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(Su, l);
      } catch {
      }
  }
  var st = Math.clz32 ? Math.clz32 : P0, I0 = Math.log, k0 = Math.LN2;
  function P0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (I0(l) / k0 | 0) | 0;
  }
  var _n = 256, zn = 262144, Nn = 4194304;
  function ta(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return 64;
      case 128:
        return 128;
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function An(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? u = ta(a) : (c &= i, c !== 0 ? u = ta(c) : e || (e = i & ~l, e !== 0 && (u = ta(e))))) : (i = a & ~n, i !== 0 ? u = ta(i) : c !== 0 ? u = ta(c) : e || (e = a & ~l, e !== 0 && (u = ta(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function bu(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function lo(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - st(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function lv(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function to() {
    var l = Nn;
    return Nn <<= 1, (Nn & 62914560) === 0 && (Nn = 4194304), l;
  }
  function ii(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Tu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function tv(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var i = l.entanglements, r = l.expirationTimes, g = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var T = 31 - st(e), N = 1 << T;
      i[T] = 0, r[T] = -1;
      var y = g[T];
      if (y !== null)
        for (g[T] = null, T = 0; T < y.length; T++) {
          var b = y[T];
          b !== null && (b.lane &= -536870913);
        }
      e &= ~N;
    }
    a !== 0 && eo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function eo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - st(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function ao(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - st(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function uo(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : fi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function fi(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function ri(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function no() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : m0(l.type));
  }
  function co(l, t) {
    var e = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), Vl = "__reactFiber$" + ue, tt = "__reactProps$" + ue, Ma = "__reactContainer$" + ue, io = "__reactEvents$" + ue, ev = "__reactListeners$" + ue, av = "__reactHandles$" + ue, fo = "__reactResources$" + ue, Eu = "__reactMarker$" + ue, On = "__reactLoad$" + ue;
  function Mn(l) {
    delete l[Vl], delete l[tt], delete l[ev], delete l[av];
  }
  function ea(l) {
    var t;
    if (t = l[Vl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ma] || e[Vl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = wm(l); l !== null; ) {
            if (e = l[Vl]) return e;
            l = wm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function qa(l) {
    if (l = l[Vl] || l[Ma]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function _u(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(o(33));
  }
  function Ha(l) {
    var t = l[fo];
    return t || (t = l[fo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Yl(l) {
    l[Eu] = !0;
  }
  function ro(l) {
    l[On] = void 0;
  }
  var oo = /* @__PURE__ */ new Set(), so = {};
  function aa(l, t) {
    Da(l, t), Da(l + "Capture", t);
  }
  function Da(l, t) {
    for (so[l] = t, l = 0; l < t.length; l++)
      oo.add(t[l]);
  }
  var uv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mo = {}, vo = {};
  function nv(l) {
    return ui.call(vo, l) ? !0 : ui.call(mo, l) ? !1 : uv.test(l) ? vo[l] = !0 : (mo[l] = !0, !1);
  }
  var al = !1;
  function yo() {
    var l = al;
    return al = !1, l;
  }
  function qn(l, t, e) {
    if (nv(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function Hn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ne(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function dt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function ho(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function cv(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function oi(l) {
    if (!l._valueTracker) {
      var t = ho(l) ? "checked" : "value";
      l._valueTracker = cv(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function go(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = ho(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var iv = /[\n"\\]/g;
  function _t(l) {
    return l.replace(
      iv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function si(l, t, e, a, u, n, c, i) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + dt(t)) : l.value !== "" + dt(t) && (l.value = "" + dt(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? di(l, dt(l.value)) : di(l, dt(t)) : e != null ? di(l, dt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + dt(i) : l.removeAttribute("name");
  }
  function So(l, t, e, a, u, n, c, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        oi(l);
        return;
      }
      e = e != null ? "" + dt(e) : "", t = t != null ? "" + dt(t) : e, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), oi(l);
  }
  function di(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ra(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + dt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function bo(l, t, e) {
    if (t != null && (t = "" + dt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + dt(e) : "";
  }
  function To(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(o(92));
        if (cl(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = dt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), oi(l);
  }
  function Ua(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var fv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Eo(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || fv.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function _o(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", al = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (Eo(l, u, a), al = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Eo(l, n, t[n]);
  }
  function mi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var rv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), ov = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Dn(l) {
    return ov.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Zt() {
  }
  var vi = null;
  function yi(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var ja = null, Ca = null;
  function zo(l) {
    var t = qa(l);
    if (t && (l = t.stateNode)) {
      var e = l[tt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (si(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + _t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[tt] || null;
                if (!u) throw Error(o(90));
                si(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && go(a);
          }
          break l;
        case "textarea":
          bo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Ra(l, !!e.multiple, t, !1);
      }
    }
  }
  var hi = !1;
  function No(l, t, e) {
    if (hi) return l(t, e);
    hi = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (hi = !1, (ja !== null || Ca !== null) && (Dc(), ja && (t = ja, l = Ca, Ca = ja = null, zo(t), l)))
        for (t = 0; t < l.length; t++) zo(l[t]);
    }
  }
  function zu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[tt] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        o(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gi = !1;
  if (ce)
    try {
      var Nu = {};
      Object.defineProperty(Nu, "passive", {
        get: function() {
          gi = !0;
        }
      }), window.addEventListener("test", Nu, Nu), window.removeEventListener("test", Nu, Nu);
    } catch {
      gi = !1;
    }
  var Oe = null, Si = null, Rn = null;
  function Ao() {
    if (Rn) return Rn;
    var l, t = Si, e = t.length, a, u = "value" in Oe ? Oe.value : Oe.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return Rn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Un(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function jn() {
    return !0;
  }
  function Oo() {
    return !1;
  }
  function Il(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (e = l[i], this[i] = e ? e(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? jn : Oo, this.isPropagationStopped = Oo, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = jn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = jn);
      },
      persist: function() {
      },
      isPersistent: jn
    }), t;
  }
  var Me = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cn = Il(Me), Au = $({}, Me, { view: 0, detail: 0 }), sv = Il(Au), bi, Ti, Ou, xn = $({}, Au, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: _i,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ou && (Ou && l.type === "mousemove" ? (bi = l.screenX - Ou.screenX, Ti = l.screenY - Ou.screenY) : Ti = bi = 0, Ou = l), bi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : Ti;
    }
  }), Mo = Il(xn), dv = $({}, xn, { dataTransfer: 0 }), mv = Il(dv), vv = $({}, Au, { relatedTarget: 0 }), Ei = Il(vv), yv = $({}, Me, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), hv = Il(yv), gv = $({}, Me, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Sv = Il(gv), bv = $({}, Me, { data: 0 }), qo = Il(bv), Tv = {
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
  }, Ev = {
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
  }, _v = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function zv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = _v[l]) ? !!t[l] : !1;
  }
  function _i() {
    return zv;
  }
  var Nv = $({}, Au, {
    key: function(l) {
      if (l.key) {
        var t = Tv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Un(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Ev[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _i,
    charCode: function(l) {
      return l.type === "keypress" ? Un(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Un(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Av = Il(Nv), Ov = $({}, xn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Ho = Il(Ov), Mv = $({}, Me, { submitter: 0 }), qv = Il(Mv), Hv = $({}, Au, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _i
  }), Dv = Il(Hv), Rv = $({}, Me, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Uv = Il(Rv), jv = $({}, xn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Cv = Il(jv), xv = $({}, Me, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Lv = Il(xv), Yv = [9, 13, 27, 32], zi = ce && "CompositionEvent" in window, Mu = null;
  ce && "documentMode" in document && (Mu = document.documentMode);
  var Bv = ce && "TextEvent" in window && !Mu, Do = ce && (!zi || Mu && 8 < Mu && 11 >= Mu), Ro = " ", Uo = !1;
  function jo(l, t) {
    switch (l) {
      case "keyup":
        return Yv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Co(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var xa = !1;
  function pv(l, t) {
    switch (l) {
      case "compositionend":
        return Co(t);
      case "keypress":
        return t.which !== 32 ? null : (Uo = !0, Ro);
      case "textInput":
        return l = t.data, l === Ro && Uo ? null : l;
      default:
        return null;
    }
  }
  function Qv(l, t) {
    if (xa)
      return l === "compositionend" || !zi && jo(l, t) ? (l = Ao(), Rn = Si = Oe = null, xa = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Do && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function xo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Gv[l.type] : t === "textarea";
  }
  function Lo(l, t, e, a) {
    ja ? Ca ? Ca.push(a) : Ca = [a] : ja = a, t = Lc(t, "onChange"), 0 < t.length && (e = new Cn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var qu = null, Hu = null;
  function Xv(l) {
    zm(l, 0);
  }
  function Ln(l) {
    var t = _u(l);
    if (go(t)) return l;
  }
  function Yo(l, t) {
    if (l === "change") return t;
  }
  var Bo = !1;
  if (ce) {
    var Ni;
    if (ce) {
      var Ai = "oninput" in document;
      if (!Ai) {
        var po = document.createElement("div");
        po.setAttribute("oninput", "return;"), Ai = typeof po.oninput == "function";
      }
      Ni = Ai;
    } else Ni = !1;
    Bo = Ni && (!document.documentMode || 9 < document.documentMode);
  }
  function Qo() {
    qu && (qu.detachEvent("onpropertychange", Go), Hu = qu = null);
  }
  function Go(l) {
    if (l.propertyName === "value" && Ln(Hu)) {
      var t = [];
      Lo(
        t,
        Hu,
        l,
        yi(l)
      ), No(Xv, t);
    }
  }
  function Vv(l, t, e) {
    l === "focusin" ? (Qo(), qu = t, Hu = e, qu.attachEvent("onpropertychange", Go)) : l === "focusout" && Qo();
  }
  function Zv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Ln(Hu);
  }
  function Kv(l, t) {
    if (l === "click") return Ln(t);
  }
  function Jv(l, t) {
    if (l === "input" || l === "change")
      return Ln(t);
  }
  function wv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var mt = typeof Object.is == "function" ? Object.is : wv;
  function Du(l, t) {
    if (mt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!ui.call(t, u) || !mt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Oi(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Xo(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Vo(l, t) {
    var e = Xo(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Xo(e);
    }
  }
  function Zo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Zo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ko(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Oi(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = Oi(l.document);
    }
    return t;
  }
  function Mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var $v = ce && "documentMode" in document && 11 >= document.documentMode, La = null, qi = null, Ru = null, Hi = !1;
  function Jo(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Hi || La == null || La !== Oi(a) || (a = La, "selectionStart" in a && Mi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ru && Du(Ru, a) || (Ru = a, a = Lc(qi, "onSelect"), 0 < a.length && (t = new Cn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = La)));
  }
  function ua(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ya = {
    animationend: ua("Animation", "AnimationEnd"),
    animationiteration: ua("Animation", "AnimationIteration"),
    animationstart: ua("Animation", "AnimationStart"),
    transitionrun: ua("Transition", "TransitionRun"),
    transitionstart: ua("Transition", "TransitionStart"),
    transitioncancel: ua("Transition", "TransitionCancel"),
    transitionend: ua("Transition", "TransitionEnd")
  }, Di = {}, wo = {};
  ce && (wo = document.createElement("div").style, "AnimationEvent" in window || (delete Ya.animationend.animation, delete Ya.animationiteration.animation, delete Ya.animationstart.animation), "TransitionEvent" in window || delete Ya.transitionend.transition);
  function na(l) {
    if (Di[l]) return Di[l];
    if (!Ya[l]) return l;
    var t = Ya[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in wo)
        return Di[l] = t[e];
    return l;
  }
  var $o = na("animationend"), Fo = na("animationiteration"), Wo = na("animationstart"), Fv = na("transitionrun"), Wv = na("transitionstart"), Iv = na("transitioncancel"), Io = na("transitionend"), ko = /* @__PURE__ */ new Map(), Ri = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ri.push("scrollEnd");
  function Ut(l, t) {
    ko.set(l, t), aa(t, [l]);
  }
  var kv = 0;
  function ie(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Lt.identifierPrefix;
    var e = kv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Po(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = au;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function fe(l, t) {
    return l = Po(l), t = Po(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Yn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, zt = [], Ba = 0, Ui = 0;
  function Bn() {
    for (var l = Ba, t = Ui = Ba = 0; t < l; ) {
      var e = zt[t];
      zt[t++] = null;
      var a = zt[t];
      zt[t++] = null;
      var u = zt[t];
      zt[t++] = null;
      var n = zt[t];
      if (zt[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && ls(e, u, n);
    }
  }
  function pn(l, t, e, a) {
    zt[Ba++] = l, zt[Ba++] = t, zt[Ba++] = e, zt[Ba++] = a, Ui |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function ji(l, t, e, a) {
    return pn(l, t, e, a), Qn(l);
  }
  function ca(l, t) {
    return pn(l, null, null, t), Qn(l);
  }
  function ls(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - st(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Qn(l) {
    if (50 < Pu)
      throw Pu = 0, Hc = null, Error(o(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var pa = {};
  function Pv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function et(l, t, e, a) {
    return new Pv(l, t, e, a);
  }
  function Ci(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function re(l, t) {
    var e = l.alternate;
    return e === null ? (e = et(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function ts(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Gn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") Ci(a) && (c = 1);
    else if (typeof a == "string")
      c = Mh(
        l,
        e,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = et(31, e, t, u), l.elementType = Rt, l.lanes = n, l;
        case Et:
          return ia(e.children, u, n, t);
        case ft:
          c = 8, u |= 24;
          break;
        case _e:
          return l = et(12, e, t, u | 2), l.elementType = _e, l.lanes = n, l;
        case p:
          return l = et(13, e, t, u), l.elementType = p, l.lanes = n, l;
        case Q:
          return l = et(19, e, t, u), l.elementType = Q, l.lanes = n, l;
        case ee:
        case m:
          return l = u | 32, l = et(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ll:
                c = 10;
                break l;
              case Pe:
                c = 9;
                break l;
              case M:
                c = 11;
                break l;
              case hl:
                c = 14;
                break l;
              case rl:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            o(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = et(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ia(l, t, e, a) {
    return l = et(7, l, a, t), l.lanes = e, l;
  }
  function xi(l, t, e) {
    return l = et(6, l, null, t), l.lanes = e, l;
  }
  function es(l) {
    var t = et(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Li(l, t, e) {
    return t = et(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var as = /* @__PURE__ */ new WeakMap();
  function Nt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = as.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Wr(t)
      }, as.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Wr(t)
    };
  }
  var Qa = [], Ga = 0, Xn = null, Uu = 0, At = [], Ot = 0, qe = null, Kt = 1, Jt = "";
  function oe(l, t) {
    Qa[Ga++] = Uu, Qa[Ga++] = Xn, Xn = l, Uu = t;
  }
  function us(l, t, e) {
    At[Ot++] = Kt, At[Ot++] = Jt, At[Ot++] = qe, qe = l;
    var a = Kt;
    l = Jt;
    var u = 32 - st(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - st(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Kt = 1 << 32 - st(t) + u | e << u | a, Jt = n + l;
    } else
      Kt = 1 << n | e << u | a, Jt = l;
  }
  function Vn(l) {
    l.return !== null && (oe(l, 1), us(l, 1, 0));
  }
  function Yi(l) {
    for (; l === Xn; )
      Xn = Qa[--Ga], Qa[Ga] = null, Uu = Qa[--Ga], Qa[Ga] = null;
    for (; l === qe; )
      qe = At[--Ot], At[Ot] = null, Jt = At[--Ot], At[Ot] = null, Kt = At[--Ot], At[Ot] = null;
  }
  function ns(l, t) {
    At[Ot++] = Kt, At[Ot++] = Jt, At[Ot++] = qe, Kt = t.id, Jt = t.overflow, qe = l;
  }
  var Bl = null, Tl = null, w = !1, He = null, Mt = !1, Bi = Error(o(519));
  function De(l) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ju(Nt(t, l)), Bi;
  }
  function cs(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Vl] = l, t[tt] = a, e) {
      case "dialog":
        W("cancel", t), W("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        W("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < tn.length; e++)
          W(tn[e], t);
        break;
      case "source":
        W("error", t);
        break;
      case "img":
      case "image":
      case "link":
        W("error", t), W("load", t);
        break;
      case "details":
        W("toggle", t);
        break;
      case "input":
        W("invalid", t), So(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        W("invalid", t);
        break;
      case "textarea":
        W("invalid", t), To(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || Mm(t.textContent, e) ? (a.popover != null && (W("beforetoggle", t), W("toggle", t)), a.onScroll != null && W("scroll", t), a.onScrollEnd != null && W("scrollend", t), a.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || De(l, !0);
  }
  function Zn(l) {
    for (Bl = l.return; Bl; )
      switch (Bl.tag) {
        case 5:
        case 31:
        case 13:
          Mt = !1;
          return;
        case 27:
        case 3:
          Mt = !0;
          return;
        default:
          Bl = Bl.return;
      }
  }
  function Xa(l) {
    if (l !== Bl) return !1;
    if (!w) return Zn(l), w = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || yr(l.type, l.memoizedProps)), e = !e), e && Tl && De(l), Zn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      Tl = Jm(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      Tl = Jm(l);
    } else
      t === 27 ? (t = Tl, Je(l.type) ? (l = Nr, Nr = null, Tl = l) : Tl = t) : Tl = Bl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function fa() {
    Tl = Bl = null, w = !1;
  }
  function pi() {
    var l = He;
    return l !== null && (nt === null ? nt = l : nt.push.apply(
      nt,
      l
    ), He = null), l;
  }
  function ju(l) {
    He === null ? He = [l] : He.push(l);
  }
  var Qi = Xt(null), ra = null, se = null;
  function Re(l, t, e) {
    bl(Qi, t._currentValue), t._currentValue = e;
  }
  function de(l) {
    l._currentValue = Qi.current, Xl(Qi);
  }
  function Kn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Gi(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = u;
          for (var r = 0; r < t.length; r++)
            if (i.context === t[r]) {
              n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Kn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = i.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(o(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Kn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Kn(
          u.return,
          e,
          l
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === l) {
            c = null;
            break;
          }
          if (u = c.sibling, u !== null) {
            u.return = c.return, c = u;
            break;
          }
          c = c.return;
        }
      u = c;
    }
  }
  function oa(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(o(387));
        if (c = c.memoizedProps, c !== null) {
          var i = u.type;
          mt(u.pendingProps.value, c.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (u === Sn.current) {
        if (c = u.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(mu) : l = [mu]);
      }
      u = u.return;
    }
    return l !== null && Gi(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Jn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!mt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function sa(l) {
    ra = l, se = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Zl(l) {
    return is(ra, l);
  }
  function wn(l, t) {
    return ra === null && sa(l), is(l, t);
  }
  function is(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, se === null) {
      if (l === null) throw Error(o(308));
      se = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else se = se.next = t;
    return e;
  }
  var ly = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, ty = f.unstable_scheduleCallback, ey = f.unstable_NormalPriority, Dl = {
    $$typeof: Ll,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Xi() {
    return {
      controller: new ly(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Cu(l) {
    l.refCount--, l.refCount === 0 && ty(ey, function() {
      l.controller.abort();
    });
  }
  function fs(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var xu = null;
  function ay(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Lu = null, Vi = 0, da = 0, Va = null;
  function uy(l, t) {
    if (Lu === null) {
      var e = Lu = [];
      Vi = 0, da = cr(), Va = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Vi++, t.then(rs, rs), t;
  }
  function rs() {
    if (--Vi === 0 && (xu = null, Lu !== null)) {
      Va !== null && (Va.status = "fulfilled");
      var l = Lu;
      Lu = null, da = 0, Va = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function ny(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var os = U.S;
  U.S = function(l, t) {
    if (em = rt(), typeof t == "object" && t !== null && typeof t.then == "function" && uy(l, t), xu !== null)
      for (var e = iu; e !== null; )
        fs(e, xu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = iu; a !== null; )
        fs(a, e), a = a.next;
      if (da !== 0) {
        a = xu, a === null && (a = xu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    os !== null && os(l, t);
  };
  var ma = Xt(null);
  function Zi() {
    var l = ma.current;
    return l !== null ? l : gl.pooledCache;
  }
  function $n(l, t) {
    t === null ? bl(ma, ma.current) : bl(ma, t.pool);
  }
  function ss() {
    var l = Zi();
    return l === null ? null : { parent: Dl._currentValue, pool: l };
  }
  var Za = Error(o(460)), Ki = Error(o(474)), Fn = Error(o(542)), Wn = { then: function() {
  } };
  function ds(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ms(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Zt, Zt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, ys(l), l === void 0 && !("reason" in t) ? Error(o(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Zt, Zt);
        else {
          if (l = gl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(o(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, ys(l), l;
        }
        throw ya = t, Za;
    }
  }
  function va(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ya = e, Za) : e;
    }
  }
  var ya = null;
  function vs() {
    if (ya === null) throw Error(o(459));
    var l = ya;
    return ya = null, l;
  }
  function ys(l) {
    if (l === Za || l === Fn)
      throw Error(o(483));
  }
  var Ka = null, Yu = 0;
  function In(l) {
    var t = Yu;
    return Yu += 1, Ka === null && (Ka = []), ms(Ka, l, t);
  }
  function Ue(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function kn(l, t) {
    throw t.$$typeof === nl ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(
      o(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function hs(l) {
    function t(h, s) {
      if (l) {
        var S = h.deletions;
        S === null ? (h.deletions = [s], h.flags |= 16) : S.push(s);
      }
    }
    function e(h, s) {
      if (!l) return null;
      for (; s !== null; )
        t(h, s), s = s.sibling;
      return null;
    }
    function a(h) {
      for (var s = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? s.set(h.index, h) : s.set(h.key, h), h = h.sibling;
      return s;
    }
    function u(h, s) {
      return h = re(h, s), h.index = 0, h.sibling = null, h;
    }
    function n(h, s, S) {
      return h.index = S, l ? (S = h.alternate, S !== null ? (S = S.index, S < s ? (h.flags |= 2, s) : S) : (h.flags |= 134217730, s)) : (h.flags |= 1048576, s);
    }
    function c(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function i(h, s, S, z) {
      return s === null || s.tag !== 6 ? (s = xi(S, h.mode, z), s.return = h, s) : (s = u(s, S), s.return = h, s);
    }
    function r(h, s, S, z) {
      var H = S.type;
      return H === Et ? (h = T(
        h,
        s,
        S.props.children,
        z,
        S.key
      ), Ue(h, S), h) : s !== null && (s.elementType === H || typeof H == "object" && H !== null && H.$$typeof === rl && va(H) === s.type) ? (s = u(s, S.props), Ue(s, S), s.return = h, s) : (s = Gn(
        S.type,
        S.key,
        S.props,
        null,
        h.mode,
        z
      ), Ue(s, S), s.return = h, s);
    }
    function g(h, s, S, z) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== S.containerInfo || s.stateNode.implementation !== S.implementation ? (s = Li(S, h.mode, z), s.return = h, s) : (s = u(s, S.children || []), s.return = h, s);
    }
    function T(h, s, S, z, H) {
      return s === null || s.tag !== 7 ? (s = ia(
        S,
        h.mode,
        z,
        H
      ), s.return = h, s) : (s = u(s, S), s.return = h, s);
    }
    function N(h, s, S) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = xi(
          "" + s,
          h.mode,
          S
        ), s.return = h, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Gt:
            return S = Gn(
              s.type,
              s.key,
              s.props,
              null,
              h.mode,
              S
            ), Ue(S, s), S.return = h, S;
          case Tt:
            return s = Li(
              s,
              h.mode,
              S
            ), s.return = h, s;
          case rl:
            return s = va(s), N(h, s, S);
        }
        if (cl(s) || L(s))
          return s = ia(
            s,
            h.mode,
            S,
            null
          ), s.return = h, s;
        if (typeof s.then == "function")
          return N(h, In(s), S);
        if (s.$$typeof === Ll)
          return N(
            h,
            wn(h, s),
            S
          );
        kn(h, s);
      }
      return null;
    }
    function y(h, s, S, z) {
      var H = s !== null ? s.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return H !== null ? null : i(h, s, "" + S, z);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Gt:
            return S.key === H ? r(h, s, S, z) : null;
          case Tt:
            return S.key === H ? g(h, s, S, z) : null;
          case rl:
            return S = va(S), y(h, s, S, z);
        }
        if (cl(S) || L(S))
          return H !== null ? null : T(h, s, S, z, null);
        if (typeof S.then == "function")
          return y(
            h,
            s,
            In(S),
            z
          );
        if (S.$$typeof === Ll)
          return y(
            h,
            s,
            wn(h, S),
            z
          );
        kn(h, S);
      }
      return null;
    }
    function b(h, s, S, z, H) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return h = h.get(S) || null, i(s, h, "" + z, H);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Gt:
            return h = h.get(
              z.key === null ? S : z.key
            ) || null, r(s, h, z, H);
          case Tt:
            return h = h.get(
              z.key === null ? S : z.key
            ) || null, g(s, h, z, H);
          case rl:
            return z = va(z), b(
              h,
              s,
              S,
              z,
              H
            );
        }
        if (cl(z) || L(z))
          return h = h.get(S) || null, T(s, h, z, H, null);
        if (typeof z.then == "function")
          return b(
            h,
            s,
            S,
            In(z),
            H
          );
        if (z.$$typeof === Ll)
          return b(
            h,
            s,
            S,
            wn(s, z),
            H
          );
        kn(s, z);
      }
      return null;
    }
    function O(h, s, S, z) {
      for (var H = null, k = null, C = s, Y = s = 0, jl = null; C !== null && Y < S.length; Y++) {
        C.index > Y ? (jl = C, C = null) : jl = C.sibling;
        var ll = y(
          h,
          C,
          S[Y],
          z
        );
        if (ll === null) {
          C === null && (C = jl);
          break;
        }
        l && C && ll.alternate === null && t(h, C), s = n(ll, s, Y), k === null ? H = ll : k.sibling = ll, k = ll, C = jl;
      }
      if (Y === S.length)
        return e(h, C), w && oe(h, Y), H;
      if (C === null) {
        for (; Y < S.length; Y++)
          C = N(h, S[Y], z), C !== null && (s = n(
            C,
            s,
            Y
          ), k === null ? H = C : k.sibling = C, k = C);
        return w && oe(h, Y), H;
      }
      for (C = a(C); Y < S.length; Y++)
        jl = b(
          C,
          h,
          Y,
          S[Y],
          z
        ), jl !== null && (l && (ll = jl.alternate, ll !== null && C.delete(ll.key === null ? Y : ll.key)), s = n(
          jl,
          s,
          Y
        ), k === null ? H = jl : k.sibling = jl, k = jl);
      return l && C.forEach(function(Ie) {
        return t(h, Ie);
      }), w && oe(h, Y), H;
    }
    function D(h, s, S, z) {
      if (S == null) throw Error(o(151));
      for (var H = null, k = null, C = s, Y = s = 0, jl = null, ll = S.next(); C !== null && !ll.done; Y++, ll = S.next()) {
        C.index > Y ? (jl = C, C = null) : jl = C.sibling;
        var Ie = y(h, C, ll.value, z);
        if (Ie === null) {
          C === null && (C = jl);
          break;
        }
        l && C && Ie.alternate === null && t(h, C), s = n(Ie, s, Y), k === null ? H = Ie : k.sibling = Ie, k = Ie, C = jl;
      }
      if (ll.done)
        return e(h, C), w && oe(h, Y), H;
      if (C === null) {
        for (; !ll.done; Y++, ll = S.next())
          ll = N(h, ll.value, z), ll !== null && (s = n(ll, s, Y), k === null ? H = ll : k.sibling = ll, k = ll);
        return w && oe(h, Y), H;
      }
      for (C = a(C); !ll.done; Y++, ll = S.next())
        ll = b(C, h, Y, ll.value, z), ll !== null && (l && (jl = ll.alternate, jl !== null && C.delete(
          jl.key === null ? Y : jl.key
        )), s = n(ll, s, Y), k === null ? H = ll : k.sibling = ll, k = ll);
      return l && C.forEach(function(ph) {
        return t(h, ph);
      }), w && oe(h, Y), H;
    }
    function K(h, s, S, z) {
      if (typeof S == "object" && S !== null && S.type === Et && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Gt:
            l: {
              for (var H = S.key; s !== null; ) {
                if (s.key === H) {
                  if (H = S.type, H === Et) {
                    if (s.tag === 7) {
                      e(
                        h,
                        s.sibling
                      ), z = u(
                        s,
                        S.props.children
                      ), Ue(z, S), z.return = h, h = z;
                      break l;
                    }
                  } else if (s.elementType === H || typeof H == "object" && H !== null && H.$$typeof === rl && va(H) === s.type) {
                    e(
                      h,
                      s.sibling
                    ), z = u(s, S.props), Ue(z, S), z.return = h, h = z;
                    break l;
                  }
                  e(h, s);
                  break;
                } else t(h, s);
                s = s.sibling;
              }
              S.type === Et ? (z = ia(
                S.props.children,
                h.mode,
                z,
                S.key
              ), Ue(z, S), z.return = h, h = z) : (z = Gn(
                S.type,
                S.key,
                S.props,
                null,
                h.mode,
                z
              ), Ue(z, S), z.return = h, h = z);
            }
            return c(h);
          case Tt:
            l: {
              for (H = S.key; s !== null; ) {
                if (s.key === H)
                  if (s.tag === 4 && s.stateNode.containerInfo === S.containerInfo && s.stateNode.implementation === S.implementation) {
                    e(
                      h,
                      s.sibling
                    ), z = u(s, S.children || []), z.return = h, h = z;
                    break l;
                  } else {
                    e(h, s);
                    break;
                  }
                else t(h, s);
                s = s.sibling;
              }
              z = Li(S, h.mode, z), z.return = h, h = z;
            }
            return c(h);
          case rl:
            return S = va(S), K(
              h,
              s,
              S,
              z
            );
        }
        if (cl(S))
          return O(
            h,
            s,
            S,
            z
          );
        if (L(S)) {
          if (H = L(S), typeof H != "function") throw Error(o(150));
          return S = H.call(S), D(
            h,
            s,
            S,
            z
          );
        }
        if (typeof S.then == "function")
          return K(
            h,
            s,
            In(S),
            z
          );
        if (S.$$typeof === Ll)
          return K(
            h,
            s,
            wn(h, S),
            z
          );
        kn(h, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, s !== null && s.tag === 6 ? (e(h, s.sibling), z = u(s, S), z.return = h, h = z) : (e(h, s), z = xi(S, h.mode, z), z.return = h, h = z), c(h)) : e(h, s);
    }
    return function(h, s, S, z) {
      try {
        Yu = 0;
        var H = K(
          h,
          s,
          S,
          z
        );
        return Ka = null, H;
      } catch (C) {
        if (C === Za || C === Fn) throw C;
        var k = et(29, C, null, h.mode);
        return k.lanes = z, k.return = h, k;
      }
    };
  }
  var ha = hs(!0), gs = hs(!1), je = !1;
  function Ji(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function wi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ce(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function xe(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (il & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Qn(l), ls(l, null, e), t;
    }
    return pn(l, a, t, e), Qn(l);
  }
  function Bu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, ao(l, e);
    }
  }
  function $i(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = c : n = n.next = c, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Fi = !1;
  function pu() {
    if (Fi) {
      var l = Va;
      if (l !== null) throw l;
    }
  }
  function Qu(l, t, e, a) {
    Fi = !1;
    var u = l.updateQueue;
    je = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, i = u.shared.pending;
    if (i !== null) {
      u.shared.pending = null;
      var r = i, g = r.next;
      r.next = null, c === null ? n = g : c.next = g, c = r;
      var T = l.alternate;
      T !== null && (T = T.updateQueue, i = T.lastBaseUpdate, i !== c && (i === null ? T.firstBaseUpdate = g : i.next = g, T.lastBaseUpdate = r));
    }
    if (n !== null) {
      var N = u.baseState;
      c = 0, T = g = r = null, i = n;
      do {
        var y = i.lane & -536870913, b = y !== i.lane;
        if (b ? (I & y) === y : (a & y) === y) {
          y !== 0 && y === da && (Fi = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, D = i;
            y = t;
            var K = e;
            switch (D.tag) {
              case 1:
                if (O = D.payload, typeof O == "function") {
                  N = O.call(K, N, y);
                  break l;
                }
                N = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = D.payload, y = typeof O == "function" ? O.call(K, N, y) : O, y == null) break l;
                N = $({}, N, y);
                break l;
              case 2:
                je = !0;
            }
          }
          y = i.callback, y !== null && (l.flags |= 64, b && (l.flags |= 8192), b = u.callbacks, b === null ? u.callbacks = [y] : b.push(y));
        } else
          b = {
            lane: y,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, T === null ? (g = T = b, r = N) : T = T.next = b, c |= y;
        if (i = i.next, i === null) {
          if (i = u.shared.pending, i === null)
            break;
          b = i, i = b.next, b.next = null, u.lastBaseUpdate = b, u.shared.pending = null;
        }
      } while (!0);
      T === null && (r = N), u.baseState = r, u.firstBaseUpdate = g, u.lastBaseUpdate = T, n === null && (u.shared.lanes = 0), Xe |= c, l.lanes = c, l.memoizedState = N;
    }
  }
  function Ss(l, t) {
    if (typeof l != "function")
      throw Error(o(191, l));
    l.call(t);
  }
  function bs(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Ss(e[l], t);
  }
  var Le = Xt(null), Pn = Xt(0);
  function Ts(l, t) {
    l = ge, bl(Pn, l), bl(Le, t), ge = l | t.baseLanes;
  }
  function Wi() {
    bl(Pn, ge), bl(Le, Le.current);
  }
  function Ii() {
    ge = Pn.current, Xl(Le), Xl(Pn);
  }
  var Kl = Xt(null), Wl = null;
  function Ye(l) {
    var t = l.alternate;
    bl(Jl, Jl.current & 1), bl(Kl, l), Wl === null && (t === null || Le.current !== null || t.memoizedState !== null) && (Wl = l);
  }
  function ki(l) {
    bl(Jl, Jl.current), bl(Kl, l), Wl === null && (Wl = l);
  }
  function Es(l) {
    l.tag === 22 ? (bl(Jl, Jl.current), bl(Kl, l), Wl === null && (Wl = l)) : Be();
  }
  function Be() {
    bl(Jl, Jl.current), bl(Kl, Kl.current);
  }
  function vt(l) {
    Xl(Kl), Wl === l && (Wl = null), Xl(Jl);
  }
  var Jl = Xt(0);
  function Gu(l, t) {
    bl(Kl, Kl.current), bl(Jl, t);
  }
  function Pi(l) {
    Xl(Jl), Xl(Kl), Wl === l && (Wl = null);
  }
  function lc(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || _r(e) || zr(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var me = 0, Z = null, yl = null, Rl = null, tc = !1, Ja = !1, ga = !1, ec = 0, Xu = 0, wa = null, cy = 0;
  function Ml() {
    throw Error(o(321));
  }
  function lf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!mt(l[e], t[e])) return !1;
    return !0;
  }
  function tf(l, t, e, a, u, n) {
    return me = n, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? ud : nd, ga = !1, n = e(a, u), ga = !1, Ja && (n = zs(
      t,
      e,
      a,
      u
    )), _s(l), n;
  }
  function _s(l) {
    U.H = rc;
    var t = yl !== null && yl.next !== null;
    if (me = 0, Rl = yl = Z = null, tc = !1, Xu = 0, wa = null, t) throw Error(o(300));
    l === null || Ul || (l = l.dependencies, l !== null && Jn(l) && (Ul = !0));
  }
  function zs(l, t, e, a) {
    Z = l;
    var u = 0;
    do {
      if (Ja && (wa = null), Xu = 0, Ja = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Rl = yl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = vy, n = t(e, a);
    } while (Ja);
    return n;
  }
  function iy() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Vu(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (Z.flags |= 1024), t;
  }
  function ef() {
    var l = ec !== 0;
    return ec = 0, l;
  }
  function af(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function uf(l) {
    if (tc) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      tc = !1;
    }
    me = 0, Rl = yl = Z = null, Ja = !1, Xu = ec = 0, wa = null;
  }
  function kl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Rl === null ? Z.memoizedState = Rl = l : Rl = Rl.next = l, Rl;
  }
  function Hl() {
    if (yl === null) {
      var l = Z.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = yl.next;
    var t = Rl === null ? Z.memoizedState : Rl.next;
    if (t !== null)
      Rl = t, yl = l;
    else {
      if (l === null)
        throw Z.alternate === null ? Error(o(467)) : Error(o(310));
      yl = l, l = {
        memoizedState: yl.memoizedState,
        baseState: yl.baseState,
        baseQueue: yl.baseQueue,
        queue: yl.queue,
        next: null
      }, Rl === null ? Z.memoizedState = Rl = l : Rl = Rl.next = l;
    }
    return Rl;
  }
  function ac() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vu(l) {
    var t = Xu;
    return Xu += 1, wa === null && (wa = []), l = ms(wa, l, t), t = Z, (Rl === null ? t.memoizedState : Rl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? ud : nd), l;
  }
  function uc(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Vu(l);
      if (l.$$typeof === A) return;
      if (l.$$typeof === Ll) return Zl(l);
    }
    throw Error(o(438, String(l)));
  }
  function nf(l) {
    var t = null, e = Z.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = Z.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = ac(), Z.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = la;
    return t.index++, e;
  }
  function ve(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function nc(l) {
    var t = Hl();
    return cf(t, yl, l);
  }
  function cf(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var i = c = null, r = null, g = t, T = !1;
      do {
        var N = g.lane & -536870913;
        if (N !== g.lane ? (I & N) === N : (me & N) === N) {
          var y = g.revertLane;
          if (y === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), N === da && (T = !0);
          else if ((me & y) === y) {
            g = g.next, y === da && (T = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, r === null ? (i = r = N, c = n) : r = r.next = N, Z.lanes |= y, Xe |= y;
          N = g.action, ga && e(n, N), n = g.hasEagerState ? g.eagerState : e(n, N);
        } else
          y = {
            lane: N,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, r === null ? (i = r = y, c = n) : r = r.next = y, Z.lanes |= N, Xe |= N;
        g = g.next;
      } while (g !== null && g !== t);
      if (r === null ? c = n : r.next = i, !mt(n, l.memoizedState) && (Ul = !0, T && (e = Va, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = r, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function ff(l) {
    var t = Hl(), e = t.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      mt(n, t.memoizedState) || (Ul = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function Ns(l, t, e) {
    var a = Z, u = Hl(), n = w;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = t();
    var c = !mt(
      (yl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Ul = !0), u = u.queue, sf(Ms.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Rl !== null && (Rl.memoizedState.tag & 1) !== 0, $a(
      l ? 9 : 8,
      { destroy: void 0 },
      Os.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, gl === null) throw Error(o(349));
      n || (me & 127) !== 0 || As(a, t, e);
    }
    return e;
  }
  function As(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = Z.updateQueue, t === null ? (t = ac(), Z.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function Os(l, t, e, a) {
    t.value = e, t.getSnapshot = a, qs(t) && Hs(l);
  }
  function Ms(l, t, e) {
    return e(function() {
      qs(t) && Hs(l);
    });
  }
  function qs(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !mt(l, e);
    } catch {
      return !0;
    }
  }
  function Hs(l) {
    var t = ca(l, 2);
    t !== null && ct(t, l, 2);
  }
  function rf(l) {
    var t = kl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ga) {
        Ae(!0);
        try {
          e();
        } finally {
          Ae(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ve,
      lastRenderedState: l
    }, t;
  }
  function Ds(l, t, e, a) {
    return l.baseState = e, cf(
      l,
      yl,
      typeof a == "function" ? a : ve
    );
  }
  function fy(l, t, e, a, u) {
    if (fc(l)) throw Error(o(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          n.listeners.push(c);
        }
      };
      U.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, Rs(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function Rs(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = U.T, c = {};
      c.types = n !== null ? n.types : null, U.T = c;
      try {
        var i = e(u, a), r = U.S;
        r !== null && r(c, i), Us(l, t, i);
      } catch (g) {
        of(l, t, g);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), U.T = n;
      }
    } else
      try {
        n = e(u, a), Us(l, t, n);
      } catch (g) {
        of(l, t, g);
      }
  }
  function Us(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        js(l, t, a);
      },
      function(a) {
        return of(l, t, a);
      }
    ) : js(l, t, e);
  }
  function js(l, t, e) {
    t.status = "fulfilled", t.value = e, Cs(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, Rs(l, e)));
  }
  function of(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, Cs(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function Cs(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function xs(l, t) {
    return t;
  }
  function Ls(l, t) {
    if (w) {
      var e = gl.formState;
      if (e !== null) {
        l: {
          var a = Z;
          if (w) {
            if (Tl) {
              t: {
                for (var u = Tl, n = Mt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ht(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Tl = Ht(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            De(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = kl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xs,
      lastRenderedState: t
    }, e.queue = a, e = td.bind(
      null,
      Z,
      a
    ), a.dispatch = e, a = rf(!1), n = hf.bind(
      null,
      Z,
      !1,
      a.queue
    ), a = kl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = fy.bind(
      null,
      Z,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function Ys(l) {
    var t = Hl();
    return Bs(t, yl, l);
  }
  function Bs(l, t, e) {
    if (t = cf(
      l,
      t,
      xs
    )[0], l = nc(ve)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Vu(t);
      } catch (c) {
        throw c === Za ? Fn : c;
      }
    else a = t;
    t = Hl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (Z.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      ry.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function ry(l, t) {
    l.action = t;
  }
  function ps(l) {
    var t = Hl(), e = yl;
    if (e !== null)
      return Bs(t, e, l);
    Hl(), t = t.memoizedState, e = Hl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function $a(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = Z.updateQueue, t === null && (t = ac(), Z.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Qs() {
    return Hl().memoizedState;
  }
  function cc(l, t, e, a) {
    var u = kl();
    Z.flags |= l, u.memoizedState = $a(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function ic(l, t, e, a) {
    var u = Hl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    yl !== null && a !== null && lf(a, yl.memoizedState.deps) ? u.memoizedState = $a(t, n, e, a) : (Z.flags |= l, u.memoizedState = $a(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Gs(l, t) {
    cc(8390656, 8, l, t);
  }
  function sf(l, t) {
    ic(2048, 8, l, t);
  }
  function oy(l) {
    Z.flags |= 4;
    var t = Z.updateQueue;
    if (t === null)
      t = ac(), Z.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Xs(l) {
    var t = Hl().memoizedState;
    return oy({ ref: t, nextImpl: l }), function() {
      if ((il & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Vs(l, t) {
    return ic(4, 2, l, t);
  }
  function Zs(l, t) {
    return ic(4, 4, l, t);
  }
  function Ks(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Js(l, t, e) {
    e = e != null ? e.concat([l]) : null, ic(4, 4, Ks.bind(null, t, l), e);
  }
  function df() {
  }
  function ws(l, t) {
    var e = Hl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && lf(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function $s(l, t) {
    var e = Hl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && lf(t, a[1]))
      return a[0];
    if (a = l(), ga) {
      Ae(!0);
      try {
        l();
      } finally {
        Ae(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function mf(l, t, e) {
    return e === void 0 || (me & 1073741824) !== 0 && (I & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = um(), Z.lanes |= l, Xe |= l, e);
  }
  function Fs(l, t, e, a) {
    return mt(e, t) ? e : Le.current !== null ? (l = mf(l, e, a), mt(l, t) || (Ul = !0), l) : (me & 106) === 0 || (me & 1073741824) !== 0 && (I & 261930) === 0 ? (Ul = !0, l.memoizedState = e) : (l = um(), Z.lanes |= l, Xe |= l, t);
  }
  function Ws(l, t, e, a, u) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var c = U.T, i = {};
    i.types = c !== null ? c.types : null, U.T = i, hf(l, !1, t, e);
    try {
      var r = u(), g = U.S;
      if (g !== null && g(i, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var T = ny(
          r,
          a
        );
        Zu(
          l,
          t,
          T,
          St(l)
        );
      } else
        Zu(
          l,
          t,
          a,
          St(l)
        );
    } catch (N) {
      Zu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: N },
        St()
      );
    } finally {
      G.p = n, c !== null && i.types !== null && (c.types = i.types), U.T = c;
    }
  }
  function sy() {
  }
  function vf(l, t, e, a) {
    if (l.tag !== 5) throw Error(o(476));
    var u = Is(l).queue;
    Ws(
      l,
      u,
      t,
      ae,
      e === null ? sy : function() {
        return ks(l), e(a);
      }
    );
  }
  function Is(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: ae
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function ks(l) {
    var t = Is(l);
    t.next === null && (t = l.alternate.memoizedState), Zu(
      l,
      t.next.queue,
      {},
      St()
    );
  }
  function yf() {
    return Zl(mu);
  }
  function Ps() {
    return Hl().memoizedState;
  }
  function ld() {
    return Hl().memoizedState;
  }
  function dy(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = St();
          l = Ce(e);
          var a = xe(t, l, e);
          a !== null && (ct(a, t, e), Bu(a, t, e)), t = { cache: Xi() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function my(l, t, e) {
    var a = St();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fc(l) ? ed(t, e) : (e = ji(l, t, e, a), e !== null && (ct(e, l, a), ad(e, t, a)));
  }
  function td(l, t, e) {
    var a = St();
    Zu(l, t, e, a);
  }
  function Zu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fc(l)) ed(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, i = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = i, mt(i, c))
            return pn(l, t, u, 0), gl === null && Bn(), !1;
        } catch {
        }
      if (e = ji(l, t, u, a), e !== null)
        return ct(e, l, a), ad(e, t, a), !0;
    }
    return !1;
  }
  function hf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: cr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fc(l)) {
      if (t) throw Error(o(479));
    } else
      t = ji(
        l,
        e,
        a,
        2
      ), t !== null && ct(t, l, 2);
  }
  function fc(l) {
    var t = l.alternate;
    return l === Z || t !== null && t === Z;
  }
  function ed(l, t) {
    Ja = tc = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function ad(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, ao(l, e);
    }
  }
  var rc = {
    readContext: Zl,
    use: uc,
    useCallback: Ml,
    useContext: Ml,
    useEffect: Ml,
    useImperativeHandle: Ml,
    useLayoutEffect: Ml,
    useInsertionEffect: Ml,
    useMemo: Ml,
    useReducer: Ml,
    useRef: Ml,
    useState: Ml,
    useDebugValue: Ml,
    useDeferredValue: Ml,
    useTransition: Ml,
    useSyncExternalStore: Ml,
    useId: Ml,
    useHostTransitionStatus: Ml,
    useFormState: Ml,
    useActionState: Ml,
    useOptimistic: Ml,
    useMemoCache: Ml,
    useCacheRefresh: Ml,
    useEffectEvent: Ml
  }, ud = {
    readContext: Zl,
    use: uc,
    useCallback: function(l, t) {
      return kl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Zl,
    useEffect: Gs,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, cc(
        4194308,
        4,
        Ks.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return cc(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      cc(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = kl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ga) {
        Ae(!0);
        try {
          l();
        } finally {
          Ae(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = kl();
      if (e !== void 0) {
        var u = e(t);
        if (ga) {
          Ae(!0);
          try {
            e(t);
          } finally {
            Ae(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = my.bind(
        null,
        Z,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = kl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = rf(l);
      var t = l.queue, e = td.bind(null, Z, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: df,
    useDeferredValue: function(l, t) {
      var e = kl();
      return mf(e, l, t);
    },
    useTransition: function() {
      var l = rf(!1);
      return l = Ws.bind(
        null,
        Z,
        l.queue,
        !0,
        !1
      ), kl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = Z, u = kl();
      if (w) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = t(), gl === null)
          throw Error(o(349));
        (I & 127) !== 0 || As(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Gs(Ms.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        Os.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = kl(), t = gl.identifierPrefix;
      if (w) {
        var e = Jt, a = Kt;
        e = (a & ~(1 << 32 - st(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = ec++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = cy++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: yf,
    useFormState: Ls,
    useActionState: Ls,
    useOptimistic: function(l) {
      var t = kl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = hf.bind(
        null,
        Z,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: nf,
    useCacheRefresh: function() {
      return kl().memoizedState = dy.bind(
        null,
        Z
      );
    },
    useEffectEvent: function(l) {
      var t = kl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((il & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, nd = {
    readContext: Zl,
    use: uc,
    useCallback: ws,
    useContext: Zl,
    useEffect: sf,
    useImperativeHandle: Js,
    useInsertionEffect: Vs,
    useLayoutEffect: Zs,
    useMemo: $s,
    useReducer: nc,
    useRef: Qs,
    useState: function() {
      return nc(ve);
    },
    useDebugValue: df,
    useDeferredValue: function(l, t) {
      var e = Hl();
      return Fs(
        e,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = nc(ve)[0], t = Hl().memoizedState;
      return [
        typeof l == "boolean" ? l : Vu(l),
        t
      ];
    },
    useSyncExternalStore: Ns,
    useId: Ps,
    useHostTransitionStatus: yf,
    useFormState: Ys,
    useActionState: Ys,
    useOptimistic: function(l, t) {
      var e = Hl();
      return Ds(e, yl, l, t);
    },
    useMemoCache: nf,
    useCacheRefresh: ld,
    useEffectEvent: Xs
  }, vy = {
    readContext: Zl,
    use: uc,
    useCallback: ws,
    useContext: Zl,
    useEffect: sf,
    useImperativeHandle: Js,
    useInsertionEffect: Vs,
    useLayoutEffect: Zs,
    useMemo: $s,
    useReducer: ff,
    useRef: Qs,
    useState: function() {
      return ff(ve);
    },
    useDebugValue: df,
    useDeferredValue: function(l, t) {
      var e = Hl();
      return yl === null ? mf(e, l, t) : Fs(
        e,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = ff(ve)[0], t = Hl().memoizedState;
      return [
        typeof l == "boolean" ? l : Vu(l),
        t
      ];
    },
    useSyncExternalStore: Ns,
    useId: Ps,
    useHostTransitionStatus: yf,
    useFormState: ps,
    useActionState: ps,
    useOptimistic: function(l, t) {
      var e = Hl();
      return yl !== null ? Ds(e, yl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: nf,
    useCacheRefresh: ld,
    useEffectEvent: Xs
  };
  function gf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : $({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var Sf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = xe(l, u, a), t !== null && (ct(t, l, a), Bu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = xe(l, u, a), t !== null && (ct(t, l, a), Bu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = St(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = xe(l, a, e), t !== null && (ct(t, l, e), Bu(t, l, e));
    }
  };
  function cd(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Du(e, a) || !Du(u, n) : !0;
  }
  function id(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && Sf.enqueueReplaceState(t, t.state, null);
  }
  function Sa(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = $({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function fd(l) {
    Yn(l);
  }
  function rd(l) {
    console.error(l);
  }
  function od(l) {
    Yn(l);
  }
  function oc(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function sd(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function bf(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      oc(l, t);
    }, e;
  }
  function dd(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function md(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        sd(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      sd(t, e, a), typeof u != "function" && (Ve === null ? Ve = /* @__PURE__ */ new Set([this]) : Ve.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function yy(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && oa(
        t,
        e,
        u,
        !0
      ), e = Kl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Wl === null ? Rc() : e.alternate === null && ql === 0 && (ql = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Wn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), ar(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Wn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), ar(l, a, u)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return ar(l, a, u), Rc(), !1;
    }
    if (w)
      return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Bi && (l = Error(o(422), { cause: a }), ju(Nt(l, e)))) : (a !== Bi && (t = Error(o(423), {
        cause: a
      }), ju(
        Nt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Nt(a, e), u = bf(
        l.stateNode,
        a,
        u
      ), $i(l, u), ql !== 4 && (ql = 2)), !1;
    var n = Error(o(520), { cause: a });
    if (n = Nt(n, e), ku === null ? ku = [n] : ku.push(n), ql !== 4 && (ql = 2), t === null) return !0;
    a = Nt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = bf(e.stateNode, a, l), $i(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ve === null || !Ve.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = dd(u), md(
              u,
              l,
              e,
              a
            ), $i(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var Tf = Error(o(461)), Ul = !1;
  function Cl(l, t, e, a) {
    t.child = l === null ? gs(t, null, e, a) : ha(
      t,
      l.child,
      e,
      a
    );
  }
  function vd(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a)
        i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return sa(t), a = tf(
      l,
      t,
      e,
      c,
      n,
      u
    ), i = ef(), l !== null && !Ul ? (af(l, t, u), ye(l, t, u)) : (w && i && Vn(t), t.flags |= 1, Cl(l, t, a, u), t.child);
  }
  function yd(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Ci(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, hd(
        l,
        t,
        n,
        a,
        u
      )) : (l = Gn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !qf(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Du, e(c, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = re(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function hd(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Du(n, a) && l.ref === t.ref)
        if (Ul = !1, t.pendingProps = a = n, qf(l, u))
          (l.flags & 131072) !== 0 && (Ul = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return Ef(
      l,
      t,
      e,
      a,
      u
    );
  }
  function gd(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return Sd(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && $n(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Ts(t, n) : Wi(), Es(t);
      else
        return a = t.lanes = 536870912, Sd(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? ($n(t, n.cachePool), Ts(t, n), Be(), t.memoizedState = null) : (l !== null && $n(t, null), Wi(), Be());
    return Cl(l, t, u, e), t.child;
  }
  function Ku(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Sd(l, t, e, a, u) {
    var n = Zi();
    return n = n === null ? null : { parent: Dl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && $n(t, null), Wi(), Es(t), l !== null && oa(l, t, a, !0), t.childLanes = u, null;
  }
  function sc(l, t) {
    return t = dc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function bd(l, t, e) {
    return ha(t, l.child, null, e), l = sc(t, t.pendingProps), l.flags |= 2, vt(t), t.memoizedState = null, l;
  }
  function hy(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (w) {
        if (a.mode === "hidden")
          return l = sc(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ku(null, l);
        if (ki(t), (l = Tl) ? (l = Km(
          l,
          Mt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: qe !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = es(l), e.return = t, t.child = e, Bl = t, Tl = null)) : l = null, l === null) throw De(t);
        return t.lanes = 536870912, null;
      }
      return sc(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (ki(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = bd(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Ul || oa(l, t, e, !1), u = (e & l.childLanes) !== 0, Ul || u) {
        if (Le.current === null) {
          if (a = gl, a !== null && (c = uo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, ca(l, c), ct(a, l, c), Tf;
          Rc();
        }
        t = bd(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Tl = Ht(c.nextSibling), Bl = t, w = !0, He = null, Mt = !1, l !== null && ns(t, l), t = sc(t, a), t.flags |= 134221824;
      return t;
    }
    return l = re(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Fa(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(o(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function Ef(l, t, e, a, u) {
    return sa(t), e = tf(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = ef(), l !== null && !Ul ? (af(l, t, u), ye(l, t, u)) : (w && a && Vn(t), t.flags |= 1, Cl(l, t, e, u), t.child);
  }
  function Td(l, t, e, a, u, n) {
    return sa(t), t.updateQueue = null, e = zs(
      t,
      a,
      e,
      u
    ), _s(l), a = ef(), l !== null && !Ul ? (af(l, t, n), ye(l, t, n)) : (w && a && Vn(t), t.flags |= 1, Cl(l, t, e, n), t.child);
  }
  function Ed(l, t, e, a, u) {
    if (sa(t), t.stateNode === null) {
      var n = pa, c = e.contextType;
      typeof c == "object" && c !== null && (n = Zl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Sf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Ji(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? Zl(c) : pa, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (gf(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && Sf.enqueueReplaceState(n, n.state, null), Qu(t, a, n, u), pu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, r = Sa(e, i);
      n.props = r;
      var g = n.context, T = e.contextType;
      c = pa, typeof T == "object" && T !== null && (c = Zl(T));
      var N = e.getDerivedStateFromProps;
      T = typeof N == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, T || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || g !== c) && id(
        t,
        n,
        a,
        c
      ), je = !1;
      var y = t.memoizedState;
      n.state = y, Qu(t, a, n, u), pu(), g = t.memoizedState, i || y !== g || je ? (typeof N == "function" && (gf(
        t,
        e,
        N,
        a
      ), g = t.memoizedState), (r = je || cd(
        t,
        e,
        r,
        a,
        y,
        g,
        c
      )) ? (T || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = c, a = r) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, wi(l, t), c = t.memoizedProps, T = Sa(e, c), n.props = T, N = t.pendingProps, y = n.context, g = e.contextType, r = pa, typeof g == "object" && g !== null && (r = Zl(g)), i = e.getDerivedStateFromProps, (g = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== N || y !== r) && id(
        t,
        n,
        a,
        r
      ), je = !1, y = t.memoizedState, n.state = y, Qu(t, a, n, u), pu();
      var b = t.memoizedState;
      c !== N || y !== b || je || l !== null && l.dependencies !== null && Jn(l.dependencies) ? (typeof i == "function" && (gf(
        t,
        e,
        i,
        a
      ), b = t.memoizedState), (T = je || cd(
        t,
        e,
        T,
        a,
        y,
        b,
        r
      ) || l !== null && l.dependencies !== null && Jn(l.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, b, r), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        b,
        r
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = b), n.props = a, n.state = b, n.context = r, a = T) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Fa(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ha(
      t,
      l.child,
      null,
      u
    ), t.child = ha(
      t,
      null,
      e,
      u
    )) : Cl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function _d(l, t, e, a) {
    return fa(), t.flags |= 256, Cl(l, t, e, a), t.child;
  }
  var _f = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function zf(l) {
    return { baseLanes: l, cachePool: ss() };
  }
  function Nf(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= gt), l;
  }
  function zd(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Jl.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (w) {
        if (u ? Ye(t) : Be(), (l = Tl) ? (l = Km(
          l,
          Mt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: qe !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = es(l), e.return = t, t.child = e, Bl = t, Tl = null)) : l = null, l === null) throw De(t);
        return zr(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Be(), u = t.mode, n = dc(
        { mode: "hidden", children: n },
        u
      ), a = ia(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = zf(e), a.childLanes = Nf(
        l,
        c,
        e
      ), t.memoizedState = _f, Ku(null, a)) : (Ye(t), Af(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var r = i.dehydrated;
      if (r !== null)
        return gy(
          l,
          t,
          n,
          c,
          a,
          r,
          i,
          e
        );
    }
    return u ? (Be(), u = a.fallback, n = t.mode, i = l.child, r = i.sibling, a = re(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, r !== null ? u = re(r, u) : (u = ia(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Ku(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = zf(e) : (n = u.cachePool, n !== null ? (i = Dl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = ss(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = Nf(
      l,
      c,
      e
    ), t.memoizedState = _f, Ku(l.child, a)) : (Ye(t), e = l.child, l = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function Af(l, t) {
    return t = dc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function dc(l, t) {
    return l = et(22, l, null, t), l.lanes = 0, l;
  }
  function mc(l, t, e) {
    return ha(t, l.child, null, e), l = Af(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function gy(l, t, e, a, u, n, c, i) {
    if (e)
      return t.flags & 256 ? (Ye(t), t.flags &= -257, mc(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (Be(), t.child = l.child, t.flags |= 128, null) : (Be(), n = u.fallback, c = t.mode, u = dc(
        { mode: "visible", children: u.children },
        c
      ), n = ia(
        n,
        c,
        i,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, ha(t, l.child, null, i), u = t.child, u.memoizedState = zf(i), u.childLanes = Nf(
        l,
        a,
        i
      ), t.memoizedState = _f, Ku(null, u));
    if (Ye(t), zr(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var r = a.dgst;
      return a = r, a !== "" && (u = Error(o(419)), u.stack = "", u.digest = a, ju({ value: u, source: null, stack: null })), mc(
        l,
        t,
        i
      );
    }
    if (Ul || oa(l, t, i, !1), a = (i & l.childLanes) !== 0, Ul || a) {
      if (Le.current !== null)
        return mc(
          l,
          t,
          i
        );
      if (a = gl, a !== null && (u = uo(
        a,
        i
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, ca(l, u), ct(a, l, u), Tf;
      return _r(n) || Rc(), mc(
        l,
        t,
        i
      );
    }
    return _r(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, Tl = Ht(n.nextSibling), Bl = t, w = !0, He = null, Mt = !1, l !== null && ns(t, l), t = Af(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function Nd(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Kn(l.return, t, e);
  }
  function Ad(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && lc(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function vc(l, t, e, a, u, n) {
    var c = l.memoizedState;
    c === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function Of(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function Mf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Jl.current;
    if (t.flags & 128)
      return Gu(t, c), null;
    var i = (c & 2) !== 0;
    if (i ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Gu(t, c), u === "backwards" && l !== null ? (Of(l), Cl(l, t, a, e), Of(l)) : Cl(l, t, a, e), a = w ? Uu : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && Nd(l, e, t);
        else if (l.tag === 19)
          Nd(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = Ad(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, Of(t)), vc(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && lc(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        vc(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        vc(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = Ad(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), vc(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function Od(l, t, e) {
    var a = t.pendingProps;
    return Re(t, t.type, a.value), Cl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Xe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (oa(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (l = t.child, e = re(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = re(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function qf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Jn(l)));
  }
  function Sy(l, t, e) {
    switch (t.tag) {
      case 3:
        bn(t, t.stateNode.containerInfo), Re(t, Dl, l.memoizedState.cache), fa();
        break;
      case 27:
      case 5:
        li(t);
        break;
      case 4:
        bn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Re(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ki(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ye(t), t.flags |= 128, null;
          a = oa(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? zd(l, t, e) : (Ye(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Ye(t);
        break;
      case 19:
        if (t.flags & 128)
          return Mf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (oa(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return Mf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Gu(t, Jl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, gd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Re(t, Dl, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function Md(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ul = !0;
      else {
        if (!qf(l, e) && (t.flags & 128) === 0)
          return Ul = !1, Sy(
            l,
            t,
            e
          );
        Ul = (l.flags & 131072) !== 0;
      }
    else
      Ul = !1, w && (t.flags & 1048576) !== 0 && us(t, Uu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = va(t.elementType), t.type = l, typeof l == "function")
            Ci(l) ? (a = Sa(l, a), t.tag = 1, t = Ed(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = Ef(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === M) {
                t.tag = 11, t = vd(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === hl) {
                t.tag = 14, t = yd(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Ll) {
                t.tag = 10, t.type = l, t = Od(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = el(l) || l, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ef(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = Sa(
          a,
          t.pendingProps
        ), Ed(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (bn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(o(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, wi(l, t), Qu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, Re(t, Dl, a), a !== n.cache && Gi(
            t,
            [Dl],
            e,
            !0
          ), pu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = _d(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Nt(
                Error(o(424)),
                t
              ), ju(u), t = _d(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Tl = Ht(l.firstChild), Bl = t, w = !0, He = null, Mt = !0, e = gs(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (fa(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Cl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Fa(l, t), l === null ? (e = km(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : w || (t.stateNode = Rm(
          t.type,
          t.pendingProps,
          ze.current,
          t
        )) : t.memoizedState = km(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return li(t), l === null && w && (a = t.stateNode = $m(
          t.type,
          t.pendingProps,
          ze.current
        ), Bl = t, Mt = !0, u = Tl, Je(t.type) ? (Nr = u, Tl = Ht(a.firstChild)) : Tl = u), Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Fa(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && w && ((u = a = Tl) && (a = dh(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Bl = t, Tl = Ht(a.firstChild), Mt = !1, u = !0) : u = !1), u || De(t)), li(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, yr(u, n) ? a = null : c !== null && yr(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = tf(
          l,
          t,
          iy,
          null,
          null,
          e
        ), mu._currentValue = u), Fa(l, t), Cl(l, t, a, e), t.child;
      case 6:
        return l === null && w && ((l = e = Tl) && (e = mh(
          e,
          t.pendingProps,
          Mt
        ), e !== null ? (t.stateNode = e, Bl = t, Tl = null, l = !0) : l = !1), l || De(t)), null;
      case 13:
        return zd(l, t, e);
      case 4:
        return bn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ha(
          t,
          null,
          a,
          e
        ) : Cl(l, t, a, e), t.child;
      case 11:
        return vd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Fa(l, t), Cl(l, t, a, e), t.child;
      case 8:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return Od(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, sa(t), u = Zl(u), a = a(u), t.flags |= 1, Cl(l, t, a, e), t.child;
      case 14:
        return yd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return hd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return Mf(l, t, e);
      case 31:
        return hy(l, t, e);
      case 22:
        return gd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return sa(t), a = Zl(Dl), l === null ? (u = Zi(), u === null && (u = gl, n = Xi(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Ji(t), Re(t, Dl, u)) : ((l.lanes & e) !== 0 && (wi(l, t), Qu(t, null, null, e), pu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Re(t, Dl, a)) : (a = n.cache, Re(t, Dl, a), a !== u.cache && Gi(
          t,
          [Dl],
          e,
          !0
        ))), Cl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : w && Vn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Fa(l, t), Cl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function Hf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? e0(t, a) : e0(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (fm()) l.flags |= 8192;
        else
          throw ya = Wn, Ki;
    } else l.flags &= -16777217;
  }
  function qd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !a0(t))
      if (fm()) l.flags |= 8192;
      else
        throw ya = Wn, Ki;
  }
  function yc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? to() : 536870912, l.lanes |= t, lu |= t);
  }
  function Ju(l, t) {
    if (!w)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function El(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function by(l, t, e) {
    var a = t.pendingProps;
    switch (Yi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return El(t), null;
      case 1:
        return El(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), de(Dl), Oa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Xa(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pi())), El(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (El(t), qd(t, n)) : (El(t), Hf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), El(t), qd(t, n)) : (El(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), El(t), Hf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (Tn(t), e = ze.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, Xa(t) ? cs(t) : (l = $m(u, a, e), t.stateNode = l, he(t));
        }
        return El(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Tn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return El(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, Xa(t))
            cs(t);
          else {
            var c = an(
              ze.current
            );
            switch (n) {
              case 1:
                n = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = c.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? c.createElement(u, { is: a.is }) : c.createElement(u);
                }
            }
            n[Vl] = t, n[tt] = a;
            l: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break l;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break l;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = n;
            l: switch ($l(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && he(t);
          }
        }
        return El(t), t.subtreeFlags &= -33554433, Hf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (l = ze.current, Xa(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Bl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Vl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || Mm(l.nodeValue, e)), l || De(t, !0);
          } else
            l = an(l).createTextNode(
              a
            ), l[Vl] = t, t.stateNode = l;
        }
        return El(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Xa(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
              l[Vl] = t;
            } else
              fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), l = !1;
          } else
            e = pi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return El(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Xa(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Vl] = t;
            } else
              fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            El(t), u = !1;
          } else
            u = pi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (vt(t), t) : (vt(t), null);
        }
        return vt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), yc(t, t.updateQueue), El(t), null);
      case 4:
        return Oa(), l === null && or(t.stateNode.containerInfo), t.flags |= 67108864, El(t), null;
      case 10:
        return de(t.type), El(t), null;
      case 19:
        if (Pi(t), a = t.memoizedState, a === null) return El(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Ju(a, !1);
          else {
            if (ql !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = lc(l), n !== null) {
                  for (t.flags |= 128, Ju(a, !1), l = n.updateQueue, t.updateQueue = l, yc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    ts(e, l), e = e.sibling;
                  return Gu(
                    t,
                    Jl.current & 1 | 2
                  ), w && oe(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && rt() > Mc && (t.flags |= 128, u = !0, Ju(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = lc(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, yc(t, l), Ju(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !w)
                return El(t), null;
            } else
              2 * rt() - a.renderingStartTime > Mc && e !== 536870912 && (t.flags |= 128, u = !0, Ju(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = rt(), l.sibling = null, n = Jl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || w ? Gu(t, n) : (e = n, bl(Kl, t), bl(Jl, e), Wl === null && (Wl = t)), w && oe(t, a.treeForkCount), l;
        }
        return El(t), null;
      case 22:
      case 23:
        return vt(t), Ii(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (El(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : El(t), e = t.updateQueue, e !== null && yc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Xl(ma), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), de(Dl), El(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, El(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function Ty(l, t) {
    switch (Yi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return de(Dl), Oa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Tn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (vt(t), t.alternate === null)
            throw Error(o(340));
          fa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (vt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          fa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Pi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Oa(), null;
      case 10:
        return de(t.type), null;
      case 22:
      case 23:
        return vt(t), Ii(), l !== null && Xl(ma), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return de(Dl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Hd(l, t) {
    switch (Yi(t), t.tag) {
      case 3:
        de(Dl), Oa();
        break;
      case 26:
      case 27:
      case 5:
        Tn(t);
        break;
      case 4:
        Oa();
        break;
      case 31:
        t.memoizedState !== null && vt(t);
        break;
      case 13:
        vt(t);
        break;
      case 19:
        Pi(t);
        break;
      case 10:
        de(t.type);
        break;
      case 22:
      case 23:
        vt(t), Ii(), l !== null && Xl(ma);
        break;
      case 24:
        de(Dl);
    }
  }
  function wu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (i) {
      ml(t, t.return, i);
    }
  }
  function pe(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var c = a.inst, i = c.destroy;
            if (i !== void 0) {
              c.destroy = void 0, u = t;
              var r = e, g = i;
              try {
                g();
              } catch (T) {
                ml(
                  u,
                  r,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (T) {
      ml(t, t.return, T);
    }
  }
  function Dd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        bs(t, e);
      } catch (a) {
        ml(l, l.return, a);
      }
    }
  }
  function Rd(l, t, e) {
    e.props = Sa(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      ml(l, t, a);
    }
  }
  function wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = ie(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Bm(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new bt(l);
              _(
                l.child,
                !1,
                oh,
                c,
                void 0,
                void 0
              ), l.stateNode = c;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (i) {
      ml(l, t, i);
    }
  }
  function wl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ml(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          ml(l, t, u);
        }
      else e.current = null;
  }
  function hc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Zm(
          l.stateNode,
          t[e]
        );
  }
  function Ud(l) {
    for (var t = l.return; t !== null && (Rf(t) && Zm(l.stateNode, t.stateNode), !Df(t)); )
      t = t.return;
  }
  function $u(l) {
    for (var t = l.return; t !== null && (Rf(t) && sh(l.stateNode, t.stateNode), !Df(t)); )
      t = t.return;
  }
  function Df(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Rf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Uf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      ml(l, l.return, u);
    }
  }
  function jf(l, t, e) {
    try {
      var a = l.stateNode;
      Jy(a, l.type, e, t), a[tt] = t;
    } catch (u) {
      ml(l, l.return, u);
    }
  }
  function jd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Je(l.type) || l.tag === 4;
  }
  function Cf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || jd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Je(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function xf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Zt)), hc(l, a), al = !0;
    else if (u !== 4 && (u === 27 && (hc(l, a), a = null, Je(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (xf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        xf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function gc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), hc(l, a), al = !0;
    else if (u !== 4 && (u === 27 && (hc(l, a), a = null, Je(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (gc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        gc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function Cd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      $l(t, a, e), t[Vl] = l, t[tt] = e;
    } catch (n) {
      ml(l, l.return, n);
    }
  }
  var Sc = !1, yt = null;
  function xd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (Sc = !0);
  }
  var $t = null;
  function Ld() {
    var l = $t;
    return $t = null, l;
  }
  var at = 0;
  function Wa(l, t, e, a, u) {
    return at = 0, Yd(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function Yd(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var i = Sr(c);
          a.push(i), i.view && (n = !0);
        } else
          n || Sr(c).view && (n = !0);
        Sc = !0, Lm(
          c,
          at === 0 ? t : t + "_" + at,
          e
        ), at++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || Yd(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function Ft(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Ym(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || Ft(
        l.child,
        t
      )), l = l.sibling;
  }
  function bc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (bc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var e = t.name;
          t = fe(t.default, t.share), t !== "none" && (Wa(
            l,
            e,
            t,
            null,
            !1
          ) || Ft(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Lf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ie(a, e), n = fe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Wa(l, u, n, null, !1) ? (bc(l), e.paired || t || uu(l, a.onEnter)) : Ft(l.child, !1) : bc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Lf(l, t), l = l.sibling;
    else bc(l);
  }
  function Yf(l) {
    if (yt !== null && yt.size !== 0) {
      var t = yt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = fe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Wa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, uu(l, e.onShare)) : Ft(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Yf(l);
          }
          l = l.sibling;
        }
    }
  }
  function Bf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ie(t, l.stateNode), a = yt !== null ? yt.get(e) : void 0, u = fe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Wa(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, yt.delete(e), uu(l, t.onShare)) : uu(l, t.onExit) : Ft(l.child, !1)), yt !== null && Yf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Bf(l), l = l.sibling;
    else
      yt !== null && Yf(l);
  }
  function Bd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ie(t, l.stateNode);
        t = fe(t.default, t.update), l.flags &= -5, t !== "none" && Wa(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Bd(l);
      l = l.sibling;
    }
  }
  function pf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, Ft(l.child, !1));
          }
          pf(l);
        }
        l = l.sibling;
      }
  }
  function Tc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, Ft(l.child, !1), pf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Tc(l), l = l.sibling;
    else pf(l);
  }
  function pd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? Ft(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && pd(l), l = l.sibling;
  }
  function Qf(l, t, e, a, u, n, c) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var r = t.stateNode;
        if (n !== null && at < n.length) {
          var g = n[at], T = Sr(r);
          (g.view || T.view) && (i = !0);
          var N;
          if (N = (l.flags & 4) === 0)
            if (T.clip) N = !0;
            else {
              N = g.rect;
              var y = T.rect;
              N = N.y !== y.y || N.x !== y.x || N.height !== y.height || N.width !== y.width;
            }
          N && (l.flags |= 4), T.abs ? T = !g.abs : (g = g.rect, T = T.rect, T = g.height !== T.height || g.width !== T.width), T && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && Lm(
          r,
          at === 0 ? e : e + "_" + at,
          u
        ), i && (l.flags & 4) !== 0 || ($t === null && ($t = []), $t.push(
          r,
          at === 0 ? a : a + "_" + at,
          t.memoizedProps
        )), at++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : Qf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        c
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Qd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ie(e, a), n = fe(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        at = 0, u = Qf(
          a,
          i,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && uu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Qd(l);
      l = l.sibling;
    }
  }
  var pl = !1, ol = !1, Wt = !1, Gf = !1, Gd = typeof WeakSet == "function" ? WeakSet : Set, Ql = null, It = !1, Fu = !1, Ec = !1, Xf = !1;
  function Ey(l, t, e) {
    if (l = l.containerInfo, mr = vu, l = Ko(l), Mi(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, r = -1, g = -1, T = 0, N = 0, y = l, b = null;
            t: for (; ; ) {
              for (var O; y !== a || n !== 0 && y.nodeType !== 3 || (r = i + n), y !== c || u !== 0 && y.nodeType !== 3 || (g = i + u), y.nodeType === 3 && (i += y.nodeValue.length), (O = y.firstChild) !== null; )
                b = y, y = O;
              for (; ; ) {
                if (y === l) break t;
                if (b === a && ++T === n && (r = i), b === c && ++N === u && (g = i), (O = y.nextSibling) !== null) break;
                y = b, b = y.parentNode;
              }
              y = O;
            }
            a = r === -1 || g === -1 ? null : { start: r, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (vr = { focusedElem: l, selectionRange: a }, vu = !1, e = (e & 335544064) === e, Ql = t, t = e ? 9270 : 1024; Ql !== null; ) {
      if (l = Ql, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Bf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && xd(l), _c(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Bf(a), _c(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && xd(l), _c(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Ql = a) : (e && Bd(l), _c(e));
      }
    }
    yt = null;
  }
  function _c(l) {
    for (; Ql !== null; ) {
      var t = Ql, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var c = Sa(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (i) {
              ml(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              Er(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Er(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = ie(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = fe(u.default, u.update), u !== "none" && Wa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Ql = a;
        break;
      }
      Ql = t.return;
    }
  }
  function Xd(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        kt(l, e), a & 4 && wu(5, e);
        break;
      case 1:
        if (kt(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              ml(e, e.return, c);
            }
          else {
            var u = Sa(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              ml(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && Dd(e), a & 512 && wt(e, e.return);
        break;
      case 3:
        if (kt(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            bs(l, t);
          } catch (c) {
            ml(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Cd(e);
      case 26:
      case 5:
        kt(l, e), t === null && a & 4 && Uf(e), a & 512 && wt(e, e.return);
        break;
      case 12:
        kt(l, e);
        break;
      case 31:
        kt(l, e), a & 4 && Jd(l, e);
        break;
      case 13:
        kt(l, e), a & 4 && wd(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = jy.bind(
          null,
          e
        ), vh(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || pl, !a) {
          var n = t !== null && t.memoizedState !== null || ol;
          t = pl, u = ol, pl = a, (ol = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), xt(
            l,
            e,
            a
          )) : kt(l, e), pl = t, ol = u;
        }
        break;
      case 30:
        kt(l, e), a & 512 && wt(e, e.return);
        break;
      case 7:
        a & 512 && wt(e, e.return);
      default:
        kt(l, e);
    }
  }
  function Vf(l, t) {
    for (l = l.child; l !== null; )
      Vd(l, t), l = l.sibling;
  }
  function Vd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (r) {
          ml(l, l.return, r);
        }
        Zf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, al = !0;
        } catch (r) {
          ml(l, l.return, r);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? xm(i, !0) : xm(l.stateNode, !1);
        } catch (r) {
          ml(l, l.return, r);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Vf(l, t);
        break;
      default:
        Vf(l, t);
    }
  }
  function Zf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Vd(e, a);
              break l;
            case 22:
              e.memoizedState === null && Zf(e, a);
              break l;
            default:
              Zf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Zd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Zd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Mn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var zl = null, ut = !1;
  function jt(l, t, e) {
    for (e = e.child; e !== null; )
      Kd(l, t, e), e = e.sibling;
  }
  function Kd(l, t, e) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(Su, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        ol || wl(e, t), jt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !ol && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        ol || wl(e, t), $u(e);
        var a = zl, u = ut;
        Je(e.type) && (zl = e.stateNode, ut = !1), jt(
          l,
          t,
          e
        ), Fm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), zl = a, ut = u;
        break;
      case 5:
        ol || wl(e, t), $u(e);
      case 6:
        if (e.tag === 6 && $u(e), a = zl, u = ut, zl = null, jt(
          l,
          t,
          e
        ), zl = a, ut = u, zl !== null)
          if (ut)
            try {
              (zl.nodeType === 9 ? zl.body : zl.nodeName === "HTML" ? zl.ownerDocument.body : zl).removeChild(e.stateNode), al = !0;
            } catch (n) {
              ml(
                e,
                t,
                n
              );
            }
          else
            try {
              zl.removeChild(e.stateNode), al = !0;
            } catch (n) {
              ml(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        zl !== null && (ut ? (l = zl, Cm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), yu(l)) : Cm(zl, e.stateNode));
        break;
      case 4:
        a = zl, u = ut, zl = e.stateNode.containerInfo, ut = !0, jt(
          l,
          t,
          e
        ), zl = a, ut = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pe(2, e, t), ol || pe(4, e, t), jt(
          l,
          t,
          e
        );
        break;
      case 1:
        ol || (wl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && Rd(
          e,
          t,
          a
        )), jt(
          l,
          t,
          e
        );
        break;
      case 21:
        jt(
          l,
          t,
          e
        );
        break;
      case 22:
        ol = (a = ol) || e.memoizedState !== null, jt(
          l,
          t,
          e
        ), ol = a;
        break;
      case 30:
        wl(e, t), jt(
          l,
          t,
          e
        );
        break;
      case 7:
        ol || wl(e, t), jt(
          l,
          t,
          e
        );
        break;
      default:
        jt(
          l,
          t,
          e
        );
    }
  }
  function Jd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        yu(l);
      } catch (e) {
        ml(t, t.return, e);
      }
    }
  }
  function wd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        yu(l);
      } catch (e) {
        ml(t, t.return, e);
      }
  }
  function _y(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Gd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Gd()), t;
      default:
        throw Error(o(435, l.tag));
    }
  }
  function zc(l, t) {
    var e = _y(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Cy.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function Pl(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, i = t, r = i;
        l: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (Je(r.type)) {
                zl = r.stateNode, ut = !1;
                break l;
              }
              break;
            case 5:
              zl = r.stateNode, ut = !1;
              break l;
            case 3:
            case 4:
              zl = r.stateNode.containerInfo, ut = !0;
              break l;
          }
          r = r.return;
        }
        if (zl === null) throw Error(o(160));
        Kd(c, i, n), zl = null, ut = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        $d(t, l, e), t = t.sibling;
  }
  var Ct = null;
  function $d(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        Pl(t, l, e), lt(l), u & 4 && (pe(3, l, l.return), wu(3, l), pe(5, l, l.return));
        break;
      case 1:
        Pl(t, l, e), lt(l), u & 512 && (ol || a === null || wl(a, a.return)), u & 64 && pl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Ct, Pl(t, l, e), lt(l), u & 512 && (ol || a === null || wl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (pl)
                  l.stateNode = Rm(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[Eu] || a[Vl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), $l(a, t, e), a[Vl] = l, Yl(a), t = a;
                        break l;
                      case "link":
                        if (n = t0(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = t0(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[Vl] = l, Yl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                pl || qr(n, l.type, l.stateNode);
            else
              l.stateNode = l0(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || ol || t.parentNode.removeChild(t)) : u.count--, e === null ? pl || qr(n, l.type, l.stateNode) : l0(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && jf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Pl(t, l, e), lt(l), u & 512 && (ol || a === null || wl(a, a.return)), a !== null && u & 4 && jf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, Pl(t, l, e), Wt = n, lt(l), u & 512 && (ol || a === null || wl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ua(t, ""), al = !0;
          } catch (T) {
            ml(l, l.return, T);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, jf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Gf = !0);
        break;
      case 6:
        if (Pl(t, l, e), lt(l), u & 4) {
          if (l.stateNode === null)
            throw Error(o(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, al = !0;
          } catch (T) {
            ml(l, l.return, T);
          }
        }
        break;
      case 3:
        if (al = !1, Bc = null, n = Ct, Ct = un(t.containerInfo), Pl(t, l, e), Ct = n, lt(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            yu(t.containerInfo);
          } catch (T) {
            ml(l, l.return, T);
          }
        Gf && (Gf = !1, Fd(l)), al = !1;
        break;
      case 4:
        u = Wt, Wt = pl, a = yo(), n = Ct, Ct = un(
          l.stateNode.containerInfo
        ), Pl(t, l, e), lt(l), Ct = n, al && Fu && (Ec = !0), al = a, Wt = u;
        break;
      case 12:
        Pl(t, l, e), lt(l);
        break;
      case 31:
        Pl(t, l, e), lt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, zc(l, t)));
        break;
      case 13:
        Pl(t, l, e), lt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Oc = rt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, zc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var i = pl, r = ol, g = Wt;
        pl = i || n, Wt = g || n, ol = r || c, Pl(t, l, e), ol = r, Wt = g, pl = i, lt(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || pl || ol || (t = c || ol, e = pl, a = ol, pl = n || pl, ol = t, Qe(l, 2), pl = e, ol = a), !n && Wt || Vf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, zc(l, e))));
        break;
      case 19:
        Pl(t, l, e), lt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, zc(l, t)));
        break;
      case 30:
        u & 512 && (ol || a === null || wl(a, a.return)), u = yo(), n = Fu, c = (e & 335544064) === e, i = l.memoizedProps, Fu = c && fe(
          i.default,
          i.update
        ) !== "none", Pl(t, l, e), lt(l), c && a !== null && al && (l.flags |= 4), Fu = n, al = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (ol || a === null || wl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Pl(t, l, e), lt(l);
    }
  }
  function lt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (jd(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (Rf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Df(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var i = e.stateNode, r = Cf(l);
            gc(
              l,
              r,
              i,
              c
            );
            break;
          case 5:
            var g = e.stateNode;
            e.flags & 32 && (Ua(g, ""), e.flags &= -33);
            var T = Cf(l);
            gc(
              l,
              T,
              g,
              c
            );
            break;
          case 3:
          case 4:
            var N = e.stateNode.containerInfo, y = Cf(l);
            xf(
              l,
              y,
              N,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (b) {
        ml(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Fd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Fd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, vu = !0, t.reset(), vu = !1), l = l.sibling;
      }
  }
  function Ia(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Wd(t, l), t = t.sibling;
    else Qd(t);
  }
  function Wd(l, t) {
    var e = l.alternate;
    if (e === null) Lf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Xf = It = !1, Ld(), Ia(t, l), !It && !Ec) {
            if (l = $t, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                Ym(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Xf = !0;
          }
          $t = null;
          break;
        case 5:
          Ia(t, l);
          break;
        case 4:
          a = It, It = !1, Ia(t, l), It && (Ec = !0), It = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Lf(l, !1) : Ia(t, l));
          break;
        case 30:
          a = It, u = Ld(), It = !1, Ia(t, l), It && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = ie(n, c), c = ie(e.memoizedProps, c);
          var i = fe(n.default, n.update);
          i === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, at = 0, t = Qf(
            l,
            e,
            t,
            c,
            i,
            n,
            !0
          ), at !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (uu(
            l,
            l.memoizedProps.onUpdate
          ), $t = u) : u !== null && (u.push.apply(u, $t), $t = u), It = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ia(t, l);
      }
  }
  function kt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Xd(l, t.alternate, t), t = t.sibling;
  }
  function Qe(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          pe(4, e, e.return), Qe(
            e,
            a
          );
          break;
        case 1:
          wl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && Rd(
            e,
            e.return,
            u
          ), Qe(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Fm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          wl(e, e.return), e.tag !== 5 && e.tag !== 27 || $u(e), Qe(
            e,
            a
          );
          break;
        case 6:
          $u(e);
          break;
        case 26:
          wl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || ol || u.parentNode.removeChild(u), Qe(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Qe(
            e,
            a
          );
          break;
        case 30:
          wl(e, e.return), Qe(
            e,
            a
          );
          break;
        case 7:
          wl(e, e.return);
        default:
          Qe(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function xt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, i = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          xt(
            u,
            n,
            e
          ), wu(4, n);
          break;
        case 1:
          if (xt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (T) {
              ml(a, a.return, T);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var r = a.stateNode;
            try {
              var g = u.shared.hiddenCallbacks;
              if (g !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < g.length; u++)
                  Ss(g[u], r);
            } catch (T) {
              ml(a, a.return, T);
            }
          }
          i && c & 64 && Dd(n), wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Cd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Ud(n), xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && Uf(n), wt(n, n.return);
          break;
        case 6:
          Ud(n);
          break;
        case 26:
          r = n.stateNode, n.memoizedState !== null || r === null || pl || qr(
            un(r.ownerDocument),
            n.type,
            r
          ), xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && Uf(n), wt(n, n.return);
          break;
        case 12:
          xt(
            u,
            n,
            e
          );
          break;
        case 31:
          xt(
            u,
            n,
            e
          ), i && c & 4 && Jd(u, n);
          break;
        case 13:
          xt(
            u,
            n,
            e
          ), i && c & 4 && wd(u, n);
          break;
        case 22:
          n.memoizedState === null && xt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 30:
          xt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          xt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Kf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Cu(e));
  }
  function Jf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Cu(l));
  }
  function qt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Id(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && pd(t);
  }
  function Id(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && Tc(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        qt(
          l,
          t,
          e,
          a
        ), n & 2048 && wu(9, t);
        break;
      case 1:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        qt(
          l,
          t,
          e,
          a
        ), u && Xf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Cu(n)));
        break;
      case 12:
        if (n & 2048) {
          qt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var c = t.memoizedProps, i = c.id, r = c.onPostCommit;
            typeof r == "function" && r(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (g) {
            ml(t, t.return, g);
          }
        } else
          qt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        qt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, i = t.alternate, t.memoizedState !== null ? (u && i !== null && i.memoizedState === null && Tc(i), c._visibility & 2 ? qt(
          l,
          t,
          e,
          a
        ) : Wu(
          l,
          t
        )) : (u && i !== null && i.memoizedState !== null && Tc(t), c._visibility & 2 ? qt(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, ka(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Kf(i, t);
        break;
      case 24:
        qt(
          l,
          t,
          e,
          a
        ), n & 2048 && Jf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && (Ft(n.child, !0), Ft(t.child, !0))), qt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        qt(
          l,
          t,
          e,
          a
        );
    }
  }
  function ka(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, i = e, r = a, g = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ka(
            n,
            c,
            i,
            r,
            u
          ), wu(8, c);
          break;
        case 23:
          break;
        case 22:
          var T = c.stateNode;
          c.memoizedState !== null ? T._visibility & 2 ? ka(
            n,
            c,
            i,
            r,
            u
          ) : Wu(
            n,
            c
          ) : (T._visibility |= 2, ka(
            n,
            c,
            i,
            r,
            u
          )), u && g & 2048 && Kf(
            c.alternate,
            c
          );
          break;
        case 24:
          ka(
            n,
            c,
            i,
            r,
            u
          ), u && g & 2048 && Jf(c.alternate, c);
          break;
        default:
          ka(
            n,
            c,
            i,
            r,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Wu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Wu(e, a), u & 2048 && Kf(
              a.alternate,
              a
            );
            break;
          case 24:
            Wu(e, a), u & 2048 && Jf(a.alternate, a);
            break;
          default:
            Wu(e, a);
        }
        t = t.sibling;
      }
  }
  var ba = 8192;
  function Ta(l, t, e) {
    if (l.subtreeFlags & ba)
      for (l = l.child; l !== null; )
        kd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function kd(l, t, e) {
    switch (l.tag) {
      case 26:
        Ta(
          l,
          t,
          e
        ), l.flags & ba && (l.memoizedState !== null ? qh(
          e,
          Ct,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && n0(e, l)));
        break;
      case 5:
        Ta(
          l,
          t,
          e
        ), l.flags & ba && (l = l.stateNode, (t & 335544128) === t && n0(e, l));
        break;
      case 3:
      case 4:
        var a = Ct;
        Ct = un(l.stateNode.containerInfo), Ta(
          l,
          t,
          e
        ), Ct = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ba, ba = 16777216, Ta(
          l,
          t,
          e
        ), ba = a) : Ta(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ba) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, yt === null && (yt = /* @__PURE__ */ new Map()), yt.set(a, u);
        }
        Ta(
          l,
          t,
          e
        );
        break;
      default:
        Ta(
          l,
          t,
          e
        );
    }
  }
  function Pd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Iu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Ql = a, tm(
            a,
            l
          );
        }
      Pd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        lm(l), l = l.sibling;
  }
  function lm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Iu(l), l.flags & 2048 && pe(9, l, l.return);
        break;
      case 3:
        Iu(l);
        break;
      case 12:
        Iu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Nc(l)) : Iu(l);
        break;
      default:
        Iu(l);
    }
  }
  function Nc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Ql = a, tm(
            a,
            l
          );
        }
      Pd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          pe(8, t, t.return), Nc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, Nc(t));
          break;
        default:
          Nc(t);
      }
      l = l.sibling;
    }
  }
  function tm(l, t) {
    for (; Ql !== null; ) {
      var e = Ql;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          pe(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Cu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Ql = a;
      else
        l: for (e = l; Ql !== null; ) {
          a = Ql;
          var u = a.sibling, n = a.return;
          if (Zd(a), a === e) {
            Ql = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Ql = u;
            break l;
          }
          Ql = n;
        }
    }
  }
  var zy = {
    getCacheForType: function(l) {
      var t = Zl(Dl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Zl(Dl).controller.signal;
    }
  }, Ny = typeof WeakMap == "function" ? WeakMap : Map, il = 0, gl = null, F = null, I = 0, dl = 0, ht = null, Ge = !1, Pa = !1, wf = !1, ge = 0, ql = 0, Xe = 0, Ea = 0, Ac = 0, gt = 0, lu = 0, ku = null, nt = null, $f = !1, Oc = 0, em = 0, Mc = 1 / 0, qc = null, Ve = null, Al = 0, Lt = null, _a = null, Pt = 0, Ff = 0, Wf = null, am = null, tu = null, eu = null, au = null, Pu = 0, Hc = null;
  function St() {
    return (il & 2) !== 0 && I !== 0 ? I & -I : U.T !== null ? cr() : no();
  }
  function um() {
    if (gt === 0)
      if ((I & 536870912) === 0 || w) {
        var l = zn;
        zn <<= 1, (zn & 3932160) === 0 && (zn = 262144), gt = l;
      } else gt = 536870912;
    return l = Kl.current, l !== null && (l.flags |= 32), gt;
  }
  function uu(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = Bm(
        ie(l.memoizedProps, e)
      )), eu === null && (eu = []), eu.push(t.bind(null, a));
    }
  }
  function ct(l, t, e) {
    (l === gl && (dl === 2 || dl === 9) || l.cancelPendingCommit !== null) && (nu(l, 0), Ze(
      l,
      I,
      gt,
      !1
    )), Tu(l, e), ((il & 2) === 0 || l !== gl) && (l === gl && ((il & 2) === 0 && (Ea |= e), ql === 4 && Ze(
      l,
      I,
      gt,
      !1
    )), le(l));
  }
  function nm(l, t, e) {
    if ((il & 6) !== 0) throw Error(o(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || bu(l, t), u = a ? My(l, t) : kf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Pa && !a && Ze(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Ay(e)) {
          u = kf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = l.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            l: {
              var i = l;
              u = ku;
              var r = i.current.memoizedState.isDehydrated;
              if (r && (nu(i, c).flags |= 256), c = kf(
                i,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (wf && !r) {
                  i.errorRecoveryDisabledLanes |= n, Ea |= n, u = 4;
                  break l;
                }
                n = nt, nt = u, n !== null && (nt === null ? nt = n : nt.push.apply(
                  nt,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          nu(l, 0), Ze(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ze(
                a,
                t,
                gt,
                !Ge
              );
              break l;
            case 2:
              nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = Oc + 300 - rt(), 10 < u)) {
            if (Ze(
              a,
              t,
              gt,
              !Ge
            ), An(a, 0, !0) !== 0) break l;
            Pt = t, a.timeoutHandle = gr(
              cm.bind(
                null,
                a,
                e,
                nt,
                qc,
                $f,
                t,
                gt,
                Ea,
                lu,
                Ge,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          cm(
            a,
            e,
            nt,
            qc,
            $f,
            t,
            gt,
            Ea,
            lu,
            Ge,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    le(l);
  }
  function cm(l, t, e, a, u, n, c, i, r, g, T, N, y, b) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, D = (n & 335544064) === n;
    if (N = null, (D || O & 8192 || (O & 16785408) === 16785408) && (N = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Zt
    }, yt = null, kd(
      t,
      n,
      N
    ), D && (O = N, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (O.count++, O.waitingForViewTransition = !0, O = fn.bind(O), D.finished.then(O, O))), O = (n & 62914560) === n ? Oc - rt() : (n & 4194048) === n ? em - rt() : 0, O = Hh(
      N,
      O
    ), O !== null)) {
      Pt = n, l.cancelPendingCommit = O(
        vm.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          i,
          r,
          g,
          T,
          N,
          null,
          y,
          b
        )
      ), Ze(l, n, c, !g);
      return;
    }
    vm(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      i,
      r,
      g,
      T,
      N
    );
  }
  function Ay(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!mt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ze(l, t, e, a) {
    t = lo(l, t), t &= ~Ac, t &= ~Ea, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - st(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && eo(l, e, t);
  }
  function Dc() {
    return (il & 6) === 0 ? (ln(0), !1) : !0;
  }
  function If() {
    if (F !== null) {
      if (dl === 0)
        var l = F.return;
      else
        l = F, se = ra = null, uf(l), Ka = null, Yu = 0, l = F;
      for (; l !== null; )
        Hd(l.alternate, l), l = l.return;
      F = null;
    }
  }
  function nu(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Fy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Pt = 0, If(), gl = l, F = e = re(l.current, null), I = t, dl = 0, ht = null, Ge = !1, Pa = bu(l, t), wf = !1, lu = gt = Ac = Ea = Xe = ql = 0, nt = ku = null, $f = !1, ge = lo(l, t), Bn(), e;
  }
  function im(l, t) {
    Z = null, U.H = rc, t === Za || t === Fn ? (t = vs(), dl = 3) : t === Ki ? (t = vs(), dl = 4) : dl = t === Tf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ht = t, F === null && (ql = 1, oc(
      l,
      Nt(t, l.current)
    ));
  }
  function fm() {
    var l = Kl.current;
    return l === null ? !0 : (I & 4194048) === I ? Wl === null : (I & 62914560) === I || (I & 536870912) !== 0 ? l === Wl : !1;
  }
  function rm() {
    var l = U.H;
    return U.H = rc, l === null ? rc : l;
  }
  function om() {
    var l = U.A;
    return U.A = zy, l;
  }
  function Rc() {
    ql = 4, Ge || (I & 4194048) !== I && Kl.current !== null || (Pa = !0), (Xe & 134217727) === 0 && (Ea & 134217727) === 0 || gl === null || Ze(
      gl,
      I,
      gt,
      !1
    );
  }
  function kf(l, t, e) {
    var a = il;
    il |= 2;
    var u = rm(), n = om();
    (gl !== l || I !== t) && (qc = null, nu(l, t)), t = !1;
    var c = ql;
    l: do
      try {
        if (dl !== 0 && F !== null) {
          var i = F, r = ht;
          switch (dl) {
            case 8:
              If(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Kl.current === null && (t = !0);
              var g = dl;
              if (dl = 0, ht = null, cu(l, i, r, g), e && Pa) {
                c = 0;
                break l;
              }
              break;
            default:
              g = dl, dl = 0, ht = null, cu(l, i, r, g);
          }
        }
        Oy(), c = ql;
        break;
      } catch (T) {
        im(l, T);
      }
    while (!0);
    return t && l.shellSuspendCounter++, se = ra = null, il = a, U.H = u, U.A = n, F === null && (gl = null, I = 0, Bn()), c;
  }
  function Oy() {
    for (; F !== null; ) sm(F);
  }
  function My(l, t) {
    var e = il;
    il |= 2;
    var a = rm(), u = om();
    gl !== l || I !== t ? (qc = null, Mc = rt() + 500, nu(l, t)) : Pa = bu(
      l,
      t
    );
    l: do
      try {
        if (dl !== 0 && F !== null) {
          t = F;
          var n = ht;
          t: switch (dl) {
            case 1:
              dl = 0, ht = null, cu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (ds(n)) {
                dl = 0, ht = null, dm(t);
                break;
              }
              t = function() {
                dl !== 2 && dl !== 9 || gl !== l || (dl = 7), le(l);
              }, n.then(t, t);
              break l;
            case 3:
              dl = 7;
              break l;
            case 4:
              dl = 5;
              break l;
            case 7:
              ds(n) ? (dl = 0, ht = null, dm(t)) : (dl = 0, ht = null, cu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (F.tag) {
                case 26:
                  c = F.memoizedState;
                case 5:
                case 27:
                  var i = F;
                  if (c ? a0(c) : i.stateNode.complete) {
                    dl = 0, ht = null;
                    var r = i.sibling;
                    if (r !== null) F = r;
                    else {
                      var g = i.return;
                      g !== null ? (F = g, Uc(g)) : F = null;
                    }
                    break t;
                  }
              }
              dl = 0, ht = null, cu(l, t, n, 5);
              break;
            case 6:
              dl = 0, ht = null, cu(l, t, n, 6);
              break;
            case 8:
              If(), ql = 6;
              break l;
            default:
              throw Error(o(462));
          }
        }
        qy();
        break;
      } catch (T) {
        im(l, T);
      }
    while (!0);
    return se = ra = null, U.H = a, U.A = u, il = e, F !== null ? 0 : (gl = null, I = 0, Bn(), ql);
  }
  function qy() {
    for (; F !== null && !K0(); )
      sm(F);
  }
  function sm(l) {
    var t = Md(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Uc(l) : F = t;
  }
  function dm(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Td(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          I
        );
        break;
      case 11:
        t = Td(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          I
        );
        break;
      case 5:
        uf(t);
        var a = t;
        a === Bl && (w ? (Zn(a), a.tag === 5 && a.stateNode != null && (Tl = a.stateNode)) : (Zn(a), w = !0));
      default:
        Hd(e, t), t = F = ts(t, ge), t = Md(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Uc(l) : F = t;
  }
  function cu(l, t, e, a) {
    se = ra = null, uf(t), Ka = null, Yu = 0;
    var u = t.return;
    try {
      if (yy(
        l,
        u,
        t,
        e,
        I
      )) {
        ql = 1, oc(
          l,
          Nt(e, l.current)
        ), F = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw F = u, n;
      ql = 1, oc(
        l,
        Nt(e, l.current)
      ), F = null;
      return;
    }
    t.flags & 32768 ? (w || a === 1 ? l = !0 : Pa || (I & 536870912) !== 0 ? l = !1 : (Ge = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), mm(t, l)) : Uc(t);
  }
  function Uc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        mm(
          t,
          Ge
        );
        return;
      }
      l = t.return;
      var e = by(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        F = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        F = t;
        return;
      }
      F = t = l;
    } while (t !== null);
    ql === 0 && (ql = 5);
  }
  function mm(l, t) {
    do {
      var e = Ty(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, F = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        F = l;
        return;
      }
      F = l = e;
    } while (l !== null);
    ql = 6, F = null;
  }
  function vm(l, t, e, a, u, n, c, i, r, g, T, N) {
    l.cancelPendingCommit = null;
    do
      jc();
    while (Al !== 0);
    if ((il & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === l.current) throw Error(o(177));
      l === gl && (F = gl = null, I = 0), _a = t, Lt = l, Pt = e, Wf = u, am = a, Hy(
        l,
        t,
        e,
        c,
        i,
        r,
        N
      );
    }
  }
  function Hy(l, t, e, a, u, n, c) {
    var i = t.lanes | t.childLanes;
    if (Ff = i, i |= Ui, tv(
      l,
      e,
      i,
      a,
      u,
      n
    ), eu = null, (e & 335544064) === e ? (au = ay(l), a = 10262) : (au = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, xy(En, function() {
      return er(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), Sc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, u = G.p, G.p = 2, n = il, il |= 4;
      try {
        Ey(l, t, e);
      } finally {
        il = n, G.p = u, U.T = a;
      }
    }
    Al = 1, Sc ? tu = th(
      c,
      l.containerInfo,
      au,
      Pf,
      lr,
      Ry,
      tr,
      er,
      Dy
    ) : (Pf(), lr(), tr());
  }
  function Dy(l) {
    if (Al !== 0) {
      var t = Lt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Ry() {
    Al === 3 && (Al = 0, Wd(_a, Lt), Al = 4);
  }
  function Pf() {
    if (Al === 1) {
      Al = 0;
      var l = Lt, t = _a, e = Pt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var u = G.p;
        G.p = 2;
        var n = il;
        il |= 4;
        try {
          Fu = Ec = !1, $d(t, l, e), e = vr;
          var c = Ko(l.containerInfo), i = e.focusedElem, r = e.selectionRange;
          if (c !== i && i && i.ownerDocument && Zo(
            i.ownerDocument.documentElement,
            i
          )) {
            if (r !== null && Mi(i)) {
              var g = r.start, T = r.end;
              if (T === void 0 && (T = g), "selectionStart" in i)
                i.selectionStart = g, i.selectionEnd = Math.min(
                  T,
                  i.value.length
                );
              else {
                var N = i.ownerDocument || document, y = N && N.defaultView || window;
                if (y.getSelection) {
                  var b = y.getSelection(), O = i.textContent.length, D = Math.min(r.start, O), K = r.end === void 0 ? D : Math.min(r.end, O);
                  !b.extend && D > K && (c = K, K = D, D = c);
                  var h = Vo(
                    i,
                    D
                  ), s = Vo(
                    i,
                    K
                  );
                  if (h && s && (b.rangeCount !== 1 || b.anchorNode !== h.node || b.anchorOffset !== h.offset || b.focusNode !== s.node || b.focusOffset !== s.offset)) {
                    var S = N.createRange();
                    S.setStart(h.node, h.offset), b.removeAllRanges(), D > K ? (b.addRange(S), b.extend(s.node, s.offset)) : (S.setEnd(s.node, s.offset), b.addRange(S));
                  }
                }
              }
            }
            for (N = [], b = i; b = b.parentNode; )
              b.nodeType === 1 && N.push({
                element: b,
                left: b.scrollLeft,
                top: b.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < N.length; i++) {
              var z = N[i];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          vu = !!mr, vr = mr = null;
        } finally {
          il = n, G.p = u, U.T = a;
        }
      }
      l.current = t, Al = 2;
    }
  }
  function lr() {
    if (Al === 2) {
      Al = 0;
      var l = Lt, t = _a, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = U.T, U.T = null;
        var a = G.p;
        G.p = 2;
        var u = il;
        il |= 4;
        try {
          Xd(l, t.alternate, t);
        } finally {
          il = u, G.p = a, U.T = e;
        }
      }
      Al = 3;
    }
  }
  function tr() {
    if (Al === 4 || Al === 3) {
      Al = 0;
      var l = tu;
      tu = null, J0();
      var t = Lt, e = _a, a = Pt, u = am, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Al = 5 : (Al = 0, _a = Lt = null, ym(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ve = null), ri(a), e = e.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            Su,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = U.T, n = G.p, G.p = 2, U.T = null;
        try {
          for (var c = t.onRecoverableError, i = 0; i < u.length; i++) {
            var r = u[i];
            c(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          U.T = e, G.p = n;
        }
      }
      if (u = eu, c = au, au = null, u !== null && (eu = null, c === null && (c = []), l !== null))
        for (r = 0; r < u.length; r++)
          e = (0, u[r])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (Pt & 3) !== 0 && jc(), le(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Hc ? Pu++ : (Pu = 0, Hc = t) : (Pu = 0, Hc = null), ln(0);
    }
  }
  function ym(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Cu(t)));
  }
  function jc() {
    return tu !== null && (tu.skipTransition(), tu = null), Pf(), lr(), tr(), er();
  }
  function er() {
    if (Al !== 5) return !1;
    var l = Lt, t = Ff;
    Ff = 0;
    var e = ri(Pt), a = U.T, u = G.p;
    try {
      G.p = 32 > e ? 32 : e, U.T = null, e = Wf, Wf = null;
      var n = Lt, c = Pt;
      if (Al = 0, _a = Lt = null, Pt = 0, (il & 6) !== 0) throw Error(o(331));
      var i = il;
      if (il |= 4, lm(n.current), Id(
        n,
        n.current,
        c,
        e
      ), il = i, ln(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(Su, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = u, U.T = a, ym(l, t);
    }
  }
  function hm(l, t, e) {
    t = Nt(e, t), t = bf(l.stateNode, t, 2), l = xe(l, t, 2), l !== null && (Tu(l, 2), le(l));
  }
  function ml(l, t, e) {
    if (l.tag === 3)
      hm(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          hm(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ve === null || !Ve.has(a))) {
            l = Nt(e, l), e = dd(2), a = xe(t, e, 2), a !== null && (md(
              e,
              a,
              t,
              l
            ), Tu(a, 2), le(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function ar(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Ny();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (wf = !0, u.add(e), l = Uy.bind(null, l, t, e), t.then(l, l));
  }
  function Uy(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, gl === l && (I & e) === e && ((ql === 4 || ql === 3 && (I & 62914560) === I && 300 > rt() - Oc) && (il & 2) === 0 ? nu(l, 0) : Ac |= e, lu === I && (lu = 0)), le(l);
  }
  function gm(l, t) {
    t === 0 && (t = to()), l = ca(l, t), l !== null && (Tu(l, t), le(l));
  }
  function jy(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), gm(l, e);
  }
  function Cy(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), gm(l, e);
  }
  function xy(l, t) {
    return ni(l, t);
  }
  var iu = null, fu = null, ur = !1, Cc = !1, nr = !1, Ke = 0;
  function le(l) {
    l !== fu && l.next === null && (fu === null ? iu = fu = l : fu = fu.next = l), Cc = !0, ur || (ur = !0, Yy());
  }
  function ln(l, t) {
    if (!nr && Cc) {
      nr = !0;
      do
        for (var e = !1, a = iu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - st(42 | l) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Em(a, n));
          } else
            n = I, n = An(
              a,
              a === gl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || bu(a, n) || (e = !0, Em(a, n));
          a = a.next;
        }
      while (e);
      nr = !1;
    }
  }
  function Ly() {
    Sm();
  }
  function Sm() {
    Cc = ur = !1;
    var l = 0;
    Ke !== 0 && $y() && (l = Ke);
    for (var t = rt(), e = null, a = iu; a !== null; ) {
      var u = a.next, n = bm(a, t);
      n === 0 ? (a.next = null, e === null ? iu = u : e.next = u, u === null && (fu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Cc = !0)), a = u;
    }
    Al !== 0 && Al !== 5 || ln(l), Ke !== 0 && (Ke = 0);
  }
  function bm(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - st(n), i = 1 << c, r = u[c];
      r === -1 ? ((i & e) === 0 || (i & a) !== 0) && (u[c] = lv(i, t)) : r <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = gl, e = I, e = An(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (dl === 2 || dl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && ci(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || bu(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && ci(a), ri(e)) {
        case 2:
        case 8:
          e = kr;
          break;
        case 32:
          e = En;
          break;
        case 268435456:
          e = Pr;
          break;
        default:
          e = En;
      }
      return a = Tm.bind(null, l), e = ni(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && ci(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Tm(l, t) {
    if (Al !== 0 && Al !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (jc() && l.callbackNode !== e)
      return null;
    var a = I;
    return a = An(
      l,
      l === gl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (nm(l, a, t), bm(l, rt()), l.callbackNode != null && l.callbackNode === e ? Tm.bind(null, l) : null);
  }
  function Em(l, t) {
    if (jc()) return null;
    nm(l, t, !0);
  }
  function Yy() {
    Wy(function() {
      (il & 6) !== 0 ? ni(
        Ir,
        Ly
      ) : Sm();
    });
  }
  function cr() {
    if (Ke === 0) {
      var l = da;
      l === 0 && (l = _n, _n <<= 1, (_n & 261888) === 0 && (_n = 256)), Ke = l;
    }
    return Ke;
  }
  function _m(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Dn(l);
  }
  function By(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = _m(
        (u[tt] || null).action
      ), c = a.submitter;
      c && (t = (t = c[tt] || null) ? _m(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var i = new Cn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ke !== 0) {
                  var r = new FormData(u, c);
                  vf(
                    e,
                    {
                      pending: !0,
                      data: r,
                      method: u.method,
                      action: n
                    },
                    null,
                    r
                  );
                }
              } else
                typeof n == "function" && (i.preventDefault(), r = new FormData(u, c), vf(
                  e,
                  {
                    pending: !0,
                    data: r,
                    method: u.method,
                    action: n
                  },
                  n,
                  r
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var ir = 0; ir < Ri.length; ir++) {
    var fr = Ri[ir], py = fr.toLowerCase(), Qy = fr[0].toUpperCase() + fr.slice(1);
    Ut(
      py,
      "on" + Qy
    );
  }
  Ut($o, "onAnimationEnd"), Ut(Fo, "onAnimationIteration"), Ut(Wo, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Fv, "onTransitionRun"), Ut(Wv, "onTransitionStart"), Ut(Iv, "onTransitionCancel"), Ut(Io, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), aa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), aa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), aa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), aa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var tn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Gy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tn)
  );
  function zm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var i = a[c], r = i.instance, g = i.currentTarget;
            if (i = i.listener, r !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = g;
            try {
              n(u);
            } catch (T) {
              Yn(T);
            }
            u.currentTarget = null, n = r;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (i = a[c], r = i.instance, g = i.currentTarget, i = i.listener, r !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = g;
            try {
              n(u);
            } catch (T) {
              Yn(T);
            }
            u.currentTarget = null, n = r;
          }
      }
    }
  }
  function W(l, t) {
    var e = t[io];
    e === void 0 && (e = t[io] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (Nm(t, l, 2, !1), e.add(a));
  }
  function rr(l, t, e) {
    var a = 0;
    t && (a |= 4), Nm(
      e,
      l,
      a,
      t
    );
  }
  var xc = "_reactListening" + Math.random().toString(36).slice(2);
  function or(l) {
    if (!l[xc]) {
      l[xc] = !0, oo.forEach(function(e) {
        e !== "selectionchange" && (Gy.has(e) || rr(e, !1, l), rr(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[xc] || (t[xc] = !0, rr("selectionchange", !1, t));
    }
  }
  function Nm(l, t, e, a) {
    switch (m0(t)) {
      case 2:
        var u = jh;
        break;
      case 8:
        u = Ch;
        break;
      default:
        u = Dr;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !gi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function sr(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var i = a.stateNode.containerInfo;
          if (i === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var r = c.tag;
              if ((r === 3 || r === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; i !== null; ) {
            if (c = ea(i), c === null) return;
            if (r = c.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = n = c;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    No(function() {
      var g = n, T = yi(e), N = [];
      l: {
        var y = ko.get(l);
        if (y !== void 0) {
          var b = Cn, O = l;
          switch (l) {
            case "keypress":
              if (Un(e) === 0) break l;
            case "keydown":
            case "keyup":
              b = Av;
              break;
            case "focusin":
              O = "focus", b = Ei;
              break;
            case "focusout":
              O = "blur", b = Ei;
              break;
            case "beforeblur":
            case "afterblur":
              b = Ei;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              b = Mo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = mv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = Dv;
              break;
            case $o:
            case Fo:
            case Wo:
              b = hv;
              break;
            case Io:
              b = Uv;
              break;
            case "scroll":
            case "scrollend":
              b = sv;
              break;
            case "wheel":
              b = Cv;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Sv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = Ho;
              break;
            case "submit":
              b = qv;
              break;
            case "toggle":
            case "beforetoggle":
              b = Lv;
          }
          var D = (t & 4) !== 0, K = !D && (l === "scroll" || l === "scrollend"), h = D ? y !== null ? y + "Capture" : null : y;
          D = [];
          for (var s = g, S; s !== null; ) {
            var z = s;
            if (S = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || S === null || h === null || (z = zu(s, h), z != null && D.push(
              en(s, z, S)
            )), K) break;
            s = s.return;
          }
          0 < D.length && (y = new b(
            y,
            O,
            null,
            e,
            T
          ), N.push({ event: y, listeners: D }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", y = l === "mouseout" || l === "pointerout", b && e !== vi && (O = e.relatedTarget || e.fromElement) && (ea(O) || O[Ma]))
            break l;
          (y || b) && (O = T.window === T ? T : (b = T.ownerDocument) ? b.defaultView || b.parentWindow : window, y ? (b = e.relatedTarget || e.toElement, y = g, b = b ? ea(b) : null, b !== null && (K = P(b), D = b.tag, b !== K || D !== 5 && D !== 27 && D !== 6) && (b = null)) : (y = null, b = g), y !== b && (D = Mo, z = "onMouseLeave", h = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (D = Ho, z = "onPointerLeave", h = "onPointerEnter", s = "pointer"), K = y == null ? O : _u(y), S = b == null ? O : _u(b), O = new D(
            z,
            s + "leave",
            y,
            e,
            T
          ), O.target = K, O.relatedTarget = S, z = null, ea(T) === g && (D = new D(
            h,
            s + "enter",
            b,
            e,
            T
          ), D.target = S, D.relatedTarget = K, z = D), K = z, D = y && b ? it(
            y,
            b,
            Xy
          ) : null, y !== null && Am(
            N,
            O,
            y,
            D,
            !1
          ), b !== null && K !== null && Am(
            N,
            K,
            b,
            D,
            !0
          )));
        }
        l: {
          if (y = g ? _u(g) : window, b = y.nodeName && y.nodeName.toLowerCase(), b === "select" || b === "input" && y.type === "file")
            var H = Yo;
          else if (xo(y))
            if (Bo)
              H = Jv;
            else {
              H = Zv;
              var k = Vv;
            }
          else
            b = y.nodeName, !b || b.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? g && mi(g.elementType) && (H = Yo) : H = Kv;
          if (H && (H = H(l, g))) {
            Lo(
              N,
              H,
              e,
              T
            );
            break l;
          }
          k && k(l, y, g);
        }
        switch (k = g ? _u(g) : window, l) {
          case "focusin":
            (xo(k) || k.contentEditable === "true") && (La = k, qi = g, Ru = null);
            break;
          case "focusout":
            Ru = qi = La = null;
            break;
          case "mousedown":
            Hi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Hi = !1, Jo(N, e, T);
            break;
          case "selectionchange":
            if ($v) break;
          case "keydown":
          case "keyup":
            Jo(N, e, T);
        }
        var C;
        if (zi)
          l: {
            switch (l) {
              case "compositionstart":
                var Y = "onCompositionStart";
                break l;
              case "compositionend":
                Y = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Y = "onCompositionUpdate";
                break l;
            }
            Y = void 0;
          }
        else
          xa ? jo(l, e) && (Y = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Y = "onCompositionStart");
        Y && (Do && e.locale !== "ko" && (xa || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && xa && (C = Ao()) : (Oe = T, Si = "value" in Oe ? Oe.value : Oe.textContent, xa = !0)), k = Lc(g, Y), 0 < k.length && (Y = new qo(
          Y,
          l,
          null,
          e,
          T
        ), N.push({ event: Y, listeners: k }), C ? Y.data = C : (C = Co(e), C !== null && (Y.data = C)))), (C = Bv ? pv(l, e) : Qv(l, e)) && (Y = Lc(g, "onBeforeInput"), 0 < Y.length && (k = new qo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          T
        ), N.push({
          event: k,
          listeners: Y
        }), k.data = C)), By(
          N,
          l,
          g,
          e,
          T
        );
      }
      zm(N, t);
    });
  }
  function en(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Lc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = zu(l, e), u != null && a.unshift(
        en(l, u, n)
      ), u = zu(l, t), u != null && a.push(
        en(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function Xy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function Am(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var i = e, r = i.alternate, g = i.stateNode;
      if (i = i.tag, r !== null && r === a) break;
      i !== 5 && i !== 26 && i !== 27 || g === null || (r = g, u ? (g = zu(e, n), g != null && c.unshift(
        en(e, g, r)
      )) : u || (g = zu(e, n), g != null && c.push(
        en(e, g, r)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var Vy = /\r\n?/g, Zy = /\u0000|\uFFFD/g;
  function Om(l) {
    return (typeof l == "string" ? l : "" + l).replace(Vy, `
`).replace(Zy, "");
  }
  function Mm(l, t) {
    return t = Om(t), Om(l) === t;
  }
  function vl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ua(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ua(l, "" + a);
        else return;
        break;
      case "className":
        Hn(l, "class", a);
        break;
      case "tabIndex":
        Hn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hn(l, e, a);
        break;
      case "style":
        _o(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Hn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Dn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && vl(l, t, "name", u.name, u, null), vl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), vl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), vl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (vl(l, t, "encType", u.encType, u, null), vl(l, t, "method", u.method, u, null), vl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Dn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "onScroll":
        a != null && W("scroll", l);
        return;
      case "onScrollEnd":
        a != null && W("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Dn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        W("beforetoggle", l), W("toggle", l), qn(l, "popover", a);
        break;
      case "xlinkActuate":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        qn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = rv.get(e) || e, qn(l, e, a);
        else return;
    }
    al = !0;
  }
  function dr(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        _o(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && W("scroll", l);
        return;
      case "onScrollEnd":
        a != null && W("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!so.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[tt] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            al = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : qn(l, e, a);
          }
        return;
    }
    al = !0;
  }
  function $l(l, t, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        W("error", l), W("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var c = e[n];
            if (c != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  vl(l, t, n, c, e, null);
              }
          }
        u && vl(l, t, "srcSet", e.srcSet, e, null), a && vl(l, t, "src", e.src, e, null);
        return;
      case "input":
        W("invalid", l);
        var i = n = c = u = null, r = null, g = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var T = e[a];
            if (T != null)
              switch (a) {
                case "name":
                  u = T;
                  break;
                case "type":
                  c = T;
                  break;
                case "checked":
                  r = T;
                  break;
                case "defaultChecked":
                  g = T;
                  break;
                case "value":
                  n = T;
                  break;
                case "defaultValue":
                  i = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(o(137, t));
                  break;
                default:
                  vl(l, t, a, T, e, null);
              }
          }
        So(
          l,
          n,
          i,
          r,
          g,
          c,
          u,
          !1
        );
        return;
      case "select":
        W("invalid", l), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (i = e[u], i != null))
            switch (u) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                c = i;
                break;
              case "multiple":
                a = i;
              default:
                vl(l, t, u, i, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Ra(l, !!a, t, !1) : e != null && Ra(l, !!a, e, !0);
        return;
      case "textarea":
        W("invalid", l), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (i = e[c], i != null))
            switch (c) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                u = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(o(91));
                break;
              default:
                vl(l, t, c, i, e, null);
            }
        To(l, a, u, n);
        return;
      case "option":
        for (r in e)
          e.hasOwnProperty(r) && (a = e[r], a != null) && (r === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : vl(l, t, r, a, e, null));
        return;
      case "dialog":
        W("beforetoggle", l), W("toggle", l), W("cancel", l), W("close", l);
        break;
      case "iframe":
      case "object":
        W("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < tn.length; a++)
          W(tn[a], l);
        break;
      case "image":
        W("error", l), W("load", l);
        break;
      case "details":
        W("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        W("error", l), W("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (g in e)
          if (e.hasOwnProperty(g) && (a = e[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                vl(l, t, g, a, e, null);
            }
        return;
      default:
        if (mi(t)) {
          for (T in e)
            e.hasOwnProperty(T) && (a = e[T], a !== void 0 && dr(
              l,
              t,
              T,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (i in e)
      e.hasOwnProperty(i) && (a = e[i], a != null && vl(l, t, i, a, e, null));
  }
  var Ky = {};
  function Jy(l, t, e, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, c = null, i = null, r = null, g = null, T = null;
        for (b in e) {
          var N = e[b];
          if (e.hasOwnProperty(b) && N != null)
            switch (b) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = N;
              default:
                a.hasOwnProperty(b) || vl(l, t, b, null, a, N);
            }
        }
        for (var y in a) {
          var b = a[y];
          if (N = e[y], a.hasOwnProperty(y) && (b != null || N != null))
            switch (y) {
              case "type":
                b !== N && (al = !0), n = b;
                break;
              case "name":
                b !== N && (al = !0), u = b;
                break;
              case "checked":
                b !== N && (al = !0), g = b;
                break;
              case "defaultChecked":
                b !== N && (al = !0), T = b;
                break;
              case "value":
                b !== N && (al = !0), c = b;
                break;
              case "defaultValue":
                b !== N && (al = !0), i = b;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, t));
                break;
              default:
                b !== N && vl(
                  l,
                  t,
                  y,
                  b,
                  a,
                  N
                );
            }
        }
        si(
          l,
          c,
          i,
          r,
          g,
          T,
          n,
          u
        );
        return;
      case "select":
        b = c = i = y = null;
        for (n in e)
          if (r = e[n], e.hasOwnProperty(n) && r != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                b = r;
              default:
                a.hasOwnProperty(n) || vl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  r
                );
            }
        for (u in a)
          if (n = a[u], r = e[u], a.hasOwnProperty(u) && (n != null || r != null))
            switch (u) {
              case "value":
                n !== r && (al = !0), y = n;
                break;
              case "defaultValue":
                n !== r && (al = !0), i = n;
                break;
              case "multiple":
                n !== r && (al = !0), c = n;
              default:
                n !== r && vl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  r
                );
            }
        t = i, e = c, a = b, y != null ? Ra(l, !!e, y, !1) : !!a != !!e && (t != null ? Ra(l, !!e, t, !0) : Ra(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        b = y = null;
        for (i in e)
          if (u = e[i], e.hasOwnProperty(i) && u != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                vl(l, t, i, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (al = !0), y = u;
                break;
              case "defaultValue":
                u !== n && (al = !0), b = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== n && vl(l, t, c, u, a, n);
            }
        bo(l, y, b);
        return;
      case "option":
        for (var O in e)
          y = e[O], e.hasOwnProperty(O) && y != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : vl(
            l,
            t,
            O,
            null,
            a,
            y
          ));
        for (r in a)
          y = a[r], b = e[r], a.hasOwnProperty(r) && y !== b && (y != null || b != null) && (r === "selected" ? (y !== b && (al = !0), l.selected = y && typeof y != "function" && typeof y != "symbol") : vl(
            l,
            t,
            r,
            y,
            a,
            b
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var D in e)
          y = e[D], e.hasOwnProperty(D) && y != null && !a.hasOwnProperty(D) && vl(l, t, D, null, a, y);
        for (g in a)
          if (y = a[g], b = e[g], a.hasOwnProperty(g) && y !== b && (y != null || b != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(o(137, t));
                break;
              default:
                vl(
                  l,
                  t,
                  g,
                  y,
                  a,
                  b
                );
            }
        return;
      default:
        if (mi(t)) {
          for (var K in e)
            y = e[K], e.hasOwnProperty(K) && y !== void 0 && !a.hasOwnProperty(K) && dr(
              l,
              t,
              K,
              void 0,
              a,
              y
            );
          for (T in a)
            y = a[T], b = e[T], !a.hasOwnProperty(T) || y === b || y === void 0 && b === void 0 || dr(
              l,
              t,
              T,
              y,
              a,
              b
            );
          return;
        }
    }
    for (var h in e)
      y = e[h], e.hasOwnProperty(h) && y != null && !a.hasOwnProperty(h) && vl(l, t, h, null, a, y);
    for (N in a)
      y = a[N], b = e[N], !a.hasOwnProperty(N) || y === b || y == null && b == null || vl(l, t, N, y, a, b);
  }
  function qm(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function wy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, i = u.duration;
        if (n && i && qm(c)) {
          for (c = 0, i = u.responseEnd, a += 1; a < e.length; a++) {
            var r = e[a], g = r.startTime;
            if (g > i) break;
            var T = r.transferSize, N = r.initiatorType;
            T && qm(N) && (r = r.responseEnd, c += T * (r < i ? 1 : (i - g) / (r - g)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var mr = null, vr = null;
  function an(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Hm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Dm(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function Rm(l, t, e, a) {
    return e = an(
      e
    ).createElement(l), e[Vl] = a, e[tt] = t, $l(e, l, t), Yl(e), e;
  }
  function yr(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var hr = null;
  function $y() {
    var l = window.event;
    return l && l.type === "popstate" ? l === hr ? !1 : (hr = l, !0) : (hr = null, !1);
  }
  var gr = typeof setTimeout == "function" ? setTimeout : void 0, Fy = typeof clearTimeout == "function" ? clearTimeout : void 0, Um = typeof Promise == "function" ? Promise : void 0, jm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gr, Wy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Um < "u" ? function(l) {
    return Um.resolve(null).then(l).catch(Iy);
  } : gr;
  function Iy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Je(l) {
    return l === "head";
  }
  function Cm(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), yu(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          Ar(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, Ar(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, i = n.nodeName;
            n[Eu] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && Ar(l.ownerDocument.body);
      e = u;
    } while (e);
    yu(t);
  }
  function xm(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function Lm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Ym(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function ky(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function Sr(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return ky(t, e, l);
  }
  function Py(l) {
    return l.documentElement.clientHeight;
  }
  function lh(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function th(l, t, e, a, u, n, c, i, r) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = g.startViewTransition({
        update: function() {
          var y = g.defaultView, b = y.navigation && y.navigation.transition, O = g.fonts.status;
          a();
          var D = [];
          if (O === "loaded" && (Py(g), g.fonts.status === "loading" && D.push(g.fonts.ready)), O = D.length, l !== null)
            for (var K = l.suspenseyImages, h = 0, s = 0; s < K.length; s++) {
              var S = K[s];
              if (!S.complete) {
                var z = S.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (h += u0(S), h > pc) {
                    D.length = O;
                    break;
                  }
                  S = new Promise(
                    lh.bind(S)
                  ), D.push(S);
                }
              }
            }
          if (0 < D.length)
            return y = Promise.race([
              Promise.all(D),
              new Promise(function(H) {
                return setTimeout(H, 500);
              })
            ]).then(u, u), (b ? Promise.allSettled([b.finished, y]) : y).then(n, n);
          if (u(), b)
            return b.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      g.__reactViewTransition = T;
      var N = [];
      return T.ready.then(
        function() {
          for (var y = g.documentElement.getAnimations({
            subtree: !0
          }), b = 0; b < y.length; b++) {
            var O = y[b], D = O.effect, K = D.pseudoElement;
            if (K != null && K.startsWith("::view-transition")) {
              N.push(O), O = D.getKeyframes();
              for (var h = K = void 0, s = !0, S = 0; S < O.length; S++) {
                var z = O[S], H = z.width;
                if (K === void 0) K = H;
                else if (K !== H) {
                  s = !1;
                  break;
                }
                if (H = z.height, h === void 0) h = H;
                else if (h !== H) {
                  s = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              s && K !== void 0 && h !== void 0 && (D.setKeyframes(O), s = getComputedStyle(
                D.target,
                D.pseudoElement
              ), s.width !== K || s.height !== h) && (s = O[0], s.width = K, s.height = h, s = O[O.length - 1], s.width = K, s.height = h, D.setKeyframes(O));
            }
          }
          c();
        },
        function(y) {
          g.__reactViewTransition === T && (g.__reactViewTransition = null);
          try {
            typeof y == "object" && y !== null && y.name === "InvalidStateError" && (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null), y !== null && r(y);
          } finally {
            a(), u(), c();
          }
        }
      ), T.finished.finally(function() {
        for (var y = 0; y < N.length; y++)
          N[y].cancel();
        g.__reactViewTransition === T && (g.__reactViewTransition = null), i();
      }), T;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function za(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  za.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, za.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, za.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Bm(l) {
    return {
      name: l,
      group: new za("group", l),
      imagePair: new za("image-pair", l),
      old: new za("old", l),
      new: new za("new", l)
    };
  }
  function bt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  bt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Qm(n, l, t, e) === -1) {
        var c = this, i = t;
        e != null && typeof e != "boolean" && e.once === !0 && (i = function(r) {
          c.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = ru(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: i,
          cleanup: u
        }), _(
          this._fragmentFiber.child,
          !1,
          eh,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function eh(l, t, e, a) {
    return B(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  bt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Qm(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = ru(u.optionsOrUseCapture), _(
        this._fragmentFiber.child,
        !1,
        ah,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function ah(l, t, e, a) {
    return B(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function ru(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function pm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Qm(l, t, e, a) {
    if (l.length === 0) return -1;
    a = pm(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && pm(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  bt.prototype.dispatchEvent = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = B(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            ru(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            ru(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, bt.prototype.focus = function(l) {
    _(
      this._fragmentFiber.child,
      !0,
      Gm,
      l,
      void 0,
      void 0
    );
  };
  function Gm(l, t) {
    return l.tag === 6 ? !1 : (l = B(l), yh(l, t));
  }
  bt.prototype.focusLast = function(l) {
    var t = [];
    _(
      this._fragmentFiber.child,
      !0,
      br,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Gm(t[e], l); e--) ;
  };
  function br(l, t) {
    return t.push(l), !1;
  }
  bt.prototype.blur = function() {
    var l = j(
      this._fragmentFiber
    );
    l !== null && (l = B(l), l = an(l).activeElement, l !== null && _(
      this._fragmentFiber.child,
      !1,
      uh,
      l,
      void 0,
      void 0
    ));
  };
  function uh(l, t) {
    return l.tag === 6 ? !1 : (l = B(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  bt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), _(
      this._fragmentFiber.child,
      !1,
      nh,
      l,
      void 0,
      void 0
    );
  };
  function nh(l, t) {
    return l.tag === 6 || (l = B(l), t.observe(l)), !1;
  }
  bt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), _(
        this._fragmentFiber.child,
        !1,
        ch,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Yt.length; e++) {
        var a = Yt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Yt[t++] = a;
      }
      Yt.length = t;
    }
  };
  function ch(l, t) {
    return l.tag === 6 || (l = B(l), t.unobserve(l)), !1;
  }
  var Yt = [], Tr = !1;
  function ih(l, t, e) {
    Yt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), Tr || (Tr = !0, hh(function() {
      Tr = !1;
      var a = Yt;
      Yt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  bt.prototype.getClientRects = function() {
    var l = [];
    return _(
      this._fragmentFiber.child,
      !1,
      fh,
      l,
      void 0,
      void 0
    ), l;
  };
  function fh(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = B(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  bt.prototype.getRootNode = function(l) {
    var t = j(
      this._fragmentFiber
    );
    return t === null ? this : B(t).getRootNode(l);
  }, bt.prototype.compareDocumentPosition = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    _(
      this._fragmentFiber.child,
      !1,
      br,
      e,
      void 0,
      void 0
    );
    var a = B(t);
    if (e.length === 0) {
      if (e = a, Ol(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = sl(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = B(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = B(e[0]), u = B(e[e.length - 1]);
    var n = Ol(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), i = u.compareDocumentPosition(l), r = c & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || r || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || rh(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function rh(l, t, e, a, u) {
    var n = ea(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = j(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = it(
      e,
      n,
      Qt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      Gl,
      n,
      e
    ), n = V, V = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = it(
      a,
      n,
      Qt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      pt,
      n,
      a
    ), n = V, fl = V = null, t = n !== null)), t) : !1;
  }
  function Xm(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  bt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(o(566));
    var t = [];
    _(
      this._fragmentFiber.child,
      !1,
      br,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = sl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = B(a), Xm(l, e);
        return;
      }
      if (a = B(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = B(u), Xm(u, e)) : B(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function oh(l, t) {
    return l = B(l), Vm(l, t), !1;
  }
  function Vm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Zm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          ru(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, i = 0; i < Yt.length; i++) {
        var r = Yt[i];
        (r.fragmentInstance !== t || r.observer !== n || r.instance !== l) && (Yt[c++] = r);
      }
      Yt.length = c, n.observe(l);
    }), Vm(l, t));
  }
  function sh(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          ru(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? ih(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function Er(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Er(e), Mn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function dh(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[Eu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ht(l.nextSibling), l === null) break;
    }
    return null;
  }
  function mh(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function Km(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function _r(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function zr(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function vh(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Ht(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var Nr = null;
  function Jm(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ht(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function wm(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function yh(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function hh(l) {
    jm(function() {
      jm(function(t) {
        return l(t);
      });
    });
  }
  function $m(l, t, e) {
    switch (t = an(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(o(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(o(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(o(454));
        return l;
      default:
        throw Error(o(451));
    }
  }
  function Fm(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && vl(l, t, a, null, Ky, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Zt && (l.onclick = null), Mn(l);
  }
  function Ar(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Mn(l);
  }
  var Dt = /* @__PURE__ */ new Map(), Wm = /* @__PURE__ */ new Set();
  function un(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Se = G.d;
  G.d = {
    f: gh,
    r: Sh,
    D: bh,
    C: Th,
    L: Eh,
    m: _h,
    X: Nh,
    S: zh,
    M: Ah
  };
  function gh() {
    var l = Se.f(), t = Dc();
    return l || t;
  }
  function Sh(l) {
    var t = qa(l);
    t !== null && t.tag === 5 && t.type === "form" ? ks(t) : Se.r(l);
  }
  var ou = typeof document > "u" ? null : document;
  function Im(l, t, e) {
    var a = ou;
    if (a && typeof t == "string" && t) {
      var u = _t(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Wm.has(u) || (Wm.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), $l(t, "link", l), Yl(t), a.head.appendChild(t)));
    }
  }
  function bh(l) {
    Se.D(l), Im("dns-prefetch", l, null);
  }
  function Th(l, t) {
    Se.C(l, t), Im("preconnect", l, t);
  }
  function Eh(l, t, e) {
    Se.L(l, t, e);
    var a = ou;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + _t(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + _t(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + _t(
        e.imageSizes
      ) + '"]')) : u += '[href="' + _t(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = su(l);
          break;
        case "script":
          n = du(l);
      }
      if (!(Dt.has(n) || (l = $(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Dt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(nn(n)) || t === "script" && a.querySelector(cn(n))))) {
        var c = a.createElement("link");
        $l(c, "link", l), t === "style" && (c[On] = !0, c.onload = c.onerror = function() {
          ro(c);
        }), Yl(c), a.head.appendChild(c);
      }
    }
  }
  function _h(l, t) {
    Se.m(l, t);
    var e = ou;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + _t(a) + '"][href="' + _t(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = du(l);
      }
      if (!Dt.has(n) && (l = $({ rel: "modulepreload", href: l }, t), Dt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(cn(n)))
              return;
        }
        a = e.createElement("link"), $l(a, "link", l), Yl(a), e.head.appendChild(a);
      }
    }
  }
  function zh(l, t, e) {
    Se.S(l, t, e);
    var a = ou;
    if (a && l) {
      var u = Ha(a).hoistableStyles, n = su(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if (c = a.querySelector(
          nn(n)
        ))
          i.loading = 5;
        else {
          l = $(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Dt.get(n)) && Or(l, e);
          var r = c = a.createElement("link");
          Yl(r), $l(r, "link", l), r._p = new Promise(function(g, T) {
            r.onload = g, r.onerror = T;
          }), r.addEventListener("load", function() {
            i.loading |= 1;
          }), r.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Yc(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: i
        }, u.set(n, c);
      }
    }
  }
  function Nh(l, t) {
    Se.X(l, t);
    var e = ou;
    if (e && l) {
      var a = Ha(e).hoistableScripts, u = du(l), n = a.get(u);
      n || (n = e.querySelector(cn(u)), n || (l = $({ src: l, async: !0 }, t), (t = Dt.get(u)) && Mr(l, t), n = e.createElement("script"), Yl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ah(l, t) {
    Se.M(l, t);
    var e = ou;
    if (e && l) {
      var a = Ha(e).hoistableScripts, u = du(l), n = a.get(u);
      n || (n = e.querySelector(cn(u)), n || (l = $({ src: l, async: !0, type: "module" }, t), (t = Dt.get(u)) && Mr(l, t), n = e.createElement("script"), Yl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function km(l, t, e, a) {
    var u = (u = ze.current) ? un(u) : null;
    if (!u) throw Error(o(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = su(e.href), t = Ha(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = su(e.href);
          var n = Ha(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            nn(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Dt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Dt.set(l, n)), Oh(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = du(e), t = Ha(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, l));
    }
  }
  function su(l) {
    return 'href="' + _t(l) + '"';
  }
  function nn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Pm(l) {
    return $({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Oh(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[On] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[On] = !0, t.onload = t.onerror = ro.bind(null, t), $l(t, "link", e), Yl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function du(l) {
    return '[src="' + _t(l) + '"]';
  }
  function cn(l) {
    return "script[async]" + l;
  }
  function l0(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + _t(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Yl(a), a;
          var u = $({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Yl(a), $l(a, "style", u), Yc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = su(e.href);
          var n = l.querySelector(
            nn(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Yl(n), n;
          a = Pm(e), (u = Dt.get(u)) && Or(a, u), n = (l.ownerDocument || l).createElement("link"), Yl(n);
          var c = n;
          return c._p = new Promise(function(i, r) {
            c.onload = i, c.onerror = r;
          }), $l(n, "link", a), t.state.loading |= 4, Yc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = du(e.src), (u = l.querySelector(
            cn(n)
          )) ? (t.instance = u, Yl(u), u) : (a = e, (u = Dt.get(n)) && (a = $({}, e), Mr(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Yl(u), $l(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Yc(a, e.precedence, l));
    return t.instance;
  }
  function Yc(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var i = a[c];
      if (i.dataset.precedence === t) n = i;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function Or(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function Mr(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Bc = null;
  function t0(l, t, e) {
    if (Bc === null) {
      var a = /* @__PURE__ */ new Map(), u = Bc = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Bc, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Eu] || n[Vl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var i = a.get(c);
        i ? i.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function qr(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Mh(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function e0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function a0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function u0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function n0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += u0(t), l.suspenseyImages.push(t)), l = Dh.bind(l), t.decode().then(l, l));
  }
  function qh(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = su(a.href), n = t.querySelector(
          nn(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = fn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Yl(n);
          return;
        }
        n = t.ownerDocument || t, a = Pm(a), (u = Dt.get(u)) && Or(a, u), n = n.createElement("link"), Yl(n);
        var c = n;
        c._p = new Promise(function(i, r) {
          c.onload = i, c.onerror = r;
        }), $l(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = fn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var pc = 0;
  function Hh(l, t) {
    return l.stylesheets && l.count === 0 && Gc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Gc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && pc === 0 && (pc = 62500 * wy());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Gc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > pc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function c0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Gc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function fn() {
    this.count--, c0(this);
  }
  function Dh() {
    this.imgCount--, c0(this);
  }
  var Qc = null;
  function Gc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Qc = /* @__PURE__ */ new Map(), t.forEach(Rh, l), Qc = null, fn.call(l));
  }
  function Rh(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Qc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Qc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = fn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: Ll,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function Uh(l, t, e, a, u, n, c, i, r) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ii(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ii(0), this.hiddenUpdates = ii(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function i0(l, t, e, a, u, n, c, i, r, g, T, N) {
    return l = new Uh(
      l,
      t,
      e,
      c,
      r,
      g,
      T,
      N,
      i
    ), t = 1, n === !0 && (t |= 24), n = et(3, null, null, t), l.current = n, n.stateNode = l, t = Xi(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Ji(n), l;
  }
  function f0(l) {
    return l ? (l = pa, l) : pa;
  }
  function r0(l, t, e, a, u, n) {
    u = f0(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = xe(l, a, t), e !== null && (ct(e, l, t), Bu(e, l, t));
  }
  function o0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function Hr(l, t) {
    o0(l, t), (l = l.alternate) && o0(l, t);
  }
  function s0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ca(l, 67108864);
      t !== null && ct(t, l, 67108864), Hr(l, 67108864);
    }
  }
  function d0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = St();
      t = fi(t);
      var e = ca(l, t);
      e !== null && ct(e, l, t), Hr(l, t);
    }
  }
  var vu = !0;
  function jh(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 2, Dr(l, t, e, a);
    } finally {
      G.p = n, U.T = u;
    }
  }
  function Ch(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 8, Dr(l, t, e, a);
    } finally {
      G.p = n, U.T = u;
    }
  }
  function Dr(l, t, e, a) {
    if (vu) {
      var u = Rr(a);
      if (u === null)
        sr(
          l,
          t,
          a,
          Xc,
          e
        ), v0(l, a);
      else if (Lh(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (v0(l, a), t & 4 && -1 < xh.indexOf(l)) {
        for (; u !== null; ) {
          var n = qa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = ta(n.pendingLanes);
                  if (c !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c; ) {
                      var r = 1 << 31 - st(c);
                      i.entanglements[1] |= r, c &= ~r;
                    }
                    le(n), (il & 6) === 0 && (Mc = rt() + 500, ln(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = ca(n, 2), i !== null && ct(i, n, 2), Dc(), Hr(n, 2);
            }
          if (n = Rr(a), n === null && sr(
            l,
            t,
            a,
            Xc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        sr(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function Rr(l) {
    return l = yi(l), Ur(l);
  }
  var Xc = null;
  function Ur(l) {
    if (Xc = null, l = ea(l), l !== null) {
      var t = P(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = Nl(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = Sl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Xc = l, null;
  }
  function m0(l) {
    switch (l) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (w0()) {
          case Ir:
            return 2;
          case kr:
            return 8;
          case En:
          case $0:
            return 32;
          case Pr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var jr = !1, we = null, $e = null, Fe = null, rn = /* @__PURE__ */ new Map(), on = /* @__PURE__ */ new Map(), We = [], xh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function v0(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        we = null;
        break;
      case "dragenter":
      case "dragleave":
        $e = null;
        break;
      case "mouseover":
      case "mouseout":
        Fe = null;
        break;
      case "pointerover":
      case "pointerout":
        rn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        on.delete(t.pointerId);
    }
  }
  function sn(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = qa(t), t !== null && s0(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function Lh(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return we = sn(
          we,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return $e = sn(
          $e,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Fe = sn(
          Fe,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return rn.set(
          n,
          sn(
            rn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, on.set(
          n,
          sn(
            on.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function y0(l) {
    var t = ea(l.target);
    if (t !== null) {
      var e = P(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = Nl(e), t !== null) {
            l.blockedOn = t, co(l.priority, function() {
              d0(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Sl(e), t !== null) {
            l.blockedOn = t, co(l.priority, function() {
              d0(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Vc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = Rr(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        vi = a, e.target.dispatchEvent(a), vi = null;
      } else
        return t = qa(e), t !== null && s0(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function h0(l, t, e) {
    Vc(l) && e.delete(t);
  }
  function Yh() {
    jr = !1, we !== null && Vc(we) && (we = null), $e !== null && Vc($e) && ($e = null), Fe !== null && Vc(Fe) && (Fe = null), rn.forEach(h0), on.forEach(h0);
  }
  function Zc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, jr || (jr = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Yh
    )));
  }
  var Kc = null;
  function g0(l) {
    Kc !== l && (Kc = l, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Kc === l && (Kc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Ur(a || e) === null)
              continue;
            break;
          }
          var n = qa(e);
          n !== null && (l.splice(t, 3), t -= 3, vf(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function yu(l) {
    function t(r) {
      return Zc(r, l);
    }
    we !== null && Zc(we, l), $e !== null && Zc($e, l), Fe !== null && Zc(Fe, l), rn.forEach(t), on.forEach(t);
    for (var e = 0; e < We.length; e++) {
      var a = We[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < We.length && (e = We[0], e.blockedOn === null); )
      y0(e), e.blockedOn === null && We.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[tt] || null;
        if (typeof n == "function")
          c || g0(e);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[tt] || null)
              i = c.formAction;
            else if (Ur(u) !== null) continue;
          } else i = c.action;
          typeof i == "function" ? e[a + 1] = i : (e.splice(a, 3), a -= 3), g0(e);
        }
      }
  }
  function S0() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(c) {
            return u = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Cr(l) {
    this._internalRoot = l;
  }
  Jc.prototype.render = Cr.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var e = t.current, a = St();
    r0(e, a, l, t, null, null);
  }, Jc.prototype.unmount = Cr.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      r0(l.current, 2, null, l, null, null), Dc(), t[Ma] = null;
    }
  };
  function Jc(l) {
    this._internalRoot = l;
  }
  Jc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = no();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < We.length && t !== 0 && t < We[e].priority; e++) ;
      We.splice(e, 0, l), e === 0 && y0(l);
    }
  };
  var b0 = d.version;
  if (b0 !== "19.3.0")
    throw Error(
      o(
        527,
        b0,
        "19.3.0"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
    return l = J(t), l = l !== null ? R(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Bh = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wc.isDisabled && wc.supportsFiber)
      try {
        Su = wc.inject(
          Bh
        ), ot = wc;
      } catch {
      }
  }
  return mn.createRoot = function(l, t) {
    if (!q(l)) throw Error(o(299));
    var e = !1, a = "", u = fd, n = rd, c = od;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = i0(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      c,
      S0
    ), l[Ma] = t.current, or(l), new Cr(t);
  }, mn.hydrateRoot = function(l, t, e) {
    if (!q(l)) throw Error(o(299));
    var a = !1, u = "", n = fd, c = rd, i = od, r = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError), e.formState !== void 0 && (r = e.formState)), t = i0(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      r,
      n,
      c,
      i,
      S0
    ), t.context = f0(null), e = t.current, a = St(), a = fi(a), u = Ce(a), u.callback = null, xe(e, u, a), e = a, t.current.lanes = e, Tu(t, e), le(t), l[Ma] = t.current, or(l), new Jc(t);
  }, mn.version = "19.3.0", mn;
}
var H0;
function wh() {
  if (H0) return Lr.exports;
  H0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (d) {
        console.error(d);
      }
  }
  return f(), Lr.exports = Jh(), Lr.exports;
}
var Ee = wh();
const x0 = "prods-rfq";
function L0() {
  try {
    const f = JSON.parse(localStorage.getItem(x0) ?? "[]");
    if (!Array.isArray(f)) return [];
    const d = /* @__PURE__ */ new Set();
    return f.filter((E) => {
      if (!E || typeof E != "object") return !1;
      const o = E;
      return o.kind !== "catalog" || typeof o.product_id != "string" || typeof o.part_number != "string" || d.has(o.product_id) ? !1 : (d.add(o.product_id), !0);
    });
  } catch {
    return [];
  }
}
function Kr(f) {
  localStorage.setItem(x0, JSON.stringify(f));
}
function $h({ productID: f, partNumber: d }) {
  const E = () => {
    const o = L0();
    o.some((q) => q.product_id === f) || o.push({ kind: "catalog", product_id: f, part_number: d }), Kr(o), window.location.assign(`/rfq?product_id=${encodeURIComponent(f)}`);
  };
  return /* @__PURE__ */ v.jsx("button", { onClick: E, children: "Add to RFQ list" });
}
var ke = wr(), D0 = C0();
function Y0({ root: f }) {
  const d = ke.useMemo(() => [...document.querySelectorAll("[data-rfq-select]")].flatMap((B) => {
    const V = B.dataset.rfqSelect, fl = B.dataset.partNumber;
    return V && fl ? [{ element: B, item: { kind: "catalog", product_id: V, part_number: fl } }] : [];
  }), []), E = ke.useMemo(() => [...document.querySelectorAll("[data-row-more]")].flatMap((B) => {
    const V = B.dataset.rowMore, fl = V ? document.querySelector(`tr[data-product-row="${CSS.escape(V)}"]`) : null;
    return !V || !fl ? [] : (fl.id = `product-row-${V}`, [{ element: B, productID: V, row: fl }]);
  }), []), [o, q] = ke.useState(L0), [P, Nl] = ke.useState(() => /* @__PURE__ */ new Set());
  ke.useEffect(() => {
    window.matchMedia("(max-width: 1024px)").matches && document.querySelectorAll(".catalog-disclosure[open]").forEach((B) => B.removeAttribute("open"));
  }, []);
  const Sl = f.dataset.selectLabel ?? "Select for RFQ", ul = f.dataset.selectedLabel ?? "Selected products", J = f.dataset.clearLabel ?? "Clear selection", R = f.dataset.requestLabel ?? "Request quote", _ = f.dataset.moreLabel ?? "More details", j = f.dataset.lessLabel ?? "Less details", Ol = (B, V) => {
    const fl = V ? [...o.filter((Gl) => Gl.product_id !== B.product_id), B] : o.filter((Gl) => Gl.product_id !== B.product_id);
    q(fl), Kr(fl);
  }, sl = () => {
    q([]), Kr([]);
  }, xl = ke.useMemo(() => {
    const B = new URLSearchParams({ lang: document.documentElement.lang });
    return o.forEach((V) => B.append("product_id", V.product_id)), `/rfq?${B.toString()}`;
  }, [o]);
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    d.map(({ element: B, item: V }) => D0.createPortal(
      /* @__PURE__ */ v.jsxs("label", { className: "rfq-select-control", children: [
        /* @__PURE__ */ v.jsx(
          "input",
          {
            type: "checkbox",
            checked: o.some((fl) => fl.product_id === V.product_id),
            onChange: (fl) => Ol(V, fl.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ v.jsx("span", { children: Sl })
      ] }),
      B,
      V.product_id
    )),
    E.map(({ element: B, productID: V, row: fl }) => D0.createPortal(
      /* @__PURE__ */ v.jsx(
        "button",
        {
          className: "row-more-control",
          type: "button",
          "aria-expanded": P.has(V),
          "aria-controls": fl.id,
          onClick: () => {
            const Gl = new Set(P);
            Gl.has(V) ? Gl.delete(V) : Gl.add(V), fl.classList.toggle("is-expanded", Gl.has(V)), Nl(Gl);
          },
          children: P.has(V) ? j : _
        }
      ),
      B,
      V
    )),
    o.length > 0 ? /* @__PURE__ */ v.jsxs("aside", { className: "rfq-selection-tray", "aria-live": "polite", children: [
      /* @__PURE__ */ v.jsxs("span", { children: [
        /* @__PURE__ */ v.jsx("strong", { children: o.length }),
        " ",
        ul
      ] }),
      /* @__PURE__ */ v.jsx("a", { className: "button", href: xl, children: R }),
      /* @__PURE__ */ v.jsx("button", { type: "button", onClick: sl, children: J })
    ] }) : null
  ] });
}
function te(f) {
  return f?.textContent?.trim() ?? "";
}
function vn(f, d) {
  return f?.getAttribute(d) ?? "";
}
function Fh(f) {
  const d = f.querySelector(".catalog-heading"), E = d?.querySelector("form.catalog-search"), o = f.querySelector(".category-browser"), q = f.querySelector(".listing-toolbar"), P = f.querySelector(".catalog-results .notice, .catalog-results > .notice"), Nl = f.querySelector(".catalog-table"), Sl = f.querySelector("#listing-rfq-island"), ul = q?.querySelector("form");
  return {
    eyebrow: te(d?.querySelector(".eyebrow")),
    title: te(d?.querySelector("h1")),
    searchAction: vn(E, "action"),
    searchLang: E?.querySelector('input[name="lang"]')?.value ?? "en-US",
    searchQuery: E?.querySelector('input[name="q"]')?.value ?? "",
    searchLabel: te(E?.querySelector("label")).replace(/\s*$/, "") || "Part number or name",
    searchSubmit: te(E?.querySelector("button")) || "Search",
    categoryLabel: te(f.querySelector(".catalog-disclosure:not(.filter-disclosure) > summary")) || "Category",
    categories: [...o?.querySelectorAll(":scope > ul > li > a") ?? []].map((J) => ({
      href: vn(J, "href"),
      name: te(J.querySelector("span")) || te(J),
      meta: te(J.querySelector("small"))
    })),
    childrenHTML: f.querySelector(".category-children")?.innerHTML ?? "",
    filterHTML: f.querySelector(".catalog-filter-sidebar")?.innerHTML ?? "",
    totalHTML: q?.querySelector("p")?.innerHTML ?? "",
    sortAction: vn(ul, "action") || vn(E, "action"),
    sortHTML: ul?.innerHTML ?? "",
    noticeHTML: P?.innerHTML ?? "",
    tableLabel: vn(f.querySelector(".catalog-table-region"), "aria-label"),
    columns: [...Nl?.querySelectorAll("thead th") ?? []].map((J) => {
      const R = te(J.querySelector("small"));
      return { label: [...J.childNodes].filter((j) => j.nodeType === Node.TEXT_NODE).map((j) => j.textContent?.trim() ?? "").join(" ").trim() || te(J).replace(R, "").trim(), unit: R };
    }),
    rows: [...Nl?.querySelectorAll("tbody tr") ?? []].map((J) => ({
      productId: J.dataset.productRow ?? "",
      cells: [...J.querySelectorAll("td")].map((R) => ({
        label: R.getAttribute("data-label") ?? "",
        mobile: R.getAttribute("data-mobile") ?? "true",
        html: R.innerHTML
      }))
    })),
    listingRFQ: {
      selectLabel: Sl?.dataset.selectLabel ?? "Select for RFQ",
      selectedLabel: Sl?.dataset.selectedLabel ?? "Selected products",
      clearLabel: Sl?.dataset.clearLabel ?? "Clear selection",
      requestLabel: Sl?.dataset.requestLabel ?? "Request quote",
      moreLabel: Sl?.dataset.moreLabel ?? "More details",
      lessLabel: Sl?.dataset.lessLabel ?? "Less details"
    },
    paginationHTML: f.querySelector(".pagination")?.innerHTML ?? ""
  };
}
function Wh(f) {
  const d = ke.useRef(null);
  return ke.useLayoutEffect(() => {
    const E = d.current;
    if (!E || f.rows.length === 0) return;
    const o = Ee.createRoot(E);
    return o.render(/* @__PURE__ */ v.jsx(Y0, { root: E })), () => o.unmount();
  }, [f.rows.length]), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsxs("div", { className: "catalog-heading", children: [
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsx("p", { className: "eyebrow", children: f.eyebrow }),
        /* @__PURE__ */ v.jsx("h1", { children: f.title })
      ] }),
      /* @__PURE__ */ v.jsxs("form", { action: f.searchAction, method: "get", role: "search", className: "catalog-search", children: [
        /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "lang", value: f.searchLang }),
        /* @__PURE__ */ v.jsxs("label", { children: [
          f.searchLabel,
          " ",
          /* @__PURE__ */ v.jsx("input", { name: "q", defaultValue: f.searchQuery })
        ] }),
        /* @__PURE__ */ v.jsx("button", { children: f.searchSubmit })
      ] })
    ] }),
    f.categories.length > 0 ? /* @__PURE__ */ v.jsxs("details", { className: "catalog-disclosure", open: !0, children: [
      /* @__PURE__ */ v.jsx("summary", { children: f.categoryLabel }),
      /* @__PURE__ */ v.jsx("nav", { className: "category-browser", "aria-label": f.categoryLabel, children: /* @__PURE__ */ v.jsx("ul", { children: f.categories.map((E) => /* @__PURE__ */ v.jsx("li", { children: /* @__PURE__ */ v.jsxs("a", { href: E.href, children: [
        /* @__PURE__ */ v.jsx("span", { children: E.name }),
        E.meta ? /* @__PURE__ */ v.jsx("small", { children: E.meta }) : null
      ] }) }, E.href)) }) })
    ] }) : null,
    f.childrenHTML ? /* @__PURE__ */ v.jsx("section", { className: "category-children", dangerouslySetInnerHTML: { __html: f.childrenHTML } }) : null,
    /* @__PURE__ */ v.jsxs("div", { className: "catalog-workspace", children: [
      f.filterHTML ? /* @__PURE__ */ v.jsx(
        "aside",
        {
          className: "catalog-filter-sidebar",
          dangerouslySetInnerHTML: { __html: f.filterHTML }
        }
      ) : null,
      /* @__PURE__ */ v.jsxs("div", { className: "catalog-results", children: [
        f.totalHTML || f.sortHTML ? /* @__PURE__ */ v.jsxs("div", { className: "listing-toolbar", children: [
          f.totalHTML ? /* @__PURE__ */ v.jsx("p", { dangerouslySetInnerHTML: { __html: f.totalHTML } }) : null,
          f.sortHTML ? /* @__PURE__ */ v.jsx(
            "form",
            {
              action: f.sortAction,
              method: "get",
              dangerouslySetInnerHTML: { __html: f.sortHTML }
            }
          ) : null
        ] }) : null,
        f.rows.length > 0 ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx("div", { className: "catalog-table-region", role: "region", "aria-label": f.tableLabel || f.title, tabIndex: 0, children: /* @__PURE__ */ v.jsxs("table", { className: "catalog-table", children: [
            /* @__PURE__ */ v.jsx("thead", { children: /* @__PURE__ */ v.jsx("tr", { children: f.columns.map((E) => /* @__PURE__ */ v.jsxs("th", { scope: "col", children: [
              E.label,
              E.unit ? /* @__PURE__ */ v.jsx("small", { children: E.unit }) : null
            ] }, E.label)) }) }),
            /* @__PURE__ */ v.jsx("tbody", { children: f.rows.map((E) => /* @__PURE__ */ v.jsx("tr", { "data-product-row": E.productId, children: E.cells.map((o, q) => /* @__PURE__ */ v.jsx(
              "td",
              {
                "data-label": o.label,
                "data-mobile": o.mobile,
                dangerouslySetInnerHTML: { __html: o.html }
              },
              `${E.productId}-${q}`
            )) }, E.productId)) })
          ] }) }),
          /* @__PURE__ */ v.jsx(
            "div",
            {
              ref: d,
              id: "listing-rfq-island",
              "data-select-label": f.listingRFQ.selectLabel,
              "data-selected-label": f.listingRFQ.selectedLabel,
              "data-clear-label": f.listingRFQ.clearLabel,
              "data-request-label": f.listingRFQ.requestLabel,
              "data-more-label": f.listingRFQ.moreLabel,
              "data-less-label": f.listingRFQ.lessLabel
            }
          )
        ] }) : f.noticeHTML ? /* @__PURE__ */ v.jsx("section", { className: "notice", dangerouslySetInnerHTML: { __html: f.noticeHTML } }) : null,
        f.paginationHTML ? /* @__PURE__ */ v.jsx(
          "nav",
          {
            className: "pagination",
            "aria-label": "Pagination",
            dangerouslySetInnerHTML: { __html: f.paginationHTML }
          }
        ) : null
      ] })
    ] })
  ] });
}
function yn(f) {
  return f?.textContent?.trim() ?? "";
}
function Ih(f) {
  const d = f.querySelector("h1"), E = [...f.querySelectorAll(":scope > p")], o = E.find((J) => J.querySelector("strong")), q = E.find((J) => J !== o && !J.querySelector("strong")), P = E.find((J) => J !== q && J !== o), Nl = yn(o), Sl = yn(o?.querySelector("strong")), ul = Nl.replace(Sl, "").replace(/[:：]\s*$/, "").trim();
  return {
    title: yn(d),
    message: yn(q),
    referenceLabel: ul || "Reference",
    referenceID: Sl,
    replayNotice: yn(P)
  };
}
function kh(f) {
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx("h1", { children: f.title }),
    f.message ? /* @__PURE__ */ v.jsx("p", { children: f.message }) : null,
    /* @__PURE__ */ v.jsxs("p", { children: [
      f.referenceLabel,
      ": ",
      /* @__PURE__ */ v.jsx("strong", { children: f.referenceID })
    ] }),
    f.replayNotice ? /* @__PURE__ */ v.jsx("p", { children: f.replayNotice }) : null
  ] });
}
function Bt(f) {
  return f?.textContent?.trim() ?? "";
}
function B0(f, d) {
  return f.querySelector(`[name="${CSS.escape(d)}"]`);
}
function be(f, d) {
  return B0(f, d)?.value ?? "";
}
function hn(f, d) {
  const o = B0(f, d)?.closest("label")?.querySelector("span");
  return Bt(o);
}
function _l(f, d) {
  return f.dataset[d] ?? "";
}
function Ph(f) {
  const d = [...f.querySelectorAll("[data-rfq-product-id]")];
  return d.length > 0 ? d.flatMap((E) => {
    const o = E.dataset.rfqProductId;
    return o ? [{ id: o, partNumber: E.dataset.partNumber ?? "", name: E.dataset.name ?? "" }] : [];
  }) : [...f.querySelectorAll(".rfq-products li")].flatMap((E) => {
    const o = E.querySelector('[name="product_id"]')?.value.trim();
    if (!o) return [];
    const q = Bt(E.querySelector("strong")), P = Bt(E).replace(q, "").replace(/^[—\-\s]+/, "");
    return [{ id: o, partNumber: q, name: P }];
  });
}
function lg(f) {
  const d = f.querySelector("form"), E = Ph(f), o = be(f, "kind") || _l(f, "kind");
  return {
    action: _l(f, "action") || d?.getAttribute("action") || "",
    csrf: _l(f, "csrf") || be(f, "csrf_token"),
    submissionKey: _l(f, "submissionKey") || be(f, "submission_key"),
    title: _l(f, "title") || Bt(f.querySelector("h1")),
    lead: _l(f, "lead") || Bt(f.querySelector(".rfq-lead")),
    error: _l(f, "error") || Bt(f.querySelector(".error")),
    kind: o === "catalog" || E.length > 0 ? "catalog" : "requested",
    products: E,
    rawQuery: _l(f, "rawQuery") || be(f, "raw_query"),
    requested: _l(f, "requested") || be(f, "requested"),
    name: _l(f, "name") || be(f, "name"),
    email: _l(f, "email") || be(f, "email"),
    quantity: _l(f, "quantity") || be(f, "quantity"),
    notes: _l(f, "notes") || be(f, "notes"),
    labels: {
      requestQuote: _l(f, "requestQuote") || Bt(f.querySelector(".eyebrow")) || "Request a quote",
      needHeading: _l(f, "needHeading") || Bt(f.querySelector("#rfq-need-heading")) || "What you need",
      contactHeading: _l(f, "contactHeading") || Bt(f.querySelector("#rfq-contact-heading")) || "How to reach you",
      catalogProduct: _l(f, "catalogProduct") || "Catalog product",
      requestedPart: _l(f, "requestedPart") || hn(f, "requested") || "Requested part",
      originalSearch: _l(f, "originalSearch") || "Original search",
      name: _l(f, "nameLabel") || hn(f, "name") || "Name",
      email: _l(f, "emailLabel") || hn(f, "email") || "Email",
      quantity: _l(f, "quantityLabel") || hn(f, "quantity") || "Quantity (optional)",
      notes: _l(f, "notesLabel") || hn(f, "notes") || "Notes",
      submit: _l(f, "submitLabel") || Bt(f.querySelector('button[type="submit"]')) || "Submit RFQ",
      footnote: _l(f, "footnote") || Bt(f.querySelector(".rfq-footnote"))
    }
  };
}
function tg({
  action: f,
  csrf: d,
  submissionKey: E,
  title: o,
  lead: q,
  error: P,
  kind: Nl,
  products: Sl,
  rawQuery: ul,
  requested: J,
  name: R,
  email: _,
  quantity: j,
  notes: Ol,
  labels: sl,
  wrap: xl = !0
}) {
  const B = /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsxs("header", { className: "rfq-intro", children: [
      /* @__PURE__ */ v.jsx("p", { className: "eyebrow", children: sl.requestQuote }),
      /* @__PURE__ */ v.jsx("h1", { children: o }),
      q ? /* @__PURE__ */ v.jsx("p", { className: "rfq-lead", children: q }) : null
    ] }),
    P ? /* @__PURE__ */ v.jsx("p", { className: "error", role: "alert", children: P }) : null,
    /* @__PURE__ */ v.jsxs("form", { className: "rfq-form", method: "post", action: f, children: [
      /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "csrf_token", value: d }),
      /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "submission_key", value: E }),
      /* @__PURE__ */ v.jsxs("section", { className: "rfq-panel", "aria-labelledby": "rfq-need-heading", children: [
        /* @__PURE__ */ v.jsx("h2", { id: "rfq-need-heading", children: sl.needHeading }),
        Nl === "catalog" ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "kind", value: "catalog" }),
          /* @__PURE__ */ v.jsxs("fieldset", { className: "rfq-products", children: [
            /* @__PURE__ */ v.jsx("legend", { children: sl.catalogProduct }),
            /* @__PURE__ */ v.jsx("ul", { children: Sl.map((V) => /* @__PURE__ */ v.jsxs("li", { children: [
              /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "product_id", value: V.id }),
              /* @__PURE__ */ v.jsx("strong", { children: V.partNumber }),
              V.name ? ` — ${V.name}` : null
            ] }, V.id)) })
          ] })
        ] }) : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "kind", value: "requested" }),
          /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "raw_query", value: ul }),
          /* @__PURE__ */ v.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ v.jsx("span", { children: sl.requestedPart }),
            /* @__PURE__ */ v.jsx("input", { name: "requested", defaultValue: J, required: !0, autoComplete: "off" })
          ] }),
          ul ? /* @__PURE__ */ v.jsxs("p", { className: "rfq-search-hint", children: [
            sl.originalSearch,
            ": ",
            /* @__PURE__ */ v.jsx("code", { children: ul })
          ] }) : null
        ] }),
        /* @__PURE__ */ v.jsxs("label", { className: "rfq-field", children: [
          /* @__PURE__ */ v.jsx("span", { children: sl.quantity }),
          /* @__PURE__ */ v.jsx("input", { name: "quantity", defaultValue: j, inputMode: "numeric" })
        ] })
      ] }),
      /* @__PURE__ */ v.jsxs("section", { className: "rfq-panel", "aria-labelledby": "rfq-contact-heading", children: [
        /* @__PURE__ */ v.jsx("h2", { id: "rfq-contact-heading", children: sl.contactHeading }),
        /* @__PURE__ */ v.jsxs("div", { className: "rfq-fields-2", children: [
          /* @__PURE__ */ v.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ v.jsx("span", { children: sl.name }),
            /* @__PURE__ */ v.jsx("input", { name: "name", defaultValue: R, required: !0, autoComplete: "name" })
          ] }),
          /* @__PURE__ */ v.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ v.jsx("span", { children: sl.email }),
            /* @__PURE__ */ v.jsx("input", { name: "email", type: "email", defaultValue: _, required: !0, autoComplete: "email" })
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("label", { className: "rfq-field", children: [
          /* @__PURE__ */ v.jsx("span", { children: sl.notes }),
          /* @__PURE__ */ v.jsx("textarea", { name: "notes", rows: 5, defaultValue: Ol })
        ] })
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "rfq-actions", children: [
        /* @__PURE__ */ v.jsx("button", { type: "submit", children: sl.submit }),
        sl.footnote ? /* @__PURE__ */ v.jsx("p", { className: "rfq-footnote", children: sl.footnote }) : null
      ] })
    ] })
  ] });
  return xl ? /* @__PURE__ */ v.jsx("article", { className: "rfq-page", children: B }) : B;
}
function hu(f) {
  return f?.textContent?.trim() ?? "";
}
function R0(f, d) {
  return f?.getAttribute(d) ?? "";
}
function U0(f) {
  return [...f?.childNodes ?? []].filter((d) => d.nodeType === Node.TEXT_NODE).map((d) => d.textContent?.trim() ?? "").join(" ").trim();
}
function eg(f) {
  const d = [...f.querySelectorAll("form[role='search']")].find(
    (o) => !o.classList.contains("header-search")
  ), E = f.querySelector(".notice");
  return {
    title: hu(f.querySelector("h1")),
    searchAction: R0(d, "action"),
    searchLang: d?.querySelector('input[name="lang"]')?.value ?? "en-US",
    searchQuery: d?.querySelector('input[name="q"]')?.value ?? "",
    searchLabel: U0(d?.querySelector("label")) || "Part number or name",
    searchSubmit: hu(d?.querySelector("button")) || "Search",
    filters: [...d?.querySelectorAll("select") ?? []].map((o) => ({
      name: o.name,
      label: U0(o.closest("label")) || o.name,
      options: [...o.querySelectorAll("option")].map((q) => ({
        value: q.value,
        label: hu(q),
        selected: q.selected
      }))
    })),
    noticeHTML: E?.innerHTML ?? "",
    products: [...f.querySelectorAll(".products article")].map((o) => ({
      href: R0(o.querySelector("h2 a"), "href"),
      partNumber: hu(o.querySelector("h2 a")),
      name: hu(o.querySelector("p")),
      manufacturer: hu(o.querySelector("small"))
    })),
    paginationHTML: f.querySelector("nav[aria-label='Pagination']")?.innerHTML ?? ""
  };
}
function ag(f) {
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx("h1", { children: f.title }),
    /* @__PURE__ */ v.jsxs("form", { action: f.searchAction, method: "get", role: "search", children: [
      /* @__PURE__ */ v.jsx("input", { type: "hidden", name: "lang", value: f.searchLang }),
      /* @__PURE__ */ v.jsxs("label", { children: [
        f.searchLabel,
        " ",
        /* @__PURE__ */ v.jsx("input", { name: "q", defaultValue: f.searchQuery })
      ] }),
      f.filters.map((d) => /* @__PURE__ */ v.jsxs("label", { children: [
        d.label,
        " ",
        /* @__PURE__ */ v.jsx("select", { name: d.name, defaultValue: d.options.find((E) => E.selected)?.value ?? "", children: d.options.map((E) => /* @__PURE__ */ v.jsx("option", { value: E.value, children: E.label }, `${d.name}-${E.value}`)) })
      ] }, d.name)),
      /* @__PURE__ */ v.jsx("button", { children: f.searchSubmit })
    ] }),
    f.noticeHTML ? /* @__PURE__ */ v.jsx("section", { className: "notice", dangerouslySetInnerHTML: { __html: f.noticeHTML } }) : null,
    f.products.length > 0 ? /* @__PURE__ */ v.jsx("ul", { className: "products", children: f.products.map((d) => /* @__PURE__ */ v.jsx("li", { children: /* @__PURE__ */ v.jsxs("article", { children: [
      /* @__PURE__ */ v.jsx("h2", { children: /* @__PURE__ */ v.jsx("a", { href: d.href, children: d.partNumber }) }),
      d.name ? /* @__PURE__ */ v.jsx("p", { children: d.name }) : null,
      d.manufacturer ? /* @__PURE__ */ v.jsx("small", { children: d.manufacturer }) : null
    ] }) }, d.href || d.partNumber)) }) : null,
    f.paginationHTML ? /* @__PURE__ */ v.jsx(
      "nav",
      {
        "aria-label": "Pagination",
        dangerouslySetInnerHTML: { __html: f.paginationHTML }
      }
    ) : null
  ] });
}
function Te(f) {
  return f?.textContent?.trim() ?? "";
}
function Na(f, d) {
  return f?.getAttribute(d) ?? "";
}
function p0(f) {
  return {
    href: Na(f, "href"),
    label: Te(f),
    className: f.className || void 0,
    target: Na(f, "target") || void 0,
    rel: Na(f, "rel") || void 0,
    hreflang: Na(f, "hreflang") || void 0,
    current: f.getAttribute("aria-current") === "page"
  };
}
function Gr(f) {
  return [...f.children].flatMap((d) => {
    if (d.classList.contains("site-brand") || d.classList.contains("language-menu")) return [];
    if (d.tagName === "SPAN") return [{ kind: "text", text: Te(d) }];
    if (d.tagName === "FORM" && d.classList.contains("header-search")) {
      const E = d;
      return [{
        kind: "search",
        action: Na(E, "action"),
        label: Te(E.querySelector(".visually-hidden")) || E.querySelector("input")?.getAttribute("placeholder") || "Search",
        submit: Te(E.querySelector("button")) || "Search"
      }];
    }
    return d.tagName === "A" ? [{ kind: "link", link: p0(d) }] : [];
  });
}
function Q0(f) {
  return f ? [...f.children].flatMap((d) => {
    if (!(d instanceof HTMLElement) || d.tagName !== "LI") return [];
    const E = d.querySelector(":scope > details.site-nav-group");
    if (E) {
      const q = E.querySelector(":scope > a.site-nav-overview");
      return [{
        label: Te(E.querySelector(":scope > summary")),
        href: q?.getAttribute("href") ?? void 0,
        openNew: q?.target === "_blank",
        children: Q0(E.querySelector(":scope > ul"))
      }];
    }
    const o = d.querySelector(":scope > a");
    return o ? [{ label: Te(o), href: o.getAttribute("href") ?? void 0, openNew: o.target === "_blank" }] : [{ label: Te(d.querySelector(":scope > span") ?? d) }];
  }) : [];
}
function G0(f) {
  if (!f) return;
  const d = [...f.querySelectorAll("nav a")].map(p0);
  return {
    label: Na(f.querySelector("nav"), "aria-label") || "Language",
    active: Te(f.querySelector("summary")),
    options: d
  };
}
function X0({ menu: f, className: d }) {
  return /* @__PURE__ */ v.jsxs("details", { className: d ?? "language-menu", children: [
    /* @__PURE__ */ v.jsx("summary", { children: f.active }),
    /* @__PURE__ */ v.jsx("nav", { "aria-label": f.label, children: f.options.map((E) => /* @__PURE__ */ v.jsx(
      "a",
      {
        href: E.href,
        hrefLang: E.hreflang,
        "aria-current": E.current ? "page" : void 0,
        children: E.label
      },
      E.href
    )) })
  ] });
}
function Xr({ item: f }) {
  if (f.kind === "text") return /* @__PURE__ */ v.jsx("span", { children: f.text });
  if (f.kind === "search")
    return /* @__PURE__ */ v.jsxs("form", { className: "header-search", action: f.action, method: "get", role: "search", children: [
      /* @__PURE__ */ v.jsxs("label", { children: [
        /* @__PURE__ */ v.jsx("span", { className: "visually-hidden", children: f.label }),
        /* @__PURE__ */ v.jsx("input", { name: "q", placeholder: f.label })
      ] }),
      /* @__PURE__ */ v.jsx("button", { children: f.submit })
    ] });
  const { link: d } = f;
  return /* @__PURE__ */ v.jsx("a", { href: d.href, className: d.className, target: d.target, rel: d.rel, children: d.label });
}
function V0({ nodes: f }) {
  return /* @__PURE__ */ v.jsx("ul", { children: f.map((d, E) => /* @__PURE__ */ v.jsx("li", { children: d.children && d.children.length > 0 ? /* @__PURE__ */ v.jsxs("details", { className: "site-nav-group", children: [
    /* @__PURE__ */ v.jsx("summary", { children: d.label }),
    d.href ? /* @__PURE__ */ v.jsx(
      "a",
      {
        className: "site-nav-overview",
        href: d.href,
        "aria-label": d.label,
        title: d.label,
        target: d.openNew ? "_blank" : void 0,
        rel: d.openNew ? "noopener noreferrer" : void 0,
        children: /* @__PURE__ */ v.jsx("span", { "aria-hidden": "true", children: "→" })
      }
    ) : null,
    /* @__PURE__ */ v.jsx(V0, { nodes: d.children })
  ] }) : d.href ? /* @__PURE__ */ v.jsx("a", { href: d.href, target: d.openNew ? "_blank" : void 0, rel: d.openNew ? "noopener noreferrer" : void 0, children: d.label }) : /* @__PURE__ */ v.jsx("span", { children: d.label }) }, `${d.label}-${E}`)) });
}
function ug(f) {
  const d = f.matches("header.site-header") ? f : f.querySelector("header.site-header") ?? f, E = d.querySelector(".main-row"), o = E?.querySelector(".site-brand");
  return {
    className: d.className,
    announcement: [...d.querySelectorAll(".announcement-row")].flatMap((q) => Gr(q)),
    utility: [...d.querySelectorAll(".utility-row")].flatMap((q) => Gr(q)),
    brandHref: Na(o, "href"),
    brandHTML: o?.querySelector("strong")?.innerHTML ?? Te(o),
    main: E ? Gr(E) : [],
    language: G0(d.querySelector(".language-menu")),
    navigation: Q0(d.querySelector(".primary-navigation > ul"))
  };
}
function ng({ wrap: f = !0, ...d }) {
  const E = /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    d.announcement.length > 0 ? /* @__PURE__ */ v.jsx("div", { className: "site-header-row announcement-row", children: d.announcement.map((o, q) => /* @__PURE__ */ v.jsx(Xr, { item: o }, `announcement-${q}`)) }) : null,
    d.utility.length > 0 ? /* @__PURE__ */ v.jsx("div", { className: "site-header-row utility-row", children: d.utility.map((o, q) => /* @__PURE__ */ v.jsx(Xr, { item: o }, `utility-${q}`)) }) : null,
    /* @__PURE__ */ v.jsxs("div", { className: "site-header-row main-row", children: [
      /* @__PURE__ */ v.jsx("a", { className: "site-brand", href: d.brandHref, children: /* @__PURE__ */ v.jsx("strong", { dangerouslySetInnerHTML: { __html: d.brandHTML } }) }),
      d.main.map((o, q) => /* @__PURE__ */ v.jsx(Xr, { item: o }, `main-${q}`)),
      d.language ? /* @__PURE__ */ v.jsx(X0, { menu: d.language }) : null
    ] }),
    d.navigation.length > 0 ? /* @__PURE__ */ v.jsx("nav", { className: "primary-navigation", "aria-label": "Primary", children: /* @__PURE__ */ v.jsx(V0, { nodes: d.navigation }) }) : null
  ] });
  return f ? /* @__PURE__ */ v.jsx("header", { className: d.className, children: E }) : E;
}
function $r(f) {
  return f?.textContent?.trim() ?? "";
}
function $c(f, d) {
  return f?.getAttribute(d) ?? "";
}
function Jr(f) {
  return {
    href: $c(f, "href"),
    label: $r(f),
    className: f.className || void 0,
    target: $c(f, "target") || void 0,
    rel: $c(f, "rel") || void 0,
    hreflang: $c(f, "hreflang") || void 0,
    current: f.getAttribute("aria-current") === "page"
  };
}
function cg(f) {
  return f ? [...f.children].flatMap((d) => {
    const E = d.querySelector("a");
    if (E) return [{ kind: "link", link: Jr(E) }];
    const o = d.querySelector("span");
    return [{ kind: "text", text: $r(o ?? d) }];
  }) : [];
}
function j0({ items: f }) {
  return /* @__PURE__ */ v.jsx("ul", { children: f.map((d, E) => /* @__PURE__ */ v.jsx("li", { children: d.kind === "link" ? /* @__PURE__ */ v.jsx("a", { href: d.link.href, target: d.link.target, rel: d.link.rel, children: d.link.label }) : /* @__PURE__ */ v.jsx("span", { children: d.text }) }, `${d.kind}-${E}`)) });
}
function ig(f) {
  const d = f.matches("footer.site-footer") ? f : f.querySelector("footer.site-footer") ?? f, E = d.querySelector(".footer-brand"), o = [...d.querySelectorAll(".footer-section")].map((q) => {
    const P = q.tagName === "DETAILS";
    return {
      heading: $r(P ? q.querySelector("summary") : q.querySelector("h2")),
      collapsible: P,
      items: cg(q.querySelector("ul"))
    };
  });
  return {
    className: d.className,
    brandHTML: E?.innerHTML ?? "",
    sections: o,
    social: [...d.querySelectorAll(".footer-social a") ?? []].map(Jr),
    legal: [...d.querySelectorAll(".footer-legal a") ?? []].map(Jr),
    language: G0(d.querySelector(".footer-language")),
    companyHTML: d.querySelector(".footer-company")?.innerHTML ?? ""
  };
}
function fg({ wrap: f = !0, ...d }) {
  const E = /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    d.brandHTML || d.sections.length > 0 ? /* @__PURE__ */ v.jsxs("div", { className: "footer-grid", children: [
      d.brandHTML ? /* @__PURE__ */ v.jsx("section", { className: "footer-brand", dangerouslySetInnerHTML: { __html: d.brandHTML } }) : null,
      d.sections.map(
        (o, q) => o.collapsible ? /* @__PURE__ */ v.jsxs("details", { className: "footer-section footer-section-collapsible", open: !0, children: [
          /* @__PURE__ */ v.jsx("summary", { children: o.heading }),
          /* @__PURE__ */ v.jsx(j0, { items: o.items })
        ] }, `section-${q}`) : /* @__PURE__ */ v.jsxs("section", { className: "footer-section", children: [
          /* @__PURE__ */ v.jsx("h2", { children: o.heading }),
          /* @__PURE__ */ v.jsx(j0, { items: o.items })
        ] }, `section-${q}`)
      )
    ] }) : null,
    d.social.length > 0 ? /* @__PURE__ */ v.jsx("nav", { className: "footer-social", "aria-label": "Social", children: d.social.map((o) => /* @__PURE__ */ v.jsx("a", { href: o.href, target: o.target ?? "_blank", rel: o.rel ?? "noopener noreferrer", children: o.label }, o.href)) }) : null,
    d.legal.length > 0 ? /* @__PURE__ */ v.jsx("nav", { className: "footer-legal", "aria-label": "Legal", children: d.legal.map((o) => /* @__PURE__ */ v.jsx("a", { href: o.href, children: o.label }, o.href)) }) : null,
    d.language ? /* @__PURE__ */ v.jsx(X0, { menu: d.language, className: "language-menu footer-language" }) : null,
    d.companyHTML ? /* @__PURE__ */ v.jsx("div", { className: "footer-company", dangerouslySetInnerHTML: { __html: d.companyHTML } }) : null
  ] });
  return f ? /* @__PURE__ */ v.jsx("footer", { className: d.className, children: E }) : E;
}
const Fc = document.getElementById("public-header-root") ?? document.querySelector("header.site-header");
if (Fc) {
  const f = ug(Fc), d = Ee.createRoot(Fc), E = Fc.tagName !== "HEADER";
  ((q) => d.render(/* @__PURE__ */ v.jsx(q, { ...f, wrap: E })))(ng);
}
const Wc = document.getElementById("public-footer-root") ?? document.querySelector("footer.site-footer");
if (Wc) {
  const f = ig(Wc), d = Ee.createRoot(Wc), E = Wc.tagName !== "FOOTER";
  ((q) => d.render(/* @__PURE__ */ v.jsx(q, { ...f, wrap: E })))(fg);
}
const gn = document.getElementById("rfq-island");
gn?.dataset.productId && gn.dataset.partNumber && Ee.createRoot(gn).render(
  /* @__PURE__ */ v.jsx($h, { productID: gn.dataset.productId, partNumber: gn.dataset.partNumber })
);
const Vr = document.getElementById("catalog-root") ?? document.querySelector(".catalog-heading")?.closest("main");
if (Vr?.querySelector(".catalog-heading")) {
  const f = Fh(Vr), d = Ee.createRoot(Vr);
  ((o) => d.render(/* @__PURE__ */ v.jsx(o, { ...f })))(Wh);
} else {
  const f = document.getElementById("listing-rfq-island");
  f && Ee.createRoot(f).render(/* @__PURE__ */ v.jsx(Y0, { root: f }));
}
const Ic = document.getElementById("search-root") ?? document.querySelector(".search-page") ?? (document.querySelector("ul.products") && !document.querySelector(".catalog-heading") ? document.querySelector("ul.products")?.closest("main") : null);
if (Ic && !Ic.querySelector(".catalog-heading")) {
  const f = eg(Ic), d = Ee.createRoot(Ic);
  ((o) => d.render(/* @__PURE__ */ v.jsx(o, { ...f })))(ag);
}
const Zr = document.getElementById("receipt-root") ?? document.querySelector(".receipt-page");
if (Zr) {
  const f = Ih(Zr), d = Ee.createRoot(Zr);
  ((o) => d.render(/* @__PURE__ */ v.jsx(o, { ...f })))(kh);
}
const kc = document.getElementById("rfq-form-root") ?? document.querySelector("article.rfq-page");
if (kc) {
  const f = lg(kc), d = Ee.createRoot(kc), E = kc.tagName !== "ARTICLE";
  ((q) => d.render(/* @__PURE__ */ v.jsx(q, { ...f, wrap: E })))(tg);
}
