var Do = { exports: {} }, cn = {};
var cm;
function Th() {
  if (cm) return cn;
  cm = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.fragment");
  function N(m, K, fl) {
    var Dl = null;
    if (fl !== void 0 && (Dl = "" + fl), K.key !== void 0 && (Dl = "" + K.key), "key" in K) {
      fl = {};
      for (var _l in K)
        _l !== "key" && (fl[_l] = K[_l]);
    } else fl = K;
    return K = fl.ref, {
      $$typeof: s,
      type: m,
      key: Dl,
      ref: K !== void 0 ? K : null,
      props: fl
    };
  }
  return cn.Fragment = x, cn.jsx = N, cn.jsxs = N, cn;
}
var im;
function bh() {
  return im || (im = 1, Do.exports = Th()), Do.exports;
}
var z = bh(), qo = { exports: {} }, on = {}, Uo = { exports: {} }, Ro = {};
var om;
function Eh() {
  return om || (om = 1, (function(s) {
    function x(A, Q) {
      var L = A.length;
      A.push(Q);
      l: for (; 0 < L; ) {
        var hl = L - 1 >>> 1, il = A[hl];
        if (0 < K(il, Q))
          A[hl] = Q, A[L] = il, L = hl;
        else break l;
      }
    }
    function N(A) {
      return A.length === 0 ? null : A[0];
    }
    function m(A) {
      if (A.length === 0) return null;
      var Q = A[0], L = A.pop();
      if (L !== Q) {
        A[0] = L;
        l: for (var hl = 0, il = A.length, Rt = il >>> 1; hl < Rt; ) {
          var uu = 2 * (hl + 1) - 1, ku = A[uu], d = uu + 1, _ = A[d];
          if (0 > K(ku, L))
            d < il && 0 > K(_, ku) ? (A[hl] = _, A[d] = L, hl = d) : (A[hl] = ku, A[uu] = L, hl = uu);
          else if (d < il && 0 > K(_, L))
            A[hl] = _, A[d] = L, hl = d;
          else break l;
        }
      }
      return Q;
    }
    function K(A, Q) {
      var L = A.sortIndex - Q.sortIndex;
      return L !== 0 ? L : A.id - Q.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var fl = performance;
      s.unstable_now = function() {
        return fl.now();
      };
    } else {
      var Dl = Date, _l = Dl.now();
      s.unstable_now = function() {
        return Dl.now() - _l;
      };
    }
    var sl = [], P = [], q = 1, T = null, R = 3, Nl = !1, dl = !1, xl = !1, B = !1, p = typeof setTimeout == "function" ? setTimeout : null, cl = typeof clearTimeout == "function" ? clearTimeout : null, Xl = typeof setImmediate < "u" ? setImmediate : null;
    function Lt(A) {
      for (var Q = N(P); Q !== null; ) {
        if (Q.callback === null) m(P);
        else if (Q.startTime <= A)
          m(P), Q.sortIndex = Q.expirationTime, x(sl, Q);
        else break;
        Q = N(P);
      }
    }
    function Gt(A) {
      if (xl = !1, Lt(A), !dl)
        if (N(sl) !== null)
          dl = !0, ct || (ct = !0, it());
        else {
          var Q = N(P);
          Q !== null && Yl(Gt, Q.startTime - A);
        }
    }
    var ct = !1, w = -1, al = 5, Xt = -1;
    function bt() {
      return B ? !0 : !(s.unstable_now() - Xt < al);
    }
    function Et() {
      if (B = !1, ct) {
        var A = s.unstable_now();
        Xt = A;
        var Q = !0;
        try {
          l: {
            dl = !1, xl && (xl = !1, cl(w), w = -1), Nl = !0;
            var L = R;
            try {
              t: {
                for (Lt(A), T = N(sl); T !== null && !(T.expirationTime > A && bt()); ) {
                  var hl = T.callback;
                  if (typeof hl == "function") {
                    T.callback = null, R = T.priorityLevel;
                    var il = hl(
                      T.expirationTime <= A
                    );
                    if (A = s.unstable_now(), typeof il == "function") {
                      T.callback = il, Lt(A), Q = !0;
                      break t;
                    }
                    T === N(sl) && m(sl), Lt(A);
                  } else m(sl);
                  T = N(sl);
                }
                if (T !== null) Q = !0;
                else {
                  var Rt = N(P);
                  Rt !== null && Yl(
                    Gt,
                    Rt.startTime - A
                  ), Q = !1;
                }
              }
              break l;
            } finally {
              T = null, R = L, Nl = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? it() : ct = !1;
        }
      }
    }
    var it;
    if (typeof Xl == "function")
      it = function() {
        Xl(Et);
      };
    else if (typeof MessageChannel < "u") {
      var bu = new MessageChannel(), Iu = bu.port2;
      bu.port1.onmessage = Et, it = function() {
        Iu.postMessage(null);
      };
    } else
      it = function() {
        p(Et, 0);
      };
    function Yl(A, Q) {
      w = p(function() {
        A(s.unstable_now());
      }, Q);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, s.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : al = 0 < A ? Math.floor(1e3 / A) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, s.unstable_next = function(A) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = R;
      }
      var L = R;
      R = Q;
      try {
        return A();
      } finally {
        R = L;
      }
    }, s.unstable_requestPaint = function() {
      B = !0;
    }, s.unstable_runWithPriority = function(A, Q) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var L = R;
      R = A;
      try {
        return Q();
      } finally {
        R = L;
      }
    }, s.unstable_scheduleCallback = function(A, Q, L) {
      var hl = s.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? hl + L : hl) : L = hl, A) {
        case 1:
          var il = -1;
          break;
        case 2:
          il = 250;
          break;
        case 5:
          il = 1073741823;
          break;
        case 4:
          il = 1e4;
          break;
        default:
          il = 5e3;
      }
      return il = L + il, A = {
        id: q++,
        callback: Q,
        priorityLevel: A,
        startTime: L,
        expirationTime: il,
        sortIndex: -1
      }, L > hl ? (A.sortIndex = L, x(P, A), N(sl) === null && A === N(P) && (xl ? (cl(w), w = -1) : xl = !0, Yl(Gt, L - hl))) : (A.sortIndex = il, x(sl, A), dl || Nl || (dl = !0, ct || (ct = !0, it()))), A;
    }, s.unstable_shouldYield = bt, s.unstable_wrapCallback = function(A) {
      var Q = R;
      return function() {
        var L = R;
        R = Q;
        try {
          return A.apply(this, arguments);
        } finally {
          R = L;
        }
      };
    };
  })(Ro)), Ro;
}
var sm;
function zh() {
  return sm || (sm = 1, Uo.exports = Eh()), Uo.exports;
}
var Ho = { exports: {} }, X = {};
var dm;
function _h() {
  if (dm) return X;
  dm = 1;
  var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.fragment"), m = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), fl = /* @__PURE__ */ Symbol.for("react.consumer"), Dl = /* @__PURE__ */ Symbol.for("react.context"), _l = /* @__PURE__ */ Symbol.for("react.forward_ref"), sl = /* @__PURE__ */ Symbol.for("react.suspense"), P = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), T = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), Nl = Symbol.iterator;
  function dl(d) {
    return d === null || typeof d != "object" ? null : (d = Nl && d[Nl] || d["@@iterator"], typeof d == "function" ? d : null);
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
  }, B = Object.assign, p = {};
  function cl(d, _, C) {
    this.props = d, this.context = _, this.refs = p, this.updater = C || xl;
  }
  cl.prototype.isReactComponent = {}, cl.prototype.setState = function(d, _) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, _, "setState");
  }, cl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function Xl() {
  }
  Xl.prototype = cl.prototype;
  function Lt(d, _, C) {
    this.props = d, this.context = _, this.refs = p, this.updater = C || xl;
  }
  var Gt = Lt.prototype = new Xl();
  Gt.constructor = Lt, B(Gt, cl.prototype), Gt.isPureReactComponent = !0;
  var ct = Array.isArray;
  function w() {
  }
  var al = { H: null, A: null, T: null, S: null }, Xt = Object.prototype.hasOwnProperty;
  function bt(d, _, C) {
    var j = C.ref;
    return {
      $$typeof: s,
      type: d,
      key: _,
      ref: j !== void 0 ? j : null,
      props: C
    };
  }
  function Et(d, _) {
    return bt(d.type, _, d.props);
  }
  function it(d) {
    return typeof d == "object" && d !== null && d.$$typeof === s;
  }
  function bu(d) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(C) {
      return _[C];
    });
  }
  var Iu = /\/+/g;
  function Yl(d, _) {
    return typeof d == "object" && d !== null && d.key != null ? bu("" + d.key) : _.toString(36);
  }
  function A(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(w, w) : (d.status = "pending", d.then(
          function(_) {
            d.status === "pending" && (d.status = "fulfilled", d.value = _);
          },
          function(_) {
            d.status === "pending" && (d.status = "rejected", d.reason = _);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function Q(d, _, C, j, ll) {
    var tl = typeof d;
    (tl === "undefined" || tl === "boolean") && (d = null);
    var el = !1;
    if (d === null) el = !0;
    else
      switch (tl) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case s:
            case x:
              el = !0;
              break;
            case q:
              return el = d._init, Q(
                el(d._payload),
                _,
                C,
                j,
                ll
              );
          }
      }
    if (el)
      return ll = ll(d), el = j === "" ? "." + Yl(d, 0) : j, ct(ll) ? (C = "", el != null && (C = el.replace(Iu, "$&/") + "/"), Q(ll, _, C, "", function(au) {
        return au;
      })) : ll != null && (it(ll) && (ll = Et(
        ll,
        C + (ll.key == null || d && d.key === ll.key ? "" : ("" + ll.key).replace(
          Iu,
          "$&/"
        ) + "/") + el
      )), _.push(ll)), 1;
    el = 0;
    var U = j === "" ? "." : j + ":";
    if (ct(d))
      for (var G = 0; G < d.length; G++)
        j = d[G], tl = U + Yl(j, G), el += Q(
          j,
          _,
          C,
          tl,
          ll
        );
    else if (G = dl(d), typeof G == "function")
      for (d = G.call(d), G = 0; !(j = d.next()).done; )
        j = j.value, tl = U + Yl(j, G++), el += Q(
          j,
          _,
          C,
          tl,
          ll
        );
    else if (tl === "object") {
      if (typeof d.then == "function")
        return Q(
          A(d),
          _,
          C,
          j,
          ll
        );
      throw _ = String(d), Error(
        "Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function L(d, _, C) {
    if (d == null) return d;
    var j = [], ll = 0;
    return Q(d, j, "", "", function(tl) {
      return _.call(C, tl, ll++);
    }), j;
  }
  function hl(d) {
    if (d._status === -1) {
      var _ = d._result, C = _();
      C.then(
        function(j) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = j, C.status === void 0 && (C.status = "fulfilled", C.value = j));
        },
        function(j) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = j, C.status === void 0 && (C.status = "rejected", C.reason = j));
        }
      ), d._status === -1 && (d._status = 0, d._result = C);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var il = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var _ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(_)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function Rt(d) {
    var _ = al.T, C = {};
    C.types = _ !== null ? _.types : null, al.T = C;
    try {
      var j = d(), ll = al.S;
      ll !== null && ll(C, j), typeof j == "object" && j !== null && typeof j.then == "function" && j.then(w, il);
    } catch (tl) {
      il(tl);
    } finally {
      _ !== null && C.types !== null && (_.types = C.types), al.T = _;
    }
  }
  function uu(d) {
    var _ = al.T;
    if (_ !== null) {
      var C = _.types;
      C === null ? _.types = [d] : C.indexOf(d) === -1 && C.push(d);
    } else Rt(uu.bind(null, d));
  }
  var ku = {
    map: L,
    forEach: function(d, _, C) {
      L(
        d,
        function() {
          _.apply(this, arguments);
        },
        C
      );
    },
    count: function(d) {
      var _ = 0;
      return L(d, function() {
        _++;
      }), _;
    },
    toArray: function(d) {
      return L(d, function(_) {
        return _;
      }) || [];
    },
    only: function(d) {
      if (!it(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return X.Activity = T, X.Children = ku, X.Component = cl, X.Fragment = N, X.Profiler = K, X.PureComponent = Lt, X.StrictMode = m, X.Suspense = sl, X.ViewTransition = R, X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = al, X.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return al.H.useMemoCache(d);
    }
  }, X.addTransitionType = uu, X.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, X.cacheSignal = function() {
    return null;
  }, X.cloneElement = function(d, _, C) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var j = B({}, d.props), ll = d.key;
    if (_ != null)
      for (tl in _.key !== void 0 && (ll = "" + _.key), _)
        !Xt.call(_, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && _.ref === void 0 || (j[tl] = _[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) j.children = C;
    else if (1 < tl) {
      for (var el = Array(tl), U = 0; U < tl; U++)
        el[U] = arguments[U + 2];
      j.children = el;
    }
    return bt(d.type, ll, j);
  }, X.createContext = function(d) {
    return d = {
      $$typeof: Dl,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: fl,
      _context: d
    }, d;
  }, X.createElement = function(d, _, C) {
    var j, ll = {}, tl = null;
    if (_ != null)
      for (j in _.key !== void 0 && (tl = "" + _.key), _)
        Xt.call(_, j) && j !== "key" && j !== "__self" && j !== "__source" && (ll[j] = _[j]);
    var el = arguments.length - 2;
    if (el === 1) ll.children = C;
    else if (1 < el) {
      for (var U = Array(el), G = 0; G < el; G++)
        U[G] = arguments[G + 2];
      ll.children = U;
    }
    if (d && d.defaultProps)
      for (j in el = d.defaultProps, el)
        ll[j] === void 0 && (ll[j] = el[j]);
    return bt(d, tl, ll);
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(d) {
    return { $$typeof: _l, render: d };
  }, X.isValidElement = it, X.lazy = function(d) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: d },
      _init: hl
    };
  }, X.memo = function(d, _) {
    return {
      $$typeof: P,
      type: d,
      compare: _ === void 0 ? null : _
    };
  }, X.startTransition = Rt, X.unstable_useCacheRefresh = function() {
    return al.H.useCacheRefresh();
  }, X.use = function(d) {
    return al.H.use(d);
  }, X.useActionState = function(d, _, C) {
    return al.H.useActionState(d, _, C);
  }, X.useCallback = function(d, _) {
    return al.H.useCallback(d, _);
  }, X.useContext = function(d) {
    return al.H.useContext(d);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(d, _) {
    return al.H.useDeferredValue(d, _);
  }, X.useEffect = function(d, _) {
    return al.H.useEffect(d, _);
  }, X.useEffectEvent = function(d) {
    return al.H.useEffectEvent(d);
  }, X.useId = function() {
    return al.H.useId();
  }, X.useImperativeHandle = function(d, _, C) {
    return al.H.useImperativeHandle(d, _, C);
  }, X.useInsertionEffect = function(d, _) {
    return al.H.useInsertionEffect(d, _);
  }, X.useLayoutEffect = function(d, _) {
    return al.H.useLayoutEffect(d, _);
  }, X.useMemo = function(d, _) {
    return al.H.useMemo(d, _);
  }, X.useOptimistic = function(d, _) {
    return al.H.useOptimistic(d, _);
  }, X.useReducer = function(d, _, C) {
    return al.H.useReducer(d, _, C);
  }, X.useRef = function(d) {
    return al.H.useRef(d);
  }, X.useState = function(d) {
    return al.H.useState(d);
  }, X.useSyncExternalStore = function(d, _, C) {
    return al.H.useSyncExternalStore(
      d,
      _,
      C
    );
  }, X.useTransition = function() {
    return al.H.useTransition();
  }, X.version = "19.3.0", X;
}
var vm;
function Yo() {
  return vm || (vm = 1, Ho.exports = _h()), Ho.exports;
}
var Co = { exports: {} }, $l = {};
var mm;
function Oh() {
  if (mm) return $l;
  mm = 1;
  var s = Yo();
  function x(q) {
    var T = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      T += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        T += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + q + "; visit " + T + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N() {
  }
  var m = {
    d: {
      f: N,
      r: function() {
        throw Error(x(522));
      },
      D: N,
      C: N,
      L: N,
      m: N,
      X: N,
      S: N,
      M: N
    },
    p: 0,
    findDOMNode: null
  }, K = /* @__PURE__ */ Symbol.for("react.portal"), fl = /* @__PURE__ */ Symbol.for("react.recoverable"), Dl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function _l(q, T, R) {
    var Nl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: K,
      key: Nl == null ? null : Nl === Dl ? Dl : "" + Nl,
      children: q,
      containerInfo: T,
      implementation: R
    };
  }
  var sl = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function P(q, T) {
    if (q === "font") return "";
    if (typeof T == "string")
      return T === "use-credentials" ? T : "";
  }
  return $l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = m, $l.browser = function(q) {
    return { $$typeof: fl, _reason: q };
  }, $l.createPortal = function(q, T) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!T || T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11)
      throw Error(x(299));
    return _l(q, T, null, R);
  }, $l.flushSync = function(q) {
    var T = sl.T, R = m.p;
    try {
      if (sl.T = null, m.p = 2, q) return q();
    } finally {
      sl.T = T, m.p = R, m.d.f();
    }
  }, $l.preconnect = function(q, T) {
    typeof q == "string" && (T ? (T = T.crossOrigin, T = typeof T == "string" ? T === "use-credentials" ? T : "" : void 0) : T = null, m.d.C(q, T));
  }, $l.prefetchDNS = function(q) {
    typeof q == "string" && m.d.D(q);
  }, $l.preinit = function(q, T) {
    if (typeof q == "string" && T && typeof T.as == "string") {
      var R = T.as, Nl = P(R, T.crossOrigin), dl = typeof T.integrity == "string" ? T.integrity : void 0, xl = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
      R === "style" ? m.d.S(
        q,
        typeof T.precedence == "string" ? T.precedence : void 0,
        {
          crossOrigin: Nl,
          integrity: dl,
          fetchPriority: xl
        }
      ) : R === "script" && m.d.X(q, {
        crossOrigin: Nl,
        integrity: dl,
        fetchPriority: xl,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0
      });
    }
  }, $l.preinitModule = function(q, T) {
    if (typeof q == "string")
      if (typeof T == "object" && T !== null) {
        if (T.as == null || T.as === "script") {
          var R = P(
            T.as,
            T.crossOrigin
          );
          m.d.M(q, {
            crossOrigin: R,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
          });
        }
      } else T == null && m.d.M(q);
  }, $l.preload = function(q, T) {
    if (typeof q == "string" && typeof T == "object" && T !== null && typeof T.as == "string") {
      var R = T.as, Nl = P(R, T.crossOrigin);
      m.d.L(q, R, {
        crossOrigin: Nl,
        integrity: typeof T.integrity == "string" ? T.integrity : void 0,
        nonce: typeof T.nonce == "string" ? T.nonce : void 0,
        type: typeof T.type == "string" ? T.type : void 0,
        fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
        referrerPolicy: typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
        imageSrcSet: typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
        imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
        media: typeof T.media == "string" ? T.media : void 0
      });
    }
  }, $l.preloadModule = function(q, T) {
    if (typeof q == "string")
      if (T) {
        var R = P(T.as, T.crossOrigin);
        m.d.m(q, {
          as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
          crossOrigin: R,
          integrity: typeof T.integrity == "string" ? T.integrity : void 0,
          nonce: typeof T.nonce == "string" ? T.nonce : void 0,
          fetchPriority: typeof T.fetchPriority == "string" ? T.fetchPriority : void 0
        });
      } else m.d.m(q);
  }, $l.requestFormReset = function(q) {
    m.d.r(q);
  }, $l.unstable_batchedUpdates = function(q, T) {
    return q(T);
  }, $l.useFormState = function(q, T, R) {
    return sl.H.useFormState(q, T, R);
  }, $l.useFormStatus = function() {
    return sl.H.useHostTransitionStatus();
  }, $l.version = "19.3.0", $l;
}
var rm;
function Sm() {
  if (rm) return Co.exports;
  rm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (x) {
        console.error(x);
      }
  }
  return s(), Co.exports = Oh(), Co.exports;
}
var ym;
function Nh() {
  if (ym) return on;
  ym = 1;
  var s = zh(), x = Yo(), N = Sm();
  function m(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function K(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function fl(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Dl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _l(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function sl(l) {
    if (fl(l) !== l)
      throw Error(m(188));
  }
  function P(l) {
    var t = l.alternate;
    if (!t) {
      if (t = fl(l), t === null) throw Error(m(188));
      return t !== l ? null : l;
    }
    for (var u = l, a = t; ; ) {
      var e = u.return;
      if (e === null) break;
      var n = e.alternate;
      if (n === null) {
        if (a = e.return, a !== null) {
          u = a;
          continue;
        }
        break;
      }
      if (e.child === n.child) {
        for (n = e.child; n; ) {
          if (n === u) return sl(e), l;
          if (n === a) return sl(e), t;
          n = n.sibling;
        }
        throw Error(m(188));
      }
      if (u.return !== a.return) u = e, a = n;
      else {
        for (var f = !1, c = e.child; c; ) {
          if (c === u) {
            f = !0, u = e, a = n;
            break;
          }
          if (c === a) {
            f = !0, a = e, u = n;
            break;
          }
          c = c.sibling;
        }
        if (!f) {
          for (c = n.child; c; ) {
            if (c === u) {
              f = !0, u = n, a = e;
              break;
            }
            if (c === a) {
              f = !0, a = n, u = e;
              break;
            }
            c = c.sibling;
          }
          if (!f) throw Error(m(189));
        }
      }
      if (u.alternate !== a) throw Error(m(190));
    }
    if (u.tag !== 3) throw Error(m(188));
    return u.stateNode.current === u ? l : t;
  }
  function q(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = q(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function T(l, t, u, a, e, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && T(
        l.child,
        t,
        u,
        a,
        e,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Nl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function dl(l) {
    var t = [null, null], u = R(l);
    return u === null || xl(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function xl(l, t, u, a) {
    for (; u !== null; ) {
      if (u === t) a.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (a.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && xl(
        l,
        t,
        u.child,
        a
      ))
        return !0;
      u = u.sibling;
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
        throw Error(m(559));
    }
  }
  var p = null, cl = null;
  function Xl(l, t, u) {
    return l === u ? !0 : l === t ? (p = l, !0) : !1;
  }
  function Lt(l, t, u) {
    return l === u ? (cl = l, !1) : l === t ? (cl !== null && (p = l), !0) : !1;
  }
  function Gt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function ct(l, t, u) {
    for (var a = 0, e = l; e; e = u(e)) a++;
    e = 0;
    for (var n = t; n; n = u(n)) e++;
    for (; 0 < a - e; ) l = u(l), a--;
    for (; 0 < e - a; ) t = u(t), e--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var w = Object.assign, al = /* @__PURE__ */ Symbol.for("react.element"), Xt = /* @__PURE__ */ Symbol.for("react.transitional.element"), bt = /* @__PURE__ */ Symbol.for("react.portal"), Et = /* @__PURE__ */ Symbol.for("react.fragment"), it = /* @__PURE__ */ Symbol.for("react.strict_mode"), bu = /* @__PURE__ */ Symbol.for("react.profiler"), Iu = /* @__PURE__ */ Symbol.for("react.consumer"), Yl = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), Q = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.suspense_list"), hl = /* @__PURE__ */ Symbol.for("react.memo"), il = /* @__PURE__ */ Symbol.for("react.lazy"), Rt = /* @__PURE__ */ Symbol.for("react.activity"), uu = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ku = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function j(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ll = /* @__PURE__ */ Symbol.for("react.client.reference");
  function tl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ll ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Et:
        return "Fragment";
      case bu:
        return "Profiler";
      case it:
        return "StrictMode";
      case Q:
        return "Suspense";
      case L:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case bt:
          return "Portal";
        case Yl:
          return l.displayName || "Context";
        case Iu:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case hl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case il:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var el = Array.isArray, U = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, G = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, au = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Jf = [], za = -1;
  function pt(l) {
    return { current: l };
  }
  function pl(l) {
    0 > za || (l.current = Jf[za], Jf[za] = null, za--);
  }
  function Sl(l, t) {
    za++, Jf[za] = l.current, l.current = t;
  }
  var Vt = pt(null), me = pt(null), Eu = pt(null), rn = pt(null);
  function yn(l, t) {
    switch (Sl(Eu, t), Sl(me, l), Sl(Vt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? hv(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = hv(t), l = gv(t, l);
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
    pl(Vt), Sl(Vt, l);
  }
  function _a() {
    pl(Vt), pl(me), pl(Eu);
  }
  function wf(l) {
    var t = l.memoizedState;
    t !== null && (se._currentValue = t.memoizedState, Sl(rn, l)), t = Vt.current;
    var u = gv(t, l.type);
    t !== u && (Sl(me, l), Sl(Vt, u));
  }
  function hn(l) {
    me.current === l && (pl(Vt), pl(me)), rn.current === l && (pl(rn), se._currentValue = au);
  }
  var Ff, Bo;
  function zu(l) {
    if (Ff === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Ff = t && t[1] || "", Bo = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ff + l + Bo;
  }
  var $f = !1;
  function Wf(l, t) {
    if (!l || $f) return "";
    $f = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (O) {
                  var v = O;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (O) {
                  v = O;
                }
                E = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                v = O;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (O) {
            if (O && v && typeof O.stack == "string")
              return [O.stack, v.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var e = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      e && e.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), f = n[0], c = n[1];
      if (f && c) {
        var i = f.split(`
`), y = c.split(`
`);
        for (e = a = 0; a < i.length && !i[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; e < y.length && !y[e].includes(
          "DetermineComponentFrameRoot"
        ); )
          e++;
        if (a === i.length || e === y.length)
          for (a = i.length - 1, e = y.length - 1; 1 <= a && 0 <= e && i[a] !== y[e]; )
            e--;
        for (; 1 <= a && 0 <= e; a--, e--)
          if (i[a] !== y[e]) {
            if (a !== 1 || e !== 1)
              do
                if (a--, e--, 0 > e || i[a] !== y[e]) {
                  var S = `
` + i[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= e);
            break;
          }
      }
    } finally {
      $f = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? zu(u) : "";
  }
  function _m(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return zu(l.type);
      case 16:
        return zu("Lazy");
      case 13:
        return l.child !== t && t !== null ? zu("Suspense Fallback") : zu("Suspense");
      case 19:
        return zu("SuspenseList");
      case 0:
      case 15:
        return Wf(l.type, !1);
      case 11:
        return Wf(l.type.render, !1);
      case 1:
        return Wf(l.type, !0);
      case 31:
        return zu("Activity");
      case 30:
        return zu("ViewTransition");
      default:
        return "";
    }
  }
  function Qo(l) {
    try {
      var t = "", u = null;
      do
        t += _m(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var If = Object.prototype.hasOwnProperty, kf = s.unstable_scheduleCallback, Pf = s.unstable_cancelCallback, Om = s.unstable_shouldYield, Nm = s.unstable_requestPaint, ot = s.unstable_now, Am = s.unstable_getCurrentPriorityLevel, Lo = s.unstable_ImmediatePriority, Go = s.unstable_UserBlockingPriority, gn = s.unstable_NormalPriority, Mm = s.unstable_LowPriority, Xo = s.unstable_IdlePriority, Dm = s.log, qm = s.unstable_setDisableYieldValue, re = null, st = null;
  function _u(l) {
    if (typeof Dm == "function" && qm(l), st && typeof st.setStrictMode == "function")
      try {
        st.setStrictMode(re, l);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : Hm, Um = Math.log, Rm = Math.LN2;
  function Hm(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Um(l) / Rm | 0) | 0;
  }
  var Sn = 256, Tn = 262144, bn = 4194304;
  function Pu(l) {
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
  function En(l, t, u) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var e = 0, n = l.suspendedLanes, f = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? e = Pu(a) : (f &= c, f !== 0 ? e = Pu(f) : u || (u = c & ~l, u !== 0 && (e = Pu(u))))) : (c = a & ~n, c !== 0 ? e = Pu(c) : f !== 0 ? e = Pu(f) : u || (u = a & ~l, u !== 0 && (e = Pu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e;
  }
  function ye(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function po(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var a = 31 - dt(u), e = 1 << a;
        t |= l[a], u &= ~e;
      }
    return t;
  }
  function Cm(l, t) {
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
  function Vo() {
    var l = bn;
    return bn <<= 1, (bn & 62914560) === 0 && (bn = 4194304), l;
  }
  function lc(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function he(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function jm(l, t, u, a, e, n) {
    var f = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var c = l.entanglements, i = l.expirationTimes, y = l.hiddenUpdates;
    for (u = f & ~u; 0 < u; ) {
      var S = 31 - dt(u), E = 1 << S;
      c[S] = 0, i[S] = -1;
      var v = y[S];
      if (v !== null)
        for (y[S] = null, S = 0; S < v.length; S++) {
          var g = v[S];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~E;
    }
    a !== 0 && Zo(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t));
  }
  function Zo(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930;
  }
  function Ko(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var a = 31 - dt(u), e = 1 << a;
      e & t | l[a] & t && (l[a] |= t), u &= ~e;
    }
  }
  function Jo(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : tc(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function tc(l) {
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
  function uc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function wo() {
    var l = G.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : lm(l.type));
  }
  function Fo(l, t) {
    var u = G.p;
    try {
      return G.p = l, t();
    } finally {
      G.p = u;
    }
  }
  var eu = Math.random().toString(36).slice(2), Vl = "__reactFiber$" + eu, tt = "__reactProps$" + eu, Oa = "__reactContainer$" + eu, $o = "__reactEvents$" + eu, xm = "__reactListeners$" + eu, Ym = "__reactHandles$" + eu, Wo = "__reactResources$" + eu, ge = "__reactMarker$" + eu, zn = "__reactLoad$" + eu;
  function _n(l) {
    delete l[Vl], delete l[tt], delete l[xm], delete l[Ym];
  }
  function la(l) {
    var t;
    if (t = l[Vl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[Oa] || u[Vl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = jv(l); l !== null; ) {
            if (u = l[Vl]) return u;
            l = jv(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Na(l) {
    if (l = l[Vl] || l[Oa]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Se(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(m(33));
  }
  function Aa(l) {
    var t = l[Wo];
    return t || (t = l[Wo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Bl(l) {
    l[ge] = !0;
  }
  function Io(l) {
    l[zn] = void 0;
  }
  var ko = /* @__PURE__ */ new Set(), Po = {};
  function ta(l, t) {
    Ma(l, t), Ma(l + "Capture", t);
  }
  function Ma(l, t) {
    for (Po[l] = t, l = 0; l < t.length; l++)
      ko.add(t[l]);
  }
  var Bm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ls = {}, ts = {};
  function Qm(l) {
    return If.call(ts, l) ? !0 : If.call(ls, l) ? !1 : Bm.test(l) ? ts[l] = !0 : (ls[l] = !0, !1);
  }
  var ul = !1;
  function us() {
    var l = ul;
    return ul = !1, l;
  }
  function On(l, t, u) {
    if (Qm(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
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
        l.setAttribute(t, u);
      }
  }
  function Nn(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function nu(l, t, u, a) {
    if (a === null) l.removeAttribute(u);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, a);
    }
  }
  function vt(l) {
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
  function as(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Lm(l, t, u) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var e = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return e.call(this);
        },
        set: function(f) {
          u = "" + f, n.call(this, f);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(f) {
          u = "" + f;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function ac(l) {
    if (!l._valueTracker) {
      var t = as(l) ? "checked" : "value";
      l._valueTracker = Lm(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function es(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), a = "";
    return l && (a = as(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Gm = /[\n"\\]/g;
  function zt(l) {
    return l.replace(
      Gm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ec(l, t, u, a, e, n, f, c) {
    l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + vt(t)) : l.value !== "" + vt(t) && (l.value = "" + vt(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? nc(l, vt(l.value)) : nc(l, vt(t)) : u != null ? nc(l, vt(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + vt(c) : l.removeAttribute("name");
  }
  function ns(l, t, u, a, e, n, f, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ac(l);
        return;
      }
      u = u != null ? "" + vt(u) : "", t = t != null ? "" + vt(t) : u, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), ac(l);
  }
  function nc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Da(l, t, u, a) {
    if (l = l.options, t) {
      t = {};
      for (var e = 0; e < u.length; e++)
        t["$" + u[e]] = !0;
      for (u = 0; u < l.length; u++)
        e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + vt(u), t = null, e = 0; e < l.length; e++) {
        if (l[e].value === u) {
          l[e].selected = !0, a && (l[e].defaultSelected = !0);
          return;
        }
        t !== null || l[e].disabled || (t = l[e]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function fs(l, t, u) {
    if (t != null && (t = "" + vt(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + vt(u) : "";
  }
  function cs(l, t, u, a) {
    if (t == null) {
      if (a != null) {
        if (u != null) throw Error(m(92));
        if (el(a)) {
          if (1 < a.length) throw Error(m(93));
          a = a[0];
        }
        u = a;
      }
      u == null && (u = ""), t = u;
    }
    u = vt(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), ac(l);
  }
  function qa(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Xm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function is(l, t, u) {
    var a = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Xm.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function os(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(m(62));
    if (l = l.style, u != null) {
      for (var a in u)
        !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", ul = !0);
      for (var e in t)
        a = t[e], t.hasOwnProperty(e) && u[e] !== a && (is(l, e, a), ul = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && is(l, n, t[n]);
  }
  function fc(l) {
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
  var pm = /* @__PURE__ */ new Map([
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
  ]), Vm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function An(l) {
    return Vm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Zt() {
  }
  var cc = null;
  function ic(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ua = null, Ra = null;
  function ss(l) {
    var t = Na(l);
    if (t && (l = t.stateNode)) {
      var u = l[tt] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ec(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + zt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var a = u[t];
              if (a !== l && a.form === l.form) {
                var e = a[tt] || null;
                if (!e) throw Error(m(90));
                ec(
                  a,
                  e.value,
                  e.defaultValue,
                  e.defaultValue,
                  e.checked,
                  e.defaultChecked,
                  e.type,
                  e.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              a = u[t], a.form === l.form && es(a);
          }
          break l;
        case "textarea":
          fs(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Da(l, !!u.multiple, t, !1);
      }
    }
  }
  var oc = !1;
  function ds(l, t, u) {
    if (oc) return l(t, u);
    oc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (oc = !1, (Ua !== null || Ra !== null) && (Mf(), Ua && (t = Ua, l = Ra, Ra = Ua = null, ss(t), l)))
        for (t = 0; t < l.length; t++) ss(l[t]);
    }
  }
  function Te(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var a = u[tt] || null;
    if (a === null) return null;
    u = a[t];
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
    if (u && typeof u != "function")
      throw Error(
        m(231, t, typeof u)
      );
    return u;
  }
  var fu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), sc = !1;
  if (fu)
    try {
      var be = {};
      Object.defineProperty(be, "passive", {
        get: function() {
          sc = !0;
        }
      }), window.addEventListener("test", be, be), window.removeEventListener("test", be, be);
    } catch {
      sc = !1;
    }
  var Ou = null, dc = null, Mn = null;
  function vs() {
    if (Mn) return Mn;
    var l, t = dc, u = t.length, a, e = "value" in Ou ? Ou.value : Ou.textContent, n = e.length;
    for (l = 0; l < u && t[l] === e[l]; l++) ;
    var f = u - l;
    for (a = 1; a <= f && t[u - a] === e[n - a]; a++) ;
    return Mn = e.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Dn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function qn() {
    return !0;
  }
  function ms() {
    return !1;
  }
  function Il(l) {
    function t(u, a, e, n, f) {
      this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (u = l[c], this[c] = u ? u(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? qn : ms, this.isPropagationStopped = ms, this;
    }
    return w(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = qn);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = qn);
      },
      persist: function() {
      },
      isPersistent: qn
    }), t;
  }
  var Nu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Un = Il(Nu), Ee = w({}, Nu, { view: 0, detail: 0 }), Zm = Il(Ee), vc, mc, ze, Rn = w({}, Ee, {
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
    getModifierState: yc,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== ze && (ze && l.type === "mousemove" ? (vc = l.screenX - ze.screenX, mc = l.screenY - ze.screenY) : mc = vc = 0, ze = l), vc);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : mc;
    }
  }), rs = Il(Rn), Km = w({}, Rn, { dataTransfer: 0 }), Jm = Il(Km), wm = w({}, Ee, { relatedTarget: 0 }), rc = Il(wm), Fm = w({}, Nu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $m = Il(Fm), Wm = w({}, Nu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Im = Il(Wm), km = w({}, Nu, { data: 0 }), ys = Il(km), Pm = {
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
  }, lr = {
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
  }, tr = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ur(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = tr[l]) ? !!t[l] : !1;
  }
  function yc() {
    return ur;
  }
  var ar = w({}, Ee, {
    key: function(l) {
      if (l.key) {
        var t = Pm[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Dn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? lr[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: yc,
    charCode: function(l) {
      return l.type === "keypress" ? Dn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Dn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), er = Il(ar), nr = w({}, Rn, {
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
  }), hs = Il(nr), fr = w({}, Nu, { submitter: 0 }), cr = Il(fr), ir = w({}, Ee, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: yc
  }), or = Il(ir), sr = w({}, Nu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), dr = Il(sr), vr = w({}, Rn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), mr = Il(vr), rr = w({}, Nu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), yr = Il(rr), hr = [9, 13, 27, 32], hc = fu && "CompositionEvent" in window, _e = null;
  fu && "documentMode" in document && (_e = document.documentMode);
  var gr = fu && "TextEvent" in window && !_e, gs = fu && (!hc || _e && 8 < _e && 11 >= _e), Ss = " ", Ts = !1;
  function bs(l, t) {
    switch (l) {
      case "keyup":
        return hr.indexOf(t.keyCode) !== -1;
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
  function Es(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ha = !1;
  function Sr(l, t) {
    switch (l) {
      case "compositionend":
        return Es(t);
      case "keypress":
        return t.which !== 32 ? null : (Ts = !0, Ss);
      case "textInput":
        return l = t.data, l === Ss && Ts ? null : l;
      default:
        return null;
    }
  }
  function Tr(l, t) {
    if (Ha)
      return l === "compositionend" || !hc && bs(l, t) ? (l = vs(), Mn = dc = Ou = null, Ha = !1, l) : null;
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
        return gs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var br = {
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
  function zs(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!br[l.type] : t === "textarea";
  }
  function _s(l, t, u, a) {
    Ua ? Ra ? Ra.push(a) : Ra = [a] : Ua = a, t = Cf(t, "onChange"), 0 < t.length && (u = new Un(
      "onChange",
      "change",
      null,
      u,
      a
    ), l.push({ event: u, listeners: t }));
  }
  var Oe = null, Ne = null;
  function Er(l) {
    sv(l, 0);
  }
  function Hn(l) {
    var t = Se(l);
    if (es(t)) return l;
  }
  function Os(l, t) {
    if (l === "change") return t;
  }
  var Ns = !1;
  if (fu) {
    var gc;
    if (fu) {
      var Sc = "oninput" in document;
      if (!Sc) {
        var As = document.createElement("div");
        As.setAttribute("oninput", "return;"), Sc = typeof As.oninput == "function";
      }
      gc = Sc;
    } else gc = !1;
    Ns = gc && (!document.documentMode || 9 < document.documentMode);
  }
  function Ms() {
    Oe && (Oe.detachEvent("onpropertychange", Ds), Ne = Oe = null);
  }
  function Ds(l) {
    if (l.propertyName === "value" && Hn(Ne)) {
      var t = [];
      _s(
        t,
        Ne,
        l,
        ic(l)
      ), ds(Er, t);
    }
  }
  function zr(l, t, u) {
    l === "focusin" ? (Ms(), Oe = t, Ne = u, Oe.attachEvent("onpropertychange", Ds)) : l === "focusout" && Ms();
  }
  function _r(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Hn(Ne);
  }
  function Or(l, t) {
    if (l === "click") return Hn(t);
  }
  function Nr(l, t) {
    if (l === "input" || l === "change")
      return Hn(t);
  }
  function Ar(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var mt = typeof Object.is == "function" ? Object.is : Ar;
  function Ae(l, t) {
    if (mt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), a = Object.keys(t);
    if (u.length !== a.length) return !1;
    for (a = 0; a < u.length; a++) {
      var e = u[a];
      if (!If.call(t, e) || !mt(l[e], t[e]))
        return !1;
    }
    return !0;
  }
  function Tc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function qs(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Us(l, t) {
    var u = qs(l);
    l = 0;
    for (var a; u; ) {
      if (u.nodeType === 3) {
        if (a = l + u.textContent.length, l <= t && a >= t)
          return { node: u, offset: t - l };
        l = a;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = qs(u);
    }
  }
  function Rs(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Rs(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Hs(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Tc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = Tc(l.document);
    }
    return t;
  }
  function bc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Mr = fu && "documentMode" in document && 11 >= document.documentMode, Ca = null, Ec = null, Me = null, zc = !1;
  function Cs(l, t, u) {
    var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    zc || Ca == null || Ca !== Tc(a) || (a = Ca, "selectionStart" in a && bc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Me && Ae(Me, a) || (Me = a, a = Cf(Ec, "onSelect"), 0 < a.length && (t = new Un(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: a }), t.target = Ca)));
  }
  function ua(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var ja = {
    animationend: ua("Animation", "AnimationEnd"),
    animationiteration: ua("Animation", "AnimationIteration"),
    animationstart: ua("Animation", "AnimationStart"),
    transitionrun: ua("Transition", "TransitionRun"),
    transitionstart: ua("Transition", "TransitionStart"),
    transitioncancel: ua("Transition", "TransitionCancel"),
    transitionend: ua("Transition", "TransitionEnd")
  }, _c = {}, js = {};
  fu && (js = document.createElement("div").style, "AnimationEvent" in window || (delete ja.animationend.animation, delete ja.animationiteration.animation, delete ja.animationstart.animation), "TransitionEvent" in window || delete ja.transitionend.transition);
  function aa(l) {
    if (_c[l]) return _c[l];
    if (!ja[l]) return l;
    var t = ja[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in js)
        return _c[l] = t[u];
    return l;
  }
  var xs = aa("animationend"), Ys = aa("animationiteration"), Bs = aa("animationstart"), Dr = aa("transitionrun"), qr = aa("transitionstart"), Ur = aa("transitioncancel"), Qs = aa("transitionend"), Ls = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Ht(l, t) {
    Ls.set(l, t), ta(t, [l]);
  }
  var Rr = 0;
  function cu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var u = Rr++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function Gs(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = le;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = l[u[a]];
        if (e != null) {
          if (e === "none") return "none";
          t = t == null ? e : t + (" " + e);
        }
      }
    return t ?? l.default;
  }
  function iu(l, t) {
    return l = Gs(l), t = Gs(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Cn = typeof reportError == "function" ? reportError : function(l) {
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
  }, _t = [], xa = 0, Nc = 0;
  function jn() {
    for (var l = xa, t = Nc = xa = 0; t < l; ) {
      var u = _t[t];
      _t[t++] = null;
      var a = _t[t];
      _t[t++] = null;
      var e = _t[t];
      _t[t++] = null;
      var n = _t[t];
      if (_t[t++] = null, a !== null && e !== null) {
        var f = a.pending;
        f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
      }
      n !== 0 && Xs(u, e, n);
    }
  }
  function xn(l, t, u, a) {
    _t[xa++] = l, _t[xa++] = t, _t[xa++] = u, _t[xa++] = a, Nc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ac(l, t, u, a) {
    return xn(l, t, u, a), Yn(l);
  }
  function ea(l, t) {
    return xn(l, null, null, t), Yn(l);
  }
  function Xs(l, t, u) {
    l.lanes |= u;
    var a = l.alternate;
    a !== null && (a.lanes |= u);
    for (var e = !1, n = l.return; n !== null; )
      n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - dt(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null;
  }
  function Yn(l) {
    if (50 < $e)
      throw $e = 0, Af = null, Error(m(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ya = {};
  function Hr(l, t, u, a) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ut(l, t, u, a) {
    return new Hr(l, t, u, a);
  }
  function Mc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ou(l, t) {
    var u = l.alternate;
    return u === null ? (u = ut(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function ps(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Bn(l, t, u, a, e, n) {
    var f = 0;
    if (a = l, typeof a == "function") Mc(a) && (f = 1);
    else if (typeof a == "string")
      f = fh(
        l,
        u,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = ut(31, u, t, e), l.elementType = Rt, l.lanes = n, l;
        case Et:
          return na(u.children, e, n, t);
        case it:
          f = 8, e |= 24;
          break;
        case bu:
          return l = ut(12, u, t, e | 2), l.elementType = bu, l.lanes = n, l;
        case Q:
          return l = ut(13, u, t, e), l.elementType = Q, l.lanes = n, l;
        case L:
          return l = ut(19, u, t, e), l.elementType = L, l.lanes = n, l;
        case uu:
        case d:
          return l = e | 32, l = ut(30, u, t, l), l.elementType = d, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Yl:
                f = 10;
                break l;
              case Iu:
                f = 9;
                break l;
              case A:
                f = 11;
                break l;
              case hl:
                f = 14;
                break l;
              case il:
                f = 16, a = null;
                break l;
            }
          f = 29, u = Error(
            m(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = ut(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function na(l, t, u, a) {
    return l = ut(7, l, a, t), l.lanes = u, l;
  }
  function Dc(l, t, u) {
    return l = ut(6, l, null, t), l.lanes = u, l;
  }
  function Vs(l) {
    var t = ut(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function qc(l, t, u) {
    return t = ut(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Zs = /* @__PURE__ */ new WeakMap();
  function Ot(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Zs.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: Qo(t)
      }, Zs.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Qo(t)
    };
  }
  var Ba = [], Qa = 0, Qn = null, De = 0, Nt = [], At = 0, Au = null, Kt = 1, Jt = "";
  function su(l, t) {
    Ba[Qa++] = De, Ba[Qa++] = Qn, Qn = l, De = t;
  }
  function Ks(l, t, u) {
    Nt[At++] = Kt, Nt[At++] = Jt, Nt[At++] = Au, Au = l;
    var a = Kt;
    l = Jt;
    var e = 32 - dt(a) - 1;
    a &= ~(1 << e), u += 1;
    var n = 32 - dt(t) + e;
    if (30 < n) {
      var f = e - e % 5;
      n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, Kt = 1 << 32 - dt(t) + e | u << e | a, Jt = n + l;
    } else
      Kt = 1 << n | u << e | a, Jt = l;
  }
  function Ln(l) {
    l.return !== null && (su(l, 1), Ks(l, 1, 0));
  }
  function Uc(l) {
    for (; l === Qn; )
      Qn = Ba[--Qa], Ba[Qa] = null, De = Ba[--Qa], Ba[Qa] = null;
    for (; l === Au; )
      Au = Nt[--At], Nt[At] = null, Jt = Nt[--At], Nt[At] = null, Kt = Nt[--At], Nt[At] = null;
  }
  function Js(l, t) {
    Nt[At++] = Kt, Nt[At++] = Jt, Nt[At++] = Au, Kt = t.id, Jt = t.overflow, Au = l;
  }
  var Ql = null, Tl = null, J = !1, Mu = null, Mt = !1, Rc = Error(m(519));
  function Du(l) {
    var t = Error(
      m(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qe(Ot(t, l)), Rc;
  }
  function ws(l) {
    var t = l.stateNode, u = l.type, a = l.memoizedProps;
    switch (t[Vl] = l, t[tt] = a, u) {
      case "dialog":
        $("cancel", t), $("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        $("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < Ie.length; u++)
          $(Ie[u], t);
        break;
      case "source":
        $("error", t);
        break;
      case "img":
      case "image":
      case "link":
        $("error", t), $("load", t);
        break;
      case "details":
        $("toggle", t);
        break;
      case "input":
        $("invalid", t), ns(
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
        $("invalid", t);
        break;
      case "textarea":
        $("invalid", t), cs(t, a.value, a.defaultValue, a.children);
    }
    u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || rv(t.textContent, u) ? (a.popover != null && ($("beforetoggle", t), $("toggle", t)), a.onScroll != null && $("scroll", t), a.onScrollEnd != null && $("scrollend", t), a.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || Du(l, !0);
  }
  function Gn(l) {
    for (Ql = l.return; Ql; )
      switch (Ql.tag) {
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
          Ql = Ql.return;
      }
  }
  function La(l) {
    if (l !== Ql) return !1;
    if (!J) return Gn(l), J = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || co(l.type, l.memoizedProps)), u = !u), u && Tl && Du(l), Gn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Tl = Cv(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(317));
      Tl = Cv(l);
    } else
      t === 27 ? (t = Tl, Zu(l.type) ? (l = go, go = null, Tl = l) : Tl = t) : Tl = Ql ? qt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function fa() {
    Tl = Ql = null, J = !1;
  }
  function Hc() {
    var l = Mu;
    return l !== null && (nt === null ? nt = l : nt.push.apply(
      nt,
      l
    ), Mu = null), l;
  }
  function qe(l) {
    Mu === null ? Mu = [l] : Mu.push(l);
  }
  var Cc = pt(null), ca = null, du = null;
  function qu(l, t, u) {
    Sl(Cc, t._currentValue), t._currentValue = u;
  }
  function vu(l) {
    l._currentValue = Cc.current, pl(Cc);
  }
  function Xn(l, t, u) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function jc(l, t, u, a) {
    var e = l.child;
    for (e !== null && (e.return = l); e !== null; ) {
      var n = e.dependencies;
      if (n !== null) {
        var f = e.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = e;
          for (var i = 0; i < t.length; i++)
            if (c.context === t[i]) {
              n.lanes |= u, c = n.alternate, c !== null && (c.lanes |= u), Xn(
                n.return,
                u,
                l
              ), a || (f = null);
              break l;
            }
          n = c.next;
        }
      } else if (e.tag === 18) {
        if (f = e.return, f === null) throw Error(m(341));
        f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Xn(f, u, l), f = null;
      } else
        e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), Xn(
          e.return,
          u,
          l
        ), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
      if (f !== null) f.return = e;
      else
        for (f = e; f !== null; ) {
          if (f === l) {
            f = null;
            break;
          }
          if (e = f.sibling, e !== null) {
            e.return = f.return, f = e;
            break;
          }
          f = f.return;
        }
      e = f;
    }
  }
  function ia(l, t, u, a) {
    l = null;
    for (var e = t, n = !1; e !== null; ) {
      if (!n) {
        if ((e.flags & 524288) !== 0) n = !0;
        else if ((e.flags & 262144) !== 0) break;
      }
      if (e.tag === 10) {
        var f = e.alternate;
        if (f === null) throw Error(m(387));
        if (f = f.memoizedProps, f !== null) {
          var c = e.type;
          mt(e.pendingProps.value, f.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (e === rn.current) {
        if (f = e.alternate, f === null) throw Error(m(387));
        f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(se) : l = [se]);
      }
      e = e.return;
    }
    return l !== null && jc(
      t,
      l,
      u,
      a
    ), t.flags |= 262144, l !== null;
  }
  function pn(l) {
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
  function oa(l) {
    ca = l, du = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Zl(l) {
    return Fs(ca, l);
  }
  function Vn(l, t) {
    return ca === null && oa(l), Fs(l, t);
  }
  function Fs(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, du === null) {
      if (l === null) throw Error(m(308));
      du = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else du = du.next = t;
    return u;
  }
  var Cr = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, jr = s.unstable_scheduleCallback, xr = s.unstable_NormalPriority, Ul = {
    $$typeof: Yl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function xc() {
    return {
      controller: new Cr(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ue(l) {
    l.refCount--, l.refCount === 0 && jr(xr, function() {
      l.controller.abort();
    });
  }
  function $s(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        u.indexOf(a) === -1 && u.push(a);
      }
    }
  }
  var Re = null;
  function Yr(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var He = null, Yc = 0, sa = 0, Ga = null;
  function Br(l, t) {
    if (He === null) {
      var u = He = [];
      Yc = 0, sa = ki(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          u.push(a);
        }
      };
    }
    return Yc++, t.then(Ws, Ws), t;
  }
  function Ws() {
    if (--Yc === 0 && (Re = null, He !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var l = He;
      He = null, sa = 0, Ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Qr(l, t) {
    var u = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(e) {
        u.push(e);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var e = 0; e < u.length; e++) (0, u[e])(t);
      },
      function(e) {
        for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
          (0, u[e])(void 0);
      }
    ), a;
  }
  var Is = U.S;
  U.S = function(l, t) {
    if (Vd = ot(), typeof t == "object" && t !== null && typeof t.then == "function" && Br(l, t), Re !== null)
      for (var u = ee; u !== null; )
        $s(u, Re), u = u.next;
    if (u = l.types, u !== null) {
      for (var a = ee; a !== null; )
        $s(a, u), a = a.next;
      if (sa !== 0) {
        a = Re, a === null && (a = Re = []);
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Is !== null && Is(l, t);
  };
  var da = pt(null);
  function Bc() {
    var l = da.current;
    return l !== null ? l : gl.pooledCache;
  }
  function Zn(l, t) {
    t === null ? Sl(da, da.current) : Sl(da, t.pool);
  }
  function ks() {
    var l = Bc();
    return l === null ? null : { parent: Ul._currentValue, pool: l };
  }
  var Xa = Error(m(460)), Qc = Error(m(474)), Kn = Error(m(542)), Jn = { then: function() {
  } };
  function Ps(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function l0(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Zt, Zt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, u0(l), l === void 0 && !("reason" in t) ? Error(m(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Zt, Zt);
        else {
          if (l = gl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(m(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "fulfilled", e.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var e = t;
                e.status = "rejected", e.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, u0(l), l;
        }
        throw ma = t, Xa;
    }
  }
  function va(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ma = u, Xa) : u;
    }
  }
  var ma = null;
  function t0() {
    if (ma === null) throw Error(m(459));
    var l = ma;
    return ma = null, l;
  }
  function u0(l) {
    if (l === Xa || l === Kn)
      throw Error(m(483));
  }
  var pa = null, Ce = 0;
  function wn(l) {
    var t = Ce;
    return Ce += 1, pa === null && (pa = []), l0(pa, l, t);
  }
  function Uu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Fn(l, t) {
    throw t.$$typeof === al ? Error(m(525)) : (l = Object.prototype.toString.call(t), Error(
      m(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function a0(l) {
    function t(r, o) {
      if (l) {
        var h = r.deletions;
        h === null ? (r.deletions = [o], r.flags |= 16) : h.push(o);
      }
    }
    function u(r, o) {
      if (!l) return null;
      for (; o !== null; )
        t(r, o), o = o.sibling;
      return null;
    }
    function a(r) {
      for (var o = /* @__PURE__ */ new Map(); r !== null; )
        r.key === null ? o.set(r.index, r) : o.set(r.key, r), r = r.sibling;
      return o;
    }
    function e(r, o) {
      return r = ou(r, o), r.index = 0, r.sibling = null, r;
    }
    function n(r, o, h) {
      return r.index = h, l ? (h = r.alternate, h !== null ? (h = h.index, h < o ? (r.flags |= 2, o) : h) : (r.flags |= 134217730, o)) : (r.flags |= 1048576, o);
    }
    function f(r) {
      return l && r.alternate === null && (r.flags |= 134217730), r;
    }
    function c(r, o, h, b) {
      return o === null || o.tag !== 6 ? (o = Dc(h, r.mode, b), o.return = r, o) : (o = e(o, h), o.return = r, o);
    }
    function i(r, o, h, b) {
      var M = h.type;
      return M === Et ? (r = S(
        r,
        o,
        h.props.children,
        b,
        h.key
      ), Uu(r, h), r) : o !== null && (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === il && va(M) === o.type) ? (o = e(o, h.props), Uu(o, h), o.return = r, o) : (o = Bn(
        h.type,
        h.key,
        h.props,
        null,
        r.mode,
        b
      ), Uu(o, h), o.return = r, o);
    }
    function y(r, o, h, b) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== h.containerInfo || o.stateNode.implementation !== h.implementation ? (o = qc(h, r.mode, b), o.return = r, o) : (o = e(o, h.children || []), o.return = r, o);
    }
    function S(r, o, h, b, M) {
      return o === null || o.tag !== 7 ? (o = na(
        h,
        r.mode,
        b,
        M
      ), o.return = r, o) : (o = e(o, h), o.return = r, o);
    }
    function E(r, o, h) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Dc(
          "" + o,
          r.mode,
          h
        ), o.return = r, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Xt:
            return h = Bn(
              o.type,
              o.key,
              o.props,
              null,
              r.mode,
              h
            ), Uu(h, o), h.return = r, h;
          case bt:
            return o = qc(
              o,
              r.mode,
              h
            ), o.return = r, o;
          case il:
            return o = va(o), E(r, o, h);
        }
        if (el(o) || j(o))
          return o = na(
            o,
            r.mode,
            h,
            null
          ), o.return = r, o;
        if (typeof o.then == "function")
          return E(r, wn(o), h);
        if (o.$$typeof === Yl)
          return E(
            r,
            Vn(r, o),
            h
          );
        Fn(r, o);
      }
      return null;
    }
    function v(r, o, h, b) {
      var M = o !== null ? o.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return M !== null ? null : c(r, o, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xt:
            return h.key === M ? i(r, o, h, b) : null;
          case bt:
            return h.key === M ? y(r, o, h, b) : null;
          case il:
            return h = va(h), v(r, o, h, b);
        }
        if (el(h) || j(h))
          return M !== null ? null : S(r, o, h, b, null);
        if (typeof h.then == "function")
          return v(
            r,
            o,
            wn(h),
            b
          );
        if (h.$$typeof === Yl)
          return v(
            r,
            o,
            Vn(r, h),
            b
          );
        Fn(r, h);
      }
      return null;
    }
    function g(r, o, h, b, M) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return r = r.get(h) || null, c(o, r, "" + b, M);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Xt:
            return r = r.get(
              b.key === null ? h : b.key
            ) || null, i(o, r, b, M);
          case bt:
            return r = r.get(
              b.key === null ? h : b.key
            ) || null, y(o, r, b, M);
          case il:
            return b = va(b), g(
              r,
              o,
              h,
              b,
              M
            );
        }
        if (el(b) || j(b))
          return r = r.get(h) || null, S(o, r, b, M, null);
        if (typeof b.then == "function")
          return g(
            r,
            o,
            h,
            wn(b),
            M
          );
        if (b.$$typeof === Yl)
          return g(
            r,
            o,
            h,
            Vn(o, b),
            M
          );
        Fn(o, b);
      }
      return null;
    }
    function O(r, o, h, b) {
      for (var M = null, I = null, H = o, Y = o = 0, Cl = null; H !== null && Y < h.length; Y++) {
        H.index > Y ? (Cl = H, H = null) : Cl = H.sibling;
        var k = v(
          r,
          H,
          h[Y],
          b
        );
        if (k === null) {
          H === null && (H = Cl);
          break;
        }
        l && H && k.alternate === null && t(r, H), o = n(k, o, Y), I === null ? M = k : I.sibling = k, I = k, H = Cl;
      }
      if (Y === h.length)
        return u(r, H), J && su(r, Y), M;
      if (H === null) {
        for (; Y < h.length; Y++)
          H = E(r, h[Y], b), H !== null && (o = n(
            H,
            o,
            Y
          ), I === null ? M = H : I.sibling = H, I = H);
        return J && su(r, Y), M;
      }
      for (H = a(H); Y < h.length; Y++)
        Cl = g(
          H,
          r,
          Y,
          h[Y],
          b
        ), Cl !== null && (l && (k = Cl.alternate, k !== null && H.delete(k.key === null ? Y : k.key)), o = n(
          Cl,
          o,
          Y
        ), I === null ? M = Cl : I.sibling = Cl, I = Cl);
      return l && H.forEach(function($u) {
        return t(r, $u);
      }), J && su(r, Y), M;
    }
    function D(r, o, h, b) {
      if (h == null) throw Error(m(151));
      for (var M = null, I = null, H = o, Y = o = 0, Cl = null, k = h.next(); H !== null && !k.done; Y++, k = h.next()) {
        H.index > Y ? (Cl = H, H = null) : Cl = H.sibling;
        var $u = v(r, H, k.value, b);
        if ($u === null) {
          H === null && (H = Cl);
          break;
        }
        l && H && $u.alternate === null && t(r, H), o = n($u, o, Y), I === null ? M = $u : I.sibling = $u, I = $u, H = Cl;
      }
      if (k.done)
        return u(r, H), J && su(r, Y), M;
      if (H === null) {
        for (; !k.done; Y++, k = h.next())
          k = E(r, k.value, b), k !== null && (o = n(k, o, Y), I === null ? M = k : I.sibling = k, I = k);
        return J && su(r, Y), M;
      }
      for (H = a(H); !k.done; Y++, k = h.next())
        k = g(H, r, Y, k.value, b), k !== null && (l && (Cl = k.alternate, Cl !== null && H.delete(
          Cl.key === null ? Y : Cl.key
        )), o = n(k, o, Y), I === null ? M = k : I.sibling = k, I = k);
      return l && H.forEach(function(Sh) {
        return t(r, Sh);
      }), J && su(r, Y), M;
    }
    function Z(r, o, h, b) {
      if (typeof h == "object" && h !== null && h.type === Et && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Xt:
            l: {
              for (var M = h.key; o !== null; ) {
                if (o.key === M) {
                  if (M = h.type, M === Et) {
                    if (o.tag === 7) {
                      u(
                        r,
                        o.sibling
                      ), b = e(
                        o,
                        h.props.children
                      ), Uu(b, h), b.return = r, r = b;
                      break l;
                    }
                  } else if (o.elementType === M || typeof M == "object" && M !== null && M.$$typeof === il && va(M) === o.type) {
                    u(
                      r,
                      o.sibling
                    ), b = e(o, h.props), Uu(b, h), b.return = r, r = b;
                    break l;
                  }
                  u(r, o);
                  break;
                } else t(r, o);
                o = o.sibling;
              }
              h.type === Et ? (b = na(
                h.props.children,
                r.mode,
                b,
                h.key
              ), Uu(b, h), b.return = r, r = b) : (b = Bn(
                h.type,
                h.key,
                h.props,
                null,
                r.mode,
                b
              ), Uu(b, h), b.return = r, r = b);
            }
            return f(r);
          case bt:
            l: {
              for (M = h.key; o !== null; ) {
                if (o.key === M)
                  if (o.tag === 4 && o.stateNode.containerInfo === h.containerInfo && o.stateNode.implementation === h.implementation) {
                    u(
                      r,
                      o.sibling
                    ), b = e(o, h.children || []), b.return = r, r = b;
                    break l;
                  } else {
                    u(r, o);
                    break;
                  }
                else t(r, o);
                o = o.sibling;
              }
              b = qc(h, r.mode, b), b.return = r, r = b;
            }
            return f(r);
          case il:
            return h = va(h), Z(
              r,
              o,
              h,
              b
            );
        }
        if (el(h))
          return O(
            r,
            o,
            h,
            b
          );
        if (j(h)) {
          if (M = j(h), typeof M != "function") throw Error(m(150));
          return h = M.call(h), D(
            r,
            o,
            h,
            b
          );
        }
        if (typeof h.then == "function")
          return Z(
            r,
            o,
            wn(h),
            b
          );
        if (h.$$typeof === Yl)
          return Z(
            r,
            o,
            Vn(r, h),
            b
          );
        Fn(r, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, o !== null && o.tag === 6 ? (u(r, o.sibling), b = e(o, h), b.return = r, r = b) : (u(r, o), b = Dc(h, r.mode, b), b.return = r, r = b), f(r)) : u(r, o);
    }
    return function(r, o, h, b) {
      try {
        Ce = 0;
        var M = Z(
          r,
          o,
          h,
          b
        );
        return pa = null, M;
      } catch (H) {
        if (H === Xa || H === Kn) throw H;
        var I = ut(29, H, null, r.mode);
        return I.lanes = b, I.return = r, I;
      }
    };
  }
  var ra = a0(!0), e0 = a0(!1), Ru = !1;
  function Lc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Hu(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Cu(l, t, u) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (nl & 2) !== 0) {
      var e = a.pending;
      return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Yn(l), Xs(l, null, u), t;
    }
    return xn(l, a, t, u), Yn(l);
  }
  function je(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Ko(l, u);
    }
  }
  function Xc(l, t) {
    var u = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, u === a)) {
      var e = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var f = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? e = n = f : n = n.next = f, u = u.next;
        } while (u !== null);
        n === null ? e = n = t : n = n.next = t;
      } else e = n = t;
      u = {
        baseState: a.baseState,
        firstBaseUpdate: e,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var pc = !1;
  function xe() {
    if (pc) {
      var l = Ga;
      if (l !== null) throw l;
    }
  }
  function Ye(l, t, u, a) {
    pc = !1;
    var e = l.updateQueue;
    Ru = !1;
    var n = e.firstBaseUpdate, f = e.lastBaseUpdate, c = e.shared.pending;
    if (c !== null) {
      e.shared.pending = null;
      var i = c, y = i.next;
      i.next = null, f === null ? n = y : f.next = y, f = i;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, c = S.lastBaseUpdate, c !== f && (c === null ? S.firstBaseUpdate = y : c.next = y, S.lastBaseUpdate = i));
    }
    if (n !== null) {
      var E = e.baseState;
      f = 0, S = y = i = null, c = n;
      do {
        var v = c.lane & -536870913, g = v !== c.lane;
        if (g ? (W & v) === v : (a & v) === v) {
          v !== 0 && v === sa && (pc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, D = c;
            v = t;
            var Z = u;
            switch (D.tag) {
              case 1:
                if (O = D.payload, typeof O == "function") {
                  E = O.call(Z, E, v);
                  break l;
                }
                E = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = D.payload, v = typeof O == "function" ? O.call(Z, E, v) : O, v == null) break l;
                E = w({}, E, v);
                break l;
              case 2:
                Ru = !0;
            }
          }
          v = c.callback, v !== null && (l.flags |= 64, g && (l.flags |= 8192), g = e.callbacks, g === null ? e.callbacks = [v] : g.push(v));
        } else
          g = {
            lane: v,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, S === null ? (y = S = g, i = E) : S = S.next = g, f |= v;
        if (c = c.next, c === null) {
          if (c = e.shared.pending, c === null)
            break;
          g = c, c = g.next, g.next = null, e.lastBaseUpdate = g, e.shared.pending = null;
        }
      } while (!0);
      S === null && (i = E), e.baseState = i, e.firstBaseUpdate = y, e.lastBaseUpdate = S, n === null && (e.shared.lanes = 0), Gu |= f, l.lanes = f, l.memoizedState = E;
    }
  }
  function n0(l, t) {
    if (typeof l != "function")
      throw Error(m(191, l));
    l.call(t);
  }
  function f0(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        n0(u[l], t);
  }
  var ju = pt(null), $n = pt(0);
  function c0(l, t) {
    l = gu, Sl($n, l), Sl(ju, t), gu = l | t.baseLanes;
  }
  function Vc() {
    Sl($n, gu), Sl(ju, ju.current);
  }
  function Zc() {
    gu = $n.current, pl(ju), pl($n);
  }
  var Kl = pt(null), Wl = null;
  function xu(l) {
    var t = l.alternate;
    Sl(Jl, Jl.current & 1), Sl(Kl, l), Wl === null && (t === null || ju.current !== null || t.memoizedState !== null) && (Wl = l);
  }
  function Kc(l) {
    Sl(Jl, Jl.current), Sl(Kl, l), Wl === null && (Wl = l);
  }
  function i0(l) {
    l.tag === 22 ? (Sl(Jl, Jl.current), Sl(Kl, l), Wl === null && (Wl = l)) : Yu();
  }
  function Yu() {
    Sl(Jl, Jl.current), Sl(Kl, Kl.current);
  }
  function rt(l) {
    pl(Kl), Wl === l && (Wl = null), pl(Jl);
  }
  var Jl = pt(0);
  function Be(l, t) {
    Sl(Kl, Kl.current), Sl(Jl, t);
  }
  function Jc(l) {
    pl(Jl), pl(Kl), Wl === l && (Wl = null);
  }
  function Wn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || yo(u) || ho(u)))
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
  var mu = 0, V = null, yl = null, Rl = null, In = !1, Va = !1, ya = !1, kn = 0, Qe = 0, Za = null, Lr = 0;
  function Al() {
    throw Error(m(321));
  }
  function wc(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!mt(l[u], t[u])) return !1;
    return !0;
  }
  function Fc(l, t, u, a, e, n) {
    return mu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? K0 : J0, ya = !1, n = u(a, e), ya = !1, Va && (n = s0(
      t,
      u,
      a,
      e
    )), o0(l), n;
  }
  function o0(l) {
    U.H = nf;
    var t = yl !== null && yl.next !== null;
    if (mu = 0, Rl = yl = V = null, In = !1, Qe = 0, Za = null, t) throw Error(m(300));
    l === null || Hl || (l = l.dependencies, l !== null && pn(l) && (Hl = !0));
  }
  function s0(l, t, u, a) {
    V = l;
    var e = 0;
    do {
      if (Va && (Za = null), Qe = 0, Va = !1, 25 <= e) throw Error(m(301));
      if (e += 1, Rl = yl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = wr, n = t(u, a);
    } while (Va);
    return n;
  }
  function Gr() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Le(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function $c() {
    var l = kn !== 0;
    return kn = 0, l;
  }
  function Wc(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Ic(l) {
    if (In) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      In = !1;
    }
    mu = 0, Rl = yl = V = null, Va = !1, Qe = kn = 0, Za = null;
  }
  function kl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Rl === null ? V.memoizedState = Rl = l : Rl = Rl.next = l, Rl;
  }
  function ql() {
    if (yl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = yl.next;
    var t = Rl === null ? V.memoizedState : Rl.next;
    if (t !== null)
      Rl = t, yl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(m(467)) : Error(m(310));
      yl = l, l = {
        memoizedState: yl.memoizedState,
        baseState: yl.baseState,
        baseQueue: yl.baseQueue,
        queue: yl.queue,
        next: null
      }, Rl === null ? V.memoizedState = Rl = l : Rl = Rl.next = l;
    }
    return Rl;
  }
  function Pn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Le(l) {
    var t = Qe;
    return Qe += 1, Za === null && (Za = []), l = l0(Za, l, t), t = V, (Rl === null ? t.memoizedState : Rl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? K0 : J0), l;
  }
  function lf(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Le(l);
      if (l.$$typeof === _) return;
      if (l.$$typeof === Yl) return Zl(l);
    }
    throw Error(m(438, String(l)));
  }
  function kc(l) {
    var t = null, u = V.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var a = V.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(e) {
          return e.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Pn(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
        u[a] = ku;
    return t.index++, u;
  }
  function ru(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function tf(l) {
    var t = ql();
    return Pc(t, yl, l);
  }
  function Pc(l, t, u) {
    var a = l.queue;
    if (a === null) throw Error(m(311));
    a.lastRenderedReducer = u;
    var e = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (e !== null) {
        var f = e.next;
        e.next = n.next, n.next = f;
      }
      t.baseQueue = e = n, a.pending = null;
    }
    if (n = l.baseState, e === null) l.memoizedState = n;
    else {
      t = e.next;
      var c = f = null, i = null, y = t, S = !1;
      do {
        var E = y.lane & -536870913;
        if (E !== y.lane ? (W & E) === E : (mu & E) === E) {
          var v = y.revertLane;
          if (v === 0)
            i !== null && (i = i.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), E === sa && (S = !0);
          else if ((mu & v) === v) {
            y = y.next, v === sa && (S = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, i === null ? (c = i = E, f = n) : i = i.next = E, V.lanes |= v, Gu |= v;
          E = y.action, ya && u(n, E), n = y.hasEagerState ? y.eagerState : u(n, E);
        } else
          v = {
            lane: E,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, i === null ? (c = i = v, f = n) : i = i.next = v, V.lanes |= E, Gu |= E;
        y = y.next;
      } while (y !== null && y !== t);
      if (i === null ? f = n : i.next = c, !mt(n, l.memoizedState) && (Hl = !0, S && (u = Ga, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = f, l.baseQueue = i, a.lastRenderedState = n;
    }
    return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function li(l) {
    var t = ql(), u = t.queue;
    if (u === null) throw Error(m(311));
    u.lastRenderedReducer = l;
    var a = u.dispatch, e = u.pending, n = t.memoizedState;
    if (e !== null) {
      u.pending = null;
      var f = e = e.next;
      do
        n = l(n, f.action), f = f.next;
      while (f !== e);
      mt(n, t.memoizedState) || (Hl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, a];
  }
  function d0(l, t, u) {
    var a = V, e = ql(), n = J;
    if (n) {
      if (u === void 0) throw Error(m(407));
      u = u();
    } else u = t();
    var f = !mt(
      (yl || e).memoizedState,
      u
    );
    if (f && (e.memoizedState = u, Hl = !0), e = e.queue, ai(r0.bind(null, a, e, l), [
      l
    ]), l = e.getSnapshot !== t || f || Rl !== null && (Rl.memoizedState.tag & 1) !== 0, Ka(
      l ? 9 : 8,
      { destroy: void 0 },
      m0.bind(null, a, e, u, t),
      null
    ), l) {
      if (a.flags |= 2048, gl === null) throw Error(m(349));
      n || (mu & 127) !== 0 || v0(a, t, u);
    }
    return u;
  }
  function v0(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = Pn(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function m0(l, t, u, a) {
    t.value = u, t.getSnapshot = a, y0(t) && h0(l);
  }
  function r0(l, t, u) {
    return u(function() {
      y0(t) && h0(l);
    });
  }
  function y0(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !mt(l, u);
    } catch {
      return !0;
    }
  }
  function h0(l) {
    var t = ea(l, 2);
    t !== null && ft(t, l, 2);
  }
  function ti(l) {
    var t = kl();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), ya) {
        _u(!0);
        try {
          u();
        } finally {
          _u(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ru,
      lastRenderedState: l
    }, t;
  }
  function g0(l, t, u, a) {
    return l.baseState = u, Pc(
      l,
      yl,
      typeof a == "function" ? a : ru
    );
  }
  function Xr(l, t, u, a, e) {
    if (ef(l)) throw Error(m(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: e,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          n.listeners.push(f);
        }
      };
      U.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, S0(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function S0(l, t) {
    var u = t.action, a = t.payload, e = l.state;
    if (t.isTransition) {
      var n = U.T, f = {};
      f.types = n !== null ? n.types : null, U.T = f;
      try {
        var c = u(e, a), i = U.S;
        i !== null && i(f, c), T0(l, t, c);
      } catch (y) {
        ui(l, t, y);
      } finally {
        n !== null && f.types !== null && (n.types = f.types), U.T = n;
      }
    } else
      try {
        n = u(e, a), T0(l, t, n);
      } catch (y) {
        ui(l, t, y);
      }
  }
  function T0(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(a) {
        b0(l, t, a);
      },
      function(a) {
        return ui(l, t, a);
      }
    ) : b0(l, t, u);
  }
  function b0(l, t, u) {
    t.status = "fulfilled", t.value = u, E0(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, S0(l, u)));
  }
  function ui(l, t, u) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = u, E0(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function E0(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function z0(l, t) {
    return t;
  }
  function _0(l, t) {
    if (J) {
      var u = gl.formState;
      if (u !== null) {
        l: {
          var a = V;
          if (J) {
            if (Tl) {
              t: {
                for (var e = Tl, n = Mt; e.nodeType !== 8; ) {
                  if (!n) {
                    e = null;
                    break t;
                  }
                  if (e = qt(
                    e.nextSibling
                  ), e === null) {
                    e = null;
                    break t;
                  }
                }
                n = e.data, e = n === "F!" || n === "F" ? e : null;
              }
              if (e) {
                Tl = qt(
                  e.nextSibling
                ), a = e.data === "F!";
                break l;
              }
            }
            Du(a);
          }
          a = !1;
        }
        a && (t = u[0]);
      }
    }
    return u = kl(), u.memoizedState = u.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: z0,
      lastRenderedState: t
    }, u.queue = a, u = p0.bind(
      null,
      V,
      a
    ), a.dispatch = u, a = ti(!1), n = ii.bind(
      null,
      V,
      !1,
      a.queue
    ), a = kl(), e = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = e, u = Xr.bind(
      null,
      V,
      e,
      n,
      u
    ), e.dispatch = u, a.memoizedState = l, [t, u, !1];
  }
  function O0(l) {
    var t = ql();
    return N0(t, yl, l);
  }
  function N0(l, t, u) {
    if (t = Pc(
      l,
      t,
      z0
    )[0], l = tf(ru)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Le(t);
      } catch (f) {
        throw f === Xa ? Kn : f;
      }
    else a = t;
    t = ql();
    var e = t.queue, n = e.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Ka(
      9,
      { destroy: void 0 },
      pr.bind(null, e, u),
      null
    )), [a, n, l];
  }
  function pr(l, t) {
    l.action = t;
  }
  function A0(l) {
    var t = ql(), u = yl;
    if (u !== null)
      return N0(t, u, l);
    ql(), t = t.memoizedState, u = ql();
    var a = u.queue.dispatch;
    return u.memoizedState = l, [t, a, !1];
  }
  function Ka(l, t, u, a) {
    return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = V.updateQueue, t === null && (t = Pn(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l;
  }
  function M0() {
    return ql().memoizedState;
  }
  function uf(l, t, u, a) {
    var e = kl();
    V.flags |= l, e.memoizedState = Ka(
      1 | t,
      { destroy: void 0 },
      u,
      a === void 0 ? null : a
    );
  }
  function af(l, t, u, a) {
    var e = ql();
    a = a === void 0 ? null : a;
    var n = e.memoizedState.inst;
    yl !== null && a !== null && wc(a, yl.memoizedState.deps) ? e.memoizedState = Ka(t, n, u, a) : (V.flags |= l, e.memoizedState = Ka(
      1 | t,
      n,
      u,
      a
    ));
  }
  function D0(l, t) {
    uf(8390656, 8, l, t);
  }
  function ai(l, t) {
    af(2048, 8, l, t);
  }
  function Vr(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = Pn(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function q0(l) {
    var t = ql().memoizedState;
    return Vr({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(m(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function U0(l, t) {
    return af(4, 2, l, t);
  }
  function R0(l, t) {
    return af(4, 4, l, t);
  }
  function H0(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function C0(l, t, u) {
    u = u != null ? u.concat([l]) : null, af(4, 4, H0.bind(null, t, l), u);
  }
  function ei() {
  }
  function j0(l, t) {
    var u = ql();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    return t !== null && wc(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l);
  }
  function x0(l, t) {
    var u = ql();
    t = t === void 0 ? null : t;
    var a = u.memoizedState;
    if (t !== null && wc(t, a[1]))
      return a[0];
    if (a = l(), ya) {
      _u(!0);
      try {
        l();
      } finally {
        _u(!1);
      }
    }
    return u.memoizedState = [a, t], a;
  }
  function ni(l, t, u) {
    return u === void 0 || (mu & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Kd(), V.lanes |= l, Gu |= l, u);
  }
  function Y0(l, t, u, a) {
    return mt(u, t) ? u : ju.current !== null ? (l = ni(l, u, a), mt(l, t) || (Hl = !0), l) : (mu & 106) === 0 || (mu & 1073741824) !== 0 && (W & 261930) === 0 ? (Hl = !0, l.memoizedState = u) : (l = Kd(), V.lanes |= l, Gu |= l, t);
  }
  function B0(l, t, u, a, e) {
    var n = G.p;
    G.p = n !== 0 && 8 > n ? n : 8;
    var f = U.T, c = {};
    c.types = f !== null ? f.types : null, U.T = c, ii(l, !1, t, u);
    try {
      var i = e(), y = U.S;
      if (y !== null && y(c, i), i !== null && typeof i == "object" && typeof i.then == "function") {
        var S = Qr(
          i,
          a
        );
        Ge(
          l,
          t,
          S,
          St(l)
        );
      } else
        Ge(
          l,
          t,
          a,
          St(l)
        );
    } catch (E) {
      Ge(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        St()
      );
    } finally {
      G.p = n, f !== null && c.types !== null && (f.types = c.types), U.T = f;
    }
  }
  function Zr() {
  }
  function fi(l, t, u, a) {
    if (l.tag !== 5) throw Error(m(476));
    var e = Q0(l).queue;
    B0(
      l,
      e,
      t,
      au,
      u === null ? Zr : function() {
        return L0(l), u(a);
      }
    );
  }
  function Q0(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: au,
      baseState: au,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ru,
        lastRenderedState: au
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ru,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function L0(l) {
    var t = Q0(l);
    t.next === null && (t = l.alternate.memoizedState), Ge(
      l,
      t.next.queue,
      {},
      St()
    );
  }
  function ci() {
    return Zl(se);
  }
  function G0() {
    return ql().memoizedState;
  }
  function X0() {
    return ql().memoizedState;
  }
  function Kr(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = St();
          l = Hu(u);
          var a = Cu(t, l, u);
          a !== null && (ft(a, t, u), je(a, t, u)), t = { cache: xc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Jr(l, t, u) {
    var a = St();
    u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ef(l) ? V0(t, u) : (u = Ac(l, t, u, a), u !== null && (ft(u, l, a), Z0(u, t, a)));
  }
  function p0(l, t, u) {
    var a = St();
    Ge(l, t, u, a);
  }
  function Ge(l, t, u, a) {
    var e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ef(l)) V0(t, e);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var f = t.lastRenderedState, c = n(f, u);
          if (e.hasEagerState = !0, e.eagerState = c, mt(c, f))
            return xn(l, t, e, 0), gl === null && jn(), !1;
        } catch {
        }
      if (u = Ac(l, t, e, a), u !== null)
        return ft(u, l, a), Z0(u, t, a), !0;
    }
    return !1;
  }
  function ii(l, t, u, a) {
    if (a = {
      lane: 2,
      revertLane: ki(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ef(l)) {
      if (t) throw Error(m(479));
    } else
      t = Ac(
        l,
        u,
        a,
        2
      ), t !== null && ft(t, l, 2);
  }
  function ef(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function V0(l, t) {
    Va = In = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Z0(l, t, u) {
    if ((u & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, u |= a, t.lanes = u, Ko(l, u);
    }
  }
  var nf = {
    readContext: Zl,
    use: lf,
    useCallback: Al,
    useContext: Al,
    useEffect: Al,
    useImperativeHandle: Al,
    useLayoutEffect: Al,
    useInsertionEffect: Al,
    useMemo: Al,
    useReducer: Al,
    useRef: Al,
    useState: Al,
    useDebugValue: Al,
    useDeferredValue: Al,
    useTransition: Al,
    useSyncExternalStore: Al,
    useId: Al,
    useHostTransitionStatus: Al,
    useFormState: Al,
    useActionState: Al,
    useOptimistic: Al,
    useMemoCache: Al,
    useCacheRefresh: Al,
    useEffectEvent: Al
  }, K0 = {
    readContext: Zl,
    use: lf,
    useCallback: function(l, t) {
      return kl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Zl,
    useEffect: D0,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, uf(
        4194308,
        4,
        H0.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return uf(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      uf(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = kl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ya) {
        _u(!0);
        try {
          l();
        } finally {
          _u(!1);
        }
      }
      return u.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, u) {
      var a = kl();
      if (u !== void 0) {
        var e = u(t);
        if (ya) {
          _u(!0);
          try {
            u(t);
          } finally {
            _u(!1);
          }
        }
      } else e = t;
      return a.memoizedState = a.baseState = e, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: e
      }, a.queue = l, l = l.dispatch = Jr.bind(
        null,
        V,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = kl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = ti(l);
      var t = l.queue, u = p0.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: ei,
    useDeferredValue: function(l, t) {
      var u = kl();
      return ni(u, l, t);
    },
    useTransition: function() {
      var l = ti(!1);
      return l = B0.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), kl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var a = V, e = kl();
      if (J) {
        if (u === void 0)
          throw Error(m(407));
        u = u();
      } else {
        if (u = t(), gl === null)
          throw Error(m(349));
        (W & 127) !== 0 || v0(a, t, u);
      }
      e.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return e.queue = n, D0(r0.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Ka(
        9,
        { destroy: void 0 },
        m0.bind(
          null,
          a,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = kl(), t = gl.identifierPrefix;
      if (J) {
        var u = Jt, a = Kt;
        u = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = kn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Lr++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ci,
    useFormState: _0,
    useActionState: _0,
    useOptimistic: function(l) {
      var t = kl();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = ii.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: kc,
    useCacheRefresh: function() {
      return kl().memoizedState = Kr.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = kl(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((nl & 2) !== 0)
          throw Error(m(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, J0 = {
    readContext: Zl,
    use: lf,
    useCallback: j0,
    useContext: Zl,
    useEffect: ai,
    useImperativeHandle: C0,
    useInsertionEffect: U0,
    useLayoutEffect: R0,
    useMemo: x0,
    useReducer: tf,
    useRef: M0,
    useState: function() {
      return tf(ru);
    },
    useDebugValue: ei,
    useDeferredValue: function(l, t) {
      var u = ql();
      return Y0(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = tf(ru)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : Le(l),
        t
      ];
    },
    useSyncExternalStore: d0,
    useId: G0,
    useHostTransitionStatus: ci,
    useFormState: O0,
    useActionState: O0,
    useOptimistic: function(l, t) {
      var u = ql();
      return g0(u, yl, l, t);
    },
    useMemoCache: kc,
    useCacheRefresh: X0,
    useEffectEvent: q0
  }, wr = {
    readContext: Zl,
    use: lf,
    useCallback: j0,
    useContext: Zl,
    useEffect: ai,
    useImperativeHandle: C0,
    useInsertionEffect: U0,
    useLayoutEffect: R0,
    useMemo: x0,
    useReducer: li,
    useRef: M0,
    useState: function() {
      return li(ru);
    },
    useDebugValue: ei,
    useDeferredValue: function(l, t) {
      var u = ql();
      return yl === null ? ni(u, l, t) : Y0(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = li(ru)[0], t = ql().memoizedState;
      return [
        typeof l == "boolean" ? l : Le(l),
        t
      ];
    },
    useSyncExternalStore: d0,
    useId: G0,
    useHostTransitionStatus: ci,
    useFormState: A0,
    useActionState: A0,
    useOptimistic: function(l, t) {
      var u = ql();
      return yl !== null ? g0(u, yl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: kc,
    useCacheRefresh: X0,
    useEffectEvent: q0
  };
  function oi(l, t, u, a) {
    t = l.memoizedState, u = u(a, t), u = u == null ? t : w({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var si = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var a = St(), e = Hu(a);
      e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ft(t, l, a), je(t, l, a));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var a = St(), e = Hu(a);
      e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Cu(l, e, a), t !== null && (ft(t, l, a), je(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = St(), a = Hu(u);
      a.tag = 2, t != null && (a.callback = t), t = Cu(l, a, u), t !== null && (ft(t, l, u), je(t, l, u));
    }
  };
  function w0(l, t, u, a, e, n, f) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Ae(u, a) || !Ae(e, n) : !0;
  }
  function F0(l, t, u, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && si.enqueueReplaceState(t, t.state, null);
  }
  function ha(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var a in t)
        a !== "ref" && (u[a] = t[a]);
    }
    if (l = l.defaultProps) {
      u === t && (u = w({}, u));
      for (var e in l)
        u[e] === void 0 && (u[e] = l[e]);
    }
    return u;
  }
  function $0(l) {
    Cn(l);
  }
  function W0(l) {
    console.error(l);
  }
  function I0(l) {
    Cn(l);
  }
  function ff(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function k0(l, t, u) {
    try {
      var a = l.onCaughtError;
      a(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function di(l, t, u) {
    return u = Hu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      ff(l, t);
    }, u;
  }
  function P0(l) {
    return l = Hu(l), l.tag = 3, l;
  }
  function ld(l, t, u, a) {
    var e = u.type.getDerivedStateFromError;
    if (typeof e == "function") {
      var n = a.value;
      l.payload = function() {
        return e(n);
      }, l.callback = function() {
        k0(t, u, a);
      };
    }
    var f = u.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (l.callback = function() {
      k0(t, u, a), typeof e != "function" && (Xu === null ? Xu = /* @__PURE__ */ new Set([this]) : Xu.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Fr(l, t, u, a, e) {
    if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = u.alternate, t !== null && ia(
        t,
        u,
        e,
        !0
      ), u = Kl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return Wl === null ? Df() : u.alternate === null && Ml === 0 && (Ml = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Jn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), $i(l, a, e)), !1;
          case 22:
            return u.flags |= 65536, a === Jn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : u.add(a)), $i(l, a, e)), !1;
        }
        throw Error(m(435, u.tag));
      }
      return $i(l, a, e), Df(), !1;
    }
    if (J)
      return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Rc && (l = Error(m(422), { cause: a }), qe(Ot(l, u)))) : (a !== Rc && (t = Error(m(423), {
        cause: a
      }), qe(
        Ot(t, u)
      )), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = Ot(a, u), e = di(
        l.stateNode,
        a,
        e
      ), Xc(l, e), Ml !== 4 && (Ml = 2)), !1;
    var n = Error(m(520), { cause: a });
    if (n = Ot(n, u), Fe === null ? Fe = [n] : Fe.push(n), Ml !== 4 && (Ml = 2), t === null) return !0;
    a = Ot(a, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = e & -e, u.lanes |= l, l = di(u.stateNode, a, l), Xc(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xu === null || !Xu.has(n))))
            return u.flags |= 65536, e &= -e, u.lanes |= e, e = P0(e), ld(
              e,
              l,
              u,
              a
            ), Xc(u, e), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var vi = Error(m(461)), Hl = !1;
  function jl(l, t, u, a) {
    t.child = l === null ? e0(t, null, u, a) : ra(
      t,
      l.child,
      u,
      a
    );
  }
  function td(l, t, u, a, e) {
    u = u.render;
    var n = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var c in a)
        c !== "ref" && (f[c] = a[c]);
    } else f = a;
    return oa(t), a = Fc(
      l,
      t,
      u,
      f,
      n,
      e
    ), c = $c(), l !== null && !Hl ? (Wc(l, t, e), yu(l, t, e)) : (J && c && Ln(t), t.flags |= 1, jl(l, t, a, e), t.child);
  }
  function ud(l, t, u, a, e) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Mc(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, ad(
        l,
        t,
        n,
        a,
        e
      )) : (l = Bn(
        u.type,
        null,
        a,
        t,
        t.mode,
        e
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !bi(l, e)) {
      var f = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Ae, u(f, a) && l.ref === t.ref)
        return yu(l, t, e);
    }
    return t.flags |= 1, l = ou(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ad(l, t, u, a, e) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Ae(n, a) && l.ref === t.ref)
        if (Hl = !1, t.pendingProps = a = n, bi(l, e))
          (l.flags & 131072) !== 0 && (Hl = !0);
        else
          return t.lanes = l.lanes, yu(l, t, e);
    }
    return mi(
      l,
      t,
      u,
      a,
      e
    );
  }
  function ed(l, t, u, a) {
    var e = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (a = t.child = l.child, e = 0; a !== null; )
            e = e | a.lanes | a.childLanes, a = a.sibling;
          a = e & ~n;
        } else a = 0, t.child = null;
        return nd(
          l,
          t,
          n,
          u,
          a
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Zn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? c0(t, n) : Vc(), i0(t);
      else
        return a = t.lanes = 536870912, nd(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          a
        );
    } else
      n !== null ? (Zn(t, n.cachePool), c0(t, n), Yu(), t.memoizedState = null) : (l !== null && Zn(t, null), Vc(), Yu());
    return jl(l, t, e, u), t.child;
  }
  function Xe(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function nd(l, t, u, a, e) {
    var n = Bc();
    return n = n === null ? null : { parent: Ul._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Zn(t, null), Vc(), i0(t), l !== null && ia(l, t, a, !0), t.childLanes = e, null;
  }
  function cf(l, t) {
    return t = of(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function fd(l, t, u) {
    return ra(t, l.child, null, u), l = cf(t, t.pendingProps), l.flags |= 2, rt(t), t.memoizedState = null, l;
  }
  function $r(l, t, u) {
    var a = t.pendingProps, e = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (J) {
        if (a.mode === "hidden")
          return l = cf(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Xe(null, l);
        if (Kc(t), (l = Tl) ? (l = Hv(
          l,
          Mt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Au !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Vs(l), u.return = t, t.child = u, Ql = t, Tl = null)) : l = null, l === null) throw Du(t);
        return t.lanes = 536870912, null;
      }
      return cf(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var f = n.dehydrated;
      if (Kc(t), e)
        if (t.flags & 256)
          t.flags &= -257, t = fd(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(m(558));
      else if (Hl || ia(l, t, u, !1), e = (u & l.childLanes) !== 0, Hl || e) {
        if (ju.current === null) {
          if (a = gl, a !== null && (f = Jo(a, u), f !== 0 && f !== n.retryLane))
            throw n.retryLane = f, ea(l, f), ft(a, l, f), vi;
          Df();
        }
        t = fd(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, Tl = qt(f.nextSibling), Ql = t, J = !0, Mu = null, Mt = !1, l !== null && Js(t, l), t = cf(t, a), t.flags |= 134221824;
      return t;
    }
    return l = ou(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ja(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(m(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function mi(l, t, u, a, e) {
    return oa(t), u = Fc(
      l,
      t,
      u,
      a,
      void 0,
      e
    ), a = $c(), l !== null && !Hl ? (Wc(l, t, e), yu(l, t, e)) : (J && a && Ln(t), t.flags |= 1, jl(l, t, u, e), t.child);
  }
  function cd(l, t, u, a, e, n) {
    return oa(t), t.updateQueue = null, u = s0(
      t,
      a,
      u,
      e
    ), o0(l), a = $c(), l !== null && !Hl ? (Wc(l, t, n), yu(l, t, n)) : (J && a && Ln(t), t.flags |= 1, jl(l, t, u, n), t.child);
  }
  function id(l, t, u, a, e) {
    if (oa(t), t.stateNode === null) {
      var n = Ya, f = u.contextType;
      typeof f == "object" && f !== null && (n = Zl(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = si, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Lc(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Zl(f) : Ya, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (oi(
        t,
        u,
        f,
        a
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && si.enqueueReplaceState(n, n.state, null), Ye(t, a, n, e), xe(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, i = ha(u, c);
      n.props = i;
      var y = n.context, S = u.contextType;
      f = Ya, typeof S == "object" && S !== null && (f = Zl(S));
      var E = u.getDerivedStateFromProps;
      S = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || y !== f) && F0(
        t,
        n,
        a,
        f
      ), Ru = !1;
      var v = t.memoizedState;
      n.state = v, Ye(t, a, n, e), xe(), y = t.memoizedState, c || v !== y || Ru ? (typeof E == "function" && (oi(
        t,
        u,
        E,
        a
      ), y = t.memoizedState), (i = Ru || w0(
        t,
        u,
        i,
        a,
        v,
        y,
        f
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = f, a = i) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Gc(l, t), f = t.memoizedProps, S = ha(u, f), n.props = S, E = t.pendingProps, v = n.context, y = u.contextType, i = Ya, typeof y == "object" && y !== null && (i = Zl(y)), c = u.getDerivedStateFromProps, (y = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || v !== i) && F0(
        t,
        n,
        a,
        i
      ), Ru = !1, v = t.memoizedState, n.state = v, Ye(t, a, n, e), xe();
      var g = t.memoizedState;
      f !== E || v !== g || Ru || l !== null && l.dependencies !== null && pn(l.dependencies) ? (typeof c == "function" && (oi(
        t,
        u,
        c,
        a
      ), g = t.memoizedState), (S = Ru || w0(
        t,
        u,
        S,
        a,
        v,
        g,
        i
      ) || l !== null && l.dependencies !== null && pn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, i), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        i
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = i, a = S) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && v === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Ja(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ra(
      t,
      l.child,
      null,
      e
    ), t.child = ra(
      t,
      null,
      u,
      e
    )) : jl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = yu(
      l,
      t,
      e
    ), l;
  }
  function od(l, t, u, a) {
    return fa(), t.flags |= 256, jl(l, t, u, a), t.child;
  }
  var ri = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yi(l) {
    return { baseLanes: l, cachePool: ks() };
  }
  function hi(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= gt), l;
  }
  function sd(l, t, u) {
    var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f;
    if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Jl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (J) {
        if (e ? xu(t) : Yu(), (l = Tl) ? (l = Hv(
          l,
          Mt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Au !== null ? { id: Kt, overflow: Jt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Vs(l), u.return = t, t.child = u, Ql = t, Tl = null)) : l = null, l === null) throw Du(t);
        return ho(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, e ? (Yu(), e = t.mode, n = of(
        { mode: "hidden", children: n },
        e
      ), a = na(
        a,
        e,
        u,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = yi(u), a.childLanes = hi(
        l,
        f,
        u
      ), t.memoizedState = ri, Xe(null, a)) : (xu(t), gi(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var i = c.dehydrated;
      if (i !== null)
        return Wr(
          l,
          t,
          n,
          f,
          a,
          i,
          c,
          u
        );
    }
    return e ? (Yu(), e = a.fallback, n = t.mode, c = l.child, i = c.sibling, a = ou(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, i !== null ? e = ou(i, e) : (e = na(
      e,
      n,
      u,
      null
    ), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, Xe(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = yi(u) : (n = e.cachePool, n !== null ? (c = Ul._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = ks(), e = {
      baseLanes: e.baseLanes | u,
      cachePool: n
    }), a.memoizedState = e, a.childLanes = hi(
      l,
      f,
      u
    ), t.memoizedState = ri, Xe(l.child, a)) : (xu(t), u = l.child, l = u.sibling, u = ou(u, {
      mode: "visible",
      children: a.children
    }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function gi(l, t) {
    return t = of(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function of(l, t) {
    return l = ut(22, l, null, t), l.lanes = 0, l;
  }
  function sf(l, t, u) {
    return ra(t, l.child, null, u), l = gi(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Wr(l, t, u, a, e, n, f, c) {
    if (u)
      return t.flags & 256 ? (xu(t), t.flags &= -257, sf(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Yu(), t.child = l.child, t.flags |= 128, null) : (Yu(), n = e.fallback, f = t.mode, e = of(
        { mode: "visible", children: e.children },
        f
      ), n = na(
        n,
        f,
        c,
        null
      ), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, ra(t, l.child, null, c), e = t.child, e.memoizedState = yi(c), e.childLanes = hi(
        l,
        a,
        c
      ), t.memoizedState = ri, Xe(null, e));
    if (xu(t), ho(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var i = a.dgst;
      return a = i, a !== "" && (e = Error(m(419)), e.stack = "", e.digest = a, qe({ value: e, source: null, stack: null })), sf(
        l,
        t,
        c
      );
    }
    if (Hl || ia(l, t, c, !1), a = (c & l.childLanes) !== 0, Hl || a) {
      if (ju.current !== null)
        return sf(
          l,
          t,
          c
        );
      if (a = gl, a !== null && (e = Jo(
        a,
        c
      ), e !== 0 && e !== f.retryLane))
        throw f.retryLane = e, ea(l, e), ft(a, l, e), vi;
      return yo(n) || Df(), sf(
        l,
        t,
        c
      );
    }
    return yo(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, Tl = qt(n.nextSibling), Ql = t, J = !0, Mu = null, Mt = !1, l !== null && Js(t, l), t = gi(
      t,
      e.children
    ), t.flags |= 134221824, t);
  }
  function dd(l, t, u) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Xn(l.return, t, u);
  }
  function vd(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Wn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function df(l, t, u, a, e, n) {
    var f = l.memoizedState;
    f === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: u,
      tailMode: e,
      treeForkCount: n
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n);
  }
  function Si(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function Ti(l, t, u) {
    var a = t.pendingProps, e = a.revealOrder, n = a.tail;
    a = a.children;
    var f = Jl.current;
    if (t.flags & 128)
      return Be(t, f), null;
    var c = (f & 2) !== 0;
    if (c ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Be(t, f), e === "backwards" && l !== null ? (Si(l), jl(l, t, a, u), Si(l)) : jl(l, t, a, u), a = J ? De : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && dd(l, u, t);
        else if (l.tag === 19)
          dd(l, u, t);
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
    switch (e) {
      case "backwards":
        u = vd(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, Si(t)), df(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, e = t.child, t.child = null; e !== null; ) {
          if (l = e.alternate, l !== null && Wn(l) === null) {
            t.child = e;
            break;
          }
          l = e.sibling, e.sibling = u, u = e, e = l;
        }
        df(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "together":
        df(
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
        u = vd(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), df(
          t,
          !1,
          e,
          u,
          n,
          a
        );
    }
    return t.child;
  }
  function md(l, t, u) {
    var a = t.pendingProps;
    return qu(t, t.type, a.value), jl(l, t, a.children, u), t.child;
  }
  function yu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Gu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (ia(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(m(153));
    if (t.child !== null) {
      for (l = t.child, u = ou(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = ou(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function bi(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && pn(l)));
  }
  function Ir(l, t, u) {
    switch (t.tag) {
      case 3:
        yn(t, t.stateNode.containerInfo), qu(t, Ul, l.memoizedState.cache), fa();
        break;
      case 27:
      case 5:
        wf(t);
        break;
      case 4:
        yn(t, t.stateNode.containerInfo);
        break;
      case 10:
        qu(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Kc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return xu(t), t.flags |= 128, null;
          a = ia(
            l,
            t,
            u,
            !1
          );
          var e = t.child.childLanes;
          return a || (u & e) !== 0 ? sd(l, t, u) : (xu(t), l = yu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        xu(t);
        break;
      case 19:
        if (t.flags & 128)
          return Ti(
            l,
            t,
            u
          );
        if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (ia(
          l,
          t,
          u,
          !1
        ), a = (u & t.childLanes) !== 0), e) {
          if (a)
            return Ti(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), Be(t, Jl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ed(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        qu(t, Ul, l.memoizedState.cache);
    }
    return yu(l, t, u);
  }
  function rd(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Hl = !0;
      else {
        if (!bi(l, u) && (t.flags & 128) === 0)
          return Hl = !1, Ir(
            l,
            t,
            u
          );
        Hl = (l.flags & 131072) !== 0;
      }
    else
      Hl = !1, J && (t.flags & 1048576) !== 0 && Ks(t, De, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = va(t.elementType), t.type = l, typeof l == "function")
            Mc(l) ? (a = ha(l, a), t.tag = 1, t = id(
              null,
              t,
              l,
              a,
              u
            )) : (t.tag = 0, t = mi(
              null,
              t,
              l,
              a,
              u
            ));
          else {
            if (l != null) {
              var e = l.$$typeof;
              if (e === A) {
                t.tag = 11, t = td(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === hl) {
                t.tag = 14, t = ud(
                  null,
                  t,
                  l,
                  a,
                  u
                );
                break l;
              } else if (e === Yl) {
                t.tag = 10, t.type = l, t = md(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(m(306, t, ""));
          }
        }
        return t;
      case 0:
        return mi(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return a = t.type, e = ha(
          a,
          t.pendingProps
        ), id(
          l,
          t,
          a,
          e,
          u
        );
      case 3:
        l: {
          if (yn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(m(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          e = n.element, Gc(l, t), Ye(t, a, null, u);
          var f = t.memoizedState;
          if (a = f.cache, qu(t, Ul, a), a !== n.cache && jc(
            t,
            [Ul],
            u,
            !0
          ), xe(), a = f.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = od(
                l,
                t,
                a,
                u
              );
              break l;
            } else if (a !== e) {
              e = Ot(
                Error(m(424)),
                t
              ), qe(e), t = od(
                l,
                t,
                a,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Tl = qt(l.firstChild), Ql = t, J = !0, Mu = null, Mt = !0, u = e0(
                t,
                null,
                a,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
          else {
            if (fa(), a === e) {
              t = yu(
                l,
                t,
                u
              );
              break l;
            }
            jl(l, t, a, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ja(l, t), l === null ? (u = Lv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : J || (t.stateNode = Sv(
          t.type,
          t.pendingProps,
          Eu.current,
          t
        )) : t.memoizedState = Lv(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return wf(t), l === null && J && (a = t.stateNode = xv(
          t.type,
          t.pendingProps,
          Eu.current
        ), Ql = t, Mt = !0, e = Tl, Zu(t.type) ? (go = e, Tl = qt(a.firstChild)) : Tl = e), jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Ja(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && J && ((e = a = Tl) && (a = Ky(
          a,
          t.type,
          t.pendingProps,
          Mt
        ), a !== null ? (t.stateNode = a, Ql = t, Tl = qt(a.firstChild), Mt = !1, e = !0) : e = !1), e || Du(t)), wf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, co(e, n) ? a = null : f !== null && co(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Fc(
          l,
          t,
          Gr,
          null,
          null,
          u
        ), se._currentValue = e), Ja(l, t), jl(l, t, a, u), t.child;
      case 6:
        return l === null && J && ((l = u = Tl) && (u = Jy(
          u,
          t.pendingProps,
          Mt
        ), u !== null ? (t.stateNode = u, Ql = t, Tl = null, l = !0) : l = !1), l || Du(t)), null;
      case 13:
        return sd(l, t, u);
      case 4:
        return yn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ra(
          t,
          null,
          a,
          u
        ) : jl(l, t, a, u), t.child;
      case 11:
        return td(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return a = t.pendingProps, Ja(l, t), jl(l, t, a, u), t.child;
      case 8:
        return jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return md(l, t, u);
      case 9:
        return e = t.type._context, a = t.pendingProps.children, oa(t), e = Zl(e), a = a(e), t.flags |= 1, jl(l, t, a, u), t.child;
      case 14:
        return ud(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return ad(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return Ti(l, t, u);
      case 31:
        return $r(l, t, u);
      case 22:
        return ed(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return oa(t), a = Zl(Ul), l === null ? (e = Bc(), e === null && (e = gl, n = xc(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, Lc(t), qu(t, Ul, e)) : ((l.lanes & u) !== 0 && (Gc(l, t), Ye(t, null, null, u), xe()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), qu(t, Ul, a)) : (a = n.cache, qu(t, Ul, a), a !== e.cache && jc(
          t,
          [Ul],
          u,
          !0
        ))), jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && Ln(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ja(l, t), jl(l, t, a.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(m(156, t.tag));
  }
  function hu(l) {
    l.flags |= 4;
  }
  function Ei(l, t, u, a, e) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Vv(t, a) : Vv(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (e & 335544128) === e)
        if (l.stateNode.complete) l.flags |= 8192;
        else if ($d()) l.flags |= 8192;
        else
          throw ma = Jn, Qc;
    } else l.flags &= -16777217;
  }
  function yd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Zv(t))
      if ($d()) l.flags |= 8192;
      else
        throw ma = Jn, Qc;
  }
  function vf(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Vo() : 536870912, l.lanes |= t, Ia |= t);
  }
  function pe(l, t) {
    if (!J)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, a = null; u !== null; )
            u.alternate !== null && (a = u), u = u.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function bl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0;
    if (t)
      for (var e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
      for (e = l.child; e !== null; )
        u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling;
    return l.subtreeFlags |= a, l.childLanes = u, t;
  }
  function kr(l, t, u) {
    var a = t.pendingProps;
    switch (Uc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return bl(t), null;
      case 1:
        return bl(t), null;
      case 3:
        return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), vu(Ul), _a(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (La(t) ? hu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Hc())), bl(t), null;
      case 26:
        var e = t.type, n = t.memoizedState;
        return l === null ? (hu(t), n !== null ? (bl(t), yd(t, n)) : (bl(t), Ei(
          t,
          e,
          null,
          a,
          u
        ))) : n ? n !== l.memoizedState ? (hu(t), bl(t), yd(t, n)) : (bl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && hu(t), bl(t), Ei(
          t,
          e,
          l,
          a,
          u
        )), null;
      case 27:
        if (hn(t), u = Eu.current, e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && hu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, La(t) ? ws(t) : (l = xv(e, a, u), t.stateNode = l, hu(t));
        }
        return bl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (hn(t), e = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && hu(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(m(166));
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, La(t))
            ws(t);
          else {
            var f = Pe(
              Eu.current
            );
            switch (n) {
              case 1:
                n = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  e
                );
                break;
              case 2:
                n = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  e
                );
                break;
              default:
                switch (e) {
                  case "svg":
                    n = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      e
                    );
                    break;
                  case "math":
                    n = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      e
                    );
                    break;
                  case "script":
                    n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                }
            }
            n[Vl] = t, n[tt] = a;
            l: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                n.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break l;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break l;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = n;
            l: switch (Fl(n, e, a), e) {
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
            a && hu(t);
          }
        }
        return bl(t), t.subtreeFlags &= -33554433, Ei(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && hu(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(m(166));
          if (l = Eu.current, La(t)) {
            if (l = t.stateNode, u = t.memoizedProps, a = null, e = Ql, e !== null)
              switch (e.tag) {
                case 27:
                case 5:
                  a = e.memoizedProps;
              }
            l[Vl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || rv(l.nodeValue, u)), l || Du(t, !0);
          } else
            l = Pe(l).createTextNode(
              a
            ), l[Vl] = t, t.stateNode = l;
        }
        return bl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = La(t), u !== null) {
            if (l === null) {
              if (!a) throw Error(m(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(m(557));
              l[Vl] = t;
            } else
              fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), l = !1;
          } else
            u = Hc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (rt(t), t) : (rt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(m(558));
        }
        return bl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (e = La(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!e) throw Error(m(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(m(317));
              e[Vl] = t;
            } else
              fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), e = !1;
          } else
            e = Hc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
          if (!e)
            return t.flags & 256 ? (rt(t), t) : (rt(t), null);
        }
        return rt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), vf(t, t.updateQueue), bl(t), null);
      case 4:
        return _a(), l === null && uo(t.stateNode.containerInfo), t.flags |= 67108864, bl(t), null;
      case 10:
        return vu(t.type), bl(t), null;
      case 19:
        if (Jc(t), a = t.memoizedState, a === null) return bl(t), null;
        if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (e) pe(a, !1);
          else {
            if (Ml !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Wn(l), n !== null) {
                  for (t.flags |= 128, pe(a, !1), l = n.updateQueue, t.updateQueue = l, vf(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    ps(u, l), u = u.sibling;
                  return Be(
                    t,
                    Jl.current & 1 | 2
                  ), J && su(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ot() > Of && (t.flags |= 128, e = !0, pe(a, !1), t.lanes = 4194304);
          }
        else {
          if (!e)
            if (l = Wn(n), l !== null) {
              if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, vf(t, l), pe(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !J)
                return bl(t), null;
            } else
              2 * ot() - a.renderingStartTime > Of && u !== 536870912 && (t.flags |= 128, e = !0, pe(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ot(), l.sibling = null, n = Jl.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || J ? Be(t, n) : (u = n, Sl(Kl, t), Sl(Jl, u), Wl === null && (Wl = t)), J && su(t, a.treeForkCount), l;
        }
        return bl(t), null;
      case 22:
      case 23:
        return rt(t), Zc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (bl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : bl(t), u = t.updateQueue, u !== null && vf(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && pl(da), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), vu(Ul), bl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, bl(t), null;
    }
    throw Error(m(156, t.tag));
  }
  function Pr(l, t) {
    switch (Uc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return vu(Ul), _a(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return hn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (rt(t), t.alternate === null)
            throw Error(m(340));
          fa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (rt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(m(340));
          fa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Jc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _a(), null;
      case 10:
        return vu(t.type), null;
      case 22:
      case 23:
        return rt(t), Zc(), l !== null && pl(da), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return vu(Ul), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function hd(l, t) {
    switch (Uc(t), t.tag) {
      case 3:
        vu(Ul), _a();
        break;
      case 26:
      case 27:
      case 5:
        hn(t);
        break;
      case 4:
        _a();
        break;
      case 31:
        t.memoizedState !== null && rt(t);
        break;
      case 13:
        rt(t);
        break;
      case 19:
        Jc(t);
        break;
      case 10:
        vu(t.type);
        break;
      case 22:
      case 23:
        rt(t), Zc(), l !== null && pl(da);
        break;
      case 24:
        vu(Ul);
    }
  }
  function Ve(l, t) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var e = a.next;
        u = e;
        do {
          if ((u.tag & l) === l) {
            a = void 0;
            var n = u.create, f = u.inst;
            a = n(), f.destroy = a;
          }
          u = u.next;
        } while (u !== e);
      }
    } catch (c) {
      ml(t, t.return, c);
    }
  }
  function Bu(l, t, u) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var n = e.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var f = a.inst, c = f.destroy;
            if (c !== void 0) {
              f.destroy = void 0, e = t;
              var i = u, y = c;
              try {
                y();
              } catch (S) {
                ml(
                  e,
                  i,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      ml(t, t.return, S);
    }
  }
  function gd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        f0(t, u);
      } catch (a) {
        ml(l, l.return, a);
      }
    }
  }
  function Sd(l, t, u) {
    u.props = ha(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (a) {
      ml(l, t, a);
    }
  }
  function wt(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var e = l.stateNode, n = cu(l.memoizedProps, e);
            (e.ref === null || e.ref.name !== n) && (e.ref = Nv(n)), a = e.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var f = new Tt(l);
              T(
                l.child,
                !1,
                Vy,
                f,
                void 0,
                void 0
              ), l.stateNode = f;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
      }
    } catch (c) {
      ml(l, t, c);
    }
  }
  function wl(l, t) {
    var u = l.ref, a = l.refCleanup;
    if (u !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (e) {
          ml(l, t, e);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (e) {
          ml(l, t, e);
        }
      else u.current = null;
  }
  function mf(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        Rv(
          l.stateNode,
          t[u]
        );
  }
  function Td(l) {
    for (var t = l.return; t !== null && (_i(t) && Rv(l.stateNode, t.stateNode), !zi(t)); )
      t = t.return;
  }
  function Ze(l) {
    for (var t = l.return; t !== null && (_i(t) && Zy(l.stateNode, t.stateNode), !zi(t)); )
      t = t.return;
  }
  function zi(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function _i(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function Oi(l) {
    var t = l.type, u = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && a.focus();
          break l;
        case "img":
          u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
      }
    } catch (e) {
      ml(l, l.return, e);
    }
  }
  function Ni(l, t, u) {
    try {
      var a = l.stateNode;
      Ny(a, l.type, u, t), a[tt] = t;
    } catch (e) {
      ml(l, l.return, e);
    }
  }
  function bd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Zu(l.type) || l.tag === 4;
  }
  function Ai(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || bd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Zu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Mi(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Zt)), mf(l, a), ul = !0;
    else if (e !== 4 && (e === 27 && (mf(l, a), a = null, Zu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Mi(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        Mi(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function rf(l, t, u, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), mf(l, a), ul = !0;
    else if (e !== 4 && (e === 27 && (mf(l, a), a = null, Zu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (rf(
        l,
        t,
        u,
        a
      ), l = l.sibling; l !== null; )
        rf(
          l,
          t,
          u,
          a
        ), l = l.sibling;
  }
  function Ed(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var a = l.type, e = t.attributes; e.length; )
        t.removeAttributeNode(e[0]);
      Fl(t, a, u), t[Vl] = l, t[tt] = u;
    } catch (n) {
      ml(l, l.return, n);
    }
  }
  var yf = !1, yt = null;
  function zd(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (yf = !0);
  }
  var Ft = null;
  function _d() {
    var l = Ft;
    return Ft = null, l;
  }
  var at = 0;
  function wa(l, t, u, a, e) {
    return at = 0, Od(
      l.child,
      t,
      u,
      a,
      e
    );
  }
  function Od(l, t, u, a, e) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (a !== null) {
          var c = so(f);
          a.push(c), c.view && (n = !0);
        } else
          n || so(f).view && (n = !0);
        yf = !0, _v(
          f,
          at === 0 ? t : t + "_" + at,
          u
        ), at++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || Od(
        l.child,
        t,
        u,
        a,
        e
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function $t(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Ov(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function hf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (hf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(m(544));
          var u = t.name;
          t = iu(t.default, t.share), t !== "none" && (wa(
            l,
            u,
            t,
            null,
            !1
          ) || $t(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Di(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, a = l.memoizedProps, e = cu(a, u), n = iu(
        a.default,
        u.paired ? a.share : a.enter
      );
      n !== "none" ? wa(l, e, n, null, !1) ? (hf(l), u.paired || t || te(l, a.onEnter)) : $t(l.child, !1) : hf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Di(l, t), l = l.sibling;
    else hf(l);
  }
  function qi(l) {
    if (yt !== null && yt.size !== 0) {
      var t = yt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, a = u.name;
              if (a != null && a !== "auto") {
                var e = t.get(a);
                if (e !== void 0) {
                  var n = iu(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (wa(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, e.paired = n, n.paired = e, te(l, u.onShare)) : $t(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            qi(l);
          }
          l = l.sibling;
        }
    }
  }
  function Ui(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = cu(t, l.stateNode), a = yt !== null ? yt.get(u) : void 0, e = iu(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      e !== "none" && (wa(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, yt.delete(u), te(l, t.onShare)) : te(l, t.onExit) : $t(l.child, !1)), yt !== null && qi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ui(l), l = l.sibling;
    else
      yt !== null && qi(l);
  }
  function Nd(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = cu(t, l.stateNode);
        t = iu(t.default, t.update), l.flags &= -5, t !== "none" && wa(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Nd(l);
      l = l.sibling;
    }
  }
  function Ri(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          Ri(l);
        }
        l = l.sibling;
      }
  }
  function gf(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), Ri(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        gf(l), l = l.sibling;
    else Ri(l);
  }
  function Ad(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Ad(l), l = l.sibling;
  }
  function Hi(l, t, u, a, e, n, f) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (n !== null && at < n.length) {
          var y = n[at], S = so(i);
          (y.view || S.view) && (c = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (S.clip) E = !0;
            else {
              E = y.rect;
              var v = S.rect;
              E = E.y !== v.y || E.x !== v.x || E.height !== v.height || E.width !== v.width;
            }
          E && (l.flags |= 4), S.abs ? S = !y.abs : (y = y.rect, S = S.rect, S = y.height !== S.height || y.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && _v(
          i,
          at === 0 ? u : u + "_" + at,
          e
        ), c && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          i,
          at === 0 ? a : a + "_" + at,
          t.memoizedProps
        )), at++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : Hi(
        l,
        t.child,
        u,
        a,
        e,
        n,
        f
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Md(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, a = l.stateNode, e = cu(u, a), n = iu(u.default, u.update), f;
        f = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        at = 0, e = Hi(
          a,
          c,
          e,
          e,
          n,
          f,
          !1
        ), (l.flags & 4) !== 0 && e && te(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Md(l);
      l = l.sibling;
    }
  }
  var Ll = !1, ol = !1, Wt = !1, Ci = !1, Dd = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, It = !1, Ke = !1, Sf = !1, ji = !1;
  function ly(l, t, u) {
    if (l = l.containerInfo, no = de, l = Hs(l), bc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var n = e.anchorOffset, f = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, i = -1, y = -1, S = 0, E = 0, v = l, g = null;
            t: for (; ; ) {
              for (var O; v !== a || n !== 0 && v.nodeType !== 3 || (i = c + n), v !== f || e !== 0 && v.nodeType !== 3 || (y = c + e), v.nodeType === 3 && (c += v.nodeValue.length), (O = v.firstChild) !== null; )
                g = v, v = O;
              for (; ; ) {
                if (v === l) break t;
                if (g === a && ++S === n && (i = c), g === f && ++E === e && (y = c), (O = v.nextSibling) !== null) break;
                v = g, g = v.parentNode;
              }
              v = O;
            }
            a = i === -1 || y === -1 ? null : { start: i, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (fo = { focusedElem: l, selectionRange: a }, de = !1, u = (u & 335544064) === u, Gl = t, t = u ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, u && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          u && Ui(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && zd(l), Tf(u);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && u && Ui(a), Tf(u);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            u && zd(l), Tf(u);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (u && Nd(l), Tf(u));
      }
    }
    yt = null;
  }
  function Tf(l) {
    for (; Gl !== null; ) {
      var t = Gl, u = l, a = t.alternate, e = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((e & 1024) !== 0 && a !== null) {
            u = void 0, e = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var f = ha(
                t.type,
                e
              );
              u = n.getSnapshotBeforeUpdate(
                f,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (c) {
              ml(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((e & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
              ro(a);
            else if (u === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ro(a);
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
          u && a !== null && (u = cu(
            a.memoizedProps,
            a.stateNode
          ), e = t.memoizedProps, e = iu(e.default, e.update), e !== "none" && wa(
            a,
            u,
            e,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((e & 1024) !== 0) throw Error(m(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function qd(l, t, u) {
    var a = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        kt(l, u), a & 4 && Ve(5, u);
        break;
      case 1:
        if (kt(l, u), a & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (f) {
              ml(u, u.return, f);
            }
          else {
            var e = ha(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                e,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              ml(
                u,
                u.return,
                f
              );
            }
          }
        a & 64 && gd(u), a & 512 && wt(u, u.return);
        break;
      case 3:
        if (kt(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            f0(l, t);
          } catch (f) {
            ml(u, u.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ed(u);
      case 26:
      case 5:
        kt(l, u), t === null && a & 4 && Oi(u), a & 512 && wt(u, u.return);
        break;
      case 12:
        kt(l, u);
        break;
      case 31:
        kt(l, u), a & 4 && Cd(l, u);
        break;
      case 13:
        kt(l, u), a & 4 && jd(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = vy.bind(
          null,
          u
        ), wy(l, u))));
        break;
      case 22:
        if (a = u.memoizedState !== null || Ll, !a) {
          var n = t !== null && t.memoizedState !== null || ol;
          t = Ll, e = ol, Ll = a, (ol = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), xt(
            l,
            u,
            a
          )) : kt(l, u), Ll = t, ol = e;
        }
        break;
      case 30:
        kt(l, u), a & 512 && wt(u, u.return);
        break;
      case 7:
        a & 512 && wt(u, u.return);
      default:
        kt(l, u);
    }
  }
  function xi(l, t) {
    for (l = l.child; l !== null; )
      Ud(l, t), l = l.sibling;
  }
  function Ud(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var a = u.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
            e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (i) {
          ml(l, l.return, i);
        }
        Yi(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, ul = !0;
        } catch (i) {
          ml(l, l.return, i);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? zv(c, !0) : zv(l.stateNode, !1);
        } catch (i) {
          ml(l, l.return, i);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && xi(l, t);
        break;
      default:
        xi(l, t);
    }
  }
  function Yi(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, a = t;
          switch (u.tag) {
            case 4:
              Ud(u, a);
              break l;
            case 22:
              u.memoizedState === null && Yi(u, a);
              break l;
            default:
              Yi(u, a);
          }
        }
        l = l.sibling;
      }
  }
  function Rd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Rd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && _n(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var zl = null, et = !1;
  function Ct(l, t, u) {
    for (u = u.child; u !== null; )
      Hd(l, t, u), u = u.sibling;
  }
  function Hd(l, t, u) {
    if (st && typeof st.onCommitFiberUnmount == "function")
      try {
        st.onCommitFiberUnmount(re, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        ol || wl(u, t), Ct(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !ol && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        ol || wl(u, t), Ze(u);
        var a = zl, e = et;
        Zu(u.type) && (zl = u.stateNode, et = !1), Ct(
          l,
          t,
          u
        ), Yv(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), zl = a, et = e;
        break;
      case 5:
        ol || wl(u, t), Ze(u);
      case 6:
        if (u.tag === 6 && Ze(u), a = zl, e = et, zl = null, Ct(
          l,
          t,
          u
        ), zl = a, et = e, zl !== null)
          if (et)
            try {
              (zl.nodeType === 9 ? zl.body : zl.nodeName === "HTML" ? zl.ownerDocument.body : zl).removeChild(u.stateNode), ul = !0;
            } catch (n) {
              ml(
                u,
                t,
                n
              );
            }
          else
            try {
              zl.removeChild(u.stateNode), ul = !0;
            } catch (n) {
              ml(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        zl !== null && (et ? (l = zl, Ev(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ve(l)) : Ev(zl, u.stateNode));
        break;
      case 4:
        a = zl, e = et, zl = u.stateNode.containerInfo, et = !0, Ct(
          l,
          t,
          u
        ), zl = a, et = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bu(2, u, t), ol || Bu(4, u, t), Ct(
          l,
          t,
          u
        );
        break;
      case 1:
        ol || (wl(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && Sd(
          u,
          t,
          a
        )), Ct(
          l,
          t,
          u
        );
        break;
      case 21:
        Ct(
          l,
          t,
          u
        );
        break;
      case 22:
        ol = (a = ol) || u.memoizedState !== null, Ct(
          l,
          t,
          u
        ), ol = a;
        break;
      case 30:
        wl(u, t), Ct(
          l,
          t,
          u
        );
        break;
      case 7:
        ol || wl(u, t), Ct(
          l,
          t,
          u
        );
        break;
      default:
        Ct(
          l,
          t,
          u
        );
    }
  }
  function Cd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ve(l);
      } catch (u) {
        ml(t, t.return, u);
      }
    }
  }
  function jd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ve(l);
      } catch (u) {
        ml(t, t.return, u);
      }
  }
  function ty(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Dd()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Dd()), t;
      default:
        throw Error(m(435, l.tag));
    }
  }
  function bf(l, t) {
    var u = ty(l);
    t.forEach(function(a) {
      if (!u.has(a)) {
        u.add(a);
        var e = my.bind(null, l, a);
        a.then(e, e);
      }
    });
  }
  function Pl(l, t, u) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var n = a[e], f = l, c = t, i = c;
        l: for (; i !== null; ) {
          switch (i.tag) {
            case 27:
              if (Zu(i.type)) {
                zl = i.stateNode, et = !1;
                break l;
              }
              break;
            case 5:
              zl = i.stateNode, et = !1;
              break l;
            case 3:
            case 4:
              zl = i.stateNode.containerInfo, et = !0;
              break l;
          }
          i = i.return;
        }
        if (zl === null) throw Error(m(160));
        Hd(f, c, n), zl = null, et = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        xd(t, l, u), t = t.sibling;
  }
  var jt = null;
  function xd(l, t, u) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var f = a[n];
            f.ref.impl = f.nextImpl;
          }
        Pl(t, l, u), lt(l), e & 4 && (Bu(3, l, l.return), Ve(3, l), Bu(5, l, l.return));
        break;
      case 1:
        Pl(t, l, u), lt(l), e & 512 && (ol || a === null || wl(a, a.return)), e & 64 && Ll && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = jt, Pl(t, l, u), lt(l), e & 512 && (ol || a === null || wl(a, a.return)), e & 4)
          if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
            if (u === null)
              if (l.stateNode === null)
                if (Ll)
                  l.stateNode = Sv(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = e.getElementsByTagName("title")[0], (!a || a[ge] || a[Vl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(
                          a,
                          e.querySelector("head > title")
                        )), Fl(a, t, u), a[Vl] = l, Bl(a), t = a;
                        break l;
                      case "link":
                        if (n = pv(
                          "link",
                          "href",
                          e
                        ).get(t + (u.href || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Fl(a, t, u), e.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = pv(
                          "meta",
                          "content",
                          e
                        ).get(t + (u.content || ""))) {
                          for (f = 0; f < n.length; f++)
                            if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(f, 1);
                              break t;
                            }
                        }
                        a = e.createElement(t), Fl(a, t, u), e.head.appendChild(a);
                        break;
                      default:
                        throw Error(m(468, t));
                    }
                    a[Vl] = l, Bl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Ll || Eo(n, l.type, l.stateNode);
            else
              l.stateNode = Xv(
                n,
                u,
                l.memoizedProps
              );
          else
            e !== u ? (e === null ? (t = a.stateNode, t === null || ol || t.parentNode.removeChild(t)) : e.count--, u === null ? Ll || Eo(n, l.type, l.stateNode) : Xv(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Ni(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Pl(t, l, u), lt(l), e & 512 && (ol || a === null || wl(a, a.return)), a !== null && e & 4 && Ni(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, Pl(t, l, u), Wt = n, lt(l), e & 512 && (ol || a === null || wl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            qa(t, ""), ul = !0;
          } catch (S) {
            ml(l, l.return, S);
          }
        }
        e & 4 && l.stateNode != null && (t = l.memoizedProps, Ni(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), e & 1024 && (Ci = !0);
        break;
      case 6:
        if (Pl(t, l, u), lt(l), e & 4) {
          if (l.stateNode === null)
            throw Error(m(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, ul = !0;
          } catch (S) {
            ml(l, l.return, S);
          }
        }
        break;
      case 3:
        if (ul = !1, xf = null, n = jt, jt = ln(t.containerInfo), Pl(t, l, u), jt = n, lt(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ve(t.containerInfo);
          } catch (S) {
            ml(l, l.return, S);
          }
        Ci && (Ci = !1, Yd(l)), ul = !1;
        break;
      case 4:
        e = Wt, Wt = Ll, a = us(), n = jt, jt = ln(
          l.stateNode.containerInfo
        ), Pl(t, l, u), lt(l), jt = n, ul && Ke && (Sf = !0), ul = a, Wt = e;
        break;
      case 12:
        Pl(t, l, u), lt(l);
        break;
      case 31:
        Pl(t, l, u), lt(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, bf(l, t)));
        break;
      case 13:
        Pl(t, l, u), lt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (_f = ot()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, bf(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var c = Ll, i = ol, y = Wt;
        Ll = c || n, Wt = y || n, ol = i || f, Pl(t, l, u), ol = i, Wt = y, Ll = c, lt(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || Ll || ol || (t = f || ol, u = Ll, a = ol, Ll = n || Ll, ol = t, Qu(l, 2), Ll = u, ol = a), !n && Wt || xi(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, bf(l, u))));
        break;
      case 19:
        Pl(t, l, u), lt(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, bf(l, t)));
        break;
      case 30:
        e & 512 && (ol || a === null || wl(a, a.return)), e = us(), n = Ke, f = (u & 335544064) === u, c = l.memoizedProps, Ke = f && iu(
          c.default,
          c.update
        ) !== "none", Pl(t, l, u), lt(l), f && a !== null && ul && (l.flags |= 4), Ke = n, ul = e;
        break;
      case 21:
        break;
      case 7:
        e & 512 && (ol || a === null || wl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        Pl(t, l, u), lt(l);
    }
  }
  function lt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, a = l.return; a !== null; ) {
          if (bd(a)) {
            u = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var e = l.return; e !== null; ) {
          if (_i(e)) {
            var n = e.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (zi(e)) break;
          e = e.return;
        }
        var f = a;
        if (u == null) throw Error(m(160));
        switch (u.tag) {
          case 27:
            var c = u.stateNode, i = Ai(l);
            rf(
              l,
              i,
              c,
              f
            );
            break;
          case 5:
            var y = u.stateNode;
            u.flags & 32 && (qa(y, ""), u.flags &= -33);
            var S = Ai(l);
            rf(
              l,
              S,
              y,
              f
            );
            break;
          case 3:
          case 4:
            var E = u.stateNode.containerInfo, v = Ai(l);
            Mi(
              l,
              v,
              E,
              f
            );
            break;
          default:
            throw Error(m(161));
        }
      } catch (g) {
        ml(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Yd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Yd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, de = !0, t.reset(), de = !1), l = l.sibling;
      }
  }
  function Fa(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Bd(t, l), t = t.sibling;
    else Md(t);
  }
  function Bd(l, t) {
    var u = l.alternate;
    if (u === null) Di(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (ji = It = !1, _d(), Fa(t, l), !It && !Sf) {
            if (l = Ft, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                u = l[a];
                var e = l[a + 1];
                Ov(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + e + ")"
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
            )), ji = !0;
          }
          Ft = null;
          break;
        case 5:
          Fa(t, l);
          break;
        case 4:
          a = It, It = !1, Fa(t, l), It && (Sf = !0), It = a;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? Di(l, !1) : Fa(t, l));
          break;
        case 30:
          a = It, e = _d(), It = !1, Fa(t, l), It && (l.flags |= 4);
          var n = l.memoizedProps, f = l.stateNode;
          t = cu(n, f), f = cu(u.memoizedProps, f);
          var c = iu(n.default, n.update);
          c === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, at = 0, t = Hi(
            l,
            u,
            t,
            f,
            c,
            n,
            !0
          ), at !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (te(
            l,
            l.memoizedProps.onUpdate
          ), Ft = e) : e !== null && (e.push.apply(e, Ft), Ft = e), It = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Fa(t, l);
      }
  }
  function kt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        qd(l, t.alternate, t), t = t.sibling;
  }
  function Qu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, a = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Bu(4, u, u.return), Qu(
            u,
            a
          );
          break;
        case 1:
          wl(u, u.return);
          var e = u.stateNode;
          typeof e.componentWillUnmount == "function" && Sd(
            u,
            u.return,
            e
          ), Qu(
            u,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Yv(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          wl(u, u.return), u.tag !== 5 && u.tag !== 27 || Ze(u), Qu(
            u,
            a
          );
          break;
        case 6:
          Ze(u);
          break;
        case 26:
          wl(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || ol || e.parentNode.removeChild(e), Qu(
            u,
            a
          );
          break;
        case 22:
          u.memoizedState === null && Qu(
            u,
            a
          );
          break;
        case 30:
          wl(u, u.return), Qu(
            u,
            a
          );
          break;
        case 7:
          wl(u, u.return);
        default:
          Qu(
            u,
            a
          );
      }
      l = l.sibling;
    }
  }
  function xt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var a = t.alternate, e = l, n = t, f = n.flags, c = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          xt(
            e,
            n,
            u
          ), Ve(4, n);
          break;
        case 1:
          if (xt(
            e,
            n,
            u
          ), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
            try {
              e.componentDidMount();
            } catch (S) {
              ml(a, a.return, S);
            }
          if (a = n, e = a.updateQueue, e !== null) {
            var i = a.stateNode;
            try {
              var y = e.shared.hiddenCallbacks;
              if (y !== null)
                for (e.shared.hiddenCallbacks = null, e = 0; e < y.length; e++)
                  n0(y[e], i);
            } catch (S) {
              ml(a, a.return, S);
            }
          }
          c && f & 64 && gd(n), wt(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && Ed(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Td(n), xt(
            e,
            n,
            u
          ), c && a === null && f & 4 && Oi(n), wt(n, n.return);
          break;
        case 6:
          Td(n);
          break;
        case 26:
          i = n.stateNode, n.memoizedState !== null || i === null || Ll || Eo(
            ln(i.ownerDocument),
            n.type,
            i
          ), xt(
            e,
            n,
            u
          ), c && a === null && f & 4 && Oi(n), wt(n, n.return);
          break;
        case 12:
          xt(
            e,
            n,
            u
          );
          break;
        case 31:
          xt(
            e,
            n,
            u
          ), c && f & 4 && Cd(e, n);
          break;
        case 13:
          xt(
            e,
            n,
            u
          ), c && f & 4 && jd(e, n);
          break;
        case 22:
          n.memoizedState === null && xt(
            e,
            n,
            u
          ), wt(n, n.return);
          break;
        case 30:
          xt(
            e,
            n,
            u
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          xt(
            e,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Bi(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Ue(u));
  }
  function Qi(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ue(l));
  }
  function Dt(l, t, u, a) {
    var e = (u & 335544064) === u;
    if (t.subtreeFlags & (e ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Qd(
          l,
          t,
          u,
          a
        ), t = t.sibling;
    else e && Ad(t);
  }
  function Qd(l, t, u, a) {
    var e = (u & 335544064) === u;
    e && t.alternate === null && t.return !== null && t.return.alternate !== null && gf(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Ve(9, t);
        break;
      case 1:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 3:
        Dt(
          l,
          t,
          u,
          a
        ), e && ji && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ue(n)));
        break;
      case 12:
        if (n & 2048) {
          Dt(
            l,
            t,
            u,
            a
          ), n = t.stateNode;
          try {
            var f = t.memoizedProps, c = f.id, i = f.onPostCommit;
            typeof i == "function" && i(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            ml(t, t.return, y);
          }
        } else
          Dt(
            l,
            t,
            u,
            a
          );
        break;
      case 31:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 13:
        Dt(
          l,
          t,
          u,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, c = t.alternate, t.memoizedState !== null ? (e && c !== null && c.memoizedState === null && gf(c), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : Je(
          l,
          t
        )) : (e && c !== null && c.memoizedState !== null && gf(t), f._visibility & 2 ? Dt(
          l,
          t,
          u,
          a
        ) : (f._visibility |= 2, $a(
          l,
          t,
          u,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Bi(c, t);
        break;
      case 24:
        Dt(
          l,
          t,
          u,
          a
        ), n & 2048 && Qi(t.alternate, t);
        break;
      case 30:
        e && (n = t.alternate, n !== null && ($t(n.child, !0), $t(t.child, !0))), Dt(
          l,
          t,
          u,
          a
        );
        break;
      default:
        Dt(
          l,
          t,
          u,
          a
        );
    }
  }
  function $a(l, t, u, a, e) {
    for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, f = t, c = u, i = a, y = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            n,
            f,
            c,
            i,
            e
          ), Ve(8, f);
          break;
        case 23:
          break;
        case 22:
          var S = f.stateNode;
          f.memoizedState !== null ? S._visibility & 2 ? $a(
            n,
            f,
            c,
            i,
            e
          ) : Je(
            n,
            f
          ) : (S._visibility |= 2, $a(
            n,
            f,
            c,
            i,
            e
          )), e && y & 2048 && Bi(
            f.alternate,
            f
          );
          break;
        case 24:
          $a(
            n,
            f,
            c,
            i,
            e
          ), e && y & 2048 && Qi(f.alternate, f);
          break;
        default:
          $a(
            n,
            f,
            c,
            i,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Je(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, a = t, e = a.flags;
        switch (a.tag) {
          case 22:
            Je(u, a), e & 2048 && Bi(
              a.alternate,
              a
            );
            break;
          case 24:
            Je(u, a), e & 2048 && Qi(a.alternate, a);
            break;
          default:
            Je(u, a);
        }
        t = t.sibling;
      }
  }
  var ga = 8192;
  function Sa(l, t, u) {
    if (l.subtreeFlags & ga)
      for (l = l.child; l !== null; )
        Ld(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Ld(l, t, u) {
    switch (l.tag) {
      case 26:
        Sa(
          l,
          t,
          u
        ), l.flags & ga && (l.memoizedState !== null ? ch(
          u,
          jt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Jv(u, l)));
        break;
      case 5:
        Sa(
          l,
          t,
          u
        ), l.flags & ga && (l = l.stateNode, (t & 335544128) === t && Jv(u, l));
        break;
      case 3:
      case 4:
        var a = jt;
        jt = ln(l.stateNode.containerInfo), Sa(
          l,
          t,
          u
        ), jt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ga, ga = 16777216, Sa(
          l,
          t,
          u
        ), ga = a) : Sa(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & ga) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var e = l.stateNode;
          e.paired = null, yt === null && (yt = /* @__PURE__ */ new Map()), yt.set(a, e);
        }
        Sa(
          l,
          t,
          u
        );
        break;
      default:
        Sa(
          l,
          t,
          u
        );
    }
  }
  function Gd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function we(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Gl = a, pd(
            a,
            l
          );
        }
      Gd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Xd(l), l = l.sibling;
  }
  function Xd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        we(l), l.flags & 2048 && Bu(9, l, l.return);
        break;
      case 3:
        we(l);
        break;
      case 12:
        we(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, Ef(l)) : we(l);
        break;
      default:
        we(l);
    }
  }
  function Ef(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var a = t[u];
          Gl = a, pd(
            a,
            l
          );
        }
      Gd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Bu(8, t, t.return), Ef(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, Ef(t));
          break;
        default:
          Ef(t);
      }
      l = l.sibling;
    }
  }
  function pd(l, t) {
    for (; Gl !== null; ) {
      var u = Gl;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Bu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var a = u.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ue(u.memoizedState.cache);
      }
      if (a = u.child, a !== null) a.return = u, Gl = a;
      else
        l: for (u = l; Gl !== null; ) {
          a = Gl;
          var e = a.sibling, n = a.return;
          if (Rd(a), a === u) {
            Gl = null;
            break l;
          }
          if (e !== null) {
            e.return = n, Gl = e;
            break l;
          }
          Gl = n;
        }
    }
  }
  var uy = {
    getCacheForType: function(l) {
      var t = Zl(Ul), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Zl(Ul).controller.signal;
    }
  }, ay = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, gl = null, F = null, W = 0, vl = 0, ht = null, Lu = !1, Wa = !1, Li = !1, gu = 0, Ml = 0, Gu = 0, Ta = 0, zf = 0, gt = 0, Ia = 0, Fe = null, nt = null, Gi = !1, _f = 0, Vd = 0, Of = 1 / 0, Nf = null, Xu = null, Ol = 0, Yt = null, ba = null, Pt = 0, Xi = 0, pi = null, Zd = null, ka = null, Pa = null, le = null, $e = 0, Af = null;
  function St() {
    return (nl & 2) !== 0 && W !== 0 ? W & -W : U.T !== null ? ki() : wo();
  }
  function Kd() {
    if (gt === 0)
      if ((W & 536870912) === 0 || J) {
        var l = Tn;
        Tn <<= 1, (Tn & 3932160) === 0 && (Tn = 262144), gt = l;
      } else gt = 536870912;
    return l = Kl.current, l !== null && (l.flags |= 32), gt;
  }
  function te(l, t) {
    if (t != null) {
      var u = l.stateNode, a = u.ref;
      a === null && (a = u.ref = Nv(
        cu(l.memoizedProps, u)
      )), Pa === null && (Pa = []), Pa.push(t.bind(null, a));
    }
  }
  function ft(l, t, u) {
    (l === gl && (vl === 2 || vl === 9) || l.cancelPendingCommit !== null) && (ue(l, 0), pu(
      l,
      W,
      gt,
      !1
    )), he(l, u), ((nl & 2) === 0 || l !== gl) && (l === gl && ((nl & 2) === 0 && (Ta |= u), Ml === 4 && pu(
      l,
      W,
      gt,
      !1
    )), lu(l));
  }
  function Jd(l, t, u) {
    if ((nl & 6) !== 0) throw Error(m(327));
    var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ye(l, t), e = a ? fy(l, t) : Zi(l, t, !0), n = a;
    do {
      if (e === 0) {
        Wa && !a && pu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !ey(u)) {
          e = Zi(l, t, !1), n = !1;
          continue;
        }
        if (e === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var f = 0;
          else
            f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            l: {
              var c = l;
              e = Fe;
              var i = c.current.memoizedState.isDehydrated;
              if (i && (ue(c, f).flags |= 256), f = Zi(
                c,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Li && !i) {
                  c.errorRecoveryDisabledLanes |= n, Ta |= n, e = 4;
                  break l;
                }
                n = nt, nt = e, n !== null && (nt === null ? nt = n : nt.push.apply(
                  nt,
                  n
                ));
              }
              e = f;
            }
            if (n = !1, e !== 2) continue;
          }
        }
        if (e === 1) {
          ue(l, 0), pu(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = e, n) {
            case 0:
            case 1:
              throw Error(m(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              pu(
                a,
                t,
                gt,
                !Lu
              );
              break l;
            case 2:
              nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(m(329));
          }
          if ((t & 62914560) === t && (e = _f + 300 - ot(), 10 < e)) {
            if (pu(
              a,
              t,
              gt,
              !Lu
            ), En(a, 0, !0) !== 0) break l;
            Pt = t, a.timeoutHandle = oo(
              wd.bind(
                null,
                a,
                u,
                nt,
                Nf,
                Gi,
                t,
                gt,
                Ta,
                Ia,
                Lu,
                n,
                "Throttled",
                -0,
                0
              ),
              e
            );
            break l;
          }
          wd(
            a,
            u,
            nt,
            Nf,
            Gi,
            t,
            gt,
            Ta,
            Ia,
            Lu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    lu(l);
  }
  function wd(l, t, u, a, e, n, f, c, i, y, S, E, v, g) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, D = (n & 335544064) === n;
    if (E = null, (D || O & 8192 || (O & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Zt
    }, yt = null, Ld(
      t,
      n,
      E
    ), D && (O = E, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (O.count++, O.waitingForViewTransition = !0, O = an.bind(O), D.finished.then(O, O))), O = (n & 62914560) === n ? _f - ot() : (n & 4194048) === n ? Vd - ot() : 0, O = ih(
      E,
      O
    ), O !== null)) {
      Pt = n, l.cancelPendingCommit = O(
        tv.bind(
          null,
          l,
          t,
          n,
          u,
          a,
          e,
          f,
          c,
          i,
          y,
          S,
          E,
          null,
          v,
          g
        )
      ), pu(l, n, f, !y);
      return;
    }
    tv(
      l,
      t,
      n,
      u,
      a,
      e,
      f,
      c,
      i,
      y,
      S,
      E
    );
  }
  function ey(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var a = 0; a < u.length; a++) {
          var e = u[a], n = e.getSnapshot;
          e = e.value;
          try {
            if (!mt(n(), e)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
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
  function pu(l, t, u, a) {
    t = po(l, t), t &= ~zf, t &= ~Ta, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var e = t; 0 < e; ) {
      var n = 31 - dt(e), f = 1 << n;
      a[n] = -1, e &= ~f;
    }
    u !== 0 && Zo(l, u, t);
  }
  function Mf() {
    return (nl & 6) === 0 ? (We(0), !1) : !0;
  }
  function Vi() {
    if (F !== null) {
      if (vl === 0)
        var l = F.return;
      else
        l = F, du = ca = null, Ic(l), pa = null, Ce = 0, l = F;
      for (; l !== null; )
        hd(l.alternate, l), l = l.return;
      F = null;
    }
  }
  function ue(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, Dy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), Pt = 0, Vi(), gl = l, F = u = ou(l.current, null), W = t, vl = 0, ht = null, Lu = !1, Wa = ye(l, t), Li = !1, Ia = gt = zf = Ta = Gu = Ml = 0, nt = Fe = null, Gi = !1, gu = po(l, t), jn(), u;
  }
  function Fd(l, t) {
    V = null, U.H = nf, t === Xa || t === Kn ? (t = t0(), vl = 3) : t === Qc ? (t = t0(), vl = 4) : vl = t === vi ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ht = t, F === null && (Ml = 1, ff(
      l,
      Ot(t, l.current)
    ));
  }
  function $d() {
    var l = Kl.current;
    return l === null ? !0 : (W & 4194048) === W ? Wl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === Wl : !1;
  }
  function Wd() {
    var l = U.H;
    return U.H = nf, l === null ? nf : l;
  }
  function Id() {
    var l = U.A;
    return U.A = uy, l;
  }
  function Df() {
    Ml = 4, Lu || (W & 4194048) !== W && Kl.current !== null || (Wa = !0), (Gu & 134217727) === 0 && (Ta & 134217727) === 0 || gl === null || pu(
      gl,
      W,
      gt,
      !1
    );
  }
  function Zi(l, t, u) {
    var a = nl;
    nl |= 2;
    var e = Wd(), n = Id();
    (gl !== l || W !== t) && (Nf = null, ue(l, t)), t = !1;
    var f = Ml;
    l: do
      try {
        if (vl !== 0 && F !== null) {
          var c = F, i = ht;
          switch (vl) {
            case 8:
              Vi(), f = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Kl.current === null && (t = !0);
              var y = vl;
              if (vl = 0, ht = null, ae(l, c, i, y), u && Wa) {
                f = 0;
                break l;
              }
              break;
            default:
              y = vl, vl = 0, ht = null, ae(l, c, i, y);
          }
        }
        ny(), f = Ml;
        break;
      } catch (S) {
        Fd(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, du = ca = null, nl = a, U.H = e, U.A = n, F === null && (gl = null, W = 0, jn()), f;
  }
  function ny() {
    for (; F !== null; ) kd(F);
  }
  function fy(l, t) {
    var u = nl;
    nl |= 2;
    var a = Wd(), e = Id();
    gl !== l || W !== t ? (Nf = null, Of = ot() + 500, ue(l, t)) : Wa = ye(
      l,
      t
    );
    l: do
      try {
        if (vl !== 0 && F !== null) {
          t = F;
          var n = ht;
          t: switch (vl) {
            case 1:
              vl = 0, ht = null, ae(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ps(n)) {
                vl = 0, ht = null, Pd(t);
                break;
              }
              t = function() {
                vl !== 2 && vl !== 9 || gl !== l || (vl = 7), lu(l);
              }, n.then(t, t);
              break l;
            case 3:
              vl = 7;
              break l;
            case 4:
              vl = 5;
              break l;
            case 7:
              Ps(n) ? (vl = 0, ht = null, Pd(t)) : (vl = 0, ht = null, ae(l, t, n, 7));
              break;
            case 5:
              var f = null;
              switch (F.tag) {
                case 26:
                  f = F.memoizedState;
                case 5:
                case 27:
                  var c = F;
                  if (f ? Zv(f) : c.stateNode.complete) {
                    vl = 0, ht = null;
                    var i = c.sibling;
                    if (i !== null) F = i;
                    else {
                      var y = c.return;
                      y !== null ? (F = y, qf(y)) : F = null;
                    }
                    break t;
                  }
              }
              vl = 0, ht = null, ae(l, t, n, 5);
              break;
            case 6:
              vl = 0, ht = null, ae(l, t, n, 6);
              break;
            case 8:
              Vi(), Ml = 6;
              break l;
            default:
              throw Error(m(462));
          }
        }
        cy();
        break;
      } catch (S) {
        Fd(l, S);
      }
    while (!0);
    return du = ca = null, U.H = a, U.A = e, nl = u, F !== null ? 0 : (gl = null, W = 0, jn(), Ml);
  }
  function cy() {
    for (; F !== null && !Om(); )
      kd(F);
  }
  function kd(l) {
    var t = rd(l.alternate, l, gu);
    l.memoizedProps = l.pendingProps, t === null ? qf(l) : F = t;
  }
  function Pd(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = cd(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = cd(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        Ic(t);
        var a = t;
        a === Ql && (J ? (Gn(a), a.tag === 5 && a.stateNode != null && (Tl = a.stateNode)) : (Gn(a), J = !0));
      default:
        hd(u, t), t = F = ps(t, gu), t = rd(u, t, gu);
    }
    l.memoizedProps = l.pendingProps, t === null ? qf(l) : F = t;
  }
  function ae(l, t, u, a) {
    du = ca = null, Ic(t), pa = null, Ce = 0;
    var e = t.return;
    try {
      if (Fr(
        l,
        e,
        t,
        u,
        W
      )) {
        Ml = 1, ff(
          l,
          Ot(u, l.current)
        ), F = null;
        return;
      }
    } catch (n) {
      if (e !== null) throw F = e, n;
      Ml = 1, ff(
        l,
        Ot(u, l.current)
      ), F = null;
      return;
    }
    t.flags & 32768 ? (J || a === 1 ? l = !0 : Wa || (W & 536870912) !== 0 ? l = !1 : (Lu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), lv(t, l)) : qf(t);
  }
  function qf(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        lv(
          t,
          Lu
        );
        return;
      }
      l = t.return;
      var u = kr(
        t.alternate,
        t,
        gu
      );
      if (u !== null) {
        F = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        F = t;
        return;
      }
      F = t = l;
    } while (t !== null);
    Ml === 0 && (Ml = 5);
  }
  function lv(l, t) {
    do {
      var u = Pr(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, F = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        F = l;
        return;
      }
      F = l = u;
    } while (l !== null);
    Ml = 6, F = null;
  }
  function tv(l, t, u, a, e, n, f, c, i, y, S, E) {
    l.cancelPendingCommit = null;
    do
      Uf();
    while (Ol !== 0);
    if ((nl & 6) !== 0) throw Error(m(327));
    if (t !== null) {
      if (t === l.current) throw Error(m(177));
      l === gl && (F = gl = null, W = 0), ba = t, Yt = l, Pt = u, pi = e, Zd = a, iy(
        l,
        t,
        u,
        f,
        c,
        i,
        E
      );
    }
  }
  function iy(l, t, u, a, e, n, f) {
    var c = t.lanes | t.childLanes;
    if (Xi = c, c |= Nc, jm(
      l,
      u,
      c,
      a,
      e,
      n
    ), Pa = null, (u & 335544064) === u ? (le = Yr(l), a = 10262) : (le = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ry(gn, function() {
      return Fi(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), yf = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, e = G.p, G.p = 2, n = nl, nl |= 4;
      try {
        ly(l, t, u);
      } finally {
        nl = n, G.p = e, U.T = a;
      }
    }
    Ol = 1, yf ? ka = jy(
      f,
      l.containerInfo,
      le,
      Ki,
      Ji,
      sy,
      wi,
      Fi,
      oy
    ) : (Ki(), Ji(), wi());
  }
  function oy(l) {
    if (Ol !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function sy() {
    Ol === 3 && (Ol = 0, Bd(ba, Yt), Ol = 4);
  }
  function Ki() {
    if (Ol === 1) {
      Ol = 0;
      var l = Yt, t = ba, u = Pt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var e = G.p;
        G.p = 2;
        var n = nl;
        nl |= 4;
        try {
          Ke = Sf = !1, xd(t, l, u), u = fo;
          var f = Hs(l.containerInfo), c = u.focusedElem, i = u.selectionRange;
          if (f !== c && c && c.ownerDocument && Rs(
            c.ownerDocument.documentElement,
            c
          )) {
            if (i !== null && bc(c)) {
              var y = i.start, S = i.end;
              if (S === void 0 && (S = y), "selectionStart" in c)
                c.selectionStart = y, c.selectionEnd = Math.min(
                  S,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, v = E && E.defaultView || window;
                if (v.getSelection) {
                  var g = v.getSelection(), O = c.textContent.length, D = Math.min(i.start, O), Z = i.end === void 0 ? D : Math.min(i.end, O);
                  !g.extend && D > Z && (f = Z, Z = D, D = f);
                  var r = Us(
                    c,
                    D
                  ), o = Us(
                    c,
                    Z
                  );
                  if (r && o && (g.rangeCount !== 1 || g.anchorNode !== r.node || g.anchorOffset !== r.offset || g.focusNode !== o.node || g.focusOffset !== o.offset)) {
                    var h = E.createRange();
                    h.setStart(r.node, r.offset), g.removeAllRanges(), D > Z ? (g.addRange(h), g.extend(o.node, o.offset)) : (h.setEnd(o.node, o.offset), g.addRange(h));
                  }
                }
              }
            }
            for (E = [], g = c; g = g.parentNode; )
              g.nodeType === 1 && E.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < E.length; c++) {
              var b = E[c];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          de = !!no, fo = no = null;
        } finally {
          nl = n, G.p = e, U.T = a;
        }
      }
      l.current = t, Ol = 2;
    }
  }
  function Ji() {
    if (Ol === 2) {
      Ol = 0;
      var l = Yt, t = ba, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = U.T, U.T = null;
        var a = G.p;
        G.p = 2;
        var e = nl;
        nl |= 4;
        try {
          qd(l, t.alternate, t);
        } finally {
          nl = e, G.p = a, U.T = u;
        }
      }
      Ol = 3;
    }
  }
  function wi() {
    if (Ol === 4 || Ol === 3) {
      Ol = 0;
      var l = ka;
      ka = null, Nm();
      var t = Yt, u = ba, a = Pt, e = Zd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? Ol = 5 : (Ol = 0, ba = Yt = null, uv(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xu = null), uc(a), u = u.stateNode, st && typeof st.onCommitFiberRoot == "function")
        try {
          st.onCommitFiberRoot(
            re,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        u = U.T, n = G.p, G.p = 2, U.T = null;
        try {
          for (var f = t.onRecoverableError, c = 0; c < e.length; c++) {
            var i = e[c];
            f(i.value, {
              componentStack: i.stack
            });
          }
        } finally {
          U.T = u, G.p = n;
        }
      }
      if (e = Pa, f = le, le = null, e !== null && (Pa = null, f === null && (f = []), l !== null))
        for (i = 0; i < e.length; i++)
          u = (0, e[i])(
            f
          ), u !== void 0 && l.finished.finally(u);
      (Pt & 3) !== 0 && Uf(), lu(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Af ? $e++ : ($e = 0, Af = t) : ($e = 0, Af = null), We(0);
    }
  }
  function uv(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ue(t)));
  }
  function Uf() {
    return ka !== null && (ka.skipTransition(), ka = null), Ki(), Ji(), wi(), Fi();
  }
  function Fi() {
    if (Ol !== 5) return !1;
    var l = Yt, t = Xi;
    Xi = 0;
    var u = uc(Pt), a = U.T, e = G.p;
    try {
      G.p = 32 > u ? 32 : u, U.T = null, u = pi, pi = null;
      var n = Yt, f = Pt;
      if (Ol = 0, ba = Yt = null, Pt = 0, (nl & 6) !== 0) throw Error(m(331));
      var c = nl;
      if (nl |= 4, Xd(n.current), Qd(
        n,
        n.current,
        f,
        u
      ), nl = c, We(0, !1), st && typeof st.onPostCommitFiberRoot == "function")
        try {
          st.onPostCommitFiberRoot(re, n);
        } catch {
        }
      return !0;
    } finally {
      G.p = e, U.T = a, uv(l, t);
    }
  }
  function av(l, t, u) {
    t = Ot(u, t), t = di(l.stateNode, t, 2), l = Cu(l, t, 2), l !== null && (he(l, 2), lu(l));
  }
  function ml(l, t, u) {
    if (l.tag === 3)
      av(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          av(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xu === null || !Xu.has(a))) {
            l = Ot(u, l), u = P0(2), a = Cu(t, u, 2), a !== null && (ld(
              u,
              a,
              t,
              l
            ), he(a, 2), lu(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function $i(l, t, u) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new ay();
      var e = /* @__PURE__ */ new Set();
      a.set(t, e);
    } else
      e = a.get(t), e === void 0 && (e = /* @__PURE__ */ new Set(), a.set(t, e));
    e.has(u) || (Li = !0, e.add(u), l = dy.bind(null, l, t, u), t.then(l, l));
  }
  function dy(l, t, u) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, gl === l && (W & u) === u && ((Ml === 4 || Ml === 3 && (W & 62914560) === W && 300 > ot() - _f) && (nl & 2) === 0 ? ue(l, 0) : zf |= u, Ia === W && (Ia = 0)), lu(l);
  }
  function ev(l, t) {
    t === 0 && (t = Vo()), l = ea(l, t), l !== null && (he(l, t), lu(l));
  }
  function vy(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), ev(l, u);
  }
  function my(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, e = l.memoizedState;
        e !== null && (u = e.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(m(314));
    }
    a !== null && a.delete(t), ev(l, u);
  }
  function ry(l, t) {
    return kf(l, t);
  }
  var ee = null, ne = null, Wi = !1, Rf = !1, Ii = !1, Vu = 0;
  function lu(l) {
    l !== ne && l.next === null && (ne === null ? ee = ne = l : ne = ne.next = l), Rf = !0, Wi || (Wi = !0, hy());
  }
  function We(l, t) {
    if (!Ii && Rf) {
      Ii = !0;
      do
        for (var u = !1, a = ee; a !== null; ) {
          if (l !== 0) {
            var e = a.pendingLanes;
            if (e === 0) var n = 0;
            else {
              var f = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - dt(42 | l) + 1) - 1, n &= e & ~(f & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, iv(a, n));
          } else
            n = W, n = En(
              a,
              a === gl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || ye(a, n) || (u = !0, iv(a, n));
          a = a.next;
        }
      while (u);
      Ii = !1;
    }
  }
  function yy() {
    nv();
  }
  function nv() {
    Rf = Wi = !1;
    var l = 0;
    Vu !== 0 && My() && (l = Vu);
    for (var t = ot(), u = null, a = ee; a !== null; ) {
      var e = a.next, n = fv(a, t);
      n === 0 ? (a.next = null, u === null ? ee = e : u.next = e, e === null && (ne = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (Rf = !0)), a = e;
    }
    Ol !== 0 && Ol !== 5 || We(l), Vu !== 0 && (Vu = 0);
  }
  function fv(l, t) {
    for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var f = 31 - dt(n), c = 1 << f, i = e[f];
      i === -1 ? ((c & u) === 0 || (c & a) !== 0) && (e[f] = Cm(c, t)) : i <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = gl, u = W, u = En(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, u === 0 || l === t && (vl === 2 || vl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Pf(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ye(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (a !== null && Pf(a), uc(u)) {
        case 2:
        case 8:
          u = Go;
          break;
        case 32:
          u = gn;
          break;
        case 268435456:
          u = Xo;
          break;
        default:
          u = gn;
      }
      return a = cv.bind(null, l), u = kf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return a !== null && a !== null && Pf(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function cv(l, t) {
    if (Ol !== 0 && Ol !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Uf() && l.callbackNode !== u)
      return null;
    var a = W;
    return a = En(
      l,
      l === gl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Jd(l, a, t), fv(l, ot()), l.callbackNode != null && l.callbackNode === u ? cv.bind(null, l) : null);
  }
  function iv(l, t) {
    if (Uf()) return null;
    Jd(l, t, !0);
  }
  function hy() {
    qy(function() {
      (nl & 6) !== 0 ? kf(
        Lo,
        yy
      ) : nv();
    });
  }
  function ki() {
    if (Vu === 0) {
      var l = sa;
      l === 0 && (l = Sn, Sn <<= 1, (Sn & 261888) === 0 && (Sn = 256)), Vu = l;
    }
    return Vu;
  }
  function ov(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : An(l);
  }
  function gy(l, t, u, a, e) {
    if (t === "submit" && u && u.stateNode === e) {
      var n = ov(
        (e[tt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[tt] || null) ? ov(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
      var c = new Un(
        "action",
        "action",
        null,
        a,
        e
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Vu !== 0) {
                  var i = new FormData(e, f);
                  fi(
                    u,
                    {
                      pending: !0,
                      data: i,
                      method: e.method,
                      action: n
                    },
                    null,
                    i
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), i = new FormData(e, f), fi(
                  u,
                  {
                    pending: !0,
                    data: i,
                    method: e.method,
                    action: n
                  },
                  n,
                  i
                ));
            },
            currentTarget: e
          }
        ]
      });
    }
  }
  for (var Pi = 0; Pi < Oc.length; Pi++) {
    var lo = Oc[Pi], Sy = lo.toLowerCase(), Ty = lo[0].toUpperCase() + lo.slice(1);
    Ht(
      Sy,
      "on" + Ty
    );
  }
  Ht(xs, "onAnimationEnd"), Ht(Ys, "onAnimationIteration"), Ht(Bs, "onAnimationStart"), Ht("dblclick", "onDoubleClick"), Ht("focusin", "onFocus"), Ht("focusout", "onBlur"), Ht(Dr, "onTransitionRun"), Ht(qr, "onTransitionStart"), Ht(Ur, "onTransitionCancel"), Ht(Qs, "onTransitionEnd"), Ma("onMouseEnter", ["mouseout", "mouseover"]), Ma("onMouseLeave", ["mouseout", "mouseover"]), Ma("onPointerEnter", ["pointerout", "pointerover"]), Ma("onPointerLeave", ["pointerout", "pointerover"]), ta(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ta(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ta("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ta(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ta(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ie = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), by = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ie)
  );
  function sv(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var a = l[u], e = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var c = a[f], i = c.instance, y = c.currentTarget;
            if (c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = y;
            try {
              n(e);
            } catch (S) {
              Cn(S);
            }
            e.currentTarget = null, n = i;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (c = a[f], i = c.instance, y = c.currentTarget, c = c.listener, i !== n && e.isPropagationStopped())
              break l;
            n = c, e.currentTarget = y;
            try {
              n(e);
            } catch (S) {
              Cn(S);
            }
            e.currentTarget = null, n = i;
          }
      }
    }
  }
  function $(l, t) {
    var u = t[$o];
    u === void 0 && (u = t[$o] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    u.has(a) || (dv(t, l, 2, !1), u.add(a));
  }
  function to(l, t, u) {
    var a = 0;
    t && (a |= 4), dv(
      u,
      l,
      a,
      t
    );
  }
  var Hf = "_reactListening" + Math.random().toString(36).slice(2);
  function uo(l) {
    if (!l[Hf]) {
      l[Hf] = !0, ko.forEach(function(u) {
        u !== "selectionchange" && (by.has(u) || to(u, !1, l), to(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Hf] || (t[Hf] = !0, to("selectionchange", !1, t));
    }
  }
  function dv(l, t, u, a) {
    switch (lm(t)) {
      case 2:
        var e = vh;
        break;
      case 8:
        e = mh;
        break;
      default:
        e = _o;
    }
    u = e.bind(
      null,
      t,
      u,
      l
    ), e = void 0, !sc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: e
    }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, {
      passive: e
    }) : l.addEventListener(t, u, !1);
  }
  function ao(l, t, u, a, e) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var c = a.stateNode.containerInfo;
          if (c === e) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var i = f.tag;
              if ((i === 3 || i === 4) && f.stateNode.containerInfo === e)
                return;
              f = f.return;
            }
          for (; c !== null; ) {
            if (f = la(c), f === null) return;
            if (i = f.tag, i === 5 || i === 6 || i === 26 || i === 27) {
              a = n = f;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    ds(function() {
      var y = n, S = ic(u), E = [];
      l: {
        var v = Ls.get(l);
        if (v !== void 0) {
          var g = Un, O = l;
          switch (l) {
            case "keypress":
              if (Dn(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = er;
              break;
            case "focusin":
              O = "focus", g = rc;
              break;
            case "focusout":
              O = "blur", g = rc;
              break;
            case "beforeblur":
            case "afterblur":
              g = rc;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = rs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = Jm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = or;
              break;
            case xs:
            case Ys:
            case Bs:
              g = $m;
              break;
            case Qs:
              g = dr;
              break;
            case "scroll":
            case "scrollend":
              g = Zm;
              break;
            case "wheel":
              g = mr;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Im;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = hs;
              break;
            case "submit":
              g = cr;
              break;
            case "toggle":
            case "beforetoggle":
              g = yr;
          }
          var D = (t & 4) !== 0, Z = !D && (l === "scroll" || l === "scrollend"), r = D ? v !== null ? v + "Capture" : null : v;
          D = [];
          for (var o = y, h; o !== null; ) {
            var b = o;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || r === null || (b = Te(o, r), b != null && D.push(
              ke(o, b, h)
            )), Z) break;
            o = o.return;
          }
          0 < D.length && (v = new g(
            v,
            O,
            null,
            u,
            S
          ), E.push({ event: v, listeners: D }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", v = l === "mouseout" || l === "pointerout", g && u !== cc && (O = u.relatedTarget || u.fromElement) && (la(O) || O[Oa]))
            break l;
          (v || g) && (O = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, v ? (g = u.relatedTarget || u.toElement, v = y, g = g ? la(g) : null, g !== null && (Z = fl(g), D = g.tag, g !== Z || D !== 5 && D !== 27 && D !== 6) && (g = null)) : (v = null, g = y), v !== g && (D = rs, b = "onMouseLeave", r = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (D = hs, b = "onPointerLeave", r = "onPointerEnter", o = "pointer"), Z = v == null ? O : Se(v), h = g == null ? O : Se(g), O = new D(
            b,
            o + "leave",
            v,
            u,
            S
          ), O.target = Z, O.relatedTarget = h, b = null, la(S) === y && (D = new D(
            r,
            o + "enter",
            g,
            u,
            S
          ), D.target = h, D.relatedTarget = Z, b = D), Z = b, D = v && g ? ct(
            v,
            g,
            Ey
          ) : null, v !== null && vv(
            E,
            O,
            v,
            D,
            !1
          ), g !== null && Z !== null && vv(
            E,
            Z,
            g,
            D,
            !0
          )));
        }
        l: {
          if (v = y ? Se(y) : window, g = v.nodeName && v.nodeName.toLowerCase(), g === "select" || g === "input" && v.type === "file")
            var M = Os;
          else if (zs(v))
            if (Ns)
              M = Nr;
            else {
              M = _r;
              var I = zr;
            }
          else
            g = v.nodeName, !g || g.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? y && fc(y.elementType) && (M = Os) : M = Or;
          if (M && (M = M(l, y))) {
            _s(
              E,
              M,
              u,
              S
            );
            break l;
          }
          I && I(l, v, y);
        }
        switch (I = y ? Se(y) : window, l) {
          case "focusin":
            (zs(I) || I.contentEditable === "true") && (Ca = I, Ec = y, Me = null);
            break;
          case "focusout":
            Me = Ec = Ca = null;
            break;
          case "mousedown":
            zc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            zc = !1, Cs(E, u, S);
            break;
          case "selectionchange":
            if (Mr) break;
          case "keydown":
          case "keyup":
            Cs(E, u, S);
        }
        var H;
        if (hc)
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
          Ha ? bs(l, u) && (Y = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (Y = "onCompositionStart");
        Y && (gs && u.locale !== "ko" && (Ha || Y !== "onCompositionStart" ? Y === "onCompositionEnd" && Ha && (H = vs()) : (Ou = S, dc = "value" in Ou ? Ou.value : Ou.textContent, Ha = !0)), I = Cf(y, Y), 0 < I.length && (Y = new ys(
          Y,
          l,
          null,
          u,
          S
        ), E.push({ event: Y, listeners: I }), H ? Y.data = H : (H = Es(u), H !== null && (Y.data = H)))), (H = gr ? Sr(l, u) : Tr(l, u)) && (Y = Cf(y, "onBeforeInput"), 0 < Y.length && (I = new ys(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          S
        ), E.push({
          event: I,
          listeners: Y
        }), I.data = H)), gy(
          E,
          l,
          y,
          u,
          S
        );
      }
      sv(E, t);
    });
  }
  function ke(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Cf(l, t) {
    for (var u = t + "Capture", a = []; l !== null; ) {
      var e = l, n = e.stateNode;
      if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = Te(l, u), e != null && a.unshift(
        ke(l, e, n)
      ), e = Te(l, t), e != null && a.push(
        ke(l, e, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function Ey(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function vv(l, t, u, a, e) {
    for (var n = t._reactName, f = []; u !== null && u !== a; ) {
      var c = u, i = c.alternate, y = c.stateNode;
      if (c = c.tag, i !== null && i === a) break;
      c !== 5 && c !== 26 && c !== 27 || y === null || (i = y, e ? (y = Te(u, n), y != null && f.unshift(
        ke(u, y, i)
      )) : e || (y = Te(u, n), y != null && f.push(
        ke(u, y, i)
      ))), u = u.return;
    }
    f.length !== 0 && l.push({ event: t, listeners: f });
  }
  var zy = /\r\n?/g, _y = /\u0000|\uFFFD/g;
  function mv(l) {
    return (typeof l == "string" ? l : "" + l).replace(zy, `
`).replace(_y, "");
  }
  function rv(l, t) {
    return t = mv(t), mv(l) === t;
  }
  function rl(l, t, u, a, e, n) {
    switch (u) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || qa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && qa(l, "" + a);
        else return;
        break;
      case "className":
        Nn(l, "class", a);
        break;
      case "tabIndex":
        Nn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nn(l, u, a);
        break;
      case "style":
        os(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Nn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = An(a), l.setAttribute(u, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && rl(l, t, "name", e.name, e, null), rl(
            l,
            t,
            "formEncType",
            e.formEncType,
            e,
            null
          ), rl(
            l,
            t,
            "formMethod",
            e.formMethod,
            e,
            null
          ), rl(
            l,
            t,
            "formTarget",
            e.formTarget,
            e,
            null
          )) : (rl(l, t, "encType", e.encType, e, null), rl(l, t, "method", e.method, e, null), rl(l, t, "target", e.target, e, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(u);
          break;
        }
        a = An(a), l.setAttribute(u, a);
        break;
      case "onClick":
        a != null && (l.onclick = Zt);
        return;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
            n?.__html !== u && (l.innerHTML = u);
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
        u = An(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
        break;
      case "popover":
        $("beforetoggle", l), $("toggle", l), On(l, "popover", a);
        break;
      case "xlinkActuate":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        nu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        nu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        nu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        nu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        On(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = pm.get(u) || u, On(l, u, a);
        else return;
    }
    ul = !0;
  }
  function eo(l, t, u, a, e, n) {
    switch (u) {
      case "style":
        os(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(m(61));
          if (u = a.__html, u != null) {
            if (e.children != null) throw Error(m(60));
            n?.__html !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof a == "string") qa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          qa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && $("scroll", l);
        return;
      case "onScrollEnd":
        a != null && $("scrollend", l);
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
        if (!Po.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[tt] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
              break l;
            }
            ul = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : On(l, u, a);
          }
        return;
    }
    ul = !0;
  }
  function Fl(l, t, u) {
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
        $("error", l), $("load", l);
        var a = !1, e = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var f = u[n];
            if (f != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  e = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(m(137, t));
                default:
                  rl(l, t, n, f, u, null);
              }
          }
        e && rl(l, t, "srcSet", u.srcSet, u, null), a && rl(l, t, "src", u.src, u, null);
        return;
      case "input":
        $("invalid", l);
        var c = n = f = e = null, i = null, y = null;
        for (a in u)
          if (u.hasOwnProperty(a)) {
            var S = u[a];
            if (S != null)
              switch (a) {
                case "name":
                  e = S;
                  break;
                case "type":
                  f = S;
                  break;
                case "checked":
                  i = S;
                  break;
                case "defaultChecked":
                  y = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  c = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(m(137, t));
                  break;
                default:
                  rl(l, t, a, S, u, null);
              }
          }
        ns(
          l,
          n,
          c,
          i,
          y,
          f,
          e,
          !1
        );
        return;
      case "select":
        $("invalid", l), a = f = n = null;
        for (e in u)
          if (u.hasOwnProperty(e) && (c = u[e], c != null))
            switch (e) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                f = c;
                break;
              case "multiple":
                a = c;
              default:
                rl(l, t, e, c, u, null);
            }
        t = n, u = f, l.multiple = !!a, t != null ? Da(l, !!a, t, !1) : u != null && Da(l, !!a, u, !0);
        return;
      case "textarea":
        $("invalid", l), n = e = a = null;
        for (f in u)
          if (u.hasOwnProperty(f) && (c = u[f], c != null))
            switch (f) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                e = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(m(91));
                break;
              default:
                rl(l, t, f, c, u, null);
            }
        cs(l, a, e, n);
        return;
      case "option":
        for (i in u)
          u.hasOwnProperty(i) && (a = u[i], a != null) && (i === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : rl(l, t, i, a, u, null));
        return;
      case "dialog":
        $("beforetoggle", l), $("toggle", l), $("cancel", l), $("close", l);
        break;
      case "iframe":
      case "object":
        $("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ie.length; a++)
          $(Ie[a], l);
        break;
      case "image":
        $("error", l), $("load", l);
        break;
      case "details":
        $("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        $("error", l), $("load", l);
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
        for (y in u)
          if (u.hasOwnProperty(y) && (a = u[y], a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(m(137, t));
              default:
                rl(l, t, y, a, u, null);
            }
        return;
      default:
        if (fc(t)) {
          for (S in u)
            u.hasOwnProperty(S) && (a = u[S], a !== void 0 && eo(
              l,
              t,
              S,
              a,
              u,
              void 0
            ));
          return;
        }
    }
    for (c in u)
      u.hasOwnProperty(c) && (a = u[c], a != null && rl(l, t, c, a, u, null));
  }
  var Oy = {};
  function Ny(l, t, u, a) {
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
        var e = null, n = null, f = null, c = null, i = null, y = null, S = null;
        for (g in u) {
          var E = u[g];
          if (u.hasOwnProperty(g) && E != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                i = E;
              default:
                a.hasOwnProperty(g) || rl(l, t, g, null, a, E);
            }
        }
        for (var v in a) {
          var g = a[v];
          if (E = u[v], a.hasOwnProperty(v) && (g != null || E != null))
            switch (v) {
              case "type":
                g !== E && (ul = !0), n = g;
                break;
              case "name":
                g !== E && (ul = !0), e = g;
                break;
              case "checked":
                g !== E && (ul = !0), y = g;
                break;
              case "defaultChecked":
                g !== E && (ul = !0), S = g;
                break;
              case "value":
                g !== E && (ul = !0), f = g;
                break;
              case "defaultValue":
                g !== E && (ul = !0), c = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(m(137, t));
                break;
              default:
                g !== E && rl(
                  l,
                  t,
                  v,
                  g,
                  a,
                  E
                );
            }
        }
        ec(
          l,
          f,
          c,
          i,
          y,
          S,
          n,
          e
        );
        return;
      case "select":
        g = f = c = v = null;
        for (n in u)
          if (i = u[n], u.hasOwnProperty(n) && i != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = i;
              default:
                a.hasOwnProperty(n) || rl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  i
                );
            }
        for (e in a)
          if (n = a[e], i = u[e], a.hasOwnProperty(e) && (n != null || i != null))
            switch (e) {
              case "value":
                n !== i && (ul = !0), v = n;
                break;
              case "defaultValue":
                n !== i && (ul = !0), c = n;
                break;
              case "multiple":
                n !== i && (ul = !0), f = n;
              default:
                n !== i && rl(
                  l,
                  t,
                  e,
                  n,
                  a,
                  i
                );
            }
        t = c, u = f, a = g, v != null ? Da(l, !!u, v, !1) : !!a != !!u && (t != null ? Da(l, !!u, t, !0) : Da(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        g = v = null;
        for (c in u)
          if (e = u[c], u.hasOwnProperty(c) && e != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                rl(l, t, c, null, a, e);
            }
        for (f in a)
          if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
            switch (f) {
              case "value":
                e !== n && (ul = !0), v = e;
                break;
              case "defaultValue":
                e !== n && (ul = !0), g = e;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (e != null) throw Error(m(91));
                break;
              default:
                e !== n && rl(l, t, f, e, a, n);
            }
        fs(l, v, g);
        return;
      case "option":
        for (var O in u)
          v = u[O], u.hasOwnProperty(O) && v != null && !a.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : rl(
            l,
            t,
            O,
            null,
            a,
            v
          ));
        for (i in a)
          v = a[i], g = u[i], a.hasOwnProperty(i) && v !== g && (v != null || g != null) && (i === "selected" ? (v !== g && (ul = !0), l.selected = v && typeof v != "function" && typeof v != "symbol") : rl(
            l,
            t,
            i,
            v,
            a,
            g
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
        for (var D in u)
          v = u[D], u.hasOwnProperty(D) && v != null && !a.hasOwnProperty(D) && rl(l, t, D, null, a, v);
        for (y in a)
          if (v = a[y], g = u[y], a.hasOwnProperty(y) && v !== g && (v != null || g != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(m(137, t));
                break;
              default:
                rl(
                  l,
                  t,
                  y,
                  v,
                  a,
                  g
                );
            }
        return;
      default:
        if (fc(t)) {
          for (var Z in u)
            v = u[Z], u.hasOwnProperty(Z) && v !== void 0 && !a.hasOwnProperty(Z) && eo(
              l,
              t,
              Z,
              void 0,
              a,
              v
            );
          for (S in a)
            v = a[S], g = u[S], !a.hasOwnProperty(S) || v === g || v === void 0 && g === void 0 || eo(
              l,
              t,
              S,
              v,
              a,
              g
            );
          return;
        }
    }
    for (var r in u)
      v = u[r], u.hasOwnProperty(r) && v != null && !a.hasOwnProperty(r) && rl(l, t, r, null, a, v);
    for (E in a)
      v = a[E], g = u[E], !a.hasOwnProperty(E) || v === g || v == null && g == null || rl(l, t, E, v, a, g);
  }
  function yv(l) {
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
  function Ay() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
        var e = u[a], n = e.transferSize, f = e.initiatorType, c = e.duration;
        if (n && c && yv(f)) {
          for (f = 0, c = e.responseEnd, a += 1; a < u.length; a++) {
            var i = u[a], y = i.startTime;
            if (y > c) break;
            var S = i.transferSize, E = i.initiatorType;
            S && yv(E) && (i = i.responseEnd, f += S * (i < c ? 1 : (c - y) / (i - y)));
          }
          if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var no = null, fo = null;
  function Pe(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function hv(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function gv(l, t) {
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
  function Sv(l, t, u, a) {
    return u = Pe(
      u
    ).createElement(l), u[Vl] = a, u[tt] = t, Fl(u, l, t), Bl(u), u;
  }
  function co(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var io = null;
  function My() {
    var l = window.event;
    return l && l.type === "popstate" ? l === io ? !1 : (io = l, !0) : (io = null, !1);
  }
  var oo = typeof setTimeout == "function" ? setTimeout : void 0, Dy = typeof clearTimeout == "function" ? clearTimeout : void 0, Tv = typeof Promise == "function" ? Promise : void 0, bv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : oo, qy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Tv < "u" ? function(l) {
    return Tv.resolve(null).then(l).catch(Uy);
  } : oo;
  function Uy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Zu(l) {
    return l === "head";
  }
  function Ev(l, t) {
    var u = t, a = 0;
    do {
      var e = u.nextSibling;
      if (l.removeChild(u), e && e.nodeType === 8)
        if (u = e.data, u === "/$" || u === "/&") {
          if (a === 0) {
            l.removeChild(e), ve(t);
            return;
          }
          a--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          a++;
        else if (u === "html")
          So(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, So(u);
          for (var n = u.firstChild; n; ) {
            var f = n.nextSibling, c = n.nodeName;
            n[ge] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
          }
        } else
          u === "body" && So(l.ownerDocument.body);
      u = e;
    } while (u);
    ve(t);
  }
  function zv(l, t) {
    var u = l;
    l = 0;
    do {
      var a = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
        if (u = a.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = a;
    } while (u);
  }
  function _v(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var e = a = 0; e < t.length; e++) {
          var n = t[e];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function Ov(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ry(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function so(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Ry(t, u, l);
  }
  function Hy(l) {
    return l.documentElement.clientHeight;
  }
  function Cy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function jy(l, t, u, a, e, n, f, c, i) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = y.startViewTransition({
        update: function() {
          var v = y.defaultView, g = v.navigation && v.navigation.transition, O = y.fonts.status;
          a();
          var D = [];
          if (O === "loaded" && (Hy(y), y.fonts.status === "loading" && D.push(y.fonts.ready)), O = D.length, l !== null)
            for (var Z = l.suspenseyImages, r = 0, o = 0; o < Z.length; o++) {
              var h = Z[o];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < v.innerHeight && b.left < v.innerWidth) {
                  if (r += Kv(h), r > Yf) {
                    D.length = O;
                    break;
                  }
                  h = new Promise(
                    Cy.bind(h)
                  ), D.push(h);
                }
              }
            }
          if (0 < D.length)
            return v = Promise.race([
              Promise.all(D),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(e, e), (g ? Promise.allSettled([g.finished, v]) : v).then(n, n);
          if (e(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      y.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var v = y.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < v.length; g++) {
            var O = v[g], D = O.effect, Z = D.pseudoElement;
            if (Z != null && Z.startsWith("::view-transition")) {
              E.push(O), O = D.getKeyframes();
              for (var r = Z = void 0, o = !0, h = 0; h < O.length; h++) {
                var b = O[h], M = b.width;
                if (Z === void 0) Z = M;
                else if (Z !== M) {
                  o = !1;
                  break;
                }
                if (M = b.height, r === void 0) r = M;
                else if (r !== M) {
                  o = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              o && Z !== void 0 && r !== void 0 && (D.setKeyframes(O), o = getComputedStyle(
                D.target,
                D.pseudoElement
              ), o.width !== Z || o.height !== r) && (o = O[0], o.width = Z, o.height = r, o = O[O.length - 1], o.width = Z, o.height = r, D.setKeyframes(O));
            }
          }
          f();
        },
        function(v) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof v == "object" && v !== null && v.name === "InvalidStateError" && (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null), v !== null && i(v);
          } finally {
            a(), e(), f();
          }
        }
      ), S.finished.finally(function() {
        for (var v = 0; v < E.length; v++)
          E[v].cancel();
        y.__reactViewTransition === S && (y.__reactViewTransition = null), c();
      }), S;
    } catch {
      return a(), e(), f(), null;
    }
  }
  function Ea(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Ea.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : w({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Ea.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
      var n = u[e].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    }
    return a;
  }, Ea.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Nv(l) {
    return {
      name: l,
      group: new Ea("group", l),
      imagePair: new Ea("image-pair", l),
      old: new Ea("old", l),
      new: new Ea("new", l)
    };
  }
  function Tt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Tt.prototype.addEventListener = function(l, t, u) {
    var a = null, e = null;
    if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Mv(n, l, t, u) === -1) {
        var f = this, c = t;
        u != null && typeof u != "boolean" && u.once === !0 && (c = function(i) {
          f.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, i) : t.handleEvent(i);
        }), a !== null && (e = f.removeEventListener.bind(
          f,
          l,
          t,
          u
        ), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = fe(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: c,
          cleanup: e
        }), T(
          this._fragmentFiber.child,
          !1,
          xy,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function xy(l, t, u, a) {
    return B(l).addEventListener(
      t,
      u,
      a
    ), !1;
  }
  Tt.prototype.removeEventListener = function(l, t, u) {
    var a = this._eventListeners;
    if (a !== null && (t = Mv(
      a,
      l,
      t,
      u
    ), t !== -1)) {
      var e = a[t];
      u = e.attachedListener;
      var n = e.cleanup;
      e = fe(e.optionsOrUseCapture), T(
        this._fragmentFiber.child,
        !1,
        Yy,
        l,
        u,
        e
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Yy(l, t, u, a) {
    return B(l).removeEventListener(
      t,
      u,
      a
    ), !1;
  }
  function fe(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function Av(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Mv(l, t, u, a) {
    if (l.length === 0) return -1;
    a = Av(a);
    for (var e = 0; e < l.length; e++) {
      var n = l[e];
      if (n.type === t && n.listener === u && Av(n.optionsOrUseCapture) === a)
        return e;
    }
    return -1;
  }
  Tt.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = B(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var e = 0; e < u.length; e++) {
          var n = u[e];
          a.addEventListener(
            n.type,
            n.attachedListener,
            fe(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), u)
        for (e = 0; e < u.length; e++)
          n = u[e], a.removeEventListener(
            n.type,
            n.attachedListener,
            fe(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, Tt.prototype.focus = function(l) {
    T(
      this._fragmentFiber.child,
      !0,
      Dv,
      l,
      void 0,
      void 0
    );
  };
  function Dv(l, t) {
    return l.tag === 6 ? !1 : (l = B(l), Fy(l, t));
  }
  Tt.prototype.focusLast = function(l) {
    var t = [];
    T(
      this._fragmentFiber.child,
      !0,
      vo,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !Dv(t[u], l); u--) ;
  };
  function vo(l, t) {
    return t.push(l), !1;
  }
  Tt.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = B(l), l = Pe(l).activeElement, l !== null && T(
      this._fragmentFiber.child,
      !1,
      By,
      l,
      void 0,
      void 0
    ));
  };
  function By(l, t) {
    return l.tag === 6 ? !1 : (l = B(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Tt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), T(
      this._fragmentFiber.child,
      !1,
      Qy,
      l,
      void 0,
      void 0
    );
  };
  function Qy(l, t) {
    return l.tag === 6 || (l = B(l), t.observe(l)), !1;
  }
  Tt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), T(
        this._fragmentFiber.child,
        !1,
        Ly,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Bt.length; u++) {
        var a = Bt[u];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Bt[t++] = a;
      }
      Bt.length = t;
    }
  };
  function Ly(l, t) {
    return l.tag === 6 || (l = B(l), t.unobserve(l)), !1;
  }
  var Bt = [], mo = !1;
  function Gy(l, t, u) {
    Bt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), mo || (mo = !0, $y(function() {
      mo = !1;
      var a = Bt;
      Bt = [];
      for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Tt.prototype.getClientRects = function() {
    var l = [];
    return T(
      this._fragmentFiber.child,
      !1,
      Xy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Xy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = B(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Tt.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : B(t).getRootNode(l);
  }, Tt.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    T(
      this._fragmentFiber.child,
      !1,
      vo,
      u,
      void 0,
      void 0
    );
    var a = B(t);
    if (u.length === 0) {
      if (u = a, Nl(this._fragmentFiber)) {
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
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var e = a = u.compareDocumentPosition(l);
      return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = dl(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = B(u).compareDocumentPosition(
        l
      ), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = B(u[0]), e = B(u[u.length - 1]);
    var n = Nl(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(l), c = e.compareDocumentPosition(l), i = f & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || i || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || py(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function py(l, t, u, a, e) {
    var n = la(e);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
      l: {
        for (n = t, t = R(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = ct(
      u,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Xl,
      n,
      u
    ), n = p, p = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ct(
      a,
      n,
      Gt
    ), t === null ? t = !1 : (T(
      t,
      !0,
      Lt,
      n,
      a
    ), n = p, cl = p = null, t = n !== null)), t) : !1;
  }
  function qv(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Tt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(m(566));
    var t = [];
    T(
      this._fragmentFiber.child,
      !1,
      vo,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var a = dl(
        this._fragmentFiber
      );
      if (a = u ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = B(a), qv(l, u);
        return;
      }
      if (a = B(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length); ) {
      var e = t[a];
      e.tag === 6 ? (e = B(e), qv(e, u)) : B(e).scrollIntoView(l), a += u ? -1 : 1;
    }
  };
  function Vy(l, t) {
    return l = B(l), Uv(l, t), !1;
  }
  function Uv(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Rv(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.addEventListener(
          e.type,
          e.attachedListener,
          fe(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var f = 0, c = 0; c < Bt.length; c++) {
        var i = Bt[c];
        (i.fragmentInstance !== t || i.observer !== n || i.instance !== l) && (Bt[f++] = i);
      }
      Bt.length = f, n.observe(l);
    }), Uv(l, t));
  }
  function Zy(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var e = u[a];
        l.removeEventListener(
          e.type,
          e.attachedListener,
          fe(e.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Gy(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function ro(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ro(u), _n(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function Ky(l, t, u, a) {
    for (; l.nodeType === 1; ) {
      var e = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[ge])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = e.name == null ? null : "" + e.name;
        if (e.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = qt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Jy(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Hv(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = qt(l.nextSibling), l === null)) return null;
    return l;
  }
  function yo(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ho(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function wy(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), u.removeEventListener("DOMContentLoaded", a);
      };
      u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function qt(l) {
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
  var go = null;
  function Cv(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return qt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function jv(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Fy(l, t) {
    function u() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return a;
  }
  function $y(l) {
    bv(function() {
      bv(function(t) {
        return l(t);
      });
    });
  }
  function xv(l, t, u) {
    switch (t = Pe(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(m(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(m(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(m(454));
        return l;
      default:
        throw Error(m(451));
    }
  }
  function Yv(l, t, u) {
    for (var a in u) {
      var e = u[a];
      u.hasOwnProperty(a) && e != null && rl(l, t, a, null, Oy, e);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Zt && (l.onclick = null), _n(l);
  }
  function So(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    _n(l);
  }
  var Ut = /* @__PURE__ */ new Map(), Bv = /* @__PURE__ */ new Set();
  function ln(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Su = G.d;
  G.d = {
    f: Wy,
    r: Iy,
    D: ky,
    C: Py,
    L: lh,
    m: th,
    X: ah,
    S: uh,
    M: eh
  };
  function Wy() {
    var l = Su.f(), t = Mf();
    return l || t;
  }
  function Iy(l) {
    var t = Na(l);
    t !== null && t.tag === 5 && t.type === "form" ? L0(t) : Su.r(l);
  }
  var ce = typeof document > "u" ? null : document;
  function Qv(l, t, u) {
    var a = ce;
    if (a && typeof t == "string" && t) {
      var e = zt(t);
      e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Bv.has(e) || (Bv.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), Fl(t, "link", l), Bl(t), a.head.appendChild(t)));
    }
  }
  function ky(l) {
    Su.D(l), Qv("dns-prefetch", l, null);
  }
  function Py(l, t) {
    Su.C(l, t), Qv("preconnect", l, t);
  }
  function lh(l, t, u) {
    Su.L(l, t, u);
    var a = ce;
    if (a && l && t) {
      var e = 'link[rel="preload"][as="' + zt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + zt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + zt(
        u.imageSizes
      ) + '"]')) : e += '[href="' + zt(l) + '"]';
      var n = e;
      switch (t) {
        case "style":
          n = ie(l);
          break;
        case "script":
          n = oe(l);
      }
      if (!(Ut.has(n) || (l = w(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Ut.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(tn(n)) || t === "script" && a.querySelector(un(n))))) {
        var f = a.createElement("link");
        Fl(f, "link", l), t === "style" && (f[zn] = !0, f.onload = f.onerror = function() {
          Io(f);
        }), Bl(f), a.head.appendChild(f);
      }
    }
  }
  function th(l, t) {
    Su.m(l, t);
    var u = ce;
    if (u && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + zt(a) + '"][href="' + zt(l) + '"]', n = e;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = oe(l);
      }
      if (!Ut.has(n) && (l = w({ rel: "modulepreload", href: l }, t), Ut.set(n, l), u.querySelector(e) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(un(n)))
              return;
        }
        a = u.createElement("link"), Fl(a, "link", l), Bl(a), u.head.appendChild(a);
      }
    }
  }
  function uh(l, t, u) {
    Su.S(l, t, u);
    var a = ce;
    if (a && l) {
      var e = Aa(a).hoistableStyles, n = ie(l);
      t = t || "default";
      var f = e.get(n);
      if (!f) {
        var c = { loading: 0, preload: null };
        if (f = a.querySelector(
          tn(n)
        ))
          c.loading = 5;
        else {
          l = w(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Ut.get(n)) && To(l, u);
          var i = f = a.createElement("link");
          Bl(i), Fl(i, "link", l), i._p = new Promise(function(y, S) {
            i.onload = y, i.onerror = S;
          }), i.addEventListener("load", function() {
            c.loading |= 1;
          }), i.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, jf(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: c
        }, e.set(n, f);
      }
    }
  }
  function ah(l, t) {
    Su.X(l, t);
    var u = ce;
    if (u && l) {
      var a = Aa(u).hoistableScripts, e = oe(l), n = a.get(e);
      n || (n = u.querySelector(un(e)), n || (l = w({ src: l, async: !0 }, t), (t = Ut.get(e)) && bo(l, t), n = u.createElement("script"), Bl(n), Fl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function eh(l, t) {
    Su.M(l, t);
    var u = ce;
    if (u && l) {
      var a = Aa(u).hoistableScripts, e = oe(l), n = a.get(e);
      n || (n = u.querySelector(un(e)), n || (l = w({ src: l, async: !0, type: "module" }, t), (t = Ut.get(e)) && bo(l, t), n = u.createElement("script"), Bl(n), Fl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(e, n));
    }
  }
  function Lv(l, t, u, a) {
    var e = (e = Eu.current) ? ln(e) : null;
    if (!e) throw Error(m(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ie(u.href), t = Aa(
          e
        ).hoistableStyles, a = t.get(u), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = ie(u.href);
          var n = Aa(
            e
          ).hoistableStyles, f = n.get(l);
          if (f || (e = e.ownerDocument || e, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, f), (n = e.querySelector(
            tn(l)
          )) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Ut.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Ut.set(l, n)), nh(
            e,
            l,
            n,
            f.state
          ))), t && a === null)
            throw Error(m(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(m(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = oe(u), t = Aa(
          e
        ).hoistableScripts, a = t.get(u), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(m(444, l));
    }
  }
  function ie(l) {
    return 'href="' + zt(l) + '"';
  }
  function tn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Gv(l) {
    return w({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function nh(l, t, u, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[zn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[zn] = !0, t.onload = t.onerror = Io.bind(null, t), Fl(t, "link", u), Bl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function oe(l) {
    return '[src="' + zt(l) + '"]';
  }
  function un(l) {
    return "script[async]" + l;
  }
  function Xv(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + zt(u.href) + '"]'
          );
          if (a)
            return t.instance = a, Bl(a), a;
          var e = w({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Bl(a), Fl(a, "style", e), jf(a, u.precedence, l), t.instance = a;
        case "stylesheet":
          e = ie(u.href);
          var n = l.querySelector(
            tn(e)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Bl(n), n;
          a = Gv(u), (e = Ut.get(e)) && To(a, e), n = (l.ownerDocument || l).createElement("link"), Bl(n);
          var f = n;
          return f._p = new Promise(function(c, i) {
            f.onload = c, f.onerror = i;
          }), Fl(n, "link", a), t.state.loading |= 4, jf(n, u.precedence, l), t.instance = n;
        case "script":
          return n = oe(u.src), (e = l.querySelector(
            un(n)
          )) ? (t.instance = e, Bl(e), e) : (a = u, (e = Ut.get(n)) && (a = w({}, u), bo(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), Bl(e), Fl(e, "link", a), l.head.appendChild(e), t.instance = e);
        case "void":
          return null;
        default:
          throw Error(m(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, jf(a, u.precedence, l));
    return t.instance;
  }
  function jf(l, t, u) {
    for (var a = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
      var c = a[f];
      if (c.dataset.precedence === t) n = c;
      else if (n !== e) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function To(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function bo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var xf = null;
  function pv(l, t, u) {
    if (xf === null) {
      var a = /* @__PURE__ */ new Map(), e = xf = /* @__PURE__ */ new Map();
      e.set(u, a);
    } else
      e = xf, a = e.get(u), a || (a = /* @__PURE__ */ new Map(), e.set(u, a));
    if (a.has(l)) return a;
    for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
      var n = u[e];
      if (!(n[ge] || n[Vl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = n.getAttribute(t) || "";
        f = l + f;
        var c = a.get(f);
        c ? c.push(n) : a.set(f, [n]);
      }
    }
    return a;
  }
  function Eo(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function fh(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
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
  function Vv(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Zv(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Kv(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Jv(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Kv(t), l.suspenseyImages.push(t)), l = oh.bind(l), t.decode().then(l, l));
  }
  function ch(l, t, u, a) {
    if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var e = ie(a.href), n = t.querySelector(
          tn(e)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = an.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Bl(n);
          return;
        }
        n = t.ownerDocument || t, a = Gv(a), (e = Ut.get(e)) && To(a, e), n = n.createElement("link"), Bl(n);
        var f = n;
        f._p = new Promise(function(c, i) {
          f.onload = c, f.onerror = i;
        }), Fl(n, "link", a), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = an.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Yf = 0;
  function ih(l, t) {
    return l.stylesheets && l.count === 0 && Qf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var a = setTimeout(function() {
        if (l.stylesheets && Qf(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Yf === 0 && (Yf = 62500 * Ay());
      var e = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Qf(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Yf ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(e);
      };
    } : null;
  }
  function wv(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Qf(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function an() {
    this.count--, wv(this);
  }
  function oh() {
    this.imgCount--, wv(this);
  }
  var Bf = null;
  function Qf(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Bf = /* @__PURE__ */ new Map(), t.forEach(sh, l), Bf = null, an.call(l));
  }
  function sh(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Bf.get(l);
      if (u) var a = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Bf.set(l, u);
        for (var e = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < e.length; n++) {
          var f = e[n];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
        }
        a && u.set(null, a);
      }
      e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = an.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    }
  }
  var se = {
    $$typeof: Yl,
    Provider: null,
    Consumer: null,
    _currentValue: au,
    _currentValue2: au,
    _threadCount: 0
  };
  function dh(l, t, u, a, e, n, f, c, i) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lc(0), this.hiddenUpdates = lc(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = i, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Fv(l, t, u, a, e, n, f, c, i, y, S, E) {
    return l = new dh(
      l,
      t,
      u,
      f,
      i,
      y,
      S,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = ut(3, null, null, t), l.current = n, n.stateNode = l, t = xc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: u,
      cache: t
    }, Lc(n), l;
  }
  function $v(l) {
    return l ? (l = Ya, l) : Ya;
  }
  function Wv(l, t, u, a, e, n) {
    e = $v(e), a.context === null ? a.context = e : a.pendingContext = e, a = Hu(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Cu(l, a, t), u !== null && (ft(u, l, t), je(u, l, t));
  }
  function Iv(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function zo(l, t) {
    Iv(l, t), (l = l.alternate) && Iv(l, t);
  }
  function kv(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ea(l, 67108864);
      t !== null && ft(t, l, 67108864), zo(l, 67108864);
    }
  }
  function Pv(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = St();
      t = tc(t);
      var u = ea(l, t);
      u !== null && ft(u, l, t), zo(l, t);
    }
  }
  var de = !0;
  function vh(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 2, _o(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function mh(l, t, u, a) {
    var e = U.T;
    U.T = null;
    var n = G.p;
    try {
      G.p = 8, _o(l, t, u, a);
    } finally {
      G.p = n, U.T = e;
    }
  }
  function _o(l, t, u, a) {
    if (de) {
      var e = Oo(a);
      if (e === null)
        ao(
          l,
          t,
          a,
          Lf,
          u
        ), tm(l, a);
      else if (yh(
        e,
        l,
        t,
        u,
        a
      ))
        a.stopPropagation();
      else if (tm(l, a), t & 4 && -1 < rh.indexOf(l)) {
        for (; e !== null; ) {
          var n = Na(e);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var f = Pu(n.pendingLanes);
                  if (f !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; f; ) {
                      var i = 1 << 31 - dt(f);
                      c.entanglements[1] |= i, f &= ~i;
                    }
                    lu(n), (nl & 6) === 0 && (Of = ot() + 500, We(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ea(n, 2), c !== null && ft(c, n, 2), Mf(), zo(n, 2);
            }
          if (n = Oo(a), n === null && ao(
            l,
            t,
            a,
            Lf,
            u
          ), n === e) break;
          e = n;
        }
        e !== null && a.stopPropagation();
      } else
        ao(
          l,
          t,
          a,
          null,
          u
        );
    }
  }
  function Oo(l) {
    return l = ic(l), No(l);
  }
  var Lf = null;
  function No(l) {
    if (Lf = null, l = la(l), l !== null) {
      var t = fl(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = Dl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = _l(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Lf = l, null;
  }
  function lm(l) {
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
        switch (Am()) {
          case Lo:
            return 2;
          case Go:
            return 8;
          case gn:
          case Mm:
            return 32;
          case Xo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ao = !1, Ku = null, Ju = null, wu = null, en = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map(), Fu = [], rh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function tm(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ku = null;
        break;
      case "dragenter":
      case "dragleave":
        Ju = null;
        break;
      case "mouseover":
      case "mouseout":
        wu = null;
        break;
      case "pointerover":
      case "pointerout":
        en.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        nn.delete(t.pointerId);
    }
  }
  function fn(l, t, u, a, e, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [e]
    }, t !== null && (t = Na(t), t !== null && kv(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l);
  }
  function yh(l, t, u, a, e) {
    switch (t) {
      case "focusin":
        return Ku = fn(
          Ku,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "dragenter":
        return Ju = fn(
          Ju,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "mouseover":
        return wu = fn(
          wu,
          l,
          t,
          u,
          a,
          e
        ), !0;
      case "pointerover":
        var n = e.pointerId;
        return en.set(
          n,
          fn(
            en.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
      case "gotpointercapture":
        return n = e.pointerId, nn.set(
          n,
          fn(
            nn.get(n) || null,
            l,
            t,
            u,
            a,
            e
          )
        ), !0;
    }
    return !1;
  }
  function um(l) {
    var t = la(l.target);
    if (t !== null) {
      var u = fl(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = Dl(u), t !== null) {
            l.blockedOn = t, Fo(l.priority, function() {
              Pv(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = _l(u), t !== null) {
            l.blockedOn = t, Fo(l.priority, function() {
              Pv(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Gf(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = Oo(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var a = new u.constructor(
          u.type,
          u
        );
        cc = a, u.target.dispatchEvent(a), cc = null;
      } else
        return t = Na(u), t !== null && kv(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function am(l, t, u) {
    Gf(l) && u.delete(t);
  }
  function hh() {
    Ao = !1, Ku !== null && Gf(Ku) && (Ku = null), Ju !== null && Gf(Ju) && (Ju = null), wu !== null && Gf(wu) && (wu = null), en.forEach(am), nn.forEach(am);
  }
  function Xf(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ao || (Ao = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      hh
    )));
  }
  var pf = null;
  function em(l) {
    pf !== l && (pf = l, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        pf === l && (pf = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], a = l[t + 1], e = l[t + 2];
          if (typeof a != "function") {
            if (No(a || u) === null)
              continue;
            break;
          }
          var n = Na(u);
          n !== null && (l.splice(t, 3), t -= 3, fi(
            n,
            {
              pending: !0,
              data: e,
              method: u.method,
              action: a
            },
            a,
            e
          ));
        }
      }
    ));
  }
  function ve(l) {
    function t(i) {
      return Xf(i, l);
    }
    Ku !== null && Xf(Ku, l), Ju !== null && Xf(Ju, l), wu !== null && Xf(wu, l), en.forEach(t), nn.forEach(t);
    for (var u = 0; u < Fu.length; u++) {
      var a = Fu[u];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Fu.length && (u = Fu[0], u.blockedOn === null); )
      um(u), u.blockedOn === null && Fu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (a = 0; a < u.length; a += 3) {
        var e = u[a], n = u[a + 1], f = e[tt] || null;
        if (typeof n == "function")
          f || em(u);
        else if (f) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (e = n, f = n[tt] || null)
              c = f.formAction;
            else if (No(e) !== null) continue;
          } else c = f.action;
          typeof c == "function" ? u[a + 1] = c : (u.splice(a, 3), a -= 3), em(u);
        }
      }
  }
  function nm() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(f) {
            return e = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      e !== null && (e(), e = null), a || setTimeout(u, 20);
    }
    function u() {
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
      var a = !1, e = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null);
      };
    }
  }
  function Mo(l) {
    this._internalRoot = l;
  }
  Vf.prototype.render = Mo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(m(409));
    var u = t.current, a = St();
    Wv(u, a, l, t, null, null);
  }, Vf.prototype.unmount = Mo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Wv(l.current, 2, null, l, null, null), Mf(), t[Oa] = null;
    }
  };
  function Vf(l) {
    this._internalRoot = l;
  }
  Vf.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = wo();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < Fu.length && t !== 0 && t < Fu[u].priority; u++) ;
      Fu.splice(u, 0, l), u === 0 && um(l);
    }
  };
  var fm = x.version;
  if (fm !== "19.3.0")
    throw Error(
      m(
        527,
        fm,
        "19.3.0"
      )
    );
  G.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(m(188)) : (l = Object.keys(l).join(","), Error(m(268, l)));
    return l = P(t), l = l !== null ? q(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var gh = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zf.isDisabled && Zf.supportsFiber)
      try {
        re = Zf.inject(
          gh
        ), st = Zf;
      } catch {
      }
  }
  return on.createRoot = function(l, t) {
    if (!K(l)) throw Error(m(299));
    var u = !1, a = "", e = $0, n = W0, f = I0;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Fv(
      l,
      1,
      !1,
      null,
      null,
      u,
      a,
      null,
      e,
      n,
      f,
      nm
    ), l[Oa] = t.current, uo(l), new Mo(t);
  }, on.hydrateRoot = function(l, t, u) {
    if (!K(l)) throw Error(m(299));
    var a = !1, e = "", n = $0, f = W0, c = I0, i = null;
    return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (c = u.onRecoverableError), u.formState !== void 0 && (i = u.formState)), t = Fv(
      l,
      1,
      !0,
      t,
      u ?? null,
      a,
      e,
      i,
      n,
      f,
      c,
      nm
    ), t.context = $v(null), u = t.current, a = St(), a = tc(a), e = Hu(a), e.callback = null, Cu(u, e, a), u = a, t.current.lanes = u, he(t, u), lu(t), l[Oa] = t.current, uo(l), new Vf(t);
  }, on.version = "19.3.0", on;
}
var hm;
function Ah() {
  if (hm) return qo.exports;
  hm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (x) {
        console.error(x);
      }
  }
  return s(), qo.exports = Nh(), qo.exports;
}
var mn = Ah();
const Tm = "prods-rfq";
function bm() {
  try {
    const s = JSON.parse(localStorage.getItem(Tm) ?? "[]");
    if (!Array.isArray(s)) return [];
    const x = /* @__PURE__ */ new Set();
    return s.filter((N) => {
      if (!N || typeof N != "object") return !1;
      const m = N;
      return m.kind !== "catalog" || typeof m.product_id != "string" || typeof m.part_number != "string" || x.has(m.product_id) ? !1 : (x.add(m.product_id), !0);
    });
  } catch {
    return [];
  }
}
function xo(s) {
  localStorage.setItem(Tm, JSON.stringify(s));
}
function Mh({ productID: s, partNumber: x }) {
  const N = () => {
    const m = bm();
    m.some((K) => K.product_id === s) || m.push({ kind: "catalog", product_id: s, part_number: x }), xo(m), window.location.assign(`/rfq?product_id=${encodeURIComponent(s)}`);
  };
  return /* @__PURE__ */ z.jsx("button", { onClick: N, children: "Add to RFQ list" });
}
var Wu = Yo(), gm = Sm();
function Em({ root: s }) {
  const x = Wu.useMemo(() => [...document.querySelectorAll("[data-rfq-select]")].flatMap((B) => {
    const p = B.dataset.rfqSelect, cl = B.dataset.partNumber;
    return p && cl ? [{ element: B, item: { kind: "catalog", product_id: p, part_number: cl } }] : [];
  }), []), N = Wu.useMemo(() => [...document.querySelectorAll("[data-row-more]")].flatMap((B) => {
    const p = B.dataset.rowMore, cl = p ? document.querySelector(`tr[data-product-row="${CSS.escape(p)}"]`) : null;
    return !p || !cl ? [] : (cl.id = `product-row-${p}`, [{ element: B, productID: p, row: cl }]);
  }), []), [m, K] = Wu.useState(bm), [fl, Dl] = Wu.useState(() => /* @__PURE__ */ new Set());
  Wu.useEffect(() => {
    window.matchMedia("(max-width: 1024px)").matches && document.querySelectorAll(".catalog-disclosure[open]").forEach((B) => B.removeAttribute("open"));
  }, []);
  const _l = s.dataset.selectLabel ?? "Select for RFQ", sl = s.dataset.selectedLabel ?? "Selected products", P = s.dataset.clearLabel ?? "Clear selection", q = s.dataset.requestLabel ?? "Request quote", T = s.dataset.moreLabel ?? "More details", R = s.dataset.lessLabel ?? "Less details", Nl = (B, p) => {
    const cl = p ? [...m.filter((Xl) => Xl.product_id !== B.product_id), B] : m.filter((Xl) => Xl.product_id !== B.product_id);
    K(cl), xo(cl);
  }, dl = () => {
    K([]), xo([]);
  }, xl = Wu.useMemo(() => {
    const B = new URLSearchParams({ lang: document.documentElement.lang });
    return m.forEach((p) => B.append("product_id", p.product_id)), `/rfq?${B.toString()}`;
  }, [m]);
  return /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    x.map(({ element: B, item: p }) => gm.createPortal(
      /* @__PURE__ */ z.jsxs("label", { className: "rfq-select-control", children: [
        /* @__PURE__ */ z.jsx(
          "input",
          {
            type: "checkbox",
            checked: m.some((cl) => cl.product_id === p.product_id),
            onChange: (cl) => Nl(p, cl.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ z.jsx("span", { children: _l })
      ] }),
      B,
      p.product_id
    )),
    N.map(({ element: B, productID: p, row: cl }) => gm.createPortal(
      /* @__PURE__ */ z.jsx(
        "button",
        {
          className: "row-more-control",
          type: "button",
          "aria-expanded": fl.has(p),
          "aria-controls": cl.id,
          onClick: () => {
            const Xl = new Set(fl);
            Xl.has(p) ? Xl.delete(p) : Xl.add(p), cl.classList.toggle("is-expanded", Xl.has(p)), Dl(Xl);
          },
          children: fl.has(p) ? R : T
        }
      ),
      B,
      p
    )),
    m.length > 0 ? /* @__PURE__ */ z.jsxs("aside", { className: "rfq-selection-tray", "aria-live": "polite", children: [
      /* @__PURE__ */ z.jsxs("span", { children: [
        /* @__PURE__ */ z.jsx("strong", { children: m.length }),
        " ",
        sl
      ] }),
      /* @__PURE__ */ z.jsx("a", { className: "button", href: xl, children: q }),
      /* @__PURE__ */ z.jsx("button", { type: "button", onClick: dl, children: P })
    ] }) : null
  ] });
}
function tu(s) {
  return s?.textContent?.trim() ?? "";
}
function sn(s, x) {
  return s?.getAttribute(x) ?? "";
}
function Dh(s) {
  const x = s.querySelector(".catalog-heading"), N = x?.querySelector("form.catalog-search"), m = s.querySelector(".category-browser"), K = s.querySelector(".listing-toolbar"), fl = s.querySelector(".catalog-results .notice, .catalog-results > .notice"), Dl = s.querySelector(".catalog-table"), _l = s.querySelector("#listing-rfq-island"), sl = K?.querySelector("form");
  return {
    eyebrow: tu(x?.querySelector(".eyebrow")),
    title: tu(x?.querySelector("h1")),
    searchAction: sn(N, "action"),
    searchLang: N?.querySelector('input[name="lang"]')?.value ?? "en-US",
    searchQuery: N?.querySelector('input[name="q"]')?.value ?? "",
    searchLabel: tu(N?.querySelector("label")).replace(/\s*$/, "") || "Part number or name",
    searchSubmit: tu(N?.querySelector("button")) || "Search",
    categoryLabel: tu(s.querySelector(".catalog-disclosure:not(.filter-disclosure) > summary")) || "Category",
    categories: [...m?.querySelectorAll(":scope > ul > li > a") ?? []].map((P) => ({
      href: sn(P, "href"),
      name: tu(P.querySelector("span")) || tu(P),
      meta: tu(P.querySelector("small"))
    })),
    childrenHTML: s.querySelector(".category-children")?.innerHTML ?? "",
    filterHTML: s.querySelector(".catalog-filter-sidebar")?.innerHTML ?? "",
    totalHTML: K?.querySelector("p")?.innerHTML ?? "",
    sortAction: sn(sl, "action") || sn(N, "action"),
    sortHTML: sl?.innerHTML ?? "",
    noticeHTML: fl?.innerHTML ?? "",
    tableLabel: sn(s.querySelector(".catalog-table-region"), "aria-label"),
    columns: [...Dl?.querySelectorAll("thead th") ?? []].map((P) => {
      const q = tu(P.querySelector("small"));
      return { label: [...P.childNodes].filter((R) => R.nodeType === Node.TEXT_NODE).map((R) => R.textContent?.trim() ?? "").join(" ").trim() || tu(P).replace(q, "").trim(), unit: q };
    }),
    rows: [...Dl?.querySelectorAll("tbody tr") ?? []].map((P) => ({
      productId: P.dataset.productRow ?? "",
      cells: [...P.querySelectorAll("td")].map((q) => ({
        label: q.getAttribute("data-label") ?? "",
        mobile: q.getAttribute("data-mobile") ?? "true",
        html: q.innerHTML
      }))
    })),
    listingRFQ: {
      selectLabel: _l?.dataset.selectLabel ?? "Select for RFQ",
      selectedLabel: _l?.dataset.selectedLabel ?? "Selected products",
      clearLabel: _l?.dataset.clearLabel ?? "Clear selection",
      requestLabel: _l?.dataset.requestLabel ?? "Request quote",
      moreLabel: _l?.dataset.moreLabel ?? "More details",
      lessLabel: _l?.dataset.lessLabel ?? "Less details"
    },
    paginationHTML: s.querySelector(".pagination")?.innerHTML ?? ""
  };
}
function qh(s) {
  const x = Wu.useRef(null);
  return Wu.useLayoutEffect(() => {
    const N = x.current;
    if (!N || s.rows.length === 0) return;
    const m = mn.createRoot(N);
    return m.render(/* @__PURE__ */ z.jsx(Em, { root: N })), () => m.unmount();
  }, [s.rows.length]), /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("div", { className: "catalog-heading", children: [
      /* @__PURE__ */ z.jsxs("div", { children: [
        /* @__PURE__ */ z.jsx("p", { className: "eyebrow", children: s.eyebrow }),
        /* @__PURE__ */ z.jsx("h1", { children: s.title })
      ] }),
      /* @__PURE__ */ z.jsxs("form", { action: s.searchAction, method: "get", role: "search", className: "catalog-search", children: [
        /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "lang", value: s.searchLang }),
        /* @__PURE__ */ z.jsxs("label", { children: [
          s.searchLabel,
          " ",
          /* @__PURE__ */ z.jsx("input", { name: "q", defaultValue: s.searchQuery })
        ] }),
        /* @__PURE__ */ z.jsx("button", { children: s.searchSubmit })
      ] })
    ] }),
    s.categories.length > 0 ? /* @__PURE__ */ z.jsxs("details", { className: "catalog-disclosure", open: !0, children: [
      /* @__PURE__ */ z.jsx("summary", { children: s.categoryLabel }),
      /* @__PURE__ */ z.jsx("nav", { className: "category-browser", "aria-label": s.categoryLabel, children: /* @__PURE__ */ z.jsx("ul", { children: s.categories.map((N) => /* @__PURE__ */ z.jsx("li", { children: /* @__PURE__ */ z.jsxs("a", { href: N.href, children: [
        /* @__PURE__ */ z.jsx("span", { children: N.name }),
        N.meta ? /* @__PURE__ */ z.jsx("small", { children: N.meta }) : null
      ] }) }, N.href)) }) })
    ] }) : null,
    s.childrenHTML ? /* @__PURE__ */ z.jsx("section", { className: "category-children", dangerouslySetInnerHTML: { __html: s.childrenHTML } }) : null,
    /* @__PURE__ */ z.jsxs("div", { className: "catalog-workspace", children: [
      s.filterHTML ? /* @__PURE__ */ z.jsx(
        "aside",
        {
          className: "catalog-filter-sidebar",
          dangerouslySetInnerHTML: { __html: s.filterHTML }
        }
      ) : null,
      /* @__PURE__ */ z.jsxs("div", { className: "catalog-results", children: [
        s.totalHTML || s.sortHTML ? /* @__PURE__ */ z.jsxs("div", { className: "listing-toolbar", children: [
          s.totalHTML ? /* @__PURE__ */ z.jsx("p", { dangerouslySetInnerHTML: { __html: s.totalHTML } }) : null,
          s.sortHTML ? /* @__PURE__ */ z.jsx(
            "form",
            {
              action: s.sortAction,
              method: "get",
              dangerouslySetInnerHTML: { __html: s.sortHTML }
            }
          ) : null
        ] }) : null,
        s.rows.length > 0 ? /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
          /* @__PURE__ */ z.jsx("div", { className: "catalog-table-region", role: "region", "aria-label": s.tableLabel || s.title, tabIndex: 0, children: /* @__PURE__ */ z.jsxs("table", { className: "catalog-table", children: [
            /* @__PURE__ */ z.jsx("thead", { children: /* @__PURE__ */ z.jsx("tr", { children: s.columns.map((N) => /* @__PURE__ */ z.jsxs("th", { scope: "col", children: [
              N.label,
              N.unit ? /* @__PURE__ */ z.jsx("small", { children: N.unit }) : null
            ] }, N.label)) }) }),
            /* @__PURE__ */ z.jsx("tbody", { children: s.rows.map((N) => /* @__PURE__ */ z.jsx("tr", { "data-product-row": N.productId, children: N.cells.map((m, K) => /* @__PURE__ */ z.jsx(
              "td",
              {
                "data-label": m.label,
                "data-mobile": m.mobile,
                dangerouslySetInnerHTML: { __html: m.html }
              },
              `${N.productId}-${K}`
            )) }, N.productId)) })
          ] }) }),
          /* @__PURE__ */ z.jsx(
            "div",
            {
              ref: x,
              id: "listing-rfq-island",
              "data-select-label": s.listingRFQ.selectLabel,
              "data-selected-label": s.listingRFQ.selectedLabel,
              "data-clear-label": s.listingRFQ.clearLabel,
              "data-request-label": s.listingRFQ.requestLabel,
              "data-more-label": s.listingRFQ.moreLabel,
              "data-less-label": s.listingRFQ.lessLabel
            }
          )
        ] }) : s.noticeHTML ? /* @__PURE__ */ z.jsx("section", { className: "notice", dangerouslySetInnerHTML: { __html: s.noticeHTML } }) : null,
        s.paginationHTML ? /* @__PURE__ */ z.jsx(
          "nav",
          {
            className: "pagination",
            "aria-label": "Pagination",
            dangerouslySetInnerHTML: { __html: s.paginationHTML }
          }
        ) : null
      ] })
    ] })
  ] });
}
function Qt(s) {
  return s?.textContent?.trim() ?? "";
}
function zm(s, x) {
  return s.querySelector(`[name="${CSS.escape(x)}"]`);
}
function Tu(s, x) {
  return zm(s, x)?.value ?? "";
}
function dn(s, x) {
  const m = zm(s, x)?.closest("label")?.querySelector("span");
  return Qt(m);
}
function El(s, x) {
  return s.dataset[x] ?? "";
}
function Uh(s) {
  const x = [...s.querySelectorAll("[data-rfq-product-id]")];
  return x.length > 0 ? x.flatMap((N) => {
    const m = N.dataset.rfqProductId;
    return m ? [{ id: m, partNumber: N.dataset.partNumber ?? "", name: N.dataset.name ?? "" }] : [];
  }) : [...s.querySelectorAll(".rfq-products li")].flatMap((N) => {
    const m = N.querySelector('[name="product_id"]')?.value.trim();
    if (!m) return [];
    const K = Qt(N.querySelector("strong")), fl = Qt(N).replace(K, "").replace(/^[—\-\s]+/, "");
    return [{ id: m, partNumber: K, name: fl }];
  });
}
function Rh(s) {
  const x = s.querySelector("form"), N = Uh(s), m = Tu(s, "kind") || El(s, "kind");
  return {
    action: El(s, "action") || x?.getAttribute("action") || "",
    csrf: El(s, "csrf") || Tu(s, "csrf_token"),
    submissionKey: El(s, "submissionKey") || Tu(s, "submission_key"),
    title: El(s, "title") || Qt(s.querySelector("h1")),
    lead: El(s, "lead") || Qt(s.querySelector(".rfq-lead")),
    error: El(s, "error") || Qt(s.querySelector(".error")),
    kind: m === "catalog" || N.length > 0 ? "catalog" : "requested",
    products: N,
    rawQuery: El(s, "rawQuery") || Tu(s, "raw_query"),
    requested: El(s, "requested") || Tu(s, "requested"),
    name: El(s, "name") || Tu(s, "name"),
    email: El(s, "email") || Tu(s, "email"),
    quantity: El(s, "quantity") || Tu(s, "quantity"),
    notes: El(s, "notes") || Tu(s, "notes"),
    labels: {
      requestQuote: El(s, "requestQuote") || Qt(s.querySelector(".eyebrow")) || "Request a quote",
      needHeading: El(s, "needHeading") || Qt(s.querySelector("#rfq-need-heading")) || "What you need",
      contactHeading: El(s, "contactHeading") || Qt(s.querySelector("#rfq-contact-heading")) || "How to reach you",
      catalogProduct: El(s, "catalogProduct") || "Catalog product",
      requestedPart: El(s, "requestedPart") || dn(s, "requested") || "Requested part",
      originalSearch: El(s, "originalSearch") || "Original search",
      name: El(s, "nameLabel") || dn(s, "name") || "Name",
      email: El(s, "emailLabel") || dn(s, "email") || "Email",
      quantity: El(s, "quantityLabel") || dn(s, "quantity") || "Quantity (optional)",
      notes: El(s, "notesLabel") || dn(s, "notes") || "Notes",
      submit: El(s, "submitLabel") || Qt(s.querySelector('button[type="submit"]')) || "Submit RFQ",
      footnote: El(s, "footnote") || Qt(s.querySelector(".rfq-footnote"))
    }
  };
}
function Hh({
  action: s,
  csrf: x,
  submissionKey: N,
  title: m,
  lead: K,
  error: fl,
  kind: Dl,
  products: _l,
  rawQuery: sl,
  requested: P,
  name: q,
  email: T,
  quantity: R,
  notes: Nl,
  labels: dl,
  wrap: xl = !0
}) {
  const B = /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
    /* @__PURE__ */ z.jsxs("header", { className: "rfq-intro", children: [
      /* @__PURE__ */ z.jsx("p", { className: "eyebrow", children: dl.requestQuote }),
      /* @__PURE__ */ z.jsx("h1", { children: m }),
      K ? /* @__PURE__ */ z.jsx("p", { className: "rfq-lead", children: K }) : null
    ] }),
    fl ? /* @__PURE__ */ z.jsx("p", { className: "error", role: "alert", children: fl }) : null,
    /* @__PURE__ */ z.jsxs("form", { className: "rfq-form", method: "post", action: s, children: [
      /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "csrf_token", value: x }),
      /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "submission_key", value: N }),
      /* @__PURE__ */ z.jsxs("section", { className: "rfq-panel", "aria-labelledby": "rfq-need-heading", children: [
        /* @__PURE__ */ z.jsx("h2", { id: "rfq-need-heading", children: dl.needHeading }),
        Dl === "catalog" ? /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
          /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "kind", value: "catalog" }),
          /* @__PURE__ */ z.jsxs("fieldset", { className: "rfq-products", children: [
            /* @__PURE__ */ z.jsx("legend", { children: dl.catalogProduct }),
            /* @__PURE__ */ z.jsx("ul", { children: _l.map((p) => /* @__PURE__ */ z.jsxs("li", { children: [
              /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "product_id", value: p.id }),
              /* @__PURE__ */ z.jsx("strong", { children: p.partNumber }),
              p.name ? ` — ${p.name}` : null
            ] }, p.id)) })
          ] })
        ] }) : /* @__PURE__ */ z.jsxs(z.Fragment, { children: [
          /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "kind", value: "requested" }),
          /* @__PURE__ */ z.jsx("input", { type: "hidden", name: "raw_query", value: sl }),
          /* @__PURE__ */ z.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ z.jsx("span", { children: dl.requestedPart }),
            /* @__PURE__ */ z.jsx("input", { name: "requested", defaultValue: P, required: !0, autoComplete: "off" })
          ] }),
          sl ? /* @__PURE__ */ z.jsxs("p", { className: "rfq-search-hint", children: [
            dl.originalSearch,
            ": ",
            /* @__PURE__ */ z.jsx("code", { children: sl })
          ] }) : null
        ] }),
        /* @__PURE__ */ z.jsxs("label", { className: "rfq-field", children: [
          /* @__PURE__ */ z.jsx("span", { children: dl.quantity }),
          /* @__PURE__ */ z.jsx("input", { name: "quantity", defaultValue: R, inputMode: "numeric" })
        ] })
      ] }),
      /* @__PURE__ */ z.jsxs("section", { className: "rfq-panel", "aria-labelledby": "rfq-contact-heading", children: [
        /* @__PURE__ */ z.jsx("h2", { id: "rfq-contact-heading", children: dl.contactHeading }),
        /* @__PURE__ */ z.jsxs("div", { className: "rfq-fields-2", children: [
          /* @__PURE__ */ z.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ z.jsx("span", { children: dl.name }),
            /* @__PURE__ */ z.jsx("input", { name: "name", defaultValue: q, required: !0, autoComplete: "name" })
          ] }),
          /* @__PURE__ */ z.jsxs("label", { className: "rfq-field", children: [
            /* @__PURE__ */ z.jsx("span", { children: dl.email }),
            /* @__PURE__ */ z.jsx("input", { name: "email", type: "email", defaultValue: T, required: !0, autoComplete: "email" })
          ] })
        ] }),
        /* @__PURE__ */ z.jsxs("label", { className: "rfq-field", children: [
          /* @__PURE__ */ z.jsx("span", { children: dl.notes }),
          /* @__PURE__ */ z.jsx("textarea", { name: "notes", rows: 5, defaultValue: Nl })
        ] })
      ] }),
      /* @__PURE__ */ z.jsxs("div", { className: "rfq-actions", children: [
        /* @__PURE__ */ z.jsx("button", { type: "submit", children: dl.submit }),
        dl.footnote ? /* @__PURE__ */ z.jsx("p", { className: "rfq-footnote", children: dl.footnote }) : null
      ] })
    ] })
  ] });
  return xl ? /* @__PURE__ */ z.jsx("article", { className: "rfq-page", children: B }) : B;
}
const vn = document.getElementById("rfq-island");
vn?.dataset.productId && vn.dataset.partNumber && mn.createRoot(vn).render(
  /* @__PURE__ */ z.jsx(Mh, { productID: vn.dataset.productId, partNumber: vn.dataset.partNumber })
);
const jo = document.getElementById("catalog-root") ?? document.querySelector(".catalog-heading")?.closest("main");
if (jo?.querySelector(".catalog-heading")) {
  const s = Dh(jo), x = mn.createRoot(jo);
  ((m) => x.render(/* @__PURE__ */ z.jsx(m, { ...s })))(qh);
} else {
  const s = document.getElementById("listing-rfq-island");
  s && mn.createRoot(s).render(/* @__PURE__ */ z.jsx(Em, { root: s }));
}
const Kf = document.getElementById("rfq-form-root") ?? document.querySelector("article.rfq-page");
if (Kf) {
  const s = Rh(Kf), x = mn.createRoot(Kf), N = Kf.tagName !== "ARTICLE";
  ((K) => x.render(/* @__PURE__ */ z.jsx(K, { ...s, wrap: N })))(Hh);
}
