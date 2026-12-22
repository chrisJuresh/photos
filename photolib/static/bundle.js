var Rs = Array.isArray, Ei = Array.prototype.indexOf, Ra = Array.prototype.includes, Da = Array.from, Ti = Object.defineProperty, jr = Object.getOwnPropertyDescriptor, Mi = Object.getOwnPropertyDescriptors, Ai = Object.prototype, Ri = Array.prototype, tl = Object.getPrototypeOf, oo = Object.isExtensible;
function Pi(e) {
  return typeof e == "function";
}
const kn = () => {
};
function Ci(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function nl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Oi(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function zr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const Kt = 2, qr = 4, qa = 8, rl = 1 << 24, gn = 16, bn = 32, Yn = 64, ds = 128, _n = 512, Ft = 1024, Dt = 2048, An = 4096, $t = 8192, cn = 16384, kr = 32768, fs = 1 << 25, sr = 65536, Pa = 1 << 17, Li = 1 << 18, Xr = 1 << 19, Ni = 1 << 20, Nn = 1 << 25, yr = 65536, Ca = 1 << 21, Fr = 1 << 22, ar = 1 << 23, _r = Symbol("$state"), Ii = Symbol("legacy props"), ji = Symbol(""), al = Symbol("attributes"), vs = Symbol("class"), hs = Symbol("style"), ps = Symbol("text"), Ta = Symbol("form reset"), pa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), zi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Fi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Di() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function qi(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Bi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Hi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ui(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ki() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Wi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Yi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Gi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Xi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Vi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ji = 1, Zi = 2, sl = 4, Qi = 8, $i = 16, ec = 1, tc = 4, nc = 8, rc = 16, ac = 1, sc = 2, oc = 4, ol = 1, lc = 2, zt = Symbol("uninitialized"), ic = "http://www.w3.org/1999/xhtml";
function cc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function uc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function dc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ll(e) {
  return e === this.v;
}
function fc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function il(e) {
  return !fc(e, this.v);
}
let Jt = null;
function Br(e) {
  Jt = e;
}
function ft(e, t = !1, r) {
  Jt = {
    p: Jt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Be
    ),
    l: null
  };
}
function vt(e) {
  var t = (
    /** @type {ComponentContext} */
    Jt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Tl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Jt = t.p, e ?? /** @type {T} */
  {};
}
function cl() {
  return !0;
}
let hr = [];
function ul() {
  var e = hr;
  hr = [], Ci(e);
}
function Sn(e) {
  if (hr.length === 0 && !ia) {
    var t = hr;
    queueMicrotask(() => {
      t === hr && ul();
    });
  }
  hr.push(e);
}
function vc() {
  for (; hr.length > 0; )
    ul();
}
function dl(e) {
  var t = Be;
  if (t === null)
    return Xe.f |= ar, e;
  if ((t.f & kr) === 0 && (t.f & qr) === 0)
    throw e;
  rr(e, t);
}
function rr(e, t) {
  if (!(t !== null && (t.f & cn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ds) !== 0) {
        if ((t.f & kr) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const hc = -7169;
function Ot(e, t) {
  e.f = e.f & hc | t;
}
function Ps(e) {
  (e.f & _n) !== 0 || e.deps === null ? Ot(e, Ft) : Ot(e, An);
}
function fl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Kt) === 0 || (t.f & yr) === 0 || (t.f ^= yr, fl(
        /** @type {Derived} */
        t.deps
      ));
}
function vl(e, t, r) {
  (e.f & Dt) !== 0 ? t.add(e) : (e.f & An) !== 0 && r.add(e), fl(e.deps), Ot(e, Ft);
}
let ya = !1;
function pc(e) {
  var t = ya;
  try {
    return ya = !1, [e(), ya];
  } finally {
    ya = t;
  }
}
function gc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Sn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let lo = !1;
function _c() {
  lo || (lo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Ta]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function bc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  _a(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function Dn(e) {
  var t = Xe, r = Be;
  mn(null), zn(null);
  try {
    return e();
  } finally {
    mn(t), zn(r);
  }
}
function mc(e, t, r, a = r) {
  e.addEventListener(t, () => Dn(r));
  const s = (
    /** @type {any} */
    e[Ta]
  );
  s ? e[Ta] = () => {
    s(), a(!0);
  } : e[Ta] = () => a(!0), _c();
}
function wc(e) {
  let t = 0, r = xr(0), a;
  return () => {
    Is() && (n(r), Ba(() => (t === 0 && (a = Qt(() => e(() => ca(r)))), t += 1, () => {
      Sn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ca(r));
      });
    })));
  };
}
var yc = sr | Xr;
function xc(e, t, r, a) {
  new kc(e, t, r, a);
}
class kc {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = wc(() => (this.#d = xr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Be
      );
      l.b = this, l.f |= ds, a(o);
    }, this.parent = /** @type {Effect} */
    Be.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ba(() => {
      this.#v();
    }, yc);
  }
  #_() {
    try {
      this.#o = hn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    Sn(s), r && (this.#i = hn(() => {
      r(
        this.#e,
        () => t,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #m(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        dc();
        return;
      }
      r = !0, a && Vi(), this.#i !== null && mr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        rr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = hn(() => t(this.#e)), Sn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Wn();
      r.append(a), this.#o = this.#h(() => hn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, mr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        qe
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = hn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        zs(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = hn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          qe
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    vl(t, this.#f, this.#g);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #h(t) {
    var r = Be, a = Xe, s = Jt;
    zn(this.#a), mn(this.#a), Br(this.#a.ctx);
    try {
      return or.ensure(), t();
    } catch (o) {
      return dl(o), null;
    } finally {
      zn(r), mn(a), Br(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && mr(this.#n, () => {
      this.#n = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Sn(() => {
      this.#u = !1, this.#d && Hr(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    qe?.is_fork ? (this.#o && qe.skip_effect(this.#o), this.#n && qe.skip_effect(this.#n), this.#i && qe.skip_effect(this.#i), qe.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (rn(this.#o), this.#o = null), this.#n && (rn(this.#n), this.#n = null), this.#i && (rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#m(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return hn(() => {
            var i = (
              /** @type {Effect} */
              Be
            );
            i.b = this, i.f |= ds, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return rr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Sn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        rr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => rr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Sc(e, t, r, a) {
  const s = da;
  var o = e.filter((h) => !h.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Be
  ), c = Ec(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((h) => h.promise)) : null;
  function f(h) {
    if ((i.f & cn) === 0) {
      c();
      try {
        a([...l, ...h]);
      } catch (m) {
        rr(m, i);
      }
      Oa();
    }
  }
  var p = hl();
  if (r.length === 0) {
    u.then(() => f([])).finally(p);
    return;
  }
  function g() {
    Promise.all(r.map((h) => /* @__PURE__ */ Tc(h))).then(f).catch((h) => rr(h, i)).finally(p);
  }
  u ? u.then(() => {
    c(), g(), Oa();
  }) : g();
}
function Ec() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = Xe, r = Jt, a = (
    /** @type {Batch} */
    qe
  );
  return function(o = !0) {
    zn(e), mn(t), Br(r), o && (e.f & cn) === 0 && (a?.activate(), a?.apply());
  };
}
function Oa(e = !0) {
  zn(null), mn(null), Br(null), e && qe?.deactivate();
}
function hl() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = e.b, r = (
    /** @type {Batch} */
    qe
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function da(e) {
  var t = Kt | Dt;
  return Be !== null && (Be.f |= Xr), {
    ctx: Jt,
    deps: null,
    effects: null,
    equals: ll,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      zt
    ),
    wv: 0,
    parent: Be,
    ac: null
  };
}
const ra = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Tc(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    Be
  );
  a === null && Di();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = xr(
    /** @type {V} */
    zt
  ), l = !Xe, i = /* @__PURE__ */ new Set();
  return Hc(() => {
    var c = (
      /** @type {Effect} */
      Be
    ), u = nl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (h) => {
        h !== pa && u.reject(h);
      }).finally(Oa);
    } catch (h) {
      u.reject(h), Oa();
    }
    var f = (
      /** @type {Batch} */
      qe
    );
    if (l) {
      if ((c.f & kr) !== 0)
        var p = hl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(c)?.reject(ra);
      else
        for (const h of i.values())
          h.reject(ra);
      i.add(u), f.async_deriveds.set(c, u);
    }
    const g = (h, m = void 0) => {
      p?.(), i.delete(u), m !== ra && (f.activate(), m ? (o.f |= ar, Hr(o, m)) : ((o.f & ar) !== 0 && (o.f ^= ar), Hr(o, h)), f.deactivate());
    };
    u.promise.then(g, (h) => g(null, h || "unknown"));
  }), _a(() => {
    for (const c of i)
      c.reject(ra);
  }), new Promise((c) => {
    function u(f) {
      function p() {
        f === s ? c(o) : u(s);
      }
      f.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function H(e) {
  const t = /* @__PURE__ */ da(e);
  return Cl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Cs(e) {
  const t = /* @__PURE__ */ da(e);
  return t.equals = il, t;
}
function Mc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Os(e) {
  var t, r = Be, a = e.parent;
  if (!Gn && a !== null && e.v !== zt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (cn | $t)) !== 0)
    return cc(), e.v;
  zn(a);
  try {
    e.f &= ~yr, Mc(e), t = Il(e);
  } finally {
    zn(r);
  }
  return t;
}
function pl(e) {
  var t = Os(e);
  if (!e.equals(t) && (e.wv = Ll(), (!qe?.is_fork || e.deps === null) && (qe !== null ? (qe.capture(e, t, !0), gs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Ot(e, Ft);
    return;
  }
  Gn || (En !== null ? (Is() || qe?.is_fork) && En.set(e, t) : Ps(e));
}
function Ac(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Dn(() => {
        t.ac.abort(pa), t.ac = null;
      }), t.fn !== null && (t.teardown = kn), fa(t, 0), js(t));
}
function gl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ur(t);
}
let Xa = null, Ar = null, qe = null, gs = null, En = null, _s = null, ia = !1, Va = !1, Nr = null, Ma = null;
var io = 0;
let Rc = 1;
class or {
  id = Rc++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #r = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #p = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    Ar === null ? Xa = Ar = this : (Ar.#t = this, this.#r = Ar), Ar = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var t = a, r = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          r = !0;
          break;
        }
        t = t.parent;
      }
      if (!r)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, r = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        Ot(s, Dt), r(s);
      for (s of a.m)
        Ot(s, An), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, io++ > 1e3 && (this.#h(), Cc());
    for (const c of this.#c)
      this.#u.delete(c), Ot(c, Dt), this.schedule(c);
    for (const c of this.#u)
      Ot(c, An), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Nr = [], a = [], s = Ma = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw ml(c), this.#b() || this.discard(), u;
      }
    if (qe = null, s.length > 0) {
      var o = or.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Nr = null, Ma = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        bl(c, u);
      s.length > 0 && /** @type {unknown} */
      qe.#_();
      return;
    }
    const l = this.#m();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), gs = this, co(a), co(r), gs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      qe
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Ft;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (bn | Yn)) !== 0, i = l && (o & Ft) !== 0, c = i || (o & $t) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ft : (o & qr) !== 0 ? r.push(s) : ma(s) && ((o & gn) !== 0 && this.#u.add(s), Ur(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var f = s.next;
        if (f !== null) {
          s = f;
          break;
        }
        s = s.parent;
      }
    }
  }
  #m() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & Kt) !== 0 && (a.f & (Dt | An)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Kt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Fr | gn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Ot(l, Dt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), qe = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      vl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== zt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & ar) === 0 && (this.current.set(t, [r, a]), En?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    qe = this;
  }
  deactivate() {
    qe = null, En = null;
  }
  flush() {
    try {
      Va = !0, qe = this, this.#_();
    } finally {
      io = 0, _s = null, Nr = null, Ma = null, Va = !1, qe = null, En = null, br.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ra);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let p = Xa; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [g, [h, m]] of this.current) {
        if (p.current.has(g)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(g)[0]
          );
          if (t && h !== a)
            p.current.set(g, [h, m]);
          else
            continue;
        }
        r.push(g);
      }
      if (t)
        for (const [g, h] of this.async_deriveds) {
          const m = p.async_deriveds.get(g);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...p.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        p.current.get(g)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((g) => !this.current.has(g));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const g of this.#g)
              p.unskip_effect(g, (h) => {
                (h.f & (gn | Fr)) !== 0 ? p.schedule(h) : p.#v([h]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            _l(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([g, h]) => {
            const m = this.current.get(g);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([g]) => g);
          if (u.length > 0)
            for (const g of this.#p)
              (g.f & (cn | $t | Pa)) === 0 && Ls(g, u, i) && ((g.f & (Fr | gn)) !== 0 ? (Ot(g, Dt), p.schedule(g)) : p.#c.add(g));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var f of p.#s)
              p.#y(f, [], []);
            p.#s = [];
          }
          p.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Sn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, r) {
    for (const a of t)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    t.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= nl()).promise;
  }
  static ensure() {
    if (qe === null) {
      const t = qe = new or();
      !Va && !ia && Sn(() => {
        t.#e || t.flush();
      });
    }
    return qe;
  }
  apply() {
    {
      En = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (_s = t, t.b?.is_pending && (t.f & (qr | qa | rl)) !== 0 && (t.f & kr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Nr !== null && r === Be && (Xe === null || (Xe.f & Kt) === 0))
        return;
      if ((a & (Yn | bn)) !== 0) {
        if ((a & Ft) === 0)
          return;
        r.f ^= Ft;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Xa = r : t.#t = r, r === null ? Ar = t : r.#r = t, this.linked = !1;
    }
  }
}
function Pc(e) {
  var t = ia;
  ia = !0;
  try {
    for (var r; ; ) {
      if (vc(), qe === null)
        return (
          /** @type {T} */
          r
        );
      qe.flush();
    }
  } finally {
    ia = t;
  }
}
function Cc() {
  try {
    Ki();
  } catch (e) {
    rr(e, _s);
  }
}
let Bn = null;
function co(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (cn | $t)) === 0 && ma(a) && (Bn = /* @__PURE__ */ new Set(), Ur(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Al(a), Bn?.size > 0)) {
        br.clear();
        for (const s of Bn) {
          if ((s.f & (cn | $t)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Bn.has(l) && (Bn.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (cn | $t)) === 0 && Ur(c);
          }
        }
        Bn.clear();
      }
    }
    Bn = null;
  }
}
function _l(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & Kt) !== 0 ? _l(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Fr | gn)) !== 0 && (o & Dt) === 0 && Ls(s, t, a) && (Ot(s, Dt), Ns(
        /** @type {Effect} */
        s
      ));
    }
}
function Ls(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ra.call(t, s))
        return !0;
      if ((s.f & Kt) !== 0 && Ls(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function Ns(e) {
  qe.schedule(e);
}
function bl(e, t) {
  if (!((e.f & bn) !== 0 && (e.f & Ft) !== 0)) {
    (e.f & Dt) !== 0 ? t.d.push(e) : (e.f & An) !== 0 && t.m.push(e), Ot(e, Ft);
    for (var r = e.first; r !== null; )
      bl(r, t), r = r.next;
  }
}
function ml(e) {
  Ot(e, Ft);
  for (var t = e.first; t !== null; )
    ml(t), t = t.next;
}
let La = /* @__PURE__ */ new Set();
const br = /* @__PURE__ */ new Map();
let wl = !1;
function xr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ll,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  const r = xr(e);
  return Cl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Oc(e, t = !1, r = !0) {
  const a = xr(e);
  return t || (a.equals = il), a;
}
function b(e, t, r = !1) {
  Xe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Tn || (Xe.f & Pa) !== 0) && cl() && (Xe.f & (Kt | gn | Fr | Pa)) !== 0 && (jn === null || !jn.has(e)) && Xi();
  let a = r ? dt(t) : t;
  return Hr(e, a, Ma);
}
function Hr(e, t, r = null) {
  if (!e.equals(t)) {
    br.set(e, Gn ? t : e.v);
    var a = or.ensure();
    if (a.capture(e, t), (e.f & Kt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Dt) !== 0 && Os(s), En === null && Ps(s);
    }
    e.wv = Ll(), yl(e, Dt, r), Be !== null && (Be.f & Ft) !== 0 && (Be.f & (bn | Yn)) === 0 && (fn === null ? Wc([e]) : fn.push(e)), !a.is_fork && La.size > 0 && !wl && Lc();
  }
  return t;
}
function Lc() {
  wl = !1;
  for (const e of La) {
    (e.f & Ft) !== 0 && Ot(e, An);
    let t;
    try {
      t = ma(e);
    } catch {
      t = !0;
    }
    t && Ur(e);
  }
  La.clear();
}
function Nc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function ca(e) {
  b(e, e.v + 1);
}
function yl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Dt) === 0;
      if (c && Ot(l, t), (i & Pa) !== 0)
        La.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Kt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        En?.delete(u), (i & yr) === 0 && (i & _n && (Be === null || (Be.f & Ca) === 0) && (l.f |= yr), yl(u, An, r));
      } else if (c) {
        var f = (
          /** @type {Effect} */
          l
        );
        (i & gn) !== 0 && Bn !== null && Bn.add(f), r !== null ? r.push(f) : Ns(f);
      }
    }
}
function dt(e) {
  if (typeof e != "object" || e === null || _r in e)
    return e;
  const t = tl(e);
  if (t !== Ai && t !== Ri)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Rs(e), s = /* @__PURE__ */ re(0), o = wr, l = (i) => {
    if (wr === o)
      return i();
    var c = Xe, u = wr;
    mn(null), vo(o);
    var f = i();
    return mn(c), vo(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ re(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Yi();
        var f = r.get(c);
        return f === void 0 ? l(() => {
          var p = /* @__PURE__ */ re(u.value);
          return r.set(c, p), p;
        }) : b(f, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const f = l(() => /* @__PURE__ */ re(zt));
            r.set(c, f), ca(s);
          }
        } else
          b(u, zt), ca(s);
        return !0;
      },
      get(i, c, u) {
        if (c === _r)
          return e;
        var f = r.get(c), p = c in i;
        if (f === void 0 && (!p || jr(i, c)?.writable) && (f = l(() => {
          var h = dt(p ? i[c] : zt), m = /* @__PURE__ */ re(h);
          return m;
        }), r.set(c, f)), f !== void 0) {
          var g = n(f);
          return g === zt ? void 0 : g;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var f = r.get(c);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var p = r.get(c), g = p?.v;
          if (p !== void 0 && g !== zt)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === _r)
          return !0;
        var u = r.get(c), f = u !== void 0 && u.v !== zt || Reflect.has(i, c);
        if (u !== void 0 || Be !== null && (!f || jr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var g = f ? dt(i[c]) : zt, h = /* @__PURE__ */ re(g);
            return h;
          }), r.set(c, u));
          var p = n(u);
          if (p === zt)
            return !1;
        }
        return f;
      },
      set(i, c, u, f) {
        var p = r.get(c), g = c in i;
        if (a && c === "length")
          for (var h = u; h < /** @type {Source<number>} */
          p.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? b(m, zt) : h in i && (m = l(() => /* @__PURE__ */ re(zt)), r.set(h + "", m));
          }
        if (p === void 0)
          (!g || jr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ re(void 0)), b(p, dt(u)), r.set(c, p));
        else {
          g = p.v !== zt;
          var k = l(() => dt(u));
          b(p, k);
        }
        var _ = Reflect.getOwnPropertyDescriptor(i, c);
        if (_?.set && _.set.call(f, u), !g) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), C = Number(c);
            Number.isInteger(C) && C >= w.v && b(w, C + 1);
          }
          ca(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var g = r.get(p);
          return g === void 0 || g.v !== zt;
        });
        for (var [u, f] of r)
          f.v !== zt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Gi();
      }
    }
  );
}
function uo(e) {
  try {
    if (e !== null && typeof e == "object" && _r in e)
      return e[_r];
  } catch {
  }
  return e;
}
function Ic(e, t) {
  return Object.is(uo(e), uo(t));
}
var Vt, xl, kl, Sl;
function jc() {
  if (Vt === void 0) {
    Vt = window, xl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    kl = jr(t, "firstChild").get, Sl = jr(t, "nextSibling").get, oo(e) && (e[vs] = void 0, e[al] = null, e[hs] = void 0, e.__e = void 0), oo(r) && (r[ps] = void 0);
  }
}
function Wn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Hn(e) {
  return (
    /** @type {TemplateNode | null} */
    kl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ga(e) {
  return (
    /** @type {TemplateNode | null} */
    Sl.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ Hn(e);
}
function Fe(e, t = !1) {
  {
    var r = /* @__PURE__ */ Hn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ga(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ga(a);
  return a;
}
function zc(e) {
  e.textContent = "";
}
function El() {
  return !1;
}
function Fc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Dc(e) {
  Be === null && (Xe === null && Ui(), Hi()), Gn && Bi();
}
function qc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Xn(e, t) {
  var r = Be;
  r !== null && (r.f & $t) !== 0 && (e |= $t);
  var a = {
    ctx: Jt,
    deps: null,
    nodes: null,
    f: e | Dt | _n,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  qe?.register_created_effect(a);
  var s = a;
  if ((e & qr) !== 0)
    Nr !== null ? Nr.push(a) : or.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ur(a);
    } catch (l) {
      throw rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Xr) === 0 && (s = s.first, (e & gn) !== 0 && (e & sr) !== 0 && s !== null && (s.f |= sr));
  }
  if (s !== null && (s.parent = r, r !== null && qc(s, r), Xe !== null && (Xe.f & Kt) !== 0 && (e & Yn) === 0)) {
    var o = (
      /** @type {Derived} */
      Xe
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Is() {
  return Xe !== null && !Tn;
}
function _a(e) {
  const t = Xn(qa, null);
  return Ot(t, Ft), t.teardown = e, t;
}
function Ct(e) {
  Dc();
  var t = (
    /** @type {Effect} */
    Be.f
  ), r = !Xe && (t & bn) !== 0 && Jt !== null && !Jt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Jt
    );
    (a.e ??= []).push(e);
  } else
    return Tl(e);
}
function Tl(e) {
  return Xn(qr | Ni, e);
}
function Bc(e) {
  or.ensure();
  const t = Xn(Yn | Xr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? mr(t, () => {
      rn(t), a(void 0);
    }) : (rn(t), a(void 0));
  });
}
function Vr(e) {
  return Xn(qr, e);
}
function Hc(e) {
  return Xn(Fr | Xr, e);
}
function Ba(e, t = 0) {
  return Xn(qa | t, e);
}
function j(e, t = [], r = [], a = []) {
  Sc(a, t, r, (s) => {
    Xn(qa, () => {
      e(...s.map(n));
    });
  });
}
function ba(e, t = 0) {
  var r = Xn(gn | t, e);
  return r;
}
function hn(e) {
  return Xn(bn | Xr, e);
}
function Ml(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Gn, a = Xe;
    fo(!0), mn(null);
    try {
      t.call(null);
    } finally {
      fo(r), mn(a);
    }
  }
}
function js(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Dn(() => {
      s.abort(pa);
    });
    var a = r.next;
    (r.f & Yn) !== 0 ? r.parent = null : rn(r, t), r = a;
  }
}
function Uc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & bn) === 0 && rn(t), t = r;
  }
}
function rn(e, t = !0) {
  var r = !1;
  (t || (e.f & Li) !== 0) && e.nodes !== null && e.nodes.end !== null && (Kc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= fs, js(e, t && !r), fa(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ml(e), e.f ^= fs, e.f |= cn;
  var s = e.parent;
  s !== null && s.first !== null && Al(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Kc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ga(e);
    e.remove(), e = r;
  }
}
function Al(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function mr(e, t, r = !0) {
  var a = [];
  Rl(e, a, !0);
  var s = () => {
    r && rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Rl(e, t, r) {
  if ((e.f & $t) === 0) {
    e.f ^= $t;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Yn) === 0) {
        var l = (s.f & sr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & bn) !== 0 && (e.f & gn) !== 0;
        Rl(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Na(e) {
  Pl(e, !0);
}
function Pl(e, t) {
  if ((e.f & $t) !== 0) {
    e.f ^= $t, (e.f & Ft) === 0 && (Ot(e, Dt), or.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & sr) !== 0 || (r.f & bn) !== 0;
      Pl(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function zs(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ga(r);
      t.append(r), r = s;
    }
}
let Aa = !1, Gn = !1;
function fo(e) {
  Gn = e;
}
let Xe = null, Tn = !1;
function mn(e) {
  Xe = e;
}
let Be = null;
function zn(e) {
  Be = e;
}
let jn = null;
function Cl(e) {
  Xe !== null && (jn ??= /* @__PURE__ */ new Set()).add(e);
}
let nn = null, sn = 0, fn = null;
function Wc(e) {
  fn = e;
}
let Ol = 1, pr = 0, wr = pr;
function vo(e) {
  wr = e;
}
function Ll() {
  return ++Ol;
}
function ma(e) {
  var t = e.f;
  if ((t & Dt) !== 0)
    return !0;
  if (t & Kt && (e.f &= ~yr), (t & An) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ma(
        /** @type {Derived} */
        o
      ) && pl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & _n) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    En === null && Ot(e, Ft);
  }
  return !1;
}
function Nl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(jn !== null && jn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Kt) !== 0 ? Nl(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Ot(o, Dt) : (o.f & Ft) !== 0 && Ot(o, An), Ns(
        /** @type {Effect} */
        o
      ));
    }
}
function Il(e) {
  var t = nn, r = sn, a = fn, s = Xe, o = jn, l = Jt, i = Tn, c = wr, u = e.f;
  nn = /** @type {null | Value[]} */
  null, sn = 0, fn = null, Xe = (u & (bn | Yn)) === 0 ? e : null, jn = null, Br(e.ctx), Tn = !1, wr = ++pr, e.ac !== null && (Dn(() => {
    e.ac.abort(pa);
  }), e.ac = null);
  try {
    e.f |= Ca;
    var f = (
      /** @type {Function} */
      e.fn
    ), p = f();
    e.f |= kr;
    var g = e.deps, h = qe?.is_fork;
    if (nn !== null) {
      var m;
      if (h || fa(e, sn), g !== null && sn > 0)
        for (g.length = sn + nn.length, m = 0; m < nn.length; m++)
          g[sn + m] = nn[m];
      else
        e.deps = g = nn;
      if (Is() && (e.f & _n) !== 0)
        for (m = sn; m < g.length; m++)
          (g[m].reactions ??= []).push(e);
    } else !h && g !== null && sn < g.length && (fa(e, sn), g.length = sn);
    if (cl() && fn !== null && !Tn && g !== null && (e.f & (Kt | An | Dt)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      fn.length; m++)
        Nl(
          fn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (pr++, s.deps !== null)
        for (let k = 0; k < r; k += 1)
          s.deps[k].rv = pr;
      if (t !== null)
        for (const k of t)
          k.rv = pr;
      fn !== null && (a === null ? a = fn : a.push(.../** @type {Source[]} */
      fn));
    }
    return (e.f & ar) !== 0 && (e.f ^= ar), p;
  } catch (k) {
    return dl(k);
  } finally {
    e.f ^= Ca, nn = t, sn = r, fn = a, Xe = s, jn = o, Br(l), Tn = i, wr = c;
  }
}
function Yc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Ei.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Kt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (nn === null || !Ra.call(nn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & _n) !== 0 && (o.f ^= _n, o.f &= ~yr), o.v !== zt && Ps(o), o.ac !== null && Dn(() => {
      o.ac.abort(pa), o.ac = null, Ot(o, Dt);
    }), Ac(o), fa(o, 0);
  }
}
function fa(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Yc(e, r[a]);
}
function Ur(e) {
  var t = e.f;
  if ((t & cn) === 0) {
    Ot(e, Ft);
    var r = Be, a = Aa;
    Be = e, Aa = (t & (bn | Yn)) === 0;
    try {
      (t & (gn | rl)) !== 0 ? Uc(e) : js(e), Ml(e);
      var s = Il(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ol;
      var o;
    } finally {
      Aa = a, Be = r;
    }
  }
}
async function Kr() {
  await Promise.resolve(), Pc();
}
function n(e) {
  var t = e.f, r = (t & Kt) !== 0;
  if (Xe !== null && !Tn) {
    var a = Be !== null && (Be.f & cn) !== 0;
    if (!a && (jn === null || !jn.has(e))) {
      var s = Xe.deps;
      if ((Xe.f & Ca) !== 0)
        e.rv < pr && (e.rv = pr, nn === null && s !== null && s[sn] === e ? sn++ : nn === null ? nn = [e] : nn.push(e));
      else {
        Xe.deps ??= [], Ra.call(Xe.deps, e) || Xe.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Xe] : Ra.call(o, Xe) || o.push(Xe);
      }
    }
  }
  if (Gn && br.has(e))
    return br.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Gn) {
      var i = l.v;
      return ((l.f & Ft) === 0 && l.reactions !== null || zl(l)) && (i = Os(l)), br.set(l, i), i;
    }
    var c = (l.f & _n) === 0 && !Tn && Xe !== null && (Aa || (Xe.f & _n) !== 0), u = (l.f & kr) === 0;
    ma(l) && (c && (l.f |= _n), pl(l)), c && !u && (gl(l), jl(l));
  }
  if (En?.has(e))
    return En.get(e);
  if ((e.f & ar) !== 0)
    throw e.v;
  return e.v;
}
function jl(e) {
  if (e.f |= _n, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Kt) !== 0 && (t.f & _n) === 0 && (gl(
        /** @type {Derived} */
        t
      ), jl(
        /** @type {Derived} */
        t
      ));
}
function zl(e) {
  if (e.v === zt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (br.has(t) || (t.f & Kt) !== 0 && zl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Qt(e) {
  var t = Tn;
  try {
    return Tn = !0, e();
  } finally {
    Tn = t;
  }
}
const Gc = ["touchstart", "touchmove"];
function Xc(e) {
  return Gc.includes(e);
}
const aa = Symbol("events"), Fl = /* @__PURE__ */ new Set(), bs = /* @__PURE__ */ new Set();
function Vc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || ms.call(t, o), !o.cancelBubble)
      return Dn(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Sn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function qt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Vc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && _a(() => {
    t.removeEventListener(e, l, o);
  });
}
function ee(e, t, r) {
  (t[aa] ??= {})[e] = r;
}
function mt(e) {
  for (var t = 0; t < e.length; t++)
    Fl.add(e[t]);
  for (var r of bs)
    r(e);
}
let ho = null;
function ms(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ho = e;
  var l = 0, i = ho === e && e[aa];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[aa] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Ti(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = Xe, p = Be;
    mn(null), zn(null);
    try {
      for (var g, h = []; o !== null && o !== t; ) {
        try {
          var m = o[aa]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (k) {
          g ? h.push(k) : g = k;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (g) {
        for (let k of h)
          queueMicrotask(() => {
            throw k;
          });
        throw g;
      }
    } finally {
      e[aa] = t, delete e.currentTarget, mn(f), zn(p);
    }
  }
}
const Jc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Zc(e) {
  return (
    /** @type {string} */
    Jc?.createHTML(e) ?? e
  );
}
function Dl(e) {
  var t = Fc("template");
  return t.innerHTML = Zc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Wr(e, t) {
  var r = (
    /** @type {Effect} */
    Be
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & ol) !== 0, a = (t & lc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Dl(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Hn(s)));
    var l = (
      /** @type {TemplateNode} */
      a || xl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hn(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Wr(i, c);
    } else
      Wr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Qc(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & ol) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Dl(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Hn(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Hn(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Hn(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Hn(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hn(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Wr(f, p);
    } else
      Wr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Ha(e, t) {
  return /* @__PURE__ */ Qc(e, t, "svg");
}
function In(e = "") {
  {
    var t = Wn(e + "");
    return Wr(t, t), t;
  }
}
function Mn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Wn();
  return e.append(t, r), Wr(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let ws = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[ps] ??= e.nodeValue) && (e[ps] = r, e.nodeValue = `${r}`);
}
function $c(e, t) {
  return eu(e, t);
}
const xa = /* @__PURE__ */ new Map();
function eu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  jc();
  var c = void 0, u = Bc(() => {
    var f = r ?? t.appendChild(Wn());
    xc(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        ft({});
        var m = (
          /** @type {ComponentContext} */
          Jt
        );
        o && (m.c = o), s && (a.$$events = s), ws = l, c = e(h, a) || {}, ws = !0, vt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), g = (h) => {
      for (var m = 0; m < h.length; m++) {
        var k = h[m];
        if (!p.has(k)) {
          p.add(k);
          var _ = Xc(k);
          for (const E of [t, document]) {
            var w = xa.get(E);
            w === void 0 && (w = /* @__PURE__ */ new Map(), xa.set(E, w));
            var C = w.get(k);
            C === void 0 ? (E.addEventListener(k, ms, { passive: _ }), w.set(k, 1)) : w.set(k, C + 1);
          }
        }
      }
    };
    return g(Da(Fl)), bs.add(g), () => {
      for (var h of p)
        for (const _ of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            xa.get(_)
          ), k = (
            /** @type {number} */
            m.get(h)
          );
          --k == 0 ? (_.removeEventListener(h, ms), m.delete(h), m.size === 0 && xa.delete(_)) : m.set(h, k);
        }
      bs.delete(g), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return tu.set(c, u), c;
}
let tu = /* @__PURE__ */ new WeakMap();
class Fs {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #r = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        Na(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Na(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            zs(l, u), u.append(Wn()), this.#t.set(o, { effect: l, fragment: u });
          } else
            rn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), mr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      qe
    ), s = El();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Wn();
        o.append(l), this.#t.set(t, {
          effect: hn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          hn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#r)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function V(e, t, r = !1) {
  var a = new Fs(e), s = r ? sr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  ba(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const nu = Symbol("NaN");
function ys(e, t, r) {
  var a = new Fs(e);
  ba(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    nu), a.ensure(s, r);
  });
}
function Ln(e, t) {
  return t;
}
function ru(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    mr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            xs(e, Da(o.done)), g.delete(o), g.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        u.parentNode
      );
      zc(f), f.append(u), e.items.clear();
    }
    xs(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function xs(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= Nn;
      const l = document.createDocumentFragment();
      zs(o, l);
    } else
      rn(t[s], r);
  }
}
var po;
function rt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & sl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Wn());
  }
  var f = null, p = /* @__PURE__ */ Cs(() => {
    var E = r();
    return (
      /** @type {V[]} */
      Rs(E) ? E : E == null ? [] : Da(E)
    );
  }), g, h = /* @__PURE__ */ new Map(), m = !0;
  function k(E) {
    (C.effect.f & cn) === 0 && (C.pending.delete(E), C.fallback = f, au(C, g, l, t, a), f !== null && (g.length === 0 ? (f.f & Nn) === 0 ? Na(f) : (f.f ^= Nn, sa(f, null, l)) : mr(f, () => {
      f = null;
    })));
  }
  function _(E) {
    C.pending.delete(E);
  }
  var w = ba(() => {
    g = /** @type {V[]} */
    n(p);
    for (var E = g.length, A = /* @__PURE__ */ new Set(), O = (
      /** @type {Batch} */
      qe
    ), z = El(), G = 0; G < E; G += 1) {
      var oe = g[G], q = a(oe, G), L = m ? null : i.get(q);
      L ? (L.v && Hr(L.v, oe), L.i && Hr(L.i, G), z && O.unskip_effect(L.e)) : (L = su(
        i,
        m ? l : po ??= Wn(),
        oe,
        q,
        G,
        s,
        t,
        r
      ), m || (L.e.f |= Nn), i.set(q, L)), A.add(q);
    }
    if (E === 0 && o && !f && (m ? f = hn(() => o(l)) : (f = hn(() => o(po ??= Wn())), f.f |= Nn)), E > A.size && qi(), !m)
      if (h.set(O, A), z) {
        for (const [J, N] of i)
          A.has(J) || O.skip_effect(N.e);
        O.oncommit(k), O.ondiscard(_);
      } else
        k(O);
    n(p);
  }), C = { effect: w, items: i, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function $r(e) {
  for (; e !== null && (e.f & bn) === 0; )
    e = e.next;
  return e;
}
function au(e, t, r, a, s) {
  var o = (a & Qi) !== 0, l = t.length, i = e.items, c = $r(e.effect.first), u, f = null, p, g = [], h = [], m, k, _, w;
  if (o)
    for (w = 0; w < l; w += 1)
      m = t[w], k = s(m, w), _ = /** @type {EachItem} */
      i.get(k).e, (_.f & Nn) === 0 && (_.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(_));
  for (w = 0; w < l; w += 1) {
    if (m = t[w], k = s(m, w), _ = /** @type {EachItem} */
    i.get(k).e, e.outrogroups !== null)
      for (const L of e.outrogroups)
        L.pending.delete(_), L.done.delete(_);
    if ((_.f & $t) !== 0 && (Na(_), o && (_.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & Nn) !== 0)
      if (_.f ^= Nn, _ === c)
        sa(_, null, r);
      else {
        var C = f ? f.next : c;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), nr(e, f, _), nr(e, _, C), sa(_, C, r), f = _, g = [], h = [], c = $r(f.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (g.length < h.length) {
          var E = h[0], A;
          f = E.prev;
          var O = g[0], z = g[g.length - 1];
          for (A = 0; A < g.length; A += 1)
            sa(g[A], E, r);
          for (A = 0; A < h.length; A += 1)
            u.delete(h[A]);
          nr(e, O.prev, z.next), nr(e, f, O), nr(e, z, E), c = E, f = z, w -= 1, g = [], h = [];
        } else
          u.delete(_), sa(_, c, r), nr(e, _.prev, _.next), nr(e, _, f === null ? e.effect.first : f.next), nr(e, f, _), f = _;
        continue;
      }
      for (g = [], h = []; c !== null && c !== _; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = $r(c.next);
      if (c === null)
        continue;
    }
    (_.f & Nn) === 0 && g.push(_), f = _, c = $r(_.next);
  }
  if (e.outrogroups !== null) {
    for (const L of e.outrogroups)
      L.pending.size === 0 && (xs(e, Da(L.done)), e.outrogroups?.delete(L));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var G = [];
    if (u !== void 0)
      for (_ of u)
        (_.f & $t) === 0 && G.push(_);
    for (; c !== null; )
      (c.f & $t) === 0 && c !== e.fallback && G.push(c), c = $r(c.next);
    var oe = G.length;
    if (oe > 0) {
      var q = (a & sl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < oe; w += 1)
          G[w].nodes?.a?.measure();
        for (w = 0; w < oe; w += 1)
          G[w].nodes?.a?.fix();
      }
      ru(e, G, q);
    }
  }
  o && Sn(() => {
    if (p !== void 0)
      for (_ of p)
        _.nodes?.a?.apply();
  });
}
function su(e, t, r, a, s, o, l, i) {
  var c = (l & Ji) !== 0 ? (l & $i) === 0 ? /* @__PURE__ */ Oc(r, !1, !1) : xr(r) : null, u = (l & Zi) !== 0 ? xr(s) : null;
  return {
    v: c,
    i: u,
    e: hn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function sa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & Nn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ga(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function nr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ds(e, t, ...r) {
  var a = new Fs(e);
  ba(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, sr);
}
const ou = () => performance.now(), Un = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => ou(),
  tasks: /* @__PURE__ */ new Set()
};
function ql() {
  const e = Un.now();
  Un.tasks.forEach((t) => {
    t.c(e) || (Un.tasks.delete(t), t.f());
  }), Un.tasks.size !== 0 && Un.tick(ql);
}
function lu(e) {
  let t;
  return Un.tasks.size === 0 && Un.tick(ql), {
    promise: new Promise((r) => {
      Un.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Un.tasks.delete(t);
    }
  };
}
function ka(e, t) {
  Dn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function iu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function go(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = iu(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const cu = (e) => e;
function uu(e, t, r) {
  var a = (
    /** @type {Effect} */
    Be
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = Ia(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: u, width: f, height: p } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var g = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: g.position,
            width: g.width,
            height: g.height,
            transform: g.transform
          }, g.position = "absolute", g.width = f, g.height = p;
          var h = e.getBoundingClientRect();
          if (o.left !== h.left || o.top !== h.top) {
            var m = `translate(${o.left - h.left}px, ${o.top - h.top}px)`;
            g.transform = g.transform ? `${g.transform} ${m}` : m;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function Yr(e, t, r, a) {
  var s = (e & ac) !== 0, o = (e & sc) !== 0, l = s && o, i = (e & oc) !== 0, c = l ? "both" : s ? "in" : "out", u, f = t.inert, p = t.style.overflow, g, h;
  function m() {
    return Dn(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var k = {
    is_global: i,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      o || g?.abort(), g = Ia(
        t,
        m(),
        h,
        1,
        () => {
          ka(t, "introstart");
        },
        () => {
          ka(t, "introend"), g?.abort(), g = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      t.inert = !0, h = Ia(
        t,
        m(),
        g,
        0,
        () => {
          ka(t, "outrostart");
        },
        () => {
          ka(t, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      g?.abort(), h?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Be
  );
  if ((_.nodes.t ??= []).push(k), s && ws) {
    var w = i;
    if (!w) {
      for (var C = (
        /** @type {Effect | null} */
        _.parent
      ); C && (C.f & sr) !== 0; )
        for (; (C = C.parent) && (C.f & gn) === 0; )
          ;
      w = !C || (C.f & kr) !== 0;
    }
    w && Vr(() => {
      Qt(() => k.in());
    });
  }
}
function Ia(e, t, r, a, s, o) {
  var l = a === 1;
  if (Pi(t)) {
    var i, c = !1;
    return Sn(() => {
      if (!c) {
        var w = t({ direction: l ? "in" : "out" });
        i = Ia(e, w, r, a, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: kn,
      deactivate: kn,
      reset: kn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: p, easing: g = cu } = t;
  var h = [];
  if (l && r === void 0 && (p && p(0, 1), f)) {
    var m = go(f(0, 1));
    h.push(m, m);
  }
  var k = () => 1 - a, _ = e.animate(h, { duration: u, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var C = a - w, E = (
      /** @type {number} */
      t.duration * Math.abs(C)
    ), A = [];
    if (E > 0) {
      var O = !1;
      if (f)
        for (var z = Math.ceil(E / 16.666666666666668), G = 0; G <= z; G += 1) {
          var oe = w + C * g(G / z), q = go(f(oe, 1 - oe));
          A.push(q), O ||= q.overflow === "hidden";
        }
      O && (e.style.overflow = "hidden"), k = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return w + C * g(L / E);
      }, p && lu(() => {
        if (_.playState !== "running") return !1;
        var L = k();
        return p(L, 1 - L), !0;
      });
    }
    _ = e.animate(A, { duration: E, fill: "forwards" }), _.onfinish = () => {
      k = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = kn);
    },
    deactivate: () => {
      o = kn;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => k()
  };
}
function on(e, t, r) {
  Vr(() => {
    var a = Qt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Bl(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Bl(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function du() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Bl(e)) && (a && (a += " "), a += t);
  return a;
}
function fu(e) {
  return typeof e == "object" ? du(e) : e ?? "";
}
const _o = [...` 	
\r\f \v\uFEFF`];
function vu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || _o.includes(a[l - 1])) && (i === a.length || _o.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function bo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function hu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += bo(a)), s && (r += bo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Re(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[vs]
  );
  if (l !== r || l === void 0) {
    var i = vu(r, a, o);
    i == null ? e.removeAttribute("class") : e.className = i, e[vs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function Ja(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function jt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[hs]
  );
  if (s !== t) {
    var o = hu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[hs] = t;
  } else a && (Array.isArray(a) ? (Ja(e, r?.[0], a[0]), Ja(e, r?.[1], a[1], "important")) : Ja(e, r, a));
  return a;
}
function oa(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Rs(t))
      return uc();
    for (var a of e.options)
      a.selected = t.includes(mo(a));
    return;
  }
  for (a of e.options) {
    var s = mo(a);
    if (Ic(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Sa(e) {
  var t = new MutationObserver(() => {
    "__value" in e && oa(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), _a(() => {
    t.disconnect();
  });
}
function mo(e) {
  return "__value" in e ? e.__value : e.value;
}
const pu = Symbol("is custom element"), gu = Symbol("is html"), _u = zi ? "progress" : "PROGRESS";
function Cr(e, t) {
  var r = qs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== _u) || (e.value = t ?? "");
}
function bu(e, t) {
  var r = qs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function _e(e, t, r, a) {
  var s = qs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[ji] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && mu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function qs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[al] ??= {
      [pu]: e.nodeName.includes("-"),
      [gu]: e.namespaceURI === ic
    }
  );
}
var wo = /* @__PURE__ */ new Map();
function mu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = wo.get(t);
  if (r) return r;
  wo.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Mi(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = tl(s);
  }
  return r;
}
function Hl(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  mc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Za(e) ? Qa(o) : o, r(o), qe !== null && a.add(qe), await Kr(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Qt(t) == null && e.value && (r(Za(e) ? Qa(e.value) : e.value), qe !== null && a.add(qe)), Ba(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        qe
      );
      if (a.has(o))
        return;
    }
    Za(e) && s === Qa(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Za(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Qa(e) {
  return e === "" ? null : +e;
}
class Bs {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, r) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          Bs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var wu = /* @__PURE__ */ new Bs({
  box: "border-box"
});
function va(e, t, r) {
  var a = wu.observe(e, () => r(e[t]));
  Vr(() => (Qt(() => r(e[t])), a));
}
function $a(e, t) {
  return e === t || e?.[_r] === t;
}
function Fn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Jt.r
  ), o = (
    /** @type {Effect} */
    Be
  );
  return Vr(() => {
    var l, i;
    return Ba(() => {
      l = i, i = [], Qt(() => {
        $a(r(...i), e) || (t(e, ...i), l && $a(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & fs; )
        c = c.parent;
      const u = () => {
        i && $a(r(...i), e) && t(null, ...i);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
function yu(e, t, r = t) {
  var a = e === "x", s = () => Dn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ba(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Vr(s), _a(() => {
    removeEventListener("scroll", s);
  });
}
function Ul(e, t) {
  bc(window, ["resize"], () => Dn(() => t(window[e])));
}
function ce(e, t, r, a) {
  var s = !0, o = (r & nc) !== 0, l = (r & rc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => l && s ? (u ??= /* @__PURE__ */ da(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? Qt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let p;
  if (o) {
    var g = _r in e || Ii in e;
    p = jr(e, t)?.set ?? (g && t in e ? (A) => e[t] = A : void 0);
  }
  var h, m = !1;
  o ? [h, m] = pc(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), p && (Wi(), p(h)));
  var k;
  if (k = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? f() : (c = !0, A);
  }, (r & tc) === 0)
    return k;
  if (p) {
    var _ = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, O) {
        return arguments.length > 0 ? ((!O || _ || m) && p(O ? k() : A), A) : k();
      })
    );
  }
  var w = !1, C = ((r & ec) !== 0 ? da : Cs)(() => (w = !1, k()));
  o && n(C);
  var E = (
    /** @type {Effect} */
    Be
  );
  return (
    /** @type {() => V} */
    (function(A, O) {
      if (arguments.length > 0) {
        const z = O ? n(C) : o ? dt(A) : A;
        return b(C, z), w = !0, i !== void 0 && (i = z), A;
      }
      return Gn && w || (E.f & cn) !== 0 ? C.v : n(C);
    })
  );
}
function un(e) {
  Jt === null && Fi(), Ct(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const xu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(xu);
function ku(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function Cn(e, t = {}) {
  const r = await fetch(e + ku(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function cr(e, t) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function yo(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Mt = {
  // --- reads
  photos: (e) => Cn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Cn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => Cn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => Cn("/api/triage/counts", { ...yo(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Cn("/api/triage/files"),
  screen: (e, t = {}) => Cn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => Cn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => Cn("/api/triage/page", { ...yo(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Cn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => cr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => cr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => cr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => cr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => cr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => cr("/api/reveal", { id: e }),
  revealOrigin: (e) => cr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => Cn("/api/triage/rebuild")
};
function Su() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Eu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const xo = ["B", "KB", "MB", "GB", "TB"];
function Gt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < xo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${xo[r]}`;
}
function Ue(e) {
  return (Number(e) || 0).toLocaleString();
}
function Dr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function qn(e, t) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const ko = 2e3, vn = {
  status: () => qn(""),
  drives: () => qn("/drives"),
  shots: () => qn("/shots"),
  pick: () => qn("/pick", {}),
  scan: (e) => qn("/scan", e === void 0 ? {} : { source: e }),
  add: () => qn("/add", {}),
  stop: () => qn("/stop", {}),
  drop: () => qn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += ko)
      await qn("/choose", { [e]: t.slice(r, r + ko) });
  }
}, Kl = (e) => `/api/import/t/${e.s}.webp`, So = (e) => `/api/import/p/${e.s}.webp`, Tu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, ja = (e) => Tu[e.hint], Wl = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", ks = (e) => e ? Dr(e) : "No reliable date";
function Mu(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const fr = (e, t, r = t + "s") => `${Ue(e)} ${e === 1 ? t : r}`, Ss = (e, t) => [e && fr(e, "photo"), t && fr(t, "video")].filter(Boolean).join(" and ");
var Rr = /* @__PURE__ */ M('<li class="svelte-7wjaef"> </li>'), Au = /* @__PURE__ */ M(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Ru = /* @__PURE__ */ M(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Pu = /* @__PURE__ */ M('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Cu = /* @__PURE__ */ M('<p class="why svelte-7wjaef"> </p>'), Ou = /* @__PURE__ */ M('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Lu = /* @__PURE__ */ M('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Nu(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ H(() => t.batch.summary), a = /* @__PURE__ */ H(() => Ss(n(r).photos, n(r).videos)), s = /* @__PURE__ */ H(() => Object.values(n(r).other).reduce((B, Y) => B + Y, 0)), o = /* @__PURE__ */ H(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var l = Lu(), i = d(l), c = d(i), u = v(i, 2), f = d(u);
  {
    var p = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} copied into the library and checked`), [() => Gt(n(r).bytes)]), y(B, Y);
    };
    V(f, (B) => {
      n(r).bytes && B(p);
    });
  }
  var g = v(f, 2);
  {
    var h = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} turned down, and remembered for next time`), [() => Ue(n(r).discarded)]), y(B, Y);
    };
    V(g, (B) => {
      n(r).discarded && B(h);
    });
  }
  var m = v(g, 2);
  {
    var k = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} already in the library`), [() => fr(n(r).library, "file was", "files were")]), y(B, Y);
    };
    V(m, (B) => {
      n(r).library && B(k);
    });
  }
  var _ = v(m, 2);
  {
    var w = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} you turned down before`), [() => fr(n(r).turned_down, "file", "files")]), y(B, Y);
    };
    V(_, (B) => {
      n(r).turned_down && B(w);
    });
  }
  var C = v(_, 2);
  {
    var E = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} of another here`), [
        () => fr(n(r).repeats, "file was a repeat", "files were repeats")
      ]), y(B, Y);
    };
    V(C, (B) => {
      n(r).repeats && B(E);
    });
  }
  var A = v(C, 2);
  {
    var O = (B) => {
      var Y = Rr(), ae = d(Y);
      j((X) => R(ae, `${X ?? ""} (${n(o) ?? ""})`), [
        () => fr(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), y(B, Y);
    };
    V(A, (B) => {
      n(s) && B(O);
    });
  }
  var z = v(u, 2);
  {
    var G = (B) => {
      var Y = Au(), ae = v(d(Y), 2), X = d(ae);
      j(() => R(X, t.batch.source)), y(B, Y);
    }, oe = (B) => {
      var Y = Ru(), ae = v(d(Y), 2), X = d(ae);
      j(() => R(X, t.batch.source)), y(B, Y);
    }, q = (B) => {
      var Y = Ou(), ae = Fe(Y), X = v(d(ae)), le = v(X), ne = d(le), ue = v(le), ve = v(ae, 2), W = d(ve);
      rt(W, 17, () => n(r).problems, (se) => se.name + se.why, (se, he) => {
        var K = Pu(), de = d(K), ke = d(de), Se = v(de, 2), ge = d(Se);
        j(() => {
          R(ke, n(he).name), R(ge, n(he).why);
        }), y(se, K);
      });
      var D = v(W, 2);
      {
        var Z = (se) => {
          var he = Cu(), K = d(he);
          j((de) => R(K, `and ${de ?? ""} more`), [
            () => Ue(n(r).problem_count - n(r).problems.length)
          ]), y(se, he);
        };
        V(D, (se) => {
          n(r).problem_count > n(r).problems.length && se(Z);
        });
      }
      j(
        (se) => {
          R(X, ` ${se ?? ""} in `), R(ne, t.batch.source), R(ue, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => fr(n(r).problem_count, "file")]
      ), y(B, Y);
    };
    V(z, (B) => {
      n(r).complete ? B(G) : n(r).checked ? B(q, -1) : B(oe, 1);
    });
  }
  var L = v(z, 2), J = d(L), N = v(J, 2);
  j(() => R(c, n(a) ? `${n(a)} added` : "Nothing new was added")), ee("click", J, function(...B) {
    t.onread?.apply(this, B);
  }), ee("click", N, function(...B) {
    t.onread?.apply(this, B);
  }), y(e, l), vt();
}
mt(["click"]);
const Es = "http://www.w3.org/2000/svg", vr = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, Kn = {
  ...vr,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 42,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Iu = [
  { dark: "tint", light: "tintLight", base: vr },
  { dark: "sheet", light: "sheetLight", base: Kn },
  { dark: "control", light: "controlLight", base: Kn },
  { dark: "ink", light: "inkLight", base: Kn },
  { dark: "tally", light: "tallyLight", base: Kn },
  { dark: "tallyInk", light: "tallyInkLight", base: Kn }
], Ts = /* @__PURE__ */ new Set();
let xn = { ...Kn };
function ju() {
  return xn;
}
function es(e) {
  xn = Du(e), Hs();
  for (const t of Ts) t(xn);
  return xn;
}
function zu(e) {
  return Ts.add(e), () => Ts.delete(e);
}
function la(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Fu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Ut(la(e.r, t.r), 0, 255),
    g: Ut(la(e.g, t.g), 0, 255),
    b: Ut(la(e.b, t.b), 0, 255),
    a: Ut(la(e.a, t.a), 0, 1)
  };
}
function Du(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Kn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Fu(t[a], s) : r[a] = la(t[a], s);
  return r;
}
function dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Pt(a, 3)})`;
}
function Pt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Eo(e, t) {
  const r = 0.4 + Ut(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Ut(t, 0, 100) / 100) };
}
function To(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Ut(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Ut(o ** (0.1 + Ut(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const qu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Bu(e, t, r) {
  const a = Ut(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, f = [];
  for (let h = 0; h <= u; h++) {
    const m = h / u * (Math.PI / 2);
    f.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const p = [], g = (h, m, k, _) => {
    let w = Math.atan2(h, -m);
    w < 0 && (w += Math.PI * 2);
    let C = Math.atan2(_, k);
    C < 0 && (C += Math.PI * 2);
    const E = Pt(To(C, r), 3);
    p.push(`rgba(255, 255, 255, ${E}) ${Pt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -o, 0, 1);
  for (const [h, m, k] of qu)
    for (let _ = 0; _ <= u; _++) {
      const [w, C] = f[k ? u - _ : _];
      g(h * (i + w), m * (c + C), h * w ** (a - 1), -m * C ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Pt(To(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Hs() {
  const e = xn, t = document.documentElement.style, r = Eo(e.refFresnelRange, e.refFresnelHardness), a = Eo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Pt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Pt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", dn(e.tint)), t.setProperty("--glass-tint-light", dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", dn(e.control)), t.setProperty("--glass-ctl-light", dn(e.controlLight)), t.setProperty("--glass-text-dark", dn(e.ink)), t.setProperty("--glass-text-light", dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", dn(e.tally)), t.setProperty("--glass-tint-tally-light", dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Pt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Pt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Pt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Pt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Pt(e.shadowX)}px ${Pt(-e.shadowY)}px ${Pt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Pt(Ut(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Pt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Pt(Math.log2(Ut(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Pt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Pt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Pt(Ut(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Pt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Pt(a.blur)}px`);
}
function Ut(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Hu(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), f = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + f - s;
}
function Uu(e, t, r) {
  const a = e / 2, s = t / 2, o = Ut(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (g, h) => Hu(g - a, h - s, a, s, l, o), f = 256, p = new Float32Array(f + 1);
  for (let g = 0; g <= f; g++) {
    const h = 1 - g / f, m = Math.asin(Ut(h * h, 0, 1)), k = Math.asin(Ut(Math.sin(m) / c, 0, 1));
    p[g] = Math.tan(m - k) * i;
  }
  return (g, h) => {
    const m = -u(g, h);
    if (m < 0 || m >= i) return null;
    const k = p[Math.round(m / i * f)];
    if (k === 0) return null;
    const _ = 0.75, w = u(g + _, h) - u(g - _, h), C = u(g, h + _) - u(g, h - _), E = Math.hypot(w, C);
    if (E === 0) return null;
    const A = -k / E;
    return { dx: w * A, dy: C * A };
  };
}
function Ku(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d", { willReadFrequently: !0 }), o = s.createImageData(e, t), l = o.data, i = e * t, c = new Float32Array(i), u = new Float32Array(i);
  let f = 0;
  for (let g = 0; g < t; g++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, g + 0.5);
      if (!m) continue;
      const k = g * e + h;
      c[k] = m.dx, u[k] = m.dy;
      const _ = Math.hypot(m.dx, m.dy);
      _ > f && (f = _);
    }
  const p = f > 0 ? 127 / f : 0;
  for (let g = 0; g < i; g++) {
    const h = g * 4;
    l[h] = 128 + Ut(Math.round(c[g] * p), -127, 127), l[h + 1] = 128 + Ut(Math.round(u[g] * p), -127, 127), l[h + 2] = 128, l[h + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const ts = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ns(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Pt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let ea = null, Wu = 0;
function Yu() {
  if (ea) return ea;
  const e = document.createElementNS(Es, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ea = document.createElementNS(Es, "defs"), e.appendChild(ea), document.body.appendChild(e), ea;
}
function ln(e) {
  const t = `glass-refract-${++Wu}`, r = document.createElementNS(Es, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Yu().appendChild(r);
  let a = 0, s = 0, o = 0, l = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, u = "";
  function f() {
    e.style.setProperty("--glass-pre", xn.blurEdge ? "" : u), e.style.setProperty("--glass-post", xn.blurEdge ? u : "");
  }
  function p() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...xn, shapeRadius: Number.parseFloat(w) } : xn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Bu(a, s, p()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const w = p(), C = Ku(a, s, Uu(a, s, w)), E = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${C.url}" result="map"/>` + ns(C.scale * (1 + E), ts[0], "r") + ns(C.scale, ts[1], "g") + ns(C.scale * (1 - E), ts[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", f()), c = i.map((A) => xn[A]).join(" ");
  }
  function m() {
    l || (l = requestAnimationFrame(() => {
      l = 0, h();
    }));
  }
  const k = new ResizeObserver(([w]) => {
    const C = w.borderBoxSize?.[0], E = C ? { w: Math.round(C.inlineSize), h: Math.round(C.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    E.w === a && E.h === s || (a = E.w, s = E.h, g(), m());
  });
  k.observe(e);
  const _ = zu(() => {
    g(), i.map((w) => xn[w]).join(" ") !== c ? m() : f();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), _(), k.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const Gu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Yl(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = ta(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Gu[e.key] ?? [];
    if (!c) return;
    const f = t.closest("[data-row]");
    if (f && c === "x") i = ta(f)[ta(f).indexOf(t) + u];
    else if (f) {
      const p = ta(f);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], g = p[p.indexOf(s) + u], h = g ? ta(g) : [];
      i = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ta(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function za(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Mo(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Xu = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Vu = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Gl(e, t) {
  ft(t, !0);
  let r = ce(t, "items", 19, () => []), a = ce(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ re(null), o = /* @__PURE__ */ re(0), l = /* @__PURE__ */ re(0);
  Ct(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), un(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function i(f) {
    a()(), f.run();
  }
  var c = Vu();
  qt("pointerdown", Vt, (f) => n(s) && !n(s).contains(f.target) && a()()), qt("scroll", Vt, () => a()()), qt("blur", Vt, () => a()()), qt("keydown", Vt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  rt(c, 21, r, (f) => f.label, (f, p) => {
    var g = Xu(), h = d(g), m = d(h);
    j(() => R(m, n(p).label)), ee("click", g, () => i(n(p))), y(f, g);
  }), Fn(c, (f) => b(s, f), () => n(s)), on(c, (f) => ln?.(f)), j(() => u = jt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", c, function(...f) {
    Yl?.apply(this, f);
  }), ee("contextmenu", c, (f) => f.preventDefault()), Yr(1, c, () => za, () => ({ duration: 140 })), Yr(2, c, () => za, () => ({ duration: 90 })), y(e, c), vt();
}
mt(["keydown", "contextmenu", "click"]);
var Ju = /* @__PURE__ */ M('<button class="menu">Back</button>'), Zu = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function rs(e, t) {
  ft(t, !0);
  let r = ce(t, "back", 3, !0), a = /* @__PURE__ */ re(void 0);
  Ct(() => n(a).showModal());
  var s = Zu(), o = d(s), l = d(o), i = v(o, 2);
  Ds(i, () => t.children);
  var c = v(i, 2), u = d(c);
  {
    var f = (h) => {
      var m = Ju();
      ee("click", m, function(...k) {
        t.onno?.apply(this, k);
      }), y(h, m);
    };
    V(u, (h) => {
      r() && h(f);
    });
  }
  var p = v(u, 2), g = d(p);
  on(s, (h) => ln?.(h)), Fn(s, (h) => b(a, h), () => n(a)), j(() => {
    R(l, t.title), R(g, t.yes);
  }), qt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), ee("keydown", s, (h) => h.stopPropagation()), ee("click", p, function(...h) {
    t.onyes?.apply(this, h);
  }), y(e, s), vt();
}
mt(["keydown", "click"]);
const ur = 236, Qu = 300, Fa = 6, Or = 8, Xl = 12, $u = 38, Ao = 58, Vl = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function ed(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Wl(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function td(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Ro(r, s, a, t)), s = [];
  }, l = ed(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((f) => f.day === i), u = c.flatMap((f) => f.items.flatMap((p) => p.index ?? []));
    r.push({ day: i, top: a, height: Ao, indices: u }), a += Ao;
    for (const f of c) {
      const p = { unit: f, items: f.items, first: !0 };
      if (Lr([p], t) < ur * 0.8) {
        o();
        let m = [], k = !0;
        for (const _ of f.items)
          m.push(_), Lr([{ unit: f, items: m }], t) <= ur && (a = Ro(r, [{ unit: f, items: m, first: k }], a, t), m = [], k = !1);
        m.length && (s = [{ unit: f, items: m, first: k }]), o();
        continue;
      }
      const g = Lr(s, t), h = Lr([...s, p], t);
      s.length && h < ur && ur / h > g / ur && o(), s.push(p), Lr(s, t) <= ur && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const gr = (e) => e.unit.items.length > 1;
function Jl(e, t) {
  return gr(e) || gr(t) ? Xl : Fa;
}
function Lr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Fa * (s.items.length - 1) + (gr(s) ? Or * 2 : 0), o && (r -= Jl(e[o - 1], s));
    for (const l of s.items) a += Vl(l);
  }), a ? r / a : 1 / 0;
}
function Ro(e, t, r, a) {
  const s = Lr(t, a), o = s <= Qu ? s : ur, l = Math.round(o), i = t.some(gr), c = i ? t.some((h) => gr(h) && h.first) ? $u : Or : 0, u = [], f = [];
  let p = 0;
  t.forEach((h, m) => {
    m && (p += Jl(t[m - 1], h));
    const k = Math.round(p);
    if (gr(h) && (p += Or), h.items.forEach((_, w) => {
      w && (p += Fa);
      const C = Math.round(p);
      p += Vl(_) * o, u.push({ index: _.index, twin: _.twin, x: C, y: c, w: Math.round(p) - C, h: l });
    }), gr(h)) {
      p += Or;
      const { g: _, size: w } = h.unit;
      f.push({ g: _, size: w, x: k, w: Math.round(p) - k, h: c + l + Or, label: h.first });
    }
  });
  const g = c + l + (i ? Or : 0);
  return e.push({ top: r, height: g, tiles: u, panels: f }), r + g + (i ? Xl : Fa);
}
function nd(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Po(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ms = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Zl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const Co = (e, t, r) => {
  const a = Zl(t);
  return t.filter((s) => Ms[e].has(s, a, r));
};
function rd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ql(e) {
  try {
    const t = Uint8Array.from(atob(e), (N) => N.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, p = a >> 15, g = Math.max(3, p ? c ? 5 : 7 : a & 7), h = Math.max(3, p ? a & 7 : c ? 5 : 7);
    let m = c ? 6 : 5, k = 0;
    const _ = (N, B, Y) => {
      const ae = [];
      for (let X = 0; X < B; X++)
        for (let le = X ? 0 : 1; le * B < N * (B - X); le++) {
          const ne = t[m + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          ae.push((ne / 7.5 - 1) * Y);
        }
      return ae;
    }, w = _(g, h, i), C = _(3, 3, u * 1.25), E = _(3, 3, f * 1.25), A = g / h, O = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), z = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), G = document.createElement("canvas");
    G.width = O, G.height = z;
    const oe = G.getContext("2d", { willReadFrequently: !0 }), q = oe.createImageData(O, z), L = [], J = [];
    for (let N = 0, B = 0; N < z; N++)
      for (let Y = 0; Y < O; Y++, B += 4) {
        let ae = s, X = o, le = l;
        for (let W = 0; W < g; W++) L[W] = Math.cos(Math.PI / O * (Y + 0.5) * W);
        for (let W = 0; W < h; W++) J[W] = Math.cos(Math.PI / z * (N + 0.5) * W);
        for (let W = 0, D = 0; W < h; W++)
          for (let Z = W ? 0 : 1; Z * h < g * (h - W); Z++, D++)
            ae += w[D] * L[Z] * J[W] * 2;
        for (let W = 0, D = 0; W < 3; W++)
          for (let Z = W ? 0 : 1; Z < 3 - W; Z++, D++) {
            const se = L[Z] * J[W] * 2;
            X += C[D] * se, le += E[D] * se;
          }
        const ne = ae - 2 / 3 * X, ue = (3 * ae - ne + le) / 2, ve = ue - le;
        q.data[B] = Math.max(0, Math.min(255, Math.round(255 * ue))), q.data[B + 1] = Math.max(0, Math.min(255, Math.round(255 * ve))), q.data[B + 2] = Math.max(0, Math.min(255, Math.round(255 * ne))), q.data[B + 3] = 255;
      }
    return oe.putImageData(q, 0, 0), G.toDataURL();
  } catch {
    return null;
  }
}
var ad = /* @__PURE__ */ M("<span> </span>"), sd = /* @__PURE__ */ M('<span class="gone svelte-1q5l86f"> </span>'), od = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function ld(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ H(() => [
    t.best && "Best",
    ja(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = od();
  let s, o;
  var l = d(a), i = d(l), c = v(l, 2);
  rt(c, 20, () => n(r), (h) => h, (h, m) => {
    var k = ad();
    let _;
    var w = d(k);
    j(
      (C) => {
        _ = Re(k, 1, "svelte-1q5l86f", null, _, C), R(w, m);
      },
      [
        () => ({ best: m === "Best", hint: m === ja(t.shot) })
      ]
    ), y(h, k);
  });
  var u = v(c, 2);
  {
    var f = (h) => {
      var m = sd(), k = d(m);
      j(() => R(k, t.shot.old ? "Turned down before" : "Discarded")), y(h, m);
    };
    V(u, (h) => {
      t.kept || h(f);
    });
  }
  var p = v(u, 2), g = d(p);
  j(
    (h, m) => {
      s = Re(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), _e(a, "data-shot", t.shot.s), o = jt(a, "", o, h), _e(l, "aria-label", t.shot.files[0]), _e(i, "src", m), _e(p, "title", t.kept ? "Discard (X)" : "Keep (K)"), R(g, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ql(t.shot.th)})` : null
      }),
      () => Kl(t.shot)
    ]
  ), ee("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), ee("click", l, function(...h) {
    t.onopen?.apply(this, h);
  }), ee("click", p, function(...h) {
    t.onflip?.apply(this, h);
  }), y(e, a), vt();
}
mt(["contextmenu", "click"]);
const $l = "photos.theme", ei = "dark";
function ti() {
  return document.documentElement.dataset.theme === "light" ? "light" : ei;
}
function id() {
  const e = localStorage.getItem($l), t = e === "dark" || e === "light" ? e : ei;
  return document.documentElement.dataset.theme = t, t;
}
function ni(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem($l, e), e;
}
var cd = /* @__PURE__ */ Ha('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), ud = /* @__PURE__ */ Ha('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), dd = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function As(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ re(dt(ti()));
  const a = /* @__PURE__ */ H(() => n(r) === "dark" ? "White background" : "Black background");
  var s = dd(), o = d(s), l = d(o);
  {
    var i = (u) => {
      var f = cd();
      y(u, f);
    }, c = (u) => {
      var f = ud();
      y(u, f);
    };
    V(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    _e(s, "title", n(a)), _e(s, "aria-label", n(a));
  }), ee("click", s, () => b(r, ni(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), vt();
}
mt(["click"]);
var fd = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67">Add photos</h1>'), vd = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function ri(e, t) {
  ft(t, !0);
  let r = ce(t, "children", 3, void 0), a = ce(t, "wide", 3, !1), s = ce(t, "height", 15, 0);
  var o = vd();
  let l;
  var i = d(o), c = d(i), u = d(c), f = v(c, 2), p = d(f);
  {
    var g = (_) => {
      var w = Mn(), C = Fe(w);
      Ds(C, r), y(_, w);
    }, h = (_) => {
      var w = fd();
      y(_, w);
    };
    V(p, (_) => {
      r() ? _(g) : _(h, -1);
    });
  }
  var m = v(f, 2), k = d(m);
  As(k, {}), on(i, (_) => ln?.(_)), Vr(() => va(i, "clientHeight", s)), j(() => l = Re(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), ee("click", u, () => location.assign("/")), y(e, o), vt();
}
mt(["click"]);
var hd = /* @__PURE__ */ M("<span> </span>"), pd = /* @__PURE__ */ M('<span class="tag hint svelte-nogjv9"> </span>'), gd = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-nogjv9"/>'), _d = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), bd = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), md = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), wd = /* @__PURE__ */ M('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), yd = /* @__PURE__ */ M('<link rel="preload" as="image"/>'), xd = /* @__PURE__ */ M('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function kd(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ H(() => t.members[t.index]), a = /* @__PURE__ */ H(() => t.members.map((ge, fe) => ({ item: ge, at: fe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ H(() => t.members[t.index + 1]);
  let o = /* @__PURE__ */ re(null);
  Ct(() => {
    t.index, n(o)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var l = xd(), i = d(l), c = d(i), u = d(c), f = d(u), p = v(u, 2), g = d(p), h = v(c, 2);
  {
    var m = (ge) => {
      var fe = hd();
      let ye;
      var Pe = d(fe);
      j(() => {
        ye = Re(fe, 1, "tag svelte-nogjv9", null, ye, { best: t.best }), R(Pe, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), y(ge, fe);
    };
    V(h, (ge) => {
      t.groupSize > 1 && ge(m);
    });
  }
  var k = v(h, 2);
  {
    var _ = (ge) => {
      var fe = pd(), ye = d(fe);
      j((Pe) => R(ye, Pe), [() => ja(n(r))]), y(ge, fe);
    }, w = /* @__PURE__ */ H(() => ja(n(r)));
    V(k, (ge) => {
      n(w) && ge(_);
    });
  }
  var C = v(k, 4), E = d(C), A = v(C, 2), O = v(i, 2);
  let z;
  var G = d(O), oe = v(G, 2);
  let q;
  var L = d(oe);
  ys(L, () => n(r).s, (ge) => {
    var fe = gd();
    j((ye) => _e(fe, "src", ye), [() => So(n(r))]), y(ge, fe);
  });
  var J = v(L, 2);
  {
    var N = (ge) => {
      var fe = _d();
      y(ge, fe);
    };
    V(J, (ge) => {
      n(r).twin && ge(N);
    });
  }
  var B = v(oe, 2);
  {
    var Y = (ge) => {
      var fe = bd(), ye = d(fe), Pe = v(ye, 2), Ce = d(Pe);
      j(
        (Ye) => {
          _e(ye, "src", `/d/${n(r).twin.s ?? ""}.webp`), R(Ce, `Already in your library${Ye ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${ks(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), y(ge, fe);
    };
    V(B, (ge) => {
      n(r).twin && ge(Y);
    });
  }
  var ae = v(B, 2), X = v(O, 2), le = d(X);
  rt(le, 21, () => n(a), ({ item: ge, at: fe }) => ge.s, (ge, fe) => {
    let ye = () => n(fe).item, Pe = () => n(fe).at;
    var Ce = md();
    let Ye;
    var Ke = d(Ce);
    j(
      (Ee) => {
        Ye = Re(Ce, 1, "small svelte-nogjv9", null, Ye, {
          now: Pe() === t.index,
          out: !t.kept[ye().s],
          linked: Pe() > 0 && t.members[Pe() - 1].g === ye().g
        }), _e(Ce, "aria-label", ye().files[0]), _e(Ke, "src", Ee);
      },
      [() => Kl(ye())]
    ), ee("click", Ce, () => t.ongo(Pe() - t.index)), y(ge, Ce);
  }), Fn(le, (ge) => b(o, ge), () => n(o));
  var ne = v(le, 2), ue = d(ne);
  let ve;
  var W = d(ue), D = v(ue, 2), Z = d(D), se = v(Z), he = d(se), K = v(D, 2);
  {
    var de = (ge) => {
      var fe = wd();
      ee("click", fe, function(...ye) {
        t.onbest?.apply(this, ye);
      }), y(ge, fe);
    };
    V(K, (ge) => {
      t.groupSize > 1 && ge(de);
    });
  }
  var ke = v(X, 2);
  {
    var Se = (ge) => {
      var fe = yd();
      j((ye) => _e(fe, "href", ye), [() => So(n(s))]), y(ge, fe);
    };
    V(ke, (ge) => {
      n(s) && ge(Se);
    });
  }
  j(
    (ge, fe, ye, Pe) => {
      _e(l, "aria-label", n(r).files[0]), R(f, ge), R(g, `${fe ?? ""}${ye ?? ""} · ${Pe ?? ""}`), R(E, `${t.index + 1} of ${t.members.length ?? ""}`), z = Re(O, 1, "stage svelte-nogjv9", null, z, { pair: n(r).twin }), G.disabled = t.index === 0, q = Re(oe, 1, "svelte-nogjv9", null, q, { out: !t.kept[n(r).s] }), ae.disabled = !n(s), ve = Re(ue, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(r).s] }), R(W, t.kept[n(r).s] ? "Keeping" : "Discarded"), R(Z, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), R(he, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => ks(Wl(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => Gt(n(r).bytes)
    ]
  ), ee("click", A, function(...ge) {
    t.onclose?.apply(this, ge);
  }), ee("click", G, () => t.ongo(-1)), ee("click", ae, () => t.ongo(1)), ee("click", D, function(...ge) {
    t.onflip?.apply(this, ge);
  }), y(e, l), vt();
}
mt(["click"]);
var Sd = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ed = /* @__PURE__ */ M('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Td = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Md = /* @__PURE__ */ M('<div class="panel svelte-1bn1j5r"><!></div>'), Ad = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Rd = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Pd = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Cd = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Od = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Ld = /* @__PURE__ */ M('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Nd = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Id = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), jd = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), zd = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl>'), Fd = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Dd(e, t) {
  ft(t, !0);
  let r = ce(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ re([]), o = /* @__PURE__ */ re(dt({})), l = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), c = /* @__PURE__ */ re("all"), u = /* @__PURE__ */ re([]), f = /* @__PURE__ */ re(0), p = /* @__PURE__ */ re(
    !1
    // no ring until a key has been used
  ), g = /* @__PURE__ */ re(!1), h = /* @__PURE__ */ re(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ re([]), k = /* @__PURE__ */ re(
    null
    // `{x, y, shot}` under a right click
  ), _ = /* @__PURE__ */ re(0), w = /* @__PURE__ */ re(0), C = /* @__PURE__ */ re(800), E = /* @__PURE__ */ re(56);
  const A = /* @__PURE__ */ H(() => Zl(n(s))), O = /* @__PURE__ */ H(() => new Set([...n(A).values()].filter((U) => U.length > 1).map((U) => Po(U).s))), z = /* @__PURE__ */ H(() => td(n(u), n(_))), G = /* @__PURE__ */ H(() => n(z).rows.filter((U) => U.top + U.height > n(w) - a && U.top < n(w) + n(C) + a)), oe = /* @__PURE__ */ H(() => {
    const U = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const P of n(s))
      n(o)[P.s] ? (U.keeping += 1, U.bytes += P.bytes, P.k === "video" && (U.videos += 1)) : P.old || (U.discarding += 1);
    return U;
  }), q = /* @__PURE__ */ H(() => Ss(n(oe).keeping - n(oe).videos, n(oe).videos)), L = /* @__PURE__ */ H(() => Object.keys(Ms).map((U) => [U, Co(U, n(s), n(o)).length]));
  async function J() {
    try {
      b(s, (await vn.shots()).shots), b(o, Object.fromEntries(n(s).map((U) => [U.s, U.keep])), !0), N(n(c)), b(l, !0);
    } catch (U) {
      b(i, U.message, !0);
    }
  }
  un(J);
  function N(U) {
    b(c, U, !0), b(u, Co(U, n(s), n(o))), b(f, 0), b(p, !1), scrollTo(0, 0);
  }
  let B = Promise.resolve();
  function Y(U) {
    for (const [P, te] of U) n(o)[P] = te;
    B = B.then(async () => {
      try {
        for (const P of [!0, !1]) {
          const te = U.filter((be) => be[1] === P).map((be) => be[0]);
          te.length && await vn.choose(P ? "keep" : "discard", te);
        }
        b(i, "");
      } catch (P) {
        await J(), b(i, `That was not saved. ${P.message}`);
      }
    });
  }
  function ae(U) {
    const P = U.filter(([te, be]) => n(o)[te.s] !== be).map(([te, be]) => [te.s, be]);
    return P.length ? (b(m, [
      ...n(m),
      P.map(([te, be]) => [te, !be])
    ]), Y(P), !0) : !1;
  }
  function X() {
    const U = n(m).at(-1);
    if (!U) return;
    b(m, n(m).slice(0, -1)), Y(U);
    const P = n(u).findIndex((te) => te.s === U[0][0]);
    P >= 0 && ve(P);
  }
  const le = (U, P) => ae(n(A).get(U).map((te) => [te, P]));
  function ne(U) {
    const P = Po(n(A).get(U));
    ae(n(A).get(U).map((te) => [te, te === P]));
  }
  function ue(U) {
    const P = [
      { label: "Open", run: () => b(g, !0) },
      {
        label: n(o)[U.s] ? "Discard" : "Keep",
        run: () => ae([[U, !n(o)[U.s]]])
      }
    ];
    return n(A).get(U.g).length < 2 ? P : [
      ...P,
      {
        label: "Keep only the best alike",
        run: () => ne(U.g)
      },
      { label: "Keep all alike", run: () => le(U.g, !0) },
      { label: "Discard all alike", run: () => le(U.g, !1) }
    ];
  }
  async function ve(U) {
    b(f, Math.min(Math.max(U, 0), n(u).length - 1), !0), b(p, !0), await Kr();
    const P = n(z).rows.find((be) => be.tiles?.some((me) => me.index === n(f)));
    if (!P) return;
    const te = n(E) + 30;
    P.top < scrollY ? scrollTo({ top: P.top - 12 }) : P.top + P.height + te > scrollY + innerHeight - 90 && scrollTo({ top: P.top + P.height + te - innerHeight + 90 });
  }
  function W(U) {
    if (n(h) || n(k) || !n(u).length || U.altKey || U.metaKey) return;
    const P = U.key.length === 1 ? U.key.toLowerCase() : U.key, te = n(u)[n(f)];
    if (U.ctrlKey) {
      if (P !== "z") return;
      X();
    } else if (P.startsWith("Arrow")) {
      if (n(g) && (P === "ArrowUp" || P === "ArrowDown")) return;
      !n(p) && !n(g) ? ve(Z()) : ve(nd(n(z).rows, n(f), P));
    } else if (P === "Enter" || P === " ") {
      if (U.target.closest?.("button, a") && !n(g)) return;
      b(g, !n(g)), b(p, !0);
    } else if (P === "Escape") b(g, !1);
    else if (P === "?") b(h, "keys");
    else if (P === "u") X();
    else if (P === "a") le(te.g, !0);
    else if (P === "b") ne(te.g);
    else if (P === "k") ae([[te, !0]]);
    else if ((P === "x" || P === "Delete") && U.shiftKey) le(te.g, !1);
    else if (P === "x" || P === "Delete") {
      const be = n(o)[te.s];
      ae([[te, !be]]), be && n(g) && ve(n(f) + 1);
    } else return;
    U.preventDefault();
  }
  function D(U) {
    const P = U.filter((te) => n(u)[te].k === "video").length;
    return Ss(U.length - P, P);
  }
  function Z() {
    return n(z).rows.find((P) => P.tiles?.some((te) => te.index !== void 0) && P.top >= scrollY)?.tiles.find((P) => P.index !== void 0).index ?? 0;
  }
  const se = (U) => {
    const P = n(A).get(U.g).some((te) => te.twin);
    return U.size === 1 ? "Like one you have" : `${U.size} alike${P ? ", and like one you have" : ""}`;
  };
  var he = Fd();
  qt("keydown", Vt, W);
  var K = Fe(he);
  ri(K, {
    wide: !0,
    get height() {
      return n(E);
    },
    set height(U) {
      b(E, U, !0);
    },
    children: (U, P) => {
      var te = Mn(), be = Fe(te);
      rt(be, 17, () => n(L), ([me, Ae]) => me, (me, Ae) => {
        var xe = /* @__PURE__ */ H(() => zr(n(Ae), 2));
        let Me = () => n(xe)[0], Ne = () => n(xe)[1];
        var Ge = Mn(), $e = Fe(Ge);
        {
          var Ie = (we) => {
            var ze = Sd();
            let lt;
            var Je = d(ze), wt = v(Je), it = d(wt);
            j(
              (Ze) => {
                lt = Re(ze, 1, "menu", null, lt, { on: n(c) === Me() }), R(Je, `${Ms[Me()].label ?? ""} `), R(it, Ze);
              },
              [() => Ue(Ne())]
            ), ee("click", ze, () => N(Me())), y(we, ze);
          };
          V($e, (we) => {
            (Ne() || Me() === "all" || Me() === n(c)) && we(Ie);
          });
        }
        y(me, Ge);
      }), y(U, te);
    },
    $$slots: { default: !0 }
  });
  var de = v(K, 2);
  let ke;
  var Se = d(de);
  let ge;
  rt(Se, 21, () => n(G), (U) => U.top, (U, P) => {
    var te = Mn(), be = Fe(te);
    {
      var me = (xe) => {
        var Me = Rd();
        let Ne;
        var Ge = d(Me);
        rt(Ge, 17, () => n(P).panels, (Ie) => Ie.x, (Ie, we) => {
          var ze = Md();
          let lt;
          var Je = d(ze);
          {
            var wt = (it) => {
              var Ze = Td(), ct = Fe(Ze), At = d(ct), yt = v(ct, 2);
              {
                var xt = (Et) => {
                  var T = Ed(), F = Fe(T), S = v(F, 2), I = v(S, 2);
                  ee("click", F, () => ne(n(we).g)), ee("click", S, () => le(n(we).g, !0)), ee("click", I, () => le(n(we).g, !1)), y(Et, T);
                };
                V(yt, (Et) => {
                  n(we).size > 1 && Et(xt);
                });
              }
              j((Et) => R(At, Et), [() => se(n(we))]), y(it, Ze);
            };
            V(Je, (it) => {
              n(we).label && it(wt);
            });
          }
          j(() => lt = jt(ze, "", lt, {
            left: `${n(we).x ?? ""}px`,
            width: `${n(we).w ?? ""}px`,
            height: `${n(we).h ?? ""}px`
          })), y(Ie, ze);
        });
        var $e = v(Ge, 2);
        rt($e, 17, () => n(P).tiles, (Ie) => Ie.twin ? `twin ${Ie.x}` : n(u)[Ie.index].s, (Ie, we) => {
          var ze = Mn(), lt = Fe(ze);
          {
            var Je = (it) => {
              var Ze = Ad();
              let ct;
              var At = d(Ze);
              j(() => {
                ct = jt(Ze, "", ct, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), _e(At, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), y(it, Ze);
            }, wt = (it) => {
              const Ze = /* @__PURE__ */ H(() => n(u)[n(we).index]);
              {
                let ct = /* @__PURE__ */ H(() => n(O).has(n(Ze).s)), At = /* @__PURE__ */ H(() => n(p) && n(f) === n(we).index);
                ld(it, {
                  get shot() {
                    return n(Ze);
                  },
                  get box() {
                    return n(we);
                  },
                  get kept() {
                    return n(o)[n(Ze).s];
                  },
                  get best() {
                    return n(ct);
                  },
                  get focused() {
                    return n(At);
                  },
                  onopen: () => {
                    b(f, n(we).index, !0), b(g, !0);
                  },
                  onflip: () => ae([[n(Ze), !n(o)[n(Ze).s]]]),
                  onmenu: (yt) => {
                    yt.preventDefault(), b(f, n(we).index, !0), b(k, { x: yt.clientX, y: yt.clientY, shot: n(Ze) });
                  }
                });
              }
            };
            V(lt, (it) => {
              n(we).twin ? it(Je) : it(wt, -1);
            });
          }
          y(Ie, ze);
        }), j(() => Ne = jt(Me, "", Ne, {
          top: `${n(P).top ?? ""}px`,
          height: `${n(P).height ?? ""}px`
        })), y(xe, Me);
      }, Ae = (xe) => {
        var Me = Pd();
        let Ne;
        var Ge = d(Me), $e = v(Ge), Ie = d($e);
        j(
          (we, ze) => {
            Ne = jt(Me, "", Ne, { top: `${n(P).top ?? ""}px` }), R(Ge, `${we ?? ""} `), R(Ie, ze);
          },
          [
            () => ks(n(P).day),
            () => D(n(P).indices)
          ]
        ), y(xe, Me);
      };
      V(be, (xe) => {
        n(P).tiles ? xe(me) : xe(Ae, -1);
      });
    }
    y(U, te);
  });
  var fe = v(Se, 2);
  {
    var ye = (U) => {
      var P = Cd(), te = d(P);
      j(() => R(te, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(U, P);
    };
    V(fe, (U) => {
      n(l) && !n(u).length && U(ye);
    });
  }
  var Pe = v(de, 2), Ce = d(Pe);
  {
    var Ye = (U) => {
      var P = Od(), te = d(P);
      j(() => R(te, n(i) || r())), y(U, P);
    };
    V(Ce, (U) => {
      (n(i) || r()) && U(Ye);
    });
  }
  var Ke = v(Ce, 2), Ee = d(Ke), Oe = v(d(Ee)), je = d(Oe), He = v(Oe, 4);
  let Ve;
  var Qe = d(He), et = v(Ee, 2), tt = v(et, 2), We = v(tt, 2), at = v(We, 2), pt = d(at);
  on(Ke, (U) => ln?.(U));
  var st = v(Pe, 2);
  {
    var Lt = (U) => {
      {
        let P = /* @__PURE__ */ H(() => ue(n(k).shot));
        Gl(U, {
          get x() {
            return n(k).x;
          },
          get y() {
            return n(k).y;
          },
          get items() {
            return n(P);
          },
          onclose: () => b(k, null)
        });
      }
    };
    V(st, (U) => {
      n(k) && U(Lt);
    });
  }
  var kt = v(st, 2);
  {
    var Wt = (U) => {
      {
        let P = /* @__PURE__ */ H(() => n(O).has(n(u)[n(f)].s)), te = /* @__PURE__ */ H(() => n(A).get(n(u)[n(f)].g).length);
        kd(U, {
          get members() {
            return n(u);
          },
          get index() {
            return n(f);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(P);
          },
          get groupSize() {
            return n(te);
          },
          ongo: (be) => ve(n(f) + be),
          onflip: () => ae([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => ne(n(u)[n(f)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    V(kt, (U) => {
      n(g) && n(u)[n(f)] && U(Wt);
    });
  }
  var ot = v(kt, 2);
  {
    var Nt = (U) => {
      {
        let P = /* @__PURE__ */ H(() => n(q) ? `Add ${n(q)}?` : "Finish without adding any?"), te = /* @__PURE__ */ H(() => n(q) ? "Add to library" : "Finish");
        rs(U, {
          get title() {
            return n(P);
          },
          get yes() {
            return n(te);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await B, t.onadd();
          },
          children: (be, me) => {
            var Ae = Ld(), xe = d(Ae);
            {
              var Me = (we) => {
                var ze = In();
                j((lt) => R(ze, `${lt ?? ""} will be copied into the library.`), [() => Gt(n(oe).bytes)]), y(we, ze);
              };
              V(xe, (we) => {
                n(q) && we(Me);
              });
            }
            var Ne = v(xe, 2);
            {
              var Ge = (we) => {
                var ze = In();
                j((lt) => R(ze, `The ${lt ?? ""} discarded will be remembered as turned down.`), [() => Ue(n(oe).discarding)]), y(we, ze);
              };
              V(Ne, (we) => {
                n(oe).discarding && we(Ge);
              });
            }
            var $e = v(Ne, 2), Ie = d($e);
            j(() => R(Ie, t.batch.source)), y(be, Ae);
          },
          $$slots: { default: !0 }
        });
      }
    }, St = (U) => {
      rs(U, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (P, te) => {
          var be = Nd();
          y(P, be);
        },
        $$slots: { default: !0 }
      });
    }, ht = (U) => {
      rs(U, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (P, te) => {
          var be = zd();
          rt(
            be,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([me, Ae]) => me,
            (me, Ae) => {
              var xe = /* @__PURE__ */ H(() => zr(Ae, 2));
              let Me = () => n(xe)[0], Ne = () => n(xe)[1];
              var Ge = jd(), $e = Fe(Ge);
              rt($e, 20, () => Me().split(" "), (ze) => ze, (ze, lt) => {
                var Je = Id(), wt = d(Je);
                j(() => R(wt, lt)), y(ze, Je);
              });
              var Ie = v($e, 2), we = d(Ie);
              j(() => R(we, Ne())), y(me, Ge);
            }
          ), y(P, be);
        },
        $$slots: { default: !0 }
      });
    };
    V(ot, (U) => {
      n(h) === "add" ? U(Nt) : n(h) === "cancel" ? U(St, 1) : n(h) === "keys" && U(ht, 2);
    });
  }
  j(
    (U, P) => {
      ke = jt(de, "", ke, { "padding-top": `${n(E) + 30}px` }), ge = jt(Se, "", ge, { height: `${n(z).height ?? ""}px` }), R(je, U), Ve = Re(He, 1, "svelte-1bn1j5r", null, Ve, { some: n(oe).discarding }), R(Qe, P), et.disabled = !n(m).length, at.disabled = !n(l), R(pt, n(q) ? `Add ${n(q)}` : "Finish");
    },
    [
      () => Ue(n(oe).keeping),
      () => Ue(n(oe).discarding)
    ]
  ), yu("y", () => n(w), (U) => b(w, U, !0)), Ul("innerHeight", (U) => b(C, U, !0)), va(Se, "clientWidth", (U) => b(_, U)), ee("click", et, X), ee("click", tt, () => b(h, "keys")), ee("click", We, () => b(h, "cancel")), ee("click", at, () => b(h, "add")), y(e, he), vt();
}
mt(["click"]);
var qd = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Bd = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Hd = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Ud = /* @__PURE__ */ M(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Kd(e, t) {
  ft(t, !0);
  let r = ce(t, "error", 3, ""), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(dt([])), o = /* @__PURE__ */ re(!1), l = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re("");
  async function c() {
    b(s, (await vn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  un(() => {
    c();
    const O = setInterval(c, 4e3);
    return () => clearInterval(O);
  });
  async function u() {
    b(o, !0), b(i, "");
    try {
      b(a, (await vn.pick()).path ?? n(a), !0);
    } catch (O) {
      b(i, O.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function f(O) {
    b(l, !0), await t.onscan(O), b(l, !1);
  }
  var p = Ud(), g = v(d(p), 4);
  rt(
    g,
    17,
    () => n(s),
    (O) => O.path,
    (O, z) => {
      var G = qd(), oe = v(d(G), 2), q = d(oe), L = v(q), J = d(L), N = v(oe, 2), B = d(N);
      j(
        (Y) => {
          G.disabled = n(l), R(q, `${(n(z).label || "Card") ?? ""} `), R(J, n(z).path), R(B, `${Y ?? ""} on it`);
        },
        [() => Gt(n(z).used)]
      ), ee("click", G, () => f(n(z).path)), y(O, G);
    },
    (O) => {
      var z = Bd();
      y(O, z);
    }
  );
  var h = v(g, 2), m = d(h);
  gc(m);
  var k = v(m, 2), _ = d(k), w = v(k, 2), C = d(w), E = v(h, 2);
  {
    var A = (O) => {
      var z = Hd(), G = d(z);
      j(() => R(G, n(i) || r())), y(O, z);
    };
    V(E, (O) => {
      (n(i) || r()) && O(A);
    });
  }
  j(
    (O) => {
      k.disabled = n(o), R(_, n(o) ? "Choosing…" : "Browse…"), w.disabled = O, R(C, n(l) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(l)]
  ), qt("submit", h, (O) => {
    O.preventDefault(), f(n(a));
  }), Hl(m, () => n(a), (O) => b(a, O)), ee("click", k, u), y(e, p), vt();
}
mt(["click"]);
var Wd = /* @__PURE__ */ M('<p class="source mono svelte-1p70u5a"> </p>'), Yd = /* @__PURE__ */ M("<p>Cancelling…</p>"), Gd = /* @__PURE__ */ M('<span class="figures svelte-1p70u5a"> </span>'), Xd = /* @__PURE__ */ M('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), Vd = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), Jd = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zd = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Qd = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), $d = /* @__PURE__ */ M('<button class="svelte-1p70u5a">Cancel this import</button>'), ef = /* @__PURE__ */ M('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), tf = /* @__PURE__ */ M('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), nf = /* @__PURE__ */ M('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function rf(e, t) {
  ft(t, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ H(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ H(() => t.batch?.progress ?? null), i = /* @__PURE__ */ H(() => n(o).indexOf(n(l)?.step)), c = /* @__PURE__ */ H(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (A) => n(c) ? Gt(A) : Ue(A), f = /* @__PURE__ */ H(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null);
  var p = nf(), g = d(p), h = d(g), m = d(h), k = v(h, 2);
  {
    var _ = (A) => {
      var O = Wd(), z = d(O);
      j(() => R(z, t.batch.source)), y(A, O);
    };
    V(k, (A) => {
      t.batch && A(_);
    });
  }
  var w = v(g, 2);
  {
    var C = (A) => {
      var O = Yd();
      y(A, O);
    }, E = (A) => {
      var O = tf(), z = Fe(O);
      rt(z, 22, () => n(o), (N) => N, (N, B, Y) => {
        var ae = Vd(), X = Fe(ae);
        let le;
        var ne = d(X), ue = d(ne), ve = v(ne, 2), W = d(ve), D = v(ve, 2);
        {
          var Z = (K) => {
            var de = Gd(), ke = d(de);
            j((Se, ge) => R(ke, `${Se ?? ""} of ${ge ?? ""}`), [
              () => u(n(l).done),
              () => u(n(l).total)
            ]), y(K, de);
          };
          V(D, (K) => {
            n(Y) === n(i) && n(l).total && K(Z);
          });
        }
        var se = v(X, 2);
        {
          var he = (K) => {
            var de = Xd(), ke = Fe(de);
            let Se;
            var ge = d(ke);
            let fe;
            var ye = v(ke, 2), Pe = d(ye);
            j(
              (Ce) => {
                Se = Re(ke, 1, "track svelte-1p70u5a", null, Se, { unknown: n(f) === null }), fe = jt(ge, "", fe, { width: `${(n(f) ?? 0.3) * 100}%` }), R(Pe, `${Ce ?? ""} `);
              },
              [() => Mu(n(l).left)]
            ), y(K, de);
          };
          V(se, (K) => {
            n(Y) === n(i) && t.running && K(he);
          });
        }
        j(() => {
          le = Re(X, 1, "svelte-1p70u5a", null, le, { done: n(Y) < n(i), now: n(Y) === n(i) }), R(ue, n(Y) < n(i) ? "✓" : ""), R(W, r[B]);
        }), y(N, ae);
      });
      var G = v(z, 2);
      {
        var oe = (N) => {
          var B = Zd(), Y = d(B), ae = d(Y), X = d(ae), le = v(ae), ne = d(le), ue = v(Y, 2);
          rt(ue, 17, () => a, ([ve, W]) => ve, (ve, W) => {
            var D = /* @__PURE__ */ H(() => zr(n(W), 2));
            let Z = () => n(D)[0], se = () => n(D)[1];
            var he = Mn(), K = Fe(he);
            {
              var de = (ke) => {
                var Se = Jd(), ge = d(Se), fe = d(ge), ye = v(ge), Pe = d(ye);
                j(
                  (Ce) => {
                    Re(Se, 1, fu(Z()), "svelte-1p70u5a"), R(fe, Ce), R(Pe, se());
                  },
                  [() => Ue(t.batch.counts[Z()] ?? 0)]
                ), y(ke, Se);
              };
              V(K, (ke) => {
                (t.batch.counts[Z()] || Z() === "new") && ke(de);
              });
            }
            y(ve, he);
          }), j(
            (ve, W) => {
              R(X, ve), R(ne, `found, ${W ?? ""}`);
            },
            [
              () => Ue(t.batch.files),
              () => Gt(t.batch.bytes)
            ]
          ), y(N, B);
        };
        V(G, (N) => {
          t.batch && !n(s) && t.batch.files && N(oe);
        });
      }
      var q = v(G, 2);
      {
        var L = (N) => {
          var B = Qd(), Y = v(d(B), 2);
          ee("click", Y, function(...ae) {
            t.onstop?.apply(this, ae);
          }), y(N, B);
        }, J = (N) => {
          var B = ef(), Y = Fe(B), ae = d(Y), X = v(Y, 2), le = d(X), ne = v(le, 2);
          {
            var ue = (ve) => {
              var W = $d();
              ee("click", W, function(...D) {
                t.oncancel?.apply(this, D);
              }), y(ve, W);
            };
            V(ne, (ve) => {
              n(s) || ve(ue);
            });
          }
          j(() => R(ae, t.error || "This was interrupted. Everything done so far is kept.")), ee("click", le, function(...ve) {
            t.oncontinue?.apply(this, ve);
          }), y(N, B);
        };
        V(q, (N) => {
          t.running ? N(L) : N(J, -1);
        });
      }
      y(A, O);
    };
    V(w, (A) => {
      t.running === "drop" ? A(C) : A(E, -1);
    });
  }
  j(() => R(m, n(s) ? "Adding your photos" : "Looking for new photos")), y(e, p), vt();
}
mt(["click"]);
var af = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), sf = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), of = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function lf(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ re(dt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ H(() => n(r)?.batch ?? null), i = /* @__PURE__ */ H(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await vn.status(), !0), b(a, "");
    } catch (k) {
      b(a, k.message, !0);
    }
  }
  async function u(k) {
    try {
      await k(), await c();
    } catch (_) {
      await c(), b(a, _.message, !0);
    }
  }
  un(() => {
    document.title = "Add photos";
    let k = 0;
    const _ = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), k = setTimeout(_, n(r)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(k);
  });
  function f() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = Mn(), g = Fe(p);
  {
    var h = (k) => {
      {
        let _ = /* @__PURE__ */ H(() => n(r).error || n(a));
        Dd(k, {
          get batch() {
            return n(l);
          },
          onadd: () => u(vn.add),
          oncancel: () => u(vn.drop),
          get error() {
            return n(_);
          }
        });
      }
    }, m = (k) => {
      var _ = of(), w = Fe(_);
      ri(w, {});
      var C = v(w, 2), E = d(C);
      {
        var A = (q) => {
          var L = af(), J = d(L);
          j(() => R(J, n(a) || "Loading…")), y(q, L);
        }, O = (q) => {
          var L = sf();
          y(q, L);
        }, z = (q) => {
          {
            let L = /* @__PURE__ */ H(() => n(a) || n(r).error);
            Kd(q, {
              onscan: (J) => u(() => vn.scan(J)),
              get error() {
                return n(L);
              }
            });
          }
        }, G = (q) => {
          Nu(q, {
            get batch() {
              return n(l);
            },
            onread: f
          });
        }, oe = (q) => {
          {
            let L = /* @__PURE__ */ H(() => n(i) === "start" ? null : n(l)), J = /* @__PURE__ */ H(() => n(a) || n(r).error);
            rf(q, {
              get batch() {
                return n(L);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(J);
              },
              onstop: () => u(vn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? vn.add() : vn.scan()),
              oncancel: () => u(vn.drop)
            });
          }
        };
        V(E, (q) => {
          n(r) === null ? q(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? q(z, 2) : n(i) === "done" && !n(r).running ? q(G, 3) : q(oe, -1) : q(O, 1);
        });
      }
      y(k, _);
    };
    V(g, (k) => {
      n(i) === "review" && !n(r).running ? k(h) : k(m, -1);
    });
  }
  y(e, p), vt();
}
const Gr = "G:\\photos", Oo = [
  {
    id: 0,
    name: "no_image_content",
    title: "No image content",
    blurb: "Every exclude rule in the set, and what each one takes. Shown so that nothing is invisible — it starts as the nine categorical prefilter rules and grows as you work.",
    sheet: !1,
    rule: !1,
    heading: ["rule", "decision"],
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Container directories",
    blurb: "The biggest single win. node_modules, .git, site-packages, .venv, .cache, AppData, vendor, browser profiles — `home-chris arch backup` is 1,077,495 files and is the target.",
    heading: ["directory name", "directories"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Re-cost against current rules (~2-3 s)",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every extension still kept, with count and bytes. .gif, .webp and .bmp resolve in one click each.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Dimensions",
    blurb: "The filter that actually kills the 54,899 .png. Nearly all UI and web assets die at a long edge of 512 or less.",
    heading: ["long edge", ""],
    // Bands are cumulative because that is what one `long_edge <= N` rule
    // means: picking <=512 takes <=256 and <=64 with it. Saying so on the row
    // is cheaper than a range predicate nobody asked for.
    note: "Bands are cumulative: <=512 includes <=256 and <=64.",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact-dimension clusters",
    blurb: "Screenshots pile up hard at your screen and phone resolutions. This is what separates 'these 4,000 are all 1920x1080' in one action.",
    heading: ["width x height", ""],
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "EXIF camera presence",
    blurb: "A sort, not a filter. Messaging apps strip EXIF, so the absence of a camera tag is not evidence of anything — use it to order the remainder for review, folder by folder.",
    rule: !1,
    heading: ["camera tag", ""],
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "The eight trees, then the second level. Accept lumix\\DCIM and usb f\\DCIM (189 GB, pure camera) wholesale; scrutinise the backup trees.",
    heading: ["folder", ""],
    drill: !0,
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Gr}\\${t}\\${e.key}` : `${Gr}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "The remainder, as a plain contact sheet. Nothing reaches the vault without having been seen at thumbnail scale at least once.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Directory tree",
    blurb: "What is left of the folder structure, expanded one level at a time. A folder only appears while it still holds something, so excluding one removes it from the tree — which is what makes this readable as a shrinking list of places still to decide. Biggest first, not alphabetical.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function ai(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Gr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Us(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function cf(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function uf(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function si(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && uf(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var df = /* @__PURE__ */ M('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), ff = /* @__PURE__ */ M('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), vf = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7">…</div>'), hf = /* @__PURE__ */ M('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), pf = /* @__PURE__ */ M('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), gf = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7"> </div>'), _f = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function bf(e, t) {
  ft(t, !0);
  let r = ce(t, "counts", 3, null), a = ce(t, "files", 3, null), s = ce(t, "filesAt", 3, null), o = ce(t, "stale", 3, !1), l = ce(t, "candidate", 3, null), i = ce(t, "busy", 3, !1);
  const c = /* @__PURE__ */ H(() => r() && l() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var u = _f(), f = d(u);
  let p;
  var g = v(d(f), 2);
  {
    var h = (q) => {
      var L = ff(), J = Fe(L), N = d(J), B = d(N), Y = v(N, 2), ae = d(Y), X = v(Y, 4), le = d(X), ne = v(X, 2), ue = d(ne), ve = v(J, 2);
      {
        var W = (D) => {
          var Z = df(), se = v(d(Z), 2), he = d(se), K = v(se, 2), de = d(K), ke = v(K, 4), Se = d(ke), ge = v(ke, 2), fe = d(ge), ye = v(ge, 2), Pe = d(ye);
          j(
            (Ce, Ye, Ke, Ee, Oe) => {
              R(he, `kept ${Ce ?? ""}`), R(de, Ye), R(Se, `excluded ${Ke ?? ""}`), R(fe, Ee), R(Pe, `${n(c) >= 0 ? "+" : ""}${Oe ?? ""} excluded`);
            },
            [
              () => Ue(r().candidate_kept_paths),
              () => Gt(r().candidate_kept_bytes),
              () => Ue(r().candidate_excluded_paths),
              () => Gt(r().candidate_excluded_bytes),
              () => Ue(n(c))
            ]
          ), y(D, Z);
        };
        V(ve, (D) => {
          l() && D(W);
        });
      }
      j(
        (D, Z, se, he) => {
          R(B, `kept ${D ?? ""}`), R(ae, Z), R(le, `excluded ${se ?? ""}`), R(ue, he);
        },
        [
          () => Ue(r().kept_paths),
          () => Gt(r().kept_bytes),
          () => Ue(r().excluded_paths),
          () => Gt(r().excluded_bytes)
        ]
      ), y(q, L);
    }, m = (q) => {
      var L = vf();
      y(q, L);
    };
    V(g, (q) => {
      r() ? q(h) : q(m, -1);
    });
  }
  var k = v(f, 2);
  let _;
  var w = d(k), C = v(d(w), 3), E = d(C), A = v(C, 2);
  {
    var O = (q) => {
      var L = hf();
      y(q, L);
    };
    V(A, (q) => {
      o() && a() && a() !== "loading" && q(O);
    });
  }
  var z = v(w, 2);
  {
    var G = (q) => {
      var L = pf(), J = Fe(L);
      let N;
      var B = d(J), Y = d(B), ae = v(B, 2), X = d(ae), le = v(ae, 4), ne = d(le), ue = v(le, 2), ve = d(ue), W = v(J, 2), D = d(W);
      j(
        (Z, se, he, K) => {
          N = Re(J, 1, "line svelte-1vgp6n7", null, N, { outdated: o() }), R(Y, `kept ${Z ?? ""}`), R(X, se), R(ne, `excluded ${he ?? ""}`), R(ve, K), R(D, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ue(a().kept_files),
          () => Gt(a().kept_bytes),
          () => Ue(a().excluded_files),
          () => Gt(a().excluded_bytes)
        ]
      ), y(q, L);
    }, oe = (q) => {
      var L = gf(), J = d(L);
      j(() => R(J, a() === "loading" ? "counting…" : "not counted yet")), y(q, L);
    };
    V(z, (q) => {
      a() && a() !== "loading" ? q(G) : q(oe, -1);
    });
  }
  j(() => {
    p = Re(f, 1, "block svelte-1vgp6n7", null, p, { busy: i() }), _ = Re(k, 1, "block svelte-1vgp6n7", null, _, { busy: a() === "loading" }), C.disabled = a() === "loading", R(E, a() === "loading" ? "counting…" : "recount");
  }), ee("click", C, function(...q) {
    t.onfiles?.apply(this, q);
  }), y(e, u), vt();
}
mt(["click"]);
let Lo = "";
var mf = /* @__PURE__ */ M('<span class="badge"> </span>'), wf = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), yf = /* @__PURE__ */ M('<button class="link">Clear</button>'), xf = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), kf = /* @__PURE__ */ M('<span class="n"> </span>'), Sf = /* @__PURE__ */ M('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Ef = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), Tf = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Mf = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Af(e, t) {
  ft(t, !0);
  let r = ce(t, "dimensions", 19, () => []), a = ce(t, "filters", 19, () => ({})), s = ce(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, i = (O) => {
    const [z, G] = [
      l[r()[O - 1]?.name],
      l[r()[O].name]
    ];
    return z !== void 0 && G !== void 0 && z !== G;
  };
  let c = /* @__PURE__ */ re(dt(Lo)), u = /* @__PURE__ */ re("");
  const f = (O) => a()[O] ?? [], p = /* @__PURE__ */ H(() => r().find((O) => O.name === n(c)) ?? r().find((O) => f(O.name).length > 0) ?? r().find((O) => O.options.length > 3) ?? // a list worth a look
  r()[0]), g = /* @__PURE__ */ H(() => n(u).trim().toLowerCase().split(/\s+/)), h = /* @__PURE__ */ H(() => (n(p)?.options ?? []).filter((O) => n(g).every((z) => O.label.toLowerCase().includes(z))));
  function m(O) {
    b(c, Lo = O, !0), b(u, "");
  }
  function k(O) {
    O.key !== "Escape" || !n(u) || (O.preventDefault(), O.stopPropagation(), b(u, ""));
  }
  function _(O) {
    const z = f(n(p).name);
    s()(n(p).name, z.includes(O) ? z.filter((G) => G !== O) : [...z, O]);
  }
  var w = Mf(), C = d(w);
  rt(C, 23, r, (O) => O.name, (O, z, G, oe) => {
    const q = /* @__PURE__ */ H(() => f(n(z).name).length);
    var L = wf();
    let J;
    var N = d(L), B = d(N), Y = v(N, 2);
    {
      var ae = (X) => {
        var le = mf(), ne = d(le);
        j(() => R(ne, n(q))), y(X, le);
      };
      V(Y, (X) => {
        n(q) && X(ae);
      });
    }
    j(
      (X) => {
        J = Re(L, 1, "item kind svelte-19tg5h7", null, J, X), _e(L, "aria-selected", n(z) === n(p)), _e(L, "data-current", n(z) === n(p)), R(B, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(p),
          starts: i(n(G))
        })
      ]
    ), ee("click", L, () => m(n(z).name)), y(O, L);
  });
  var E = v(C, 2);
  {
    var A = (O) => {
      var z = Tf(), G = d(z), oe = d(G), q = d(oe), L = v(oe, 2);
      {
        var J = (X) => {
          var le = yf();
          ee("click", le, () => s()(n(p).name, [])), y(X, le);
        }, N = /* @__PURE__ */ H(() => f(n(p).name).length);
        V(L, (X) => {
          n(N) && X(J);
        });
      }
      var B = v(G, 2);
      {
        var Y = (X) => {
          var le = xf();
          j(() => _e(le, "aria-label", `Search ${n(p).title ?? ""}`)), ee("keydown", le, k), Hl(le, () => n(u), (ne) => b(u, ne)), y(X, le);
        };
        V(B, (X) => {
          n(p).options.length > o && X(Y);
        });
      }
      var ae = v(B, 2);
      rt(
        ae,
        21,
        () => n(h),
        (X) => X.value,
        (X, le) => {
          const ne = /* @__PURE__ */ H(() => f(n(p).name).includes(n(le).value));
          var ue = Sf();
          let ve;
          var W = v(d(ue), 2), D = d(W), Z = v(W, 2);
          {
            var se = (he) => {
              var K = kf(), de = d(K);
              j((ke) => R(de, ke), [() => Ue(n(le).count)]), y(he, K);
            };
            V(Z, (he) => {
              n(le).count !== null && he(se);
            });
          }
          j(() => {
            ve = Re(ue, 1, "item", null, ve, { on: n(ne) }), _e(ue, "aria-checked", n(ne)), _e(ue, "title", n(le).label), R(D, n(le).label);
          }), ee("click", ue, () => _(n(le).value)), y(X, ue);
        },
        (X) => {
          var le = Ef(), ne = d(le);
          j((ue) => R(ne, ue), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(X, le);
        }
      ), j(() => {
        _e(z, "aria-label", n(p).title), R(q, n(p).title);
      }), y(O, z);
    };
    V(E, (O) => {
      n(p) && O(A);
    });
  }
  y(e, w), vt();
}
mt(["click", "keydown"]);
var Rf = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ea(e, t) {
  ft(t, !0);
  let r = ce(t, "left", 3, 0), a = /* @__PURE__ */ re(null);
  un(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Rf();
  let o;
  var l = d(s);
  Ds(l, () => t.children), Fn(s, (i) => b(a, i), () => n(a)), on(s, (i) => ln?.(i)), j(() => {
    _e(s, "aria-label", t.label), o = jt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...i) {
    Yl?.apply(this, i);
  }), Yr(1, s, () => za, () => ({ duration: 180 })), Yr(2, s, () => za, () => ({ duration: 110 })), y(e, s), vt();
}
mt(["keydown"]);
const oi = "photos.stack", Ks = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], as = { on: !0, look: Ks[0].value, level: null };
function Pf(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...as };
  }
  return t === null || typeof t != "object" ? { ...as } : {
    on: t.on !== !1,
    look: Ks.some((r) => r.value === t.look) ? t.look : as.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Cf() {
  return Pf(localStorage.getItem(oi));
}
function No({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(oi, JSON.stringify(a)), a;
}
function Of(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Io(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Lf = /* @__PURE__ */ M('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Nf = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), If = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), jf = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), zf = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Ff = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Df = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function qf(e, t) {
  ft(t, !0);
  let r = ce(t, "offered", 3, null), a = ce(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ce(t, "none", 3, !1), o = ce(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ H(() => r()?.levels ?? []), i = /* @__PURE__ */ H(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ re(null);
  function u(E) {
    const A = { ...t.stacking, ...E };
    a().photos > 0 ? b(c, A, !0) : o()(A);
  }
  function f(E) {
    E !== n(i) && u({ level: E === r().default ? null : E });
  }
  var p = Df(), g = d(p), h = v(d(g), 2);
  let m;
  var k = v(g, 2);
  {
    var _ = (E) => {
      var A = zf(), O = Fe(A), z = v(d(O), 2);
      rt(z, 21, () => Ks, (J) => J.value, (J, N) => {
        var B = Lf();
        let Y;
        var ae = d(B), X = v(ae);
        j(() => {
          Y = Re(B, 1, "look svelte-qfl0n1", null, Y, { on: t.stacking.look === n(N).value }), _e(B, "aria-checked", t.stacking.look === n(N).value), Re(ae, 1, `mini ${n(N).value ?? ""}`, "svelte-qfl0n1"), R(X, ` ${n(N).label ?? ""}`);
        }), ee("click", B, () => o()({ ...t.stacking, look: n(N).value })), y(J, B);
      });
      var G = v(O, 2);
      {
        var oe = (J) => {
          var N = If(), B = v(d(N), 2);
          rt(B, 21, () => n(l), (Y) => Y.value, (Y, ae) => {
            var X = Nf();
            let le;
            var ne = d(X);
            j(() => {
              le = Re(X, 1, "segment svelte-qfl0n1", null, le, { on: n(ae).value === n(i) }), _e(X, "aria-checked", n(ae).value === n(i)), R(ne, n(ae).label);
            }), ee("click", X, () => f(n(ae).value)), y(Y, X);
          }), y(J, N);
        };
        V(G, (J) => {
          n(l).length && J(oe);
        });
      }
      var q = v(G, 2);
      {
        var L = (J) => {
          var N = jf();
          y(J, N);
        };
        V(q, (J) => {
          s() && J(L);
        });
      }
      y(E, A);
    };
    V(k, (E) => {
      t.stacking.on && E(_);
    });
  }
  var w = v(k, 2);
  {
    var C = (E) => {
      var A = Ff(), O = d(A), z = d(O), G = v(O, 2), oe = d(G), q = v(oe, 2);
      j(
        (L) => R(z, `This clears your selection of ${L ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Ue(a().photos)]
      ), ee("click", oe, () => b(c, null)), ee("click", q, () => {
        const L = n(c);
        b(c, null), o()(L);
      }), y(E, A);
    };
    V(w, (E) => {
      n(c) && E(C);
    });
  }
  j(() => {
    _e(g, "aria-checked", t.stacking.on), m = Re(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), ee("click", g, () => u({ on: !t.stacking.on })), y(e, p), vt();
}
mt(["click"]);
var Bf = /* @__PURE__ */ M('<span class="badge"> </span>'), Hf = /* @__PURE__ */ M("Filters<!>", 1), Uf = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Kf = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wf = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Yf = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Gf = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Xf = /* @__PURE__ */ M("<div><!> <!></div>"), Vf = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Jf = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Zf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Qf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), $f = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), ev = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), tv = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), nv = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), rv = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), av = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function sv(e, t) {
  ft(t, !0);
  const r = (P, te = kn, be) => {
    let me = /* @__PURE__ */ Cs(() => Oi(be?.(), !1));
    var Ae = Uf();
    let xe;
    var Me = d(Ae);
    {
      var Ne = (Ie) => {
        var we = In();
        j(() => R(we, n(ue))), y(Ie, we);
      }, Ge = (Ie) => {
        var we = Hf(), ze = v(Fe(we));
        {
          var lt = (Je) => {
            var wt = Bf(), it = d(wt);
            j(() => R(it, n(ve))), y(Je, wt);
          };
          V(ze, (Je) => {
            n(ve) && Je(lt);
          });
        }
        y(Ie, we);
      }, $e = (Ie) => {
        var we = In();
        j(() => R(we, l().on ? "Stacks" : "Stacks off")), y(Ie, we);
      };
      V(Me, (Ie) => {
        te() === "sort" ? Ie(Ne) : te() === "filters" ? Ie(Ge, 1) : Ie($e, -1);
      });
    }
    j(() => {
      xe = Re(Ae, 1, "menu svelte-zne36e", null, xe, { open: n(L) === te(), on: n(me) }), _e(Ae, "aria-expanded", n(L) === te());
    }), ee("click", Ae, (Ie) => ke(te(), Ie)), y(P, Ae);
  };
  let a = ce(t, "facets", 3, null), s = ce(t, "filters", 19, () => ({})), o = ce(t, "sort", 3, "newest"), l = ce(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ce(t, "total", 3, null), c = ce(t, "tiles", 3, null), u = ce(t, "stacked", 3, null), f = ce(t, "loading", 3, !1), p = ce(t, "day", 3, null), g = ce(t, "selecting", 3, !1), h = ce(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ce(t, "onfilter", 3, () => {
  }), k = ce(t, "onsort", 3, () => {
  }), _ = ce(t, "onstack", 3, () => {
  }), w = ce(t, "onclear", 3, () => {
  }), C = ce(t, "onday", 3, () => {
  }), E = ce(t, "onleaveday", 3, () => {
  }), A = ce(t, "onselecting", 3, () => {
  }), O = ce(t, "oncopy", 3, () => {
  }), z = ce(t, "ondeselect", 3, () => {
  }), G = ce(t, "onstackthese", 3, null), oe = ce(t, "fixing", 3, !1), q = ce(t, "ontriage", 3, () => {
  }), L = /* @__PURE__ */ re(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), J = /* @__PURE__ */ re(null), N = /* @__PURE__ */ re(0), B = /* @__PURE__ */ re(null);
  const Y = /* @__PURE__ */ H(() => c() ?? i()), ae = /* @__PURE__ */ H(() => l().on ? u() ?? 0 : 0), X = ({ options: P }) => P.length > 1 || P.length === 1 && P[0].count < a().total, le = /* @__PURE__ */ H(() => (a()?.dimensions ?? []).filter((P) => X(P) || s()[P.name]?.length)), ne = /* @__PURE__ */ H(() => a()?.sorts ?? []), ue = /* @__PURE__ */ H(() => n(ne).find((P) => P.value === o())?.label ?? o()), ve = /* @__PURE__ */ H(() => Object.values(s()).reduce((P, te) => P + te.length, 0)), W = /* @__PURE__ */ H(() => n(le).flatMap((P) => (s()[P.name] ?? []).map((te) => ({
    dimension: P.name,
    value: te,
    title: P.title,
    label: P.options.find((be) => be.value === te)?.label ?? String(te)
  }))));
  function D(P) {
    m()(P.dimension, s()[P.dimension].filter((te) => te !== P.value));
  }
  let Z = /* @__PURE__ */ re(!1);
  const se = /* @__PURE__ */ H(() => n(L) === "filters" ? n(Z) : n(W).length > 0), he = { sort: 216, filters: 540, stacks: 304, more: 176 }, K = /* @__PURE__ */ H(() => Math.min(he[n(L)] ?? 0, n(N))), de = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(B)?.offsetLeft ?? 0) - 12, n(N) - n(K))));
  function ke(P, te) {
    b(B, te.currentTarget, !0), b(Z, n(W).length > 0), b(L, n(L) === P ? "" : P, !0);
  }
  function Se() {
    b(L, ""), n(B)?.focus({ preventScroll: !0 });
  }
  function ge(P) {
    P.key === "Escape" && n(L) && Se();
  }
  function fe(P) {
    n(L) && !P.target.closest(".popover, [aria-haspopup]") && b(L, "");
  }
  function ye(P) {
    n(L) && !P.target.closest(".popover, [aria-haspopup]") && b(L, "");
  }
  Ct(() => {
    p()?.day, b(L, "");
  }), un(() => {
    const P = new ResizeObserver(([te]) => {
      const be = Math.round(te.borderBoxSize?.[0]?.blockSize ?? te.contentRect.height);
      document.documentElement.style.setProperty("--header-h", be + "px");
    });
    return P.observe(n(J)), () => {
      P.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Pe = av();
  qt("keydown", Vt, ge), qt("pointerdown", Vt, fe), qt("focusin", Vt, ye);
  var Ce = Fe(Pe), Ye = d(Ce), Ke = d(Ye);
  let Ee;
  var Oe = d(Ke), je = d(Oe), He = v(Oe, 2), Ve = d(He), Qe = v(He, 2);
  {
    var et = (P) => {
      var te = Kf(), be = v(Fe(te), 2), me = d(be), Ae = v(be, 2), xe = d(Ae);
      j(
        (Me) => {
          R(me, Me), R(xe, n(ae) === 1 ? "stack" : "stacks");
        },
        [() => Ue(n(ae))]
      ), y(P, te);
    };
    V(Qe, (P) => {
      n(ae) && P(et);
    });
  }
  on(Ke, (P) => ln?.(P));
  var tt = v(Ye, 2), We = d(tt);
  let at;
  var pt = d(We);
  {
    var st = (P) => {
      var te = Wf(), be = Fe(te), me = d(be), Ae = v(be, 2), xe = d(Ae), Me = v(xe, 2), Ne = d(Me), Ge = v(Me, 2), $e = v(Ae, 2), Ie = d($e);
      r(Ie, () => "stacks", () => !l().on);
      var we = v(Ie, 2);
      As(we, {}), j(
        (ze, lt, Je) => {
          _e(xe, "title", ze), xe.disabled = !p().previous, R(Ne, lt), _e(Ge, "title", Je), Ge.disabled = !p().next;
        },
        [
          () => p().previous ? Dr(p().previous) : "No earlier photos",
          () => Dr(p().day),
          () => p().next ? Dr(p().next) : "No later photos"
        ]
      ), ee("click", me, () => E()()), ee("click", xe, () => C()(p().previous)), ee("click", Ge, () => C()(p().next)), y(P, te);
    }, Lt = (P) => {
      var te = Vf(), be = Fe(te), me = d(be);
      r(me, () => "sort");
      var Ae = v(me, 2);
      r(Ae, () => "filters", () => n(ve) > 0);
      var xe = v(Ae, 2);
      r(xe, () => "stacks", () => !l().on);
      var Me = v(xe, 2);
      let Ne;
      var Ge = v(Me, 2);
      {
        var $e = (Je) => {
          var wt = Xf();
          let it;
          var Ze = d(wt);
          rt(Ze, 17, () => n(W), (yt) => yt.dimension + " " + yt.value, (yt, xt) => {
            var Et = Yf(), T = d(Et), F = d(T);
            j(() => {
              _e(Et, "title", `${n(xt).title ?? ""}: ${n(xt).label ?? ""}`), _e(Et, "aria-label", `Remove ${n(xt).title ?? ""}: ${n(xt).label ?? ""}`), R(F, n(xt).label);
            }), ee("click", Et, () => D(n(xt))), y(yt, Et);
          });
          var ct = v(Ze, 2);
          {
            var At = (yt) => {
              var xt = Gf();
              ee("click", xt, () => w()()), y(yt, xt);
            };
            V(ct, (yt) => {
              n(W).length > 1 && yt(At);
            });
          }
          j(() => it = Re(wt, 1, "chips svelte-zne36e", null, it, { waiting: !n(se) })), y(Je, wt);
        };
        V(Ge, (Je) => {
          (n(W).length || n(se)) && Je($e);
        });
      }
      var Ie = v(be, 2), we = d(Ie);
      As(we, {});
      var ze = v(we, 2);
      let lt;
      j(() => {
        Ne = Re(Me, 1, "menu svelte-zne36e", null, Ne, { on: g() }), _e(Me, "aria-checked", g()), lt = Re(ze, 1, "menu round svelte-zne36e", null, lt, { open: n(L) === "more" }), _e(ze, "aria-expanded", n(L) === "more");
      }), ee("click", Me, () => A()(!g())), ee("click", ze, (Je) => ke("more", Je)), y(P, te);
    };
    V(pt, (P) => {
      p() ? P(st) : P(Lt, -1);
    });
  }
  on(We, (P) => ln?.(P));
  var kt = v(We, 2);
  {
    var Wt = (P) => {
      Ea(P, {
        label: "Sort",
        get left() {
          return n(de);
        },
        get width() {
          return n(K);
        },
        children: (te, be) => {
          var me = Zf();
          rt(me, 23, () => n(ne), (Ae) => Ae.value, (Ae, xe, Me) => {
            var Ne = Jf();
            let Ge;
            var $e = d(Ne), Ie = d($e);
            j(() => {
              Ge = Re(Ne, 1, "item svelte-zne36e", null, Ge, {
                pair: n(Me) > 0 && n(Me) % 2 === 0,
                on: n(xe).value === o()
              }), _e(Ne, "aria-checked", n(xe).value === o()), _e(Ne, "data-current", n(xe).value === o()), R(Ie, n(xe).label);
            }), ee("click", Ne, () => {
              k()(n(xe).value), Se();
            }), y(Ae, Ne);
          }), y(te, me);
        },
        $$slots: { default: !0 }
      });
    }, ot = (P) => {
      Ea(P, {
        label: "Filters",
        get left() {
          return n(de);
        },
        get width() {
          return n(K);
        },
        children: (te, be) => {
          Af(te, {
            get dimensions() {
              return n(le);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Nt = (P) => {
      Ea(P, {
        label: "Stacks",
        get left() {
          return n(de);
        },
        get width() {
          return n(K);
        },
        children: (te, be) => {
          {
            let me = /* @__PURE__ */ H(() => a()?.stacking), Ae = /* @__PURE__ */ H(() => !f() && i() !== null && i() === c());
            qf(te, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(me);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(Ae);
              },
              get onstack() {
                return _();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, St = (P) => {
      Ea(P, {
        label: "More",
        get left() {
          return n(de);
        },
        get width() {
          return n(K);
        },
        children: (te, be) => {
          var me = Qf(), Ae = d(me), xe = v(Ae, 2);
          ee("click", Ae, () => location.assign("/add")), ee("click", xe, () => q()()), y(te, me);
        },
        $$slots: { default: !0 }
      });
    };
    V(kt, (P) => {
      n(L) === "sort" ? P(Wt) : n(L) === "filters" ? P(ot, 1) : n(L) === "stacks" ? P(Nt, 2) : n(L) === "more" && P(St, 3);
    });
  }
  Fn(Ce, (P) => b(J, P), () => n(J));
  var ht = v(Ce, 2);
  {
    var U = (P) => {
      var te = rv(), be = d(te);
      {
        var me = (xe) => {
          var Me = tv(), Ne = Fe(Me), Ge = d(Ne), $e = d(Ge), Ie = v(Ge, 2), we = d(Ie), ze = v(Ie, 2);
          {
            var lt = (ct) => {
              var At = $f(), yt = v(Fe(At), 2), xt = d(yt), Et = v(yt, 2), T = d(Et);
              j(
                (F) => {
                  R(xt, F), R(T, h().stacks === 1 ? "stack" : "stacks");
                },
                [() => Ue(h().stacks)]
              ), y(ct, At);
            };
            V(ze, (ct) => {
              h().stacks && ct(lt);
            });
          }
          var Je = v(Ne, 2);
          {
            var wt = (ct) => {
              var At = ev();
              j(() => At.disabled = oe()), ee("click", At, () => G()()), y(ct, At);
            };
            V(Je, (ct) => {
              G() && ct(wt);
            });
          }
          var it = v(Je, 2), Ze = v(it, 2);
          j(
            (ct) => {
              R($e, ct), R(we, h().photos === 1 ? "photo" : "photos");
            },
            [() => Ue(h().photos)]
          ), ee("click", it, () => O()()), ee("click", Ze, () => z()()), y(xe, Me);
        }, Ae = (xe) => {
          var Me = nv(), Ne = v(Fe(Me), 2);
          ee("click", Ne, () => A()(!1)), y(xe, Me);
        };
        V(be, (xe) => {
          h().photos ? xe(me) : xe(Ae, -1);
        });
      }
      on(te, (xe) => ln?.(xe)), y(P, te);
    };
    V(ht, (P) => {
      g() && !p() && P(U);
    });
  }
  j(
    (P) => {
      Ee = Re(Ke, 1, "glass lifts tally svelte-zne36e", null, Ee, { paired: l().on, loading: f() }), _e(Ke, "aria-busy", f()), R(je, P), R(Ve, n(Y) === 1 ? "photo" : "photos"), at = Re(We, 1, "glass lifts bar svelte-zne36e", null, at, { chipped: n(se) });
    },
    [() => n(Y) === null ? "…" : Ue(n(Y))]
  ), va(tt, "clientWidth", (P) => b(N, P)), y(e, Pe), vt();
}
mt(["click"]);
const ov = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], jo = "That photo is no longer in the library.", zo = "The file for that photo is not where it should be.", lv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": jo,
  "/api/reveal 404": jo,
  "/api/reveal 403": zo,
  "/api/reveal 409": zo
};
function iv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = ov.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: lv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function cv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function uv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = cv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, f] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, f /= e.clientHeight;
  var p = dv(e), g = e.clientWidth / r.width / p, h = e.clientHeight / r.height / p, m = t.left + t.width * u, k = t.top + t.height * f, _ = r.left + r.width * u, w = r.top + r.height * f, C = (m - _) * g, E = (k - w) * h, A = t.width / r.width, O = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(C * C + E * E)) : o,
    easing: l,
    css: (z, G) => {
      var oe = G * C, q = G * E, L = z + G * A, J = z + G * O;
      return `transform: ${c} translate(${oe}px, ${q}px) scale(${L}, ${J});`;
    }
  };
}
function dv(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function fv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function vv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function hv(e) {
  return { action: "remove", photos: [e.s] };
}
function pv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function gv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const pn = 4, ua = 220, _v = 340, Ws = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, bv = 3;
function li(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ws[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ha(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function mv(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, f = 1 / 0;
    for (; i < e.length && (c += ha(e[i]), u += ha(e[i]) * li(o, e[i]), i++, f = (r - pn * (i - l - 1) + u) / c, !(f <= ua)); )
      ;
    if (f > ua && !a) break;
    s(l, i, Math.round(f > _v ? ua : f)), l = i;
  }
  return l;
}
function Ys(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    const i = li(a, t[l]), c = Math.round(ha(t[l]) * (e.height - i)), u = l === e.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + pn;
  }
  return s;
}
function wv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function yv(e, t, r, a) {
  const { steps: s, lean: o } = Ws[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const f = 1 - 2 * i * l / r, p = (g) => ({ y: -g - a * (1 - f) / 2, s: f });
    return { rest: p(i), open: p(i + bv * (u + 1) / t) };
  });
}
function ss(e, t, r, a, s) {
  const o = dr(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Ys(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function dr(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const xv = 25;
function Fo(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ha(o) * r;
    s + pn + l > t && (a.push([]), s = -pn), a.at(-1).push(l), s += pn + l;
  }
  return a;
}
function Do(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(ha)));
  const o = (f) => {
    const p = Fo(e, t, f).length;
    return p * f + pn * (p - 1) <= r;
  };
  o(s) && (a = s);
  for (let f = 0; f < xv && a < s; f++) {
    const p = (a + s) / 2;
    o(p) ? a = p : s = p;
  }
  const l = Fo(e, t, a), i = (f) => f.reduce((p, g) => p + g, 0) + pn * (f.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - pn * (l.length - 1)) / 2;
  return l.flatMap((f, p) => {
    let g = c;
    return f.map((h) => {
      const m = {
        x: Math.round(g),
        y: Math.round(u + p * (a + pn)),
        w: Math.round(h),
        h: Math.round(a)
      };
      return g += h + pn, m;
    });
  });
}
function qo(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function kv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const os = (e) => {
  var t = Sv();
  y(e, t);
};
var Sv = /* @__PURE__ */ Ha('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Ev = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Tv = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Mv = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Av = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Rv = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Pv = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Cv = /* @__PURE__ */ M("<div><!> <!></div>"), Ov = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Lv = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Nv = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Iv = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), jv = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), zv = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Fv(e, t) {
  ft(t, !0);
  const r = (S, I = kn) => {
    var Q = Ev(), ie = Fe(Q), Te = v(ie, 2);
    let De;
    j(
      (bt) => {
        _e(ie, "src", `/t/${I().s ?? ""}.webp`), _e(Te, "src", `/d/${I().s ?? ""}.webp`), _e(Te, "decoding", n(ne) >= 0 ? "sync" : "async"), De = Re(Te, 1, "svelte-5g1i2z", null, De, bt);
      },
      [() => ({ loaded: n(B).has(I().id) })]
    ), qt("load", Te, () => b(B, new Set(n(B)).add(I().id), !0)), y(S, Q);
  };
  let a = ce(t, "frames", 19, () => []), s = ce(t, "cover", 3, null), o = ce(t, "origin", 3, null), l = ce(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ce(t, "caption", 3, async () => null), c = ce(t, "onsameday", 3, null), u = ce(t, "name", 3, null), f = ce(t, "onfix", 3, () => {
  }), p = ce(t, "fixing", 3, !1), g = ce(t, "still", 3, !1), h = ce(t, "back", 3, !1), m = ce(t, "forward", 3, !1), k = ce(t, "onstep", 3, () => {
  }), _ = ce(t, "onreveal", 3, () => {
  }), w = ce(t, "onclose", 3, () => {
  }), C = /* @__PURE__ */ re(dt(document.documentElement.clientWidth)), E = /* @__PURE__ */ re(dt(document.documentElement.clientHeight));
  const A = 84, O = 44, z = /* @__PURE__ */ H(() => n(C) < 640), G = /* @__PURE__ */ H(() => n(z) ? 64 : 28), oe = /* @__PURE__ */ H(() => n(z) ? 12 : 72), q = /* @__PURE__ */ H(() => a().length > 1), L = /* @__PURE__ */ H(() => n(q) ? `${a().length} photos in this stack` : "One photo"), J = /* @__PURE__ */ H(() => a().findIndex((S) => S.id === s()));
  let N = /* @__PURE__ */ re(null), B = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Set()));
  const Y = /* @__PURE__ */ H(() => Math.max(0, n(C) - n(oe) * 2)), ae = /* @__PURE__ */ H(() => Math.max(0, n(E) - n(G) - A)), X = /* @__PURE__ */ H(() => Do(a(), n(Y), n(ae)));
  let le = /* @__PURE__ */ re(null);
  const ne = /* @__PURE__ */ H(() => kv(a(), n(le))), ue = /* @__PURE__ */ H(() => n(X).map((S, I) => I === n(ne) ? Do([a()[I]], n(Y), n(ae))[0] : S)), ve = /* @__PURE__ */ H(() => n(ne) >= 0 ? `${n(ne) + 1} of ${a().length}` : `${a().length} photos`), W = /* @__PURE__ */ H(() => a()[n(ne) >= 0 ? n(ne) : Math.max(0, n(J))]);
  function D(S, I, Q) {
    const ie = S.id === s() || Q === n(ne) ? o() : l().get(S.id);
    return ie ? qo(
      {
        x: ie.left - n(oe),
        y: ie.top - n(se) - n(G),
        w: ie.width,
        h: ie.height
      },
      I
    ) : null;
  }
  let Z = window.scrollY, se = /* @__PURE__ */ re(0);
  Ct(() => {
    o(), Z = window.scrollY;
  });
  let he = /* @__PURE__ */ re(null);
  const K = /* @__PURE__ */ H(() => n(W)?.id);
  Ct(() => {
    const S = n(K);
    let I = !0;
    const Q = setTimeout(
      async () => {
        const ie = await i()(S);
        I && b(he, ie, !0);
      },
      90
    );
    return () => {
      I = !1, clearTimeout(Q);
    };
  });
  const de = 220, ke = 110, Se = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ge = /* @__PURE__ */ re(null), fe = null, ye = 0;
  const Pe = (S) => n(N)?.querySelectorAll(".frame")[S];
  function Ce() {
    fe?.cancel(), fe = null, b(ge, null);
  }
  async function Ye(S, I) {
    const Q = n(N).querySelector(".frames").getBoundingClientRect(), ie = Pe(S).getBoundingClientRect();
    if (Ce(), b(le, I, !0), Se() || (b(ge, a()[S].id, !0), await Kr(), !n(
      N
      // closed meanwhile
    ))) return;
    const Te = {
      x: ie.left - Q.left,
      y: ie.top - Q.top,
      w: ie.width,
      h: ie.height
    }, De = Pe(S)?.animate({ transform: [qo(Te, n(ue)[S]) ?? "none", "none"] }, {
      duration: de,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!De) return Ce();
    fe = De, De.onfinish = () => fe === De && Ce();
  }
  let Ke = !1;
  function Ee(S, I) {
    n(We) || (Ke = I, Ye(S, { id: a()[S].id, at: S }), n(N).focus({ preventScroll: !0 }));
  }
  async function Oe() {
    const S = n(ne);
    await Ye(S, null), Ke && n(N) && Pe(S)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function je(S) {
    const I = n(ne) + S;
    I < 0 || I >= a().length || (Ce(), b(le, { id: a()[I].id, at: I }, !0));
  }
  Ct(() => {
    n(ne), a().length < 2 && b(le, null), Kr().then(() => {
      document.activeElement === document.body && n(N)?.focus({ preventScroll: !0 });
    });
  });
  const He = 1600;
  let Ve = /* @__PURE__ */ re(!1), Qe = 0;
  function et() {
    b(Ve, !1), clearTimeout(Qe), Qe = setTimeout(() => b(Ve, !0), He);
  }
  const tt = 220;
  let We = /* @__PURE__ */ re(!1), at = 0;
  function pt() {
    n(We) || (Ce(), b(se, window.scrollY - Z), b(We, !0), at = setTimeout(w(), tt));
  }
  function st(S, I = !1) {
    if (n(We)) return;
    if (n(ne) < 0) {
      k()(S, I);
      return;
    }
    const Q = performance.now();
    I && Q - ye < ke || (ye = Q, je(S));
  }
  function Lt(S) {
    const I = [...n(N).querySelectorAll("button:not(:disabled)")].filter((Te) => Te.checkVisibility({ visibilityProperty: !0 })), Q = I.indexOf(document.activeElement), ie = Q >= 0 || document.activeElement === n(N);
    (S.shiftKey ? Q > 0 : ie && Q < I.length - 1) || (S.preventDefault(), I.at(S.shiftKey ? -1 : 0)?.focus());
  }
  function kt(S) {
    if (!(S.altKey || S.ctrlKey || S.metaKey)) {
      if (S.key === "Tab") {
        Lt(S);
        return;
      }
      if (S.key === "Escape") {
        n(ne) >= 0 && !n(We) ? Oe() : pt();
        return;
      }
      if ((S.key === "Enter" || S.key === " ") && S.target === n(N)) {
        if (S.preventDefault(), S.repeat || !n(q)) return;
        n(ne) >= 0 ? Oe() : Ee(Math.max(0, n(J)), !1);
        return;
      }
      S.key !== "ArrowLeft" && S.key !== "ArrowRight" || (S.preventDefault(), st(S.key === "ArrowLeft" ? -1 : 1, S.repeat));
    }
  }
  function Wt(S) {
    S.button !== 0 || !n(N).contains(S.target) || S.target.closest(".frame, .lane, .actions") || pt();
  }
  un(() => (n(N)?.focus(), et(), () => {
    fe?.cancel(), clearTimeout(Qe), clearTimeout(at);
  }));
  var ot = zv();
  qt("keydown", Vt, kt), qt("pointerdown", Vt, Wt), qt("pointermove", Vt, et);
  let Nt;
  jt(ot, "", {}, { "--leave": "220ms" });
  var St = d(ot);
  let ht, U;
  rt(St, 31, a, (S) => S.id, (S, I, Q) => {
    var ie = Cv();
    let Te, De;
    var bt = d(ie);
    {
      var It = (Bt) => {
        var Le = Tv(), gt = d(Le);
        r(gt, () => n(I)), j(() => _e(Le, "aria-label", n(Q) === n(ne) ? "Back to the whole stack" : `Enlarge photo ${n(Q) + 1} of ${a().length}${n(Q) === n(J) ? ", the cover" : ""}`)), ee("click", Le, (Rn) => n(Q) === n(ne) ? Oe() : Ee(n(Q), Rn.detail === 0)), y(Bt, Le);
      }, wn = (Bt) => {
        var Le = Mv(), gt = d(Le);
        r(gt, () => n(I)), y(Bt, Le);
      };
      V(bt, (Bt) => {
        n(q) ? Bt(It) : Bt(wn, -1);
      });
    }
    var lr = v(bt, 2);
    {
      var ir = (Bt) => {
        var Le = Pv();
        let gt;
        var Rn = d(Le);
        {
          var Vn = (Jn) => {
            var Zn = Av(), Zr = d(Zn);
            os(Zr), y(Jn, Zn);
          }, wa = (Jn) => {
            var Zn = Rv(), Zr = d(Zn);
            os(Zr), ee("click", Zn, () => f()("cover", n(I))), y(Jn, Zn);
          };
          V(Rn, (Jn) => {
            n(Q) === n(J) ? Jn(Vn) : Jn(wa, -1);
          });
        }
        var Jr = v(Rn, 2);
        j(() => gt = Re(Le, 1, "tools svelte-5g1i2z", null, gt, {
          small: n(ue)[n(Q)].w < 264,
          tiny: n(ue)[n(Q)].w < 130
        })), ee("click", Jr, () => f()("remove", n(I))), y(Bt, Le);
      };
      V(lr, (Bt) => {
        n(q) && u() && Bt(ir);
      });
    }
    j(
      (Bt, Le) => {
        Te = Re(ie, 1, "frame svelte-5g1i2z", null, Te, Bt), De = jt(ie, "", De, Le);
      },
      [
        () => ({
          cover: n(Q) === n(J),
          large: n(Q) === n(ne),
          top: n(I).id === n(ge),
          flies: n(Q) === n(J) || l().has(n(I).id) || n(We) && n(Q) === n(ne)
        }),
        () => ({
          left: `${n(ue)[n(Q)].x ?? ""}px`,
          top: `${n(ue)[n(Q)].y ?? ""}px`,
          width: `${n(ue)[n(Q)].w ?? ""}px`,
          height: `${n(ue)[n(Q)].h ?? ""}px`,
          "--flight": D(n(I), n(ue)[n(Q)], n(Q))
        })
      ]
    ), uu(ie, () => uv, () => ({ duration: n(ne) >= 0 || Se() ? 0 : 220 })), y(S, ie);
  });
  var P = v(St, 2);
  let te;
  var be = d(P);
  {
    var me = (S) => {
      var I = Ov(), Q = d(I);
      j(() => R(Q, n(ve))), y(S, I);
    };
    V(be, (S) => {
      n(q) && S(me);
    });
  }
  var Ae = v(be, 2), xe = d(Ae), Me = v(Ae, 2);
  {
    var Ne = (S) => {
      var I = Lv(), Q = Fe(I);
      let ie;
      var Te = d(Q);
      os(Te);
      var De = v(Te, 1, !0), bt = v(Q, 2), It = d(bt);
      j(() => {
        ie = Re(Q, 1, "crown svelte-5g1i2z", null, ie, { on: n(ne) === n(J) }), _e(Q, "aria-disabled", n(ne) === n(J)), R(De, n(ne) === n(J) ? "Cover" : "Make cover"), R(It, n(z) ? "Take out" : "Take out of stack");
      }), ee("click", Q, () => n(ne) !== n(J) && f()("cover", n(W))), ee("click", bt, () => f()("remove", n(W))), y(S, I);
    }, Ge = (S) => {
      var I = Nv(), Q = v(d(I)), ie = d(Q);
      j(
        (Te) => {
          I.disabled = !n(he)?.day, R(ie, Te);
        },
        [() => n(he)?.day ? Ue(n(he).count) : ""]
      ), ee("click", I, () => c()(s())), y(S, I);
    };
    V(Me, (S) => {
      n(ne) >= 0 && u() ? S(Ne) : c() && S(Ge, 1);
    });
  }
  var $e = v(Me, 2);
  {
    var Ie = (S) => {
      var I = Iv();
      j(() => _e(I, "title", n(q) && n(ne) < 0 ? "Show the cover in its folder" : null)), ee("click", I, () => _()(n(W))), y(S, I);
    };
    V($e, (S) => {
      n(z) && n(ne) >= 0 || S(Ie);
    });
  }
  var we = v($e, 2);
  {
    var ze = (S) => {
      var I = jv(), Q = d(I);
      j(() => R(Q, n(q) ? "Reset stack" : "Put back in stack")), ee("click", I, () => f()("reset")), y(S, I);
    }, lt = /* @__PURE__ */ H(() => n(ne) < 0 && u() && (n(q) || gv(u())));
    V(we, (S) => {
      n(lt) && S(ze);
    });
  }
  on(P, (S) => ln?.(S));
  var Je = v(P, 2);
  let wt, it;
  var Ze = d(Je);
  on(Ze, (S) => ln?.(S));
  var ct = v(Je, 2);
  let At, yt;
  var xt = d(ct);
  on(xt, (S) => ln?.(S));
  var Et = v(ct, 2);
  let T;
  var F = d(Et);
  on(F, (S) => ln?.(S)), Fn(ot, (S) => b(N, S), () => n(N)), j(
    (S) => {
      Nt = Re(ot, 1, "glass pane svelte-5g1i2z", null, Nt, {
        resting: n(Ve),
        leaving: n(We),
        still: g(),
        fixing: p()
      }), _e(ot, "aria-label", n(L)), ht = Re(St, 1, "frames svelte-5g1i2z", null, ht, { one: n(ne) >= 0, moving: n(ge) !== null }), U = jt(St, "", U, { inset: `${n(G) ?? ""}px ${n(oe) ?? ""}px 84px` }), te = Re(P, 1, "glass actions svelte-5g1i2z", null, te, { narrow: n(z) }), R(xe, S), wt = Re(Je, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(z) }), it = jt(Je, "", it, {
        width: "44px",
        left: `${(n(z) ? n(oe) : (n(oe) - O) / 2) ?? ""}px`
      }), _e(Ze, "title", `${n(ne) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), _e(Ze, "aria-label", n(ne) >= 0 ? "Previous in this stack" : "Previous"), Ze.disabled = n(ne) >= 0 ? n(ne) === 0 : !h(), At = Re(ct, 1, "lane svelte-5g1i2z", null, At, { narrow: n(z) }), yt = jt(ct, "", yt, {
        width: "44px",
        right: `${(n(z) ? n(oe) : (n(oe) - O) / 2) ?? ""}px`
      }), _e(xt, "title", `${n(ne) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), _e(xt, "aria-label", n(ne) >= 0 ? "Next in this stack" : "Next"), xt.disabled = n(ne) >= 0 ? n(ne) === a().length - 1 : !m(), T = jt(Et, "", T, {
        width: "44px",
        right: `${(n(z) ? n(oe) : (n(oe) - O) / 2) ?? ""}px`
      }), _e(F, "title", n(ne) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(he)?.day ? Dr(n(he).day, n(z) ? "short" : "long") : ""
    ]
  ), ee("click", Ze, () => st(-1)), ee("click", xt, () => st(1)), ee("click", F, pt), va(ot, "clientWidth", (S) => b(C, S)), va(ot, "clientHeight", (S) => b(E, S)), y(e, ot), vt();
}
mt(["click"]);
var Dv = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), qv = /* @__PURE__ */ M(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Bv = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Hv = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Uv = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Kv(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re(!1), s = /* @__PURE__ */ re(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Mt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Uv(), i = d(l), c = d(i), u = v(i, 2);
  {
    var f = (h) => {
      var m = Dv(), k = d(m);
      j(() => R(k, n(s))), y(h, m);
    }, p = (h) => {
      var m = Mn(), k = Fe(m);
      {
        var _ = (C) => {
          var E = qv(), A = v(d(E), 2);
          j(
            (O) => R(A, ` above are formats the header
        reader cannot measure (${O ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), y(C, E);
        }, w = (C) => {
          var E = Bv(), A = d(E), O = d(A), z = v(A, 2), G = d(z);
          j(
            (oe) => {
              R(O, oe), R(G, n(r).command);
            },
            [() => Ue(n(r).worklist)]
          ), y(C, E);
        };
        V(k, (C) => {
          n(r).worklist === 0 ? C(_) : C(w, -1);
        });
      }
      y(h, m);
    }, g = (h) => {
      var m = Hv(), k = d(m);
      j(() => R(k, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), y(h, m);
    };
    V(u, (h) => {
      n(s) ? h(f) : n(r) ? h(p, 1) : h(g, -1);
    });
  }
  j(() => {
    i.disabled = n(a), R(c, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), ee("click", i, o), y(e, l), vt();
}
mt(["click"]);
var Wv = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), Yv = /* @__PURE__ */ M('<pre class="svelte-1xjbga"> </pre>'), Gv = /* @__PURE__ */ M('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Xv = /* @__PURE__ */ M(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Vv = /* @__PURE__ */ M('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Jv = /* @__PURE__ */ M('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Zv = /* @__PURE__ */ M(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Qv = /* @__PURE__ */ M('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), $v = /* @__PURE__ */ M(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function eh(e, t) {
  ft(t, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(!1), o = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(null);
  const i = /* @__PURE__ */ H(() => n(a)?.state === "running"), c = /* @__PURE__ */ H(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function u() {
    try {
      const E = await Mt.rebuildStatus();
      b(a, E, !0), b(o, null), E.state === "done" && E.started_at !== n(l) && (b(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      b(o, String(E), !0);
    }
  }
  un(() => {
    u();
  }), Ct(() => {
    if (!n(i)) return;
    const E = setInterval(u, 700);
    return () => clearInterval(E);
  });
  async function f() {
    b(s, !0), b(o, null);
    try {
      b(a, await Mt.rebuild(), !0);
    } catch (E) {
      b(o, String(E), !0);
    }
  }
  function p(E) {
    E.key === "Escape" && b(s, !1);
  }
  var g = $v();
  qt("keydown", Vt, p);
  var h = Fe(g), m = d(h), k = d(m), _ = v(m, 2), w = v(h, 2);
  {
    var C = (E) => {
      var A = Qv(), O = Fe(A), z = v(O, 2), G = d(z), oe = v(d(G), 4), q = d(oe), L = v(oe, 2), J = v(G, 2);
      {
        var N = (ve) => {
          var W = Wv(), D = d(W);
          j(() => R(D, n(o))), y(ve, W);
        };
        V(J, (ve) => {
          n(o) && ve(N);
        });
      }
      var B = v(J, 2);
      rt(B, 17, () => n(a)?.steps ?? [], Ln, (ve, W) => {
        var D = Gv();
        let Z;
        var se = d(D), he = d(se), K = d(he);
        {
          var de = (Ee) => {
            var Oe = In("✓");
            y(Ee, Oe);
          }, ke = (Ee) => {
            var Oe = In("✕");
            y(Ee, Oe);
          }, Se = (Ee) => {
            var Oe = In("·");
            y(Ee, Oe);
          }, ge = (Ee) => {
            var Oe = In(" ");
            y(Ee, Oe);
          };
          V(K, (Ee) => {
            n(W).state === "done" ? Ee(de) : n(W).state === "failed" ? Ee(ke, 1) : n(W).state === "running" ? Ee(Se, 2) : Ee(ge, -1);
          });
        }
        var fe = v(he, 2), ye = d(fe), Pe = v(fe, 4), Ce = d(Pe), Ye = v(se, 2);
        {
          var Ke = (Ee) => {
            var Oe = Yv(), je = d(Oe);
            j((He) => R(je, He), [() => n(W).log.join(`
`)]), y(Ee, Oe);
          };
          V(Ye, (Ee) => {
            n(W).log.length && Ee(Ke);
          });
        }
        j(() => {
          Z = Re(D, 1, "step svelte-1xjbga", null, Z, {
            on: n(W).state === "running",
            bad: n(W).state === "failed"
          }), R(ye, r[n(W).name] ?? n(W).name), R(Ce, n(W).seconds === null ? "" : n(W).seconds + "s");
        }), y(ve, D);
      });
      var Y = v(B, 2);
      {
        var ae = (ve) => {
          var W = Xv(), D = Fe(W), Z = d(D);
          j(() => R(Z, n(a).error)), y(ve, W);
        }, X = (ve) => {
          var W = Vv();
          y(ve, W);
        }, le = (ve) => {
          var W = Jv();
          y(ve, W);
        };
        V(Y, (ve) => {
          n(a)?.state === "failed" ? ve(ae) : n(a)?.state === "done" ? ve(X, 1) : n(i) && ve(le, 2);
        });
      }
      var ne = v(Y, 2);
      {
        var ue = (ve) => {
          var W = Zv(), D = v(d(W), 6), Z = d(D);
          j(() => R(Z, `python -m photolib.restore_state ${n(c) ?? ""}`)), y(ve, W);
        };
        V(ne, (ve) => {
          n(c) && ve(ue);
        });
      }
      j(() => R(q, `${n(a)?.seconds ?? 0 ?? ""}s`)), ee("click", O, () => b(s, !1)), ee("click", L, () => b(s, !1)), y(E, A);
    };
    V(w, (E) => {
      n(s) && E(C);
    });
  }
  j(() => {
    m.disabled = n(i), R(k, n(i) ? "applying…" : "Apply to grid"), _.disabled = !n(a) || n(a).state === "idle";
  }), ee("click", m, f), ee("click", _, () => b(s, !0)), y(e, g), vt();
}
mt(["click"]);
var th = /* @__PURE__ */ M('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Bo = /* @__PURE__ */ M("<option> </option>"), nh = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), rh = /* @__PURE__ */ M('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), ah = /* @__PURE__ */ M('<div class="none muted svelte-bqi9ky"> </div>'), sh = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><!></div>');
function oh(e, t) {
  ft(t, !0);
  let r = ce(t, "candidate", 3, null), a = ce(t, "saving", 3, !1);
  const s = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], o = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, l = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ H(() => r() ? o[r().column] ?? ["="] : ["="]), c = /* @__PURE__ */ H(() => !!r() && r().op !== "is null");
  function u(k, _) {
    const w = { ...r(), [k]: _ };
    if (k === "column") {
      const C = o[_] ?? ["="];
      C.includes(w.op) || (w.op = C[0]), w.value = l.has(_) ? 0 : "";
    }
    k === "op" && _ === "is null" && (w.value = null), k === "value" && l.has(w.column) && (w.value = Number(_) || 0), t.onedit(w);
  }
  var f = sh(), p = d(f);
  {
    var g = (k) => {
      var _ = th(), w = d(_), C = d(w), E = v(w, 2), A = d(E);
      j(() => {
        R(C, `${t.screen.title ?? ""} does not save a rule.`), R(A, t.screen.blurb);
      }), y(k, _);
    }, h = (k) => {
      var _ = rh(), w = Fe(_), C = d(w);
      rt(C, 21, () => s, Ln, (W, D) => {
        var Z = Bo(), se = d(Z), he = {};
        j(() => {
          R(se, n(D)), he !== (he = n(D)) && (Z.value = (Z.__value = n(D)) ?? "");
        }), y(W, Z);
      });
      var E;
      Sa(C);
      var A = v(C, 2);
      rt(A, 21, () => n(i), Ln, (W, D) => {
        var Z = Bo(), se = d(Z), he = {};
        j(() => {
          R(se, n(D)), he !== (he = n(D)) && (Z.value = (Z.__value = n(D)) ?? "");
        }), y(W, Z);
      });
      var O;
      Sa(A);
      var z = v(A, 2);
      {
        var G = (W) => {
          var D = nh();
          j(() => Cr(D, r().value ?? "")), ee("input", D, (Z) => u("value", Z.currentTarget.value)), y(W, D);
        };
        V(z, (W) => {
          n(c) && W(G);
        });
      }
      var oe = v(z, 2), q = d(oe);
      q.value = q.__value = "exclude";
      var L = v(q);
      L.value = L.__value = "include";
      var J;
      Sa(oe);
      var N = v(oe, 2), B = d(N);
      B.value = B.__value = "end";
      var Y = v(B);
      Y.value = Y.__value = "0";
      var ae;
      Sa(N);
      var X = v(N, 2), le = d(X), ne = v(X, 2), ue = v(w, 2), ve = d(ue);
      j(
        (W, D) => {
          E !== (E = r().column) && (C.value = (C.__value = r().column) ?? "", oa(C, r().column)), O !== (O = r().op) && (A.value = (A.__value = r().op) ?? "", oa(A, r().op)), J !== (J = r().decision ?? "exclude") && (oe.value = (oe.__value = r().decision ?? "exclude") ?? "", oa(oe, r().decision ?? "exclude")), ae !== (ae = W) && (N.value = (N.__value = W) ?? "", oa(N, W)), X.disabled = a(), R(le, a() ? "saving…" : "Confirm"), R(ve, `${D ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => cf(r())
        ]
      ), ee("change", C, (W) => u("column", W.currentTarget.value)), ee("change", A, (W) => u("op", W.currentTarget.value)), ee("change", oe, (W) => u("decision", W.currentTarget.value)), ee("change", N, (W) => u("at", W.currentTarget.value)), ee("click", X, function(...W) {
        t.onconfirm?.apply(this, W);
      }), ee("click", ne, function(...W) {
        t.onclear?.apply(this, W);
      }), y(k, _);
    }, m = (k) => {
      var _ = ah(), w = d(_);
      j(() => R(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), y(k, _);
    };
    V(p, (k) => {
      t.screen.rule === !1 ? k(g) : r() ? k(h, 1) : k(m, -1);
    });
  }
  y(e, f), vt();
}
mt(["change", "input", "click"]);
var lh = /* @__PURE__ */ M('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), ih = /* @__PURE__ */ M('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ch = /* @__PURE__ */ M('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), uh = /* @__PURE__ */ M('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function dh(e, t) {
  ft(t, !0);
  let r = ce(t, "rules", 19, () => []), a = ce(t, "unmatched", 3, null), s = ce(t, "busy", 3, !1);
  var o = uh(), l = d(o), i = v(d(l)), c = d(i), u = v(l, 2);
  {
    var f = (m) => {
      var k = lh();
      y(m, k);
    };
    V(u, (m) => {
      r().length === 0 && m(f);
    });
  }
  var p = v(u, 2);
  rt(p, 19, r, (m) => m.id, (m, k, _) => {
    var w = ih();
    let C;
    var E = d(w), A = d(E), O = d(A), z = v(A, 2), G = d(z), oe = v(z, 2), q = d(oe), L = v(E, 2), J = d(L), N = d(J), B = v(J, 2), Y = d(B), ae = v(B, 4), X = v(ae, 2), le = v(X, 2);
    j(
      (ne, ue) => {
        C = Re(w, 1, "rule svelte-aof9c2", null, C, { exclude: n(k).decision === "exclude" }), R(O, n(_)), R(G, n(k).predicate), R(q, n(k).decision), R(N, `${ne ?? ""} paths`), R(Y, ue), ae.disabled = s() || n(_) === 0, X.disabled = s() || n(_) === r().length - 1, le.disabled = s();
      },
      [
        () => Ue(n(k).paths),
        () => Gt(n(k).bytes)
      ]
    ), ee("click", ae, () => t.onmove(n(k), n(_) - 1)), ee("click", X, () => t.onmove(n(k), n(_) + 1)), ee("click", le, () => t.ondelete(n(k))), y(m, w);
  });
  var g = v(p, 2);
  {
    var h = (m) => {
      var k = ch(), _ = v(d(k), 2), w = d(_), C = d(w), E = v(w, 2), A = d(E);
      j(
        (O, z) => {
          R(C, `${O ?? ""} paths`), R(A, z);
        },
        [
          () => Ue(a().paths),
          () => Gt(a().bytes)
        ]
      ), y(m, k);
    };
    V(g, (m) => {
      a() && m(h);
    });
  }
  j(() => R(c, `${r().length ?? ""} rules · top-down, first match wins`)), y(e, o), vt();
}
mt(["click"]);
function Gs(e) {
  return e.k ?? e.s;
}
function na(e) {
  const t = e.m ?? [e];
  return {
    key: Gs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function fh(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || vh(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function vh(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Ho(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Uo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function hh(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function ph(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ii(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ii(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function gh(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return ph(e) + `
` + r;
}
const Ir = 256, Ko = Ir * Ir / 2, Pr = 256, _h = 128, bh = 64, Wo = 2, mh = 2, wh = 5e3, yh = 8, xh = 16, kh = 4, Sh = 5, Yo = 1, ls = 11, Eh = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
uniform vec2 size;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = (box.xy + corner * box.zw) / size;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  at = vec3((corner - 0.5) * look.xy + 0.5, look.z);
  spot = (corner - 0.5) * box.zw;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, Th = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
out vec4 ink;
void main() {
  highp vec2 q = abs(spot) - extent + radius;
  float edge = length(max(q, 0.0)) - radius;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  ink = vec4(c * cover, cover);
}`;
function Mh(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Ah(e, t, r, a, s) {
  const o = s ? r - t * (1 + Yo) : t * Yo;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Rh(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Eh], [e.FRAGMENT_SHADER, Th]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Ph(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Rh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), g = [];
  let h = 0, m = !1, k = !1;
  a.useProgram(o);
  const _ = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const D of [0, 1, 2])
    a.enableVertexAttribArray(D), a.vertexAttribDivisor(D, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let C = 0, E = !1, A = 0, O = 0;
  function z() {
    for (; !k && !m && !E && C < Wo && C + w.length < Wo + mh; ) {
      const D = [];
      for (let Z; D.length < bh && (Z = t.next()) !== null; )
        f.add(Z), D.push(Z);
      if (!D.length) break;
      oe(D);
    }
    k || C || w.length || (p.size && !m && !O && A < yh && (O = setTimeout(G, wh * 2 ** Math.min(A++, 4))), t.idle());
  }
  function G() {
    clearTimeout(O), O = 0, E = !1, p.size && (ue = !0);
    for (const D of p) f.delete(D);
    p.clear(), z();
  }
  async function oe(D) {
    C++;
    try {
      const Z = await fetch("/g?s=" + D.join("."));
      if (!Z.ok) throw new Error(String(Z.status));
      const se = new Uint8Array(await Z.arrayBuffer()), he = D.filter((K, de) => se[de] === 1);
      he.length && (w.push({ hashes: he, data: se.subarray(D.length) }), A = 0), D.forEach((K, de) => se[de] === 1 || p.add(K));
    } catch {
      for (const Z of D) p.add(Z);
      E = !0;
    }
    C--, !k && (w.length && J(), z());
  }
  const q = [];
  let L = 0;
  function J() {
    !L && !k && (L = requestAnimationFrame(N));
  }
  function N() {
    if (L = 0, k) return;
    for (; q.length && a.getSyncParameter(q[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(q.shift());
    const D = performance.now() + 2;
    let Z = !1;
    for (; w.length && !m && q.length < kh && performance.now() < D; ) {
      const se = w[0], he = h % Pr;
      if (he === 0 && !B()) break;
      const K = Math.min(xh, se.hashes.length, Pr - he);
      a.bindTexture(i, g[Math.floor(h / Pr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        he,
        Ir,
        Ir,
        K,
        l,
        se.data.subarray(0, K * Ko)
      );
      for (const de of se.hashes.splice(0, K)) u.set(de, h++);
      se.data = se.data.subarray(K * Ko), se.hashes.length || w.shift(), q.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Z = !0;
    }
    m && (w.length = 0), Z && t.arrived(), w.length && J(), z();
  }
  function B() {
    if (g.length >= _h)
      return m = !0, !1;
    const D = a.createTexture();
    return a.bindTexture(i, D), a.texStorage3D(i, 1, l, Ir, Ir, Pr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(D), m = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), g.push(D), !0);
  }
  let Y = 0, ae = 0, X = 0, le = 0, ne = !0, ue = !0;
  function ve({ rows: D, items: Z, width: se, look: he, top: K, upward: de, vh: ke, whole: Se, between: ge }) {
    if (k || se <= 0) return;
    const fe = window.devicePixelRatio || 1, ye = Math.min(ke * Sh, Math.ceil(Se), Math.floor(c / fe));
    if (r.hidden = ye <= 0, r.hidden) return;
    (ye !== ae || se !== X || fe !== le) && (ae = ye, X = se, le = fe, r.width = Math.round(se * fe), r.height = Math.round(ye * fe), r.style.width = se + "px", r.style.height = ye + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(_, r.width, r.height), ne = !0);
    const Pe = Ah(K, ke, ae, Se, de), Ce = K - Y < ke * (de ? 2 : 0.25) && Y > 0 || Y + ae - K - ke < ke * (de ? 0.25 : 2) && Y + ae < Se;
    if (!ne && (!Ce || Pe === Y)) return;
    ne = !1, Y = Pe, r.style.transform = "translateY(" + Y + "px)";
    const Ye = /* @__PURE__ */ new Map();
    let Ke = 0;
    ue = !1;
    const Ee = ge(Y, Y + ae);
    for (let Ve = Ee ? Ee[0] : 0; Ee && Ve <= Ee[1]; Ve++) {
      const Qe = D[Ve];
      for (const et of Ys(Qe, Z, se, he)) {
        const tt = Z[et.index], We = u.get(tt.s), at = Qe.height - et.dy;
        let pt = -1, st = [0, 0, 0], Lt = 0;
        if (We === void 0) {
          if (p.has(tt.s) || (ue = !0), st = t.colour(tt), !st) continue;
        } else
          pt = We % Pr, Lt = Math.floor(We / Pr);
        const [kt, Wt] = Mh(tt, et.w, at), ot = (he !== "plain" && tt.m?.length > 1 ? 5 : 3) * fe;
        let Nt = Ye.get(Lt);
        Nt || Ye.set(Lt, Nt = []), Nt.push(
          et.x * fe,
          (Qe.top + et.dy - Y) * fe,
          et.w * fe,
          at * fe,
          kt,
          Wt,
          pt,
          ot,
          st[0],
          st[1],
          st[2]
        ), Ke++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Ke) return;
    const Oe = new Float32Array(Ke * ls);
    let je = 0;
    for (const Ve of Ye.values())
      Oe.set(Ve, je), je += Ve.length;
    a.bufferData(a.ARRAY_BUFFER, Oe, a.STREAM_DRAW);
    let He = 0;
    for (const [Ve, Qe] of Ye) {
      const et = ls * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, et, He), a.vertexAttribPointer(1, 4, a.FLOAT, !1, et, He + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, et, He + 32), a.bindTexture(i, g[Ve] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Qe.length / ls), He += Qe.length * 4;
    }
  }
  function W() {
    k = !0, clearTimeout(O), cancelAnimationFrame(L), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    k || (W(), t.lost());
  }), e.prepend(r), {
    paint: ve,
    /** Whether a photograph's picture is here to draw. */
    has: (D) => u.has(D),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (D) => f.has(D),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      A = 0, E ? G() : z();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ne = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return ue && (ne = !0), ue;
    },
    destroy() {
      W(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Go = 2500, Ch = 6e4, Xo = 2, Oh = 200, Vo = 0.5, Lh = 2, Nh = 2, Ih = 3e3, jh = 4, Jo = 1, is = 2, Zo = 4, zh = 3e7, Qo = 1.2, cs = 110, Fh = 40, Dh = 2200, qh = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', On = /* @__PURE__ */ new WeakMap();
function Bh(e) {
  return On.get(e).photo.getBoundingClientRect();
}
function Hh(e) {
  const { cards: t } = On.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Uh(e, t, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, f = 0, p = r.look ?? "plain", g = 0, h = null, m = null, k = null, _ = null, w = !1, C = !1, E = 0, A = 0, O = 0, z = r.onState || (() => {
  }), G = !0, oe = 0, q = !1, L = !1;
  function J(T) {
    E <= 0 || (f = mv(a, f, E, T, (F, S, I) => {
      s.push({ top: g, height: I, from: F, to: S }), g += I + pn;
    }, p), B());
  }
  function N() {
    if (m === null || w || E <= 0 || f >= m) return 0;
    const T = s.length ? f / s.length : Math.max(1, E / ua), F = s.length ? g / s.length : ua + pn, S = Math.round((m - f) / T * F);
    return Math.max(0, Math.min(S, zh - g));
  }
  function B() {
    e.style.height = g + N() + "px", t.style.top = Math.max(0, g - 1) + "px";
  }
  function Y() {
    return window.scrollY - e.offsetTop;
  }
  function ae(T) {
    for (const Q of [i, l])
      for (let ie = Q.length - 1; ie >= 0; ie--)
        if (Q[ie].classList.contains("stacked") === T) return Q.splice(ie, 1)[0];
    const F = document.createElement("div");
    F.className = T ? "tile stacked" : "tile", F.tabIndex = -1;
    const S = document.createElement("div");
    S.className = "tile-photo";
    const I = document.createElement("img");
    return I.decoding = "async", I.draggable = !1, I.addEventListener("load", () => F.classList.add("loaded")), I.addEventListener("error", () => F.classList.add("missing")), S.appendChild(I), F.appendChild(S), On.set(F, { img: I, photo: S, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(F), F;
  }
  function X(T, F, S = !1) {
    const I = On.get(F);
    for (const Q of [I.img, ...I.cards.map((ie) => ie.firstChild)])
      Q.complete || Q.removeAttribute("src");
    if (I.asked = !1, F.classList.remove("loaded", "missing", "error", "found"), I.photo.style.backgroundImage = "", o.delete(T), I.kept = S && !F.contains(document.activeElement), I.kept) {
      i.push(F);
      return;
    }
    F.remove(), l.push(F);
  }
  function le(T, F) {
    const S = On.get(T);
    for (; S.cards.length < F; ) {
      const I = document.createElement("div");
      I.className = "print", I.hidden = !0;
      const Q = document.createElement("img");
      Q.decoding = "async", Q.draggable = !1, Q.fetchPriority = "low", Q.addEventListener("load", () => I.classList.add("in")), I.appendChild(Q), T.insertBefore(I, T.firstChild), I.style.setProperty("--deep", String(S.cards.length + 1)), S.cards.push(I);
    }
    S.tally || (S.tally = document.createElement("span"), S.tally.className = "tally-chip", S.tally.innerHTML = qh + "<span>0</span>", S.photo.appendChild(S.tally));
  }
  const ne = (T) => p === "plain" ? [] : wv(T, Ws[p].steps.length);
  function ue(T, F, S, I, Q) {
    const ie = On.get(T);
    S.length && le(T, S.length), ie.frames = S, ie.w = I, ie.h = Q;
    for (const Te of ie.cards)
      Te.hidden || (Te.hidden = !0, Te.className = "print");
    ie.tally && (ie.tally.lastChild.firstChild.data = String(F.n));
  }
  function ve(T, F) {
    const S = yv(p, T.frames.length, T.w, T.h);
    T.frames.forEach((I, Q) => {
      const ie = T.cards[Q];
      ie.dataset.id = String(I.id), ie.className = F ? "print" : "print prompt", ie.style.setProperty("--rest", W(S[Q].rest)), ie.style.setProperty("--open", W(S[Q].open)), ie.hidden = !1, ie.firstChild.src = "/t/" + I.s + ".webp";
    });
  }
  const W = ({ y: T, s: F }) => `translateY(${T.toFixed(2)}px) scale(${F.toFixed(4)})`;
  let D = 0;
  function Z(T = Y()) {
    if (clearTimeout(D), D = 0, p === "plain" || !G) return;
    const F = window.innerHeight, S = T - F / 2, I = dr(s, S, S + F * 2);
    if (I)
      for (let Q = s[I[0]].from; Q < s[I[1]].to; Q++) {
        const ie = On.get(o.get(Q));
        !ie || ie.asked || (ie.asked = !0, ie.frames.length && ve(ie, K === 0 && !ie.kept && Pe.has(Q)));
      }
  }
  let se = 0, he = 0, K = 0;
  function de(T) {
    K < Qo ? Z(T) : (clearTimeout(D), D = setTimeout(() => {
      K = 0, Z();
    }, cs));
  }
  function ke(T, F, S, I, Q, ie) {
    let Te = o.get(T);
    const De = a[T];
    if (!Te) {
      const bt = ne(De);
      Te = ae(bt.length > 0), Te.dataset.index = String(T);
      const It = On.get(Te).img;
      ue(Te, De, bt, I, Q), It.fetchPriority = ie ? "high" : "low", Te.classList.remove("loaded", "missing"), It.src = "/t/" + De.s + ".webp";
      const wn = u?.has(De.s) ?? !1;
      Te.classList.toggle("backed", wn), wn || c.push(T), r.fill && r.fill(Te, De), Te.isConnected || e.appendChild(Te), o.set(T, Te);
    }
    Te.style.width = I + "px", Te.style.height = Q + "px", Te.style.transform = "translate(" + F + "px," + S + "px)";
  }
  function Se(T) {
    return T.tint === void 0 && (T.tint = T.th ? r.average(T.th) : null), T.tint;
  }
  function ge(T, F) {
    F.th && (F.url === void 0 && (F.url = r.thumbHash(F.th)), F.url && (On.get(T).photo.style.backgroundImage = "url(" + F.url + ")"));
  }
  function fe() {
    O = 0;
    const T = performance.now() + jh, F = [];
    for (const I of c) {
      const Q = o.get(I);
      Q && !Q.classList.contains("loaded") && F.push(I);
    }
    F.sort((I, Q) => Number(Pe.has(Q)) - Number(Pe.has(I)));
    let S = 0;
    for (; S < F.length && performance.now() < T; ) {
      const I = F[S++];
      ge(o.get(I), a[I]);
    }
    c.length = 0;
    for (const I of F.slice(S)) c.push(I);
    c.length && (O = requestAnimationFrame(fe));
  }
  let ye = 0;
  const Pe = /* @__PURE__ */ new Set();
  let Ce = 0, Ye = 0;
  function Ke(T, F, S) {
    cancelAnimationFrame(Ce), Ce = 0;
    const I = S || !u ? 1 / 0 : performance.now() + Nh, Q = s[T[0]].from, ie = s[T[1]].to, Te = [];
    for (const Le of o.keys()) (Le < Q || Le >= ie) && Te.push(Le);
    const De = [];
    for (let Le = T[0]; Le <= T[1]; Le++) De.push(Le);
    const bt = window.innerHeight, It = (Le) => Le.top < F + bt && Le.top + Le.height > F, wn = (Le) => It(Le) ? 0 : Le.top < F === q ? 1 : 2;
    De.sort((Le, gt) => wn(s[Le]) - wn(s[gt]) || (q ? gt - Le : Le - gt)), Pe.clear();
    for (const Le of De) {
      if (!It(s[Le])) break;
      for (let gt = s[Le].from; gt < s[Le].to; gt++) Pe.add(gt);
    }
    let lr = !1, ir = 0;
    const Bt = !je(F, bt);
    for (const Le of De) {
      const gt = s[Le];
      if (!(o.has(gt.from) && o.has(gt.to - 1))) {
        if (!(Bt && It(gt)) && I < 1 / 0 && (lr = ir++ >= Lh || performance.now() > I))
          break;
        for (let Rn = gt.from; Rn < gt.to && Te.length; Rn++) {
          const Vn = Te.pop();
          X(Vn, o.get(Vn), !0);
        }
        Ee(gt, It(gt));
      }
    }
    for (const Le of i) Le.remove();
    for (l.push(...i.splice(0)); Te.length && !(lr ||= performance.now() > I); ) {
      const Le = Te.pop();
      X(Le, o.get(Le));
    }
    lr && (Ce = requestAnimationFrame(() => Oe())), c.length && !O && (O = requestAnimationFrame(fe));
  }
  function Ee(T, F) {
    for (const S of Ys(T, a, E, p))
      ke(S.index, S.x, T.top + S.dy, S.w, T.height - S.dy, F);
  }
  function Oe(T = !1) {
    if (!G) return;
    const F = window.innerHeight, S = window.scrollY, I = S - e.offsetTop, Q = performance.now();
    if (S !== se) {
      q = S > 0 && S < se;
      const It = Math.max(1, Q - he);
      K += (Math.abs(S - se) / It - K) * (1 - Math.exp(-It / Fh)), se = oe = S, he = Q;
    } else Q - he >= cs && (K = 0);
    u?.paint({
      rows: s,
      items: a,
      width: E,
      look: p,
      top: I,
      upward: q,
      vh: F,
      whole: g,
      between: (It, wn) => dr(s, It, wn)
    });
    const ie = je(I, F), Te = ie ? Vo : q ? is : Jo, De = ie ? Vo : q ? Jo : is, bt = dr(s, I - F * Te, I + F * (1 + De));
    if (bt) {
      if (S !== ye && (ye = S, kt = q ? Math.max(0, s[bt[0]].from - Oh) : s[bt[0]].from), clearTimeout(Ye), !T && K >= Qo && ie) {
        clearTimeout(D), Ye = setTimeout(Oe, cs);
        return;
      }
      Ke(bt, I, T), de(I);
    }
  }
  function je(T, F) {
    const S = u && dr(s, T, T + F);
    if (!S) return !1;
    const I = s[S[0]].from, Q = s[S[1]].to;
    let ie = 0;
    for (let Te = I; Te < Q; Te++) u.has(a[Te].s) || ie++;
    return ie <= (Q - I) * 0.1;
  }
  function He(T = Y()) {
    return E <= 0 || !G ? !1 : g - (T + window.innerHeight) < Go;
  }
  function Ve() {
    return r.readAhead && G && E > 0 && !w && a.length < Ch;
  }
  function Qe() {
    Ve() ? We(!0) : u ? u.load() : et();
  }
  function et() {
    for (let T = 0; T < Xo; T++) Nt();
  }
  let tt = Promise.resolve();
  function We(T = !1) {
    return C || w || (C = !0, tt = pt(T)), tt;
  }
  function at(T) {
    typeof T.stacks == "number" ? (m = T.stacks, k = typeof T.total == "number" ? T.total : null, _ = T.stacked ?? null) : typeof T.total == "number" && (m = T.total);
  }
  async function pt(T) {
    const F = A;
    let S = !1;
    z({ loading: !T, count: a.length, exhausted: w, total: m, tiles: k, stacked: _ });
    try {
      do {
        const I = await r.fetchPage(h);
        if (F !== A) return;
        for (const Q of I.photos) a.push(Q);
        h = I.next, w = h === null, at(I), J(w), u?.spoil(), Oe(), u?.load(), z({ loading: !T, count: a.length, exhausted: w, total: m, tiles: k, stacked: _ });
      } while (!w && He());
    } catch (I) {
      S = !0, F === A && z({ error: String(I) });
    } finally {
      F === A && (C = !1, z({ loading: !1, count: a.length, exhausted: w, total: m, tiles: k, stacked: _ }), S || Qe());
    }
  }
  const st = /* @__PURE__ */ new Set();
  let Lt = 0, kt = 0;
  function Wt(T) {
    for (let F = 0; F < a.length; F++) {
      kt >= a.length && (kt = 0);
      const { s: S } = a[kt++];
      if (!T(S)) return S;
    }
    return null;
  }
  const ot = () => Wt((T) => st.has(T) || u?.has(T));
  async function Nt() {
    if (!r.readAhead || Lt >= Xo) return;
    Lt++;
    let T = 0;
    for (let F; G && !C && T < 3 && (F = ot()) !== null; ) {
      st.add(F);
      try {
        await (await fetch("/t/" + F + ".webp", { priority: "low" })).arrayBuffer(), T = 0;
      } catch {
        T++, st.delete(F), await new Promise((S) => setTimeout(S, 1e3));
      }
    }
    Lt--;
  }
  let St = 0;
  function ht() {
    G && (oe = window.scrollY, !St && (St = requestAnimationFrame(() => {
      St = 0;
      const T = Y();
      Oe(), me && $e(), He(T) && We();
    })));
  }
  function U(T) {
    const F = dr(s, Y(), Y() + window.innerHeight), S = [];
    if (F)
      for (const ie of s.slice(F[0], F[1] + 1))
        for (let Te = ie.from; Te < ie.to; Te++)
          S.push({ id: a[Te].id, at: Te, offset: ie.top - Y() });
    for (const [ie, Te] of Array.from(o)) X(ie, Te);
    s.length = 0, c.length = 0, f = 0, g = 0, u?.spoil();
    let I = S[0];
    if (T) {
      T();
      const ie = new Map(a.flatMap((De, bt) => (De.m ?? [De]).map((It) => [It.id, bt]))), Te = S.filter((De) => ie.has(De.id)).map((De) => ({ ...De, at: ie.get(De.id), by: Math.abs(ie.get(De.id) - De.at) }));
      I = Te.reduce((De, bt) => bt.by < De.by ? bt : De, Te[0]);
    }
    J(w);
    const Q = I && s.find((ie) => ie.to > I.at);
    Q && window.scrollY > 0 && window.scrollTo(0, Q.top + e.offsetTop - I.offset), Oe(!0), He() && We();
  }
  async function P() {
    const T = ++A;
    C = !0, z({ loading: !0 });
    const F = () => {
      if (!r.readAhead) return a.length;
      const ie = dr(s, Y(), Y() + window.innerHeight * (1 + is));
      return ie ? s[ie[1]].to : 0;
    }, S = [];
    let I = null, Q = !1;
    try {
      do {
        const ie = await r.fetchPage(I);
        if (T !== A) return;
        S.push(...ie.photos), I = ie.next, at(ie);
      } while (I !== null && S.length < F());
      C = !1, h = I, w = I === null, U(() => {
        a.length = 0;
        for (const ie of S) a.push(ie);
      });
    } catch (ie) {
      Q = !0, T === A && z({ error: String(ie) });
    } finally {
      T === A && (Q && (C = !1), z({ loading: !1, count: a.length, exhausted: w, total: m, tiles: k, stacked: _ }), Q || Qe());
    }
  }
  function te() {
    if (!G) return;
    const T = e.clientWidth;
    T === E || T <= 0 || (E = T, U());
  }
  let be = !1, me = null, Ae = 0, xe = null, Me = !1;
  function Ne(T, F) {
    const S = e.getBoundingClientRect();
    return { x: T - S.left, y: F - S.top };
  }
  function Ge(T) {
    xe || (xe = document.createElement("div"), xe.className = "marquee", e.appendChild(xe)), xe.hidden = !1, xe.style.width = T.right - T.left + "px", xe.style.height = T.bottom - T.top + "px", xe.style.transform = "translate(" + T.left + "px," + T.top + "px)";
  }
  function $e() {
    if (!me) return;
    const { x: T, y: F } = Ne(me.cx, me.cy);
    if (!me.live) {
      if (Math.abs(T - me.ax) < Zo && Math.abs(F - me.ay) < Zo) return;
      me.live = !0, r.sweepStart(me.index === null ? null : a[me.index], me.index);
    }
    const S = {
      left: Math.min(me.ax, T),
      right: Math.max(me.ax, T),
      top: Math.min(me.ay, F),
      bottom: Math.max(me.ay, F)
    };
    Ge(S), r.sweepMove(ss(s, a, E, S, p).map((I) => a[I]));
  }
  function Ie(T) {
    if (Me = !1, !be || T.button !== 0 || T.shiftKey) return;
    const { x: F, y: S } = Ne(T.clientX, T.clientY), Q = ss(s, a, E, { left: F, top: S, right: F, bottom: S }, p);
    me = {
      ax: F,
      ay: S,
      cx: T.clientX,
      cy: T.clientY,
      index: Q.length ? Q[0] : null,
      live: !1
    }, window.addEventListener("pointermove", we), window.addEventListener("pointerup", ze), window.addEventListener("pointercancel", ze);
  }
  function we(T) {
    me && (me.cx = T.clientX, me.cy = T.clientY, !Ae && (Ae = requestAnimationFrame(() => {
      Ae = 0, $e();
    })));
  }
  function ze(T) {
    if (!me) return;
    window.removeEventListener("pointermove", we), window.removeEventListener("pointerup", ze), window.removeEventListener("pointercancel", ze), cancelAnimationFrame(Ae), Ae = 0, me.cx = T.clientX, me.cy = T.clientY, $e();
    const F = me.live;
    me = null, xe && (xe.hidden = !0), F && (Me = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ie);
  function lt(T) {
    const F = T.target.closest(".tile");
    if (F || !u) return F;
    const { x: S, y: I } = Ne(T.clientX, T.clientY), [Q] = ss(s, a, E, { left: S, top: I, right: S, bottom: I }, p);
    return Q === void 0 ? null : (Oe(!0), o.get(Q) ?? null);
  }
  function Je(T) {
    if (Me) {
      Me = !1;
      return;
    }
    const F = lt(T);
    if (!F || !e.contains(F)) return;
    const S = Number(F.dataset.index), I = a[S];
    I && r.activate && r.activate(I, T, F, S);
  }
  e.addEventListener("click", Je);
  function wt(T) {
    const F = On.get(T.target.closest(".tile"));
    for (const S of F?.cards ?? []) S.classList.remove("prompt");
  }
  e.addEventListener("pointerover", wt);
  function it(T) {
    const F = r.menu && lt(T);
    if (!F) return;
    const S = Number(F.dataset.index);
    a[S] && r.menu(a[S], T, F, S);
  }
  e.addEventListener("contextmenu", it), window.addEventListener("scroll", ht, { passive: !0 });
  let Ze = 0;
  const ct = new ResizeObserver(() => {
    clearTimeout(Ze), Ze = setTimeout(te, 100);
  });
  ct.observe(e);
  const At = new IntersectionObserver(
    (T) => {
      G && T.some((F) => F.isIntersecting) && We();
    },
    { rootMargin: "0px 0px " + Go + "px 0px" }
  );
  At.observe(t);
  let yt = 3, xt = 0;
  function Et() {
    !r.readAhead || yt-- <= 0 || (u = Ph(e, {
      next: () => G ? Wt(u.asked) : null,
      colour: Se,
      arrived: () => {
        u.freshen() && Oe();
      },
      idle: et,
      lost: () => {
        u = null, U(), Qe(), xt = setTimeout(() => {
          Et(), Qe();
        }, Ih);
      }
    }));
  }
  return E = e.clientWidth, We(), Et(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      A++, C = !1;
      for (const [T, F] of Array.from(o)) X(T, F);
      a.length = 0, s.length = 0, c.length = 0, f = 0, g = 0, h = null, m = null, k = null, _ = null, w = !1, e.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Oe(), We();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(T) {
      const F = typeof T == "number" ? T : null;
      F !== m && (m = F, B(), z({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [T, F] of o) r.fill(F, a[T]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(T) {
      T !== p && (p = T, E = e.clientWidth, U());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(T) {
      T !== G && (G = T, clearTimeout(D), T && (window.scrollTo(0, oe), te(), Oe(!0), L ? this.refresh() : He() ? We() : Qe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return L = !G, L ? Promise.resolve() : (tt = P(), tt);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(T) {
      return { item: a[T], tile: o.get(T) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(T) {
      const F = (I) => I.id === T || I.m?.some((Q) => Q.id === T);
      let S = 0;
      for (; ; ) {
        for (; S < a.length; S++) if (F(a[S])) return S;
        if (w) return -1;
        const I = a.length;
        if (await We(), a.length === I) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(T) {
      const F = o.get(T);
      F && (F.classList.add("found"), setTimeout(() => F.classList.remove("found"), Dh));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(T) {
      for (; T >= f && !w; ) {
        const Q = f;
        if (await We(), f === Q) break;
      }
      const F = s.find((Q) => Q.to > T);
      if (!F) return null;
      const S = Math.max(0, (window.innerHeight - F.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + F.top - S)), Oe(!0);
      const I = o.get(T);
      return I ? { item: a[T], tile: I } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(T) {
      o.get(T)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(T) {
      be = T;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(T, F) {
      return a.slice(Math.min(T, F), Math.max(T, F) + 1);
    },
    destroy() {
      A++, G = !1, e.removeEventListener("click", Je), e.removeEventListener("pointerover", wt), e.removeEventListener("contextmenu", it), clearTimeout(D), e.removeEventListener("pointerdown", Ie), window.removeEventListener("pointermove", we), window.removeEventListener("pointerup", ze), window.removeEventListener("pointercancel", ze), window.removeEventListener("scroll", ht), ct.disconnect(), At.disconnect(), clearTimeout(Ze), clearTimeout(Ye), clearTimeout(xt), cancelAnimationFrame(Ce), cancelAnimationFrame(O), u?.destroy(), cancelAnimationFrame(Ae), xe?.remove();
    }
  };
}
var Kh = /* @__PURE__ */ M('<main><div class="sentinel"></div></main>');
function $o(e, t) {
  ft(t, !0);
  let r = ce(t, "key", 3, ""), a = ce(t, "total", 3, null), s = ce(t, "triage", 3, !1), o = ce(t, "look", 3, "plain"), l = ce(t, "active", 3, !0), i = ce(t, "excludedDirs", 19, () => []), c = ce(t, "selecting", 3, !1), u = ce(t, "selectedKeys", 19, () => []), f = ce(t, "onActivate", 3, () => {
  }), p = ce(t, "onMenu", 3, null), g = ce(t, "onOverride", 3, async () => null), h = ce(t, "onExcludeFolder", 3, () => {
  }), m = ce(t, "onState", 3, () => {
  }), k = ce(t, "onSweepStart", 3, () => {
  }), _ = ce(t, "onSweepMove", 3, () => {
  }), w = ce(t, "onSweepEnd", 3, () => {
  }), C = /* @__PURE__ */ re(null), E = /* @__PURE__ */ re(null), A = null, O = "";
  const z = /* @__PURE__ */ H(() => new Set(u())), G = { null: "exclude", exclude: "include", include: "clear" };
  function oe(K) {
    const de = K.toLowerCase().startsWith(Gr.toLowerCase()) ? K.slice(Gr.length + 1) : K;
    return de.length > 64 ? "…" + de.slice(-64) : de;
  }
  function q(K) {
    const de = document.createElement("div");
    de.className = "tile-path", K.appendChild(de);
    const ke = document.createElement("button");
    ke.className = "chip", ke.type = "button", K.appendChild(ke);
    const Se = document.createElement("button");
    Se.className = "dirchip", Se.type = "button", Se.textContent = "dir", K.appendChild(Se);
  }
  function L(K, de) {
    const ke = K.querySelector(".tile-path");
    ke && (ke.textContent = de.p ? oe(de.p) : "");
    const Se = K.querySelector(".dirchip");
    if (Se) {
      const fe = ai(de.p ?? ""), ye = fe !== "" && Us(i(), fe);
      Se.hidden = fe === "", Se.disabled = ye, Se.dataset.state = ye ? "exclude" : "none", Se.title = ye ? `already excluded: ${fe}` : `exclude everything under ${fe}, subfolders included — one exclude rule at the end of the order`;
    }
    const ge = K.querySelector(".chip");
    ge && (ge.dataset.state = de.o || "none", ge.textContent = de.o === "exclude" ? "drop" : de.o === "include" ? "keep" : "·", ge.title = de.o === "exclude" ? "overridden: excluded — click to keep" : de.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function J(K) {
    const de = document.createElement("span");
    de.className = "tick", K.appendChild(de);
  }
  function N(K, de) {
    K.dataset.selected = n(z).has(Gs(de)) ? "on" : "off";
  }
  un(() => (A = Uh(n(C), n(E), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: Ql,
    average: rd,
    readAhead: !s(),
    extend: s() ? q : J,
    fill: s() ? L : N,
    look: Qt(() => o()),
    menu: p() ? (K, de, ke, Se) => {
      de.preventDefault(), p()(K, ke, Se, de.clientX, de.clientY);
    } : null,
    onState: (K) => m()(K),
    sweepStart: (K, de) => k()(K, de),
    sweepMove: (K) => _()(K),
    sweepEnd: () => w()(),
    activate: async (K, de, ke, Se) => {
      if (de.target.closest(".dirchip")) {
        h()(K);
        return;
      }
      if (!de.target.closest(".chip")) {
        f()(K, ke, Se, de.shiftKey);
        return;
      }
      const ge = G[K.o ?? "null"];
      K.o = await g()(K, ge), L(ke, K);
    }
  }), O = r(), A.setSweeping(c()), A.setActive(l()), () => A?.destroy())), Ct(() => {
    A?.setSweeping(c());
  }), Ct(() => {
    const K = r(), de = a(), ke = l(), Se = o();
    A && (A.setActive(ke), ke && (A.setLook(Se), K !== O && (O = K, A.reset()), de !== null && A.setTotal(de)));
  });
  function B(K) {
    return A?.walkTo(K);
  }
  function Y() {
    return A?.refresh();
  }
  function ae(K) {
    return A?.at(K);
  }
  function X(K) {
    A?.focus(K);
  }
  async function le(K) {
    return await A?.indexOf(K) ?? -1;
  }
  function ne(K) {
    A?.flash(K);
  }
  function ue(K, de) {
    return A?.itemsBetween(K, de) ?? [];
  }
  let ve = "";
  Ct(() => {
    const K = i().join(`
`);
    !A || K === ve || (ve = K, A.refill());
  });
  let W = null;
  Ct(() => {
    const K = u();
    !A || K === W || (W = K, A.refill());
  });
  var D = {
    walkTo: B,
    refresh: Y,
    tileAt: ae,
    focusTile: X,
    indexOf: le,
    flash: ne,
    itemsBetween: ue
  }, Z = Kh();
  let se;
  var he = d(Z);
  return Fn(he, (K) => b(E, K), () => n(E)), Fn(Z, (K) => b(C, K), () => n(C)), j(() => {
    se = Re(Z, 1, "canvas", null, se, { selecting: c(), framed: o() === "framed" }), _e(Z, "hidden", !l());
  }), y(e, Z), vt(D);
}
var Wh = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Yh = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Gh = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Xh = /* @__PURE__ */ M('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Vh = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Jh = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Zh = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Qh(e, t) {
  ft(t, !0);
  let r = ce(t, "rows", 19, () => []), a = ce(t, "rules", 19, () => []), s = ce(t, "root", 3, null), o = ce(t, "picked", 3, null), l = ce(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ H(() => t.screen.rule !== !1);
  function c(k) {
    return t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ H(() => new Map(r().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : si(a(), t.screen.toRule(k, s()))
  ]))), f = { exclude: "✕", include: "✓" }, p = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = Mn(), h = Fe(g);
  {
    var m = (k) => {
      var _ = Zh(), w = d(_), C = d(w), E = d(C);
      {
        var A = (L) => {
          var J = Wh();
          y(L, J);
        };
        V(E, (L) => {
          n(i) && L(A);
        });
      }
      var O = v(E), z = d(O), G = v(O, 3);
      {
        var oe = (L) => {
          var J = Yh(), N = d(J);
          j(() => R(N, t.screen.heading[1])), y(L, J);
        };
        V(G, (L) => {
          t.screen.heading[1] && L(oe);
        });
      }
      var q = v(w);
      rt(q, 21, r, Ln, (L, J, N) => {
        const B = /* @__PURE__ */ H(() => n(u).get(n(J).key));
        var Y = Jh();
        let ae;
        var X = d(Y);
        {
          var le = (fe) => {
            const ye = /* @__PURE__ */ H(() => l().has(n(J).key));
            var Pe = Gh(), Ce = d(Pe);
            let Ye;
            var Ke = d(Ce);
            j(
              (Ee) => {
                Ye = Re(Ce, 1, "tick svelte-1v3p82v", null, Ye, { on: n(ye) }), _e(Ce, "aria-checked", n(ye)), _e(Ce, "aria-label", `select ${Ee ?? ""}`), R(Ke, n(ye) ? "✓" : "");
              },
              [() => c(n(J))]
            ), ee("click", Ce, (Ee) => {
              Ee.stopPropagation(), t.oncheck(n(J), N, Ee.shiftKey);
            }), y(fe, Pe);
          };
          V(X, (fe) => {
            n(i) && fe(le);
          });
        }
        var ne = v(X), ue = d(ne);
        let ve;
        var W = d(ue), D = v(ue), Z = v(D);
        {
          var se = (fe) => {
            var ye = Xh();
            y(fe, ye);
          };
          V(Z, (fe) => {
            n(J).scope === "whole inventory" && fe(se);
          });
        }
        var he = v(ne), K = d(he), de = v(he), ke = d(de), Se = v(de);
        {
          var ge = (fe) => {
            var ye = Vh(), Pe = d(ye);
            j(() => R(Pe, n(J).detail ?? "")), y(fe, ye);
          };
          V(Se, (fe) => {
            t.screen.heading[1] && fe(ge);
          });
        }
        j(
          (fe, ye, Pe) => {
            ae = Re(Y, 1, "svelte-1v3p82v", null, ae, {
              picked: o() === n(J).key,
              clickable: t.screen.sheet !== !1
            }), ve = Re(ue, 1, "mark svelte-1v3p82v", null, ve, {
              exclude: n(B) === "exclude",
              include: n(B) === "include"
            }), _e(ue, "title", p[n(B)] ?? ""), R(W, f[n(B)] ?? ""), R(D, `${fe ?? ""} `), R(K, ye), R(ke, Pe);
          },
          [
            () => c(n(J)),
            () => Ue(n(J).paths),
            () => Gt(n(J).bytes)
          ]
        ), ee("click", Y, () => t.onpick(n(J))), y(L, Y);
      }), j(() => R(z, t.screen.heading[0] ?? "")), y(k, _);
    };
    V(h, (k) => {
      r().length && k(m);
    });
  }
  y(e, g), vt();
}
mt(["click"]);
var $h = /* @__PURE__ */ Ha('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ep = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), tp = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), np = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function el(e, t) {
  ft(t, !0);
  let r = ce(t, "error", 3, !1), a = ce(t, "action", 3, null), s = ce(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  un(() => (c(), i));
  var u = np();
  let f;
  var p = d(u);
  {
    var g = (E) => {
      var A = $h();
      y(E, A);
    };
    V(p, (E) => {
      r() && E(g);
    });
  }
  var h = v(p, 2), m = d(h), k = v(h, 2);
  {
    var _ = (E) => {
      var A = ep(), O = d(A);
      j(() => R(O, a().label)), ee("click", A, () => {
        a().run(), s()();
      }), y(E, A);
    };
    V(k, (E) => {
      a() && E(_);
    });
  }
  var w = v(k, 2);
  {
    var C = (E) => {
      var A = tp();
      ee("click", A, () => s()()), y(E, A);
    };
    V(w, (E) => {
      r() && E(C);
    });
  }
  on(u, (E) => ln?.(E)), j(() => {
    f = Re(u, 1, "glass foot toast svelte-1q6vvua", null, f, { error: r() }), R(m, t.text);
  }), qt("pointerenter", u, i), qt("pointerleave", u, c), ee("focusin", u, i), ee("focusout", u, c), Yr(1, u, () => Mo, () => ({ duration: 180 })), Yr(2, u, () => Mo, () => ({ duration: 120 })), y(e, u), vt();
}
mt(["focusin", "focusout", "click"]);
var rp = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"> </button>'), ap = /* @__PURE__ */ M('<span class="twisty leaf svelte-pucy57">·</span>'), sp = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), op = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), lp = /* @__PURE__ */ M('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), ip = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), cp = /* @__PURE__ */ M('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), up = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), dp = /* @__PURE__ */ M('<div class="tree svelte-pucy57"></div>');
function fp(e, t) {
  ft(t, !0);
  let r = ce(t, "version", 3, 0), a = ce(t, "excludedDirs", 19, () => []), s = ce(t, "picked", 3, null), o = ce(t, "busy", 3, !1), l = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Set()));
  async function f(_) {
    b(c, new Set(n(c)).add(_), !0);
    const w = await t.onload(_), C = new Map(n(l)), E = new Set(n(u));
    w ? (C.set(_, w), E.delete(_)) : E.add(_), b(l, C, !0), b(u, E, !0), b(c, new Set([...n(c)].filter((A) => A !== _)), !0);
  }
  function p(_) {
    if (n(i).has(_)) {
      b(i, new Set([...n(i)].filter((w) => w !== _)), !0);
      return;
    }
    b(i, new Set(n(i)).add(_), !0), n(l).has(_) || f(_);
  }
  let g = -1;
  Ct(() => {
    const _ = r();
    if (_ !== g) {
      g = _, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const w of n(i)) f(w);
    }
  });
  const h = /* @__PURE__ */ H(() => {
    const _ = [], w = (O, z, G, oe, q, L) => {
      const J = n(l).get(O), N = n(i).has(O);
      if (_.push({
        key: O,
        name: z,
        depth: G,
        paths: oe,
        bytes: q,
        deeper: L,
        expanded: N,
        here: J?.here ?? null,
        truncated: !!J?.truncated,
        loading: n(c).has(O),
        failed: n(u).has(O),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Us(a(), O)
      }), !(!N || !J))
        for (const B of J.children)
          w(B.path, B.name, G + 1, B.paths, B.bytes, B.deeper);
    }, C = n(l).get(t.root), E = C ? C.children.reduce((O, z) => O + z.paths, 0) + C.here.paths : 0, A = C ? C.children.reduce((O, z) => O + z.bytes, 0) + C.here.bytes : 0;
    return w(t.root, t.root, 0, E, A, !0), _;
  }), m = 8;
  var k = dp();
  rt(k, 21, () => n(h), (_) => _.key, (_, w) => {
    var C = up(), E = Fe(C);
    let A;
    var O = d(E);
    let z;
    var G = v(O, 2);
    {
      var oe = (Z) => {
        var se = rp(), he = d(se);
        j(() => {
          _e(se, "aria-expanded", n(w).expanded), _e(se, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), _e(se, "title", n(w).expanded ? "collapse" : "expand"), R(he, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), ee("click", se, () => p(n(w).key)), y(Z, se);
      }, q = (Z) => {
        var se = ap();
        y(Z, se);
      };
      V(G, (Z) => {
        n(w).deeper ? Z(oe) : Z(q, -1);
      });
    }
    var L = v(G, 2);
    {
      var J = (Z) => {
        var se = sp(), he = d(se);
        j(() => R(he, n(w).key)), y(Z, se);
      }, N = (Z) => {
        var se = op(), he = d(se);
        j(() => {
          _e(se, "title", `Show every kept file under ${n(w).key ?? ""}`), R(he, n(w).name);
        }), ee("click", se, () => t.onpick(n(w))), y(Z, se);
      };
      V(L, (Z) => {
        n(w).depth === 0 ? Z(J) : Z(N, -1);
      });
    }
    var B = v(L, 2), Y = d(B), ae = v(B, 2), X = d(ae), le = v(ae, 2), ne = v(E, 2);
    {
      var ue = (Z) => {
        var se = lp();
        let he;
        j((K) => he = jt(se, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(Z, se);
      }, ve = (Z) => {
        var se = ip();
        let he;
        var K = d(se);
        j(
          (de, ke, Se) => {
            he = jt(se, "", he, de), R(K, `${ke ?? ""} directly here · ${Se ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
            }),
            () => Ue(n(w).here.paths),
            () => Gt(n(w).here.bytes)
          ]
        ), y(Z, se);
      };
      V(ne, (Z) => {
        n(w).expanded && n(w).failed ? Z(ue) : n(w).expanded && n(w).here && n(w).here.paths > 0 && Z(ve, 1);
      });
    }
    var W = v(ne, 2);
    {
      var D = (Z) => {
        var se = cp();
        let he;
        j((K) => he = jt(se, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(Z, se);
      };
      V(W, (Z) => {
        n(w).truncated && Z(D);
      });
    }
    j(
      (Z, se, he) => {
        A = Re(E, 1, "row svelte-pucy57", null, A, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), z = jt(O, "", z, Z), R(Y, se), R(X, he), le.disabled = o() || n(w).excluded || n(w).depth === 0, _e(le, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, m) * 11}px` }),
        () => Ue(n(w).paths),
        () => Gt(n(w).bytes)
      ]
    ), ee("click", le, () => t.onexclude(n(w))), y(_, C);
  }), y(e, k), vt();
}
mt(["click"]);
var vp = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), hp = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), pp = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), gp = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), _p = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), bp = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), mp = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), wp = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function yp(e, t) {
  ft(t, !0);
  const r = "photos.glass", a = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (N) => Math.floor(N / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let i = /* @__PURE__ */ re(dt(ju())), c = /* @__PURE__ */ re(!0), u = /* @__PURE__ */ re(!1), f = /* @__PURE__ */ re(dt(ti())), p = /* @__PURE__ */ re(dt(window.innerWidth));
  const g = (N) => n(f) === "light" ? N.light : N.dark, h = (N) => N in vr ? vr : Kn, m = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, k = /* @__PURE__ */ H(() => JSON.stringify(n(i), null, 2));
  un(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        b(i, es(JSON.parse(N)), !0);
        return;
      } catch {
      }
    Hs();
  });
  function _(N) {
    b(i, es({ ...n(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function w(N) {
    b(i, es(N), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function C(N) {
    _({ [N]: h(N)[N] });
  }
  function E() {
    b(f, ni(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(k)), b(u, !0);
  }
  var O = wp();
  let z;
  var G = d(O), oe = v(d(G), 4), q = d(oe), L = v(G, 2);
  {
    var J = (N) => {
      var B = mp();
      {
        const Ce = (Ke, Ee = kn, Oe = kn, je = kn) => {
          var He = vp();
          let Ve;
          j(() => {
            Ve = Re(He, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !Oe() }), _e(He, "aria-label", `Reset ${Ee() ?? ""}`);
          }), ee("click", He, function(...Qe) {
            je()?.apply(this, Qe);
          }), y(Ke, He);
        };
        var Y = v(d(B), 2);
        rt(Y, 17, () => a, Ln, (Ke, Ee) => {
          var Oe = pp(), je = d(Oe), He = d(je), Ve = v(je, 2), Qe = d(Ve), et = v(Ve, 2);
          rt(et, 17, () => n(Ee).rows, Ln, (tt, We) => {
            var at = /* @__PURE__ */ H(() => zr(n(We), 5));
            let pt = () => n(at)[0], st = () => n(at)[1], Lt = () => n(at)[2], kt = () => n(at)[3], Wt = () => n(at)[4];
            const ot = /* @__PURE__ */ H(() => n(i)[pt()] !== h(pt())[pt()]), Nt = /* @__PURE__ */ H(() => typeof kt() == "function" ? kt()(n(p)) : kt());
            var St = hp();
            let ht;
            var U = d(St), P = d(U), te = v(U, 2), be = v(te, 2), me = v(be, 2);
            Ce(me, st, () => n(ot), () => () => C(pt())), j(() => {
              ht = Re(St, 1, "row svelte-1hh0fwb", null, ht, { moved: n(ot) }), R(P, st()), _e(te, "min", Lt()), _e(te, "max", n(Nt)), _e(te, "step", Wt()), _e(te, "aria-label", st()), Cr(te, n(i)[pt()]), _e(be, "min", Lt()), _e(be, "max", n(Nt)), _e(be, "step", Wt()), _e(be, "aria-label", `${st() ?? ""} value`), Cr(be, n(i)[pt()]);
            }), ee("input", te, (Ae) => _({ [pt()]: Number(Ae.currentTarget.value) })), ee("input", be, (Ae) => _({ [pt()]: Number(Ae.currentTarget.value) })), y(tt, St);
          }), j(() => {
            R(He, n(Ee).title), R(Qe, n(Ee).note);
          }), y(Ke, Oe);
        });
        var ae = v(Y, 2), X = d(ae), le = v(ae, 2), ne = d(le), ue = v(le, 2);
        rt(ue, 17, () => Iu, Ln, (Ke, Ee) => {
          const Oe = /* @__PURE__ */ H(() => g(n(Ee))), je = /* @__PURE__ */ H(() => n(i)[n(Oe)]), He = /* @__PURE__ */ H(() => n(Ee).base[n(Oe)]);
          var Ve = _p(), Qe = d(Ve), et = d(Qe), tt = v(et), We = d(tt), at = v(Qe, 2), pt = d(at), st = v(at, 2);
          rt(st, 17, () => o, Ln, (ot, Nt) => {
            var St = /* @__PURE__ */ H(() => zr(n(Nt), 3));
            let ht = () => n(St)[0], U = () => n(St)[1], P = () => n(St)[2];
            const te = /* @__PURE__ */ H(() => n(je)[ht()] !== n(He)[ht()]);
            var be = gp();
            let me;
            var Ae = d(be), xe = d(Ae), Me = v(Ae, 2), Ne = v(Me, 2), Ge = v(Ne, 2);
            Ce(Ge, U, () => n(te), () => () => _({
              [n(Oe)]: { ...n(je), [ht()]: n(He)[ht()] }
            })), j(() => {
              me = Re(be, 1, "row svelte-1hh0fwb", null, me, { moved: n(te) }), R(xe, U()), _e(Me, "max", P()), _e(Me, "step", P() === 1 ? 0.01 : 1), _e(Me, "aria-label", `${n(f) ?? ""} ${s[n(Ee).dark].title ?? ""} ${U() ?? ""}`), Cr(Me, n(je)[ht()]), _e(Ne, "max", P()), _e(Ne, "step", P() === 1 ? 0.01 : 1), _e(Ne, "aria-label", `${n(f) ?? ""} ${s[n(Ee).dark].title ?? ""} ${U() ?? ""} value`), Cr(Ne, n(je)[ht()]);
            }), ee("input", Me, ($e) => _({
              [n(Oe)]: {
                ...n(je),
                [ht()]: Number($e.currentTarget.value)
              }
            })), ee("input", Ne, ($e) => _({
              [n(Oe)]: {
                ...n(je),
                [ht()]: Number($e.currentTarget.value)
              }
            })), y(ot, be);
          });
          var Lt = v(st, 2);
          let kt;
          var Wt = d(Lt);
          j(
            (ot, Nt) => {
              R(et, `${s[n(Ee).dark].title ?? ""} `), R(We, n(f)), R(pt, s[n(Ee).dark].note), kt = jt(Lt, "", kt, ot), R(Wt, Nt);
            },
            [
              () => ({ background: m(n(je)) }),
              () => m(n(je))
            ]
          ), y(Ke, Ve);
        });
        var ve = v(ue, 2), W = v(d(ve), 4);
        let Ye;
        var D = d(W), Z = d(D), se = v(D, 2);
        Ce(se, () => "Blur at the edge", () => n(i).blurEdge !== vr.blurEdge, () => () => C("blurEdge"));
        var he = v(ve, 2), K = v(d(he), 4);
        rt(K, 21, () => l, Ln, (Ke, Ee) => {
          var Oe = /* @__PURE__ */ H(() => zr(n(Ee), 2));
          let je = () => n(Oe)[0], He = () => n(Oe)[1];
          var Ve = bp(), Qe = d(Ve), et = d(Qe), tt = v(Qe);
          j(() => {
            R(et, je()), R(tt, ` — ${He() ?? ""}`);
          }), y(Ke, Ve);
        });
        var de = v(he, 2), ke = v(d(de), 4), Se = d(ke), ge = v(Se, 2), fe = v(ge, 2), ye = d(fe), Pe = v(ke, 2);
        j(() => {
          R(X, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), R(ne, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), Ye = Re(W, 1, "row toggle svelte-1hh0fwb", null, Ye, { moved: n(i).blurEdge !== vr.blurEdge }), bu(Z, n(i).blurEdge), R(ye, n(u) ? "Copied" : "Copy"), Cr(Pe, n(k));
        }), ee("click", le, E), ee("change", Z, (Ke) => _({ blurEdge: Ke.currentTarget.checked })), ee("click", Se, () => w(Kn)), ee("click", ge, () => w(vr)), ee("click", fe, A);
      }
      y(N, B);
    };
    V(L, (N) => {
      n(c) && N(J);
    });
  }
  j(() => {
    z = Re(O, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(c) }), _e(oe, "title", n(c) ? "Fold away" : "Open"), R(q, n(c) ? "–" : "+");
  }), Ul("innerWidth", (N) => b(p, N, !0)), ee("click", oe, () => b(c, !n(c))), y(e, O), vt();
}
mt(["click", "input", "change"]);
function us(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var xp = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), kp = /* @__PURE__ */ M('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Sp = /* @__PURE__ */ M('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Ep = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">loading…</div>'), Tp = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Mp = /* @__PURE__ */ M('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Ap = /* @__PURE__ */ M('<p class="blurb"> </p>'), Rp = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), Pp = /* @__PURE__ */ M('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), Cp = /* @__PURE__ */ M('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), Op = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Lp = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Np = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Ip = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), jp = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), zp = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!>  <div aria-live="polite"><!> <!></div>', 1);
function Fp(e, t) {
  ft(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ re("grid"), s = /* @__PURE__ */ re(0), o = /* @__PURE__ */ re(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ re(dt([])), i = /* @__PURE__ */ re(null), c = /* @__PURE__ */ re(null), u = /* @__PURE__ */ re(dt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ re(null), p = /* @__PURE__ */ re(null), g = /* @__PURE__ */ re(null), h = /* @__PURE__ */ re(null), m = /* @__PURE__ */ re(!1), k = /* @__PURE__ */ re(!1), _ = /* @__PURE__ */ re(!1), w = /* @__PURE__ */ re(!1), C = /* @__PURE__ */ re(dt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ re(null), A = /* @__PURE__ */ re(null), O = /* @__PURE__ */ re(0), z = /* @__PURE__ */ re(null), G = /* @__PURE__ */ re(dt({})), oe = /* @__PURE__ */ re("newest"), q = /* @__PURE__ */ re(dt(Cf())), L = /* @__PURE__ */ re(null), J = /* @__PURE__ */ re(null), N = /* @__PURE__ */ re(null), B = /* @__PURE__ */ re(null), Y = /* @__PURE__ */ re(dt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ae = /* @__PURE__ */ H(() => n(N) ? n(B) : n(J)), X = /* @__PURE__ */ H(() => n(N) ? n(Y) : n(C));
  let le = /* @__PURE__ */ re(null), ne = /* @__PURE__ */ re(!1), ue = /* @__PURE__ */ re(dt([])), ve = /* @__PURE__ */ re(null), W = null;
  const D = /* @__PURE__ */ H(() => Oo[n(s)]), Z = /* @__PURE__ */ H(() => n(D).table !== !1), se = /* @__PURE__ */ H(() => n(Z) || n(D).tree === !0), he = /* @__PURE__ */ H(() => n(D).sheet !== !1 && (n(c) !== null || !n(se))), K = /* @__PURE__ */ H(() => ({
    sort: n(oe),
    ...Io(n(q)),
    ...Object.fromEntries(Object.entries(n(G)).filter(([, x]) => x.length > 0))
  })), de = /* @__PURE__ */ H(() => n(G).kind?.length ? { kind: n(G).kind } : {}), ke = /* @__PURE__ */ H(() => ({
    sort: "oldest",
    day: n(N)?.day,
    ...Io(n(q)),
    ...n(de)
  })), Se = /* @__PURE__ */ H(() => n(q).on ? n(q).look : "plain"), ge = /* @__PURE__ */ H(() => n(ue).map((x) => x.key)), fe = /* @__PURE__ */ H(() => hh(n(ue))), ye = /* @__PURE__ */ H(() => ii(n(q)));
  Ct(() => {
    n(ye), Qt(() => {
      b(ue, [], !0), n(
        A
        // it would bring back stacks that are gone
      )?.undo && b(A, null);
    });
  }), Ct(() => {
    n(K), Qt(() => {
      b(ve, null);
    });
  });
  const Pe = /* @__PURE__ */ H(() => n(a) === "grid" ? `grid:${JSON.stringify(n(K))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Ce = /* @__PURE__ */ H(() => n(D).rule === !1 || n(u).size === 0 ? [] : n(l).filter((x) => n(u).has(x.key)).map((x) => n(D).toRule(x, n(o))).filter((x) => x && si(n(p)?.rules ?? [], x) !== "exclude")), Ye = /* @__PURE__ */ H(() => (n(p)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ke = Su();
  function Ee(x, $ = null) {
    const { text: pe, again: nt } = iv(x), ut = new Set(n(E)?.retries);
    $ && nt && ut.add($), b(E, { text: pe, retries: ut }, !0);
  }
  function Oe() {
    const { retries: x } = n(E);
    b(E, null);
    for (const $ of x) $();
  }
  async function je(x, $ = null) {
    try {
      return n(E)?.retries.size || b(E, null), await x();
    } catch (pe) {
      return Ee(pe, $), null;
    }
  }
  function He(x, { undo: $ = null } = {}) {
    b(A, { text: x, undo: $ }, !0);
  }
  const Ve = () => n(ae)?.refresh();
  async function Qe(x) {
    const $ = await x;
    return n(E)?.retries.has(Ve) && b(E, null), $;
  }
  function et({ error: x, ...$ }) {
    return x && Ee(x, Ve), $;
  }
  const tt = Eu(
    () => {
      b(k, !0), je(async () => {
        const x = n(c)?.at === "end" || n(c)?.at === void 0 ? void 0 : 0, { stale: $, value: pe } = await Ke(() => Mt.counts(n(c), x));
        $ || b(p, pe, !0);
      }).finally(() => {
        b(k, !1);
      });
    },
    220
  );
  async function We() {
    b(g, "loading");
    const x = await je(() => Mt.files());
    b(g, x, !0), b(m, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function at(x = !1) {
    if (n(a) !== "triage" || !n(Z)) {
      b(l, [], !0);
      return;
    }
    b(w, !0);
    const $ = n(D).name === "source_folder" && n(o) ? { root: n(o) } : {};
    x && ($.live = "1");
    const pe = await je(() => Mt.screen(n(D).name, $));
    b(l, pe?.rows ?? [], !0), b(w, !1);
  }
  let pt = !1;
  Ct(() => {
    n(s), n(a), Qt(() => {
      b(i, null), b(c, null), b(o, null), ot(), n(a) === "triage" && (at(), tt.now(), pt || (pt = !0, We()));
    });
  }), Ct(() => {
    n(o), Qt(() => {
      n(a) === "triage" && (ot(), at());
    });
  });
  async function st() {
    await je(
      async () => {
        b(z, await Mt.facets(), !0);
      },
      st
    );
  }
  un(st), Ct(() => {
    if (!n(z)) return;
    const x = n(z).stacking?.levels ?? [];
    Qt(() => {
      const $ = Of(n(q), x);
      $ !== n(q) && b(q, No($), !0);
    });
  });
  function Lt(x, $) {
    b(G, { ...n(G), [x]: $ }, !0);
  }
  function kt(x) {
    if (n(D).sheet !== !1) {
      if (n(D).drill && !n(o)) {
        b(i, x.key, !0), b(
          c,
          {
            ...n(D).toRule(x, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, x.key, !0);
        return;
      }
      b(i, x.key, !0), b(
        c,
        {
          ...n(D).toRule(x, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), tt();
    }
  }
  function Wt(x, $, pe) {
    const nt = new Set(n(u)), ut = !nt.has(x.key), Yt = pe && n(f) !== null ? n(l).findIndex((_t) => _t.key === n(f)) : -1, [an, Rt] = Yt < 0 ? [$, $] : Yt < $ ? [Yt, $] : [$, Yt];
    for (let _t = an; _t <= Rt; _t++)
      ut ? nt.add(n(l)[_t].key) : nt.delete(n(l)[_t].key);
    b(u, nt, !0), b(f, x.key, !0);
  }
  function ot() {
    b(u, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function Nt(x) {
    b(c, x, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), tt();
  }
  function St(x = !1) {
    b(c, null), b(i, null), x && b(o, null), tt.now();
  }
  async function ht() {
    b(
      m,
      !0
      // the distinct-content number now says so on its face
    ), Nc(O), await at(), tt.now();
  }
  async function U() {
    if (!n(c)) return;
    b(_, !0);
    const x = n(c).at === "end" ? void 0 : 0, $ = await je(() => Mt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(D).id} ${n(D).title}`
      },
      x
    ));
    b(_, !1), $ && (b(c, null), b(i, null), await ht());
  }
  async function P() {
    const x = n(Ce);
    if (!x.length) {
      ot();
      return;
    }
    b(_, !0);
    for (const $ of x)
      if (!await je(() => Mt.addRule({
        column: $.column,
        op: $.op,
        value: $.value,
        decision: "exclude",
        note: `screen ${n(D).id} ${n(D).title}`
      }))) break;
    b(_, !1), ot(), b(c, null), b(i, null), await ht();
  }
  async function te(x) {
    if (!x || Us(n(Ye), x)) return;
    b(_, !0);
    const $ = await je(() => Mt.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${n(D).id} ${n(D).title}`
    }));
    b(_, !1), $ && await ht();
  }
  const be = (x) => te(ai(x.p ?? "")), me = (x) => te(x.key);
  async function Ae(x) {
    b(_, !0), await je(() => Mt.deleteRule(x.id)), b(_, !1), await ht();
  }
  async function xe(x, $) {
    b(_, !0), await je(() => Mt.moveRule(x.id, $)), b(_, !1), await ht();
  }
  async function Me() {
    await je(async () => {
      b(z, await Mt.facets(), !0);
    });
  }
  async function Ne(x, $) {
    const pe = await je(() => Mt.override(x.s, $));
    return pe ? (b(m, !0), tt(), pe.decision) : x.o ?? null;
  }
  async function Ge(x) {
    if (n(a) !== "grid") return Mt.page(n(c), x);
    const $ = n(Pe), pe = x ? 1e3 : 200, nt = await Qe(Mt.photos({ limit: pe, ...n(K), ...x || {} }));
    return n(ue).length && $ === n(Pe) && b(ue, fh(n(ue), nt.photos.map(na)), !0), nt;
  }
  const $e = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function Ie(x, $, pe, nt = !1) {
    if (n(a) === "grid") {
      if (n(ne) && !n(N)) {
        if (nt && n(ve) !== null) {
          const ut = n(J)?.itemsBetween(n(ve), pe) ?? [];
          b(ue, Uo(n(ue), ut.map(na), !ze(x)), !0);
        } else
          b(ue, Ho(n(ue), na(x)), !0);
        b(ve, pe, !0);
        return;
      }
      we(x, $, pe);
      return;
    }
    je(() => Mt.revealOrigin(x.id));
  }
  function we(x, $, pe) {
    b(
      L,
      {
        name: x.k ?? null,
        frames: $e(x),
        cover: x.id,
        origin: $ && Bh($),
        prints: $ ? Hh($) : /* @__PURE__ */ new Map(),
        at: pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ze = (x) => n(ue).some(($) => $.key === Gs(x));
  function lt(x, $) {
    W = {
      from: n(ue),
      adding: x === null || !ze(x)
    }, $ !== null && b(ve, $, !0);
  }
  function Je(x) {
    b(ue, Uo(W.from, x.map(na), W.adding), !0);
  }
  function wt() {
    W = null;
  }
  function it() {
    b(ue, [], !0), b(ve, null);
  }
  function Ze() {
    const x = n(ue);
    it(), !(x.length < 2) && He("Selection cleared", {
      undo: () => {
        b(ne, !0), b(ue, x, !0);
      }
    });
  }
  function ct(x, $) {
    b(ne, !0), b(ue, Ho(n(ue), na(x)), !0), b(ve, $, !0);
  }
  const At = /* @__PURE__ */ H(() => n(L) !== null && us(n(L).at, -1, n(X).count, n(X).exhausted) !== null), yt = /* @__PURE__ */ H(() => n(L) !== null && us(n(L).at, 1, n(X).count, n(X).exhausted) !== null), xt = 120;
  let Et = !1, T = 0;
  async function F(x, $ = !1) {
    const pe = performance.now();
    if (!n(L) || Et || $ && pe - T < xt) return;
    const nt = us(n(L).at, x, n(X).count, n(X).exhausted);
    if (nt !== null) {
      T = pe, Et = !0;
      try {
        const ut = await n(ae)?.walkTo(nt);
        if (!ut || !n(L)) return;
        we(ut.item, ut.tile, nt), n(L).still = !0;
      } finally {
        Et = !1;
      }
    }
  }
  Ct(() => {
    const x = n(L)?.at;
    if (x === void 0) return;
    const $ = setTimeout(
      () => {
        for (const pe of [x + 1, x - 1]) {
          const nt = pe >= 0 && pe < n(X).count ? n(ae)?.tileAt(pe)?.item : null;
          nt && (new Image().src = `/d/${nt.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout($);
  });
  async function S() {
    const x = n(L)?.at ?? null;
    b(L, null), await Kr(), x !== null && n(ae)?.focusTile(x);
  }
  function I(x) {
    je(() => Mt.revealPhoto(x.id));
  }
  let Q = /* @__PURE__ */ re(!1);
  async function ie(x) {
    if (n(Q)) return !1;
    b(Q, !0);
    try {
      return await je(async () => (await Mt.fixStack(x), !0)) ? (n(
        N
        // hidden, so it waits until it is shown
      ) && n(J)?.refresh(), await n(ae)?.refresh(), !0) : !1;
    } finally {
      b(Q, !1);
    }
  }
  async function Te(x, $) {
    const { frames: pe, cover: nt, taken: ut } = n(L), Yt = x === "cover" ? vv(pe, $) : x === "remove" ? hv($) : pv(pe, ut);
    if (!await ie(Yt) || (He(x === "reset" && pe.length === 1 ? "Put back in its stack" : De[x]), !n(L))) return;
    const an = x === "remove" ? pe.filter((Ht) => Ht.id !== $.id) : pe, Rt = x === "cover" ? $ : an.find((Ht) => Ht.id === nt) ?? an[0], _t = await n(ae)?.indexOf(Rt.id) ?? -1;
    if (!n(L)) return;
    if (_t < 0) {
      b(L, null);
      return;
    }
    const { item: en, tile: Pn } = n(ae).tileAt(_t);
    we(en, Pn, _t), n(L).still = !0, n(L).taken = x === "remove" ? [...ut, $.s] : x === "reset" ? [] : ut;
  }
  const De = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function bt() {
    const [x] = n(ue)[0].ids, { photos: $ } = n(fe);
    if (!await ie(fv(n(ue)))) return;
    it(), He(`Stacked ${Ue($)} photos`);
    const pe = await n(J)?.indexOf(x) ?? -1;
    pe >= 0 && n(J).flash(pe);
  }
  function It(x, $, pe, nt, ut) {
    b(le, { item: x, tile: $, at: pe, x: nt, y: ut }, !0);
  }
  function wn({ item: x, tile: $, at: pe }) {
    return [
      {
        label: x.m?.length > 1 ? "Open stack" : "Open",
        run: () => we(x, $, pe)
      },
      ...n(N) ? [] : [{ label: "Same day", run: () => gt(x.id, pe) }],
      { label: "Show in folder", run: () => I(x) },
      ...n(N) ? [] : [
        {
          label: ze(x) ? "Deselect" : "Select",
          run: () => ct(x, pe)
        }
      ]
    ];
  }
  const lr = (x) => Mt.day({ photo: x, ...n(de) }).catch(() => null), ir = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function Bt(x, $) {
    const pe = await je(() => Mt.day({ ...x, ...n(de) }), $);
    return pe && !pe.day && He("That photo has no date, so it is not in any day"), pe?.day ? pe : null;
  }
  let Le = null;
  async function gt(x, $) {
    const pe = await Bt({ photo: x }, () => gt(x, $));
    !pe || n(N) || (b(L, null), Le = $, history.pushState({ photo: x, entered: !0 }, "", ir(pe.day)), b(N, { ...pe, photo: x }, !0));
  }
  async function Rn(x) {
    const $ = await Bt({ day: x }, () => Rn(x));
    !$ || !n(N) || (history.replaceState({ ...history.state, photo: null }, "", ir($.day)), b(N, { ...$, photo: null }, !0));
  }
  function Vn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ir(null)), wa();
  }
  async function wa() {
    b(L, null), b(le, null), n(N) && (b(N, null), await Kr(), Le !== null && n(J)?.flash(Le), Le = null);
  }
  async function Jr() {
    const x = new URLSearchParams(location.search).get("day"), $ = x ? await Bt({ day: x }, Jr) : null;
    if (!$) {
      wa();
      return;
    }
    b(L, null), b(le, null), b(N, { ...$, photo: history.state?.photo ?? null }, !0);
  }
  un(Jr), Ct(() => {
    const x = n(N)?.photo, $ = n(B);
    !x || !$ || Qt(async () => {
      const pe = await $.indexOf(x);
      pe < 0 || n(N)?.photo !== x || (await $.walkTo(pe), $.flash(pe));
    });
  });
  const Jn = (x) => Qe(Mt.photos({ limit: 500, ...n(ke), ...x || {} }));
  async function Zn() {
    const { photos: x } = n(fe);
    try {
      await navigator.clipboard.writeText(gh(
        {
          stacking: n(q),
          sort: n(oe),
          filters: n(G)
        },
        n(ue)
      )), He(`Copied the ${x === 1 ? "id" : "ids"} of ${Ue(x)} ${x === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Zr(x) {
    x.key !== "Escape" || n(a) !== "grid" || n(L) || n(le) || document.querySelector(".popover") || (n(N) ? Vn() : n(ue).length ? Ze() : b(ne, !1));
  }
  Ct(() => {
    document.title = n(N) ? `${Dr(n(N).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Xs = zp();
  qt("popstate", Vt, Jr), qt("keydown", Vt, Zr, !0);
  var Vs = Fe(Xs);
  {
    var ci = (x) => {
      {
        let $ = /* @__PURE__ */ H(() => n(q).on && n(ue).length > 1 ? bt : null);
        sv(x, {
          get facets() {
            return n(z);
          },
          get filters() {
            return n(G);
          },
          get sort() {
            return n(oe);
          },
          get stacking() {
            return n(q);
          },
          get total() {
            return n(X).total;
          },
          get tiles() {
            return n(X).tiles;
          },
          get stacked() {
            return n(X).stacked;
          },
          get loading() {
            return n(X).loading;
          },
          get day() {
            return n(N);
          },
          onday: Rn,
          onleaveday: Vn,
          get selecting() {
            return n(ne);
          },
          get selectedTally() {
            return n(fe);
          },
          onfilter: Lt,
          onsort: (pe) => b(oe, pe, !0),
          onstack: (pe) => b(q, No(pe), !0),
          onclear: () => b(G, {}, !0),
          onselecting: (pe) => {
            b(ne, pe, !0), pe || Ze();
          },
          oncopy: Zn,
          get onstackthese() {
            return n($);
          },
          get fixing() {
            return n(Q);
          },
          ondeselect: Ze,
          ontriage: () => b(a, "triage")
        });
      }
    };
    V(Vs, (x) => {
      n(a) === "grid" && x(ci);
    });
  }
  var Js = v(Vs, 2);
  {
    var ui = (x) => {
      yp(x, {});
    };
    V(Js, (x) => {
      r && x(ui);
    });
  }
  var Ua = v(Js, 2);
  let Zs;
  var Qs = d(Ua);
  {
    var di = (x) => {
      var $ = Mp(), pe = d($), nt = d(pe), ut = v(pe, 2);
      rt(ut, 21, () => Oo, Ln, (Ht, yn, Qn) => {
        var $n = xp();
        let Sr;
        var Er = d($n), Tt = d(Er), tn = v(Er, 1, !0);
        j(() => {
          Sr = Re($n, 1, "nav svelte-1n46o8q", null, Sr, { on: Qn === n(s) }), R(Tt, n(yn).id), R(tn, n(yn).title);
        }), ee("click", $n, () => b(s, Qn, !0)), y(Ht, $n);
      });
      var Yt = v(ut, 2);
      {
        var an = (Ht) => {
          var yn = Tp(), Qn = Fe(yn), $n = d(Qn);
          {
            var Sr = (Xt) => {
              var Zt = kp(), Tr = Fe(Zt), Qr = /* @__PURE__ */ H(() => St.bind(null, !0)), Wa = v(Tr, 2), Ya = d(Wa);
              j(() => R(Ya, `inside ${n(o) ?? ""}`)), ee("click", Tr, function(...Ga) {
                n(Qr)?.apply(this, Ga);
              }), y(Xt, Zt);
            }, Er = (Xt) => {
              var Zt = Sp(), Tr = d(Zt);
              j(() => R(Tr, n(D).relive)), ee("click", Zt, () => at(!0)), y(Xt, Zt);
            };
            V($n, (Xt) => {
              n(D).drill && n(o) ? Xt(Sr) : n(D).relive && Xt(Er, 1);
            });
          }
          var Tt = v(Qn, 2);
          {
            var tn = (Xt) => {
              var Zt = Ep();
              y(Xt, Zt);
            };
            V(Tt, (Xt) => {
              n(w) && Xt(tn);
            });
          }
          var er = v(Tt, 2);
          {
            let Xt = /* @__PURE__ */ H(() => n(p)?.rules ?? []);
            Qh(er, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(D);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Xt);
              },
              get picked() {
                return n(i);
              },
              onpick: kt,
              oncheck: Wt
            });
          }
          y(Ht, yn);
        };
        V(Yt, (Ht) => {
          n(Z) && Ht(an);
        });
      }
      var Rt = v(Yt, 2);
      {
        var _t = (Ht) => {
          fp(Ht, {
            get root() {
              return Gr;
            },
            get version() {
              return n(O);
            },
            get excludedDirs() {
              return n(Ye);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(_);
            },
            onload: (yn) => je(() => Mt.tree(yn)),
            onpick: kt,
            onexclude: me
          });
        };
        V(Rt, (Ht) => {
          n(D).tree && Ht(_t);
        });
      }
      var en = v(Rt, 2);
      {
        let Ht = /* @__PURE__ */ H(() => n(p)?.rules ?? []), yn = /* @__PURE__ */ H(() => n(p)?.unmatched ?? null);
        dh(en, {
          get rules() {
            return n(Ht);
          },
          get unmatched() {
            return n(yn);
          },
          get busy() {
            return n(_);
          },
          ondelete: Ae,
          onmove: xe
        });
      }
      var Pn = v(en, 2);
      eh(Pn, { oncomplete: Me }), ee("click", nt, () => b(a, "grid")), y(x, $);
    };
    V(Qs, (x) => {
      n(a) === "triage" && x(di);
    });
  }
  var fi = v(Qs, 2), $s = d(fi);
  {
    var vi = (x) => {
      var $ = Op(), pe = Fe($), nt = d(pe), ut = v(pe, 2), Yt = d(ut), an = v(ut, 2);
      {
        var Rt = (Tt) => {
          var tn = Ap(), er = d(tn);
          j(() => R(er, n(D).note)), y(Tt, tn);
        };
        V(an, (Tt) => {
          n(D).note && Tt(Rt);
        });
      }
      var _t = v(an, 2);
      {
        var en = (Tt) => {
          Kv(Tt, {
            get screen() {
              return n(D);
            }
          });
        };
        V(_t, (Tt) => {
          n(D).name === "dimensions" && Tt(en);
        });
      }
      var Pn = v(_t, 2);
      bf(Pn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(m);
        },
        get candidate() {
          return n(c);
        },
        get busy() {
          return n(k);
        },
        onfiles: We
      });
      var Ht = v(Pn, 2);
      {
        var yn = (Tt) => {
          var tn = Rp(), er = d(tn), Xt = d(er), Zt = v(er, 2), Tr = d(Zt), Qr = v(Zt, 2), Wa = v(Qr, 2), Ya = d(Wa);
          {
            var Ga = (tr) => {
              var Mr = In("already excluded — nothing left to write");
              y(tr, Mr);
            }, ki = (tr) => {
              var Mr = In();
              j((Si) => R(Mr, `one exclude rule each, at the end of the order${Si ?? ""}`), [
                () => n(Ce).length < n(u).size ? ` · ${Ue(n(u).size - n(Ce).length)} already excluded, skipped` : ""
              ]), y(tr, Mr);
            };
            V(Ya, (tr) => {
              n(Ce).length ? tr(ki, -1) : tr(Ga);
            });
          }
          j(
            (tr, Mr) => {
              R(Xt, `${tr ?? ""} ticked`), Zt.disabled = n(_) || !n(Ce).length, R(Tr, Mr), Qr.disabled = n(_);
            },
            [
              () => Ue(n(u).size),
              () => n(_) ? "saving…" : `Exclude ${Ue(n(Ce).length)}`
            ]
          ), ee("click", Zt, P), ee("click", Qr, ot), y(Tt, tn);
        };
        V(Ht, (Tt) => {
          n(u).size && Tt(yn);
        });
      }
      var Qn = v(Ht, 2);
      oh(Qn, {
        get candidate() {
          return n(c);
        },
        get screen() {
          return n(D);
        },
        get saving() {
          return n(_);
        },
        onedit: Nt,
        onconfirm: U,
        onclear: St
      });
      var $n = v(Qn, 2);
      {
        var Sr = (Tt) => {
          var tn = Pp(), er = d(tn);
          j((Xt, Zt) => R(er, `${Xt ?? ""}${Zt ?? ""} loaded${n(C).exhausted ? " · all of them" : ""}${n(C).loading ? " · loading…" : ""} `), [
            () => Ue(n(C).count),
            () => n(C).total ? " of " + Ue(n(C).total) : ""
          ]), y(Tt, tn);
        }, Er = (Tt) => {
          var tn = Cp();
          y(Tt, tn);
        };
        V($n, (Tt) => {
          n(he) ? Tt(Sr) : n(D).sheet === !1 && Tt(Er, 1);
        });
      }
      j(() => {
        R(nt, `${n(D).id ?? ""} · ${n(D).title ?? ""}`), R(Yt, n(D).blurb);
      }), y(x, $);
    };
    V($s, (x) => {
      n(a) === "triage" && x(vi);
    });
  }
  var eo = v($s, 2);
  {
    var hi = (x) => {
      var $ = Mn(), pe = Fe($);
      ys(pe, () => n(a), (nt) => {
        {
          let ut = /* @__PURE__ */ H(() => n(a) === "grid" ? null : n(p)?.page_paths ?? null), Yt = /* @__PURE__ */ H(() => n(a) === "triage"), an = /* @__PURE__ */ H(() => n(a) === "grid" && n(ne)), Rt = /* @__PURE__ */ H(() => n(a) === "grid" ? n(Se) : "plain"), _t = /* @__PURE__ */ H(() => !n(N)), en = /* @__PURE__ */ H(() => n(a) === "grid" ? It : null);
          Fn(
            $o(nt, {
              get key() {
                return n(Pe);
              },
              fetchPage: Ge,
              get total() {
                return n(ut);
              },
              get triage() {
                return n(Yt);
              },
              get excludedDirs() {
                return n(Ye);
              },
              get selecting() {
                return n(an);
              },
              get selectedKeys() {
                return n(ge);
              },
              get look() {
                return n(Rt);
              },
              get active() {
                return n(_t);
              },
              get onMenu() {
                return n(en);
              },
              onActivate: Ie,
              onOverride: Ne,
              onExcludeFolder: be,
              onSweepStart: lt,
              onSweepMove: Je,
              onSweepEnd: wt,
              onState: (Pn) => b(C, { ...n(C), ...et(Pn) }, !0)
            }),
            (Pn) => b(J, Pn, !0),
            () => n(J)
          );
        }
      }), y(x, $);
    };
    V(eo, (x) => {
      (n(he) || n(a) === "grid") && x(hi);
    });
  }
  var to = v(eo, 2);
  {
    var pi = (x) => {
      var $ = jp(), pe = d($);
      {
        var nt = (Rt) => {
          var _t = Lp(), en = v(Fe(_t), 2);
          ee("click", en, Vn), y(Rt, _t);
        }, ut = (Rt) => {
          var _t = Np(), en = v(Fe(_t), 2);
          ee("click", en, () => b(G, {}, !0)), y(Rt, _t);
        }, Yt = /* @__PURE__ */ H(() => Object.values(n(G)).some((Rt) => Rt.length)), an = (Rt) => {
          var _t = Ip(), en = v(Fe(_t), 2);
          ee("click", en, () => location.assign("/add")), y(Rt, _t);
        };
        V(pe, (Rt) => {
          n(N) ? Rt(nt) : n(Yt) ? Rt(ut, 1) : Rt(an, -1);
        });
      }
      y(x, $);
    };
    V(to, (x) => {
      n(a) === "grid" && n(X).total === 0 && !n(X).loading && x(pi);
    });
  }
  var gi = v(to, 2);
  {
    var _i = (x) => {
      {
        let $ = /* @__PURE__ */ H(() => JSON.stringify(n(ke)));
        Fn(
          $o(x, {
            get key() {
              return n($);
            },
            fetchPage: Jn,
            get look() {
              return n(Se);
            },
            onMenu: It,
            onActivate: Ie,
            onState: (pe) => b(Y, { ...n(Y), ...et(pe) }, !0)
          }),
          (pe) => b(B, pe, !0),
          () => n(B)
        );
      }
    };
    V(gi, (x) => {
      n(N) && x(_i);
    });
  }
  var no = v(Ua, 2);
  {
    var bi = (x) => {
      {
        let $ = /* @__PURE__ */ H(() => n(N) ? null : (pe) => gt(pe, n(L).at));
        Fv(x, {
          get frames() {
            return n(L).frames;
          },
          get cover() {
            return n(L).cover;
          },
          get origin() {
            return n(L).origin;
          },
          get prints() {
            return n(L).prints;
          },
          get name() {
            return n(L).name;
          },
          get still() {
            return n(L).still;
          },
          get fixing() {
            return n(Q);
          },
          onfix: Te,
          caption: lr,
          get onsameday() {
            return n($);
          },
          get back() {
            return n(At);
          },
          get forward() {
            return n(yt);
          },
          onstep: F,
          onreveal: I,
          onclose: S
        });
      }
    };
    V(no, (x) => {
      n(L) && x(bi);
    });
  }
  var ro = v(no, 2);
  {
    var mi = (x) => {
      {
        let $ = /* @__PURE__ */ H(() => wn(n(le)));
        Gl(x, {
          get x() {
            return n(le).x;
          },
          get y() {
            return n(le).y;
          },
          get items() {
            return n($);
          },
          onclose: () => b(le, null)
        });
      }
    };
    V(ro, (x) => {
      n(le) && x(mi);
    });
  }
  var Ka = v(ro, 2);
  let ao;
  var so = d(Ka);
  {
    var wi = (x) => {
      {
        let $ = /* @__PURE__ */ H(() => n(E)?.text), pe = /* @__PURE__ */ H(() => n(E)?.retries.size ? { label: "Try again", run: Oe } : null);
        el(x, {
          error: !0,
          get text() {
            return n($);
          },
          get action() {
            return n(pe);
          },
          onclose: () => b(E, null)
        });
      }
    };
    V(so, (x) => {
      n(E) && x(wi);
    });
  }
  var yi = v(so, 2);
  {
    var xi = (x) => {
      var $ = Mn(), pe = Fe($);
      ys(pe, () => n(A), (nt) => {
        {
          let ut = /* @__PURE__ */ H(() => n(A)?.text), Yt = /* @__PURE__ */ H(() => n(A)?.undo ? { label: "Undo", run: n(A).undo } : null);
          el(nt, {
            get text() {
              return n(ut);
            },
            get action() {
              return n(Yt);
            },
            onclose: () => b(A, null)
          });
        }
      }), y(x, $);
    };
    V(yi, (x) => {
      n(A) && x(xi);
    });
  }
  j(() => {
    Zs = Re(Ua, 1, "shell", null, Zs, { bare: n(a) === "grid" }), ao = Re(Ka, 1, "status", null, ao, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(L) || n(ne) && !n(N))
    });
  }), ee("pointerdown", Ka, (x) => x.stopPropagation()), y(e, Xs), vt();
}
mt(["click", "pointerdown"]);
id();
Hs();
$c(location.pathname === "/add" ? lf : Fp, { target: document.getElementById("app") });
