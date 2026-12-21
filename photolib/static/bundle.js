var as = Array.isArray, Fo = Array.prototype.indexOf, ar = Array.prototype.includes, br = Array.from, Do = Object.defineProperty, pa = Object.getOwnPropertyDescriptor, qo = Object.getOwnPropertyDescriptors, Bo = Object.prototype, Ho = Array.prototype, pl = Object.getPrototypeOf, Ns = Object.isExtensible;
function Yo(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Ko(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function gl() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function Uo(e, t, a = !1) {
  return e === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ga(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const a = [];
  for (const r of e)
    if (a.push(r), a.length === t) break;
  return a;
}
const kt = 2, ba = 4, mr = 8, _l = 1 << 24, Xt = 16, Qt = 32, An = 64, Dr = 128, Jt = 512, ht = 1024, pt = 2048, on = 4096, Nt = 8192, Bt = 16384, ta = 32768, qr = 1 << 25, Dn = 65536, rr = 1 << 17, Wo = 1 << 18, xa = 1 << 19, Go = 1 << 20, vn = 1 << 25, $n = 65536, sr = 1 << 21, _a = 1 << 22, Fn = 1 << 23, Xn = Symbol("$state"), Vo = Symbol("legacy props"), Xo = Symbol(""), bl = Symbol("attributes"), Br = Symbol("class"), Hr = Symbol("style"), Yr = Symbol("text"), $a = Symbol("form reset"), Ha = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Jo = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Qo(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Zo() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function $o(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ei(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ti() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ni(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ai() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ri(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function si() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function li() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function oi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ii() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ci = 1, ui = 2, ml = 4, di = 8, fi = 16, vi = 1, hi = 4, pi = 8, gi = 16, _i = 1, bi = 2, mi = 4, wi = 1, yi = 2, vt = Symbol("uninitialized"), ki = "http://www.w3.org/1999/xhtml";
function xi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Si() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ei() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function wl(e) {
  return e === this.v;
}
function Mi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function yl(e) {
  return !Mi(e, this.v);
}
let At = null;
function ma(e) {
  At = e;
}
function Ve(e, t = !1, a) {
  At = {
    p: At,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Fe
    ),
    l: null
  };
}
function Xe(e) {
  var t = (
    /** @type {ComponentContext} */
    At
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Dl(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, At = t.p, e ?? /** @type {T} */
  {};
}
function kl() {
  return !0;
}
let Wn = [];
function xl() {
  var e = Wn;
  Wn = [], Ko(e);
}
function rn(e) {
  if (Wn.length === 0 && !Ia) {
    var t = Wn;
    queueMicrotask(() => {
      t === Wn && xl();
    });
  }
  Wn.push(e);
}
function Ti() {
  for (; Wn.length > 0; )
    xl();
}
function Sl(e) {
  var t = Fe;
  if (t === null)
    return Be.f |= Fn, e;
  if ((t.f & ta) === 0 && (t.f & ba) === 0)
    throw e;
  zn(e, t);
}
function zn(e, t) {
  if (!(t !== null && (t.f & Bt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Dr) !== 0) {
        if ((t.f & ta) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (a) {
          e = a;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const Ai = -7169;
function st(e, t) {
  e.f = e.f & Ai | t;
}
function rs(e) {
  (e.f & Jt) !== 0 || e.deps === null ? st(e, ht) : st(e, on);
}
function El(e) {
  if (e !== null)
    for (const t of e)
      (t.f & kt) === 0 || (t.f & $n) === 0 || (t.f ^= $n, El(
        /** @type {Derived} */
        t.deps
      ));
}
function Ml(e, t, a) {
  (e.f & pt) !== 0 ? t.add(e) : (e.f & on) !== 0 && a.add(e), El(e.deps), st(e, ht);
}
let Va = !1;
function Pi(e) {
  var t = Va;
  try {
    return Va = !1, [e(), Va];
  } finally {
    Va = t;
  }
}
function Ri(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, rn(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let Ls = !1;
function Ci() {
  Ls || (Ls = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[$a]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Oi(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  Ka(() => {
    for (var l of t)
      e.removeEventListener(l, a);
  });
}
function bn(e) {
  var t = Be, a = Fe;
  Zt(null), _n(null);
  try {
    return e();
  } finally {
    Zt(t), _n(a);
  }
}
function ji(e, t, a, r = a) {
  e.addEventListener(t, () => bn(a));
  const s = (
    /** @type {any} */
    e[$a]
  );
  s ? e[$a] = () => {
    s(), r(!0);
  } : e[$a] = () => r(!0), Ci();
}
function Ni(e) {
  let t = 0, a = ea(0), r;
  return () => {
    cs() && (n(a), wr(() => (t === 0 && (r = Ot(() => e(() => za(a)))), t += 1, () => {
      rn(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, za(a));
      });
    })));
  };
}
var Li = Dn | xa;
function Ii(e, t, a, r) {
  new zi(e, t, a, r);
}
class zi {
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
  #a = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #o;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #l = null;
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
  #b = Ni(() => (this.#d = ea(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#o = (l) => {
      var o = (
        /** @type {Effect} */
        Fe
      );
      o.b = this, o.f |= Dr, r(l);
    }, this.parent = /** @type {Effect} */
    Fe.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#r = Ua(() => {
      this.#v();
    }, Li);
  }
  #_() {
    try {
      this.#l = Gt(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#m(t);
    rn(s), a && (this.#i = Gt(() => {
      a(
        this.#e,
        () => t,
        () => r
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
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Ei();
        return;
      }
      a = !0, r && ii(), this.#i !== null && Qn(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (o) {
        zn(o, this.#r && this.#r.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Gt(() => t(this.#e)), rn(() => {
      var a = this.#s = document.createDocumentFragment(), r = Tn();
      a.append(r), this.#l = this.#h(() => Gt(() => this.#o(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Qn(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ie
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = Gt(() => {
        this.#o(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        ds(this.#l, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Gt(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ie
        );
    } catch (a) {
      this.error(a);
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
    Ml(t, this.#f, this.#g);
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
    var a = Fe, r = Be, s = At;
    _n(this.#r), Zt(this.#r), ma(this.#r.ctx);
    try {
      return qn.ensure(), t();
    } catch (l) {
      return Sl(l), null;
    } finally {
      _n(a), Zt(r), ma(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#n && Qn(this.#n, () => {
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
  update_pending_count(t, a) {
    this.#x(t, a), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, rn(() => {
      this.#u = !1, this.#d && wa(this.#d, this.#p);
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
    Ie?.is_fork ? (this.#l && Ie.skip_effect(this.#l), this.#n && Ie.skip_effect(this.#n), this.#i && Ie.skip_effect(this.#i), Ie.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Ft(this.#l), this.#l = null), this.#n && (Ft(this.#n), this.#n = null), this.#i && (Ft(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: l, invoke_onerror: o } = this.#m(s);
      o(), a && (this.#i = this.#h(() => {
        try {
          return Gt(() => {
            var c = (
              /** @type {Effect} */
              Fe
            );
            c.b = this, c.f |= Dr, a(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return zn(
            c,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    rn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        zn(l, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (l) => zn(l, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Fi(e, t, a, r) {
  const s = Da;
  var l = e.filter((p) => !p.settled), o = t.map(s);
  if (a.length === 0 && l.length === 0) {
    r(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    Fe
  ), i = Di(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((p) => p.promise)) : null;
  function f(p) {
    if ((c.f & Bt) === 0) {
      i();
      try {
        r([...o, ...p]);
      } catch (k) {
        zn(k, c);
      }
      lr();
    }
  }
  var _ = Tl();
  if (a.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function h() {
    Promise.all(a.map((p) => /* @__PURE__ */ qi(p))).then(f).catch((p) => zn(p, c)).finally(_);
  }
  d ? d.then(() => {
    i(), h(), lr();
  }) : h();
}
function Di() {
  var e = (
    /** @type {Effect} */
    Fe
  ), t = Be, a = At, r = (
    /** @type {Batch} */
    Ie
  );
  return function(l = !0) {
    _n(e), Zt(t), ma(a), l && (e.f & Bt) === 0 && (r?.activate(), r?.apply());
  };
}
function lr(e = !0) {
  _n(null), Zt(null), ma(null), e && Ie?.deactivate();
}
function Tl() {
  var e = (
    /** @type {Effect} */
    Fe
  ), t = e.b, a = (
    /** @type {Batch} */
    Ie
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, e), () => {
    t?.update_pending_count(-1, a), a.decrement(r, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Da(e) {
  var t = kt | pt;
  return Fe !== null && (Fe.f |= xa), {
    ctx: At,
    deps: null,
    effects: null,
    equals: wl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      vt
    ),
    wv: 0,
    parent: Fe,
    ac: null
  };
}
const Ca = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function qi(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    Fe
  );
  r === null && Zo();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ea(
    /** @type {V} */
    vt
  ), o = !Be, c = /* @__PURE__ */ new Set();
  return nc(() => {
    var i = (
      /** @type {Effect} */
      Fe
    ), d = gl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (p) => {
        p !== Ha && d.reject(p);
      }).finally(lr);
    } catch (p) {
      d.reject(p), lr();
    }
    var f = (
      /** @type {Batch} */
      Ie
    );
    if (o) {
      if ((i.f & ta) !== 0)
        var _ = Tl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        f.async_deriveds.get(i)?.reject(Ca);
      else
        for (const p of c.values())
          p.reject(Ca);
      c.add(d), f.async_deriveds.set(i, d);
    }
    const h = (p, k = void 0) => {
      _?.(), c.delete(d), k !== Ca && (f.activate(), k ? (l.f |= Fn, wa(l, k)) : ((l.f & Fn) !== 0 && (l.f ^= Fn), wa(l, p)), f.deactivate());
    };
    d.promise.then(h, (p) => h(null, p || "unknown"));
  }), Ka(() => {
    for (const i of c)
      i.reject(Ca);
  }), new Promise((i) => {
    function d(f) {
      function _() {
        f === s ? i(l) : d(s);
      }
      f.then(_, _);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(e) {
  const t = /* @__PURE__ */ Da(e);
  return Kl(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Da(e);
  return t.equals = yl, t;
}
function Bi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var a = 0; a < t.length; a += 1)
      Ft(
        /** @type {Effect} */
        t[a]
      );
  }
}
function ls(e) {
  var t, a = Fe, r = e.parent;
  if (!Pn && r !== null && e.v !== vt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Bt | Nt)) !== 0)
    return xi(), e.v;
  _n(r);
  try {
    e.f &= ~$n, Bi(e), t = Vl(e);
  } finally {
    _n(a);
  }
  return t;
}
function Al(e) {
  var t = ls(e);
  if (!e.equals(t) && (e.wv = Wl(), (!Ie?.is_fork || e.deps === null) && (Ie !== null ? (Ie.capture(e, t, !0), Kr?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    st(e, ht);
    return;
  }
  Pn || (sn !== null ? (cs() || Ie?.is_fork) && sn.set(e, t) : rs(e));
}
function Hi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Ha), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), qa(t, 0), us(t));
}
function Pl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && ya(t);
}
let Er = null, ia = null, Ie = null, Kr = null, sn = null, Ur = null, Ia = !1, Mr = !1, va = null, er = null;
var Is = 0;
let Yi = 1;
class qn {
  id = Yi++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #a = null;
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
  #o = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #l = 0;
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
    ia === null ? Er = ia = this : (ia.#t = this, this.#a = ia), ia = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const r of this.#n.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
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
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        st(s, pt), a(s);
      for (s of r.m)
        st(s, on), a(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Is++ > 1e3 && (this.#h(), Ui());
    for (const i of this.#c)
      this.#u.delete(i), st(i, pt), this.schedule(i);
    for (const i of this.#u)
      st(i, on), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = va = [], r = [], s = er = [];
    for (const i of t)
      try {
        this.#y(i, a, r);
      } catch (d) {
        throw Ol(i), this.#b() || this.discard(), d;
      }
    if (Ie = null, s.length > 0) {
      var l = qn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (va = null, er = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [i, d] of this.#f)
        Cl(i, d);
      s.length > 0 && /** @type {unknown} */
      Ie.#_();
      return;
    }
    const o = this.#m();
    if (o) {
      this.#v(r), this.#v(a), o.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#o) i(this);
    this.#o.clear(), Kr = this, zs(r), zs(a), Kr = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ie
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((d) => !i.#s.includes(d)));
      } else
        c = this;
    c !== null && c.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, a, r) {
    t.f ^= ht;
    for (var s = t.first; s !== null; ) {
      var l = s.f, o = (l & (Qt | An)) !== 0, c = o && (l & ht) !== 0, i = c || (l & Nt) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        o ? s.f ^= ht : (l & ba) !== 0 ? a.push(s) : Wa(s) && ((l & Xt) !== 0 && this.#u.add(s), ya(s));
        var d = s.first;
        if (d !== null) {
          s = d;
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
    for (var t = this.#a; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#a;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #k(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(r);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & kt) !== 0 && (r.f & (pt | on)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & kt) !== 0)
            a(
              /** @type {Derived} */
              c
            );
          else {
            var o = (
              /** @type {Effect} */
              c
            );
            l & (_a | Xt) && !this.async_deriveds.has(o) && (this.#u.delete(o), st(o, pt), this.schedule(o));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Ie = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Ml(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== vt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Fn) === 0 && (this.current.set(t, [a, r]), sn?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Ie = this;
  }
  deactivate() {
    Ie = null, sn = null;
  }
  flush() {
    try {
      Mr = !0, Ie = this, this.#_();
    } finally {
      Is = 0, Ur = null, va = null, er = null, Mr = !1, Ie = null, sn = null, Jn.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Ca);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let _ = Er; _ !== null; _ = _.#t) {
      var t = _.id < this.id, a = [];
      for (const [h, [p, k]] of this.current) {
        if (_.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(h)[0]
          );
          if (t && p !== r)
            _.current.set(h, [p, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const k = _.async_deriveds.get(h);
          k && p.promise.then(k.resolve).catch(k.reject);
        }
      var s = [..._.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        _.current.get(h)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var l = s.filter((h) => !this.current.has(h));
        if (l.length === 0)
          t && _.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#g)
              _.unskip_effect(h, (p) => {
                (p.f & (Xt | _a)) !== 0 ? _.schedule(p) : _.#v([p]);
              });
          _.activate();
          var o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of a)
            Rl(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([h, p]) => {
            const k = this.current.get(h);
            return k ? k[0] !== p[0] || k[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#p)
              (h.f & (Bt | Nt | rr)) === 0 && os(h, d, c) && ((h.f & (_a | Xt)) !== 0 ? (st(h, pt), _.schedule(h)) : _.#c.add(h));
          if (_.#s.length > 0 && !_.#d) {
            _.apply();
            for (var f of _.#s)
              _.#y(f, [], []);
            _.#s = [];
          }
          _.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#l += 1, t) {
      let r = this.#n.get(a) ?? 0;
      this.#n.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#l -= 1, t) {
      let r = this.#n.get(a) ?? 0;
      r === 1 ? this.#n.delete(a) : this.#n.set(a, r - 1);
    }
    this.#d || (this.#d = !0, rn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#o.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= gl()).promise;
  }
  static ensure() {
    if (Ie === null) {
      const t = Ie = new qn();
      !Mr && !Ia && rn(() => {
        t.#e || t.flush();
      });
    }
    return Ie;
  }
  apply() {
    {
      sn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ur = t, t.b?.is_pending && (t.f & (ba | mr | _l)) !== 0 && (t.f & ta) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (va !== null && a === Fe && (Be === null || (Be.f & kt) === 0))
        return;
      if ((r & (An | Qt)) !== 0) {
        if ((r & ht) === 0)
          return;
        a.f ^= ht;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#a, a = this.#t;
      t === null ? Er = a : t.#t = a, a === null ? ia = t : a.#a = t, this.linked = !1;
    }
  }
}
function Ki(e) {
  var t = Ia;
  Ia = !0;
  try {
    for (var a; ; ) {
      if (Ti(), Ie === null)
        return (
          /** @type {T} */
          a
        );
      Ie.flush();
    }
  } finally {
    Ia = t;
  }
}
function Ui() {
  try {
    ai();
  } catch (e) {
    zn(e, Ur);
  }
}
let wn = null;
function zs(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (Bt | Nt)) === 0 && Wa(r) && (wn = /* @__PURE__ */ new Set(), ya(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Bl(r), wn?.size > 0)) {
        Jn.clear();
        for (const s of wn) {
          if ((s.f & (Bt | Nt)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            wn.has(o) && (wn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Bt | Nt)) === 0 && ya(i);
          }
        }
        wn.clear();
      }
    }
    wn = null;
  }
}
function Rl(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & kt) !== 0 ? Rl(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (l & (_a | Xt)) !== 0 && (l & pt) === 0 && os(s, t, r) && (st(s, pt), is(
        /** @type {Effect} */
        s
      ));
    }
}
function os(e, t, a) {
  const r = a.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ar.call(t, s))
        return !0;
      if ((s.f & kt) !== 0 && os(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(e, !1), !1;
}
function is(e) {
  Ie.schedule(e);
}
function Cl(e, t) {
  if (!((e.f & Qt) !== 0 && (e.f & ht) !== 0)) {
    (e.f & pt) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), st(e, ht);
    for (var a = e.first; a !== null; )
      Cl(a, t), a = a.next;
  }
}
function Ol(e) {
  st(e, ht);
  for (var t = e.first; t !== null; )
    Ol(t), t = t.next;
}
let or = /* @__PURE__ */ new Set();
const Jn = /* @__PURE__ */ new Map();
let jl = !1;
function ea(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: wl,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const a = ea(e);
  return Kl(a), a;
}
// @__NO_SIDE_EFFECTS__
function Wi(e, t = !1, a = !0) {
  const r = ea(e);
  return t || (r.equals = yl), r;
}
function w(e, t, a = !1) {
  Be !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (Be.f & rr) !== 0) && kl() && (Be.f & (kt | Xt | _a | rr)) !== 0 && (hn === null || !hn.has(e)) && oi();
  let r = a ? We(t) : t;
  return wa(e, r, er);
}
function wa(e, t, a = null) {
  if (!e.equals(t)) {
    Jn.set(e, Pn ? t : e.v);
    var r = qn.ensure();
    if (r.capture(e, t), (e.f & kt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & pt) !== 0 && ls(s), sn === null && rs(s);
    }
    e.wv = Wl(), Nl(e, pt, a), Fe !== null && (Fe.f & ht) !== 0 && (Fe.f & (Qt | An)) === 0 && (Ut === null ? sc([e]) : Ut.push(e)), !r.is_fork && or.size > 0 && !jl && Gi();
  }
  return t;
}
function Gi() {
  jl = !1;
  for (const e of or) {
    (e.f & ht) !== 0 && st(e, on);
    let t;
    try {
      t = Wa(e);
    } catch {
      t = !0;
    }
    t && ya(e);
  }
  or.clear();
}
function Vi(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return w(e, a), r;
}
function za(e) {
  w(e, e.v + 1);
}
function Nl(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, l = 0; l < s; l++) {
      var o = r[l], c = o.f, i = (c & pt) === 0;
      if (i && st(o, t), (c & rr) !== 0)
        or.add(
          /** @type {Effect} */
          o
        );
      else if ((c & kt) !== 0) {
        var d = (
          /** @type {Derived} */
          o
        );
        sn?.delete(d), (c & $n) === 0 && (c & Jt && (Fe === null || (Fe.f & sr) === 0) && (o.f |= $n), Nl(d, on, a));
      } else if (i) {
        var f = (
          /** @type {Effect} */
          o
        );
        (c & Xt) !== 0 && wn !== null && wn.add(f), a !== null ? a.push(f) : is(f);
      }
    }
}
function We(e) {
  if (typeof e != "object" || e === null || Xn in e)
    return e;
  const t = pl(e);
  if (t !== Bo && t !== Ho)
    return e;
  var a = /* @__PURE__ */ new Map(), r = as(e), s = /* @__PURE__ */ X(0), l = Zn, o = (c) => {
    if (Zn === l)
      return c();
    var i = Be, d = Zn;
    Zt(null), qs(l);
    var f = c();
    return Zt(i), qs(d), f;
  };
  return r && a.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && si();
        var f = a.get(i);
        return f === void 0 ? o(() => {
          var _ = /* @__PURE__ */ X(d.value);
          return a.set(i, _), _;
        }) : w(f, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = a.get(i);
        if (d === void 0) {
          if (i in c) {
            const f = o(() => /* @__PURE__ */ X(vt));
            a.set(i, f), za(s);
          }
        } else
          w(d, vt), za(s);
        return !0;
      },
      get(c, i, d) {
        if (i === Xn)
          return e;
        var f = a.get(i), _ = i in c;
        if (f === void 0 && (!_ || pa(c, i)?.writable) && (f = o(() => {
          var p = We(_ ? c[i] : vt), k = /* @__PURE__ */ X(p);
          return k;
        }), a.set(i, f)), f !== void 0) {
          var h = n(f);
          return h === vt ? void 0 : h;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var f = a.get(i);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = a.get(i), h = _?.v;
          if (_ !== void 0 && h !== vt)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return d;
      },
      has(c, i) {
        if (i === Xn)
          return !0;
        var d = a.get(i), f = d !== void 0 && d.v !== vt || Reflect.has(c, i);
        if (d !== void 0 || Fe !== null && (!f || pa(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var h = f ? We(c[i]) : vt, p = /* @__PURE__ */ X(h);
            return p;
          }), a.set(i, d));
          var _ = n(d);
          if (_ === vt)
            return !1;
        }
        return f;
      },
      set(c, i, d, f) {
        var _ = a.get(i), h = i in c;
        if (r && i === "length")
          for (var p = d; p < /** @type {Source<number>} */
          _.v; p += 1) {
            var k = a.get(p + "");
            k !== void 0 ? w(k, vt) : p in c && (k = o(() => /* @__PURE__ */ X(vt)), a.set(p + "", k));
          }
        if (_ === void 0)
          (!h || pa(c, i)?.writable) && (_ = o(() => /* @__PURE__ */ X(void 0)), w(_, We(d)), a.set(i, _));
        else {
          h = _.v !== vt;
          var x = o(() => We(d));
          w(_, x);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(f, d), !h) {
          if (r && typeof i == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), T = Number(i);
            Number.isInteger(T) && T >= y.v && w(y, T + 1);
          }
          za(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((_) => {
          var h = a.get(_);
          return h === void 0 || h.v !== vt;
        });
        for (var [d, f] of a)
          f.v !== vt && !(d in c) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        li();
      }
    }
  );
}
function Fs(e) {
  try {
    if (e !== null && typeof e == "object" && Xn in e)
      return e[Xn];
  } catch {
  }
  return e;
}
function Xi(e, t) {
  return Object.is(Fs(e), Fs(t));
}
var jt, Ll, Il, zl;
function Ji() {
  if (jt === void 0) {
    jt = window, Ll = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    Il = pa(t, "firstChild").get, zl = pa(t, "nextSibling").get, Ns(e) && (e[Br] = void 0, e[bl] = null, e[Hr] = void 0, e.__e = void 0), Ns(a) && (a[Yr] = void 0);
  }
}
function Tn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ir(e) {
  return (
    /** @type {TemplateNode | null} */
    Il.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ya(e) {
  return (
    /** @type {TemplateNode | null} */
    zl.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ ir(e);
}
function ze(e, t = !1) {
  {
    var a = /* @__PURE__ */ ir(e);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Ya(a) : a;
  }
}
function v(e, t = 1, a = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Ya(r);
  return r;
}
function Qi(e) {
  e.textContent = "";
}
function Fl() {
  return !1;
}
function Zi(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function $i(e) {
  Fe === null && (Be === null && ni(), ti()), Pn && ei();
}
function ec(e, t) {
  var a = t.last;
  a === null ? t.last = t.first = e : (a.next = e, e.prev = a, t.last = e);
}
function Cn(e, t) {
  var a = Fe;
  a !== null && (a.f & Nt) !== 0 && (e |= Nt);
  var r = {
    ctx: At,
    deps: null,
    nodes: null,
    f: e | pt | Jt,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Ie?.register_created_effect(r);
  var s = r;
  if ((e & ba) !== 0)
    va !== null ? va.push(r) : qn.ensure().schedule(r);
  else if (t !== null) {
    try {
      ya(r);
    } catch (o) {
      throw Ft(r), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & xa) === 0 && (s = s.first, (e & Xt) !== 0 && (e & Dn) !== 0 && s !== null && (s.f |= Dn));
  }
  if (s !== null && (s.parent = a, a !== null && ec(s, a), Be !== null && (Be.f & kt) !== 0 && (e & An) === 0)) {
    var l = (
      /** @type {Derived} */
      Be
    );
    (l.effects ??= []).push(s);
  }
  return r;
}
function cs() {
  return Be !== null && !ln;
}
function Ka(e) {
  const t = Cn(mr, null);
  return st(t, ht), t.teardown = e, t;
}
function wt(e) {
  $i();
  var t = (
    /** @type {Effect} */
    Fe.f
  ), a = !Be && (t & Qt) !== 0 && At !== null && !At.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      At
    );
    (r.e ??= []).push(e);
  } else
    return Dl(e);
}
function Dl(e) {
  return Cn(ba | Go, e);
}
function tc(e) {
  qn.ensure();
  const t = Cn(An | xa, e);
  return (a = {}) => new Promise((r) => {
    a.outro ? Qn(t, () => {
      Ft(t), r(void 0);
    }) : (Ft(t), r(void 0));
  });
}
function Sa(e) {
  return Cn(ba, e);
}
function nc(e) {
  return Cn(_a | xa, e);
}
function wr(e, t = 0) {
  return Cn(mr | t, e);
}
function L(e, t = [], a = [], r = []) {
  Fi(r, t, a, (s) => {
    Cn(mr, () => {
      e(...s.map(n));
    });
  });
}
function Ua(e, t = 0) {
  var a = Cn(Xt | t, e);
  return a;
}
function Gt(e) {
  return Cn(Qt | xa, e);
}
function ql(e) {
  var t = e.teardown;
  if (t !== null) {
    const a = Pn, r = Be;
    Ds(!0), Zt(null);
    try {
      t.call(null);
    } finally {
      Ds(a), Zt(r);
    }
  }
}
function us(e, t = !1) {
  var a = e.first;
  for (e.first = e.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && bn(() => {
      s.abort(Ha);
    });
    var r = a.next;
    (a.f & An) !== 0 ? a.parent = null : Ft(a, t), a = r;
  }
}
function ac(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & Qt) === 0 && Ft(t), t = a;
  }
}
function Ft(e, t = !0) {
  var a = !1;
  (t || (e.f & Wo) !== 0) && e.nodes !== null && e.nodes.end !== null && (rc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qr, us(e, t && !a), qa(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  ql(e), e.f ^= qr, e.f |= Bt;
  var s = e.parent;
  s !== null && s.first !== null && Bl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function rc(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ Ya(e);
    e.remove(), e = a;
  }
}
function Bl(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function Qn(e, t, a = !0) {
  var r = [];
  Hl(e, r, !0);
  var s = () => {
    a && Ft(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var o = () => --l || s();
    for (var c of r)
      c.out(o);
  } else
    s();
}
function Hl(e, t, a) {
  if ((e.f & Nt) === 0) {
    e.f ^= Nt;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const c of r)
        (c.is_global || a) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & An) === 0) {
        var o = (s.f & Dn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Qt) !== 0 && (e.f & Xt) !== 0;
        Hl(s, t, o ? a : !1);
      }
      s = l;
    }
  }
}
function cr(e) {
  Yl(e, !0);
}
function Yl(e, t) {
  if ((e.f & Nt) !== 0) {
    e.f ^= Nt, (e.f & ht) === 0 && (st(e, pt), qn.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Dn) !== 0 || (a.f & Qt) !== 0;
      Yl(a, s ? t : !1), a = r;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l)
        (o.is_global || t) && o.in();
  }
}
function ds(e, t) {
  if (e.nodes)
    for (var a = e.nodes.start, r = e.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Ya(a);
      t.append(a), a = s;
    }
}
let tr = !1, Pn = !1;
function Ds(e) {
  Pn = e;
}
let Be = null, ln = !1;
function Zt(e) {
  Be = e;
}
let Fe = null;
function _n(e) {
  Fe = e;
}
let hn = null;
function Kl(e) {
  Be !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let zt = null, qt = 0, Ut = null;
function sc(e) {
  Ut = e;
}
let Ul = 1, Gn = 0, Zn = Gn;
function qs(e) {
  Zn = e;
}
function Wl() {
  return ++Ul;
}
function Wa(e) {
  var t = e.f;
  if ((t & pt) !== 0)
    return !0;
  if (t & kt && (e.f &= ~$n), (t & on) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      e.deps
    ), r = a.length, s = 0; s < r; s++) {
      var l = a[s];
      if (Wa(
        /** @type {Derived} */
        l
      ) && Al(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Jt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && st(e, ht);
  }
  return !1;
}
function Gl(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      (l.f & kt) !== 0 ? Gl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (a ? st(l, pt) : (l.f & ht) !== 0 && st(l, on), is(
        /** @type {Effect} */
        l
      ));
    }
}
function Vl(e) {
  var t = zt, a = qt, r = Ut, s = Be, l = hn, o = At, c = ln, i = Zn, d = e.f;
  zt = /** @type {null | Value[]} */
  null, qt = 0, Ut = null, Be = (d & (Qt | An)) === 0 ? e : null, hn = null, ma(e.ctx), ln = !1, Zn = ++Gn, e.ac !== null && (bn(() => {
    e.ac.abort(Ha);
  }), e.ac = null);
  try {
    e.f |= sr;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= ta;
    var h = e.deps, p = Ie?.is_fork;
    if (zt !== null) {
      var k;
      if (p || qa(e, qt), h !== null && qt > 0)
        for (h.length = qt + zt.length, k = 0; k < zt.length; k++)
          h[qt + k] = zt[k];
      else
        e.deps = h = zt;
      if (cs() && (e.f & Jt) !== 0)
        for (k = qt; k < h.length; k++)
          (h[k].reactions ??= []).push(e);
    } else !p && h !== null && qt < h.length && (qa(e, qt), h.length = qt);
    if (kl() && Ut !== null && !ln && h !== null && (e.f & (kt | on | pt)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ut.length; k++)
        Gl(
          Ut[k],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Gn++, s.deps !== null)
        for (let x = 0; x < a; x += 1)
          s.deps[x].rv = Gn;
      if (t !== null)
        for (const x of t)
          x.rv = Gn;
      Ut !== null && (r === null ? r = Ut : r.push(.../** @type {Source[]} */
      Ut));
    }
    return (e.f & Fn) !== 0 && (e.f ^= Fn), _;
  } catch (x) {
    return Sl(x);
  } finally {
    e.f ^= sr, zt = t, qt = a, Ut = r, Be = s, hn = l, ma(o), ln = c, Zn = i;
  }
}
function lc(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Fo.call(a, e);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & kt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (zt === null || !ar.call(zt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Jt) !== 0 && (l.f ^= Jt, l.f &= ~$n), l.v !== vt && rs(l), l.ac !== null && bn(() => {
      l.ac.abort(Ha), l.ac = null, st(l, pt);
    }), Hi(l), qa(l, 0);
  }
}
function qa(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      lc(e, a[r]);
}
function ya(e) {
  var t = e.f;
  if ((t & Bt) === 0) {
    st(e, ht);
    var a = Fe, r = tr;
    Fe = e, tr = (t & (Qt | An)) === 0;
    try {
      (t & (Xt | _l)) !== 0 ? ac(e) : us(e), ql(e);
      var s = Vl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ul;
      var l;
    } finally {
      tr = r, Fe = a;
    }
  }
}
async function ur() {
  await Promise.resolve(), Ki();
}
function n(e) {
  var t = e.f, a = (t & kt) !== 0;
  if (Be !== null && !ln) {
    var r = Fe !== null && (Fe.f & Bt) !== 0;
    if (!r && (hn === null || !hn.has(e))) {
      var s = Be.deps;
      if ((Be.f & sr) !== 0)
        e.rv < Gn && (e.rv = Gn, zt === null && s !== null && s[qt] === e ? qt++ : zt === null ? zt = [e] : zt.push(e));
      else {
        Be.deps ??= [], ar.call(Be.deps, e) || Be.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Be] : ar.call(l, Be) || l.push(Be);
      }
    }
  }
  if (Pn && Jn.has(e))
    return Jn.get(e);
  if (a) {
    var o = (
      /** @type {Derived} */
      e
    );
    if (Pn) {
      var c = o.v;
      return ((o.f & ht) === 0 && o.reactions !== null || Jl(o)) && (c = ls(o)), Jn.set(o, c), c;
    }
    var i = (o.f & Jt) === 0 && !ln && Be !== null && (tr || (Be.f & Jt) !== 0), d = (o.f & ta) === 0;
    Wa(o) && (i && (o.f |= Jt), Al(o)), i && !d && (Pl(o), Xl(o));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Fn) !== 0)
    throw e.v;
  return e.v;
}
function Xl(e) {
  if (e.f |= Jt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & kt) !== 0 && (t.f & Jt) === 0 && (Pl(
        /** @type {Derived} */
        t
      ), Xl(
        /** @type {Derived} */
        t
      ));
}
function Jl(e) {
  if (e.v === vt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Jn.has(t) || (t.f & kt) !== 0 && Jl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Ot(e) {
  var t = ln;
  try {
    return ln = !0, e();
  } finally {
    ln = t;
  }
}
const oc = ["touchstart", "touchmove"];
function ic(e) {
  return oc.includes(e);
}
const Oa = Symbol("events"), Ql = /* @__PURE__ */ new Set(), Wr = /* @__PURE__ */ new Set();
function cc(e, t, a, r = {}) {
  function s(l) {
    if (r.capture || Gr.call(t, l), !l.cancelBubble)
      return bn(() => a?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? rn(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function Tt(e, t, a, r, s) {
  var l = { capture: r, passive: s }, o = cc(e, t, a, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ka(() => {
    t.removeEventListener(e, o, l);
  });
}
function Q(e, t, a) {
  (t[Oa] ??= {})[e] = a;
}
function et(e) {
  for (var t = 0; t < e.length; t++)
    Ql.add(e[t]);
  for (var a of Wr)
    a(e);
}
let Bs = null;
function Gr(e) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Bs = e;
  var o = 0, c = Bs === e && e[Oa];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Oa] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    i <= d && (o = i);
  }
  if (l = /** @type {Element} */
  s[o] || e.target, l !== t) {
    Do(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || a;
      }
    });
    var f = Be, _ = Fe;
    Zt(null), _n(null);
    try {
      for (var h, p = []; l !== null && l !== t; ) {
        try {
          var k = l[Oa]?.[r];
          k != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && k.call(l, e);
        } catch (x) {
          h ? p.push(x) : h = x;
        }
        if (e.cancelBubble) break;
        o++, l = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (h) {
        for (let x of p)
          queueMicrotask(() => {
            throw x;
          });
        throw h;
      }
    } finally {
      e[Oa] = t, delete e.currentTarget, Zt(f), _n(_);
    }
  }
}
const uc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function dc(e) {
  return (
    /** @type {string} */
    uc?.createHTML(e) ?? e
  );
}
function fc(e) {
  var t = Zi("template");
  return t.innerHTML = dc(e.replaceAll("<!>", "<!---->")), t.content;
}
function dr(e, t) {
  var a = (
    /** @type {Effect} */
    Fe
  );
  a.nodes === null && (a.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var a = (t & wi) !== 0, r = (t & yi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = fc(l ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ir(s)));
    var o = (
      /** @type {TemplateNode} */
      r || Ll ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ir(o)
      ), i = (
        /** @type {TemplateNode} */
        o.lastChild
      );
      dr(c, i);
    } else
      dr(o, o);
    return o;
  };
}
function En(e = "") {
  {
    var t = Tn(e + "");
    return dr(t, t), t;
  }
}
function Mn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), a = Tn();
  return e.append(t, a), dr(t, a), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Vr = !0;
function E(e, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (e[Yr] ??= e.nodeValue) && (e[Yr] = a, e.nodeValue = `${a}`);
}
function vc(e, t) {
  return hc(e, t);
}
const Xa = /* @__PURE__ */ new Map();
function hc(e, { target: t, anchor: a, props: r = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  Ji();
  var i = void 0, d = tc(() => {
    var f = a ?? t.appendChild(Tn());
    Ii(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (p) => {
        Ve({});
        var k = (
          /** @type {ComponentContext} */
          At
        );
        l && (k.c = l), s && (r.$$events = s), Vr = o, i = e(p, r) || {}, Vr = !0, Xe();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), h = (p) => {
      for (var k = 0; k < p.length; k++) {
        var x = p[k];
        if (!_.has(x)) {
          _.add(x);
          var g = ic(x);
          for (const z of [t, document]) {
            var y = Xa.get(z);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Xa.set(z, y));
            var T = y.get(x);
            T === void 0 ? (z.addEventListener(x, Gr, { passive: g }), y.set(x, 1)) : y.set(x, T + 1);
          }
        }
      }
    };
    return h(br(Ql)), Wr.add(h), () => {
      for (var p of _)
        for (const g of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Xa.get(g)
          ), x = (
            /** @type {number} */
            k.get(p)
          );
          --x == 0 ? (g.removeEventListener(p, Gr), k.delete(p), k.size === 0 && Xa.delete(g)) : k.set(p, x);
        }
      Wr.delete(h), f !== a && f.parentNode?.removeChild(f);
    };
  });
  return pc.set(i, d), i;
}
let pc = /* @__PURE__ */ new WeakMap();
class fs {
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
  #a = /* @__PURE__ */ new Map();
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
  #o = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #l = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#a.get(a);
      if (r)
        cr(r), this.#o.delete(a);
      else {
        var s = this.#t.get(a);
        s && (cr(s.effect), this.#a.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [l, o] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(o);
        c && (Ft(c.effect), this.#t.delete(o));
      }
      for (const [l, o] of this.#a) {
        if (l === a || this.#o.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            ds(o, d), d.append(Tn()), this.#t.set(l, { effect: o, fragment: d });
          } else
            Ft(o);
          this.#o.delete(l), this.#a.delete(l);
        };
        this.#r || !r ? (this.#o.add(l), Qn(o, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Ft(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Ie
    ), s = Fl();
    if (a && !this.#a.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), o = Tn();
        l.append(o), this.#t.set(t, {
          effect: Gt(() => a(o)),
          fragment: l
        });
      } else
        this.#a.set(
          t,
          Gt(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [c, i] of this.#a)
        c === t ? r.unskip_effect(i) : r.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? r.unskip_effect(i.effect) : r.skip_effect(i.effect);
      r.oncommit(this.#l), r.ondiscard(this.#n);
    } else
      this.#l(r);
  }
}
function W(e, t, a = !1) {
  var r = new fs(e), s = a ? Dn : 0;
  function l(o, c) {
    r.ensure(o, c);
  }
  Ua(() => {
    var o = !1;
    t((c, i = 0) => {
      o = !0, l(i, c);
    }), o || l(-1, null);
  }, s);
}
const gc = Symbol("NaN");
function _c(e, t, a) {
  var r = new fs(e);
  Ua(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    gc), r.ensure(s, a);
  });
}
function kn(e, t) {
  return t;
}
function bc(e, t, a) {
  for (var r = [], s = t.length, l, o = t.length, c = 0; c < s; c++) {
    let _ = t[c];
    Qn(
      _,
      () => {
        if (l) {
          if (l.pending.delete(_), l.done.add(_), l.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Xr(e, br(l.done)), h.delete(l), h.size === 0 && (e.outrogroups = null);
          }
        } else
          o -= 1;
      },
      !1
    );
  }
  if (o === 0) {
    var i = r.length === 0 && a !== null;
    if (i) {
      var d = (
        /** @type {Element} */
        a
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      Qi(f), f.append(d), e.items.clear();
    }
    Xr(e, t, !i);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Xr(e, t, a = !0) {
  var r;
  if (e.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const o of e.pending.values())
      for (const c of o)
        r.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (r?.has(l)) {
      l.f |= vn;
      const o = document.createDocumentFragment();
      ds(l, o);
    } else
      Ft(t[s], a);
  }
}
var Hs;
function Ue(e, t, a, r, s, l = null) {
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & ml) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Tn());
  }
  var f = null, _ = /* @__PURE__ */ ss(() => {
    var z = a();
    return (
      /** @type {V[]} */
      as(z) ? z : z == null ? [] : br(z)
    );
  }), h, p = /* @__PURE__ */ new Map(), k = !0;
  function x(z) {
    (T.effect.f & Bt) === 0 && (T.pending.delete(z), T.fallback = f, mc(T, h, o, t, r), f !== null && (h.length === 0 ? (f.f & vn) === 0 ? cr(f) : (f.f ^= vn, ja(f, null, o)) : Qn(f, () => {
      f = null;
    })));
  }
  function g(z) {
    T.pending.delete(z);
  }
  var y = Ua(() => {
    h = /** @type {V[]} */
    n(_);
    for (var z = h.length, C = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Ie
    ), U = Fl(), ae = 0; ae < z; ae += 1) {
      var re = h[ae], O = r(re, ae), N = k ? null : c.get(O);
      N ? (N.v && wa(N.v, re), N.i && wa(N.i, ae), U && D.unskip_effect(N.e)) : (N = wc(
        c,
        k ? o : Hs ??= Tn(),
        re,
        O,
        ae,
        s,
        t,
        a
      ), k || (N.e.f |= vn), c.set(O, N)), C.add(O);
    }
    if (z === 0 && l && !f && (k ? f = Gt(() => l(o)) : (f = Gt(() => l(Hs ??= Tn())), f.f |= vn)), z > C.size && $o(), !k)
      if (p.set(D, C), U) {
        for (const [F, H] of c)
          C.has(F) || D.skip_effect(H.e);
        D.oncommit(x), D.ondiscard(g);
      } else
        x(D);
    n(_);
  }), T = { effect: y, items: c, pending: p, outrogroups: null, fallback: f };
  k = !1;
}
function Aa(e) {
  for (; e !== null && (e.f & Qt) === 0; )
    e = e.next;
  return e;
}
function mc(e, t, a, r, s) {
  var l = (r & di) !== 0, o = t.length, c = e.items, i = Aa(e.effect.first), d, f = null, _, h = [], p = [], k, x, g, y;
  if (l)
    for (y = 0; y < o; y += 1)
      k = t[y], x = s(k, y), g = /** @type {EachItem} */
      c.get(x).e, (g.f & vn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (y = 0; y < o; y += 1) {
    if (k = t[y], x = s(k, y), g = /** @type {EachItem} */
    c.get(x).e, e.outrogroups !== null)
      for (const N of e.outrogroups)
        N.pending.delete(g), N.done.delete(g);
    if ((g.f & Nt) !== 0 && (cr(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vn) !== 0)
      if (g.f ^= vn, g === i)
        ja(g, null, a);
      else {
        var T = f ? f.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), In(e, f, g), In(e, g, T), ja(g, T, a), f = g, h = [], p = [], i = Aa(f.next);
        continue;
      }
    if (g !== i) {
      if (d !== void 0 && d.has(g)) {
        if (h.length < p.length) {
          var z = p[0], C;
          f = z.prev;
          var D = h[0], U = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            ja(h[C], z, a);
          for (C = 0; C < p.length; C += 1)
            d.delete(p[C]);
          In(e, D.prev, U.next), In(e, f, D), In(e, U, z), i = z, f = U, y -= 1, h = [], p = [];
        } else
          d.delete(g), ja(g, i, a), In(e, g.prev, g.next), In(e, g, f === null ? e.effect.first : f.next), In(e, f, g), f = g;
        continue;
      }
      for (h = [], p = []; i !== null && i !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(i), p.push(i), i = Aa(i.next);
      if (i === null)
        continue;
    }
    (g.f & vn) === 0 && h.push(g), f = g, i = Aa(g.next);
  }
  if (e.outrogroups !== null) {
    for (const N of e.outrogroups)
      N.pending.size === 0 && (Xr(e, br(N.done)), e.outrogroups?.delete(N));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var ae = [];
    if (d !== void 0)
      for (g of d)
        (g.f & Nt) === 0 && ae.push(g);
    for (; i !== null; )
      (i.f & Nt) === 0 && i !== e.fallback && ae.push(i), i = Aa(i.next);
    var re = ae.length;
    if (re > 0) {
      var O = (r & ml) !== 0 && o === 0 ? a : null;
      if (l) {
        for (y = 0; y < re; y += 1)
          ae[y].nodes?.a?.measure();
        for (y = 0; y < re; y += 1)
          ae[y].nodes?.a?.fix();
      }
      bc(e, ae, O);
    }
  }
  l && rn(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function wc(e, t, a, r, s, l, o, c) {
  var i = (o & ci) !== 0 ? (o & fi) === 0 ? /* @__PURE__ */ Wi(a, !1, !1) : ea(a) : null, d = (o & ui) !== 0 ? ea(s) : null;
  return {
    v: i,
    i: d,
    e: Gt(() => (l(t, i ?? a, d ?? s, c), () => {
      e.delete(r);
    }))
  };
}
function ja(e, t, a) {
  if (e.nodes)
    for (var r = e.nodes.start, s = e.nodes.end, l = t && (t.f & vn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ya(r)
      );
      if (l.before(r), r === s)
        return;
      r = o;
    }
}
function In(e, t, a) {
  t === null ? e.effect.first = a : t.next = a, a === null ? e.effect.last = t : a.prev = t;
}
function vs(e, t, ...a) {
  var r = new fs(e);
  Ua(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((l) => s(l, ...a)));
  }, Dn);
}
const yc = () => performance.now(), xn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => yc(),
  tasks: /* @__PURE__ */ new Set()
};
function Zl() {
  const e = xn.now();
  xn.tasks.forEach((t) => {
    t.c(e) || (xn.tasks.delete(t), t.f());
  }), xn.tasks.size !== 0 && xn.tick(Zl);
}
function kc(e) {
  let t;
  return xn.tasks.size === 0 && xn.tick(Zl), {
    promise: new Promise((a) => {
      xn.tasks.add(t = { c: e, f: a });
    }),
    abort() {
      xn.tasks.delete(t);
    }
  };
}
function Ja(e, t) {
  bn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function xc(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ys(e) {
  const t = {}, a = e.split(";");
  for (const r of a) {
    const [s, l] = r.split(":");
    if (!s || l === void 0) break;
    const o = xc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Sc = (e) => e;
function fr(e, t, a, r) {
  var s = (e & _i) !== 0, l = (e & bi) !== 0, o = s && l, c = (e & mi) !== 0, i = o ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, h, p;
  function k() {
    return bn(() => d ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var x = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      l || h?.abort(), h = Jr(
        t,
        k(),
        p,
        1,
        () => {
          Ja(t, "introstart");
        },
        () => {
          Ja(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(z) {
      if (!l) {
        z?.(), d = void 0;
        return;
      }
      t.inert = !0, p = Jr(
        t,
        k(),
        h,
        0,
        () => {
          Ja(t, "outrostart");
        },
        () => {
          Ja(t, "outroend"), z?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Fe
  );
  if ((g.nodes.t ??= []).push(x), s && Vr) {
    var y = c;
    if (!y) {
      for (var T = (
        /** @type {Effect | null} */
        g.parent
      ); T && (T.f & Dn) !== 0; )
        for (; (T = T.parent) && (T.f & Xt) === 0; )
          ;
      y = !T || (T.f & ta) !== 0;
    }
    y && Sa(() => {
      Ot(() => x.in());
    });
  }
}
function Jr(e, t, a, r, s, l) {
  var o = r === 1;
  if (Yo(t)) {
    var c, i = !1;
    return rn(() => {
      if (!i) {
        var y = t({ direction: o ? "in" : "out" });
        c = Jr(e, y, a, r, s, l);
      }
    }), {
      abort: () => {
        i = !0, c?.abort();
      },
      deactivate: () => c.deactivate(),
      reset: () => c.reset(),
      t: () => c.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: fn,
      deactivate: fn,
      reset: fn,
      t: () => r
    };
  const { delay: d = 0, css: f, tick: _, easing: h = Sc } = t;
  var p = [];
  if (o && a === void 0 && (_ && _(0, 1), f)) {
    var k = Ys(f(0, 1));
    p.push(k, k);
  }
  var x = () => 1 - r, g = e.animate(p, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var T = r - y, z = (
      /** @type {number} */
      t.duration * Math.abs(T)
    ), C = [];
    if (z > 0) {
      var D = !1;
      if (f)
        for (var U = Math.ceil(z / 16.666666666666668), ae = 0; ae <= U; ae += 1) {
          var re = y + T * h(ae / U), O = Ys(f(re, 1 - re));
          C.push(O), D ||= O.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), x = () => {
        var N = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return y + T * h(N / z);
      }, _ && kc(() => {
        if (g.playState !== "running") return !1;
        var N = x();
        return _(N, 1 - N), !0;
      });
    }
    g = e.animate(C, { duration: z, fill: "forwards" }), g.onfinish = () => {
      x = () => r, _?.(r, 1 - r), l();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = fn);
    },
    deactivate: () => {
      l = fn;
    },
    reset: () => {
      r === 0 && _?.(1, 0);
    },
    t: () => x()
  };
}
function pn(e, t, a) {
  Sa(() => {
    var r = Ot(() => t(e, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function $l(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = $l(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function Ec() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = $l(e)) && (r && (r += " "), r += t);
  return r;
}
function Mc(e) {
  return typeof e == "object" ? Ec(e) : e ?? "";
}
const Ks = [...` 	
\r\f \v\uFEFF`];
function Tc(e, t, a) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var l = s.length, o = 0; (o = r.indexOf(s, o)) >= 0; ) {
          var c = o + l;
          (o === 0 || Ks.includes(r[o - 1])) && (c === r.length || Ks.includes(r[c])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(c + 1) : o = c;
        }
  }
  return r === "" ? null : r;
}
function Us(e, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (r += " " + s + ": " + l + a);
  }
  return r;
}
function Ac(e, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Us(r)), s && (a += Us(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(e);
}
function Ae(e, t, a, r, s, l) {
  var o = (
    /** @type {any} */
    e[Br]
  );
  if (o !== a || o === void 0) {
    var c = Tc(a, r, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[Br] = a;
  } else if (l && s !== l)
    for (var i in l) {
      var d = !!l[i];
      (s == null || d !== !!s[i]) && e.classList.toggle(i, d);
    }
  return l;
}
function Tr(e, t = {}, a, r) {
  for (var s in a) {
    var l = a[s];
    t[s] !== l && (a[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, r));
  }
}
function ft(e, t, a, r) {
  var s = (
    /** @type {any} */
    e[Hr]
  );
  if (s !== t) {
    var l = Ac(t, r);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Hr] = t;
  } else r && (Array.isArray(r) ? (Tr(e, a?.[0], r[0]), Tr(e, a?.[1], r[1], "important")) : Tr(e, a, r));
  return r;
}
function Na(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!as(t))
      return Si();
    for (var r of e.options)
      r.selected = t.includes(Ws(r));
    return;
  }
  for (r of e.options) {
    var s = Ws(r);
    if (Xi(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (e.selectedIndex = -1);
}
function Qa(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Na(e, e.__value);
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
  }), Ka(() => {
    t.disconnect();
  });
}
function Ws(e) {
  return "__value" in e ? e.__value : e.value;
}
const Pc = Symbol("is custom element"), Rc = Symbol("is html"), Cc = Jo ? "progress" : "PROGRESS";
function ua(e, t) {
  var a = hs(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Cc) || (e.value = t ?? "");
}
function Oc(e, t) {
  var a = hs(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ke(e, t, a, r) {
  var s = hs(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[Xo] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && jc(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function hs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[bl] ??= {
      [Pc]: e.nodeName.includes("-"),
      [Rc]: e.namespaceURI === ki
    }
  );
}
var Gs = /* @__PURE__ */ new Map();
function jc(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Gs.get(t);
  if (a) return a;
  Gs.set(t, a = []);
  for (var r, s = e, l = Element.prototype; l !== s; ) {
    r = qo(s);
    for (var o in r)
      r[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && a.push(o);
    s = pl(s);
  }
  return a;
}
function eo(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  ji(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Ar(e) ? Pr(l) : l, a(l), Ie !== null && r.add(Ie), await ur(), l !== (l = t())) {
      var o = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var d = e.value.length;
        o === c && c === i && d > i ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = o, e.selectionEnd = Math.min(c, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Ot(t) == null && e.value && (a(Ar(e) ? Pr(e.value) : e.value), Ie !== null && r.add(Ie)), wr(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Ie
      );
      if (r.has(l))
        return;
    }
    Ar(e) && s === Pr(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Ar(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pr(e) {
  return e === "" ? null : +e;
}
class ps {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #a;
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
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#o().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#a.unobserve(t));
    };
  }
  #o() {
    return this.#a ?? (this.#a = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          ps.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Nc = /* @__PURE__ */ new ps({
  box: "border-box"
});
function Ba(e, t, a) {
  var r = Nc.observe(e, () => a(e[t]));
  Sa(() => (Ot(() => a(e[t])), r));
}
function Rr(e, t) {
  return e === t || e?.[Xn] === t;
}
function Rn(e = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    At.r
  ), l = (
    /** @type {Effect} */
    Fe
  );
  return Sa(() => {
    var o, c;
    return wr(() => {
      o = c, c = [], Ot(() => {
        Rr(a(...c), e) || (t(e, ...c), o && Rr(a(...o), e) && t(null, ...o));
      });
    }), () => {
      let i = l;
      for (; i !== s && i.parent !== null && i.parent.f & qr; )
        i = i.parent;
      const d = () => {
        c && Rr(a(...c), e) && t(null, ...c);
      }, f = i.teardown;
      i.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Lc(e, t, a = t) {
  var r = e === "x", s = () => bn(() => {
    l = !0, clearTimeout(o), o = setTimeout(c, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, o, c = () => {
    l = !1;
  }, i = !0;
  wr(() => {
    var d = t();
    i ? i = !1 : !l && d != null && (l = !0, clearTimeout(o), scrollTo(window.scrollX, d), o = setTimeout(c, 100));
  }), Sa(s), Ka(() => {
    removeEventListener("scroll", s);
  });
}
function to(e, t) {
  Oi(window, ["resize"], () => bn(() => t(window[e])));
}
function se(e, t, a, r) {
  var s = !0, l = (a & pi) !== 0, o = (a & gi) !== 0, c = (
    /** @type {V} */
    r
  ), i = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => o && s ? (d ??= /* @__PURE__ */ Da(
    /** @type {() => V} */
    r
  ), n(d)) : (i && (i = !1, c = o ? Ot(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), c);
  let _;
  if (l) {
    var h = Xn in e || Vo in e;
    _ = pa(e, t)?.set ?? (h && t in e ? (C) => e[t] = C : void 0);
  }
  var p, k = !1;
  l ? [p, k] = Pi(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && r !== void 0 && (p = f(), _ && (ri(), _(p)));
  var x;
  if (x = () => {
    var C = (
      /** @type {V} */
      e[t]
    );
    return C === void 0 ? f() : (i = !0, C);
  }, (a & hi) === 0)
    return x;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, D) {
        return arguments.length > 0 ? ((!D || g || k) && _(D ? x() : C), C) : x();
      })
    );
  }
  var y = !1, T = ((a & vi) !== 0 ? Da : ss)(() => (y = !1, x()));
  l && n(T);
  var z = (
    /** @type {Effect} */
    Fe
  );
  return (
    /** @type {() => V} */
    (function(C, D) {
      if (arguments.length > 0) {
        const U = D ? n(T) : l ? We(C) : C;
        return w(T, U), y = !0, c !== void 0 && (c = U), C;
      }
      return Pn && y || (z.f & Bt) !== 0 ? T.v : n(T);
    })
  );
}
function $t(e) {
  At === null && Qo(), wt(() => {
    const t = Ot(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Ic = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ic);
function zc(e) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const l of s) t.append(r, String(l));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
async function dn(e, t = {}) {
  const a = await fetch(e + zc(t));
  if (!a.ok) {
    const r = await a.json().catch(() => ({}));
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  }
  return a.json();
}
async function Hn(e, t) {
  const a = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Vs(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const $e = {
  // --- reads
  photos: (e) => dn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => dn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => dn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => dn("/api/triage/counts", { ...Vs(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dn("/api/triage/files"),
  screen: (e, t = {}) => dn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dn("/api/triage/tree", { path: e }),
  page: (e, t, a = 500) => dn("/api/triage/page", { ...Vs(e), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => dn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Hn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Hn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Hn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Hn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Hn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Hn("/api/reveal", { id: e }),
  revealOrigin: (e) => Hn("/api/reveal", { origin: e }),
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
  rebuildStatus: () => dn("/api/triage/rebuild")
};
function Fc() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, l = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Dc(e, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => e(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), e(...s);
  }, r;
}
const Xs = ["B", "KB", "MB", "GB", "TB"];
function St(e) {
  let t = Number(e) || 0, a = 0;
  for (; t >= 1e3 && a < Xs.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Xs[a]}`;
}
function De(e) {
  return (Number(e) || 0).toLocaleString();
}
function ha(e, t = "long") {
  const [a, r, s] = e.split("-").map(Number);
  return new Date(a, r - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function mn(e, t) {
  let a;
  try {
    a = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Js = 2e3, Wt = {
  status: () => mn(""),
  drives: () => mn("/drives"),
  shots: () => mn("/shots"),
  pick: () => mn("/pick", {}),
  scan: (e) => mn("/scan", e === void 0 ? {} : { source: e }),
  add: () => mn("/add", {}),
  stop: () => mn("/stop", {}),
  drop: () => mn("/drop", {}),
  choose: async (e, t) => {
    for (let a = 0; a < t.length; a += Js)
      await mn("/choose", { [e]: t.slice(a, a + Js) });
  }
}, no = (e) => `/api/import/t/${e.s}.webp`, Qs = (e) => `/api/import/p/${e.s}.webp`, qc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, vr = (e) => qc[e.hint], ao = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qr = (e) => e ? ha(e) : "No reliable date";
function Bc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Kn = (e, t, a = t + "s") => `${De(e)} ${e === 1 ? t : a}`, Zr = (e, t) => [e && Kn(e, "photo"), t && Kn(t, "video")].filter(Boolean).join(" and ");
var ca = /* @__PURE__ */ R('<li class="svelte-7wjaef"> </li>'), Hc = /* @__PURE__ */ R(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Yc = /* @__PURE__ */ R(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Kc = /* @__PURE__ */ R('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Uc = /* @__PURE__ */ R('<p class="why svelte-7wjaef"> </p>'), Wc = /* @__PURE__ */ R('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Gc = /* @__PURE__ */ R('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button>Add more</button></footer></section>');
function Vc(e, t) {
  Ve(t, !0);
  const a = /* @__PURE__ */ Y(() => t.batch.summary), r = /* @__PURE__ */ Y(() => Zr(n(a).photos, n(a).videos)), s = /* @__PURE__ */ Y(() => Object.values(n(a).other).reduce((I, G) => I + G, 0)), l = /* @__PURE__ */ Y(() => Object.keys(n(a).other).slice(0, 6).join(" "));
  var o = Gc(), c = u(o), i = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} copied into the library and checked`), [() => St(n(a).bytes)]), S(I, G);
    };
    W(f, (I) => {
      n(a).bytes && I(_);
    });
  }
  var h = v(f, 2);
  {
    var p = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} turned down, and remembered for next time`), [() => De(n(a).discarded)]), S(I, G);
    };
    W(h, (I) => {
      n(a).discarded && I(p);
    });
  }
  var k = v(h, 2);
  {
    var x = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} already in the library`), [() => Kn(n(a).library, "file was", "files were")]), S(I, G);
    };
    W(k, (I) => {
      n(a).library && I(x);
    });
  }
  var g = v(k, 2);
  {
    var y = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} you turned down before`), [() => Kn(n(a).turned_down, "file", "files")]), S(I, G);
    };
    W(g, (I) => {
      n(a).turned_down && I(y);
    });
  }
  var T = v(g, 2);
  {
    var z = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} of another here`), [
        () => Kn(n(a).repeats, "file was a repeat", "files were repeats")
      ]), S(I, G);
    };
    W(T, (I) => {
      n(a).repeats && I(z);
    });
  }
  var C = v(T, 2);
  {
    var D = (I) => {
      var G = ca(), J = u(G);
      L((ne) => E(J, `${ne ?? ""} not photos or videos (${n(l) ?? ""})`), [
        () => Kn(n(s), "other file is", "other files are")
      ]), S(I, G);
    };
    W(C, (I) => {
      n(s) && I(D);
    });
  }
  var U = v(d, 2);
  {
    var ae = (I) => {
      var G = Hc(), J = v(u(G), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, G);
    }, re = (I) => {
      var G = Yc(), J = v(u(G), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, G);
    }, O = (I) => {
      var G = Wc(), J = ze(G), ne = v(u(J)), de = v(ne), fe = u(de), ve = v(de), ie = v(J, 2), j = u(ie);
      Ue(j, 17, () => n(a).problems, (oe) => oe.name + oe.why, (oe, he) => {
        var K = Kc(), ce = u(K), xe = u(ce), Z = v(ce, 2), pe = u(Z);
        L(() => {
          E(xe, n(he).name), E(pe, n(he).why);
        }), S(oe, K);
      });
      var le = v(j, 2);
      {
        var ee = (oe) => {
          var he = Uc(), K = u(he);
          L((ce) => E(K, `and ${ce ?? ""} more`), [
            () => De(n(a).problem_count - n(a).problems.length)
          ]), S(oe, he);
        };
        W(le, (oe) => {
          n(a).problem_count > n(a).problems.length && oe(ee);
        });
      }
      L(
        (oe) => {
          E(ne, ` ${oe ?? ""} in `), E(fe, t.batch.source), E(ve, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Kn(n(a).problem_count, "file")]
      ), S(I, G);
    };
    W(U, (I) => {
      n(a).complete ? I(ae) : n(a).checked ? I(O, -1) : I(re, 1);
    });
  }
  var N = v(U, 2), F = u(N), H = v(F, 2);
  L(() => E(i, n(r) ? `${n(r)} added` : "Nothing new was added")), Q("click", F, function(...I) {
    t.onread?.apply(this, I);
  }), Q("click", H, function(...I) {
    t.onread?.apply(this, I);
  }), S(e, o), Xe();
}
et(["click"]);
const $r = "http://www.w3.org/2000/svg", Un = {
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
}, Sn = {
  ...Un,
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
}, Xc = [
  { dark: "tint", light: "tintLight", base: Un },
  { dark: "sheet", light: "sheetLight", base: Sn },
  { dark: "control", light: "controlLight", base: Sn },
  { dark: "ink", light: "inkLight", base: Sn },
  { dark: "tally", light: "tallyLight", base: Sn },
  { dark: "tallyInk", light: "tallyInkLight", base: Sn }
], es = /* @__PURE__ */ new Set();
let an = { ...Sn };
function Jc() {
  return an;
}
function Cr(e) {
  an = $c(e), gs();
  for (const t of es) t(an);
  return an;
}
function Qc(e) {
  return es.add(e), () => es.delete(e);
}
function La(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function Zc(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: yt(La(e.r, t.r), 0, 255),
    g: yt(La(e.g, t.g), 0, 255),
    b: yt(La(e.b, t.b), 0, 255),
    a: yt(La(e.a, t.a), 0, 1)
  };
}
function $c(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(Sn))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Zc(t[r], s) : a[r] = La(t[r], s);
  return a;
}
function Kt({ r: e, g: t, b: a, a: r }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(a)}, ${rt(r, 3)})`;
}
function rt(e, t = 2) {
  const a = 10 ** t;
  return Math.round(e * a) / a;
}
function Zs(e, t) {
  const a = 0.4 + yt(e, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - yt(t, 0, 100) / 100) };
}
function $s(e, t) {
  const a = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? yt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return yt(l ** (0.1 + yt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const eu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function tu(e, t, a) {
  const r = yt(a.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(a.shapeRadius, s, l), c = s - o, i = l - o, d = 8, f = [];
  for (let p = 0; p <= d; p++) {
    const k = p / d * (Math.PI / 2);
    f.push([o * Math.cos(k) ** (2 / r), o * Math.sin(k) ** (2 / r)]);
  }
  const _ = [], h = (p, k, x, g) => {
    let y = Math.atan2(p, -k);
    y < 0 && (y += Math.PI * 2);
    let T = Math.atan2(g, x);
    T < 0 && (T += Math.PI * 2);
    const z = rt($s(T, a), 3);
    _.push(`rgba(255, 255, 255, ${z}) ${rt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -l, 0, 1);
  for (const [p, k, x] of eu)
    for (let g = 0; g <= d; g++) {
      const [y, T] = f[x ? d - g : g];
      h(p * (c + y), k * (i + T), p * y ** (r - 1), -k * T ** (r - 1));
    }
  return _.push(`rgba(255, 255, 255, ${rt($s(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function gs() {
  const e = an, t = document.documentElement.style, a = Zs(e.refFresnelRange, e.refFresnelHardness), r = Zs(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${rt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${rt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Kt(e.tint)), t.setProperty("--glass-tint-light", Kt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Kt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Kt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Kt(e.control)), t.setProperty("--glass-ctl-light", Kt(e.controlLight)), t.setProperty("--glass-text-dark", Kt(e.ink)), t.setProperty("--glass-text-light", Kt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Kt(e.tally)), t.setProperty("--glass-tint-tally-light", Kt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Kt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Kt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${rt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${rt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${rt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${rt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${rt(e.shadowX)}px ${rt(-e.shadowY)}px ${rt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(rt(yt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${rt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(rt(Math.log2(yt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${rt(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${rt(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${rt(yt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${rt(r.width)}px`), t.setProperty("--glass-glare-blur", `${rt(r.blur)}px`);
}
function yt(e, t, a) {
  return e < t ? t : e > a ? a : e;
}
function nu(e, t, a, r, s, l) {
  const o = Math.abs(e) - a + s, c = Math.abs(t) - r + s, i = Math.max(o, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + f - s;
}
function au(e, t, a) {
  const r = e / 2, s = t / 2, l = yt(a.shapeRoundness, 2, 7), o = Math.min(a.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, a.refFactor), d = (h, p) => nu(h - r, p - s, r, s, o, l), f = 256, _ = new Float32Array(f + 1);
  for (let h = 0; h <= f; h++) {
    const p = 1 - h / f, k = Math.asin(yt(p * p, 0, 1)), x = Math.asin(yt(Math.sin(k) / i, 0, 1));
    _[h] = Math.tan(k - x) * c;
  }
  return (h, p) => {
    const k = -d(h, p);
    if (k < 0 || k >= c) return null;
    const x = _[Math.round(k / c * f)];
    if (x === 0) return null;
    const g = 0.75, y = d(h + g, p) - d(h - g, p), T = d(h, p + g) - d(h, p - g), z = Math.hypot(y, T);
    if (z === 0) return null;
    const C = -x / z;
    return { dx: y * C, dy: T * C };
  };
}
function ru(e, t, a) {
  const r = document.createElement("canvas");
  r.width = e, r.height = t;
  const s = r.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let h = 0; h < t; h++)
    for (let p = 0; p < e; p++) {
      const k = a(p + 0.5, h + 0.5);
      if (!k) continue;
      const x = h * e + p;
      i[x] = k.dx, d[x] = k.dy;
      const g = Math.hypot(k.dx, k.dy);
      g > f && (f = g);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let h = 0; h < c; h++) {
    const p = h * 4;
    o[p] = 128 + yt(Math.round(i[h] * _), -127, 127), o[p + 1] = 128 + yt(Math.round(d[h] * _), -127, 127), o[p + 2] = 128, o[p + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: r.toDataURL(), scale: f * 2 };
}
const Or = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function jr(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${rt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
let Pa = null, su = 0;
function lu() {
  if (Pa) return Pa;
  const e = document.createElementNS($r, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Pa = document.createElementNS($r, "defs"), e.appendChild(Pa), document.body.appendChild(e), Pa;
}
function gn(e) {
  const t = `glass-refract-${++su}`, a = document.createElementNS($r, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), lu().appendChild(a);
  let r = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", an.blurEdge ? "" : d), e.style.setProperty("--glass-post", an.blurEdge ? d : "");
  }
  function _() {
    const y = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return y.endsWith("px") ? { ...an, shapeRadius: Number.parseFloat(y) } : an;
  }
  function h() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", tu(r, s, _()));
  }
  function p() {
    if (r < 2 || s < 2) return;
    const y = _(), T = ru(r, s, au(r, s, y)), z = y.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + jr(T.scale * (1 + z), Or[0], "r") + jr(T.scale, Or[1], "g") + jr(T.scale * (1 - z), Or[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), i = c.map((C) => an[C]).join(" ");
  }
  function k() {
    o || (o = requestAnimationFrame(() => {
      o = 0, p();
    }));
  }
  const x = new ResizeObserver(([y]) => {
    const T = y.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(y.contentRect.width), h: Math.round(y.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, h(), k());
  });
  x.observe(e);
  const g = Qc(() => {
    h(), c.map((y) => an[y]).join(" ") !== i ? k() : f();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), g(), x.disconnect(), a.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const ou = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ro(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), a = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const l = Ra(s), o = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [i, d] = ou[e.key] ?? [];
    if (!i) return;
    const f = t.closest("[data-row]");
    if (f && i === "x") c = Ra(f)[Ra(f).indexOf(t) + d];
    else if (f) {
      const _ = Ra(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + d];
    else {
      const _ = [...a.querySelectorAll("[data-col]")], h = _[_.indexOf(s) + d], p = h ? Ra(h) : [];
      c = p.find((k) => k.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Ra(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function hr(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var iu = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), cu = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function so(e, t) {
  Ve(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(0);
  wt(() => {
    w(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), $t(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function c(f) {
    r()(), f.run();
  }
  var i = cu();
  Tt("pointerdown", jt, (f) => n(s) && !n(s).contains(f.target) && r()()), Tt("scroll", jt, () => r()()), Tt("blur", jt, () => r()()), Tt("keydown", jt, (f) => (f.key === "Escape" || f.key === "Tab") && r()());
  let d;
  Ue(i, 21, a, (f) => f.label, (f, _) => {
    var h = iu(), p = u(h), k = u(p);
    L(() => E(k, n(_).label)), Q("click", h, () => c(n(_))), S(f, h);
  }), Rn(i, (f) => w(s, f), () => n(s)), pn(i, (f) => gn?.(f)), L(() => d = ft(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...f) {
    ro?.apply(this, f);
  }), Q("contextmenu", i, (f) => f.preventDefault()), fr(1, i, () => hr, () => ({ duration: 140 })), fr(2, i, () => hr, () => ({ duration: 90 })), S(e, i), Xe();
}
et(["keydown", "contextmenu", "click"]);
var uu = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><button class="menu">Back</button> <button class="menu go"> </button></footer></dialog>');
function Nr(e, t) {
  Ve(t, !0);
  let a = /* @__PURE__ */ X(void 0);
  wt(() => n(a).showModal());
  var r = uu(), s = u(r), l = u(s), o = v(s, 2);
  vs(o, () => t.children);
  var c = v(o, 2), i = u(c), d = v(i, 2), f = u(d);
  pn(r, (_) => gn?.(_)), Rn(r, (_) => w(a, _), () => n(a)), L(() => {
    E(l, t.title), E(f, t.yes);
  }), Tt("cancel", r, (_) => {
    _.preventDefault(), t.onno();
  }), Q("keydown", r, (_) => _.stopPropagation()), Q("click", i, function(..._) {
    t.onno?.apply(this, _);
  }), Q("click", d, function(..._) {
    t.onyes?.apply(this, _);
  }), S(e, r), Xe();
}
et(["keydown", "click"]);
const Yn = 236, du = 300, pr = 6, da = 8, lo = 12, fu = 38, el = 58, oo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function vu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: ao(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((l) => l.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function hu(e, t) {
  const a = [];
  let r = 0, s = [];
  const l = () => {
    s.length && (r = tl(a, s, r, t)), s = [];
  }, o = vu(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((f) => f.day === c), d = i.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    a.push({ day: c, top: r, height: el, indices: d }), r += el;
    for (const f of i) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (fa([_], t) < Yn * 0.8) {
        l();
        let k = [], x = !0;
        for (const g of f.items)
          k.push(g), fa([{ unit: f, items: k }], t) <= Yn && (r = tl(a, [{ unit: f, items: k, first: x }], r, t), k = [], x = !1);
        k.length && (s = [{ unit: f, items: k, first: x }]), l();
        continue;
      }
      const h = fa(s, t), p = fa([...s, _], t);
      s.length && p < Yn && Yn / p > h / Yn && l(), s.push(_), fa(s, t) <= Yn && l();
    }
    l();
  }
  return { rows: a, height: r };
}
const Vn = (e) => e.unit.items.length > 1;
function io(e, t) {
  return Vn(e) || Vn(t) ? lo : pr;
}
function fa(e, t) {
  let a = t, r = 0;
  return e.forEach((s, l) => {
    a -= pr * (s.items.length - 1) + (Vn(s) ? da * 2 : 0), l && (a -= io(e[l - 1], s));
    for (const o of s.items) r += oo(o);
  }), r ? a / r : 1 / 0;
}
function tl(e, t, a, r) {
  const s = fa(t, r), l = Math.round(s <= du ? s : Yn), o = t.some(Vn), c = o ? t.some((h) => Vn(h) && h.first) ? fu : da : 0, i = [], d = [];
  let f = 0;
  t.forEach((h, p) => {
    p && (f += io(t[p - 1], h));
    const k = f;
    if (Vn(h) && (f += da), h.items.forEach((x, g) => {
      g && (f += pr);
      const y = Math.round(oo(x) * l);
      i.push({ index: x.index, twin: x.twin, x: f, y: c, w: y, h: l }), f += y;
    }), Vn(h)) {
      f += da;
      const { g: x, size: g } = h.unit;
      d.push({ g: x, size: g, x: k, w: f - k, h: c + l + da, label: h.first });
    }
  });
  const _ = c + l + (o ? da : 0);
  return e.push({ top: a, height: _, tiles: i, panels: d }), a + _ + (o ? lo : pr);
}
function pu(e, t, a) {
  const r = e.filter((i) => i.tiles).map((i) => i.tiles.filter((d) => d.index !== void 0)).filter((i) => i.length), s = r.findIndex((i) => i.some((d) => d.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const i = r.flat(), d = i.findIndex((f) => f.index === t) + (a === "ArrowRight" ? 1 : -1);
    return i[d]?.index ?? t;
  }
  const l = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const o = r[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return l.reduce(
    (i, d) => Math.abs(c(d) - c(o)) < Math.abs(c(i) - c(o)) ? d : i
  ).index;
}
function nl(e) {
  return e.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const ts = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, a) => !e.old && !a[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function co(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) t.set(a.g, [...t.get(a.g) ?? [], a]);
  return t;
}
const al = (e, t, a) => {
  const r = co(t);
  return t.filter((s) => ts[e].has(s, r, a));
};
function uo(e) {
  try {
    const t = Uint8Array.from(atob(e), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, l = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, c = (a >> 18 & 31) / 31, i = a >> 23, d = (r >> 3 & 63) / 63, f = (r >> 9 & 63) / 63, _ = r >> 15, h = Math.max(3, _ ? i ? 5 : 7 : r & 7), p = Math.max(3, _ ? r & 7 : i ? 5 : 7);
    let k = i ? 6 : 5, x = 0;
    const g = (H, I, G) => {
      const J = [];
      for (let ne = 0; ne < I; ne++)
        for (let de = ne ? 0 : 1; de * I < H * (I - ne); de++) {
          const fe = t[k + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          J.push((fe / 7.5 - 1) * G);
        }
      return J;
    }, y = g(h, p, c), T = g(3, 3, d * 1.25), z = g(3, 3, f * 1.25), C = h / p, D = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), U = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), ae = document.createElement("canvas");
    ae.width = D, ae.height = U;
    const re = ae.getContext("2d"), O = re.createImageData(D, U), N = [], F = [];
    for (let H = 0, I = 0; H < U; H++)
      for (let G = 0; G < D; G++, I += 4) {
        let J = s, ne = l, de = o;
        for (let j = 0; j < h; j++) N[j] = Math.cos(Math.PI / D * (G + 0.5) * j);
        for (let j = 0; j < p; j++) F[j] = Math.cos(Math.PI / U * (H + 0.5) * j);
        for (let j = 0, le = 0; j < p; j++)
          for (let ee = j ? 0 : 1; ee * p < h * (p - j); ee++, le++)
            J += y[le] * N[ee] * F[j] * 2;
        for (let j = 0, le = 0; j < 3; j++)
          for (let ee = j ? 0 : 1; ee < 3 - j; ee++, le++) {
            const oe = N[ee] * F[j] * 2;
            ne += T[le] * oe, de += z[le] * oe;
          }
        const fe = J - 2 / 3 * ne, ve = (3 * J - fe + de) / 2, ie = ve - de;
        O.data[I] = Math.max(0, Math.min(255, Math.round(255 * ve))), O.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * ie))), O.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * fe))), O.data[I + 3] = 255;
      }
    return re.putImageData(O, 0, 0), ae.toDataURL();
  } catch {
    return null;
  }
}
var gu = /* @__PURE__ */ R("<span> </span>"), _u = /* @__PURE__ */ R('<span class="gone svelte-1q5l86f"> </span>'), bu = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function mu(e, t) {
  Ve(t, !0);
  const a = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    vr(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = bu();
  let s, l;
  var o = u(r), c = u(o), i = v(o, 2);
  Ue(i, 20, () => n(a), (p) => p, (p, k) => {
    var x = gu();
    let g;
    var y = u(x);
    L(
      (T) => {
        g = Ae(x, 1, "svelte-1q5l86f", null, g, T), E(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === vr(t.shot) })
      ]
    ), S(p, x);
  });
  var d = v(i, 2);
  {
    var f = (p) => {
      var k = _u(), x = u(k);
      L(() => E(x, t.shot.old ? "Turned down before" : "Discarded")), S(p, k);
    };
    W(d, (p) => {
      t.kept || p(f);
    });
  }
  var _ = v(d, 2), h = u(_);
  L(
    (p, k) => {
      s = Ae(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ke(r, "data-shot", t.shot.s), l = ft(r, "", l, p), ke(o, "aria-label", t.shot.files[0]), ke(c, "src", k), ke(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), E(h, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${uo(t.shot.th)})` : null
      }),
      () => no(t.shot)
    ]
  ), Q("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), Q("click", o, function(...p) {
    t.onopen?.apply(this, p);
  }), Q("click", _, function(...p) {
    t.onflip?.apply(this, p);
  }), S(e, r), Xe();
}
et(["contextmenu", "click"]);
const fo = "photos.theme", vo = "dark";
function _s() {
  return document.documentElement.dataset.theme === "light" ? "light" : vo;
}
function wu() {
  const e = localStorage.getItem(fo), t = e === "dark" || e === "light" ? e : vo;
  return document.documentElement.dataset.theme = t, t;
}
function bs(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(fo, e), e;
}
var yu = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), ku = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button> <div class="middle svelte-1i8pk67"><!></div> <button class="menu round"> </button></div></div>');
function ho(e, t) {
  Ve(t, !0);
  let a = se(t, "children", 3, void 0), r = se(t, "wide", 3, !1), s = se(t, "height", 15, 0), l = /* @__PURE__ */ X(We(_s()));
  var o = ku();
  let c;
  var i = u(o), d = u(i), f = v(d, 2), _ = u(f);
  {
    var h = (g) => {
      var y = Mn(), T = ze(y);
      vs(T, a), S(g, y);
    }, p = (g) => {
      var y = yu();
      S(g, y);
    };
    W(_, (g) => {
      a() ? g(h) : g(p, -1);
    });
  }
  var k = v(f, 2), x = u(k);
  pn(i, (g) => gn?.(g)), Sa(() => Ba(i, "clientHeight", s)), L(() => {
    c = Ae(o, 1, "topbar svelte-1i8pk67", null, c, { wide: r() }), ke(k, "title", n(l) === "dark" ? "White background" : "Black background"), ke(k, "aria-label", n(l) === "dark" ? "White background" : "Black background"), E(x, n(l) === "dark" ? "☀" : "☾");
  }), Q("click", d, () => location.assign("/")), Q("click", k, () => w(l, bs(n(l) === "dark" ? "light" : "dark"), !0)), S(e, o), Xe();
}
et(["click"]);
var xu = /* @__PURE__ */ R("<span> </span>"), Su = /* @__PURE__ */ R('<span class="tag hint svelte-nogjv9"> </span>'), Eu = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Mu = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Tu = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Au = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Pu = /* @__PURE__ */ R('<button>Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ru = /* @__PURE__ */ R('<link rel="preload" as="image"/>'), Cu = /* @__PURE__ */ R('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button>Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous">‹</button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next">›</button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Ou(e, t) {
  Ve(t, !0);
  const a = /* @__PURE__ */ Y(() => t.members[t.index]), r = /* @__PURE__ */ Y(() => t.members.map((Z, pe) => ({ item: Z, at: pe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ Y(() => t.members[t.index + 1]);
  var l = Cu(), o = u(l), c = u(o), i = u(c), d = u(i), f = v(i, 2), _ = u(f), h = v(c, 2);
  {
    var p = (Z) => {
      var pe = xu();
      let ge;
      var Se = u(pe);
      L(() => {
        ge = Ae(pe, 1, "tag svelte-nogjv9", null, ge, { best: t.best }), E(Se, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), S(Z, pe);
    };
    W(h, (Z) => {
      t.groupSize > 1 && Z(p);
    });
  }
  var k = v(h, 2);
  {
    var x = (Z) => {
      var pe = Su(), ge = u(pe);
      L((Se) => E(ge, Se), [() => vr(n(a))]), S(Z, pe);
    }, g = /* @__PURE__ */ Y(() => vr(n(a)));
    W(k, (Z) => {
      n(g) && Z(x);
    });
  }
  var y = v(k, 4), T = u(y), z = v(y, 2), C = v(o, 2);
  let D;
  var U = u(C), ae = v(U, 2);
  let re;
  var O = u(ae);
  _c(O, () => n(a).s, (Z) => {
    var pe = Eu();
    L((ge) => ke(pe, "src", ge), [() => Qs(n(a))]), S(Z, pe);
  });
  var N = v(O, 2);
  {
    var F = (Z) => {
      var pe = Mu();
      S(Z, pe);
    };
    W(N, (Z) => {
      n(a).twin && Z(F);
    });
  }
  var H = v(ae, 2);
  {
    var I = (Z) => {
      var pe = Tu(), ge = u(pe), Se = v(ge, 2), Pe = u(Se);
      L(
        (Ne) => {
          ke(ge, "src", `/d/${n(a).twin.s ?? ""}.webp`), E(Pe, `Already in your library${Ne ?? ""}`);
        },
        [
          () => n(a).twin.t ? `, ${Qr(n(a).twin.t.slice(0, 10))}` : ""
        ]
      ), S(Z, pe);
    };
    W(H, (Z) => {
      n(a).twin && Z(I);
    });
  }
  var G = v(H, 2), J = v(C, 2), ne = u(J);
  Ue(ne, 21, () => n(r), ({ item: Z, at: pe }) => Z.s, (Z, pe) => {
    let ge = () => n(pe).item, Se = () => n(pe).at;
    var Pe = Au();
    let Ne;
    var tt = u(Pe);
    L(
      (Re) => {
        Ne = Ae(Pe, 1, "small svelte-nogjv9", null, Ne, {
          now: Se() === t.index,
          out: !t.kept[ge().s],
          linked: Se() > 0 && t.members[Se() - 1].g === ge().g
        }), ke(Pe, "aria-label", ge().files[0]), ke(tt, "src", Re);
      },
      [() => no(ge())]
    ), Q("click", Pe, () => t.ongo(Se() - t.index)), S(Z, Pe);
  });
  var de = v(ne, 2), fe = u(de);
  let ve;
  var ie = u(fe), j = v(fe, 2), le = u(j), ee = v(le), oe = u(ee), he = v(j, 2);
  {
    var K = (Z) => {
      var pe = Pu();
      Q("click", pe, function(...ge) {
        t.onbest?.apply(this, ge);
      }), S(Z, pe);
    };
    W(he, (Z) => {
      t.groupSize > 1 && Z(K);
    });
  }
  var ce = v(J, 2);
  {
    var xe = (Z) => {
      var pe = Ru();
      L((ge) => ke(pe, "href", ge), [() => Qs(n(s))]), S(Z, pe);
    };
    W(ce, (Z) => {
      n(s) && Z(xe);
    });
  }
  L(
    (Z, pe, ge, Se) => {
      ke(l, "aria-label", n(a).files[0]), E(d, Z), E(_, `${pe ?? ""}${ge ?? ""} · ${Se ?? ""}`), E(T, `${t.index + 1} of ${t.members.length ?? ""}`), D = Ae(C, 1, "stage svelte-nogjv9", null, D, { pair: n(a).twin }), U.disabled = t.index === 0, re = Ae(ae, 1, "svelte-nogjv9", null, re, { out: !t.kept[n(a).s] }), G.disabled = !n(s), ve = Ae(fe, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(a).s] }), E(ie, t.kept[n(a).s] ? "Keeping" : "Discarded"), E(le, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), E(oe, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Qr(ao(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => St(n(a).bytes)
    ]
  ), Q("click", z, function(...Z) {
    t.onclose?.apply(this, Z);
  }), Q("click", U, () => t.ongo(-1)), Q("click", G, () => t.ongo(1)), Q("click", j, function(...Z) {
    t.onflip?.apply(this, Z);
  }), S(e, l), Xe();
}
et(["click"]);
var ju = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Nu = /* @__PURE__ */ R('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Lu = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Iu = /* @__PURE__ */ R('<div class="panel svelte-1bn1j5r"><!></div>'), zu = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Fu = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Du = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), qu = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), Bu = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Hu = /* @__PURE__ */ R('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Yu = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Ku = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"> </dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Uu = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl>'), Wu = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Gu(e, t) {
  Ve(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ X([]), l = /* @__PURE__ */ X(We({})), o = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X("all"), d = /* @__PURE__ */ X([]), f = /* @__PURE__ */ X(0), _ = /* @__PURE__ */ X(
    !1
    // no ring until a key has been used
  ), h = /* @__PURE__ */ X(!1), p = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), k = /* @__PURE__ */ X([]), x = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ X(0), y = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), z = /* @__PURE__ */ X(56);
  const C = /* @__PURE__ */ Y(() => co(n(s))), D = /* @__PURE__ */ Y(() => new Set([...n(C).values()].filter((m) => m.length > 1).map((m) => nl(m).s))), U = /* @__PURE__ */ Y(() => hu(n(d), n(g))), ae = /* @__PURE__ */ Y(() => n(U).rows.filter((m) => m.top + m.height > n(y) - r && m.top < n(y) + n(T) + r)), re = /* @__PURE__ */ Y(() => {
    const m = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const M of n(s))
      n(l)[M.s] ? (m.keeping += 1, m.bytes += M.bytes, M.k === "video" && (m.videos += 1)) : M.old || (m.discarding += 1);
    return m;
  }), O = /* @__PURE__ */ Y(() => Zr(n(re).keeping - n(re).videos, n(re).videos)), N = /* @__PURE__ */ Y(() => Object.keys(ts).map((m) => [m, al(m, n(s), n(l)).length]));
  async function F() {
    try {
      w(s, (await Wt.shots()).shots), w(l, Object.fromEntries(n(s).map((m) => [m.s, m.keep])), !0), H(n(i)), w(o, !0);
    } catch (m) {
      w(c, m.message, !0);
    }
  }
  $t(F);
  function H(m) {
    w(i, m, !0), w(d, al(m, n(s), n(l))), w(f, 0), w(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function G(m) {
    for (const [M, B] of m) n(l)[M] = B;
    I = I.then(async () => {
      try {
        for (const M of [!0, !1]) {
          const B = m.filter(($) => $[1] === M).map(($) => $[0]);
          B.length && await Wt.choose(M ? "keep" : "discard", B);
        }
        w(c, "");
      } catch (M) {
        await F(), w(c, `That was not saved. ${M.message}`);
      }
    });
  }
  function J(m) {
    const M = m.filter(([B, $]) => n(l)[B.s] !== $).map(([B, $]) => [B.s, $]);
    return M.length ? (w(k, [
      ...n(k),
      M.map(([B, $]) => [B, !$])
    ]), G(M), !0) : !1;
  }
  function ne() {
    const m = n(k).at(-1);
    if (!m) return;
    w(k, n(k).slice(0, -1)), G(m);
    const M = n(d).findIndex((B) => B.s === m[0][0]);
    M >= 0 && ie(M);
  }
  const de = (m, M) => J(n(C).get(m).map((B) => [B, M]));
  function fe(m) {
    const M = nl(n(C).get(m));
    J(n(C).get(m).map((B) => [B, B === M]));
  }
  function ve(m) {
    const M = [
      { label: "Open", run: () => w(h, !0) },
      {
        label: n(l)[m.s] ? "Discard" : "Keep",
        run: () => J([[m, !n(l)[m.s]]])
      }
    ];
    return n(C).get(m.g).length < 2 ? M : [
      ...M,
      {
        label: "Keep only the best alike",
        run: () => fe(m.g)
      },
      { label: "Keep all alike", run: () => de(m.g, !0) },
      { label: "Discard all alike", run: () => de(m.g, !1) }
    ];
  }
  async function ie(m) {
    w(f, Math.min(Math.max(m, 0), n(d).length - 1), !0), w(_, !0), await ur();
    const M = n(U).rows.find(($) => $.tiles?.some((q) => q.index === n(f)));
    if (!M) return;
    const B = n(z) + 30;
    M.top < scrollY ? scrollTo({ top: M.top - 12 }) : M.top + M.height + B > scrollY + innerHeight - 90 && scrollTo({ top: M.top + M.height + B - innerHeight + 90 });
  }
  function j(m) {
    if (n(p) || n(x) || !n(d).length || m.altKey || m.metaKey) return;
    const M = m.key.length === 1 ? m.key.toLowerCase() : m.key, B = n(d)[n(f)];
    if (m.ctrlKey) {
      if (M !== "z") return;
      ne();
    } else if (M.startsWith("Arrow")) {
      if (n(h) && (M === "ArrowUp" || M === "ArrowDown")) return;
      !n(_) && !n(h) ? ie(ee()) : ie(pu(n(U).rows, n(f), M));
    } else if (M === "Enter" || M === " ") {
      if (m.target.closest?.("button, a") && !n(h)) return;
      w(h, !n(h)), w(_, !0);
    } else if (M === "Escape") w(h, !1);
    else if (M === "?") w(p, "keys");
    else if (M === "u") ne();
    else if (M === "a") de(B.g, !0);
    else if (M === "b") fe(B.g);
    else if (M === "k") J([[B, !0]]);
    else if ((M === "x" || M === "Delete") && m.shiftKey) de(B.g, !1);
    else if (M === "x" || M === "Delete") {
      const $ = n(l)[B.s];
      J([[B, !$]]), $ && n(h) && ie(n(f) + 1);
    } else return;
    m.preventDefault();
  }
  function le(m) {
    const M = m.filter((B) => n(d)[B].k === "video").length;
    return Zr(m.length - M, M);
  }
  function ee() {
    return n(U).rows.find((M) => M.tiles?.some((B) => B.index !== void 0) && M.top >= scrollY)?.tiles.find((M) => M.index !== void 0).index ?? 0;
  }
  const oe = (m) => {
    const M = n(C).get(m.g).some((B) => B.twin);
    return m.size === 1 ? "Like one you have" : `${m.size} alike${M ? ", and like one you have" : ""}`;
  };
  var he = Wu();
  Tt("keydown", jt, j);
  var K = ze(he);
  ho(K, {
    wide: !0,
    get height() {
      return n(z);
    },
    set height(m) {
      w(z, m, !0);
    },
    children: (m, M) => {
      var B = Mn(), $ = ze(B);
      Ue($, 17, () => n(N), ([q, V]) => q, (q, V) => {
        var ue = /* @__PURE__ */ Y(() => ga(n(V), 2));
        let _e = () => n(ue)[0], be = () => n(ue)[1];
        var Te = Mn(), Oe = ze(Te);
        {
          var Le = (me) => {
            var Ee = ju();
            let je;
            var dt = u(Ee), Lt = v(dt), bt = u(Lt);
            L(
              (Ye) => {
                je = Ae(Ee, 1, "menu", null, je, { on: n(i) === _e() }), E(dt, `${ts[_e()].label ?? ""} `), E(bt, Ye);
              },
              [() => De(be())]
            ), Q("click", Ee, () => H(_e())), S(me, Ee);
          };
          W(Oe, (me) => {
            (be() || _e() === "all" || _e() === n(i)) && me(Le);
          });
        }
        S(q, Te);
      }), S(m, B);
    },
    $$slots: { default: !0 }
  });
  var ce = v(K, 2);
  let xe;
  var Z = u(ce);
  let pe;
  Ue(Z, 21, () => n(ae), (m) => m.top, (m, M) => {
    var B = Mn(), $ = ze(B);
    {
      var q = (ue) => {
        var _e = Fu();
        let be;
        var Te = u(_e);
        Ue(Te, 17, () => n(M).panels, (Le) => Le.x, (Le, me) => {
          var Ee = Iu();
          let je;
          var dt = u(Ee);
          {
            var Lt = (bt) => {
              var Ye = Lu(), Ke = ze(Ye), Pt = u(Ke), cn = v(Ke, 2);
              {
                var Ea = (un) => {
                  var Bn = Nu(), en = ze(Bn), Ht = v(en, 2), Ma = v(Ht, 2);
                  Q("click", en, () => fe(n(me).g)), Q("click", Ht, () => de(n(me).g, !0)), Q("click", Ma, () => de(n(me).g, !1)), S(un, Bn);
                };
                W(cn, (un) => {
                  n(me).size > 1 && un(Ea);
                });
              }
              L((un) => E(Pt, un), [() => oe(n(me))]), S(bt, Ye);
            };
            W(dt, (bt) => {
              n(me).label && bt(Lt);
            });
          }
          L(() => je = ft(Ee, "", je, {
            left: `${n(me).x ?? ""}px`,
            width: `${n(me).w ?? ""}px`,
            height: `${n(me).h ?? ""}px`
          })), S(Le, Ee);
        });
        var Oe = v(Te, 2);
        Ue(Oe, 17, () => n(M).tiles, (Le) => Le.twin ? `twin ${Le.x}` : n(d)[Le.index].s, (Le, me) => {
          var Ee = Mn(), je = ze(Ee);
          {
            var dt = (bt) => {
              var Ye = zu();
              let Ke;
              var Pt = u(Ye);
              L(() => {
                Ke = ft(Ye, "", Ke, {
                  left: `${n(me).x ?? ""}px`,
                  top: `${n(me).y ?? ""}px`,
                  width: `${n(me).w ?? ""}px`,
                  height: `${n(me).h ?? ""}px`
                }), ke(Pt, "src", `/t/${n(me).twin.s ?? ""}.webp`);
              }), S(bt, Ye);
            }, Lt = (bt) => {
              const Ye = /* @__PURE__ */ Y(() => n(d)[n(me).index]);
              {
                let Ke = /* @__PURE__ */ Y(() => n(D).has(n(Ye).s)), Pt = /* @__PURE__ */ Y(() => n(_) && n(f) === n(me).index);
                mu(bt, {
                  get shot() {
                    return n(Ye);
                  },
                  get box() {
                    return n(me);
                  },
                  get kept() {
                    return n(l)[n(Ye).s];
                  },
                  get best() {
                    return n(Ke);
                  },
                  get focused() {
                    return n(Pt);
                  },
                  onopen: () => {
                    w(f, n(me).index, !0), w(h, !0);
                  },
                  onflip: () => J([[n(Ye), !n(l)[n(Ye).s]]]),
                  onmenu: (cn) => {
                    cn.preventDefault(), w(f, n(me).index, !0), w(x, { x: cn.clientX, y: cn.clientY, shot: n(Ye) });
                  }
                });
              }
            };
            W(je, (bt) => {
              n(me).twin ? bt(dt) : bt(Lt, -1);
            });
          }
          S(Le, Ee);
        }), L(() => be = ft(_e, "", be, {
          top: `${n(M).top ?? ""}px`,
          height: `${n(M).height ?? ""}px`
        })), S(ue, _e);
      }, V = (ue) => {
        var _e = Du();
        let be;
        var Te = u(_e), Oe = v(Te), Le = u(Oe);
        L(
          (me, Ee) => {
            be = ft(_e, "", be, { top: `${n(M).top ?? ""}px` }), E(Te, `${me ?? ""} `), E(Le, Ee);
          },
          [
            () => Qr(n(M).day),
            () => le(n(M).indices)
          ]
        ), S(ue, _e);
      };
      W($, (ue) => {
        n(M).tiles ? ue(q) : ue(V, -1);
      });
    }
    S(m, B);
  });
  var ge = v(Z, 2);
  {
    var Se = (m) => {
      var M = qu(), B = u(M);
      L(() => E(B, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(m, M);
    };
    W(ge, (m) => {
      n(o) && !n(d).length && m(Se);
    });
  }
  var Pe = v(ce, 2), Ne = u(Pe);
  {
    var tt = (m) => {
      var M = Bu(), B = u(M);
      L(() => E(B, n(c) || a())), S(m, M);
    };
    W(Ne, (m) => {
      (n(c) || a()) && m(tt);
    });
  }
  var Re = v(Ne, 2), ye = u(Re), Ce = v(u(ye)), Me = u(Ce), He = v(Ce, 4);
  let qe;
  var Je = u(He), lt = v(ye, 2), ot = v(lt, 2), ct = v(ot, 2), nt = v(ct, 2), Qe = u(nt);
  pn(Re, (m) => gn?.(m));
  var Ge = v(Pe, 2);
  {
    var Et = (m) => {
      {
        let M = /* @__PURE__ */ Y(() => ve(n(x).shot));
        so(m, {
          get x() {
            return n(x).x;
          },
          get y() {
            return n(x).y;
          },
          get items() {
            return n(M);
          },
          onclose: () => w(x, null)
        });
      }
    };
    W(Ge, (m) => {
      n(x) && m(Et);
    });
  }
  var gt = v(Ge, 2);
  {
    var xt = (m) => {
      {
        let M = /* @__PURE__ */ Y(() => n(D).has(n(d)[n(f)].s)), B = /* @__PURE__ */ Y(() => n(C).get(n(d)[n(f)].g).length);
        Ou(m, {
          get members() {
            return n(d);
          },
          get index() {
            return n(f);
          },
          get kept() {
            return n(l);
          },
          get best() {
            return n(M);
          },
          get groupSize() {
            return n(B);
          },
          ongo: ($) => ie(n(f) + $),
          onflip: () => J([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => fe(n(d)[n(f)].g),
          onclose: () => w(h, !1)
        });
      }
    };
    W(gt, (m) => {
      n(h) && n(d)[n(f)] && m(xt);
    });
  }
  var ut = v(gt, 2);
  {
    var _t = (m) => {
      {
        let M = /* @__PURE__ */ Y(() => n(O) ? `Add ${n(O)}?` : "Finish without adding any?"), B = /* @__PURE__ */ Y(() => n(O) ? "Add to library" : "Finish");
        Nr(m, {
          get title() {
            return n(M);
          },
          get yes() {
            return n(B);
          },
          onno: () => w(p, ""),
          onyes: async () => {
            w(p, ""), await I, t.onadd();
          },
          children: ($, q) => {
            var V = Hu(), ue = u(V);
            {
              var _e = (me) => {
                var Ee = En();
                L((je) => E(Ee, `${je ?? ""} will be copied into the library.`), [() => St(n(re).bytes)]), S(me, Ee);
              };
              W(ue, (me) => {
                n(O) && me(_e);
              });
            }
            var be = v(ue, 2);
            {
              var Te = (me) => {
                var Ee = En();
                L((je) => E(Ee, `The ${je ?? ""} discarded will be remembered as turned down.`), [() => De(n(re).discarding)]), S(me, Ee);
              };
              W(be, (me) => {
                n(re).discarding && me(Te);
              });
            }
            var Oe = v(be, 2), Le = u(Oe);
            L(() => E(Le, t.batch.source)), S($, V);
          },
          $$slots: { default: !0 }
        });
      }
    }, b = (m) => {
      Nr(m, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => w(p, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (M, B) => {
          var $ = Yu();
          S(M, $);
        },
        $$slots: { default: !0 }
      });
    }, A = (m) => {
      Nr(m, {
        title: "Keys",
        yes: "Got it",
        onno: () => w(p, ""),
        onyes: () => w(p, ""),
        children: (M, B) => {
          var $ = Uu();
          Ue(
            $,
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
            ([q, V]) => q,
            (q, V) => {
              var ue = /* @__PURE__ */ Y(() => ga(V, 2));
              let _e = () => n(ue)[0], be = () => n(ue)[1];
              var Te = Ku(), Oe = ze(Te), Le = u(Oe), me = v(Oe, 2), Ee = u(me);
              L(() => {
                E(Le, _e()), E(Ee, be());
              }), S(q, Te);
            }
          ), S(M, $);
        },
        $$slots: { default: !0 }
      });
    };
    W(ut, (m) => {
      n(p) === "add" ? m(_t) : n(p) === "cancel" ? m(b, 1) : n(p) === "keys" && m(A, 2);
    });
  }
  L(
    (m, M) => {
      xe = ft(ce, "", xe, { "padding-top": `${n(z) + 30}px` }), pe = ft(Z, "", pe, { height: `${n(U).height ?? ""}px` }), E(Me, m), qe = Ae(He, 1, "svelte-1bn1j5r", null, qe, { some: n(re).discarding }), E(Je, M), lt.disabled = !n(k).length, nt.disabled = !n(o), E(Qe, n(O) ? `Add ${n(O)}` : "Finish");
    },
    [
      () => De(n(re).keeping),
      () => De(n(re).discarding)
    ]
  ), Lc("y", () => n(y), (m) => w(y, m, !0)), to("innerHeight", (m) => w(T, m, !0)), Ba(Z, "clientWidth", (m) => w(g, m)), Q("click", lt, ne), Q("click", ot, () => w(p, "keys")), Q("click", ct, () => w(p, "cancel")), Q("click", nt, () => w(p, "add")), S(e, he), Xe();
}
et(["click"]);
var Vu = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Xu = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Ju = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), Qu = /* @__PURE__ */ R(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Zu(e, t) {
  Ve(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(We([])), l = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X("");
  async function i() {
    w(s, (await Wt.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  $t(() => {
    i();
    const D = setInterval(i, 4e3);
    return () => clearInterval(D);
  });
  async function d() {
    w(l, !0), w(c, "");
    try {
      w(r, (await Wt.pick()).path ?? n(r), !0);
    } catch (D) {
      w(c, D.message, !0);
    } finally {
      w(l, !1);
    }
  }
  async function f(D) {
    w(o, !0), await t.onscan(D), w(o, !1);
  }
  var _ = Qu(), h = v(u(_), 4);
  Ue(
    h,
    17,
    () => n(s),
    (D) => D.path,
    (D, U) => {
      var ae = Vu(), re = v(u(ae), 2), O = u(re), N = v(O), F = u(N), H = v(re, 2), I = u(H);
      L(
        (G) => {
          ae.disabled = n(o), E(O, `${(n(U).label || "Card") ?? ""} `), E(F, n(U).path), E(I, `${G ?? ""} on it`);
        },
        [() => St(n(U).used)]
      ), Q("click", ae, () => f(n(U).path)), S(D, ae);
    },
    (D) => {
      var U = Xu();
      S(D, U);
    }
  );
  var p = v(h, 2), k = u(p);
  Ri(k);
  var x = v(k, 2), g = u(x), y = v(x, 2), T = u(y), z = v(p, 2);
  {
    var C = (D) => {
      var U = Ju(), ae = u(U);
      L(() => E(ae, n(c) || a())), S(D, U);
    };
    W(z, (D) => {
      (n(c) || a()) && D(C);
    });
  }
  L(
    (D) => {
      x.disabled = n(l), E(g, n(l) ? "Choosing…" : "Browse…"), y.disabled = D, E(T, n(o) ? "Starting…" : "Look");
    },
    [() => !n(r).trim() || n(o)]
  ), Tt("submit", p, (D) => {
    D.preventDefault(), f(n(r));
  }), eo(k, () => n(r), (D) => w(r, D)), Q("click", x, d), S(e, _), Xe();
}
et(["click"]);
var $u = /* @__PURE__ */ R('<p class="source mono svelte-1p70u5a"> </p>'), ed = /* @__PURE__ */ R("<p>Cancelling…</p>"), td = /* @__PURE__ */ R('<span class="figures svelte-1p70u5a"> </span>'), nd = /* @__PURE__ */ R('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), ad = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), rd = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), sd = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), ld = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button>Stop</button></footer>'), od = /* @__PURE__ */ R("<button>Cancel this import</button>"), id = /* @__PURE__ */ R('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), cd = /* @__PURE__ */ R('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ud = /* @__PURE__ */ R('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function dd(e, t) {
  Ve(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ Y(() => t.batch?.progress ?? null), c = /* @__PURE__ */ Y(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ Y(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (C) => n(i) ? St(C) : De(C), f = /* @__PURE__ */ Y(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var _ = ud(), h = u(_), p = u(h), k = u(p), x = v(p, 2);
  {
    var g = (C) => {
      var D = $u(), U = u(D);
      L(() => E(U, t.batch.source)), S(C, D);
    };
    W(x, (C) => {
      t.batch && C(g);
    });
  }
  var y = v(h, 2);
  {
    var T = (C) => {
      var D = ed();
      S(C, D);
    }, z = (C) => {
      var D = cd(), U = ze(D);
      Ue(U, 22, () => n(l), (H) => H, (H, I, G) => {
        var J = ad(), ne = ze(J);
        let de;
        var fe = u(ne), ve = u(fe), ie = v(fe, 2), j = u(ie), le = v(ie, 2);
        {
          var ee = (K) => {
            var ce = td(), xe = u(ce);
            L((Z, pe) => E(xe, `${Z ?? ""} of ${pe ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), S(K, ce);
          };
          W(le, (K) => {
            n(G) === n(c) && n(o).total && K(ee);
          });
        }
        var oe = v(ne, 2);
        {
          var he = (K) => {
            var ce = nd(), xe = ze(ce);
            let Z;
            var pe = u(xe);
            let ge;
            var Se = v(xe, 2), Pe = u(Se);
            L(
              (Ne) => {
                Z = Ae(xe, 1, "track svelte-1p70u5a", null, Z, { unknown: n(f) === null }), ge = ft(pe, "", ge, { width: `${(n(f) ?? 0.3) * 100}%` }), E(Pe, `${Ne ?? ""} `);
              },
              [() => Bc(n(o).left)]
            ), S(K, ce);
          };
          W(oe, (K) => {
            n(G) === n(c) && t.running && K(he);
          });
        }
        L(() => {
          de = Ae(ne, 1, "svelte-1p70u5a", null, de, { done: n(G) < n(c), now: n(G) === n(c) }), E(ve, n(G) < n(c) ? "✓" : ""), E(j, a[I]);
        }), S(H, J);
      });
      var ae = v(U, 2);
      {
        var re = (H) => {
          var I = sd(), G = u(I), J = u(G), ne = u(J), de = v(J), fe = u(de), ve = v(G, 2);
          Ue(ve, 17, () => r, ([ie, j]) => ie, (ie, j) => {
            var le = /* @__PURE__ */ Y(() => ga(n(j), 2));
            let ee = () => n(le)[0], oe = () => n(le)[1];
            var he = Mn(), K = ze(he);
            {
              var ce = (xe) => {
                var Z = rd(), pe = u(Z), ge = u(pe), Se = v(pe), Pe = u(Se);
                L(
                  (Ne) => {
                    Ae(Z, 1, Mc(ee()), "svelte-1p70u5a"), E(ge, Ne), E(Pe, oe());
                  },
                  [() => De(t.batch.counts[ee()] ?? 0)]
                ), S(xe, Z);
              };
              W(K, (xe) => {
                (t.batch.counts[ee()] || ee() === "new") && xe(ce);
              });
            }
            S(ie, he);
          }), L(
            (ie, j) => {
              E(ne, ie), E(fe, `found, ${j ?? ""}`);
            },
            [
              () => De(t.batch.files),
              () => St(t.batch.bytes)
            ]
          ), S(H, I);
        };
        W(ae, (H) => {
          t.batch && !n(s) && t.batch.files && H(re);
        });
      }
      var O = v(ae, 2);
      {
        var N = (H) => {
          var I = ld(), G = v(u(I), 2);
          Q("click", G, function(...J) {
            t.onstop?.apply(this, J);
          }), S(H, I);
        }, F = (H) => {
          var I = id(), G = ze(I), J = u(G), ne = v(G, 2), de = u(ne), fe = v(de, 2);
          {
            var ve = (ie) => {
              var j = od();
              Q("click", j, function(...le) {
                t.oncancel?.apply(this, le);
              }), S(ie, j);
            };
            W(fe, (ie) => {
              n(s) || ie(ve);
            });
          }
          L(() => E(J, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", de, function(...ie) {
            t.oncontinue?.apply(this, ie);
          }), S(H, I);
        };
        W(O, (H) => {
          t.running ? H(N) : H(F, -1);
        });
      }
      S(C, D);
    };
    W(y, (C) => {
      t.running === "drop" ? C(T) : C(z, -1);
    });
  }
  L(() => E(k, n(s) ? "Adding your photos" : "Looking for new photos")), S(e, _), Xe();
}
et(["click"]);
var fd = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), vd = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), hd = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function pd(e, t) {
  Ve(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ X(We(Number(localStorage.getItem(s))));
  const o = /* @__PURE__ */ Y(() => n(a)?.batch ?? null), c = /* @__PURE__ */ Y(() => !n(o) || n(o).phase === "done" && n(l) === n(o).id ? "start" : n(o).phase);
  async function i() {
    try {
      w(a, await Wt.status(), !0), w(r, "");
    } catch (x) {
      w(r, x.message, !0);
    }
  }
  async function d(x) {
    try {
      await x(), await i();
    } catch (g) {
      await i(), w(r, g.message, !0);
    }
  }
  $t(() => {
    document.title = "Add photos";
    let x = 0;
    const g = async () => {
      (n(a) === null || n(a).running || !n(r)) && await i(), x = setTimeout(g, n(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(x);
  });
  function f() {
    w(l, n(o).id, !0), localStorage.setItem(s, String(n(l)));
  }
  var _ = Mn(), h = ze(_);
  {
    var p = (x) => {
      {
        let g = /* @__PURE__ */ Y(() => n(a).error || n(r));
        Gu(x, {
          get batch() {
            return n(o);
          },
          onadd: () => d(Wt.add),
          oncancel: () => d(Wt.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, k = (x) => {
      var g = hd(), y = ze(g);
      ho(y, {});
      var T = v(y, 2), z = u(T);
      {
        var C = (O) => {
          var N = fd(), F = u(N);
          L(() => E(F, n(r) || "Loading…")), S(O, N);
        }, D = (O) => {
          var N = vd();
          S(O, N);
        }, U = (O) => {
          {
            let N = /* @__PURE__ */ Y(() => n(r) || n(a).error);
            Zu(O, {
              onscan: (F) => d(() => Wt.scan(F)),
              get error() {
                return n(N);
              }
            });
          }
        }, ae = (O) => {
          Vc(O, {
            get batch() {
              return n(o);
            },
            onread: f
          });
        }, re = (O) => {
          {
            let N = /* @__PURE__ */ Y(() => n(c) === "start" ? null : n(o)), F = /* @__PURE__ */ Y(() => n(r) || n(a).error);
            dd(O, {
              get batch() {
                return n(N);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => d(Wt.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Wt.add() : Wt.scan()),
              oncancel: () => d(Wt.drop)
            });
          }
        };
        W(z, (O) => {
          n(a) === null ? O(C) : n(a).ready ? n(c) === "start" && n(a).running !== "scan" ? O(U, 2) : n(c) === "done" && !n(a).running ? O(ae, 3) : O(re, -1) : O(D, 1);
        });
      }
      S(x, g);
    };
    W(h, (x) => {
      n(c) === "review" && !n(a).running ? x(p) : x(k, -1);
    });
  }
  S(e, _), Xe();
}
const ka = "G:\\photos", rl = [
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
      value: t ? `${ka}\\${t}\\${e.key}` : `${ka}\\${e.key}`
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
function po(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = ka.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function ms(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function gd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function _d(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function go(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && _d(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
var bd = /* @__PURE__ */ R('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), md = /* @__PURE__ */ R('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), wd = /* @__PURE__ */ R('<div class="line muted svelte-1vgp6n7">…</div>'), yd = /* @__PURE__ */ R('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), kd = /* @__PURE__ */ R('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), xd = /* @__PURE__ */ R('<div class="line muted svelte-1vgp6n7"> </div>'), Sd = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Ed(e, t) {
  Ve(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), l = se(t, "stale", 3, !1), o = se(t, "candidate", 3, null), c = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => a() && o() ? a().candidate_excluded_paths - a().excluded_paths : 0);
  var d = Sd(), f = u(d);
  let _;
  var h = v(u(f), 2);
  {
    var p = (O) => {
      var N = md(), F = ze(N), H = u(F), I = u(H), G = v(H, 2), J = u(G), ne = v(G, 4), de = u(ne), fe = v(ne, 2), ve = u(fe), ie = v(F, 2);
      {
        var j = (le) => {
          var ee = bd(), oe = v(u(ee), 2), he = u(oe), K = v(oe, 2), ce = u(K), xe = v(K, 4), Z = u(xe), pe = v(xe, 2), ge = u(pe), Se = v(pe, 2), Pe = u(Se);
          L(
            (Ne, tt, Re, ye, Ce) => {
              E(he, `kept ${Ne ?? ""}`), E(ce, tt), E(Z, `excluded ${Re ?? ""}`), E(ge, ye), E(Pe, `${n(i) >= 0 ? "+" : ""}${Ce ?? ""} excluded`);
            },
            [
              () => De(a().candidate_kept_paths),
              () => St(a().candidate_kept_bytes),
              () => De(a().candidate_excluded_paths),
              () => St(a().candidate_excluded_bytes),
              () => De(n(i))
            ]
          ), S(le, ee);
        };
        W(ie, (le) => {
          o() && le(j);
        });
      }
      L(
        (le, ee, oe, he) => {
          E(I, `kept ${le ?? ""}`), E(J, ee), E(de, `excluded ${oe ?? ""}`), E(ve, he);
        },
        [
          () => De(a().kept_paths),
          () => St(a().kept_bytes),
          () => De(a().excluded_paths),
          () => St(a().excluded_bytes)
        ]
      ), S(O, N);
    }, k = (O) => {
      var N = wd();
      S(O, N);
    };
    W(h, (O) => {
      a() ? O(p) : O(k, -1);
    });
  }
  var x = v(f, 2);
  let g;
  var y = u(x), T = v(u(y), 3), z = u(T), C = v(T, 2);
  {
    var D = (O) => {
      var N = yd();
      S(O, N);
    };
    W(C, (O) => {
      l() && r() && r() !== "loading" && O(D);
    });
  }
  var U = v(y, 2);
  {
    var ae = (O) => {
      var N = kd(), F = ze(N);
      let H;
      var I = u(F), G = u(I), J = v(I, 2), ne = u(J), de = v(J, 4), fe = u(de), ve = v(de, 2), ie = u(ve), j = v(F, 2), le = u(j);
      L(
        (ee, oe, he, K) => {
          H = Ae(F, 1, "line svelte-1vgp6n7", null, H, { outdated: l() }), E(G, `kept ${ee ?? ""}`), E(ne, oe), E(fe, `excluded ${he ?? ""}`), E(ie, K), E(le, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => De(r().kept_files),
          () => St(r().kept_bytes),
          () => De(r().excluded_files),
          () => St(r().excluded_bytes)
        ]
      ), S(O, N);
    }, re = (O) => {
      var N = xd(), F = u(N);
      L(() => E(F, r() === "loading" ? "counting…" : "not counted yet")), S(O, N);
    };
    W(U, (O) => {
      r() && r() !== "loading" ? O(ae) : O(re, -1);
    });
  }
  L(() => {
    _ = Ae(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Ae(x, 1, "block svelte-1vgp6n7", null, g, { busy: r() === "loading" }), T.disabled = r() === "loading", E(z, r() === "loading" ? "counting…" : "recount");
  }), Q("click", T, function(...O) {
    t.onfiles?.apply(this, O);
  }), S(e, d), Xe();
}
et(["click"]);
let sl = "";
var Md = /* @__PURE__ */ R('<span class="badge"> </span>'), Td = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ad = /* @__PURE__ */ R('<button class="link">Clear</button>'), Pd = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Rd = /* @__PURE__ */ R('<span class="n"> </span>'), Cd = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Od = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), jd = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Nd = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Ld(e, t) {
  Ve(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "photos", 3, null), l = se(t, "onfilter", 3, () => {
  }), o = se(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ X(We(sl)), d = /* @__PURE__ */ X("");
  const f = (N) => r()[N] ?? [], _ = /* @__PURE__ */ Y(() => a().some((N) => f(N.name).length > 0)), h = /* @__PURE__ */ Y(() => a().find((N) => N.name === n(i)) ?? a().find((N) => f(N.name).length > 0) ?? a()[0]), p = /* @__PURE__ */ Y(() => n(d).trim().toLowerCase().split(/\s+/)), k = /* @__PURE__ */ Y(() => (n(h)?.options ?? []).filter((N) => n(p).every((F) => N.label.toLowerCase().includes(F))));
  function x(N) {
    w(i, sl = N, !0), w(d, "");
  }
  function g(N) {
    const F = f(n(h).name);
    l()(n(h).name, F.includes(N) ? F.filter((H) => H !== N) : [...F, N]);
  }
  var y = Nd(), T = ze(y), z = u(T);
  Ue(z, 21, a, (N) => N.name, (N, F) => {
    const H = /* @__PURE__ */ Y(() => f(n(F).name).length);
    var I = Td();
    let G;
    var J = u(I), ne = u(J), de = v(J, 2);
    {
      var fe = (ve) => {
        var ie = Md(), j = u(ie);
        L(() => E(j, n(H))), S(ve, ie);
      };
      W(de, (ve) => {
        n(H) && ve(fe);
      });
    }
    L(() => {
      G = Ae(I, 1, "item kind svelte-19tg5h7", null, G, { here: n(F) === n(h) }), ke(I, "aria-selected", n(F) === n(h)), ke(I, "data-current", n(F) === n(h)), E(ne, n(F).title);
    }), Q("click", I, () => x(n(F).name)), S(N, I);
  });
  var C = v(z, 2);
  {
    var D = (N) => {
      var F = jd(), H = u(F), I = u(H), G = u(I), J = v(I, 2);
      {
        var ne = (j) => {
          var le = Ad();
          Q("click", le, () => l()(n(h).name, [])), S(j, le);
        }, de = /* @__PURE__ */ Y(() => f(n(h).name).length);
        W(J, (j) => {
          n(de) && j(ne);
        });
      }
      var fe = v(H, 2);
      {
        var ve = (j) => {
          var le = Pd();
          L(() => ke(le, "aria-label", `Search ${n(h).title ?? ""}`)), eo(le, () => n(d), (ee) => w(d, ee)), S(j, le);
        };
        W(fe, (j) => {
          n(h).options.length > c && j(ve);
        });
      }
      var ie = v(fe, 2);
      Ue(
        ie,
        21,
        () => n(k),
        (j) => j.value,
        (j, le) => {
          const ee = /* @__PURE__ */ Y(() => f(n(h).name).includes(n(le).value));
          var oe = Cd();
          let he;
          var K = v(u(oe), 2), ce = u(K), xe = v(K, 2);
          {
            var Z = (pe) => {
              var ge = Rd(), Se = u(ge);
              L((Pe) => E(Se, Pe), [() => De(n(le).count)]), S(pe, ge);
            };
            W(xe, (pe) => {
              n(le).count !== null && pe(Z);
            });
          }
          L(() => {
            he = Ae(oe, 1, "item", null, he, { on: n(ee) }), ke(oe, "aria-checked", n(ee)), ke(oe, "title", n(le).label), E(ce, n(le).label);
          }), Q("click", oe, () => g(n(le).value)), S(j, oe);
        },
        (j) => {
          var le = Od(), ee = u(le);
          L(() => E(ee, n(d) ? "No match" : "Nothing here")), S(j, le);
        }
      ), L(() => {
        ke(F, "aria-label", n(h).title), E(G, n(h).title);
      }), S(N, F);
    };
    W(C, (N) => {
      n(h) && N(D);
    });
  }
  var U = v(T, 2), ae = u(U), re = u(ae), O = v(ae, 2);
  L(
    (N) => {
      E(re, N), O.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${De(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", O, () => o()()), S(e, y), Xe();
}
et(["click"]);
var Id = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Lr(e, t) {
  Ve(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ X(null);
  $t(() => {
    const c = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Id();
  let l;
  var o = u(s);
  vs(o, () => t.children), Rn(s, (c) => w(r, c), () => n(r)), pn(s, (c) => gn?.(c)), L(() => {
    ke(s, "aria-label", t.label), l = ft(s, "", l, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    ro?.apply(this, c);
  }), fr(1, s, () => hr, () => ({ duration: 180 })), fr(2, s, () => hr, () => ({ duration: 110 })), S(e, s), Xe();
}
et(["keydown"]);
const _o = "photos.stack", ws = [
  { value: "pile", label: "Pile" },
  { value: "fan", label: "Fan" },
  { value: "sheaf", label: "Sheaf" }
], Ir = { on: !0, look: ws[0].value, level: null };
function zd(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Ir };
  }
  return t === null || typeof t != "object" ? { ...Ir } : {
    on: t.on !== !1,
    look: ws.some((a) => a.value === t.look) ? t.look : Ir.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Fd() {
  return zd(localStorage.getItem(_o));
}
function ll({ on: e, look: t, level: a }) {
  const r = { on: e, look: t, level: a };
  return localStorage.setItem(_o, JSON.stringify(r)), r;
}
function Dd(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function ol(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var qd = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Bd = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Hd = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Yd = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Kd = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Ud = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Wd = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Gd(e, t) {
  Ve(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), l = se(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ Y(() => a()?.levels ?? []), c = /* @__PURE__ */ Y(() => t.stacking.level ?? a()?.default);
  let i = /* @__PURE__ */ X(null);
  function d(z) {
    const C = { ...t.stacking, ...z };
    r().stacks > 0 ? w(i, C, !0) : l()(C);
  }
  function f(z) {
    z !== n(c) && d({ level: z === a().default ? null : z });
  }
  var _ = Wd(), h = u(_), p = v(u(h), 2);
  let k;
  var x = v(h, 2);
  {
    var g = (z) => {
      var C = Kd(), D = ze(C), U = v(u(D), 2);
      Ue(U, 21, () => ws, (F) => F.value, (F, H) => {
        var I = qd();
        let G;
        var J = u(I), ne = v(J);
        L(() => {
          G = Ae(I, 1, "look svelte-qfl0n1", null, G, { on: t.stacking.look === n(H).value }), ke(I, "aria-checked", t.stacking.look === n(H).value), Ae(J, 1, `mini ${n(H).value ?? ""}`, "svelte-qfl0n1"), E(ne, ` ${n(H).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(H).value })), S(F, I);
      });
      var ae = v(D, 2);
      {
        var re = (F) => {
          var H = Hd(), I = v(u(H), 2);
          Ue(I, 21, () => n(o), (G) => G.value, (G, J) => {
            var ne = Bd();
            let de;
            var fe = u(ne);
            L(() => {
              de = Ae(ne, 1, "segment svelte-qfl0n1", null, de, { on: n(J).value === n(c) }), ke(ne, "aria-checked", n(J).value === n(c)), E(fe, n(J).label);
            }), Q("click", ne, () => f(n(J).value)), S(G, ne);
          }), S(F, H);
        };
        W(ae, (F) => {
          n(o).length && F(re);
        });
      }
      var O = v(ae, 2);
      {
        var N = (F) => {
          var H = Yd();
          S(F, H);
        };
        W(O, (F) => {
          s() && F(N);
        });
      }
      S(z, C);
    };
    W(x, (z) => {
      t.stacking.on && z(g);
    });
  }
  var y = v(x, 2);
  {
    var T = (z) => {
      var C = Ud(), D = u(C), U = u(D), ae = v(D, 2), re = u(ae), O = v(re, 2);
      L(
        (N) => E(U, `This clears your selection of ${N ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => De(r().photos)]
      ), Q("click", re, () => w(i, null)), Q("click", O, () => {
        const N = n(i);
        w(i, null), l()(N);
      }), S(z, C);
    };
    W(y, (z) => {
      n(i) && z(T);
    });
  }
  L(() => {
    ke(h, "aria-checked", t.stacking.on), k = Ae(p, 1, "switch svelte-qfl0n1", null, k, { on: t.stacking.on });
  }), Q("click", h, () => d({ on: !t.stacking.on })), S(e, _), Xe();
}
et(["click"]);
var il = /* @__PURE__ */ R('<span class="badge"> </span>'), Vd = /* @__PURE__ */ R("Filters<!>", 1), Xd = /* @__PURE__ */ R("Stacks<!>", 1), Jd = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Qd = /* @__PURE__ */ R('<span class="spin svelte-zne36e" aria-label="loading"></span>'), Zd = /* @__PURE__ */ R('<button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), $d = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), ef = /* @__PURE__ */ R('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), tf = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), nf = /* @__PURE__ */ R('<button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button>', 1), af = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), rf = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), sf = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), lf = /* @__PURE__ */ R('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), of = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass lifts tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass lifts bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function cf(e, t) {
  Ve(t, !0);
  const a = (b, A = fn, m) => {
    let M = /* @__PURE__ */ ss(() => Uo(m?.(), !1));
    var B = Jd();
    let $;
    var q = u(B);
    {
      var V = (be) => {
        var Te = En();
        L(() => E(Te, n(de))), S(be, Te);
      }, ue = (be) => {
        var Te = Vd(), Oe = v(ze(Te));
        {
          var Le = (me) => {
            var Ee = il(), je = u(Ee);
            L(() => E(je, n(fe))), S(me, Ee);
          };
          W(Oe, (me) => {
            n(fe) && me(Le);
          });
        }
        S(be, Te);
      }, _e = (be) => {
        var Te = Xd(), Oe = v(ze(Te));
        {
          var Le = (me) => {
            var Ee = il(), je = u(Ee);
            L((dt) => E(je, dt), [() => De(c())]), S(me, Ee);
          };
          W(Oe, (me) => {
            o().on && c() !== null && me(Le);
          });
        }
        S(be, Te);
      };
      W(q, (be) => {
        A() === "sort" ? be(V) : A() === "filters" ? be(ue, 1) : be(_e, -1);
      });
    }
    L(() => {
      $ = Ae(B, 1, "menu svelte-zne36e", null, $, { open: n(O) === A(), on: n(M) }), ke(B, "aria-expanded", n(O) === A());
    }), Q("click", B, (be) => oe(A(), be)), S(b, B);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), o = se(t, "stacking", 19, () => ({ on: !1, look: "pile", level: null })), c = se(t, "total", 3, null), i = se(t, "tiles", 3, null), d = se(t, "loading", 3, !1), f = se(t, "day", 3, null), _ = se(t, "selecting", 3, !1), h = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = se(t, "onfilter", 3, () => {
  }), k = se(t, "onsort", 3, () => {
  }), x = se(t, "onstack", 3, () => {
  }), g = se(t, "onclear", 3, () => {
  }), y = se(t, "onday", 3, () => {
  }), T = se(t, "onleaveday", 3, () => {
  }), z = se(t, "onselecting", 3, () => {
  }), C = se(t, "onshare", 3, () => {
  }), D = se(t, "ondeselect", 3, () => {
  }), U = se(t, "onstackthese", 3, null), ae = se(t, "fixing", 3, !1), re = se(t, "ontriage", 3, () => {
  }), O = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), N = /* @__PURE__ */ X(We(_s())), F = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(0), I = /* @__PURE__ */ X(null);
  const G = /* @__PURE__ */ Y(() => i() ?? c()), J = /* @__PURE__ */ Y(() => (r()?.dimensions ?? []).filter((b) => b.options.length > 0 || s()[b.name]?.length)), ne = /* @__PURE__ */ Y(() => r()?.sorts ?? []), de = /* @__PURE__ */ Y(() => n(ne).find((b) => b.value === l())?.label ?? l()), fe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((b, A) => b + A.length, 0)), ve = /* @__PURE__ */ Y(() => n(J).flatMap((b) => (s()[b.name] ?? []).map((A) => ({
    dimension: b.name,
    value: A,
    title: b.title,
    label: b.options.find((m) => m.value === A)?.label ?? String(A)
  }))));
  function ie(b) {
    p()(b.dimension, s()[b.dimension].filter((A) => A !== b.value));
  }
  const j = { sort: 216, filters: 540, stacks: 304 }, le = /* @__PURE__ */ Y(() => Math.min(j[n(O)] ?? 0, n(H))), ee = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(H) - n(le))));
  function oe(b, A) {
    w(I, A.currentTarget, !0), w(O, n(O) === b ? "" : b, !0);
  }
  function he() {
    w(O, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function K(b) {
    b.key === "Escape" && n(O) && he();
  }
  function ce(b) {
    n(O) && !b.target.closest(".popover, [aria-haspopup]") && w(O, "");
  }
  function xe(b) {
    n(O) && !b.target.closest(".popover, [aria-haspopup]") && w(O, "");
  }
  wt(() => {
    f()?.day, w(O, "");
  }), $t(() => {
    const b = new ResizeObserver(([A]) => {
      const m = Math.round(A.borderBoxSize?.[0]?.blockSize ?? A.contentRect.height);
      document.documentElement.style.setProperty("--header-h", m + "px");
    });
    return b.observe(n(F)), () => {
      b.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Z = of();
  Tt("keydown", jt, K), Tt("pointerdown", jt, ce), Tt("focusin", jt, xe);
  var pe = ze(Z), ge = u(pe), Se = u(ge), Pe = u(Se), Ne = u(Pe), tt = v(Pe, 2), Re = u(tt), ye = v(tt, 2);
  {
    var Ce = (b) => {
      var A = Qd();
      S(b, A);
    };
    W(ye, (b) => {
      d() && b(Ce);
    });
  }
  pn(Se, (b) => gn?.(b));
  var Me = v(ge, 2), He = u(Me), qe = u(He);
  {
    var Je = (b) => {
      var A = Zd(), m = ze(A), M = v(m, 2), B = u(M), $ = v(B, 2), q = u($), V = u(q), ue = v(q, 2), _e = u(ue), be = v($, 2), Te = v(M, 2);
      a(Te, () => "stacks", () => o().on), L(
        (Oe, Le, me, Ee) => {
          ke(B, "title", Oe), B.disabled = !f().previous, E(V, Le), E(_e, me), ke(be, "title", Ee), be.disabled = !f().next;
        },
        [
          () => f().previous ? ha(f().previous) : "No earlier photos",
          () => ha(f().day),
          () => ha(f().day, "short"),
          () => f().next ? ha(f().next) : "No later photos"
        ]
      ), Q("click", m, () => T()()), Q("click", B, () => y()(f().previous)), Q("click", be, () => y()(f().next)), S(b, A);
    }, lt = (b) => {
      var A = tf(), m = u(A);
      a(m, () => "sort");
      var M = v(m, 2);
      a(M, () => "filters", () => n(fe) > 0);
      var B = v(M, 2);
      a(B, () => "stacks", () => o().on);
      var $ = v(B, 2);
      let q;
      var V = v($, 2);
      {
        var ue = (_e) => {
          var be = ef(), Te = u(be);
          Ue(Te, 17, () => n(ve), (Le) => Le.dimension + " " + Le.value, (Le, me) => {
            var Ee = $d(), je = u(Ee), dt = u(je);
            L(() => {
              ke(Ee, "title", `${n(me).title ?? ""}: ${n(me).label ?? ""}`), ke(Ee, "aria-label", `Remove ${n(me).title ?? ""}: ${n(me).label ?? ""}`), E(dt, n(me).label);
            }), Q("click", Ee, () => ie(n(me))), S(Le, Ee);
          });
          var Oe = v(Te, 2);
          Q("click", Oe, () => g()()), S(_e, be);
        };
        W(V, (_e) => {
          n(ve).length && _e(ue);
        });
      }
      L(() => {
        q = Ae($, 1, "menu svelte-zne36e", null, q, { on: _() }), ke($, "aria-checked", _());
      }), Q("click", $, () => z()(!_())), S(b, A);
    };
    W(qe, (b) => {
      f() ? b(Je) : b(lt, -1);
    });
  }
  var ot = v(qe, 2), ct = u(ot), nt = v(ot, 2);
  {
    var Qe = (b) => {
      var A = nf(), m = ze(A), M = v(m, 2);
      Q("click", m, () => location.assign("/add")), Q("click", M, () => re()()), S(b, A);
    };
    W(nt, (b) => {
      f() || b(Qe);
    });
  }
  pn(He, (b) => gn?.(b));
  var Ge = v(He, 2);
  {
    var Et = (b) => {
      Lr(b, {
        label: "Sort",
        get left() {
          return n(ee);
        },
        get width() {
          return n(le);
        },
        children: (A, m) => {
          var M = rf();
          Ue(M, 21, () => n(ne), (B) => B.value, (B, $) => {
            var q = af();
            let V;
            var ue = u(q), _e = u(ue);
            L(() => {
              V = Ae(q, 1, "item", null, V, { on: n($).value === l() }), ke(q, "aria-checked", n($).value === l()), ke(q, "data-current", n($).value === l()), E(_e, n($).label);
            }), Q("click", q, () => {
              k()(n($).value), he();
            }), S(B, q);
          }), S(A, M);
        },
        $$slots: { default: !0 }
      });
    }, gt = (b) => {
      Lr(b, {
        label: "Filters",
        get left() {
          return n(ee);
        },
        get width() {
          return n(le);
        },
        children: (A, m) => {
          Ld(A, {
            get dimensions() {
              return n(J);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(G);
            },
            get onfilter() {
              return p();
            },
            get onclear() {
              return g();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, xt = (b) => {
      Lr(b, {
        label: "Stacks",
        get left() {
          return n(ee);
        },
        get width() {
          return n(le);
        },
        children: (A, m) => {
          {
            let M = /* @__PURE__ */ Y(() => r()?.stacking), B = /* @__PURE__ */ Y(() => !d() && c() !== null && c() === i());
            Gd(A, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(M);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(B);
              },
              get onstack() {
                return x();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    W(Ge, (b) => {
      n(O) === "sort" ? b(Et) : n(O) === "filters" ? b(gt, 1) : n(O) === "stacks" && b(xt, 2);
    });
  }
  Rn(pe, (b) => w(F, b), () => n(F));
  var ut = v(pe, 2);
  {
    var _t = (b) => {
      var A = lf(), m = u(A), M = u(m), B = u(M), $ = v(M, 2), q = u($), V = v($, 2), ue = u(V), _e = v(V, 2), be = u(_e), Te = v(m, 2);
      {
        var Oe = (Ee) => {
          var je = sf();
          L(() => je.disabled = ae()), Q("click", je, () => U()()), S(Ee, je);
        };
        W(Te, (Ee) => {
          U() && Ee(Oe);
        });
      }
      var Le = v(Te, 2), me = v(Le, 2);
      pn(A, (Ee) => gn?.(Ee)), L(
        (Ee, je) => {
          E(B, Ee), E(q, h().stacks === 1 ? "stack" : "stacks"), E(ue, je), E(be, h().photos === 1 ? "photo" : "photos");
        },
        [
          () => De(h().stacks),
          () => De(h().photos)
        ]
      ), Q("click", Le, () => C()()), Q("click", me, () => D()()), S(b, A);
    };
    W(ut, (b) => {
      h().stacks && !f() && b(_t);
    });
  }
  L(
    (b) => {
      E(Ne, b), E(Re, n(G) === 1 ? "photo" : "photos"), ke(ot, "title", n(N) === "dark" ? "White background" : "Black background"), ke(ot, "aria-label", n(N) === "dark" ? "White background" : "Black background"), E(ct, n(N) === "dark" ? "☀" : "☾");
    },
    [() => n(G) === null ? "…" : De(n(G))]
  ), Q("click", ot, () => w(N, bs(n(N) === "dark" ? "light" : "dark"), !0)), Ba(Me, "clientWidth", (b) => w(H, b)), S(e, Z), Xe();
}
et(["click"]);
function uf(e) {
  const t = e.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: e.flatMap((a) => a.shas), stack: t.key };
}
function df(e, t) {
  const a = e.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function ff(e) {
  return { action: "remove", photos: [e.s] };
}
function vf(e, t = []) {
  return { action: "reset", photos: [...e.map((a) => a.s), ...t] };
}
function hf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Vt = 4, gr = 220, pf = 340, ns = {
  plain: { gap: Vt, row: Vt, lead: 0, trail: 0 },
  pile: { gap: 22, row: 34, lead: 14, trail: 0 },
  fan: { gap: 28, row: 30, lead: 14, trail: 12 },
  sheaf: { gap: 10, row: 36, lead: 26, trail: 0 }
}, Fa = 3;
function _r(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function gf(e, t, a, r, s, l = Vt) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 1 / 0;
    for (; c < e.length && (i += _r(e[c]), c++, d = (a - l * (c - o - 1)) / i, !(d <= gr)); )
      ;
    if (d > gr && !r) break;
    s(o, c, Math.round(Math.min(d, pf))), o = c;
  }
  return o;
}
function bo(e, t, a, r = Vt) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const i = o === e.to - 1 ? a - l : Math.round(_r(t[o]) * e.height);
    s.push({ index: o, x: l, w: i }), l += i + r;
  }
  return s;
}
function _f(e) {
  const t = (e.m ?? []).filter((a) => a.id !== e.id);
  return t.length <= Fa ? t : Array.from({ length: Fa }, (a, r) => t[Math.floor((r + 0.5) * t.length / Fa)]);
}
const zr = Math.PI / 180, bf = [
  { turn: 1, x: 0.5, y: -0.55 },
  { turn: -0.8, x: -0.75, y: 0.35 },
  { turn: 0.45, x: -0.35, y: -1 }
];
function mf(e, t, a, r, s = 0) {
  const l = ns[e], o = [];
  for (let c = 0; c < Math.min(t, Fa); c++) {
    const i = c + 1;
    if (e === "sheaf") {
      const d = (f) => {
        const _ = 1 - Math.min(0.04, 14 / a) * i;
        return { x: 0, y: -f * i - r * (1 - _) / 2, r: 0, s: _ };
      };
      o.push({ rest: d(t === 1 ? 11 : 8), open: d(t === 1 ? 20 : 15) });
    } else if (e === "fan") {
      const d = (f, _) => {
        const h = Math.asin(Math.min(0.2, f / (1.6 * r), f / a)) * (i / t);
        return { x: 1.1 * r * Math.sin(h), y: 1.1 * r * (1 - Math.cos(h)) - _ * i, r: h / zr, s: 1 };
      };
      o.push({ rest: d(l.gap - 6, 2.5), open: d(l.gap + 14, 5) });
    } else {
      const d = bf[c], f = s % 2 ? -1 : 1, _ = (h, p) => {
        const k = h * 0.42, x = d.x * f * k, g = d.y * k, y = h - Math.max(Math.abs(x), Math.abs(g)), T = Math.min(p * zr, Math.asin(Math.min(1, 2 * y / Math.max(a, r))));
        return { x, y: g, r: d.turn * f * T / zr, s: 1 };
      };
      o.push({ rest: _(l.gap - 6, 5), open: _(l.gap + 12, 8) });
    }
  }
  return o;
}
function cl(e, t, a, r, s = Vt) {
  const l = nr(e, r.top, r.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > r.bottom || i.top + i.height < r.top))
      for (const d of bo(i, t, a, s))
        d.x <= r.right && d.x + d.w >= r.left && o.push(d.index);
  }
  return o;
}
function nr(e, t, a) {
  if (!e.length) return null;
  let r = 0, s = e.length - 1;
  for (; r < s; ) {
    const o = r + s >> 1;
    e[o].top + e[o].height < t ? r = o + 1 : s = o;
  }
  const l = r;
  for (s = e.length - 1; r < s; ) {
    const o = r + s + 1 >> 1;
    e[o].top <= a ? r = o : s = o - 1;
  }
  return [l, Math.max(l, r)];
}
var wf = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt=""/>'), yf = /* @__PURE__ */ R('<span class="is svelte-5g1i2z">Cover</span>'), kf = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), xf = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Sf = /* @__PURE__ */ R('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Ef = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Mf = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Tf = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Af(e, t) {
  Ve(t, !0);
  let a = se(t, "frames", 19, () => []), r = se(t, "cover", 3, null), s = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), i = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), f = se(t, "fixing", 3, !1), _ = se(t, "still", 3, !1), h = se(t, "back", 3, !1), p = se(t, "forward", 3, !1), k = se(t, "onstep", 3, () => {
  }), x = se(t, "onreveal", 3, () => {
  }), g = se(t, "onclose", 3, () => {
  }), y = /* @__PURE__ */ X(We(document.documentElement.clientWidth)), T = /* @__PURE__ */ X(We(document.documentElement.clientHeight));
  const z = 28, C = 84, D = 44, U = /* @__PURE__ */ Y(() => n(y) < 640), ae = /* @__PURE__ */ Y(() => n(U) ? 12 : 72), re = /* @__PURE__ */ Y(() => a().length === 1 ? "one photograph" : `${a().length} frames in this stack`), O = /* @__PURE__ */ Y(() => a().findIndex((q) => q.id === r()));
  let N = /* @__PURE__ */ X(null), F = /* @__PURE__ */ X(We(/* @__PURE__ */ new Set()));
  const H = 4, I = 25, G = { x: 0, y: 0, w: 0, h: 0 }, J = /* @__PURE__ */ Y(() => Math.max(0, n(y) - n(ae) * 2)), ne = /* @__PURE__ */ Y(() => Math.max(0, n(T) - z - C)), de = /* @__PURE__ */ Y(() => n(J) > 0 && n(ne) > 0 ? j(a(), n(J), n(ne)) : a().map(() => G));
  function fe(q, V, ue) {
    const _e = [];
    let be = 0, Te = 0;
    for (let Oe = 0; Oe < q.length; Oe++)
      Te += _r(q[Oe]), Te * ue + Vt * (Oe - be) >= V && (_e.push({ from: be, to: Oe + 1, sum: Te }), be = Oe + 1, Te = 0);
    return be < q.length && _e.push({ from: be, to: q.length, sum: Te }), _e;
  }
  function ve(q, V, ue) {
    return q.map((_e, be) => {
      const Te = (V - Vt * (_e.to - _e.from - 1)) / _e.sum;
      return be === q.length - 1 && Te > ue ? ue : Te;
    });
  }
  function ie(q, V, ue) {
    return ve(q, V, ue).reduce((_e, be) => _e + be, 0) + Vt * (q.length - 1);
  }
  function j(q, V, ue) {
    let _e = H, be = Math.max(H, ue);
    for (let Ee = 0; Ee < I; Ee++) {
      const je = (_e + be) / 2;
      ie(fe(q, V, je), V, je) <= ue ? _e = je : be = je;
    }
    const Te = fe(q, V, _e), Oe = ve(Te, V, _e), Le = [];
    let me = (ue - (Oe.reduce((Ee, je) => Ee + je, 0) + Vt * (Te.length - 1))) / 2;
    return Te.forEach((Ee, je) => {
      const dt = Oe[je], Lt = [];
      for (let Ke = Ee.from; Ke < Ee.to; Ke++) Lt.push(_r(q[Ke]) * dt);
      const bt = Lt.reduce((Ke, Pt) => Ke + Pt, 0) + Vt * (Lt.length - 1);
      let Ye = (V - bt) / 2;
      for (const Ke of Lt)
        Le.push({
          x: Math.round(Ye),
          y: Math.round(me),
          w: Math.round(Ke),
          h: Math.round(dt)
        }), Ye += Ke + Vt;
      me += dt + Vt;
    }), Le;
  }
  function le(q, V) {
    const ue = q.id === r() ? s() : l().get(q.id);
    if (!ue || !V.w || !V.h) return null;
    const _e = ue.left + ue.width / 2 - (n(ae) + V.x + V.w / 2), be = ue.top - n(oe) + ue.height / 2 - (z + V.y + V.h / 2);
    return `translate(${_e}px, ${be}px) rotate(${ue.turn ?? 0}deg) scale(${ue.width / V.w}, ${ue.height / V.h})`;
  }
  let ee = window.scrollY, oe = /* @__PURE__ */ X(0);
  wt(() => {
    s(), ee = window.scrollY;
  });
  let he = /* @__PURE__ */ X(null);
  wt(() => {
    const q = r();
    w(he, null);
    const V = setTimeout(
      async () => {
        const ue = await o()(q);
        q === r() && w(he, ue, !0);
      },
      90
    );
    return () => clearTimeout(V);
  });
  const K = 1600;
  let ce = /* @__PURE__ */ X(!1), xe = 0;
  function Z() {
    w(ce, !1), clearTimeout(xe), xe = setTimeout(() => w(ce, !0), K);
  }
  const pe = 220;
  let ge = /* @__PURE__ */ X(!1), Se = 0;
  function Pe() {
    n(ge) || (w(oe, window.scrollY - ee), w(ge, !0), Se = setTimeout(g(), pe));
  }
  function Ne(q, V = !1) {
    n(ge) || k()(q, V);
  }
  function tt(q) {
    if (q.key === "Escape") {
      Pe();
      return;
    }
    q.key !== "ArrowLeft" && q.key !== "ArrowRight" || (q.preventDefault(), Ne(q.key === "ArrowLeft" ? -1 : 1, q.repeat));
  }
  function Re(q) {
    q.target.closest(".frame, .lane, .actions") || Pe();
  }
  function ye(q) {
    n(ge) || (x()(q), Pe());
  }
  $t(() => (n(N)?.focus(), Z(), () => {
    clearTimeout(xe), clearTimeout(Se);
  }));
  var Ce = Tf();
  Tt("keydown", jt, tt), Tt("pointerdown", jt, Re), Tt("pointermove", jt, Z);
  let Me;
  ft(Ce, "", {}, { "--leave": "220ms" });
  var He = u(Ce);
  let qe;
  Ue(He, 23, a, (q) => q.id, (q, V, ue) => {
    var _e = Sf();
    let be, Te;
    var Oe = u(_e), Le = u(Oe);
    {
      var me = (Ye) => {
        var Ke = wf();
        L(() => ke(Ke, "src", `/t/${n(V).s ?? ""}.webp`)), S(Ye, Ke);
      }, Ee = /* @__PURE__ */ Y(() => n(ue) === n(O) || l().has(n(V).id));
      W(Le, (Ye) => {
        n(Ee) && Ye(me);
      });
    }
    var je = v(Le, 2);
    let dt;
    var Lt = v(Oe, 2);
    {
      var bt = (Ye) => {
        var Ke = xf();
        let Pt;
        var cn = u(Ke);
        {
          var Ea = (en) => {
            var Ht = yf();
            S(en, Ht);
          }, un = (en) => {
            var Ht = kf();
            L(() => Ht.disabled = f()), Q("click", Ht, () => d()("cover", n(V))), S(en, Ht);
          };
          W(cn, (en) => {
            n(ue) === n(O) ? en(Ea) : en(un, -1);
          });
        }
        var Bn = v(cn, 2);
        L(() => {
          Pt = Ae(Ke, 1, "tools svelte-5g1i2z", null, Pt, { small: n(de)[n(ue)].w < 236 }), Bn.disabled = f();
        }), Q("click", Bn, () => d()("remove", n(V))), S(Ye, Ke);
      };
      W(Lt, (Ye) => {
        a().length > 1 && i() && Ye(bt);
      });
    }
    L(
      (Ye, Ke, Pt) => {
        be = Ae(_e, 1, "frame svelte-5g1i2z", null, be, Ye), Te = ft(_e, "", Te, Ke), ke(je, "src", `/d/${n(V).s ?? ""}.webp`), dt = Ae(je, 1, "svelte-5g1i2z", null, dt, Pt);
      },
      [
        () => ({
          cover: n(ue) === n(O),
          flies: n(ue) === n(O) || l().has(n(V).id)
        }),
        () => ({
          left: `${n(de)[n(ue)].x ?? ""}px`,
          top: `${n(de)[n(ue)].y ?? ""}px`,
          width: `${n(de)[n(ue)].w ?? ""}px`,
          height: `${n(de)[n(ue)].h ?? ""}px`,
          "--flight": le(n(V), n(de)[n(ue)])
        }),
        () => ({ loaded: n(F).has(n(V).id) })
      ]
    ), Q("click", Oe, () => ye(n(V))), Tt("load", je, () => w(F, new Set(n(F)).add(n(V).id), !0)), S(q, _e);
  });
  var Je = v(He, 2);
  let lt;
  var ot = u(Je), ct = u(ot), nt = v(ot, 2);
  {
    var Qe = (q) => {
      var V = Ef(), ue = v(u(V)), _e = u(ue);
      L(
        (be) => {
          V.disabled = !n(he)?.day, E(_e, be);
        },
        [() => n(he)?.day ? De(n(he).count) : ""]
      ), Q("click", V, () => c()(r())), S(q, V);
    };
    W(nt, (q) => {
      c() && q(Qe);
    });
  }
  var Ge = v(nt, 2), Et = v(Ge, 2);
  {
    var gt = (q) => {
      var V = Mf(), ue = u(V);
      L(() => {
        V.disabled = f(), E(ue, a().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", V, () => d()("reset")), S(q, V);
    }, xt = /* @__PURE__ */ Y(() => i() && (a().length > 1 || hf(i())));
    W(Et, (q) => {
      n(xt) && q(gt);
    });
  }
  var ut = v(Je, 2);
  let _t, b;
  var A = u(ut);
  pn(A, (q) => gn?.(q));
  var m = v(ut, 2);
  let M, B;
  var $ = u(m);
  pn($, (q) => gn?.(q)), Rn(Ce, (q) => w(N, q), () => n(N)), L(
    (q) => {
      Me = Ae(Ce, 1, "glass pane svelte-5g1i2z", null, Me, {
        resting: n(ce),
        leaving: n(ge),
        still: _()
      }), ke(Ce, "aria-label", n(re)), qe = ft(He, "", qe, { inset: `28px ${n(ae) ?? ""}px 84px` }), lt = Ae(Je, 1, "glass actions svelte-5g1i2z", null, lt, { narrow: n(U) }), E(ct, q), _t = Ae(ut, 1, "lane svelte-5g1i2z", null, _t, { narrow: n(U) }), b = ft(ut, "", b, {
        width: "44px",
        left: `${(n(U) ? n(ae) : (n(ae) - D) / 2) ?? ""}px`
      }), A.disabled = !h(), M = Ae(m, 1, "lane svelte-5g1i2z", null, M, { narrow: n(U) }), B = ft(m, "", B, {
        width: "44px",
        right: `${(n(U) ? n(ae) : (n(ae) - D) / 2) ?? ""}px`
      }), $.disabled = !p();
    },
    [
      () => n(he)?.day ? ha(n(he).day, n(U) ? "short" : "long") : ""
    ]
  ), Q("click", Ge, () => ye(a()[Math.max(0, n(O))])), Q("click", A, () => Ne(-1)), Q("click", $, () => Ne(1)), Ba(Ce, "clientWidth", (q) => w(y, q)), Ba(Ce, "clientHeight", (q) => w(T, q)), S(e, Ce), Xe();
}
et(["click"]);
var Pf = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), Rf = /* @__PURE__ */ R(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Cf = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Of = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), jf = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Nf(e, t) {
  Ve(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function l() {
    w(r, !0), w(s, null);
    try {
      w(a, await $e.probe(), !0);
    } catch (p) {
      w(s, String(p), !0);
    } finally {
      w(r, !1);
    }
  }
  var o = jf(), c = u(o), i = u(c), d = v(c, 2);
  {
    var f = (p) => {
      var k = Pf(), x = u(k);
      L(() => E(x, n(s))), S(p, k);
    }, _ = (p) => {
      var k = Mn(), x = ze(k);
      {
        var g = (T) => {
          var z = Rf(), C = v(u(z), 2);
          L(
            (D) => E(C, ` above are formats the header
        reader cannot measure (${D ?? ""}) or files with no
        extension.`),
            [() => n(a).formats.join(" ")]
          ), S(T, z);
        }, y = (T) => {
          var z = Cf(), C = u(z), D = u(C), U = v(C, 2), ae = u(U);
          L(
            (re) => {
              E(D, re), E(ae, n(a).command);
            },
            [() => De(n(a).worklist)]
          ), S(T, z);
        };
        W(x, (T) => {
          n(a).worklist === 0 ? T(g) : T(y, -1);
        });
      }
      S(p, k);
    }, h = (p) => {
      var k = Of(), x = u(k);
      L(() => E(x, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), S(p, k);
    };
    W(d, (p) => {
      n(s) ? p(f) : n(a) ? p(_, 1) : p(h, -1);
    });
  }
  L(() => {
    c.disabled = n(r), E(i, n(r) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), S(e, o), Xe();
}
et(["click"]);
var Lf = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), If = /* @__PURE__ */ R('<pre class="svelte-1xjbga"> </pre>'), zf = /* @__PURE__ */ R('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Ff = /* @__PURE__ */ R(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Df = /* @__PURE__ */ R('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), qf = /* @__PURE__ */ R('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Bf = /* @__PURE__ */ R(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Hf = /* @__PURE__ */ R('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Yf = /* @__PURE__ */ R(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Kf(e, t) {
  Ve(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null);
  const o = /* @__PURE__ */ Y(() => n(a)?.state === "running"), c = /* @__PURE__ */ Y(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const T = await $e.rebuildStatus();
      w(a, T, !0), w(s, null), T.state === "done" && T.started_at !== n(l) && (w(l, T.started_at, !0), t.oncomplete?.());
    } catch (T) {
      w(s, String(T), !0);
    }
  }
  $t(() => {
    i();
  }), wt(() => {
    if (!n(o)) return;
    const T = setInterval(i, 700);
    return () => clearInterval(T);
  });
  async function d() {
    w(r, !0), w(s, null);
    try {
      w(a, await $e.rebuild(), !0);
    } catch (T) {
      w(s, String(T), !0);
    }
  }
  function f(T) {
    T.key === "Escape" && w(r, !1);
  }
  var _ = Yf();
  Tt("keydown", jt, f);
  var h = ze(_), p = u(h), k = u(p), x = v(p, 2), g = v(h, 2);
  {
    var y = (T) => {
      var z = Hf(), C = ze(z), D = v(C, 2), U = u(D), ae = v(u(U), 4), re = u(ae), O = v(ae, 2), N = v(U, 2);
      {
        var F = (ve) => {
          var ie = Lf(), j = u(ie);
          L(() => E(j, n(s))), S(ve, ie);
        };
        W(N, (ve) => {
          n(s) && ve(F);
        });
      }
      var H = v(N, 2);
      Ue(H, 17, () => n(a)?.steps ?? [], kn, (ve, ie) => {
        var j = zf();
        let le;
        var ee = u(j), oe = u(ee), he = u(oe);
        {
          var K = (Re) => {
            var ye = En("✓");
            S(Re, ye);
          }, ce = (Re) => {
            var ye = En("✕");
            S(Re, ye);
          }, xe = (Re) => {
            var ye = En("·");
            S(Re, ye);
          }, Z = (Re) => {
            var ye = En(" ");
            S(Re, ye);
          };
          W(he, (Re) => {
            n(ie).state === "done" ? Re(K) : n(ie).state === "failed" ? Re(ce, 1) : n(ie).state === "running" ? Re(xe, 2) : Re(Z, -1);
          });
        }
        var pe = v(oe, 2), ge = u(pe), Se = v(pe, 4), Pe = u(Se), Ne = v(ee, 2);
        {
          var tt = (Re) => {
            var ye = If(), Ce = u(ye);
            L((Me) => E(Ce, Me), [() => n(ie).log.join(`
`)]), S(Re, ye);
          };
          W(Ne, (Re) => {
            n(ie).log.length && Re(tt);
          });
        }
        L(() => {
          le = Ae(j, 1, "step svelte-1xjbga", null, le, {
            on: n(ie).state === "running",
            bad: n(ie).state === "failed"
          }), E(ge, n(ie).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), E(Pe, n(ie).seconds === null ? "" : n(ie).seconds + "s");
        }), S(ve, j);
      });
      var I = v(H, 2);
      {
        var G = (ve) => {
          var ie = Ff(), j = ze(ie), le = u(j);
          L(() => E(le, n(a).error)), S(ve, ie);
        }, J = (ve) => {
          var ie = Df();
          S(ve, ie);
        }, ne = (ve) => {
          var ie = qf();
          S(ve, ie);
        };
        W(I, (ve) => {
          n(a)?.state === "failed" ? ve(G) : n(a)?.state === "done" ? ve(J, 1) : n(o) && ve(ne, 2);
        });
      }
      var de = v(I, 2);
      {
        var fe = (ve) => {
          var ie = Bf(), j = v(u(ie), 6), le = u(j);
          L(() => E(le, `python -m photolib.restore_state ${n(c) ?? ""}`)), S(ve, ie);
        };
        W(de, (ve) => {
          n(c) && ve(fe);
        });
      }
      L(() => E(re, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", C, () => w(r, !1)), Q("click", O, () => w(r, !1)), S(T, z);
    };
    W(g, (T) => {
      n(r) && T(y);
    });
  }
  L(() => {
    p.disabled = n(o), E(k, n(o) ? "applying…" : "Apply to grid"), x.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", p, d), Q("click", x, () => w(r, !0)), S(e, _), Xe();
}
et(["click"]);
var Uf = /* @__PURE__ */ R('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), ul = /* @__PURE__ */ R("<option> </option>"), Wf = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Gf = /* @__PURE__ */ R('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Vf = /* @__PURE__ */ R('<div class="none muted svelte-bqi9ky"> </div>'), Xf = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><!></div>');
function Jf(e, t) {
  Ve(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1);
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
  ], l = {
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ Y(() => a() ? l[a().column] ?? ["="] : ["="]), i = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null");
  function d(x, g) {
    const y = { ...a(), [x]: g };
    if (x === "column") {
      const T = l[g] ?? ["="];
      T.includes(y.op) || (y.op = T[0]), y.value = o.has(g) ? 0 : "";
    }
    x === "op" && g === "is null" && (y.value = null), x === "value" && o.has(y.column) && (y.value = Number(g) || 0), t.onedit(y);
  }
  var f = Xf(), _ = u(f);
  {
    var h = (x) => {
      var g = Uf(), y = u(g), T = u(y), z = v(y, 2), C = u(z);
      L(() => {
        E(T, `${t.screen.title ?? ""} does not save a rule.`), E(C, t.screen.blurb);
      }), S(x, g);
    }, p = (x) => {
      var g = Gf(), y = ze(g), T = u(y);
      Ue(T, 21, () => s, kn, (j, le) => {
        var ee = ul(), oe = u(ee), he = {};
        L(() => {
          E(oe, n(le)), he !== (he = n(le)) && (ee.value = (ee.__value = n(le)) ?? "");
        }), S(j, ee);
      });
      var z;
      Qa(T);
      var C = v(T, 2);
      Ue(C, 21, () => n(c), kn, (j, le) => {
        var ee = ul(), oe = u(ee), he = {};
        L(() => {
          E(oe, n(le)), he !== (he = n(le)) && (ee.value = (ee.__value = n(le)) ?? "");
        }), S(j, ee);
      });
      var D;
      Qa(C);
      var U = v(C, 2);
      {
        var ae = (j) => {
          var le = Wf();
          L(() => ua(le, a().value ?? "")), Q("input", le, (ee) => d("value", ee.currentTarget.value)), S(j, le);
        };
        W(U, (j) => {
          n(i) && j(ae);
        });
      }
      var re = v(U, 2), O = u(re);
      O.value = O.__value = "exclude";
      var N = v(O);
      N.value = N.__value = "include";
      var F;
      Qa(re);
      var H = v(re, 2), I = u(H);
      I.value = I.__value = "end";
      var G = v(I);
      G.value = G.__value = "0";
      var J;
      Qa(H);
      var ne = v(H, 2), de = u(ne), fe = v(ne, 2), ve = v(y, 2), ie = u(ve);
      L(
        (j, le) => {
          z !== (z = a().column) && (T.value = (T.__value = a().column) ?? "", Na(T, a().column)), D !== (D = a().op) && (C.value = (C.__value = a().op) ?? "", Na(C, a().op)), F !== (F = a().decision ?? "exclude") && (re.value = (re.__value = a().decision ?? "exclude") ?? "", Na(re, a().decision ?? "exclude")), J !== (J = j) && (H.value = (H.__value = j) ?? "", Na(H, j)), ne.disabled = r(), E(de, r() ? "saving…" : "Confirm"), E(ie, `${le ?? ""} → ${a().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(a().at ?? "end"),
          () => gd(a())
        ]
      ), Q("change", T, (j) => d("column", j.currentTarget.value)), Q("change", C, (j) => d("op", j.currentTarget.value)), Q("change", re, (j) => d("decision", j.currentTarget.value)), Q("change", H, (j) => d("at", j.currentTarget.value)), Q("click", ne, function(...j) {
        t.onconfirm?.apply(this, j);
      }), Q("click", fe, function(...j) {
        t.onclear?.apply(this, j);
      }), S(x, g);
    }, k = (x) => {
      var g = Vf(), y = u(g);
      L(() => E(y, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), S(x, g);
    };
    W(_, (x) => {
      t.screen.rule === !1 ? x(h) : a() ? x(p, 1) : x(k, -1);
    });
  }
  S(e, f), Xe();
}
et(["change", "input", "click"]);
var Qf = /* @__PURE__ */ R('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Zf = /* @__PURE__ */ R('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), $f = /* @__PURE__ */ R('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), ev = /* @__PURE__ */ R('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function tv(e, t) {
  Ve(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var l = ev(), o = u(l), c = v(u(o)), i = u(c), d = v(o, 2);
  {
    var f = (k) => {
      var x = Qf();
      S(k, x);
    };
    W(d, (k) => {
      a().length === 0 && k(f);
    });
  }
  var _ = v(d, 2);
  Ue(_, 19, a, (k) => k.id, (k, x, g) => {
    var y = Zf();
    let T;
    var z = u(y), C = u(z), D = u(C), U = v(C, 2), ae = u(U), re = v(U, 2), O = u(re), N = v(z, 2), F = u(N), H = u(F), I = v(F, 2), G = u(I), J = v(I, 4), ne = v(J, 2), de = v(ne, 2);
    L(
      (fe, ve) => {
        T = Ae(y, 1, "rule svelte-aof9c2", null, T, { exclude: n(x).decision === "exclude" }), E(D, n(g)), E(ae, n(x).predicate), E(O, n(x).decision), E(H, `${fe ?? ""} paths`), E(G, ve), J.disabled = s() || n(g) === 0, ne.disabled = s() || n(g) === a().length - 1, de.disabled = s();
      },
      [
        () => De(n(x).paths),
        () => St(n(x).bytes)
      ]
    ), Q("click", J, () => t.onmove(n(x), n(g) - 1)), Q("click", ne, () => t.onmove(n(x), n(g) + 1)), Q("click", de, () => t.ondelete(n(x))), S(k, y);
  });
  var h = v(_, 2);
  {
    var p = (k) => {
      var x = $f(), g = v(u(x), 2), y = u(g), T = u(y), z = v(y, 2), C = u(z);
      L(
        (D, U) => {
          E(T, `${D ?? ""} paths`), E(C, U);
        },
        [
          () => De(r().paths),
          () => St(r().bytes)
        ]
      ), S(k, x);
    };
    W(h, (k) => {
      r() && k(p);
    });
  }
  L(() => E(i, `${a().length ?? ""} rules · top-down, first match wins`)), S(e, l), Xe();
}
et(["click"]);
function ys(e) {
  return e.k ?? e.s;
}
function Za(e) {
  const t = e.m ?? [e];
  return {
    key: ys(e),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function nv(e, t) {
  const a = new Map(t.map((l) => [l.key, l]));
  let r = !1;
  const s = e.map((l) => {
    const o = a.get(l.key);
    return o === void 0 || av(l.ids, o.ids) ? l : (r = !0, o);
  });
  return r ? s : e;
}
function av(e, t) {
  return e.length === t.length && e.every((a, r) => a === t[r]);
}
function rv(e, t) {
  const a = e.filter((r) => r.key !== t.key);
  return a.length === e.length ? [...e, t] : a;
}
function dl(e, t, a) {
  if (!a) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const r = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !r.has(s.key))];
}
function sv(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, a) => t + a.ids.length, 0)
  };
}
function lv(e) {
  const t = Object.entries(e.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${mo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function mo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function ov(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return lv(e) + `
` + a;
}
const fl = 2500, iv = 1, cv = 2, vl = 4, uv = 3e7, dv = 1.2, fv = 110, vv = 2200, yn = /* @__PURE__ */ new WeakMap();
function hv(e) {
  return yn.get(e).photo.getBoundingClientRect();
}
function pv(e) {
  const { photo: t, cards: a } = yn.get(e), r = t.getBoundingClientRect(), s = /* @__PURE__ */ new Map();
  for (const l of a) {
    if (l.hidden) continue;
    const o = new DOMMatrixReadOnly(getComputedStyle(l).transform), c = Math.hypot(o.a, o.b), i = r.width * c, d = r.height * c;
    s.set(Number(l.dataset.id), {
      left: r.left + (r.width - i) / 2 + o.e,
      top: r.top + (r.height - d) / 2 + o.f,
      width: i,
      height: d,
      turn: Math.atan2(o.b, o.a) * 180 / Math.PI
    });
  }
  return s;
}
function gv(e, t, a) {
  const r = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = a.look ?? "plain", f = ns[d], _ = f.lead, h = null, p = null, k = null, x = !1, g = !1, y = 0, T = 0, z = 0, C = a.onState || (() => {
  }), D = !0, U = 0, ae = !1;
  function re(b) {
    y <= 0 || (i = gf(r, i, y, b, (A, m, M) => {
      s.push({ top: _, height: M, from: A, to: m }), _ += M + f.row;
    }, f.gap), N());
  }
  function O() {
    if (p === null || x || y <= 0 || i >= p) return 0;
    const b = s.length ? i / s.length : Math.max(1, y / gr), A = s.length ? (_ - f.lead) / s.length : gr + f.row, m = Math.round((p - i) / b * A);
    return Math.max(0, Math.min(m, uv - _));
  }
  function N() {
    e.style.height = _ + O() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function F() {
    return window.scrollY - e.offsetTop;
  }
  function H() {
    const b = o.pop();
    if (b) return b;
    const A = document.createElement("div");
    A.className = "tile", A.tabIndex = -1;
    const m = document.createElement("div");
    m.className = "tile-photo";
    const M = document.createElement("img");
    return M.decoding = "async", M.draggable = !1, M.addEventListener("load", () => A.classList.add("loaded")), M.addEventListener("error", () => A.classList.add("missing")), m.appendChild(M), A.appendChild(m), yn.set(A, { img: M, photo: m, cards: [], tally: null, asked: !1 }), a.extend && a.extend(A), A;
  }
  function I(b, A) {
    const m = yn.get(A);
    m.img.removeAttribute("src");
    for (const M of m.cards) M.firstChild.removeAttribute("src");
    m.asked = !1, A.classList.remove("loaded", "missing", "error", "found"), m.photo.style.backgroundImage = "", A.remove(), l.delete(b), o.push(A);
  }
  function G(b) {
    const A = yn.get(b);
    for (let m = 0; m < Fa; m++) {
      const M = document.createElement("div");
      M.className = "print";
      const B = document.createElement("img");
      B.decoding = "async", B.draggable = !1, B.fetchPriority = "low", B.addEventListener("load", () => M.classList.add("in")), M.appendChild(B), b.insertBefore(M, b.firstChild), A.cards.push(M);
    }
    A.tally = document.createElement("span"), A.tally.className = "tally-chip", A.photo.appendChild(A.tally);
  }
  function J(b, A, m, M) {
    const B = yn.get(b), $ = d === "plain" ? [] : _f(A);
    b.classList.toggle("stacked", $.length > 0), $.length && !B.cards.length && G(b);
    const q = $.length ? mf(d, $.length, m, M, A.id) : [];
    B.cards.forEach((V, ue) => {
      V.classList.remove("in"), V.hidden = ue >= $.length, !V.hidden && (V.dataset.id = String($[ue].id), V.dataset.src = "/t/" + $[ue].s + ".webp", V.style.setProperty("--rest", ne(q[ue].rest)), V.style.setProperty("--open", ne(q[ue].open)));
    }), B.tally && (B.tally.textContent = $.length ? String(A.n) : "");
  }
  const ne = ({ x: b, y: A, r: m, s: M }) => `translate(${b.toFixed(2)}px, ${A.toFixed(2)}px) rotate(${m.toFixed(3)}deg) scale(${M.toFixed(4)})`;
  let de = 0;
  function fe() {
    if (clearTimeout(de), de = 0, d === "plain" || !D) return;
    const b = window.innerHeight, A = F() - b / 2, m = nr(s, A, A + b * 2);
    if (m)
      for (let M = s[m[0]].from; M < s[m[1]].to; M++) {
        const B = yn.get(l.get(M));
        if (!(!B || B.asked)) {
          B.asked = !0;
          for (const $ of B.cards) $.hidden || ($.firstChild.src = $.dataset.src);
        }
      }
  }
  let ve = 0, ie = 0;
  function j() {
    const b = performance.now(), A = Math.abs(window.scrollY - ve) / Math.max(1, b - ie);
    ve = U = window.scrollY, ie = b, A < dv ? fe() : (clearTimeout(de), de = setTimeout(fe, fv));
  }
  function le(b, A, m, M, B, $) {
    let q = l.get(b);
    const V = r[b];
    if (!q) {
      q = H(), q.dataset.index = String(b);
      const ue = yn.get(q).img;
      J(q, V, M, B), ue.fetchPriority = $ ? "high" : "low", ue.src = "/t/" + V.s + ".webp", c.push(b), a.fill && a.fill(q, V), e.appendChild(q), l.set(b, q);
    }
    q.style.width = M + "px", q.style.height = B + "px", q.style.transform = "translate(" + A + "px," + m + "px)";
  }
  function ee(b, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (yn.get(b).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function oe() {
    z = 0;
    for (const b of c) {
      const A = l.get(b);
      A && !A.classList.contains("loaded") && ee(A, r[b]);
    }
    c.length = 0;
  }
  function he(b, A) {
    for (const m of bo(b, r, y, f.gap))
      le(m.index, m.x, b.top, m.w, b.height, A);
  }
  function K() {
    if (!D) return;
    const b = window.innerHeight, A = F(), m = nr(s, A - b * iv, A + b * (1 + cv));
    if (!m) return;
    const M = s[m[0]].from, B = s[m[1]].to;
    for (const [$, q] of Array.from(l))
      ($ < M || $ >= B) && I($, q);
    for (let $ = m[0]; $ <= m[1]; $++) {
      const q = s[$];
      he(q, q.top < A + b && q.top + q.height > A);
    }
    c.length && !z && (z = requestAnimationFrame(oe)), j();
  }
  function ce() {
    return y <= 0 || !D ? !1 : _ - (F() + window.innerHeight) < fl;
  }
  let xe = Promise.resolve();
  function Z() {
    return g || x || (g = !0, xe = ge()), xe;
  }
  function pe(b) {
    typeof b.stacks == "number" ? (p = b.stacks, k = typeof b.total == "number" ? b.total : null) : typeof b.total == "number" && (p = b.total);
  }
  async function ge() {
    const b = T;
    C({ loading: !0, count: r.length, exhausted: x, total: p, tiles: k });
    try {
      do {
        const A = await a.fetchPage(h);
        if (b !== T) return;
        for (const m of A.photos) r.push(m);
        h = A.next, x = h === null, pe(A), re(x), K(), C({ loading: !0, count: r.length, exhausted: x, total: p, tiles: k });
      } while (!x && ce());
    } catch (A) {
      b === T && C({ error: String(A) });
    } finally {
      b === T && (g = !1, C({ loading: !1, count: r.length, exhausted: x, total: p, tiles: k }));
    }
  }
  let Se = 0;
  function Pe() {
    D && (U = window.scrollY, !Se && (Se = requestAnimationFrame(() => {
      Se = 0, K(), Me && ct(), ce() && Z();
    })));
  }
  function Ne(b) {
    const A = nr(s, F(), F() + window.innerHeight), m = [];
    if (A)
      for (const $ of s.slice(A[0], A[1] + 1))
        for (let q = $.from; q < $.to; q++)
          m.push({ id: r[q].id, at: q, offset: $.top - F() });
    for (const [$, q] of Array.from(l)) I($, q);
    s.length = 0, c.length = 0, i = 0, _ = f.lead;
    let M = m[0];
    if (b) {
      b();
      const $ = new Map(r.flatMap((V, ue) => (V.m ?? [V]).map((_e) => [_e.id, ue]))), q = m.filter((V) => $.has(V.id)).map((V) => ({ ...V, at: $.get(V.id), by: Math.abs($.get(V.id) - V.at) }));
      M = q.reduce((V, ue) => ue.by < V.by ? ue : V, q[0]);
    }
    re(x);
    const B = M && s.find(($) => $.to > M.at);
    B && window.scrollY > 0 && window.scrollTo(0, B.top + e.offsetTop - M.offset), K(), ce() && Z();
  }
  async function tt() {
    const b = ++T;
    g = !0, C({ loading: !0 });
    const A = r.length, m = [];
    let M = null;
    try {
      do {
        const B = await a.fetchPage(M);
        if (b !== T) return;
        m.push(...B.photos), M = B.next, pe(B);
      } while (M !== null && m.length < A);
      g = !1, h = M, x = M === null, Ne(() => {
        r.length = 0;
        for (const B of m) r.push(B);
      });
    } catch (B) {
      b === T && C({ error: String(B) });
    } finally {
      b === T && (g = !1, C({ loading: !1, count: r.length, exhausted: x, total: p, tiles: k }));
    }
  }
  const Re = () => e.clientWidth - f.trail;
  function ye() {
    if (!D) return;
    const b = Re();
    b === y || b <= 0 || (y = b, Ne());
  }
  let Ce = !1, Me = null, He = 0, qe = null, Je = !1;
  function lt(b, A) {
    const m = e.getBoundingClientRect();
    return { x: b - m.left, y: A - m.top };
  }
  function ot(b) {
    qe || (qe = document.createElement("div"), qe.className = "marquee", e.appendChild(qe)), qe.hidden = !1, qe.style.width = b.right - b.left + "px", qe.style.height = b.bottom - b.top + "px", qe.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function ct() {
    if (!Me) return;
    const { x: b, y: A } = lt(Me.cx, Me.cy);
    if (!Me.live) {
      if (Math.abs(b - Me.ax) < vl && Math.abs(A - Me.ay) < vl) return;
      Me.live = !0, a.sweepStart(Me.index === null ? null : r[Me.index], Me.index);
    }
    const m = {
      left: Math.min(Me.ax, b),
      right: Math.max(Me.ax, b),
      top: Math.min(Me.ay, A),
      bottom: Math.max(Me.ay, A)
    };
    ot(m), a.sweepMove(cl(s, r, y, m, f.gap).map((M) => r[M]));
  }
  function nt(b) {
    if (Je = !1, !Ce || b.button !== 0 || b.shiftKey) return;
    const { x: A, y: m } = lt(b.clientX, b.clientY), B = cl(s, r, y, { left: A, top: m, right: A, bottom: m }, f.gap);
    Me = {
      ax: A,
      ay: m,
      cx: b.clientX,
      cy: b.clientY,
      index: B.length ? B[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Qe), window.addEventListener("pointerup", Ge), window.addEventListener("pointercancel", Ge);
  }
  function Qe(b) {
    Me && (Me.cx = b.clientX, Me.cy = b.clientY, !He && (He = requestAnimationFrame(() => {
      He = 0, ct();
    })));
  }
  function Ge(b) {
    if (!Me) return;
    window.removeEventListener("pointermove", Qe), window.removeEventListener("pointerup", Ge), window.removeEventListener("pointercancel", Ge), cancelAnimationFrame(He), He = 0, Me.cx = b.clientX, Me.cy = b.clientY, ct();
    const A = Me.live;
    Me = null, qe && (qe.hidden = !0), A && (Je = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", nt);
  function Et(b) {
    if (Je) {
      Je = !1;
      return;
    }
    const A = b.target.closest(".tile");
    if (!A || !e.contains(A)) return;
    const m = Number(A.dataset.index), M = r[m];
    M && a.activate && a.activate(M, b, A, m);
  }
  e.addEventListener("click", Et);
  function gt(b) {
    const A = b.target.closest(".tile");
    if (!A || !a.menu) return;
    const m = Number(A.dataset.index);
    r[m] && a.menu(r[m], b, A, m);
  }
  e.addEventListener("contextmenu", gt), window.addEventListener("scroll", Pe, { passive: !0 });
  let xt = 0;
  const ut = new ResizeObserver(() => {
    clearTimeout(xt), xt = setTimeout(ye, 100);
  });
  ut.observe(e);
  const _t = new IntersectionObserver(
    (b) => {
      D && b.some((A) => A.isIntersecting) && Z();
    },
    { rootMargin: "0px 0px " + fl + "px 0px" }
  );
  return _t.observe(t), y = Re(), Z(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      T++, g = !1;
      for (const [b, A] of Array.from(l)) I(b, A);
      r.length = 0, s.length = 0, c.length = 0, i = 0, _ = f.lead, h = null, p = null, k = null, x = !1, e.style.height = "0px", window.scrollTo(0, 0), Z();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const A = typeof b == "number" ? b : null;
      A !== p && (p = A, N(), C({ total: p }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (a.fill)
        for (const [b, A] of l) a.fill(A, r[b]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(b) {
      b !== d && (d = b, f = ns[b], y = Re(), Ne());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== D && (D = b, clearTimeout(de), b && (window.scrollTo(0, U), ye(), K(), ae ? this.refresh() : ce() && Z()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ae = !D, ae ? Promise.resolve() : (xe = tt(), xe);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const A = (M) => M.id === b || M.m?.some((B) => B.id === b);
      let m = 0;
      for (; ; ) {
        for (; m < r.length; m++) if (A(r[m])) return m;
        if (x) return -1;
        const M = r.length;
        if (await Z(), r.length === M) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      const A = l.get(b);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), vv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (; b >= i && !x; ) {
        const B = i;
        if (await Z(), i === B) break;
      }
      const A = s.find((B) => B.to > b);
      if (!A) return null;
      const m = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + A.top - m)), K();
      const M = l.get(b);
      return M ? { item: r[b], tile: M } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Ce = b;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, A) {
      return r.slice(Math.min(b, A), Math.max(b, A) + 1);
    },
    destroy() {
      T++, e.removeEventListener("click", Et), e.removeEventListener("contextmenu", gt), clearTimeout(de), e.removeEventListener("pointerdown", nt), window.removeEventListener("pointermove", Qe), window.removeEventListener("pointerup", Ge), window.removeEventListener("pointercancel", Ge), window.removeEventListener("scroll", Pe), ut.disconnect(), _t.disconnect(), clearTimeout(xt), cancelAnimationFrame(z), cancelAnimationFrame(He), qe?.remove();
    }
  };
}
var _v = /* @__PURE__ */ R('<main><div class="sentinel"></div></main>');
function hl(e, t) {
  Ve(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "total", 3, null), s = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), o = se(t, "active", 3, !0), c = se(t, "excludedDirs", 19, () => []), i = se(t, "selecting", 3, !1), d = se(t, "selectedKeys", 19, () => []), f = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), h = se(t, "onOverride", 3, async () => null), p = se(t, "onExcludeFolder", 3, () => {
  }), k = se(t, "onState", 3, () => {
  }), x = se(t, "onSweepStart", 3, () => {
  }), g = se(t, "onSweepMove", 3, () => {
  }), y = se(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(null), C = null, D = "";
  const U = /* @__PURE__ */ Y(() => new Set(d())), ae = { null: "exclude", exclude: "include", include: "clear" };
  function re(K) {
    const ce = K.toLowerCase().startsWith(ka.toLowerCase()) ? K.slice(ka.length + 1) : K;
    return ce.length > 64 ? "…" + ce.slice(-64) : ce;
  }
  function O(K) {
    const ce = document.createElement("div");
    ce.className = "tile-path", K.appendChild(ce);
    const xe = document.createElement("button");
    xe.className = "chip", xe.type = "button", K.appendChild(xe);
    const Z = document.createElement("button");
    Z.className = "dirchip", Z.type = "button", Z.textContent = "dir", K.appendChild(Z);
  }
  function N(K, ce) {
    const xe = K.querySelector(".tile-path");
    xe && (xe.textContent = ce.p ? re(ce.p) : "");
    const Z = K.querySelector(".dirchip");
    if (Z) {
      const ge = po(ce.p ?? ""), Se = ge !== "" && ms(c(), ge);
      Z.hidden = ge === "", Z.disabled = Se, Z.dataset.state = Se ? "exclude" : "none", Z.title = Se ? `already excluded: ${ge}` : `exclude everything under ${ge}, subfolders included — one exclude rule at the end of the order`;
    }
    const pe = K.querySelector(".chip");
    pe && (pe.dataset.state = ce.o || "none", pe.textContent = ce.o === "exclude" ? "drop" : ce.o === "include" ? "keep" : "·", pe.title = ce.o === "exclude" ? "overridden: excluded — click to keep" : ce.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function F(K) {
    const ce = document.createElement("span");
    ce.className = "tick", K.appendChild(ce);
  }
  function H(K, ce) {
    K.dataset.selected = n(U).has(ys(ce)) ? "on" : "off";
  }
  $t(() => (C = gv(n(T), n(z), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: uo,
    extend: s() ? O : F,
    fill: s() ? N : H,
    look: Ot(() => l()),
    menu: _() ? (K, ce, xe, Z) => {
      ce.preventDefault(), _()(K, xe, Z, ce.clientX, ce.clientY);
    } : null,
    onState: (K) => k()(K),
    sweepStart: (K, ce) => x()(K, ce),
    sweepMove: (K) => g()(K),
    sweepEnd: () => y()(),
    activate: async (K, ce, xe, Z) => {
      if (ce.target.closest(".dirchip")) {
        p()(K);
        return;
      }
      if (!ce.target.closest(".chip")) {
        f()(K, xe, Z, ce.shiftKey);
        return;
      }
      const pe = ae[K.o ?? "null"];
      K.o = await h()(K, pe), N(xe, K);
    }
  }), D = a(), C.setSweeping(i()), C.setActive(o()), () => C?.destroy())), wt(() => {
    C?.setSweeping(i());
  }), wt(() => {
    const K = a(), ce = r(), xe = o(), Z = l();
    C && (C.setActive(xe), xe && (C.setLook(Z), K !== D && (D = K, C.reset()), ce !== null && C.setTotal(ce)));
  });
  function I(K) {
    return C?.walkTo(K);
  }
  function G() {
    return C?.refresh();
  }
  function J(K) {
    return C?.at(K);
  }
  function ne(K) {
    C?.focus(K);
  }
  async function de(K) {
    return await C?.indexOf(K) ?? -1;
  }
  function fe(K) {
    C?.flash(K);
  }
  function ve(K, ce) {
    return C?.itemsBetween(K, ce) ?? [];
  }
  let ie = "";
  wt(() => {
    const K = c().join(`
`);
    !C || K === ie || (ie = K, C.refill());
  });
  let j = null;
  wt(() => {
    const K = d();
    !C || K === j || (j = K, C.refill());
  });
  var le = {
    walkTo: I,
    refresh: G,
    tileAt: J,
    focusTile: ne,
    indexOf: de,
    flash: fe,
    itemsBetween: ve
  }, ee = _v();
  let oe;
  var he = u(ee);
  return Rn(he, (K) => w(z, K), () => n(z)), Rn(ee, (K) => w(T, K), () => n(T)), L(() => {
    oe = Ae(ee, 1, "canvas", null, oe, { selecting: i() }), ke(ee, "hidden", !o());
  }), S(e, ee), Xe(le);
}
var bv = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), mv = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), wv = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), yv = /* @__PURE__ */ R('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), kv = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), xv = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Sv = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Ev(e, t) {
  Ve(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), l = se(t, "picked", 3, null), o = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function i(x) {
    return t.screen.label ? t.screen.label(x) : x.key;
  }
  const d = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : go(r(), t.screen.toRule(x, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var h = Mn(), p = ze(h);
  {
    var k = (x) => {
      var g = Sv(), y = u(g), T = u(y), z = u(T);
      {
        var C = (N) => {
          var F = bv();
          S(N, F);
        };
        W(z, (N) => {
          n(c) && N(C);
        });
      }
      var D = v(z), U = u(D), ae = v(D, 3);
      {
        var re = (N) => {
          var F = mv(), H = u(F);
          L(() => E(H, t.screen.heading[1])), S(N, F);
        };
        W(ae, (N) => {
          t.screen.heading[1] && N(re);
        });
      }
      var O = v(y);
      Ue(O, 23, a, (N) => N.key, (N, F, H) => {
        const I = /* @__PURE__ */ Y(() => n(d).get(n(F).key));
        var G = xv();
        let J;
        var ne = u(G);
        {
          var de = (ge) => {
            const Se = /* @__PURE__ */ Y(() => o().has(n(F).key));
            var Pe = wv(), Ne = u(Pe);
            let tt;
            var Re = u(Ne);
            L(
              (ye) => {
                tt = Ae(Ne, 1, "tick svelte-1v3p82v", null, tt, { on: n(Se) }), ke(Ne, "aria-checked", n(Se)), ke(Ne, "aria-label", `select ${ye ?? ""}`), E(Re, n(Se) ? "✓" : "");
              },
              [() => i(n(F))]
            ), Q("click", Ne, (ye) => {
              ye.stopPropagation(), t.oncheck(n(F), n(H), ye.shiftKey);
            }), S(ge, Pe);
          };
          W(ne, (ge) => {
            n(c) && ge(de);
          });
        }
        var fe = v(ne), ve = u(fe);
        let ie;
        var j = u(ve), le = v(ve), ee = v(le);
        {
          var oe = (ge) => {
            var Se = yv();
            S(ge, Se);
          };
          W(ee, (ge) => {
            n(F).scope === "whole inventory" && ge(oe);
          });
        }
        var he = v(fe), K = u(he), ce = v(he), xe = u(ce), Z = v(ce);
        {
          var pe = (ge) => {
            var Se = kv(), Pe = u(Se);
            L(() => E(Pe, n(F).detail ?? "")), S(ge, Se);
          };
          W(Z, (ge) => {
            t.screen.heading[1] && ge(pe);
          });
        }
        L(
          (ge, Se, Pe) => {
            J = Ae(G, 1, "svelte-1v3p82v", null, J, {
              picked: l() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), ie = Ae(ve, 1, "mark svelte-1v3p82v", null, ie, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), ke(ve, "title", _[n(I)] ?? ""), E(j, f[n(I)] ?? ""), E(le, `${ge ?? ""} `), E(K, Se), E(xe, Pe);
          },
          [
            () => i(n(F)),
            () => De(n(F).paths),
            () => St(n(F).bytes)
          ]
        ), Q("click", G, () => t.onpick(n(F))), S(N, G);
      }), L(() => E(U, t.screen.heading[0] ?? "")), S(x, g);
    };
    W(p, (x) => {
      a().length && x(k);
    });
  }
  S(e, h), Xe();
}
et(["click"]);
var Mv = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"> </button>'), Tv = /* @__PURE__ */ R('<span class="twisty leaf svelte-pucy57">·</span>'), Av = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), Pv = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), Rv = /* @__PURE__ */ R('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Cv = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), Ov = /* @__PURE__ */ R('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), jv = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Nv = /* @__PURE__ */ R('<div class="tree svelte-pucy57"></div>');
function Lv(e, t) {
  Ve(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), l = se(t, "busy", 3, !1), o = /* @__PURE__ */ X(We(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ X(We(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ X(We(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(We(/* @__PURE__ */ new Set()));
  async function f(g) {
    w(i, new Set(n(i)).add(g), !0);
    const y = await t.onload(g), T = new Map(n(o)), z = new Set(n(d));
    y ? (T.set(g, y), z.delete(g)) : z.add(g), w(o, T, !0), w(d, z, !0), w(i, new Set([...n(i)].filter((C) => C !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      w(c, new Set([...n(c)].filter((y) => y !== g)), !0);
      return;
    }
    w(c, new Set(n(c)).add(g), !0), n(o).has(g) || f(g);
  }
  let h = -1;
  wt(() => {
    const g = a();
    if (g !== h) {
      h = g, n(c).has(t.root) || w(c, new Set(n(c)).add(t.root), !0);
      for (const y of n(c)) f(y);
    }
  });
  const p = /* @__PURE__ */ Y(() => {
    const g = [], y = (D, U, ae, re, O, N) => {
      const F = n(o).get(D), H = n(c).has(D);
      if (g.push({
        key: D,
        name: U,
        depth: ae,
        paths: re,
        bytes: O,
        deeper: N,
        expanded: H,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(i).has(D),
        failed: n(d).has(D),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ms(r(), D)
      }), !(!H || !F))
        for (const I of F.children)
          y(I.path, I.name, ae + 1, I.paths, I.bytes, I.deeper);
    }, T = n(o).get(t.root), z = T ? T.children.reduce((D, U) => D + U.paths, 0) + T.here.paths : 0, C = T ? T.children.reduce((D, U) => D + U.bytes, 0) + T.here.bytes : 0;
    return y(t.root, t.root, 0, z, C, !0), g;
  }), k = 8;
  var x = Nv();
  Ue(x, 21, () => n(p), (g) => g.key, (g, y) => {
    var T = jv(), z = ze(T);
    let C;
    var D = u(z);
    let U;
    var ae = v(D, 2);
    {
      var re = (ee) => {
        var oe = Mv(), he = u(oe);
        L(() => {
          ke(oe, "aria-expanded", n(y).expanded), ke(oe, "aria-label", `${n(y).expanded ? "collapse" : "expand"} ${n(y).name ?? ""}`), ke(oe, "title", n(y).expanded ? "collapse" : "expand"), E(he, n(y).loading ? "·" : n(y).expanded ? "▾" : "▸");
        }), Q("click", oe, () => _(n(y).key)), S(ee, oe);
      }, O = (ee) => {
        var oe = Tv();
        S(ee, oe);
      };
      W(ae, (ee) => {
        n(y).deeper ? ee(re) : ee(O, -1);
      });
    }
    var N = v(ae, 2);
    {
      var F = (ee) => {
        var oe = Av(), he = u(oe);
        L(() => E(he, n(y).key)), S(ee, oe);
      }, H = (ee) => {
        var oe = Pv(), he = u(oe);
        L(() => {
          ke(oe, "title", `Show every kept file under ${n(y).key ?? ""}`), E(he, n(y).name);
        }), Q("click", oe, () => t.onpick(n(y))), S(ee, oe);
      };
      W(N, (ee) => {
        n(y).depth === 0 ? ee(F) : ee(H, -1);
      });
    }
    var I = v(N, 2), G = u(I), J = v(I, 2), ne = u(J), de = v(J, 2), fe = v(z, 2);
    {
      var ve = (ee) => {
        var oe = Rv();
        let he;
        L((K) => he = ft(oe, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
          })
        ]), S(ee, oe);
      }, ie = (ee) => {
        var oe = Cv();
        let he;
        var K = u(oe);
        L(
          (ce, xe, Z) => {
            he = ft(oe, "", he, ce), E(K, `${xe ?? ""} directly here · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
            }),
            () => De(n(y).here.paths),
            () => St(n(y).here.bytes)
          ]
        ), S(ee, oe);
      };
      W(fe, (ee) => {
        n(y).expanded && n(y).failed ? ee(ve) : n(y).expanded && n(y).here && n(y).here.paths > 0 && ee(ie, 1);
      });
    }
    var j = v(fe, 2);
    {
      var le = (ee) => {
        var oe = Ov();
        let he;
        L((K) => he = ft(oe, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
          })
        ]), S(ee, oe);
      };
      W(j, (ee) => {
        n(y).truncated && ee(le);
      });
    }
    L(
      (ee, oe, he) => {
        C = Ae(z, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(y).key,
          gone: n(y).excluded
        }), U = ft(D, "", U, ee), E(G, oe), E(ne, he), de.disabled = l() || n(y).excluded || n(y).depth === 0, ke(de, "title", n(y).depth === 0 ? "The library root is not excludable from here." : n(y).excluded ? "already excluded" : `Exclude everything under ${n(y).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(y).depth, k) * 11}px` }),
        () => De(n(y).paths),
        () => St(n(y).bytes)
      ]
    ), Q("click", de, () => t.onexclude(n(y))), S(g, T);
  }), S(e, x), Xe();
}
et(["click"]);
var Iv = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), zv = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Fv = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Dv = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), qv = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Bv = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Hv = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Yv = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Kv(e, t) {
  Ve(t, !0);
  const a = "photos.glass", r = [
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
        ["headerSide", "Sides", 0, (H) => Math.floor(H / 2), 1],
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
  }, l = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], o = [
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
  let c = /* @__PURE__ */ X(We(Jc())), i = /* @__PURE__ */ X(!0), d = /* @__PURE__ */ X(!1), f = /* @__PURE__ */ X(We(_s())), _ = /* @__PURE__ */ X(We(window.innerWidth));
  const h = (H) => n(f) === "light" ? H.light : H.dark, p = (H) => H in Un ? Un : Sn, k = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, x = /* @__PURE__ */ Y(() => JSON.stringify(n(c), null, 2));
  $t(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        w(c, Cr(JSON.parse(H)), !0);
        return;
      } catch {
      }
    gs();
  });
  function g(H) {
    w(c, Cr({ ...n(c), ...H }), !0), localStorage.setItem(a, JSON.stringify(n(c))), w(d, !1);
  }
  function y(H) {
    w(c, Cr(H), !0), localStorage.setItem(a, JSON.stringify(n(c))), w(d, !1);
  }
  function T(H) {
    g({ [H]: p(H)[H] });
  }
  function z() {
    w(f, bs(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(n(x)), w(d, !0);
  }
  var D = Yv();
  let U;
  var ae = u(D), re = v(u(ae), 4), O = u(re), N = v(ae, 2);
  {
    var F = (H) => {
      var I = Hv();
      {
        const Ne = (Re, ye = fn, Ce = fn, Me = fn) => {
          var He = Iv();
          let qe;
          L(() => {
            qe = Ae(He, 1, "undo svelte-1hh0fwb", null, qe, { idle: !Ce() }), ke(He, "aria-label", `Reset ${ye() ?? ""}`);
          }), Q("click", He, function(...Je) {
            Me()?.apply(this, Je);
          }), S(Re, He);
        };
        var G = v(u(I), 2);
        Ue(G, 17, () => r, kn, (Re, ye) => {
          var Ce = Fv(), Me = u(Ce), He = u(Me), qe = v(Me, 2), Je = u(qe), lt = v(qe, 2);
          Ue(lt, 17, () => n(ye).rows, kn, (ot, ct) => {
            var nt = /* @__PURE__ */ Y(() => ga(n(ct), 5));
            let Qe = () => n(nt)[0], Ge = () => n(nt)[1], Et = () => n(nt)[2], gt = () => n(nt)[3], xt = () => n(nt)[4];
            const ut = /* @__PURE__ */ Y(() => n(c)[Qe()] !== p(Qe())[Qe()]), _t = /* @__PURE__ */ Y(() => typeof gt() == "function" ? gt()(n(_)) : gt());
            var b = zv();
            let A;
            var m = u(b), M = u(m), B = v(m, 2), $ = v(B, 2), q = v($, 2);
            Ne(q, Ge, () => n(ut), () => () => T(Qe())), L(() => {
              A = Ae(b, 1, "row svelte-1hh0fwb", null, A, { moved: n(ut) }), E(M, Ge()), ke(B, "min", Et()), ke(B, "max", n(_t)), ke(B, "step", xt()), ke(B, "aria-label", Ge()), ua(B, n(c)[Qe()]), ke($, "min", Et()), ke($, "max", n(_t)), ke($, "step", xt()), ke($, "aria-label", `${Ge() ?? ""} value`), ua($, n(c)[Qe()]);
            }), Q("input", B, (V) => g({ [Qe()]: Number(V.currentTarget.value) })), Q("input", $, (V) => g({ [Qe()]: Number(V.currentTarget.value) })), S(ot, b);
          }), L(() => {
            E(He, n(ye).title), E(Je, n(ye).note);
          }), S(Re, Ce);
        });
        var J = v(G, 2), ne = u(J), de = v(J, 2), fe = u(de), ve = v(de, 2);
        Ue(ve, 17, () => Xc, kn, (Re, ye) => {
          const Ce = /* @__PURE__ */ Y(() => h(n(ye))), Me = /* @__PURE__ */ Y(() => n(c)[n(Ce)]), He = /* @__PURE__ */ Y(() => n(ye).base[n(Ce)]);
          var qe = qv(), Je = u(qe), lt = u(Je), ot = v(lt), ct = u(ot), nt = v(Je, 2), Qe = u(nt), Ge = v(nt, 2);
          Ue(Ge, 17, () => l, kn, (ut, _t) => {
            var b = /* @__PURE__ */ Y(() => ga(n(_t), 3));
            let A = () => n(b)[0], m = () => n(b)[1], M = () => n(b)[2];
            const B = /* @__PURE__ */ Y(() => n(Me)[A()] !== n(He)[A()]);
            var $ = Dv();
            let q;
            var V = u($), ue = u(V), _e = v(V, 2), be = v(_e, 2), Te = v(be, 2);
            Ne(Te, m, () => n(B), () => () => g({
              [n(Ce)]: { ...n(Me), [A()]: n(He)[A()] }
            })), L(() => {
              q = Ae($, 1, "row svelte-1hh0fwb", null, q, { moved: n(B) }), E(ue, m()), ke(_e, "max", M()), ke(_e, "step", M() === 1 ? 0.01 : 1), ke(_e, "aria-label", `${n(f) ?? ""} ${s[n(ye).dark].title ?? ""} ${m() ?? ""}`), ua(_e, n(Me)[A()]), ke(be, "max", M()), ke(be, "step", M() === 1 ? 0.01 : 1), ke(be, "aria-label", `${n(f) ?? ""} ${s[n(ye).dark].title ?? ""} ${m() ?? ""} value`), ua(be, n(Me)[A()]);
            }), Q("input", _e, (Oe) => g({
              [n(Ce)]: {
                ...n(Me),
                [A()]: Number(Oe.currentTarget.value)
              }
            })), Q("input", be, (Oe) => g({
              [n(Ce)]: {
                ...n(Me),
                [A()]: Number(Oe.currentTarget.value)
              }
            })), S(ut, $);
          });
          var Et = v(Ge, 2);
          let gt;
          var xt = u(Et);
          L(
            (ut, _t) => {
              E(lt, `${s[n(ye).dark].title ?? ""} `), E(ct, n(f)), E(Qe, s[n(ye).dark].note), gt = ft(Et, "", gt, ut), E(xt, _t);
            },
            [
              () => ({ background: k(n(Me)) }),
              () => k(n(Me))
            ]
          ), S(Re, qe);
        });
        var ie = v(ve, 2), j = v(u(ie), 4);
        let tt;
        var le = u(j), ee = u(le), oe = v(le, 2);
        Ne(oe, () => "Blur at the edge", () => n(c).blurEdge !== Un.blurEdge, () => () => T("blurEdge"));
        var he = v(ie, 2), K = v(u(he), 4);
        Ue(K, 21, () => o, kn, (Re, ye) => {
          var Ce = /* @__PURE__ */ Y(() => ga(n(ye), 2));
          let Me = () => n(Ce)[0], He = () => n(Ce)[1];
          var qe = Bv(), Je = u(qe), lt = u(Je), ot = v(Je);
          L(() => {
            E(lt, Me()), E(ot, ` — ${He() ?? ""}`);
          }), S(Re, qe);
        });
        var ce = v(he, 2), xe = v(u(ce), 4), Z = u(xe), pe = v(Z, 2), ge = v(pe, 2), Se = u(ge), Pe = v(xe, 2);
        L(() => {
          E(ne, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), E(fe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), tt = Ae(j, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: n(c).blurEdge !== Un.blurEdge }), Oc(ee, n(c).blurEdge), E(Se, n(d) ? "Copied" : "Copy"), ua(Pe, n(x));
        }), Q("click", de, z), Q("change", ee, (Re) => g({ blurEdge: Re.currentTarget.checked })), Q("click", Z, () => y(Sn)), Q("click", pe, () => y(Un)), Q("click", ge, C);
      }
      S(H, I);
    };
    W(N, (H) => {
      n(i) && H(F);
    });
  }
  L(() => {
    U = Ae(D, 1, "tuner svelte-1hh0fwb", null, U, { folded: !n(i) }), ke(re, "title", n(i) ? "Fold away" : "Open"), E(O, n(i) ? "–" : "+");
  }), to("innerWidth", (H) => w(_, H, !0)), Q("click", re, () => w(i, !n(i))), S(e, D), Xe();
}
et(["click", "input", "change"]);
function Fr(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var Uv = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), Wv = /* @__PURE__ */ R('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Gv = /* @__PURE__ */ R('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Vv = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">loading…</div>'), Xv = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Jv = /* @__PURE__ */ R('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Qv = /* @__PURE__ */ R('<p class="blurb"> </p>'), Zv = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), $v = /* @__PURE__ */ R('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), eh = /* @__PURE__ */ R('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), th = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), nh = /* @__PURE__ */ R("<div> </div>"), ah = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function rh(e, t) {
  Ve(t, !0);
  const a = location.pathname === "/tune";
  let r = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ X(We([])), c = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null), d = /* @__PURE__ */ X(We(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), p = /* @__PURE__ */ X(null), k = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(We({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), z = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(0), D = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(We({})), ae = /* @__PURE__ */ X("newest"), re = /* @__PURE__ */ X(We(Fd())), O = /* @__PURE__ */ X(null), N = /* @__PURE__ */ X(null), F = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(We({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const G = /* @__PURE__ */ Y(() => n(F) ? n(H) : n(N)), J = /* @__PURE__ */ Y(() => n(F) ? n(I) : n(T));
  let ne = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(!1), fe = /* @__PURE__ */ X(We([])), ve = /* @__PURE__ */ X(null), ie = null;
  const j = /* @__PURE__ */ Y(() => rl[n(s)]), le = /* @__PURE__ */ Y(() => n(j).table !== !1), ee = /* @__PURE__ */ Y(() => n(le) || n(j).tree === !0), oe = /* @__PURE__ */ Y(() => n(j).sheet !== !1 && (n(i) !== null || !n(ee))), he = /* @__PURE__ */ Y(() => ({
    sort: n(ae),
    ...ol(n(re)),
    ...Object.fromEntries(Object.entries(n(U)).filter(([, P]) => P.length > 0))
  })), K = /* @__PURE__ */ Y(() => n(U).kind?.length ? { kind: n(U).kind } : {}), ce = /* @__PURE__ */ Y(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...ol(n(re)),
    ...n(K)
  })), xe = /* @__PURE__ */ Y(() => n(re).on ? n(re).look : "plain"), Z = /* @__PURE__ */ Y(() => n(fe).map((P) => P.key)), pe = /* @__PURE__ */ Y(() => sv(n(fe))), ge = /* @__PURE__ */ Y(() => mo(n(re)));
  wt(() => {
    n(ge), Ot(() => {
      w(fe, [], !0);
    });
  }), wt(() => {
    n(he), Ot(() => {
      w(ve, null);
    });
  });
  const Se = /* @__PURE__ */ Y(() => n(r) === "grid" ? `grid:${JSON.stringify(n(he))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Pe = /* @__PURE__ */ Y(() => n(j).rule === !1 || n(d).size === 0 ? [] : n(o).filter((P) => n(d).has(P.key)).map((P) => n(j).toRule(P, n(l))).filter((P) => P && go(n(_)?.rules ?? [], P) !== "exclude")), Ne = /* @__PURE__ */ Y(() => (n(_)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), tt = Fc();
  function Re(P) {
    w(z, String(P), !0);
  }
  async function ye(P) {
    try {
      return w(z, null), await P();
    } catch (te) {
      return Re(te), null;
    }
  }
  const Ce = Dc(
    () => {
      w(x, !0), ye(async () => {
        const P = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: te, value: we } = await tt(() => $e.counts(n(i), P));
        te || w(_, we, !0);
      }).finally(() => {
        w(x, !1);
      });
    },
    220
  );
  async function Me() {
    w(h, "loading");
    const P = await ye(() => $e.files());
    w(h, P, !0), w(k, !1), w(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function He(P = !1) {
    if (n(r) !== "triage" || !n(le)) {
      w(o, [], !0);
      return;
    }
    w(y, !0);
    const te = n(j).name === "source_folder" && n(l) ? { root: n(l) } : {};
    P && (te.live = "1");
    const we = await ye(() => $e.screen(n(j).name, te));
    w(o, we?.rows ?? [], !0), w(y, !1);
  }
  let qe = !1;
  wt(() => {
    n(s), n(r), Ot(() => {
      w(c, null), w(i, null), w(l, null), ct(), n(r) === "triage" && (He(), Ce.now(), qe || (qe = !0, Me()));
    });
  }), wt(() => {
    n(l), Ot(() => {
      n(r) === "triage" && (ct(), He());
    });
  }), $t(() => {
    ye(async () => {
      w(D, await $e.facets(), !0);
    });
  }), wt(() => {
    if (!n(D)) return;
    const P = n(D).stacking?.levels ?? [];
    Ot(() => {
      const te = Dd(n(re), P);
      te !== n(re) && w(re, ll(te), !0);
    });
  });
  function Je(P, te) {
    w(U, { ...n(U), [P]: te }, !0);
  }
  function lt(P) {
    if (n(j).sheet !== !1) {
      if (n(j).drill && !n(l)) {
        w(c, P.key, !0), w(
          i,
          {
            ...n(j).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(l, P.key, !0);
        return;
      }
      w(c, P.key, !0), w(
        i,
        {
          ...n(j).toRule(P, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ce();
    }
  }
  function ot(P, te, we) {
    const at = new Set(n(d)), it = !at.has(P.key), Dt = we && n(f) !== null ? n(o).findIndex((Rt) => Rt.key === n(f)) : -1, [tn, Yt] = Dt < 0 ? [te, te] : Dt < te ? [Dt, te] : [te, Dt];
    for (let Rt = tn; Rt <= Yt; Rt++)
      it ? at.add(n(o)[Rt].key) : at.delete(n(o)[Rt].key);
    w(d, at, !0), w(f, P.key, !0);
  }
  function ct() {
    w(d, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function nt(P) {
    w(i, P, !0), w(
      c,
      null
      // it no longer corresponds to a row
    ), Ce();
  }
  function Qe(P = !1) {
    w(i, null), w(c, null), P && w(l, null), Ce.now();
  }
  async function Ge() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Vi(C), await He(), Ce.now();
  }
  async function Et() {
    if (!n(i)) return;
    w(g, !0);
    const P = n(i).at === "end" ? void 0 : 0, te = await ye(() => $e.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(j).id} ${n(j).title}`
      },
      P
    ));
    w(g, !1), te && (w(i, null), w(c, null), await Ge());
  }
  async function gt() {
    const P = n(Pe);
    if (!P.length) {
      ct();
      return;
    }
    w(g, !0);
    for (const te of P)
      if (!await ye(() => $e.addRule({
        column: te.column,
        op: te.op,
        value: te.value,
        decision: "exclude",
        note: `screen ${n(j).id} ${n(j).title}`
      }))) break;
    w(g, !1), ct(), w(i, null), w(c, null), await Ge();
  }
  async function xt(P) {
    if (!P || ms(n(Ne), P)) return;
    w(g, !0);
    const te = await ye(() => $e.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${n(j).id} ${n(j).title}`
    }));
    w(g, !1), te && await Ge();
  }
  const ut = (P) => xt(po(P.p ?? "")), _t = (P) => xt(P.key);
  async function b(P) {
    w(g, !0), await ye(() => $e.deleteRule(P.id)), w(g, !1), await Ge();
  }
  async function A(P, te) {
    w(g, !0), await ye(() => $e.moveRule(P.id, te)), w(g, !1), await Ge();
  }
  async function m() {
    await ye(async () => {
      w(D, await $e.facets(), !0);
    });
  }
  async function M(P, te) {
    const we = await ye(() => $e.override(P.s, te));
    return we ? (w(k, !0), Ce(), we.decision) : P.o ?? null;
  }
  async function B(P) {
    if (n(r) !== "grid") return $e.page(n(i), P);
    const te = n(Se), we = await $e.photos({ limit: 500, ...n(he), ...P || {} });
    return n(fe).length && te === n(Se) && w(fe, nv(n(fe), we.photos.map(Za)), !0), we;
  }
  const $ = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function q(P, te, we, at = !1) {
    if (n(r) === "grid") {
      if (n(de) && !n(F)) {
        if (at && n(ve) !== null) {
          const it = n(N)?.itemsBetween(n(ve), we) ?? [];
          w(fe, dl(n(fe), it.map(Za), !ue(P)), !0);
        } else
          w(fe, rv(n(fe), Za(P)), !0);
        w(ve, we, !0);
        return;
      }
      V(P, te, we);
      return;
    }
    ye(() => $e.revealOrigin(P.id));
  }
  function V(P, te, we) {
    w(
      O,
      {
        name: P.k ?? null,
        frames: $(P),
        cover: P.id,
        origin: te && hv(te),
        prints: te ? pv(te) : /* @__PURE__ */ new Map(),
        at: we,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const ue = (P) => n(fe).some((te) => te.key === ys(P));
  function _e(P, te) {
    ie = {
      from: n(fe),
      adding: P === null || !ue(P)
    }, te !== null && w(ve, te, !0);
  }
  function be(P) {
    w(fe, dl(ie.from, P.map(Za), ie.adding), !0);
  }
  function Te() {
    ie = null;
  }
  function Oe() {
    w(fe, [], !0), w(ve, null);
  }
  const Le = /* @__PURE__ */ Y(() => n(O) !== null && Fr(n(O).at, -1, n(J).count, n(J).exhausted) !== null), me = /* @__PURE__ */ Y(() => n(O) !== null && Fr(n(O).at, 1, n(J).count, n(J).exhausted) !== null), Ee = 120;
  let je = !1, dt = 0;
  async function Lt(P, te = !1) {
    const we = performance.now();
    if (!n(O) || je || te && we - dt < Ee) return;
    const at = Fr(n(O).at, P, n(J).count, n(J).exhausted);
    if (at !== null) {
      dt = we, je = !0;
      try {
        const it = await n(G)?.walkTo(at);
        if (!it || !n(O)) return;
        V(it.item, it.tile, at);
      } finally {
        je = !1;
      }
    }
  }
  async function bt() {
    const P = n(O)?.at ?? null;
    w(O, null), await ur(), P !== null && n(G)?.focusTile(P);
  }
  function Ye(P) {
    ye(() => $e.revealPhoto(P.id));
  }
  let Ke = /* @__PURE__ */ X(!1);
  async function Pt(P) {
    if (n(Ke)) return !1;
    w(Ke, !0);
    try {
      return await ye(async () => (await $e.fixStack(P), !0)) ? (n(
        F
        // hidden, so it waits until it is shown
      ) && n(N)?.refresh(), await n(G)?.refresh(), !0) : !1;
    } finally {
      w(Ke, !1);
    }
  }
  async function cn(P, te) {
    const { frames: we, cover: at, taken: it } = n(O), Dt = P === "cover" ? df(we, te) : P === "remove" ? ff(te) : vf(we, it);
    if (!await Pt(Dt) || !n(O)) return;
    const tn = P === "remove" ? we.filter((mt) => mt.id !== te.id) : we, Yt = P === "cover" ? te : tn.find((mt) => mt.id === at) ?? tn[0], Rt = await n(G)?.indexOf(Yt.id) ?? -1;
    if (!n(O)) return;
    if (Rt < 0) {
      w(O, null);
      return;
    }
    const { item: na, tile: aa } = n(G).tileAt(Rt);
    V(na, aa, Rt), n(O).still = !0, n(O).taken = P === "remove" ? [...it, te.s] : P === "reset" ? [] : it;
  }
  async function Ea() {
    const [P] = n(fe)[0].ids;
    if (!await Pt(uf(n(fe)))) return;
    Oe();
    const te = await n(N)?.indexOf(P) ?? -1;
    te >= 0 && n(N).flash(te);
  }
  function un(P, te, we, at, it) {
    w(ne, { item: P, tile: te, at: we, x: at, y: it }, !0);
  }
  function Bn({ item: P, tile: te, at: we }) {
    return [
      { label: "Open", run: () => V(P, te, we) },
      ...n(F) ? [] : [{ label: "Same day", run: () => ks(P.id, we) }],
      { label: "Show in folder", run: () => Ye(P) }
    ];
  }
  const en = (P) => $e.day({ photo: P, ...n(K) }).catch(() => null), Ht = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function Ma(P) {
    const te = await ye(() => $e.day({ ...P, ...n(K) }));
    return te && !te.day && Re("That photo has no date, so it is not in any day."), te?.day ? te : null;
  }
  let Ga = null;
  async function ks(P, te) {
    const we = await Ma({ photo: P });
    !we || n(F) || (w(O, null), Ga = te, history.pushState({ photo: P, entered: !0 }, "", Ht(we.day)), w(F, { ...we, photo: P }, !0));
  }
  async function wo(P) {
    const te = await Ma({ day: P });
    !te || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", Ht(te.day)), w(F, { ...te, photo: null }, !0));
  }
  function yo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ht(null)), xs();
  }
  async function xs() {
    w(O, null), w(ne, null), n(F) && (w(F, null), await ur(), Ga !== null && n(N)?.flash(Ga), Ga = null);
  }
  async function Ss() {
    const P = new URLSearchParams(location.search).get("day"), te = P ? await Ma({ day: P }) : null;
    if (!te) {
      xs();
      return;
    }
    w(O, null), w(ne, null), w(F, { ...te, photo: history.state?.photo ?? null }, !0);
  }
  $t(Ss), wt(() => {
    const P = n(F)?.photo, te = n(H);
    !P || !te || Ot(async () => {
      const we = await te.indexOf(P);
      we < 0 || n(F)?.photo !== P || (await te.walkTo(we), te.flash(we));
    });
  });
  const ko = (P) => $e.photos({ limit: 500, ...n(ce), ...P || {} });
  function xo() {
    ye(() => navigator.clipboard.writeText(ov(
      {
        stacking: n(re),
        sort: n(ae),
        filters: n(U)
      },
      n(fe)
    )));
  }
  var Es = ah();
  Tt("popstate", jt, Ss);
  var Ms = ze(Es);
  {
    var So = (P) => {
      {
        let te = /* @__PURE__ */ Y(() => n(re).on && n(fe).length > 1 ? Ea : null);
        cf(P, {
          get facets() {
            return n(D);
          },
          get filters() {
            return n(U);
          },
          get sort() {
            return n(ae);
          },
          get stacking() {
            return n(re);
          },
          get total() {
            return n(J).total;
          },
          get tiles() {
            return n(J).tiles;
          },
          get loading() {
            return n(J).loading;
          },
          get day() {
            return n(F);
          },
          onday: wo,
          onleaveday: yo,
          get selecting() {
            return n(de);
          },
          get selectedTally() {
            return n(pe);
          },
          onfilter: Je,
          onsort: (we) => w(ae, we, !0),
          onstack: (we) => w(re, ll(we), !0),
          onclear: () => w(U, {}, !0),
          onselecting: (we) => w(de, we, !0),
          onshare: xo,
          get onstackthese() {
            return n(te);
          },
          get fixing() {
            return n(Ke);
          },
          ondeselect: Oe,
          ontriage: () => w(r, "triage")
        });
      }
    };
    W(Ms, (P) => {
      n(r) === "grid" && P(So);
    });
  }
  var Ts = v(Ms, 2);
  {
    var Eo = (P) => {
      Kv(P, {});
    };
    W(Ts, (P) => {
      a && P(Eo);
    });
  }
  var yr = v(Ts, 2);
  let As;
  var Ps = u(yr);
  {
    var Mo = (P) => {
      var te = Jv(), we = u(te), at = u(we), it = v(we, 2);
      Ue(it, 21, () => rl, kn, (mt, nn, On) => {
        var jn = Uv();
        let ra;
        var sa = u(jn), Ze = u(sa), It = v(sa, 1, !0);
        L(() => {
          ra = Ae(jn, 1, "nav svelte-1n46o8q", null, ra, { on: On === n(s) }), E(Ze, n(nn).id), E(It, n(nn).title);
        }), Q("click", jn, () => w(s, On, !0)), S(mt, jn);
      });
      var Dt = v(it, 2);
      {
        var tn = (mt) => {
          var nn = Xv(), On = ze(nn), jn = u(On);
          {
            var ra = (Mt) => {
              var Ct = Wv(), la = ze(Ct), Ta = /* @__PURE__ */ Y(() => Qe.bind(null, !0)), kr = v(la, 2), xr = u(kr);
              L(() => E(xr, `inside ${n(l) ?? ""}`)), Q("click", la, function(...Sr) {
                n(Ta)?.apply(this, Sr);
              }), S(Mt, Ct);
            }, sa = (Mt) => {
              var Ct = Gv(), la = u(Ct);
              L(() => E(la, n(j).relive)), Q("click", Ct, () => He(!0)), S(Mt, Ct);
            };
            W(jn, (Mt) => {
              n(j).drill && n(l) ? Mt(ra) : n(j).relive && Mt(sa, 1);
            });
          }
          var Ze = v(On, 2);
          {
            var It = (Mt) => {
              var Ct = Vv();
              S(Mt, Ct);
            };
            W(Ze, (Mt) => {
              n(y) && Mt(It);
            });
          }
          var Nn = v(Ze, 2);
          {
            let Mt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []);
            Ev(Nn, {
              get rows() {
                return n(o);
              },
              get screen() {
                return n(j);
              },
              get root() {
                return n(l);
              },
              get checked() {
                return n(d);
              },
              get rules() {
                return n(Mt);
              },
              get picked() {
                return n(c);
              },
              onpick: lt,
              oncheck: ot
            });
          }
          S(mt, nn);
        };
        W(Dt, (mt) => {
          n(le) && mt(tn);
        });
      }
      var Yt = v(Dt, 2);
      {
        var Rt = (mt) => {
          Lv(mt, {
            get root() {
              return ka;
            },
            get version() {
              return n(C);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(g);
            },
            onload: (nn) => ye(() => $e.tree(nn)),
            onpick: lt,
            onexclude: _t
          });
        };
        W(Yt, (mt) => {
          n(j).tree && mt(Rt);
        });
      }
      var na = v(Yt, 2);
      {
        let mt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []), nn = /* @__PURE__ */ Y(() => n(_)?.unmatched ?? null);
        tv(na, {
          get rules() {
            return n(mt);
          },
          get unmatched() {
            return n(nn);
          },
          get busy() {
            return n(g);
          },
          ondelete: b,
          onmove: A
        });
      }
      var aa = v(na, 2);
      Kf(aa, { oncomplete: m }), Q("click", at, () => w(r, "grid")), S(P, te);
    };
    W(Ps, (P) => {
      n(r) === "triage" && P(Mo);
    });
  }
  var To = v(Ps, 2), Rs = u(To);
  {
    var Ao = (P) => {
      var te = th(), we = ze(te), at = u(we), it = v(we, 2), Dt = u(it), tn = v(it, 2);
      {
        var Yt = (Ze) => {
          var It = Qv(), Nn = u(It);
          L(() => E(Nn, n(j).note)), S(Ze, It);
        };
        W(tn, (Ze) => {
          n(j).note && Ze(Yt);
        });
      }
      var Rt = v(tn, 2);
      {
        var na = (Ze) => {
          Nf(Ze, {
            get screen() {
              return n(j);
            }
          });
        };
        W(Rt, (Ze) => {
          n(j).name === "dimensions" && Ze(na);
        });
      }
      var aa = v(Rt, 2);
      Ed(aa, {
        get counts() {
          return n(_);
        },
        get files() {
          return n(h);
        },
        get filesAt() {
          return n(p);
        },
        get stale() {
          return n(k);
        },
        get candidate() {
          return n(i);
        },
        get busy() {
          return n(x);
        },
        onfiles: Me
      });
      var mt = v(aa, 2);
      {
        var nn = (Ze) => {
          var It = Zv(), Nn = u(It), Mt = u(Nn), Ct = v(Nn, 2), la = u(Ct), Ta = v(Ct, 2), kr = v(Ta, 2), xr = u(kr);
          {
            var Sr = (Ln) => {
              var oa = En("already excluded — nothing left to write");
              S(Ln, oa);
            }, Io = (Ln) => {
              var oa = En();
              L((zo) => E(oa, `one exclude rule each, at the end of the order${zo ?? ""}`), [
                () => n(Pe).length < n(d).size ? ` · ${De(n(d).size - n(Pe).length)} already excluded, skipped` : ""
              ]), S(Ln, oa);
            };
            W(xr, (Ln) => {
              n(Pe).length ? Ln(Io, -1) : Ln(Sr);
            });
          }
          L(
            (Ln, oa) => {
              E(Mt, `${Ln ?? ""} ticked`), Ct.disabled = n(g) || !n(Pe).length, E(la, oa), Ta.disabled = n(g);
            },
            [
              () => De(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${De(n(Pe).length)}`
            ]
          ), Q("click", Ct, gt), Q("click", Ta, ct), S(Ze, It);
        };
        W(mt, (Ze) => {
          n(d).size && Ze(nn);
        });
      }
      var On = v(mt, 2);
      Jf(On, {
        get candidate() {
          return n(i);
        },
        get screen() {
          return n(j);
        },
        get saving() {
          return n(g);
        },
        onedit: nt,
        onconfirm: Et,
        onclear: Qe
      });
      var jn = v(On, 2);
      {
        var ra = (Ze) => {
          var It = $v(), Nn = u(It);
          L((Mt, Ct) => E(Nn, `${Mt ?? ""}${Ct ?? ""} loaded${n(T).exhausted ? " · all of them" : ""}${n(T).loading ? " · loading…" : ""} `), [
            () => De(n(T).count),
            () => n(T).total ? " of " + De(n(T).total) : ""
          ]), S(Ze, It);
        }, sa = (Ze) => {
          var It = eh();
          S(Ze, It);
        };
        W(jn, (Ze) => {
          n(oe) ? Ze(ra) : n(j).sheet === !1 && Ze(sa, 1);
        });
      }
      L(() => {
        E(at, `${n(j).id ?? ""} · ${n(j).title ?? ""}`), E(Dt, n(j).blurb);
      }), S(P, te);
    };
    W(Rs, (P) => {
      n(r) === "triage" && P(Ao);
    });
  }
  var Cs = v(Rs, 2);
  {
    var Po = (P) => {
      {
        let te = /* @__PURE__ */ Y(() => n(r) === "grid" ? null : n(_)?.page_paths ?? null), we = /* @__PURE__ */ Y(() => n(r) === "triage"), at = /* @__PURE__ */ Y(() => n(r) === "grid" && n(de)), it = /* @__PURE__ */ Y(() => n(r) === "grid" ? n(xe) : "plain"), Dt = /* @__PURE__ */ Y(() => !n(F)), tn = /* @__PURE__ */ Y(() => n(r) === "grid" ? un : null);
        Rn(
          hl(P, {
            get key() {
              return n(Se);
            },
            fetchPage: B,
            get total() {
              return n(te);
            },
            get triage() {
              return n(we);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get selecting() {
              return n(at);
            },
            get selectedKeys() {
              return n(Z);
            },
            get look() {
              return n(it);
            },
            get active() {
              return n(Dt);
            },
            get onMenu() {
              return n(tn);
            },
            onActivate: q,
            onOverride: M,
            onExcludeFolder: ut,
            onSweepStart: _e,
            onSweepMove: be,
            onSweepEnd: Te,
            onState: (Yt) => w(T, { ...n(T), ...Yt }, !0)
          }),
          (Yt) => w(N, Yt, !0),
          () => n(N)
        );
      }
    };
    W(Cs, (P) => {
      (n(oe) || n(r) === "grid") && P(Po);
    });
  }
  var Ro = v(Cs, 2);
  {
    var Co = (P) => {
      {
        let te = /* @__PURE__ */ Y(() => JSON.stringify(n(ce)));
        Rn(
          hl(P, {
            get key() {
              return n(te);
            },
            fetchPage: ko,
            get look() {
              return n(xe);
            },
            onMenu: un,
            onActivate: q,
            onState: (we) => w(I, { ...n(I), ...we }, !0)
          }),
          (we) => w(H, we, !0),
          () => n(H)
        );
      }
    };
    W(Ro, (P) => {
      n(F) && P(Co);
    });
  }
  var Os = v(yr, 2);
  {
    var Oo = (P) => {
      {
        let te = /* @__PURE__ */ Y(() => n(F) ? null : (we) => ks(we, n(O).at));
        Af(P, {
          get frames() {
            return n(O).frames;
          },
          get cover() {
            return n(O).cover;
          },
          get origin() {
            return n(O).origin;
          },
          get prints() {
            return n(O).prints;
          },
          get name() {
            return n(O).name;
          },
          get still() {
            return n(O).still;
          },
          get fixing() {
            return n(Ke);
          },
          onfix: cn,
          caption: en,
          get onsameday() {
            return n(te);
          },
          get back() {
            return n(Le);
          },
          get forward() {
            return n(me);
          },
          onstep: Lt,
          onreveal: Ye,
          onclose: bt
        });
      }
    };
    W(Os, (P) => {
      n(O) && P(Oo);
    });
  }
  var js = v(Os, 2);
  {
    var jo = (P) => {
      {
        let te = /* @__PURE__ */ Y(() => Bn(n(ne)));
        so(P, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(te);
          },
          onclose: () => w(ne, null)
        });
      }
    };
    W(js, (P) => {
      n(ne) && P(jo);
    });
  }
  var No = v(js, 2);
  {
    var Lo = (P) => {
      var te = nh();
      let we;
      var at = u(te);
      L(() => {
        we = Ae(te, 1, "status", null, we, { bare: n(r) === "grid" }), E(at, n(z));
      }), S(P, te);
    };
    W(No, (P) => {
      n(z) && P(Lo);
    });
  }
  L(() => As = Ae(yr, 1, "shell", null, As, { bare: n(r) === "grid" })), S(e, Es), Xe();
}
et(["click"]);
wu();
gs();
vc(location.pathname === "/add" ? pd : rh, { target: document.getElementById("app") });
