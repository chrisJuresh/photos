var Co = Array.isArray, Tc = Array.prototype.indexOf, ms = Array.prototype.includes, Ls = Array.from, Ac = Object.defineProperty, _a = Object.getOwnPropertyDescriptor, Rc = Object.getOwnPropertyDescriptors, Pc = Object.prototype, Cc = Array.prototype, oi = Object.getPrototypeOf, tl = Object.isExtensible;
function Lc(e) {
  return typeof e == "function";
}
const Bt = () => {
};
function Oc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function li() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function zc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function $r(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const ln = 2, xa = 4, Os = 8, ii = 1 << 24, qn = 16, Yn = 32, Ar = 64, lo = 128, Hn = 512, Qt = 1024, $t = 2048, tr = 4096, wn = 8192, Rn = 16384, la = 32768, io = 1 << 25, Ir = 65536, bs = 1 << 17, Nc = 1 << 18, Ra = 1 << 19, Ic = 1 << 20, hr = 1 << 25, aa = 65536, _s = 1 << 21, wa = 1 << 22, zr = 1 << 23, ea = Symbol("$state"), jc = Symbol("legacy props"), Dc = Symbol(""), ci = Symbol("attributes"), co = Symbol("class"), uo = Symbol("style"), fo = Symbol("text"), fs = Symbol("form reset"), Qa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Fc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Bc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function qc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Hc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Yc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Kc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Uc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Wc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Gc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Vc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Xc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Zc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Jc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Qc = 1, $c = 2, ui = 4, eu = 8, tu = 16, nu = 1, ru = 4, au = 8, su = 16, ou = 1, lu = 2, iu = 4, di = 1, cu = 2, Zt = Symbol("uninitialized"), uu = "http://www.w3.org/1999/xhtml";
function du() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function fu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function hu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function fi(e) {
  return e === this.v;
}
function vu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function hi(e) {
  return !vu(e, this.v);
}
let vn = null;
function ka(e) {
  vn = e;
}
function kt(e, t = !1, r) {
  vn = {
    p: vn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ht
    ),
    l: null
  };
}
function St(e) {
  var t = (
    /** @type {ComponentContext} */
    vn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Li(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, vn = t.p, e ?? /** @type {T} */
  {};
}
function vi() {
  return !0;
}
let Zr = [];
function pi() {
  var e = Zr;
  Zr = [], Oc(e);
}
function Zn(e) {
  if (Zr.length === 0 && !Wa) {
    var t = Zr;
    queueMicrotask(() => {
      t === Zr && pi();
    });
  }
  Zr.push(e);
}
function pu() {
  for (; Zr.length > 0; )
    pi();
}
function gi(e) {
  var t = ht;
  if (t === null)
    return bt.f |= zr, e;
  if ((t.f & la) === 0 && (t.f & xa) === 0)
    throw e;
  Or(e, t);
}
function Or(e, t) {
  if (!(t !== null && (t.f & Rn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & lo) !== 0) {
        if ((t.f & la) === 0)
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
const gu = -7169;
function Wt(e, t) {
  e.f = e.f & gu | t;
}
function Lo(e) {
  (e.f & Hn) !== 0 || e.deps === null ? Wt(e, Qt) : Wt(e, tr);
}
function mi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & ln) === 0 || (t.f & aa) === 0 || (t.f ^= aa, mi(
        /** @type {Derived} */
        t.deps
      ));
}
function bi(e, t, r) {
  (e.f & $t) !== 0 ? t.add(e) : (e.f & tr) !== 0 && r.add(e), mi(e.deps), Wt(e, Qt);
}
let os = !1;
function mu(e) {
  var t = os;
  try {
    return os = !1, [e(), os];
  } finally {
    os = t;
  }
}
function _i(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Zn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let nl = !1;
function bu() {
  nl || (nl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[fs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function _u(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  es(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function gr(e) {
  var t = bt, r = ht;
  Kn(null), pr(null);
  try {
    return e();
  } finally {
    Kn(t), pr(r);
  }
}
function wu(e, t, r, a = r) {
  e.addEventListener(t, () => gr(r));
  const s = (
    /** @type {any} */
    e[fs]
  );
  s ? e[fs] = () => {
    s(), a(!0);
  } : e[fs] = () => a(!0), bu();
}
function yu(e) {
  let t = 0, r = sa(0), a;
  return () => {
    jo() && (n(r), zs(() => (t === 0 && (a = Jt(() => e(() => Ga(r)))), t += 1, () => {
      Zn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ga(r));
      });
    })));
  };
}
var xu = Ir | Ra;
function ku(e, t, r, a) {
  new Su(e, t, r, a);
}
class Su {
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
  #b = yu(() => (this.#d = sa(this.#p), () => {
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
        ht
      );
      l.b = this, l.f |= lo, a(o);
    }, this.parent = /** @type {Effect} */
    ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ts(() => {
      this.#h();
    }, xu);
  }
  #m() {
    try {
      this.#o = Fn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Zn(s), r && (this.#i = Fn(() => {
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
  #_(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        hu();
        return;
      }
      r = !0, a && Jc(), this.#i !== null && na(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Or(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Fn(() => t(this.#e)), Zn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Tr();
      r.append(a), this.#o = this.#v(() => Fn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, na(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        dt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Fn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Fo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Fn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          dt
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
    bi(t, this.#f, this.#g);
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
  #v(t) {
    var r = ht, a = bt, s = vn;
    pr(this.#a), Kn(this.#a), ka(this.#a.ctx);
    try {
      return jr.ensure(), t();
    } catch (o) {
      return gi(o), null;
    } finally {
      pr(r), Kn(a), ka(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && na(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Zn(() => {
      this.#u = !1, this.#d && Sa(this.#d, this.#p);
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
    dt?.is_fork ? (this.#o && dt.skip_effect(this.#o), this.#n && dt.skip_effect(this.#n), this.#i && dt.skip_effect(this.#i), dt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (En(this.#o), this.#o = null), this.#n && (En(this.#n), this.#n = null), this.#i && (En(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Fn(() => {
            var c = (
              /** @type {Effect} */
              ht
            );
            c.b = this, c.f |= lo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Or(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Zn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Or(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Or(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Eu(e, t, r, a) {
  const s = Xa;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ht
  ), i = Mu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function d(v) {
    if ((c.f & Rn) === 0) {
      i();
      try {
        a([...l, ...v]);
      } catch (m) {
        Or(m, c);
      }
      ws();
    }
  }
  var p = wi();
  if (r.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function f() {
    Promise.all(r.map((v) => /* @__PURE__ */ Tu(v))).then(d).catch((v) => Or(v, c)).finally(p);
  }
  u ? u.then(() => {
    i(), f(), ws();
  }) : f();
}
function Mu() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = bt, r = vn, a = (
    /** @type {Batch} */
    dt
  );
  return function(o = !0) {
    pr(e), Kn(t), ka(r), o && (e.f & Rn) === 0 && (a?.activate(), a?.apply());
  };
}
function ws(e = !0) {
  pr(null), Kn(null), ka(null), e && dt?.deactivate();
}
function wi() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = e.b, r = (
    /** @type {Batch} */
    dt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Xa(e) {
  var t = ln | $t;
  return ht !== null && (ht.f |= Ra), {
    ctx: vn,
    deps: null,
    effects: null,
    equals: fi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Zt
    ),
    wv: 0,
    parent: ht,
    ac: null
  };
}
const qa = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Tu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ht
  );
  a === null && qc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = sa(
    /** @type {V} */
    Zt
  ), l = !bt, c = /* @__PURE__ */ new Set();
  return Yu(() => {
    var i = (
      /** @type {Effect} */
      ht
    ), u = li();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (v) => {
        v !== Qa && u.reject(v);
      }).finally(ws);
    } catch (v) {
      u.reject(v), ws();
    }
    var d = (
      /** @type {Batch} */
      dt
    );
    if (l) {
      if ((i.f & la) !== 0)
        var p = wi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(qa);
      else
        for (const v of c.values())
          v.reject(qa);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const f = (v, m = void 0) => {
      p?.(), c.delete(u), m !== qa && (d.activate(), m ? (o.f |= zr, Sa(o, m)) : ((o.f & zr) !== 0 && (o.f ^= zr), Sa(o, v)), d.deactivate());
    };
    u.promise.then(f, (v) => f(null, v || "unknown"));
  }), es(() => {
    for (const i of c)
      i.reject(qa);
  }), new Promise((i) => {
    function u(d) {
      function p() {
        d === s ? i(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function D(e) {
  const t = /* @__PURE__ */ Xa(e);
  return ji(t), t;
}
// @__NO_SIDE_EFFECTS__
function Oo(e) {
  const t = /* @__PURE__ */ Xa(e);
  return t.equals = hi, t;
}
function Au(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      En(
        /** @type {Effect} */
        t[r]
      );
  }
}
function zo(e) {
  var t, r = ht, a = e.parent;
  if (!Rr && a !== null && e.v !== Zt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Rn | wn)) !== 0)
    return du(), e.v;
  pr(a);
  try {
    e.f &= ~aa, Au(e), t = qi(e);
  } finally {
    pr(r);
  }
  return t;
}
function yi(e) {
  var t = zo(e);
  if (!e.equals(t) && (e.wv = Fi(), (!dt?.is_fork || e.deps === null) && (dt !== null ? (dt.capture(e, t, !0), ho?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Wt(e, Qt);
    return;
  }
  Rr || (Jn !== null ? (jo() || dt?.is_fork) && Jn.set(e, t) : Lo(e));
}
function Ru(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && gr(() => {
        t.ac.abort(Qa), t.ac = null;
      }), t.fn !== null && (t.teardown = Bt), Za(t, 0), Do(t));
}
function xi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ea(t);
}
let qs = null, ha = null, dt = null, ho = null, Jn = null, vo = null, Wa = !1, Hs = !1, ma = null, hs = null;
var rl = 0;
let Pu = 1;
class jr {
  id = Pu++;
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
    ha === null ? qs = ha = this : (ha.#t = this, this.#r = ha), ha = this;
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
        Wt(s, $t), r(s);
      for (s of a.m)
        Wt(s, tr), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, rl++ > 1e3 && (this.#v(), Lu());
    for (const i of this.#c)
      this.#u.delete(i), Wt(i, $t), this.schedule(i);
    for (const i of this.#u)
      Wt(i, tr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ma = [], a = [], s = hs = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Ei(i), this.#b() || this.discard(), u;
      }
    if (dt = null, s.length > 0) {
      var o = jr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ma = null, hs = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        Si(i, u);
      s.length > 0 && /** @type {unknown} */
      dt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), ho = this, al(a), al(r), ho = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      dt
    );
    if (this.#o === 0 && (this.#s.length === 0 || c !== null) && this.#v(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((u) => !i.#s.includes(u)));
      } else
        c = this;
    c !== null && c.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Qt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Yn | Ar)) !== 0, c = l && (o & Qt) !== 0, i = c || (o & wn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= Qt : (o & xa) !== 0 ? r.push(s) : ns(s) && ((o & qn) !== 0 && this.#u.add(s), Ea(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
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
      if (s !== null && !((a.f & ln) !== 0 && (a.f & ($t | tr)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & ln) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (wa | qn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Wt(l, $t), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), dt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      bi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Zt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & zr) === 0 && (this.current.set(t, [r, a]), Jn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    dt = this;
  }
  deactivate() {
    dt = null, Jn = null;
  }
  flush() {
    try {
      Hs = !0, dt = this, this.#m();
    } finally {
      rl = 0, vo = null, ma = null, hs = null, Hs = !1, dt = null, Jn = null, ta.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(qa);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let p = qs; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [f, [v, m]] of this.current) {
        if (p.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(f)[0]
          );
          if (t && v !== a)
            p.current.set(f, [v, m]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, v] of this.async_deriveds) {
          const m = p.async_deriveds.get(f);
          m && v.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...p.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        p.current.get(f)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const f of this.#g)
              p.unskip_effect(f, (v) => {
                (v.f & (qn | wa)) !== 0 ? p.schedule(v) : p.#h([v]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            ki(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([f, v]) => {
            const m = this.current.get(f);
            return m ? m[0] !== v[0] || m[1] !== v[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#p)
              (f.f & (Rn | wn | bs)) === 0 && No(f, u, c) && ((f.f & (wa | qn)) !== 0 ? (Wt(f, $t), p.schedule(f)) : p.#c.add(f));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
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
    this.#d || (this.#d = !0, Zn(() => {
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
    return (this.#i ??= li()).promise;
  }
  static ensure() {
    if (dt === null) {
      const t = dt = new jr();
      !Hs && !Wa && Zn(() => {
        t.#e || t.flush();
      });
    }
    return dt;
  }
  apply() {
    {
      Jn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (vo = t, t.b?.is_pending && (t.f & (xa | Os | ii)) !== 0 && (t.f & la) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ma !== null && r === ht && (bt === null || (bt.f & ln) === 0))
        return;
      if ((a & (Ar | Yn)) !== 0) {
        if ((a & Qt) === 0)
          return;
        r.f ^= Qt;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? qs = r : t.#t = r, r === null ? ha = t : r.#r = t, this.linked = !1;
    }
  }
}
function Cu(e) {
  var t = Wa;
  Wa = !0;
  try {
    for (var r; ; ) {
      if (pu(), dt === null)
        return (
          /** @type {T} */
          r
        );
      dt.flush();
    }
  } finally {
    Wa = t;
  }
}
function Lu() {
  try {
    Wc();
  } catch (e) {
    Or(e, vo);
  }
}
let kr = null;
function al(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Rn | wn)) === 0 && ns(a) && (kr = /* @__PURE__ */ new Set(), Ea(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && zi(a), kr?.size > 0)) {
        ta.clear();
        for (const s of kr) {
          if ((s.f & (Rn | wn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            kr.has(l) && (kr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Rn | wn)) === 0 && Ea(i);
          }
        }
        kr.clear();
      }
    }
    kr = null;
  }
}
function ki(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & ln) !== 0 ? ki(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (wa | qn)) !== 0 && (o & $t) === 0 && No(s, t, a) && (Wt(s, $t), Io(
        /** @type {Effect} */
        s
      ));
    }
}
function No(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ms.call(t, s))
        return !0;
      if ((s.f & ln) !== 0 && No(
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
function Io(e) {
  dt.schedule(e);
}
function Si(e, t) {
  if (!((e.f & Yn) !== 0 && (e.f & Qt) !== 0)) {
    (e.f & $t) !== 0 ? t.d.push(e) : (e.f & tr) !== 0 && t.m.push(e), Wt(e, Qt);
    for (var r = e.first; r !== null; )
      Si(r, t), r = r.next;
  }
}
function Ei(e) {
  Wt(e, Qt);
  for (var t = e.first; t !== null; )
    Ei(t), t = t.next;
}
let ys = /* @__PURE__ */ new Set();
const ta = /* @__PURE__ */ new Map();
let Mi = !1;
function sa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: fi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const r = sa(e);
  return ji(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ou(e, t = !1, r = !0) {
  const a = sa(e);
  return t || (a.equals = hi), a;
}
function y(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Qn || (bt.f & bs) !== 0) && vi() && (bt.f & (ln | qn | wa | bs)) !== 0 && (vr === null || !vr.has(e)) && Zc();
  let a = r ? Mt(t) : t;
  return Sa(e, a, hs);
}
function Sa(e, t, r = null) {
  if (!e.equals(t)) {
    ta.set(e, Rr ? t : e.v);
    var a = jr.ensure();
    if (a.capture(e, t), (e.f & ln) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & $t) !== 0 && zo(s), Jn === null && Lo(s);
    }
    e.wv = Fi(), Ti(e, $t, r), ht !== null && (ht.f & Qt) !== 0 && (ht.f & (Yn | Ar)) === 0 && (jn === null ? Wu([e]) : jn.push(e)), !a.is_fork && ys.size > 0 && !Mi && zu();
  }
  return t;
}
function zu() {
  Mi = !1;
  for (const e of ys) {
    (e.f & Qt) !== 0 && Wt(e, tr);
    let t;
    try {
      t = ns(e);
    } catch {
      t = !0;
    }
    t && Ea(e);
  }
  ys.clear();
}
function Nu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function Ga(e) {
  y(e, e.v + 1);
}
function Ti(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & $t) === 0;
      if (i && Wt(l, t), (c & bs) !== 0)
        ys.add(
          /** @type {Effect} */
          l
        );
      else if ((c & ln) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Jn?.delete(u), (c & aa) === 0 && (c & Hn && (ht === null || (ht.f & _s) === 0) && (l.f |= aa), Ti(u, tr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & qn) !== 0 && kr !== null && kr.add(d), r !== null ? r.push(d) : Io(d);
      }
    }
}
function Mt(e) {
  if (typeof e != "object" || e === null || ea in e)
    return e;
  const t = oi(e);
  if (t !== Pc && t !== Cc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Co(e), s = /* @__PURE__ */ J(0), o = ra, l = (c) => {
    if (ra === o)
      return c();
    var i = bt, u = ra;
    Kn(null), ll(o);
    var d = c();
    return Kn(i), ll(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Vc();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ J(u.value);
          return r.set(i, p), p;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ J(Zt));
            r.set(i, d), Ga(s);
          }
        } else
          y(u, Zt), Ga(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ea)
          return e;
        var d = r.get(i), p = i in c;
        if (d === void 0 && (!p || _a(c, i)?.writable) && (d = l(() => {
          var v = Mt(p ? c[i] : Zt), m = /* @__PURE__ */ J(v);
          return m;
        }), r.set(i, d)), d !== void 0) {
          var f = n(d);
          return f === Zt ? void 0 : f;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = r.get(i);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var p = r.get(i), f = p?.v;
          if (p !== void 0 && f !== Zt)
            return {
              enumerable: !0,
              configurable: !0,
              value: f,
              writable: !0
            };
        }
        return u;
      },
      has(c, i) {
        if (i === ea)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== Zt || Reflect.has(c, i);
        if (u !== void 0 || ht !== null && (!d || _a(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Mt(c[i]) : Zt, v = /* @__PURE__ */ J(f);
            return v;
          }), r.set(i, u));
          var p = n(u);
          if (p === Zt)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var p = r.get(i), f = i in c;
        if (a && i === "length")
          for (var v = u; v < /** @type {Source<number>} */
          p.v; v += 1) {
            var m = r.get(v + "");
            m !== void 0 ? y(m, Zt) : v in c && (m = l(() => /* @__PURE__ */ J(Zt)), r.set(v + "", m));
          }
        if (p === void 0)
          (!f || _a(c, i)?.writable) && (p = l(() => /* @__PURE__ */ J(void 0)), y(p, Mt(u)), r.set(i, p));
        else {
          f = p.v !== Zt;
          var w = l(() => Mt(u));
          y(p, w);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(d, u), !f) {
          if (a && typeof i == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= x.v && y(x, S + 1);
          }
          Ga(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((p) => {
          var f = r.get(p);
          return f === void 0 || f.v !== Zt;
        });
        for (var [u, d] of r)
          d.v !== Zt && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Xc();
      }
    }
  );
}
function sl(e) {
  try {
    if (e !== null && typeof e == "object" && ea in e)
      return e[ea];
  } catch {
  }
  return e;
}
function Iu(e, t) {
  return Object.is(sl(e), sl(t));
}
var dn, Ai, Ri, Pi;
function ju() {
  if (dn === void 0) {
    dn = window, Ai = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ri = _a(t, "firstChild").get, Pi = _a(t, "nextSibling").get, tl(e) && (e[co] = void 0, e[ci] = null, e[uo] = void 0, e.__e = void 0), tl(r) && (r[fo] = void 0);
  }
}
function Tr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Sr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ri.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function $a(e) {
  return (
    /** @type {TemplateNode | null} */
    Pi.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Sr(e);
}
function et(e, t = !1) {
  {
    var r = /* @__PURE__ */ Sr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ $a(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ $a(a);
  return a;
}
function Du(e) {
  e.textContent = "";
}
function Ci() {
  return !1;
}
function Fu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Bu(e) {
  ht === null && (bt === null && Uc(), Kc()), Rr && Yc();
}
function qu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Pr(e, t) {
  var r = ht;
  r !== null && (r.f & wn) !== 0 && (e |= wn);
  var a = {
    ctx: vn,
    deps: null,
    nodes: null,
    f: e | $t | Hn,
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
  dt?.register_created_effect(a);
  var s = a;
  if ((e & xa) !== 0)
    ma !== null ? ma.push(a) : jr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ea(a);
    } catch (l) {
      throw En(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ra) === 0 && (s = s.first, (e & qn) !== 0 && (e & Ir) !== 0 && s !== null && (s.f |= Ir));
  }
  if (s !== null && (s.parent = r, r !== null && qu(s, r), bt !== null && (bt.f & ln) !== 0 && (e & Ar) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function jo() {
  return bt !== null && !Qn;
}
function es(e) {
  const t = Pr(Os, null);
  return Wt(t, Qt), t.teardown = e, t;
}
function At(e) {
  Bu();
  var t = (
    /** @type {Effect} */
    ht.f
  ), r = !bt && (t & Yn) !== 0 && vn !== null && !vn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      vn
    );
    (a.e ??= []).push(e);
  } else
    return Li(e);
}
function Li(e) {
  return Pr(xa | Ic, e);
}
function Hu(e) {
  jr.ensure();
  const t = Pr(Ar | Ra, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? na(t, () => {
      En(t), a(void 0);
    }) : (En(t), a(void 0));
  });
}
function Pa(e) {
  return Pr(xa, e);
}
function Yu(e) {
  return Pr(wa | Ra, e);
}
function zs(e, t = 0) {
  return Pr(Os | t, e);
}
function Y(e, t = [], r = [], a = []) {
  Eu(a, t, r, (s) => {
    Pr(Os, () => {
      e(...s.map(n));
    });
  });
}
function ts(e, t = 0) {
  var r = Pr(qn | t, e);
  return r;
}
function Fn(e) {
  return Pr(Yn | Ra, e);
}
function Oi(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Rr, a = bt;
    ol(!0), Kn(null);
    try {
      t.call(null);
    } finally {
      ol(r), Kn(a);
    }
  }
}
function Do(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && gr(() => {
      s.abort(Qa);
    });
    var a = r.next;
    (r.f & Ar) !== 0 ? r.parent = null : En(r, t), r = a;
  }
}
function Ku(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Yn) === 0 && En(t), t = r;
  }
}
function En(e, t = !0) {
  var r = !1;
  (t || (e.f & Nc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Uu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= io, Do(e, t && !r), Za(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Oi(e), e.f ^= io, e.f |= Rn;
  var s = e.parent;
  s !== null && s.first !== null && zi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Uu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ $a(e);
    e.remove(), e = r;
  }
}
function zi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function na(e, t, r = !0) {
  var a = [];
  Ni(e, a, !0);
  var s = () => {
    r && En(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Ni(e, t, r) {
  if ((e.f & wn) === 0) {
    e.f ^= wn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ar) === 0) {
        var l = (s.f & Ir) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Yn) !== 0 && (e.f & qn) !== 0;
        Ni(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function xs(e) {
  Ii(e, !0);
}
function Ii(e, t) {
  if ((e.f & wn) !== 0) {
    e.f ^= wn, (e.f & Qt) === 0 && (Wt(e, $t), jr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Ir) !== 0 || (r.f & Yn) !== 0;
      Ii(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Fo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ $a(r);
      t.append(r), r = s;
    }
}
let vs = !1, Rr = !1;
function ol(e) {
  Rr = e;
}
let bt = null, Qn = !1;
function Kn(e) {
  bt = e;
}
let ht = null;
function pr(e) {
  ht = e;
}
let vr = null;
function ji(e) {
  bt !== null && (vr ??= /* @__PURE__ */ new Set()).add(e);
}
let Sn = null, An = 0, jn = null;
function Wu(e) {
  jn = e;
}
let Di = 1, Jr = 0, ra = Jr;
function ll(e) {
  ra = e;
}
function Fi() {
  return ++Di;
}
function ns(e) {
  var t = e.f;
  if ((t & $t) !== 0)
    return !0;
  if (t & ln && (e.f &= ~aa), (t & tr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ns(
        /** @type {Derived} */
        o
      ) && yi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Hn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Jn === null && Wt(e, Qt);
  }
  return !1;
}
function Bi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(vr !== null && vr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & ln) !== 0 ? Bi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Wt(o, $t) : (o.f & Qt) !== 0 && Wt(o, tr), Io(
        /** @type {Effect} */
        o
      ));
    }
}
function qi(e) {
  var t = Sn, r = An, a = jn, s = bt, o = vr, l = vn, c = Qn, i = ra, u = e.f;
  Sn = /** @type {null | Value[]} */
  null, An = 0, jn = null, bt = (u & (Yn | Ar)) === 0 ? e : null, vr = null, ka(e.ctx), Qn = !1, ra = ++Jr, e.ac !== null && (gr(() => {
    e.ac.abort(Qa);
  }), e.ac = null);
  try {
    e.f |= _s;
    var d = (
      /** @type {Function} */
      e.fn
    ), p = d();
    e.f |= la;
    var f = e.deps, v = dt?.is_fork;
    if (Sn !== null) {
      var m;
      if (v || Za(e, An), f !== null && An > 0)
        for (f.length = An + Sn.length, m = 0; m < Sn.length; m++)
          f[An + m] = Sn[m];
      else
        e.deps = f = Sn;
      if (jo() && (e.f & Hn) !== 0)
        for (m = An; m < f.length; m++)
          (f[m].reactions ??= []).push(e);
    } else !v && f !== null && An < f.length && (Za(e, An), f.length = An);
    if (vi() && jn !== null && !Qn && f !== null && (e.f & (ln | tr | $t)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      jn.length; m++)
        Bi(
          jn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Jr++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Jr;
      if (t !== null)
        for (const w of t)
          w.rv = Jr;
      jn !== null && (a === null ? a = jn : a.push(.../** @type {Source[]} */
      jn));
    }
    return (e.f & zr) !== 0 && (e.f ^= zr), p;
  } catch (w) {
    return gi(w);
  } finally {
    e.f ^= _s, Sn = t, An = r, jn = a, bt = s, vr = o, ka(l), Qn = c, ra = i;
  }
}
function Gu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Tc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & ln) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Sn === null || !ms.call(Sn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Hn) !== 0 && (o.f ^= Hn, o.f &= ~aa), o.v !== Zt && Lo(o), o.ac !== null && gr(() => {
      o.ac.abort(Qa), o.ac = null, Wt(o, $t);
    }), Ru(o), Za(o, 0);
  }
}
function Za(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Gu(e, r[a]);
}
function Ea(e) {
  var t = e.f;
  if ((t & Rn) === 0) {
    Wt(e, Qt);
    var r = ht, a = vs;
    ht = e, vs = (t & (Yn | Ar)) === 0;
    try {
      (t & (qn | ii)) !== 0 ? Ku(e) : Do(e), Oi(e);
      var s = qi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Di;
      var o;
    } finally {
      vs = a, ht = r;
    }
  }
}
async function Dr() {
  await Promise.resolve(), Cu();
}
function n(e) {
  var t = e.f, r = (t & ln) !== 0;
  if (bt !== null && !Qn) {
    var a = ht !== null && (ht.f & Rn) !== 0;
    if (!a && (vr === null || !vr.has(e))) {
      var s = bt.deps;
      if ((bt.f & _s) !== 0)
        e.rv < Jr && (e.rv = Jr, Sn === null && s !== null && s[An] === e ? An++ : Sn === null ? Sn = [e] : Sn.push(e));
      else {
        bt.deps ??= [], ms.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : ms.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Rr && ta.has(e))
    return ta.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Rr) {
      var c = l.v;
      return ((l.f & Qt) === 0 && l.reactions !== null || Yi(l)) && (c = zo(l)), ta.set(l, c), c;
    }
    var i = (l.f & Hn) === 0 && !Qn && bt !== null && (vs || (bt.f & Hn) !== 0), u = (l.f & la) === 0;
    ns(l) && (i && (l.f |= Hn), yi(l)), i && !u && (xi(l), Hi(l));
  }
  if (Jn?.has(e))
    return Jn.get(e);
  if ((e.f & zr) !== 0)
    throw e.v;
  return e.v;
}
function Hi(e) {
  if (e.f |= Hn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & ln) !== 0 && (t.f & Hn) === 0 && (xi(
        /** @type {Derived} */
        t
      ), Hi(
        /** @type {Derived} */
        t
      ));
}
function Yi(e) {
  if (e.v === Zt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ta.has(t) || (t.f & ln) !== 0 && Yi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Jt(e) {
  var t = Qn;
  try {
    return Qn = !0, e();
  } finally {
    Qn = t;
  }
}
const Vu = ["touchstart", "touchmove"];
function Xu(e) {
  return Vu.includes(e);
}
const Ha = Symbol("events"), Ki = /* @__PURE__ */ new Set(), po = /* @__PURE__ */ new Set();
function Zu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || go.call(t, o), !o.cancelBubble)
      return gr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Zn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function zt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Zu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && es(() => {
    t.removeEventListener(e, l, o);
  });
}
function ee(e, t, r) {
  (t[Ha] ??= {})[e] = r;
}
function Pt(e) {
  for (var t = 0; t < e.length; t++)
    Ki.add(e[t]);
  for (var r of po)
    r(e);
}
let il = null;
function go(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  il = e;
  var l = 0, c = il === e && e[Ha];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Ha] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Ac(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, p = ht;
    Kn(null), pr(null);
    try {
      for (var f, v = []; o !== null && o !== t; ) {
        try {
          var m = o[Ha]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (w) {
          f ? v.push(w) : f = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let w of v)
          queueMicrotask(() => {
            throw w;
          });
        throw f;
      }
    } finally {
      e[Ha] = t, delete e.currentTarget, Kn(d), pr(p);
    }
  }
}
const Ju = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Qu(e) {
  return (
    /** @type {string} */
    Ju?.createHTML(e) ?? e
  );
}
function Ui(e) {
  var t = Fu("template");
  return t.innerHTML = Qu(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ma(e, t) {
  var r = (
    /** @type {Effect} */
    ht
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function L(e, t) {
  var r = (t & di) !== 0, a = (t & cu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ui(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Sr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ai ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Sr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ma(c, i);
    } else
      Ma(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function $u(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & di) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Ui(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ Sr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Sr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Sr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Sr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Sr(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ma(d, p);
    } else
      Ma(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Cn(e, t) {
  return /* @__PURE__ */ $u(e, t, "svg");
}
function rn(e = "") {
  {
    var t = Tr(e + "");
    return Ma(t, t), t;
  }
}
function $n() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Tr();
  return e.append(t, r), Ma(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let mo = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[fo] ??= e.nodeValue) && (e[fo] = r, e.nodeValue = `${r}`);
}
function ed(e, t) {
  return td(e, t);
}
const ls = /* @__PURE__ */ new Map();
function td(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  ju();
  var i = void 0, u = Hu(() => {
    var d = r ?? t.appendChild(Tr());
    ku(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (v) => {
        kt({});
        var m = (
          /** @type {ComponentContext} */
          vn
        );
        o && (m.c = o), s && (a.$$events = s), mo = l, i = e(v, a) || {}, mo = !0, St();
      },
      c
    );
    var p = /* @__PURE__ */ new Set(), f = (v) => {
      for (var m = 0; m < v.length; m++) {
        var w = v[m];
        if (!p.has(w)) {
          p.add(w);
          var g = Xu(w);
          for (const R of [t, document]) {
            var x = ls.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), ls.set(R, x));
            var S = x.get(w);
            S === void 0 ? (R.addEventListener(w, go, { passive: g }), x.set(w, 1)) : x.set(w, S + 1);
          }
        }
      }
    };
    return f(Ls(Ki)), po.add(f), () => {
      for (var v of p)
        for (const g of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ls.get(g)
          ), w = (
            /** @type {number} */
            m.get(v)
          );
          --w == 0 ? (g.removeEventListener(v, go), m.delete(v), m.size === 0 && ls.delete(g)) : m.set(v, w);
        }
      po.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return nd.set(i, u), i;
}
let nd = /* @__PURE__ */ new WeakMap();
class Bo {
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
        xs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (xs(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (En(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Fo(l, u), u.append(Tr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            En(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), na(l, c, !1)) : c();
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
      r.includes(a) || (En(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      dt
    ), s = Ci();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Tr();
        o.append(l), this.#t.set(t, {
          effect: Fn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Fn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, i] of this.#r)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function $(e, t, r = !1) {
  var a = new Bo(e), s = r ? Ir : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  ts(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const rd = Symbol("NaN");
function bo(e, t, r) {
  var a = new Bo(e);
  ts(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    rd), a.ensure(s, r);
  });
}
function Xn(e, t) {
  return t;
}
function ad(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let p = t[c];
    na(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            _o(e, Ls(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var i = a.length === 0 && r !== null;
    if (i) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Du(d), d.append(u), e.items.clear();
    }
    _o(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function _o(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const c of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= hr;
      const l = document.createDocumentFragment();
      Fo(o, l);
    } else
      En(t[s], r);
  }
}
var cl;
function gt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & ui) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Tr());
  }
  var d = null, p = /* @__PURE__ */ Oo(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Co(R) ? R : R == null ? [] : Ls(R)
    );
  }), f, v = /* @__PURE__ */ new Map(), m = !0;
  function w(R) {
    (S.effect.f & Rn) === 0 && (S.pending.delete(R), S.fallback = d, sd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & hr) === 0 ? xs(d) : (d.f ^= hr, Ya(d, null, l)) : na(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var x = ts(() => {
    f = /** @type {V[]} */
    n(p);
    for (var R = f.length, P = /* @__PURE__ */ new Set(), T = (
      /** @type {Batch} */
      dt
    ), A = Ci(), z = 0; z < R; z += 1) {
      var N = f[z], j = a(N, z), C = m ? null : c.get(j);
      C ? (C.v && Sa(C.v, N), C.i && Sa(C.i, z), A && T.unskip_effect(C.e)) : (C = od(
        c,
        m ? l : cl ??= Tr(),
        N,
        j,
        z,
        s,
        t,
        r
      ), m || (C.e.f |= hr), c.set(j, C)), P.add(j);
    }
    if (R === 0 && o && !d && (m ? d = Fn(() => o(l)) : (d = Fn(() => o(cl ??= Tr())), d.f |= hr)), R > P.size && Hc(), !m)
      if (v.set(T, P), A) {
        for (const [W, q] of c)
          P.has(W) || T.skip_effect(q.e);
        T.oncommit(w), T.ondiscard(g);
      } else
        w(T);
    n(p);
  }), S = { effect: x, items: c, pending: v, outrogroups: null, fallback: d };
  m = !1;
}
function Fa(e) {
  for (; e !== null && (e.f & Yn) === 0; )
    e = e.next;
  return e;
}
function sd(e, t, r, a, s) {
  var o = (a & eu) !== 0, l = t.length, c = e.items, i = Fa(e.effect.first), u, d = null, p, f = [], v = [], m, w, g, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], w = s(m, x), g = /** @type {EachItem} */
      c.get(w).e, (g.f & hr) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], w = s(m, x), g = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(g), C.done.delete(g);
    if ((g.f & wn) !== 0 && (xs(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & hr) !== 0)
      if (g.f ^= hr, g === i)
        Ya(g, null, r);
      else {
        var S = d ? d.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Lr(e, d, g), Lr(e, g, S), Ya(g, S, r), d = g, f = [], v = [], i = Fa(d.next);
        continue;
      }
    if (g !== i) {
      if (u !== void 0 && u.has(g)) {
        if (f.length < v.length) {
          var R = v[0], P;
          d = R.prev;
          var T = f[0], A = f[f.length - 1];
          for (P = 0; P < f.length; P += 1)
            Ya(f[P], R, r);
          for (P = 0; P < v.length; P += 1)
            u.delete(v[P]);
          Lr(e, T.prev, A.next), Lr(e, d, T), Lr(e, A, R), i = R, d = A, x -= 1, f = [], v = [];
        } else
          u.delete(g), Ya(g, i, r), Lr(e, g.prev, g.next), Lr(e, g, d === null ? e.effect.first : d.next), Lr(e, d, g), d = g;
        continue;
      }
      for (f = [], v = []; i !== null && i !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(i), v.push(i), i = Fa(i.next);
      if (i === null)
        continue;
    }
    (g.f & hr) === 0 && f.push(g), d = g, i = Fa(g.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (_o(e, Ls(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (g of u)
        (g.f & wn) === 0 && z.push(g);
    for (; i !== null; )
      (i.f & wn) === 0 && i !== e.fallback && z.push(i), i = Fa(i.next);
    var N = z.length;
    if (N > 0) {
      var j = (a & ui) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < N; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < N; x += 1)
          z[x].nodes?.a?.fix();
      }
      ad(e, z, j);
    }
  }
  o && Zn(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function od(e, t, r, a, s, o, l, c) {
  var i = (l & Qc) !== 0 ? (l & tu) === 0 ? /* @__PURE__ */ Ou(r, !1, !1) : sa(r) : null, u = (l & $c) !== 0 ? sa(s) : null;
  return {
    v: i,
    i: u,
    e: Fn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Ya(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & hr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ $a(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Lr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ns(e, t, ...r) {
  var a = new Bo(e);
  ts(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Ir);
}
const ld = () => performance.now(), Er = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => ld(),
  tasks: /* @__PURE__ */ new Set()
};
function Wi() {
  const e = Er.now();
  Er.tasks.forEach((t) => {
    t.c(e) || (Er.tasks.delete(t), t.f());
  }), Er.tasks.size !== 0 && Er.tick(Wi);
}
function id(e) {
  let t;
  return Er.tasks.size === 0 && Er.tick(Wi), {
    promise: new Promise((r) => {
      Er.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Er.tasks.delete(t);
    }
  };
}
function is(e, t) {
  gr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function cd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ul(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = cd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ud = (e) => e;
function dd(e, t, r) {
  var a = (
    /** @type {Effect} */
    ht
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, c, i = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (c?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        c = ks(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            c?.abort(), c = void 0;
          }
        );
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          i = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = p;
          var v = e.getBoundingClientRect();
          if (o.left !== v.left || o.top !== v.top) {
            var m = `translate(${o.left - v.left}px, ${o.top - v.top}px)`;
            f.transform = f.transform ? `${f.transform} ${m}` : m;
          }
        }
      }
    },
    unfix() {
      if (i) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = i.position, u.width = i.width, u.height = i.height, u.transform = i.transform;
      }
    }
  }, s.a.element = e;
}
function Fr(e, t, r, a) {
  var s = (e & ou) !== 0, o = (e & lu) !== 0, l = s && o, c = (e & iu) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, f, v;
  function m() {
    return gr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var w = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        v?.abort(), v?.reset?.();
        return;
      }
      o || f?.abort(), f = ks(
        t,
        m(),
        v,
        1,
        () => {
          is(t, "introstart");
        },
        () => {
          is(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, v = ks(
        t,
        m(),
        f,
        0,
        () => {
          is(t, "outrostart");
        },
        () => {
          is(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), v?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ht
  );
  if ((g.nodes.t ??= []).push(w), s && mo) {
    var x = c;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & Ir) !== 0; )
        for (; (S = S.parent) && (S.f & qn) === 0; )
          ;
      x = !S || (S.f & la) !== 0;
    }
    x && Pa(() => {
      Jt(() => w.in());
    });
  }
}
function ks(e, t, r, a, s, o) {
  var l = a === 1;
  if (Lc(t)) {
    var c, i = !1;
    return Zn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = ks(e, x, r, a, s, o);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Bt,
      deactivate: Bt,
      reset: Bt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: p, easing: f = ud } = t;
  var v = [];
  if (l && r === void 0 && (p && p(0, 1), d)) {
    var m = ul(d(0, 1));
    v.push(m, m);
  }
  var w = () => 1 - a, g = e.animate(v, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), P = [];
    if (R > 0) {
      var T = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), z = 0; z <= A; z += 1) {
          var N = x + S * f(z / A), j = ul(d(N, 1 - N));
          P.push(j), T ||= j.overflow === "hidden";
        }
      T && (e.style.overflow = "hidden"), w = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return x + S * f(C / R);
      }, p && id(() => {
        if (g.playState !== "running") return !1;
        var C = w();
        return p(C, 1 - C), !0;
      });
    }
    g = e.animate(P, { duration: R, fill: "forwards" }), g.onfinish = () => {
      w = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Bt);
    },
    deactivate: () => {
      o = Bt;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => w()
  };
}
function an(e, t, r) {
  Pa(() => {
    var a = Jt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Gi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Gi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function fd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Gi(e)) && (a && (a += " "), a += t);
  return a;
}
function qo(e) {
  return typeof e == "object" ? fd(e) : e ?? "";
}
const dl = [...` 	
\r\f \v\uFEFF`];
function hd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || dl.includes(a[l - 1])) && (c === a.length || dl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function fl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function vd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += fl(a)), s && (r += fl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[co]
  );
  if (l !== r || l === void 0) {
    var c = hd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[co] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Ys(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Rt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[uo]
  );
  if (s !== t) {
    var o = vd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[uo] = t;
  } else a && (Array.isArray(a) ? (Ys(e, r?.[0], a[0]), Ys(e, r?.[1], a[1], "important")) : Ys(e, r, a));
  return a;
}
function Ka(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Co(t))
      return fu();
    for (var a of e.options)
      a.selected = t.includes(hl(a));
    return;
  }
  for (a of e.options) {
    var s = hl(a);
    if (Iu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function cs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ka(e, e.__value);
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
  }), es(() => {
    t.disconnect();
  });
}
function hl(e) {
  return "__value" in e ? e.__value : e.value;
}
const pd = Symbol("is custom element"), gd = Symbol("is html"), md = Fc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = Ho(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== md) || (e.value = t ?? "");
}
function bd(e, t) {
  var r = Ho(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function he(e, t, r, a) {
  var s = Ho(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Dc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && _d(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Ho(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ci] ??= {
      [pd]: e.nodeName.includes("-"),
      [gd]: e.namespaceURI === uu
    }
  );
}
var vl = /* @__PURE__ */ new Map();
function _d(e) {
  var t = e.getAttribute("is") || e.nodeName, r = vl.get(t);
  if (r) return r;
  vl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Rc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = oi(s);
  }
  return r;
}
function Vi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  wu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Ks(e) ? Us(o) : o, r(o), dt !== null && a.add(dt), await Dr(), o !== (o = t())) {
      var l = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = o ?? "", c !== null) {
        var u = e.value.length;
        l === c && c === i && u > i ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Jt(t) == null && e.value && (r(Ks(e) ? Us(e.value) : e.value), dt !== null && a.add(dt)), zs(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        dt
      );
      if (a.has(o))
        return;
    }
    Ks(e) && s === Us(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Ks(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Us(e) {
  return e === "" ? null : +e;
}
class Yo {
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
          Yo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var wd = /* @__PURE__ */ new Yo({
  box: "border-box"
});
function Br(e, t, r) {
  var a = wd.observe(e, () => r(e[t]));
  Pa(() => (Jt(() => r(e[t])), a));
}
function Ws(e, t) {
  return e === t || e?.[ea] === t;
}
function Mn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    vn.r
  ), o = (
    /** @type {Effect} */
    ht
  );
  return Pa(() => {
    var l, c;
    return zs(() => {
      l = c, c = [], Jt(() => {
        Ws(r(...c), e) || (t(e, ...c), l && Ws(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & io; )
        i = i.parent;
      const u = () => {
        c && Ws(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function yd(e, t, r = t) {
  var a = e === "x", s = () => gr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  zs(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Pa(s), es(() => {
    removeEventListener("scroll", s);
  });
}
function Xi(e, t) {
  _u(window, ["resize"], () => gr(() => t(window[e])));
}
function ce(e, t, r, a) {
  var s = !0, o = (r & au) !== 0, l = (r & su) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Xa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? Jt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let p;
  if (o) {
    var f = ea in e || jc in e;
    p = _a(e, t)?.set ?? (f && t in e ? (P) => e[t] = P : void 0);
  }
  var v, m = !1;
  o ? [v, m] = mu(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = d(), p && (Gc(), p(v)));
  var w;
  if (w = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? d() : (i = !0, P);
  }, (r & ru) === 0)
    return w;
  if (p) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, T) {
        return arguments.length > 0 ? ((!T || g || m) && p(T ? w() : P), P) : w();
      })
    );
  }
  var x = !1, S = ((r & nu) !== 0 ? Xa : Oo)(() => (x = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    ht
  );
  return (
    /** @type {() => V} */
    (function(P, T) {
      if (arguments.length > 0) {
        const A = T ? n(S) : o ? Mt(P) : P;
        return y(S, A), x = !0, c !== void 0 && (c = A), P;
      }
      return Rr && x || (R.f & Rn) !== 0 ? S.v : n(S);
    })
  );
}
function Tn(e) {
  vn === null && Bc(), At(() => {
    const t = Jt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const xd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(xd);
function kd(e) {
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
async function fr(e, t = {}) {
  const r = await fetch(e + kd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Ur(e, t) {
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
function pl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ft = {
  // --- reads
  photos: (e) => fr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => fr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => fr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => fr("/api/triage/counts", { ...pl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => fr("/api/triage/files"),
  screen: (e, t = {}) => fr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => fr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => fr("/api/triage/page", { ...pl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => fr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Ur("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Ur("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Ur("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Ur("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Ur("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Ur("/api/reveal", { id: e }),
  revealOrigin: (e) => Ur("/api/reveal", { origin: e }),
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
  rebuildStatus: () => fr("/api/triage/rebuild")
};
function Sd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Ed(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const gl = ["B", "KB", "MB", "GB", "TB"];
function Pn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < gl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${gl[r]}`;
}
function ft(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Md, Td] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Nr(e, t = "long") {
  return (t === "long" ? Md : Td).format(Is(e));
}
const Ad = new Intl.DateTimeFormat(void 0, { month: "long" }), Ko = new Intl.DateTimeFormat(void 0, { month: "short" }), Rd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Zi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Is(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Pd(e) {
  return e ? { name: Ko.format(Is(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Cd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Is(e);
  return {
    month: Ko.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Zi.format(r)
  };
}
function Ld(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Is(e), s = e.slice(0, 4), o = Rd.format(a), l = Zi.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Ad : Ko).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Ji = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Qi = "photos.days";
function Od() {
  const e = localStorage.getItem(Qi);
  return Ji.some(({ value: t }) => t === e) ? e : "above";
}
function zd(e) {
  return localStorage.setItem(Qi, e), e;
}
async function xr(e, t) {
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
const ml = 2e3, Dn = {
  status: () => xr(""),
  drives: () => xr("/drives"),
  shots: () => xr("/shots"),
  pick: () => xr("/pick", {}),
  scan: (e) => xr("/scan", e === void 0 ? {} : { source: e }),
  add: () => xr("/add", {}),
  stop: () => xr("/stop", {}),
  drop: () => xr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += ml)
      await xr("/choose", { [e]: t.slice(r, r + ml) });
  }
}, wo = (e) => `/api/import/t/${e.s}.webp`, Nd = (e) => `/api/import/p/${e.s}.webp`, Id = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ss = (e) => Id[e.hint], $i = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", yo = (e) => e ? Nr(e) : "No reliable date";
function jd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function js(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const xo = (e, t, r = t + "s") => `${ft(e)} ${e === 1 ? t : r}`, ko = (e, t) => [e && xo(e, "photo"), t && xo(t, "video")].filter(Boolean).join(" and "), So = "http://www.w3.org/2000/svg", Xr = {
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
}, Mr = {
  ...Xr,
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
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Dd = [
  { dark: "tint", light: "tintLight", base: Xr },
  { dark: "sheet", light: "sheetLight", base: Mr },
  { dark: "control", light: "controlLight", base: Mr },
  { dark: "ink", light: "inkLight", base: Mr },
  { dark: "tally", light: "tallyLight", base: Mr },
  { dark: "tallyInk", light: "tallyInkLight", base: Mr }
], Eo = /* @__PURE__ */ new Set();
let Bn = { ...Mr };
function Fd() {
  return Bn;
}
function Gs(e) {
  Bn = Hd(e), Uo();
  for (const t of Eo) t(Bn);
  return Bn;
}
function Bd(e) {
  return Eo.add(e), () => Eo.delete(e);
}
function Ua(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function qd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: sn(Ua(e.r, t.r), 0, 255),
    g: sn(Ua(e.g, t.g), 0, 255),
    b: sn(Ua(e.b, t.b), 0, 255),
    a: sn(Ua(e.a, t.a), 0, 1)
  };
}
function Hd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Mr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = qd(t[a], s) : r[a] = Ua(t[a], s);
  return r;
}
function In({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function bl(e, t) {
  const r = 0.4 + sn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - sn(t, 0, 100) / 100) };
}
function _l(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? sn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return sn(o ** (0.1 + sn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Yd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Kd(e, t, r) {
  const a = sn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let v = 0; v <= u; v++) {
    const m = v / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const p = [], f = (v, m, w, g) => {
    let x = Math.atan2(v, -m);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(g, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(_l(S, r), 3);
    p.push(`rgba(255, 255, 255, ${R}) ${Ut(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [v, m, w] of Yd)
    for (let g = 0; g <= u; g++) {
      const [x, S] = d[w ? u - g : g];
      f(v * (c + x), m * (i + S), v * x ** (a - 1), -m * S ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Ut(_l(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Uo() {
  const e = Bn, t = document.documentElement.style, r = bl(e.refFresnelRange, e.refFresnelHardness), a = bl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", In(e.tint)), t.setProperty("--glass-tint-light", In(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", In(e.sheet)), t.setProperty("--glass-tint-sheet-light", In(e.sheetLight)), t.setProperty("--glass-ctl-dark", In(e.control)), t.setProperty("--glass-ctl-light", In(e.controlLight)), t.setProperty("--glass-text-dark", In(e.ink)), t.setProperty("--glass-text-light", In(e.inkLight)), t.setProperty("--glass-tint-tally-dark", In(e.tally)), t.setProperty("--glass-tint-tally-light", In(e.tallyLight)), t.setProperty("--glass-text-tally-dark", In(e.tallyInk)), t.setProperty("--glass-text-tally-light", In(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ut(e.shadowX)}px ${Ut(-e.shadowY)}px ${Ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ut(sn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ut(Math.log2(sn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(sn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function sn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Ud(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const Wd = 0.75;
function Gd(e, t, r) {
  const a = e / 2, s = t / 2, o = sn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (f, v) => Ud(f - a, v - s, a, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const v = 1 - f / d, m = Math.asin(sn(v * v, 0, 1)), w = Math.asin(sn(Math.sin(m) / i, 0, 1));
    p[f] = Math.tan(m - w) * c;
  }
  return (f, v) => {
    const m = Math.max(-u(f, v), Wd);
    if (m >= c) return null;
    const w = p[Math.round(m / c * d)];
    if (w === 0) return null;
    const g = 0.75, x = u(f + g, v) - u(f - g, v), S = u(f, v + g) - u(f, v - g), R = Math.hypot(x, S);
    if (R === 0) return null;
    const P = -w / R;
    return { dx: x * P, dy: S * P };
  };
}
function Vd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, p = new Float32Array(d), f = new Float32Array(d);
  let v = 0;
  for (let w = 0; w < o; w++)
    for (let g = 0; g < s; g++) {
      const x = a((g + 0.5) / r, (w + 0.5) / r);
      if (!x) continue;
      const S = w * s + g;
      p[S] = x.dx, f[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > v && (v = R);
    }
  const m = v > 0 ? 127 / v : 0;
  for (let w = 0; w < d; w++) {
    const g = w * 4;
    u[g] = 128 + sn(Math.round(p[w] * m), -127, 127), u[g + 1] = 128 + sn(Math.round(f[w] * m), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const Vs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Xs(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Xd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, Zd = 0;
function Jd() {
  if (va) return va;
  const e = document.createElementNS(So, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), va = document.createElementNS(So, "defs"), e.appendChild(va), document.body.appendChild(e), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Xd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function on(e) {
  const t = `glass-refract-${++Zd}`, r = document.createElementNS(So, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Jd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function p() {
    e.style.setProperty("--glass-pre", Bn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Bn.blurEdge ? d : "");
  }
  function f() {
    const P = getComputedStyle(e), T = P.borderTopLeftRadius, A = Number.parseFloat(P.getPropertyValue("--glass-roundness"));
    return {
      ...Bn,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Bn.shapeRadius,
      shapeRoundness: A ? 2 ** A : Bn.shapeRoundness
    };
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Kd(a, s, f()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const P = f(), T = Vd(a, s, o, Gd(a, s, P)), A = P.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Xs(T.scale * (1 + A), Vs[0], "r") + Xs(T.scale, Vs[1], "g") + Xs(T.scale * (1 - A), Vs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, p();
    const z = getComputedStyle(e).backdropFilter.includes("url(");
    z || (d = "", p()), e.classList.toggle("bends", z), u = i.map((N) => Bn[N]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, m();
    }));
  }
  const g = new ResizeObserver(([P]) => {
    const T = P.borderBoxSize?.[0], A = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(P.contentRect.width), h: Math.round(P.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, v(), w());
  });
  g.observe(e);
  let x = null;
  function S() {
    x?.removeEventListener("change", S), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", S), w();
  }
  S();
  const R = Bd(() => {
    v(), i.map((P) => Bn[P]).join(" ") !== u ? w() : p();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), g.disconnect(), x.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Qd = /* @__PURE__ */ L('<h2 class="svelte-6fjrsh"> </h2>'), $d = /* @__PURE__ */ L("<section><!> <!></section>");
function Wo(e, t) {
  let r = ce(t, "title", 3, ""), a = ce(t, "middle", 3, !1);
  var s = $d();
  let o;
  var l = h(s);
  {
    var c = (u) => {
      var d = Qd(), p = h(d);
      Y(() => F(p, r())), k(u, d);
    };
    $(l, (u) => {
      r() && u(c);
    });
  }
  var i = b(l, 2);
  Ns(i, () => t.children), an(s, (u) => on?.(u)), Y(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var ef = /* @__PURE__ */ L('<span class="where svelte-7wjaef"> </span>'), tf = /* @__PURE__ */ Cn('<path d="m15 25 6.5 6.5L34 18"></path>'), nf = /* @__PURE__ */ Cn('<path d="M24 14v13M24 33.5v.1"></path>'), rf = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), af = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), sf = /* @__PURE__ */ L('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), of = /* @__PURE__ */ L('<li class="dim svelte-7wjaef"> </li>'), lf = /* @__PURE__ */ L('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), cf = /* @__PURE__ */ L('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), uf = /* @__PURE__ */ L('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function df(e, t) {
  kt(t, !0);
  const r = (c) => {
    var i = ef(), u = h(i);
    Y(
      (d) => {
        he(i, "title", t.batch.source), F(u, d);
      },
      [() => js(t.batch.source)]
    ), k(c, i);
  }, a = /* @__PURE__ */ D(() => t.batch.summary), s = /* @__PURE__ */ D(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ D(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ D(() => [
    [
      "Added",
      ko(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Pn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ft(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ft(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ft(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ft(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ft(n(s))
    ]
  ].filter((c) => c[1]));
  Wo(e, {
    middle: !0,
    children: (c, i) => {
      var u = uf(), d = et(u);
      let p;
      var f = b(h(d));
      {
        var v = (N) => {
          var j = tf();
          k(N, j);
        }, m = (N) => {
          var j = nf();
          k(N, j);
        };
        $(f, (N) => {
          n(a).complete ? N(v) : N(m, -1);
        });
      }
      var w = b(d, 2);
      {
        var g = (N) => {
          var j = rf(), C = b(et(j), 2), W = b(h(C));
          r(W), k(N, j);
        }, x = (N) => {
          var j = af(), C = b(et(j), 2), W = h(C);
          r(W), k(N, j);
        }, S = (N) => {
          var j = lf(), C = b(et(j), 2), W = h(C), q = b(W);
          r(q);
          var Q = b(q), Z = b(C, 2), Me = h(Z);
          gt(Me, 17, () => n(a).problems, (se) => se.name + se.why, (se, Ae) => {
            var oe = sf(), re = h(oe), we = h(re), G = b(re, 2), ve = h(G);
            Y(() => {
              F(we, n(Ae).name), F(ve, n(Ae).why);
            }), k(se, oe);
          });
          var ie = b(Me, 2);
          {
            var me = (se) => {
              var Ae = of(), oe = h(Ae);
              Y((re) => F(oe, `and ${re ?? ""} more`), [
                () => ft(n(a).problem_count - n(a).problems.length)
              ]), k(se, Ae);
            };
            $(ie, (se) => {
              n(a).problem_count > n(a).problems.length && se(me);
            });
          }
          Y(
            (se) => {
              F(W, `${se ?? ""} in `), F(Q, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => xo(n(a).problem_count, "file")]
          ), k(N, j);
        };
        $(w, (N) => {
          n(a).complete ? N(g) : n(a).checked ? N(S, -1) : N(x, 1);
        });
      }
      var R = b(w, 2);
      gt(R, 21, () => n(l), ([N, j]) => N, (N, j) => {
        var C = /* @__PURE__ */ D(() => $r(n(j), 2));
        let W = () => n(C)[0], q = () => n(C)[1];
        var Q = cf(), Z = h(Q), Me = h(Z), ie = b(Z), me = h(ie);
        Y(() => {
          F(Me, W()), F(me, q());
        }), k(N, Q);
      });
      var P = b(R, 2), T = h(P), A = b(T, 2), z = h(A);
      Y(() => {
        p = Fe(d, 0, "mark svelte-7wjaef", null, p, { bad: !n(a).complete }), F(z, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), ee("click", T, function(...N) {
        t.onread?.apply(this, N);
      }), ee("click", A, () => {
        t.onread(), location.assign("/");
      }), k(c, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
const ff = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ec(e) {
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
  const o = Ba(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = ff[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Ba(d)[Ba(d).indexOf(t) + u];
    else if (d) {
      const p = Ba(d);
      c = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], f = p[p.indexOf(s) + u], v = f ? Ba(f) : [];
      c = v.find((m) => m.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Ba(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Es(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ms(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var hf = /* @__PURE__ */ L('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), vf = /* @__PURE__ */ L('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function tc(e, t) {
  kt(t, !0);
  let r = ce(t, "items", 19, () => []), a = ce(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  At(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), Tn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function c(d) {
    a()(), d.run();
  }
  var i = vf();
  zt("pointerdown", dn, (d) => n(s) && !n(s).contains(d.target) && a()()), zt("scroll", dn, () => a()()), zt("blur", dn, () => a()()), zt("keydown", dn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  gt(i, 21, r, (d) => d.label, (d, p) => {
    var f = hf(), v = h(f), m = h(v);
    Y(() => F(m, n(p).label)), ee("click", f, () => c(n(p))), k(d, f);
  }), Mn(i, (d) => y(s, d), () => n(s)), an(i, (d) => on?.(d)), Y(() => u = Rt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", i, function(...d) {
    ec?.apply(this, d);
  }), ee("contextmenu", i, (d) => d.preventDefault()), Fr(1, i, () => Es, () => ({ duration: 140 })), Fr(2, i, () => Es, () => ({ duration: 90 })), k(e, i), St();
}
Pt(["keydown", "contextmenu", "click"]);
var pf = /* @__PURE__ */ L('<button class="menu svelte-boz1c"> </button>'), gf = /* @__PURE__ */ L('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Zs(e, t) {
  kt(t, !0);
  let r = ce(t, "no", 3, "Keep reviewing"), a = ce(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  At(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = gf(), l = h(o), c = h(l), i = h(c), u = b(c, 2);
  Ns(u, () => t.children);
  var d = b(u, 2), p = h(d);
  {
    var f = (g) => {
      var x = pf(), S = h(x);
      Y(() => F(S, r())), ee("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), k(g, x);
    };
    $(p, (g) => {
      r() && g(f);
    });
  }
  var v = b(p, 2);
  let m;
  var w = h(v);
  an(o, (g) => on?.(g)), Mn(o, (g) => y(s, g), () => n(s)), Y(() => {
    he(o, "aria-label", t.title), F(i, t.title), m = Fe(v, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), F(w, t.yes);
  }), zt("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), ee("click", o, (g) => g.target === n(s) && t.onno()), ee("keydown", o, (g) => g.stopPropagation()), ee("click", v, function(...g) {
    t.onyes?.apply(this, g);
  }), k(e, o), St();
}
Pt(["click", "keydown"]);
const Wr = 236, mf = 300, ba = 6, ps = 8, Mo = 12, bf = 42, wl = 58, nc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function rc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: $i(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function _f(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = yl(r, s, a, t)), s = [];
  }, l = rc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    r.push({ day: c, top: a, height: wl, indices: u }), a += wl;
    for (const d of i) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Gr([p], t) < Wr * 0.8) {
        o();
        const m = [[]];
        for (const g of d.items)
          Gr([{ unit: d, items: m.at(-1) }], t) <= Wr && m.push([]), m.at(-1).push(g);
        const w = Gr([{ unit: d, items: m[0] }], t);
        m.forEach((g, x) => {
          const S = x === m.length - 1;
          a = yl(r, [{ unit: d, items: g, first: !x, last: S }], a, t, w);
        });
        continue;
      }
      const f = Gr(s, t), v = Gr([...s, p], t);
      s.length && v < Wr && Wr / v > f / Wr && o(), s.push(p), Gr(s, t) <= Wr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ya = (e) => e.unit.items.length > 1;
function ac(e, t) {
  return ya(e) || ya(t) ? Mo : ba;
}
function Gr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (ya(s) ? ps * 2 : 0), o && (r -= ac(e[o - 1], s));
    for (const l of s.items) a += nc(l);
  }), a ? r / a : 1 / 0;
}
function yl(e, t, r, a, s = 0) {
  const o = Gr(t, a), l = s ? Math.min(o, s) : o <= mf ? o : Wr, c = Math.round(l), i = t.some(ya), { first: u, last: d } = t[0], p = i && u ? bf : 0, f = d ? ps : ba;
  i && e.at(-1)?.panels?.length === 0 && (r += Mo - ba);
  const v = [], m = [];
  let w = 0;
  t.forEach((x, S) => {
    S && (w += ac(t[S - 1], x));
    const R = Math.round(w);
    if (ya(x) && (w += ps), x.items.forEach((P, T) => {
      T && (w += ba);
      const A = Math.round(w);
      w += nc(P) * l, v.push({ index: P.index, twin: P.twin, x: A, y: p, w: Math.round(w) - A, h: c });
    }), ya(x)) {
      w += ps;
      const { g: P, size: T } = x.unit, A = s ? a : Math.round(w) - R;
      m.push({ g: P, size: T, x: R, w: A, h: p + c + f, label: u, last: d });
    }
  });
  const g = p + c + (i ? f : 0);
  return e.push({ top: r, height: g, tiles: v, panels: m }), r + g + (i ? d ? Mo : 0 : ba);
}
function wf(e, t, r) {
  const a = e.filter((i) => i.tiles).map((i) => i.tiles.filter((u) => u.index !== void 0)).filter((i) => i.length), s = a.findIndex((i) => i.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const i = a.flat(), u = i.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return i[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return o.reduce(
    (i, u) => Math.abs(c(u) - c(l)) < Math.abs(c(i) - c(l)) ? u : i
  ).index;
}
function yf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Js(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const gs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function sc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const xf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function xl(e, t, r, a = sc(t)) {
  const s = t.filter((l) => gs[e].has(l, a, r)), o = rc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function kf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function oc(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, p = a >> 15, f = Math.max(3, p ? i ? 5 : 7 : a & 7), v = Math.max(3, p ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, w = 0;
    const g = (q, Q, Z) => {
      const Me = [];
      for (let ie = 0; ie < Q; ie++)
        for (let me = ie ? 0 : 1; me * Q < q * (Q - ie); me++) {
          const se = t[m + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Me.push((se / 7.5 - 1) * Z);
        }
      return Me;
    }, x = g(f, v, c), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), P = f / v, T = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), A = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), z = document.createElement("canvas");
    z.width = T, z.height = A;
    const N = z.getContext("2d", { willReadFrequently: !0 }), j = N.createImageData(T, A), C = [], W = [];
    for (let q = 0, Q = 0; q < A; q++)
      for (let Z = 0; Z < T; Z++, Q += 4) {
        let Me = s, ie = o, me = l;
        for (let re = 0; re < f; re++) C[re] = Math.cos(Math.PI / T * (Z + 0.5) * re);
        for (let re = 0; re < v; re++) W[re] = Math.cos(Math.PI / A * (q + 0.5) * re);
        for (let re = 0, we = 0; re < v; re++)
          for (let G = re ? 0 : 1; G * v < f * (v - re); G++, we++)
            Me += x[we] * C[G] * W[re] * 2;
        for (let re = 0, we = 0; re < 3; re++)
          for (let G = re ? 0 : 1; G < 3 - re; G++, we++) {
            const ve = C[G] * W[re] * 2;
            ie += S[we] * ve, me += R[we] * ve;
          }
        const se = Me - 2 / 3 * ie, Ae = (3 * Me - se + me) / 2, oe = Ae - me;
        j.data[Q] = Math.max(0, Math.min(255, Math.round(255 * Ae))), j.data[Q + 1] = Math.max(0, Math.min(255, Math.round(255 * oe))), j.data[Q + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), j.data[Q + 3] = 255;
      }
    return N.putImageData(j, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Sf = /* @__PURE__ */ L("<span> </span>"), Ef = /* @__PURE__ */ L('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Mf = /* @__PURE__ */ L('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Tf(e, t) {
  kt(t, !0);
  const r = /* @__PURE__ */ D(() => [
    t.best && "Best",
    Ss(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Mf();
  let s, o;
  var l = h(a), c = h(l), i = b(l, 2);
  gt(i, 20, () => n(r), (v) => v, (v, m) => {
    var w = Sf();
    let g;
    var x = h(w);
    Y(
      (S) => {
        g = Fe(w, 1, "svelte-1q5l86f", null, g, S), F(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Ss(t.shot) })
      ]
    ), k(v, w);
  });
  var u = b(i, 2), d = h(u);
  {
    var p = (v) => {
      var m = rn("Discard");
      k(v, m);
    }, f = (v) => {
      var m = Ef(), w = et(m), g = h(w);
      Y(() => F(g, t.shot.old ? "Turned down before" : "Discarded")), k(v, m);
    };
    $(d, (v) => {
      t.kept ? v(p) : v(f, -1);
    });
  }
  Y(
    (v, m) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(a, "data-shot", t.shot.s), he(a, "data-at", t.box.index), o = Rt(a, "", o, v), he(l, "aria-label", t.shot.files[0]), he(c, "src", m), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${oc(t.shot.th)})` : null
      }),
      () => wo(t.shot)
    ]
  ), ee("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), ee("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), ee("click", u, function(...v) {
    t.onflip?.apply(this, v);
  }), k(e, a), St();
}
Pt(["contextmenu", "click"]);
const lc = "photos.theme", ic = "dark";
function cc() {
  return document.documentElement.dataset.theme === "light" ? "light" : ic;
}
function Af() {
  const e = localStorage.getItem(lc), t = e === "dark" || e === "light" ? e : ic;
  return document.documentElement.dataset.theme = t, t;
}
function uc(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(lc, e), e;
}
var Rf = /* @__PURE__ */ Cn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Pf = /* @__PURE__ */ Cn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Cf = /* @__PURE__ */ L('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function To(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ J(Mt(cc()));
  const a = /* @__PURE__ */ D(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Cf(), o = h(s), l = h(o);
  {
    var c = (u) => {
      var d = Rf();
      k(u, d);
    }, i = (u) => {
      var d = Pf();
      k(u, d);
    };
    $(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  Y(() => {
    he(s, "title", n(a)), he(s, "aria-label", n(a));
  }), ee("click", s, () => y(r, uc(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), St();
}
Pt(["click"]);
var Lf = /* @__PURE__ */ L('<h1 class="svelte-1i8pk67">Add photos</h1>'), Of = /* @__PURE__ */ L('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function dc(e, t) {
  kt(t, !0);
  let r = ce(t, "children", 3, void 0), a = ce(t, "wide", 3, !1), s = ce(t, "height", 15, 0);
  var o = Of();
  let l;
  var c = h(o), i = h(c), u = h(i), d = b(i, 2), p = h(d);
  {
    var f = (g) => {
      var x = $n(), S = et(x);
      Ns(S, r), k(g, x);
    }, v = (g) => {
      var x = Lf();
      k(g, x);
    };
    $(p, (g) => {
      r() ? g(f) : g(v, -1);
    });
  }
  var m = b(d, 2), w = h(m);
  To(w, {}), an(c, (g) => on?.(g)), Pa(() => Br(c, "clientHeight", s)), Y(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), ee("click", u, () => location.assign("/")), k(e, o), St();
}
Pt(["click"]);
var zf = /* @__PURE__ */ L('<span class="hint svelte-nogjv9"> </span>'), Nf = /* @__PURE__ */ L('<img alt="" decoding="sync" draggable="false"/>'), If = /* @__PURE__ */ L('<figcaption class="svelte-nogjv9">New</figcaption>'), jf = /* @__PURE__ */ L('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Df = /* @__PURE__ */ L('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Ff = /* @__PURE__ */ L('<span class="best svelte-nogjv9">Best</span> ', 1), Bf = /* @__PURE__ */ L('<span class="which svelte-nogjv9"><!> alike</span>'), qf = /* @__PURE__ */ L('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Hf = /* @__PURE__ */ L('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Yf(e, t) {
  kt(t, !0);
  const r = 15, a = /* @__PURE__ */ D(() => t.members[t.index]), s = /* @__PURE__ */ D(() => n(a).twin ?? t.group.find((X) => X.twin)?.twin), o = /* @__PURE__ */ D(() => {
    const X = t.members.findIndex((Ge) => Ge.g === n(a).g), Le = t.members.filter((Ge) => Ge.g === n(a).g).length, Ke = Le > r ? t.index : X + Math.floor((Le - 1) / 2), tt = Math.max(0, Math.min(Ke - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(tt, tt + r).map((Ge, Ie) => ({ item: Ge, at: tt + Ie }));
  }), l = /* @__PURE__ */ D(() => t.members.map((X, Le) => ({ item: X, at: Le })).filter(({ item: X, at: Le }) => Math.abs(Le - t.index) < 2 || X.g === n(a).g && Math.abs(Le - t.index) < 12));
  let c = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(0);
  function u(X) {
    if (!X.w || !X.h) return { w: n(c), h: n(i) };
    const Le = Math.min(n(c) / X.w, n(i) / X.h);
    return { w: Math.round(X.w * Le), h: Math.round(X.h * Le) };
  }
  let d = /* @__PURE__ */ J(null);
  At(() => {
    n(d).showModal(), n(d).focus();
  });
  let p = /* @__PURE__ */ J(null);
  At(() => {
    t.index, n(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = Hf(), v = h(f), m = h(v), w = h(m), g = b(m, 2), x = h(g), S = b(g, 2);
  {
    var R = (X) => {
      var Le = zf(), Ke = h(Le);
      Y((tt) => F(Ke, tt), [() => Ss(n(a))]), k(X, Le);
    }, P = /* @__PURE__ */ D(() => Ss(n(a)));
    $(S, (X) => {
      n(P) && X(R);
    });
  }
  var T = b(S, 4), A = h(T), z = b(T, 2);
  an(z, (X) => on?.(X));
  var N = b(v, 2), j = h(N);
  an(j, (X) => on?.(X));
  var C = b(j, 2);
  let W;
  var q = h(C);
  gt(q, 21, () => n(l), ({ item: X, at: Le }) => X.s, (X, Le) => {
    let Ke = () => n(Le).item, tt = () => n(Le).at;
    const Ge = /* @__PURE__ */ D(() => u(Ke()));
    var Ie = Nf();
    let qe, ge;
    Y(
      (Re, Oe) => {
        he(Ie, "src", Re), qe = Fe(Ie, 1, "svelte-nogjv9", null, qe, { now: tt() === t.index }), ge = Rt(Ie, "", ge, Oe);
      },
      [
        () => Nd(Ke()),
        () => ({
          width: `${n(Ge).w ?? ""}px`,
          height: `${n(Ge).h ?? ""}px`,
          "background-image": `url(${wo(Ke()) ?? ""})`
        })
      ]
    ), k(X, Ie);
  });
  var Q = b(q, 2);
  {
    var Z = (X) => {
      var Le = If();
      k(X, Le);
    };
    $(Q, (X) => {
      n(s) && X(Z);
    });
  }
  var Me = b(C, 2);
  {
    var ie = (X) => {
      const Le = /* @__PURE__ */ D(() => u(n(s)));
      var Ke = jf(), tt = h(Ke), Ge = h(tt);
      let Ie;
      var qe = b(tt, 2), ge = h(qe);
      Y(
        (Re) => {
          he(Ge, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Rt(Ge, "", Ie, {
            width: `${n(Le).w ?? ""}px`,
            height: `${n(Le).h ?? ""}px`
          }), F(ge, `Already in your library${Re ?? ""}`);
        },
        [
          () => n(s).t ? `, ${yo(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(X, Ke);
    };
    $(Me, (X) => {
      n(s) && X(ie);
    });
  }
  var me = b(Me, 2);
  an(me, (X) => on?.(X));
  var se = b(N, 2), Ae = h(se);
  gt(Ae, 21, () => n(o), ({ item: X, at: Le }) => X.s, (X, Le) => {
    let Ke = () => n(Le).item, tt = () => n(Le).at;
    var Ge = Df();
    let Ie;
    var qe = h(Ge);
    Y(
      (ge) => {
        Ie = Fe(Ge, 1, "small svelte-nogjv9", null, Ie, {
          now: tt() === t.index,
          out: !t.kept[Ke().s],
          linked: tt() > 0 && t.members[tt() - 1].g === Ke().g
        }), he(Ge, "aria-label", Ke().files[0]), he(qe, "src", ge);
      },
      [() => wo(Ke())]
    ), ee("click", Ge, () => t.ongo(tt() - t.index)), k(X, Ge);
  }), Mn(Ae, (X) => y(p, X), () => n(p));
  var oe = b(Ae, 2), re = h(oe);
  {
    var we = (X) => {
      var Le = Bf(), Ke = h(Le);
      {
        var tt = (Ie) => {
          var qe = Ff(), ge = b(et(qe));
          Y(() => F(ge, ` of ${t.group.length ?? ""}`)), k(Ie, qe);
        }, Ge = (Ie) => {
          var qe = rn();
          Y((ge) => F(qe, `${ge ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ie, qe);
        };
        $(Ke, (Ie) => {
          t.best ? Ie(tt) : Ie(Ge, -1);
        });
      }
      k(X, Le);
    };
    $(re, (X) => {
      t.group.length > 1 && X(we);
    });
  }
  var G = b(re, 2);
  let ve;
  var Ce = h(G), ae = b(G, 2), Se = h(ae), je = b(Se), Ve = h(je), _e = b(ae, 2);
  {
    var Te = (X) => {
      var Le = qf();
      ee("click", Le, function(...Ke) {
        t.onbest?.apply(this, Ke);
      }), k(X, Le);
    };
    $(_e, (X) => {
      t.group.length > 1 && X(Te);
    });
  }
  an(oe, (X) => on?.(X)), Mn(f, (X) => y(d, X), () => n(d)), Y(
    (X, Le, Ke, tt) => {
      he(f, "aria-label", n(a).files[0]), F(w, X), F(x, `${Le ?? ""}${Ke ?? ""} · ${tt ?? ""}`), F(A, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, W = Fe(C, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), me.disabled = t.index === t.members.length - 1, ve = Fe(G, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(a).s] }), F(Ce, t.kept[n(a).s] ? "Keeping" : "Discarded"), F(Se, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), F(Ve, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => yo($i(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Pn(n(a).bytes)
    ]
  ), zt("cancel", f, (X) => {
    X.preventDefault(), t.onclose();
  }), zt("wheel", f, (X) => X.preventDefault()), ee("click", z, function(...X) {
    t.onclose?.apply(this, X);
  }), ee("click", j, () => t.ongo(-1)), Br(q, "clientWidth", (X) => y(c, X)), Br(q, "clientHeight", (X) => y(i, X)), ee("click", me, () => t.ongo(1)), ee("click", ae, function(...X) {
    t.onflip?.apply(this, X);
  }), k(e, f), St();
}
Pt(["click"]);
var Kf = /* @__PURE__ */ L('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Uf = /* @__PURE__ */ L('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Wf = /* @__PURE__ */ L('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Gf = /* @__PURE__ */ L("<div><!></div>"), Vf = /* @__PURE__ */ L('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Xf = /* @__PURE__ */ L('<div class="row svelte-1bn1j5r"><!> <!></div>'), Zf = /* @__PURE__ */ L('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Jf = /* @__PURE__ */ L('<p class="empty svelte-1bn1j5r"> </p>'), Qf = /* @__PURE__ */ L('<p class="error svelte-1bn1j5r" role="alert"> </p>'), $f = /* @__PURE__ */ L('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), kl = /* @__PURE__ */ L("<li> </li>"), eh = /* @__PURE__ */ L('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), th = /* @__PURE__ */ L("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), nh = /* @__PURE__ */ L('<kbd class="svelte-1bn1j5r"> </kbd>'), rh = /* @__PURE__ */ L('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ah = /* @__PURE__ */ L('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), sh = /* @__PURE__ */ L('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function oh(e, t) {
  kt(t, !0);
  let r = ce(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Mt({})), l = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), f = !1, v = /* @__PURE__ */ J(!1), m = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ J([]), g = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), R = /* @__PURE__ */ J(800), P = /* @__PURE__ */ J(56);
  const T = /* @__PURE__ */ D(() => sc(n(s))), A = /* @__PURE__ */ D(() => new Set([...n(T).values()].filter((I) => I.length > 1).map((I) => Js(I).s))), z = /* @__PURE__ */ D(() => _f(n(u), n(x))), N = /* @__PURE__ */ D(() => n(z).rows.filter((I) => I.top + I.height > n(S) - a && I.top < n(S) + n(R) + a)), j = /* @__PURE__ */ D(() => {
    const I = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const K of n(s))
      n(o)[K.s] ? (I.keeping += 1, I.bytes += K.bytes, K.k === "video" && (I.videos += 1)) : K.old || (I.discarding += 1);
    return I;
  }), C = /* @__PURE__ */ D(() => ko(n(j).keeping - n(j).videos, n(j).videos)), W = /* @__PURE__ */ D(() => Object.keys(gs).map((I) => [
    I,
    n(s).reduce((K, fe) => K + (gs[I].has(fe, n(T), n(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      y(s, xf((await Dn.shots()).shots)), y(o, Object.fromEntries(n(s).map((I) => [I.s, I.keep])), !0), n(l) ? y(u, xl(n(i), n(s), n(o))) : await ie(Z.view ?? n(i)), y(l, !0);
    } catch (I) {
      y(c, I.message, !0);
    }
  }
  const Q = "photos.import.places";
  let Z = {};
  const Me = () => {
    n(l) && (Z = {
      ...Z,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(Q, JSON.stringify(Z)));
  };
  Tn(() => {
    const I = JSON.parse(sessionStorage.getItem(Q) ?? "{}");
    I.of === t.batch.created_at && (Z = I), q();
  });
  async function ie(I) {
    Me();
    const K = I === n(i) && n(l) ? 0 : Z[I] ?? 0;
    y(i, I, !0), y(u, xl(I, n(s), n(o), n(T))), y(d, 0), y(p, f = !1, !0), await Dr(), scrollTo(0, K);
  }
  let me = Promise.resolve();
  function se(I) {
    for (const [K, fe] of I) n(o)[K] = fe;
    me = me.then(async () => {
      try {
        for (const K of [!0, !1]) {
          const fe = I.filter((xe) => xe[1] === K).map((xe) => xe[0]);
          fe.length && await Dn.choose(K ? "keep" : "discard", fe);
        }
        y(c, "");
      } catch (K) {
        await q(), y(c, `That was not saved. ${K.message}`);
      }
    });
  }
  function Ae(I) {
    const K = I.filter(([fe, xe]) => n(o)[fe.s] !== xe).map(([fe, xe]) => [fe.s, xe]);
    return K.length ? (y(w, [
      ...n(w),
      K.map(([fe, xe]) => [fe, !xe])
    ]), se(K), !0) : !1;
  }
  function oe() {
    const I = n(w).at(-1);
    if (!I) return;
    y(w, n(w).slice(0, -1)), se(I);
    const K = n(u).findIndex((fe) => fe.s === I[0][0]);
    K >= 0 && Ce(K);
  }
  const re = (I, K) => Ae(n(T).get(I).map((fe) => [fe, K]));
  function we(I) {
    const K = Js(n(T).get(I));
    Ae(n(T).get(I).map((fe) => [fe, fe === K])), n(v) && n(u).includes(K) && Ce(n(u).indexOf(K));
  }
  function G(I) {
    y(d, I, !0), f = y(v, !0);
  }
  function ve(I) {
    const K = [
      { label: "Open", run: () => G(n(u).indexOf(I)) },
      {
        label: n(o)[I.s] ? "Discard" : "Keep",
        run: () => Ae([[I, !n(o)[I.s]]])
      }
    ];
    return n(T).get(I.g).length < 2 ? K : [
      ...K,
      {
        label: "Keep only the best alike",
        run: () => we(I.g)
      },
      { label: "Keep all alike", run: () => re(I.g, !0) },
      { label: "Discard all alike", run: () => re(I.g, !1) }
    ];
  }
  async function Ce(I) {
    y(d, Math.min(Math.max(I, 0), n(u).length - 1), !0), y(p, f = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const K = ae(n(d));
    if (!K) return;
    const fe = n(P) + 30;
    K.top < scrollY ? scrollTo({ top: K.top - 12 }) : K.top + K.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: K.top + K.height + fe - innerHeight + 90 });
  }
  const ae = (I) => n(z).rows.find((K) => K.tiles?.some((fe) => fe.index === I));
  function Se() {
    const I = ae(n(d)), K = I && I.top + n(P) + 30 - scrollY;
    return f && I && K + I.height > n(P) && K < innerHeight;
  }
  function je(I) {
    if (!I.movementX && !I.movementY) return;
    const K = I.target.closest("[data-shot]");
    K && (y(d, Number(K.dataset.at), !0), f = !0, y(p, !1));
  }
  function Ve(I) {
    if (n(m) || n(g) || !n(u).length || I.altKey || I.metaKey) return;
    const K = I.key.length === 1 ? I.key.toLowerCase() : I.key, fe = n(u)[n(d)];
    if (I.ctrlKey) {
      if (K !== "z") return;
      oe();
    } else if (K === "Escape") y(v, !1);
    else if (K === "?") y(m, "keys");
    else if (K === "u") oe();
    else {
      if ((K === "Enter" || K === " ") && I.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (_e.has(K)) {
        if (!n(v) && !Se()) Ce(X());
        else if (n(v) && (K === "ArrowUp" || K === "ArrowDown"))
          Ce(yf(n(u), n(d), K === "ArrowDown" ? 1 : -1));
        else if (K.startsWith("Arrow")) Ce(wf(n(z).rows, n(d), K));
        else if (K === "Enter" || K === " ")
          y(v, !n(v)), y(p, !0);
        else if (K === "a") re(fe.g, !0);
        else if (K === "b") we(fe.g);
        else if (K === "k") Ae([[fe, !0]]);
        else if ((K === "x" || K === "Delete") && I.shiftKey) re(fe.g, !1);
        else if (K === "x" || K === "Delete") {
          const xe = n(o)[fe.s];
          Ae([[fe, !xe]]), xe && n(v) && Ce(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !I.ctrlKey && K.length === 1 && y(p, f, !0), I.preventDefault();
  }
  const _e = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function Te(I) {
    const K = I.filter((fe) => n(u)[fe].k === "video").length;
    return ko(I.length - K, K);
  }
  function X() {
    return n(z).rows.find((K) => K.tiles?.some((fe) => fe.index !== void 0) && K.top >= scrollY)?.tiles.find((K) => K.index !== void 0).index ?? 0;
  }
  function Le(I) {
    const K = n(T).get(I.g), fe = K.filter((nt) => n(o)[nt.s]), xe = I.size < K.length ? `${I.size} of ${K.length} alike` : `${K.length} alike`;
    return {
      several: K.length > 1,
      says: K.length > 1 ? xe : "Like one you have",
      twin: K.length > 1 && K.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: fe.length < K.length ? `keeping ${fe.length ? ft(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === Js(K),
      all: fe.length === K.length,
      none: !fe.length
    };
  }
  var Ke = sh();
  zt("keydown", dn, Ve), zt("pagehide", dn, Me);
  var tt = et(Ke);
  dc(tt, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(I) {
      y(P, I, !0);
    },
    children: (I, K) => {
      var fe = $n(), xe = et(fe);
      gt(xe, 17, () => n(W), ([nt, Je]) => nt, (nt, Je) => {
        var Be = /* @__PURE__ */ D(() => $r(n(Je), 2));
        let B = () => n(Be)[0], ue = () => n(Be)[1];
        var U = $n(), de = et(U);
        {
          var ye = (be) => {
            var ke = Kf();
            let Ne;
            var st = h(ke), ot = b(st), $e = h(ot);
            Y(
              (Xe) => {
                Ne = Fe(ke, 1, "menu", null, Ne, { on: n(i) === B() }), he(ke, "aria-pressed", n(i) === B()), F(st, `${gs[B()].label ?? ""} `), F($e, Xe);
              },
              [() => ft(ue())]
            ), ee("click", ke, () => ie(B())), k(be, ke);
          };
          $(de, (be) => {
            (ue() || B() === "all" || B() === n(i)) && be(ye);
          });
        }
        k(nt, U);
      }), k(I, fe);
    },
    $$slots: { default: !0 }
  });
  var Ge = b(tt, 2);
  let Ie;
  var qe = h(Ge);
  let ge;
  gt(qe, 21, () => n(N), (I) => I.top, (I, K) => {
    var fe = $n(), xe = et(fe);
    {
      var nt = (Be) => {
        var B = Xf();
        let ue;
        var U = h(B);
        gt(U, 17, () => n(K).panels, (ye) => ye.x, (ye, be) => {
          var ke = Gf();
          let Ne, st;
          var ot = h(ke);
          {
            var $e = (Xe) => {
              const He = /* @__PURE__ */ D(() => Le(n(be)));
              var it = Wf(), mt = et(it), le = h(mt), Et = h(le), It = b(le, 2);
              {
                var Gt = (jt) => {
                  var Vt = rn();
                  Y((ne) => F(Vt, ne), [
                    () => [n(He).twin, n(He).keeping].filter(Boolean).join(", ")
                  ]), k(jt, Vt);
                };
                $(It, (jt) => {
                  n(be).w > 480 && jt(Gt);
                });
              }
              var en = b(mt, 2);
              {
                var Nt = (jt) => {
                  var Vt = Uf(), ne = et(Vt), ze = b(ne, 2), De = b(ze, 2);
                  Y(() => {
                    ne.disabled = n(He).best, ze.disabled = n(He).all, De.disabled = n(He).none;
                  }), ee("click", ne, () => we(n(be).g)), ee("click", ze, () => re(n(be).g, !0)), ee("click", De, () => re(n(be).g, !1)), k(jt, Vt);
                };
                $(en, (jt) => {
                  n(He).several && jt(Nt);
                });
              }
              Y(() => F(Et, n(He).says)), k(Xe, it);
            };
            $(ot, (Xe) => {
              n(be).label && Xe($e);
            });
          }
          Y(() => {
            Ne = Fe(ke, 1, "panel svelte-1bn1j5r", null, Ne, { first: n(be).label, last: n(be).last }), st = Rt(ke, "", st, {
              left: `${n(be).x ?? ""}px`,
              width: `${n(be).w ?? ""}px`,
              height: `${n(be).h ?? ""}px`
            });
          }), k(ye, ke);
        });
        var de = b(U, 2);
        gt(de, 17, () => n(K).tiles, (ye) => ye.twin ? `twin ${ye.x}` : n(u)[ye.index].s, (ye, be) => {
          var ke = $n(), Ne = et(ke);
          {
            var st = ($e) => {
              var Xe = Vf();
              let He;
              var it = h(Xe);
              Y(() => {
                He = Rt(Xe, "", He, {
                  left: `${n(be).x ?? ""}px`,
                  top: `${n(be).y ?? ""}px`,
                  width: `${n(be).w ?? ""}px`,
                  height: `${n(be).h ?? ""}px`
                }), he(it, "src", `/t/${n(be).twin.s ?? ""}.webp`);
              }), k($e, Xe);
            }, ot = ($e) => {
              const Xe = /* @__PURE__ */ D(() => n(u)[n(be).index]);
              {
                let He = /* @__PURE__ */ D(() => n(A).has(n(Xe).s)), it = /* @__PURE__ */ D(() => n(p) && n(d) === n(be).index);
                Tf($e, {
                  get shot() {
                    return n(Xe);
                  },
                  get box() {
                    return n(be);
                  },
                  get kept() {
                    return n(o)[n(Xe).s];
                  },
                  get best() {
                    return n(He);
                  },
                  get focused() {
                    return n(it);
                  },
                  onopen: () => G(n(be).index),
                  onflip: () => Ae([[n(Xe), !n(o)[n(Xe).s]]]),
                  onmenu: (mt) => {
                    mt.preventDefault(), y(d, n(be).index, !0), y(g, { x: mt.clientX, y: mt.clientY, shot: n(Xe) });
                  }
                });
              }
            };
            $(Ne, ($e) => {
              n(be).twin ? $e(st) : $e(ot, -1);
            });
          }
          k(ye, ke);
        }), Y(() => ue = Rt(B, "", ue, {
          top: `${n(K).top ?? ""}px`,
          height: `${n(K).height ?? ""}px`
        })), k(Be, B);
      }, Je = (Be) => {
        var B = Zf();
        let ue;
        var U = h(B), de = b(U), ye = h(de);
        Y(
          (be, ke) => {
            ue = Rt(B, "", ue, { top: `${n(K).top ?? ""}px` }), F(U, `${be ?? ""} `), F(ye, ke);
          },
          [
            () => yo(n(K).day),
            () => Te(n(K).indices)
          ]
        ), k(Be, B);
      };
      $(xe, (Be) => {
        n(K).tiles ? Be(nt) : Be(Je, -1);
      });
    }
    k(I, fe);
  });
  var Re = b(qe, 2);
  {
    var Oe = (I) => {
      var K = Jf(), fe = h(K);
      Y(() => F(fe, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(I, K);
    };
    $(Re, (I) => {
      n(l) && !n(u).length && I(Oe);
    });
  }
  var Ue = b(Ge, 2);
  {
    var We = (I) => {
      var K = $f(), fe = h(K);
      {
        var xe = ($e) => {
          var Xe = Qf(), He = h(Xe);
          Y(() => F(He, n(c) || r())), k($e, Xe);
        };
        $(fe, ($e) => {
          (n(c) || r()) && $e(xe);
        });
      }
      var nt = b(fe, 2), Je = h(nt);
      let Be;
      var B = b(h(Je)), ue = h(B), U = b(B, 4);
      let de;
      var ye = h(U), be = b(Je, 2), ke = b(be, 2), Ne = b(ke, 2), st = b(Ne, 2), ot = h(st);
      an(nt, ($e) => on?.($e)), Y(
        ($e, Xe, He) => {
          Be = Rt(Je, "", Be, $e), F(ue, Xe), de = Fe(U, 1, "svelte-1bn1j5r", null, de, { some: n(j).discarding }), F(ye, He), Ne.disabled = !n(w).length, st.disabled = !n(l), F(ot, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(n(s).length).length ?? ""}ch` }),
          () => ft(n(j).keeping),
          () => ft(n(j).discarding)
        ]
      ), ee("click", be, () => y(m, "cancel")), ee("click", ke, () => y(m, "keys")), ee("click", Ne, oe), ee("click", st, () => y(m, "add")), k(I, K);
    };
    $(Ue, (I) => {
      (n(l) || n(c)) && I(We);
    });
  }
  var Ye = b(Ue, 2);
  {
    var ct = (I) => {
      {
        let K = /* @__PURE__ */ D(() => ve(n(g).shot));
        tc(I, {
          get x() {
            return n(g).x;
          },
          get y() {
            return n(g).y;
          },
          get items() {
            return n(K);
          },
          onclose: () => y(g, null)
        });
      }
    };
    $(Ye, (I) => {
      n(g) && I(ct);
    });
  }
  var _t = b(Ye, 2);
  {
    var at = (I) => {
      const K = /* @__PURE__ */ D(() => n(T).get(n(u)[n(d)].g));
      {
        let fe = /* @__PURE__ */ D(() => n(A).has(n(u)[n(d)].s));
        Yf(I, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(fe);
          },
          get group() {
            return n(K);
          },
          ongo: (xe) => Ce(n(d) + xe),
          onflip: () => Ae([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => we(n(u)[n(d)].g),
          onclose: () => y(v, !1)
        });
      }
    };
    $(_t, (I) => {
      n(v) && n(u)[n(d)] && I(at);
    });
  }
  var pt = b(_t, 2);
  {
    var Tt = (I) => {
      {
        let K = /* @__PURE__ */ D(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ D(() => n(C) ? `Add ${n(C)}` : "Finish");
        Zs(I, {
          get title() {
            return n(K);
          },
          get yes() {
            return n(fe);
          },
          onno: () => y(m, ""),
          onyes: async () => {
            y(m, ""), await me, t.onadd();
          },
          children: (xe, nt) => {
            var Je = eh(), Be = h(Je);
            {
              var B = (ke) => {
                var Ne = kl(), st = h(Ne);
                Y((ot) => F(st, `${ot ?? ""} will be copied into the library.`), [() => Pn(n(j).bytes)]), k(ke, Ne);
              };
              $(Be, (ke) => {
                n(C) && ke(B);
              });
            }
            var ue = b(Be, 2);
            {
              var U = (ke) => {
                var Ne = kl(), st = h(Ne);
                Y((ot) => F(st, `The ${ot ?? ""} discarded will be remembered as turned down.`), [() => ft(n(j).discarding)]), k(ke, Ne);
              };
              $(ue, (ke) => {
                n(j).discarding && ke(U);
              });
            }
            var de = b(ue, 2), ye = b(h(de)), be = h(ye);
            Y(
              (ke) => {
                he(ye, "title", t.batch.source), F(be, ke);
              },
              [() => js(t.batch.source)]
            ), k(xe, Je);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (I) => {
      Zs(I, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (K, fe) => {
          var xe = th();
          k(K, xe);
        },
        $$slots: { default: !0 }
      });
    }, lt = (I) => {
      Zs(I, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(m, ""),
        onyes: () => y(m, ""),
        children: (K, fe) => {
          var xe = ah(), nt = et(xe);
          gt(
            nt,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([Je, Be]) => Je,
            (Je, Be) => {
              var B = /* @__PURE__ */ D(() => $r(Be, 2));
              let ue = () => n(B)[0], U = () => n(B)[1];
              var de = rh(), ye = et(de);
              gt(ye, 20, () => ue().split(" "), (Ne) => Ne, (Ne, st) => {
                var ot = nh(), $e = h(ot);
                Y(() => F($e, st)), k(Ne, ot);
              });
              var be = b(ye, 2), ke = h(be);
              Y(() => F(ke, U())), k(Je, de);
            }
          ), k(K, xe);
        },
        $$slots: { default: !0 }
      });
    };
    $(pt, (I) => {
      n(m) === "add" ? I(Tt) : n(m) === "cancel" ? I(Ct, 1) : n(m) === "keys" && I(lt, 2);
    });
  }
  Y(() => {
    Ie = Rt(Ge, "", Ie, { "padding-top": `${n(P) + 30}px` }), ge = Rt(qe, "", ge, { height: `${n(z).height ?? ""}px` });
  }), yd("y", () => n(S), (I) => y(S, I, !0)), Xi("innerHeight", (I) => y(R, I, !0)), ee("pointermove", qe, je), Br(qe, "clientWidth", (I) => y(x, I)), k(e, Ke), St();
}
Pt(["click", "pointermove"]);
var lh = /* @__PURE__ */ L('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), ih = /* @__PURE__ */ L('<div class="drive none svelte-n43wxv"> </div>'), ch = /* @__PURE__ */ L('<p class="error svelte-n43wxv" role="alert"> </p>'), uh = /* @__PURE__ */ L(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function dh(e, t) {
  kt(t, !0);
  let r = ce(t, "error", 3, ""), a = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(void 0);
  async function u() {
    y(s, (await Dn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Tn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    y(o, !0), y(c, "");
    try {
      const f = (await Dn.pick()).path;
      f && (y(a, f, !0), await Dr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      y(c, f.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function p(f) {
    y(l, f, !0), y(c, ""), await t.onscan(f), y(l, "");
  }
  Wo(e, {
    title: "Where are the new photos?",
    children: (f, v) => {
      var m = uh(), w = b(et(m), 2);
      gt(
        w,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, W) => {
          var q = lh(), Q = b(h(q), 2), Z = h(Q), Me = h(Z), ie = b(Z, 2), me = h(ie), se = b(Q, 2), Ae = h(se);
          Y(
            (oe, re) => {
              q.disabled = !!n(l), he(q, "title", n(W).path), F(Me, n(W).label || "Card"), F(me, `${oe ?? ""} · ${re ?? ""} on it`), F(Ae, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => js(n(W).path, 40),
              () => Pn(n(W).used)
            ]
          ), ee("click", q, () => p(n(W).path)), k(C, q);
        },
        (C) => {
          var W = ih(), q = h(W);
          Y(() => F(q, n(s) ? "Put a card in and it will show up here." : "")), k(C, W);
        }
      );
      var g = b(w, 2), x = b(h(g), 2), S = h(x);
      _i(S);
      var R = b(S, 2), P = h(R), T = b(R, 2);
      let A;
      var z = h(T);
      Mn(T, (C) => y(i, C), () => n(i));
      var N = b(g, 2);
      {
        var j = (C) => {
          var W = ch(), q = h(W);
          Y(() => F(q, n(c) || r())), k(C, W);
        };
        $(N, (C) => {
          (n(c) || r()) && C(j);
        });
      }
      Y(
        (C, W) => {
          he(S, "title", n(a)), R.disabled = n(o), F(P, n(o) ? "Choosing…" : "Choose…"), A = Fe(T, 1, "menu", null, A, C), T.disabled = W, F(z, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), zt("submit", g, (C) => {
        C.preventDefault(), p(n(a));
      }), Vi(S, () => n(a), (C) => y(a, C)), ee("click", R, d), k(f, m);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
var fh = /* @__PURE__ */ L('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), hh = /* @__PURE__ */ Cn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), vh = /* @__PURE__ */ L('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), ph = /* @__PURE__ */ L('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), gh = /* @__PURE__ */ L('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), mh = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), bh = /* @__PURE__ */ L('<button class="menu">Cancel import</button>'), _h = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), wh = /* @__PURE__ */ L('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), yh = /* @__PURE__ */ L('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function xh(e, t) {
  kt(t, !0);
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
  ], s = /* @__PURE__ */ D(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ D(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ D(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ D(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ D(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(i) ? Pn(m) : ft(m), d = /* @__PURE__ */ D(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), p = /* @__PURE__ */ D(() => n(d) > 0.05 ? jd(n(l).left) : ""), f = /* @__PURE__ */ D(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), v = /* @__PURE__ */ D(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ D(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Wo(e, {
      get title() {
        return n(m);
      },
      children: (w, g) => {
        var x = yh(), S = et(x), R = h(S), P = b(S, 2);
        {
          var T = (A) => {
            var z = wh(), N = et(z);
            bo(N, () => n(c), (oe) => {
              var re = fh();
              let we;
              var G = h(re);
              let ve;
              Y(
                (Ce) => {
                  we = Fe(re, 1, "track svelte-1p70u5a", null, we, { unknown: t.running && !n(d) }), he(re, "aria-label", r[n(o)[n(c)]]), he(re, "aria-valuenow", Ce), ve = Rt(G, "", ve, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(oe, re);
            });
            var j = b(N, 2), C = h(j), W = h(C), q = b(C, 2), Q = h(q), Z = b(j, 2);
            gt(Z, 22, () => n(o), (oe) => oe, (oe, re, we) => {
              var G = vh();
              let ve;
              var Ce = h(G), ae = h(Ce);
              {
                var Se = (Ve) => {
                  var _e = hh();
                  k(Ve, _e);
                };
                $(ae, (Ve) => {
                  n(we) < n(c) && Ve(Se);
                });
              }
              var je = b(Ce);
              Y(() => {
                he(G, "aria-current", n(we) === n(c) ? "step" : void 0), ve = Fe(G, 1, "svelte-1p70u5a", null, ve, {
                  done: n(we) < n(c),
                  now: n(we) === n(c),
                  still: !t.running
                }), F(je, ` ${r[re] ?? ""}`);
              }), k(oe, G);
            });
            var Me = b(Z, 2);
            {
              var ie = (oe) => {
                var re = gh(), we = h(re), G = h(we), ve = h(G), Ce = b(G), ae = h(Ce), Se = b(we, 2);
                gt(Se, 17, () => n(f), ([je, Ve]) => je, (je, Ve) => {
                  var _e = /* @__PURE__ */ D(() => $r(n(Ve), 2));
                  let Te = () => n(_e)[0], X = () => n(_e)[1];
                  var Le = ph(), Ke = h(Le), tt = h(Ke), Ge = b(Ke), Ie = h(Ge);
                  Y(
                    (qe) => {
                      Fe(Le, 1, qo(Te()), "svelte-1p70u5a"), F(tt, qe), F(Ie, X());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), k(je, Le);
                }), Y(
                  (je, Ve) => {
                    F(ve, je), F(ae, `found${Ve ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Pn(t.batch.bytes)}` : ""
                  ]
                ), k(oe, re);
              };
              $(Me, (oe) => {
                n(s) || oe(ie);
              });
            }
            var me = b(Me, 2);
            {
              var se = (oe) => {
                var re = mh(), we = b(h(re), 2);
                ee("click", we, function(...G) {
                  t.onstop?.apply(this, G);
                }), k(oe, re);
              }, Ae = (oe) => {
                var re = _h(), we = h(re);
                let G;
                var ve = h(we), Ce = b(we, 2);
                {
                  var ae = (je) => {
                    var Ve = bh();
                    ee("click", Ve, function(..._e) {
                      t.oncancel?.apply(this, _e);
                    }), k(je, Ve);
                  };
                  $(Ce, (je) => {
                    n(s) || je(ae);
                  });
                }
                var Se = b(Ce, 2);
                Y(
                  (je) => {
                    G = Fe(we, 1, "svelte-1p70u5a", null, G, je), F(ve, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), ee("click", Se, function(...je) {
                  t.oncontinue?.apply(this, je);
                }), k(oe, re);
              };
              $(me, (oe) => {
                t.running ? oe(se) : oe(Ae, -1);
              });
            }
            Y(
              (oe) => {
                F(W, `${oe ?? ""} `), F(Q, t.running ? n(p) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(A, z);
          };
          $(P, (A) => {
            t.running !== "drop" && A(T);
          });
        }
        Y(
          (A) => {
            he(S, "title", t.batch?.source), F(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? js(t.batch.source, 72) : ""
          ]
        ), k(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Pt(["click"]);
var kh = /* @__PURE__ */ L('<p class="quiet svelte-1aecffl"> </p>'), Sh = /* @__PURE__ */ L("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Eh = /* @__PURE__ */ L('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Mh(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Mt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ D(() => n(r)?.batch ?? null), c = /* @__PURE__ */ D(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      y(r, await Dn.status(), !0), y(a, "");
    } catch (w) {
      y(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await i();
    } catch (g) {
      await i(), y(a, g.message, !0);
    }
  }
  At(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], g = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = w ? `${w}…` : g ?? "Add photos";
  }), Tn(() => {
    let w = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), w = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = $n(), f = et(p);
  {
    var v = (w) => {
      {
        let g = /* @__PURE__ */ D(() => n(r).error || n(a));
        oh(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Dn.add),
          oncancel: () => u(Dn.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, m = (w) => {
      var g = Eh(), x = et(g);
      dc(x, {});
      var S = b(x, 2), R = h(S);
      {
        var P = (j) => {
          var C = kh(), W = h(C);
          Y(() => F(W, n(a) || "Loading…")), k(j, C);
        }, T = (j) => {
          var C = Sh();
          k(j, C);
        }, A = (j) => {
          {
            let C = /* @__PURE__ */ D(() => n(a) || n(r).error);
            dh(j, {
              onscan: (W) => u(() => Dn.scan(W)),
              get error() {
                return n(C);
              }
            });
          }
        }, z = (j) => {
          df(j, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, N = (j) => {
          {
            let C = /* @__PURE__ */ D(() => n(c) === "start" ? null : n(l)), W = /* @__PURE__ */ D(() => n(a) || n(r).error);
            xh(j, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(W);
              },
              onstop: () => u(Dn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? Dn.add() : Dn.scan()),
              oncancel: () => u(Dn.drop)
            });
          }
        };
        $(R, (j) => {
          n(r) === null ? j(P) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? j(A, 2) : n(c) === "done" && !n(r).running ? j(z, 3) : j(N, -1) : j(T, 1);
        });
      }
      k(w, g);
    };
    $(f, (w) => {
      n(c) === "review" && !n(r).running ? w(v) : w(m, -1);
    });
  }
  k(e, p), St();
}
const Ta = "G:\\photos", Sl = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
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
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Ta}\\${t}\\${e.key}` : `${Ta}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function fc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ta.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Go(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Th(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const El = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ts(e) {
  const { column: t, op: r, value: a } = e;
  if (t in El)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${El[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Ah(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function hc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Ah(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const us = (e, t = Bt, r = Bt, a = Bt, s = Bt) => {
  var o = Rh(), l = h(o), c = h(l), i = b(l, 2), u = h(i), d = h(u), p = b(u, 2), f = h(p);
  Y(
    (v, m) => {
      Fe(l, 1, qo(t()), "svelte-1vgp6n7"), F(c, r()), F(d, v), F(f, m);
    },
    [
      () => a() === void 0 ? "…" : ft(a()),
      () => a() === void 0 ? "" : Pn(s())
    ]
  ), k(e, o);
};
var Rh = /* @__PURE__ */ L('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Ph = /* @__PURE__ */ L('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Ch(e, t) {
  kt(t, !0);
  let r = ce(t, "counts", 3, null), a = ce(t, "files", 3, null), s = ce(t, "filesAt", 3, null), o = ce(t, "stale", 3, !1), l = ce(t, "busy", 3, !1);
  const c = /* @__PURE__ */ D(() => a() === "loading");
  var i = Ph(), u = h(i);
  let d;
  var p = b(h(u), 2), f = h(p);
  us(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = b(f, 2);
  us(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = b(u, 2), w = b(h(m), 2), g = h(w);
  let x;
  var S = h(g);
  us(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = b(S, 2);
  us(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = b(g, 2), T = h(P), A = b(w, 2);
  let z;
  var N = h(A);
  {
    var j = (Q) => {
      var Z = rn("This can take half a minute.");
      k(Q, Z);
    }, C = (Q) => {
      var Z = rn("Rules changed since this count. Recounting can take half a minute.");
      k(Q, Z);
    }, W = (Q) => {
      var Z = rn();
      Y(() => F(Z, `Saved rules only, counted at ${s() ?? ""}.`)), k(Q, Z);
    }, q = (Q) => {
      var Z = rn("Not counted yet.");
      k(Q, Z);
    };
    $(N, (Q) => {
      n(c) ? Q(j) : o() ? Q(C, 1) : a() ? Q(W, 2) : Q(q, -1);
    });
  }
  Y(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Fe(g, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), P.disabled = n(c), F(T, n(c) ? "Counting…" : "Recount"), z = Fe(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), ee("click", P, function(...Q) {
    t.onfiles?.apply(this, Q);
  }), k(e, i), St();
}
Pt(["click"]);
let Ml = "";
var Lh = /* @__PURE__ */ L('<span class="badge"> </span>'), Oh = /* @__PURE__ */ L('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), zh = /* @__PURE__ */ L('<button class="link">Clear</button>'), Nh = /* @__PURE__ */ L('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Ih = /* @__PURE__ */ L('<span class="n"> </span>'), jh = /* @__PURE__ */ L('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Dh = /* @__PURE__ */ L('<p class="quiet svelte-19tg5h7"> </p>'), Fh = /* @__PURE__ */ L('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Bh = /* @__PURE__ */ L('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function qh(e, t) {
  kt(t, !0);
  let r = ce(t, "dimensions", 19, () => []), a = ce(t, "filters", 19, () => ({})), s = ce(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, c = (T) => {
    const [A, z] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return A !== void 0 && z !== void 0 && A !== z;
  };
  let i = /* @__PURE__ */ J(Mt(Ml)), u = /* @__PURE__ */ J("");
  const d = (T) => a()[T] ?? [], p = /* @__PURE__ */ D(() => r().find((T) => T.name === n(i)) ?? r().find((T) => d(T.name).length > 0) ?? r().find((T) => T.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ D(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ D(() => (n(p)?.options ?? []).filter((T) => n(f).every((A) => T.label.toLowerCase().includes(A))));
  function m(T) {
    y(i, Ml = T, !0), y(u, "");
  }
  function w(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), y(u, ""));
  }
  function g(T) {
    const A = d(n(p).name);
    s()(n(p).name, A.includes(T) ? A.filter((z) => z !== T) : [...A, T]);
  }
  var x = Bh(), S = h(x);
  gt(S, 23, r, (T) => T.name, (T, A, z, N) => {
    const j = /* @__PURE__ */ D(() => d(n(A).name).length);
    var C = Oh();
    let W;
    var q = h(C), Q = h(q), Z = b(q, 2);
    {
      var Me = (ie) => {
        var me = Lh(), se = h(me);
        Y(() => F(se, n(j))), k(ie, me);
      };
      $(Z, (ie) => {
        n(j) && ie(Me);
      });
    }
    Y(
      (ie) => {
        W = Fe(C, 1, "item kind svelte-19tg5h7", null, W, ie), he(C, "aria-selected", n(A) === n(p)), he(C, "data-current", n(A) === n(p)), F(Q, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(p),
          starts: c(n(z))
        })
      ]
    ), ee("click", C, () => m(n(A).name)), k(T, C);
  });
  var R = b(S, 2);
  {
    var P = (T) => {
      var A = Fh(), z = h(A), N = h(z), j = h(N), C = b(N, 2);
      {
        var W = (ie) => {
          var me = zh();
          ee("click", me, () => s()(n(p).name, [])), k(ie, me);
        }, q = /* @__PURE__ */ D(() => d(n(p).name).length);
        $(C, (ie) => {
          n(q) && ie(W);
        });
      }
      var Q = b(z, 2);
      {
        var Z = (ie) => {
          var me = Nh();
          Y(() => he(me, "aria-label", `Search ${n(p).title ?? ""}`)), ee("keydown", me, w), Vi(me, () => n(u), (se) => y(u, se)), k(ie, me);
        };
        $(Q, (ie) => {
          n(p).options.length > o && ie(Z);
        });
      }
      var Me = b(Q, 2);
      gt(
        Me,
        21,
        () => n(v),
        (ie) => ie.value,
        (ie, me) => {
          const se = /* @__PURE__ */ D(() => d(n(p).name).includes(n(me).value));
          var Ae = jh();
          let oe;
          var re = b(h(Ae), 2), we = h(re), G = b(re, 2);
          {
            var ve = (Ce) => {
              var ae = Ih(), Se = h(ae);
              Y((je) => F(Se, je), [() => ft(n(me).count)]), k(Ce, ae);
            };
            $(G, (Ce) => {
              n(me).count !== null && Ce(ve);
            });
          }
          Y(() => {
            oe = Fe(Ae, 1, "item", null, oe, { on: n(se) }), he(Ae, "aria-checked", n(se)), he(Ae, "title", n(me).label), F(we, n(me).label);
          }), ee("click", Ae, () => g(n(me).value)), k(ie, Ae);
        },
        (ie) => {
          var me = Dh(), se = h(me);
          Y((Ae) => F(se, Ae), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(ie, me);
        }
      ), Y(() => {
        he(A, "aria-label", n(p).title), F(j, n(p).title);
      }), k(T, A);
    };
    $(R, (T) => {
      n(p) && T(P);
    });
  }
  k(e, x), St();
}
Pt(["click", "keydown"]);
var Hh = /* @__PURE__ */ L('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ds(e, t) {
  kt(t, !0);
  let r = ce(t, "left", 3, 0), a = /* @__PURE__ */ J(null);
  Tn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Hh();
  let o;
  var l = h(s);
  Ns(l, () => t.children), Mn(s, (c) => y(a, c), () => n(a)), an(s, (c) => on?.(c)), Y(() => {
    he(s, "aria-label", t.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...c) {
    ec?.apply(this, c);
  }), Fr(1, s, () => Es, () => ({ duration: 180 })), Fr(2, s, () => Es, () => ({ duration: 110 })), k(e, s), St();
}
Pt(["keydown"]);
var Yh = /* @__PURE__ */ L('<button role="radio" data-item=""> </button>'), Kh = /* @__PURE__ */ L('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Uh = /* @__PURE__ */ L('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Wh = /* @__PURE__ */ L("<!> <!>", 1), Gh = /* @__PURE__ */ L('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Vh = /* @__PURE__ */ L('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Xh(e, t) {
  kt(t, !0);
  let r = ce(t, "offered", 3, null), a = ce(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ce(t, "none", 3, !1), o = ce(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ D(() => r()?.levels ?? []), c = /* @__PURE__ */ D(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ J(null);
  function u(R) {
    const P = { ...t.stacking, ...R };
    a().photos > 0 ? y(i, P, !0) : o()(P);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var p = Vh(), f = h(p), v = b(h(f), 2);
  let m;
  var w = b(f, 2);
  {
    var g = (R) => {
      var P = Wh(), T = et(P);
      {
        var A = (j) => {
          var C = Kh(), W = b(h(C), 2);
          gt(W, 21, () => n(l), (q) => q.value, (q, Q) => {
            var Z = Yh();
            let Me;
            var ie = h(Z);
            Y(() => {
              Me = Fe(Z, 1, "segment", null, Me, { on: n(Q).value === n(c) }), he(Z, "aria-checked", n(Q).value === n(c)), F(ie, n(Q).label);
            }), ee("click", Z, () => d(n(Q).value)), k(q, Z);
          }), k(j, C);
        };
        $(T, (j) => {
          n(l).length && j(A);
        });
      }
      var z = b(T, 2);
      {
        var N = (j) => {
          var C = Uh();
          k(j, C);
        };
        $(z, (j) => {
          s() && j(N);
        });
      }
      k(R, P);
    };
    $(w, (R) => {
      t.stacking.on && R(g);
    });
  }
  var x = b(w, 2);
  {
    var S = (R) => {
      var P = Gh(), T = h(P), A = h(T), z = b(T, 2), N = h(z), j = b(N, 2);
      Y(
        (C) => F(A, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(a().photos)]
      ), ee("click", N, () => y(i, null)), ee("click", j, () => {
        const C = n(i);
        y(i, null), o()(C);
      }), k(R, P);
    };
    $(x, (R) => {
      n(i) && R(S);
    });
  }
  Y(() => {
    he(f, "aria-checked", t.stacking.on), m = Fe(v, 1, "switch", null, m, { on: t.stacking.on });
  }), ee("click", f, () => u({ on: !t.stacking.on })), k(e, p), St();
}
Pt(["click"]);
const qt = 4, nr = 220, vc = 340 / nr, As = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Zh = 3;
function Ds(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (As[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function oa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Jh(e, t, r, a, s, o, l = nr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, p = 1 / 0;
    for (; i < e.length && (u += oa(e[i]), d += oa(e[i]) * Ds(o, e[i]), i++, p = (r - qt * (i - c - 1) + d) / u, !(p <= l)); )
      ;
    if (p > l && !a) break;
    s(c, i, Math.round(p > l * vc ? l : p)), c = i;
  }
  return c;
}
const Vo = 28, Ao = 34, Qh = 24, $h = 160 / nr, pc = 300 / nr, ev = (e, t) => Math.min(t * $h, e * 0.3), tv = 4, Tl = 64, Fs = 8;
function er(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Fs && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Al = 2 ** 20;
function nv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(oa(e[i]) * Al) / Al;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Ds(a, e[i]), c.push(er(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const p = qt * (u - i - 1) + (Vo - qt) * (d - 1);
      return (r - p + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function rv(e, t) {
  return e > t * pc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Rl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + rv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function av(e, t, r, a, s, o, l, c = nr) {
  const i = a ? e.length : e.length - Fs, u = (w, g, x) => {
    const S = x > c * pc;
    s(w, g, Math.round(S ? c : x), S);
  }, d = ev(r, c), { day: p, wide: f, fill: v } = nv(e, t, r, o, l);
  let m = t;
  for (; m < i; ) {
    const w = [];
    let g = m, x = !0;
    for (; g < i && g - m < Tl; ) {
      const T = p(g), A = g > 0 && (g > t ? p(g - 1) : er(e, g - 1, l)) === T;
      let z = g + 1;
      for (; z < i && p(z) === T; ) z++;
      if (A || v(g, z, 1) < d) break;
      if (z === i && !a) {
        x = !1;
        break;
      }
      w.push({ from: g, to: z }), g = z;
    }
    if (w.length) {
      if (!x || g === i && !a) return m;
      const T = Rl(w.length, d, c, (A, z) => v(w[A].from, w[z - 1].to, z - A));
      g - m >= Tl && g < i && T.length > 2 && (T.length -= 2);
      for (const A of T) u(w[A.from].from, w[A.to - 1].to, A.height);
      m = w[T[T.length - 1].to - 1].to;
      continue;
    }
    if (!x) return m;
    const S = p(m);
    let R = m + 1;
    for (; R < i && p(R) === S; ) R++;
    for (; f(m, R) * c > r * tv; ) {
      let T = m + 1;
      for (; T < R && v(m, T, 1) > c; ) T++;
      u(m, T, v(m, T, 1)), m = T;
    }
    if (R === i && !a) return m;
    const P = m;
    for (const T of Rl(R - P, d, c, (A, z) => v(P + A, P + z, 1)))
      u(P + T.from, P + T.to, T.height);
    m = R;
  }
  return m;
}
const Rs = 28, gc = 14;
function sv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Fs;
  let u = t;
  for (; u < i; ) {
    let d = u, p = 0, f = r + qt, v = 1 / 0;
    for (; d < i; ) {
      const w = oa(e[d]);
      if (p += w, f += w * Ds(o, e[d]) - qt, (d === 0 || er(e, d, l) !== er(e, d - 1, l)) && (f -= Rs + qt + (d > u ? gc : 0)), d++, v = f / p, v <= c) break;
    }
    if (v > c && !a) break;
    const m = v > c * vc;
    s(u, d, Math.round(m ? c : v), m), u = d;
  }
  return u;
}
function Ro(e, t, r, a, s, o, l = null, c = !1, i = nr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + qt : 0;
  const p = (f, v, m, w = !1) => {
    const g = [];
    for (let S = f; l && S < v; S++) {
      const R = er(t, S, l), P = S > 0 ? er(t, S - 1, l) : void 0;
      R !== P && g.push({ at: S, day: R, month: P === void 0 || R?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const x = g.length && !c ? Ao + (f > 0 ? Qh : 0) : 0;
    e.push({ top: d + x, height: m, from: f, to: v, lead: x, loose: w, days: g, beside: c }), d += x + m + qt;
  };
  return l ? (c ? sv : av)(t, r, a, s, p, o, l, i) : Jh(t, r, a, s, p, o, i);
}
function qr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Rs + qt + (l > e.from ? gc : 0) : l > e.from && (o += Vo - qt));
    const c = Ds(a, t[l]), i = Math.round(oa(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + qt;
  }
  return s;
}
function Qs(e, t, r, a) {
  if (!e.days.length) return [];
  const s = qr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - qt - Rs;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Rs, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Vo / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Ao, height: Ao };
  });
}
function ov(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Po(e, t) {
  return As[e] ? ov(t, As[e].steps.length) : [];
}
function mc(e, t, r, a) {
  const { steps: s, lean: o } = As[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, p = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: p(c), open: p(c + Zh * (u + 1) / t) };
  });
}
function $s(e, t, r, a, s) {
  const o = _n(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of qr(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function _n(e, t, r) {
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
const Aa = [95, 125, 165, nr, 290, 380], Xo = Aa.flatMap((e, t) => t ? [Math.round(Math.sqrt(Aa[t - 1] * e)), e] : [e]);
function Va(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Xo.reduce((r, a) => t(a) < t(r) ? a : r);
}
const Ja = Aa[0], Zo = Aa[Aa.length - 1], bc = "photos.zoom";
function Pl(e, t, r = Aa) {
  return (t > 0 ? r.find((a) => a > e) : r.filter((a) => a < e).at(-1)) ?? null;
}
function lv(e) {
  return 100 * Math.log(e / Ja) / Math.log(Zo / Ja);
}
function iv(e) {
  return Math.round(Ja * (Zo / Ja) ** (e / 100));
}
function cv() {
  const e = Number(localStorage.getItem(bc));
  return e >= Ja && e <= Zo ? e : nr;
}
function uv(e) {
  return localStorage.setItem(bc, String(e)), e;
}
var dv = /* @__PURE__ */ L('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), fv = /* @__PURE__ */ L('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Cl(e, t) {
  kt(t, !0);
  const r = (f, v = Bt, m = Bt, w = Bt, g = Bt, x = Bt, S = Bt, R = Bt, P = Bt) => {
    const T = /* @__PURE__ */ D(() => Pl(n(s), v()));
    var A = dv(), z = h(A), N = h(z);
    Y(() => {
      he(A, "title", w()), he(A, "aria-label", m()), he(A, "aria-disabled", n(T) === null), he(N, "x", g()), he(N, "y", x()), he(N, "width", S()), he(N, "height", R()), he(N, "rx", P());
    }), ee("click", A, () => n(T) !== null && t.onzoom(n(T))), k(f, A);
  }, a = /* @__PURE__ */ D(() => lv(t.size)), s = /* @__PURE__ */ D(() => Va(t.size));
  function o(f) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[f.key];
    if (!v) return;
    f.preventDefault();
    const m = Pl(n(s), v, Xo);
    m !== null && t.onzoom(m);
  }
  var l = fv(), c = h(l);
  r(c, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = b(c, 2);
  let u;
  var d = b(h(i), 6), p = b(i, 2);
  r(p, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), Y(() => {
    u = Rt(i, "", u, { "--at": n(a) / 100 }), he(d, "aria-valuetext", `${n(s) ?? ""} pixels tall`), Vr(d, n(a));
  }), ee("keydown", d, o), ee("input", d, (f) => t.onzoom(iv(f.currentTarget.valueAsNumber))), k(e, l), St();
}
Pt(["click", "keydown", "input"]);
var hv = /* @__PURE__ */ L('<span class="badge"> </span>'), vv = /* @__PURE__ */ L("Filters<!>", 1), pv = /* @__PURE__ */ L('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), gv = /* @__PURE__ */ L('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), mv = /* @__PURE__ */ L('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), bv = /* @__PURE__ */ L('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), _v = /* @__PURE__ */ L('<button class="link svelte-zne36e">Clear all</button>'), wv = /* @__PURE__ */ L("<div><!> <!></div>"), yv = /* @__PURE__ */ L('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), xv = /* @__PURE__ */ L('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), kv = /* @__PURE__ */ L('<button role="radio" data-item=""> </button>'), Sv = /* @__PURE__ */ L('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Ev = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Mv = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Tv = /* @__PURE__ */ L('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Av = /* @__PURE__ */ L('<button class="menu go">Stack these</button>'), Rv = /* @__PURE__ */ L('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Pv = /* @__PURE__ */ L('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Cv = /* @__PURE__ */ L('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Lv = /* @__PURE__ */ L('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Ov(e, t) {
  kt(t, !0);
  const r = (U, de = Bt, ye) => {
    let be = /* @__PURE__ */ Oo(() => zc(ye?.(), !1));
    var ke = pv();
    let Ne;
    var st = h(ke);
    {
      var ot = (He) => {
        var it = rn();
        Y(() => F(it, n(we))), k(He, it);
      }, $e = (He) => {
        var it = vv(), mt = b(et(it));
        {
          var le = (Et) => {
            var It = hv(), Gt = h(It);
            Y(() => F(Gt, n(G))), k(Et, It);
          };
          $(mt, (Et) => {
            n(G) && Et(le);
          });
        }
        k(He, it);
      }, Xe = (He) => {
        var it = rn();
        Y(() => F(it, c().on ? "Stacks" : "Stacks off")), k(He, it);
      };
      $(st, (He) => {
        de() === "sort" ? He(ot) : de() === "filters" ? He($e, 1) : He(Xe, -1);
      });
    }
    Y(() => {
      Ne = Fe(ke, 1, "menu svelte-zne36e", null, Ne, { open: n(Q) === de(), on: n(be) }), he(ke, "aria-expanded", n(Q) === de());
    }), ee("click", ke, (He) => Te(de(), He)), k(U, ke);
  };
  let a = ce(t, "facets", 3, null), s = ce(t, "filters", 19, () => ({})), o = ce(t, "sort", 3, "newest"), l = ce(t, "dates", 3, null), c = ce(t, "stacking", 19, () => ({ on: !1, level: null })), i = ce(t, "total", 3, null), u = ce(t, "tiles", 3, null), d = ce(t, "stacked", 3, null), p = ce(t, "loading", 3, !1), f = ce(t, "day", 3, null), v = ce(t, "selecting", 3, !1), m = ce(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ce(t, "onfilter", 3, () => {
  }), g = ce(t, "onsort", 3, () => {
  }), x = ce(t, "ondates", 3, () => {
  }), S = ce(t, "onstack", 3, () => {
  }), R = ce(t, "onzoom", 3, () => {
  }), P = ce(t, "onclear", 3, () => {
  }), T = ce(t, "onday", 3, () => {
  }), A = ce(t, "onleaveday", 3, () => {
  }), z = ce(t, "onselecting", 3, () => {
  }), N = ce(t, "oncopy", 3, () => {
  }), j = ce(t, "ondeselect", 3, () => {
  }), C = ce(t, "onstackthese", 3, null), W = ce(t, "fixing", 3, !1), q = ce(t, "ontriage", 3, () => {
  }), Q = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Z = /* @__PURE__ */ J(null), Me = /* @__PURE__ */ J(0), ie = /* @__PURE__ */ J(null);
  const me = /* @__PURE__ */ D(() => u() ?? i()), se = /* @__PURE__ */ D(() => c().on ? d() ?? 0 : 0), Ae = ({ options: U }) => U.length > 1 || U.length === 1 && U[0].count < a().total, oe = /* @__PURE__ */ D(() => (a()?.dimensions ?? []).filter((U) => Ae(U) || s()[U.name]?.length)), re = /* @__PURE__ */ D(() => a()?.sorts ?? []), we = /* @__PURE__ */ D(() => n(re).find((U) => U.value === o())?.label ?? o()), G = /* @__PURE__ */ D(() => Object.values(s()).reduce((U, de) => U + de.length, 0)), ve = /* @__PURE__ */ D(() => n(oe).flatMap((U) => (s()[U.name] ?? []).map((de) => ({
    dimension: U.name,
    value: de,
    title: U.title,
    label: U.options.find((ye) => ye.value === de)?.label ?? String(de)
  }))));
  function Ce(U) {
    w()(U.dimension, s()[U.dimension].filter((de) => de !== U.value));
  }
  let ae = /* @__PURE__ */ J(!1);
  const Se = /* @__PURE__ */ D(() => n(Q) === "filters" ? n(ae) : n(ve).length > 0), je = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ve = /* @__PURE__ */ D(() => Math.min(je[n(Q)] ?? 0, n(Me))), _e = /* @__PURE__ */ D(() => Math.max(0, Math.min((n(ie)?.offsetLeft ?? 0) - 13, n(Me) - n(Ve))));
  function Te(U, de) {
    y(ie, de.currentTarget, !0), y(ae, n(ve).length > 0), y(Q, n(Q) === U ? "" : U, !0);
  }
  function X() {
    y(Q, ""), n(ie)?.focus({ preventScroll: !0 });
  }
  function Le(U) {
    U.key === "Escape" && n(Q) && X();
  }
  function Ke(U) {
    n(Q) && !U.target.closest(".popover, [aria-haspopup]") && y(Q, "");
  }
  function tt(U) {
    n(Q) && !U.target.closest(".popover, [aria-haspopup]") && y(Q, "");
  }
  At(() => {
    f()?.day, y(Q, "");
  }), Tn(() => {
    const U = new ResizeObserver(([de]) => {
      const ye = Math.round(de.borderBoxSize?.[0]?.blockSize ?? de.contentRect.height);
      document.documentElement.style.setProperty("--header-h", ye + "px");
    });
    return U.observe(n(Z)), () => {
      U.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ge = Lv();
  zt("keydown", dn, Le), zt("pointerdown", dn, Ke), zt("focusin", dn, tt);
  var Ie = et(Ge), qe = h(Ie), ge = h(qe);
  let Re;
  var Oe = h(ge), Ue = h(Oe), We = h(Ue), Ye = b(Ue, 2), ct = h(Ye), _t = b(Ye, 2);
  {
    var at = (U) => {
      var de = gv(), ye = b(et(de), 2), be = h(ye), ke = b(ye, 2), Ne = h(ke);
      Y(
        (st) => {
          F(be, st), F(Ne, n(se) === 1 ? "stack" : "stacks");
        },
        [() => ft(n(se))]
      ), k(U, de);
    };
    $(_t, (U) => {
      n(se) && U(at);
    });
  }
  an(ge, (U) => on?.(U));
  var pt = b(qe, 2), Tt = h(pt);
  let Ct;
  var lt = h(Tt);
  {
    var I = (U) => {
      var de = mv(), ye = et(de), be = h(ye), ke = b(ye, 2), Ne = h(ke), st = b(Ne, 2), ot = h(st), $e = b(st, 2), Xe = b(ke, 2), He = h(Xe);
      r(He, () => "stacks", () => !c().on);
      var it = b(He, 2);
      Cl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = b(it, 2);
      To(mt, {}), Y(
        (le, Et, It) => {
          he(Ne, "title", le), Ne.disabled = !f().previous, F(ot, Et), he($e, "title", It), $e.disabled = !f().next;
        },
        [
          () => f().previous ? Nr(f().previous) : "No earlier photos",
          () => Nr(f().day),
          () => f().next ? Nr(f().next) : "No later photos"
        ]
      ), ee("click", be, () => A()()), ee("click", Ne, () => T()(f().previous)), ee("click", $e, () => T()(f().next)), k(U, de);
    }, K = (U) => {
      var de = yv(), ye = et(de), be = h(ye);
      r(be, () => "sort");
      var ke = b(be, 2);
      r(ke, () => "filters", () => n(G) > 0);
      var Ne = b(ke, 2);
      r(Ne, () => "stacks", () => !c().on);
      var st = b(Ne, 2);
      let ot;
      var $e = b(st, 2);
      {
        var Xe = (It) => {
          var Gt = wv();
          let en;
          var Nt = h(Gt);
          gt(Nt, 17, () => n(ve), (ne) => ne.dimension + " " + ne.value, (ne, ze) => {
            var De = bv(), vt = h(De), Ht = h(vt);
            Y(() => {
              he(De, "title", `${n(ze).title ?? ""}: ${n(ze).label ?? ""}`), he(De, "aria-label", `Remove ${n(ze).title ?? ""}: ${n(ze).label ?? ""}`), F(Ht, n(ze).label);
            }), ee("click", De, () => Ce(n(ze))), k(ne, De);
          });
          var jt = b(Nt, 2);
          {
            var Vt = (ne) => {
              var ze = _v();
              ee("click", ze, () => P()()), k(ne, ze);
            };
            $(jt, (ne) => {
              n(ve).length > 1 && ne(Vt);
            });
          }
          Y(() => en = Fe(Gt, 1, "chips svelte-zne36e", null, en, { waiting: !n(Se) })), k(It, Gt);
        };
        $($e, (It) => {
          (n(ve).length || n(Se)) && It(Xe);
        });
      }
      var He = b(ye, 2), it = h(He);
      Cl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = b(it, 2);
      To(mt, {});
      var le = b(mt, 2);
      let Et;
      Y(() => {
        ot = Fe(st, 1, "menu svelte-zne36e", null, ot, { on: v() }), he(st, "aria-checked", v()), Et = Fe(le, 1, "menu round svelte-zne36e", null, Et, { open: n(Q) === "more" }), he(le, "aria-expanded", n(Q) === "more");
      }), ee("click", st, () => z()(!v())), ee("click", le, (It) => Te("more", It)), k(U, de);
    };
    $(lt, (U) => {
      f() ? U(I) : U(K, -1);
    });
  }
  an(Tt, (U) => on?.(U));
  var fe = b(Tt, 2);
  {
    var xe = (U) => {
      ds(U, {
        label: "Sort",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ve);
        },
        children: (de, ye) => {
          var be = Ev(), ke = et(be);
          gt(ke, 23, () => n(re), (ot) => ot.value, (ot, $e, Xe) => {
            var He = xv();
            let it;
            var mt = h(He), le = h(mt);
            Y(() => {
              it = Fe(He, 1, "item svelte-zne36e", null, it, {
                pair: n(Xe) > 0 && n(Xe) % 2 === 0,
                on: n($e).value === o()
              }), he(He, "aria-checked", n($e).value === o()), he(He, "data-current", n($e).value === o()), F(le, n($e).label);
            }), ee("click", He, () => {
              g()(n($e).value), X();
            }), k(ot, He);
          });
          var Ne = b(ke, 2);
          {
            var st = (ot) => {
              var $e = Sv(), Xe = b(h($e), 2);
              gt(Xe, 21, () => Ji, (He) => He.value, (He, it) => {
                var mt = kv();
                let le;
                var Et = h(mt);
                Y(() => {
                  le = Fe(mt, 1, "segment", null, le, { on: n(it).value === l() }), he(mt, "aria-checked", n(it).value === l()), F(Et, n(it).label);
                }), ee("click", mt, () => x()(n(it).value)), k(He, mt);
              }), k(ot, $e);
            };
            $(Ne, (ot) => {
              l() !== null && ot(st);
            });
          }
          k(de, be);
        },
        $$slots: { default: !0 }
      });
    }, nt = (U) => {
      ds(U, {
        label: "Filters",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ve);
        },
        children: (de, ye) => {
          qh(de, {
            get dimensions() {
              return n(oe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Je = (U) => {
      ds(U, {
        label: "Stacks",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ve);
        },
        children: (de, ye) => {
          {
            let be = /* @__PURE__ */ D(() => a()?.stacking), ke = /* @__PURE__ */ D(() => !p() && i() !== null && i() === u());
            Xh(de, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(be);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(ke);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Be = (U) => {
      ds(U, {
        label: "More",
        get left() {
          return n(_e);
        },
        get width() {
          return n(Ve);
        },
        children: (de, ye) => {
          var be = Mv(), ke = h(be), Ne = b(ke, 2);
          ee("click", ke, () => location.assign("/add")), ee("click", Ne, () => q()()), k(de, be);
        },
        $$slots: { default: !0 }
      });
    };
    $(fe, (U) => {
      n(Q) === "sort" ? U(xe) : n(Q) === "filters" ? U(nt, 1) : n(Q) === "stacks" ? U(Je, 2) : n(Q) === "more" && U(Be, 3);
    });
  }
  Mn(Ie, (U) => y(Z, U), () => n(Z));
  var B = b(Ie, 2);
  {
    var ue = (U) => {
      var de = Cv(), ye = h(de);
      {
        var be = (Ne) => {
          var st = Rv(), ot = et(st), $e = h(ot), Xe = h($e), He = b($e, 2), it = h(He), mt = b(He, 2);
          {
            var le = (Nt) => {
              var jt = Tv(), Vt = b(et(jt), 2), ne = h(Vt), ze = b(Vt, 2), De = h(ze);
              Y(
                (vt) => {
                  F(ne, vt), F(De, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(m().stacks)]
              ), k(Nt, jt);
            };
            $(mt, (Nt) => {
              m().stacks && Nt(le);
            });
          }
          var Et = b(ot, 2);
          {
            var It = (Nt) => {
              var jt = Av();
              Y(() => jt.disabled = W()), ee("click", jt, () => C()()), k(Nt, jt);
            };
            $(Et, (Nt) => {
              C() && Nt(It);
            });
          }
          var Gt = b(Et, 2), en = b(Gt, 2);
          Y(
            (Nt) => {
              F(Xe, Nt), F(it, m().photos === 1 ? "photo" : "photos");
            },
            [() => ft(m().photos)]
          ), ee("click", Gt, () => N()()), ee("click", en, () => j()()), k(Ne, st);
        }, ke = (Ne) => {
          var st = Pv(), ot = b(et(st), 2);
          ee("click", ot, () => z()(!1)), k(Ne, st);
        };
        $(ye, (Ne) => {
          m().photos ? Ne(be) : Ne(ke, -1);
        });
      }
      an(de, (Ne) => on?.(Ne)), Fr(1, de, () => Ms, () => ({ duration: 180 })), Fr(2, de, () => Ms, () => ({ duration: 120 })), k(U, de);
    };
    $(B, (U) => {
      v() && !f() && U(ue);
    });
  }
  Y(
    (U) => {
      Re = Fe(ge, 1, "glass lifts tally svelte-zne36e", null, Re, { paired: c().on, loading: p() }), he(ge, "aria-busy", p()), F(We, U), F(ct, n(me) === 1 ? "photo" : "photos"), Ct = Fe(Tt, 1, "glass lifts bar svelte-zne36e", null, Ct, { chipped: n(Se) });
    },
    [() => n(me) === null ? "…" : ft(n(me))]
  ), Br(pt, "clientWidth", (U) => y(Me, U)), k(e, Ge), St();
}
Pt(["click"]);
const zv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ll = "That photo is no longer in the library.", Ol = "The file for that photo is not where it should be.", Nv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ll,
  "/api/reveal 404": Ll,
  "/api/reveal 403": Ol,
  "/api/reveal 409": Ol
};
function Iv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = zv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Nv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function jv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Dv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = jv } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var p = Fv(e), f = e.clientWidth / r.width / p, v = e.clientHeight / r.height / p, m = t.left + t.width * u, w = t.top + t.height * d, g = r.left + r.width * u, x = r.top + r.height * d, S = (m - g) * f, R = (w - x) * v, P = t.width / r.width, T = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (A, z) => {
      var N = z * S, j = z * R, C = A + z * P, W = A + z * T;
      return `transform: ${i} translate(${N}px, ${j}px) scale(${C}, ${W});`;
    }
  };
}
function Fv(e) {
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
function Bv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function qv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Hv(e) {
  return { action: "remove", photos: [e.s] };
}
function Yv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Kv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Uv = 25;
function zl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = oa(o) * r;
    s + qt + l > t && (a.push([]), s = -qt), a.at(-1).push(l), s += qt + l;
  }
  return a;
}
function Nl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(oa)));
  const o = (d) => {
    const p = zl(e, t, d).length;
    return p * d + qt * (p - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Uv && a < s; d++) {
    const p = (a + s) / 2;
    o(p) ? a = p : s = p;
  }
  const l = zl(e, t, a), c = (d) => d.reduce((p, f) => p + f, 0) + qt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - qt * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let f = i;
    return d.map((v) => {
      const m = {
        x: Math.round(f),
        y: Math.round(u + p * (a + qt)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return f += v + qt, m;
    });
  });
}
function Il(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Wv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const eo = (e) => {
  var t = Gv();
  k(e, t);
};
var Gv = /* @__PURE__ */ Cn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Vv = /* @__PURE__ */ L('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Xv = /* @__PURE__ */ L('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Zv = /* @__PURE__ */ L('<div class="picture svelte-5g1i2z"><!></div>'), Jv = /* @__PURE__ */ L('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Qv = /* @__PURE__ */ L('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), $v = /* @__PURE__ */ L('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), ep = /* @__PURE__ */ L("<div><!> <!></div>"), tp = /* @__PURE__ */ L('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), np = /* @__PURE__ */ L('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), rp = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), ap = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), sp = /* @__PURE__ */ L('<button class="reset svelte-5g1i2z" type="button"> </button>'), op = /* @__PURE__ */ L('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function lp(e, t) {
  kt(t, !0);
  const r = (ne, ze = Bt) => {
    var De = Vv(), vt = et(De), Ht = b(vt, 2);
    let fn;
    Y(
      (Ln) => {
        he(vt, "src", `/t/${ze().s ?? ""}.webp`), he(Ht, "src", `/d/${ze().s ?? ""}.webp`), he(Ht, "decoding", n(se) >= 0 ? "sync" : "async"), fn = Fe(Ht, 1, "svelte-5g1i2z", null, fn, Ln);
      },
      [() => ({ loaded: n(Q).has(ze().id) })]
    ), zt("load", Ht, () => y(Q, new Set(n(Q)).add(ze().id), !0)), k(ne, De);
  };
  let a = ce(t, "frames", 19, () => []), s = ce(t, "cover", 3, null), o = ce(t, "origin", 3, null), l = ce(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = ce(t, "caption", 3, async () => null), i = ce(t, "onsameday", 3, null), u = ce(t, "name", 3, null), d = ce(t, "onfix", 3, () => {
  }), p = ce(t, "fixing", 3, !1), f = ce(t, "still", 3, !1), v = ce(t, "back", 3, !1), m = ce(t, "forward", 3, !1), w = ce(t, "onstep", 3, () => {
  }), g = ce(t, "onreveal", 3, () => {
  }), x = ce(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ J(Mt(document.documentElement.clientWidth)), R = /* @__PURE__ */ J(Mt(document.documentElement.clientHeight));
  const P = 84, T = 44, A = /* @__PURE__ */ D(() => n(S) < 640), z = /* @__PURE__ */ D(() => n(A) ? 64 : 28), N = /* @__PURE__ */ D(() => n(A) ? 12 : 72), j = /* @__PURE__ */ D(() => a().length > 1), C = /* @__PURE__ */ D(() => n(j) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ D(() => a().findIndex((ne) => ne.id === s()));
  let q = /* @__PURE__ */ J(null), Q = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Set()));
  const Z = /* @__PURE__ */ D(() => Math.max(0, n(S) - n(N) * 2)), Me = /* @__PURE__ */ D(() => Math.max(0, n(R) - n(z) - P)), ie = /* @__PURE__ */ D(() => Nl(a(), n(Z), n(Me)));
  let me = /* @__PURE__ */ J(null);
  const se = /* @__PURE__ */ D(() => Wv(a(), n(me))), Ae = /* @__PURE__ */ D(() => n(ie).map((ne, ze) => ze === n(se) ? Nl([a()[ze]], n(Z), n(Me))[0] : ne)), oe = /* @__PURE__ */ D(() => n(se) >= 0 ? `${n(se) + 1} of ${a().length}` : `${a().length} photos`), re = /* @__PURE__ */ D(() => a()[n(se) >= 0 ? n(se) : Math.max(0, n(W))]);
  function we(ne, ze, De) {
    const vt = ne.id === s() || De === n(se) ? o() : l().get(ne.id);
    return vt ? Il(
      {
        x: vt.left - n(N),
        y: vt.top - n(ve) - n(z),
        w: vt.width,
        h: vt.height
      },
      ze
    ) : null;
  }
  let G = window.scrollY, ve = /* @__PURE__ */ J(0);
  At(() => {
    o(), G = window.scrollY;
  });
  let Ce = /* @__PURE__ */ J(null);
  const ae = /* @__PURE__ */ D(() => n(re)?.id);
  At(() => {
    const ne = n(ae);
    let ze = !0;
    const De = setTimeout(
      async () => {
        const vt = await c()(ne);
        ze && y(Ce, vt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(De);
    };
  });
  const Se = 220, je = 110, Ve = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let _e = /* @__PURE__ */ J(null), Te = null, X = 0;
  const Le = (ne) => n(q)?.querySelectorAll(".frame")[ne];
  function Ke() {
    Te?.cancel(), Te = null, y(_e, null);
  }
  async function tt(ne, ze) {
    const De = n(q).querySelector(".frames").getBoundingClientRect(), vt = Le(ne).getBoundingClientRect();
    if (Ke(), y(me, ze, !0), Ve() || (y(_e, a()[ne].id, !0), await Dr(), !n(
      q
      // closed meanwhile
    ))) return;
    const Ht = {
      x: vt.left - De.left,
      y: vt.top - De.top,
      w: vt.width,
      h: vt.height
    }, fn = Le(ne)?.animate({ transform: [Il(Ht, n(Ae)[ne]) ?? "none", "none"] }, {
      duration: Se,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!fn) return Ke();
    Te = fn, fn.onfinish = () => Te === fn && Ke();
  }
  let Ge = !1;
  function Ie(ne, ze) {
    n(ct) || (Ge = ze, tt(ne, { id: a()[ne].id, at: ne }), n(q).focus({ preventScroll: !0 }));
  }
  async function qe() {
    const ne = n(se);
    await tt(ne, null), Ge && n(q) && Le(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ge(ne) {
    const ze = n(se) + ne;
    ze < 0 || ze >= a().length || (Ke(), y(me, { id: a()[ze].id, at: ze }, !0));
  }
  At(() => {
    n(se), a().length < 2 && y(me, null), Dr().then(() => {
      document.activeElement === document.body && n(q)?.focus({ preventScroll: !0 });
    });
  });
  const Re = 1600;
  let Oe = /* @__PURE__ */ J(!1), Ue = 0;
  function We() {
    y(Oe, !1), clearTimeout(Ue), Ue = setTimeout(() => y(Oe, !0), Re);
  }
  const Ye = 220;
  let ct = /* @__PURE__ */ J(!1), _t = 0;
  function at() {
    n(ct) || (Ke(), y(ve, window.scrollY - G), y(ct, !0), _t = setTimeout(x(), Ye));
  }
  function pt(ne, ze = !1) {
    if (n(ct)) return;
    if (n(se) < 0) {
      w()(ne, ze);
      return;
    }
    const De = performance.now();
    ze && De - X < je || (X = De, ge(ne));
  }
  function Tt(ne) {
    const ze = [...n(q).querySelectorAll("button:not(:disabled)")].filter((Ht) => Ht.checkVisibility({ visibilityProperty: !0 })), De = ze.indexOf(document.activeElement), vt = De >= 0 || document.activeElement === n(q);
    (ne.shiftKey ? De > 0 : vt && De < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function Ct(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        Tt(ne);
        return;
      }
      if (ne.key === "Escape") {
        n(se) >= 0 && !n(ct) ? qe() : at();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === n(q)) {
        if (ne.preventDefault(), ne.repeat || !n(j)) return;
        n(se) >= 0 ? qe() : Ie(Math.max(0, n(W)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), pt(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function lt(ne) {
    ne.button !== 0 || !n(q).contains(ne.target) || ne.target.closest(".frame, .lane, .actions") || at();
  }
  Tn(() => (n(q)?.focus(), We(), () => {
    Te?.cancel(), clearTimeout(Ue), clearTimeout(_t);
  }));
  var I = op();
  zt("keydown", dn, Ct), zt("pointerdown", dn, lt), zt("pointermove", dn, We);
  let K;
  Rt(I, "", {}, { "--leave": "220ms" });
  var fe = h(I);
  let xe, nt;
  gt(fe, 31, a, (ne) => ne.id, (ne, ze, De) => {
    var vt = ep();
    let Ht, fn;
    var Ln = h(vt);
    {
      var mr = (cn) => {
        var Yt = Xv(), On = h(Yt);
        r(On, () => n(ze)), Y(() => he(Yt, "aria-label", n(De) === n(se) ? "Back to the whole stack" : `Enlarge photo ${n(De) + 1} of ${a().length}${n(De) === n(W) ? ", the cover" : ""}`)), ee("click", Yt, (yt) => n(De) === n(se) ? qe() : Ie(n(De), yt.detail === 0)), k(cn, Yt);
      }, rr = (cn) => {
        var Yt = Zv(), On = h(Yt);
        r(On, () => n(ze)), k(cn, Yt);
      };
      $(Ln, (cn) => {
        n(j) ? cn(mr) : cn(rr, -1);
      });
    }
    var ia = b(Ln, 2);
    {
      var br = (cn) => {
        var Yt = $v();
        let On;
        var yt = h(Yt);
        {
          var ar = (zn) => {
            var sr = Jv(), wr = h(sr);
            eo(wr), k(zn, sr);
          }, pn = (zn) => {
            var sr = Qv(), wr = h(sr);
            eo(wr), ee("click", sr, () => d()("cover", n(ze))), k(zn, sr);
          };
          $(yt, (zn) => {
            n(De) === n(W) ? zn(ar) : zn(pn, -1);
          });
        }
        var _r = b(yt, 2);
        Y(() => On = Fe(Yt, 1, "tools svelte-5g1i2z", null, On, {
          small: n(Ae)[n(De)].w < 264,
          tiny: n(Ae)[n(De)].w < 130
        })), ee("click", _r, () => d()("remove", n(ze))), k(cn, Yt);
      };
      $(ia, (cn) => {
        n(j) && u() && cn(br);
      });
    }
    Y(
      (cn, Yt) => {
        Ht = Fe(vt, 1, "frame svelte-5g1i2z", null, Ht, cn), fn = Rt(vt, "", fn, Yt);
      },
      [
        () => ({
          cover: n(De) === n(W),
          large: n(De) === n(se),
          top: n(ze).id === n(_e),
          flies: n(De) === n(W) || l().has(n(ze).id) || n(ct) && n(De) === n(se)
        }),
        () => ({
          left: `${n(Ae)[n(De)].x ?? ""}px`,
          top: `${n(Ae)[n(De)].y ?? ""}px`,
          width: `${n(Ae)[n(De)].w ?? ""}px`,
          height: `${n(Ae)[n(De)].h ?? ""}px`,
          "--flight": we(n(ze), n(Ae)[n(De)], n(De))
        })
      ]
    ), dd(vt, () => Dv, () => ({ duration: n(se) >= 0 || Ve() ? 0 : 220 })), k(ne, vt);
  });
  var Je = b(fe, 2);
  let Be;
  var B = h(Je);
  {
    var ue = (ne) => {
      var ze = tp(), De = h(ze);
      Y(() => F(De, n(oe))), k(ne, ze);
    };
    $(B, (ne) => {
      n(j) && ne(ue);
    });
  }
  var U = b(B, 2), de = h(U), ye = b(U, 2);
  {
    var be = (ne) => {
      var ze = np(), De = et(ze);
      let vt;
      var Ht = h(De);
      eo(Ht);
      var fn = b(Ht, 1, !0), Ln = b(De, 2), mr = h(Ln);
      Y(() => {
        vt = Fe(De, 1, "crown svelte-5g1i2z", null, vt, { on: n(se) === n(W) }), he(De, "aria-disabled", n(se) === n(W)), F(fn, n(se) === n(W) ? "Cover" : "Make cover"), F(mr, n(A) ? "Take out" : "Take out of stack");
      }), ee("click", De, () => n(se) !== n(W) && d()("cover", n(re))), ee("click", Ln, () => d()("remove", n(re))), k(ne, ze);
    }, ke = (ne) => {
      var ze = rp(), De = b(h(ze)), vt = h(De);
      Y(
        (Ht) => {
          ze.disabled = !n(Ce)?.day, F(vt, Ht);
        },
        [() => n(Ce)?.day ? ft(n(Ce).count) : ""]
      ), ee("click", ze, () => i()(s())), k(ne, ze);
    };
    $(ye, (ne) => {
      n(se) >= 0 && u() ? ne(be) : i() && ne(ke, 1);
    });
  }
  var Ne = b(ye, 2);
  {
    var st = (ne) => {
      var ze = ap();
      Y(() => he(ze, "title", n(j) && n(se) < 0 ? "Show the cover in its folder" : null)), ee("click", ze, () => g()(n(re))), k(ne, ze);
    };
    $(Ne, (ne) => {
      n(A) && n(se) >= 0 || ne(st);
    });
  }
  var ot = b(Ne, 2);
  {
    var $e = (ne) => {
      var ze = sp(), De = h(ze);
      Y(() => F(De, n(j) ? "Reset stack" : "Put back in stack")), ee("click", ze, () => d()("reset")), k(ne, ze);
    }, Xe = /* @__PURE__ */ D(() => n(se) < 0 && u() && (n(j) || Kv(u())));
    $(ot, (ne) => {
      n(Xe) && ne($e);
    });
  }
  an(Je, (ne) => on?.(ne));
  var He = b(Je, 2);
  let it, mt;
  var le = h(He);
  an(le, (ne) => on?.(ne));
  var Et = b(He, 2);
  let It, Gt;
  var en = h(Et);
  an(en, (ne) => on?.(ne));
  var Nt = b(Et, 2);
  let jt;
  var Vt = h(Nt);
  an(Vt, (ne) => on?.(ne)), Mn(I, (ne) => y(q, ne), () => n(q)), Y(
    (ne) => {
      K = Fe(I, 1, "glass pane svelte-5g1i2z", null, K, {
        resting: n(Oe),
        leaving: n(ct),
        still: f(),
        fixing: p()
      }), he(I, "aria-label", n(C)), xe = Fe(fe, 1, "frames svelte-5g1i2z", null, xe, { one: n(se) >= 0, moving: n(_e) !== null }), nt = Rt(fe, "", nt, { inset: `${n(z) ?? ""}px ${n(N) ?? ""}px 84px` }), Be = Fe(Je, 1, "glass actions svelte-5g1i2z", null, Be, { narrow: n(A) }), F(de, ne), it = Fe(He, 1, "lane svelte-5g1i2z", null, it, { narrow: n(A) }), mt = Rt(He, "", mt, {
        width: "44px",
        left: `${(n(A) ? n(N) : (n(N) - T) / 2) ?? ""}px`
      }), he(le, "title", `${n(se) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(le, "aria-label", n(se) >= 0 ? "Previous in this stack" : "Previous"), le.disabled = n(se) >= 0 ? n(se) === 0 : !v(), It = Fe(Et, 1, "lane svelte-5g1i2z", null, It, { narrow: n(A) }), Gt = Rt(Et, "", Gt, {
        width: "44px",
        right: `${(n(A) ? n(N) : (n(N) - T) / 2) ?? ""}px`
      }), he(en, "title", `${n(se) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(en, "aria-label", n(se) >= 0 ? "Next in this stack" : "Next"), en.disabled = n(se) >= 0 ? n(se) === a().length - 1 : !m(), jt = Rt(Nt, "", jt, {
        width: "44px",
        right: `${(n(A) ? n(N) : (n(N) - T) / 2) ?? ""}px`
      }), he(Vt, "title", n(se) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ce)?.day ? Nr(n(Ce).day, n(A) ? "short" : "long") : ""
    ]
  ), ee("click", le, () => pt(-1)), ee("click", en, () => pt(1)), ee("click", Vt, at), Br(I, "clientWidth", (ne) => y(S, ne)), Br(I, "clientHeight", (ne) => y(R, ne)), k(e, I), St();
}
Pt(["click"]);
var ip = /* @__PURE__ */ L('<span class="err svelte-uzy12d"> </span>'), cp = /* @__PURE__ */ L('<span class="muted svelte-uzy12d"> </span>'), up = /* @__PURE__ */ L(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), dp = /* @__PURE__ */ L('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function fp(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Ft.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = dp(), c = h(l), i = h(c), u = b(c, 2);
  {
    var d = (f) => {
      var v = ip(), m = h(v);
      Y(() => F(m, n(s))), k(f, v);
    }, p = (f) => {
      var v = $n(), m = et(v);
      {
        var w = (x) => {
          var S = cp(), R = h(S);
          Y(
            (P) => F(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, S);
        }, g = (x) => {
          var S = up(), R = h(S), P = h(R), T = b(R, 2), A = h(T);
          Y(
            (z) => {
              F(P, z), F(A, n(r).command);
            },
            [() => ft(n(r).worklist)]
          ), k(x, S);
        };
        $(m, (x) => {
          n(r).worklist === 0 ? x(w) : x(g, -1);
        });
      }
      k(f, v);
    };
    $(u, (f) => {
      n(s) ? f(d) : n(r) && f(p, 1);
    });
  }
  Y(() => {
    c.disabled = n(a), F(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), ee("click", c, o), k(e, l), St();
}
Pt(["click"]);
var hp = /* @__PURE__ */ L("<button> </button>"), vp = /* @__PURE__ */ L('<p class="bad svelte-1xjbga"> </p>'), pp = /* @__PURE__ */ L('<p class="muted svelte-1xjbga"> </p>'), gp = /* @__PURE__ */ Cn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), mp = /* @__PURE__ */ Cn('<path d="m4 4 8 8M12 4l-8 8"></path>'), bp = /* @__PURE__ */ Cn('<circle cx="8" cy="8"></circle>'), _p = /* @__PURE__ */ L('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), wp = /* @__PURE__ */ L('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), yp = /* @__PURE__ */ L(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), xp = /* @__PURE__ */ L('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function kp(e, t) {
  kt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(null);
  const i = /* @__PURE__ */ D(() => n(a)?.state === "running"), u = /* @__PURE__ */ D(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ D(() => n(a)?.steps.find((G) => G.state === "failed"));
  At(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function p() {
    try {
      const G = await Ft.rebuildStatus();
      y(a, G, !0), y(o, null), G.state === "done" && G.started_at !== n(c) && (y(c, G.started_at, !0), t.oncomplete?.());
    } catch (G) {
      y(o, String(G), !0);
    }
  }
  Tn(() => {
    p();
  }), At(() => {
    if (!n(i)) return;
    const G = setInterval(p, 700);
    return () => clearInterval(G);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Ft.rebuild(), !0);
    } catch (G) {
      y(o, String(G), !0);
    }
  }
  var v = xp(), m = et(v), w = h(m), g = h(w), x = b(w, 2);
  {
    var S = (G) => {
      var ve = hp();
      let Ce;
      var ae = h(ve);
      Y(() => {
        Ce = Fe(ve, 1, "link svelte-1xjbga", null, Ce, { bad: n(a).state === "failed" }), F(ae, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), ee("click", ve, () => y(s, !0)), k(G, ve);
    };
    $(x, (G) => {
      n(a) && n(a).state !== "idle" && G(S);
    });
  }
  var R = b(m, 2), P = h(R), T = h(P), A = h(T), z = b(T, 2);
  {
    var N = (G) => {
      var ve = vp(), Ce = h(ve);
      Y(() => F(Ce, n(o))), k(G, ve);
    };
    $(z, (G) => {
      n(o) && G(N);
    });
  }
  var j = b(z, 2), C = h(j);
  {
    var W = (G) => {
      var ve = rn();
      Y(() => F(ve, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(G, ve);
    }, q = (G) => {
      var ve = rn("The grid now matches your rules.");
      k(G, ve);
    }, Q = (G) => {
      var ve = rn("This can take a few minutes. You can close this and it carries on.");
      k(G, ve);
    };
    $(C, (G) => {
      n(a)?.state === "failed" ? G(W) : n(a)?.state === "done" ? G(q, 1) : n(i) && G(Q, 2);
    });
  }
  var Z = b(j, 2);
  {
    var Me = (G) => {
      var ve = pp(), Ce = h(ve);
      Y(() => F(Ce, n(a).error)), k(G, ve);
    };
    $(Z, (G) => {
      n(a)?.state === "failed" && G(Me);
    });
  }
  var ie = b(Z, 2);
  gt(ie, 21, () => n(a)?.steps ?? [], Xn, (G, ve) => {
    var Ce = wp(), ae = h(Ce), Se = h(ae), je = h(Se);
    {
      var Ve = (Re) => {
        var Oe = gp();
        k(Re, Oe);
      }, _e = (Re) => {
        var Oe = mp();
        k(Re, Oe);
      }, Te = (Re) => {
        var Oe = bp();
        Y(() => he(Oe, "r", n(ve).state === "running" ? 4 : 2)), k(Re, Oe);
      };
      $(je, (Re) => {
        n(ve).state === "done" ? Re(Ve) : n(ve).state === "failed" ? Re(_e, 1) : Re(Te, -1);
      });
    }
    var X = b(ae, 2), Le = h(X), Ke = b(Le), tt = h(Ke), Ge = b(X, 2), Ie = h(Ge), qe = b(Ge, 2);
    {
      var ge = (Re) => {
        var Oe = _p(), Ue = b(h(Oe), 2), We = h(Ue);
        Y(
          (Ye) => {
            Oe.open = n(ve).state === "failed", F(We, Ye);
          },
          [() => n(ve).log.join(`
`)]
        ), k(Re, Oe);
      };
      $(qe, (Re) => {
        n(ve).log.length && Re(ge);
      });
    }
    Y(() => {
      Fe(Ce, 1, qo(n(ve).state), "svelte-1xjbga"), F(Le, r[n(ve).name] ?? n(ve).name), F(tt, `, ${n(ve).state ?? ""}`), F(Ie, n(ve).seconds === null ? "" : n(ve).seconds + " s");
    }), k(G, Ce);
  });
  var me = b(ie, 2);
  {
    var se = (G) => {
      var ve = yp(), Ce = b(h(ve), 6), ae = h(Ce);
      Y(() => F(ae, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(G, ve);
    };
    $(me, (G) => {
      n(u) && G(se);
    });
  }
  var Ae = b(me, 2), oe = h(Ae), re = h(oe), we = b(oe, 2);
  _i(we), Mn(R, (G) => y(l, G), () => n(l)), Y(() => {
    w.disabled = n(i), F(g, n(i) ? "Applying…" : "Apply to grid"), F(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), F(re, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), ee("click", w, f), zt("close", R, () => y(s, !1)), ee("click", R, (G) => G.target === n(l) && y(s, !1)), ee("click", we, () => y(s, !1)), k(e, v), St();
}
Pt(["click"]);
var Sp = /* @__PURE__ */ L('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), jl = /* @__PURE__ */ L("<option> </option>"), Ep = /* @__PURE__ */ L('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Mp = /* @__PURE__ */ L('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Tp(e, t) {
  kt(t, !0);
  let r = ce(t, "candidate", 3, null), a = ce(t, "saving", 3, !1), s = ce(t, "counts", 3, null), o = ce(t, "busy", 3, !1);
  const l = [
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
  ], c = {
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
  }, i = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ D(() => r() ? c[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ D(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ D(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ D(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, T = Pn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const A = `${ft(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${T})`;
    return P > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function w(P, T) {
    const A = { ...r(), [P]: T };
    if (P === "column") {
      const z = c[T] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(T) ? 0 : "";
    }
    P === "op" && T === "is null" && (A.value = null), P === "value" && d.has(A.column) && (A.value = Number(T) || 0), t.onedit(A);
  }
  var g = $n(), x = et(g);
  {
    var S = (P) => {
      var T = Sp(), A = h(T), z = h(A), N = b(A, 2);
      Y((j) => F(z, `Showing ${j ?? ""}.`), [() => Ts(r()).toLowerCase()]), ee("click", N, function(...j) {
        t.onclear?.apply(this, j);
      }), k(P, T);
    }, R = (P) => {
      var T = Mp(), A = h(T), z = h(A), N = h(z);
      N.value = N.__value = "exclude";
      var j = b(N);
      j.value = j.__value = "include";
      var C;
      cs(z);
      var W = b(z, 2);
      gt(W, 21, () => l, Xn, (_e, Te) => {
        var X = jl(), Le = h(X), Ke = {};
        Y(() => {
          F(Le, i[n(Te)]), Ke !== (Ke = n(Te)) && (X.value = (X.__value = n(Te)) ?? "");
        }), k(_e, X);
      });
      var q;
      cs(W);
      var Q = b(W, 2);
      gt(Q, 21, () => n(p), Xn, (_e, Te) => {
        var X = jl(), Le = h(X), Ke = {};
        Y(() => {
          F(Le, u[n(Te)]), Ke !== (Ke = n(Te)) && (X.value = (X.__value = n(Te)) ?? "");
        }), k(_e, X);
      });
      var Z;
      cs(Q);
      var Me = b(Q, 2);
      {
        var ie = (_e) => {
          var Te = Ep();
          Y(() => Vr(Te, r().value ?? "")), ee("input", Te, (X) => w("value", X.currentTarget.value)), k(_e, Te);
        };
        $(Me, (_e) => {
          n(f) && _e(ie);
        });
      }
      var me = b(Me, 2), se = h(me);
      se.value = se.__value = "end";
      var Ae = b(se);
      Ae.value = Ae.__value = "0";
      var oe;
      cs(me);
      var re = b(A, 2), we = h(re), G = h(we), ve = h(G), Ce = b(G, 2), ae = h(Ce), Se = b(we, 2), je = h(Se), Ve = b(Se, 2);
      Y(
        (_e, Te, X) => {
          C !== (C = r().decision ?? "exclude") && (z.value = (z.__value = r().decision ?? "exclude") ?? "", Ka(z, r().decision ?? "exclude")), q !== (q = r().column) && (W.value = (W.__value = r().column) ?? "", Ka(W, r().column)), Z !== (Z = r().op) && (Q.value = (Q.__value = r().op) ?? "", Ka(Q, r().op)), oe !== (oe = _e) && (me.value = (me.__value = _e) ?? "", Ka(me, _e)), F(ve, n(m)), he(Ce, "title", Te), F(ae, X), Se.disabled = a(), F(je, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Th(r()),
          () => Ts(r())
        ]
      ), ee("change", z, (_e) => w("decision", _e.currentTarget.value)), ee("change", W, (_e) => w("column", _e.currentTarget.value)), ee("change", Q, (_e) => w("op", _e.currentTarget.value)), ee("change", me, (_e) => w("at", _e.currentTarget.value)), ee("click", Se, function(..._e) {
        t.onconfirm?.apply(this, _e);
      }), ee("click", Ve, function(..._e) {
        t.onclear?.apply(this, _e);
      }), k(P, T);
    };
    $(x, (P) => {
      r() && t.screen.rule === !1 ? P(S) : r() && P(R, 1);
    });
  }
  k(e, g), St();
}
Pt(["click", "change", "input"]);
var Ap = /* @__PURE__ */ L('<span class="svelte-aof9c2"> </span>'), Rp = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Pp = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Cp = /* @__PURE__ */ L('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Lp(e, t) {
  kt(t, !0);
  let r = ce(t, "rules", 19, () => []), a = ce(t, "unmatched", 3, null), s = ce(t, "busy", 3, !1);
  var o = Cp(), l = h(o), c = b(h(l));
  {
    var i = (w) => {
      var g = Ap(), x = h(g);
      Y(() => F(x, r().length)), k(w, g);
    };
    $(c, (w) => {
      r().length && w(i);
    });
  }
  var u = b(l, 2), d = h(u), p = b(u, 2), f = h(p);
  gt(f, 19, r, (w) => w.id, (w, g, x) => {
    var S = Rp(), R = h(S), P = h(R), T = b(R, 2), A = h(T), z = b(T, 2);
    let N;
    var j = h(z), C = b(z, 2), W = h(C), q = b(C, 2), Q = h(q), Z = b(Q, 2), Me = b(Z, 2);
    Y(
      (ie, me, se) => {
        F(P, n(x) + 1), he(T, "title", n(g).predicate), F(A, ie), N = Fe(z, 1, "dec svelte-aof9c2", null, N, { exclude: n(g).decision === "exclude" }), F(j, n(g).decision === "exclude" ? "Exclude" : "Keep"), F(W, `${me ?? ""} files · ${se ?? ""}`), Q.disabled = s() || n(x) === 0, he(Q, "aria-label", `Move rule ${n(x) + 1} up`), Z.disabled = s() || n(x) === r().length - 1, he(Z, "aria-label", `Move rule ${n(x) + 1} down`), Me.disabled = s(), he(Me, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Ts(n(g).term),
        () => ft(n(g).paths),
        () => Pn(n(g).bytes)
      ]
    ), ee("click", Q, () => t.onmove(n(g), n(x) - 1)), ee("click", Z, () => t.onmove(n(g), n(x) + 1)), ee("click", Me, () => t.ondelete(n(g))), k(w, S);
  });
  var v = b(f, 2);
  {
    var m = (w) => {
      var g = Pp(), x = b(h(g), 6), S = h(x);
      Y((R, P) => F(S, `${R ?? ""} files · ${P ?? ""}`), [
        () => ft(a().paths),
        () => Pn(a().bytes)
      ]), k(w, g);
    };
    $(v, (w) => {
      a() && w(m);
    });
  }
  Y(() => F(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), St();
}
Pt(["click"]);
function Ps(e) {
  return e.k ?? e.s;
}
function pa(e) {
  const t = e.m ?? [e];
  return {
    key: Ps(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Op(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || zp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function zp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Dl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function to(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Np(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Ip(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${_c(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function _c(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function jp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Ip(e) + `
` + r;
}
function Dp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, p, f = null, v = !1, m = nr) {
      (!(u === a && d === s && f === o && v === l && m === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = v, c = m), e = i, !(a <= 0) && (r = Ro(t, e, r, a, p, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = _n(t, i, i);
      return u ? er(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[wc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = _n(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, p) => Fp({ rows: t, items: e, width: a, look: s }, i, u, d, p)
  };
}
function wc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Fp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = wc(e, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, g(e[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, g(e[d].top + l));
  else return null;
  const f = qr(e[d], t, r, a)[s - e[d].from], v = c ?? f.x + f.w / 2;
  if (p < 0 || p >= e.length) return { at: s, goal: v };
  const m = (x) => Math.max(x.x - v, v - x.x - x.w, 0);
  return { at: qr(e[p], t, r, a).reduce(
    (x, S) => m(S) < m(x) ? S : x
  ).index, goal: v };
  function g(x) {
    return _n(e, x, x)[0];
  }
}
function Bp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: g }, x) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: g, end: Math.max(g, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const p = d ? s.find((w) => w.year === a) ?? s[0] : null, f = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let v = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((w) => {
    const g = { year: w.year, y: v, tall: u + (w === p ? 12 * i : 0), slots: Array(12).fill(null) }, x = w === p ? i : Math.max(0, u - i) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, P = l ? 11 - R : R;
      g.slots[P] = { ...S, y: v + i + P * x, tall: x };
    }
    return v += g.tall, g;
  }), pitch: i, named: d, newest: l };
}
function no({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var qp = /* @__PURE__ */ L("<b> </b>"), Hp = /* @__PURE__ */ L("<div><span> </span> <!></div>"), Yp = /* @__PURE__ */ L('<div role="presentation" aria-hidden="true"></div>');
function Kp(e, t) {
  kt(t, !0);
  let r = ce(t, "months", 19, () => []), a = ce(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ J(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ J(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ J(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ J(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ D(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ D(() => Bp(r(), n(p), n(l), n(d))), v = /* @__PURE__ */ D(() => n(f).rungs), m = /* @__PURE__ */ D(() => n(c) === null || !n(v).length ? null : no(n(f), n(c))), w = /* @__PURE__ */ D(() => {
    const W = Array.from({ length: 12 }, (q, Q) => Pd(`2001-${String(Q + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  At(() => {
    const W = n(o)?.slice(0, 4);
    if (n(i) || !W) return;
    const q = setTimeout(() => y(d, W, !0), s);
    return () => clearTimeout(q);
  });
  let g = null;
  At(() => {
    a() || !r().length || (g = null, Jt(S));
  });
  function x({ day: W, top: q }) {
    window.scrollTo(0, q), g = { day: W, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const W = g ? g.day : t.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, W, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  At(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), Tn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function P(W) {
    W.button !== 0 || !n(v).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), y(i, !0), y(c, R(W), !0), x(no(n(f), n(c))));
  }
  function T(W) {
    const q = n(c);
    y(c, R(W), !0), n(i) && n(c) !== q && x(no(n(f), n(c)));
  }
  function A(W) {
    y(i, !1), y(c, null), W.pointerType !== "mouse" && y(u, !1);
  }
  function z() {
    n(i) || (y(u, !1), y(c, null));
  }
  var N = Yp();
  let j, C;
  gt(N, 21, () => r().length > 1 ? n(v) : [], (W) => W.year, (W, q) => {
    const Q = /* @__PURE__ */ D(() => n(o)?.startsWith(n(q).year));
    var Z = Hp();
    let Me, ie;
    var me = h(Z);
    let se;
    var Ae = h(me), oe = b(me, 2);
    gt(oe, 17, () => n(q).slots, Xn, (re, we, G) => {
      var ve = qp();
      let Ce;
      Rt(ve, "", {}, { "--slot": G + 1 });
      var ae = h(ve);
      Y(
        (Se) => {
          Ce = Fe(ve, 1, "svelte-13u5rpl", null, Ce, Se), F(ae, n(we) ? n(w)[G] : "");
        },
        [
          () => ({
            none: !n(we),
            here: n(Q) && n(we)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(we) && n(we).day === n(m)?.day
          })
        ]
      ), k(re, ve);
    }), Y(
      (re, we) => {
        Me = Fe(Z, 1, "rung svelte-13u5rpl", null, Me, { open: n(f).named && n(q).year === n(d) }), ie = Rt(Z, "", ie, { "--y": `${n(q).y ?? ""}px` }), se = Fe(me, 1, "svelte-13u5rpl", null, se, re), F(Ae, we);
      },
      [
        () => ({
          here: n(Q),
          aim: n(m)?.day.startsWith(n(q).year)
        }),
        () => n(q).year.slice(2)
      ]
    ), k(W, Z);
  }), Y(() => {
    j = Fe(N, 1, "edge svelte-13u5rpl", null, j, { using: n(u) }), he(N, "hidden", a()), C = Rt(N, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), zt("pointerenter", N, () => y(u, !0)), ee("pointerdown", N, P), ee("pointermove", N, T), ee("pointerup", N, A), zt("pointercancel", N, A), zt("pointerleave", N, z), Br(N, "clientHeight", (W) => y(l, W)), k(e, N), St();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const Up = 1.35, Wp = 1.55, Gp = 1.1, Vp = 25, Xp = 15;
function Zp({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Vp : Xp, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, p = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: p };
}
function Fl(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = Xo.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? Wp : Up));
  return r ? l.find((c) => s(r(c), r(e)) >= Gp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const Bl = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Jp(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Qp({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function $p(e, t, r, a) {
  const s = (w, g) => {
    const x = w.rows[g];
    return qr(x, w.items, w.width, w.look).map(({ index: S, x: R, w: P, dy: T }) => ({
      index: S,
      x: R,
      y: x.top + T,
      w: P,
      h: x.height - T,
      top: x.top
    }));
  }, o = _n(e.rows, ...r), l = _n(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = tg(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), p = [], f = ({ x: w, w: g }) => w + g <= 0 || w >= e.width, v = (w, [g, x]) => w.top + w.height >= g && w.top <= x;
  for (const [w, g] of u) {
    if (!v(e.rows[w], r) && !v(t.rows[g], a)) continue;
    const x = s(e, w), S = s(t, g), R = Math.max(x[0].index, S[0].index), P = Math.min(x[x.length - 1].index, S[S.length - 1].index), T = (A, z) => A[z - A[0].index];
    for (const A of x) {
      const { index: z } = A, N = z >= R && z <= P, j = z < R ? R : P, C = N ? T(S, z) : ql(A, T(x, j), T(S, j));
      p.push({ index: z, a: A, b: C, only: N ? 0 : -1, fade: N || f(C) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: z } = A;
      if (z >= R && z <= P) continue;
      const N = z < R ? R : P, j = ql(A, T(S, N), T(x, N));
      p.push({ index: z, a: j, b: A, only: 1, fade: f(j) ? 0 : 1 });
    }
  }
  const m = (w, g, x, S, R) => {
    const [P, T] = Cs(w.rows, c, i);
    for (let A = P; A <= T; A++) {
      if (S.has(A) || !v(w.rows[A], x)) continue;
      const z = ng(w, g, S, A);
      for (const N of s(w, A)) {
        const j = z(N);
        p.push({ index: N.index, a: R < 0 ? N : j, b: R < 0 ? j : N, only: R, fade: R });
      }
    }
  };
  return m(e, t, r, u, -1), m(t, e, a, d, 1), p;
}
function Cs(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const c = o + l >> 1;
      e[c].to <= s ? o = c + 1 : l = c;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function eg(e, t, r) {
  let [a] = Cs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function tg(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Cs(e, r, a), [i, u] = Cs(t, r, a), d = [];
  for (let v = l, m = i; v <= c && m <= u; ) {
    const w = Math.min(e[v].to, t[m].to) - Math.max(e[v].from, t[m].from), g = Math.abs(e[v].top + e[v].height / 2 - s);
    w > 0 && d.push({ i: v, j: m, worth: w / (1 + 2 * g / o) }), e[v].to < t[m].to ? v++ : m++;
  }
  d.sort((v, m) => m.worth - v.worth);
  const p = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: v, j: m } of d)
    p.has(v) || f.has(m) || (p.set(v, m), f.set(m, v));
  return { ofA: p, ofB: f };
}
function ql(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function ng(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let v = a + f; e.rows[v] && Math.abs(v - a) < 12; v += f)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, p = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (f) => ({ ...f, y: f.y + p - c, top: f.top + p - c });
}
const Qr = 256, Hl = Qr * Qr / 2, ga = 256, rg = 128, ag = 64, Yl = 2, sg = 2, og = 5e3, lg = 8, ig = 16, cg = 4, ug = 5, Kl = 1, Ul = [4, 4, 4, 4, 3, 2], ro = 21, dg = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, fg = 12, hg = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, vg = `#version 300 es
#define SIDE ${Qr}.0
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * SIDE;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Wl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Gl(e, t, { x: r, y: a, w: s, h: o }) {
  return mc(e, t, s, o).map(({ rest: l }) => {
    const c = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - c,
      w: s * l.s,
      h: o * l.s,
      shown: c + 6
    };
  });
}
function pg(e, t, r, a, s) {
  const o = s ? r - t * (1 + Kl) : t * Kl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function gg(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, hg], [e.FRAGMENT_SHADER, vg]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function mg(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? gg(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), f = [];
  let v = 0, m = !1, w = !1;
  a.useProgram(o);
  const g = (ge) => a.getUniformLocation(o, ge), x = g("size"), S = g("from"), R = g("to"), P = g("turn"), T = g("spread"), A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const ge of Ul.keys())
    a.enableVertexAttribArray(ge), a.vertexAttribDivisor(ge, 1);
  a.enable(a.BLEND);
  const z = [];
  let N = 0, j = !1, C = 0, W = 0;
  function q() {
    for (; !w && !m && !j && N < Yl && N + z.length < Yl + sg; ) {
      const ge = t.next(ag);
      if (!ge.length) break;
      for (const Re of ge) d.add(Re);
      Z(ge);
    }
    w || N || z.length || (p.size && !m && !W && C < lg && (W = setTimeout(Q, og * 2 ** Math.min(C++, 4))), t.idle());
  }
  function Q() {
    clearTimeout(W), W = 0, j = !1;
    for (const ge of p) d.delete(ge);
    p.clear(), q();
  }
  async function Z(ge) {
    N++;
    try {
      const Re = await fetch("/g?s=" + ge.join("."));
      if (!Re.ok) throw new Error(String(Re.status));
      const Oe = new Uint8Array(await Re.arrayBuffer()), Ue = ge.filter((We, Ye) => Oe[Ye] === 1);
      Ue.length && (z.push({ hashes: Ue, data: Oe.subarray(ge.length) }), C = 0), ge.forEach((We, Ye) => Oe[Ye] === 1 || p.add(We));
    } catch {
      for (const Re of ge) p.add(Re);
      j = !0;
    }
    N--, !w && (z.length && me(), q());
  }
  const Me = [];
  let ie = 0;
  function me() {
    !ie && !w && (ie = requestAnimationFrame(se));
  }
  function se() {
    if (ie = 0, w) return;
    for (; Me.length && a.getSyncParameter(Me[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Me.shift());
    const ge = performance.now() + 2;
    let Re = !1;
    for (; z.length && !m && Me.length < cg && performance.now() < ge; ) {
      const Oe = z[0], Ue = v % ga;
      if (Ue === 0 && !Ae()) break;
      const We = Math.min(ig, Oe.hashes.length, ga - Ue);
      a.bindTexture(c, f[Math.floor(v / ga)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        Ue,
        Qr,
        Qr,
        We,
        l,
        Oe.data.subarray(0, We * Hl)
      );
      for (const Ye of Oe.hashes.splice(0, We))
        u.set(Ye, v++), Ce.has(Ye) && (ae = !0);
      Oe.data = Oe.data.subarray(We * Hl), Oe.hashes.length || z.shift(), Me.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Re = !0;
    }
    m && (z.length = 0), Re && t.arrived(), z.length && me(), q();
  }
  function Ae() {
    if (f.length >= rg)
      return m = !0, !1;
    const ge = a.createTexture();
    return a.bindTexture(c, ge), a.texStorage3D(c, 1, l, Qr, Qr, ga), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ge), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(ge), !0);
  }
  let oe = 0, re = 0, we = 0, G = 0, ve = !0;
  const Ce = /* @__PURE__ */ new Set();
  let ae = !1, Se = "";
  function je() {
    const ge = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ge === Se && !ve) return !1;
    Se = ge;
    const { rim: Re, ink: Oe, drops: Ue, shine: We, dim: Ye } = dg[Se];
    return a.uniform1f(g("px"), G), a.uniform4fv(g("rim"), Re), a.uniform3fv(g("shadow"), Oe), a.uniform3fv(g("drops"), Ue), a.uniform1f(g("shine"), We), a.uniform1f(g("dim"), Ye), !0;
  }
  function Ve(ge, Re, Oe) {
    Re === re && ge === we && Oe === G || (re = Re, we = ge, G = Oe, r.width = Math.round(ge * Oe), r.height = Math.round(Re * Oe), r.style.width = ge + "px", r.style.height = Re + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), ve = !0);
  }
  function _e({ rows: ge, items: Re, width: Oe, look: Ue, top: We, upward: Ye, vh: ct, whole: _t, between: at }) {
    if (w || Oe <= 0) return;
    const pt = window.devicePixelRatio || 1, Tt = Math.min(ct * ug, Math.ceil(_t), Math.floor(i / pt));
    if (r.hidden = Tt <= 0, r.hidden) return;
    Ve(Oe, Tt, pt), je() && (ve = !0);
    const Ct = pg(We, ct, re, _t, Ye), lt = We - oe < ct * (Ye ? 2 : 0.25) && oe > 0 || oe + re - We - ct < ct * (Ye ? 0.25 : 2) && oe + re < _t;
    if (!ve && (!lt || Ct === oe)) return;
    ve = !1, oe = Ct, r.style.transform = "translateY(" + oe + "px)", Ce.clear(), ae = !1;
    const I = [], K = at(oe, oe + re);
    for (let xe = K ? K[0] : 0; K && xe <= K[1]; xe++) {
      const { top: nt, height: Je } = ge[xe];
      for (const { index: Be, x: B, w: ue, dy: U } of qr(ge[xe], Re, Oe, Ue)) {
        const de = { x: B, y: nt + U, w: ue, h: Je - U };
        I.push({ index: Be, a: de, b: de, fade: 0 });
      }
    }
    const fe = Te(I, Re, Ue, oe, oe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, fe.data, a.STREAM_DRAW), X(fe);
  }
  function Te(ge, Re, Oe, Ue, We) {
    const Ye = G, ct = [[], []];
    let _t = 0;
    const at = (lt, I, K, fe, xe, nt, Je) => {
      let Be = u.get(lt.s);
      Be === void 0 && (Ce.add(lt.s), Be = u.get(I.s), lt = I);
      const B = Be === void 0 ? 0 : Math.floor(Be / ga), [ue, U] = Wl(lt, fe.w, fe.h), [de, ye] = fe === xe ? [ue, U] : Wl(lt, xe.w, xe.h), be = ct[Je ? 0 : 1][Math.max(0, nt)] ??= /* @__PURE__ */ new Map();
      let ke = be.get(B);
      ke || be.set(B, ke = []), ke.push(
        fe.x * Ye,
        (fe.y - Ue) * Ye,
        fe.w * Ye,
        fe.h * Ye,
        xe.x * Ye,
        (xe.y - We) * Ye,
        xe.w * Ye,
        xe.h * Ye,
        ue,
        U,
        de,
        ye,
        Be === void 0 ? -1 : Be % ga,
        (nt < 0 ? 3 : 5) * Ye,
        nt,
        Je,
        K[0],
        K[1],
        K[2],
        Math.min(fe.shown ?? fe.h, fe.h) * Ye,
        Math.min(xe.shown ?? xe.h, xe.h) * Ye
      ), _t++;
    };
    for (const { index: lt, a: I, b: K, fade: fe } of ge) {
      const xe = Re[lt], nt = u.has(xe.s) ? [0, 0, 0] : t.colour(xe);
      if (!nt) {
        Ce.add(xe.s);
        continue;
      }
      const Je = Po(Oe, xe);
      if (at(xe, xe, nt, I, K, Je.length ? 0 : -1, fe), !Je.length) continue;
      const Be = Gl(Oe, Je.length, I), B = I === K ? Be : Gl(Oe, Je.length, K);
      Je.forEach((ue, U) => at(ue, xe, nt, Be[U], B[U], U + 1, fe));
    }
    for (const lt of ct) lt.reverse();
    const pt = new Float32Array(_t * ro);
    let Tt = 0;
    for (const lt of ct.flat())
      for (const I of lt?.values() ?? [])
        pt.set(I, Tt), Tt += I.length;
    const Ct = ct.map(
      (lt) => lt.filter(Boolean).map(
        (I) => [...I].map(([K, fe]) => ({ texture: K, floats: fe.length }))
      )
    );
    return { data: pt, passes: Ct };
  }
  function X({ passes: ge }) {
    let Re = 0;
    for (const Oe of ge)
      for (const Ue of Oe) {
        Oe.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(T, fg * G), Le(Re, Ue.reduce((We, { floats: Ye }) => We + Ye, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(T, 0);
        for (const { texture: We, floats: Ye } of Ue)
          a.bindTexture(c, f[We] ?? null), Le(Re, Ye), Re += Ye;
      }
  }
  function Le(ge, Re) {
    let Oe = ge * 4;
    Ul.forEach((Ue, We) => {
      a.vertexAttribPointer(We, Ue, a.FLOAT, !1, ro * 4, Oe), Oe += Ue * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Re / ro);
  }
  const Ke = a.createBuffer();
  let tt = null;
  function Ge(ge, Re, Oe, { width: Ue, top: We, vh: Ye }) {
    if (w) return;
    const ct = window.devicePixelRatio || 1;
    r.hidden = !1, Ve(Ue, Math.max(re, Ye), ct), (We < oe || We + Ye > oe + re) && (oe = We < oe ? We : We + Ye - re, r.style.transform = "translateY(" + oe + "px)"), je(), ve = !0, a.bindBuffer(a.ARRAY_BUFFER, Ke), (tt?.near !== ge.near || ae) && (Ce.clear(), ae = !1, tt = { near: ge.near, set: Te(ge.near, ge.items, ge.look, ...ge.down) }, a.bufferData(a.ARRAY_BUFFER, tt.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Re[0] + We - oe) * ct), a.uniform1f(R, (Re[1] + We - oe) * ct), a.uniform1f(P, Oe), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((oe + re - We - Ye) * ct), r.width, Math.ceil(Ye * ct) + 1), X(tt.set), a.disable(a.SCISSOR_TEST);
  }
  function Ie() {
    tt = null, a.uniform1f(S, 0), a.uniform1f(P, 0), ve = !0;
  }
  function qe() {
    w = !0, clearTimeout(W), cancelAnimationFrame(ie), z.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (qe(), t.lost());
  }), e.prepend(r), {
    paint: _e,
    glide: Ge,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Ie,
    /** Whether a photograph's picture is here to draw. */
    has: (ge) => u.has(ge),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ge) => d.has(ge),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, j ? Q() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ve = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ae && (ve = !0), ae;
    },
    destroy() {
      qe(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Vl = 2500, bg = 6e4, Xl = 2, _g = 200, Zl = 0.5, wg = 2, yg = 2, xg = 3e3, kg = 4, Jl = 1, ao = 2, Ql = 4, Sg = 3e7, $l = 1.2, so = 110, Eg = 40, Mg = 2200, ei = 120, Tg = 450, Vn = /* @__PURE__ */ new WeakMap();
function Ag(e) {
  return Vn.get(e).photo.getBoundingClientRect();
}
function Rg(e) {
  const { cards: t } = Vn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Pg(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, p = 0, f = r.look ?? "plain", v = r.order ?? null, m = r.beside ?? !1, w = r.tall ?? nr, g = Va(w), x = 0, S = null, R = null, P = null, T = null, A = !1, z = !1, N = 0, j = 0, C = 0, W = r.onState || (() => {
  }), q = !0, Q = 0, Z = !1, Me = !1, ie = !1;
  function me(_) {
    if (N <= 0) return;
    const M = s.length, O = le ? le.began : g;
    if (p = Ro(s, a, p, N, _, f, v, m, O), s.length > M) {
      const H = s[s.length - 1];
      x = H.top + H.height + qt;
      for (const V of s.slice(M)) o.push(...Qs(V, a, N, f));
    }
    Ae();
  }
  function se() {
    if (R === null || A || N <= 0 || p >= R) return 0;
    const _ = s.length ? p / s.length : Math.max(1, N / g), M = s.length ? x / s.length : g + qt, O = Math.round((R - p) / _ * M);
    return Math.max(0, Math.min(O, Sg - x));
  }
  function Ae() {
    e.style.height = x + se() + "px", t.style.top = Math.max(0, x - 1) + "px";
  }
  function oe() {
    return window.scrollY - e.offsetTop;
  }
  function re(_) {
    for (const V of [i, c])
      for (let pe = V.length - 1; pe >= 0; pe--)
        if (V[pe].classList.contains("stacked") === _) return V.splice(pe, 1)[0];
    const M = document.createElement("div");
    M.className = _ ? "tile stacked" : "tile", M.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => M.classList.add("loaded")), H.addEventListener("error", () => M.classList.add("missing")), O.appendChild(H), M.appendChild(O), Vn.set(M, { img: H, photo: O, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function we(_, M, O = !1) {
    const H = Vn.get(M);
    for (const V of [H.img, ...H.cards.map((pe) => pe.firstChild)])
      V.complete || V.removeAttribute("src");
    if (H.asked = !1, M.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(_), H.kept = O && !M.contains(document.activeElement), H.kept) {
      i.push(M);
      return;
    }
    M.remove(), c.push(M);
  }
  function G(_) {
    const M = Vn.get(_);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((H) => H.firstChild.complete) && _.classList.add("dealt");
  }
  function ve(_, M) {
    const O = Vn.get(_);
    for (; O.cards.length < M; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        H.classList.add("in"), G(_);
      }), V.addEventListener("error", () => G(_)), H.appendChild(V), _.insertBefore(H, _.firstChild), H.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(H);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Ce(_, M, O, H, V) {
    const pe = Vn.get(_);
    O.length && ve(_, O.length), _.classList.remove("dealt"), pe.frames = O, pe.w = H, pe.h = V;
    for (const Pe of pe.cards)
      Pe.hidden || (Pe.hidden = !0, Pe.className = "print");
    pe.tally && (pe.tally.firstChild.data = String(M.n));
  }
  function ae(_, M) {
    const O = mc(f, _.frames.length, _.w, _.h);
    _.frames.forEach((H, V) => {
      const pe = _.cards[V];
      pe.dataset.id = String(H.id), pe.className = M ? "print" : "print prompt", pe.style.setProperty("--rest", Se(O[V].rest)), pe.style.setProperty("--open", Se(O[V].open)), pe.hidden = !1, pe.firstChild.src = "/t/" + H.s + ".webp";
    });
  }
  const Se = ({ y: _, s: M }) => `translateY(${_.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let je = 0;
  function Ve(_ = oe()) {
    if (clearTimeout(je), je = 0, f === "plain" || !q) return;
    const M = window.innerHeight, O = _ - M / 2, H = _n(s, O, O + M * 2);
    if (H)
      for (let V = s[H[0]].from; V < s[H[1]].to; V++) {
        const pe = Vn.get(l.get(V));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const Pe = l.get(V).classList.contains("backed");
        ae(pe, X === 0 && !pe.kept && !Pe && _t.has(V));
      }
  }
  let _e = 0, Te = 0, X = 0;
  function Le(_) {
    X < $l ? Ve(_) : (clearTimeout(je), je = setTimeout(() => {
      X = 0, Ve();
    }, so));
  }
  function Ke(_, M, O, H, V, pe) {
    let Pe = l.get(_);
    const rt = a[_];
    if (!Pe) {
      const Ze = Po(f, rt);
      Pe = re(Ze.length > 0), Pe.dataset.index = String(_);
      const ut = Vn.get(Pe).img;
      Ce(Pe, rt, Ze, H, V), ut.fetchPriority = pe ? "high" : "low", Pe.classList.remove("loaded", "missing"), ut.src = "/t/" + rt.s + ".webp";
      const Lt = d?.has(rt.s) ?? !1;
      Pe.classList.toggle("backed", Lt), Lt || u.push(_), r.fill && r.fill(Pe, rt), Pe.isConnected || e.appendChild(Pe), l.set(_, Pe);
    }
    Pe.style.width = H + "px", Pe.style.height = V + "px", Pe.style.transform = "translate(" + M + "px," + O + "px)";
  }
  function tt(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Ge(_, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (Vn.get(_).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function Ie() {
    C = 0;
    const _ = performance.now() + kg, M = [];
    for (const H of u) {
      const V = l.get(H);
      V && !V.classList.contains("loaded") && M.push(H);
    }
    M.sort((H, V) => Number(_t.has(V)) - Number(_t.has(H)));
    let O = 0;
    for (; O < M.length && performance.now() < _; ) {
      const H = M[O++];
      Ge(l.get(H), a[H]);
    }
    u.length = 0;
    for (const H of M.slice(O)) u.push(H);
    u.length && (C = requestAnimationFrame(Ie));
  }
  const qe = /* @__PURE__ */ new Map(), ge = [];
  let Re = "";
  function Oe(_, M) {
    const O = o.length ? _n(o, _ - M, _ + M * 2) : null, H = O ? O.join() : "";
    if (H !== Re) {
      Re = H;
      for (const [V, pe] of qe)
        O && V >= O[0] && V <= O[1] || (qe.delete(V), pe.remove(), ge.push(pe));
      for (let V = O?.[0] ?? 0; O && V <= O[1]; V++) {
        if (qe.has(V)) continue;
        const pe = o[V], Pe = ge.pop() ?? r.makeHead();
        Pe.dataset.head = String(V), Ue(Pe, pe), e.appendChild(Pe), qe.set(V, Pe);
      }
    }
  }
  function Ue(_, M) {
    _.style.width = M.w + "px", _.style.height = M.height + "px", _.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(_, M, Ye(M.at));
  }
  function We() {
    for (const _ of qe.values())
      _.remove(), ge.push(_);
    qe.clear(), o.length = 0, Re = "";
  }
  function Ye(_) {
    const M = er(a, _, v);
    let O = _ + 1;
    for (; O < a.length && er(a, O, v) === M; ) O++;
    return a.slice(_, O);
  }
  let ct = 0;
  const _t = /* @__PURE__ */ new Set();
  let at = 0, pt = 0;
  function Tt(_, M, O) {
    cancelAnimationFrame(at), at = 0;
    const H = O || !d ? 1 / 0 : performance.now() + yg, V = s[_[0]].from, pe = s[_[1]].to, Pe = [];
    for (const xt of l.keys()) (xt < V || xt >= pe) && Pe.push(xt);
    const rt = [];
    for (let xt = _[0]; xt <= _[1]; xt++) rt.push(xt);
    const Ze = window.innerHeight, ut = (xt) => xt.top < M + Ze && xt.top + xt.height > M, Lt = (xt) => ut(xt) ? 0 : xt.top < M === Z ? 1 : 2;
    rt.sort((xt, un) => Lt(s[xt]) - Lt(s[un]) || (Z ? un - xt : xt - un)), _t.clear();
    for (const xt of rt) {
      if (!ut(s[xt])) break;
      for (let un = s[xt].from; un < s[xt].to; un++) _t.add(un);
    }
    let Nn = !1, da = 0;
    const fa = !I(M, Ze);
    for (const xt of rt) {
      const un = s[xt];
      if (!(l.has(un.from) && l.has(un.to - 1))) {
        if (!(fa && ut(un)) && H < 1 / 0 && (Nn = da++ >= wg || performance.now() > H))
          break;
        for (let Na = un.from; Na < un.to && Pe.length; Na++) {
          const ss = Pe.pop();
          we(ss, l.get(ss), !0);
        }
        Ct(un, ut(un));
      }
    }
    for (const xt of i) xt.remove();
    for (c.push(...i.splice(0)); Pe.length && !(Nn ||= performance.now() > H); ) {
      const xt = Pe.pop();
      we(xt, l.get(xt));
    }
    Nn && (at = requestAnimationFrame(() => lt())), u.length && !C && (C = requestAnimationFrame(Ie));
  }
  function Ct(_, M) {
    for (const O of qr(_, a, N, f))
      Ke(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, M);
  }
  function lt(_ = !1) {
    if (!q || le) return;
    const M = window.innerHeight, O = window.scrollY, H = O - e.offsetTop, V = performance.now();
    if (O !== _e) {
      Z = O > 0 && O < _e;
      const ut = Math.max(1, V - Te);
      X += (Math.abs(O - _e) / ut - X) * (1 - Math.exp(-ut / Eg)), _e = Q = O, Te = V;
    } else V - Te >= so && (X = 0);
    d?.paint({
      rows: s,
      items: a,
      width: N,
      look: f,
      top: H,
      upward: Z,
      vh: M,
      whole: x,
      between: (ut, Lt) => _n(s, ut, Lt)
    }), Oe(H, M);
    const pe = I(H, M), Pe = pe ? Zl : Z ? ao : Jl, rt = pe ? Zl : Z ? Jl : ao, Ze = _n(s, H - M * Pe, H + M * (1 + rt));
    if (Ze) {
      if (O !== ct && (ct = O, ye = Z ? Math.max(0, s[Ze[0]].from - _g) : s[Ze[0]].from), clearTimeout(pt), !_ && X >= $l && pe) {
        clearTimeout(je), pt = setTimeout(lt, so);
        return;
      }
      Tt(Ze, H, _), Le(H);
    }
  }
  function I(_, M) {
    const O = d && _n(s, _, _ + M);
    if (!O) return !1;
    const H = s[O[0]].from, V = s[O[1]].to;
    let pe = 0;
    for (let Pe = H; Pe < V; Pe++) d.has(a[Pe].s) || pe++;
    return pe <= (V - H) * 0.1;
  }
  function K(_ = oe()) {
    return N <= 0 || !q ? !1 : x - (_ + window.innerHeight) < Vl;
  }
  function fe() {
    return r.readAhead && q && N > 0 && !A && a.length < bg;
  }
  function xe() {
    fe() ? Be(!0) : d ? d.load() : nt();
  }
  function nt() {
    for (let _ = 0; _ < Xl; _++) st();
  }
  let Je = Promise.resolve();
  function Be(_ = !1) {
    return z || A || ie || (z = !0, Je = ue(_)), Je;
  }
  function B(_) {
    typeof _.stacks == "number" ? (R = _.stacks, P = typeof _.total == "number" ? _.total : null, T = _.stacked ?? null) : typeof _.total == "number" && (R = _.total);
  }
  async function ue(_) {
    const M = j;
    let O = !1;
    W({ loading: !_, count: a.length, exhausted: A, total: R, tiles: P, stacked: T });
    try {
      do {
        const H = await r.fetchPage(S);
        if (M !== j) return;
        for (const V of H.photos) a.push(V);
        S = H.next, A = S === null, B(H), me(A), d?.spoil(), lt(), d?.load(), W({ loading: !_, count: a.length, exhausted: A, total: R, tiles: P, stacked: T });
      } while (!A && K());
    } catch (H) {
      O = !0, M === j && W({ error: String(H) });
    } finally {
      M === j && (z = !1, W({ loading: !1, count: a.length, exhausted: A, total: R, tiles: P, stacked: T }), O || xe());
    }
  }
  const U = /* @__PURE__ */ new Set();
  let de = 0, ye = 0;
  function be(_) {
    for (let M = 0; M < a.length; M++) {
      ye >= a.length && (ye = 0);
      const O = _(a[ye]);
      if (O) return O;
      ye++;
    }
    return null;
  }
  const ke = () => be(({ s: _ }) => U.has(_) || d?.has(_) ? null : _);
  function Ne(_) {
    const M = /* @__PURE__ */ new Set(), O = ({ s: pe }) => !M.has(pe) && !d.asked(pe), H = (pe) => O(pe) ? pe.s : null, V = (pe) => Po(f, pe).find(O)?.s;
    for (const pe of [H, V])
      for (let Pe; M.size < _ && (Pe = be(pe)); ) M.add(Pe);
    return [...M];
  }
  async function st() {
    if (!r.readAhead || de >= Xl) return;
    de++;
    let _ = 0;
    for (let M; q && !z && _ < 3 && (M = ke()) !== null; ) {
      U.add(M);
      try {
        await (await fetch("/t/" + M + ".webp", { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, U.delete(M), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    de--;
  }
  let ot = 0;
  function $e() {
    q && (Q = window.scrollY, !ot && (ot = requestAnimationFrame(() => {
      ot = 0;
      const _ = oe();
      lt(), yt && wr(), K(_) && Be();
    })));
  }
  let Xe = null;
  function He() {
    const _ = _n(s, oe(), oe() + window.innerHeight), M = [];
    if (_)
      for (const O of s.slice(_[0], _[1] + 1))
        for (let H = O.from; H < O.to; H++)
          M.push({ id: a[H].id, at: H, offset: O.top - oe() });
    return M;
  }
  function it() {
    if (Xe?.y === window.scrollY) return [Xe.anchor];
    const _ = He(), M = _.filter((O) => O.offset >= e.offsetTop);
    return M.length ? M : _;
  }
  function mt(_, M = null) {
    rr(), Et = null;
    const O = M ?? He();
    for (const [Pe, rt] of Array.from(l)) we(Pe, rt);
    s.length = 0, We(), u.length = 0, p = 0, x = 0, d?.spoil();
    const H = O.find((Pe) => Pe.offset >= e.offsetTop) ?? O[0];
    let V = Xe && Xe.y === window.scrollY ? Xe.anchor : H;
    if (_) {
      _();
      const Pe = new Map(a.flatMap((Ze, ut) => (Ze.m ?? [Ze]).map((Lt) => [Lt.id, ut]))), rt = O.filter((Ze) => Pe.has(Ze.id)).map((Ze) => ({ ...Ze, at: Pe.get(Ze.id), by: Math.abs(Pe.get(Ze.id) - Ze.at) }));
      V = rt.reduce((Ze, ut) => ut.by < Ze.by ? ut : Ze, rt[0]);
    }
    me(A);
    const pe = V && s.find((Pe) => Pe.to > V.at);
    pe && window.scrollY > 0 ? (window.scrollTo(0, pe.top + e.offsetTop - V.offset), Xe = { anchor: V, y: window.scrollY }) : Xe = null, lt(!0), r.laid?.(), K() && Be();
  }
  let le = null, Et = null;
  const It = () => q && d !== null && I(oe(), window.innerHeight);
  function Gt(_, M) {
    const O = _.rows.find((H) => H.to > M.at) ?? _.rows[_.rows.length - 1];
    return _.middle = M.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function en(_) {
    const M = -ne(_), O = _n(_.rows, M, M + window.innerHeight) ?? [0, 0], { from: H } = _.rows[O[0]], { to: V } = _.rows[O[1]];
    return (pe) => eg(Nt(pe).rows, H, V);
  }
  function Nt(_) {
    let M = le.views.get(_);
    if (M) return M;
    M = _ === le.began ? { rows: s, packed: p } : { rows: [] }, M.packed ??= Ro(M.rows, a, 0, N, A, f, v, m, _);
    const O = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: _, items: a, width: N, look: f, whole: O.top + O.height + qt }), le.views.set(_, Gt(M, le.anchor)), M;
  }
  function jt() {
    const _ = window.scrollY;
    if (!le && Et?.y === _) return Et.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [O] = _n(s, oe() + M, oe() + M), H = (pe) => Math.abs(pe.x + pe.w / 2 - N / 2), { index: V } = qr(s[O], a, N, f).reduce((pe, Pe) => H(Pe) < H(pe) ? Pe : pe);
    return { at: V, y: s[O].top + s[O].height / 2 - oe() };
  }
  function Vt(_) {
    const M = performance.now();
    if (!le) {
      const O = jt(), H = e.offsetTop;
      le = {
        began: g,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: g,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: M,
        head: H,
        foot: document.documentElement.scrollHeight - H - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(De)
      }, le.a = Nt(g), clearTimeout(pt), clearTimeout(je), cancelAnimationFrame(at);
    }
    le.dragged = M - le.since < ei, le.since = M, w = _, g = Va(_);
  }
  const ne = (_) => Qp({
    middle: _.middle,
    y: le.anchor.y,
    whole: _.whole,
    head: le.head,
    foot: A ? le.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ze(_) {
    const M = le.dragged && _ - le.since < ei;
    let O = M ? w : g;
    if (le.b && !M) {
      const { a: { size: H }, b: { size: V } } = le;
      if (O > Math.min(H, V) && O < Math.max(H, V)) {
        const pe = en(le.a);
        O = Bl(pe(g), pe(H), pe(V)) < 0.5 ? H : V;
      }
    }
    for (Object.assign(le, Zp(le, O, Math.min(40, _ - le.then), M), { then: _ }); ; ) {
      if (!le.b) {
        const { size: V, a: pe } = le;
        if (V === pe.size) return 0;
        const Pe = V > pe.size ? Math.max(V, O) : Math.min(V, O), rt = Fl(pe.size, Pe, M ? en(pe) : null);
        if (rt === null) return 0;
        le.b = Nt(rt);
      }
      const H = Bl(le.size, le.a.size, le.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (le.a = le.b), le.b = null;
    }
  }
  function De() {
    const _ = performance.now(), M = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - le.y) > M) {
      le.anchor = jt();
      for (const Lt of le.views.values()) Gt(Lt, le.anchor);
      le.near = le.ahead = null;
    } else O !== le.y && (le.anchor = { ...le.anchor, y: le.anchor.y - (O - le.y) });
    le.y = O;
    const H = ze(_), { a: V } = le, pe = le.b ?? V, Pe = [V, pe].map(ne), rt = (Lt) => Lt?.a === V && Lt.b === pe && Lt.spans.every(([Nn, da], fa) => -Pe[fa] >= Nn && M - Pe[fa] <= da);
    rt(le.near) ? le.b && Ht(M) : (le.near = rt(le.ahead) ? le.ahead : vt(V, pe, M), le.ahead = null, fn());
    const { near: Ze } = le, ut = O - le.head;
    e.classList.add("zooming"), d.glide(Ze, Pe.map((Lt, Nn) => Lt + Ze.down[Nn]), H, { width: N, top: ut, vh: M }), mr(Pe, H, ut), !le.b && le.size === g && _ - le.since > Tg ? ia() : le.frame = requestAnimationFrame(De);
  }
  function vt(_, M, O) {
    const H = O * 0.4, V = [_, M].map(ne).map((rt) => [-rt - H, O - rt + H]), pe = $p(_, M, V[0], V[1]), Pe = Ln(M, 1, pe);
    return _ !== M && Pe.push(...Ln(_, 0, pe)), { a: _, b: M, near: pe, items: a, look: f, down: V.map(([rt]) => rt), spans: V, signs: Pe };
  }
  function Ht(_) {
    if (le.ahead) return;
    const { a: M, b: O } = le, H = O.size > M.size ? 1 / 0 : 0;
    let V = !1;
    const pe = en(O), Pe = Fl(O.size, H, (rt) => le.views.has(rt) ? pe(rt) : V ? H : (V = !0, pe(rt)));
    Pe !== null && !V && (le.ahead = vt(O, Nt(Pe), _));
  }
  function fn() {
    for (const { el: _ } of le.signs) _.remove();
    le.signs = le.near.signs, e.append(...le.signs.map(({ el: _ }) => _));
  }
  function Ln(_, M, O) {
    const H = /* @__PURE__ */ new Map();
    for (const Ze of O)
      (M ? Ze.only >= 0 : Ze.only < 0) && H.set(Ze.index, Ze);
    const V = [];
    if (!H.size) return V;
    const pe = Math.max(...H.keys()), Pe = Math.min(...H.keys()), rt = _.rows.filter((Ze) => Ze.to > Pe && Ze.from <= pe);
    for (const Ze of rt.flatMap((ut) => Qs(ut, a, N, f))) {
      const ut = H.get(Ze.at);
      if (!ut) continue;
      const Lt = r.makeHead();
      Lt.classList.add("adrift"), Ue(Lt, Ze);
      const Nn = M ? ut.b : ut.a;
      V.push({ el: Lt, box: ut, right: Ze.x - Nn.x, down: Ze.top - Nn.top });
    }
    return V;
  }
  function mr(_, M, O) {
    for (const { el: H, box: V, right: pe, down: Pe } of le.signs) {
      const rt = V.a.top + _[0], Ze = V.a.x + (V.b.x - V.a.x) * M + pe, ut = rt + (V.b.top + _[1] - rt) * M + Pe + O;
      H.style.transform = "translate(" + Ze.toFixed(2) + "px," + ut.toFixed(2) + "px)", V.only && (H.style.opacity = Jp(V.only, M).toFixed(3));
    }
  }
  function rr() {
    if (le) {
      cancelAnimationFrame(le.frame);
      for (const { el: _ } of le.signs) _.remove();
      le = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function ia() {
    const { a: _, anchor: M } = le, O = Math.round(le.head - ne(_));
    if (rr(), _.rows !== s) {
      for (const [H, V] of Array.from(l)) we(H, V);
      We(), u.length = 0, s.length = 0;
      for (const H of _.rows) {
        s.push(H);
        for (const V of Qs(H, a, N, f)) o.push(V);
      }
      p = _.packed, x = _.whole, me(A);
    }
    if (Xe = null, !q) {
      Q = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), _e = Q = window.scrollY, Te = performance.now(), X = 0, Et = { anchor: M, y: window.scrollY }, lt(), r.laid?.(), K() && Be();
  }
  function br() {
    le && (le.a = Nt(g), ia());
  }
  async function cn() {
    const _ = ++j;
    z = !0, W({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const rt = _n(s, oe(), oe() + window.innerHeight * (1 + ao));
      return rt ? s[rt[1]].to : 0;
    }, O = [], H = /* @__PURE__ */ new Map(), V = () => {
      if (!ie || window.scrollY <= 0) return O.length >= M();
      const rt = it(), Ze = rt.filter((ut) => H.has(ut.id)).map((ut) => H.get(ut.id));
      return Ze.length * 2 > rt.length && O.length >= Math.max(...Ze) + 2 * He().length;
    };
    let pe = null, Pe = !1;
    try {
      do {
        const Ze = await r.fetchPage(pe);
        if (_ !== j) return;
        for (const ut of Ze.photos) {
          if (ie) for (const Lt of ut.m ?? [ut]) H.set(Lt.id, O.length);
          O.push(ut);
        }
        pe = Ze.next, B(Ze);
      } while (pe !== null && !V());
      const rt = ie ? it() : null;
      ie = !1, z = !1, S = pe, A = pe === null, mt(() => {
        a.length = 0;
        for (const Ze of O) a.push(Ze);
      }, rt);
    } catch (rt) {
      Pe = !0, _ === j && W({ error: String(rt) });
    } finally {
      _ === j && (Pe && (z = !1), W({ loading: !1, count: a.length, exhausted: A, total: R, tiles: P, stacked: T }), Pe || xe());
    }
  }
  function Yt() {
    if (!q) return;
    const _ = e.clientWidth;
    _ === N || _ <= 0 || (N = _, mt());
  }
  let On = !1, yt = null, ar = 0, pn = null, _r = !1;
  function zn(_, M) {
    const O = e.getBoundingClientRect();
    return { x: _ - O.left, y: M - O.top };
  }
  function sr(_) {
    pn || (pn = document.createElement("div"), pn.className = "marquee", e.appendChild(pn)), pn.hidden = !1, pn.style.width = _.right - _.left + "px", pn.style.height = _.bottom - _.top + "px", pn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function wr() {
    if (!yt) return;
    const { x: _, y: M } = zn(yt.cx, yt.cy);
    if (!yt.live) {
      if (Math.abs(_ - yt.ax) < Ql && Math.abs(M - yt.ay) < Ql) return;
      yt.live = !0, r.sweepStart(yt.index === null ? null : a[yt.index], yt.index);
    }
    const O = {
      left: Math.min(yt.ax, _),
      right: Math.max(yt.ax, _),
      top: Math.min(yt.ay, M),
      bottom: Math.max(yt.ay, M)
    };
    sr(O), r.sweepMove($s(s, a, N, O, f).map((H) => a[H]));
  }
  function ca(_) {
    if (br(), _r = !1, !On || _.button !== 0 || _.shiftKey) return;
    const { x: M, y: O } = zn(_.clientX, _.clientY), V = $s(s, a, N, { left: M, top: O, right: M, bottom: O }, f);
    yt = {
      ax: M,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: V.length ? V[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Hr), window.addEventListener("pointerup", Un), window.addEventListener("pointercancel", Un);
  }
  function Hr(_) {
    yt && (yt.cx = _.clientX, yt.cy = _.clientY, !ar && (ar = requestAnimationFrame(() => {
      ar = 0, wr();
    })));
  }
  function Un(_) {
    if (!yt) return;
    window.removeEventListener("pointermove", Hr), window.removeEventListener("pointerup", Un), window.removeEventListener("pointercancel", Un), cancelAnimationFrame(ar), ar = 0, yt.cx = _.clientX, yt.cy = _.clientY, wr();
    const M = yt.live;
    yt = null, pn && (pn.hidden = !0), M && (_r = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ca);
  function Yr(_) {
    const M = _.target.closest(".tile");
    if (M || !d) return M;
    const { x: O, y: H } = zn(_.clientX, _.clientY), [V] = $s(s, a, N, { left: O, top: H, right: O, bottom: H }, f);
    return V === void 0 ? null : (lt(!0), l.get(V) ?? null);
  }
  function Ca(_) {
    if (_r) {
      _r = !1;
      return;
    }
    const M = _.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], _);
      return;
    }
    const O = Yr(_);
    if (!O || !e.contains(O)) return;
    const H = Number(O.dataset.index), V = a[H];
    V && r.activate && r.activate(V, _, O, H);
  }
  e.addEventListener("click", Ca);
  function ua(_) {
    const M = Vn.get(_.target.closest(".tile"));
    for (const O of M?.cards ?? []) O.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ua);
  function La(_) {
    const M = r.menu && Yr(_);
    if (!M) return;
    const O = Number(M.dataset.index);
    a[O] && r.menu(a[O], _, M, O);
  }
  e.addEventListener("contextmenu", La), window.addEventListener("scroll", $e, { passive: !0 });
  let Kr = 0;
  const rs = new ResizeObserver(() => {
    clearTimeout(Kr), Kr = setTimeout(Yt, 100);
  });
  rs.observe(e);
  const as = new IntersectionObserver(
    (_) => {
      q && _.some((M) => M.isIntersecting) && Be();
    },
    { rootMargin: "0px 0px " + Vl + "px 0px" }
  );
  as.observe(t);
  let Bs = 3, Oa = 0;
  function za() {
    !r.readAhead || Bs-- <= 0 || (d = mg(e, {
      next: (_) => q ? Ne(_) : [],
      colour: tt,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: nt,
      lost: () => {
        d = null, rr(), mt(), xe(), Oa = setTimeout(() => {
          za(), xe();
        }, xg);
      }
    }));
  }
  return N = e.clientWidth, Be(), za(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, M = !1) {
      j++, rr(), v = _, m = M, z = !1, ie = !1;
      for (const [O, H] of Array.from(l)) we(O, H);
      a.length = 0, s.length = 0, We(), u.length = 0, p = 0, x = 0, Xe = Et = null, S = null, R = null, P = null, T = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), Be();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const M = typeof _ == "number" ? _ : null;
      M !== R && (R = M, Ae(), W({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, M] of qe) r.fillHead(M, o[_], Ye(o[_].at));
      if (r.fill)
        for (const [_, M] of l) r.fill(M, a[_]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, M = w, O = v, H = m) {
      const V = _ === f && O === v && H === m;
      if (!(V && M === w)) {
        if (V && (le || It())) {
          Vt(M);
          return;
        }
        f = _, w = M, g = Va(M), v = O, m = H, N = e.clientWidth, mt(), xe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== q && (q = _, br(), clearTimeout(je), _ && (window.scrollTo(0, Q), Yt(), lt(!0), Me ? this.refresh() : K() ? Be() : xe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Me = !q, Me ? Promise.resolve() : (Je = cn(), Je);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ie = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const M = (H) => H.id === _ || H.m?.some((V) => V.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (M(a[O])) return O;
        if (A) return -1;
        const H = a.length;
        if (await Be(), a.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      le && (br(), lt(!0));
      const M = l.get(_);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), Mg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (br(); _ >= p && !A; ) {
        const V = p;
        if (await Be(), p === V) break;
      }
      const M = s.find((V) => V.to > _);
      if (!M) return null;
      const O = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - O)), lt(!0);
      const H = l.get(_);
      return H ? { item: a[_], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: br,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      On = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const M = j, O = er(a, _, v);
      let H = _;
      for (; H > 0 && er(a, H - 1, v) === O; ) H--;
      for (; ; ) {
        const V = Ye(H), pe = a.length;
        if (A || H + V.length < pe - Fs) return { from: H, day: O, items: V };
        if (await Be(), M !== j || a.length === pe) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, M) {
      return a.slice(Math.min(_, M), Math.max(_, M) + 1);
    },
    destroy() {
      j++, q = !1, e.removeEventListener("click", Ca), e.removeEventListener("pointerover", ua), e.removeEventListener("contextmenu", La), clearTimeout(je), e.removeEventListener("pointerdown", ca), window.removeEventListener("pointermove", Hr), window.removeEventListener("pointerup", Un), window.removeEventListener("pointercancel", Un), window.removeEventListener("scroll", $e), rs.disconnect(), as.disconnect(), clearTimeout(Kr), clearTimeout(pt), clearTimeout(Oa), cancelAnimationFrame(at), cancelAnimationFrame(C), rr(), d?.destroy(), cancelAnimationFrame(ar), pn?.remove();
    }
  };
}
var Cg = /* @__PURE__ */ L('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function ti(e, t) {
  kt(t, !0);
  let r = ce(t, "key", 3, ""), a = ce(t, "grouped", 3, ""), s = ce(t, "total", 3, null), o = ce(t, "triage", 3, !1), l = ce(t, "look", 3, "plain"), c = ce(t, "tall", 3, nr), i = ce(t, "active", 3, !0), u = ce(t, "dated", 3, null), d = ce(t, "dates", 3, "above"), p = ce(t, "excludedDirs", 19, () => []), f = ce(t, "selecting", 3, !1), v = ce(t, "selectedKeys", 19, () => []), m = ce(t, "onActivate", 3, () => {
  }), w = ce(t, "onMenu", 3, null), g = ce(t, "onDay", 3, () => {
  }), x = ce(t, "onOverride", 3, async () => null), S = ce(t, "onExcludeFolder", 3, () => {
  }), R = ce(t, "onState", 3, () => {
  }), P = ce(t, "onSweepStart", 3, () => {
  }), T = ce(t, "onSweepMove", 3, () => {
  }), A = ce(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ J(null), N = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), C = null, W = "", q = "";
  const Q = /* @__PURE__ */ D(() => new Set(v())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function Me(B) {
    const ue = B.toLowerCase().startsWith(Ta.toLowerCase()) ? B.slice(Ta.length + 1) : B;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function ie(B) {
    const ue = document.createElement("div");
    ue.className = "tile-path", B.appendChild(ue);
    const U = document.createElement("button");
    U.className = "chip", U.type = "button", B.appendChild(U);
    const de = document.createElement("button");
    de.className = "dirchip", de.type = "button", de.textContent = "Exclude folder", B.appendChild(de);
  }
  function me(B, ue) {
    const U = B.querySelector(".tile-path");
    U && (U.textContent = ue.p ? Me(ue.p) : "");
    const de = B.querySelector(".dirchip");
    if (de) {
      const be = fc(ue.p ?? ""), ke = be !== "" && Go(p(), be);
      de.hidden = be === "", de.disabled = ke, de.dataset.state = ke ? "exclude" : "none", de.title = ke ? `Already excluded: ${be}` : `Exclude everything in ${be}, subfolders too`;
    }
    const ye = B.querySelector(".chip");
    ye && (ye.dataset.state = ue.o || "none", ye.textContent = ue.o === "exclude" ? "Excluded" : ue.o === "include" ? "Kept" : "Exclude this file", ye.title = ue.o === "exclude" ? "You excluded this file. Click to keep it" : ue.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ D(() => d() === "off" ? null : u()), Ae = /* @__PURE__ */ D(() => d() === "beside"), oe = Dp();
  let re = !0, we = !1;
  function G() {
    if (re && n(z).clientWidth > 0) {
      const B = Va(c());
      oe.update(C.itemsBetween(0, 1 / 0), n(z).clientWidth, l(), we, n(se), n(Ae), B), re = !1;
    }
    return oe;
  }
  const ve = (B) => i() ? G().dayAt(B) : void 0;
  let Ce = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ae() {
    re = !0, n(se) && requestIdleCallback(() => {
      n(z) && n(se) && y(Ce, G() && we ? oe.months() : []);
    });
  }
  let Se = null;
  function je(B) {
    const ue = B.target.closest(".tile");
    if (!ue || B.ctrlKey || B.altKey || B.metaKey) return;
    const U = Number(ue.dataset.index);
    if (B.key === "Tab" && B.shiftKey) {
      n(j).tabIndex = -1, setTimeout(() => n(j).tabIndex = 0);
      return;
    }
    if (B.key === "Enter" || B.key === " " && f()) {
      B.preventDefault(), B.repeat || m()(C.at(U).item, ue, U, B.shiftKey);
      return;
    }
    const de = G().step(U, B.key, window.innerHeight - n(z).offsetTop, Se);
    de && (B.preventDefault(), Se = de.goal, de.at !== U && Ve(de.at));
  }
  async function Ve(B) {
    _e(B), C.at(B).tile || await C.walkTo(B), C.focus(B);
  }
  function _e(B) {
    const { top: ue, height: U, lead: de } = oe.rowOf(B), ye = ue - de, be = U + de, ke = f() ? 78 : 14, Ne = ye + be + n(z).offsetTop + ke - window.innerHeight;
    window.scrollY > ye ? window.scrollTo(0, ye) : window.scrollY < Ne && window.scrollTo(0, Ne);
  }
  function Te() {
    C.finishZoom();
    const B = G().firstBelow(window.scrollY);
    B >= 0 && Ve(B);
  }
  function X(B) {
    const ue = B.target.closest(".tile"), U = ue && C.at(Number(ue.dataset.index)).item;
    if (!U) return;
    const de = U.d ? Nr(U.d) : "No date";
    ue.setAttribute("role", "button"), ue.setAttribute("aria-label", U.n > 1 ? `${de}, stack of ${U.n}` : de);
  }
  function Le() {
    n(j).tabIndex = 0, n(j).addEventListener("focus", Te), n(z).addEventListener("keydown", je), n(z).addEventListener("pointerdown", () => Se = null), n(z).addEventListener("focusin", X);
  }
  function Ke(B) {
    const ue = document.createElement("span");
    ue.className = "tick", B.appendChild(ue);
  }
  function tt(B, ue) {
    B.dataset.selected = n(Q).has(Ps(ue)) ? "on" : "off";
  }
  function Ge() {
    const B = document.createElement("div");
    B.className = "day", B.setAttribute("role", "heading"), B.setAttribute("aria-level", "2");
    const ue = document.createElement("button");
    ue.type = "button", ue.className = "day-name", ue.tabIndex = -1;
    const U = document.createElement("button");
    return U.type = "button", U.className = "day-all", U.tabIndex = -1, B.append(ue, U), B;
  }
  function Ie(B, ue, U, de) {
    const ye = Cd(ue, U);
    B.replaceChildren(...["date", "weekday", "month", "year"].map((be) => {
      const ke = document.createElement("span");
      return ke.className = be, ke.textContent = ye[be], ke;
    })), B.classList.toggle("first", U), B.classList.toggle("leads", de);
  }
  function qe(B, { day: ue, month: U, w: de, beside: ye, leads: be }, ke) {
    B.classList.toggle("beside", ye === !0);
    const [Ne, st] = B.children;
    ye ? Ie(Ne, ue, U, be) : Ne.replaceChildren(...Ld(ue, U, de).flatMap(([He, it], mt) => {
      const le = document.createElement("strong");
      return le.textContent = He, [mt ? " · " : "", le, it && " " + it];
    }));
    const ot = ue ? Nr(ue) : "No date";
    Ne.title = f() || !ue ? "" : `See only ${ot}`;
    const $e = f() ? ke.filter((He) => n(Q).has(Ps(He))).length : 0, Xe = $e ? $e === ke.length ? "all" : "some" : "none";
    st.dataset.state = Xe, st.title = Xe === "all" ? "Deselect the whole day" : "Select the whole day", st.setAttribute("aria-label", `Select the whole day, ${ot}`), st.setAttribute("aria-pressed", Xe === "some" ? "mixed" : String(Xe === "all"));
  }
  Tn(() => (C = Pg(n(z), n(N), {
    fetchPage: (B) => t.fetchPage(B),
    thumbHash: oc,
    average: kf,
    readAhead: !o(),
    extend: o() ? ie : Ke,
    fill: o() ? me : tt,
    look: Jt(() => l()),
    tall: Jt(() => c()),
    order: Jt(() => n(se)),
    beside: Jt(() => n(Ae)),
    makeHead: Ge,
    fillHead: qe,
    head: ({ day: B, at: ue }, U) => {
      U.target.closest(".day-all, .day-name") && g()(B, ue);
    },
    laid: ae,
    menu: w() ? (B, ue, U, de) => {
      ue.preventDefault(), w()(B, U, de, ue.clientX, ue.clientY);
    } : null,
    onState: (B) => {
      we = B.exhausted ?? we, ae(), R()(B);
    },
    sweepStart: (B, ue) => P()(B, ue),
    sweepMove: (B) => T()(B),
    sweepEnd: () => A()(),
    activate: async (B, ue, U, de) => {
      if (ue.target.closest(".dirchip")) {
        S()(B);
        return;
      }
      if (!ue.target.closest(".chip")) {
        m()(B, U, de, ue.shiftKey);
        return;
      }
      const ye = Z[B.o ?? "null"];
      B.o = await x()(B, ye), me(U, B);
    }
  }), W = r(), q = a(), C.setSweeping(f()), C.setActive(i()), o() || Le(), () => C?.destroy())), At(() => {
    C?.setSweeping(f());
  }), At(() => {
    const B = r(), ue = a(), U = s(), de = i(), ye = l(), be = c(), ke = n(se), Ne = n(Ae);
    C && (C.setActive(de), de && (re = !0, B !== W ? (W = B, y(Ce, []), C.setLook(ye, be), C.reset(ke, Ne)) : (C.setLook(ye, be, ke, Ne), ue !== q && C.regroup()), q = ue, U !== null && C.setTotal(U)));
  });
  function ge() {
    C?.finishZoom();
  }
  function Re(B) {
    return C?.walkTo(B);
  }
  function Oe() {
    return C?.refresh();
  }
  function Ue(B) {
    return C?.at(B);
  }
  function We(B) {
    C?.focus(B);
  }
  async function Ye(B) {
    return await C?.indexOf(B) ?? -1;
  }
  function ct(B) {
    C?.flash(B);
  }
  function _t(B, ue) {
    return C?.itemsBetween(B, ue) ?? [];
  }
  async function at(B) {
    return await C?.dayAround(B) ?? { from: B, day: null, items: [] };
  }
  let pt = "";
  At(() => {
    const B = p().join(`
`);
    !C || B === pt || (pt = B, C.refill());
  });
  let Tt = null, Ct = !1;
  At(() => {
    const B = v(), ue = f();
    !C || B === Tt && ue === Ct || (Tt = B, Ct = ue, C.refill());
  });
  var lt = {
    finishZoom: ge,
    walkTo: Re,
    refresh: Oe,
    tileAt: Ue,
    focusTile: We,
    indexOf: Ye,
    flash: ct,
    itemsBetween: _t,
    dayAround: at
  }, I = Cg();
  zt("resize", dn, () => re = !0);
  var K = et(I);
  {
    var fe = (B) => {
      {
        let ue = /* @__PURE__ */ D(() => !i());
        Kp(B, {
          dayAt: ve,
          get months() {
            return n(Ce);
          },
          get hidden() {
            return n(ue);
          }
        });
      }
    };
    $(K, (B) => {
      n(se) && B(fe);
    });
  }
  var xe = b(K, 2);
  Mn(xe, (B) => y(j, B), () => n(j));
  var nt = b(xe, 2);
  let Je;
  var Be = h(nt);
  return Mn(Be, (B) => y(N, B), () => n(N)), Mn(nt, (B) => y(z, B), () => n(z)), Y(() => {
    he(xe, "hidden", !i()), Je = Fe(nt, 1, "canvas", null, Je, { selecting: f() }), he(nt, "hidden", !i());
  }), k(e, I), St(lt);
}
const yc = "photos.stack", ni = { on: !0, level: null };
function Lg(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ni };
  }
  return t === null || typeof t != "object" ? { ...ni } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Og() {
  return Lg(localStorage.getItem(yc));
}
function ri({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(yc, JSON.stringify(r)), r;
}
function zg(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ai(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Ng = /* @__PURE__ */ L('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ig = /* @__PURE__ */ L('<th class="num svelte-1v3p82v"> </th>'), jg = /* @__PURE__ */ Cn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Dg = /* @__PURE__ */ L('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Fg = /* @__PURE__ */ Cn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Bg = /* @__PURE__ */ L('<button type="button" class="pick svelte-1v3p82v"> </button>'), qg = /* @__PURE__ */ L('<td class="num svelte-1v3p82v"> </td>'), Hg = /* @__PURE__ */ L('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Yg = /* @__PURE__ */ L('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Kg(e, t) {
  kt(t, !0);
  let r = ce(t, "rows", 19, () => []), a = ce(t, "rules", 19, () => []), s = ce(t, "root", 3, null), o = ce(t, "picked", 3, null), l = ce(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ D(() => t.screen.rule !== !1);
  function i(m) {
    const w = t.screen.id === 0 && a().find((g) => g.predicate === m.key)?.term;
    return w ? Ts(w) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ D(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : hc(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = $n(), f = et(p);
  {
    var v = (m) => {
      var w = Yg(), g = h(w), x = h(g), S = h(x);
      {
        var R = (j) => {
          var C = Ng();
          k(j, C);
        };
        $(S, (j) => {
          n(c) && j(R);
        });
      }
      var P = b(S), T = h(P), A = b(P, 3);
      {
        var z = (j) => {
          var C = Ig(), W = h(C);
          Y(() => F(W, t.screen.heading[1])), k(j, C);
        };
        $(A, (j) => {
          t.screen.heading[1] && j(z);
        });
      }
      var N = b(g);
      gt(N, 21, r, Xn, (j, C, W) => {
        const q = /* @__PURE__ */ D(() => n(u).get(n(C).key));
        var Q = Hg();
        let Z;
        var Me = h(Q);
        {
          var ie = (_e) => {
            const Te = /* @__PURE__ */ D(() => l().has(n(C).key));
            var X = Dg(), Le = h(X);
            let Ke;
            var tt = h(Le);
            {
              var Ge = (Ie) => {
                var qe = jg();
                k(Ie, qe);
              };
              $(tt, (Ie) => {
                n(Te) && Ie(Ge);
              });
            }
            Y(
              (Ie) => {
                Ke = Fe(Le, 1, "check svelte-1v3p82v", null, Ke, { on: n(Te) }), he(Le, "aria-checked", n(Te)), he(Le, "aria-label", `Tick ${Ie ?? ""}`);
              },
              [() => i(n(C))]
            ), ee("click", Le, (Ie) => {
              Ie.stopPropagation(), t.oncheck(n(C), W, Ie.shiftKey);
            }), k(_e, X);
          };
          $(Me, (_e) => {
            n(c) && _e(ie);
          });
        }
        var me = b(Me), se = h(me), Ae = h(se);
        {
          var oe = (_e) => {
            var Te = Fg(), X = h(Te);
            Y(() => {
              he(Te, "aria-label", d[n(q)]), he(X, "d", n(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(_e, Te);
          };
          $(Ae, (_e) => {
            n(q) && _e(oe);
          });
        }
        var re = b(se, 2);
        {
          var we = (_e) => {
            var Te = Bg(), X = h(Te);
            Y(
              (Le) => {
                he(Te, "aria-pressed", o() === n(C).key), F(X, Le);
              },
              [() => i(n(C))]
            ), k(_e, Te);
          }, G = (_e) => {
            var Te = rn();
            Y((X) => F(Te, X), [() => i(n(C))]), k(_e, Te);
          };
          $(re, (_e) => {
            t.screen.sheet !== !1 ? _e(we) : _e(G, -1);
          });
        }
        var ve = b(me), Ce = h(ve), ae = b(ve), Se = h(ae), je = b(ae);
        {
          var Ve = (_e) => {
            var Te = qg(), X = h(Te);
            Y(() => F(X, n(C).detail ?? "")), k(_e, Te);
          };
          $(je, (_e) => {
            t.screen.heading[1] && _e(Ve);
          });
        }
        Y(
          (_e, Te) => {
            Z = Fe(Q, 1, "svelte-1v3p82v", null, Z, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), Fe(se, 1, `mark ${n(q) ?? "" ?? ""}`, "svelte-1v3p82v"), he(se, "title", d[n(q)] ?? ""), F(Ce, _e), F(Se, Te);
          },
          [() => ft(n(C).paths), () => Pn(n(C).bytes)]
        ), ee("click", Q, () => t.onpick(n(C))), k(j, Q);
      }), Y(() => F(T, t.screen.heading[0] ?? "")), k(m, w);
    };
    $(f, (m) => {
      r().length && m(v);
    });
  }
  k(e, p), St();
}
Pt(["click"]);
var Ug = /* @__PURE__ */ Cn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Wg = /* @__PURE__ */ L('<button class="menu svelte-1q6vvua"> </button>'), Gg = /* @__PURE__ */ L('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Vg = /* @__PURE__ */ L('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function si(e, t) {
  kt(t, !0);
  let r = ce(t, "error", 3, !1), a = ce(t, "action", 3, null), s = ce(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  Tn(() => (i(), c));
  var u = Vg();
  let d;
  var p = h(u);
  {
    var f = (R) => {
      var P = Ug();
      k(R, P);
    };
    $(p, (R) => {
      r() && R(f);
    });
  }
  var v = b(p, 2), m = h(v), w = b(v, 2);
  {
    var g = (R) => {
      var P = Wg(), T = h(P);
      Y(() => F(T, a().label)), ee("click", P, () => {
        a().run(), s()();
      }), k(R, P);
    };
    $(w, (R) => {
      a() && R(g);
    });
  }
  var x = b(w, 2);
  {
    var S = (R) => {
      var P = Gg();
      ee("click", P, () => s()()), k(R, P);
    };
    $(x, (R) => {
      r() && R(S);
    });
  }
  an(u, (R) => on?.(R)), Y(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), F(m, t.text);
  }), zt("pointerenter", u, c), zt("pointerleave", u, i), ee("focusin", u, c), ee("focusout", u, i), Fr(1, u, () => Ms, () => ({ duration: 180 })), Fr(2, u, () => Ms, () => ({ duration: 120 })), k(e, u), St();
}
Pt(["focusin", "focusout", "click"]);
var Xg = /* @__PURE__ */ Cn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Zg = /* @__PURE__ */ L('<button class="twisty svelte-pucy57"><!></button>'), Jg = /* @__PURE__ */ L('<span class="twisty svelte-pucy57"></span>'), Qg = /* @__PURE__ */ L('<span class="name root svelte-pucy57"> </span>'), $g = /* @__PURE__ */ L('<button class="name svelte-pucy57"> </button>'), e1 = /* @__PURE__ */ L('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), t1 = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), n1 = /* @__PURE__ */ L('<div class="note svelte-pucy57"> </div>'), r1 = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), a1 = /* @__PURE__ */ L('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), s1 = /* @__PURE__ */ L('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function o1(e, t) {
  kt(t, !0);
  let r = ce(t, "version", 3, 0), a = ce(t, "excludedDirs", 19, () => []), s = ce(t, "picked", 3, null), o = ce(t, "busy", 3, !1), l = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Set()));
  async function d(x) {
    y(i, new Set(n(i)).add(x), !0);
    const S = await t.onload(x), R = new Map(n(l)), P = new Set(n(u));
    S ? (R.set(x, S), P.delete(x)) : P.add(x), y(l, R, !0), y(u, P, !0), y(i, new Set([...n(i)].filter((T) => T !== x)), !0);
  }
  function p(x) {
    if (n(c).has(x)) {
      y(c, new Set([...n(c)].filter((S) => S !== x)), !0);
      return;
    }
    y(c, new Set(n(c)).add(x), !0), n(l).has(x) || d(x);
  }
  let f = -1;
  At(() => {
    const x = r();
    if (x !== f) {
      f = x, n(c).has(t.root) || y(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const v = /* @__PURE__ */ D(() => {
    const x = [], S = (A, z, N, j, C, W) => {
      const q = n(l).get(A), Q = n(c).has(A);
      if (x.push({
        key: A,
        name: z,
        depth: N,
        paths: j,
        bytes: C,
        deeper: W,
        expanded: Q,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: n(i).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Go(a(), A)
      }), !(!Q || !q))
        for (const Z of q.children)
          S(Z.path, Z.name, N + 1, Z.paths, Z.bytes, Z.deeper);
    }, R = n(l).get(t.root), P = R ? R.children.reduce((A, z) => A + z.paths, 0) + R.here.paths : 0, T = R ? R.children.reduce((A, z) => A + z.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, P, T, !0), x;
  }), m = 8;
  var w = s1(), g = b(h(w), 2);
  gt(g, 17, () => n(v), (x) => x.key, (x, S) => {
    var R = a1(), P = et(R);
    let T;
    var A = h(P);
    let z;
    var N = b(A, 2);
    {
      var j = (ae) => {
        var Se = Zg(), je = h(Se);
        {
          var Ve = (Te) => {
            var X = rn("…");
            k(Te, X);
          }, _e = (Te) => {
            var X = Xg(), Le = h(X);
            Y(() => he(Le, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Te, X);
          };
          $(je, (Te) => {
            n(S).loading ? Te(Ve) : Te(_e, -1);
          });
        }
        Y(() => {
          he(Se, "aria-expanded", n(S).expanded), he(Se, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), he(Se, "title", n(S).expanded ? "Close" : "Open");
        }), ee("click", Se, () => p(n(S).key)), k(ae, Se);
      }, C = (ae) => {
        var Se = Jg();
        k(ae, Se);
      };
      $(N, (ae) => {
        n(S).deeper ? ae(j) : ae(C, -1);
      });
    }
    var W = b(N, 2);
    {
      var q = (ae) => {
        var Se = Qg(), je = h(Se);
        Y(() => F(je, n(S).key)), k(ae, Se);
      }, Q = (ae) => {
        var Se = $g(), je = h(Se);
        Y(() => {
          he(Se, "title", `Show the kept files in ${n(S).key ?? ""}`), F(je, n(S).name);
        }), ee("click", Se, () => t.onpick(n(S))), k(ae, Se);
      };
      $(W, (ae) => {
        n(S).depth === 0 ? ae(q) : ae(Q, -1);
      });
    }
    var Z = b(W, 2), Me = h(Z), ie = b(Z, 2), me = h(ie), se = b(ie, 2), Ae = h(se);
    {
      var oe = (ae) => {
        var Se = e1();
        Y(() => {
          Se.disabled = o() || n(S).excluded, he(Se, "aria-label", `Exclude ${n(S).name ?? ""}`), he(Se, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), ee("click", Se, () => t.onexclude(n(S))), k(ae, Se);
      };
      $(Ae, (ae) => {
        n(S).depth > 0 && ae(oe);
      });
    }
    var re = b(P, 2);
    {
      var we = (ae) => {
        var Se = t1();
        let je;
        Y((Ve) => je = Rt(Se, "", je, Ve), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
          })
        ]), k(ae, Se);
      }, G = (ae) => {
        var Se = n1();
        let je;
        var Ve = h(Se);
        Y(
          (_e, Te, X) => {
            je = Rt(Se, "", je, _e), F(Ve, `${Te ?? ""} files directly inside · ${X ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
            }),
            () => ft(n(S).here.paths),
            () => Pn(n(S).here.bytes)
          ]
        ), k(ae, Se);
      };
      $(re, (ae) => {
        n(S).expanded && n(S).failed ? ae(we) : n(S).expanded && n(S).here && n(S).here.paths > 0 && ae(G, 1);
      });
    }
    var ve = b(re, 2);
    {
      var Ce = (ae) => {
        var Se = r1();
        let je;
        Y((Ve) => je = Rt(Se, "", je, Ve), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
          })
        ]), k(ae, Se);
      };
      $(ve, (ae) => {
        n(S).truncated && ae(Ce);
      });
    }
    Y(
      (ae, Se, je) => {
        T = Fe(P, 1, "row svelte-pucy57", null, T, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), z = Rt(A, "", z, ae), F(Me, Se), F(me, je);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, m) * 11}px` }),
        () => ft(n(S).paths),
        () => Pn(n(S).bytes)
      ]
    ), k(x, R);
  }), k(e, w), St();
}
Pt(["click"]);
var l1 = /* @__PURE__ */ L('<button title="Back to its default">↺</button>'), i1 = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), c1 = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), u1 = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), d1 = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), f1 = /* @__PURE__ */ L('<li><code class="svelte-1hh0fwb"> </code> </li>'), h1 = /* @__PURE__ */ L(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), v1 = /* @__PURE__ */ L('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function p1(e, t) {
  kt(t, !0);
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
        ["headerSide", "Sides", 0, (q) => Math.floor(q / 2), 1],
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
  let c = /* @__PURE__ */ J(Mt(Fd())), i = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Mt(cc())), p = /* @__PURE__ */ J(Mt(window.innerWidth));
  const f = (q) => n(d) === "light" ? q.light : q.dark, v = (q) => q in Xr ? Xr : Mr, m = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, w = /* @__PURE__ */ D(() => JSON.stringify(n(c), null, 2));
  Tn(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        y(c, Gs(JSON.parse(q)), !0);
        return;
      } catch {
      }
    Uo();
  });
  function g(q) {
    y(c, Gs({ ...n(c), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function x(q) {
    y(c, Gs(q), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(q) {
    g({ [q]: v(q)[q] });
  }
  function R() {
    y(d, uc(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var T = v1();
  let A;
  var z = h(T), N = b(h(z), 4), j = h(N), C = b(z, 2);
  {
    var W = (q) => {
      var Q = h1();
      {
        const Ke = (Ge, Ie = Bt, qe = Bt, ge = Bt) => {
          var Re = l1();
          let Oe;
          Y(() => {
            Oe = Fe(Re, 1, "undo svelte-1hh0fwb", null, Oe, { idle: !qe() }), he(Re, "aria-label", `Reset ${Ie() ?? ""}`);
          }), ee("click", Re, function(...Ue) {
            ge()?.apply(this, Ue);
          }), k(Ge, Re);
        };
        var Z = b(h(Q), 2);
        gt(Z, 17, () => a, Xn, (Ge, Ie) => {
          var qe = c1(), ge = h(qe), Re = h(ge), Oe = b(ge, 2), Ue = h(Oe), We = b(Oe, 2);
          gt(We, 17, () => n(Ie).rows, Xn, (Ye, ct) => {
            var _t = /* @__PURE__ */ D(() => $r(n(ct), 5));
            let at = () => n(_t)[0], pt = () => n(_t)[1], Tt = () => n(_t)[2], Ct = () => n(_t)[3], lt = () => n(_t)[4];
            const I = /* @__PURE__ */ D(() => n(c)[at()] !== v(at())[at()]), K = /* @__PURE__ */ D(() => typeof Ct() == "function" ? Ct()(n(p)) : Ct());
            var fe = i1();
            let xe;
            var nt = h(fe), Je = h(nt), Be = b(nt, 2), B = b(Be, 2), ue = b(B, 2);
            Ke(ue, pt, () => n(I), () => () => S(at())), Y(() => {
              xe = Fe(fe, 1, "row svelte-1hh0fwb", null, xe, { moved: n(I) }), F(Je, pt()), he(Be, "min", Tt()), he(Be, "max", n(K)), he(Be, "step", lt()), he(Be, "aria-label", pt()), Vr(Be, n(c)[at()]), he(B, "min", Tt()), he(B, "max", n(K)), he(B, "step", lt()), he(B, "aria-label", `${pt() ?? ""} value`), Vr(B, n(c)[at()]);
            }), ee("input", Be, (U) => g({ [at()]: Number(U.currentTarget.value) })), ee("input", B, (U) => g({ [at()]: Number(U.currentTarget.value) })), k(Ye, fe);
          }), Y(() => {
            F(Re, n(Ie).title), F(Ue, n(Ie).note);
          }), k(Ge, qe);
        });
        var Me = b(Z, 2), ie = h(Me), me = b(Me, 2), se = h(me), Ae = b(me, 2);
        gt(Ae, 17, () => Dd, Xn, (Ge, Ie) => {
          const qe = /* @__PURE__ */ D(() => f(n(Ie))), ge = /* @__PURE__ */ D(() => n(c)[n(qe)]), Re = /* @__PURE__ */ D(() => n(Ie).base[n(qe)]);
          var Oe = d1(), Ue = h(Oe), We = h(Ue), Ye = b(We), ct = h(Ye), _t = b(Ue, 2), at = h(_t), pt = b(_t, 2);
          gt(pt, 17, () => o, Xn, (I, K) => {
            var fe = /* @__PURE__ */ D(() => $r(n(K), 3));
            let xe = () => n(fe)[0], nt = () => n(fe)[1], Je = () => n(fe)[2];
            const Be = /* @__PURE__ */ D(() => n(ge)[xe()] !== n(Re)[xe()]);
            var B = u1();
            let ue;
            var U = h(B), de = h(U), ye = b(U, 2), be = b(ye, 2), ke = b(be, 2);
            Ke(ke, nt, () => n(Be), () => () => g({
              [n(qe)]: { ...n(ge), [xe()]: n(Re)[xe()] }
            })), Y(() => {
              ue = Fe(B, 1, "row svelte-1hh0fwb", null, ue, { moved: n(Be) }), F(de, nt()), he(ye, "max", Je()), he(ye, "step", Je() === 1 ? 0.01 : 1), he(ye, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${nt() ?? ""}`), Vr(ye, n(ge)[xe()]), he(be, "max", Je()), he(be, "step", Je() === 1 ? 0.01 : 1), he(be, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${nt() ?? ""} value`), Vr(be, n(ge)[xe()]);
            }), ee("input", ye, (Ne) => g({
              [n(qe)]: {
                ...n(ge),
                [xe()]: Number(Ne.currentTarget.value)
              }
            })), ee("input", be, (Ne) => g({
              [n(qe)]: {
                ...n(ge),
                [xe()]: Number(Ne.currentTarget.value)
              }
            })), k(I, B);
          });
          var Tt = b(pt, 2);
          let Ct;
          var lt = h(Tt);
          Y(
            (I, K) => {
              F(We, `${s[n(Ie).dark].title ?? ""} `), F(ct, n(d)), F(at, s[n(Ie).dark].note), Ct = Rt(Tt, "", Ct, I), F(lt, K);
            },
            [
              () => ({ background: m(n(ge)) }),
              () => m(n(ge))
            ]
          ), k(Ge, Oe);
        });
        var oe = b(Ae, 2), re = b(h(oe), 4);
        let tt;
        var we = h(re), G = h(we), ve = b(we, 2);
        Ke(ve, () => "Blur at the edge", () => n(c).blurEdge !== Xr.blurEdge, () => () => S("blurEdge"));
        var Ce = b(oe, 2), ae = b(h(Ce), 4);
        gt(ae, 21, () => l, Xn, (Ge, Ie) => {
          var qe = /* @__PURE__ */ D(() => $r(n(Ie), 2));
          let ge = () => n(qe)[0], Re = () => n(qe)[1];
          var Oe = f1(), Ue = h(Oe), We = h(Ue), Ye = b(Ue);
          Y(() => {
            F(We, ge()), F(Ye, ` — ${Re() ?? ""}`);
          }), k(Ge, Oe);
        });
        var Se = b(Ce, 2), je = b(h(Se), 4), Ve = h(je), _e = b(Ve, 2), Te = b(_e, 2), X = h(Te), Le = b(je, 2);
        Y(() => {
          F(ie, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), F(se, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), tt = Fe(re, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: n(c).blurEdge !== Xr.blurEdge }), bd(G, n(c).blurEdge), F(X, n(u) ? "Copied" : "Copy"), Vr(Le, n(w));
        }), ee("click", me, R), ee("change", G, (Ge) => g({ blurEdge: Ge.currentTarget.checked })), ee("click", Ve, () => x(Mr)), ee("click", _e, () => x(Xr)), ee("click", Te, P);
      }
      k(q, Q);
    };
    $(C, (q) => {
      n(i) && q(W);
    });
  }
  Y(() => {
    A = Fe(T, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(i) }), he(N, "title", n(i) ? "Fold away" : "Open"), F(j, n(i) ? "–" : "+");
  }), Xi("innerWidth", (q) => y(p, q, !0)), ee("click", N, () => y(i, !n(i))), k(e, T), St();
}
Pt(["click", "input", "change"]);
function oo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var g1 = /* @__PURE__ */ L('<button><span class="n svelte-1n46o8q"> </span> </button>'), m1 = /* @__PURE__ */ L("<h2> </h2>"), b1 = /* @__PURE__ */ L('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), _1 = /* @__PURE__ */ L('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), w1 = /* @__PURE__ */ L('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), y1 = /* @__PURE__ */ L('<div class="tablehead svelte-1n46o8q"><!></div>'), x1 = /* @__PURE__ */ L('<div class="muted pad svelte-1n46o8q">Loading…</div>'), k1 = /* @__PURE__ */ L("<!> <!> <!>", 1), S1 = /* @__PURE__ */ L('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), E1 = /* @__PURE__ */ L('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), M1 = /* @__PURE__ */ L(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), T1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), A1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), R1 = /* @__PURE__ */ L('<div class="empty svelte-1n46o8q"><!></div>'), P1 = /* @__PURE__ */ L('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), C1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), L1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), O1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), z1 = /* @__PURE__ */ L('<div class="nothing svelte-1n46o8q"><!></div>'), N1 = /* @__PURE__ */ L('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function I1(e, t) {
  kt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ J(Mt([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(Mt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), f = /* @__PURE__ */ J(null), v = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), x = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), R = /* @__PURE__ */ J(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ J(null), T = /* @__PURE__ */ J(null), A = /* @__PURE__ */ J(0), z = /* @__PURE__ */ J(null), N = /* @__PURE__ */ J(Mt({})), j = /* @__PURE__ */ J("newest");
  const C = /* @__PURE__ */ D(() => n(j) === "newest" || n(j) === "oldest");
  let W = /* @__PURE__ */ J(Mt(
    Od()
    // "above" their days, "beside" them, or "off"
  )), q = /* @__PURE__ */ J(Mt(Og())), Q = /* @__PURE__ */ J(Mt(
    cv()
    // how large the photographs are drawn, remembered too
  )), Z = /* @__PURE__ */ J(null), Me = /* @__PURE__ */ J(null), ie = /* @__PURE__ */ J(null), me = /* @__PURE__ */ J(null), se = /* @__PURE__ */ J(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ae = /* @__PURE__ */ D(() => n(ie) ? n(me) : n(Me)), oe = /* @__PURE__ */ D(() => n(ie) ? n(se) : n(R));
  let re = /* @__PURE__ */ J(null), we = /* @__PURE__ */ J(!1), G = /* @__PURE__ */ J(Mt([])), ve = /* @__PURE__ */ J(null), Ce = null;
  const ae = /* @__PURE__ */ D(() => Sl[n(s)]), Se = /* @__PURE__ */ D(() => n(ae).table !== !1), je = /* @__PURE__ */ D(() => n(Se) || n(ae).tree === !0), Ve = /* @__PURE__ */ D(() => n(ae).sheet !== !1 && (n(i) !== null || !n(je))), _e = /* @__PURE__ */ D(() => ({
    sort: n(j),
    ...Object.fromEntries(Object.entries(n(N)).filter(([, E]) => E.length > 0))
  })), Te = /* @__PURE__ */ D(() => ({ ...n(_e), ...ai(n(q)) })), X = /* @__PURE__ */ D(() => n(N).kind?.length ? { kind: n(N).kind } : {}), Le = /* @__PURE__ */ D(() => ({ sort: "oldest", day: n(ie)?.day, ...n(X) })), Ke = /* @__PURE__ */ D(() => ({ ...n(Le), ...ai(n(q)) })), tt = /* @__PURE__ */ D(() => n(q).on ? "deck" : "plain"), Ge = /* @__PURE__ */ D(() => n(G).map((E) => E.key)), Ie = /* @__PURE__ */ D(() => Np(n(G))), qe = /* @__PURE__ */ D(() => _c(n(q)));
  At(() => {
    n(qe), Jt(() => {
      y(G, [], !0), n(
        T
        // it would bring back stacks that are gone
      )?.undo && y(T, null);
    });
  }), At(() => {
    n(Te), Jt(() => {
      y(ve, null);
    });
  });
  const ge = (E) => n(a) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(s)}:${JSON.stringify(n(i))}`, Re = /* @__PURE__ */ D(() => ge(n(_e))), Oe = /* @__PURE__ */ D(() => ge(n(Te))), Ue = /* @__PURE__ */ D(() => n(ae).rule === !1 || n(u).size === 0 ? [] : n(l).filter((E) => n(u).has(E.key)).map((E) => n(ae).toRule(E, n(o))).filter((E) => E && hc(n(p)?.rules ?? [], E) !== "exclude")), We = /* @__PURE__ */ D(() => (n(p)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ye = Sd();
  function ct(E, te = null) {
    const { text: Ee, again: Qe } = Iv(E), wt = new Set(n(P)?.retries);
    te && Qe && wt.add(te), y(P, { text: Ee, retries: wt }, !0);
  }
  function _t() {
    const { retries: E } = n(P);
    y(P, null);
    for (const te of E) te();
  }
  async function at(E, te = null) {
    try {
      return n(P)?.retries.size || y(P, null), await E();
    } catch (Ee) {
      return ct(Ee, te), null;
    }
  }
  function pt(E, { undo: te = null } = {}) {
    y(T, { text: E, undo: te }, !0);
  }
  const Tt = () => n(Ae)?.refresh();
  async function Ct(E) {
    const te = await E;
    return n(P)?.retries.has(Tt) && y(P, null), te;
  }
  function lt({ error: E, ...te }) {
    return E && ct(E, Tt), te;
  }
  const I = Ed(
    () => {
      y(g, !0), at(async () => {
        const E = n(i), te = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Ee, value: Qe } = await Ye(() => Ft.counts(E, te));
        Ee || (y(p, Qe, !0), y(f, E, !0));
      }).finally(() => {
        y(g, !1);
      });
    },
    220
  );
  async function K() {
    y(v, "loading");
    const E = await at(() => Ft.files());
    y(v, E, !0), y(w, !1), y(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function fe(E = !1) {
    if (n(a) !== "triage" || !n(Se)) {
      y(l, [], !0);
      return;
    }
    y(S, !0);
    const te = n(ae).name === "source_folder" && n(o) ? { root: n(o) } : {};
    E && (te.live = "1");
    const Ee = await at(() => Ft.screen(n(ae).name, te));
    y(l, Ee?.rows ?? [], !0), y(S, !1);
  }
  let xe = !1;
  At(() => {
    n(s), n(a), Jt(() => {
      y(c, null), y(i, null), y(o, null), ue(), n(a) === "triage" && (fe(), I.now(), xe || (xe = !0, K()));
    });
  }), At(() => {
    n(o), Jt(() => {
      n(a) === "triage" && (ue(), fe());
    });
  });
  async function nt() {
    await at(
      async () => {
        y(z, await Ft.facets(), !0);
      },
      nt
    );
  }
  Tn(nt), At(() => {
    if (!n(z)) return;
    const E = n(z).stacking?.levels ?? [];
    Jt(() => {
      const te = zg(n(q), E);
      te !== n(q) && y(q, ri(te), !0);
    });
  });
  function Je(E, te) {
    y(N, { ...n(N), [E]: te }, !0);
  }
  function Be(E) {
    if (n(ae).sheet !== !1) {
      if (n(ae).drill && !n(o)) {
        y(c, E.key, !0), y(
          i,
          {
            ...n(ae).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(o, E.key, !0), I();
        return;
      }
      y(c, E.key, !0), y(
        i,
        {
          ...n(ae).toRule(E, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), I();
    }
  }
  function B(E, te, Ee) {
    const Qe = new Set(n(u)), wt = !Qe.has(E.key), hn = Ee && n(d) !== null ? n(l).findIndex((Ot) => Ot.key === n(d)) : -1, [yn, Kt] = hn < 0 ? [te, te] : hn < te ? [hn, te] : [te, hn];
    for (let Ot = yn; Ot <= Kt; Ot++)
      wt ? Qe.add(n(l)[Ot].key) : Qe.delete(n(l)[Ot].key);
    y(u, Qe, !0), y(d, E.key, !0);
  }
  function ue() {
    y(u, /* @__PURE__ */ new Set(), !0), y(d, null);
  }
  function U(E) {
    y(i, E, !0), y(
      c,
      null
      // it no longer corresponds to a row
    ), I();
  }
  function de(E = !1) {
    y(i, null), y(c, null), E && y(o, null), I.now();
  }
  async function ye() {
    y(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Nu(A), await fe(), I.now();
  }
  async function be() {
    if (!n(i)) return;
    y(x, !0);
    const E = n(i).at === "end" ? void 0 : 0, te = await at(() => Ft.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      },
      E
    ));
    y(x, !1), te && (y(i, null), y(c, null), await ye());
  }
  async function ke() {
    const E = n(Ue);
    if (!E.length) {
      ue();
      return;
    }
    y(x, !0);
    for (const te of E)
      if (!await at(() => Ft.addRule({
        column: te.column,
        op: te.op,
        value: te.value,
        decision: "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      }))) break;
    y(x, !1), ue(), y(i, null), y(c, null), await ye();
  }
  async function Ne(E) {
    if (!E || Go(n(We), E)) return;
    y(x, !0);
    const te = await at(() => Ft.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(ae).id} ${n(ae).title}`
    }));
    y(x, !1), te && await ye();
  }
  const st = (E) => Ne(fc(E.p ?? "")), ot = (E) => Ne(E.key);
  async function $e(E) {
    y(x, !0), await at(() => Ft.deleteRule(E.id)), y(x, !1), await ye();
  }
  async function Xe(E, te) {
    y(x, !0), await at(() => Ft.moveRule(E.id, te)), y(x, !1), await ye();
  }
  async function He() {
    await at(async () => {
      y(z, await Ft.facets(), !0);
    });
  }
  async function it(E, te) {
    const Ee = await at(() => Ft.override(E.s, te));
    return Ee ? (y(w, !0), I(), Ee.decision) : E.o ?? null;
  }
  async function mt(E) {
    if (n(a) !== "grid") return Ft.page(n(i), E);
    const te = n(Oe), Ee = E ? 1e3 : 200, Qe = await Ct(Ft.photos({ limit: Ee, ...n(Te), ...E || {} }));
    return n(G).length && te === n(Oe) && y(G, Op(n(G), Qe.photos.map(pa)), !0), Qe;
  }
  const le = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Et(E, te, Ee, Qe = !1) {
    if (n(a) === "grid") {
      if (n(we) && !n(ie)) {
        if (Qe && n(ve) !== null) {
          const wt = n(Me)?.itemsBetween(n(ve), Ee) ?? [];
          y(G, to(n(G), wt.map(pa), !Gt(E)), !0);
        } else
          y(G, Dl(n(G), pa(E)), !0);
        y(ve, Ee, !0);
        return;
      }
      It(E, te, Ee);
      return;
    }
    at(() => Ft.revealOrigin(E.id));
  }
  function It(E, te, Ee) {
    y(
      Z,
      {
        name: E.k ?? null,
        frames: le(E),
        cover: E.id,
        origin: te && Ag(te),
        prints: te ? Rg(te) : /* @__PURE__ */ new Map(),
        at: Ee,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Gt = (E) => n(G).some((te) => te.key === Ps(E));
  function en(E, te) {
    Ce = {
      from: n(G),
      adding: E === null || !Gt(E)
    }, te !== null && y(ve, te, !0);
  }
  function Nt(E) {
    y(G, to(Ce.from, E.map(pa), Ce.adding), !0);
  }
  function jt() {
    Ce = null;
  }
  function Vt() {
    y(G, [], !0), y(ve, null);
  }
  function ne() {
    const E = n(G);
    Vt(), !(E.length < 2) && pt("Selection cleared", {
      undo: () => {
        y(we, !0), y(G, E, !0);
      }
    });
  }
  function ze(E, te) {
    y(we, !0), y(G, Dl(n(G), pa(E)), !0), y(ve, te, !0);
  }
  async function De(E, te = !1) {
    const Ee = n(Oe), { from: Qe, items: wt } = await n(Me)?.dayAround(E) ?? { from: E, items: [] };
    !wt.length || Ee !== n(Oe) || (y(we, !0), y(G, to(n(G), wt.map(pa), te || !wt.every(Gt)), !0), y(ve, Qe, !0));
  }
  function vt(E, te) {
    n(we) ? De(te) : E && Yr({ day: E }, te);
  }
  const Ht = /* @__PURE__ */ D(() => n(Z) !== null && oo(n(Z).at, -1, n(oe).count, n(oe).exhausted) !== null), fn = /* @__PURE__ */ D(() => n(Z) !== null && oo(n(Z).at, 1, n(oe).count, n(oe).exhausted) !== null), Ln = 120;
  let mr = !1, rr = 0;
  async function ia(E, te = !1) {
    const Ee = performance.now();
    if (!n(Z) || mr || te && Ee - rr < Ln) return;
    const Qe = oo(n(Z).at, E, n(oe).count, n(oe).exhausted);
    if (Qe !== null) {
      rr = Ee, mr = !0;
      try {
        const wt = await n(Ae)?.walkTo(Qe);
        if (!wt || !n(Z)) return;
        It(wt.item, wt.tile, Qe), n(Z).still = !0;
      } finally {
        mr = !1;
      }
    }
  }
  At(() => {
    const E = n(Z)?.at;
    if (E === void 0) return;
    const te = setTimeout(
      () => {
        for (const Ee of [E + 1, E - 1]) {
          const Qe = Ee >= 0 && Ee < n(oe).count ? n(Ae)?.tileAt(Ee)?.item : null;
          Qe && (new Image().src = `/d/${Qe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(te);
  });
  async function br() {
    const E = n(Z)?.at ?? null;
    y(Z, null), await Dr(), E !== null && n(Ae)?.focusTile(E);
  }
  function cn(E) {
    at(() => Ft.revealPhoto(E.id));
  }
  let Yt = /* @__PURE__ */ J(!1);
  async function On(E) {
    if (n(Yt)) return !1;
    y(Yt, !0);
    try {
      return await at(async () => (await Ft.fixStack(E), !0)) ? (n(
        ie
        // hidden, so it waits until it is shown
      ) && n(Me)?.refresh(), await n(Ae)?.refresh(), !0) : !1;
    } finally {
      y(Yt, !1);
    }
  }
  async function yt(E, te) {
    const { frames: Ee, cover: Qe, taken: wt } = n(Z), hn = E === "cover" ? qv(Ee, te) : E === "remove" ? Hv(te) : Yv(Ee, wt);
    if (!await On(hn) || (pt(E === "reset" && Ee.length === 1 ? "Put back in its stack" : ar[E]), !n(Z))) return;
    const yn = E === "remove" ? Ee.filter((or) => or.id !== te.id) : Ee, Kt = E === "cover" ? te : yn.find((or) => or.id === Qe) ?? yn[0], Ot = await n(Ae)?.indexOf(Kt.id) ?? -1;
    if (!n(Z)) return;
    if (Ot < 0) {
      y(Z, null);
      return;
    }
    const { item: xn, tile: Cr } = n(Ae).tileAt(Ot);
    It(xn, Cr, Ot), n(Z).still = !0, n(Z).taken = E === "remove" ? [...wt, te.s] : E === "reset" ? [] : wt;
  }
  const ar = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function pn() {
    const [E] = n(G)[0].ids, { photos: te } = n(Ie);
    if (!await On(Bv(n(G)))) return;
    Vt(), pt(`Stacked ${ft(te)} photos`);
    const Ee = await n(Me)?.indexOf(E) ?? -1;
    Ee >= 0 && n(Me).flash(Ee);
  }
  function _r(E, te, Ee, Qe, wt) {
    y(re, { item: E, tile: te, at: Ee, x: Qe, y: wt }, !0);
  }
  function zn() {
    const E = n(re)?.at ?? null;
    y(re, null), E !== null && n(Ae)?.focusTile(E);
  }
  function sr({ item: E, tile: te, at: Ee }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => It(E, te, Ee)
      },
      ...n(ie) ? [] : [
        {
          label: "Same day",
          run: () => Yr({ photo: E.id }, Ee)
        }
      ],
      { label: "Show in folder", run: () => cn(E) },
      ...n(ie) ? [] : [
        {
          label: Gt(E) ? "Deselect" : "Select",
          run: () => ze(E, Ee)
        }
      ],
      ...n(we) && !n(ie) && n(C) && n(W) !== "off" ? [{ label: "Select whole day", run: () => De(Ee, !0) }] : []
    ];
  }
  const wr = (E) => Ft.day({ photo: E, ...n(X) }).catch(() => null), ca = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Hr(E, te) {
    const Ee = await at(() => Ft.day({ ...E, ...n(X) }), te);
    return Ee && !Ee.day && pt("That photo has no date, so it is not in any day"), Ee?.day ? Ee : null;
  }
  let Un = null;
  async function Yr(E, te) {
    const Ee = await Hr(E, () => Yr(E, te));
    if (!Ee || n(ie)) return;
    const Qe = E.photo ?? null;
    y(Z, null), Un = te, n(
      Me
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Qe, entered: !0 }, "", ca(Ee.day)), y(ie, { ...Ee, photo: Qe }, !0);
  }
  async function Ca(E) {
    const te = await Hr({ day: E }, () => Ca(E));
    !te || !n(ie) || (history.replaceState({ ...history.state, photo: null }, "", ca(te.day)), y(ie, { ...te, photo: null }, !0));
  }
  function ua() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ca(null)), La();
  }
  async function La() {
    y(Z, null), y(re, null), n(ie) && (y(ie, null), await Dr(), Un !== null && n(Me)?.flash(Un), Un = null);
  }
  async function Kr() {
    const E = new URLSearchParams(location.search).get("day"), te = E ? await Hr({ day: E }, Kr) : null;
    if (!te) {
      La();
      return;
    }
    y(Z, null), y(re, null), y(ie, { ...te, photo: history.state?.photo ?? null }, !0);
  }
  Tn(Kr), At(() => {
    const E = n(ie)?.photo, te = n(me);
    !E || !te || Jt(async () => {
      const Ee = await te.indexOf(E);
      Ee < 0 || n(ie)?.photo !== E || (await te.walkTo(Ee), te.flash(Ee));
    });
  });
  const rs = (E) => Ct(Ft.photos({ limit: 500, ...n(Ke), ...E || {} }));
  async function as() {
    const { photos: E } = n(Ie);
    try {
      await navigator.clipboard.writeText(jp(
        {
          stacking: n(q),
          sort: n(j),
          filters: n(N)
        },
        n(G)
      )), pt(`Copied the ${E === 1 ? "id" : "ids"} of ${ft(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Bs(E) {
    E.key !== "Escape" || n(a) !== "grid" || n(Z) || n(re) || document.querySelector(".popover") || (n(ie) ? ua() : n(G).length ? ne() : y(we, !1));
  }
  At(() => {
    document.title = n(ie) ? `${Nr(n(ie).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Oa = N1();
  zt("popstate", dn, Kr), zt("keydown", dn, Bs, !0);
  var za = et(Oa);
  {
    var _ = (E) => {
      {
        let te = /* @__PURE__ */ D(() => n(C) ? n(W) : null), Ee = /* @__PURE__ */ D(() => n(q).on && n(G).length > 1 ? pn : null);
        Ov(E, {
          get facets() {
            return n(z);
          },
          get filters() {
            return n(N);
          },
          get sort() {
            return n(j);
          },
          get dates() {
            return n(te);
          },
          get stacking() {
            return n(q);
          },
          get total() {
            return n(oe).total;
          },
          get tiles() {
            return n(oe).tiles;
          },
          get stacked() {
            return n(oe).stacked;
          },
          get loading() {
            return n(oe).loading;
          },
          get day() {
            return n(ie);
          },
          onday: Ca,
          onleaveday: ua,
          get selecting() {
            return n(we);
          },
          get selectedTally() {
            return n(Ie);
          },
          onfilter: Je,
          onsort: (Qe) => y(j, Qe, !0),
          ondates: (Qe) => y(W, zd(Qe), !0),
          onstack: (Qe) => y(q, ri(Qe), !0),
          get size() {
            return n(Q);
          },
          onzoom: (Qe) => y(Q, uv(Qe), !0),
          onclear: () => y(N, {}, !0),
          onselecting: (Qe) => {
            y(we, Qe, !0), Qe || ne();
          },
          oncopy: as,
          get onstackthese() {
            return n(Ee);
          },
          get fixing() {
            return n(Yt);
          },
          ondeselect: ne,
          ontriage: () => y(a, "triage")
        });
      }
    };
    $(za, (E) => {
      n(a) === "grid" && E(_);
    });
  }
  var M = b(za, 2);
  {
    var O = (E) => {
      p1(E, {});
    };
    $(M, (E) => {
      r && E(O);
    });
  }
  var H = b(M, 2);
  let V;
  var pe = h(H);
  {
    var Pe = (E) => {
      var te = S1(), Ee = h(te), Qe = b(Ee, 4);
      gt(Qe, 21, () => Sl, Xn, (Xt, tn, lr) => {
        var Dt = g1();
        let kn;
        var Wn = h(Dt), yr = h(Wn), nn = b(Wn, 1, !0);
        Y(() => {
          kn = Fe(Dt, 1, "nav svelte-1n46o8q", null, kn, { on: lr === n(s) }), he(Dt, "aria-current", lr === n(s) ? "page" : void 0), F(yr, n(tn).id), F(nn, n(tn).title);
        }), ee("click", Dt, () => y(s, lr, !0)), k(Xt, Dt);
      });
      var wt = b(Qe, 2);
      {
        var hn = (Xt) => {
          var tn = m1(), lr = h(tn);
          Y(() => F(lr, n(ae).picker)), k(Xt, tn);
        };
        $(wt, (Xt) => {
          n(ae).picker && Xt(hn);
        });
      }
      var yn = b(wt, 2);
      {
        var Kt = (Xt) => {
          var tn = k1(), lr = et(tn);
          {
            var Dt = (nn) => {
              var gn = y1(), mn = h(gn);
              {
                var Gn = (cr) => {
                  var ur = b1(), bn = et(ur), dr = /* @__PURE__ */ D(() => de.bind(null, !0)), Ia = b(bn, 2), ja = h(Ia);
                  Y(() => F(ja, `in ${n(o) ?? ""}`)), ee("click", bn, function(...Da) {
                    n(dr)?.apply(this, Da);
                  }), k(cr, ur);
                }, ir = (cr) => {
                  var ur = w1(), bn = et(ur), dr = h(bn), Ia = b(bn, 2);
                  {
                    var ja = (Da) => {
                      var Mc = _1();
                      k(Da, Mc);
                    };
                    $(Ia, (Da) => {
                      n(l)[0]?.scope === "whole inventory" && Da(ja);
                    });
                  }
                  Y(() => F(dr, n(ae).relive)), ee("click", bn, () => fe(!0)), k(cr, ur);
                };
                $(mn, (cr) => {
                  n(ae).drill && n(o) ? cr(Gn) : cr(ir, -1);
                });
              }
              k(nn, gn);
            };
            $(lr, (nn) => {
              (n(ae).drill && n(o) || n(ae).relive) && nn(Dt);
            });
          }
          var kn = b(lr, 2);
          {
            var Wn = (nn) => {
              var gn = x1();
              k(nn, gn);
            };
            $(kn, (nn) => {
              n(S) && nn(Wn);
            });
          }
          var yr = b(kn, 2);
          {
            let nn = /* @__PURE__ */ D(() => n(p)?.rules ?? []);
            Kg(yr, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(ae);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(nn);
              },
              get picked() {
                return n(c);
              },
              onpick: Be,
              oncheck: B
            });
          }
          k(Xt, tn);
        };
        $(yn, (Xt) => {
          n(Se) && Xt(Kt);
        });
      }
      var Ot = b(yn, 2);
      {
        var xn = (Xt) => {
          o1(Xt, {
            get root() {
              return Ta;
            },
            get version() {
              return n(A);
            },
            get excludedDirs() {
              return n(We);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (tn) => at(() => Ft.tree(tn)),
            onpick: Be,
            onexclude: ot
          });
        };
        $(Ot, (Xt) => {
          n(ae).tree && Xt(xn);
        });
      }
      var Cr = b(Ot, 2);
      {
        let Xt = /* @__PURE__ */ D(() => n(p)?.rules ?? []), tn = /* @__PURE__ */ D(() => n(p)?.unmatched ?? null);
        Lp(Cr, {
          get rules() {
            return n(Xt);
          },
          get unmatched() {
            return n(tn);
          },
          get busy() {
            return n(x);
          },
          ondelete: $e,
          onmove: Xe
        });
      }
      var or = b(Cr, 2);
      kp(or, { oncomplete: He }), ee("click", Ee, () => y(a, "grid")), k(E, te);
    };
    $(pe, (E) => {
      n(a) === "triage" && E(Pe);
    });
  }
  var rt = b(pe, 2), Ze = h(rt);
  {
    var ut = (E) => {
      var te = P1(), Ee = et(te), Qe = h(Ee), wt = b(Ee, 2), hn = h(wt), yn = b(wt, 2);
      Ch(yn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(v);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(w);
        },
        get busy() {
          return n(g);
        },
        onfiles: K
      });
      var Kt = b(yn, 2);
      {
        var Ot = (Dt) => {
          fp(Dt, {});
        };
        $(Kt, (Dt) => {
          n(ae).name === "dimensions" && Dt(Ot);
        });
      }
      var xn = b(Kt, 2);
      {
        var Cr = (Dt) => {
          var kn = E1(), Wn = h(kn), yr = h(Wn), nn = b(Wn, 2), gn = h(nn);
          {
            var mn = (bn) => {
              var dr = rn("Already excluded.");
              k(bn, dr);
            }, Gn = (bn) => {
              var dr = rn();
              Y(
                (Ia, ja) => F(dr, `Saves ${Ia ?? ""} exclude ${n(Ue).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ja ?? ""}`),
                [
                  () => ft(n(Ue).length),
                  () => n(Ue).length < n(u).size ? ` ${ft(n(u).size - n(Ue).length)} already excluded.` : ""
                ]
              ), k(bn, dr);
            };
            $(gn, (bn) => {
              n(Ue).length ? bn(Gn, -1) : bn(mn);
            });
          }
          var ir = b(nn, 2), cr = h(ir), ur = b(ir, 2);
          Y(
            (bn, dr) => {
              F(yr, `${bn ?? ""} ticked`), ir.disabled = n(x) || !n(Ue).length, F(cr, dr), ur.disabled = n(x);
            },
            [
              () => ft(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${ft(n(Ue).length)}`
            ]
          ), ee("click", ir, ke), ee("click", ur, ue), k(Dt, kn);
        };
        $(xn, (Dt) => {
          n(u).size && Dt(Cr);
        });
      }
      var or = b(xn, 2);
      {
        let Dt = /* @__PURE__ */ D(() => n(f) === n(i) ? n(p) : null);
        Tp(or, {
          get candidate() {
            return n(i);
          },
          get screen() {
            return n(ae);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(Dt);
          },
          get busy() {
            return n(g);
          },
          onedit: U,
          onconfirm: be,
          onclear: de
        });
      }
      var Xt = b(or, 2);
      {
        var tn = (Dt) => {
          var kn = M1(), Wn = h(kn), yr = h(Wn);
          {
            var nn = (mn) => {
              var Gn = rn("No kept files match.");
              k(mn, Gn);
            }, gn = (mn) => {
              var Gn = rn();
              Y((ir) => F(Gn, `${ir ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => ft(n(R).total ?? n(R).count)]), k(mn, Gn);
            };
            $(yr, (mn) => {
              n(R).exhausted && !n(R).count ? mn(nn) : mn(gn, -1);
            });
          }
          k(Dt, kn);
        }, lr = (Dt) => {
          var kn = R1(), Wn = h(kn);
          {
            var yr = (gn) => {
              var mn = T1();
              k(gn, mn);
            }, nn = (gn) => {
              var mn = A1(), Gn = et(mn), ir = h(Gn), cr = b(Gn, 2), ur = h(cr);
              Y(() => {
                F(ir, `${n(ae).prompt ?? ""} on the left`), F(ur, `Its files appear here${n(ae).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(gn, mn);
            };
            $(Wn, (gn) => {
              n(ae).sheet === !1 ? gn(yr) : gn(nn, -1);
            });
          }
          k(Dt, kn);
        };
        $(Xt, (Dt) => {
          n(Ve) ? Dt(tn) : Dt(lr, -1);
        });
      }
      Y(() => {
        F(Qe, n(ae).title), F(hn, n(ae).blurb);
      }), k(E, te);
    };
    $(Ze, (E) => {
      n(a) === "triage" && E(ut);
    });
  }
  var Lt = b(Ze, 2);
  {
    var Nn = (E) => {
      var te = $n(), Ee = et(te);
      bo(Ee, () => n(a), (Qe) => {
        {
          let wt = /* @__PURE__ */ D(() => n(a) === "grid" ? n(qe) : ""), hn = /* @__PURE__ */ D(() => n(a) === "grid" ? null : n(p)?.page_paths ?? null), yn = /* @__PURE__ */ D(() => n(a) === "triage"), Kt = /* @__PURE__ */ D(() => n(a) === "grid" && n(we)), Ot = /* @__PURE__ */ D(() => n(a) === "grid" ? n(tt) : "plain"), xn = /* @__PURE__ */ D(() => n(a) === "grid" ? n(Q) : void 0), Cr = /* @__PURE__ */ D(() => !n(ie)), or = /* @__PURE__ */ D(() => n(a) === "grid" && n(C) ? n(j) : null), Xt = /* @__PURE__ */ D(() => n(a) === "grid" ? _r : null);
          Mn(
            ti(Qe, {
              get key() {
                return n(Re);
              },
              get grouped() {
                return n(wt);
              },
              fetchPage: mt,
              get total() {
                return n(hn);
              },
              get triage() {
                return n(yn);
              },
              get excludedDirs() {
                return n(We);
              },
              get selecting() {
                return n(Kt);
              },
              get selectedKeys() {
                return n(Ge);
              },
              get look() {
                return n(Ot);
              },
              get tall() {
                return n(xn);
              },
              get active() {
                return n(Cr);
              },
              get dated() {
                return n(or);
              },
              get dates() {
                return n(W);
              },
              onDay: vt,
              get onMenu() {
                return n(Xt);
              },
              onActivate: Et,
              onOverride: it,
              onExcludeFolder: st,
              onSweepStart: en,
              onSweepMove: Nt,
              onSweepEnd: jt,
              onState: (tn) => y(R, { ...n(R), ...lt(tn) }, !0)
            }),
            (tn) => y(Me, tn, !0),
            () => n(Me)
          );
        }
      }), k(E, te);
    };
    $(Lt, (E) => {
      (n(Ve) || n(a) === "grid") && E(Nn);
    });
  }
  var da = b(Lt, 2);
  {
    var fa = (E) => {
      var te = z1(), Ee = h(te);
      {
        var Qe = (Kt) => {
          var Ot = C1(), xn = b(et(Ot), 2);
          ee("click", xn, ua), k(Kt, Ot);
        }, wt = (Kt) => {
          var Ot = L1(), xn = b(et(Ot), 2);
          ee("click", xn, () => y(N, {}, !0)), k(Kt, Ot);
        }, hn = /* @__PURE__ */ D(() => Object.values(n(N)).some((Kt) => Kt.length)), yn = (Kt) => {
          var Ot = O1(), xn = b(et(Ot), 2);
          ee("click", xn, () => location.assign("/add")), k(Kt, Ot);
        };
        $(Ee, (Kt) => {
          n(ie) ? Kt(Qe) : n(hn) ? Kt(wt, 1) : Kt(yn, -1);
        });
      }
      k(E, te);
    };
    $(da, (E) => {
      n(a) === "grid" && n(oe).total === 0 && !n(oe).loading && E(fa);
    });
  }
  var xt = b(da, 2);
  {
    var un = (E) => {
      {
        let te = /* @__PURE__ */ D(() => JSON.stringify(n(Le)));
        Mn(
          ti(E, {
            get key() {
              return n(te);
            },
            get grouped() {
              return n(qe);
            },
            fetchPage: rs,
            get look() {
              return n(tt);
            },
            get tall() {
              return n(Q);
            },
            onMenu: _r,
            onActivate: Et,
            onState: (Ee) => y(se, { ...n(se), ...lt(Ee) }, !0)
          }),
          (Ee) => y(me, Ee, !0),
          () => n(me)
        );
      }
    };
    $(xt, (E) => {
      n(ie) && E(un);
    });
  }
  var Na = b(H, 2);
  {
    var ss = (E) => {
      {
        let te = /* @__PURE__ */ D(() => n(ie) ? null : (Ee) => Yr({ photo: Ee }, n(Z).at));
        lp(E, {
          get frames() {
            return n(Z).frames;
          },
          get cover() {
            return n(Z).cover;
          },
          get origin() {
            return n(Z).origin;
          },
          get prints() {
            return n(Z).prints;
          },
          get name() {
            return n(Z).name;
          },
          get still() {
            return n(Z).still;
          },
          get fixing() {
            return n(Yt);
          },
          onfix: yt,
          caption: wr,
          get onsameday() {
            return n(te);
          },
          get back() {
            return n(Ht);
          },
          get forward() {
            return n(fn);
          },
          onstep: ia,
          onreveal: cn,
          onclose: br
        });
      }
    };
    $(Na, (E) => {
      n(Z) && E(ss);
    });
  }
  var Jo = b(Na, 2);
  {
    var xc = (E) => {
      {
        let te = /* @__PURE__ */ D(() => sr(n(re)));
        tc(E, {
          get x() {
            return n(re).x;
          },
          get y() {
            return n(re).y;
          },
          get items() {
            return n(te);
          },
          onclose: zn
        });
      }
    };
    $(Jo, (E) => {
      n(re) && E(xc);
    });
  }
  var Qo = b(Jo, 2);
  let $o;
  var el = h(Qo);
  {
    var kc = (E) => {
      {
        let te = /* @__PURE__ */ D(() => n(P)?.text), Ee = /* @__PURE__ */ D(() => n(P)?.retries.size ? { label: "Try again", run: _t } : null);
        si(E, {
          error: !0,
          get text() {
            return n(te);
          },
          get action() {
            return n(Ee);
          },
          onclose: () => y(P, null)
        });
      }
    };
    $(el, (E) => {
      n(P) && E(kc);
    });
  }
  var Sc = b(el, 2);
  {
    var Ec = (E) => {
      var te = $n(), Ee = et(te);
      bo(Ee, () => n(T), (Qe) => {
        {
          let wt = /* @__PURE__ */ D(() => n(T)?.text), hn = /* @__PURE__ */ D(() => n(T)?.undo ? { label: "Undo", run: n(T).undo } : null);
          si(Qe, {
            get text() {
              return n(wt);
            },
            get action() {
              return n(hn);
            },
            onclose: () => y(T, null)
          });
        }
      }), k(E, te);
    };
    $(Sc, (E) => {
      n(T) && E(Ec);
    });
  }
  Y(() => {
    V = Fe(H, 1, "shell", null, V, { bare: n(a) === "grid" }), $o = Fe(Qo, 1, "status", null, $o, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Z) || n(we) && !n(ie))
    });
  }), k(e, Oa), St();
}
Pt(["click"]);
Af();
Uo();
ed(location.pathname === "/add" ? Mh : I1, { target: document.getElementById("app") });
