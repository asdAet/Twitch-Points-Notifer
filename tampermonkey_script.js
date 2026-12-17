// ==UserScript==
// @name         Twitch Watchlist
// @namespace    twitch-watchlist-local
// @version      1.8.1
// @description  Подсветка сохранённых каналов и удобное управление списком.
// @match        https://www.twitch.tv/*
// @match        https://twitch.tv/*
// @match        https://m.twitch.tv/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_deleteValue
// @grant        window.close
// @connect      *
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
  var Y1 = Object.create;
  var Zd = Object.defineProperty;
  var V1 = Object.getOwnPropertyDescriptor;
  var L1 = Object.getOwnPropertyNames;
  var j1 = Object.getPrototypeOf,
    X1 = Object.prototype.hasOwnProperty;
  var Tt = (t, e, l) => () => {
    if (l) throw l[0];
    try {
      return t && (e = t(t = 0)), e
    } catch (n) {
      throw l = [n], n
    }
  };
  var al = (t, e) => () => {
    try {
      return e || t((e = {
        exports: {}
      }).exports, e), e.exports
    } catch (l) {
      throw e = 0, l
    }
  };
  var Q1 = (t, e, l, n) => {
    if (e && typeof e == "object" || typeof e == "function")
      for (let a of L1(e)) !X1.call(t, a) && a !== l && Zd(t, a, {
        get: () => e[a],
        enumerable: !(n = V1(e, a)) || n.enumerable
      });
    return t
  };
  var Z = (t, e, l) => (l = t != null ? Y1(j1(t)) : {}, Q1(e || !t || !t.__esModule ? Zd(l, "default", {
    value: t,
    enumerable: !0
  }) : l, t));
  var am = al(G => {
    "use strict";
    var Qo = Symbol.for("react.transitional.element"),
      Z1 = Symbol.for("react.portal"),
      K1 = Symbol.for("react.fragment"),
      J1 = Symbol.for("react.strict_mode"),
      I1 = Symbol.for("react.profiler"),
      $1 = Symbol.for("react.consumer"),
      F1 = Symbol.for("react.context"),
      k1 = Symbol.for("react.forward_ref"),
      W1 = Symbol.for("react.suspense"),
      P1 = Symbol.for("react.memo"),
      Fd = Symbol.for("react.lazy"),
      tb = Symbol.for("react.activity"),
      eb = Symbol.for("react.view_transition"),
      Kd = Symbol.iterator;

    function lb(t) {
      return t === null || typeof t != "object" ? null : (t = Kd && t[Kd] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var kd = {
        isMounted: function() {
          return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
      },
      Wd = Object.assign,
      Pd = {};

    function ba(t, e, l) {
      this.props = t, this.context = e, this.refs = Pd, this.updater = l || kd
    }
    ba.prototype.isReactComponent = {};
    ba.prototype.setState = function(t, e) {
      if (typeof t != "object" && typeof t != "function" && t != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, t, e, "setState")
    };
    ba.prototype.forceUpdate = function(t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate")
    };

    function tm() {}
    tm.prototype = ba.prototype;

    function Zo(t, e, l) {
      this.props = t, this.context = e, this.refs = Pd, this.updater = l || kd
    }
    var Ko = Zo.prototype = new tm;
    Ko.constructor = Zo;
    Wd(Ko, ba.prototype);
    Ko.isPureReactComponent = !0;
    var Jd = Array.isArray;

    function Xo() {}
    var ft = {
        H: null,
        A: null,
        T: null,
        S: null
      },
      em = Object.prototype.hasOwnProperty;

    function Jo(t, e, l) {
      var n = l.ref;
      return {
        $$typeof: Qo,
        type: t,
        key: e,
        ref: n !== void 0 ? n : null,
        props: l
      }
    }

    function nb(t, e) {
      return Jo(t.type, e, t.props)
    }

    function Io(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Qo
    }

    function ab(t) {
      var e = {
        "=": "=0",
        ":": "=2"
      };
      return "$" + t.replace(/[=:]/g, function(l) {
        return e[l]
      })
    }
    var Id = /\/+/g;

    function jo(t, e) {
      return typeof t == "object" && t !== null && t.key != null ? ab("" + t.key) : e.toString(36)
    }

    function ub(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (typeof t.status == "string" ? t.then(Xo, Xo) : (t.status = "pending", t.then(function(e) {
              t.status === "pending" && (t.status = "fulfilled", t.value = e)
            }, function(e) {
              t.status === "pending" && (t.status = "rejected", t.reason = e)
            })), t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason
          }
      }
      throw t
    }

    function ga(t, e, l, n, a) {
      var u = typeof t;
      (u === "undefined" || u === "boolean") && (t = null);
      var i = !1;
      if (t === null) i = !0;
      else switch (u) {
        case "bigint":
        case "string":
        case "number":
          i = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case Qo:
            case Z1:
              i = !0;
              break;
            case Fd:
              return i = t._init, ga(i(t._payload), e, l, n, a)
          }
      }
      if (i) return a = a(t), i = n === "" ? "." + jo(t, 0) : n, Jd(a) ? (l = "", i != null && (l = i.replace(Id, "$&/") + "/"), ga(a, e, l, "", function(r) {
        return r
      })) : a != null && (Io(a) && (a = nb(a, l + (a.key == null || t && t.key === a.key ? "" : ("" + a.key).replace(Id, "$&/") + "/") + i)), e.push(a)), 1;
      i = 0;
      var c = n === "" ? "." : n + ":";
      if (Jd(t))
        for (var o = 0; o < t.length; o++) n = t[o], u = c + jo(n, o), i += ga(n, e, l, u, a);
      else if (o = lb(t), typeof o == "function")
        for (t = o.call(t), o = 0; !(n = t.next()).done;) n = n.value, u = c + jo(n, o++), i += ga(n, e, l, u, a);
      else if (u === "object") {
        if (typeof t.then == "function") return ga(ub(t), e, l, n, a);
        throw e = String(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead.")
      }
      return i
    }

    function wi(t, e, l) {
      if (t == null) return t;
      var n = [],
        a = 0;
      return ga(t, n, "", "", function(u) {
        return e.call(l, u, a++)
      }), n
    }

    function ib(t) {
      if (t._status === -1) {
        var e = t._result,
          l = e();
        l.then(function(n) {
          (t._status === 0 || t._status === -1) && (t._status = 1, t._result = n, l.status === void 0 && (l.status = "fulfilled", l.value = n))
        }, function(n) {
          (t._status === 0 || t._status === -1) && (t._status = 2, t._result = n, l.status === void 0 && (l.status = "rejected", l.reason = n))
        }), t._status === -1 && (t._status = 0, t._result = l)
      }
      if (t._status === 1) return t._result.default;
      throw t._result
    }
    var $d = typeof reportError == "function" ? reportError : function(t) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var e = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
          error: t
        });
        if (!window.dispatchEvent(e)) return
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", t);
        return
      }
      console.error(t)
    };

    function lm(t) {
      var e = ft.T,
        l = {};
      l.types = e !== null ? e.types : null, ft.T = l;
      try {
        var n = t(),
          a = ft.S;
        a !== null && a(l, n), typeof n == "object" && n !== null && typeof n.then == "function" && n.then(Xo, $d)
      } catch (u) {
        $d(u)
      } finally {
        e !== null && l.types !== null && (e.types = l.types), ft.T = e
      }
    }

    function nm(t) {
      var e = ft.T;
      if (e !== null) {
        var l = e.types;
        l === null ? e.types = [t] : l.indexOf(t) === -1 && l.push(t)
      } else lm(nm.bind(null, t))
    }
    var cb = {
      map: wi,
      forEach: function(t, e, l) {
        wi(t, function() {
          e.apply(this, arguments)
        }, l)
      },
      count: function(t) {
        var e = 0;
        return wi(t, function() {
          e++
        }), e
      },
      toArray: function(t) {
        return wi(t, function(e) {
          return e
        }) || []
      },
      only: function(t) {
        if (!Io(t)) throw Error("React.Children.only expected to receive a single React element child.");
        return t
      }
    };
    G.Activity = tb;
    G.Children = cb;
    G.Component = ba;
    G.Fragment = K1;
    G.Profiler = I1;
    G.PureComponent = Zo;
    G.StrictMode = J1;
    G.Suspense = W1;
    G.ViewTransition = eb;
    G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ft;
    G.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(t) {
        return ft.H.useMemoCache(t)
      }
    };
    G.addTransitionType = nm;
    G.cache = function(t) {
      return function() {
        return t.apply(null, arguments)
      }
    };
    G.cacheSignal = function() {
      return null
    };
    G.cloneElement = function(t, e, l) {
      if (t == null) throw Error("The argument must be a React element, but you passed " + t + ".");
      var n = Wd({}, t.props),
        a = t.key;
      if (e != null)
        for (u in e.key !== void 0 && (a = "" + e.key), e) !em.call(e, u) || u === "key" || u === "__self" || u === "__source" || u === "ref" && e.ref === void 0 || (n[u] = e[u]);
      var u = arguments.length - 2;
      if (u === 1) n.children = l;
      else if (1 < u) {
        for (var i = Array(u), c = 0; c < u; c++) i[c] = arguments[c + 2];
        n.children = i
      }
      return Jo(t.type, a, n)
    };
    G.createContext = function(t) {
      return t = {
        $$typeof: F1,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, t.Provider = t, t.Consumer = {
        $$typeof: $1,
        _context: t
      }, t
    };
    G.createElement = function(t, e, l) {
      var n, a = {},
        u = null;
      if (e != null)
        for (n in e.key !== void 0 && (u = "" + e.key), e) em.call(e, n) && n !== "key" && n !== "__self" && n !== "__source" && (a[n] = e[n]);
      var i = arguments.length - 2;
      if (i === 1) a.children = l;
      else if (1 < i) {
        for (var c = Array(i), o = 0; o < i; o++) c[o] = arguments[o + 2];
        a.children = c
      }
      if (t && t.defaultProps)
        for (n in i = t.defaultProps, i) a[n] === void 0 && (a[n] = i[n]);
      return Jo(t, u, a)
    };
    G.createRef = function() {
      return {
        current: null
      }
    };
    G.forwardRef = function(t) {
      return {
        $$typeof: k1,
        render: t
      }
    };
    G.isValidElement = Io;
    G.lazy = function(t) {
      return {
        $$typeof: Fd,
        _payload: {
          _status: -1,
          _result: t
        },
        _init: ib
      }
    };
    G.memo = function(t, e) {
      return {
        $$typeof: P1,
        type: t,
        compare: e === void 0 ? null : e
      }
    };
    G.startTransition = lm;
    G.unstable_useCacheRefresh = function() {
      return ft.H.useCacheRefresh()
    };
    G.use = function(t) {
      return ft.H.use(t)
    };
    G.useActionState = function(t, e, l) {
      return ft.H.useActionState(t, e, l)
    };
    G.useCallback = function(t, e) {
      return ft.H.useCallback(t, e)
    };
    G.useContext = function(t) {
      return ft.H.useContext(t)
    };
    G.useDebugValue = function() {};
    G.useDeferredValue = function(t, e) {
      return ft.H.useDeferredValue(t, e)
    };
    G.useEffect = function(t, e) {
      return ft.H.useEffect(t, e)
    };
    G.useEffectEvent = function(t) {
      return ft.H.useEffectEvent(t)
    };
    G.useId = function() {
      return ft.H.useId()
    };
    G.useImperativeHandle = function(t, e, l) {
      return ft.H.useImperativeHandle(t, e, l)
    };
    G.useInsertionEffect = function(t, e) {
      return ft.H.useInsertionEffect(t, e)
    };
    G.useLayoutEffect = function(t, e) {
      return ft.H.useLayoutEffect(t, e)
    };
    G.useMemo = function(t, e) {
      return ft.H.useMemo(t, e)
    };
    G.useOptimistic = function(t, e) {
      return ft.H.useOptimistic(t, e)
    };
    G.useReducer = function(t, e, l) {
      return ft.H.useReducer(t, e, l)
    };
    G.useRef = function(t) {
      return ft.H.useRef(t)
    };
    G.useState = function(t) {
      return ft.H.useState(t)
    };
    G.useSyncExternalStore = function(t, e, l) {
      return ft.H.useSyncExternalStore(t, e, l)
    };
    G.useTransition = function() {
      return ft.H.useTransition()
    };
    G.version = "19.3.1"
  });
  var ut = al((WT, um) => {
    "use strict";
    um.exports = am()
  });
  var hm = al(vt => {
    "use strict";

    function Wo(t, e) {
      var l = t.length;
      t.push(e);
      t: for (; 0 < l;) {
        var n = l - 1 >>> 1,
          a = t[n];
        if (0 < Bi(a, e)) t[n] = e, t[l] = a, l = n;
        else break t
      }
    }

    function vl(t) {
      return t.length === 0 ? null : t[0]
    }

    function qi(t) {
      if (t.length === 0) return null;
      var e = t[0],
        l = t.pop();
      if (l !== e) {
        t[0] = l;
        t: for (var n = 0, a = t.length, u = a >>> 1; n < u;) {
          var i = 2 * (n + 1) - 1,
            c = t[i],
            o = i + 1,
            r = t[o];
          if (0 > Bi(c, l)) o < a && 0 > Bi(r, c) ? (t[n] = r, t[o] = l, n = o) : (t[n] = c, t[i] = l, n = i);
          else if (o < a && 0 > Bi(r, l)) t[n] = r, t[o] = l, n = o;
          else break t
        }
      }
      return e
    }

    function Bi(t, e) {
      var l = t.sortIndex - e.sortIndex;
      return l !== 0 ? l : t.id - e.id
    }
    vt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (im = performance, vt.unstable_now = function() {
      return im.now()
    }) : ($o = Date, cm = $o.now(), vt.unstable_now = function() {
      return $o.now() - cm
    });
    var im, $o, cm, Ul = [],
      en = [],
      ob = 1,
      Ve = null,
      ie = 3,
      Po = !1,
      _u = !1,
      Au = !1,
      tf = !1,
      rm = typeof setTimeout == "function" ? setTimeout : null,
      sm = typeof clearTimeout == "function" ? clearTimeout : null,
      om = typeof setImmediate < "u" ? setImmediate : null;

    function Gi(t) {
      for (var e = vl(en); e !== null;) {
        if (e.callback === null) qi(en);
        else if (e.startTime <= t) qi(en), e.sortIndex = e.expirationTime, Wo(Ul, e);
        else break;
        e = vl(en)
      }
    }

    function ef(t) {
      if (Au = !1, Gi(t), !_u)
        if (vl(Ul) !== null) _u = !0, Sa || (Sa = !0, pa());
        else {
          var e = vl(en);
          e !== null && lf(ef, e.startTime - t)
        }
    }
    var Sa = !1,
      Nu = -1,
      dm = 5,
      mm = -1;

    function vm() {
      return tf ? !0 : !(vt.unstable_now() - mm < dm)
    }

    function Fo() {
      if (tf = !1, Sa) {
        var t = vt.unstable_now();
        mm = t;
        var e = !0;
        try {
          t: {
            _u = !1,
            Au && (Au = !1, sm(Nu), Nu = -1),
            Po = !0;
            var l = ie;
            try {
              e: {
                for (Gi(t), Ve = vl(Ul); Ve !== null && !(Ve.expirationTime > t && vm());) {
                  var n = Ve.callback;
                  if (typeof n == "function") {
                    Ve.callback = null, ie = Ve.priorityLevel;
                    var a = n(Ve.expirationTime <= t);
                    if (t = vt.unstable_now(), typeof a == "function") {
                      Ve.callback = a, Gi(t), e = !0;
                      break e
                    }
                    Ve === vl(Ul) && qi(Ul), Gi(t)
                  } else qi(Ul);
                  Ve = vl(Ul)
                }
                if (Ve !== null) e = !0;
                else {
                  var u = vl(en);
                  u !== null && lf(ef, u.startTime - t), e = !1
                }
              }
              break t
            }
            finally {
              Ve = null, ie = l, Po = !1
            }
            e = void 0
          }
        }
        finally {
          e ? pa() : Sa = !1
        }
      }
    }
    var pa;
    typeof om == "function" ? pa = function() {
      om(Fo)
    } : typeof MessageChannel < "u" ? (ko = new MessageChannel, fm = ko.port2, ko.port1.onmessage = Fo, pa = function() {
      fm.postMessage(null)
    }) : pa = function() {
      rm(Fo, 0)
    };
    var ko, fm;

    function lf(t, e) {
      Nu = rm(function() {
        t(vt.unstable_now())
      }, e)
    }
    vt.unstable_IdlePriority = 5;
    vt.unstable_ImmediatePriority = 1;
    vt.unstable_LowPriority = 4;
    vt.unstable_NormalPriority = 3;
    vt.unstable_Profiling = null;
    vt.unstable_UserBlockingPriority = 2;
    vt.unstable_cancelCallback = function(t) {
      t.callback = null
    };
    vt.unstable_forceFrameRate = function(t) {
      0 > t || 125 < t ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : dm = 0 < t ? Math.floor(1e3 / t) : 5
    };
    vt.unstable_getCurrentPriorityLevel = function() {
      return ie
    };
    vt.unstable_next = function(t) {
      switch (ie) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = ie
      }
      var l = ie;
      ie = e;
      try {
        return t()
      } finally {
        ie = l
      }
    };
    vt.unstable_requestPaint = function() {
      tf = !0
    };
    vt.unstable_runWithPriority = function(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3
      }
      var l = ie;
      ie = t;
      try {
        return e()
      } finally {
        ie = l
      }
    };
    vt.unstable_scheduleCallback = function(t, e, l) {
      var n = vt.unstable_now();
      switch (typeof l == "object" && l !== null ? (l = l.delay, l = typeof l == "number" && 0 < l ? n + l : n) : l = n, t) {
        case 1:
          var a = -1;
          break;
        case 2:
          a = 250;
          break;
        case 5:
          a = 1073741823;
          break;
        case 4:
          a = 1e4;
          break;
        default:
          a = 5e3
      }
      return a = l + a, t = {
        id: ob++,
        callback: e,
        priorityLevel: t,
        startTime: l,
        expirationTime: a,
        sortIndex: -1
      }, l > n ? (t.sortIndex = l, Wo(en, t), vl(Ul) === null && t === vl(en) && (Au ? (sm(Nu), Nu = -1) : Au = !0, lf(ef, l - n))) : (t.sortIndex = a, Wo(Ul, t), _u || Po || (_u = !0, Sa || (Sa = !0, pa()))), t
    };
    vt.unstable_shouldYield = vm;
    vt.unstable_wrapCallback = function(t) {
      var e = ie;
      return function() {
        var l = ie;
        ie = e;
        try {
          return t.apply(this, arguments)
        } finally {
          ie = l
        }
      }
    }
  });
  var gm = al((t2, ym) => {
    "use strict";
    ym.exports = hm()
  });
  var Sm = al(ce => {
    "use strict";
    var fb = ut();

    function pm(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++) e += "&args[]=" + encodeURIComponent(arguments[l])
      }
      return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function ln() {}
    var re = {
        d: {
          f: ln,
          r: function() {
            throw Error(pm(522))
          },
          D: ln,
          C: ln,
          L: ln,
          m: ln,
          X: ln,
          S: ln,
          M: ln
        },
        p: 0,
        findDOMNode: null
      },
      rb = Symbol.for("react.portal"),
      sb = Symbol.for("react.recoverable"),
      bm = Symbol.for("react.optimistic_key");

    function db(t, e, l) {
      var n = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: rb,
        key: n == null ? null : n === bm ? bm : "" + n,
        children: t,
        containerInfo: e,
        implementation: l
      }
    }
    var Ou = fb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function Yi(t, e) {
      if (t === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : ""
    }
    ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = re;
    ce.browser = function(t) {
      return {
        $$typeof: sb,
        _reason: t
      }
    };
    ce.createPortal = function(t, e) {
      var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(pm(299));
      return db(t, e, null, l)
    };
    ce.flushSync = function(t) {
      var e = Ou.T,
        l = re.p;
      try {
        if (Ou.T = null, re.p = 2, t) return t()
      } finally {
        Ou.T = e, re.p = l, re.d.f()
      }
    };
    ce.preconnect = function(t, e) {
      typeof t == "string" && (e ? (e = e.crossOrigin, e = typeof e == "string" ? e === "use-credentials" ? e : "" : void 0) : e = null, re.d.C(t, e))
    };
    ce.prefetchDNS = function(t) {
      typeof t == "string" && re.d.D(t)
    };
    ce.preinit = function(t, e) {
      if (typeof t == "string" && e && typeof e.as == "string") {
        var l = e.as,
          n = Yi(l, e.crossOrigin),
          a = typeof e.integrity == "string" ? e.integrity : void 0,
          u = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        l === "style" ? re.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
          crossOrigin: n,
          integrity: a,
          fetchPriority: u
        }) : l === "script" && re.d.X(t, {
          crossOrigin: n,
          integrity: a,
          fetchPriority: u,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0
        })
      }
    };
    ce.preinitModule = function(t, e) {
      if (typeof t == "string")
        if (typeof e == "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var l = Yi(e.as, e.crossOrigin);
            re.d.M(t, {
              crossOrigin: l,
              integrity: typeof e.integrity == "string" ? e.integrity : void 0,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
              fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0
            })
          }
        } else e == null && re.d.M(t)
    };
    ce.preload = function(t, e) {
      if (typeof t == "string" && typeof e == "object" && e !== null && typeof e.as == "string") {
        var l = e.as,
          n = Yi(l, e.crossOrigin);
        re.d.L(t, l, {
          crossOrigin: n,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy: typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet: typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0
        })
      }
    };
    ce.preloadModule = function(t, e) {
      if (typeof t == "string")
        if (e) {
          var l = Yi(e.as, e.crossOrigin);
          re.d.m(t, {
            as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: l,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority: typeof e.fetchPriority == "string" ? e.fetchPriority : void 0
          })
        } else re.d.m(t)
    };
    ce.requestFormReset = function(t) {
      re.d.r(t)
    };
    ce.unstable_batchedUpdates = function(t, e) {
      return t(e)
    };
    ce.useFormState = function(t, e, l) {
      return Ou.H.useFormState(t, e, l)
    };
    ce.useFormStatus = function() {
      return Ou.H.useHostTransitionStatus()
    };
    ce.version = "19.3.1"
  });
  var nf = al((l2, Tm) => {
    "use strict";

    function Em() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Em)
      } catch (t) {
        console.error(t)
      }
    }
    Em(), Tm.exports = Sm()
  });
  var og = al(Eo => {
    "use strict";
    var Dt = gm(),
      cv = ut(),
      mb = nf();

    function C(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++) e += "&args[]=" + encodeURIComponent(arguments[l])
      }
      return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function ov(t) {
      return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }

    function vi(t) {
      for (var e = t, l = e; l && !l.alternate;) e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
      for (; e.return;) e = e.return;
      return e.tag === 3 ? t : null
    }

    function fv(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
      }
      return null
    }

    function rv(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
      }
      return null
    }

    function Cm(t) {
      if (vi(t) !== t) throw Error(C(188))
    }

    function vb(t) {
      var e = t.alternate;
      if (!e) {
        if (e = vi(t), e === null) throw Error(C(188));
        return e !== t ? null : t
      }
      for (var l = t, n = e;;) {
        var a = l.return;
        if (a === null) break;
        var u = a.alternate;
        if (u === null) {
          if (n = a.return, n !== null) {
            l = n;
            continue
          }
          break
        }
        if (a.child === u.child) {
          for (u = a.child; u;) {
            if (u === l) return Cm(a), t;
            if (u === n) return Cm(a), e;
            u = u.sibling
          }
          throw Error(C(188))
        }
        if (l.return !== n.return) l = a, n = u;
        else {
          for (var i = !1, c = a.child; c;) {
            if (c === l) {
              i = !0, l = a, n = u;
              break
            }
            if (c === n) {
              i = !0, n = a, l = u;
              break
            }
            c = c.sibling
          }
          if (!i) {
            for (c = u.child; c;) {
              if (c === l) {
                i = !0, l = u, n = a;
                break
              }
              if (c === n) {
                i = !0, n = u, l = a;
                break
              }
              c = c.sibling
            }
            if (!i) throw Error(C(189))
          }
        }
        if (l.alternate !== n) throw Error(C(190))
      }
      if (l.tag !== 3) throw Error(C(188));
      return l.stateNode.current === l ? t : e
    }

    function sv(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null;) {
        if (e = sv(t), e !== null) return e;
        t = t.sibling
      }
      return null
    }

    function _e(t, e, l, n, a, u) {
      for (; t !== null;) {
        if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && _e(t.child, e, l, n, a, u)) return !0;
        t = t.sibling
      }
      return !1
    }

    function ca(t) {
      for (t = t.return; t !== null;) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return
      }
      return null
    }

    function _m(t) {
      var e = !1;
      for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));) t = t.return;
      return e
    }

    function dv(t) {
      var e = [null, null],
        l = ca(t);
      return l === null || mv(e, t, l.child, {
        foundSelf: !1
      }), e
    }

    function mv(t, e, l, n) {
      for (; l !== null;) {
        if (l === e) n.foundSelf = !0;
        else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
          if (n.foundSelf) return t[1] = l, !0;
          t[0] = l
        } else if ((l.tag !== 22 || l.memoizedState === null) && mv(t, e, l.child, n)) return !0;
        l = l.sibling
      }
      return !1
    }

    function Mt(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(C(559))
      }
    }
    var Oa = null,
      Bf = null;

    function hb(t, e, l) {
      return t === l ? !0 : t === e ? (Oa = t, !0) : !1
    }

    function yb(t, e, l) {
      return t === l ? (Bf = t, !1) : t === e ? (Bf !== null && (Oa = t), !0) : !1
    }

    function Am(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return; while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null
    }

    function Gf(t, e, l) {
      for (var n = 0, a = t; a; a = l(a)) n++;
      a = 0;
      for (var u = e; u; u = l(u)) a++;
      for (; 0 < n - a;) t = l(t), n--;
      for (; 0 < a - n;) e = l(e), a--;
      for (; n--;) {
        if (t === e || e !== null && t === e.alternate) return t;
        t = l(t), e = l(e)
      }
      return null
    }
    var ct = Object.assign,
      gb = Symbol.for("react.element"),
      Vi = Symbol.for("react.transitional.element"),
      Hu = Symbol.for("react.portal"),
      za = Symbol.for("react.fragment"),
      vv = Symbol.for("react.strict_mode"),
      qf = Symbol.for("react.profiler"),
      hv = Symbol.for("react.consumer"),
      Sl = Symbol.for("react.context"),
      Jr = Symbol.for("react.forward_ref"),
      Yf = Symbol.for("react.suspense"),
      Vf = Symbol.for("react.suspense_list"),
      Ir = Symbol.for("react.memo"),
      cn = Symbol.for("react.lazy"),
      Lf = Symbol.for("react.activity"),
      bb = Symbol.for("react.legacy_hidden"),
      pb = Symbol.for("react.memo_cache_sentinel"),
      jf = Symbol.for("react.view_transition"),
      Sb = Symbol.for("react.recoverable"),
      Nm = Symbol.iterator;

    function zu(t) {
      return t === null || typeof t != "object" ? null : (t = Nm && t[Nm] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var Eb = Symbol.for("react.client.reference");

    function Xf(t) {
      if (t == null) return null;
      if (typeof t == "function") return t.$$typeof === Eb ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case za:
          return "Fragment";
        case qf:
          return "Profiler";
        case vv:
          return "StrictMode";
        case Yf:
          return "Suspense";
        case Vf:
          return "SuspenseList";
        case Lf:
          return "Activity";
        case jf:
          return "ViewTransition"
      }
      if (typeof t == "object") switch (t.$$typeof) {
        case Hu:
          return "Portal";
        case Sl:
          return t.displayName || "Context";
        case hv:
          return (t._context.displayName || "Context") + ".Consumer";
        case Jr:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Ir:
          return e = t.displayName || null, e !== null ? e : Xf(t.type) || "Memo";
        case cn:
          e = t._payload, t = t._init;
          try {
            return Xf(t(e))
          } catch {}
      }
      return null
    }
    var wu = Array.isArray,
      w = cv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      W = mb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      In = {
        pending: !1,
        data: null,
        method: null,
        action: null
      },
      Qf = [],
      Ra = -1;

    function Ol(t) {
      return {
        current: t
      }
    }

    function Ft(t) {
      0 > Ra || (t.current = Qf[Ra], Qf[Ra] = null, Ra--)
    }

    function dt(t, e) {
      Ra++, Qf[Ra] = t.current, t.current = e
    }
    var _l = Ol(null),
      Wu = Ol(null),
      yn = Ol(null),
      Nc = Ol(null);

    function Oc(t, e) {
      switch (dt(yn, e), dt(Wu, t), dt(_l, null), e.nodeType) {
        case 9:
        case 11:
          t = (t = e.documentElement) && (t = t.namespaceURI) ? V0(t) : 0;
          break;
        default:
          if (t = e.tagName, e = e.namespaceURI) e = V0(e), t = Gy(e, t);
          else switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0
          }
      }
      Ft(_l), dt(_l, t)
    }

    function $a() {
      Ft(_l), Ft(Wu), Ft(yn)
    }

    function Zf(t) {
      var e = t.memoizedState;
      e !== null && (uu._currentValue = e.memoizedState, dt(Nc, t)), e = _l.current;
      var l = Gy(e, t.type);
      e !== l && (dt(Wu, t), dt(_l, l))
    }

    function zc(t) {
      Wu.current === t && (Ft(_l), Ft(Wu)), Nc.current === t && (Ft(Nc), uu._currentValue = In)
    }
    var af, Om;

    function an(t) {
      if (af === void 0) try {
        throw Error()
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        af = e && e[1] || "", Om = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : ""
      }
      return `
` + af + t + Om
    }
    var uf = !1;

    function cf(t, e) {
      if (!t || uf) return "";
      uf = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var n = {
          DetermineComponentFrameRoot: function() {
            try {
              if (e) {
                var h = function() {
                  throw Error()
                };
                if (Object.defineProperty(h.prototype, "props", {
                    set: function() {
                      throw Error()
                    }
                  }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(h, [])
                  } catch (S) {
                    var s = S
                  }
                  Reflect.construct(t, [], h)
                } else {
                  try {
                    h.call()
                  } catch (S) {
                    s = S
                  }
                  h = !1;
                  try {
                    var v = Object.getOwnPropertyDescriptor(t.prototype, "props");
                    Object.defineProperty(t.prototype, "props", {
                      configurable: !0,
                      set: function() {
                        throw Error()
                      }
                    }), h = !0, new t
                  } finally {
                    h && (v !== void 0 ? Object.defineProperty(t.prototype, "props", v) : delete t.prototype.props)
                  }
                }
              } else {
                try {
                  throw Error()
                } catch (S) {
                  s = S
                }(h = t()) && typeof h.catch == "function" && h.catch(function() {})
              }
            } catch (S) {
              if (S && s && typeof S.stack == "string") return [S.stack, s.stack]
            }
            return [null, null]
          }
        };
        n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var a = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, "name");
        a && a.configurable && Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
        var u = n.DetermineComponentFrameRoot(),
          i = u[0],
          c = u[1];
        if (i && c) {
          var o = i.split(`
`),
            r = c.split(`
`);
          for (a = n = 0; n < o.length && !o[n].includes("DetermineComponentFrameRoot");) n++;
          for (; a < r.length && !r[a].includes("DetermineComponentFrameRoot");) a++;
          if (n === o.length || a === r.length)
            for (n = o.length - 1, a = r.length - 1; 1 <= n && 0 <= a && o[n] !== r[a];) a--;
          for (; 1 <= n && 0 <= a; n--, a--)
            if (o[n] !== r[a]) {
              if (n !== 1 || a !== 1)
                do
                  if (n--, a--, 0 > a || o[n] !== r[a]) {
                    var d = `
` + o[n].replace(" at new ", " at ");
                    return t.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", t.displayName)), d
                  } while (1 <= n && 0 <= a);
              break
            }
        }
      } finally {
        uf = !1, Error.prepareStackTrace = l
      }
      return (l = t ? t.displayName || t.name : "") ? an(l) : ""
    }

    function Tb(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return an(t.type);
        case 16:
          return an("Lazy");
        case 13:
          return t.child !== e && e !== null ? an("Suspense Fallback") : an("Suspense");
        case 19:
          return an("SuspenseList");
        case 0:
        case 15:
          return cf(t.type, !1);
        case 11:
          return cf(t.type.render, !1);
        case 1:
          return cf(t.type, !0);
        case 31:
          return an("Activity");
        case 30:
          return an("ViewTransition");
        default:
          return ""
      }
    }

    function zm(t) {
      try {
        var e = "",
          l = null;
        do e += Tb(t, l), l = t, t = t.return; while (t);
        return e
      } catch (n) {
        return `
Error generating stack: ` + n.message + `
` + n.stack
      }
    }
    var Kf = Object.prototype.hasOwnProperty,
      $r = Dt.unstable_scheduleCallback,
      of = Dt.unstable_cancelCallback,
      Cb = Dt.unstable_shouldYield,
      _b = Dt.unstable_requestPaint,
      De = Dt.unstable_now,
      Ab = Dt.unstable_getCurrentPriorityLevel,
      yv = Dt.unstable_ImmediatePriority,
      gv = Dt.unstable_UserBlockingPriority,
      Rc = Dt.unstable_NormalPriority,
      Nb = Dt.unstable_LowPriority,
      bv = Dt.unstable_IdlePriority,
      Ob = Dt.log,
      zb = Dt.unstable_setDisableYieldValue,
      hi = null,
      xe = null;

    function rn(t) {
      if (typeof Ob == "function" && zb(t), xe && typeof xe.setStrictMode == "function") try {
        xe.setStrictMode(hi, t)
      } catch {}
    }
    var Ue = Math.clz32 ? Math.clz32 : Db,
      Rb = Math.log,
      Mb = Math.LN2;

    function Db(t) {
      return t >>>= 0, t === 0 ? 32 : 31 - (Rb(t) / Mb | 0) | 0
    }
    var Li = 256,
      ji = 262144,
      Xi = 4194304;

    function Xn(t) {
      var e = t & 42;
      if (e !== 0) return e;
      switch (t & -t) {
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
          return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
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
          return t
      }
    }

    function eo(t, e, l) {
      var n = t.pendingLanes;
      if (n === 0) return 0;
      var a = 0,
        u = t.suspendedLanes,
        i = t.pingedLanes;
      t = t.warmLanes;
      var c = n & 134217727;
      return c !== 0 ? (n = c & ~u, n !== 0 ? a = Xn(n) : (i &= c, i !== 0 ? a = Xn(i) : l || (l = c & ~t, l !== 0 && (a = Xn(l))))) : (c = n & ~u, c !== 0 ? a = Xn(c) : i !== 0 ? a = Xn(i) : l || (l = n & ~t, l !== 0 && (a = Xn(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & u) === 0 && (u = a & -a, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : a
    }

    function yi(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }

    function pv(t, e) {
      (e & 8) !== 0 && (e |= e & 32);
      var l = t.entangledLanes;
      if (l !== 0)
        for (t = t.entanglements, l &= e; 0 < l;) {
          var n = 31 - Ue(l),
            a = 1 << n;
          e |= t[n], l &= ~a
        }
      return e
    }

    function xb(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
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
          return e + 5e3;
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
          return -1
      }
    }

    function Sv() {
      var t = Xi;
      return Xi <<= 1, (Xi & 62914560) === 0 && (Xi = 4194304), t
    }

    function ff(t) {
      for (var e = [], l = 0; 31 > l; l++) e.push(t);
      return e
    }

    function gi(t, e) {
      t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
    }

    function Ub(t, e, l, n, a, u) {
      var i = t.pendingLanes;
      t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
      var c = t.entanglements,
        o = t.expirationTimes,
        r = t.hiddenUpdates;
      for (l = i & ~l; 0 < l;) {
        var d = 31 - Ue(l),
          h = 1 << d;
        c[d] = 0, o[d] = -1;
        var s = r[d];
        if (s !== null)
          for (r[d] = null, d = 0; d < s.length; d++) {
            var v = s[d];
            v !== null && (v.lane &= -536870913)
          }
        l &= ~h
      }
      n !== 0 && Ev(t, n, 0), u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e))
    }

    function Ev(t, e, l) {
      t.pendingLanes |= e, t.suspendedLanes &= ~e;
      var n = 31 - Ue(e);
      t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930
    }

    function Tv(t, e) {
      var l = t.entangledLanes |= e;
      for (t = t.entanglements; l;) {
        var n = 31 - Ue(l),
          a = 1 << n;
        a & e | t[n] & e && (t[n] |= e), l &= ~a
      }
    }

    function Cv(t, e) {
      var l = e & -e;
      return l = (l & 42) !== 0 ? 1 : Fr(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    }

    function Fr(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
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
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0
      }
      return t
    }

    function kr(t) {
      return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function _v() {
      var t = W.p;
      return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : ug(t.type))
    }

    function Rm(t, e) {
      var l = W.p;
      try {
        return W.p = t, e()
      } finally {
        W.p = l
      }
    }
    var Kl = Math.random().toString(36).slice(2),
      It = "__reactFiber$" + Kl,
      Ae = "__reactProps$" + Kl,
      ou = "__reactContainer$" + Kl,
      Mm = "__reactEvents$" + Kl,
      Hb = "__reactListeners$" + Kl,
      wb = "__reactHandles$" + Kl,
      Dm = "__reactResources$" + Kl,
      bi = "__reactMarker$" + Kl,
      Mc = "__reactLoad$" + Kl;

    function lo(t) {
      delete t[It], delete t[Ae], delete t[Hb], delete t[wb]
    }

    function Kn(t) {
      var e;
      if (e = t[It]) return e;
      for (var l = t.parentNode; l;) {
        if (e = l[ou] || l[It]) {
          if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
            for (t = I0(t); t !== null;) {
              if (l = t[It]) return l;
              t = I0(t)
            }
          return e
        }
        t = l, l = t.parentNode
      }
      return null
    }

    function fu(t) {
      if (t = t[It] || t[ou]) {
        var e = t.tag;
        if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t
      }
      return null
    }

    function Bu(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(C(33))
    }

    function Ya(t) {
      var e = t[Dm];
      return e || (e = t[Dm] = {
        hoistableStyles: new Map,
        hoistableScripts: new Map
      }), e
    }

    function Xt(t) {
      t[bi] = !0
    }

    function Av(t) {
      t[Mc] = void 0
    }
    var Nv = new Set,
      Ov = {};

    function oa(t, e) {
      Fa(t, e), Fa(t + "Capture", e)
    }

    function Fa(t, e) {
      for (Ov[t] = e, t = 0; t < e.length; t++) Nv.add(e[t])
    }
    var Bb = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
      xm = {},
      Um = {};

    function Gb(t) {
      return Kf.call(Um, t) ? !0 : Kf.call(xm, t) ? !1 : Bb.test(t) ? Um[t] = !0 : (xm[t] = !0, !1)
    }
    var $ = !1;

    function Hm() {
      var t = $;
      return $ = !1, t
    }

    function cc(t, e, l) {
      if (Gb(e))
        if (l === null) t.removeAttribute(e);
        else {
          switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var n = e.toLowerCase().slice(0, 5);
              if (n !== "data-" && n !== "aria-") {
                t.removeAttribute(e);
                return
              }
          }
          t.setAttribute(e, l)
        }
    }

    function Qi(t, e, l) {
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return
        }
        t.setAttribute(e, l)
      }
    }

    function Hl(t, e, l, n) {
      if (n === null) t.removeAttribute(l);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(l);
            return
        }
        t.setAttributeNS(e, l, n)
      }
    }

    function Oe(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return ""
      }
    }

    function zv(t) {
      var e = t.type;
      return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }

    function qb(t, e, l) {
      var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var a = n.get,
          u = n.set;
        return Object.defineProperty(t, e, {
          configurable: !0,
          get: function() {
            return a.call(this)
          },
          set: function(i) {
            l = "" + i, u.call(this, i)
          }
        }), Object.defineProperty(t, e, {
          enumerable: n.enumerable
        }), {
          getValue: function() {
            return l
          },
          setValue: function(i) {
            l = "" + i
          },
          stopTracking: function() {
            t._valueTracker = null, delete t[e]
          }
        }
      }
    }

    function Jf(t) {
      if (!t._valueTracker) {
        var e = zv(t) ? "checked" : "value";
        t._valueTracker = qb(t, e, "" + t[e])
      }
    }

    function Rv(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var l = e.getValue(),
        n = "";
      return t && (n = zv(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1
    }
    var Yb = /[\n"\\]/g;

    function Ze(t) {
      return t.replace(Yb, function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " "
      })
    }

    function If(t, e, l, n, a, u, i, c) {
      t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Oe(e)) : t.value !== "" + Oe(e) && (t.value = "" + Oe(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? rf(t, Oe(t.value)) : rf(t, Oe(e)) : l != null ? rf(t, Oe(l)) : n != null && t.removeAttribute("value"), a == null && u != null && (t.defaultChecked = !!u), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Oe(c) : t.removeAttribute("name")
    }

    function Mv(t, e, l, n, a, u, i, c) {
      if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
        if (!(u !== "submit" && u !== "reset" || e != null)) {
          Jf(t);
          return
        }
        l = l != null ? "" + Oe(l) : "", e = e != null ? "" + Oe(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e
      }
      n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = c ? t.checked : !!n, t.defaultChecked = !!n, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), Jf(t)
    }

    function rf(t, e) {
      t.defaultValue !== "" + e && (t.defaultValue = "" + e)
    }

    function Va(t, e, l, n) {
      if (t = t.options, e) {
        e = {};
        for (var a = 0; a < l.length; a++) e["$" + l[a]] = !0;
        for (l = 0; l < t.length; l++) a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0)
      } else {
        for (l = "" + Oe(l), e = null, a = 0; a < t.length; a++) {
          if (t[a].value === l) {
            t[a].selected = !0, n && (t[a].defaultSelected = !0);
            return
          }
          e !== null || t[a].disabled || (e = t[a])
        }
        e !== null && (e.selected = !0)
      }
    }

    function Dv(t, e, l) {
      if (e != null && (e = "" + Oe(e), e !== t.value && (t.value = e), l == null)) {
        t.defaultValue !== e && (t.defaultValue = e);
        return
      }
      t.defaultValue = l != null ? "" + Oe(l) : ""
    }

    function xv(t, e, l, n) {
      if (e == null) {
        if (n != null) {
          if (l != null) throw Error(C(92));
          if (wu(n)) {
            if (1 < n.length) throw Error(C(93));
            n = n[0]
          }
          l = n
        }
        l == null && (l = ""), e = l
      }
      l = Oe(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Jf(t)
    }

    function ka(t, e) {
      if (e) {
        var l = t.firstChild;
        if (l && l === t.lastChild && l.nodeType === 3) {
          l.nodeValue = e;
          return
        }
      }
      t.textContent = e
    }
    var Vb = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function wm(t, e, l) {
      var n = e.indexOf("--") === 0;
      l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Vb.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px"
    }

    function Uv(t, e, l) {
      if (e != null && typeof e != "object") throw Error(C(62));
      if (t = t.style, l != null) {
        for (var n in l) !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", $ = !0);
        for (var a in e) n = e[a], e.hasOwnProperty(a) && l[a] !== n && (wm(t, a, n), $ = !0)
      } else
        for (var u in e) e.hasOwnProperty(u) && wm(t, u, e[u])
    }

    function Wr(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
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
          return !0
      }
    }
    var Lb = new Map([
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
      ]),
      jb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function oc(t) {
      return jb.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }

    function El() {}
    var $f = null;

    function Pr(t) {
      return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
    }
    var Ma = null,
      La = null;

    function Bm(t) {
      var e = fu(t);
      if (e && (t = e.stateNode)) {
        var l = t[Ae] || null;
        t: switch (t = e.stateNode, e.type) {
          case "input":
            if (If(t, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name), e = l.name, l.type === "radio" && e != null) {
              for (l = t; l.parentNode;) l = l.parentNode;
              for (l = l.querySelectorAll('input[name="' + Ze("" + e) + '"][type="radio"]'), e = 0; e < l.length; e++) {
                var n = l[e];
                if (n !== t && n.form === t.form) {
                  var a = n[Ae] || null;
                  if (!a) throw Error(C(90));
                  If(n, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name)
                }
              }
              for (e = 0; e < l.length; e++) n = l[e], n.form === t.form && Rv(n)
            }
            break t;
          case "textarea":
            Dv(t, l.value, l.defaultValue);
            break t;
          case "select":
            e = l.value, e != null && Va(t, !!l.multiple, e, !1)
        }
      }
    }
    var sf = !1;

    function Hv(t, e, l) {
      if (sf) return t(e, l);
      sf = !0;
      try {
        var n = t(e);
        return n
      } finally {
        if (sf = !1, (Ma !== null || La !== null) && (go(), Ma && (e = Ma, t = La, La = Ma = null, Bm(e), t)))
          for (e = 0; e < t.length; e++) Bm(t[e])
      }
    }

    function Pu(t, e) {
      var l = t.stateNode;
      if (l === null) return null;
      var n = l[Ae] || null;
      if (n === null) return null;
      l = n[e];
      t: switch (e) {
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
          (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
          break t;
        default:
          t = !1
      }
      if (t) return null;
      if (l && typeof l != "function") throw Error(C(231, e, typeof l));
      return l
    }
    var Vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
      Ff = !1;
    if (Vl) try {
      Ea = {}, Object.defineProperty(Ea, "passive", {
        get: function() {
          Ff = !0
        }
      }), window.addEventListener("test", Ea, Ea), window.removeEventListener("test", Ea, Ea)
    } catch {
      Ff = !1
    }
    var Ea, sn = null,
      ts = null,
      fc = null;

    function wv() {
      if (fc) return fc;
      var t, e = ts,
        l = e.length,
        n, a = "value" in sn ? sn.value : sn.textContent,
        u = a.length;
      for (t = 0; t < l && e[t] === a[t]; t++);
      var i = l - t;
      for (n = 1; n <= i && e[l - n] === a[u - n]; n++);
      return fc = a.slice(t, 1 < n ? 1 - n : void 0)
    }

    function rc(t) {
      var e = t.keyCode;
      return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
    }

    function Zi() {
      return !0
    }

    function Gm() {
      return !1
    }

    function ve(t) {
      function e(l, n, a, u, i) {
        this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = u, this.target = i, this.currentTarget = null;
        for (var c in t) t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
        return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Zi : Gm, this.isPropagationStopped = Gm, this
      }
      return ct(e.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Zi)
        },
        stopPropagation: function() {
          var l = this.nativeEvent;
          l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Zi)
        },
        persist: function() {},
        isPersistent: Zi
      }), e
    }
    var Dn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(t) {
          return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      no = ve(Dn),
      pi = ct({}, Dn, {
        view: 0,
        detail: 0
      }),
      Xb = ve(pi),
      df, mf, Ru, ao = ct({}, pi, {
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
        getModifierState: es,
        button: 0,
        buttons: 0,
        relatedTarget: function(t) {
          return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function(t) {
          return "movementX" in t ? t.movementX : (t !== Ru && (Ru && t.type === "mousemove" ? (df = t.screenX - Ru.screenX, mf = t.screenY - Ru.screenY) : mf = df = 0, Ru = t), df)
        },
        movementY: function(t) {
          return "movementY" in t ? t.movementY : mf
        }
      }),
      qm = ve(ao),
      Qb = ct({}, ao, {
        dataTransfer: 0
      }),
      Zb = ve(Qb),
      Kb = ct({}, pi, {
        relatedTarget: 0
      }),
      vf = ve(Kb),
      Jb = ct({}, Dn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      }),
      Ib = ve(Jb),
      $b = ct({}, Dn, {
        clipboardData: function(t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData
        }
      }),
      Fb = ve($b),
      kb = ct({}, Dn, {
        data: 0
      }),
      Ym = ve(kb),
      Wb = {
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
      },
      Pb = {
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
      },
      tp = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
      };

    function ep(t) {
      var e = this.nativeEvent;
      return e.getModifierState ? e.getModifierState(t) : (t = tp[t]) ? !!e[t] : !1
    }

    function es() {
      return ep
    }
    var lp = ct({}, pi, {
        key: function(t) {
          if (t.key) {
            var e = Wb[t.key] || t.key;
            if (e !== "Unidentified") return e
          }
          return t.type === "keypress" ? (t = rc(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Pb[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: es,
        charCode: function(t) {
          return t.type === "keypress" ? rc(t) : 0
        },
        keyCode: function(t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function(t) {
          return t.type === "keypress" ? rc(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
      }),
      np = ve(lp),
      ap = ct({}, ao, {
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
      }),
      Vm = ve(ap),
      up = ct({}, Dn, {
        submitter: 0
      }),
      ip = ve(up),
      cp = ct({}, pi, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: es
      }),
      op = ve(cp),
      fp = ct({}, Dn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      }),
      rp = ve(fp),
      sp = ct({}, ao, {
        deltaX: function(t) {
          return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
        },
        deltaY: function(t) {
          return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
      }),
      dp = ve(sp),
      mp = ct({}, Dn, {
        newState: 0,
        oldState: 0,
        source: 0
      }),
      vp = ve(mp),
      hp = [9, 13, 27, 32],
      ls = Vl && "CompositionEvent" in window,
      Yu = null;
    Vl && "documentMode" in document && (Yu = document.documentMode);
    var yp = Vl && "TextEvent" in window && !Yu,
      Bv = Vl && (!ls || Yu && 8 < Yu && 11 >= Yu),
      Lm = " ",
      jm = !1;

    function Gv(t, e) {
      switch (t) {
        case "keyup":
          return hp.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1
      }
    }

    function qv(t) {
      return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
    }
    var Da = !1;

    function gp(t, e) {
      switch (t) {
        case "compositionend":
          return qv(e);
        case "keypress":
          return e.which !== 32 ? null : (jm = !0, Lm);
        case "textInput":
          return t = e.data, t === Lm && jm ? null : t;
        default:
          return null
      }
    }

    function bp(t, e) {
      if (Da) return t === "compositionend" || !ls && Gv(t, e) ? (t = wv(), fc = ts = sn = null, Da = !1, t) : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which)
          }
          return null;
        case "compositionend":
          return Bv && e.locale !== "ko" ? null : e.data;
        default:
          return null
      }
    }
    var pp = {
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

    function Xm(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!pp[t.type] : e === "textarea"
    }

    function Yv(t, e, l, n) {
      Ma ? La ? La.push(n) : La = [n] : Ma = n, e = Wc(e, "onChange"), 0 < e.length && (l = new no("onChange", "change", null, l, n), t.push({
        event: l,
        listeners: e
      }))
    }
    var Vu = null,
      ti = null;

    function Sp(t) {
      Hy(t, 0)
    }

    function uo(t) {
      var e = Bu(t);
      if (Rv(e)) return t
    }

    function Qm(t, e) {
      if (t === "change") return e
    }
    var Vv = !1;
    Vl && (Vl ? (Ji = "oninput" in document, Ji || (hf = document.createElement("div"), hf.setAttribute("oninput", "return;"), Ji = typeof hf.oninput == "function"), Ki = Ji) : Ki = !1, Vv = Ki && (!document.documentMode || 9 < document.documentMode));
    var Ki, Ji, hf;

    function Zm() {
      Vu && (Vu.detachEvent("onpropertychange", Lv), ti = Vu = null)
    }

    function Lv(t) {
      if (t.propertyName === "value" && uo(ti)) {
        var e = [];
        Yv(e, ti, t, Pr(t)), Hv(Sp, e)
      }
    }

    function Ep(t, e, l) {
      t === "focusin" ? (Zm(), Vu = e, ti = l, Vu.attachEvent("onpropertychange", Lv)) : t === "focusout" && Zm()
    }

    function Tp(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown") return uo(ti)
    }

    function Cp(t, e) {
      if (t === "click") return uo(e)
    }

    function _p(t, e) {
      if (t === "input" || t === "change") return uo(e)
    }

    function Ap(t, e) {
      return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var we = typeof Object.is == "function" ? Object.is : Ap;

    function ei(t, e) {
      if (we(t, e)) return !0;
      if (typeof t != "object" || t === null || typeof e != "object" || e === null) return !1;
      var l = Object.keys(t),
        n = Object.keys(e);
      if (l.length !== n.length) return !1;
      for (n = 0; n < l.length; n++) {
        var a = l[n];
        if (!Kf.call(e, a) || !we(t[a], e[a])) return !1
      }
      return !0
    }

    function kf(t) {
      if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
      try {
        return t.activeElement || t.body
      } catch {
        return t.body
      }
    }

    function Km(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t
    }

    function Jm(t, e) {
      var l = Km(t);
      t = 0;
      for (var n; l;) {
        if (l.nodeType === 3) {
          if (n = t + l.textContent.length, t <= e && n >= e) return {
            node: l,
            offset: e - t
          };
          t = n
        }
        t: {
          for (; l;) {
            if (l.nextSibling) {
              l = l.nextSibling;
              break t
            }
            l = l.parentNode
          }
          l = void 0
        }
        l = Km(l)
      }
    }

    function jv(t, e) {
      return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? jv(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }

    function Xv(t) {
      t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
      for (var e = kf(t.document); e instanceof t.HTMLIFrameElement;) {
        try {
          var l = typeof e.contentWindow.location.href == "string"
        } catch {
          l = !1
        }
        if (l) t = e.contentWindow;
        else break;
        e = kf(t.document)
      }
      return e
    }

    function ns(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var Np = Vl && "documentMode" in document && 11 >= document.documentMode,
      xa = null,
      Wf = null,
      Lu = null,
      Pf = !1;

    function Im(t, e, l) {
      var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
      Pf || xa == null || xa !== kf(n) || (n = xa, "selectionStart" in n && ns(n) ? n = {
        start: n.selectionStart,
        end: n.selectionEnd
      } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
        anchorNode: n.anchorNode,
        anchorOffset: n.anchorOffset,
        focusNode: n.focusNode,
        focusOffset: n.focusOffset
      }), Lu && ei(Lu, n) || (Lu = n, n = Wc(Wf, "onSelect"), 0 < n.length && (e = new no("onSelect", "select", null, e, l), t.push({
        event: e,
        listeners: n
      }), e.target = xa)))
    }

    function Ln(t, e) {
      var l = {};
      return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l
    }
    var Ua = {
        animationend: Ln("Animation", "AnimationEnd"),
        animationiteration: Ln("Animation", "AnimationIteration"),
        animationstart: Ln("Animation", "AnimationStart"),
        transitionrun: Ln("Transition", "TransitionRun"),
        transitionstart: Ln("Transition", "TransitionStart"),
        transitioncancel: Ln("Transition", "TransitionCancel"),
        transitionend: Ln("Transition", "TransitionEnd")
      },
      yf = {},
      Qv = {};
    Vl && (Qv = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);

    function fa(t) {
      if (yf[t]) return yf[t];
      if (!Ua[t]) return t;
      var e = Ua[t],
        l;
      for (l in e)
        if (e.hasOwnProperty(l) && l in Qv) return yf[t] = e[l];
      return t
    }
    var Zv = fa("animationend"),
      Kv = fa("animationiteration"),
      Jv = fa("animationstart"),
      Op = fa("transitionrun"),
      zp = fa("transitionstart"),
      Rp = fa("transitioncancel"),
      Iv = fa("transitionend"),
      $v = new Map,
      tr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    tr.push("scrollEnd");

    function rl(t, e) {
      $v.set(t, e), oa(e, [t])
    }
    var Mp = 0;

    function Ll(t, e) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (e.autoName !== null) return e.autoName;
      t = fl.identifierPrefix;
      var l = Mp++;
      return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t
    }

    function $m(t) {
      if (t == null || typeof t == "string") return t;
      var e = null,
        l = Ia;
      if (l !== null)
        for (var n = 0; n < l.length; n++) {
          var a = t[l[n]];
          if (a != null) {
            if (a === "none") return "none";
            e = e == null ? a : e + (" " + a)
          }
        }
      return e ?? t.default
    }

    function Jl(t, e) {
      return t = $m(t), e = $m(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e
    }
    var Dc = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var e = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
            error: t
          });
          if (!window.dispatchEvent(e)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", t);
          return
        }
        console.error(t)
      },
      je = [],
      Ha = 0,
      as = 0;

    function io() {
      for (var t = Ha, e = as = Ha = 0; e < t;) {
        var l = je[e];
        je[e++] = null;
        var n = je[e];
        je[e++] = null;
        var a = je[e];
        je[e++] = null;
        var u = je[e];
        if (je[e++] = null, n !== null && a !== null) {
          var i = n.pending;
          i === null ? a.next = a : (a.next = i.next, i.next = a), n.pending = a
        }
        u !== 0 && Fv(l, a, u)
      }
    }

    function co(t, e, l, n) {
      je[Ha++] = t, je[Ha++] = e, je[Ha++] = l, je[Ha++] = n, as |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n)
    }

    function us(t, e, l, n) {
      return co(t, e, l, n), xc(t)
    }

    function ra(t, e) {
      return co(t, null, null, e), xc(t)
    }

    function Fv(t, e, l) {
      t.lanes |= l;
      var n = t.alternate;
      n !== null && (n.lanes |= l);
      for (var a = !1, u = t.return; u !== null;) u.childLanes |= l, n = u.alternate, n !== null && (n.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (a = !0)), t = u, u = u.return;
      return t.tag === 3 ? (u = t.stateNode, a && e !== null && (a = 31 - Ue(l), t = u.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), u) : null
    }

    function xc(t) {
      if (50 < ku) throw ku = 0, Sc = null, Error(C(185));
      for (var e = t.return; e !== null;) t = e, e = t.return;
      return t.tag === 3 ? t.stateNode : null
    }
    var wa = {};

    function Dp(t, e, l, n) {
      this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function Te(t, e, l, n) {
      return new Dp(t, e, l, n)
    }

    function is(t) {
      return t = t.prototype, !(!t || !t.isReactComponent)
    }

    function ql(t, e) {
      var l = t.alternate;
      return l === null ? (l = Te(t.tag, e, t.key, t.mode), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : {
        lanes: e.lanes,
        firstContext: e.firstContext
      }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l
    }

    function kv(t, e) {
      t.flags &= 1206910978;
      var l = t.alternate;
      return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
        lanes: e.lanes,
        firstContext: e.firstContext
      }), t
    }

    function sc(t, e, l, n, a, u) {
      var i = 0;
      if (n = t, typeof n == "function") is(n) && (i = 1);
      else if (typeof n == "string") i = nE(t, l, _l.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
      else t: switch (n) {
        case Lf:
          return t = Te(31, l, e, a), t.elementType = Lf, t.lanes = u, t;
        case za:
          return $n(l.children, a, u, e);
        case vv:
          i = 8, a |= 24;
          break;
        case qf:
          return t = Te(12, l, e, a | 2), t.elementType = qf, t.lanes = u, t;
        case Yf:
          return t = Te(13, l, e, a), t.elementType = Yf, t.lanes = u, t;
        case Vf:
          return t = Te(19, l, e, a), t.elementType = Vf, t.lanes = u, t;
        case bb:
        case jf:
          return t = a | 32, t = Te(30, l, e, t), t.elementType = jf, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null) switch (n.$$typeof) {
            case Sl:
              i = 10;
              break t;
            case hv:
              i = 9;
              break t;
            case Jr:
              i = 11;
              break t;
            case Ir:
              i = 14;
              break t;
            case cn:
              i = 16, n = null;
              break t
          }
          i = 29, l = Error(C(130, t === null ? "null" : typeof t, "")), n = null
      }
      return e = Te(i, l, e, a), e.elementType = t, e.type = n, e.lanes = u, e
    }

    function $n(t, e, l, n) {
      return t = Te(7, t, n, e), t.lanes = l, t
    }

    function gf(t, e, l) {
      return t = Te(6, t, null, e), t.lanes = l, t
    }

    function Wv(t) {
      var e = Te(18, null, null, 0);
      return e.stateNode = t, e
    }

    function bf(t, e, l) {
      return e = Te(4, t.children !== null ? t.children : [], t.key, e), e.lanes = l, e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation
      }, e
    }
    var Fm = new WeakMap;

    function Ke(t, e) {
      if (typeof t == "object" && t !== null) {
        var l = Fm.get(t);
        return l !== void 0 ? l : (e = {
          value: t,
          source: e,
          stack: zm(e)
        }, Fm.set(t, e), e)
      }
      return {
        value: t,
        source: e,
        stack: zm(e)
      }
    }
    var Ba = [],
      Ga = 0,
      Uc = null,
      li = 0,
      Xe = [],
      Qe = 0,
      Nn = null,
      Tl = 1,
      Cl = "";

    function Bl(t, e) {
      Ba[Ga++] = li, Ba[Ga++] = Uc, Uc = t, li = e
    }

    function Pv(t, e, l) {
      Xe[Qe++] = Tl, Xe[Qe++] = Cl, Xe[Qe++] = Nn, Nn = t;
      var n = Tl;
      t = Cl;
      var a = 32 - Ue(n) - 1;
      n &= ~(1 << a), l += 1;
      var u = 32 - Ue(e) + a;
      if (30 < u) {
        var i = a - a % 5;
        u = (n & (1 << i) - 1).toString(32), n >>= i, a -= i, Tl = 1 << 32 - Ue(e) + a | l << a | n, Cl = u + t
      } else Tl = 1 << u | l << a | n, Cl = t
    }

    function oo(t) {
      t.return !== null && (Bl(t, 1), Pv(t, 1, 0))
    }

    function cs(t) {
      for (; t === Uc;) Uc = Ba[--Ga], Ba[Ga] = null, li = Ba[--Ga], Ba[Ga] = null;
      for (; t === Nn;) Nn = Xe[--Qe], Xe[Qe] = null, Cl = Xe[--Qe], Xe[Qe] = null, Tl = Xe[--Qe], Xe[Qe] = null
    }

    function th(t, e) {
      Xe[Qe++] = Tl, Xe[Qe++] = Cl, Xe[Qe++] = Nn, Tl = e.id, Cl = e.overflow, Nn = t
    }
    var Qt = null,
      st = null,
      V = !1,
      gn = null,
      Je = !1,
      er = Error(C(519));

    function On(t) {
      var e = Error(C(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw ni(Ke(e, t)), er
    }

    function km(t) {
      var e = t.stateNode,
        l = t.type,
        n = t.memoizedProps;
      switch (e[It] = t, e[Ae] = n, l) {
        case "dialog":
          j("cancel", e), j("close", e);
          break;
        case "iframe":
        case "object":
        case "embed":
          j("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < ci.length; l++) j(ci[l], e);
          break;
        case "source":
          j("error", e);
          break;
        case "img":
        case "image":
        case "link":
          j("error", e), j("load", e);
          break;
        case "details":
          j("toggle", e);
          break;
        case "input":
          j("invalid", e), Mv(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
          break;
        case "select":
          j("invalid", e);
          break;
        case "textarea":
          j("invalid", e), xv(e, n.value, n.defaultValue, n.children)
      }
      l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || By(e.textContent, l) ? (n.popover != null && (j("beforetoggle", e), j("toggle", e)), n.onScroll != null && j("scroll", e), n.onScrollEnd != null && j("scrollend", e), n.onClick != null && (e.onclick = El), e = !0) : e = !1, e || On(t, !0)
    }

    function Hc(t) {
      for (Qt = t.return; Qt;) switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          Je = !1;
          return;
        case 27:
        case 3:
          Je = !0;
          return;
        default:
          Qt = Qt.return
      }
    }

    function Ta(t) {
      if (t !== Qt) return !1;
      if (!V) return Hc(t), V = !0, !1;
      var e = t.tag,
        l;
      if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Yr(t.type, t.memoizedProps)), l = !l), l && st && On(t), Hc(t), e === 13) {
        if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(C(317));
        st = J0(t)
      } else if (e === 31) {
        if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(C(317));
        st = J0(t)
      } else e === 27 ? (e = st, xn(t.type) ? (t = Xr, Xr = null, st = t) : st = e) : st = Qt ? Ie(t.stateNode.nextSibling) : null;
      return !0
    }

    function Pn() {
      st = Qt = null, V = !1
    }

    function pf() {
      var t = gn;
      return t !== null && (Se === null ? Se = t : Se.push.apply(Se, t), gn = null), t
    }

    function ni(t) {
      gn === null ? gn = [t] : gn.push(t)
    }
    var lr = Ol(null),
      sa = null,
      Gl = null;

    function dn(t, e, l) {
      dt(lr, e._currentValue), e._currentValue = l
    }

    function Yl(t) {
      t._currentValue = lr.current, Ft(lr)
    }

    function dc(t, e, l) {
      for (; t !== null;) {
        var n = t.alternate;
        if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
        t = t.return
      }
    }

    function nr(t, e, l, n) {
      var a = t.child;
      for (a !== null && (a.return = t); a !== null;) {
        var u = a.dependencies;
        if (u !== null) {
          var i = a.child;
          u = u.firstContext;
          t: for (; u !== null;) {
            var c = u;
            u = a;
            for (var o = 0; o < e.length; o++)
              if (c.context === e[o]) {
                u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), dc(u.return, l, t), n || (i = null);
                break t
              } u = c.next
          }
        } else if (a.tag === 18) {
          if (i = a.return, i === null) throw Error(C(341));
          i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), dc(i, l, t), i = null
        } else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, i = a.alternate, i !== null && (i.lanes |= l), dc(a.return, l, t), i = a.child, i = i !== null ? i.sibling : null) : i = a.child;
        if (i !== null) i.return = a;
        else
          for (i = a; i !== null;) {
            if (i === t) {
              i = null;
              break
            }
            if (a = i.sibling, a !== null) {
              a.return = i.return, i = a;
              break
            }
            i = i.return
          }
        a = i
      }
    }

    function ta(t, e, l, n) {
      t = null;
      for (var a = e, u = !1; a !== null;) {
        if (!u) {
          if ((a.flags & 524288) !== 0) u = !0;
          else if ((a.flags & 262144) !== 0) break
        }
        if (a.tag === 10) {
          var i = a.alternate;
          if (i === null) throw Error(C(387));
          if (i = i.memoizedProps, i !== null) {
            var c = a.type;
            we(a.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c])
          }
        } else if (a === Nc.current) {
          if (i = a.alternate, i === null) throw Error(C(387));
          i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(uu) : t = [uu])
        }
        a = a.return
      }
      return t !== null && nr(e, t, l, n), e.flags |= 262144, t !== null
    }

    function wc(t) {
      for (t = t.firstContext; t !== null;) {
        if (!we(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next
      }
      return !1
    }

    function ea(t) {
      sa = t, Gl = null, t = t.dependencies, t !== null && (t.firstContext = null)
    }

    function $t(t) {
      return eh(sa, t)
    }

    function Ii(t, e) {
      return sa === null && ea(t), eh(t, e)
    }

    function eh(t, e) {
      var l = e._currentValue;
      if (e = {
          context: e,
          memoizedValue: l,
          next: null
        }, Gl === null) {
        if (t === null) throw Error(C(308));
        Gl = e, t.dependencies = {
          lanes: 0,
          firstContext: e
        }, t.flags |= 524288
      } else Gl = Gl.next = e;
      return l
    }
    var xp = typeof AbortController < "u" ? AbortController : function() {
        var t = [],
          e = this.signal = {
            aborted: !1,
            addEventListener: function(l, n) {
              t.push(n)
            }
          };
        this.abort = function() {
          e.aborted = !0, t.forEach(function(l) {
            return l()
          })
        }
      },
      Up = Dt.unstable_scheduleCallback,
      Hp = Dt.unstable_NormalPriority,
      Nt = {
        $$typeof: Sl,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      };

    function os() {
      return {
        controller: new xp,
        data: new Map,
        refCount: 0
      }
    }

    function Si(t) {
      t.refCount--, t.refCount === 0 && Up(Hp, function() {
        t.controller.abort()
      })
    }

    function Wm(t, e) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var l = t.transitionTypes;
        for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
          var n = e[t];
          l.indexOf(n) === -1 && l.push(n)
        }
      }
    }
    var Gu = null;

    function wp(t) {
      var e = t.transitionTypes;
      return t.transitionTypes = null, e
    }
    var ju = null,
      ar = 0,
      la = 0,
      ja = null;

    function Bp(t, e) {
      if (ju === null) {
        var l = ju = [];
        ar = 0, la = Bs(), ja = {
          status: "pending",
          value: void 0,
          then: function(n) {
            l.push(n)
          }
        }
      }
      return ar++, e.then(Pm, Pm), e
    }

    function Pm() {
      if (--ar === 0 && (Gu = null, ju !== null)) {
        ja !== null && (ja.status = "fulfilled");
        var t = ju;
        ju = null, la = 0, ja = null;
        for (var e = 0; e < t.length; e++)(0, t[e])()
      }
    }

    function Gp(t, e) {
      var l = [],
        n = {
          status: "pending",
          value: null,
          reason: null,
          then: function(a) {
            l.push(a)
          }
        };
      return t.then(function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++)(0, l[a])(e)
      }, function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)(0, l[a])(void 0)
      }), n
    }
    var t0 = w.S;
    w.S = function(t, e) {
      if (py = De(), typeof e == "object" && e !== null && typeof e.then == "function" && Bp(t, e), Gu !== null)
        for (var l = lu; l !== null;) Wm(l, Gu), l = l.next;
      if (l = t.types, l !== null) {
        for (var n = lu; n !== null;) Wm(n, l), n = n.next;
        if (la !== 0) {
          n = Gu, n === null && (n = Gu = []);
          for (var a = 0; a < l.length; a++) {
            var u = l[a];
            n.indexOf(u) === -1 && n.push(u)
          }
        }
      }
      t0 !== null && t0(t, e)
    };
    var Fn = Ol(null);

    function fs() {
      var t = Fn.current;
      return t !== null ? t : it.pooledCache
    }

    function mc(t, e) {
      e === null ? dt(Fn, Fn.current) : dt(Fn, e.pool)
    }

    function lh() {
      var t = fs();
      return t === null ? null : {
        parent: Nt._currentValue,
        pool: t
      }
    }
    var ru = Error(C(460)),
      rs = Error(C(474)),
      fo = Error(C(542)),
      Bc = {
        then: function() {}
      };

    function e0(t) {
      return t = t.status, t === "fulfilled" || t === "rejected"
    }

    function nh(t, e, l) {
      switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(El, El), e = l), e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw t = e.reason, n0(t), t === void 0 && !("reason" in e) ? Error(C(600)) : t;
        default:
          if (typeof e.status == "string") e.then(El, El);
          else {
            if (t = it, t !== null && 100 < t.shellSuspendCounter) throw Error(C(482));
            t = e, t.status = "pending", t.then(function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n
              }
            }, function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n
              }
            })
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw t = e.reason, n0(t), t
          }
          throw kn = e, ru
      }
    }

    function Qn(t) {
      try {
        var e = t._init;
        return e(t._payload)
      } catch (l) {
        throw l !== null && typeof l == "object" && typeof l.then == "function" ? (kn = l, ru) : l
      }
    }
    var kn = null;

    function l0() {
      if (kn === null) throw Error(C(459));
      var t = kn;
      return kn = null, t
    }

    function n0(t) {
      if (t === ru || t === fo) throw Error(C(483))
    }
    var Xa = null,
      ai = 0;

    function $i(t) {
      var e = ai;
      return ai += 1, Xa === null && (Xa = []), nh(Xa, t, e)
    }

    function nn(t, e) {
      e = e.props.ref, t.ref = e !== void 0 ? e : null
    }

    function Fi(t, e) {
      throw e.$$typeof === gb ? Error(C(525)) : (t = Object.prototype.toString.call(e), Error(C(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }

    function ah(t) {
      function e(m, f) {
        if (t) {
          var y = m.deletions;
          y === null ? (m.deletions = [f], m.flags |= 16) : y.push(f)
        }
      }

      function l(m, f) {
        if (!t) return null;
        for (; f !== null;) e(m, f), f = f.sibling;
        return null
      }

      function n(m) {
        for (var f = new Map; m !== null;) m.key === null ? f.set(m.index, m) : f.set(m.key, m), m = m.sibling;
        return f
      }

      function a(m, f) {
        return m = ql(m, f), m.index = 0, m.sibling = null, m
      }

      function u(m, f, y) {
        return m.index = y, t ? (y = m.alternate, y !== null ? (y = y.index, y < f ? (m.flags |= 2, f) : y) : (m.flags |= 134217730, f)) : (m.flags |= 1048576, f)
      }

      function i(m) {
        return t && m.alternate === null && (m.flags |= 134217730), m
      }

      function c(m, f, y, p) {
        return f === null || f.tag !== 6 ? (f = gf(y, m.mode, p), f.return = m, f) : (f = a(f, y), f.return = m, f)
      }

      function o(m, f, y, p) {
        var N = y.type;
        return N === za ? (m = d(m, f, y.props.children, p, y.key), nn(m, y), m) : f !== null && (f.elementType === N || typeof N == "object" && N !== null && N.$$typeof === cn && Qn(N) === f.type) ? (f = a(f, y.props), nn(f, y), f.return = m, f) : (f = sc(y.type, y.key, y.props, null, m.mode, p), nn(f, y), f.return = m, f)
      }

      function r(m, f, y, p) {
        return f === null || f.tag !== 4 || f.stateNode.containerInfo !== y.containerInfo || f.stateNode.implementation !== y.implementation ? (f = bf(y, m.mode, p), f.return = m, f) : (f = a(f, y.children || []), f.return = m, f)
      }

      function d(m, f, y, p, N) {
        return f === null || f.tag !== 7 ? (f = $n(y, m.mode, p, N), f.return = m, f) : (f = a(f, y), f.return = m, f)
      }

      function h(m, f, y) {
        if (typeof f == "string" && f !== "" || typeof f == "number" || typeof f == "bigint") return f = gf("" + f, m.mode, y), f.return = m, f;
        if (typeof f == "object" && f !== null) {
          switch (f.$$typeof) {
            case Vi:
              return y = sc(f.type, f.key, f.props, null, m.mode, y), nn(y, f), y.return = m, y;
            case Hu:
              return f = bf(f, m.mode, y), f.return = m, f;
            case cn:
              return f = Qn(f), h(m, f, y)
          }
          if (wu(f) || zu(f)) return f = $n(f, m.mode, y, null), f.return = m, f;
          if (typeof f.then == "function") return h(m, $i(f), y);
          if (f.$$typeof === Sl) return h(m, Ii(m, f), y);
          Fi(m, f)
        }
        return null
      }

      function s(m, f, y, p) {
        var N = f !== null ? f.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint") return N !== null ? null : c(m, f, "" + y, p);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Vi:
              return y.key === N ? o(m, f, y, p) : null;
            case Hu:
              return y.key === N ? r(m, f, y, p) : null;
            case cn:
              return y = Qn(y), s(m, f, y, p)
          }
          if (wu(y) || zu(y)) return N !== null ? null : d(m, f, y, p, null);
          if (typeof y.then == "function") return s(m, f, $i(y), p);
          if (y.$$typeof === Sl) return s(m, f, Ii(m, y), p);
          Fi(m, y)
        }
        return null
      }

      function v(m, f, y, p, N) {
        if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint") return m = m.get(y) || null, c(f, m, "" + p, N);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Vi:
              return m = m.get(p.key === null ? y : p.key) || null, o(f, m, p, N);
            case Hu:
              return m = m.get(p.key === null ? y : p.key) || null, r(f, m, p, N);
            case cn:
              return p = Qn(p), v(m, f, y, p, N)
          }
          if (wu(p) || zu(p)) return m = m.get(y) || null, d(f, m, p, N, null);
          if (typeof p.then == "function") return v(m, f, y, $i(p), N);
          if (p.$$typeof === Sl) return v(m, f, y, Ii(f, p), N);
          Fi(f, p)
        }
        return null
      }

      function S(m, f, y, p) {
        for (var N = null, R = null, O = f, M = f = 0, B = null; O !== null && M < y.length; M++) {
          O.index > M ? (B = O, O = null) : B = O.sibling;
          var x = s(m, O, y[M], p);
          if (x === null) {
            O === null && (O = B);
            break
          }
          t && O && x.alternate === null && e(m, O), f = u(x, f, M), R === null ? N = x : R.sibling = x, R = x, O = B
        }
        if (M === y.length) return l(m, O), V && Bl(m, M), N;
        if (O === null) {
          for (; M < y.length; M++) O = h(m, y[M], p), O !== null && (f = u(O, f, M), R === null ? N = O : R.sibling = O, R = O);
          return V && Bl(m, M), N
        }
        for (O = n(O); M < y.length; M++) B = v(O, m, M, y[M], p), B !== null && (t && (x = B.alternate, x !== null && O.delete(x.key === null ? M : x.key)), f = u(B, f, M), R === null ? N = B : R.sibling = B, R = B);
        return t && O.forEach(function(F) {
          return e(m, F)
        }), V && Bl(m, M), N
      }

      function T(m, f, y, p) {
        if (y == null) throw Error(C(151));
        for (var N = null, R = null, O = f, M = f = 0, B = null, x = y.next(); O !== null && !x.done; M++, x = y.next()) {
          O.index > M ? (B = O, O = null) : B = O.sibling;
          var F = s(m, O, x.value, p);
          if (F === null) {
            O === null && (O = B);
            break
          }
          t && O && F.alternate === null && e(m, O), f = u(F, f, M), R === null ? N = F : R.sibling = F, R = F, O = B
        }
        if (x.done) return l(m, O), V && Bl(m, M), N;
        if (O === null) {
          for (; !x.done; M++, x = y.next()) x = h(m, x.value, p), x !== null && (f = u(x, f, M), R === null ? N = x : R.sibling = x, R = x);
          return V && Bl(m, M), N
        }
        for (O = n(O); !x.done; M++, x = y.next()) x = v(O, m, M, x.value, p), x !== null && (t && (B = x.alternate, B !== null && O.delete(B.key === null ? M : B.key)), f = u(x, f, M), R === null ? N = x : R.sibling = x, R = x);
        return t && O.forEach(function(ye) {
          return e(m, ye)
        }), V && Bl(m, M), N
      }

      function A(m, f, y, p) {
        if (typeof y == "object" && y !== null && y.type === za && y.key === null && y.props.ref === void 0 && (y = y.props.children), typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Vi:
              t: {
                for (var N = y.key; f !== null;) {
                  if (f.key === N) {
                    if (N = y.type, N === za) {
                      if (f.tag === 7) {
                        l(m, f.sibling), p = a(f, y.props.children), nn(p, y), p.return = m, m = p;
                        break t
                      }
                    } else if (f.elementType === N || typeof N == "object" && N !== null && N.$$typeof === cn && Qn(N) === f.type) {
                      l(m, f.sibling), p = a(f, y.props), nn(p, y), p.return = m, m = p;
                      break t
                    }
                    l(m, f);
                    break
                  } else e(m, f);
                  f = f.sibling
                }
                y.type === za ? (p = $n(y.props.children, m.mode, p, y.key), nn(p, y), p.return = m, m = p) : (p = sc(y.type, y.key, y.props, null, m.mode, p), nn(p, y), p.return = m, m = p)
              }
              return i(m);
            case Hu:
              t: {
                for (N = y.key; f !== null;) {
                  if (f.key === N)
                    if (f.tag === 4 && f.stateNode.containerInfo === y.containerInfo && f.stateNode.implementation === y.implementation) {
                      l(m, f.sibling), p = a(f, y.children || []), p.return = m, m = p;
                      break t
                    } else {
                      l(m, f);
                      break
                    }
                  else e(m, f);
                  f = f.sibling
                }
                p = bf(y, m.mode, p),
                p.return = m,
                m = p
              }
              return i(m);
            case cn:
              return y = Qn(y), A(m, f, y, p)
          }
          if (wu(y)) return S(m, f, y, p);
          if (zu(y)) {
            if (N = zu(y), typeof N != "function") throw Error(C(150));
            return y = N.call(y), T(m, f, y, p)
          }
          if (typeof y.then == "function") return A(m, f, $i(y), p);
          if (y.$$typeof === Sl) return A(m, f, Ii(m, y), p);
          Fi(m, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint" ? (y = "" + y, f !== null && f.tag === 6 ? (l(m, f.sibling), p = a(f, y), p.return = m, m = p) : (l(m, f), p = gf(y, m.mode, p), p.return = m, m = p), i(m)) : l(m, f)
      }
      return function(m, f, y, p) {
        try {
          ai = 0;
          var N = A(m, f, y, p);
          return Xa = null, N
        } catch (O) {
          if (O === ru || O === fo) throw O;
          var R = Te(29, O, null, m.mode);
          return R.lanes = p, R.return = m, R
        }
      }
    }
    var na = ah(!0),
      uh = ah(!1),
      on = !1;

    function ss(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      }
    }

    function ur(t, e) {
      t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
        baseState: t.baseState,
        firstBaseUpdate: t.firstBaseUpdate,
        lastBaseUpdate: t.lastBaseUpdate,
        shared: t.shared,
        callbacks: null
      })
    }

    function bn(t) {
      return {
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      }
    }

    function pn(t, e, l) {
      var n = t.updateQueue;
      if (n === null) return null;
      if (n = n.shared, (k & 2) !== 0) {
        var a = n.pending;
        return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = xc(t), Fv(t, null, l), e
      }
      return co(t, n, e, l), xc(t)
    }

    function Xu(t, e, l) {
      if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
        var n = e.lanes;
        n &= t.pendingLanes, l |= n, e.lanes = l, Tv(t, l)
      }
    }

    function Sf(t, e) {
      var l = t.updateQueue,
        n = t.alternate;
      if (n !== null && (n = n.updateQueue, l === n)) {
        var a = null,
          u = null;
        if (l = l.firstBaseUpdate, l !== null) {
          do {
            var i = {
              lane: l.lane,
              tag: l.tag,
              payload: l.payload,
              callback: null,
              next: null
            };
            u === null ? a = u = i : u = u.next = i, l = l.next
          } while (l !== null);
          u === null ? a = u = e : u = u.next = e
        } else a = u = e;
        l = {
          baseState: n.baseState,
          firstBaseUpdate: a,
          lastBaseUpdate: u,
          shared: n.shared,
          callbacks: n.callbacks
        }, t.updateQueue = l;
        return
      }
      t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e
    }
    var ir = !1;

    function Qu() {
      if (ir) {
        var t = ja;
        if (t !== null) throw t
      }
    }

    function Zu(t, e, l, n) {
      ir = !1;
      var a = t.updateQueue;
      on = !1;
      var u = a.firstBaseUpdate,
        i = a.lastBaseUpdate,
        c = a.shared.pending;
      if (c !== null) {
        a.shared.pending = null;
        var o = c,
          r = o.next;
        o.next = null, i === null ? u = r : i.next = r, i = o;
        var d = t.alternate;
        d !== null && (d = d.updateQueue, c = d.lastBaseUpdate, c !== i && (c === null ? d.firstBaseUpdate = r : c.next = r, d.lastBaseUpdate = o))
      }
      if (u !== null) {
        var h = a.baseState;
        i = 0, d = r = o = null, c = u;
        do {
          var s = c.lane & -536870913,
            v = s !== c.lane;
          if (v ? (K & s) === s : (n & s) === s) {
            s !== 0 && s === la && (ir = !0), d !== null && (d = d.next = {
              lane: 0,
              tag: c.tag,
              payload: c.payload,
              callback: null,
              next: null
            });
            t: {
              var S = t,
                T = c;s = e;
              var A = l;
              switch (T.tag) {
                case 1:
                  if (S = T.payload, typeof S == "function") {
                    h = S.call(A, h, s);
                    break t
                  }
                  h = S;
                  break t;
                case 3:
                  S.flags = S.flags & -65537 | 128;
                case 0:
                  if (S = T.payload, s = typeof S == "function" ? S.call(A, h, s) : S, s == null) break t;
                  h = ct({}, h, s);
                  break t;
                case 2:
                  on = !0
              }
            }
            s = c.callback, s !== null && (t.flags |= 64, v && (t.flags |= 8192), v = a.callbacks, v === null ? a.callbacks = [s] : v.push(s))
          } else v = {
            lane: s,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, d === null ? (r = d = v, o = h) : d = d.next = v, i |= s;
          if (c = c.next, c === null) {
            if (c = a.shared.pending, c === null) break;
            v = c, c = v.next, v.next = null, a.lastBaseUpdate = v, a.shared.pending = null
          }
        } while (!0);
        d === null && (o = h), a.baseState = o, a.firstBaseUpdate = r, a.lastBaseUpdate = d, u === null && (a.shared.lanes = 0), Mn |= i, t.lanes = i, t.memoizedState = h
      }
    }

    function ih(t, e) {
      if (typeof t != "function") throw Error(C(191, t));
      t.call(e)
    }

    function ch(t, e) {
      var l = t.callbacks;
      if (l !== null)
        for (t.callbacks = null, t = 0; t < l.length; t++) ih(l[t], e)
    }
    var zn = Ol(null),
      Gc = Ol(0);

    function a0(t, e) {
      t = Zl, dt(Gc, t), dt(zn, e), Zl = t | e.baseLanes
    }

    function cr() {
      dt(Gc, Zl), dt(zn, zn.current)
    }

    function ds() {
      Zl = Gc.current, Ft(zn), Ft(Gc)
    }
    var Pt = Ol(null),
      oe = null;

    function Sn(t) {
      var e = t.alternate;
      dt(kt, kt.current & 1), dt(Pt, t), oe === null && (e === null || zn.current !== null || e.memoizedState !== null) && (oe = t)
    }

    function or(t) {
      dt(kt, kt.current), dt(Pt, t), oe === null && (oe = t)
    }

    function oh(t) {
      t.tag === 22 ? (dt(kt, kt.current), dt(Pt, t), oe === null && (oe = t)) : En()
    }

    function En() {
      dt(kt, kt.current), dt(Pt, Pt.current)
    }

    function ze(t) {
      Ft(Pt), oe === t && (oe = null), Ft(kt)
    }
    var kt = Ol(0);

    function ui(t, e) {
      dt(Pt, Pt.current), dt(kt, e)
    }

    function ms(t) {
      Ft(kt), Ft(Pt), oe === t && (oe = null)
    }

    function qc(t) {
      for (var e = t; e !== null;) {
        if (e.tag === 13) {
          var l = e.memoizedState;
          if (l !== null && (l = l.dehydrated, l === null || jr(l) || Vs(l))) return e
        } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
          if ((e.flags & 128) !== 0) return e
        } else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue
        }
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return null;
          e = e.return
        }
        e.sibling.return = e.return, e = e.sibling
      }
      return null
    }
    var jl = 0,
      Y = null,
      at = null,
      At = null,
      Yc = !1,
      Qa = !1,
      aa = !1,
      Vc = 0,
      ii = 0,
      Za = null,
      qp = 0;

    function St() {
      throw Error(C(321))
    }

    function vs(t, e) {
      if (e === null) return !1;
      for (var l = 0; l < e.length && l < t.length; l++)
        if (!we(t[l], e[l])) return !1;
      return !0
    }

    function hs(t, e, l, n, a, u) {
      return jl = u, Y = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, w.H = t === null || t.memoizedState === null ? Yh : Vh, aa = !1, u = l(n, a), aa = !1, Qa && (u = rh(e, l, n, a)), fh(t), u
    }

    function fh(t) {
      w.H = Lc;
      var e = at !== null && at.next !== null;
      if (jl = 0, At = at = Y = null, Yc = !1, ii = 0, Za = null, e) throw Error(C(300));
      t === null || Ot || (t = t.dependencies, t !== null && wc(t) && (Ot = !0))
    }

    function rh(t, e, l, n) {
      Y = t;
      var a = 0;
      do {
        if (Qa && (Za = null), ii = 0, Qa = !1, 25 <= a) throw Error(C(301));
        if (a += 1, At = at = null, t.updateQueue != null) {
          var u = t.updateQueue;
          u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0)
        }
        w.H = Kp, u = e(l, n)
      } while (Qa);
      return u
    }

    function Yp() {
      var t = w.H,
        e = t.useState()[0];
      return e = typeof e.then == "function" ? Ei(e) : e, t = t.useState()[0], (at !== null ? at.memoizedState : null) !== t && (Y.flags |= 1024), e
    }

    function ys() {
      var t = Vc !== 0;
      return Vc = 0, t
    }

    function gs(t, e, l) {
      e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l
    }

    function bs(t) {
      if (Yc) {
        for (t = t.memoizedState; t !== null;) {
          var e = t.queue;
          e !== null && (e.pending = null), t = t.next
        }
        Yc = !1
      }
      jl = 0, At = at = Y = null, Qa = !1, ii = Vc = 0, Za = null
    }

    function me() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return At === null ? Y.memoizedState = At = t : At = At.next = t, At
    }

    function Ct() {
      if (at === null) {
        var t = Y.alternate;
        t = t !== null ? t.memoizedState : null
      } else t = at.next;
      var e = At === null ? Y.memoizedState : At.next;
      if (e !== null) At = e, at = t;
      else {
        if (t === null) throw Y.alternate === null ? Error(C(467)) : Error(C(310));
        at = t, t = {
          memoizedState: at.memoizedState,
          baseState: at.baseState,
          baseQueue: at.baseQueue,
          queue: at.queue,
          next: null
        }, At === null ? Y.memoizedState = At = t : At = At.next = t
      }
      return At
    }

    function ro() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      }
    }

    function Ei(t) {
      var e = ii;
      return ii += 1, Za === null && (Za = []), t = nh(Za, t, e), e = Y, (At === null ? e.memoizedState : At.next) === null && (e = e.alternate, w.H = e === null || e.memoizedState === null ? Yh : Vh), t
    }

    function so(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Ei(t);
        if (t.$$typeof === Sb) return;
        if (t.$$typeof === Sl) return $t(t)
      }
      throw Error(C(438, String(t)))
    }

    function ps(t) {
      var e = null,
        l = Y.updateQueue;
      if (l !== null && (e = l.memoCache), e == null) {
        var n = Y.alternate;
        n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
          data: n.data.map(function(a) {
            return a.slice()
          }),
          index: 0
        })))
      }
      if (e == null && (e = {
          data: [],
          index: 0
        }), l === null && (l = ro(), Y.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
        for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = pb;
      return e.index++, l
    }

    function Xl(t, e) {
      return typeof e == "function" ? e(t) : e
    }

    function vc(t) {
      var e = Ct();
      return Ss(e, at, t)
    }

    function Ss(t, e, l) {
      var n = t.queue;
      if (n === null) throw Error(C(311));
      n.lastRenderedReducer = l;
      var a = t.baseQueue,
        u = n.pending;
      if (u !== null) {
        if (a !== null) {
          var i = a.next;
          a.next = u.next, u.next = i
        }
        e.baseQueue = a = u, n.pending = null
      }
      if (u = t.baseState, a === null) t.memoizedState = u;
      else {
        e = a.next;
        var c = i = null,
          o = null,
          r = e,
          d = !1;
        do {
          var h = r.lane & -536870913;
          if (h !== r.lane ? (K & h) === h : (jl & h) === h) {
            var s = r.revertLane;
            if (s === 0) o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }), h === la && (d = !0);
            else if ((jl & s) === s) {
              r = r.next, s === la && (d = !0);
              continue
            } else h = {
              lane: 0,
              revertLane: r.revertLane,
              gesture: null,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null
            }, o === null ? (c = o = h, i = u) : o = o.next = h, Y.lanes |= s, Mn |= s;
            h = r.action, aa && l(u, h), u = r.hasEagerState ? r.eagerState : l(u, h)
          } else s = {
            lane: h,
            revertLane: r.revertLane,
            gesture: r.gesture,
            action: r.action,
            hasEagerState: r.hasEagerState,
            eagerState: r.eagerState,
            next: null
          }, o === null ? (c = o = s, i = u) : o = o.next = s, Y.lanes |= h, Mn |= h;
          r = r.next
        } while (r !== null && r !== e);
        if (o === null ? i = u : o.next = c, !we(u, t.memoizedState) && (Ot = !0, d && (l = ja, l !== null))) throw l;
        t.memoizedState = u, t.baseState = i, t.baseQueue = o, n.lastRenderedState = u
      }
      return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch]
    }

    function Ef(t) {
      var e = Ct(),
        l = e.queue;
      if (l === null) throw Error(C(311));
      l.lastRenderedReducer = t;
      var n = l.dispatch,
        a = l.pending,
        u = e.memoizedState;
      if (a !== null) {
        l.pending = null;
        var i = a = a.next;
        do u = t(u, i.action), i = i.next; while (i !== a);
        we(u, e.memoizedState) || (Ot = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u
      }
      return [u, n]
    }

    function sh(t, e, l) {
      var n = Y,
        a = Ct(),
        u = V;
      if (u) {
        if (l === void 0) throw Error(C(407));
        l = l()
      } else l = e();
      var i = !we((at || a).memoizedState, l);
      if (i && (a.memoizedState = l, Ot = !0), a = a.queue, Es(vh.bind(null, n, a, t), [t]), t = a.getSnapshot !== e || i || At !== null && (At.memoizedState.tag & 1) !== 0, Wa(t ? 9 : 8, {
          destroy: void 0
        }, mh.bind(null, n, a, l, e), null), t) {
        if (n.flags |= 2048, it === null) throw Error(C(349));
        u || (jl & 127) !== 0 || dh(n, e, l)
      }
      return l
    }

    function dh(t, e, l) {
      t.flags |= 16384, t = {
        getSnapshot: e,
        value: l
      }, e = Y.updateQueue, e === null ? (e = ro(), Y.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t))
    }

    function mh(t, e, l, n) {
      e.value = l, e.getSnapshot = n, hh(e) && yh(t)
    }

    function vh(t, e, l) {
      return l(function() {
        hh(e) && yh(t)
      })
    }

    function hh(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var l = e();
        return !we(t, l)
      } catch {
        return !0
      }
    }

    function yh(t) {
      var e = ra(t, 2);
      e !== null && Ce(e, t, 2)
    }

    function fr(t) {
      var e = me();
      if (typeof t == "function") {
        var l = t;
        if (t = l(), aa) {
          rn(!0);
          try {
            l()
          } finally {
            rn(!1)
          }
        }
      }
      return e.memoizedState = e.baseState = t, e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xl,
        lastRenderedState: t
      }, e
    }

    function gh(t, e, l, n) {
      return t.baseState = l, Ss(t, at, typeof n == "function" ? n : Xl)
    }

    function Vp(t, e, l, n, a) {
      if (vo(t)) throw Error(C(485));
      if (t = e.action, t !== null) {
        var u = {
          payload: a,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(i) {
            u.listeners.push(i)
          }
        };
        w.T !== null ? l(!0) : u.isTransition = !1, n(u), l = e.pending, l === null ? (u.next = e.pending = u, bh(e, u)) : (u.next = l.next, e.pending = l.next = u)
      }
    }

    function bh(t, e) {
      var l = e.action,
        n = e.payload,
        a = t.state;
      if (e.isTransition) {
        var u = w.T,
          i = {};
        i.types = u !== null ? u.types : null, w.T = i;
        try {
          var c = l(a, n),
            o = w.S;
          o !== null && o(i, c), u0(t, e, c)
        } catch (r) {
          rr(t, e, r)
        } finally {
          u !== null && i.types !== null && (u.types = i.types), w.T = u
        }
      } else try {
        u = l(a, n), u0(t, e, u)
      } catch (r) {
        rr(t, e, r)
      }
    }

    function u0(t, e, l) {
      l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function(n) {
        i0(t, e, n)
      }, function(n) {
        return rr(t, e, n)
      }) : i0(t, e, l)
    }

    function i0(t, e, l) {
      e.status = "fulfilled", e.value = l, ph(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, bh(t, l)))
    }

    function rr(t, e, l) {
      var n = t.pending;
      if (t.pending = null, n !== null) {
        n = n.next;
        do e.status = "rejected", e.reason = l, ph(e), e = e.next; while (e !== n)
      }
      t.action = null
    }

    function ph(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++)(0, t[e])()
    }

    function Sh(t, e) {
      return e
    }

    function c0(t, e) {
      if (V) {
        var l = it.formState;
        if (l !== null) {
          t: {
            var n = Y;
            if (V) {
              if (st) {
                e: {
                  for (var a = st, u = Je; a.nodeType !== 8;) {
                    if (!u) {
                      a = null;
                      break e
                    }
                    if (a = Ie(a.nextSibling), a === null) {
                      a = null;
                      break e
                    }
                  }
                  u = a.data,
                  a = u === "F!" || u === "F" ? a : null
                }
                if (a) {
                  st = Ie(a.nextSibling), n = a.data === "F!";
                  break t
                }
              }
              On(n)
            }
            n = !1
          }
          n && (e = l[0])
        }
      }
      return l = me(), l.memoizedState = l.baseState = e, n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Sh,
        lastRenderedState: e
      }, l.queue = n, l = Bh.bind(null, Y, n), n.dispatch = l, n = fr(!1), u = As.bind(null, Y, !1, n.queue), n = me(), a = {
        state: e,
        dispatch: null,
        action: t,
        pending: null
      }, n.queue = a, l = Vp.bind(null, Y, a, u, l), a.dispatch = l, n.memoizedState = t, [e, l, !1]
    }

    function o0(t) {
      var e = Ct();
      return Eh(e, at, t)
    }

    function Eh(t, e, l) {
      if (e = Ss(t, e, Sh)[0], t = vc(Xl)[0], typeof e == "object" && e !== null && typeof e.then == "function") try {
        var n = Ei(e)
      } catch (i) {
        throw i === ru ? fo : i
      } else n = e;
      e = Ct();
      var a = e.queue,
        u = a.dispatch;
      return l !== e.memoizedState && (Y.flags |= 2048, Wa(9, {
        destroy: void 0
      }, Lp.bind(null, a, l), null)), [n, u, t]
    }

    function Lp(t, e) {
      t.action = e
    }

    function f0(t) {
      var e = Ct(),
        l = at;
      if (l !== null) return Eh(e, l, t);
      Ct(), e = e.memoizedState, l = Ct();
      var n = l.queue.dispatch;
      return l.memoizedState = t, [e, n, !1]
    }

    function Wa(t, e, l, n) {
      return t = {
        tag: t,
        create: l,
        deps: n,
        inst: e,
        next: null
      }, e = Y.updateQueue, e === null && (e = ro(), Y.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t
    }

    function Th() {
      return Ct().memoizedState
    }

    function hc(t, e, l, n) {
      var a = me();
      Y.flags |= t, a.memoizedState = Wa(1 | e, {
        destroy: void 0
      }, l, n === void 0 ? null : n)
    }

    function mo(t, e, l, n) {
      var a = Ct();
      n = n === void 0 ? null : n;
      var u = a.memoizedState.inst;
      at !== null && n !== null && vs(n, at.memoizedState.deps) ? a.memoizedState = Wa(e, u, l, n) : (Y.flags |= t, a.memoizedState = Wa(1 | e, u, l, n))
    }

    function r0(t, e) {
      hc(8390656, 8, t, e)
    }

    function Es(t, e) {
      mo(2048, 8, t, e)
    }

    function jp(t) {
      Y.flags |= 4;
      var e = Y.updateQueue;
      if (e === null) e = ro(), Y.updateQueue = e, e.events = [t];
      else {
        var l = e.events;
        l === null ? e.events = [t] : l.push(t)
      }
    }

    function Ch(t) {
      var e = Ct().memoizedState;
      return jp({
          ref: e,
          nextImpl: t
        }),
        function() {
          if ((k & 2) !== 0) throw Error(C(440));
          return e.impl.apply(void 0, arguments)
        }
    }

    function _h(t, e) {
      return mo(4, 2, t, e)
    }

    function Ah(t, e) {
      return mo(4, 4, t, e)
    }

    function Nh(t, e) {
      if (typeof e == "function") {
        t = t();
        var l = e(t);
        return function() {
          typeof l == "function" ? l() : e(null)
        }
      }
      if (e != null) return t = t(), e.current = t,
        function() {
          e.current = null
        }
    }

    function Oh(t, e, l) {
      l = l != null ? l.concat([t]) : null, mo(4, 4, Nh.bind(null, e, t), l)
    }

    function Ts() {}

    function zh(t, e) {
      var l = Ct();
      e = e === void 0 ? null : e;
      var n = l.memoizedState;
      return e !== null && vs(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t)
    }

    function Rh(t, e) {
      var l = Ct();
      e = e === void 0 ? null : e;
      var n = l.memoizedState;
      if (e !== null && vs(e, n[1])) return n[0];
      if (n = t(), aa) {
        rn(!0);
        try {
          t()
        } finally {
          rn(!1)
        }
      }
      return l.memoizedState = [n, e], n
    }

    function Cs(t, e, l) {
      return l === void 0 || (jl & 1073741824) !== 0 && (K & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = Ey(), Y.lanes |= t, Mn |= t, l)
    }

    function Mh(t, e, l, n) {
      return we(l, e) ? l : zn.current !== null ? (t = Cs(t, l, n), we(t, e) || (Ot = !0), t) : (jl & 106) === 0 || (jl & 1073741824) !== 0 && (K & 261930) === 0 ? (Ot = !0, t.memoizedState = l) : (t = Ey(), Y.lanes |= t, Mn |= t, e)
    }

    function Dh(t, e, l, n, a) {
      var u = W.p;
      W.p = u !== 0 && 8 > u ? u : 8;
      var i = w.T,
        c = {};
      c.types = i !== null ? i.types : null, w.T = c, As(t, !1, e, l);
      try {
        var o = a(),
          r = w.S;
        if (r !== null && r(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
          var d = Gp(o, n);
          Ku(t, e, d, He(t))
        } else Ku(t, e, n, He(t))
      } catch (h) {
        Ku(t, e, {
          then: function() {},
          status: "rejected",
          reason: h
        }, He())
      } finally {
        W.p = u, i !== null && c.types !== null && (i.types = c.types), w.T = i
      }
    }

    function Xp() {}

    function sr(t, e, l, n) {
      if (t.tag !== 5) throw Error(C(476));
      var a = xh(t).queue;
      Dh(t, a, e, In, l === null ? Xp : function() {
        return Uh(t), l(n)
      })
    }

    function xh(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: In,
        baseState: In,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Xl,
          lastRenderedState: In
        },
        next: null
      };
      var l = {};
      return e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Xl,
          lastRenderedState: l
        },
        next: null
      }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e
    }

    function Uh(t) {
      var e = xh(t);
      e.next === null && (e = t.alternate.memoizedState), Ku(t, e.next.queue, {}, He())
    }

    function _s() {
      return $t(uu)
    }

    function Hh() {
      return Ct().memoizedState
    }

    function wh() {
      return Ct().memoizedState
    }

    function Qp(t) {
      for (var e = t.return; e !== null;) {
        switch (e.tag) {
          case 24:
          case 3:
            var l = He();
            t = bn(l);
            var n = pn(e, t, l);
            n !== null && (Ce(n, e, l), Xu(n, e, l)), e = {
              cache: os()
            }, t.payload = e;
            return
        }
        e = e.return
      }
    }

    function Zp(t, e, l) {
      var n = He();
      l = {
        lane: n,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, vo(t) ? Gh(e, l) : (l = us(t, e, l, n), l !== null && (Ce(l, t, n), qh(l, e, n)))
    }

    function Bh(t, e, l) {
      var n = He();
      Ku(t, e, l, n)
    }

    function Ku(t, e, l, n) {
      var a = {
        lane: n,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (vo(t)) Gh(e, a);
      else {
        var u = t.alternate;
        if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null)) try {
          var i = e.lastRenderedState,
            c = u(i, l);
          if (a.hasEagerState = !0, a.eagerState = c, we(c, i)) return co(t, e, a, 0), it === null && io(), !1
        } catch {}
        if (l = us(t, e, a, n), l !== null) return Ce(l, t, n), qh(l, e, n), !0
      }
      return !1
    }

    function As(t, e, l, n) {
      if (n = {
          lane: 2,
          revertLane: Bs(),
          gesture: null,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, vo(t)) {
        if (e) throw Error(C(479))
      } else e = us(t, l, n, 2), e !== null && Ce(e, t, 2)
    }

    function vo(t) {
      var e = t.alternate;
      return t === Y || e !== null && e === Y
    }

    function Gh(t, e) {
      Qa = Yc = !0;
      var l = t.pending;
      l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e
    }

    function qh(t, e, l) {
      if ((l & 4194048) !== 0) {
        var n = e.lanes;
        n &= t.pendingLanes, l |= n, e.lanes = l, Tv(t, l)
      }
    }
    var Lc = {
        readContext: $t,
        use: so,
        useCallback: St,
        useContext: St,
        useEffect: St,
        useImperativeHandle: St,
        useLayoutEffect: St,
        useInsertionEffect: St,
        useMemo: St,
        useReducer: St,
        useRef: St,
        useState: St,
        useDebugValue: St,
        useDeferredValue: St,
        useTransition: St,
        useSyncExternalStore: St,
        useId: St,
        useHostTransitionStatus: St,
        useFormState: St,
        useActionState: St,
        useOptimistic: St,
        useMemoCache: St,
        useCacheRefresh: St,
        useEffectEvent: St
      },
      Yh = {
        readContext: $t,
        use: so,
        useCallback: function(t, e) {
          return me().memoizedState = [t, e === void 0 ? null : e], t
        },
        useContext: $t,
        useEffect: r0,
        useImperativeHandle: function(t, e, l) {
          l = l != null ? l.concat([t]) : null, hc(4194308, 4, Nh.bind(null, e, t), l)
        },
        useLayoutEffect: function(t, e) {
          return hc(4194308, 4, t, e)
        },
        useInsertionEffect: function(t, e) {
          hc(4, 2, t, e)
        },
        useMemo: function(t, e) {
          var l = me();
          e = e === void 0 ? null : e;
          var n = t();
          if (aa) {
            rn(!0);
            try {
              t()
            } finally {
              rn(!1)
            }
          }
          return l.memoizedState = [n, e], n
        },
        useReducer: function(t, e, l) {
          var n = me();
          if (l !== void 0) {
            var a = l(e);
            if (aa) {
              rn(!0);
              try {
                l(e)
              } finally {
                rn(!1)
              }
            }
          } else a = e;
          return n.memoizedState = n.baseState = a, t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: a
          }, n.queue = t, t = t.dispatch = Zp.bind(null, Y, t), [n.memoizedState, t]
        },
        useRef: function(t) {
          var e = me();
          return t = {
            current: t
          }, e.memoizedState = t
        },
        useState: function(t) {
          t = fr(t);
          var e = t.queue,
            l = Bh.bind(null, Y, e);
          return e.dispatch = l, [t.memoizedState, l]
        },
        useDebugValue: Ts,
        useDeferredValue: function(t, e) {
          var l = me();
          return Cs(l, t, e)
        },
        useTransition: function() {
          var t = fr(!1);
          return t = Dh.bind(null, Y, t.queue, !0, !1), me().memoizedState = t, [!1, t]
        },
        useSyncExternalStore: function(t, e, l) {
          var n = Y,
            a = me();
          if (V) {
            if (l === void 0) throw Error(C(407));
            l = l()
          } else {
            if (l = e(), it === null) throw Error(C(349));
            (K & 127) !== 0 || dh(n, e, l)
          }
          a.memoizedState = l;
          var u = {
            value: l,
            getSnapshot: e
          };
          return a.queue = u, r0(vh.bind(null, n, u, t), [t]), n.flags |= 2048, Wa(9, {
            destroy: void 0
          }, mh.bind(null, n, u, l, e), null), l
        },
        useId: function() {
          var t = me(),
            e = it.identifierPrefix;
          if (V) {
            var l = Cl,
              n = Tl;
            l = (n & ~(1 << 32 - Ue(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Vc++, 0 < l && (e += "H" + l.toString(32)), e += "_"
          } else l = qp++, e = "_" + e + "r_" + l.toString(32) + "_";
          return t.memoizedState = e
        },
        useHostTransitionStatus: _s,
        useFormState: c0,
        useActionState: c0,
        useOptimistic: function(t) {
          var e = me();
          e.memoizedState = e.baseState = t;
          var l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          return e.queue = l, e = As.bind(null, Y, !0, l), l.dispatch = e, [t, e]
        },
        useMemoCache: ps,
        useCacheRefresh: function() {
          return me().memoizedState = Qp.bind(null, Y)
        },
        useEffectEvent: function(t) {
          var e = me(),
            l = {
              impl: t
            };
          return e.memoizedState = l,
            function() {
              if ((k & 2) !== 0) throw Error(C(440));
              return l.impl.apply(void 0, arguments)
            }
        }
      },
      Vh = {
        readContext: $t,
        use: so,
        useCallback: zh,
        useContext: $t,
        useEffect: Es,
        useImperativeHandle: Oh,
        useInsertionEffect: _h,
        useLayoutEffect: Ah,
        useMemo: Rh,
        useReducer: vc,
        useRef: Th,
        useState: function() {
          return vc(Xl)
        },
        useDebugValue: Ts,
        useDeferredValue: function(t, e) {
          var l = Ct();
          return Mh(l, at.memoizedState, t, e)
        },
        useTransition: function() {
          var t = vc(Xl)[0],
            e = Ct().memoizedState;
          return [typeof t == "boolean" ? t : Ei(t), e]
        },
        useSyncExternalStore: sh,
        useId: Hh,
        useHostTransitionStatus: _s,
        useFormState: o0,
        useActionState: o0,
        useOptimistic: function(t, e) {
          var l = Ct();
          return gh(l, at, t, e)
        },
        useMemoCache: ps,
        useCacheRefresh: wh,
        useEffectEvent: Ch
      },
      Kp = {
        readContext: $t,
        use: so,
        useCallback: zh,
        useContext: $t,
        useEffect: Es,
        useImperativeHandle: Oh,
        useInsertionEffect: _h,
        useLayoutEffect: Ah,
        useMemo: Rh,
        useReducer: Ef,
        useRef: Th,
        useState: function() {
          return Ef(Xl)
        },
        useDebugValue: Ts,
        useDeferredValue: function(t, e) {
          var l = Ct();
          return at === null ? Cs(l, t, e) : Mh(l, at.memoizedState, t, e)
        },
        useTransition: function() {
          var t = Ef(Xl)[0],
            e = Ct().memoizedState;
          return [typeof t == "boolean" ? t : Ei(t), e]
        },
        useSyncExternalStore: sh,
        useId: Hh,
        useHostTransitionStatus: _s,
        useFormState: f0,
        useActionState: f0,
        useOptimistic: function(t, e) {
          var l = Ct();
          return at !== null ? gh(l, at, t, e) : (l.baseState = t, [t, l.queue.dispatch])
        },
        useMemoCache: ps,
        useCacheRefresh: wh,
        useEffectEvent: Ch
      };

    function Tf(t, e, l, n) {
      e = t.memoizedState, l = l(n, e), l = l == null ? e : ct({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l)
    }
    var dr = {
      enqueueSetState: function(t, e, l) {
        t = t._reactInternals;
        var n = He(),
          a = bn(n);
        a.payload = e, l != null && (a.callback = l), e = pn(t, a, n), e !== null && (Ce(e, t, n), Xu(e, t, n))
      },
      enqueueReplaceState: function(t, e, l) {
        t = t._reactInternals;
        var n = He(),
          a = bn(n);
        a.tag = 1, a.payload = e, l != null && (a.callback = l), e = pn(t, a, n), e !== null && (Ce(e, t, n), Xu(e, t, n))
      },
      enqueueForceUpdate: function(t, e) {
        t = t._reactInternals;
        var l = He(),
          n = bn(l);
        n.tag = 2, e != null && (n.callback = e), e = pn(t, n, l), e !== null && (Ce(e, t, l), Xu(e, t, l))
      }
    };

    function s0(t, e, l, n, a, u, i) {
      return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, u, i) : e.prototype && e.prototype.isPureReactComponent ? !ei(l, n) || !ei(a, u) : !0
    }

    function d0(t, e, l, n) {
      t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && dr.enqueueReplaceState(e, e.state, null)
    }

    function ua(t, e) {
      var l = e;
      if ("ref" in e) {
        l = {};
        for (var n in e) n !== "ref" && (l[n] = e[n])
      }
      if (t = t.defaultProps) {
        l === e && (l = ct({}, l));
        for (var a in t) l[a] === void 0 && (l[a] = t[a])
      }
      return l
    }

    function Lh(t) {
      Dc(t)
    }

    function jh(t) {
      console.error(t)
    }

    function Xh(t) {
      Dc(t)
    }

    function jc(t, e) {
      try {
        var l = t.onUncaughtError;
        l(e.value, {
          componentStack: e.stack
        })
      } catch (n) {
        setTimeout(function() {
          throw n
        })
      }
    }

    function m0(t, e, l) {
      try {
        var n = t.onCaughtError;
        n(l.value, {
          componentStack: l.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null
        })
      } catch (a) {
        setTimeout(function() {
          throw a
        })
      }
    }

    function mr(t, e, l) {
      return l = bn(l), l.tag = 3, l.payload = {
        element: null
      }, l.callback = function() {
        jc(t, e)
      }, l
    }

    function Qh(t) {
      return t = bn(t), t.tag = 3, t
    }

    function Zh(t, e, l, n) {
      var a = l.type.getDerivedStateFromError;
      if (typeof a == "function") {
        var u = n.value;
        t.payload = function() {
          return a(u)
        }, t.callback = function() {
          m0(e, l, n)
        }
      }
      var i = l.stateNode;
      i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
        m0(e, l, n), typeof a != "function" && (Tn === null ? Tn = new Set([this]) : Tn.add(this));
        var c = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: c !== null ? c : ""
        })
      })
    }

    function Jp(t, e, l, n, a) {
      if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
        if (e = l.alternate, e !== null && ta(e, l, a, !0), l = Pt.current, l !== null) {
          switch (l.tag) {
            case 31:
            case 13:
            case 19:
              return oe === null ? Fc() : l.alternate === null && Et === 0 && (Et = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === Bc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = new Set([n]) : e.add(n), Rf(t, n, a)), !1;
            case 22:
              return l.flags |= 65536, n === Bc ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
                transitions: null,
                markerInstances: null,
                retryQueue: new Set([n])
              }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = new Set([n]) : l.add(n)), Rf(t, n, a)), !1
          }
          throw Error(C(435, l.tag))
        }
        return Rf(t, n, a), Fc(), !1
      }
      if (V) return e = Pt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== er && (t = Error(C(422), {
        cause: n
      }), ni(Ke(t, l)))) : (n !== er && (e = Error(C(423), {
        cause: n
      }), ni(Ke(e, l))), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = Ke(n, l), a = mr(t.stateNode, n, a), Sf(t, a), Et !== 4 && (Et = 2)), !1;
      var u = Error(C(520), {
        cause: n
      });
      if (u = Ke(u, l), Fu === null ? Fu = [u] : Fu.push(u), Et !== 4 && (Et = 2), e === null) return !0;
      n = Ke(n, l), l = e;
      do {
        switch (l.tag) {
          case 3:
            return l.flags |= 65536, t = a & -a, l.lanes |= t, t = mr(l.stateNode, n, t), Sf(l, t), !1;
          case 1:
            if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Tn === null || !Tn.has(u)))) return l.flags |= 65536, a &= -a, l.lanes |= a, a = Qh(a), Zh(a, t, l, n), Sf(l, a), !1;
            break;
          case 22:
            if (l.memoizedState !== null) return l.flags |= 65536, !1
        }
        l = l.return
      } while (l !== null);
      return !1
    }
    var Ns = Error(C(461)),
      Ot = !1;

    function Rt(t, e, l, n) {
      e.child = t === null ? uh(e, null, l, n) : na(e, t.child, l, n)
    }

    function v0(t, e, l, n, a) {
      l = l.render;
      var u = e.ref;
      if ("ref" in n) {
        var i = {};
        for (var c in n) c !== "ref" && (i[c] = n[c])
      } else i = n;
      return ea(e), n = hs(t, e, l, i, u, a), c = ys(), t !== null && !Ot ? (gs(t, e, a), Ql(t, e, a)) : (V && c && oo(e), e.flags |= 1, Rt(t, e, n, a), e.child)
    }

    function h0(t, e, l, n, a) {
      if (t === null) {
        var u = l.type;
        return typeof u == "function" && !is(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, Kh(t, e, u, n, a)) : (t = sc(l.type, null, n, e, e.mode, a), t.ref = e.ref, t.return = e, e.child = t)
      }
      if (u = t.child, !zs(t, a)) {
        var i = u.memoizedProps;
        if (l = l.compare, l = l !== null ? l : ei, l(i, n) && t.ref === e.ref) return Ql(t, e, a)
      }
      return e.flags |= 1, t = ql(u, n), t.ref = e.ref, t.return = e, e.child = t
    }

    function Kh(t, e, l, n, a) {
      if (t !== null) {
        var u = t.memoizedProps;
        if (ei(u, n) && t.ref === e.ref)
          if (Ot = !1, e.pendingProps = n = u, zs(t, a))(t.flags & 131072) !== 0 && (Ot = !0);
          else return e.lanes = t.lanes, Ql(t, e, a)
      }
      return vr(t, e, l, n, a)
    }

    function Jh(t, e, l, n) {
      var a = n.children,
        u = t !== null ? t.memoizedState : null;
      if (t === null && e.stateNode === null && (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        }), n.mode === "hidden") {
        if ((e.flags & 128) !== 0) {
          if (u = u !== null ? u.baseLanes | l : l, t !== null) {
            for (n = e.child = t.child, a = 0; n !== null;) a = a | n.lanes | n.childLanes, n = n.sibling;
            n = a & ~u
          } else n = 0, e.child = null;
          return y0(t, e, u, l, n)
        }
        if ((l & 536870912) !== 0) e.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, t !== null && mc(e, u !== null ? u.cachePool : null), u !== null ? a0(e, u) : cr(), oh(e);
        else return n = e.lanes = 536870912, y0(t, e, u !== null ? u.baseLanes | l : l, l, n)
      } else u !== null ? (mc(e, u.cachePool), a0(e, u), En(), e.memoizedState = null) : (t !== null && mc(e, null), cr(), En());
      return Rt(t, e, a, l), e.child
    }

    function Ju(t, e) {
      return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), e.sibling
    }

    function y0(t, e, l, n, a) {
      var u = fs();
      return u = u === null ? null : {
        parent: Nt._currentValue,
        pool: u
      }, e.memoizedState = {
        baseLanes: l,
        cachePool: u
      }, t !== null && mc(e, null), cr(), oh(e), t !== null && ta(t, e, n, !0), e.childLanes = a, null
    }

    function yc(t, e) {
      return e = ho({
        mode: e.mode,
        children: e.children
      }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e
    }

    function g0(t, e, l) {
      return na(e, t.child, null, l), t = yc(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t
    }

    function Ip(t, e, l) {
      var n = e.pendingProps,
        a = (e.flags & 128) !== 0;
      if (e.flags &= -129, t === null) {
        if (V) {
          if (n.mode === "hidden") return t = yc(e, n), e.lanes = 536870912, t.memoizedState = {
            baseLanes: 0,
            cachePool: null
          }, Ju(null, t);
          if (or(e), (t = st) ? (t = Jy(t, Je), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
              dehydrated: t,
              treeContext: Nn !== null ? {
                id: Tl,
                overflow: Cl
              } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, l = Wv(t), l.return = e, e.child = l, Qt = e, st = null)) : t = null, t === null) throw On(e);
          return e.lanes = 536870912, null
        }
        return yc(e, n)
      }
      var u = t.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if (or(e), a)
          if (e.flags & 256) e.flags &= -257, e = g0(t, e, l);
          else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;
        else throw Error(C(558));
        else if (Ot || ta(t, e, l, !1), a = (l & t.childLanes) !== 0, Ot || a) {
          if (zn.current === null) {
            if (n = it, n !== null && (i = Cv(n, l), i !== 0 && i !== u.retryLane)) throw u.retryLane = i, ra(t, i), Ce(n, t, i), Ns;
            Fc()
          }
          e = g0(t, e, l)
        } else t = u.treeContext, st = Ie(i.nextSibling), Qt = e, V = !0, gn = null, Je = !1, t !== null && th(e, t), e = yc(e, n), e.flags |= 134221824;
        return e
      }
      return t = ql(t.child, {
        mode: n.mode,
        children: n.children
      }), t.ref = e.ref, e.child = t, t.return = e, t
    }

    function _a(t, e) {
      var l = e.ref;
      if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof l != "function" && typeof l != "object") throw Error(C(284));
        (t === null || t.ref !== l) && (e.flags |= 4194816)
      }
    }

    function vr(t, e, l, n, a) {
      return ea(e), l = hs(t, e, l, n, void 0, a), n = ys(), t !== null && !Ot ? (gs(t, e, a), Ql(t, e, a)) : (V && n && oo(e), e.flags |= 1, Rt(t, e, l, a), e.child)
    }

    function b0(t, e, l, n, a, u) {
      return ea(e), e.updateQueue = null, l = rh(e, n, l, a), fh(t), n = ys(), t !== null && !Ot ? (gs(t, e, u), Ql(t, e, u)) : (V && n && oo(e), e.flags |= 1, Rt(t, e, l, u), e.child)
    }

    function p0(t, e, l, n, a) {
      if (ea(e), e.stateNode === null) {
        var u = wa,
          i = l.contextType;
        typeof i == "object" && i !== null && (u = $t(i)), u = new l(n, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = dr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = n, u.state = e.memoizedState, u.refs = {}, ss(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? $t(i) : wa, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Tf(e, l, i, n), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && dr.enqueueReplaceState(u, u.state, null), Zu(e, n, u, a), Qu(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), n = !0
      } else if (t === null) {
        u = e.stateNode;
        var c = e.memoizedProps,
          o = ua(l, c);
        u.props = o;
        var r = u.context,
          d = l.contextType;
        i = wa, typeof d == "object" && d !== null && (i = $t(d));
        var h = l.getDerivedStateFromProps;
        d = typeof h == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, d || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || r !== i) && d0(e, u, n, i), on = !1;
        var s = e.memoizedState;
        u.state = s, Zu(e, n, u, a), Qu(), r = e.memoizedState, c || s !== r || on ? (typeof h == "function" && (Tf(e, l, h, n), r = e.memoizedState), (o = on || s0(e, l, o, n, s, r, i)) ? (d || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = r), u.props = n, u.state = r, u.context = i, n = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), n = !1)
      } else {
        u = e.stateNode, ur(t, e), i = e.memoizedProps, d = ua(l, i), u.props = d, h = e.pendingProps, s = u.context, r = l.contextType, o = wa, typeof r == "object" && r !== null && (o = $t(r)), c = l.getDerivedStateFromProps, (r = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== h || s !== o) && d0(e, u, n, o), on = !1, s = e.memoizedState, u.state = s, Zu(e, n, u, a), Qu();
        var v = e.memoizedState;
        i !== h || s !== v || on || t !== null && t.dependencies !== null && wc(t.dependencies) ? (typeof c == "function" && (Tf(e, l, c, n), v = e.memoizedState), (d = on || s0(e, l, d, n, s, v, o) || t !== null && t.dependencies !== null && wc(t.dependencies)) ? (r || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(n, v, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(n, v, o)), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && s === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && s === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = v), u.props = n, u.state = v, u.context = o, n = d) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && s === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && s === t.memoizedState || (e.flags |= 1024), n = !1)
      }
      return u = n, _a(t, e), n = (e.flags & 128) !== 0, u || n ? (u = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && n ? (e.child = na(e, t.child, null, a), e.child = na(e, null, l, a)) : Rt(t, e, l, a), e.memoizedState = u.state, t = e.child) : t = Ql(t, e, a), t
    }

    function S0(t, e, l, n) {
      return Pn(), e.flags |= 256, Rt(t, e, l, n), e.child
    }
    var hr = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };

    function yr(t) {
      return {
        baseLanes: t,
        cachePool: lh()
      }
    }

    function gr(t, e, l) {
      return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Me), t
    }

    function Ih(t, e, l) {
      var n = e.pendingProps,
        a = !1,
        u = (e.flags & 128) !== 0,
        i;
      if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (kt.current & 2) !== 0), i && (a = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
        if (V) {
          if (a ? Sn(e) : En(), (t = st) ? (t = Jy(t, Je), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
              dehydrated: t,
              treeContext: Nn !== null ? {
                id: Tl,
                overflow: Cl
              } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, l = Wv(t), l.return = e, e.child = l, Qt = e, st = null)) : t = null, t === null) throw On(e);
          return Vs(t) ? e.lanes = 32 : e.lanes = 536870912, null
        }
        return u = n.children, n = n.fallback, a ? (En(), a = e.mode, u = ho({
          mode: "hidden",
          children: u
        }, a), n = $n(n, a, l, null), u.return = e, n.return = e, u.sibling = n, e.child = u, n = e.child, n.memoizedState = yr(l), n.childLanes = gr(t, i, l), e.memoizedState = hr, Ju(null, n)) : (Sn(e), Os(e, u))
      }
      var c = t.memoizedState;
      if (c !== null) {
        var o = c.dehydrated;
        if (o !== null) return $p(t, e, u, i, n, o, c, l)
      }
      return a ? (En(), a = n.fallback, u = e.mode, c = t.child, o = c.sibling, n = ql(c, {
        mode: "hidden",
        children: n.children
      }), n.subtreeFlags = c.subtreeFlags & 1206910976, o !== null ? a = ql(o, a) : (a = $n(a, u, l, null), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, Ju(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = yr(l) : (u = a.cachePool, u !== null ? (c = Nt._currentValue, u = u.parent !== c ? {
        parent: c,
        pool: c
      } : u) : u = lh(), a = {
        baseLanes: a.baseLanes | l,
        cachePool: u
      }), n.memoizedState = a, n.childLanes = gr(t, i, l), e.memoizedState = hr, Ju(t.child, n)) : (Sn(e), l = t.child, t = l.sibling, l = ql(l, {
        mode: "visible",
        children: n.children
      }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l)
    }

    function Os(t, e) {
      return e = ho({
        mode: "visible",
        children: e
      }, t.mode), e.return = t, t.child = e
    }

    function ho(t, e) {
      return t = Te(22, t, null, e), t.lanes = 0, t
    }

    function ki(t, e, l) {
      return na(e, t.child, null, l), t = Os(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t
    }

    function $p(t, e, l, n, a, u, i, c) {
      if (l) return e.flags & 256 ? (Sn(e), e.flags &= -257, ki(t, e, c)) : e.memoizedState !== null ? (En(), e.child = t.child, e.flags |= 128, null) : (En(), u = a.fallback, i = e.mode, a = ho({
        mode: "visible",
        children: a.children
      }, i), u = $n(u, i, c, null), u.flags |= 2, a.return = e, u.return = e, a.sibling = u, e.child = a, na(e, t.child, null, c), a = e.child, a.memoizedState = yr(c), a.childLanes = gr(t, n, c), e.memoizedState = hr, Ju(null, a));
      if (Sn(e), Vs(u)) {
        if (n = u.nextSibling && u.nextSibling.dataset, n) var o = n.dgst;
        return n = o, n !== "" && (a = Error(C(419)), a.stack = "", a.digest = n, ni({
          value: a,
          source: null,
          stack: null
        })), ki(t, e, c)
      }
      if (Ot || ta(t, e, c, !1), n = (c & t.childLanes) !== 0, Ot || n) {
        if (zn.current !== null) return ki(t, e, c);
        if (n = it, n !== null && (a = Cv(n, c), a !== 0 && a !== i.retryLane)) throw i.retryLane = a, ra(t, a), Ce(n, t, a), Ns;
        return jr(u) || Fc(), ki(t, e, c)
      }
      return jr(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, st = Ie(u.nextSibling), Qt = e, V = !0, gn = null, Je = !1, t !== null && th(e, t), e = Os(e, a.children), e.flags |= 134221824, e)
    }

    function E0(t, e, l) {
      t.lanes |= e;
      var n = t.alternate;
      n !== null && (n.lanes |= e), dc(t.return, e, l)
    }

    function T0(t) {
      for (var e = null; t !== null;) {
        var l = t.alternate;
        l !== null && qc(l) === null && (e = t), t = t.sibling
      }
      return e
    }

    function Wi(t, e, l, n, a, u) {
      var i = t.memoizedState;
      i === null ? t.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: n,
        tail: l,
        tailMode: a,
        treeForkCount: u
      } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = n, i.tail = l, i.tailMode = a, i.treeForkCount = u)
    }

    function Cf(t) {
      var e = t.child;
      for (t.child = null; e !== null;) {
        var l = e.sibling;
        e.sibling = t.child, t.child = e, e = l
      }
    }

    function br(t, e, l) {
      var n = e.pendingProps,
        a = n.revealOrder,
        u = n.tail;
      n = n.children;
      var i = kt.current;
      if (e.flags & 128) return ui(e, i), null;
      var c = (i & 2) !== 0;
      if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, ui(e, i), a === "backwards" && t !== null ? (Cf(t), Rt(t, e, n, l), Cf(t)) : Rt(t, e, n, l), n = V ? li : 0, !c && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && E0(t, l, e);
        else if (t.tag === 19) E0(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
      }
      switch (a) {
        case "backwards":
          l = T0(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, Cf(e)), Wi(e, !0, a, null, u, n);
          break;
        case "unstable_legacy-backwards":
          for (l = null, a = e.child, e.child = null; a !== null;) {
            if (t = a.alternate, t !== null && qc(t) === null) {
              e.child = a;
              break
            }
            t = a.sibling, a.sibling = l, l = a, a = t
          }
          Wi(e, !0, l, null, u, n);
          break;
        case "together":
          Wi(e, !1, null, null, void 0, n);
          break;
        case "independent":
          e.memoizedState = null;
          break;
        default:
          l = T0(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), Wi(e, !1, a, l, u, n)
      }
      return e.child
    }

    function C0(t, e, l) {
      var n = e.pendingProps;
      return dn(e, e.type, n.value), Rt(t, e, n.children, l), e.child
    }

    function Ql(t, e, l) {
      if (t !== null && (e.dependencies = t.dependencies), Mn |= e.lanes, (l & e.childLanes) === 0)
        if (t !== null) {
          if (ta(t, e, l, !1), (l & e.childLanes) === 0) return null
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(C(153));
      if (e.child !== null) {
        for (t = e.child, l = ql(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null;) t = t.sibling, l = l.sibling = ql(t, t.pendingProps), l.return = e;
        l.sibling = null
      }
      return e.child
    }

    function zs(t, e) {
      return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && wc(t)))
    }

    function Fp(t, e, l) {
      switch (e.tag) {
        case 3:
          Oc(e, e.stateNode.containerInfo), dn(e, Nt, t.memoizedState.cache), Pn();
          break;
        case 27:
        case 5:
          Zf(e);
          break;
        case 4:
          Oc(e, e.stateNode.containerInfo);
          break;
        case 10:
          dn(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return e.flags |= 128, or(e), null;
          break;
        case 13:
          var n = e.memoizedState;
          if (n !== null) {
            if (n.dehydrated !== null) return Sn(e), e.flags |= 128, null;
            n = ta(t, e, l, !1);
            var a = e.child.childLanes;
            return n || (l & a) !== 0 ? Ih(t, e, l) : (Sn(e), t = Ql(t, e, l), t !== null ? t.sibling : null)
          }
          Sn(e);
          break;
        case 19:
          if (e.flags & 128) return br(t, e, l);
          if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (ta(t, e, l, !1), n = (l & e.childLanes) !== 0), a) {
            if (n) return br(t, e, l);
            e.flags |= 128
          }
          if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), ui(e, kt.current), n) break;
          return null;
        case 22:
          return e.lanes = 0, Jh(t, e, l, e.pendingProps);
        case 24:
          dn(e, Nt, t.memoizedState.cache)
      }
      return Ql(t, e, l)
    }

    function $h(t, e, l) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) Ot = !0;
        else {
          if (!zs(t, l) && (e.flags & 128) === 0) return Ot = !1, Fp(t, e, l);
          Ot = (t.flags & 131072) !== 0
        }
      else Ot = !1, V && (e.flags & 1048576) !== 0 && Pv(e, li, e.index);
      switch (e.lanes = 0, e.tag) {
        case 16:
          t: {
            var n = e.pendingProps;
            if (t = Qn(e.elementType), e.type = t, typeof t == "function") is(t) ? (n = ua(t, n), e.tag = 1, e = p0(null, e, t, n, l)) : (e.tag = 0, e = vr(null, e, t, n, l));
            else {
              if (t != null) {
                var a = t.$$typeof;
                if (a === Jr) {
                  e.tag = 11, e = v0(null, e, t, n, l);
                  break t
                } else if (a === Ir) {
                  e.tag = 14, e = h0(null, e, t, n, l);
                  break t
                } else if (a === Sl) {
                  e.tag = 10, e.type = t, e = C0(null, e, l);
                  break t
                }
              }
              throw e = Xf(t) || t, Error(C(306, e, ""))
            }
          }
          return e;
        case 0:
          return vr(t, e, e.type, e.pendingProps, l);
        case 1:
          return n = e.type, a = ua(n, e.pendingProps), p0(t, e, n, a, l);
        case 3:
          t: {
            if (Oc(e, e.stateNode.containerInfo), t === null) throw Error(C(387));n = e.pendingProps;
            var u = e.memoizedState;a = u.element,
            ur(t, e),
            Zu(e, n, null, l);
            var i = e.memoizedState;
            if (n = i.cache, dn(e, Nt, n), n !== u.cache && nr(e, [Nt], l, !0), Qu(), n = i.element, u.isDehydrated)
              if (u = {
                  element: n,
                  isDehydrated: !1,
                  cache: i.cache
                }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
                e = S0(t, e, n, l);
                break t
              } else if (n !== a) {
              a = Ke(Error(C(424)), e), ni(a), e = S0(t, e, n, l);
              break t
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, st = Ie(t.firstChild), Qt = e, V = !0, gn = null, Je = !0, l = uh(e, null, n, l), e.child = l; l;) l.flags = l.flags & -3 | 134221824, l = l.sibling;
            else {
              if (Pn(), n === a) {
                e = Ql(t, e, l);
                break t
              }
              Rt(t, e, n, l)
            }
            e = e.child
          }
          return e;
        case 26:
          return _a(t, e), t === null ? (l = F0(e.type, null, e.pendingProps, null)) ? e.memoizedState = l : V || (e.stateNode = qy(e.type, e.pendingProps, yn.current, e)) : e.memoizedState = F0(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
        case 27:
          return Zf(e), t === null && V && (n = e.stateNode = Iy(e.type, e.pendingProps, yn.current), Qt = e, Je = !0, a = st, xn(e.type) ? (Xr = a, st = Ie(n.firstChild)) : st = a), Rt(t, e, e.pendingProps.children, l), _a(t, e), t === null && (e.flags |= 4194304), e.child;
        case 5:
          return t === null && V && ((a = n = st) && (n = jS(n, e.type, e.pendingProps, Je), n !== null ? (e.stateNode = n, Qt = e, st = Ie(n.firstChild), Je = !1, a = !0) : a = !1), a || On(e)), Zf(e), a = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, n = u.children, Yr(a, u) ? n = null : i !== null && Yr(a, i) && (e.flags |= 32), e.memoizedState !== null && (a = hs(t, e, Yp, null, null, l), uu._currentValue = a), _a(t, e), Rt(t, e, n, l), e.child;
        case 6:
          return t === null && V && ((t = l = st) && (l = XS(l, e.pendingProps, Je), l !== null ? (e.stateNode = l, Qt = e, st = null, t = !0) : t = !1), t || On(e)), null;
        case 13:
          return Ih(t, e, l);
        case 4:
          return Oc(e, e.stateNode.containerInfo), n = e.pendingProps, t === null ? e.child = na(e, null, n, l) : Rt(t, e, n, l), e.child;
        case 11:
          return v0(t, e, e.type, e.pendingProps, l);
        case 7:
          return n = e.pendingProps, _a(t, e), Rt(t, e, n, l), e.child;
        case 8:
          return Rt(t, e, e.pendingProps.children, l), e.child;
        case 12:
          return Rt(t, e, e.pendingProps.children, l), e.child;
        case 10:
          return C0(t, e, l);
        case 9:
          return a = e.type._context, n = e.pendingProps.children, ea(e), a = $t(a), n = n(a), e.flags |= 1, Rt(t, e, n, l), e.child;
        case 14:
          return h0(t, e, e.type, e.pendingProps, l);
        case 15:
          return Kh(t, e, e.type, e.pendingProps, l);
        case 19:
          return br(t, e, l);
        case 31:
          return Ip(t, e, l);
        case 22:
          return Jh(t, e, l, e.pendingProps);
        case 24:
          return ea(e), n = $t(Nt), t === null ? (a = fs(), a === null && (a = it, u = os(), a.pooledCache = u, u.refCount++, u !== null && (a.pooledCacheLanes |= l), a = u), e.memoizedState = {
            parent: n,
            cache: a
          }, ss(e), dn(e, Nt, a)) : ((t.lanes & l) !== 0 && (ur(t, e), Zu(e, null, null, l), Qu()), a = t.memoizedState, u = e.memoizedState, a.parent !== n ? (a = {
            parent: n,
            cache: n
          }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), dn(e, Nt, n)) : (n = u.cache, dn(e, Nt, n), n !== a.cache && nr(e, [Nt], l, !0))), Rt(t, e, e.pendingProps.children, l), e.child;
        case 30:
          return e.stateNode === null && (e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : V && oo(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : _a(t, e), Rt(t, e, n.children, l), e.child;
        case 29:
          throw e.pendingProps
      }
      throw Error(C(156, e.tag))
    }

    function wl(t) {
      t.flags |= 4
    }

    function _f(t, e, l, n, a) {
      var u;
      if ((u = (t.mode & 32) !== 0) && (u = l === null ? P0(e, n) : P0(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), u) {
        if (t.flags |= 16777216, (a & 335544128) === a)
          if (t.stateNode.complete) t.flags |= 8192;
          else if (_y()) t.flags |= 8192;
        else throw kn = Bc, rs
      } else t.flags &= -16777217
    }

    function _0(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;
      else if (t.flags |= 16777216, !Wy(e))
        if (_y()) t.flags |= 8192;
        else throw kn = Bc, rs
    }

    function Pi(t, e) {
      e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Sv() : 536870912, t.lanes |= e, Pa |= e)
    }

    function Mu(t, e) {
      if (!V) switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null;) l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null;) e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null
      }
    }

    function rt(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        l = 0,
        n = 0;
      if (e)
        for (var a = t.child; a !== null;) l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
      else
        for (a = t.child; a !== null;) l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
      return t.subtreeFlags |= n, t.childLanes = l, e
    }

    function kp(t, e, l) {
      var n = e.pendingProps;
      switch (cs(e), e.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return rt(e), null;
        case 1:
          return rt(e), null;
        case 3:
          return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Yl(Nt), $a(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ta(e) ? wl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, pf())), rt(e), null;
        case 26:
          var a = e.type,
            u = e.memoizedState;
          return t === null ? (wl(e), u !== null ? (rt(e), _0(e, u)) : (rt(e), _f(e, a, null, n, l))) : u ? u !== t.memoizedState ? (wl(e), rt(e), _0(e, u)) : (rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && wl(e), rt(e), _f(e, a, t, n, l)), null;
        case 27:
          if (zc(e), l = yn.current, a = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wl(e);
          else {
            if (!n) {
              if (e.stateNode === null) throw Error(C(166));
              return rt(e), e.subtreeFlags &= -33554433, null
            }
            t = _l.current, Ta(e) ? km(e, t) : (t = Iy(a, n, l), e.stateNode = t, wl(e))
          }
          return rt(e), e.subtreeFlags &= -33554433, null;
        case 5:
          if (zc(e), a = e.type, t !== null && e.stateNode != null) t.memoizedProps !== n && wl(e);
          else {
            if (!n) {
              if (e.stateNode === null) throw Error(C(166));
              return rt(e), e.subtreeFlags &= -33554433, null
            }
            if (u = _l.current, Ta(e)) km(e, u);
            else {
              var i = fi(yn.current);
              switch (u) {
                case 1:
                  u = i.createElementNS("http://www.w3.org/2000/svg", a);
                  break;
                case 2:
                  u = i.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                  break;
                default:
                  switch (a) {
                    case "svg":
                      u = i.createElementNS("http://www.w3.org/2000/svg", a);
                      break;
                    case "math":
                      u = i.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                      break;
                    case "script":
                      u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(u.firstChild);
                      break;
                    case "select":
                      u = typeof n.is == "string" ? i.createElement("select", {
                        is: n.is
                      }) : i.createElement("select"), n.multiple ? u.multiple = !0 : n.size && (u.size = n.size);
                      break;
                    default:
                      u = typeof n.is == "string" ? i.createElement(a, {
                        is: n.is
                      }) : i.createElement(a)
                  }
              }
              u[It] = e, u[Ae] = n;
              t: for (i = e.child; i !== null;) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  i.child.return = i, i = i.child;
                  continue
                }
                if (i === e) break t;
                for (; i.sibling === null;) {
                  if (i.return === null || i.return === e) break t;
                  i = i.return
                }
                i.sibling.return = i.return, i = i.sibling
              }
              e.stateNode = u;
              t: switch (Wt(u, a, n), a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  n = !!n.autoFocus;
                  break t;
                case "img":
                  n = !0;
                  break t;
                default:
                  n = !1
              }
              n && wl(e)
            }
          }
          return rt(e), e.subtreeFlags &= -33554433, _f(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l), null;
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== n && wl(e);
          else {
            if (typeof n != "string" && e.stateNode === null) throw Error(C(166));
            if (t = yn.current, Ta(e)) {
              if (t = e.stateNode, l = e.memoizedProps, n = null, a = Qt, a !== null) switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps
              }
              t[It] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || By(t.nodeValue, l)), t || On(e, !0)
            } else t = fi(t).createTextNode(n), t[It] = e, e.stateNode = t
          }
          return rt(e), null;
        case 31:
          if (l = e.memoizedState, t === null || t.memoizedState !== null) {
            if (n = Ta(e), l !== null) {
              if (t === null) {
                if (!n) throw Error(C(318));
                if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(C(557));
                t[It] = e
              } else Pn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
              rt(e), t = !1
            } else l = pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
            if (!t) return e.flags & 256 ? (ze(e), e) : (ze(e), null);
            if ((e.flags & 128) !== 0) throw Error(C(558))
          }
          return rt(e), null;
        case 13:
          if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
            if (a = Ta(e), n !== null && n.dehydrated !== null) {
              if (t === null) {
                if (!a) throw Error(C(318));
                if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(C(317));
                a[It] = e
              } else Pn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
              rt(e), a = !1
            } else a = pf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
            if (!a) return e.flags & 256 ? (ze(e), e) : (ze(e), null)
          }
          return ze(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Pi(e, e.updateQueue), rt(e), null);
        case 4:
          return $a(), t === null && Gs(e.stateNode.containerInfo), e.flags |= 67108864, rt(e), null;
        case 10:
          return Yl(e.type), rt(e), null;
        case 19:
          if (ms(e), n = e.memoizedState, n === null) return rt(e), null;
          if (a = (e.flags & 128) !== 0, u = n.rendering, u === null)
            if (a) Mu(n, !1);
            else {
              if (Et !== 0 || t !== null && (t.flags & 128) !== 0)
                for (t = e.child; t !== null;) {
                  if (u = qc(t), u !== null) {
                    for (e.flags |= 128, Mu(n, !1), t = u.updateQueue, e.updateQueue = t, Pi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null;) kv(l, t), l = l.sibling;
                    return ui(e, kt.current & 1 | 2), V && Bl(e, n.treeForkCount), e.child
                  }
                  t = t.sibling
                }
              n.tail !== null && De() > Ic && (e.flags |= 128, a = !0, Mu(n, !1), e.lanes = 4194304)
            }
          else {
            if (!a)
              if (t = qc(u), t !== null) {
                if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Pi(e, t), Mu(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !u.alternate && !V) return rt(e), null
              } else 2 * De() - n.renderingStartTime > Ic && l !== 536870912 && (e.flags |= 128, a = !0, Mu(n, !1), e.lanes = 4194304);
            n.isBackwards ? (u.sibling = e.child, e.child = u) : (t = n.last, t !== null ? t.sibling = u : e.child = u, n.last = u)
          }
          if (n.tail !== null) {
            t = n.tail;
            t: {
              for (l = t; l !== null;) {
                if (l.alternate !== null) {
                  l = !1;
                  break t
                }
                l = l.sibling
              }
              l = !0
            }
            return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = De(), t.sibling = null, u = kt.current, u = a ? u & 1 | 2 : u & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || V ? ui(e, u) : (l = u, dt(Pt, e), dt(kt, l), oe === null && (oe = e)), V && Bl(e, n.treeForkCount), t
          }
          return rt(e), null;
        case 22:
        case 23:
          return ze(e), ds(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : rt(e), l = e.updateQueue, l !== null && Pi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Ft(Fn), null;
        case 24:
          return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Yl(Nt), rt(e), null;
        case 25:
          return null;
        case 30:
          return e.flags |= 33554432, rt(e), null
      }
      throw Error(C(156, e.tag))
    }

    function Wp(t, e) {
      switch (cs(e), e.tag) {
        case 1:
          return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
        case 3:
          return Yl(Nt), $a(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
        case 26:
        case 27:
        case 5:
          return zc(e), null;
        case 31:
          if (e.memoizedState !== null) {
            if (ze(e), e.alternate === null) throw Error(C(340));
            Pn()
          }
          return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
        case 13:
          if (ze(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
            if (e.alternate === null) throw Error(C(340));
            Pn()
          }
          return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
        case 19:
          return ms(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
        case 4:
          return $a(), null;
        case 10:
          return Yl(e.type), null;
        case 22:
        case 23:
          return ze(e), ds(), t !== null && Ft(Fn), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
        case 24:
          return Yl(Nt), null;
        case 25:
          return null;
        default:
          return null
      }
    }

    function Fh(t, e) {
      switch (cs(e), e.tag) {
        case 3:
          Yl(Nt), $a();
          break;
        case 26:
        case 27:
        case 5:
          zc(e);
          break;
        case 4:
          $a();
          break;
        case 31:
          e.memoizedState !== null && ze(e);
          break;
        case 13:
          ze(e);
          break;
        case 19:
          ms(e);
          break;
        case 10:
          Yl(e.type);
          break;
        case 22:
        case 23:
          ze(e), ds(), t !== null && Ft(Fn);
          break;
        case 24:
          Yl(Nt)
      }
    }

    function Ti(t, e) {
      try {
        var l = e.updateQueue,
          n = l !== null ? l.lastEffect : null;
        if (n !== null) {
          var a = n.next;
          l = a;
          do {
            if ((l.tag & t) === t) {
              n = void 0;
              var u = l.create,
                i = l.inst;
              n = u(), i.destroy = n
            }
            l = l.next
          } while (l !== a)
        }
      } catch (c) {
        lt(e, e.return, c)
      }
    }

    function Rn(t, e, l) {
      try {
        var n = e.updateQueue,
          a = n !== null ? n.lastEffect : null;
        if (a !== null) {
          var u = a.next;
          n = u;
          do {
            if ((n.tag & t) === t) {
              var i = n.inst,
                c = i.destroy;
              if (c !== void 0) {
                i.destroy = void 0, a = e;
                var o = l,
                  r = c;
                try {
                  r()
                } catch (d) {
                  lt(a, o, d)
                }
              }
            }
            n = n.next
          } while (n !== u)
        }
      } catch (d) {
        lt(e, e.return, d)
      }
    }

    function kh(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var l = t.stateNode;
        try {
          ch(e, l)
        } catch (n) {
          lt(t, t.return, n)
        }
      }
    }

    function Wh(t, e, l) {
      l.props = ua(t.type, t.memoizedProps), l.state = t.memoizedState;
      try {
        l.componentWillUnmount()
      } catch (n) {
        lt(t, e, n)
      }
    }

    function bl(t, e) {
      try {
        var l = t.ref;
        if (l !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var n = t.stateNode;
              break;
            case 30:
              var a = t.stateNode,
                u = Ll(t.memoizedProps, a);
              (a.ref === null || a.ref.name !== u) && (a.ref = jy(u)), n = a.ref;
              break;
            case 7:
              if (t.stateNode === null) {
                var i = new Be(t);
                _e(t.child, !1, VS, i, void 0, void 0), t.stateNode = i
              }
              n = t.stateNode;
              break;
            default:
              n = t.stateNode
          }
          typeof l == "function" ? t.refCleanup = l(n) : l.current = n
        }
      } catch (c) {
        lt(t, e, c)
      }
    }

    function Jt(t, e) {
      var l = t.ref,
        n = t.refCleanup;
      if (l !== null)
        if (typeof n == "function") try {
          n()
        } catch (a) {
          lt(t, e, a)
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
        } else if (typeof l == "function") try {
          l(null)
        } catch (a) {
          lt(t, e, a)
        } else l.current = null
    }

    function Xc(t, e) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
        for (var l = 0; l < e.length; l++) Ky(t.stateNode, e[l])
    }

    function A0(t) {
      for (var e = t.return; e !== null && (Ms(e) && Ky(t.stateNode, e.stateNode), !Rs(e));) e = e.return
    }

    function Iu(t) {
      for (var e = t.return; e !== null && (Ms(e) && LS(t.stateNode, e.stateNode), !Rs(e));) e = e.return
    }

    function Rs(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27
    }

    function Ms(t) {
      return t && t.tag === 7 && t.stateNode !== null
    }

    function pr(t) {
      var e = t.type,
        l = t.memoizedProps,
        n = t.stateNode;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            l.autoFocus && n.focus();
            break t;
          case "img":
            l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet)
        }
      }
      catch (a) {
        lt(t, t.return, a)
      }
    }

    function Af(t, e, l) {
      try {
        var n = t.stateNode;
        TS(n, t.type, l, e), n[Ae] = e
      } catch (a) {
        lt(t, t.return, a)
      }
    }

    function Ph(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && xn(t.type) || t.tag === 4
    }

    function Nf(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || Ph(t.return)) return null;
          t = t.return
        }
        for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
          if (t.tag === 27 && xn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
          t.child.return = t, t = t.child
        }
        if (!(t.flags & 2)) return t.stateNode
      }
    }

    function Sr(t, e, l, n) {
      var a = t.tag;
      if (a === 5 || a === 6) a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = El)), Xc(t, n), $ = !0;
      else if (a !== 4 && (a === 27 && (Xc(t, n), n = null, xn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
        for (Sr(t, e, l, n), t = t.sibling; t !== null;) Sr(t, e, l, n), t = t.sibling
    }

    function Qc(t, e, l, n) {
      var a = t.tag;
      if (a === 5 || a === 6) a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), Xc(t, n), $ = !0;
      else if (a !== 4 && (a === 27 && (Xc(t, n), n = null, xn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
        for (Qc(t, e, l, n), t = t.sibling; t !== null;) Qc(t, e, l, n), t = t.sibling
    }

    function ty(t) {
      var e = t.stateNode,
        l = t.memoizedProps;
      try {
        for (var n = t.type, a = e.attributes; a.length;) e.removeAttributeNode(a[0]);
        Wt(e, n, l), e[It] = t, e[Ae] = l
      } catch (u) {
        lt(t, t.return, u)
      }
    }
    var Zc = !1,
      Re = null;

    function N0(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Zc = !0)
    }
    var pl = null;

    function O0() {
      var t = pl;
      return pl = null, t
    }
    var Ee = 0;

    function su(t, e, l, n, a) {
      return Ee = 0, ey(t.child, e, l, n, a)
    }

    function ey(t, e, l, n, a) {
      for (var u = !1; t !== null;) {
        if (t.tag === 5) {
          var i = t.stateNode;
          if (n !== null) {
            var c = Vr(i);
            n.push(c), c.view && (u = !0)
          } else u || Vr(i).view && (u = !0);
          Zc = !0, Yy(i, Ee === 0 ? e : e + "_" + Ee, l), Ee++
        } else(t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || ey(t.child, e, l, n, a) && (u = !0));
        t = t.sibling
      }
      return u
    }

    function Nl(t, e) {
      for (; t !== null;) t.tag === 5 ? Vy(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Nl(t.child, e)), t = t.sibling
    }

    function gc(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if ((t.tag !== 22 || t.memoizedState === null) && (gc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
            var e = t.memoizedProps;
            if (e.name == null || e.name === "auto") throw Error(C(544));
            var l = e.name;
            e = Jl(e.default, e.share), e !== "none" && (su(t, l, e, null, !1) || Nl(t.child, !1))
          }
          t = t.sibling
        }
    }

    function Er(t, e) {
      if (t.tag === 30) {
        var l = t.stateNode,
          n = t.memoizedProps,
          a = Ll(n, l),
          u = Jl(n.default, l.paired ? n.share : n.enter);
        u !== "none" ? su(t, a, u, null, !1) ? (gc(t), l.paired || e || tu(t, n.onEnter)) : Nl(t.child, !1) : gc(t)
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) Er(t, e), t = t.sibling;
      else gc(t)
    }

    function Tr(t) {
      if (Re !== null && Re.size !== 0) {
        var e = Re;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null;) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var l = t.memoizedProps,
                  n = l.name;
                if (n != null && n !== "auto") {
                  var a = e.get(n);
                  if (a !== void 0) {
                    var u = Jl(l.default, l.share);
                    if (u !== "none" && (su(t, n, u, null, !1) ? (u = t.stateNode, a.paired = u, u.paired = a, tu(t, l.onShare)) : Nl(t.child, !1)), e.delete(n), e.size === 0) break
                  }
                }
              }
              Tr(t)
            }
            t = t.sibling
          }
      }
    }

    function Cr(t) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = Ll(e, t.stateNode),
          n = Re !== null ? Re.get(l) : void 0,
          a = Jl(e.default, n !== void 0 ? e.share : e.exit);
        a !== "none" && (su(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Re.delete(l), tu(t, e.onShare)) : tu(t, e.onExit) : Nl(t.child, !1)), Re !== null && Tr(t)
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) Cr(t), t = t.sibling;
      else Re !== null && Tr(t)
    }

    function ly(t) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            l = Ll(e, t.stateNode);
          e = Jl(e.default, e.update), t.flags &= -5, e !== "none" && su(t, l, e, t.memoizedState = [], !1)
        } else(t.subtreeFlags & 33554432) !== 0 && ly(t);
        t = t.sibling
      }
    }

    function _r(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.stateNode;
              e.paired !== null && (e.paired = null, Nl(t.child, !1))
            }
            _r(t)
          }
          t = t.sibling
        }
    }

    function bc(t) {
      if (t.tag === 30) t.stateNode.paired = null, Nl(t.child, !1), _r(t);
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) bc(t), t = t.sibling;
      else _r(t)
    }

    function ny(t) {
      for (t = t.child; t !== null;) t.tag === 30 ? Nl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && ny(t), t = t.sibling
    }

    function Ds(t, e, l, n, a, u, i) {
      for (var c = !1; e !== null;) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (u !== null && Ee < u.length) {
            var r = u[Ee],
              d = Vr(o);
            (r.view || d.view) && (c = !0);
            var h;
            if (h = (t.flags & 4) === 0)
              if (d.clip) h = !0;
              else {
                h = r.rect;
                var s = d.rect;
                h = h.y !== s.y || h.x !== s.x || h.height !== s.height || h.width !== s.width
              } h && (t.flags |= 4), d.abs ? d = !r.abs : (r = r.rect, d = d.rect, d = r.height !== d.height || r.width !== d.width), d && (t.flags |= 32)
          } else t.flags |= 32;
          (t.flags & 4) !== 0 && Yy(o, Ee === 0 ? l : l + "_" + Ee, a), c && (t.flags & 4) !== 0 || (pl === null && (pl = []), pl.push(o, Ee === 0 ? n : n + "_" + Ee, e.memoizedProps)), Ee++
        } else(e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Ds(t, e.child, l, n, a, u, i) && (c = !0));
        e = e.sibling
      }
      return c
    }

    function ay(t, e) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var l = t.memoizedProps,
            n = t.stateNode,
            a = Ll(l, n),
            u = Jl(l.default, l.update);
          if (e) {
            n = n.clones;
            var i = n === null ? null : n.map(zS)
          } else i = t.memoizedState, t.memoizedState = null;
          n = t;
          var c = t.child;
          Ee = 0, a = Ds(n, c, a, a, u, i, !1), (t.flags & 4) !== 0 && a && (e || tu(t, l.onUpdate))
        } else(t.subtreeFlags & 33554432) !== 0 && ay(t, e);
        t = t.sibling
      }
    }
    var Lt = !1,
      P = !1,
      hl = !1,
      Of = !1,
      z0 = typeof WeakSet == "function" ? WeakSet : Set,
      jt = null,
      yl = !1,
      qu = !1,
      Kc = !1,
      Ar = !1;

    function Pp(t, e, l) {
      if (t = t.containerInfo, Gr = iu, t = Xv(t), ns(t)) {
        if ("selectionStart" in t) var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
        else t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset,
              i = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, i.nodeType
            } catch {
              n = null;
              break t
            }
            var c = 0,
              o = -1,
              r = -1,
              d = 0,
              h = 0,
              s = t,
              v = null;
            e: for (;;) {
              for (var S; s !== n || u !== 0 && s.nodeType !== 3 || (o = c + u), s !== i || a !== 0 && s.nodeType !== 3 || (r = c + a), s.nodeType === 3 && (c += s.nodeValue.length), (S = s.firstChild) !== null;) v = s, s = S;
              for (;;) {
                if (s === t) break e;
                if (v === n && ++d === u && (o = c), v === i && ++h === a && (r = c), (S = s.nextSibling) !== null) break;
                s = v, v = s.parentNode
              }
              s = S
            }
            n = o === -1 || r === -1 ? null : {
              start: o,
              end: r
            }
          } else n = null
        }
        n = n || {
          start: 0,
          end: 0
        }
      } else n = null;
      for (qr = {
          focusedElem: t,
          selectionRange: n
        }, iu = !1, l = (l & 335544064) === l, jt = e, e = l ? 9270 : 1024; jt !== null;) {
        if (t = jt, l && (n = t.deletions, n !== null))
          for (u = 0; u < n.length; u++) l && Cr(n[u]);
        if (t.alternate === null && (t.flags & 2) !== 0) l && N0(t), tc(l);
        else {
          if (t.tag === 22) {
            if (n = t.alternate, t.memoizedState !== null) {
              n !== null && n.memoizedState === null && l && Cr(n), tc(l);
              continue
            } else if (n !== null && n.memoizedState !== null) {
              l && N0(t), tc(l);
              continue
            }
          }
          n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, jt = n) : (l && ly(t), tc(l))
        }
      }
      Re = null
    }

    function tc(t) {
      for (; jt !== null;) {
        var e = jt,
          l = t,
          n = e.alternate,
          a = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((a & 1024) !== 0 && n !== null) {
              l = void 0, a = n.memoizedProps, n = n.memoizedState;
              var u = e.stateNode;
              try {
                var i = ua(e.type, a);
                l = u.getSnapshotBeforeUpdate(i, n), u.__reactInternalSnapshotBeforeUpdate = l
              } catch (c) {
                lt(e, e.return, c)
              }
            }
            break;
          case 3:
            if ((a & 1024) !== 0) {
              if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9) Lr(n);
              else if (l === 1) switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Lr(n);
                  break;
                default:
                  n.textContent = ""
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
            l && n !== null && (l = Ll(n.memoizedProps, n.stateNode), a = e.memoizedProps, a = Jl(a.default, a.update), a !== "none" && su(n, l, a, n.memoizedState = [], !0));
            break;
          default:
            if ((a & 1024) !== 0) throw Error(C(163))
        }
        if (n = e.sibling, n !== null) {
          n.return = e.return, jt = n;
          break
        }
        jt = e.return
      }
    }

    function uy(t, e, l) {
      var n = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          gl(t, l), n & 4 && Ti(5, l);
          break;
        case 1:
          if (gl(t, l), n & 4)
            if (t = l.stateNode, e === null) try {
              t.componentDidMount()
            } catch (i) {
              lt(l, l.return, i)
            } else {
              var a = ua(l.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate)
              } catch (i) {
                lt(l, l.return, i)
              }
            }
          n & 64 && kh(l), n & 512 && bl(l, l.return);
          break;
        case 3:
          if (gl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
            if (e = null, l.child !== null) switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode
            }
            try {
              ch(t, e)
            } catch (i) {
              lt(l, l.return, i)
            }
          }
          break;
        case 27:
          e === null && n & 4 && ty(l);
        case 26:
        case 5:
          gl(t, l), e === null && n & 4 && pr(l), n & 512 && bl(l, l.return);
          break;
        case 12:
          gl(t, l);
          break;
        case 31:
          gl(t, l), n & 4 && fy(t, l);
          break;
        case 13:
          gl(t, l), n & 4 && ry(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = sS.bind(null, l), QS(t, l))));
          break;
        case 22:
          if (n = l.memoizedState !== null || Lt, !n) {
            var u = e !== null && e.memoizedState !== null || P;
            e = Lt, a = P, Lt = n, (P = u) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), il(t, l, n)) : gl(t, l), Lt = e, P = a
          }
          break;
        case 30:
          gl(t, l), n & 512 && bl(l, l.return);
          break;
        case 7:
          n & 512 && bl(l, l.return);
        default:
          gl(t, l)
      }
    }

    function Nr(t, e) {
      for (t = t.child; t !== null;) iy(t, e), t = t.sibling
    }

    function iy(t, e) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var l = t.stateNode;
            if (e) {
              var n = l.style;
              typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none"
            } else {
              var a = t.stateNode,
                u = t.memoizedProps.style,
                i = u != null && u.hasOwnProperty("display") ? u.display : null;
              a.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim()
            }
          } catch (o) {
            lt(t, t.return, o)
          }
          Or(t, e);
          break;
        case 6:
          try {
            t.stateNode.nodeValue = e ? "" : t.memoizedProps, $ = !0
          } catch (o) {
            lt(t, t.return, o)
          }
          break;
        case 18:
          try {
            var c = t.stateNode;
            e ? Q0(c, !0) : Q0(t.stateNode, !1)
          } catch (o) {
            lt(t, t.return, o)
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && Nr(t, e);
          break;
        default:
          Nr(t, e)
      }
    }

    function Or(t, e) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null;) {
          t: {
            var l = t,
              n = e;
            switch (l.tag) {
              case 4:
                iy(l, n);
                break t;
              case 22:
                l.memoizedState === null && Or(l, n);
                break t;
              default:
                Or(l, n)
            }
          }
          t = t.sibling
        }
    }

    function cy(t) {
      var e = t.alternate;
      e !== null && (t.alternate = null, cy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && lo(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
    }
    var ht = null,
      pe = !1;

    function ul(t, e, l) {
      for (l = l.child; l !== null;) oy(t, e, l), l = l.sibling
    }

    function oy(t, e, l) {
      if (xe && typeof xe.onCommitFiberUnmount == "function") try {
        xe.onCommitFiberUnmount(hi, l)
      } catch {}
      switch (l.tag) {
        case 26:
          P || Jt(l, e), ul(t, e, l), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !P && (l = l.stateNode, l.parentNode.removeChild(l));
          break;
        case 27:
          P || Jt(l, e), Iu(l);
          var n = ht,
            a = pe;
          xn(l.type) && (ht = l.stateNode, pe = !1), ul(t, e, l), $y(l.stateNode, l.type, l.memoizedProps), ht = n, pe = a;
          break;
        case 5:
          P || Jt(l, e), Iu(l);
        case 6:
          if (l.tag === 6 && Iu(l), n = ht, a = pe, ht = null, ul(t, e, l), ht = n, pe = a, ht !== null)
            if (pe) try {
              (ht.nodeType === 9 ? ht.body : ht.nodeName === "HTML" ? ht.ownerDocument.body : ht).removeChild(l.stateNode), $ = !0
            } catch (u) {
              lt(l, e, u)
            } else try {
              ht.removeChild(l.stateNode), $ = !0
            } catch (u) {
              lt(l, e, u)
            }
          break;
        case 18:
          ht !== null && (pe ? (t = ht, X0(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, l.stateNode), cu(t)) : X0(ht, l.stateNode));
          break;
        case 4:
          n = ht, a = pe, ht = l.stateNode.containerInfo, pe = !0, ul(t, e, l), ht = n, pe = a;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Rn(2, l, e), P || Rn(4, l, e), ul(t, e, l);
          break;
        case 1:
          P || (Jt(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Wh(l, e, n)), ul(t, e, l);
          break;
        case 21:
          ul(t, e, l);
          break;
        case 22:
          P = (n = P) || l.memoizedState !== null, ul(t, e, l), P = n;
          break;
        case 30:
          Jt(l, e), ul(t, e, l);
          break;
        case 7:
          P || Jt(l, e), ul(t, e, l);
          break;
        default:
          ul(t, e, l)
      }
    }

    function fy(t, e) {
      if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
        t = t.dehydrated;
        try {
          cu(t)
        } catch (l) {
          lt(e, e.return, l)
        }
      }
    }

    function ry(t, e) {
      if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
        cu(t)
      } catch (l) {
        lt(e, e.return, l)
      }
    }

    function tS(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return e === null && (e = t.stateNode = new z0), e;
        case 22:
          return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new z0), e;
        default:
          throw Error(C(435, t.tag))
      }
    }

    function ec(t, e) {
      var l = tS(t);
      e.forEach(function(n) {
        if (!l.has(n)) {
          l.add(n);
          var a = dS.bind(null, t, n);
          n.then(a, a)
        }
      })
    }

    function se(t, e, l) {
      var n = e.deletions;
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var u = n[a],
            i = t,
            c = e,
            o = c;
          t: for (; o !== null;) {
            switch (o.tag) {
              case 27:
                if (xn(o.type)) {
                  ht = o.stateNode, pe = !1;
                  break t
                }
                break;
              case 5:
                ht = o.stateNode, pe = !1;
                break t;
              case 3:
              case 4:
                ht = o.stateNode.containerInfo, pe = !0;
                break t
            }
            o = o.return
          }
          if (ht === null) throw Error(C(160));
          oy(i, c, u), ht = null, pe = !1, i = u.alternate, i !== null && (i.return = null), u.return = null
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null;) sy(e, t, l), e = e.sibling
    }
    var cl = null;

    function sy(t, e, l) {
      var n = t.alternate,
        a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
            for (var u = 0; u < n.length; u++) {
              var i = n[u];
              i.ref.impl = i.nextImpl
            }
          se(e, t, l), de(t), a & 4 && (Rn(3, t, t.return), Ti(3, t), Rn(5, t, t.return));
          break;
        case 1:
          se(e, t, l), de(t), a & 512 && (P || n === null || Jt(n, n.return)), a & 64 && Lt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
          break;
        case 26:
          if (u = cl, se(e, t, l), de(t), a & 512 && (P || n === null || Jt(n, n.return)), a & 4)
            if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
              if (l === null)
                if (t.stateNode === null)
                  if (Lt) t.stateNode = qy(t.type, t.memoizedProps, e.containerInfo, t);
                  else {
                    t: {
                      e = t.type,
                      l = t.memoizedProps,
                      a = u.ownerDocument || u;e: switch (e) {
                        case "title":
                          n = a.getElementsByTagName("title")[0], (!n || n[bi] || n[It] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(n, a.querySelector("head > title"))), Wt(n, e, l), n[It] = t, Xt(n), e = n;
                          break t;
                        case "link":
                          if (u = W0("link", "href", a).get(e + (l.href || ""))) {
                            for (i = 0; i < u.length; i++)
                              if (n = u[i], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                                u.splice(i, 1);
                                break e
                              }
                          }
                          n = a.createElement(e), Wt(n, e, l), a.head.appendChild(n);
                          break;
                        case "meta":
                          if (u = W0("meta", "content", a).get(e + (l.content || ""))) {
                            for (i = 0; i < u.length; i++)
                              if (n = u[i], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                                u.splice(i, 1);
                                break e
                              }
                          }
                          n = a.createElement(e), Wt(n, e, l), a.head.appendChild(n);
                          break;
                        default:
                          throw Error(C(468, e))
                      }
                      n[It] = t,
                      Xt(n),
                      e = n
                    }
                    t.stateNode = e
                  }
          else Lt || Qr(u, t.type, t.stateNode);
          else t.stateNode = k0(u, l, t.memoizedProps);
          else a !== l ? (a === null ? (e = n.stateNode, e === null || P || e.parentNode.removeChild(e)) : a.count--, l === null ? Lt || Qr(u, t.type, t.stateNode) : k0(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Af(t, t.memoizedProps, n.memoizedProps);
          break;
        case 27:
          se(e, t, l), de(t), a & 512 && (P || n === null || Jt(n, n.return)), n !== null && a & 4 && Af(t, t.memoizedProps, n.memoizedProps);
          break;
        case 5:
          if (u = hl, hl = !1, se(e, t, l), hl = u, de(t), a & 512 && (P || n === null || Jt(n, n.return)), t.flags & 32) {
            e = t.stateNode;
            try {
              ka(e, ""), $ = !0
            } catch (d) {
              lt(t, t.return, d)
            }
          }
          a & 4 && t.stateNode != null && (e = t.memoizedProps, Af(t, e, n !== null ? n.memoizedProps : e)), a & 1024 && (Of = !0);
          break;
        case 6:
          if (se(e, t, l), de(t), a & 4) {
            if (t.stateNode === null) throw Error(C(162));
            e = t.memoizedProps, l = t.stateNode;
            try {
              l.nodeValue = e, $ = !0
            } catch (d) {
              lt(t, t.return, d)
            }
          }
          break;
        case 3:
          if ($ = !1, Tc = null, u = cl, cl = ri(e.containerInfo), se(e, t, l), cl = u, de(t), a & 4 && n !== null && n.memoizedState.isDehydrated) try {
            cu(e.containerInfo)
          } catch (d) {
            lt(t, t.return, d)
          }
          Of && (Of = !1, dy(t)), $ = !1;
          break;
        case 4:
          a = hl, hl = Lt, n = Hm(), u = cl, cl = ri(t.stateNode.containerInfo), se(e, t, l), de(t), cl = u, $ && qu && (Kc = !0), $ = n, hl = a;
          break;
        case 12:
          se(e, t, l), de(t);
          break;
        case 31:
          se(e, t, l), de(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ec(t, e)));
          break;
        case 13:
          se(e, t, l), de(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (yo = De()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ec(t, e)));
          break;
        case 22:
          u = t.memoizedState !== null, i = n !== null && n.memoizedState !== null;
          var c = Lt,
            o = P,
            r = hl;
          Lt = c || u, hl = r || u, P = o || i, se(e, t, l), P = o, hl = r, Lt = c, de(t), a & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || n === null || i || Lt || P || (e = i || P, l = Lt, n = P, Lt = u || Lt, P = e, un(t, 2), Lt = l, P = n), !u && hl || Nr(t, u)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, ec(t, l))));
          break;
        case 19:
          se(e, t, l), de(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ec(t, e)));
          break;
        case 30:
          a & 512 && (P || n === null || Jt(n, n.return)), a = Hm(), u = qu, i = (l & 335544064) === l, c = t.memoizedProps, qu = i && Jl(c.default, c.update) !== "none", se(e, t, l), de(t), i && n !== null && $ && (t.flags |= 4), qu = u, $ = a;
          break;
        case 21:
          break;
        case 7:
          a & 512 && (P || n === null || Jt(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
        default:
          se(e, t, l), de(t)
      }
    }

    function de(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var l, n = t.return; n !== null;) {
            if (Ph(n)) {
              l = n;
              break
            }
            n = n.return
          }
          n = null;
          for (var a = t.return; a !== null;) {
            if (Ms(a)) {
              var u = a.stateNode;
              n === null ? n = [u] : n.push(u)
            }
            if (Rs(a)) break;
            a = a.return
          }
          var i = n;
          if (l == null) throw Error(C(160));
          switch (l.tag) {
            case 27:
              var c = l.stateNode,
                o = Nf(t);
              Qc(t, o, c, i);
              break;
            case 5:
              var r = l.stateNode;
              l.flags & 32 && (ka(r, ""), l.flags &= -33);
              var d = Nf(t);
              Qc(t, d, r, i);
              break;
            case 3:
            case 4:
              var h = l.stateNode.containerInfo,
                s = Nf(t);
              Sr(t, s, h, i);
              break;
            default:
              throw Error(C(161))
          }
        } catch (v) {
          lt(t, t.return, v)
        }
        t.flags &= -3
      }
      e & 4096 && (t.flags &= -4097)
    }

    function dy(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var e = t;
          dy(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, iu = !0, e.reset(), iu = !1), t = t.sibling
        }
    }

    function Ca(t, e) {
      if (e.subtreeFlags & 9270)
        for (e = e.child; e !== null;) my(e, t), e = e.sibling;
      else ay(e, !1)
    }

    function my(t, e) {
      var l = t.alternate;
      if (l === null) Er(t, !1);
      else switch (t.tag) {
        case 3:
          if (Ar = yl = !1, O0(), Ca(e, t), !yl && !Kc) {
            if (t = pl, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                Vy(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate({
                  opacity: [0, 0],
                  pointerEvents: ["none", "none"]
                }, {
                  duration: 0,
                  fill: "forwards",
                  pseudoElement: "::view-transition-group(" + a + ")"
                })
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate({
              opacity: [0, 0],
              pointerEvents: ["none", "none"]
            }, {
              duration: 0,
              fill: "forwards",
              pseudoElement: "::view-transition-group(root)"
            }), t.animate({
              width: [0, 0],
              height: [0, 0]
            }, {
              duration: 0,
              fill: "forwards",
              pseudoElement: "::view-transition"
            })), Ar = !0
          }
          pl = null;
          break;
        case 5:
          Ca(e, t);
          break;
        case 4:
          n = yl, yl = !1, Ca(e, t), yl && (Kc = !0), yl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Er(t, !1) : Ca(e, t));
          break;
        case 30:
          n = yl, a = O0(), yl = !1, Ca(e, t), yl && (t.flags |= 4);
          var u = t.memoizedProps,
            i = t.stateNode;
          e = Ll(u, i), i = Ll(l.memoizedProps, i);
          var c = Jl(u.default, u.update);
          c === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, Ee = 0, e = Ds(t, l, e, i, c, u, !0), Ee !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (tu(t, t.memoizedProps.onUpdate), pl = a) : a !== null && (a.push.apply(a, pl), pl = a), yl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Ca(e, t)
      }
    }

    function gl(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null;) uy(t, e.alternate, e), e = e.sibling
    }

    function un(t, e) {
      for (t = t.child; t !== null;) {
        var l = t,
          n = e;
        switch (l.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Rn(4, l, l.return), un(l, n);
            break;
          case 1:
            Jt(l, l.return);
            var a = l.stateNode;
            typeof a.componentWillUnmount == "function" && Wh(l, l.return, a), un(l, n);
            break;
          case 27:
            (n & 2) !== 0 && $y(l.stateNode, l.type, l.memoizedProps);
          case 5:
            Jt(l, l.return), l.tag !== 5 && l.tag !== 27 || Iu(l), un(l, n);
            break;
          case 6:
            Iu(l);
            break;
          case 26:
            Jt(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || P || a.parentNode.removeChild(a), un(l, n);
            break;
          case 22:
            l.memoizedState === null && un(l, n);
            break;
          case 30:
            Jt(l, l.return), un(l, n);
            break;
          case 7:
            Jt(l, l.return);
          default:
            un(l, n)
        }
        t = t.sibling
      }
    }

    function il(t, e, l) {
      for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null;) {
        var n = e.alternate,
          a = t,
          u = e,
          i = u.flags,
          c = (l & 1) !== 0;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            il(a, u, l), Ti(4, u);
            break;
          case 1:
            if (il(a, u, l), n = u, a = n.stateNode, typeof a.componentDidMount == "function") try {
              a.componentDidMount()
            } catch (d) {
              lt(n, n.return, d)
            }
            if (n = u, a = n.updateQueue, a !== null) {
              var o = n.stateNode;
              try {
                var r = a.shared.hiddenCallbacks;
                if (r !== null)
                  for (a.shared.hiddenCallbacks = null, a = 0; a < r.length; a++) ih(r[a], o)
              } catch (d) {
                lt(n, n.return, d)
              }
            }
            c && i & 64 && kh(u), bl(u, u.return);
            break;
          case 27:
            (l & 2) !== 0 && ty(u);
          case 5:
            u.tag !== 5 && u.tag !== 27 || A0(u), il(a, u, l), c && n === null && i & 4 && pr(u), bl(u, u.return);
            break;
          case 6:
            A0(u);
            break;
          case 26:
            o = u.stateNode, u.memoizedState !== null || o === null || Lt || Qr(ri(o.ownerDocument), u.type, o), il(a, u, l), c && n === null && i & 4 && pr(u), bl(u, u.return);
            break;
          case 12:
            il(a, u, l);
            break;
          case 31:
            il(a, u, l), c && i & 4 && fy(a, u);
            break;
          case 13:
            il(a, u, l), c && i & 4 && ry(a, u);
            break;
          case 22:
            u.memoizedState === null && il(a, u, l), bl(u, u.return);
            break;
          case 30:
            il(a, u, l), bl(u, u.return);
            break;
          case 7:
            bl(u, u.return);
          default:
            il(a, u, l)
        }
        e = e.sibling
      }
    }

    function xs(t, e) {
      var l = null;
      t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Si(l))
    }

    function Us(t, e) {
      t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Si(t))
    }

    function Le(t, e, l, n) {
      var a = (l & 335544064) === l;
      if (e.subtreeFlags & (a ? 10262 : 10256))
        for (e = e.child; e !== null;) vy(t, e, l, n), e = e.sibling;
      else a && ny(e)
    }

    function vy(t, e, l, n) {
      var a = (l & 335544064) === l;
      a && e.alternate === null && e.return !== null && e.return.alternate !== null && bc(e);
      var u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Le(t, e, l, n), u & 2048 && Ti(9, e);
          break;
        case 1:
          Le(t, e, l, n);
          break;
        case 3:
          Le(t, e, l, n), a && Ar && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Si(u)));
          break;
        case 12:
          if (u & 2048) {
            Le(t, e, l, n), u = e.stateNode;
            try {
              var i = e.memoizedProps,
                c = i.id,
                o = i.onPostCommit;
              typeof o == "function" && o(c, e.alternate === null ? "mount" : "update", u.passiveEffectDuration, -0)
            } catch (r) {
              lt(e, e.return, r)
            }
          } else Le(t, e, l, n);
          break;
        case 31:
          Le(t, e, l, n);
          break;
        case 13:
          Le(t, e, l, n);
          break;
        case 23:
          break;
        case 22:
          i = e.stateNode, c = e.alternate, e.memoizedState !== null ? (a && c !== null && c.memoizedState === null && bc(c), i._visibility & 2 ? Le(t, e, l, n) : $u(t, e)) : (a && c !== null && c.memoizedState !== null && bc(e), i._visibility & 2 ? Le(t, e, l, n) : (i._visibility |= 2, Aa(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1))), u & 2048 && xs(c, e);
          break;
        case 24:
          Le(t, e, l, n), u & 2048 && Us(e.alternate, e);
          break;
        case 30:
          a && (u = e.alternate, u !== null && (Nl(u.child, !0), Nl(e.child, !0))), Le(t, e, l, n);
          break;
        default:
          Le(t, e, l, n)
      }
    }

    function Aa(t, e, l, n, a) {
      for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null;) {
        var u = t,
          i = e,
          c = l,
          o = n,
          r = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            Aa(u, i, c, o, a), Ti(8, i);
            break;
          case 23:
            break;
          case 22:
            var d = i.stateNode;
            i.memoizedState !== null ? d._visibility & 2 ? Aa(u, i, c, o, a) : $u(u, i) : (d._visibility |= 2, Aa(u, i, c, o, a)), a && r & 2048 && xs(i.alternate, i);
            break;
          case 24:
            Aa(u, i, c, o, a), a && r & 2048 && Us(i.alternate, i);
            break;
          default:
            Aa(u, i, c, o, a)
        }
        e = e.sibling
      }
    }

    function $u(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) {
          var l = t,
            n = e,
            a = n.flags;
          switch (n.tag) {
            case 22:
              $u(l, n), a & 2048 && xs(n.alternate, n);
              break;
            case 24:
              $u(l, n), a & 2048 && Us(n.alternate, n);
              break;
            default:
              $u(l, n)
          }
          e = e.sibling
        }
    }
    var Zn = 8192;

    function jn(t, e, l) {
      if (t.subtreeFlags & Zn)
        for (t = t.child; t !== null;) hy(t, e, l), t = t.sibling
    }

    function hy(t, e, l) {
      switch (t.tag) {
        case 26:
          jn(t, e, l), t.flags & Zn && (t.memoizedState !== null ? aE(l, cl, t.memoizedState, t.memoizedProps) : (t = t.stateNode, (e & 335544128) === e && tv(l, t)));
          break;
        case 5:
          jn(t, e, l), t.flags & Zn && (t = t.stateNode, (e & 335544128) === e && tv(l, t));
          break;
        case 3:
        case 4:
          var n = cl;
          cl = ri(t.stateNode.containerInfo), jn(t, e, l), cl = n;
          break;
        case 22:
          t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Zn, Zn = 16777216, jn(t, e, l), Zn = n) : jn(t, e, l));
          break;
        case 30:
          if ((t.flags & Zn) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
            var a = t.stateNode;
            a.paired = null, Re === null && (Re = new Map), Re.set(n, a)
          }
          jn(t, e, l);
          break;
        default:
          jn(t, e, l)
      }
    }

    function yy(t) {
      var e = t.alternate;
      if (e !== null && (t = e.child, t !== null)) {
        e.child = null;
        do e = t.sibling, t.sibling = null, t = e; while (t !== null)
      }
    }

    function Du(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var l = 0; l < e.length; l++) {
            var n = e[l];
            jt = n, by(n, t)
          }
        yy(t)
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) gy(t), t = t.sibling
    }

    function gy(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Du(t), t.flags & 2048 && Rn(9, t, t.return);
          break;
        case 3:
          Du(t);
          break;
        case 12:
          Du(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, pc(t)) : Du(t);
          break;
        default:
          Du(t)
      }
    }

    function pc(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var l = 0; l < e.length; l++) {
            var n = e[l];
            jt = n, by(n, t)
          }
        yy(t)
      }
      for (t = t.child; t !== null;) {
        switch (e = t, e.tag) {
          case 0:
          case 11:
          case 15:
            Rn(8, e, e.return), pc(e);
            break;
          case 22:
            l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, pc(e));
            break;
          default:
            pc(e)
        }
        t = t.sibling
      }
    }

    function by(t, e) {
      for (; jt !== null;) {
        var l = jt;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            Rn(8, l, e);
            break;
          case 23:
          case 22:
            if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
              var n = l.memoizedState.cachePool.pool;
              n != null && n.refCount++
            }
            break;
          case 24:
            Si(l.memoizedState.cache)
        }
        if (n = l.child, n !== null) n.return = l, jt = n;
        else t: for (l = t; jt !== null;) {
          n = jt;
          var a = n.sibling,
            u = n.return;
          if (cy(n), n === l) {
            jt = null;
            break t
          }
          if (a !== null) {
            a.return = u, jt = a;
            break t
          }
          jt = u
        }
      }
    }
    var eS = {
        getCacheForType: function(t) {
          var e = $t(Nt),
            l = e.data.get(t);
          return l === void 0 && (l = t(), e.data.set(t, l)), l
        },
        cacheSignal: function() {
          return $t(Nt).controller.signal
        }
      },
      lS = typeof WeakMap == "function" ? WeakMap : Map,
      k = 0,
      it = null,
      X = null,
      K = 0,
      tt = 0,
      Ne = null,
      mn = !1,
      du = !1,
      Hs = !1,
      Zl = 0,
      Et = 0,
      Mn = 0,
      Wn = 0,
      Jc = 0,
      Me = 0,
      Pa = 0,
      Fu = null,
      Se = null,
      zr = !1,
      yo = 0,
      py = 0,
      Ic = 1 / 0,
      $c = null,
      Tn = null,
      pt = 0,
      fl = null,
      ia = null,
      Al = 0,
      Rr = 0,
      Mr = null,
      Sy = null,
      Ka = null,
      Ja = null,
      Ia = null,
      ku = 0,
      Sc = null;

    function He() {
      return (k & 2) !== 0 && K !== 0 ? K & -K : w.T !== null ? Bs() : _v()
    }

    function Ey() {
      if (Me === 0)
        if ((K & 536870912) === 0 || V) {
          var t = ji;
          ji <<= 1, (ji & 3932160) === 0 && (ji = 262144), Me = t
        } else Me = 536870912;
      return t = Pt.current, t !== null && (t.flags |= 32), Me
    }

    function tu(t, e) {
      if (e != null) {
        var l = t.stateNode,
          n = l.ref;
        n === null && (n = l.ref = jy(Ll(t.memoizedProps, l))), Ja === null && (Ja = []), Ja.push(e.bind(null, n))
      }
    }

    function Ce(t, e, l) {
      (t === it && (tt === 2 || tt === 9) || t.cancelPendingCommit !== null) && (eu(t, 0), vn(t, K, Me, !1)), gi(t, l), ((k & 2) === 0 || t !== it) && (t === it && ((k & 2) === 0 && (Wn |= l), Et === 4 && vn(t, K, Me, !1)), zl(t))
    }

    function Ty(t, e, l) {
      if ((k & 6) !== 0) throw Error(C(327));
      var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || yi(t, e),
        a = n ? uS(t, e) : zf(t, e, !0),
        u = n;
      do {
        if (a === 0) {
          du && !n && vn(t, e, 0, !1);
          break
        } else {
          if (l = t.current.alternate, u && !nS(l)) {
            a = zf(t, e, !1), u = !1;
            continue
          }
          if (a === 2) {
            if (u = e, t.errorRecoveryDisabledLanes & u) var i = 0;
            else i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
            if (i !== 0) {
              e = i;
              t: {
                var c = t;a = Fu;
                var o = c.current.memoizedState.isDehydrated;
                if (o && (eu(c, i).flags |= 256), i = zf(c, i, !1), i !== 2 && i !== 6) {
                  if (Hs && !o) {
                    c.errorRecoveryDisabledLanes |= u, Wn |= u, a = 4;
                    break t
                  }
                  u = Se, Se = a, u !== null && (Se === null ? Se = u : Se.push.apply(Se, u))
                }
                a = i
              }
              if (u = !1, a !== 2) continue
            }
          }
          if (a === 1) {
            eu(t, 0), vn(t, e, 0, !0);
            break
          }
          t: {
            switch (n = t, u = a, u) {
              case 0:
              case 1:
                throw Error(C(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                vn(n, e, Me, !mn);
                break t;
              case 2:
                Se = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(C(329))
            }
            if ((e & 62914560) === e && (a = yo + 300 - De(), 10 < a)) {
              if (vn(n, e, Me, !mn), eo(n, 0, !0) !== 0) break t;
              Al = e, n.timeoutHandle = qs(R0.bind(null, n, l, Se, $c, zr, e, Me, Wn, Pa, mn, u, "Throttled", -0, 0), a);
              break t
            }
            R0(n, l, Se, $c, zr, e, Me, Wn, Pa, mn, u, null, -0, 0)
          }
        }
        break
      } while (!0);
      zl(t)
    }

    function R0(t, e, l, n, a, u, i, c, o, r, d, h, s, v) {
      t.timeoutHandle = -1;
      var S = e.subtreeFlags,
        T = (u & 335544064) === u;
      if (h = null, (T || S & 8192 || (S & 16785408) === 16785408) && (h = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: El
        }, Re = null, hy(e, u, h), T && (S = h, T = t.containerInfo, T = (T.nodeType === 9 ? T : T.ownerDocument).__reactViewTransition, T != null && (S.count++, S.waitingForViewTransition = !0, S = si.bind(S), T.finished.then(S, S))), S = (u & 62914560) === u ? yo - De() : (u & 4194048) === u ? py - De() : 0, S = uE(h, S), S !== null)) {
        Al = u, t.cancelPendingCommit = S(D0.bind(null, t, e, u, l, n, a, i, c, o, r, d, h, null, s, v)), vn(t, u, i, !r);
        return
      }
      D0(t, e, u, l, n, a, i, c, o, r, d, h)
    }

    function nS(t) {
      for (var e = t;;) {
        var l = e.tag;
        if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
          for (var n = 0; n < l.length; n++) {
            var a = l[n],
              u = a.getSnapshot;
            a = a.value;
            try {
              if (!we(u(), a)) return !1
            } catch {
              return !1
            }
          }
        if (l = e.child, e.subtreeFlags & 16384 && l !== null) l.return = e, e = l;
        else {
          if (e === t) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) return !0;
            e = e.return
          }
          e.sibling.return = e.return, e = e.sibling
        }
      }
      return !0
    }

    function vn(t, e, l, n) {
      e = pv(t, e), e &= ~Jc, e &= ~Wn, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
      for (var a = e; 0 < a;) {
        var u = 31 - Ue(a),
          i = 1 << u;
        n[u] = -1, a &= ~i
      }
      l !== 0 && Ev(t, l, e)
    }

    function go() {
      return (k & 6) === 0 ? (Ci(0, !1), !1) : !0
    }

    function ws() {
      if (X !== null) {
        if (tt === 0) var t = X.return;
        else t = X, Gl = sa = null, bs(t), Xa = null, ai = 0, t = X;
        for (; t !== null;) Fh(t.alternate, t), t = t.return;
        X = null
      }
    }

    function eu(t, e) {
      var l = t.timeoutHandle;
      return l !== -1 && (t.timeoutHandle = -1, AS(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Al = 0, ws(), it = t, X = l = ql(t.current, null), K = e, tt = 0, Ne = null, mn = !1, du = yi(t, e), Hs = !1, Pa = Me = Jc = Wn = Mn = Et = 0, Se = Fu = null, zr = !1, Zl = pv(t, e), io(), l
    }

    function Cy(t, e) {
      Y = null, w.H = Lc, e === ru || e === fo ? (e = l0(), tt = 3) : e === rs ? (e = l0(), tt = 4) : tt = e === Ns ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ne = e, X === null && (Et = 1, jc(t, Ke(e, t.current)))
    }

    function _y() {
      var t = Pt.current;
      return t === null ? !0 : (K & 4194048) === K ? oe === null : (K & 62914560) === K || (K & 536870912) !== 0 ? t === oe : !1
    }

    function Ay() {
      var t = w.H;
      return w.H = Lc, t === null ? Lc : t
    }

    function Ny() {
      var t = w.A;
      return w.A = eS, t
    }

    function Fc() {
      Et = 4, mn || (K & 4194048) !== K && Pt.current !== null || (du = !0), (Mn & 134217727) === 0 && (Wn & 134217727) === 0 || it === null || vn(it, K, Me, !1)
    }

    function zf(t, e, l) {
      var n = k;
      k |= 2;
      var a = Ay(),
        u = Ny();
      (it !== t || K !== e) && ($c = null, eu(t, e)), e = !1;
      var i = Et;
      t: do try {
          if (tt !== 0 && X !== null) {
            var c = X,
              o = Ne;
            switch (tt) {
              case 8:
                ws(), i = 6;
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Pt.current === null && (e = !0);
                var r = tt;
                if (tt = 0, Ne = null, qa(t, c, o, r), l && du) {
                  i = 0;
                  break t
                }
                break;
              default:
                r = tt, tt = 0, Ne = null, qa(t, c, o, r)
            }
          }
          aS(), i = Et;
          break
        } catch (d) {
          Cy(t, d)
        }
        while (!0);
        return e && t.shellSuspendCounter++, Gl = sa = null, k = n, w.H = a, w.A = u, X === null && (it = null, K = 0, io()), i
    }

    function aS() {
      for (; X !== null;) Oy(X)
    }

    function uS(t, e) {
      var l = k;
      k |= 2;
      var n = Ay(),
        a = Ny();
      it !== t || K !== e ? ($c = null, Ic = De() + 500, eu(t, e)) : du = yi(t, e);
      t: do try {
          if (tt !== 0 && X !== null) {
            e = X;
            var u = Ne;
            e: switch (tt) {
              case 1:
                tt = 0, Ne = null, qa(t, e, u, 1);
                break;
              case 2:
              case 9:
                if (e0(u)) {
                  tt = 0, Ne = null, M0(e);
                  break
                }
                e = function() {
                  tt !== 2 && tt !== 9 || it !== t || (tt = 7), zl(t)
                }, u.then(e, e);
                break t;
              case 3:
                tt = 7;
                break t;
              case 4:
                tt = 5;
                break t;
              case 7:
                e0(u) ? (tt = 0, Ne = null, M0(e)) : (tt = 0, Ne = null, qa(t, e, u, 7));
                break;
              case 5:
                var i = null;
                switch (X.tag) {
                  case 26:
                    i = X.memoizedState;
                  case 5:
                  case 27:
                    var c = X;
                    if (i ? Wy(i) : c.stateNode.complete) {
                      tt = 0, Ne = null;
                      var o = c.sibling;
                      if (o !== null) X = o;
                      else {
                        var r = c.return;
                        r !== null ? (X = r, bo(r)) : X = null
                      }
                      break e
                    }
                }
                tt = 0, Ne = null, qa(t, e, u, 5);
                break;
              case 6:
                tt = 0, Ne = null, qa(t, e, u, 6);
                break;
              case 8:
                ws(), Et = 6;
                break t;
              default:
                throw Error(C(462))
            }
          }
          iS();
          break
        } catch (d) {
          Cy(t, d)
        }
        while (!0);
        return Gl = sa = null, w.H = n, w.A = a, k = l, X !== null ? 0 : (it = null, K = 0, io(), Et)
    }

    function iS() {
      for (; X !== null && !Cb();) Oy(X)
    }

    function Oy(t) {
      var e = $h(t.alternate, t, Zl);
      t.memoizedProps = t.pendingProps, e === null ? bo(t) : X = e
    }

    function M0(t) {
      var e = t,
        l = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = b0(l, e, e.pendingProps, e.type, void 0, K);
          break;
        case 11:
          e = b0(l, e, e.pendingProps, e.type.render, e.ref, K);
          break;
        case 5:
          bs(e);
          var n = e;
          n === Qt && (V ? (Hc(n), n.tag === 5 && n.stateNode != null && (st = n.stateNode)) : (Hc(n), V = !0));
        default:
          Fh(l, e), e = X = kv(e, Zl), e = $h(l, e, Zl)
      }
      t.memoizedProps = t.pendingProps, e === null ? bo(t) : X = e
    }

    function qa(t, e, l, n) {
      Gl = sa = null, bs(e), Xa = null, ai = 0;
      var a = e.return;
      try {
        if (Jp(t, a, e, l, K)) {
          Et = 1, jc(t, Ke(l, t.current)), X = null;
          return
        }
      } catch (u) {
        if (a !== null) throw X = a, u;
        Et = 1, jc(t, Ke(l, t.current)), X = null;
        return
      }
      e.flags & 32768 ? (V || n === 1 ? t = !0 : du || (K & 536870912) !== 0 ? t = !1 : (mn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Pt.current, n !== null && n.tag === 13 && (n.flags |= 16384))), zy(e, t)) : bo(e)
    }

    function bo(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          zy(e, mn);
          return
        }
        t = e.return;
        var l = kp(e.alternate, e, Zl);
        if (l !== null) {
          X = l;
          return
        }
        if (e = e.sibling, e !== null) {
          X = e;
          return
        }
        X = e = t
      } while (e !== null);
      Et === 0 && (Et = 5)
    }

    function zy(t, e) {
      do {
        var l = Wp(t.alternate, t);
        if (l !== null) {
          l.flags &= 32767, X = l;
          return
        }
        if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
          X = t;
          return
        }
        X = t = l
      } while (t !== null);
      Et = 6, X = null
    }

    function D0(t, e, l, n, a, u, i, c, o, r, d, h) {
      t.cancelPendingCommit = null;
      do po(); while (pt !== 0);
      if ((k & 6) !== 0) throw Error(C(327));
      if (e !== null) {
        if (e === t.current) throw Error(C(177));
        t === it && (X = it = null, K = 0), ia = e, fl = t, Al = l, Mr = a, Sy = n, cS(t, e, l, i, c, o, h)
      }
    }

    function cS(t, e, l, n, a, u, i) {
      var c = e.lanes | e.childLanes;
      if (Rr = c, c |= as, Ub(t, l, c, n, a, u), Ja = null, (l & 335544064) === l ? (Ia = wp(t), n = 10262) : (Ia = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, mS(Rc, function() {
          return Hr(), null
        })) : (t.callbackNode = null, t.callbackPriority = 0), Zc = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
        n = w.T, w.T = null, a = W.p, W.p = 2, u = k, k |= 4;
        try {
          Pp(t, e, l)
        } finally {
          k = u, W.p = a, w.T = n
        }
      }
      pt = 1, Zc ? Ka = DS(i, t.containerInfo, Ia, Dr, xr, fS, Ur, Hr, oS, null, null) : (Dr(), xr(), Ur())
    }

    function oS(t) {
      if (pt !== 0) {
        var e = fl.onRecoverableError;
        e(t, {
          componentStack: null
        })
      }
    }

    function fS() {
      pt === 3 && (pt = 0, my(ia, fl), pt = 4)
    }

    function Dr() {
      if (pt === 1) {
        pt = 0;
        var t = fl,
          e = ia,
          l = Al,
          n = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || n) {
          n = w.T, w.T = null;
          var a = W.p;
          W.p = 2;
          var u = k;
          k |= 4;
          try {
            qu = Kc = !1, sy(e, t, l), l = qr;
            var i = Xv(t.containerInfo),
              c = l.focusedElem,
              o = l.selectionRange;
            if (i !== c && c && c.ownerDocument && jv(c.ownerDocument.documentElement, c)) {
              if (o !== null && ns(c)) {
                var r = o.start,
                  d = o.end;
                if (d === void 0 && (d = r), "selectionStart" in c) c.selectionStart = r, c.selectionEnd = Math.min(d, c.value.length);
                else {
                  var h = c.ownerDocument || document,
                    s = h && h.defaultView || window;
                  if (s.getSelection) {
                    var v = s.getSelection(),
                      S = c.textContent.length,
                      T = Math.min(o.start, S),
                      A = o.end === void 0 ? T : Math.min(o.end, S);
                    !v.extend && T > A && (i = A, A = T, T = i);
                    var m = Jm(c, T),
                      f = Jm(c, A);
                    if (m && f && (v.rangeCount !== 1 || v.anchorNode !== m.node || v.anchorOffset !== m.offset || v.focusNode !== f.node || v.focusOffset !== f.offset)) {
                      var y = h.createRange();
                      y.setStart(m.node, m.offset), v.removeAllRanges(), T > A ? (v.addRange(y), v.extend(f.node, f.offset)) : (y.setEnd(f.node, f.offset), v.addRange(y))
                    }
                  }
                }
              }
              for (h = [], v = c; v = v.parentNode;) v.nodeType === 1 && h.push({
                element: v,
                left: v.scrollLeft,
                top: v.scrollTop
              });
              for (typeof c.focus == "function" && c.focus(), c = 0; c < h.length; c++) {
                var p = h[c];
                p.element.scrollLeft = p.left, p.element.scrollTop = p.top
              }
            }
            iu = !!Gr, qr = Gr = null
          } finally {
            k = u, W.p = a, w.T = n
          }
        }
        t.current = e, pt = 2
      }
    }

    function xr() {
      if (pt === 2) {
        pt = 0;
        var t = fl,
          e = ia,
          l = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || l) {
          l = w.T, w.T = null;
          var n = W.p;
          W.p = 2;
          var a = k;
          k |= 4;
          try {
            uy(t, e.alternate, e)
          } finally {
            k = a, W.p = n, w.T = l
          }
        }
        pt = 3
      }
    }

    function Ur() {
      if (pt === 4 || pt === 3) {
        pt = 0;
        var t = Ka;
        Ka = null, _b();
        var e = fl,
          l = ia,
          n = Al,
          a = Sy,
          u = (n & 335544064) === n ? 10262 : 10256;
        if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? pt = 5 : (pt = 0, ia = fl = null, Ry(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Tn = null), kr(n), l = l.stateNode, xe && typeof xe.onCommitFiberRoot == "function") try {
          xe.onCommitFiberRoot(hi, l, void 0, (l.current.flags & 128) === 128)
        } catch {}
        if (a !== null) {
          l = w.T, u = W.p, W.p = 2, w.T = null;
          try {
            for (var i = e.onRecoverableError, c = 0; c < a.length; c++) {
              var o = a[c];
              i(o.value, {
                componentStack: o.stack
              })
            }
          } finally {
            w.T = l, W.p = u
          }
        }
        if (a = Ja, i = Ia, Ia = null, a !== null && (Ja = null, i === null && (i = []), t !== null))
          for (o = 0; o < a.length; o++) l = (0, a[o])(i), l !== void 0 && t.finished.finally(l);
        (Al & 3) !== 0 && po(), zl(e), u = e.pendingLanes, (n & 261930) !== 0 && (u & 42) !== 0 ? e === Sc ? ku++ : (ku = 0, Sc = e) : (ku = 0, Sc = null), Ci(0, !1)
      }
    }

    function Ry(t, e) {
      (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Si(e)))
    }

    function po() {
      return Ka !== null && (Ka.skipTransition(), Ka = null), Dr(), xr(), Ur(), Hr()
    }

    function Hr() {
      if (pt !== 5) return !1;
      var t = fl,
        e = Rr;
      Rr = 0;
      var l = kr(Al),
        n = w.T,
        a = W.p;
      try {
        W.p = 32 > l ? 32 : l, w.T = null, l = Mr, Mr = null;
        var u = fl,
          i = Al;
        if (pt = 0, ia = fl = null, Al = 0, (k & 6) !== 0) throw Error(C(331));
        var c = k;
        if (k |= 4, gy(u.current), vy(u, u.current, i, l), k = c, Ci(0, !1), xe && typeof xe.onPostCommitFiberRoot == "function") try {
          xe.onPostCommitFiberRoot(hi, u)
        } catch {}
        return !0
      } finally {
        W.p = a, w.T = n, Ry(t, e)
      }
    }

    function x0(t, e, l) {
      e = Ke(l, e), e = mr(t.stateNode, e, 2), t = pn(t, e, 2), t !== null && (gi(t, 2), zl(t))
    }

    function lt(t, e, l) {
      if (t.tag === 3) x0(t, t, l);
      else
        for (; e !== null;) {
          if (e.tag === 3) {
            x0(e, t, l);
            break
          } else if (e.tag === 1) {
            var n = e.stateNode;
            if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Tn === null || !Tn.has(n))) {
              t = Ke(l, t), l = Qh(2), n = pn(e, l, 2), n !== null && (Zh(l, n, e, t), gi(n, 2), zl(n));
              break
            }
          }
          e = e.return
        }
    }

    function Rf(t, e, l) {
      var n = t.pingCache;
      if (n === null) {
        n = t.pingCache = new lS;
        var a = new Set;
        n.set(e, a)
      } else a = n.get(e), a === void 0 && (a = new Set, n.set(e, a));
      a.has(l) || (Hs = !0, a.add(l), t = rS.bind(null, t, e, l), e.then(t, t))
    }

    function rS(t, e, l) {
      var n = t.pingCache;
      n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, it === t && (K & l) === l && ((Et === 4 || Et === 3 && (K & 62914560) === K && 300 > De() - yo) && (k & 2) === 0 ? eu(t, 0) : Jc |= l, Pa === K && (Pa = 0)), zl(t)
    }

    function My(t, e) {
      e === 0 && (e = Sv()), t = ra(t, e), t !== null && (gi(t, e), zl(t))
    }

    function sS(t) {
      var e = t.memoizedState,
        l = 0;
      e !== null && (l = e.retryLane), My(t, l)
    }

    function dS(t, e) {
      var l = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var n = t.stateNode,
            a = t.memoizedState;
          a !== null && (l = a.retryLane);
          break;
        case 19:
          n = t.stateNode;
          break;
        case 22:
          n = t.stateNode._retryCache;
          break;
        default:
          throw Error(C(314))
      }
      n !== null && n.delete(e), My(t, l)
    }

    function mS(t, e) {
      return $r(t, e)
    }
    var lu = null,
      Na = null,
      wr = !1,
      kc = !1,
      Mf = !1,
      hn = 0;

    function zl(t) {
      t !== Na && t.next === null && (Na === null ? lu = Na = t : Na = Na.next = t), kc = !0, wr || (wr = !0, hS())
    }

    function Ci(t, e) {
      if (!Mf && kc) {
        Mf = !0;
        do
          for (var l = !1, n = lu; n !== null;) {
            if (!e)
              if (t !== 0) {
                var a = n.pendingLanes;
                if (a === 0) var u = 0;
                else {
                  var i = n.suspendedLanes,
                    c = n.pingedLanes;
                  u = (1 << 31 - Ue(42 | t) + 1) - 1, u &= a & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                }
                u !== 0 && (l = !0, U0(n, u))
              } else u = K, u = eo(n, n === it ? u : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), (u & 3) === 0 || yi(n, u) || (l = !0, U0(n, u));
            n = n.next
          }
        while (l);
        Mf = !1
      }
    }

    function vS() {
      Dy()
    }

    function Dy() {
      kc = wr = !1;
      var t = 0;
      hn !== 0 && _S() && (t = hn);
      for (var e = De(), l = null, n = lu; n !== null;) {
        var a = n.next,
          u = xy(n, e);
        u === 0 ? (n.next = null, l === null ? lu = a : l.next = a, a === null && (Na = l)) : (l = n, (t !== 0 || (u & 3) !== 0) && (kc = !0)), n = a
      }
      pt !== 0 && pt !== 5 || Ci(t, !1), hn !== 0 && (hn = 0)
    }

    function xy(t, e) {
      for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u;) {
        var i = 31 - Ue(u),
          c = 1 << i,
          o = a[i];
        o === -1 ? ((c & l) === 0 || (c & n) !== 0) && (a[i] = xb(c, e)) : o <= e && (t.expiredLanes |= c), u &= ~c
      }
      if (e = it, l = K, l = eo(t, t === e ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n = t.callbackNode, l === 0 || t === e && (tt === 2 || tt === 9) || t.cancelPendingCommit !== null) return n !== null && n !== null && of(n), t.callbackNode = null, t.callbackPriority = 0;
      if ((l & 3) === 0 || yi(t, l)) {
        if (e = l & -l, e === t.callbackPriority) return e;
        switch (n !== null && of(n), kr(l)) {
          case 2:
          case 8:
            l = gv;
            break;
          case 32:
            l = Rc;
            break;
          case 268435456:
            l = bv;
            break;
          default:
            l = Rc
        }
        return n = Uy.bind(null, t), l = $r(l, n), t.callbackPriority = e, t.callbackNode = l, e
      }
      return n !== null && n !== null && of(n), t.callbackPriority = 2, t.callbackNode = null, 2
    }

    function Uy(t, e) {
      if (pt !== 0 && pt !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
      var l = t.callbackNode;
      if (po() && t.callbackNode !== l) return null;
      var n = K;
      return n = eo(t, t === it ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), n === 0 ? null : (Ty(t, n, e), xy(t, De()), t.callbackNode != null && t.callbackNode === l ? Uy.bind(null, t) : null)
    }

    function U0(t, e) {
      if (po()) return null;
      Ty(t, e, !0)
    }

    function hS() {
      NS(function() {
        (k & 6) !== 0 ? $r(yv, vS) : Dy()
      })
    }

    function Bs() {
      if (hn === 0) {
        var t = la;
        t === 0 && (t = Li, Li <<= 1, (Li & 261888) === 0 && (Li = 256)), hn = t
      }
      return hn
    }

    function H0(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : oc(t)
    }

    function yS(t, e, l, n, a) {
      if (e === "submit" && l && l.stateNode === a) {
        var u = H0((a[Ae] || null).action),
          i = n.submitter;
        i && (e = (e = i[Ae] || null) ? H0(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
        var c = new no("action", "action", null, n, a);
        t.push({
          event: c,
          listeners: [{
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (hn !== 0) {
                  var o = new FormData(a, i);
                  sr(l, {
                    pending: !0,
                    data: o,
                    method: a.method,
                    action: u
                  }, null, o)
                }
              } else typeof u == "function" && (c.preventDefault(), o = new FormData(a, i), sr(l, {
                pending: !0,
                data: o,
                method: a.method,
                action: u
              }, u, o))
            },
            currentTarget: a
          }]
        })
      }
    }
    for (lc = 0; lc < tr.length; lc++) nc = tr[lc], w0 = nc.toLowerCase(), B0 = nc[0].toUpperCase() + nc.slice(1), rl(w0, "on" + B0);
    var nc, w0, B0, lc;
    rl(Zv, "onAnimationEnd");
    rl(Kv, "onAnimationIteration");
    rl(Jv, "onAnimationStart");
    rl("dblclick", "onDoubleClick");
    rl("focusin", "onFocus");
    rl("focusout", "onBlur");
    rl(Op, "onTransitionRun");
    rl(zp, "onTransitionStart");
    rl(Rp, "onTransitionCancel");
    rl(Iv, "onTransitionEnd");
    Fa("onMouseEnter", ["mouseout", "mouseover"]);
    Fa("onMouseLeave", ["mouseout", "mouseover"]);
    Fa("onPointerEnter", ["pointerout", "pointerover"]);
    Fa("onPointerLeave", ["pointerout", "pointerover"]);
    oa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    oa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    oa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    oa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    oa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    oa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var ci = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
      gS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci));

    function Hy(t, e) {
      e = (e & 4) !== 0;
      for (var l = 0; l < t.length; l++) {
        var n = t[l],
          a = n.event;
        n = n.listeners;
        t: {
          var u = void 0;
          if (e)
            for (var i = n.length - 1; 0 <= i; i--) {
              var c = n[i],
                o = c.instance,
                r = c.currentTarget;
              if (c = c.listener, o !== u && a.isPropagationStopped()) break t;
              u = c, a.currentTarget = r;
              try {
                u(a)
              } catch (d) {
                Dc(d)
              }
              a.currentTarget = null, u = o
            } else
              for (i = 0; i < n.length; i++) {
                if (c = n[i], o = c.instance, r = c.currentTarget, c = c.listener, o !== u && a.isPropagationStopped()) break t;
                u = c, a.currentTarget = r;
                try {
                  u(a)
                } catch (d) {
                  Dc(d)
                }
                a.currentTarget = null, u = o
              }
        }
      }
    }

    function j(t, e) {
      var l = e[Mm];
      l === void 0 && (l = e[Mm] = new Set);
      var n = t + "__bubble";
      l.has(n) || (wy(e, t, 2, !1), l.add(n))
    }

    function Df(t, e, l) {
      var n = 0;
      e && (n |= 4), wy(l, t, n, e)
    }
    var ac = "_reactListening" + Math.random().toString(36).slice(2);

    function Gs(t) {
      if (!t[ac]) {
        t[ac] = !0, Nv.forEach(function(l) {
          l !== "selectionchange" && (gS.has(l) || Df(l, !1, t), Df(l, !0, t))
        });
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[ac] || (e[ac] = !0, Df("selectionchange", !1, e))
      }
    }

    function wy(t, e, l, n) {
      switch (ug(e)) {
        case 2:
          var a = fE;
          break;
        case 8:
          a = rE;
          break;
        default:
          a = Qs
      }
      l = a.bind(null, e, l, t), a = void 0, !Ff || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
        capture: !0,
        passive: a
      }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
        passive: a
      }) : t.addEventListener(e, l, !1)
    }

    function xf(t, e, l, n, a) {
      var u = n;
      if ((e & 1) === 0 && (e & 2) === 0 && n !== null) t: for (;;) {
        if (n === null) return;
        var i = n.tag;
        if (i === 3 || i === 4) {
          var c = n.stateNode.containerInfo;
          if (c === a) break;
          if (i === 4)
            for (i = n.return; i !== null;) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === a) return;
              i = i.return
            }
          for (; c !== null;) {
            if (i = Kn(c), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              n = u = i;
              continue t
            }
            c = c.parentNode
          }
        }
        n = n.return
      }
      Hv(function() {
        var r = u,
          d = Pr(l),
          h = [];
        t: {
          var s = $v.get(t);
          if (s !== void 0) {
            var v = no,
              S = t;
            switch (t) {
              case "keypress":
                if (rc(l) === 0) break t;
              case "keydown":
              case "keyup":
                v = np;
                break;
              case "focusin":
                S = "focus", v = vf;
                break;
              case "focusout":
                S = "blur", v = vf;
                break;
              case "beforeblur":
              case "afterblur":
                v = vf;
                break;
              case "click":
                if (l.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                v = qm;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                v = Zb;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                v = op;
                break;
              case Zv:
              case Kv:
              case Jv:
                v = Ib;
                break;
              case Iv:
                v = rp;
                break;
              case "scroll":
              case "scrollend":
                v = Xb;
                break;
              case "wheel":
                v = dp;
                break;
              case "copy":
              case "cut":
              case "paste":
                v = Fb;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                v = Vm;
                break;
              case "submit":
                v = ip;
                break;
              case "toggle":
              case "beforetoggle":
                v = vp
            }
            var T = (e & 4) !== 0,
              A = !T && (t === "scroll" || t === "scrollend"),
              m = T ? s !== null ? s + "Capture" : null : s;
            T = [];
            for (var f = r, y; f !== null;) {
              var p = f;
              if (y = p.stateNode, p = p.tag, p !== 5 && p !== 26 && p !== 27 || y === null || m === null || (p = Pu(f, m), p != null && T.push(oi(f, p, y))), A) break;
              f = f.return
            }
            0 < T.length && (s = new v(s, S, null, l, d), h.push({
              event: s,
              listeners: T
            }))
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (v = t === "mouseover" || t === "pointerover", s = t === "mouseout" || t === "pointerout", v && l !== $f && (S = l.relatedTarget || l.fromElement) && (Kn(S) || S[ou])) break t;
            (s || v) && (S = d.window === d ? d : (v = d.ownerDocument) ? v.defaultView || v.parentWindow : window, s ? (v = l.relatedTarget || l.toElement, s = r, v = v ? Kn(v) : null, v !== null && (A = vi(v), T = v.tag, v !== A || T !== 5 && T !== 27 && T !== 6) && (v = null)) : (s = null, v = r), s !== v && (T = qm, p = "onMouseLeave", m = "onMouseEnter", f = "mouse", (t === "pointerout" || t === "pointerover") && (T = Vm, p = "onPointerLeave", m = "onPointerEnter", f = "pointer"), A = s == null ? S : Bu(s), y = v == null ? S : Bu(v), S = new T(p, f + "leave", s, l, d), S.target = A, S.relatedTarget = y, p = null, Kn(d) === r && (T = new T(m, f + "enter", v, l, d), T.target = y, T.relatedTarget = A, p = T), A = p, T = s && v ? Gf(s, v, bS) : null, s !== null && G0(h, S, s, T, !1), v !== null && A !== null && G0(h, A, v, T, !0)))
          }
          t: {
            if (s = r ? Bu(r) : window, v = s.nodeName && s.nodeName.toLowerCase(), v === "select" || v === "input" && s.type === "file") var N = Qm;
            else if (Xm(s))
              if (Vv) N = _p;
              else {
                N = Tp;
                var R = Ep
              }
            else v = s.nodeName,
            !v || v.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Wr(r.elementType) && (N = Qm) : N = Cp;
            if (N && (N = N(t, r))) {
              Yv(h, N, l, d);
              break t
            }
            R && R(t, s, r)
          }
          switch (R = r ? Bu(r) : window, t) {
            case "focusin":
              (Xm(R) || R.contentEditable === "true") && (xa = R, Wf = r, Lu = null);
              break;
            case "focusout":
              Lu = Wf = xa = null;
              break;
            case "mousedown":
              Pf = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              Pf = !1, Im(h, l, d);
              break;
            case "selectionchange":
              if (Np) break;
            case "keydown":
            case "keyup":
              Im(h, l, d)
          }
          var O;
          if (ls) t: {
            switch (t) {
              case "compositionstart":
                var M = "onCompositionStart";
                break t;
              case "compositionend":
                M = "onCompositionEnd";
                break t;
              case "compositionupdate":
                M = "onCompositionUpdate";
                break t
            }
            M = void 0
          }
          else Da ? Gv(t, l) && (M = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (M = "onCompositionStart");M && (Bv && l.locale !== "ko" && (Da || M !== "onCompositionStart" ? M === "onCompositionEnd" && Da && (O = wv()) : (sn = d, ts = "value" in sn ? sn.value : sn.textContent, Da = !0)), R = Wc(r, M), 0 < R.length && (M = new Ym(M, t, null, l, d), h.push({
            event: M,
            listeners: R
          }), O ? M.data = O : (O = qv(l), O !== null && (M.data = O)))),
          (O = yp ? gp(t, l) : bp(t, l)) && (M = Wc(r, "onBeforeInput"), 0 < M.length && (R = new Ym("onBeforeInput", "beforeinput", null, l, d), h.push({
            event: R,
            listeners: M
          }), R.data = O)),
          yS(h, t, r, l, d)
        }
        Hy(h, e)
      })
    }

    function oi(t, e, l) {
      return {
        instance: t,
        listener: e,
        currentTarget: l
      }
    }

    function Wc(t, e) {
      for (var l = e + "Capture", n = []; t !== null;) {
        var a = t,
          u = a.stateNode;
        if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || u === null || (a = Pu(t, l), a != null && n.unshift(oi(t, a, u)), a = Pu(t, e), a != null && n.push(oi(t, a, u))), t.tag === 3) return n;
        t = t.return
      }
      return []
    }

    function bS(t) {
      if (t === null) return null;
      do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
      return t || null
    }

    function G0(t, e, l, n, a) {
      for (var u = e._reactName, i = []; l !== null && l !== n;) {
        var c = l,
          o = c.alternate,
          r = c.stateNode;
        if (c = c.tag, o !== null && o === n) break;
        c !== 5 && c !== 26 && c !== 27 || r === null || (o = r, a ? (r = Pu(l, u), r != null && i.unshift(oi(l, r, o))) : a || (r = Pu(l, u), r != null && i.push(oi(l, r, o)))), l = l.return
      }
      i.length !== 0 && t.push({
        event: e,
        listeners: i
      })
    }
    var pS = /\r\n?/g,
      SS = /\u0000|\uFFFD/g;

    function q0(t) {
      return (typeof t == "string" ? t : "" + t).replace(pS, `
`).replace(SS, "")
    }

    function By(t, e) {
      return e = q0(e), q0(t) === e
    }

    function et(t, e, l, n, a, u) {
      switch (l) {
        case "children":
          if (typeof n == "string") e === "body" || e === "textarea" && n === "" || ka(t, n);
          else if (typeof n == "number" || typeof n == "bigint") e !== "body" && ka(t, "" + n);
          else return;
          break;
        case "className":
          Qi(t, "class", n);
          break;
        case "tabIndex":
          Qi(t, "tabindex", n);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Qi(t, l, n);
          break;
        case "style":
          Uv(t, n, u);
          return;
        case "data":
          if (e !== "object") {
            Qi(t, "data", n);
            break
          }
        case "src":
        case "href":
          if (n === "" && (e !== "a" || l !== "href")) {
            t.removeAttribute(l);
            break
          }
          if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
            t.removeAttribute(l);
            break
          }
          n = oc(n), t.setAttribute(l, n);
          break;
        case "action":
        case "formAction":
          if (typeof n == "function") {
            t.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break
          } else typeof u == "function" && (l === "formAction" ? (e !== "input" && et(t, e, "name", a.name, a, null), et(t, e, "formEncType", a.formEncType, a, null), et(t, e, "formMethod", a.formMethod, a, null), et(t, e, "formTarget", a.formTarget, a, null)) : (et(t, e, "encType", a.encType, a, null), et(t, e, "method", a.method, a, null), et(t, e, "target", a.target, a, null)));
          if (n == null || typeof n == "symbol" || typeof n == "boolean") {
            t.removeAttribute(l);
            break
          }
          n = oc(n), t.setAttribute(l, n);
          break;
        case "onClick":
          n != null && (t.onclick = El);
          return;
        case "onScroll":
          n != null && j("scroll", t);
          return;
        case "onScrollEnd":
          n != null && j("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (n != null) {
            if (typeof n != "object" || !("__html" in n)) throw Error(C(61));
            if (l = n.__html, l != null) {
              if (a.children != null) throw Error(C(60));
              u?.__html !== l && (t.innerHTML = l)
            }
          }
          break;
        case "multiple":
          t.multiple = n && typeof n != "function" && typeof n != "symbol";
          break;
        case "muted":
          t.muted = n && typeof n != "function" && typeof n != "symbol";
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
          if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
            t.removeAttribute("xlink:href");
            break
          }
          l = oc(n), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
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
          n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
          break;
        case "capture":
        case "download":
          n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
          break;
        case "rowSpan":
        case "start":
          n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
          break;
        case "popover":
          j("beforetoggle", t), j("toggle", t), cc(t, "popover", n);
          break;
        case "xlinkActuate":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
          break;
        case "xlinkArcrole":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
          break;
        case "xlinkRole":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
          break;
        case "xlinkShow":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
          break;
        case "xlinkTitle":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
          break;
        case "xlinkType":
          Hl(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
          break;
        case "xmlBase":
          Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
          break;
        case "xmlLang":
          Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
          break;
        case "xmlSpace":
          Hl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
          break;
        case "is":
          cc(t, "is", n);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") l = Lb.get(l) || l, cc(t, l, n);
          else return
      }
      $ = !0
    }

    function Br(t, e, l, n, a, u) {
      switch (l) {
        case "style":
          Uv(t, n, u);
          return;
        case "dangerouslySetInnerHTML":
          if (n != null) {
            if (typeof n != "object" || !("__html" in n)) throw Error(C(61));
            if (l = n.__html, l != null) {
              if (a.children != null) throw Error(C(60));
              u?.__html !== l && (t.innerHTML = l)
            }
          }
          break;
        case "children":
          if (typeof n == "string") ka(t, n);
          else if (typeof n == "number" || typeof n == "bigint") ka(t, "" + n);
          else return;
          break;
        case "onScroll":
          n != null && j("scroll", t);
          return;
        case "onScrollEnd":
          n != null && j("scrollend", t);
          return;
        case "onClick":
          n != null && (t.onclick = El);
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
          if (!Ov.hasOwnProperty(l)) t: {
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), u = l.slice(2, a ? l.length - 7 : void 0), e = t[Ae] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, n, a);
              break t
            }
            $ = !0,
            l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : cc(t, l, n)
          }
          return
      }
      $ = !0
    }

    function Wt(t, e, l) {
      switch (e) {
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
          j("error", t), j("load", t);
          var n = !1,
            a = !1,
            u;
          for (u in l)
            if (l.hasOwnProperty(u)) {
              var i = l[u];
              if (i != null) switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(C(137, e));
                default:
                  et(t, e, u, i, l, null)
              }
            } a && et(t, e, "srcSet", l.srcSet, l, null), n && et(t, e, "src", l.src, l, null);
          return;
        case "input":
          j("invalid", t);
          var c = u = i = a = null,
            o = null,
            r = null;
          for (n in l)
            if (l.hasOwnProperty(n)) {
              var d = l[n];
              if (d != null) switch (n) {
                case "name":
                  a = d;
                  break;
                case "type":
                  i = d;
                  break;
                case "checked":
                  o = d;
                  break;
                case "defaultChecked":
                  r = d;
                  break;
                case "value":
                  u = d;
                  break;
                case "defaultValue":
                  c = d;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (d != null) throw Error(C(137, e));
                  break;
                default:
                  et(t, e, n, d, l, null)
              }
            } Mv(t, u, c, o, r, i, a, !1);
          return;
        case "select":
          j("invalid", t), n = i = u = null;
          for (a in l)
            if (l.hasOwnProperty(a) && (c = l[a], c != null)) switch (a) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                n = c;
              default:
                et(t, e, a, c, l, null)
            }
          e = u, l = i, t.multiple = !!n, e != null ? Va(t, !!n, e, !1) : l != null && Va(t, !!n, l, !0);
          return;
        case "textarea":
          j("invalid", t), u = a = n = null;
          for (i in l)
            if (l.hasOwnProperty(i) && (c = l[i], c != null)) switch (i) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                a = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(C(91));
                break;
              default:
                et(t, e, i, c, l, null)
            }
          xv(t, n, a, u);
          return;
        case "option":
          for (o in l) l.hasOwnProperty(o) && (n = l[o], n != null) && (o === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : et(t, e, o, n, l, null));
          return;
        case "dialog":
          j("beforetoggle", t), j("toggle", t), j("cancel", t), j("close", t);
          break;
        case "iframe":
        case "object":
          j("load", t);
          break;
        case "video":
        case "audio":
          for (n = 0; n < ci.length; n++) j(ci[n], t);
          break;
        case "image":
          j("error", t), j("load", t);
          break;
        case "details":
          j("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          j("error", t), j("load", t);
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
          for (r in l)
            if (l.hasOwnProperty(r) && (n = l[r], n != null)) switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(C(137, e));
              default:
                et(t, e, r, n, l, null)
            }
          return;
        default:
          if (Wr(e)) {
            for (d in l) l.hasOwnProperty(d) && (n = l[d], n !== void 0 && Br(t, e, d, n, l, void 0));
            return
          }
      }
      for (c in l) l.hasOwnProperty(c) && (n = l[c], n != null && et(t, e, c, n, l, null))
    }
    var ES = {};

    function TS(t, e, l, n) {
      switch (e) {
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
          var a = null,
            u = null,
            i = null,
            c = null,
            o = null,
            r = null,
            d = null;
          for (v in l) {
            var h = l[v];
            if (l.hasOwnProperty(v) && h != null) switch (v) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = h;
              default:
                n.hasOwnProperty(v) || et(t, e, v, null, n, h)
            }
          }
          for (var s in n) {
            var v = n[s];
            if (h = l[s], n.hasOwnProperty(s) && (v != null || h != null)) switch (s) {
              case "type":
                v !== h && ($ = !0), u = v;
                break;
              case "name":
                v !== h && ($ = !0), a = v;
                break;
              case "checked":
                v !== h && ($ = !0), r = v;
                break;
              case "defaultChecked":
                v !== h && ($ = !0), d = v;
                break;
              case "value":
                v !== h && ($ = !0), i = v;
                break;
              case "defaultValue":
                v !== h && ($ = !0), c = v;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(C(137, e));
                break;
              default:
                v !== h && et(t, e, s, v, n, h)
            }
          }
          If(t, i, c, o, r, d, u, a);
          return;
        case "select":
          v = i = c = s = null;
          for (u in l)
            if (o = l[u], l.hasOwnProperty(u) && o != null) switch (u) {
              case "value":
                break;
              case "multiple":
                v = o;
              default:
                n.hasOwnProperty(u) || et(t, e, u, null, n, o)
            }
          for (a in n)
            if (u = n[a], o = l[a], n.hasOwnProperty(a) && (u != null || o != null)) switch (a) {
              case "value":
                u !== o && ($ = !0), s = u;
                break;
              case "defaultValue":
                u !== o && ($ = !0), c = u;
                break;
              case "multiple":
                u !== o && ($ = !0), i = u;
              default:
                u !== o && et(t, e, a, u, n, o)
            }
          e = c, l = i, n = v, s != null ? Va(t, !!l, s, !1) : !!n != !!l && (e != null ? Va(t, !!l, e, !0) : Va(t, !!l, l ? [] : "", !1));
          return;
        case "textarea":
          v = s = null;
          for (c in l)
            if (a = l[c], l.hasOwnProperty(c) && a != null && !n.hasOwnProperty(c)) switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                et(t, e, c, null, n, a)
            }
          for (i in n)
            if (a = n[i], u = l[i], n.hasOwnProperty(i) && (a != null || u != null)) switch (i) {
              case "value":
                a !== u && ($ = !0), s = a;
                break;
              case "defaultValue":
                a !== u && ($ = !0), v = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(C(91));
                break;
              default:
                a !== u && et(t, e, i, a, n, u)
            }
          Dv(t, s, v);
          return;
        case "option":
          for (var S in l) s = l[S], l.hasOwnProperty(S) && s != null && !n.hasOwnProperty(S) && (S === "selected" ? t.selected = !1 : et(t, e, S, null, n, s));
          for (o in n) s = n[o], v = l[o], n.hasOwnProperty(o) && s !== v && (s != null || v != null) && (o === "selected" ? (s !== v && ($ = !0), t.selected = s && typeof s != "function" && typeof s != "symbol") : et(t, e, o, s, n, v));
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
          for (var T in l) s = l[T], l.hasOwnProperty(T) && s != null && !n.hasOwnProperty(T) && et(t, e, T, null, n, s);
          for (r in n)
            if (s = n[r], v = l[r], n.hasOwnProperty(r) && s !== v && (s != null || v != null)) switch (r) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(C(137, e));
                break;
              default:
                et(t, e, r, s, n, v)
            }
          return;
        default:
          if (Wr(e)) {
            for (var A in l) s = l[A], l.hasOwnProperty(A) && s !== void 0 && !n.hasOwnProperty(A) && Br(t, e, A, void 0, n, s);
            for (d in n) s = n[d], v = l[d], !n.hasOwnProperty(d) || s === v || s === void 0 && v === void 0 || Br(t, e, d, s, n, v);
            return
          }
      }
      for (var m in l) s = l[m], l.hasOwnProperty(m) && s != null && !n.hasOwnProperty(m) && et(t, e, m, null, n, s);
      for (h in n) s = n[h], v = l[h], !n.hasOwnProperty(h) || s === v || s == null && v == null || et(t, e, h, s, n, v)
    }

    function Y0(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1
      }
    }

    function CS() {
      if (typeof performance.getEntriesByType == "function") {
        for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
          var a = l[n],
            u = a.transferSize,
            i = a.initiatorType,
            c = a.duration;
          if (u && c && Y0(i)) {
            for (i = 0, c = a.responseEnd, n += 1; n < l.length; n++) {
              var o = l[n],
                r = o.startTime;
              if (r > c) break;
              var d = o.transferSize,
                h = o.initiatorType;
              d && Y0(h) && (o = o.responseEnd, i += d * (o < c ? 1 : (c - r) / (o - r)))
            }
            if (--n, e += 8 * (u + i) / (a.duration / 1e3), t++, 10 < t) break
          }
        }
        if (0 < t) return e / t / 1e6
      }
      return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5
    }
    var Gr = null,
      qr = null;

    function fi(t) {
      return t.nodeType === 9 ? t : t.ownerDocument
    }

    function V0(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0
      }
    }

    function Gy(t, e) {
      if (t === 0) switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0
      }
      return t === 1 && e === "foreignObject" ? 0 : t
    }

    function qy(t, e, l, n) {
      return l = fi(l).createElement(t), l[It] = n, l[Ae] = e, Wt(l, t, e), Xt(l), l
    }

    function Yr(t, e) {
      return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Uf = null;

    function _S() {
      var t = window.event;
      return t && t.type === "popstate" ? t === Uf ? !1 : (Uf = t, !0) : (Uf = null, !1)
    }
    var qs = typeof setTimeout == "function" ? setTimeout : void 0,
      AS = typeof clearTimeout == "function" ? clearTimeout : void 0,
      L0 = typeof Promise == "function" ? Promise : void 0,
      j0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qs,
      NS = typeof queueMicrotask == "function" ? queueMicrotask : typeof L0 < "u" ? function(t) {
        return L0.resolve(null).then(t).catch(OS)
      } : qs;

    function OS(t) {
      setTimeout(function() {
        throw t
      })
    }

    function xn(t) {
      return t === "head"
    }

    function X0(t, e) {
      var l = e,
        n = 0;
      do {
        var a = l.nextSibling;
        if (t.removeChild(l), a && a.nodeType === 8)
          if (l = a.data, l === "/$" || l === "/&") {
            if (n === 0) {
              t.removeChild(a), cu(e);
              return
            }
            n--
          } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&") n++;
        else if (l === "html") wf(t.ownerDocument.documentElement);
        else if (l === "head") {
          l = t.ownerDocument.head, wf(l);
          for (var u = l.firstChild; u;) {
            var i = u.nextSibling,
              c = u.nodeName;
            u[bi] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i
          }
        } else l === "body" && wf(t.ownerDocument.body);
        l = a
      } while (l);
      cu(e)
    }

    function Q0(t, e) {
      var l = t;
      t = 0;
      do {
        var n = l.nextSibling;
        if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
          if (l = n.data, l === "/$") {
            if (t === 0) break;
            t--
          } else l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
        l = n
      } while (l)
    }

    function Yy(t, e, l) {
      if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
        if (e = t.getClientRects(), e.length === 1) var n = 1;
        else
          for (var a = n = 0; a < e.length; a++) {
            var u = e[a];
            0 < u.width && 0 < u.height && n++
          }
        n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom)
      }
    }

    function Vy(t, e) {
      t = t.style, e = e.style;
      var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
      t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)))
    }

    function Ly(t, e, l) {
      return l = l.ownerDocument.defaultView, {
        rect: t,
        abs: e.position === "absolute" || e.position === "fixed",
        clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
        view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
      }
    }

    function Vr(t) {
      var e = t.getBoundingClientRect(),
        l = getComputedStyle(t);
      return Ly(e, l, t)
    }

    function zS(t) {
      var e = t.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var l = getComputedStyle(t);
      return Ly(e, l, t)
    }

    function RS(t) {
      return t.documentElement.clientHeight
    }

    function MS(t) {
      this.addEventListener("load", t), this.addEventListener("error", t)
    }

    function DS(t, e, l, n, a, u, i, c, o) {
      var r = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var d = r.startViewTransition({
          update: function() {
            var s = r.defaultView,
              v = s.navigation && s.navigation.transition,
              S = r.fonts.status;
            n();
            var T = [];
            if (S === "loaded" && (RS(r), r.fonts.status === "loading" && T.push(r.fonts.ready)), S = T.length, t !== null)
              for (var A = t.suspenseyImages, m = 0, f = 0; f < A.length; f++) {
                var y = A[f];
                if (!y.complete) {
                  var p = y.getBoundingClientRect();
                  if (0 < p.bottom && 0 < p.right && p.top < s.innerHeight && p.left < s.innerWidth) {
                    if (m += Py(y), m > Cc) {
                      T.length = S;
                      break
                    }
                    y = new Promise(MS.bind(y)), T.push(y)
                  }
                }
              }
            if (0 < T.length) return s = Promise.race([Promise.all(T), new Promise(function(N) {
              return setTimeout(N, 500)
            })]).then(a, a), (v ? Promise.allSettled([v.finished, s]) : s).then(u, u);
            if (a(), v) return v.finished.then(u, u);
            u()
          },
          types: l
        });
        r.__reactViewTransition = d;
        var h = [];
        return d.ready.then(function() {
          for (var s = r.documentElement.getAnimations({
              subtree: !0
            }), v = 0; v < s.length; v++) {
            var S = s[v],
              T = S.effect,
              A = T.pseudoElement;
            if (A != null && A.startsWith("::view-transition")) {
              h.push(S), S = T.getKeyframes();
              for (var m = A = void 0, f = !0, y = 0; y < S.length; y++) {
                var p = S[y],
                  N = p.width;
                if (A === void 0) A = N;
                else if (A !== N) {
                  f = !1;
                  break
                }
                if (N = p.height, m === void 0) m = N;
                else if (m !== N) {
                  f = !1;
                  break
                }
                delete p.width, delete p.height, p.transform === "none" && delete p.transform
              }
              f && A !== void 0 && m !== void 0 && (T.setKeyframes(S), f = getComputedStyle(T.target, T.pseudoElement), f.width !== A || f.height !== m) && (f = S[0], f.width = A, f.height = m, f = S[S.length - 1], f.width = A, f.height = m, T.setKeyframes(S))
            }
          }
          i()
        }, function(s) {
          r.__reactViewTransition === d && (r.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && o(s)
          } finally {
            n(), a(), i()
          }
        }), d.finished.finally(function() {
          for (var s = 0; s < h.length; s++) h[s].cancel();
          r.__reactViewTransition === d && (r.__reactViewTransition = null), c()
        }), d
      } catch {
        return n(), a(), i(), null
      }
    }

    function Jn(t, e) {
      this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")"
    }
    Jn.prototype.animate = function(t, e) {
      return e = typeof e == "number" ? {
        duration: e
      } : ct({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e)
    };
    Jn.prototype.getAnimations = function() {
      for (var t = this._scope, e = this._selector, l = t.getAnimations({
          subtree: !0
        }), n = [], a = 0; a < l.length; a++) {
        var u = l[a].effect;
        u !== null && u.target === t && u.pseudoElement === e && n.push(l[a])
      }
      return n
    };
    Jn.prototype.getComputedStyle = function() {
      return getComputedStyle(this._scope, this._selector)
    };

    function jy(t) {
      return {
        name: t,
        group: new Jn("group", t),
        imagePair: new Jn("image-pair", t),
        old: new Jn("old", t),
        new: new Jn("new", t)
      }
    }

    function Be(t) {
      this._fragmentFiber = t, this._observers = this._eventListeners = null
    }
    Be.prototype.addEventListener = function(t, e, l) {
      var n = null,
        a = null;
      if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
        this._eventListeners === null && (this._eventListeners = []);
        var u = this._eventListeners;
        if (Xy(u, t, e, l) === -1) {
          var i = this,
            c = e;
          l != null && typeof l != "boolean" && l.once === !0 && (c = function(o) {
            i.removeEventListener(t, e, l), typeof e == "function" ? e.call(this, o) : e.handleEvent(o)
          }), n !== null && (a = i.removeEventListener.bind(i, t, e, l), n.addEventListener("abort", a, {
            once: !0
          }), a = n.removeEventListener.bind(n, "abort", a)), n = nu(l), u.push({
            type: t,
            listener: e,
            optionsOrUseCapture: l,
            attachedListener: c,
            cleanup: a
          }), _e(this._fragmentFiber.child, !1, xS, t, c, n)
        }
        this._eventListeners = u
      }
    };

    function xS(t, e, l, n) {
      return Mt(t).addEventListener(e, l, n), !1
    }
    Be.prototype.removeEventListener = function(t, e, l) {
      var n = this._eventListeners;
      if (n !== null && (e = Xy(n, t, e, l), e !== -1)) {
        var a = n[e];
        l = a.attachedListener;
        var u = a.cleanup;
        a = nu(a.optionsOrUseCapture), _e(this._fragmentFiber.child, !1, US, t, l, a), n.splice(e, 1), u !== null && u()
      }
    };

    function US(t, e, l, n) {
      return Mt(t).removeEventListener(e, l, n), !1
    }

    function nu(t) {
      return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? {
        capture: t.capture,
        passive: t.passive
      } : t
    }

    function Z0(t) {
      return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0")
    }

    function Xy(t, e, l, n) {
      if (t.length === 0) return -1;
      n = Z0(n);
      for (var a = 0; a < t.length; a++) {
        var u = t[a];
        if (u.type === e && u.listener === l && Z0(u.optionsOrUseCapture) === n) return a
      }
      return -1
    }
    Be.prototype.dispatchEvent = function(t) {
      var e = ca(this._fragmentFiber);
      if (e === null) return !0;
      e = Mt(e);
      var l = this._eventListeners;
      if (l !== null && 0 < l.length || !t.bubbles) {
        var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (l)
          for (var a = 0; a < l.length; a++) {
            var u = l[a];
            n.addEventListener(u.type, u.attachedListener, nu(u.optionsOrUseCapture))
          }
        if (e.appendChild(n), t = n.dispatchEvent(t), l)
          for (a = 0; a < l.length; a++) u = l[a], n.removeEventListener(u.type, u.attachedListener, nu(u.optionsOrUseCapture));
        return e.removeChild(n), t
      }
      return e.dispatchEvent(t)
    };
    Be.prototype.focus = function(t) {
      _e(this._fragmentFiber.child, !0, Qy, t, void 0, void 0)
    };

    function Qy(t, e) {
      return t.tag === 6 ? !1 : (t = Mt(t), ZS(t, e))
    }
    Be.prototype.focusLast = function(t) {
      var e = [];
      _e(this._fragmentFiber.child, !0, Ys, e, void 0, void 0);
      for (var l = e.length - 1; 0 <= l && !Qy(e[l], t); l--);
    };

    function Ys(t, e) {
      return e.push(t), !1
    }
    Be.prototype.blur = function() {
      var t = ca(this._fragmentFiber);
      t !== null && (t = Mt(t), t = fi(t).activeElement, t !== null && _e(this._fragmentFiber.child, !1, HS, t, void 0, void 0))
    };

    function HS(t, e) {
      return t.tag === 6 ? !1 : (t = Mt(t), t === e || t.contains(e) ? (e.blur(), !0) : !1)
    }
    Be.prototype.observeUsing = function(t) {
      this._observers === null && (this._observers = new Set), this._observers.add(t), _e(this._fragmentFiber.child, !1, wS, t, void 0, void 0)
    };

    function wS(t, e) {
      return t.tag === 6 || (t = Mt(t), e.observe(t)), !1
    }
    Be.prototype.unobserveUsing = function(t) {
      var e = this._observers;
      if (e !== null && e.has(t)) {
        e.delete(t), _e(this._fragmentFiber.child, !1, BS, t, void 0, void 0);
        for (var l = e = 0; l < ol.length; l++) {
          var n = ol[l];
          n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : ol[e++] = n
        }
        ol.length = e
      }
    };

    function BS(t, e) {
      return t.tag === 6 || (t = Mt(t), e.unobserve(t)), !1
    }
    var ol = [],
      Hf = !1;

    function GS(t, e, l) {
      ol.push({
        fragmentInstance: t,
        observer: e,
        instance: l
      }), Hf || (Hf = !0, KS(function() {
        Hf = !1;
        var n = ol;
        ol = [];
        for (var a = 0; a < n.length; a++) {
          var u = n[a];
          u.observer.unobserve(u.instance)
        }
      }))
    }
    Be.prototype.getClientRects = function() {
      var t = [];
      return _e(this._fragmentFiber.child, !1, qS, t, void 0, void 0), t
    };

    function qS(t, e) {
      if (t.tag === 6) {
        t = t.stateNode;
        var l = t.ownerDocument.createRange();
        l.selectNodeContents(t), e.push.apply(e, l.getClientRects())
      } else t = Mt(t), e.push.apply(e, t.getClientRects());
      return !1
    }
    Be.prototype.getRootNode = function(t) {
      var e = ca(this._fragmentFiber);
      return e === null ? this : Mt(e).getRootNode(t)
    };
    Be.prototype.compareDocumentPosition = function(t) {
      var e = ca(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      _e(this._fragmentFiber.child, !1, Ys, l, void 0, void 0);
      var n = Mt(e);
      if (l.length === 0) {
        if (l = n, _m(this._fragmentFiber)) {
          t: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return
            }
            e = null
          }
          e != null && (l = e)
        }
        e = this._fragmentFiber;
        var a = n = l.compareDocumentPosition(t);
        return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = dv(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = Mt(l).compareDocumentPosition(t), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      }
      e = Mt(l[0]), a = Mt(l[l.length - 1]);
      var u = _m(this._fragmentFiber) ? e.parentElement : n;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      n = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
      var i = e.compareDocumentPosition(t),
        c = a.compareDocumentPosition(t),
        o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return c = n && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || u && a === t || o || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !u && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || YS(e, this._fragmentFiber, l[0], l[l.length - 1], t) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    };

    function YS(t, e, l, n, a) {
      var u = Kn(a);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (l = !!u) t: {
          for (; u !== null;) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t
            }
            u = u.return
          }
          l = !1
        }
        return l
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (u === null) return u = a.ownerDocument, a === u || a === u.documentElement || a === u.body;
        t: {
          for (u = e, e = ca(e); u !== null;) {
            if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
              u = !0;
              break t
            }
            u = u.return
          }
          u = !1
        }
        return u
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Gf(l, u, Am), e === null ? e = !1 : (_e(e, !0, hb, u, l), u = Oa, Oa = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === n) && (e = Gf(n, u, Am), e === null ? e = !1 : (_e(e, !0, yb, u, n), u = Oa, Bf = Oa = null, e = u !== null)), e) : !1
    }

    function K0(t, e) {
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(window.scrollX + t.left, e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight)
    }
    Be.prototype.scrollIntoView = function(t) {
      if (typeof t == "object") throw Error(C(566));
      var e = [];
      _e(this._fragmentFiber.child, !1, Ys, e, void 0, void 0);
      var l = t !== !1;
      if (e.length === 0) {
        var n = dv(this._fragmentFiber);
        if (n = l ? n[1] || n[0] || ca(this._fragmentFiber) : n[0] || n[1], n === null) return;
        if (n.tag === 6) {
          t = Mt(n), K0(t, l);
          return
        }
        if (n = Mt(n), n.nodeType !== 9) {
          if (n.nodeType === 11) {
            l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
            return
          }
          n.scrollIntoView(t)
        }
      }
      for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length);) {
        var a = e[n];
        a.tag === 6 ? (a = Mt(a), K0(a, l)) : Mt(a).scrollIntoView(t), n += l ? -1 : 1
      }
    };

    function VS(t, e) {
      return t = Mt(t), Zy(t, e), !1
    }

    function Zy(t, e) {
      t.reactFragments == null && (t.reactFragments = new Set), t.reactFragments.add(e)
    }

    function Ky(t, e) {
      var l = e._eventListeners;
      if (l !== null)
        for (var n = 0; n < l.length; n++) {
          var a = l[n];
          t.addEventListener(a.type, a.attachedListener, nu(a.optionsOrUseCapture))
        }
      t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
        for (var i = 0, c = 0; c < ol.length; c++) {
          var o = ol[c];
          (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (ol[i++] = o)
        }
        ol.length = i, u.observe(t)
      }), Zy(t, e))
    }

    function LS(t, e) {
      var l = e._eventListeners;
      if (l !== null)
        for (var n = 0; n < l.length; n++) {
          var a = l[n];
          t.removeEventListener(a.type, a.attachedListener, nu(a.optionsOrUseCapture))
        }
      t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
        typeof u.rootMargin == "string" ? GS(e, u, t) : u.unobserve(t)
      }), t.reactFragments != null && t.reactFragments.delete(e))
    }

    function Lr(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
        var l = e;
        switch (e = e.nextSibling, l.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Lr(l), lo(l);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (l.rel.toLowerCase() === "stylesheet") continue
        }
        t.removeChild(l)
      }
    }

    function jS(t, e, l, n) {
      for (; t.nodeType === 1;) {
        var a = l;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
        } else if (n) {
          if (!t[bi]) switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence")) break;
              if (u !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title)) break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
              return t;
            default:
              return t
          }
        } else if (e === "input" && t.type === "hidden") {
          var u = a.name == null ? null : "" + a.name;
          if (a.type === "hidden" && t.getAttribute("name") === u) return t
        } else return t;
        if (t = Ie(t.nextSibling), t === null) break
      }
      return null
    }

    function XS(t, e, l) {
      if (e === "") return null;
      for (; t.nodeType !== 3;)
        if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ie(t.nextSibling), t === null)) return null;
      return t
    }

    function Jy(t, e) {
      for (; t.nodeType !== 8;)
        if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ie(t.nextSibling), t === null)) return null;
      return t
    }

    function jr(t) {
      return t.data === "$?" || t.data === "$~"
    }

    function Vs(t) {
      return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }

    function QS(t, e) {
      var l = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || l.readyState !== "loading") e();
      else {
        var n = function() {
          e(), l.removeEventListener("DOMContentLoaded", n)
        };
        l.addEventListener("DOMContentLoaded", n), t._reactRetry = n
      }
    }

    function Ie(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
          if (e === "/$" || e === "/&") return null
        }
      }
      return t
    }
    var Xr = null;

    function J0(t) {
      t = t.nextSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var l = t.data;
          if (l === "/$" || l === "/&") {
            if (e === 0) return Ie(t.nextSibling);
            e--
          } else l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++
        }
        t = t.nextSibling
      }
      return null
    }

    function I0(t) {
      t = t.previousSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var l = t.data;
          if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
            if (e === 0) return t;
            e--
          } else l !== "/$" && l !== "/&" || e++
        }
        t = t.previousSibling
      }
      return null
    }

    function ZS(t, e) {
      function l() {
        n = !0
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var n = !1;
      try {
        t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e)
      } finally {
        t.ownerDocument.removeEventListener("focus", l, !0)
      }
      return n
    }

    function KS(t) {
      j0(function() {
        j0(function(e) {
          return t(e)
        })
      })
    }

    function Iy(t, e, l) {
      switch (e = fi(l), t) {
        case "html":
          if (t = e.documentElement, !t) throw Error(C(452));
          return t;
        case "head":
          if (t = e.head, !t) throw Error(C(453));
          return t;
        case "body":
          if (t = e.body, !t) throw Error(C(454));
          return t;
        default:
          throw Error(C(451))
      }
    }

    function $y(t, e, l) {
      for (var n in l) {
        var a = l[n];
        l.hasOwnProperty(n) && a != null && et(t, e, n, null, ES, a)
      }
      l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === El && (t.onclick = null), lo(t)
    }

    function wf(t) {
      for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
      lo(t)
    }
    var $e = new Map,
      $0 = new Set;

    function ri(t) {
      if (typeof t.getRootNode == "function") {
        var e = t.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e
      }
      return t.nodeType === 9 ? t : t.ownerDocument
    }
    var Il = W.d;
    W.d = {
      f: JS,
      r: IS,
      D: $S,
      C: FS,
      L: kS,
      m: WS,
      X: tE,
      S: PS,
      M: eE
    };

    function JS() {
      var t = Il.f(),
        e = go();
      return t || e
    }

    function IS(t) {
      var e = fu(t);
      e !== null && e.tag === 5 && e.type === "form" ? Uh(e) : Il.r(t)
    }
    var mu = typeof document > "u" ? null : document;

    function Fy(t, e, l) {
      var n = mu;
      if (n && typeof e == "string" && e) {
        var a = Ze(e);
        a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), $0.has(a) || ($0.add(a), t = {
          rel: t,
          crossOrigin: l,
          href: e
        }, n.querySelector(a) === null && (e = n.createElement("link"), Wt(e, "link", t), Xt(e), n.head.appendChild(e)))
      }
    }

    function $S(t) {
      Il.D(t), Fy("dns-prefetch", t, null)
    }

    function FS(t, e) {
      Il.C(t, e), Fy("preconnect", t, e)
    }

    function kS(t, e, l) {
      Il.L(t, e, l);
      var n = mu;
      if (n && t && e) {
        var a = 'link[rel="preload"][as="' + Ze(e) + '"]';
        e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + Ze(l.imageSrcSet) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + Ze(l.imageSizes) + '"]')) : a += '[href="' + Ze(t) + '"]';
        var u = a;
        switch (e) {
          case "style":
            u = au(t);
            break;
          case "script":
            u = vu(t)
        }
        if (!($e.has(u) || (t = ct({
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e
          }, l), $e.set(u, t), n.querySelector(a) !== null || e === "style" && n.querySelector(_i(u)) || e === "script" && n.querySelector(Ai(u))))) {
          var i = n.createElement("link");
          Wt(i, "link", t), e === "style" && (i[Mc] = !0, i.onload = i.onerror = function() {
            Av(i)
          }), Xt(i), n.head.appendChild(i)
        }
      }
    }

    function WS(t, e) {
      Il.m(t, e);
      var l = mu;
      if (l && t) {
        var n = e && typeof e.as == "string" ? e.as : "script",
          a = 'link[rel="modulepreload"][as="' + Ze(n) + '"][href="' + Ze(t) + '"]',
          u = a;
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = vu(t)
        }
        if (!$e.has(u) && (t = ct({
            rel: "modulepreload",
            href: t
          }, e), $e.set(u, t), l.querySelector(a) === null)) {
          switch (n) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (l.querySelector(Ai(u))) return
          }
          n = l.createElement("link"), Wt(n, "link", t), Xt(n), l.head.appendChild(n)
        }
      }
    }

    function PS(t, e, l) {
      Il.S(t, e, l);
      var n = mu;
      if (n && t) {
        var a = Ya(n).hoistableStyles,
          u = au(t);
        e = e || "default";
        var i = a.get(u);
        if (!i) {
          var c = {
            loading: 0,
            preload: null
          };
          if (i = n.querySelector(_i(u))) c.loading = 5;
          else {
            t = ct({
              rel: "stylesheet",
              href: t,
              "data-precedence": e
            }, l), (l = $e.get(u)) && Ls(t, l);
            var o = i = n.createElement("link");
            Xt(o), Wt(o, "link", t), o._p = new Promise(function(r, d) {
              o.onload = r, o.onerror = d
            }), o.addEventListener("load", function() {
              c.loading |= 1
            }), o.addEventListener("error", function() {
              c.loading |= 2
            }), c.loading |= 4, Ec(i, e, n)
          }
          i = {
            type: "stylesheet",
            instance: i,
            count: 1,
            state: c
          }, a.set(u, i)
        }
      }
    }

    function tE(t, e) {
      Il.X(t, e);
      var l = mu;
      if (l && t) {
        var n = Ya(l).hoistableScripts,
          a = vu(t),
          u = n.get(a);
        u || (u = l.querySelector(Ai(a)), u || (t = ct({
          src: t,
          async: !0
        }, e), (e = $e.get(a)) && js(t, e), u = l.createElement("script"), Xt(u), Wt(u, "link", t), l.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, n.set(a, u))
      }
    }

    function eE(t, e) {
      Il.M(t, e);
      var l = mu;
      if (l && t) {
        var n = Ya(l).hoistableScripts,
          a = vu(t),
          u = n.get(a);
        u || (u = l.querySelector(Ai(a)), u || (t = ct({
          src: t,
          async: !0,
          type: "module"
        }, e), (e = $e.get(a)) && js(t, e), u = l.createElement("script"), Xt(u), Wt(u, "link", t), l.head.appendChild(u)), u = {
          type: "script",
          instance: u,
          count: 1,
          state: null
        }, n.set(a, u))
      }
    }

    function F0(t, e, l, n) {
      var a = (a = yn.current) ? ri(a) : null;
      if (!a) throw Error(C(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof l.precedence == "string" && typeof l.href == "string" ? (l = au(l.href), e = Ya(a).hoistableStyles, n = e.get(l), n || (n = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, e.set(l, n)), n) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        case "link":
          if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
            t = au(l.href);
            var u = Ya(a).hoistableStyles,
              i = u.get(t);
            if (i || (a = a.ownerDocument || a, i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: {
                  loading: 0,
                  preload: null
                }
              }, u.set(t, i), (u = a.querySelector(_i(t))) ? u._p || (i.instance = u, i.state.loading = 5) : (u = $e.get(t), u || (u = {
                rel: "preload",
                as: "style",
                href: l.href,
                crossOrigin: l.crossOrigin,
                integrity: l.integrity,
                media: l.media,
                hrefLang: l.hrefLang,
                referrerPolicy: l.referrerPolicy
              }, $e.set(t, u)), lE(a, t, u, i.state))), e && n === null) throw Error(C(528, ""));
            return i
          }
          if (e && n !== null) throw Error(C(529, ""));
          return null;
        case "script":
          return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = vu(l), e = Ya(a).hoistableScripts, n = e.get(l), n || (n = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, e.set(l, n)), n) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(C(444, t))
      }
    }

    function au(t) {
      return 'href="' + Ze(t) + '"'
    }

    function _i(t) {
      return 'link[rel="stylesheet"][' + t + "]"
    }

    function ky(t) {
      return ct({}, t, {
        "data-precedence": t.precedence,
        precedence: null
      })
    }

    function lE(t, e, l, n) {
      if (e = t.querySelector('link[rel="preload"][as="style"][' + e + "]")) {
        if (e[Mc] !== !0) {
          n.loading = 1;
          return
        }
      } else e = t.createElement("link"), e[Mc] = !0, e.onload = e.onerror = Av.bind(null, e), Wt(e, "link", l), Xt(e), t.head.appendChild(e);
      n.preload = e, e.addEventListener("load", function() {
        return n.loading |= 1
      }), e.addEventListener("error", function() {
        return n.loading |= 2
      })
    }

    function vu(t) {
      return '[src="' + Ze(t) + '"]'
    }

    function Ai(t) {
      return "script[async]" + t
    }

    function k0(t, e, l) {
      if (e.count++, e.instance === null) switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + Ze(l.href) + '"]');
          if (n) return e.instance = n, Xt(n), n;
          var a = ct({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement("style"), Xt(n), Wt(n, "style", a), Ec(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = au(l.href);
          var u = t.querySelector(_i(a));
          if (u) return e.state.loading |= 4, e.instance = u, Xt(u), u;
          n = ky(l), (a = $e.get(a)) && Ls(n, a), u = (t.ownerDocument || t).createElement("link"), Xt(u);
          var i = u;
          return i._p = new Promise(function(c, o) {
            i.onload = c, i.onerror = o
          }), Wt(u, "link", n), e.state.loading |= 4, Ec(u, l.precedence, t), e.instance = u;
        case "script":
          return u = vu(l.src), (a = t.querySelector(Ai(u))) ? (e.instance = a, Xt(a), a) : (n = l, (a = $e.get(u)) && (n = ct({}, l), js(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), Xt(a), Wt(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(C(443, e.type))
      } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, Ec(n, l.precedence, t));
      return e.instance
    }

    function Ec(t, e, l) {
      for (var n = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), a = n.length ? n[n.length - 1] : null, u = a, i = 0; i < n.length; i++) {
        var c = n[i];
        if (c.dataset.precedence === e) u = c;
        else if (u !== a) break
      }
      u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild))
    }

    function Ls(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title)
    }

    function js(t, e) {
      t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity)
    }
    var Tc = null;

    function W0(t, e, l) {
      if (Tc === null) {
        var n = new Map,
          a = Tc = new Map;
        a.set(l, n)
      } else a = Tc, n = a.get(l), n || (n = new Map, a.set(l, n));
      if (n.has(t)) return n;
      for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
        var u = l[a];
        if (!(u[bi] || u[It] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
          var i = u.getAttribute(e) || "";
          i = t + i;
          var c = n.get(i);
          c ? c.push(u) : n.set(i, [u])
        }
      }
      return n
    }

    function Qr(t, e, l) {
      t = t.ownerDocument || t, t.head.insertBefore(l, e === "title" ? t.querySelector("head > title") : null)
    }

    function nE(t, e, l) {
      if (l === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
          return !0;
        case "link":
          if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
          return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
        case "script":
          if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0
      }
      return !1
    }

    function P0(t, e) {
      return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy"
    }

    function Wy(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }

    function Py(t) {
      return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25
    }

    function tv(t, e) {
      typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Py(e), t.suspenseyImages.push(e)), t = iE.bind(t), e.decode().then(t, t))
    }

    function aE(t, e, l, n) {
      if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
        if (l.instance === null) {
          var a = au(n.href),
            u = e.querySelector(_i(a));
          if (u) {
            e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = si.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Xt(u);
            return
          }
          u = e.ownerDocument || e, n = ky(n), (a = $e.get(a)) && Ls(n, a), u = u.createElement("link"), Xt(u);
          var i = u;
          i._p = new Promise(function(c, o) {
            i.onload = c, i.onerror = o
          }), Wt(u, "link", n), l.instance = u
        }
        t.stylesheets === null && (t.stylesheets = new Map), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = si.bind(t), e.addEventListener("load", l), e.addEventListener("error", l))
      }
    }
    var Cc = 0;

    function uE(t, e) {
      return t.stylesheets && t.count === 0 && _c(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
        var n = setTimeout(function() {
          if (t.stylesheets && _c(t, t.stylesheets), t.unsuspend) {
            var u = t.unsuspend;
            t.unsuspend = null, u()
          }
        }, 6e4 + e);
        0 < t.imgBytes && Cc === 0 && (Cc = 62500 * CS());
        var a = setTimeout(function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && _c(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u()
          }
        }, (t.imgBytes > Cc ? 50 : 800) + e);
        return t.unsuspend = l,
          function() {
            t.unsuspend = null, clearTimeout(n), clearTimeout(a)
          }
      } : null
    }

    function tg(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) _c(t, t.stylesheets);
        else if (t.unsuspend) {
          var e = t.unsuspend;
          t.unsuspend = null, e()
        }
      }
    }

    function si() {
      this.count--, tg(this)
    }

    function iE() {
      this.imgCount--, tg(this)
    }
    var Pc = null;

    function _c(t, e) {
      t.stylesheets = null, t.unsuspend !== null && (t.count++, Pc = new Map, e.forEach(cE, t), Pc = null, si.call(t))
    }

    function cE(t, e) {
      if (!(e.state.loading & 4)) {
        var l = Pc.get(t);
        if (l) var n = l.get(null);
        else {
          l = new Map, Pc.set(t, l);
          for (var a = t.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < a.length; u++) {
            var i = a[u];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), n = i)
          }
          n && l.set(null, n)
        }
        a = e.instance, i = a.getAttribute("data-precedence"), u = l.get(i) || n, u === n && l.set(null, a), l.set(i, a), this.count++, n = si.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), u ? u.parentNode.insertBefore(a, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4
      }
    }
    var uu = {
      $$typeof: Sl,
      Provider: null,
      Consumer: null,
      _currentValue: In,
      _currentValue2: In,
      _threadCount: 0
    };

    function oE(t, e, l, n, a, u, i, c, o) {
      this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ff(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ff(0), this.hiddenUpdates = ff(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = new Map
    }

    function eg(t, e, l, n, a, u, i, c, o, r, d, h) {
      return t = new oE(t, e, l, i, o, r, d, h, c), e = 1, u === !0 && (e |= 24), u = Te(3, null, null, e), t.current = u, u.stateNode = t, e = os(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
        element: n,
        isDehydrated: l,
        cache: e
      }, ss(u), t
    }

    function lg(t) {
      return t ? (t = wa, t) : wa
    }

    function ng(t, e, l, n, a, u) {
      a = lg(a), n.context === null ? n.context = a : n.pendingContext = a, n = bn(e), n.payload = {
        element: l
      }, u = u === void 0 ? null : u, u !== null && (n.callback = u), l = pn(t, n, e), l !== null && (Ce(l, t, e), Xu(l, t, e))
    }

    function ev(t, e) {
      if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
        var l = t.retryLane;
        t.retryLane = l !== 0 && l < e ? l : e
      }
    }

    function Xs(t, e) {
      ev(t, e), (t = t.alternate) && ev(t, e)
    }

    function ag(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = ra(t, 67108864);
        e !== null && Ce(e, t, 67108864), Xs(t, 67108864)
      }
    }

    function lv(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = He();
        e = Fr(e);
        var l = ra(t, e);
        l !== null && Ce(l, t, e), Xs(t, e)
      }
    }
    var iu = !0;

    function fE(t, e, l, n) {
      var a = w.T;
      w.T = null;
      var u = W.p;
      try {
        W.p = 2, Qs(t, e, l, n)
      } finally {
        W.p = u, w.T = a
      }
    }

    function rE(t, e, l, n) {
      var a = w.T;
      w.T = null;
      var u = W.p;
      try {
        W.p = 8, Qs(t, e, l, n)
      } finally {
        W.p = u, w.T = a
      }
    }

    function Qs(t, e, l, n) {
      if (iu) {
        var a = Zr(n);
        if (a === null) xf(t, e, n, to, l), nv(t, n);
        else if (dE(a, t, e, l, n)) n.stopPropagation();
        else if (nv(t, n), e & 4 && -1 < sE.indexOf(t)) {
          for (; a !== null;) {
            var u = fu(a);
            if (u !== null) switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Xn(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                      var o = 1 << 31 - Ue(i);
                      c.entanglements[1] |= o, i &= ~o
                    }
                    zl(u), (k & 6) === 0 && (Ic = De() + 500, Ci(0, !1))
                  }
                }
                break;
              case 31:
              case 13:
                c = ra(u, 2), c !== null && Ce(c, u, 2), go(), Xs(u, 2)
            }
            if (u = Zr(n), u === null && xf(t, e, n, to, l), u === a) break;
            a = u
          }
          a !== null && n.stopPropagation()
        } else xf(t, e, n, null, l)
      }
    }

    function Zr(t) {
      return t = Pr(t), Zs(t)
    }
    var to = null;

    function Zs(t) {
      if (to = null, t = Kn(t), t !== null) {
        var e = vi(t);
        if (e === null) t = null;
        else {
          var l = e.tag;
          if (l === 13) {
            if (t = fv(e), t !== null) return t;
            t = null
          } else if (l === 31) {
            if (t = rv(e), t !== null) return t;
            t = null
          } else if (l === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null
          } else e !== t && (t = null)
        }
      }
      return to = t, null
    }

    function ug(t) {
      switch (t) {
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
          switch (Ab()) {
            case yv:
              return 2;
            case gv:
              return 8;
            case Rc:
            case Nb:
              return 32;
            case bv:
              return 268435456;
            default:
              return 32
          }
        default:
          return 32
      }
    }
    var Kr = !1,
      Cn = null,
      _n = null,
      An = null,
      di = new Map,
      mi = new Map,
      fn = [],
      sE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function nv(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          Cn = null;
          break;
        case "dragenter":
        case "dragleave":
          _n = null;
          break;
        case "mouseover":
        case "mouseout":
          An = null;
          break;
        case "pointerover":
        case "pointerout":
          di.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          mi.delete(e.pointerId)
      }
    }

    function xu(t, e, l, n, a, u) {
      return t === null || t.nativeEvent !== u ? (t = {
        blockedOn: e,
        domEventName: l,
        eventSystemFlags: n,
        nativeEvent: u,
        targetContainers: [a]
      }, e !== null && (e = fu(e), e !== null && ag(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t)
    }

    function dE(t, e, l, n, a) {
      switch (e) {
        case "focusin":
          return Cn = xu(Cn, t, e, l, n, a), !0;
        case "dragenter":
          return _n = xu(_n, t, e, l, n, a), !0;
        case "mouseover":
          return An = xu(An, t, e, l, n, a), !0;
        case "pointerover":
          var u = a.pointerId;
          return di.set(u, xu(di.get(u) || null, t, e, l, n, a)), !0;
        case "gotpointercapture":
          return u = a.pointerId, mi.set(u, xu(mi.get(u) || null, t, e, l, n, a)), !0
      }
      return !1
    }

    function ig(t) {
      var e = Kn(t.target);
      if (e !== null) {
        var l = vi(e);
        if (l !== null) {
          if (e = l.tag, e === 13) {
            if (e = fv(l), e !== null) {
              t.blockedOn = e, Rm(t.priority, function() {
                lv(l)
              });
              return
            }
          } else if (e === 31) {
            if (e = rv(l), e !== null) {
              t.blockedOn = e, Rm(t.priority, function() {
                lv(l)
              });
              return
            }
          } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
            t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
            return
          }
        }
      }
      t.blockedOn = null
    }

    function Ac(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length;) {
        var l = Zr(t.nativeEvent);
        if (l === null) {
          l = t.nativeEvent;
          var n = new l.constructor(l.type, l);
          $f = n, l.target.dispatchEvent(n), $f = null
        } else return e = fu(l), e !== null && ag(e), t.blockedOn = l, !1;
        e.shift()
      }
      return !0
    }

    function av(t, e, l) {
      Ac(t) && l.delete(e)
    }

    function mE() {
      Kr = !1, Cn !== null && Ac(Cn) && (Cn = null), _n !== null && Ac(_n) && (_n = null), An !== null && Ac(An) && (An = null), di.forEach(av), mi.forEach(av)
    }

    function uc(t, e) {
      t.blockedOn === e && (t.blockedOn = null, Kr || (Kr = !0, Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority, mE)))
    }
    var ic = null;

    function uv(t) {
      ic !== t && (ic = t, Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority, function() {
        ic === t && (ic = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            a = t[e + 2];
          if (typeof n != "function") {
            if (Zs(n || l) === null) continue;
            break
          }
          var u = fu(l);
          u !== null && (t.splice(e, 3), e -= 3, sr(u, {
            pending: !0,
            data: a,
            method: l.method,
            action: n
          }, n, a))
        }
      }))
    }

    function cu(t) {
      function e(o) {
        return uc(o, t)
      }
      Cn !== null && uc(Cn, t), _n !== null && uc(_n, t), An !== null && uc(An, t), di.forEach(e), mi.forEach(e);
      for (var l = 0; l < fn.length; l++) {
        var n = fn[l];
        n.blockedOn === t && (n.blockedOn = null)
      }
      for (; 0 < fn.length && (l = fn[0], l.blockedOn === null);) ig(l), l.blockedOn === null && fn.shift();
      if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
        for (n = 0; n < l.length; n += 3) {
          var a = l[n],
            u = l[n + 1],
            i = a[Ae] || null;
          if (typeof u == "function") i || uv(l);
          else if (i) {
            var c = null;
            if (u && u.hasAttribute("formAction")) {
              if (a = u, i = u[Ae] || null) c = i.formAction;
              else if (Zs(a) !== null) continue
            } else c = i.action;
            typeof c == "function" ? l[n + 1] = c : (l.splice(n, 3), n -= 3), uv(l)
          }
        }
    }

    function cg() {
      function t(u) {
        u.canIntercept && u.info === "react-transition" && u.intercept({
          handler: function() {
            return new Promise(function(i) {
              return a = i
            })
          },
          focusReset: "manual",
          scroll: "manual"
        })
      }

      function e() {
        a !== null && (a(), a = null), n || setTimeout(l, 20)
      }

      function l() {
        if (!n && !navigation.transition) {
          var u = navigation.currentEntry;
          u && u.url != null && navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace"
          })
        }
      }
      if (typeof navigation == "object") {
        var n = !1,
          a = null;
        return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100),
          function() {
            n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null)
          }
      }
    }

    function Ks(t) {
      this._internalRoot = t
    }
    So.prototype.render = Ks.prototype.render = function(t) {
      var e = this._internalRoot;
      if (e === null) throw Error(C(409));
      var l = e.current,
        n = He();
      ng(l, n, t, e, null, null)
    };
    So.prototype.unmount = Ks.prototype.unmount = function() {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        ng(t.current, 2, null, t, null, null), go(), e[ou] = null
      }
    };

    function So(t) {
      this._internalRoot = t
    }
    So.prototype.unstable_scheduleHydration = function(t) {
      if (t) {
        var e = _v();
        t = {
          blockedOn: null,
          target: t,
          priority: e
        };
        for (var l = 0; l < fn.length && e !== 0 && e < fn[l].priority; l++);
        fn.splice(l, 0, t), l === 0 && ig(t)
      }
    };
    var iv = cv.version;
    if (iv !== "19.3.1") throw Error(C(527, iv, "19.3.1"));
    W.findDOMNode = function(t) {
      var e = t._reactInternals;
      if (e === void 0) throw typeof t.render == "function" ? Error(C(188)) : (t = Object.keys(t).join(","), Error(C(268, t)));
      return t = vb(e), t = t !== null ? sv(t) : null, t = t === null ? null : t.stateNode, t
    };
    var vE = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: w,
      reconcilerVersion: "19.3.1"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (Uu = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Uu.isDisabled && Uu.supportsFiber)) try {
      hi = Uu.inject(vE), xe = Uu
    } catch {}
    var Uu;
    Eo.createRoot = function(t, e) {
      if (!ov(t)) throw Error(C(299));
      var l = !1,
        n = "",
        a = Lh,
        u = jh,
        i = Xh;
      return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = eg(t, 1, !1, null, null, l, n, null, a, u, i, cg), t[ou] = e.current, Gs(t), new Ks(e)
    };
    Eo.hydrateRoot = function(t, e, l) {
      if (!ov(t)) throw Error(C(299));
      var n = !1,
        a = "",
        u = Lh,
        i = jh,
        c = Xh,
        o = null;
      return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = eg(t, 1, !0, e, l ?? null, n, a, o, u, i, c, cg), e.context = lg(null), l = e.current, n = He(), n = Fr(n), a = bn(n), a.callback = null, pn(l, a, n), l = n, e.current.lanes = l, gi(e, l), zl(e), t[ou] = e.current, Gs(t), new So(e)
    };
    Eo.version = "19.3.1"
  });
  var sg = al((a2, rg) => {
    "use strict";

    function fg() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fg)
      } catch (t) {
        console.error(t)
      }
    }
    fg(), rg.exports = og()
  });

  function xt(t, e, {
    checkForDefaultPrevented: l = !0
  } = {}) {
    return hu(function(a) {
      if (t?.(a), l === !1 || !a || !a.defaultPrevented) return e?.(a)
    }, "handleEvent")
  }

  function yE(t) {
    if (!dg) throw new Error("Cannot access window outside of the DOM");
    return t?.ownerDocument?.defaultView ?? window
  }

  function Js(t) {
    if (!dg) throw new Error("Cannot access document outside of the DOM");
    return t?.ownerDocument ?? document
  }

  function mg(t, e = !1) {
    let {
      activeElement: l
    } = Js(t);
    if (!l?.nodeName) return null;
    if (vg(l) && l.contentDocument) return mg(l.contentDocument.body, e);
    if (e) {
      let n = l.getAttribute("aria-activedescendant");
      if (n) {
        let a = Js(l).getElementById(n);
        if (a) return a
      }
    }
    return l
  }

  function vg(t) {
    return t.tagName === "IFRAME"
  }
  var hE, hu, dg, yu = Tt(() => {
    hE = Object.defineProperty, hu = (t, e) => hE(t, "name", {
      value: e,
      configurable: !0
    }), dg = !!(typeof window < "u" && window.document && window.document.createElement);
    hu(xt, "composeEventHandlers");
    hu(yE, "getOwnerWindow");
    hu(Js, "getOwnerDocument");
    hu(mg, "getActiveElement");
    hu(vg, "isFrame")
  });
  var yg = al(To => {
    "use strict";
    var gE = Symbol.for("react.transitional.element"),
      bE = Symbol.for("react.fragment");

    function hg(t, e, l) {
      var n = null;
      if (l !== void 0 && (n = "" + l), e.key !== void 0 && (n = "" + e.key), "key" in e) {
        l = {};
        for (var a in e) a !== "key" && (l[a] = e[a])
      } else l = e;
      return e = l.ref, {
        $$typeof: gE,
        type: t,
        key: n,
        ref: e !== void 0 ? e : null,
        props: l
      }
    }
    To.Fragment = bE;
    To.jsx = hg;
    To.jsxs = hg
  });
  var sl = al((c2, gg) => {
    "use strict";
    gg.exports = yg()
  });

  function SE(t, e) {
    let l = ke.createContext(e);
    l.displayName = t + "Context";
    let n = Fe(u => {
      let {
        children: i,
        ...c
      } = u, o = ke.useMemo(() => c, Object.values(c));
      return (0, Is.jsx)(l.Provider, {
        value: o,
        children: i
      })
    }, "Provider");
    n.displayName = t + "Provider";

    function a(u, i = {}) {
      let {
        optional: c = !1
      } = i, o = ke.useContext(l);
      if (o) return o;
      if (e !== void 0) return e;
      if (!c) throw new Error(`\`${u}\` must be used within \`${t}\``)
    }
    return Fe(a, "useContext"), [n, a]
  }

  function he(t, e = []) {
    let l = [];

    function n(u, i) {
      let c = ke.createContext(i);
      c.displayName = u + "Context";
      let o = l.length;
      l = [...l, i];
      let r = Fe(h => {
        let {
          scope: s,
          children: v,
          ...S
        } = h, T = s?.[t]?.[o] || c, A = ke.useMemo(() => S, Object.values(S));
        return (0, Is.jsx)(T.Provider, {
          value: A,
          children: v
        })
      }, "Provider");
      r.displayName = u + "Provider";

      function d(h, s, v = {}) {
        let {
          optional: S = !1
        } = v, T = s?.[t]?.[o] || c, A = ke.useContext(T);
        if (A) return A;
        if (i !== void 0) return i;
        if (!S) throw new Error(`\`${h}\` must be used within \`${u}\``)
      }
      return Fe(d, "useContext"), [r, d]
    }
    Fe(n, "createContext");
    let a = Fe(() => {
      let u = l.map(i => ke.createContext(i));
      return Fe(function(c) {
        let o = c?.[t] || u;
        return ke.useMemo(() => ({
          [`__scope${t}`]: {
            ...c,
            [t]: o
          }
        }), [c, o])
      }, "useScope")
    }, "createScope");
    return a.scopeName = t, [n, bg(a, ...e)]
  }

  function bg(...t) {
    let e = t[0];
    if (t.length === 1) return e;
    let l = Fe(() => {
      let n = t.map(a => ({
        useScope: a(),
        scopeName: a.scopeName
      }));
      return Fe(function(u) {
        let i = n.reduce((c, {
          useScope: o,
          scopeName: r
        }) => {
          let h = o(u)[`__scope${r}`];
          return {
            ...c,
            ...h
          }
        }, {});
        return ke.useMemo(() => ({
          [`__scope${e.scopeName}`]: i
        }), [i])
      }, "useComposedScopes")
    }, "createScope");
    return l.scopeName = e.scopeName, l
  }
  var ke, Is, pE, Fe, Un = Tt(() => {
    ke = Z(ut(), 1), Is = Z(sl(), 1), pE = Object.defineProperty, Fe = (t, e) => pE(t, "name", {
      value: e,
      configurable: !0
    });
    Fe(SE, "createContext");
    Fe(he, "createContextScope");
    Fe(bg, "composeContextScopes")
  });

  function $s(t, e) {
    if (typeof t == "function") return t(e);
    t != null && (t.current = e)
  }

  function Sg(...t) {
    return e => {
      let l = !1,
        n = t.map(a => {
          let u = $s(a, e);
          return !l && typeof u == "function" && (l = !0), u
        });
      if (l) return () => {
        for (let a = 0; a < n.length; a++) {
          let u = n[a];
          typeof u == "function" ? u() : $s(t[a], null)
        }
      }
    }
  }

  function Ut(...t) {
    return pg.useCallback(Sg(...t), t)
  }
  var pg, EE, Fs, Hn = Tt(() => {
    pg = Z(ut(), 1), EE = Object.defineProperty, Fs = (t, e) => EE(t, "name", {
      value: e,
      configurable: !0
    });
    Fs($s, "setRef");
    Fs(Sg, "composeRefs");
    Fs(Ut, "useComposedRefs")
  });

  function $l(t) {
    let e = te.forwardRef((l, n) => {
      let {
        children: a,
        ...u
      } = l, i = null, c = !1, o = [];
      a = Ng(a), te.Children.forEach(a, s => {
        if (_g(s)) {
          c = !0;
          let v = s,
            S = "child" in v.props ? v.props.child : v.props.children;
          for (; ks(S) && typeof Co == "function";) S = Co(S._payload);
          i = _E(v, S), o.push(i?.props?.children)
        } else o.push(s)
      }), i ? i = te.cloneElement(i, void 0, o) : !c && te.Children.count(a) === 1 && te.isValidElement(a) && (i = a);
      let r = i ? Cg(i) : void 0,
        d = Ut(n, r);
      if (!i) {
        if (a || a === 0) throw new Error(c ? OE(t) : NE(t));
        return a
      }
      let h = Tg(u, i.props ?? {});
      return i.type !== te.Fragment && (h.ref = n ? d : r), te.cloneElement(i, h)
    });
    return e.displayName = `${t}.Slot`, e
  }

  function CE(t) {
    let e = Ge(l => "child" in l ? l.children(l.child) : l.children, "Slottable");
    return e.displayName = `${t}.Slottable`, e.__radixId = Eg, e
  }

  function Tg(t, e) {
    let l = {
      ...e
    };
    for (let n in e) {
      let a = t[n],
        u = e[n];
      /^on[A-Z]/.test(n) ? a && u ? l[n] = (...c) => {
        let o = u(...c);
        return a(...c), o
      } : a && (l[n] = a) : n === "style" ? l[n] = {
        ...a,
        ...u
      } : n === "className" ? l[n] = [a, u].filter(Boolean).join(" ") : n === "aria-describedby" && (l[n] = Og(u, a))
    }
    return {
      ...t,
      ...l
    }
  }

  function Cg(t) {
    let e = Object.getOwnPropertyDescriptor(t.props, "ref")?.get,
      l = e && "isReactWarning" in e && e.isReactWarning;
    return l ? t.ref : (e = Object.getOwnPropertyDescriptor(t, "ref")?.get, l = e && "isReactWarning" in e && e.isReactWarning, l ? t.props.ref : t.props.ref || t.ref)
  }

  function _g(t) {
    return te.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === Eg
  }

  function ks(t) {
    return t != null && typeof t == "object" && "$$typeof" in t && t.$$typeof === AE && "_payload" in t && Ag(t._payload)
  }

  function Ag(t) {
    return typeof t == "object" && t !== null && "then" in t
  }

  function Ng(t) {
    let e = t;
    for (; ks(e) && typeof Co == "function";) e = Co(e._payload);
    return e
  }

  function Og(...t) {
    let e = new Set;
    for (let l of t)
      if (typeof l == "string")
        for (let n of String(l).trim().split(/\s+/)) n && e.add(n);
    return e.size > 0 ? Array.from(e).join(" ") : void 0
  }
  var te, TE, Ge, Eg, _E, AE, NE, OE, Co, _o = Tt(() => {
    te = Z(ut(), 1);
    Hn();
    TE = Object.defineProperty, Ge = (t, e) => TE(t, "name", {
      value: e,
      configurable: !0
    });
    Ge($l, "createSlot");
    Eg = Symbol.for("radix.slottable");
    Ge(CE, "createSlottable");
    _E = Ge((t, e) => "child" in t.props ? te.isValidElement(e) ? te.cloneElement(e, void 0, t.props.children(e.props.children)) : null : te.isValidElement(e) ? e : null, "getSlottableElementFromSlottable");
    Ge(Tg, "mergeProps");
    Ge(Cg, "getElementRef");
    Ge(_g, "isSlottable");
    AE = Symbol.for("react.lazy");
    Ge(ks, "isLazyComponent");
    Ge(Ag, "isPromiseLike");
    Ge(Ng, "useUnwrappedLazy");
    Ge(Og, "concatAriaDescribedby");
    NE = Ge(t => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), OE = Ge(t => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Co = te[" use ".trim().toString()]
  });
  var zg, Ht, Rl = Tt(() => {
    zg = Z(ut(), 1), Ht = globalThis?.document ? zg.useLayoutEffect : () => {}
  });

  function Ws(t) {
    let e = t + "CollectionProvider",
      [l, n] = he(e),
      [a, u] = l(e, {
        collectionRef: {
          current: null
        },
        itemMap: new Map
      }),
      i = wt(T => {
        let {
          scope: A,
          children: m
        } = T, f = dl.useRef(null), y = dl.useRef(new Map).current;
        return (0, No.jsx)(a, {
          scope: A,
          itemMap: y,
          collectionRef: f,
          children: m
        })
      }, "CollectionProvider");
    i.displayName = e;
    let c = t + "CollectionSlot",
      o = $l(c),
      r = dl.forwardRef((T, A) => {
        let {
          scope: m,
          children: f
        } = T, y = u(c, m), p = Ut(A, y.collectionRef);
        return (0, No.jsx)(o, {
          ref: p,
          children: f
        })
      });
    r.displayName = c;
    let d = t + "CollectionItemSlot",
      h = "data-radix-collection-item",
      s = $l(d),
      v = dl.forwardRef((T, A) => {
        let {
          scope: m,
          children: f,
          ...y
        } = T, p = dl.useRef(null), N = Ut(A, p), R = u(d, m);
        return dl.useEffect(() => (R.itemMap.set(p, {
          ref: p,
          ...y
        }), () => {
          R.itemMap.delete(p)
        })), (0, No.jsx)(s, {
          [h]: "",
          ref: N,
          children: f
        })
      });
    v.displayName = d;

    function S(T) {
      let A = u(t + "CollectionConsumer", T);
      return dl.useCallback(() => {
        let f = A.collectionRef.current;
        if (!f) return [];
        let y = Array.from(f.querySelectorAll(`[${h}]`));
        return Array.from(A.itemMap.values()).sort((R, O) => y.indexOf(R.ref.current) - y.indexOf(O.ref.current))
      }, [A.collectionRef, A.itemMap])
    }
    return wt(S, "useCollection"), [{
      Provider: i,
      Slot: r,
      ItemSlot: v
    }, S, n]
  }

  function Oo(t, e) {
    if ("at" in Array.prototype) return Array.prototype.at.call(t, e);
    let l = Mg(t, e);
    return l === -1 ? void 0 : t[l]
  }

  function Mg(t, e) {
    let l = t.length,
      n = Ps(e),
      a = n >= 0 ? n : l + n;
    return a < 0 || a >= l ? -1 : a
  }

  function Ps(t) {
    return t !== t || t === 0 ? 0 : Math.trunc(t)
  }

  function td(t) {
    let e = t + "CollectionProvider",
      [l, n] = he(e),
      [a, u] = l(e);
    a.displayName = t + "CollectionStableContextProvider";
    let [i, c] = l(e);
    i.displayName = t + "CollectionStatefulContextProvider";
    let o = wt(({
      state: R,
      ...O
    }) => R ? (0, Bn.jsx)(d, {
      ...O,
      state: R
    }) : (0, Bn.jsx)(r, {
      ...O
    }), "CollectionProvider");
    o.displayName = e;
    let r = wt(R => {
      let O = f();
      return (0, Bn.jsx)(d, {
        ...R,
        state: O
      })
    }, "CollectionInit");
    r.displayName = t + "CollectionInit";
    let d = wt(R => {
      let {
        scope: O,
        children: M,
        state: B
      } = R, x = Bt.useRef(null), [F, ye] = Bt.useState(null), ae = Ut(x, ye), [yt, ge] = B, ue = Bt.useRef(new Ao), Kt = Bt.useCallback(() => {
        let el = ue.current;
        return Ug(el) || el.sort(zo), el
      }, []);
      return Bt.useEffect(() => {
        if (!F) return;
        let el = Hg(() => {
          ge(be => {
            let nt = be.toSorted(zo);
            return nt.some(([Dl], Yn) => be.keyAt(Yn) !== Dl) ? nt : be
          })
        });
        return el.observe(F, {
          childList: !0,
          subtree: !0
        }), () => {
          el.disconnect()
        }
      }, [F, ge]), (0, Bn.jsx)(a, {
        scope: O,
        collectionElementRef: ae,
        collectionElementRefObject: x,
        getCollection: Kt,
        setCollection: ge,
        registryRef: ue,
        children: (0, Bn.jsx)(i, {
          scope: O,
          collectionElement: F,
          collection: yt,
          children: M
        })
      })
    }, "CollectionProviderImpl");
    d.displayName = t + "CollectionProviderImpl";
    let h = t + "CollectionSlot",
      s = $l(h),
      v = Bt.forwardRef((R, O) => {
        let {
          scope: M,
          children: B
        } = R, x = u(h, M), F = Ut(O, x.collectionElementRef);
        return (0, Bn.jsx)(s, {
          ref: F,
          children: B
        })
      });
    v.displayName = h;
    let S = t + "CollectionItemSlot",
      T = "data-radix-collection-item",
      A = $l(S),
      m = Bt.forwardRef((R, O) => {
        let {
          scope: M,
          children: B,
          ...x
        } = R, F = Bt.useRef(null), ye = u(S, M), {
          setCollection: ae,
          registryRef: yt
        } = ye, ge = Bt.useRef(x);
        Dg(ge.current, x) || (ge.current = x);
        let ue = ge.current,
          Kt = Bt.useCallback(nt => {
            let gt = yt.current;
            nt ? gt.set(nt, {
              ...ge.current,
              element: nt
            }) : F.current && gt.delete(F.current)
          }, [yt]),
          el = Ut(O, Kt, F);
        Ht(() => {
          let nt = F.current,
            gt = yt.current;
          nt && gt.has(nt) && gt.set(nt, {
            ...ue,
            element: nt
          })
        }, [ue, yt]);
        let be = Bt.useRef(null);
        return Bt.useEffect(() => {
          let nt = F.current,
            gt = be.current;
          (gt?.element ?? null) === nt && (!nt || gt?.itemData === ue) || (be.current = nt ? {
            element: nt,
            itemData: ue
          } : null, ae(Dl => {
            let Yn = new Ao(Dl);
            return gt && gt.element !== nt && Yn.delete(gt.element), nt && Yn.set(nt, {
              ...ue,
              element: nt
            }), Yn.sort(zo)
          }))
        }), Bt.useEffect(() => () => {
          let nt = be.current;
          be.current = null, nt && ae(gt => {
            if (!gt.has(nt.element)) return gt;
            let Dl = new Ao(gt);
            return Dl.delete(nt.element), Dl
          })
        }, [ae]), (0, Bn.jsx)(A, {
          [T]: "",
          ref: el,
          children: B
        })
      });
    m.displayName = S;

    function f() {
      return Bt.useState(new Ao)
    }
    wt(f, "useInitCollection");

    function y(R) {
      let {
        collection: O
      } = c(t + "CollectionConsumer", R);
      return O
    }
    wt(y, "useCollection");

    function p(R) {
      let {
        getCollection: O
      } = u(t + "CollectionConsumer", R);
      return O
    }
    return wt(p, "useGetCollection"), [{
      Provider: o,
      Slot: v,
      ItemSlot: m
    }, {
      createCollectionScope: n,
      useCollection: y,
      useGetCollection: p,
      useInitCollection: f
    }]
  }

  function Dg(t, e) {
    if (t === e) return !0;
    if (typeof t != "object" || typeof e != "object" || t == null || e == null) return !1;
    let l = Object.keys(t),
      n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (let a of l)
      if (!Object.prototype.hasOwnProperty.call(e, a) || t[a] !== e[a]) return !1;
    return !0
  }

  function xg(t, e) {
    return !!(e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING)
  }

  function Ug(t) {
    let e;
    for (let l of t.keys()) {
      if (e) {
        let n = e.compareDocumentPosition(l);
        if (!(n & Node.DOCUMENT_POSITION_DISCONNECTED) && n & Node.DOCUMENT_POSITION_PRECEDING) return !1
      }
      e = l
    }
    return !0
  }

  function zo(t, e) {
    return !t[1].element || !e[1].element ? 0 : xg(t[1].element, e[1].element) ? -1 : 1
  }

  function Hg(t) {
    return new MutationObserver(l => {
      for (let n of l)
        if (n.type === "childList") {
          t();
          return
        }
    })
  }
  var dl, No, Bt, Bn, zE, wt, Rg, Ao, ed = Tt(() => {
    "use client";
    dl = Z(ut(), 1);
    Un();
    Hn();
    _o();
    No = Z(sl(), 1), Bt = Z(ut(), 1);
    Un();
    Hn();
    _o();
    Rl();
    Bn = Z(sl(), 1), zE = Object.defineProperty, wt = (t, e) => zE(t, "name", {
      value: e,
      configurable: !0
    });
    wt(Ws, "createCollection");
    Rg = new WeakMap, Ao = class wn extends Map {
      static {
        wt(this, "OrderedDict")
      }
      #t;
      constructor(e) {
        super(e), this.#t = [...super.keys()], Rg.set(this, !0)
      }
      set(e, l) {
        return Rg.get(this) && !this.has(e) && this.#t.push(e), super.set(e, l), this
      }
      insert(e, l, n) {
        let a = this.has(l),
          u = a ? this.size : this.size + 1,
          i = Ps(e),
          c = i >= 0 ? Math.min(i, u - 1) : Math.max(u + i, 0);
        if (a ? this.#t.indexOf(l) === c : c === this.size) return this.set(l, n), this;
        let o = this.#t.filter(d => d !== l);
        o.splice(c, 0, l);
        let r = o.map(d => [d, d === l ? n : this.get(d)]);
        this.clear();
        for (let [d, h] of r) this.set(d, h);
        return this
      }
      with(e, l, n) {
        let a = new wn(this);
        return a.insert(e, l, n), a
      }
      before(e) {
        let l = this.#t.indexOf(e) - 1;
        if (!(l < 0)) return this.entryAt(l)
      }
      setBefore(e, l, n) {
        let a = this.#t.indexOf(e);
        if (a === -1) return this;
        let u = this.#t.indexOf(l),
          i = u !== -1 && u < a ? a - 1 : a;
        return this.insert(i, l, n)
      }
      after(e) {
        let l = this.#t.indexOf(e);
        if (l = l === -1 || l === this.size - 1 ? -1 : l + 1, l !== -1) return this.entryAt(l)
      }
      setAfter(e, l, n) {
        let a = this.#t.indexOf(e);
        if (a === -1) return this;
        let u = this.#t.indexOf(l),
          i = u !== -1 && u <= a ? a : a + 1;
        return this.insert(i, l, n)
      }
      first() {
        return this.entryAt(0)
      }
      last() {
        return this.entryAt(-1)
      }
      clear() {
        return this.#t = [], super.clear()
      }
      delete(e) {
        let l = super.delete(e);
        return l && this.#t.splice(this.#t.indexOf(e), 1), l
      }
      deleteAt(e) {
        let l = this.keyAt(e);
        return l !== void 0 ? this.delete(l) : !1
      }
      at(e) {
        let l = Oo(this.#t, e);
        if (l !== void 0) return this.get(l)
      }
      entryAt(e) {
        let l = Oo(this.#t, e);
        if (l !== void 0) return [l, this.get(l)]
      }
      indexOf(e) {
        return this.#t.indexOf(e)
      }
      keyAt(e) {
        return Oo(this.#t, e)
      }
      from(e, l) {
        let n = this.indexOf(e);
        if (n === -1) return;
        let a = n + l;
        return a < 0 && (a = 0), a >= this.size && (a = this.size - 1), this.at(a)
      }
      keyFrom(e, l) {
        let n = this.indexOf(e);
        if (n === -1) return;
        let a = n + l;
        return a < 0 && (a = 0), a >= this.size && (a = this.size - 1), this.keyAt(a)
      }
      find(e, l) {
        let n = 0;
        for (let a of this) {
          if (Reflect.apply(e, l, [a, n, this])) return a;
          n++
        }
      }
      findIndex(e, l) {
        let n = 0;
        for (let a of this) {
          if (Reflect.apply(e, l, [a, n, this])) return n;
          n++
        }
        return -1
      }
      filter(e, l) {
        let n = [],
          a = 0;
        for (let u of this) Reflect.apply(e, l, [u, a, this]) && n.push(u), a++;
        return new wn(n)
      }
      map(e, l) {
        let n = [],
          a = 0;
        for (let u of this) n.push([u[0], Reflect.apply(e, l, [u, a, this])]), a++;
        return new wn(n)
      }
      reduce(...e) {
        let [l, n] = e, a = e.length > 1;
        if (!a && this.size === 0) throw new TypeError("Reduce of empty OrderedDict with no initial value");
        let u = 0,
          i = n;
        for (let c of this) u === 0 && !a ? i = c : i = Reflect.apply(l, this, [i, c, u, this]), u++;
        return i
      }
      reduceRight(...e) {
        let [l, n] = e, a = e.length > 1;
        if (!a && this.size === 0) throw new TypeError("Reduce of empty OrderedDict with no initial value");
        let u = n;
        for (let i = this.size - 1; i >= 0; i--) {
          let c = this.entryAt(i);
          i === this.size - 1 && !a ? u = c : u = Reflect.apply(l, this, [u, c, i, this])
        }
        return u
      }
      sort(e) {
        if (typeof e != "function") throw new TypeError("OrderedDict.sort requires a compare function");
        let l = [...this.entries()].sort(e);
        this.clear();
        for (let [n, a] of l) this.set(n, a);
        return this
      }
      toSorted(e) {
        if (typeof e != "function") throw new TypeError("OrderedDict.toSorted requires a compare function");
        let l = [...this.entries()].sort(e);
        return new wn(l)
      }
      toReversed() {
        let e = new wn;
        for (let l = this.size - 1; l >= 0; l--) {
          let n = this.keyAt(l),
            a = this.get(n);
          e.set(n, a)
        }
        return e
      }
      toSpliced(...e) {
        let l = [...this.entries()];
        return l.splice(...e), new wn(l)
      }
      slice(e, l) {
        let n = new wn;
        for (let a of this.#t.slice(e, l)) n.set(a, this.get(a));
        return n
      }
      every(e, l) {
        let n = 0;
        for (let a of this) {
          if (!Reflect.apply(e, l, [a, n, this])) return !1;
          n++
        }
        return !0
      }
      some(e, l) {
        let n = 0;
        for (let a of this) {
          if (Reflect.apply(e, l, [a, n, this])) return !0;
          n++
        }
        return !1
      }
    };
    wt(Oo, "at");
    wt(Mg, "toSafeIndex");
    wt(Ps, "toSafeInteger");
    wt(td, "createCollection");
    wt(Dg, "shallowEqual");
    wt(xg, "isElementPreceding");
    wt(Ug, "isInDocumentOrder");
    wt(zo, "sortByDocumentPosition");
    wt(Hg, "getChildListObserver")
  });

  function Fl(t) {
    let [e, l] = ld.useState(DE());
    return Ht(() => {
      t || l(n => n ?? String(xE++))
    }, [t]), t || (e ? `radix-${e}` : "")
  }
  var ld, RE, ME, DE, xE, Ni = Tt(() => {
    ld = Z(ut(), 1);
    Rl();
    RE = Object.defineProperty, ME = (t, e) => RE(t, "name", {
      value: e,
      configurable: !0
    }), DE = ld[" useId ".trim().toString()] || (() => {}), xE = 0;
    ME(Fl, "useId")
  });

  function BE(t, e) {
    t && Bg.flushSync(() => t.dispatchEvent(e))
  }
  var wg, Bg, Gg, UE, HE, wE, Gt, gu = Tt(() => {
    "use client";
    wg = Z(ut(), 1), Bg = Z(nf(), 1);
    _o();
    Gg = Z(sl(), 1), UE = Object.defineProperty, HE = (t, e) => UE(t, "name", {
      value: e,
      configurable: !0
    }), wE = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"], Gt = wE.reduce((t, e) => {
      let l = $l(`Primitive.${e}`),
        n = wg.forwardRef((a, u) => {
          let {
            asChild: i,
            ...c
          } = a, o = i ? l : e;
          return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), (0, Gg.jsx)(o, {
            ...c,
            ref: u
          })
        });
      return n.displayName = `Primitive.${e}`, {
        ...t,
        [e]: n
      }
    }, {});
    HE(BE, "dispatchDiscreteCustomEvent")
  });

  function nd(t) {
    let e = Oi.useRef(t);
    return typeof qg == "function" ? qg(() => {
      e.current = t
    }) : Ht(() => {
      e.current = t
    }), Oi.useMemo(() => ((...l) => e.current?.(...l)), [])
  }
  var Oi, GE, qE, qg, Yg = Tt(() => {
    Rl();
    Oi = Z(ut(), 1), GE = Object.defineProperty, qE = (t, e) => GE(t, "name", {
      value: e,
      configurable: !0
    }), qg = Oi[" useInsertionEffect ".trim().toString()];
    qE(nd, "useCallbackRef")
  });
  var Ro, ad = Tt(() => {
    Ro = !1
  });

  function ud(t) {
    if (typeof Vg == "function") return Vg(t);
    let e = bu.useRef(() => {
      throw new Error("Cannot call an event handler while rendering.")
    });
    return typeof Lg == "function" ? Lg(() => {
      e.current = t
    }) : Ht(() => {
      e.current = t
    }), bu.useMemo(() => ((...l) => e.current?.(...l)), [])
  }
  var bu, YE, VE, Vg, Lg, jg = Tt(() => {
    Rl();
    bu = Z(ut(), 1), YE = Object.defineProperty, VE = (t, e) => YE(t, "name", {
      value: e,
      configurable: !0
    }), Vg = bu[" useEffectEvent ".trim().toString()], Lg = bu[" useInsertionEffect ".trim().toString()];
    VE(ud, "useEffectEvent")
  });

  function Pe({
    prop: t,
    defaultProp: e,
    onChange: l = zi(() => {}, "onChange"),
    caller: n
  }) {
    let [a, u, i] = Qg({
      defaultProp: e,
      onChange: l
    }), c = t !== void 0, o = c ? t : a;
    if (Ro) {
      let d = We.useRef(t !== void 0);
      We.useEffect(() => {
        let h = d.current;
        h !== c && console.warn(`${n} is changing from ${h?"controlled":"uncontrolled"} to ${c?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), d.current = c
      }, [c, n])
    }
    let r = We.useCallback(d => {
      if (c) {
        let h = Zg(d) ? d(t) : d;
        h !== t && i.current?.(h)
      } else u(d)
    }, [c, t, u, i]);
    return [o, r]
  }

  function Qg({
    defaultProp: t,
    onChange: e
  }) {
    let [l, n] = We.useState(t), a = We.useRef(l), u = We.useRef(e);
    return jE(() => {
      u.current = e
    }, [e]), We.useEffect(() => {
      a.current !== l && (u.current?.(l), a.current = l)
    }, [l, a]), [l, n, u]
  }

  function Zg(t) {
    return typeof t == "function"
  }

  function XE(t, e, l, n) {
    let {
      prop: a,
      defaultProp: u,
      onChange: i,
      caller: c
    } = e, o = a !== void 0, r = ud(i);
    if (Ro) {
      let A = ml.useRef(a !== void 0);
      ml.useEffect(() => {
        let m = A.current;
        m !== o && console.warn(`${c} is changing from ${m?"controlled":"uncontrolled"} to ${o?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), A.current = o
      }, [o, c])
    }
    let d = [{
      ...l,
      state: u
    }];
    n && d.push(n);
    let [h, s] = ml.useReducer((A, m) => {
      if (m.type === Xg) return {
        ...A,
        state: m.state
      };
      let f = t(A, m);
      return o && !Object.is(f.state, A.state) && r(f.state), f
    }, ...d), v = h.state, S = ml.useRef(v);
    ml.useEffect(() => {
      S.current !== v && (S.current = v, o || r(v))
    }, [v, S, o]);
    let T = ml.useMemo(() => a !== void 0 ? {
      ...h,
      state: a
    } : h, [h, a]);
    return ml.useEffect(() => {
      o && !Object.is(a, h.state) && s({
        type: Xg,
        state: a
      })
    }, [a, h.state, o]), [T, s]
  }
  var We, ml, LE, zi, jE, Xg, pu = Tt(() => {
    We = Z(ut(), 1);
    ad();
    Rl();
    ml = Z(ut(), 1);
    ad();
    jg();
    LE = Object.defineProperty, zi = (t, e) => LE(t, "name", {
      value: e,
      configurable: !0
    }), jE = We[" useInsertionEffect ".trim().toString()] || Ht;
    zi(Pe, "useControllableState");
    zi(Qg, "useUncontrolledState");
    zi(Zg, "isFunction");
    Xg = Symbol("RADIX:SYNC_STATE");
    zi(XE, "useControllableStateReducer")
  });

  function da(t) {
    let e = Mo.useContext(IE);
    return t || e || JE.LTR
  }
  var Mo, KE, QE, ZE, JE, IE, Do = Tt(() => {
    "use client";
    Mo = Z(ut(), 1), KE = Z(sl(), 1), QE = Object.defineProperty, ZE = (t, e) => QE(t, "name", {
      value: e,
      configurable: !0
    }), JE = {
      LTR: "ltr",
      RTL: "rtl"
    }, IE = Mo.createContext(void 0);
    ZE(da, "useDirection")
  });

  function Kg() {
    let [t, e] = xo.useState(id);
    return xo.useEffect(() => {
      id || (id = !0, e(!0))
    }, []), t
  }

  function Ig() {
    return () => {}
  }

  function $g() {
    return Jg(Ig, () => !0, () => !1)
  }
  var FE, xo, $E, cd, id, Jg, Fg, kg = Tt(() => {
    FE = Z(ut(), 1), xo = Z(ut(), 1), $E = Object.defineProperty, cd = (t, e) => $E(t, "name", {
      value: e,
      configurable: !0
    }), id = !1;
    cd(Kg, "useIsHydrated");
    Jg = FE[" useSyncExternalStore ".trim().toString()];
    cd(Ig, "subscribe");
    cd($g, "useIsHydratedModern");
    Fg = typeof Jg == "function" ? $g : Kg
  });

  function l1(t, e) {
    return e !== eT.RTL ? t : t === "ArrowLeft" ? "ArrowRight" : t === "ArrowRight" ? "ArrowLeft" : t
  }

  function n1(t, e, l) {
    let n = l1(t.key, l);
    if (!(e === Wg.Vertical && ["ArrowLeft", "ArrowRight"].includes(n)) && !(e === Wg.Horizontal && ["ArrowUp", "ArrowDown"].includes(n))) return iT[n]
  }

  function sd(t, e = !1) {
    let l = document.activeElement;
    for (let n of t)
      if (n === l || (n.focus({
          preventScroll: e
        }), document.activeElement !== l)) return
  }

  function a1(t, e) {
    return t.map((l, n) => t[(e + n) % t.length])
  }
  var Zt, Gn, kE, ma, od, WE, Uo, fd, Pg, PE, tT, rd, Wg, eT, lT, nT, t1, aT, uT, e1, iT, dd = Tt(() => {
    "use client";
    Zt = Z(ut(), 1);
    yu();
    ed();
    Hn();
    Un();
    Ni();
    gu();
    Yg();
    pu();
    Do();
    Rl();
    kg();
    Gn = Z(sl(), 1), kE = Object.defineProperty, ma = (t, e) => kE(t, "name", {
      value: e,
      configurable: !0
    }), od = "rovingFocusGroup.onEntryFocus", WE = {
      bubbles: !1,
      cancelable: !0
    }, Uo = "RovingFocusGroup", [fd, Pg, PE] = Ws(Uo), [tT, rd] = he(Uo, [PE]), Wg = {
      Vertical: "vertical",
      Horizontal: "horizontal"
    }, eT = {
      LTR: "ltr",
      RTL: "rtl"
    }, [lT, nT] = tT(Uo), t1 = Zt.forwardRef(ma(function(e, l) {
      return (0, Gn.jsx)(fd.Provider, {
        scope: e.__scopeRovingFocusGroup,
        children: (0, Gn.jsx)(fd.Slot, {
          scope: e.__scopeRovingFocusGroup,
          children: (0, Gn.jsx)(aT, {
            ...e,
            ref: l
          })
        })
      })
    }, "RovingFocusGroup")), aT = Zt.forwardRef(ma(function(e, l) {
      let {
        __scopeRovingFocusGroup: n,
        orientation: a,
        loop: u = !1,
        dir: i,
        currentTabStopId: c,
        defaultCurrentTabStopId: o,
        onCurrentTabStopIdChange: r,
        onEntryFocus: d,
        preventScrollOnEntryFocus: h = !1,
        ...s
      } = e, v = Zt.useRef(null), S = Ut(l, v), T = da(i), [A, m] = Pe({
        prop: c,
        defaultProp: o ?? null,
        onChange: r,
        caller: Uo
      }), [f, y] = Zt.useState(!1), p = nd(d), N = Pg(n), R = Zt.useRef(!1), [O, M] = Zt.useState(0);
      return Zt.useEffect(() => {
        let B = v.current;
        if (B) return B.addEventListener(od, p), () => B.removeEventListener(od, p)
      }, [p]), (0, Gn.jsx)(lT, {
        scope: n,
        orientation: a,
        dir: T,
        loop: u,
        currentTabStopId: A,
        onItemFocus: Zt.useCallback(B => m(B), [m]),
        onItemShiftTab: Zt.useCallback(() => y(!0), []),
        onFocusableItemAdd: Zt.useCallback(() => M(B => B + 1), []),
        onFocusableItemRemove: Zt.useCallback(() => M(B => B - 1), []),
        children: (0, Gn.jsx)(Gt.div, {
          tabIndex: f || O === 0 ? -1 : 0,
          "data-orientation": a,
          ...s,
          ref: S,
          style: {
            outline: "none",
            ...e.style
          },
          onMouseDown: xt(e.onMouseDown, () => {
            R.current = !0
          }),
          onFocus: xt(e.onFocus, B => {
            let x = !R.current;
            if (B.target === B.currentTarget && x && !f) {
              let F = new CustomEvent(od, WE);
              if (B.currentTarget.dispatchEvent(F), !F.defaultPrevented) {
                let ye = N().filter(Kt => Kt.focusable),
                  ae = ye.find(Kt => Kt.active),
                  yt = ye.find(Kt => Kt.id === A),
                  ue = [ae, yt, ...ye].filter(Boolean).map(Kt => Kt.ref.current);
                sd(ue, h)
              }
            }
            R.current = !1
          }),
          onBlur: xt(e.onBlur, () => y(!1))
        })
      })
    }, "RovingFocusGroupImpl")), uT = "RovingFocusGroupItem", e1 = Zt.forwardRef(ma(function(e, l) {
      let {
        __scopeRovingFocusGroup: n,
        focusable: a = !0,
        active: u = !1,
        tabStopId: i,
        children: c,
        ...o
      } = e, r = Fl(), d = i || r, h = nT(uT, n), s = h.currentTabStopId === d, v = Pg(n), {
        onFocusableItemAdd: S,
        onFocusableItemRemove: T,
        currentTabStopId: A
      } = h, m = Fg();
      return Ht(() => {
        if (!(!m || !a)) return S(), () => T()
      }, [m, a, S, T]), Zt.useEffect(() => {
        if (!(m || !a)) return S(), () => T()
      }, [m, a, S, T]), (0, Gn.jsx)(fd.ItemSlot, {
        scope: n,
        id: d,
        focusable: a,
        active: u,
        children: (0, Gn.jsx)(Gt.span, {
          tabIndex: s ? 0 : -1,
          "data-orientation": h.orientation,
          ...o,
          ref: l,
          onMouseDown: xt(e.onMouseDown, f => {
            a ? h.onItemFocus(d) : f.preventDefault()
          }),
          onFocus: xt(e.onFocus, () => h.onItemFocus(d)),
          onKeyDown: xt(e.onKeyDown, f => {
            if (f.key === "Tab" && f.shiftKey) {
              h.onItemShiftTab();
              return
            }
            if (f.target !== f.currentTarget) return;
            let y = n1(f, h.orientation, h.dir);
            if (y !== void 0) {
              if (f.metaKey || f.ctrlKey || f.altKey || f.shiftKey) return;
              f.preventDefault();
              let N = v().filter(R => R.focusable).map(R => R.ref.current);
              if (y === "last") N.reverse();
              else if (y === "prev" || y === "next") {
                y === "prev" && N.reverse();
                let R = N.indexOf(f.currentTarget);
                N = h.loop ? a1(N, R + 1) : N.slice(R + 1)
              }
              setTimeout(() => sd(N))
            }
          }),
          children: typeof c == "function" ? c({
            isCurrentTabStop: s,
            hasTabStop: A != null
          }) : c
        })
      })
    }, "RovingFocusGroupItem")), iT = {
      ArrowLeft: "prev",
      ArrowUp: "prev",
      ArrowRight: "next",
      ArrowDown: "next",
      PageUp: "first",
      Home: "first",
      PageDown: "last",
      End: "last"
    };
    ma(l1, "getDirectionAwareKey");
    ma(n1, "getFocusIntent");
    ma(sd, "focusFirst");
    ma(a1, "wrapArray")
  });

  function i1(t, e) {
    return u1.useReducer((l, n) => e[l][n] ?? l, t)
  }

  function c1(t) {
    let [e, l] = ee.useState(), n = ee.useRef(null), a = ee.useRef(t), u = ee.useRef("none"), i = ee.useRef(void 0), c = t ? "mounted" : "unmounted", [o, r] = i1(c, {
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
    return ee.useEffect(() => {
      o === "mounted" ? (u.current = i.current ?? Su(n.current), i.current = void 0) : u.current = "none"
    }, [o]), Ht(() => {
      let d = n.current,
        h = a.current;
      if (h !== t) {
        let v = u.current,
          S = Su(d);
        t ? (i.current = S, r("MOUNT")) : S === "none" || d?.display === "none" ? r("UNMOUNT") : r(h && v !== S ? "ANIMATION_OUT" : "UNMOUNT"), a.current = t
      }
    }, [t, r]), Ht(() => {
      if (e) {
        let d, h = e.ownerDocument.defaultView ?? window,
          s = kl(S => {
            let A = Su(n.current).includes(CSS.escape(S.animationName));
            if (S.target === e && A && (r("ANIMATION_END"), !a.current)) {
              let m = e.style.animationFillMode;
              e.style.animationFillMode = "forwards", d = h.setTimeout(() => {
                e.style.animationFillMode === "forwards" && (e.style.animationFillMode = m)
              })
            }
          }, "handleAnimationEnd"),
          v = kl(S => {
            S.target === e && (u.current = Su(n.current))
          }, "handleAnimationStart");
        return e.addEventListener("animationstart", v), e.addEventListener("animationcancel", s), e.addEventListener("animationend", s), () => {
          h.clearTimeout(d), e.removeEventListener("animationstart", v), e.removeEventListener("animationcancel", s), e.removeEventListener("animationend", s)
        }
      } else r("ANIMATION_END")
    }, [e, r]), {
      isPresent: ["mounted", "unmountSuspended"].includes(o),
      ref: ee.useCallback(d => {
        if (d) {
          let h = getComputedStyle(d);
          n.current = h, i.current = Su(h)
        } else n.current = null;
        l(d)
      }, [])
    }
  }

  function md(t, e) {
    if (typeof t == "function") return t(e);
    t != null && (t.current = e)
  }

  function o1(...t) {
    let e = ee.useRef(t);
    return e.current = t, ee.useCallback(l => {
      let n = e.current,
        a = !1,
        u = n.map(i => {
          let c = md(i, l);
          return !a && typeof c == "function" && (a = !0), c
        });
      if (a) return () => {
        for (let i = 0; i < u.length; i++) {
          let c = u[i];
          typeof c == "function" ? c() : md(n[i], null)
        }
      }
    }, [])
  }

  function Su(t) {
    return t?.animationName || "none"
  }

  function f1(t) {
    let e = Object.getOwnPropertyDescriptor(t.props, "ref")?.get,
      l = e && "isReactWarning" in e && e.isReactWarning;
    return l ? t.ref : (e = Object.getOwnPropertyDescriptor(t, "ref")?.get, l = e && "isReactWarning" in e && e.isReactWarning, l ? t.props.ref : t.props.ref || t.ref)
  }
  var ee, u1, oT, kl, Ho, vd = Tt(() => {
    "use client";
    ee = Z(ut(), 1);
    Rl();
    u1 = Z(ut(), 1), oT = Object.defineProperty, kl = (t, e) => oT(t, "name", {
      value: e,
      configurable: !0
    });
    kl(i1, "useStateMachine");
    Ho = kl(t => {
      let {
        present: e,
        children: l
      } = t, n = c1(e), a = typeof l == "function" ? l({
        present: n.isPresent
      }) : ee.Children.only(l), u = o1(n.ref, f1(a));
      return typeof l == "function" || n.isPresent ? ee.cloneElement(a, {
        ref: u
      }) : null
    }, "Presence");
    kl(c1, "usePresence");
    kl(md, "setRef");
    kl(o1, "useStableComposedRefs");
    kl(Su, "getAnimationName");
    kl(f1, "getElementRef")
  });

  function gd(t, e) {
    return `${t}-trigger-${e}`
  }

  function bd(t, e) {
    return `${t}-content-${e}`
  }
  var Pl, Wl, fT, Eu, r1, hd, rT, aC, s1, sT, yd, d1, dT, m1, mT, Ri, vT, Mi, v1 = Tt(() => {
    "use client";
    Pl = Z(ut(), 1);
    yu();
    Un();
    dd();
    vd();
    gu();
    dd();
    Do();
    pu();
    Ni();
    Wl = Z(sl(), 1), fT = Object.defineProperty, Eu = (t, e) => fT(t, "name", {
      value: e,
      configurable: !0
    }), r1 = {
      Automatic: "automatic",
      Manual: "manual"
    }, hd = "Tabs", [rT, aC] = he(hd, [rd]), s1 = rd(), [sT, yd] = rT(hd), d1 = Pl.forwardRef(Eu(function(e, l) {
      let {
        __scopeTabs: n,
        value: a,
        onValueChange: u,
        defaultValue: i,
        orientation: c = "horizontal",
        dir: o,
        activationMode: r = r1.Automatic,
        ...d
      } = e, h = da(o), [s, v] = Pe({
        prop: a,
        onChange: u,
        defaultProp: i ?? "",
        caller: hd
      });
      return (0, Wl.jsx)(sT, {
        scope: n,
        baseId: Fl(),
        value: s,
        onValueChange: v,
        orientation: c,
        dir: h,
        activationMode: r,
        children: (0, Wl.jsx)(Gt.div, {
          dir: h,
          "data-orientation": c,
          ...d,
          ref: l
        })
      })
    }, "Tabs")), dT = "TabsList", m1 = Pl.forwardRef(Eu(function(e, l) {
      let {
        __scopeTabs: n,
        loop: a = !0,
        ...u
      } = e, i = yd(dT, n), c = s1(n);
      return (0, Wl.jsx)(t1, {
        asChild: !0,
        ...c,
        orientation: i.orientation,
        dir: i.dir,
        loop: a,
        children: (0, Wl.jsx)(Gt.div, {
          role: "tablist",
          "aria-orientation": i.orientation,
          ...u,
          ref: l
        })
      })
    }, "TabsList")), mT = "TabsTrigger", Ri = Pl.forwardRef(Eu(function(e, l) {
      let {
        __scopeTabs: n,
        value: a,
        disabled: u = !1,
        ...i
      } = e, c = yd(mT, n), o = s1(n), r = gd(c.baseId, a), d = bd(c.baseId, a), h = a === c.value;
      return (0, Wl.jsx)(e1, {
        asChild: !0,
        ...o,
        focusable: !u,
        active: h,
        children: (0, Wl.jsx)(Gt.button, {
          type: "button",
          role: "tab",
          "aria-selected": h,
          "aria-controls": d,
          "data-state": h ? "active" : "inactive",
          "data-disabled": u ? "" : void 0,
          disabled: u,
          id: r,
          ...i,
          ref: l,
          onMouseDown: xt(e.onMouseDown, s => {
            !u && s.button === 0 && s.ctrlKey === !1 ? (s.currentTarget.focus(), c.onValueChange(a)) : s.preventDefault()
          }),
          onKeyDown: xt(e.onKeyDown, s => {
            u || s.target !== s.currentTarget || [" ", "Enter"].includes(s.key) && c.onValueChange(a)
          }),
          onFocus: xt(e.onFocus, () => {
            let s = c.activationMode !== r1.Manual;
            !h && !u && s && c.onValueChange(a)
          })
        })
      })
    }, "TabsTrigger")), vT = "TabsContent", Mi = Pl.forwardRef(Eu(function(e, l) {
      let {
        __scopeTabs: n,
        value: a,
        forceMount: u,
        children: i,
        ...c
      } = e, o = yd(vT, n), r = gd(o.baseId, a), d = bd(o.baseId, a), h = a === o.value, s = Pl.useRef(h);
      return Pl.useEffect(() => {
        let v = requestAnimationFrame(() => s.current = !1);
        return () => cancelAnimationFrame(v)
      }, []), (0, Wl.jsx)(Ho, {
        present: u || h,
        children: ({
          present: v
        }) => (0, Wl.jsx)(Gt.div, {
          "data-state": h ? "active" : "inactive",
          "data-orientation": o.orientation,
          role: "tabpanel",
          "aria-labelledby": r,
          hidden: !v,
          id: d,
          tabIndex: 0,
          ...c,
          ref: l,
          style: {
            ...e.style,
            animationDuration: s.current ? "0s" : void 0
          },
          children: v && i
        })
      })
    }, "TabsContent"));
    Eu(gd, "makeTriggerId");
    Eu(bd, "makeContentId")
  });

  function pd(t) {
    let [e, l] = h1.useState(void 0);
    return Ht(() => {
      if (t) {
        l({
          width: t.offsetWidth,
          height: t.offsetHeight
        });
        let n = 0,
          a = new ResizeObserver(u => {
            if (!Array.isArray(u) || !u.length) return;
            let i = u[0];
            window.cancelAnimationFrame(n), n = window.requestAnimationFrame(() => {
              let c, o;
              if ("borderBoxSize" in i) {
                let r = i.borderBoxSize,
                  d = Array.isArray(r) ? r[0] : r;
                c = d.inlineSize, o = d.blockSize
              } else c = t.offsetWidth, o = t.offsetHeight;
              l({
                width: c,
                height: o
              })
            })
          });
        return a.observe(t, {
          box: "border-box"
        }), () => {
          window.cancelAnimationFrame(n), a.unobserve(t)
        }
      } else l(void 0)
    }, [t]), e
  }
  var h1, yT, gT, y1 = Tt(() => {
    h1 = Z(ut(), 1);
    Rl();
    yT = Object.defineProperty, gT = (t, e) => yT(t, "name", {
      value: e,
      configurable: !0
    });
    gT(pd, "useSize")
  });

  function g1(t) {
    let {
      __scopeSwitch: e,
      checked: l,
      children: n,
      defaultChecked: a,
      disabled: u,
      form: i,
      name: c,
      onCheckedChange: o,
      required: r,
      value: d = "on",
      internal_do_not_use_render: h
    } = t, [s, v] = Pe({
      prop: l,
      defaultProp: a ?? !1,
      onChange: o,
      caller: Sd
    }), [S, T] = qt.useState(null), [A, m] = qt.useState(null), [f, y] = qt.useState(null), p = S ? !!i || !!S.closest("form") : !0, N = {
      checked: s,
      setChecked: v,
      disabled: u,
      control: S,
      setControl: T,
      name: c,
      form: i,
      value: d,
      userClick: f,
      onUserClick: y,
      required: r,
      defaultChecked: a,
      isFormControl: p,
      bubbleInput: A,
      setBubbleInput: m
    };
    return (0, tl.jsx)(ST, {
      scope: e,
      ...N,
      children: S1(h) ? h(N) : n
    })
  }

  function S1(t) {
    return typeof t == "function"
  }

  function Td(t) {
    return t ? "checked" : "unchecked"
  }
  var qt, tl, bT, qn, Sd, pT, mC, ST, Ed, ET, TT, b1, CT, p1, _T, AT, E1 = Tt(() => {
    "use client";
    qt = Z(ut(), 1);
    yu();
    Hn();
    Un();
    pu();
    y1();
    gu();
    tl = Z(sl(), 1), bT = Object.defineProperty, qn = (t, e) => bT(t, "name", {
      value: e,
      configurable: !0
    }), Sd = "Switch", [pT, mC] = he(Sd), [ST, Ed] = pT(Sd);
    qn(g1, "SwitchProvider");
    ET = "SwitchTrigger", TT = qt.forwardRef(qn(function({
      __scopeSwitch: e,
      onClick: l,
      ...n
    }, a) {
      let {
        control: u,
        form: i,
        value: c,
        disabled: o,
        checked: r,
        required: d,
        setControl: h,
        setChecked: s,
        onUserClick: v,
        isFormControl: S,
        bubbleInput: T
      } = Ed(ET, e), A = Ut(a, h), m = qt.useRef(r);
      return qt.useEffect(() => {
        let f = i ? u?.ownerDocument.getElementById(i) : u?.form;
        if (f instanceof HTMLFormElement) {
          let y = qn(() => s(m.current), "reset");
          return f.addEventListener("reset", y), () => f.removeEventListener("reset", y)
        }
      }, [u, i, s]), (0, tl.jsx)(Gt.button, {
        type: "button",
        role: "switch",
        "aria-checked": r,
        "aria-required": d,
        "data-state": Td(r),
        "data-disabled": o ? "" : void 0,
        disabled: o,
        value: c,
        ...n,
        ref: A,
        onClick: xt(l, f => {
          let y = f.isPropagationStopped();
          v({
            requestedChecked: !r,
            hasConsumerStoppedPropagation: y
          }), s(p => !p), T && S && (y || f.stopPropagation())
        })
      })
    }, "SwitchTrigger")), b1 = qt.forwardRef(qn(function(e, l) {
      let {
        __scopeSwitch: n,
        name: a,
        checked: u,
        defaultChecked: i,
        required: c,
        disabled: o,
        value: r,
        onCheckedChange: d,
        form: h,
        ...s
      } = e;
      return (0, tl.jsx)(g1, {
        __scopeSwitch: n,
        checked: u,
        defaultChecked: i,
        disabled: o,
        required: c,
        onCheckedChange: d,
        name: a,
        form: h,
        value: r,
        internal_do_not_use_render: ({
          isFormControl: v
        }) => (0, tl.jsxs)(tl.Fragment, {
          children: [(0, tl.jsx)(TT, {
            ...s,
            ref: l,
            __scopeSwitch: n
          }), v && (0, tl.jsx)(AT, {
            __scopeSwitch: n
          })]
        })
      })
    }, "Switch")), CT = "SwitchThumb", p1 = qt.forwardRef(qn(function(e, l) {
      let {
        __scopeSwitch: n,
        ...a
      } = e, u = Ed(CT, n);
      return (0, tl.jsx)(Gt.span, {
        "data-state": Td(u.checked),
        "data-disabled": u.disabled ? "" : void 0,
        ...a,
        ref: l
      })
    }, "SwitchThumb")), _T = "SwitchBubbleInput", AT = qt.forwardRef(qn(function({
      __scopeSwitch: e,
      onClick: l,
      ...n
    }, a) {
      let {
        control: u,
        userClick: i,
        checked: c,
        defaultChecked: o,
        required: r,
        disabled: d,
        name: h,
        value: s,
        form: v,
        bubbleInput: S,
        setBubbleInput: T
      } = Ed(_T, e), A = Ut(a, T), m = pd(u), f = qt.useRef(!1), y = qt.useRef(c), p = qt.useRef(i), N = qt.useRef(null);
      qt.useEffect(() => {
        let O = S;
        if (!O) return;
        let M = window.HTMLInputElement.prototype,
          x = Object.getOwnPropertyDescriptor(M, "checked").set;
        if (!x) return;
        let F = y.current !== c;
        y.current = c;
        let ye = i !== null && i !== p.current;
        if (p.current = i, ye) N.current = F ? null : i, F && x.call(O, c), O.dispatchEvent(new Event("click", {
          bubbles: !i.hasConsumerStoppedPropagation
        }));
        else if (F) {
          let ae = N.current;
          N.current = null;
          let yt = ae?.requestedChecked === c;
          f.current = !0, x.call(O, c), O.dispatchEvent(new Event("click", {
            bubbles: !(yt && ae.hasConsumerStoppedPropagation)
          })), f.current = !1
        }
      }, [S, c, i]);
      let R = qt.useRef(c);
      return (0, tl.jsx)(Gt.input, {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: o ?? R.current,
        required: r,
        disabled: d,
        name: h,
        value: s,
        form: v,
        ...n,
        tabIndex: -1,
        ref: A,
        onClick: xt(l, O => {
          f.current && O.stopPropagation()
        }),
        style: {
          ...n.style,
          ...m,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          transform: "translateX(-100%)"
        }
      })
    }, "SwitchBubbleInput"));
    qn(S1, "isFunction");
    qn(Td, "getState")
  });

  function wo(t) {
    return t ? "open" : "closed"
  }
  var le, va, OT, Di, Cd, zT, _d, RT, Ad, T1, MT, C1, _1, A1, DT, Nd = Tt(() => {
    "use client";
    le = Z(ut(), 1);
    yu();
    Un();
    pu();
    Rl();
    Hn();
    gu();
    vd();
    Ni();
    va = Z(sl(), 1), OT = Object.defineProperty, Di = (t, e) => OT(t, "name", {
      value: e,
      configurable: !0
    }), Cd = "Collapsible", [zT, _d] = he(Cd), [RT, Ad] = zT(Cd), T1 = le.forwardRef(Di(function(e, l) {
      let {
        __scopeCollapsible: n,
        open: a,
        defaultOpen: u,
        disabled: i,
        onOpenChange: c,
        ...o
      } = e, [r, d] = Pe({
        prop: a,
        defaultProp: u ?? !1,
        onChange: c,
        caller: Cd
      });
      return (0, va.jsx)(RT, {
        scope: n,
        disabled: i,
        contentId: Fl(),
        open: r,
        onOpenToggle: le.useCallback(() => d(h => !h), [d]),
        children: (0, va.jsx)(Gt.div, {
          "data-state": wo(r),
          "data-disabled": i ? "" : void 0,
          ...o,
          ref: l
        })
      })
    }, "Collapsible")), MT = "CollapsibleTrigger", C1 = le.forwardRef(Di(function(e, l) {
      let {
        __scopeCollapsible: n,
        ...a
      } = e, u = Ad(MT, n);
      return (0, va.jsx)(Gt.button, {
        type: "button",
        "aria-controls": u.open ? u.contentId : void 0,
        "aria-expanded": u.open || !1,
        "data-state": wo(u.open),
        "data-disabled": u.disabled ? "" : void 0,
        disabled: u.disabled,
        ...a,
        ref: l,
        onClick: xt(e.onClick, u.onOpenToggle)
      })
    }, "CollapsibleTrigger")), _1 = "CollapsibleContent", A1 = le.forwardRef(Di(function(e, l) {
      let {
        forceMount: n,
        ...a
      } = e, u = Ad(_1, e.__scopeCollapsible);
      return (0, va.jsx)(Ho, {
        present: n || u.open,
        children: ({
          present: i
        }) => (0, va.jsx)(DT, {
          ...a,
          ref: l,
          present: i
        })
      })
    }, "CollapsibleContent")), DT = le.forwardRef(Di(function(e, l) {
      let {
        __scopeCollapsible: n,
        present: a,
        children: u,
        ...i
      } = e, c = Ad(_1, n), [o, r] = le.useState(a), d = le.useRef(null), h = Ut(l, d), s = le.useRef(0), v = s.current, S = le.useRef(0), T = S.current, A = c.open || o, m = le.useRef(A), f = le.useRef(void 0);
      return le.useEffect(() => {
        let y = requestAnimationFrame(() => m.current = !1);
        return () => cancelAnimationFrame(y)
      }, []), Ht(() => {
        let y = d.current;
        if (y) {
          f.current = f.current || {
            transitionDuration: y.style.transitionDuration,
            animationName: y.style.animationName
          }, y.style.transitionDuration = "0s", y.style.animationName = "none";
          let p = y.getBoundingClientRect();
          s.current = p.height, S.current = p.width, m.current || (y.style.transitionDuration = f.current.transitionDuration, y.style.animationName = f.current.animationName), r(a)
        }
      }, [c.open, a]), (0, va.jsx)(Gt.div, {
        "data-state": wo(c.open),
        "data-disabled": c.disabled ? "" : void 0,
        id: c.contentId,
        hidden: !A,
        ...i,
        ref: h,
        style: {
          "--radix-collapsible-content-height": v ? `${v}px` : void 0,
          "--radix-collapsible-content-width": T ? `${T}px` : void 0,
          ...e.style
        },
        children: A && u
      })
    }, "CollapsibleContentImpl"));
    Di(wo, "getState")
  });

  function wd(t) {
    return t ? "open" : "closed"
  }
  var ne, Yt, UT, qe, HT, xi, wT, Ml, BT, zd, GT, qT, Bo, DC, Rd, O1, z1, YT, R1, VT, LT, jT, XT, Go, M1, Od, QT, Md, Dd, ZT, xd, N1, Ud, KT, Hd, D1 = Tt(() => {
    "use client";
    ne = Z(ut(), 1);
    Un();
    ed();
    Hn();
    yu();
    pu();
    gu();
    Nd();
    Nd();
    Ni();
    Do();
    Yt = Z(sl(), 1), UT = Object.defineProperty, qe = (t, e) => UT(t, "name", {
      value: e,
      configurable: !0
    }), HT = {
      Single: "single",
      Multiple: "multiple"
    }, xi = {
      Vertical: "vertical",
      Horizontal: "horizontal"
    }, wT = {
      LTR: "ltr",
      RTL: "rtl"
    }, Ml = "Accordion", BT = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [zd, {
      useGetCollection: GT,
      createCollectionScope: qT
    }] = td(Ml), [Bo, DC] = he(Ml, [qT, _d]), Rd = _d(), O1 = ne.forwardRef(qe(function(e, l) {
      let {
        type: n,
        ...a
      } = e, u = a, i = a;
      return (0, Yt.jsx)(zd.Provider, {
        scope: e.__scopeAccordion,
        children: n === HT.Multiple ? (0, Yt.jsx)(jT, {
          ...i,
          ref: l
        }) : (0, Yt.jsx)(LT, {
          ...u,
          ref: l
        })
      })
    }, "Accordion")), [z1, YT] = Bo(Ml), [R1, VT] = Bo(Ml, {
      collapsible: !1
    }), LT = ne.forwardRef(qe(function(e, l) {
      let {
        value: n,
        defaultValue: a,
        onValueChange: u = qe(() => {}, "onValueChange"),
        collapsible: i = !1,
        ...c
      } = e, [o, r] = Pe({
        prop: n,
        defaultProp: a ?? "",
        onChange: u,
        caller: Ml
      });
      return (0, Yt.jsx)(z1, {
        scope: e.__scopeAccordion,
        value: ne.useMemo(() => o ? [o] : [], [o]),
        onItemOpen: r,
        onItemClose: ne.useCallback(() => i && r(""), [i, r]),
        children: (0, Yt.jsx)(R1, {
          scope: e.__scopeAccordion,
          collapsible: i,
          children: (0, Yt.jsx)(M1, {
            ...c,
            ref: l
          })
        })
      })
    }, "AccordionImplSingle")), jT = ne.forwardRef(qe(function(e, l) {
      let {
        value: n,
        defaultValue: a,
        onValueChange: u = qe(() => {}, "onValueChange"),
        ...i
      } = e, [c, o] = Pe({
        prop: n,
        defaultProp: a ?? [],
        onChange: u,
        caller: Ml
      }), r = ne.useCallback(h => o((s = []) => [...s, h]), [o]), d = ne.useCallback(h => o((s = []) => s.filter(v => v !== h)), [o]);
      return (0, Yt.jsx)(z1, {
        scope: e.__scopeAccordion,
        value: c,
        onItemOpen: r,
        onItemClose: d,
        children: (0, Yt.jsx)(R1, {
          scope: e.__scopeAccordion,
          collapsible: !0,
          children: (0, Yt.jsx)(M1, {
            ...i,
            ref: l
          })
        })
      })
    }, "AccordionImplMultiple")), [XT, Go] = Bo(Ml), M1 = ne.forwardRef(qe(function(e, l) {
      let {
        __scopeAccordion: n,
        disabled: a,
        dir: u,
        orientation: i = xi.Vertical,
        ...c
      } = e, o = ne.useRef(null), r = Ut(o, l), d = GT(n), s = da(u) === wT.LTR, v = xt(e.onKeyDown, S => {
        if (!BT.includes(S.key)) return;
        let T = d(),
          A = S.target,
          m = T.filter(([, x]) => !x.element.disabled),
          f = m.findIndex(([, x]) => x.element === A),
          y = m.size;
        if (f === -1) return;
        S.preventDefault();
        let p = f,
          N = 0,
          R = y - 1,
          O = qe(() => {
            p = f + 1, p > R && (p = N)
          }, "moveNext"),
          M = qe(() => {
            p = f - 1, p < N && (p = R)
          }, "movePrev");
        switch (S.key) {
          case "Home":
            p = N;
            break;
          case "End":
            p = R;
            break;
          case "ArrowRight":
            i === xi.Horizontal && (s ? O() : M());
            break;
          case "ArrowDown":
            i === xi.Vertical && O();
            break;
          case "ArrowLeft":
            i === xi.Horizontal && (s ? M() : O());
            break;
          case "ArrowUp":
            i === xi.Vertical && M();
            break
        }
        let B = p % y;
        m.at(B)?.element.focus()
      });
      return (0, Yt.jsx)(XT, {
        scope: n,
        disabled: a,
        direction: u,
        orientation: i,
        children: (0, Yt.jsx)(zd.Slot, {
          scope: n,
          children: (0, Yt.jsx)(Gt.div, {
            ...c,
            "data-orientation": i,
            ref: r,
            onKeyDown: a ? void 0 : v
          })
        })
      })
    }, "AccordionImpl")), Od = "AccordionItem", [QT, Md] = Bo(Od), Dd = ne.forwardRef(qe(function(e, l) {
      let {
        __scopeAccordion: n,
        value: a,
        ...u
      } = e, i = Go(Od, n), c = YT(Od, n), o = Rd(n), r = Fl(), d = a && c.value.includes(a) || !1, h = i.disabled || e.disabled;
      return (0, Yt.jsx)(QT, {
        scope: n,
        open: d,
        disabled: h,
        triggerId: r,
        children: (0, Yt.jsx)(T1, {
          "data-orientation": i.orientation,
          "data-state": wd(d),
          ...o,
          ...u,
          ref: l,
          disabled: h,
          open: d,
          onOpenChange: s => {
            s ? c.onItemOpen(a) : c.onItemClose(a)
          }
        })
      })
    }, "AccordionItem")), ZT = "AccordionHeader", xd = ne.forwardRef(qe(function(e, l) {
      let {
        __scopeAccordion: n,
        ...a
      } = e, u = Go(Ml, n), i = Md(ZT, n);
      return (0, Yt.jsx)(Gt.h3, {
        "data-orientation": u.orientation,
        "data-state": wd(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        ...a,
        ref: l
      })
    }, "AccordionHeader")), N1 = "AccordionTrigger", Ud = ne.forwardRef(qe(function(e, l) {
      let {
        __scopeAccordion: n,
        ...a
      } = e, u = Go(Ml, n), i = Md(N1, n), c = VT(N1, n), o = Rd(n);
      return (0, Yt.jsx)(zd.ItemSlot, {
        scope: n,
        children: (0, Yt.jsx)(C1, {
          "aria-disabled": i.open && !c.collapsible || void 0,
          "data-orientation": u.orientation,
          id: i.triggerId,
          ...o,
          ...a,
          ref: l
        })
      })
    }, "AccordionTrigger")), KT = "AccordionContent", Hd = ne.forwardRef(qe(function(e, l) {
      let {
        __scopeAccordion: n,
        ...a
      } = e, u = Go(Ml, n), i = Md(KT, n), c = Rd(n);
      return (0, Yt.jsx)(A1, {
        role: "region",
        "aria-labelledby": i.triggerId,
        "data-orientation": u.orientation,
        ...c,
        ...a,
        ref: l,
        style: {
          "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
          "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
          ...e.style
        }
      })
    }, "AccordionContent"));
    qe(wd, "getState")
  });
  var IT = al(() => {
    var g = Z(ut()),
      x1 = Z(sg());
    v1();
    E1();
    D1();
    (() => {
      "use strict";
      if (document.getElementById("twh-host")) return;
      let t = "twh.nick.",
        e = "twh.black.nick.",
        l = "twh.signal",
        n = "twh.settings",
        a = "twh.black.settings",
        u = {
          enabled: !0,
          chat: !1,
          bg: "#9146ff",
          opacity: 18,
          textEnabled: !1,
          text: "#ffffff",
          borderEnabled: !1,
          border: "#bf94ff",
          borderWidth: 1,
          radius: 4,
          weight: "inherit",
          underline: !1
        },
        i = {
          bg: "#e56458",
          opacity: 22,
          textEnabled: !1,
          text: "#ffffff",
          borderEnabled: !1,
          border: "#e56458",
          borderWidth: 1,
          radius: 4,
          weight: "inherit",
          underline: !1
        },
        c = {
          ...u
        },
        o = {
          ...i
        },
        r = new Set,
        d = new Set,
        h = () => {},
        s = "",
        v = !0,
        S = null,
        T = {
          started: new Date().toISOString(),
          tracing: !1,
          events: [],
          mutations: 0,
          roots: 0,
          scanned: 0,
          marked: 0,
          unmarked: 0,
          runs: 0,
          lastMs: 0,
          maxMs: 0,
          errors: 0
        };

      function A(b, E, _ = !1) {
        _ && !T.tracing || (T.events.push({
          time: new Date().toLocaleTimeString(),
          kind: b,
          message: E
        }), T.events.length > 250 && T.events.shift())
      }

      function m(b, E) {
        T.errors++, A("\u041E\u0428\u0418\u0411\u041A\u0410", `${b}: ${String(E?.message||E)}`), console.error("[Twitch Watchlist]", b, E)
      }

      function f(b, E) {
        v = !1, s = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 Tampermonkey. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B; \u043D\u0435 \u043F\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u043A\u0440\u0438\u043F\u0442 \u0434\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0439 \u043A\u043E\u043F\u0438\u0438.", m(b, E), ll(), h()
      }
      A("\u0421\u0422\u0410\u0420\u0422", "\u0417\u0430\u043F\u0443\u0441\u043A \u0434\u0432\u0438\u0436\u043A\u0430. \u041B\u043E\u0433\u0438 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.");

      function y() {
        try {
          let b = GM_listValues(),
            E = new Set,
            _ = new Set;
          for (let z of b) z.startsWith(t) && GM_getValue(z, !1) === !0 ? E.add(z.slice(t.length)) : z.startsWith(e) && GM_getValue(z, !1) === !0 && _.add(z.slice(e.length));
          r = E, d = _
        } catch (b) {
          f("\u0427\u0442\u0435\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u043E\u0432", b)
        }
      }
      try {
        c = {
          ...u,
          ...GM_getValue(n, {})
        }, o = {
          ...i,
          ...GM_getValue(a, {})
        }
      } catch (b) {
        f("\u0427\u0442\u0435\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A", b)
      }

      function p() {
        GM_setValue(l, `${Date.now()}-${Math.random()}`)
      }

      function N(b) {
        let E = b.trim().replace(/^@/, "").toLowerCase();
        return /^[a-z0-9_]{1,25}$/.test(E) ? E : null
      }

      function R(b) {
        return b === "black" ? d : r
      }

      function O(b) {
        return b === "black" ? e : t
      }

      const whiteOrderPrefix='twh.white.order.v1.';
      let whiteOrderSequence=0;
      function markWhiteAdded(login) { GM_setValue(whiteOrderPrefix+login, {time:Date.now(),sequence:++whiteOrderSequence}); }
      function forgetWhiteOrder(login) { GM_deleteValue(whiteOrderPrefix+login); }
      function sortedList(kind) {
        const names=[...R(kind)];
        return kind === 'white' ? apiIntegration.sortedWhite(names) : names.sort((a,b)=>a.localeCompare(b));
      }
      function M(b, E = "white") {
        let _ = 0,
          z = 0,
          D = 0,
          H = [],
          J = !1;
        if (!v) return {
          added: _,
          duplicates: z,
          overlap: D,
          invalid: H,
          failed: !0
        };
        let ot = R(E),
          I = R(E === "black" ? "white" : "black"),
          bt = O(E),
          fe = O(E === "black" ? "white" : "black");
        try {
          for (let U of b) {
            if (!U.trim()) continue;
            let L = N(U);
            if (!L) {
              H.push(U.trim());
              continue
            }
            if (ot.has(L) || GM_getValue(bt + L, !1) === !0) {
              ot.add(L), z++;
              if (I.has(L) || GM_getValue(fe + L, !1) === !0) {D++; GM_setValue(fe + L, !1); I.delete(L); apiIntegration.enqueueList(L, E); p(); Ye();}
              continue
            }(I.has(L) || GM_getValue(fe + L, !1) === !0) && (D++, GM_setValue(fe + L, !1), I.delete(L)), GM_setValue(bt + L, !0), ot.add(L), E === "white" ? markWhiteAdded(L) : forgetWhiteOrder(L), apiIntegration.enqueueList(L, E), _++
          }
          _ && (p(), Ye())
        } catch (U) {
          if (J = !0, f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0438\u043A\u043E\u0432", U), _) {
            try {
              p()
            } catch {}
            Ye()
          }
        }
        return A("\u0421\u041F\u0418\u0421\u041E\u041A", `${E}: \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E ${_}; \u0434\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u043E\u0432 ${z}; \u043D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0445 ${H.length}.`), ll(), h(), {
          added: _,
          duplicates: z,
          overlap: D,
          invalid: H,
          failed: J
        }
      }

      function B(b, E = "white") {
        if (v) try {
          return GM_setValue(O(E) + b, !1), R(E).delete(b), E === "white" && forgetWhiteOrder(b), apiIntegration.enqueueList(b, null), p(), A("\u0421\u041F\u0418\u0421\u041E\u041A", `\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0438\u0437 ${E}.`), Ye(), ll(), h(), !0
        } catch (_) {
          return f("\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043D\u0438\u043A\u0430", _), Ye(), ll(), h(), !1
        }
      }

      function x(b) {
        if (!v) return;
        let E = {
          ...c,
          ...b
        };
        try {
          GM_setValue(n, E);
          let _ = c.enabled !== E.enabled || c.chat !== E.chat;
          c = E, be(), _ && Ye(), h()
        } catch (_) {
          f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A", _)
        }
      }

      function F(b) {
        if (!v) return;
        let E = {
          ...o,
          ...b
        };
        try {
          GM_setValue(a, E), o = E, be(), h()
        } catch (_) {
          f("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F blacklist", _)
        }
      }
      y();
      let ye = new Set("directory downloads jobs p search settings subscriptions inventory drops videos clips collections following friends messages wallet turbo login signup products store channel browse moderation popout moderator creator dashboard team tags embed".split(" "));

      function ae(b) {
        try {
          let E = new URL(b.href, location.href);
          if (!/^(?:www\.|m\.)?twitch\.tv$/i.test(E.hostname)) return null;
          let _ = E.pathname.match(/^\/([a-z0-9_]{1,25})\/?$/i);
          if (!_) return null;
          let z = _[1].toLowerCase();
          return ye.has(z) ? null : z
        } catch {
          return null
        }
      }
      let yt = "data-twh-watched",
        ge = 'a[href], [data-a-target="side-nav-title"], [data-a-target="chat-message-username"]',
        ue = document.createElement("style");
      ue.id = "twh-style", document.head.append(ue);

      function Kt(b) {
        let E = /^#[a-f\d]{6}$/i.test(b) ? b : "#9146ff";
        return [1, 3, 5].map(_ => parseInt(E.slice(_, _ + 2), 16)).join(",")
      }

      function el(b, E) {
        let _ = Math.max(0, Math.min(100, Number(b.opacity) || 0)) / 100,
          z = Math.max(0, Math.min(4, Number(b.borderWidth) || 0)),
          D = Math.max(0, Math.min(16, Number(b.radius) || 0)),
          H = `:root body [${yt}="${E}"][${yt}][${yt}]`,
          J = `${b.textEnabled?`color:rgb(${Kt(b.text)}) !important;`:""}${b.weight==="bold"?"font-weight:700 !important;":""}${b.underline?"text-decoration:underline !important;":""}`;
        return `${H}{width:fit-content !important;max-width:100% !important;background-color:rgba(${Kt(b.bg)},${_}) !important;${b.borderEnabled?`box-shadow:inset 0 0 0 ${z}px rgb(${Kt(b.border)}) !important;`:""}border-radius:${D}px !important;${J}box-decoration-break:clone;-webkit-box-decoration-break:clone;} ${H} *{${J}}`
      }

      function be() {
        ue.textContent = el(c, "white") + el(o, "black")
      }

      function nt(b) {
        return c.enabled && b ? d.has(b) ? "black" : r.has(b) ? "white" : null : null
      }

      function gt(b, E) {
        if (!b || !b.isConnected) return;
        let _ = nt(E),
          z = b.getAttribute(yt);
        _ ? z !== _ && (b.setAttribute(yt, _), T.marked++, A("\u0421\u041E\u0412\u041F\u0410\u0414\u0415\u041D\u0418\u0415", `${_}: ${E} / ${b.tagName.toLowerCase()}`, !0)) : z !== null && (b.removeAttribute(yt), T.unmarked++, A("\u0421\u041D\u042F\u0422\u041E", b.tagName.toLowerCase(), !0))
      }

      function Dl(b) {
        let E = ae(b),
          _ = null,
          z = "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430",
          D = b.querySelector('[data-a-target="side-nav-title"]');
        return D ? (_ = D, z = "\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C") : b.matches('[data-a-target="preview-card-channel-link"]') ? (_ = Array.from(b.querySelectorAll("p[title]")).find(H => H.textContent.trim() && !H.closest('[data-a-target="preview-card-title-link"]')) || null, z = _ ? "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043A\u0430\u043D\u0430\u043B\u0430" : "\u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u043D\u0438\u043A\u0430") : E && !b.querySelector("img,svg,button") && b.textContent.trim().toLowerCase() === E && (_ = Array.from(b.querySelectorAll("h1,h2,h3,h4,p,span")).reverse().find(H => H.textContent.trim().toLowerCase() === E && H.children.length === 0) || b, z = "\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u043A\u0430\u043D\u0430\u043B\u0430"), E || (z = "\u041D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u043A\u0430\u043D\u0430\u043B"), {
          login: E,
          target: _,
          reason: z
        }
      }

      function Yn(b) {
        if (!(b instanceof Element)) return;
        if (b.matches('[data-a-target="chat-message-username"]')) {
          let z = b.getAttribute("data-a-user") || b.textContent;
          gt(b, c.chat ? N(z) : null);
          return
        }
        if (b.matches('[data-a-target="side-nav-title"]')) {
          let z = b.closest("a[href]");
          gt(b, z ? ae(z) : N(b.textContent));
          return
        }
        if (!b.matches("a[href]")) return;
        if (b.closest('[data-a-target="side-nav-title"]')) {
          gt(b, null);
          return
        }
        let {
          login: E,
          target: _
        } = Dl(b);
        for (let z of b.querySelectorAll(`[${yt}]`)) z !== _ && !z.matches('[data-a-target="chat-message-username"]') && gt(z, null);
        twhHideCard(b, E), b !== _ && gt(b, null), _ && gt(_, E), S?.anchor === b && ll(), b.querySelector(":scope > h1") && H1(b, E)
      }
      let Bd = location.pathname;

      function qo() {
        let b = location.pathname.match(/^\/([a-z0-9_]{1,25})\/?$/i);
        if (!b) return null;
        let E = b[1].toLowerCase();
        return ye.has(E) ? null : E
      }

      function ll() {
        if (S) {
          if (!S.host.isConnected || !S.anchor.isConnected || qo() !== S.name || ae(S.anchor) !== S.name) {
            S.host.remove(), S = null;
            return
          }
          if (S.minerDot) {
            let state=apiIntegration.minerStatus(S.name), kind=state === "В майнере" ? "present" : state === "Не в майнере" ? "absent" : "unknown";
            S.minerDot.className="miner-dot " + kind; S.minerDot.title=state; S.minerDot.setAttribute("aria-label",state); S.minerDot.replaceChildren(...(kind === "unknown" ? [twhIconNode("q"), twhTextNode("?")] : []));
          }
          for (let [b, E] of Object.entries(S.buttons)) {
            let _ = R(b).has(S.name);
            E.setAttribute("aria-pressed", String(_)), E.replaceChildren(twhIconNode(_ ? "check" : "plus", "sm"), twhIconNode(b === "white" ? "shield" : "ban"), twhTextNode((_ ? "✓ " : "+ ") + (b === "white" ? "Whitelist" : "Blacklist"))), E.title = (_ ? "Канал в " : "Перенести канал в ") + (b === "white" ? "whitelist" : "blacklist"), E.setAttribute("aria-label", E.title), E.disabled = !v
          }
        }
      }

      function U1(b, E) {
        if (!v) return !1;
        let _ = R(E),
          z = R(E === "white" ? "black" : "white"),
          D = O(E) + b,
          H = O(E === "white" ? "black" : "white") + b,
          J = !1;
        try {
          return GM_getValue(D, !1) !== !0 && (GM_setValue(D, !0), J = !0), _.add(b), GM_getValue(H, !1) === !0 && (GM_setValue(H, !1), J = !0), z.delete(b), J && (apiIntegration.enqueueList(b, E), p(), Ye()), A("\u0421\u041F\u0418\u0421\u041E\u041A", `\u041F\u0435\u0440\u0435\u043D\u043E\u0441 ${b} \u0432 ${E}.`, !0), ll(), h(), !0
        } catch (ot) {
          if (f("\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u043F\u0438\u0441\u043A\u0430\u043C\u0438", ot), J) {
            try {
              p()
            } catch {}
            Ye()
          }
          return ll(), h(), !1
        }
      }

      function H1(b, E) {
        if (!E || E !== qo() || !b.querySelector(":scope > h1") || !b.parentElement || S && (ll(), S?.host.isConnected)) return;
        let _ = document.createElement("span");
        _.setAttribute("data-twh-channel-actions", ""), _.setAttribute("data-icons", twhIconsOn() ? "on" : "off"), _.style.cssText = "display:inline-flex;vertical-align:middle;margin-inline-start:8px;max-width:100%;min-width:0;flex-shrink:1;";
        let z = _.attachShadow({
            mode: "open"
          }),
          D = document.createElement("style");
        D.textContent = ":host{font:12px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;color-scheme:dark}*{box-sizing:border-box}.controls{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;max-width:100%}button{min-height:30px;padding:4px 8px;border:1px solid #62616a;border-radius:6px;background:#242329;color:#eee;font:600 12px/1.3 system-ui,-apple-system,Segoe UI,sans-serif;white-space:nowrap;cursor:pointer}button:hover{background:#38343e;border-color:#bbb}button:focus-visible{outline:2px solid #bf94ff;outline-offset:2px}button[aria-pressed=true][data-kind=white]{background:#3a2b4d;border-color:#ad7bed;color:#fff}button[aria-pressed=true][data-kind=black]{background:#4c292a;border-color:#ef8f87;color:#fff}button:disabled{opacity:.55;cursor:not-allowed}.miner-dot{display:inline-flex;width:12px;height:12px;flex:none;border-radius:50%;align-items:center;justify-content:center;font:700 9px/1 system-ui}.miner-dot.present{background:#32bf70}.miner-dot.absent{background:#858585}.miner-dot.unknown{border:1px solid #aaa;color:#eee}.miner-dot:focus-visible{outline:2px solid #bf94ff;outline-offset:3px}.status{color:#ffc2bc;font:12px/1.3 system-ui;flex-basis:100%;max-width:280px;white-space:normal}.status:empty{display:none}.ic{display:inline-block;flex:none;width:15px;height:15px;vertical-align:middle}.ic.sm{width:12px;height:12px}.miner-dot .ic{width:9px;height:9px;stroke-width:3}button{display:inline-flex;align-items:center;gap:4px}:host([data-icons=off]) .ic{display:none!important}:host(:not([data-icons=off])) .ic-tx{display:none!important}", z.append(D);
        let H = document.createElement("span");
        H.className = "controls";
        let J = document.createElement("span");
        J.className = "status", J.setAttribute("role", "status");
        let ot = {};
        for (let I of ["white", "black"]) {
          let bt = document.createElement("button");
          bt.type = "button", bt.dataset.kind = I, bt.title = I === "white" ? "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043A\u0430\u043D\u0430\u043B \u0432 whitelist" : "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043A\u0430\u043D\u0430\u043B \u0432 blacklist", bt.setAttribute("aria-label", bt.title), bt.addEventListener("click", fe => {
            if (fe.preventDefault(), fe.stopPropagation(), qo() !== E || ae(b) !== E) {
              J.textContent = "\u041A\u0430\u043D\u0430\u043B \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.";
              return
            }
            J.textContent = "", U1(E, I) || (J.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043A\u0438.")
          }), ot[I] = bt, H.append(bt)
        }
        let minerDot=document.createElement("span"); minerDot.setAttribute("role","img"); minerDot.tabIndex=0; H.append(minerDot);
        H.append(J), z.append(H), b.insertAdjacentElement("afterend", _), S = {
          host: _,
          anchor: b,
          name: E,
          buttons: ot,
          status: J,
          minerDot
        }, ll(), apiIntegration.refreshMiner(), A("\u0418\u041D\u0422\u0415\u0420\u0424\u0415\u0419\u0421", `\u041A\u043D\u043E\u043F\u043A\u0438 \u043A\u0430\u043D\u0430\u043B\u0430 ${E} \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.`, !0)
      }

      function Yo() {
        Bd !== location.pathname && (Bd = location.pathname, ll(), Ye(), h())
      }
      window.addEventListener("popstate", Yo), window.addEventListener("hashchange", Yo);
      let tn = new Set,
        Ui = 0,
        nl = [],
        xl = 0;

      function Tu(b) {
        !(b instanceof Element) || b.id === "twh-host" || b.closest("#twh-host") || b.matches("[data-twh-channel-actions]") || (tn.add(b), Ui || (Ui = setTimeout(Gd, 40)))
      }

      function Gd() {
        Ui = 0;
        let b = performance.now(),
          E = 0;
        try {
          for (; performance.now() - b < 8;) {
            if (xl >= nl.length) {
              if (nl = [], xl = 0, !tn.size) break;
              let z = tn.values().next().value;
              if (tn.delete(z), !z.isConnected) continue;
              T.roots++, z.matches(ge) && nl.push(z);
              for (let D of z.querySelectorAll(ge)) nl.push(D)
            }
            if (xl < nl.length) {
              let z = nl[xl++];
              z.isConnected && (Yn(z), T.scanned++, E++)
            }
          }
        } catch (z) {
          m("\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 DOM", z), nl = [], xl = 0
        }
        let _ = performance.now() - b;
        T.runs++, T.lastMs = _, T.maxMs = Math.max(T.maxMs, _), E && A("\u0421\u041A\u0410\u041D", `${E} \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432, ${_.toFixed(1)} \u043C\u0441; \u043E\u0447\u0435\u0440\u0435\u0434\u044C: ${tn.size+nl.length-xl}`, !0), (tn.size || xl < nl.length) && (Ui = setTimeout(Gd, 0))
      }

      function Ye() {
        A("\u0421\u041A\u0410\u041D", "\u0417\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u0430 \u043F\u043E\u043B\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B."), Tu(document.body)
      }
      new MutationObserver(b => {
        Yo(), T.mutations += b.length;
        for (let E of b) {
          let _ = E.target.nodeType === Node.ELEMENT_NODE ? E.target : E.target.parentElement;
          if (!(!_ || _.closest("#twh-host")))
            if (E.type === "childList") {
              for (let D of E.addedNodes) Tu(D);
              let z = _.closest(ge);
              z && Tu(z);
              for (let D of E.removedNodes)
                if (D.nodeType === Node.ELEMENT_NODE && D.matches("[data-twh-channel-actions]")) {
                  let H = _.querySelector(":scope > a[href] > h1");
                  H && Tu(H.parentElement)
                }
            } else {
              let z = _.closest(ge);
              z && Tu(z)
            }
        }
      }).observe(document.body, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: ["href", "data-a-user", "title"]
      }), GM_addValueChangeListener(l, (b, E, _, z) => {
        z && (y(), A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u0421\u043F\u0438\u0441\u043E\u043A \u0438\u0437\u043C\u0435\u043D\u0451\u043D \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), Ye(), ll(), h())
      }), GM_addValueChangeListener(a, (b, E, _, z) => {
        z && (o = {
          ...i,
          ..._
        }, A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 blacklist \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u043E \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), be(), h())
      }), GM_addValueChangeListener(n, (b, E, _, z) => {
        if (z) {
          let D = {
              ...u,
              ..._
            },
            H = c.enabled !== D.enabled || c.chat !== D.chat;
          c = D, A("\u0421\u0418\u041D\u0425\u0420\u041E\u041D\u0418\u0417\u0410\u0426\u0418\u042F", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435."), be(), H && Ye(), h()
        }
      }), be(), Ye();
      let Vo = document.createElement("div");
      Vo.id = "twh-host", Vo.setAttribute("data-icons", twhIconsOn() ? "on" : "off"), document.body.append(Vo);
      let qd = Vo.attachShadow({
          mode: "open"
        }),
        Yd = document.createElement("style");
      Yd.textContent = `
:host{all:initial;color-scheme:dark;--bg:#121214;--bg-subtle:#161618;--surface:#1a1a1d;--surface-2:#1f1f23;--surface-3:#252529;--surface-hover:#2a2a2f;--border:#2f2f35;--border-strong:#42424a;--text:#f2f2f4;--text-muted:#b8b8c0;--text-soft:#8e8e97;--accent:#9146ff;--accent-hover:#9f5cff;--accent-soft:rgba(145,70,255,.12);--accent-border:#6f42bc;--danger:#e06a5f;--danger-soft:rgba(224,106,95,.10);--success:#45bf78;--radius:10px;--radius-sm:8px;--radius-xs:6px;--shadow:0 16px 40px rgba(0,0,0,.45);--focus:#bf94ff;--transition:140ms ease}
*{box-sizing:border-box}
.panel{position:fixed;right:16px;bottom:16px;z-index:2147483647;width:440px;max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);overflow:hidden;background:var(--bg);color:var(--text);border:1px solid var(--border-strong);border-radius:14px;box-shadow:var(--shadow);font:13px/1.45 "IBM Plex Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-direction:column;container-type:inline-size;min-width:0;min-height:0}
button,input,textarea,select{font:inherit;color:inherit}
button{cursor:pointer}
button:disabled,input:disabled,select:disabled,textarea:disabled{opacity:.55;cursor:default}
button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
a{color:#c7a3ff;text-decoration:none}a:hover{text-decoration:underline}

header{height:56px;padding:8px 12px 8px 32px;display:flex;justify-content:space-between;align-items:center;background:var(--bg-subtle);border-bottom:1px solid var(--border);flex:none;cursor:grab;user-select:none;touch-action:none}
header:active{cursor:grabbing}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.brand strong{font-size:14px;display:block;line-height:1.2;letter-spacing:.01em}
.brand-sub{font-size:10px;letter-spacing:.1em;color:var(--text-soft);text-transform:uppercase}
.brandmark{display:grid;place-items:center;width:30px;height:30px;background:var(--accent);color:#fff;font-weight:700;border-radius:8px;flex:none}
.iconbtn{width:34px;height:34px;border:1px solid var(--border);background:transparent;color:var(--text-muted);border-radius:8px;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;flex:none}
.iconbtn:hover{background:var(--surface-hover);color:var(--text)}

.body{overflow-y:auto;flex:1;min-height:0;max-height:none;padding:12px 12px 36px;overscroll-behavior:contain}
h2{font-size:16px;line-height:1.25;margin:0 0 10px;font-weight:650;letter-spacing:.005em}
h3{font-size:13px;line-height:1.3;margin:16px 0 8px;font-weight:650;color:var(--text)}
p{margin:0 0 10px}
.description,.hint{color:var(--text-muted)}
.hint{font-size:12px;line-height:1.45;margin:8px 0 10px}
label{display:block;color:var(--text-muted);font-weight:550;margin:0 0 6px;font-size:12px}

input:not([type=checkbox]):not([type=color]):not([type=range]),textarea,select,.api-grid select{display:block;width:100%;min-width:0;min-height:38px;background:#141417;border:1px solid var(--border-strong);color:var(--text);border-radius:var(--radius-sm);padding:8px 10px;font-weight:400;transition:border-color var(--transition),background-color var(--transition),box-shadow var(--transition)}
input:not([type=checkbox]):not([type=color]):not([type=range]):hover,textarea:hover,select:hover{border-color:#5a5a66}
input::placeholder,textarea::placeholder{color:#7a7a84}
textarea{min-height:100px;resize:vertical;line-height:1.45}
.inputrow{display:flex;gap:8px;align-items:stretch}
.inputrow input{flex:1}
.inputrow>.secondary,.inputrow>.primary{flex:none}

.primary,.secondary,.pagination button,.delete{border-radius:var(--radius-sm);min-height:38px;padding:8px 12px;color:var(--text);font-weight:600;transition:background-color var(--transition),border-color var(--transition),color var(--transition)}
.primary{border:1px solid var(--accent-border);background:var(--accent);color:#fff}
.primary:hover:not(:disabled){background:var(--accent-hover)}
.secondary,.pagination button{background:var(--surface-2);border:1px solid var(--border-strong);color:var(--text)}
.secondary:hover:not(:disabled),.pagination button:hover:not(:disabled),.iconbtn:hover{background:var(--surface-hover)}
.delete{color:#efb0a9;border:0;background:transparent;min-height:34px;font-size:12px;padding:6px 8px}
.delete:hover:not(:disabled){background:var(--danger-soft);color:#ffd1cc}

/* Tabs */
.tabs{display:flex;width:100%;box-sizing:border-box;flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;gap:4px;background:var(--bg-subtle);border:1px solid var(--border);border-radius:10px;padding:4px;margin-bottom:14px;flex:none;position:sticky;top:-12px;z-index:2}
.tabs button{flex:1 0 auto;white-space:nowrap;border:0;background:transparent;color:var(--text-muted);min-height:36px;border-radius:7px;font-size:12px;font-weight:600;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.tabs button:hover{color:var(--text);background:rgba(255,255,255,.04)}
.tabs button[data-state=active]{background:var(--surface-3);color:var(--text);box-shadow:inset 0 0 0 1px #5a4a72}
.tabs button:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}
.tabs::-webkit-scrollbar{height:5px}
.tabs::-webkit-scrollbar-thumb{background:#555;border-radius:4px}
.tabs .ic{width:16px;height:16px}

/* Shared surfaces / lists */
.summary,.stat{display:flex;justify-content:space-between;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 12px;margin:10px 0}
.summary span,.stat span{color:var(--text-muted)}.summary strong,.stat strong{font-size:16px;color:var(--text)}
.sectionhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}
.counter{color:#d7c3f7;background:rgba(145,70,255,.12);border:1px solid rgba(145,70,255,.2);border-radius:999px;padding:2px 8px;font-size:11px;font-weight:600}
.list,.api-list,.api-rewards{max-height:320px;overflow:auto;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface)}
.list{margin-top:10px}
.row,.api-reward{display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 10px;border-bottom:1px solid #2a2a30;background:transparent}
.row{justify-content:space-between;padding:8px 10px}
.row:last-child,.api-reward:last-child,.api-list button:last-child,.api-channel-row:last-child,.profile-row:last-child{border-bottom:0}
.row:hover,.api-reward:hover{background:rgba(255,255,255,.025)}
.row span{overflow-wrap:anywhere}
.empty,.api-alert-empty{padding:28px 16px;text-align:center;color:var(--text-muted);font-size:13px;line-height:1.5;margin:0}

/* Inputs in lists */
#search-white,#search-black,input[placeholder="Поиск канала"],input[placeholder="Поиск"]{margin-top:0}

/* Pagination */
.pagination{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px}
.pagination span{color:var(--text-muted);font-size:12px}

/* Toggle */
.toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #2a2a30}
.toggle:last-child{border-bottom:0}
.toggle-label{font-weight:550;color:var(--text);font-size:13px}
.toggle .hint{margin:3px 0 0}
.switch{border:0;flex:none;width:40px;height:22px;background:#5a5a63;border-radius:999px;padding:2px;transition:background-color var(--transition)}
.switch[data-state=checked]{background:var(--accent)}
.thumb{display:block;background:#fff;border-radius:50%;width:18px;height:18px;transition:transform .12s}
.switch[data-state=checked] .thumb{transform:translateX(18px)}

/* Grid / form bits */
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.grid label{margin:0}
.full{width:100%}
.actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.actions button{flex:1 1 140px}
.notice{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:10px;padding:10px 12px;border-left:3px solid #8a63c7;background:var(--surface-2);border:1px solid var(--border);border-left-width:3px;border-radius:6px;color:var(--text-muted);font-size:12px;line-height:1.45}
.error{border-left-color:var(--danger);color:#ffd6d2;background:rgba(224,106,95,.08)}

/* Compact stats */
.compact-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0 14px}
.compact-stats div{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);padding:9px 10px}
.compact-stats span{color:var(--text-muted);font-size:12px}
.compact-stats strong{font-size:15px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* Accordion */
.accordion{display:grid;gap:8px;margin-top:12px}
.accordion-item{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);overflow:hidden}
.accordion-header{margin:0}
.accordion-trigger{width:100%;min-height:42px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;border:0;background:transparent;color:var(--text);font-weight:600;text-align:left;font-size:13px}
.accordion-trigger:hover{background:rgba(255,255,255,.03)}
.accordion-trigger span{display:block;flex:none;width:8px;height:8px;margin-right:4px;border-right:2px solid var(--text-muted);border-bottom:2px solid var(--text-muted);transform:rotate(45deg);transition:transform .12s}
.accordion-trigger[data-state=open] span{transform:rotate(225deg)}
.accordion-content{padding:0 12px 12px}
.accordion-content h3:first-child{margin-top:4px}
.accordion-content[data-state="closed"]{display:none}
input[type=color]{display:block;width:100%;height:36px;margin:6px 0;border:1px solid var(--border-strong);border-radius:var(--radius-xs);background:var(--surface);cursor:pointer;padding:2px}
input[type=range]{display:block;width:100%;height:32px;margin:4px 0;accent-color:var(--accent)}
.preview{padding:12px;margin:12px 0;background:var(--bg-subtle);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-muted);font-size:12px}
.preview span{padding:0;box-decoration-break:clone;-webkit-box-decoration-break:clone}

/* Resize handles */
.resize{position:absolute;right:2px;bottom:2px;width:30px;height:30px;border:0;background:transparent;color:var(--text-soft);border-radius:6px;cursor:nwse-resize;touch-action:none;line-height:1;display:grid;place-items:center}
.resize:hover{background:var(--surface-hover);color:var(--text)}
.resize-topleft{left:2px;top:2px;right:auto;bottom:auto;width:24px;height:24px}

/* Debug */
.debug-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:14px}
.debug-grid div{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);padding:9px 10px;min-width:0}
.debug-grid span{display:block;color:var(--text-muted);font-size:11px;margin-bottom:2px}
.debug-grid b{display:block;font-size:14px;overflow-wrap:anywhere}
.debug-output{white-space:pre-wrap;overflow-wrap:anywhere;background:#141417;color:#d8d8de;border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px;font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;max-height:260px;overflow:auto}
.log{min-height:100px}

/* API / lists shared */
.api-tab{min-width:0}
.api-grid{display:grid;grid-template-columns:minmax(110px,1fr) minmax(160px,2fr);gap:10px;margin-top:10px;align-items:start}
.api-grid h3{margin-top:0}
.api-toolbar{display:flex;gap:8px;align-items:center;margin-bottom:10px}
.api-filters{display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px;margin:8px 0}
.api-filters label{white-space:nowrap;margin:0}
.api-list{max-height:400px}
.api-list button{display:block;width:100%;text-align:left;min-height:40px;border-radius:0;border:0;border-bottom:1px solid #2a2a30;overflow-wrap:anywhere}
.api-list button.api-entry{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;background:transparent;color:var(--text);text-align:left;padding:10px 12px}
.api-list button.api-entry:hover{background:rgba(255,255,255,.04)}
.api-list button.api-entry[aria-pressed=true]{background:var(--accent-soft);box-shadow:inset 3px 0 var(--accent)}
.api-details{min-width:0}
.api-section{margin:14px 0 20px}
.api-section h3{margin-top:14px}
.list-import{margin-top:10px;border-top:1px solid #2a2a30}
.list-import:first-of-type{border-top:0}
.list-import summary{cursor:pointer;color:var(--text);font-weight:550;padding:10px 0;font-size:13px}
.list-import summary:hover{color:#d9c6ff}
.list-import h3{display:none}

/* Channel rows */
.api-channel-controls{display:flex;flex-wrap:wrap;gap:0 6px;align-items:center}
.api-channel-controls label{font-size:12px}
.api-retain{width:140px;flex:none}
.retain-all{width:auto;min-width:150px;height:30px;padding:2px 6px;font-size:12px}
.api-grid.channels-grid{grid-template-columns:minmax(175px,1fr) minmax(130px,1fr)}
.api-channel-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:6px;min-height:44px;padding:8px 10px;background:transparent;border-bottom:1px solid #2a2a30;cursor:pointer}
.api-channel-row:hover{background:rgba(255,255,255,.035)}
.api-channel-row[data-selected=true]{background:var(--accent-soft);box-shadow:inset 3px 0 var(--accent)}
.api-channel-row a,.api-channel-row a:hover{font-size:12px;overflow-wrap:anywhere;min-width:0;color:#c9adf7;text-decoration:none;cursor:pointer}
.api-channel-row a:hover{text-decoration:underline}
.api-online-dot{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#6a6a73}
.api-online-dot.online{background:var(--success)}
.api-list button.api-row-select{width:auto;min-width:0;min-height:30px;padding:4px 6px;border:0;background:transparent;color:var(--text-muted);text-align:center;font-size:11px;white-space:nowrap;border-radius:6px}
.api-list button.api-row-select:hover{background:rgba(255,255,255,.06);color:var(--text)}
.api-channel-row .api-shortage{font-size:10px}
.api-channel-row{position:relative}
.api-channel-row.alerts-row{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}
.api-row-right{display:flex;align-items:center;justify-content:flex-end;gap:6px;min-width:0}
.api-row-right .api-shortage{margin-left:0}
.api-list,.api-details,.list{overflow-anchor:none}
.api-panel-layout{display:grid;grid-template-columns:minmax(175px,1fr) minmax(200px,1.15fr);gap:10px;align-items:stretch;min-height:0;flex:1 1 0}
.api-panel-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.api-panel-head{padding:12px 12px 10px;border-bottom:1px solid #2c2c32;flex:none;background:rgba(255,255,255,.01);display:flex;align-items:center;justify-content:space-between;gap:10px}
.api-panel-head-main{min-width:0;flex:1 1 auto}
.api-panel-head h3{font-size:13px;line-height:1.3;margin:0;font-weight:650;color:var(--text)}
.api-panel-head p{font-size:12px;color:var(--text-muted);margin:4px 0 0;overflow-wrap:anywhere}
.api-panel-head-actions{display:flex;align-items:center;gap:4px;flex:none;margin-left:auto}
.api-icon-toggle{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--text-muted);cursor:pointer;transition:color .18s ease,background-color .18s ease,transform .18s ease,opacity .18s ease}
.api-icon-toggle:hover{color:var(--text);background:rgba(255,255,255,.05)}
.api-icon-toggle:active{transform:scale(.96)}
.api-icon-toggle[aria-pressed=true]{color:#c9adf7}
.api-icon-toggle .ic{width:18px;height:18px}
.api-panel-search{padding:10px;flex:none;border-bottom:1px solid #2a2a30}
.api-panel-search input{min-height:36px!important}
.api-panel-body{padding:10px 12px 12px;overflow:auto;min-height:0;flex:1 1 0}
.api-panel-card .api-list{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-panel-card .api-rewards{border:0;border-radius:0;max-height:none;overflow:visible;background:transparent}
.api-panel-card .api-reward{min-height:44px;padding:10px 12px;line-height:1.35}
.api-panel-body>.api-rewards{margin:-10px -12px -12px}
.api-panel-body>.api-alert-empty{margin:0}
.api-panel-card .api-grid{margin:0;min-height:0}
.api-channel-name{min-width:0;overflow-wrap:anywhere}
.api-shortage{margin-left:auto;flex:none;font-size:11px;font-weight:600;color:#cbb8e3;white-space:nowrap}
.api-channel-row .api-shortage.missing{color:#f08a80}
.api-channel-row .api-channel-name{display:flex;flex-direction:row;align-items:center;gap:8px;min-width:0}

/* Icons */
.ic{display:inline-block;flex:none;width:16px;height:16px;vertical-align:middle}
.ict,.icl{display:inline-flex;align-items:center;justify-content:center;gap:6px;vertical-align:middle;min-width:0}
:host([data-icons=off]) .ic,:host([data-icons=off]) .ic-only{display:none!important}
:host(:not([data-icons=off])) .ic-tx{display:none!important}
.tabs .ic{width:16px;height:16px}
.miner-dot .ic{width:10px;height:10px;stroke-width:3}
.ic-only{display:inline-flex;vertical-align:middle;margin-left:4px}
.ic-only .ic{width:14px;height:14px}
.rw-on{color:var(--success)}.rw-off{color:#8a8a93}.rw-missing{color:#f0b06a}
.local-retention .ic{width:14px;height:14px}
.api-shortage .ic{width:14px;height:14px;color:var(--success)}
.local-retention{justify-self:center;padding:0 4px;color:var(--text-muted);font-size:11px;white-space:nowrap}
.retain-all{min-height:30px;padding:3px 8px;font-size:12px}

/* List identity / actions */
.list-identity{min-width:0;display:flex;flex-direction:row;align-items:center;gap:6px;overflow-wrap:anywhere}
.miner-dot{display:inline-flex;align-items:center;justify-content:center;flex:none;width:10px;height:10px;border-radius:50%;font-size:9px;font-weight:700;line-height:1}
.miner-dot.present{background:var(--success)}.miner-dot.absent{background:#6a6a73}.miner-dot.unknown{border:1px solid #8a8a93;color:var(--text-muted);background:transparent}
.miner-dot:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
.not-mining{display:inline-block;flex:none;width:8px;height:8px;border-radius:50%;background:#f2c94c;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
.list-identity .not-mining{margin-left:0}
.api-entry .not-mining{margin-left:6px;vertical-align:middle}
.list-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}
.transfer{font-size:12px;color:var(--text-muted);background:transparent;border:0;border-radius:6px;padding:6px;min-height:30px;min-width:30px}
.transfer:hover:not(:disabled){background:var(--surface-hover);color:var(--text)}
.quick-wrap{display:inline-flex;flex-direction:column;align-items:stretch;max-width:110px}
.quick-miner{min-height:30px;min-width:70px;padding:4px 8px;border-radius:6px;font-size:12px;font-weight:600;white-space:nowrap;border:1px solid transparent}
.quick-miner.add{color:#cfead9;background:rgba(70,191,122,.1);border-color:rgba(70,191,122,.28)}
.quick-miner.remove{color:#f0cbc7;background:rgba(224,106,95,.1);border-color:rgba(224,106,95,.25)}
.quick-miner.confirm{color:#f5e6bf;background:rgba(210,164,74,.12);border-color:rgba(210,164,74,.35)}
.quick-miner:hover:not(:disabled){filter:brightness(1.12)}
.quick-error{display:block;max-width:110px;margin-top:4px;color:#ffd4d0;white-space:normal;overflow-wrap:anywhere;font-size:11px;line-height:1.3}

/* Settings cards */
.settings-title{margin:2px 0 14px}
.settings-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start;gap:10px}
.settings-column{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:10px;min-width:0}
.settings-card{min-width:0;padding:14px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}
.settings-card>h2{font-size:13px;line-height:1.3;margin:-2px 0 12px;padding:0 0 10px;color:var(--text);font-weight:650;border-bottom:1px solid #2c2c32}
.settings-card .toggle{gap:10px;padding:9px 0}
.settings-card .toggle>div:first-child{min-width:0;flex:1 1 120px}
.settings-card .toggle-label{overflow-wrap:anywhere}
.settings-card .hint{margin:8px 0 10px}
.settings-card .list-import{margin-top:8px}
.settings-card .list-import summary{padding:8px 0}
.settings-card .accordion{margin-top:10px}
.settings-card .accordion-content{min-width:0}

/* Body lists layout */
.body-lists>div{display:flex;flex-direction:column;height:100%;min-height:100%}
.body-lists .tabs{flex:none;position:relative;top:auto}
.body-lists .list-tab[data-state=active]{display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.body-lists .list-tab>form,.body-lists .list-tab>.compact-stats,.body-lists .list-tab>.sectionhead,.body-lists .list-tab>input,.body-lists .list-tab>.notice,.body-lists .list-tab>p{flex:none}
.body-lists .list-tab>.list{flex:1 1 0;min-height:100px;max-height:none;overflow:auto}
.body-lists .api-tab{display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.body-lists .api-tab>input,.body-lists .api-tab>.api-filters,.body-lists .api-tab>.notice,.body-lists .api-tab>button{flex:none}
.body-lists .api-grid,.body-lists .api-grid.channels-grid{flex:1 1 0;min-height:100px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}
.body-lists .api-grid>.api-list,.body-lists .api-grid>.api-details{min-width:0;min-height:0;max-height:none;overflow:auto}
.body-lists .api-details .api-rewards{max-height:none;overflow:visible}

/* Alerts (reference) */
.api-alert-layout{display:grid;grid-template-columns:minmax(205px,1fr) minmax(175px,1fr) minmax(190px,1.15fr);gap:10px;align-items:stretch;min-height:0;flex:1 1 0}
.api-alert-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.api-alert-head{padding:12px 12px 10px;border-bottom:1px solid #2c2c32;flex:none;background:rgba(255,255,255,.01)}
.api-alert-head h3{font-size:13px;line-height:1.3;color:var(--text);margin:0;font-weight:650}
.api-alert-head p{font-size:12px;color:var(--text-muted);margin:4px 0 0;overflow-wrap:anywhere}
.api-alert-settings-body{padding:4px 12px 12px;overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:#5a5a63 transparent}
.api-alert-group{margin-top:10px}
.api-alert-group h4{margin:0 0 6px;font-size:11px;line-height:1.3;color:#c9a9ef;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.api-alert-check{display:flex;gap:9px;align-items:flex-start;margin:0;padding:6px 0;font-size:13px;color:var(--text);font-weight:500;line-height:1.35;cursor:pointer}
.api-alert-check input{height:auto;margin:2px 0 0;flex:none;accent-color:var(--accent)}
.api-alert-check span{min-width:0}
.api-alert-check small,.api-alert-field small{display:block;margin-top:3px;color:var(--text-muted);font-size:11px;line-height:1.35;font-weight:400}
.api-alert-field{display:block;font-size:12px;line-height:1.3;font-weight:600;color:var(--text-muted);margin:8px 0 0}
.api-alert-field select{width:100%;min-height:36px;margin:5px 0 0;background:#141417;color:var(--text);border:1px solid var(--border-strong);border-radius:var(--radius-xs);padding:7px 8px;font:inherit;font-weight:400}
.api-alert-field select:focus-visible,.api-alert-check input:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.api-alert-hint{font-size:12px;color:var(--text-muted);margin:8px 0;line-height:1.4}
.api-alert-search{padding:10px;flex:none;border-bottom:1px solid #2a2a30}
.api-alert-search input{height:36px!important;font-size:13px!important}
.api-alert-card .api-list{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-alert-card .api-rewards{border:0;border-radius:0;max-height:none;flex:1 1 0;min-height:0;overflow:auto;background:transparent}
.api-alert-card .api-reward{min-height:44px;padding:10px 12px;line-height:1.35}
.api-alert-card .api-reward input{height:auto;flex:none;accent-color:var(--accent)}
.api-alert-card .api-channel-row.alerts-row{grid-template-columns:minmax(0,1fr) minmax(0,auto)}
.api-alert-card .api-channel-name a{font-size:13px}
.api-alert-card .api-row-select{font-size:12px!important}
.api-alert-card .api-shortage{font-size:11px}
.body-lists .api-alert-tab{overflow:auto}
.body-lists .api-alert-layout{min-height:240px}

/* Profiles */
.profile-panel{overflow:auto}
.profile-card{width:100%;max-width:none;flex:1 1 auto;min-height:0}
.profile-body{padding:12px;flex:1 1 auto;min-height:0;overflow:auto}
.profile-create>div{display:flex;gap:8px}
.profile-create input{min-width:0;flex:1}
.profile-list{border:1px solid var(--border);border-radius:var(--radius-sm);overflow:hidden;background:#141417}
.profile-row{display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #2a2a30}
.profile-select{flex:1;min-width:0;min-height:40px;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border:1px solid var(--border-strong);border-radius:var(--radius-sm);background:var(--surface-2);color:var(--text);overflow-wrap:anywhere}
.profile-select:hover:not(:disabled){background:var(--surface-hover)}
.profile-select.active{background:var(--accent-soft);border-color:#6a4a96;color:var(--text);opacity:1}
.profile-active{font-size:11px;color:#d2b8f5;font-weight:600}
.profile-actions{display:flex;gap:6px}
.profile-actions button{font-size:12px;min-height:36px}

/* Responsive */
@container (max-width:760px){.api-alert-layout{grid-template-columns:minmax(165px,0.9fr) minmax(165px,1fr);grid-template-areas:'settings channels' 'settings rewards';grid-template-rows:minmax(200px,1fr) minmax(200px,1fr)}.api-alert-settings{grid-area:settings}.api-alert-channels{grid-area:channels}.api-alert-rewards{grid-area:rewards}.body-lists .api-alert-layout{flex:1 1 0;min-height:410px}.api-alert-card .api-list,.api-alert-card .api-rewards{max-height:400px}}
@container (max-width:470px){.grid,.debug-grid{grid-template-columns:1fr}.inputrow{flex-wrap:wrap}.inputrow input{flex:1 1 170px}.actions{flex-wrap:wrap}.actions button{flex:1 1 145px}.profile-row{flex-wrap:wrap}.profile-select{flex-basis:100%}.profile-actions{width:100%}.profile-actions button{flex:1}}
@container (max-width:380px){.settings-grid{grid-template-columns:minmax(0,1fr)}.settings-card .card-body{padding:10px}.settings-card .toggle{flex-wrap:wrap}.api-alert-layout{grid-template-columns:minmax(0,1fr);grid-template-areas:'settings' 'channels' 'rewards';grid-template-rows:minmax(200px,320px) minmax(180px,240px) minmax(180px,240px)}.api-alert-card .api-list,.api-alert-card .api-rewards{max-height:300px}}
@container (max-width:370px){.body-lists .api-grid,.body-lists .api-grid.channels-grid,.api-panel-layout{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);min-height:180px}.body-lists .api-grid>.api-list{max-height:none}.api-grid.channels-grid .api-list{max-height:180px}.api-grid{grid-template-columns:1fr}}
@media (max-width:460px){.panel{right:8px;bottom:8px}}
@media (prefers-reduced-motion:reduce){.thumb,.accordion-trigger span,.primary,.secondary,.pagination button,.delete,.switch,input,textarea,select{transition:none}}
`, qd.append(Yd);
      let Vd = document.createElement("div");
      qd.append(Vd);

      function B1() {
        let E;
        try {
          E = ue.sheet ? `\u043F\u0440\u0430\u0432\u0438\u043B: ${ue.sheet.cssRules.length}` : "\u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 (\u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D CSP)"
        } catch (_) {
          E = `\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C: ${_.message}`
        }
        return ["Twitch Watchlist 1.4.0 \u2014 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430", `\u0412\u0440\u0435\u043C\u044F: ${new Date().toISOString()}`, `\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430: ${location.origin+location.pathname}`, `\u0411\u0440\u0430\u0443\u0437\u0435\u0440: ${navigator.userAgent}`, `Whitelist: ${r.size}; blacklist: ${d.size}`, `\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430: ${c.enabled?"\u0432\u043A\u043B":"\u0432\u044B\u043A\u043B"}, \u0447\u0430\u0442: ${c.chat?"\u0432\u043A\u043B":"\u0432\u044B\u043A\u043B"}`, `\u0421\u0442\u0438\u043B\u044C: ${E}; whitelist: ${JSON.stringify(c)}; blacklist: ${JSON.stringify(o)}`, `\u041C\u0435\u0442\u043A\u0438 \u0432 DOM: ${document.querySelectorAll(`[${yt}]`).length}`, `\u041C\u0443\u0442\u0430\u0446\u0438\u0439: ${T.mutations}; \u043A\u043E\u0440\u043D\u0435\u0439: ${T.roots}; \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432: ${T.scanned}`, `\u041F\u0430\u043A\u0435\u0442\u043E\u0432: ${T.runs}; \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439: ${T.lastMs.toFixed(1)} \u043C\u0441; \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C: ${T.maxMs.toFixed(1)} \u043C\u0441; \u043E\u0447\u0435\u0440\u0435\u0434\u044C: ${tn.size+nl.length-xl}`, `\u041F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E \u043C\u0435\u0442\u043E\u043A: ${T.marked}; \u0441\u043D\u044F\u0442\u043E: ${T.unmarked}; \u043E\u0448\u0438\u0431\u043E\u043A: ${T.errors}`, `\u0417\u0430\u043F\u0443\u0441\u043A: ${T.started}`, `
\u041B\u041E\u0413 (\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 250 \u0437\u0430\u043F\u0438\u0441\u0435\u0439)`, ...T.events.map(_ => `[${_.time}] ${_.kind}: ${_.message}`)].filter(Boolean).join(`
`)
      }
      let Hi = "twh.panel.geometry";

      function G1(b) {
        let E = (0, g.useRef)(null),
          _ = (0, g.useRef)(null),
          z = (0, g.useRef)(null);

        function D(U, L = b) {
          let _t = window.innerWidth,
            zt = window.innerHeight,
            Q = Math.min(300, Math.max(80, _t - 16)),
            mt = Math.min(260, Math.max(56, zt - 16)),
            q = Math.max(Q, Math.min(Number(U.w) || 440, _t - 16)),
            ya = Math.max(mt, Math.min(Number(U.h) || 560, zt - 16)),
            Vt = L ? ya : 56;
          return {
            w: q,
            h: ya,
            x: Math.max(8, Math.min(Number.isFinite(U.x) ? U.x : _t - q - 16, Math.max(8, _t - q - 8))),
            y: Math.max(8, Math.min(Number.isFinite(U.y) ? U.y : zt - Vt - 16, Math.max(8, zt - Vt - 8)))
          }
        }

        function H(U) {
          let L = E.current;
          L && (U = D(U), _.current = U, Object.assign(L.style, {
            left: U.x + "px",
            top: U.y + "px",
            width: U.w + "px",
            height: (b ? U.h : 56) + "px",
            right: "auto",
            bottom: "auto"
          }))
        }(0, g.useEffect)(() => {
          if (!b) return;
          let U = _.current;
          try {
            U = U || GM_getValue(Hi, null)
          } catch (Q) {
            m("\u0427\u0442\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", Q)
          }
          U = U || {
            w: 440,
            h: 560
          };
          let L = Math.min(U.w, innerWidth - 16),
            _t = Math.min(U.h, innerHeight - 16);
          H({
            ...U,
            x: (innerWidth - L) / 2,
            y: (innerHeight - _t) / 2
          });
          let zt = () => H(_.current);
          return window.addEventListener("resize", zt), () => window.removeEventListener("resize", zt)
        }, [b]);

        function J(U, L) {
          U.button !== 0 || !_.current || L === "move" && U.target.closest("button") || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), z.current = {
            mode: L,
            x: U.clientX,
            y: U.clientY,
            g: {
              ..._.current
            }
          })
        }

        function ot(U) {
          let L = z.current;
          if (!L) return;
          let _t = U.clientX - L.x,
            zt = U.clientY - L.y,
            Q = {
              ...L.g
            };
          if (L.mode === "move") Q.x += _t, Q.y += zt;
          else if (L.mode === "resize-top-left") {
            let mt = Q.x + Q.w,
              q = Q.y + Q.h;
            Q.x = Math.max(8, Math.min(mt - Math.min(300, innerWidth - 16), Q.x + _t)), Q.y = Math.max(8, Math.min(q - Math.min(260, innerHeight - 16), Q.y + zt)), Q.w = mt - Q.x, Q.h = q - Q.y
          } else Q.w = Math.min(innerWidth - Q.x - 8, Q.w + _t), Q.h = Math.min(innerHeight - Q.y - 8, Q.h + zt);
          H(Q)
        }

        function I() {
          if (z.current) {
            z.current = null;
            try {
              GM_setValue(Hi, _.current)
            } catch (U) {
              m("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", U)
            }
          }
        }

        function bt() {
          H({
            w: 440,
            h: 560,
            x: (innerWidth - 440) / 2,
            y: (innerHeight - 560) / 2
          });
          try {
            GM_setValue(Hi, _.current)
          } catch (U) {
            m("\u0421\u0431\u0440\u043E\u0441 \u043F\u0430\u043D\u0435\u043B\u0438", U)
          }
        }

        function fe(U) {
          let L = 10;
          if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(U.key)) return;
          U.preventDefault();
          let _t = {
            ..._.current
          };
          _t.w += U.key === "ArrowRight" ? L : U.key === "ArrowLeft" ? -L : 0, _t.h += U.key === "ArrowDown" ? L : U.key === "ArrowUp" ? -L : 0, H(_t);
          try {
            GM_setValue(Hi, _.current)
          } catch (zt) {
            m("\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043F\u0430\u043D\u0435\u043B\u0438", zt)
          }
        }
        return {
          panelRef: E,
          start: J,
          move: ot,
          stop: I,
          reset: bt,
          keyResize: fe
        }
      }

      function Vn({
        label: b,
        checked: E,
        onChange: _,
        description: z
      }) {
        return g.default.createElement("div", {
          className: "toggle"
        }, g.default.createElement("div", null, g.default.createElement("div", {
          className: "toggle-label"
        }, b), z && g.default.createElement("div", {
          className: "hint"
        }, z)), g.default.createElement(b1, {
          className: "switch",
          checked: E,
          onCheckedChange: _,
          "aria-label": b
        }, g.default.createElement(p1, {
          className: "thumb"
        })))
      }

      function Ld(b) {
        if (b.failed) return "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F. \u0427\u0430\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043C\u043E\u0433\u043B\u0430 \u0431\u044B\u0442\u044C \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430; \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A.";
        let E = `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E: ${b.added} \xB7 \u0414\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u043E\u0432: ${b.duplicates} \xB7 \u041E\u0448\u0438\u0431\u043E\u043A: ${b.invalid.length}`;
        return b.overlap && (E += `
Перенесено из другого списка: ${b.overlap}.`), b.invalid.length && (E += `
\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435: ${b.invalid.slice(0,6).join(", ")}${b.invalid.length>6?"\u2026":""}`), E
      }

      function jd({
        kind: b,
        version: E
      }) {
        let [_, z] = (0, g.useState)(""), [D, H] = (0, g.useState)(""), [J, ot] = (0, g.useState)(0), [I, bt] = (0, g.useState)(""), [fe, U] = (0, g.useState)(""), L = (0, g.useMemo)(() => sortedList(b), [b, E]), _t = (0, g.useMemo)(() => L.filter(Vt => Vt.includes(D.trim().toLowerCase())), [L, D]), mt = (0, g.useMemo)(() => { const cur = qo(); return _t.slice().sort((a,c)=>(+(cur===c.toLowerCase())-+(cur===a.toLowerCase()))||0); }, [_t, E]), q = Vt => {
          if (Vt.preventDefault(), !_.trim()) {
            bt("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A.");
            return
          }
          let Cu = M([_], b);
          bt(Ld(Cu)), !Cu.invalid.length && !Cu.failed && z("")
        }, ya = document.querySelectorAll(`[${yt}="${b}"]`).length;
        (0, g.useEffect)(() => { if(b === "white") apiIntegration.refreshMiner(); }, [b]);
        return g.default.createElement(g.default.Fragment, null, b === "white" && apiIntegration.minerError() && g.default.createElement("div",{className:"notice error",role:"alert"},apiIntegration.minerError()), apiIntegration.listError() && g.default.createElement("div",{className:"notice error",role:"alert"},apiIntegration.listError()), g.default.createElement("form", {
          onSubmit: q
        }, g.default.createElement("label", {
          className: "sr-only",
          htmlFor: "nickname-" + b
        }, "\u041D\u0438\u043A \u043A\u0430\u043D\u0430\u043B\u0430"), g.default.createElement("div", {
          className: "inputrow"
        }, g.default.createElement("input", {
          id: "nickname-" + b,
          placeholder: "\u041D\u0438\u043A \u043A\u0430\u043D\u0430\u043B\u0430",
          value: _,
          onChange: Vt => z(Vt.target.value),
          autoComplete: "off",
          spellCheck: "false"
        }), g.default.createElement("button", {
          className: "primary",
          disabled: !v,
          title: "Добавить",
          "aria-label": "Добавить"
        }, twhIT("plus", "Добавить")))), I && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, I), b === "black" && g.default.createElement("div", {
          className: "compact-stats",
          "aria-label": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430"
        }, g.default.createElement("div", null, g.default.createElement("span", null, "\u0412 \u0441\u043F\u0438\u0441\u043A\u0435"), g.default.createElement("strong", null, L.length)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"), g.default.createElement("strong", null, ya))), g.default.createElement("div", {
          className: "sectionhead"
        }, g.default.createElement("h2", null, "\u0421\u043F\u0438\u0441\u043E\u043A \u043D\u0438\u043A\u043E\u0432"), g.default.createElement("span", {style:{display:"inline-flex",gap:"6px",alignItems:"center"}}, g.default.createElement("span", {
          className: "counter"
        }, _t.length), b === "white" && g.default.createElement("span", {className:"counter",title:"Каналы из whitelist, которые уже в майнере"}, "В майнере: ", apiIntegration.minerCount(L) ?? "—"))), g.default.createElement("label", {
          className: "sr-only",
          htmlFor: "search-" + b
        }, "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443"), g.default.createElement("input", {
          id: "search-" + b,
          placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443",
          value: D,
          onChange: Vt => {
            H(Vt.target.value), ot(0)
          },
          autoComplete: "off"
        }), fe && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, fe), g.default.createElement("div", {
          className: "list"
        }, mt.length ? mt.map(Vt => g.default.createElement("div", {
          className: "row",
          key: Vt,
          "data-pinned": qo() === Vt.toLowerCase() || undefined
        }, g.default.createElement("div", {className:"list-identity"}, g.default.createElement("span", null, Vt), apiIntegration.notMining(Vt) && g.default.createElement("span",{className:"not-mining",role:"img",title:"Канал не майнится","aria-label":"Не майнится"})), g.default.createElement("div",{className:"list-actions"},b === "white" && g.default.createElement(apiIntegration.MinerAction,{login:Vt}),b === "white" && g.default.createElement("span",{className:"miner-dot " + (apiIntegration.minerStatus(Vt)==="В майнере" ? "present" : apiIntegration.minerStatus(Vt)==="Не в майнере" ? "absent" : "unknown"),role:"img",tabIndex:0,title:apiIntegration.minerStatus(Vt),"aria-label":apiIntegration.minerStatus(Vt)},apiIntegration.minerStatus(Vt)==="Майнер: нет данных" ? twhIT("q","?") : null),g.default.createElement("button", {className:"transfer",type:"button",disabled:!v,"aria-label":(b === "white" ? "В blacklist " : "В whitelist ")+Vt,title:b === "white" ? "В blacklist" : "В whitelist",onClick:()=>{let result=M([Vt], b === "white" ? "black" : "white"); U(result.failed ? "Не удалось перенести: " + Vt : "Перенесён: " + Vt)}}, twhIT(b === "white" ? "ban" : "shield", b === "white" ? "В blacklist" : "В whitelist")), g.default.createElement("button", {
          className: "delete",
          disabled: !v,
          "aria-label": "Удалить " + Vt,
          title: "Удалить",
          onClick: () => {
            B(Vt, b) && U(`\u0423\u0434\u0430\u043B\u0451\u043D: ${Vt}`)
          }
        }, twhIT("trash", "Удалить"))))) : g.default.createElement("div", {
          className: "empty"
        }, L.length ? "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" : "\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442")), b === "black" && g.default.createElement("p", {
          className: "hint"
        }, "\u0415\u0441\u043B\u0438 \u043D\u0438\u043A \u0432 \u043E\u0431\u043E\u0438\u0445 \u0441\u043F\u0438\u0441\u043A\u0430\u0445, \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 blacklist."))
      }

      function Xd({
        kind: b
      }) {
        let E = b === "black" ? o : c,
          _ = (D, H) => b === "black" ? F({
            [D]: H
          }) : x({
            [D]: H
          }),
          z = () => b === "black" ? F({
            ...i
          }) : x({
            ...u,
            enabled: c.enabled,
            chat: c.chat
          });
        return g.default.createElement(g.default.Fragment, null, g.default.createElement("div", {
          className: "grid"
        }, g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0444\u043E\u043D\u0430", g.default.createElement("input", {
          type: "color",
          value: E.bg,
          onChange: D => _("bg", D.target.value)
        })), g.default.createElement("label", null, "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u0444\u043E\u043D\u0430: ", E.opacity, "%", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "100",
          value: E.opacity,
          onChange: D => _("opacity", +D.target.value)
        })), g.default.createElement("label", null, "\u0421\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0438\u0435: ", E.radius, "px", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "16",
          value: E.radius,
          onChange: D => _("radius", +D.target.value)
        })), g.default.createElement("label", null, "\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u0440\u0430\u043C\u043A\u0438: ", E.borderWidth, "px", g.default.createElement("input", {
          type: "range",
          min: "0",
          max: "4",
          value: E.borderWidth,
          onChange: D => _("borderWidth", +D.target.value)
        }))), g.default.createElement(Vn, {
          label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0446\u0432\u0435\u0442 \u043D\u0438\u043A\u0430",
          checked: !!E.textEnabled,
          onChange: D => _("textEnabled", D)
        }), E.textEnabled && g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0442\u0435\u043A\u0441\u0442\u0430", g.default.createElement("input", {
          type: "color",
          value: E.text,
          onChange: D => _("text", D.target.value)
        })), g.default.createElement(Vn, {
          label: "\u0420\u0430\u043C\u043A\u0430",
          checked: !!E.borderEnabled,
          onChange: D => _("borderEnabled", D)
        }), E.borderEnabled && g.default.createElement("label", null, "\u0426\u0432\u0435\u0442 \u0440\u0430\u043C\u043A\u0438", g.default.createElement("input", {
          type: "color",
          value: E.border,
          onChange: D => _("border", D.target.value)
        })), g.default.createElement(Vn, {
          label: "\u0416\u0438\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442",
          checked: E.weight === "bold",
          onChange: D => _("weight", D ? "bold" : "inherit")
        }), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u043D\u0438\u0435",
          checked: !!E.underline,
          onChange: D => _("underline", D)
        }), g.default.createElement("div", {
          className: "preview"
        }, "\u041F\u0440\u0438\u043C\u0435\u0440: ", g.default.createElement("span", {
          style: {
            background: `rgba(${Kt(E.bg)},${E.opacity/100})`,
            color: E.textEnabled ? E.text : void 0,
            borderRadius: E.radius,
            boxShadow: E.borderEnabled ? `inset 0 0 0 ${E.borderWidth}px ${E.border}` : void 0,
            fontWeight: E.weight,
            textDecoration: E.underline ? "underline" : void 0
          }
        }, "nickname")), g.default.createElement("button", {
          disabled: !v,
          className: "secondary full",
          onClick: z
        }, twhIL("reset", "Сбросить оформление")))
      }

      function Qd({
        kind: b
      }) {
        let [E, _] = (0, g.useState)(""), [z, D] = (0, g.useState)(""), H = b === "white" ? "whitelist" : "blacklist";

        function J() {
          if (!E.trim()) {
            D("\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442.");
            return
          }
          let I = M(E.split(/\r?\n/), b);
          D(Ld(I)), !I.invalid.length && !I.failed && _("")
        }

        function ot() {
          try {
            let I = [...R(b)].sort((bt, fe) => bt.localeCompare(fe));
            if (!I.length) {
              D("\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0443\u0441\u0442.");
              return
            }
            GM_setClipboard(I.join(`
`), "text"), D(`\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u043D\u0438\u043A\u043E\u0432: ${I.length}.`)
          } catch (I) {
            m("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043F\u0438\u0441\u043A\u0430", I), D("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A.")
          }
        }
        return g.default.createElement(g.default.Fragment, null, g.default.createElement("h3", null, "\u0418\u043C\u043F\u043E\u0440\u0442 \u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442"), g.default.createElement("label", {
          htmlFor: "bulk-" + b
        }, "\u041E\u0434\u0438\u043D \u043D\u0438\u043A \u043D\u0430 \u0441\u0442\u0440\u043E\u043A\u0443"), g.default.createElement("textarea", {
          id: "bulk-" + b,
          value: E,
          onChange: I => _(I.target.value),
          placeholder: `twitchdev
example_channel`,
          spellCheck: "false"
        }), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          disabled: !v,
          onClick: J
        }, twhIL("download", "Импортировать")), g.default.createElement("button", {
          className: "secondary",
          onClick: ot
        }, twhIL("copy", "Копировать " + H))), z && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, z))
      }
      let ha = !1,
        Lo = () => {
          ha = !ha
        };
      // Central notification service for shortcut actions. Event kinds can be extended independently.
      const twhNoticeKey='twh.notifications.v1';
      const twhNoticeKinds={success:'Успешное добавление и перенос',info:'Канал уже в списке',error:'Ошибки и причины отказа'};
      function twhNoticeCfg(){
        try{const v=GM_getValue(twhNoticeKey,null)||{};const seconds=Number(v.seconds);return {enabled:v.enabled!==false,success:v.success!==false,info:v.info!==false,error:v.error!==false,seconds:Number.isFinite(seconds)&&seconds>=1&&seconds<=60?seconds:5}}catch(e){return {enabled:true,success:true,info:true,error:true,seconds:5}}
      }
      function twhSaveNotices(cfg){GM_setValue(twhNoticeKey,cfg);window.dispatchEvent(new Event('twh-notifications-changed'))}
      function twhNotify(kind,message){
        const cfg=twhNoticeCfg();if(!cfg.enabled||!cfg[kind]||!Object.hasOwn(twhNoticeKinds,kind))return;
        let host=document.getElementById('twh-notification-host');
        if(!host){
          host=document.createElement('div');host.id='twh-notification-host';
          const root=host.attachShadow({mode:'open'}),style=document.createElement('style'),list=document.createElement('div');
          style.textContent=':host{all:initial;position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;width:min(440px,calc(100vw - 24px));pointer-events:none;font:14px/1.4 system-ui,sans-serif}.stack{display:flex;flex-direction:column;gap:8px}.toast{pointer-events:auto;display:flex;align-items:flex-start;gap:12px;color:#fff;background:#242329;border:1px solid #777;border-left:4px solid #a970ff;border-radius:8px;padding:12px 14px;box-shadow:0 5px 20px #0009}.success{border-left-color:#32bf70}.error{border-left-color:#ef7366}.message{flex:1;min-width:0;overflow-wrap:anywhere}button{border:0;background:transparent;color:#eee;font:20px/1 system-ui;cursor:pointer;padding:0 2px}button:focus-visible{outline:2px solid #bf94ff;outline-offset:2px}';
          list.className='stack';root.append(style,list);document.body.append(host);
        }
        const list=host.shadowRoot.querySelector('.stack');while(list.children.length>=3)list.firstElementChild.remove();
        const toast=document.createElement('div'),text=document.createElement('span'),close=document.createElement('button');
        toast.className='toast '+kind;toast.setAttribute('role',kind==='error'?'alert':'status');text.className='message';text.textContent=message;
        close.type='button';close.setAttribute('aria-label','Закрыть уведомление');close.textContent='×';close.addEventListener('click',()=>toast.remove());
        toast.append(text,close);list.append(toast);setTimeout(()=>toast.remove(),cfg.seconds*1000);
      }
      function TwhNotificationSettings(){
        const [cfg,setCfg]=(0,g.useState)(twhNoticeCfg),[seconds,setSeconds]=(0,g.useState)(()=>String(twhNoticeCfg().seconds));
        (0,g.useEffect)(()=>{const changed=()=>{const next=twhNoticeCfg();setCfg(next);setSeconds(String(next.seconds))};window.addEventListener('twh-notifications-changed',changed);return()=>window.removeEventListener('twh-notifications-changed',changed)},[]);
        const set=(key,value)=>twhSaveNotices({...twhNoticeCfg(),[key]:value});
        const saveSeconds=()=>{const n=Number(seconds);const value=Number.isFinite(n)&&n>=1&&n<=60?Math.round(n):twhNoticeCfg().seconds;set('seconds',value)};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Показывать уведомления биндов',checked:cfg.enabled,onChange:value=>set('enabled',!!value)}),
          ...Object.entries(twhNoticeKinds).map(([key,label])=>g.default.createElement(Vn,{key,label,checked:cfg[key],onChange:value=>set(key,!!value)})),
          g.default.createElement('label',null,'Длительность уведомления, секунд (1–60)',g.default.createElement('input',{type:'number',min:1,max:60,step:1,value:seconds,onChange:e=>setSeconds(e.target.value),onBlur:saveSeconds,onKeyDown:e=>{if(e.key==='Enter')e.currentTarget.blur()}})),
          g.default.createElement('p',{className:'hint'},'Уведомления появляются по центру сверху. Настройки относятся к действиям биндов.'));
      }
      try{GM_addValueChangeListener(twhNoticeKey,(key,oldValue,newValue,remote)=>{if(remote)window.dispatchEvent(new Event('twh-notifications-changed'))})}catch(e){}

      // Never choose a channel from recommendations, avatars, guests or the URL alone.
      function twhResolveShortcutChannel(){
        const current=qo();if(!current)return {error:'Канал не добавлен: откройте основную страницу канала.'};
        const visible=node=>node.isConnected&&!node.closest('[aria-hidden="true"],[hidden]')&&node.getClientRects().length>0&&getComputedStyle(node).visibility!=='hidden';
        const sections=[...document.querySelectorAll('section#live-channel-stream-information')].filter(visible);
        if(!sections.length)return {error:'Канал не добавлен: сведения о трансляции не найдены или ещё не загрузились.'};
        if(sections.length!==1)return {error:'Канал не добавлен: найдено несколько видимых блоков сведений о трансляции.'};
        const headings=[...sections[0].querySelectorAll('h1')].filter(visible);
        if(!headings.length)return {error:'Канал не добавлен: заголовок канала в сведениях о трансляции не найден.'};
        if(headings.length!==1)return {error:'Канал не добавлен: найдено несколько заголовков каналов. Нужен ровно один.'};
        const link=headings[0].parentElement;
        if(!link||!link.matches('a[href]'))return {error:'Канал не добавлен: заголовок канала не содержит ссылку.'};
        const login=ae(link);
        if(!login)return {error:'Канал не добавлен: ссылка в заголовке не содержит корректный адрес канала Twitch.'};
        if(login!==current)return {error:'Канал не добавлен: заголовок не совпадает с адресом страницы. Дождитесь загрузки.'};
        return {login};
      }
      function twhRunListShortcut(kind){
        const result=twhResolveShortcutChannel();if(result.error){twhNotify('error',result.error);return}
        const login=result.login,target=kind==='white'?'whitelist':'blacklist',other=kind==='white'?'black':'white';
        if(R(kind).has(login)&&!R(other).has(login)){twhNotify('info',login+' уже находится в '+target+'.');return}
        const moved=R(other).has(login);
        if(!U1(login,kind)){twhNotify('error','Не удалось полностью сохранить '+login+' в '+target+'. Проверьте список и хранилище скрипта.');return}
        twhNotify('success',login+(moved?' перенесён в ':' добавлен в ')+target+'. Изменение сохранено локально.');
      }

      let twhBindRecording = null;
      const twhBindKey = 'twh.keybinds.v1';
      function twhBindCfg(){
        try{const saved=GM_getValue(twhBindKey,null)||{};return {enabled:saved.enabled===true,white:saved.white||null,black:saved.black||null,close:saved.close||null}}catch(e){return {enabled:false,white:null,black:null,close:null}}
      }
      function twhSaveBinds(cfg){GM_setValue(twhBindKey,cfg);window.dispatchEvent(new Event('twh-keybinds-changed'))}
      function twhBindFromEvent(e){
        const mods=[e.ctrlKey&&'Ctrl',e.altKey&&'Alt',e.shiftKey&&'Shift',e.metaKey&&'Meta'].filter(Boolean);
        return {code:e.code,ctrl:!!e.ctrlKey,alt:!!e.altKey,shift:!!e.shiftKey,meta:!!e.metaKey,label:[...mods,e.key===' '?'Space':e.key.length===1?e.key.toUpperCase():e.key].join(' + ')};
      }
      function twhSameBind(a,b){return !!a&&!!b&&a.code===b.code&&a.ctrl===b.ctrl&&a.alt===b.alt&&a.shift===b.shift&&a.meta===b.meta}
      function twhBindNotify(message){window.dispatchEvent(new CustomEvent('twh-keybinds-recording',{detail:message||''}))}
      function twhHandleBind(e){
        if(twhBindRecording){
          e.preventDefault();e.stopImmediatePropagation();
          if(e.repeat)return;
          if(e.key==='Escape'){twhBindRecording=null;twhBindNotify('Назначение отменено.');return}
          if(['Control','Shift','Alt','Meta','AltGraph'].includes(e.key))return;
          if(!e.code||e.code==='Unidentified'){twhBindNotify('Не удалось распознать клавишу. Попробуйте другую.');return}
          if(e.key==='Insert'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey){twhBindNotify('Insert уже открывает панель. Выберите другую клавишу.');return}
          const bind=twhBindFromEvent(e),cfg=twhBindCfg();
          if(['white','black','close'].some(k=>k!==twhBindRecording&&twhSameBind(cfg[k],bind))){twhBindNotify('Этот бинд уже назначен. Выберите другой.');return}
          cfg[twhBindRecording]=bind;twhBindRecording=null;twhSaveBinds(cfg);twhBindNotify('Бинд сохранён.');return;
        }
        if(e.repeat||e.isComposing||e.defaultPrevented)return;
        if(e.composedPath().some(node=>node instanceof Element&&(node.matches('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]')||node.isContentEditable)))return;
        const cfg=twhBindCfg();if(!cfg.enabled)return;
        const bind=twhBindFromEvent(e),action=['white','black','close'].find(k=>twhSameBind(cfg[k],bind));
        if(!action)return;
        e.preventDefault();e.stopImmediatePropagation();
        if(action==='close')window.close();else twhRunListShortcut(action);
      }
      document.addEventListener("keydown", b => {
        if(twhBindRecording){twhHandleBind(b);return}
        if(b.key === "Insert" && !b.repeat && !b.ctrlKey && !b.altKey && !b.metaKey && !b.shiftKey){b.preventDefault();b.stopPropagation();Lo();return}
        twhHandleBind(b);
      }, !0);
      function TwhBindSettings(){
        const [cfg,setCfg]=(0,g.useState)(twhBindCfg),[recording,setRecording]=(0,g.useState)(null),[message,setMessage]=(0,g.useState)('');
        (0,g.useEffect)(()=>{
          const changed=()=>setCfg(twhBindCfg()),recorded=e=>{setRecording(twhBindRecording);setMessage(e.detail||'')};
          window.addEventListener('twh-keybinds-changed',changed);window.addEventListener('twh-keybinds-recording',recorded);
          return()=>{twhBindRecording=null;window.removeEventListener('twh-keybinds-changed',changed);window.removeEventListener('twh-keybinds-recording',recorded)};
        },[]);
        const rows=[['white','Добавить канал в whitelist'],['black','Добавить канал в blacklist'],['close','Закрыть страницу']];
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Включить бинды',checked:cfg.enabled,onChange:value=>twhSaveBinds({...twhBindCfg(),enabled:!!value})}),
          ...rows.map(([key,label])=>g.default.createElement('div',{key,className:'toggle'},
            g.default.createElement('div',{className:'toggle-label'},label),
            g.default.createElement('div',{style:{display:'flex',gap:'6px',alignItems:'center'}},
              g.default.createElement('button',{type:'button',className:'secondary','aria-label':'Назначить: '+label,onClick:()=>{twhBindRecording=key;setRecording(key);setMessage('Нажмите клавишу или сочетание. Esc — отмена.')}},recording===key?'Нажмите клавишу…':cfg[key]?.label||'Не назначено'),
              g.default.createElement('button',{type:'button',className:'secondary','aria-label':'Очистить: '+label,disabled:!cfg[key],onClick:()=>{twhBindRecording=null;setRecording(null);twhSaveBinds({...twhBindCfg(),[key]:null});setMessage('Бинд удалён.')}},'×')))),
          message&&g.default.createElement('p',{className:'hint',role:'status'},message),
          g.default.createElement('p',{className:'hint'},'Канал берётся только из единственного видимого заголовка в сведениях о трансляции; он должен совпадать с адресом страницы. Бинды не срабатывают при вводе текста. Insert открывает панель. Закрытие вкладки зависит от ограничений браузера.'));
      }
      try{GM_addValueChangeListener(twhBindKey,(k,oldValue,newValue,remote)=>{if(remote)window.dispatchEvent(new Event('twh-keybinds-changed'))})}catch(e){}


      function twhIconsOn(){try{return GM_getValue('twh.ui.icons.v1',true)!==false}catch(e){return true}}
      function twhIconShapes(name){
        const P=d=>['path',{d}],C=(cx,cy,r)=>['circle',{cx,cy,r}],Q=(x,y,width,height,rx)=>['rect',{x,y,width,height,rx}];
        const m={
          x:[P('M18 6 6 18'),P('m6 6 12 12')],
          plus:[P('M12 5v14'),P('M5 12h14')],
          minus:[P('M5 12h14')],
          check:[P('M20 6 9 17l-5-5')],
          trash:[P('M3 6h18'),P('M8 6V4h8v2'),P('M19 6l-1 14H6L5 6'),P('M10 11v6'),P('M14 11v6')],
          shield:[P('M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'),P('m9 12 2 2 4-4')],
          ban:[C(12,12,9),P('M5.7 5.7l12.6 12.6')],
          tv:[Q(2,7,20,14,2),P('m17 2-5 5-5-5')],
          pickaxe:[P('M14.5 12.5 6.6 20.4a1.4 1.4 0 0 1-2-2l7.9-7.9'),P('M15.7 4.3A12.5 12.5 0 0 0 5.5 3a1 1 0 0 0 .1 1.7 22 22 0 0 1 6.3 3.4'),P('M17.7 3.7a1 1 0 0 0-1.4 0l-4.6 4.6a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z'),P('M19.7 8.3a12.5 12.5 0 0 1 1.3 10.2 1 1 0 0 1-1.7-.1 22 22 0 0 0-3.4-6.3')],
          bell:[P('M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9'),P('M10.3 21a1.9 1.9 0 0 0 3.4 0')],
          gear:[P('M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2z'),C(12,12,3)],
          bug:[P('m8 2 1.9 1.9'),P('M14.1 3.9 16 2'),P('M9 7.1v-1a3 3 0 1 1 6 0v1'),P('M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6'),P('M12 20v-9'),P('M6.5 9C4.6 8.8 3 7.1 3 5'),P('M6 13H2'),P('M3 21c0-2.1 1.7-3.9 3.8-4'),P('M21 5c0 2.1-1.6 3.8-3.5 4'),P('M22 13h-4'),P('M17.2 17c2.1.1 3.8 1.9 3.8 4')],
          q:[P('M8.5 8.5a3.5 3.5 0 0 1 6.8 1.2c0 2.3-3.3 3.3-3.3 3.3'),P('M12 18h.01')],
          radio:[C(12,12,2),P('M4.9 19.1C1 15.2 1 8.8 4.9 4.9'),P('M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5'),P('M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5'),P('M19.1 4.9C23 8.8 23 15.1 19.1 19')],
          toggle:[Q(2,6,20,12,6),C(16,12,2)],
          eye:[P('M2.1 12a10.9 10.9 0 0 1 19.8 0 10.9 10.9 0 0 1-19.8 0'),C(12,12,3)],
          eyeoff:[P('M10.7 5.1A10.7 10.7 0 0 1 22 12a13 13 0 0 1-1.7 2.7'),P('M14.1 14.2a3 3 0 0 1-4.2-4.2'),P('M17.5 17.5A10.7 10.7 0 0 1 2 12a13.2 13.2 0 0 1 4.5-5.5'),P('m2 2 20 20')],
          bookmark:[P('M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z')],
          globe:[C(12,12,10),P('M2 12h20'),P('M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z')],
          save:[P('M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z'),P('M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7'),P('M7 3v4a1 1 0 0 0 1 1h7')],
          refresh:[P('M21 12a9 9 0 1 1-2.6-6.4L21 8'),P('M21 3v5h-5')],
          reset:[P('M3 12a9 9 0 1 0 2.6-6.4L3 8'),P('M3 3v5h5')],
          copy:[Q(8,8,14,14,2),P('M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2')],
          scan:[P('M3 7V5a2 2 0 0 1 2-2h2'),P('M17 3h2a2 2 0 0 1 2 2v2'),P('M21 17v2a2 2 0 0 1-2 2h-2'),P('M7 21H5a2 2 0 0 1-2-2v-2'),P('M7 12h10')],
          file:[P('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'),P('M14 2v6h6'),P('M16 13H8'),P('M16 17H8')],
          download:[P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'),P('m7 10 5 5 5-5'),P('M12 15V3')],
          alert:[P('M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'),P('M12 9v4'),P('M12 17h.01')],
          on:[C(12,12,9),P('m8.5 12 2.5 2.5 4.5-5')],
          off:[C(12,12,9),P('M8 12h8')],
          gripbr:[P('M20 10 10 20'),P('M20 15l-5 5')],
          griptl:[P('M4 14 14 4'),P('M4 9l5-5')]
        };
        return m[name]||m.q;
      }
      function twhIcon(name,cls){return g.default.createElement('svg',{className:'ic'+(cls?' '+cls:''),viewBox:'0 0 24 24',width:16,height:16,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':'true',focusable:'false'},...twhIconShapes(name).map((x,i)=>g.default.createElement(x[0],{key:i,...x[1]})))}
      function twhIT(name,text,cls){return g.default.createElement('span',{className:'ict'},twhIcon(name,cls),g.default.createElement('span',{className:'ic-tx'},text))}
      function twhIL(name,text){return g.default.createElement('span',{className:'icl'},twhIcon(name),g.default.createElement('span',null,text))}
      function twhIconNode(name,cls){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');const a={class:'ic'+(cls?' '+cls:''),viewBox:'0 0 24 24',width:'16',height:'16',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'};for(const k in a)svg.setAttribute(k,a[k]);for(const [tag,attrs] of twhIconShapes(name)){const n=document.createElementNS(ns,tag);for(const k in attrs)n.setAttribute(k,String(attrs[k]));svg.append(n)}return svg}
      function twhTextNode(text){const x=document.createElement('span');x.className='ic-tx';x.textContent=text;return x}
      function twhApplyIcons(){const v=twhIconsOn()?'on':'off';document.getElementById('twh-host')?.setAttribute('data-icons',v);document.querySelectorAll('[data-twh-channel-actions]').forEach(n=>n.setAttribute('data-icons',v))}
      function TwhIconsToggle(){const [on,setOn]=(0,g.useState)(twhIconsOn);(0,g.useEffect)(()=>{const f=()=>setOn(twhIconsOn());window.addEventListener('twh-icons-changed',f);return()=>window.removeEventListener('twh-icons-changed',f)},[]);return g.default.createElement(Vn,{label:'Иконки вместо текста',description:'Подсказка появляется при наведении. Выключите, чтобы вернуть текстовые подписи.',checked:on,onChange:v=>{GM_setValue('twh.ui.icons.v1',!!v);setOn(!!v);twhApplyIcons()}})}
      try{GM_addValueChangeListener('twh.ui.icons.v1',()=>{twhApplyIcons();window.dispatchEvent(new Event('twh-icons-changed'))})}catch(e){}

      // Settings apply only to overlays on live video preview cards.
      function twhPreviewCfg(){try{const v=GM_getValue('twh.preview.overlays.v1',null);return {live:!!(v&&v.live),viewers:!!(v&&v.viewers)}}catch(e){return {live:false,viewers:false}}}
      function twhApplyPreviewCfg(){
        const cfg=twhPreviewCfg();let style=document.getElementById('twh-preview-overlays-style');
        if(!style){style=document.createElement('style');style.id='twh-preview-overlays-style';(document.head||document.documentElement).append(style)}
        const preview='[data-a-target="preview-card-image-link"]';
        style.textContent=(cfg.live?`${preview} .tw-channel-status-text-indicator{display:none!important}`:'')+
          (cfg.viewers?`${preview}:has(.tw-channel-status-text-indicator) .tw-media-card-stat,${preview}:has(img[src*="/previews-ttv/live_user_"]) .tw-media-card-stat{display:none!important}`:'');
      }
      function TwhPreviewToggles(){
        const [cfg,setCfg]=(0,g.useState)(twhPreviewCfg);
        (0,g.useEffect)(()=>{const f=()=>setCfg(twhPreviewCfg());window.addEventListener('twh-preview-overlays-changed',f);return()=>window.removeEventListener('twh-preview-overlays-changed',f)},[]);
        const set=(key,value)=>{const next={...twhPreviewCfg(),[key]:!!value};GM_setValue('twh.preview.overlays.v1',next);setCfg(next);twhApplyPreviewCfg()};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Скрывать плашку «В эфире» на превью',checked:cfg.live,onChange:v=>set('live',v)}),
          g.default.createElement(Vn,{label:'Скрывать количество зрителей на превью',checked:cfg.viewers,onChange:v=>set('viewers',v)}));
      }
      twhApplyPreviewCfg();
      try{GM_addValueChangeListener('twh.preview.overlays.v1',(key,oldValue,newValue,remote)=>{if(remote){twhApplyPreviewCfg();window.dispatchEvent(new Event('twh-preview-overlays-changed'))}})}catch(e){}

      function twhHideCfg(){if(!twhHideCfg.v){let v=null;try{v=GM_getValue('twh.hide.v1',null)}catch(e){}twhHideCfg.v={white:!!(v&&v.white),black:!!(v&&v.black)}}return twhHideCfg.v}
      function twhCardOf(a){
        const side=a.closest('.side-nav-card');
        if(side){const t=side.closest('.tw-transition');return t&&t.querySelectorAll('.side-nav-card').length===1?t:side}
        const art=a.closest('article');if(!art)return null;
        for(const sel of ['[data-target]','.tw-transition','.shelf-card__impression-wrapper']){const w=art.parentElement&&art.parentElement.closest(sel);if(w&&w.querySelectorAll('article').length===1)return w}
        return art;
      }
      function twhHideCard(a,login){
        try{
          if(!(a instanceof Element)||!a.matches('a[data-a-target="preview-card-channel-link"], a.side-nav-card__link'))return;
          if(!document.getElementById('twh-hide-style')){const st=document.createElement('style');st.id='twh-hide-style';st.textContent='[data-twh-hidden]{display:none!important}';(document.head||document.documentElement).append(st)}
          const card=twhCardOf(a);if(!card)return;
          const cfg=twhHideCfg(),name=login?String(login).toLowerCase():null;
          const kind=name?(d.has(name)?'black':r.has(name)?'white':null):null;
          if(kind&&cfg[kind])card.setAttribute('data-twh-hidden',kind);else if(card.hasAttribute('data-twh-hidden'))card.removeAttribute('data-twh-hidden');
        }catch(e){}
      }
      function TwhHideToggles(){
        const [cfg,setCfg]=(0,g.useState)(()=>({...twhHideCfg()}));
        const set=(k,v)=>{const next={...twhHideCfg(),[k]:!!v};try{GM_setValue('twh.hide.v1',next)}catch(e){}twhHideCfg.v=next;setCfg(next);Ye()};
        return g.default.createElement(g.default.Fragment,null,
          g.default.createElement(Vn,{label:'Скрывать каналы из whitelist',checked:cfg.white,onChange:v=>set('white',v)}),
          g.default.createElement(Vn,{label:'Скрывать каналы из blacklist',checked:cfg.black,onChange:v=>set('black',v)}),
          g.default.createElement('p',{className:'hint'},'Скрываются карточки в каталоге, рекомендациях и боковой панели. Чат и страница канала не скрываются.'));
      }
      try{GM_addValueChangeListener('twh.hide.v1',(k,o,n,remote)=>{if(remote){twhHideCfg.v=null;Ye()}})}catch(e){}
      const apiIntegration=(()=>{
      // API integration. The miner is only changed by explicitly confirmed actions.
      const API_CONFIG='twh.api.config.v1', API_QUEUE='twh.api.queue.v1', API_SEED='twh.api.seed.v1';
      let apiCache={}, apiSelections={}, retentionCache={}, syncBusy=false, syncMessage='', minerNames=null, minerError='', minerSequence=0;
      let activeProfile=GM_getValue('twh.profile.active.v1',null);
      const RESTART_PENDING_KEY='twh.miner.restart-pending.v1';
      function pendingProfileId(){return activeProfile===null||activeProfile===undefined?null:String(activeProfile)}
      function restartPendingState(){
        try{
          const raw=GM_getValue(RESTART_PENDING_KEY,null),cfg=getApiConfig();
          if(!raw||typeof raw!=='object'||raw.url!==cfg.url||raw.profile!==pendingProfileId()||raw.required!==true)return {required:false,logins:[]};
          const logins=Array.isArray(raw.logins)?raw.logins.filter(x=>typeof x==='string').map(x=>x.toLowerCase()):[];
          return {required:true,logins:[...new Set(logins)]};
        }catch(e){return {required:false,logins:[]}}
      }
      function saveRestartPending(state){
        try{GM_setValue(RESTART_PENDING_KEY,{url:getApiConfig().url,profile:pendingProfileId(),required:state.required===true,logins:state.logins,at:Date.now()});}catch(e){}
        ll();h();
      }
      function markRestartRequired(logins){
        const cur=restartPendingState();
        const add=(logins||[]).map(x=>String(x).toLowerCase()).filter(x=>/^[a-z0-9_]{1,25}$/.test(x));
        saveRestartPending({required:true,logins:[...new Set([...cur.logins,...add])]});
      }
      function removeRestartPendingLogin(login){
        const cur=restartPendingState(),name=String(login||'').toLowerCase();
        if(!cur.required||!cur.logins.includes(name))return;
        saveRestartPending({required:true,logins:cur.logins.filter(x=>x!==name)});
      }
      function clearRestartPending(){
        const cur=restartPendingState();
        if(!cur.required)return;
        try{GM_deleteValue(RESTART_PENDING_KEY);}catch(e){}
        ll();h();
      }
      function notMining(login){
        const cur=restartPendingState();
        return cur.required&&cur.logins.includes(String(login||'').toLowerCase());
      }
      function getApiConfig(){ return GM_getValue(API_CONFIG,{url:'',key:''}) || {url:'',key:''}; }
      // Arbitrary HTTPS API servers are supported, but Twitch origins are forbidden so the API key is never sent to Twitch.
      function isForbiddenApiHost(url){
        const hostname=String(url.hostname||'').toLowerCase().replace(/^\[|\]$/g,'').replace(/\.$/,'');
        return hostname==='twitch.tv'||hostname.endsWith('.twitch.tv');
      }
      function apiRequest(method,path,body){
        const cfg=getApiConfig();
        return new Promise((resolve,reject)=>{
          try {
            const url=new URL(cfg.url);
            if(!cfg.key || !/^https?:$/.test(url.protocol) || url.username || url.password || url.search || url.hash) throw Error('Укажите адрес API и ключ в настройках');
            if(isForbiddenApiHost(url)) throw Error('API-ключ нельзя отправлять на Twitch');
            if(url.protocol!=='https:' && !['localhost','127.0.0.1','[::1]'].includes(url.hostname)) throw Error('Для удалённого сервера нужен HTTPS или SSH-туннель');
            const base=url.href.replace(/\/$/,'');
            let finished=false,request; const finish=(fn,value)=>{if(!finished){finished=true;clearTimeout(timer);fn(value);}};
            const timer=setTimeout(()=>{finish(reject,Error('Превышено время ожидания API'));if(request&&request.abort)request.abort()},15000);
            request=GM_xmlhttpRequest({method,url:base+path,anonymous:true,redirect:'error',headers:{'X-API-Key':cfg.key,'Content-Type':'application/json',...(activeProfile===null?{}:{'X-Profile-Id':String(activeProfile)})},data:body===undefined?undefined:JSON.stringify(body),
              onload:r=>{ let data; try {data=JSON.parse(r.responseText);} catch {return finish(reject,Error('API вернул некорректный JSON'));} if(r.status<200||r.status>=300) return finish(reject,Error(`API ${r.status}: ${data.error||'ошибка'}`)); finish(resolve,data);},
              onerror:()=>finish(reject,Error('Нет соединения с API')),onabort:()=>finish(reject,Error('Запрос отменён'))});
          } catch(err){reject(err);}
        });
      }
      async function refreshMiner(){
        const id=++minerSequence;
        try { const data=await apiRequest('GET','/v1/channels'); if(!Array.isArray(data.channels))throw Error('Неожиданный формат каналов API'); const names=new Set(); for(const c of data.channels){if(typeof c.login!=='string')throw Error('Некорректный канал API');names.add(c.login.toLowerCase());} if(id===minerSequence){minerNames=names;minerError='';ll();h();} }
        catch(e){if(id===minerSequence){minerNames=null;minerError='Не удалось получить список майнера: '+e.message;ll();h();}}
        const pending=restartPendingState();
        if(id===minerSequence&&pending.required&&pending.logins.length){
          try { const online=await apiRequest('GET','/v1/online'); const active=new Set((Array.isArray(online.channels)?online.channels:[]).map(c=>String(c.login||'').toLowerCase())); const left=pending.logins.filter(x=>!active.has(x)); if(left.length!==pending.logins.length){ if(left.length)saveRestartPending({required:true,logins:left}); else clearRestartPending(); } } catch(e){}
        }
      }
      const OP_PREFIX='twh.api.op.v2.';
      function pendingOps(){
        return GM_listValues().filter(k=>k.startsWith(OP_PREFIX)).map(k=>({key:k,...GM_getValue(k,{})})).filter(x=>typeof x.id==='string'&&typeof x.login==='string').sort((a,b)=>(a.created||0)-(b.created||0)||a.id.localeCompare(b.id));
      }
      function migrateOldQueue(){
        const old=GM_getValue(API_QUEUE,{})||{};
        for(const [login,list] of Object.entries(old)){
          if(!/^[a-z0-9_]{1,25}$/.test(login)||!['white','black',null].includes(list)) continue;
          const id='legacy-'+login+'-'+(list||'none');
          GM_setValue(OP_PREFIX+id,{id,login,list,created:0});
        }
        if(Object.keys(old).length) GM_setValue(API_QUEUE,{});
      }
      function enqueueList(login,list){
        const id=crypto.randomUUID();
        GM_setValue(OP_PREFIX+id,{id,login,list,profile:activeProfile,created:Date.now()});
        syncLists().catch(()=>{});
      }
      async function syncLists(){
        if(syncBusy){while(syncBusy)await new Promise(r=>setTimeout(r,30));return;} if(!getApiConfig().url || !getApiConfig().key){syncMessage='Настройте API для синхронизации списков.'; h(); return;}
        syncBusy=true;let succeeded=false;
        try {
          migrateOldQueue();
          const cfg=getApiConfig();
          const status=await apiRequest('GET','/v1/profiles/status');
          if(status.active!==null && GM_getValue(API_SEED,'')!==cfg.url && (r.size||d.size)) throw Error('Локальные списки ещё не синхронизированы с этим сервером. Автоматический перенос в профиль остановлен');
          if(GM_getValue(API_SEED,'')!==cfg.url){
            const black=[...d], white=[...r].filter(x=>!d.has(x));
            const all=[...white.map(x=>[x,'white']),...black.map(x=>[x,'black'])];
            for(let i=0;i<all.length;i+=200){let chunk=all.slice(i,i+200);await apiRequest('POST','/v1/lists/import',{white:chunk.filter(x=>x[1]==='white').map(x=>x[0]),black:chunk.filter(x=>x[1]==='black').map(x=>x[0])});}
            GM_setValue(API_SEED,cfg.url);
          }
          if(status.active!==null){ if(activeProfile!==status.active){apiCache={};apiSelections={};retentionCache={};window.dispatchEvent(new Event('twh-profile-changed'));} activeProfile=status.active; GM_setValue('twh.profile.active.v1',activeProfile); }
          for(const op of pendingOps()){
            if(status.active!==null && op.profile!==activeProfile) continue;
            await apiRequest('PUT','/v1/lists/'+encodeURIComponent(op.login),{list:op.list,operation_id:op.id});
            GM_deleteValue(op.key);
          }
          // Transfer the old local dates once, before profile switching is allowed.
          if(GM_getValue('twh.profile.dates-migrated.v1','')!==cfg.url){
            const current=await apiRequest('GET','/v1/lists'),dates={};
            for(const name of current.white||[]){const local=GM_getValue(whiteOrderPrefix+name,null);if(local&&Number.isSafeInteger(local.time))dates[name]=local.time;}
            if(status.date_migration_open===false && GM_listValues().some(k=>k.startsWith(whiteOrderPrefix))){
              const key='twh.profile.legacy-dates-backup.v1';const existing=GM_getValue(key,{})||{},all={};for(const k of GM_listValues())if(k.startsWith(whiteOrderPrefix)){const v=GM_getValue(k,null);if(v&&Number.isSafeInteger(v.time))all[k.slice(whiteOrderPrefix.length)]=v.time;}GM_setValue(key,{...existing,...all});
            }else if(Object.keys(dates).length)await apiRequest('POST','/v1/lists/white-dates',{dates});
            GM_setValue('twh.profile.dates-migrated.v1',cfg.url);
          }
          if(status.active===null){const initial=await apiRequest('GET','/v1/profiles');activeProfile=initial.active;GM_setValue('twh.profile.active.v1',activeProfile);}
          const data=await apiRequest('GET','/v1/lists');
          if(data.active!==activeProfile) throw Error('Профиль изменился. Повторите синхронизацию');
          if(!Array.isArray(data.white)||!Array.isArray(data.black)) throw Error('Неожиданный формат списков API');
          GM_setValue('twh.white.server-order.v1',data.white);
          if(data.white_meta&&typeof data.white_meta==='object')for(const name of data.white){const meta=data.white_meta[name],stamp=meta&&Date.parse(meta.added_at);if(Number.isFinite(stamp))GM_setValue(whiteOrderPrefix+name,{time:stamp,sequence:meta.seq||0});}
          const allPending=pendingOps(),pending=allPending.filter(op=>op.profile===activeProfile),white=new Set(data.white),black=new Set(data.black);
          for(const op of pending) {white.delete(op.login);black.delete(op.login);if(op.list==='white')white.add(op.login);if(op.list==='black')black.add(op.login);}
          let changed=false;
          for(const name of new Set([...r,...d,...white,...black])){
            if(r.has(name)!==white.has(name)){GM_setValue(t+name,white.has(name));if(!white.has(name))forgetWhiteOrder(name);changed=true;}
            if(d.has(name)!==black.has(name)){GM_setValue(e+name,black.has(name));changed=true;}
          }
          if(changed){y();p();Ye();ll();} succeeded=true;
          syncMessage=allPending.length?'Не удалось синхронизировать изменения других профилей. Выберите нужный профиль или удалите ожидающие изменения.':'Списки синхронизированы';
        } catch(err){ syncMessage='Не удалось синхронизировать списки: '+err.message+'. Изменения сохранены локально и будут отправлены повторно.'; }
        finally{syncBusy=false; h();if(succeeded && pendingOps().some(op=>op.profile===activeProfile)) setTimeout(()=>syncLists().catch(()=>{}),0);}
      }
      setInterval(()=>{syncLists().catch(()=>{});},20000);
      setInterval(()=>{if(S?.host.isConnected && document.visibilityState==='visible')refreshMiner();},60000);
      document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible' && S?.host.isConnected)refreshMiner();});
      setTimeout(()=>{syncLists().catch(()=>{});},1000);
      const el=g.default.createElement;
      const btn=(label,action,disabled=false,icon)=>el('button',{className:'secondary',onClick:action,disabled},icon?twhIL(icon,label):label);
      const listBtn=(label,active,action)=>{const isPinned=qo()===label.toLowerCase();return el('button',{className:'api-entry',type:'button','aria-pressed':!!active,'data-pinned':isPinned||undefined,onClick:action},el('span',null,label,apiIntegration.notMining(label)&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),active&&el('span',{'aria-hidden':true},twhIT('check','✓')));};
      const toggle=(label,checked,onChange,disabled=false,icon)=>el('label',{title:icon?label:undefined,style:{display:'flex',alignItems:'center',gap:'8px',margin:'8px 0'}},el('input',{type:'checkbox','aria-label':icon?label:undefined,checked:!!checked,disabled,onChange:e=>onChange(e.target.checked),style:{height:'auto'}}),icon?twhIT(icon,label):label);
      const iconToggle=(label,checked,onChange,iconName,iconNameOff,disabled=false)=>el('button',{type:'button',className:'api-icon-toggle','aria-label':label,'aria-pressed':!!checked,title:label,disabled,onClick:()=>onChange(!checked)},twhIcon(checked?(iconNameOff||iconName):iconName));
      function MinerAction({login}) {
        const [armed,setArmed]=(0,g.useState)(null), [busy,setBusy]=(0,g.useState)(false), [error,setError]=(0,g.useState)('');
        const timer=(0,g.useRef)(null), deadline=(0,g.useRef)(0), mounted=(0,g.useRef)(true);
        (0,g.useEffect)(()=>()=>{mounted.current=false;clearTimeout(timer.current)},[]);
        const status=minerNames===null?null:minerNames.has(login.toLowerCase());
        async function act() {
          if(status===null||busy)return;
          if(armed===null){setError('');deadline.current=Date.now()+4000;setArmed(status);clearTimeout(timer.current);timer.current=setTimeout(()=>setArmed(null),4000);return;}
          if(Date.now()>=deadline.current){clearTimeout(timer.current);setArmed(null);return;}
          clearTimeout(timer.current);setArmed(null);setBusy(true);setError('');
          try {
            await refreshMiner();
            if(minerNames===null)throw Error(minerError||'Нет данных майнера');
            if(minerNames.has(login.toLowerCase())!==armed)throw Error('Канал уже изменился. Проверьте состояние и повторите.');
            let result;
            if(armed) result=await apiRequest('DELETE','/v1/channels/'+encodeURIComponent(login));
            else result=await apiRequest('POST','/v1/channels',{login,make_predictions:false,follow_raid:true,claim_drops:true,watch_streak:true});
            if(result&&result.restart_required){ if(armed)removeRestartPendingLogin(login); else markRestartRequired([login]); }
            delete apiCache.channels; delete apiCache.miner; delete apiCache.alerts;
            await refreshMiner();
            // The backend updates the canonical list with the miner change.
            await syncLists();
          } catch(e){if(mounted.current)setError(e.message);await refreshMiner();}
          finally{if(mounted.current)setBusy(false);}
        }
        const pending=armed!==null;
        return el('span',{className:'quick-wrap'},el('button',{type:'button',className:'quick-miner '+(pending?'confirm':status===true?'remove':'add'),disabled:busy||status===null,onClick:act,title:pending?'Нажмите ещё раз для подтверждения':status===true?'Убрать из майнера':'Добавить в майнер','aria-label':(pending?'Точно? ':status===true?'Убрать из майнера ':'Добавить в майнер ')+login},pending?'Точно?':twhIT(status===true?'minus':'plus',status===true?'Убрать':'Добавить')),error&&el('span',{className:'quick-error',role:'alert'},error));
      }
      function ProfilesPanel(){
        const [data,setData]=(0,g.useState)(null), [name,setName]=(0,g.useState)(''), [error,setError]=(0,g.useState)(''), [note,setNote]=(0,g.useState)(''), [busy,setBusy]=(0,g.useState)(false);
        async function load(){try{await syncLists();const status=await apiRequest('GET','/v1/profiles/status');if(status.active===null&&syncMessage.startsWith('Не удалось'))throw Error(syncMessage);setData(await apiRequest('GET','/v1/profiles'));if(syncMessage.startsWith('Не удалось'))setError(syncMessage);else setError('')}catch(e){setError(e.message)}}
        (0,g.useEffect)(()=>{load()},[]);
        async function act(method,path,body){
          setBusy(true);setError('');setNote('');
          try{const result=await apiRequest(method,path,body); if(result.active!==undefined){activeProfile=result.active;GM_setValue('twh.profile.active.v1',activeProfile);apiCache={};apiSelections={};retentionCache={};window.dispatchEvent(new Event('twh-profile-changed'));await syncLists();await refreshMiner();if(result.restart_required)markRestartRequired(minerNames?[...minerNames]:[]);else clearRestartPending();setNote(result.restart_required?'Профиль включён. Перезапустите майнер вручную.':'Профиль уже активен.');} else setNote('Сохранено.');await load();return true;}catch(e){setError(e.message);return false}finally{setBusy(false)}
        }
        async function create(e){e.preventDefault();const n=name.trim();if(!n){setError('Введите название профиля.');return;}if(await act('POST','/v1/profiles',{name:n}))setName('');}
        const activate=async p=>{if(p.id===data.active)return;await syncLists();if(pendingOps().some(op=>op.profile===activeProfile)){setError('Сначала синхронизируйте ожидающие изменения текущего профиля.');return;}await act('POST','/v1/profiles/'+p.id+'/activate',{});};
        const rename=p=>{const n=window.prompt('Новое название профиля:',p.name);if(n!==null&&n.trim()&&n.trim()!==p.name)act('PATCH','/v1/profiles/'+p.id,{name:n.trim()});};
        const remove=p=>{if(window.confirm('Удалить профиль «'+p.name+'»?'))act('DELETE','/v1/profiles/'+p.id);};
        const discard=()=>{if(!window.confirm('Удалить все несинхронизированные изменения списков на этом устройстве? Это действие нельзя отменить.'))return;for(const op of pendingOps())GM_deleteValue(op.key);syncLists().then(load);};
        return el('div',{className:'api-tab profile-panel'},el('div',{className:'api-alert-card profile-card'},el('div',{className:'api-alert-head'},el('h3',null,'Профили'),el('p',null,'Списки и настройки каналов')),el('div',{className:'profile-body'},el('form',{className:'profile-create',onSubmit:create},el('label',{htmlFor:'profile-name'},'Название'),el('div',null,el('input',{id:'profile-name',value:name,maxLength:80,placeholder:'Название профиля',onChange:e=>setName(e.target.value)}),el('button',{type:'submit',className:'primary',disabled:busy},'Создать'))),el('p',{className:'hint'},'Новый профиль пустой. Майнер перезапускается вручную.'),Object.keys(GM_getValue('twh.profile.legacy-dates-backup.v1',{})||{}).length>0&&el('div',{className:'notice error'},'Старые даты добавления сохранены только в резервной копии браузера: профиль уже переключали до синхронизации. Обратитесь за восстановлением.'),error&&el('div',{className:'notice error',role:'alert'},error),note&&el('div',{className:'notice',role:'status'},note),pendingOps().length>0&&el('div',{className:'notice'},'Ожидают изменения списков: '+pendingOps().length,' ',el('button',{type:'button',className:'secondary',onClick:discard},'Удалить ожидающие')),!data&&!error&&el('p',{className:'hint'},'Загрузка…'),data&&el('div',{className:'profile-list'},...data.profiles.map(p=>el('div',{className:'profile-row',key:p.id},el('button',{type:'button',className:'profile-select'+(p.id===data.active?' active':''),disabled:busy||p.id===data.active,onClick:()=>activate(p)},el('span',null,p.name),p.id===data.active&&el('span',{className:'profile-active'},'Активен')),el('div',{className:'profile-actions'},el('button',{type:'button',className:'secondary',disabled:busy,onClick:()=>rename(p),'aria-label':'Переименовать '+p.name},'Переименовать'),el('button',{type:'button',className:'secondary',disabled:busy||p.id===data.active,onClick:()=>remove(p),'aria-label':'Удалить '+p.name},'Удалить'))))))));
      }
      function ApiPanel({tab}){
        const [cache,setCache]=(0,g.useState)(()=>apiCache[tab]||null);
        const [error,setError]=(0,g.useState)(''); const [pollError,setPollError]=(0,g.useState)(''); const [notice,setNotice]=(0,g.useState)(''); const [busy,setBusy]=(0,g.useState)(false);
        const [selected,setSelectedState]=(0,g.useState)(()=>apiSelections[tab]||''); const setSelected=value=>{apiSelections[tab]=value;setSelectedState(value)}; const [query,setQuery]=(0,g.useState)('');
        const [cfg,setCfg]=(0,g.useState)(getApiConfig); const filterKey='twh.filters.'+tab+'.v1'; const readFilters=()=>{try{const v=GM_getValue(filterKey,null);return v&&typeof v==='object'?v:{}}catch(e){return {}}}; const saveFilter=(name,value)=>{try{GM_setValue(filterKey,{...readFilters(),[name]:!!value})}catch(e){}}; const [onlyOnline,setOnlyOnlineState]=(0,g.useState)(()=>readFilters().onlyOnline===true); const [onlyEnabled,setOnlyEnabledState]=(0,g.useState)(()=>readFilters().onlyEnabled===true); const [hideDefaults,setHideDefaultsState]=(0,g.useState)(()=>readFilters().hideDefaults===true); const setOnlyOnline=v=>{setOnlyOnlineState(!!v);saveFilter('onlyOnline',v)}, setOnlyEnabled=v=>{setOnlyEnabledState(!!v);saveFilter('onlyEnabled',v)}, setHideDefaults=v=>{setHideDefaultsState(!!v);saveFilter('hideDefaults',v)};
        const [edit,setEdit]=(0,g.useState)(()=>{const c=tab==='miner'&&apiCache.miner?.config.channels.find(x=>x.login===selected);return c?{original:c.login,login:c.login,...c.settings}:null}); const [channelOptions,setChannelOptions]=(0,g.useState)(null);
        const optionVersions=(0,g.useRef)({});
        const [interval,setIntervalText]=(0,g.useState)(''); const [globalMode,setGlobalMode]=(0,g.useState)('no');
        const [logs,setLogs]=(0,g.useState)(''); const [lines,setLines]=(0,g.useState)('100'); const [logSource,setLogSource]=(0,g.useState)('file');
        const seq=(0,g.useRef)(0), mounted=(0,g.useRef)(true), selectedRef=(0,g.useRef)(''); selectedRef.current=selected;
        (0,g.useEffect)(()=>()=>{mounted.current=false;seq.current++},[]);
        const safe=fn=>{if(mounted.current)fn();};
        async function load(){
          const id=++seq.current; safe(()=>setBusy(true)); safe(()=>setError(''));
          try{
            let result;
            if(tab==='miner') result={config:await apiRequest('GET','/v1/channels')};
            else if(tab==='general') result={settings:await apiRequest('GET','/v1/settings')};
            else if(tab==='diagnostics') result={diagnostics:await apiRequest('GET','/v1/diagnostics')};
            else {
              const chosen=selected; const [snap,config,online,options]=await Promise.all([apiRequest('GET','/v1/snapshots'),apiRequest('GET','/v1/channels'),apiRequest('GET','/v1/online'),tab==='alerts'&&chosen?apiRequest('GET','/v1/channels/'+encodeURIComponent(chosen)+'/notifications').catch(()=>null):Promise.resolve(null)]);
              result={snap,config,online}; if(options&&id===seq.current&&selectedRef.current===chosen) safe(()=>setChannelOptions({...options,__login:chosen}));
            }
            if(id!==seq.current)return;
            apiCache[tab]=result; safe(()=>setCache(result));
            if(tab==='general'){safe(()=>setIntervalText(String(result.settings.interval))); safe(()=>setGlobalMode(result.settings.retention_global));}
          } catch(e){if(id===seq.current)safe(()=>setError(e.message));}
          finally {if(id===seq.current)safe(()=>setBusy(false));}
        }
        (0,g.useEffect)(()=>{if(tab!=='api-config')load();},[tab]);
        (0,g.useEffect)(()=>{const f=()=>{setSelected('');setChannelOptions(null);load()};window.addEventListener('twh-profile-changed',f);return()=>window.removeEventListener('twh-profile-changed',f)},[tab]);
        (0,g.useEffect)(()=>{
          if(tab!=='alerts')return;
          let alive=true, pending=false;
          const poll=async()=>{
            if(!alive||pending||document.visibilityState!=='visible')return;
            pending=true;const id=seq.current;
            try{const snap=await apiRequest('GET','/v1/snapshots');if(!Array.isArray(snap.channels))throw Error('Некорректный ответ о каналах');
              if(alive&&id===seq.current){setPollError('');setCache(prev=>{if(!prev)return prev;const result={...prev,snap};apiCache[tab]=result;return result})}
            }catch(e){if(alive&&id===seq.current)setPollError('Не удалось обновить данные: '+e.message)}finally{pending=false}
          };
          const timer=setInterval(poll,15000);const visible=()=>{if(document.visibilityState==='visible')poll()};document.addEventListener('visibilitychange',visible);
          return()=>{alive=false;clearInterval(timer);document.removeEventListener('visibilitychange',visible)};
        },[tab]);
        (0,g.useEffect)(()=>{if(tab!=='general')return;const reload=()=>load();window.addEventListener('twh-api-config-updated',reload);return()=>window.removeEventListener('twh-api-config-updated',reload)},[tab]);
        (0,g.useEffect)(()=>{
          if(tab!=='alerts'||!selected){setChannelOptions(null);return;}
          let alive=true;const version=optionVersions.current[selected]||0;setChannelOptions(null);
          apiRequest('GET','/v1/channels/'+encodeURIComponent(selected)+'/notifications').then(x=>{if(alive&&version===(optionVersions.current[selected]||0)){setChannelOptions({...x,__login:selected});}}).catch(e=>{if(alive&&!/^API 404\b/.test(e.message||''))setError(e.message)});
          return ()=>{alive=false};
        },[tab,selected]);
        async function mutate(method,path,body,confirmText){
          if(confirmText&&!window.confirm(confirmText)) return false;
          seq.current++;setBusy(true);setError('');setNotice('');
          try{const result=await apiRequest(method,path,body); if(path==='/v1/miner/restart')clearRestartPending(); else if(result&&result.restart_required){ if(method==='DELETE'&&path.startsWith('/v1/channels/'))removeRestartPendingLogin(decodeURIComponent(path.slice('/v1/channels/'.length))); else if((method==='POST'||method==='PATCH')&&/^\/v1\/channels(\/|$)/.test(path)&&body&&body.login){ if(method==='PATCH'){const old=decodeURIComponent(path.slice('/v1/channels/'.length)); if(old!==body.login)removeRestartPendingLogin(old);} markRestartRequired([body.login]); } else markRestartRequired([]); } if(tab==='miner'){await refreshMiner();await syncLists();} await load();safe(()=>setNotice(tab==='miner'?(path==='/v1/miner/restart'?'Майнер перезапущен.':'Сохранено. Для применения перезапустите майнер.'):result.restart_required?'Сохранено. Для применения перезапустите майнер.':result.status==='requested'?'Чтение лога запрошено.':''));return true;} catch(e){safe(()=>setError(e.message));safe(()=>setBusy(false));return false;}
        }
        function saveConfig(){
          try{const u=new URL(cfg.url);if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.search||u.hash||!cfg.key)throw Error('Введите корректный адрес и ключ');
            if(isForbiddenApiHost(u))throw Error('API-ключ нельзя отправлять на Twitch');
            if(u.protocol!=='https:'&&!['localhost','127.0.0.1','[::1]'].includes(u.hostname))throw Error('Нужен HTTPS или SSH-туннель на localhost');
            const newUrl=u.href.replace(/\/$/,'');const previous=getApiConfig().url;if(previous&&previous!==newUrl&&(pendingOps().length||Object.keys(GM_getValue(API_QUEUE,{})||{}).length))throw Error('Есть несинхронизированные изменения списков. Сначала восстановите соединение с прежним сервером.');
            GM_setValue(API_CONFIG,{url:newUrl,key:cfg.key});if(previous!==newUrl){activeProfile=null;GM_setValue('twh.profile.active.v1',null)}apiCache={};retentionCache={};minerNames=null;minerError='';minerSequence++;ll();if(S?.host.isConnected)refreshMiner();window.dispatchEvent(new Event('twh-api-config-updated'));setError('Сохранено. Откройте нужную вкладку.'); syncLists().catch(()=>{});
          }catch(e){setError(e.message)}
        }
        if(tab==='api-config')return el('div',null,el('p',{className:'hint'},'Удалённый сервер — только HTTPS. Для SSH-туннеля используйте http://127.0.0.1:8765.'),el('label',null,'Адрес API',el('input',{value:cfg.url,placeholder:'http://127.0.0.1:8765',onChange:e=>setCfg({...cfg,url:e.target.value})})),el('label',null,'API-ключ',el('input',{type:'password',value:cfg.key,autoComplete:'off',onChange:e=>setCfg({...cfg,key:e.target.value})})),btn('Сохранить',saveConfig,false,'save'),el('p',{className:'hint'},'Ключ хранится в Tampermonkey; не передавайте его другим.'),error&&el('div',{className:'notice',role:'status'},error));
        const top=null;
        const msg=el(g.default.Fragment,null,error&&el('div',{className:'notice error',role:'alert'},error,' ',btn('Повторить',load,busy,'refresh')),pollError&&el('div',{className:'notice error',role:'alert'},pollError),notice&&el('div',{className:'notice',role:'status'},notice));
        const optionReady=tab==='alerts'&&!!selected&&channelOptions?.__login===selected;
        if(!cache)return el('div',{className:(tab==='channels'||tab==='alerts'||tab==='miner')?'api-tab':undefined},top,msg,tab==='channels'&&el('input',{placeholder:'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)}),!error&&!busy&&el('p',null,'Нет данных. Настройте API.'));
        if(tab==='general'){
          const globalSelect=(label,key)=>el('label',null,label,el('select',{value:cache.settings[key]||'no',disabled:busy,onChange:e=>mutate('PATCH','/v1/settings',{[key]:e.target.value})},el('option',{value:'no'},'Выкл.'),el('option',{value:'yes'},'Вкл.')));
          return el('div',null,top,msg,
            el('label',null,'Частота чтения лога, секунд',el('input',{type:'number',min:1,max:999999999,value:interval,onChange:e=>setIntervalText(e.target.value),onKeyDown:e=>{if(e.key==='Enter')e.currentTarget.blur()},onBlur:()=>{let n=Number(interval);if(!Number.isInteger(n)||n<1||n>999999999){setError('Введите целое число секунд от 1 до 999999999');return;}if(n!==cache.settings.interval)mutate('PATCH','/v1/settings',{interval:n});}})),
            globalSelect('Сохранять уведомления после отправки','retention_global'),
            globalSelect('Суммировать нехватку для всех выбранных наград','aggregate_shortage_global'),
            globalSelect('Повторное уведомление','online_only_global'),
            globalSelect('Скрыть стандартные награды в боте','hide_default_rewards'),
            el('p',{className:'hint'},'Это общие значения. В настройках каждого канала можно выбрать общее значение или своё. При неизвестном статусе онлайна уведомление ожидает подтверждения.'));
        }
        if(tab==='diagnostics'){
          return el('section',{className:'api-section'},el('h3',null,'Состояние бота'),top,msg,
            el('p',{className:'hint'},'Состояние источника и сбора; API-ключ не включается.'),
            el('pre',{className:'debug-output'},JSON.stringify(cache.diagnostics,null,2)),
            el('div',{className:'actions'},btn('Прочитать лог сейчас',()=>mutate('POST','/v1/refresh'),busy,'refresh'),btn('Копировать диагностику',()=>GM_setClipboard(JSON.stringify(cache.diagnostics,null,2),'text'),false,'copy')),el('h3',null,'Логи майнера'),el('p',{className:'hint'},'Логи могут содержать секреты. Не пересылайте их без проверки.'),el('label',null,'Источник',el('select',{value:logSource,onChange:e=>setLogSource(e.target.value)},el('option',{value:'file'},'Файл лога'),el('option',{value:'docker'},'Docker stdout/stderr'))),el('label',null,'Последних строк',el('input',{type:'number',min:1,max:2000,value:lines,onChange:e=>setLines(e.target.value)})),btn('Показать лог',async()=>{let n=Number(lines);if(!Number.isInteger(n)||n<1||n>2000){setError('Введите число строк от 1 до 2000');return;}try{const x=await apiRequest('GET','/v1/miner/logs?source='+logSource+'&lines='+n);setLogs(x.logs||'Лог пуст');}catch(e){setError(e.message)}},false,'file'),logs&&el('pre',{className:'debug-output'},logs));
        }
        if(tab==='miner'){
          const cur=qo();
          const items=cache.config.channels.filter(x=>x.login.includes(query.toLowerCase())).sort((a,b)=>(+(cur===b.login.toLowerCase())-+(cur===a.login.toLowerCase()))||a.login.localeCompare(b.login));
          const fields=['make_predictions','follow_raid','claim_drops','watch_streak']; const fieldNames={make_predictions:'Участвовать в предсказаниях',follow_raid:'Следовать за рейдами',claim_drops:'Получать Drops',watch_streak:'Серия просмотров'};
          return el('div',{className:'api-tab'},top,msg,
            el('div',{className:'api-panel-layout'},
              el('section',{className:'api-panel-card','aria-label':'Каналы майнера'},
                el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length))),
                el('div',{className:'api-panel-search'},el('input',{placeholder:'Поиск',value:query,onChange:e=>setQuery(e.target.value)})),
                el('div',{className:'api-list'},...items.map(c=>listBtn(c.login,selected===c.login,()=>{setSelected(c.login);setEdit({original:c.login,login:c.login,...c.settings});})))),
              el('section',{className:'api-panel-card','aria-label':'Настройки майнера'},
                el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Майнер'),el('p',null,selected?'Канал: '+selected:'Добавьте или выберите канал'))),
                el('div',{className:'api-panel-body'},
                  btn('Добавить канал',()=>{setSelected('');setEdit({original:null,login:'',make_predictions:false,follow_raid:true,claim_drops:true,watch_streak:true})},busy,'plus'),
                  edit&&el('div',null,el('label',null,'Ник канала',el('input',{value:edit.login,onChange:e=>setEdit({...edit,login:e.target.value})})),...fields.map(k=>el('label',{key:k},fieldNames[k],el('select',{value:edit[k]===null?'unknown':String(edit[k]),onChange:e=>setEdit({...edit,[k]:e.target.value==='unknown'?null:e.target.value==='true'})},el('option',{value:'unknown'},'Неизвестно'),el('option',{value:'true'},'Да'),el('option',{value:'false'},'Нет')))),
                  btn('Сохранить',async()=>{const login=edit.login.trim().toLowerCase();if(!/^[a-z0-9_]{1,25}$/.test(login)){setError('Некорректный ник');return;}const payload={login};fields.forEach(k=>{if(edit[k]!==null)payload[k]=edit[k]});if(await mutate(edit.original?'PATCH':'POST',edit.original?'/v1/channels/'+encodeURIComponent(edit.original):'/v1/channels',payload)){setSelected('');setEdit(null)}},busy,'save'),
                  edit.original&&btn('Удалить',async()=>{if(await mutate('DELETE','/v1/channels/'+encodeURIComponent(edit.original),undefined,`Удалить ${edit.original} из конфигурации майнера?`)){setSelected('');setEdit(null)}},busy,'trash'),
                  btn('Перезапустить майнер',()=>mutate('POST','/v1/miner/restart',undefined,'Перезапустить контейнер майнера?'),busy,'refresh'))))));
        }
        const byLogin=new Map(cache.snap.channels.map(c=>[c.login.toLowerCase(),c]));
        const states=new Map(cache.online.channels.map(x=>[x.login.toLowerCase(),x.state]));
        const remaining=snapshot=>snapshot && Number.isFinite(snapshot.shortage) ? snapshot.shortage : null;
        const cur=qo();
        const items=cache.config.channels.map(c=>{const snap=byLogin.get(c.login.toLowerCase());return {login:c.login,snapshot:snap,state:states.get(c.login.toLowerCase())||'unknown',remaining:tab==='alerts'?remaining(snap):null,isPinned:cur===c.login.toLowerCase(),notMining:apiIntegration.notMining(c.login)}}).filter(c=>c.login.toLowerCase().includes(query.toLowerCase())).filter(c=>!onlyOnline||c.state==='online');
        items.sort((a,b)=>(b.isPinned-a.isPinned)||(tab==='alerts'?((a.remaining===null)-(b.remaining===null)||(a.remaining??0)-(b.remaining??0)):0)||a.login.localeCompare(b.login));
        const current=items.find(c=>c.login===selected);const snap=current?.snapshot;
        const isDefaultReward=r=>{if(!snap||snap.id==null||typeof r.id!=='string')return false;const prefix=String(snap.id)+':';return r.id.startsWith(prefix)&&/^[A-Z][A-Z0-9_]*$/.test(r.id.slice(prefix.length));};
        async function notificationChange(body){const login=selected;seq.current++;optionVersions.current[login]=(optionVersions.current[login]||0)+1;setBusy(true);setError('');try{const x=await apiRequest('PATCH','/v1/channels/'+encodeURIComponent(login)+'/notifications',body);if(mounted.current&&selectedRef.current===login)setChannelOptions({...x,__login:login});await load()}catch(e){safe(()=>{setError(e.message);setBusy(false)})}}
        if(tab==='alerts'){
          const canEdit=!!current&&optionReady;
          const check=(label,description,checked,onChange,disabled=false)=>el('label',{className:'api-alert-check'},
            el('input',{type:'checkbox',checked:!!checked,disabled,onChange:e=>onChange(e.target.checked)}),
            el('span',null,label,description&&el('small',null,description)));
          const field=(label,description,key,effectiveKey)=>el('label',{className:'api-alert-field'},label,
            el('select',{value:canEdit?(channelOptions[key]||'inherit'):'',disabled:busy||!canEdit,'aria-label':label,
              onChange:e=>notificationChange({[key]:e.target.value})},
              !canEdit&&el('option',{value:''},'Выберите канал'),
              el('option',{value:'inherit'},'Общее'+(canEdit?' ('+(channelOptions[effectiveKey]?'вкл.':'выкл.')+')':'')),
              el('option',{value:'yes'},'Включено'),el('option',{value:'no'},'Выключено')),
            el('small',null,description));
          const shownRewards=snap?snap.rewards.filter(r=>(r.present||r.tracked)&&(!onlyEnabled||r.enabled)&&(!hideDefaults||!isDefaultReward(r))).sort((a,b)=>{const x=a.cost==null?NaN:Number(a.cost),y=b.cost==null?NaN:Number(b.cost);return (Number.isFinite(y)?y:-Infinity)-(Number.isFinite(x)?x:-Infinity)}):[];
          return el('div',{className:'api-tab api-alert-tab'},msg,
            el('div',{className:'api-alert-layout'},
              el('section',{className:'api-alert-card api-alert-settings','aria-label':'Настройки уведомлений'},
                el('div',{className:'api-alert-head'},el('h3',null,'Настройки'),el('p',null,'Фильтры и параметры канала')),
                el('div',{className:'api-alert-settings-body'},
                  el('div',{className:'api-alert-group'},el('h4',null,'Показать в списке'),
                    check('Каналы в эфире','Скрыть каналы не в эфире.',onlyOnline,setOnlyOnline),
                    check('Включённые награды','Скрыть выключенные стримером.',onlyEnabled,setOnlyEnabled),
                    check('Скрыть стандартные','Убрать встроенные награды Twitch.',hideDefaults,setHideDefaults)),
                  el('div',{className:'api-alert-group'},el('h4',null,'Настройки канала'),
                    el('p',{className:'api-alert-hint'},current?'Канал: '+current.login:'Выберите канал в списке.'),
                    check('Уведомления','Разрешить уведомления канала.',canEdit&&channelOptions.alerts,v=>notificationChange({alerts:v}),busy||!canEdit),
                    field('Сохранять после отправки','Оставить награду в отслеживании.','retention','retain_effective'),
                    field('Суммировать награды','Ждать баллы на все выбранные награды.','aggregate_shortage','aggregate_effective'),
                    field('Повторное уведомление','Уведомлять, когда канал онлайн и хватает баллов.','online_only','online_only_effective')))),
              el('section',{className:'api-alert-card api-alert-channels','aria-label':'Каналы'},
                el('div',{className:'api-alert-head'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length)),
                el('div',{className:'api-alert-search'},el('input',{placeholder:'Поиск канала','aria-label':'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)})),
                el('div',{className:'api-list'},items.length?items.map(c=>{
                  const active=selected===c.login, state=c.state==='online'?'онлайн':c.state==='offline'?'офлайн':'нет данных об онлайне';
                  const isPinned=qo()===c.login.toLowerCase();
                  const balance=c.snapshot?.balance==null?'—':Number(c.snapshot.balance).toLocaleString('ru-RU');
                  return el('div',{key:c.login,className:'api-channel-row alerts-row','data-selected':active,'data-pinned':isPinned||undefined,onClick:()=>setSelected(c.login)},
                    el('span',{className:'api-channel-name'},el('span',{className:'api-online-dot'+(c.state==='online'?' online':''),title:state,'aria-hidden':true}),
                      el('a',{href:'https://www.twitch.tv/'+encodeURIComponent(c.login),target:'_blank',rel:'noopener noreferrer',title:'Открыть канал: '+state,'aria-label':c.login+' — открыть канал, '+state,onClick:e=>e.stopPropagation()},c.login),c.notMining&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),
                    el('span',{className:'api-row-right'},el('button',{type:'button',className:'api-row-select','aria-label':'Выбрать канал '+c.login,'aria-pressed':active,title:'Баланс: '+balance,onClick:e=>{e.stopPropagation();setSelected(c.login)}},balance),
                      el('span',{className:'api-shortage'+(c.remaining!==null&&c.remaining>0?' missing':''),title:c.remaining===null?'Нет данных о выбранных наградах':c.remaining===0?'Баллов хватает':'Не хватает баллов'},c.remaining===null?'—':c.remaining===0?'✓':'−'+c.remaining.toLocaleString('ru-RU'))));
                }):el('p',{className:'api-alert-empty'},'Каналы не найдены.'))),
              el('section',{className:'api-alert-card api-alert-rewards','aria-label':'Награды канала'},
                el('div',{className:'api-alert-head'},el('h3',null,'Награды'),el('p',null,current?current.login:'Выберите канал')),
                !current?el('p',{className:'api-alert-empty'},'Выберите канал, чтобы увидеть награды.'):
                !snap?el('p',{className:'api-alert-empty'},'Данных от майнера пока нет.'):
                !shownRewards.length?el('p',{className:'api-alert-empty'},'Нет наград с текущими фильтрами.'):
                el('div',{className:'api-rewards'},...shownRewards.map(r=>el('label',{className:'api-reward',key:r.id},
                  el('input',{type:'checkbox',checked:r.tracked,disabled:busy||(!r.present&&!r.tracked),onChange:e=>mutate('PUT','/v1/watches/'+encodeURIComponent(current.login)+'/'+encodeURIComponent(r.id),{enabled:e.target.checked}),'aria-label':'Отслеживать награду '+r.title}),
                  el('span',null,r.title,' · ',Number(r.cost).toLocaleString('ru-RU'),r.enabled?'':' · выключена',r.present?'':' · отсутствует')))))));
        }
        const shownRewards=snap?snap.rewards.filter(r=>(r.present||r.tracked)&&(!hideDefaults||!isDefaultReward(r))).sort((a,b)=>{const x=a.cost==null?NaN:Number(a.cost),y=b.cost==null?NaN:Number(b.cost);return (Number.isFinite(y)?y:-Infinity)-(Number.isFinite(x)?x:-Infinity)}):[];
        return el('div',{className:'api-tab'},top,msg,
          el('div',{className:'api-panel-layout'},
            el('section',{className:'api-panel-card','aria-label':'Каналы'},
              el('div',{className:'api-panel-head'},
                el('div',{className:'api-panel-head-main'},el('h3',null,'Каналы'),el('p',null,'Выберите канал · '+items.length)),
                el('div',{className:'api-panel-head-actions'},
                  iconToggle('Только онлайн',onlyOnline,setOnlyOnline,'radio'),
                  iconToggle('Скрыть стандартные',hideDefaults,setHideDefaults,'eye','eyeoff'))),
              el('div',{className:'api-panel-search'},
                el('input',{placeholder:'Поиск канала','aria-label':'Поиск канала',value:query,onChange:e=>setQuery(e.target.value)})),
              el('div',{className:'api-list'},items.length?items.map(c=>{
                const active=selected===c.login, state=c.state==='online'?'онлайн':c.state==='offline'?'офлайн':'нет данных об онлайне';
                const balance=c.snapshot?.balance==null?'—':Number(c.snapshot.balance).toLocaleString('ru-RU');
                return el('div',{key:c.login,className:'api-channel-row alerts-row','data-selected':active,'data-pinned':c.isPinned||undefined,onClick:()=>setSelected(c.login)},
                  el('span',{className:'api-channel-name'},el('span',{className:'api-online-dot'+(c.state==='online'?' online':''),title:state,'aria-hidden':true}),el('a',{href:'https://www.twitch.tv/'+encodeURIComponent(c.login),target:'_blank',rel:'noopener noreferrer',title:'Открыть канал: '+state,'aria-label':c.login+' — открыть канал, '+state,onClick:e=>e.stopPropagation()},c.login),c.notMining&&el('span',{className:'not-mining',role:'img',title:'Канал не майнится','aria-label':'Не майнится'})),
                  el('span',{className:'api-row-right'},el('button',{type:'button',className:'api-row-select','aria-label':'Выбрать канал '+c.login,'aria-pressed':active,title:'Баланс: '+balance,onClick:e=>{e.stopPropagation();setSelected(c.login)}},balance)));
              }):el('p',{className:'api-alert-empty'},'Каналы не найдены.'))),
            el('section',{className:'api-panel-card','aria-label':'Награды канала'},
              el('div',{className:'api-panel-head'},el('div',{className:'api-panel-head-main'},el('h3',null,'Награды'),el('p',null,current?'Канал: '+current.login:'Выберите канал'))),
              el('div',{className:'api-panel-body'},
                !current?el('p',{className:'api-alert-empty'},'Выберите канал, чтобы увидеть награды.'):
                !snap?el('p',{className:'api-alert-empty'},'Данных от майнера пока нет.'):
                !shownRewards.length?el('p',{className:'api-alert-empty'},'Нет наград с текущими фильтрами.'):
                el('div',{className:'api-rewards'},...shownRewards.map(r=>el('div',{className:'api-reward',key:r.id},
                  el('span',null,r.title,' · ',Number(r.cost).toLocaleString('ru-RU'),el('span',{className:'ic-tx'},' · ',r.enabled?'вкл.':'выкл.',r.present?'':' · отсутствует'),el('span',{className:'ic-only '+(r.enabled?'rw-on':'rw-off'),role:'img',title:r.enabled?'Награда включена':'Награда выключена','aria-label':r.enabled?'включена':'выключена'},twhIcon(r.enabled?'on':'off')),!r.present&&el('span',{className:'ic-only rw-missing',role:'img',title:'Награда отсутствует','aria-label':'отсутствует'},twhIcon('alert'))))))))));
      }

function sortedWhite(names){
        const stored=GM_getValue('twh.white.server-order.v1',[]), server=Array.isArray(stored)?stored:[];
        const order=new Map(server.map((name,index)=>[name,index]));
        const latest=new Map(); for(const op of pendingOps())if(op.profile===activeProfile)latest.set(op.login,op);
        const pending=[...latest.values()].filter(op=>op.list==='white').sort((a,b)=>(b.created||0)-(a.created||0)||b.id.localeCompare(a.id));
        const pendingOrder=new Map(pending.map((op,index)=>[op.login,index]));
        const local=new Map(names.map(name=>[name,GM_getValue(whiteOrderPrefix+name,null)]));
        const rank=name=>pendingOrder.has(name)?0:order.has(name)?1:2;
        return names.sort((a,b)=>{const ar=rank(a),br=rank(b); if(ar!==br)return ar-br; if(ar===0)return pendingOrder.get(a)-pendingOrder.get(b); if(ar===1)return order.get(a)-order.get(b); const x=local.get(a),y=local.get(b);return (y?.time||0)-(x?.time||0)||(y?.sequence||0)-(x?.sequence||0)||a.localeCompare(b)});
      }
return {enqueueList,ApiPanel,ProfilesPanel,MinerAction,sortedWhite, syncNow:syncLists, refreshMiner, minerCount:names=>minerNames===null?null:names.filter(name=>minerNames.has(name.toLowerCase())).length, minerStatus:login=>minerNames===null?'Майнер: нет данных':minerNames.has(login.toLowerCase())?'В майнере':'Не в майнере', minerError:()=>minerError, listError:()=>syncMessage.startsWith('Не удалось')||syncMessage.startsWith('Настройте')?syncMessage:'', notMining};
})();
      function q1() {
        let [b, E] = (0, g.useState)(0), [_, z] = (0, g.useState)(!1), [D, H] = (0, g.useState)("main"), [J, ot] = (0, g.useState)(""), [L, _t] = (0, g.useState)(!1), [zt, Q] = (0, g.useState)(0), mt = G1(_);
        return (0, g.useLayoutEffect)(() => (Lo = () => z(q => !q), ha && (ha = !1, z(q => !q)), () => {
          Lo = () => {
            ha = !ha
          }
        }), []), (0, g.useEffect)(() => {
          if (!_) return;
          let q = setInterval(() => Q(ya => ya + 1), 1e3);
          return () => clearInterval(q)
        }, [_]), (0, g.useEffect)(() => (h = () => E(q => q + 1), () => {
          h = () => {}
        }), []), _ ? g.default.createElement("aside", {
          ref: mt.panelRef,
          className: "panel",
          "aria-label": "Twitch Watchlist"
        }, g.default.createElement("header", {
          title: "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u043F\u0430\u043D\u0435\u043B\u044C \u0437\u0430 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
          onPointerDown: q => mt.start(q, "move"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop
        }, g.default.createElement("div", {
          className: "brand"
        }, g.default.createElement("span", {
          className: "brandmark"
        }, "W"), g.default.createElement("div", null, g.default.createElement("strong", null, "Watchlist"), g.default.createElement("span", {
          className: "brand-sub"
        }, "TWITCH \xB7 INSERT"))), g.default.createElement("button", {
          className: "iconbtn",
          onClick: () => z(!1),
          "aria-label": "Закрыть панель",
          title: "Закрыть панель"
        }, twhIT("x", "\xD7"))), g.default.createElement("div", {
          className: "body" + (["main","black","channels","miner","alerts","profiles"].includes(D) ? " body-lists" : "")
        }, g.default.createElement(d1, {
          value: D,
          onValueChange: q => {
            H(q), ot(""), mt.panelRef.current?.querySelector(".body")?.scrollTo({top:0,behavior:"instant"}), (q === "main" || q === "black") && apiIntegration.syncNow()
          }
        }, g.default.createElement(m1, {
          className: "tabs",
          "aria-label": "\u0420\u0430\u0437\u0434\u0435\u043B\u044B"
        }, g.default.createElement(Ri, {
          value: "main", title: "Whitelist", "aria-label": "Whitelist"
        }, twhIT("shield", "Whitelist")), g.default.createElement(Ri, {
          value: "black", title: "Blacklist", "aria-label": "Blacklist"
        }, twhIT("ban", "Blacklist")), g.default.createElement(Ri, {value:"channels", title:"Каналы", "aria-label":"Каналы"}, twhIT("tv", "Каналы")), g.default.createElement(Ri, {value:"miner", title:"Майнер", "aria-label":"Майнер"}, twhIT("pickaxe", "Майнер")), g.default.createElement(Ri, {value:"alerts", title:"Уведы", "aria-label":"Уведы"}, twhIT("bell", "Уведы")), g.default.createElement(Ri, {value:"profiles", title:"Профили", "aria-label":"Профили"}, twhIT("bookmark", "Профили")), g.default.createElement(Ri, {
          value: "settings", title: "Настройки", "aria-label": "Настройки"
        }, twhIT("gear", "Настройки")), g.default.createElement(Ri, {
          value: "debug", title: "Деббаг", "aria-label": "Деббаг"
        }, twhIT("bug", "Деббаг"))), s && g.default.createElement("div", {
          className: "notice error",
          role: "alert"
        }, s), g.default.createElement(Mi, {
          value: "main", className: "list-tab"
        }, g.default.createElement(jd, {
          kind: "white",
          version: b
        })), g.default.createElement(Mi, {
          value: "black", className: "list-tab"
        }, g.default.createElement(jd, {
          kind: "black",
          version: b
        })), ...["channels","miner","alerts"].map(name=>g.default.createElement(Mi,{key:name,value:name,className:"list-tab"},g.default.createElement(apiIntegration.ApiPanel,{tab:name}))), g.default.createElement(Mi,{value:"profiles",className:"list-tab"},g.default.createElement(apiIntegration.ProfilesPanel,null)), g.default.createElement(Mi, {
          value: "settings", className: "settings-tab"
        }, g.default.createElement("h2", {className:"settings-title"}, "Настройки"), g.default.createElement("div", {className:"settings-grid"},
          g.default.createElement("div",{className:"settings-column"},g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Интерфейс"),g.default.createElement(TwhIconsToggle,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Превью видео"),g.default.createElement(TwhPreviewToggles,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Скрытие каналов"),g.default.createElement(TwhHideToggles,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Подсветка"),g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430",
          checked: !!c.enabled,
          onChange: q => x({
            enabled: q
          })
        }), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0442\u044C \u043D\u0438\u043A\u0438 \u0432 \u0447\u0430\u0442\u0435",
          checked: !!c.chat,
          onChange: q => x({
            chat: q
          })
        }), g.default.createElement("p", {
          className: "hint"
        }, "\u041F\u0440\u0438 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0438 \u0432 \u043E\u0431\u043E\u0438\u0445 \u0441\u043F\u0438\u0441\u043A\u0430\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 blacklist."), g.default.createElement(O1, {
          type: "multiple",
          className: "accordion"
        }, g.default.createElement(Dd, {
          value: "white",
          className: "accordion-item"
        }, g.default.createElement(xd, {
          className: "accordion-header"
        }, g.default.createElement(Ud, {
          className: "accordion-trigger"
        }, "Whitelist ", g.default.createElement("span", {
          "aria-hidden": "true"
        }))), g.default.createElement(Hd, {
          forceMount: !0,
          className: "accordion-content"
        }, g.default.createElement("h3", null, "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434"), g.default.createElement(Xd, {
          kind: "white"
        }))), g.default.createElement(Dd, {
          value: "black",
          className: "accordion-item"
        }, g.default.createElement(xd, {
          className: "accordion-header"
        }, g.default.createElement(Ud, {
          className: "accordion-trigger"
        }, "Blacklist ", g.default.createElement("span", {
          "aria-hidden": "true"
        }))), g.default.createElement(Hd, {
          forceMount: !0,
          className: "accordion-content"
        }, g.default.createElement("h3", null, "\u0412\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434"), g.default.createElement(Xd, {
          kind: "black"
        })))))),g.default.createElement("div",{className:"settings-column"},g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Бинды"),g.default.createElement(TwhBindSettings,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Уведомления биндов"),g.default.createElement(TwhNotificationSettings,null)),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"API сервера"),g.default.createElement(apiIntegration.ApiPanel,{tab:"api-config"})),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Настройки бота"),g.default.createElement(apiIntegration.ApiPanel,{tab:"general"})),g.default.createElement("section",{className:"settings-card"},g.default.createElement("h2",null,"Импорт и экспорт"),g.default.createElement("details",{className:"list-import"},g.default.createElement("summary",null,"Whitelist"),g.default.createElement(Qd,{kind:"white"})),g.default.createElement("details",{className:"list-import"},g.default.createElement("summary",null,"Blacklist"),g.default.createElement(Qd,{kind:"black"})))))), g.default.createElement(Mi, {
          value: "debug"
        }, g.default.createElement("h2", null, "Диагностика"), g.default.createElement(apiIntegration.ApiPanel,{tab:"diagnostics"}), g.default.createElement("h3",null,"Подсветка и поиск"), g.default.createElement("div", {
          className: "debug-grid"
        }, g.default.createElement("div", null, g.default.createElement("span", null, "Whitelist / blacklist"), g.default.createElement("b", null, r.size, " / ", d.size)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041C\u0435\u0442\u043A\u0438 \u0432 DOM"), g.default.createElement("b", null, document.querySelectorAll(`[${yt}]`).length)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"), g.default.createElement("b", null, T.scanned)), g.default.createElement("div", null, g.default.createElement("span", null, "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 DOM"), g.default.createElement("b", null, T.mutations)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 / \u043A\u043E\u0440\u043D\u0435\u0439"), g.default.createElement("b", null, nl.length - xl, " / ", tn.size)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 / \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C, \u043C\u0441"), g.default.createElement("b", null, T.lastMs.toFixed(1), " / ", T.maxMs.toFixed(1))), g.default.createElement("div", null, g.default.createElement("span", null, "\u041C\u0435\u0442\u043A\u0438 + / \u2212"), g.default.createElement("b", null, T.marked, " / ", T.unmarked)), g.default.createElement("div", null, g.default.createElement("span", null, "\u041E\u0448\u0438\u0431\u043A\u0438"), g.default.createElement("b", null, T.errors))), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            Ye(), ot("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430.")
          }
        }, twhIL("scan", "Пересканировать")), g.default.createElement("button", {
          className: "secondary",
          onClick: mt.reset
        }, twhIL("reset", "Сбросить панель"))), g.default.createElement(Vn, {
          label: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u044B\u0439 \u043B\u043E\u0433",
          description: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0438 \u043F\u0430\u043A\u0435\u0442\u044B \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F.",
          checked: L,
          onChange: q => {
            T.tracing = q, _t(q), A("\u041B\u041E\u0413", q ? "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430." : "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.")
          }
        }), g.default.createElement("h3", null, "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0431\u044B\u0442\u0438\u0439"), g.default.createElement("pre", {
          className: "debug-output log",
          "aria-label": "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u043E\u0431\u044B\u0442\u0438\u0439"
        }, T.events.length ? T.events.map(q => `[${q.time}] ${q.kind}: ${q.message}`).join(`
`) : "\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0443\u0441\u0442."), g.default.createElement("div", {
          className: "actions"
        }, g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            try {
              GM_setClipboard(B1(), "text"), ot("\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0442\u0447\u0451\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D.")
            } catch (q) {
              m("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0442\u0447\u0451\u0442\u0430", q), ot("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0442\u0447\u0451\u0442.")
            }
          }
        }, twhIL("copy", "Копировать отчёт")), g.default.createElement("button", {
          className: "secondary",
          onClick: () => {
            T.events = [], Q(q => q + 1), ot("\u0416\u0443\u0440\u043D\u0430\u043B \u043E\u0447\u0438\u0449\u0435\u043D.")
          }
        }, twhIL("trash", "Очистить лог"))), g.default.createElement("p", {
          className: "hint"
        }, "Отчёт содержит адрес страницы, браузер, настройки и данные подробного лога. Лог: до 250 записей; сбрасывается при перезагрузке."))), D === "debug" && J && g.default.createElement("div", {
          className: "notice",
          role: "status"
        }, J)), g.default.createElement("button", {
          type: "button",
          className: "resize resize-topleft",
          "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u043E\u0442 \u0432\u0435\u0440\u0445\u043D\u0435\u0433\u043E \u043B\u0435\u0432\u043E\u0433\u043E \u0443\u0433\u043B\u0430",
          title: "\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432\u043B\u0435\u0432\u043E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",
          onPointerDown: q => mt.start(q, "resize-top-left"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop,
          onKeyDown: mt.keyResize
        }, twhIT("griptl", "◤")), g.default.createElement("button", {
          type: "button",
          className: "resize",
          "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0440 \u043F\u0430\u043D\u0435\u043B\u0438",
          title: "\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0437\u0430 \u0443\u0433\u043E\u043B \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438",
          onPointerDown: q => mt.start(q, "resize"),
          onPointerMove: mt.move,
          onPointerUp: mt.stop,
          onPointerCancel: mt.stop,
          onKeyDown: mt.keyResize
        }, twhIT("gripbr", "◢"))) : null
      }(0, x1.createRoot)(Vd).render(g.default.createElement(q1, null))
    })()
  });
  IT();
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/