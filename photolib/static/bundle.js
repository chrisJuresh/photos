var To = Array.isArray, Mc = Array.prototype.indexOf, fs = Array.prototype.includes, Ms = Array.from, Tc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Ac = Object.getOwnPropertyDescriptors, Rc = Object.prototype, Pc = Array.prototype, ti = Object.getPrototypeOf, Qo = Object.isExtensible;
function Cc(e) {
  return typeof e == "function";
}
const Ht = () => {
};
function Lc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ni() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Oc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ea(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const dn = 2, ka = 4, Ts = 8, ri = 1 << 24, Dn = 16, qn = 32, Sr = 64, to = 128, Bn = 512, tn = 1024, nn = 2048, er = 4096, wn = 8192, Cn = 16384, ia = 32768, no = 1 << 25, jr = 65536, hs = 1 << 17, zc = 1 << 18, Ra = 1 << 19, Nc = 1 << 20, fr = 1 << 25, sa = 65536, vs = 1 << 21, ya = 1 << 22, Nr = 1 << 23, ta = Symbol("$state"), Ic = Symbol("legacy props"), jc = Symbol(""), ai = Symbol("attributes"), ro = Symbol("class"), ao = Symbol("style"), so = Symbol("text"), ls = Symbol("form reset"), Za = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Fc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Dc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Bc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function qc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Hc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Yc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Kc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Uc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Wc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Gc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Xc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Vc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Zc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Jc = 1, Qc = 2, si = 4, $c = 8, eu = 16, tu = 1, nu = 4, ru = 8, au = 16, su = 1, ou = 2, lu = 4, oi = 1, iu = 2, $t = Symbol("uninitialized"), cu = "http://www.w3.org/1999/xhtml";
function uu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function du() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function fu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function li(e) {
  return e === this.v;
}
function hu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ii(e) {
  return !hu(e, this.v);
}
let pn = null;
function Sa(e) {
  pn = e;
}
function kt(e, t = !1, r) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      pt
    ),
    l: null
  };
}
function St(e) {
  var t = (
    /** @type {ComponentContext} */
    pn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Ti(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, pn = t.p, e ?? /** @type {T} */
  {};
}
function ci() {
  return !0;
}
let Jr = [];
function ui() {
  var e = Jr;
  Jr = [], Lc(e);
}
function Vn(e) {
  if (Jr.length === 0 && !Ka) {
    var t = Jr;
    queueMicrotask(() => {
      t === Jr && ui();
    });
  }
  Jr.push(e);
}
function vu() {
  for (; Jr.length > 0; )
    ui();
}
function di(e) {
  var t = pt;
  if (t === null)
    return mt.f |= Nr, e;
  if ((t.f & ia) === 0 && (t.f & ka) === 0)
    throw e;
  zr(e, t);
}
function zr(e, t) {
  if (!(t !== null && (t.f & Cn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & to) !== 0) {
        if ((t.f & ia) === 0)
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
const pu = -7169;
function Wt(e, t) {
  e.f = e.f & pu | t;
}
function Ao(e) {
  (e.f & Bn) !== 0 || e.deps === null ? Wt(e, tn) : Wt(e, er);
}
function fi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & dn) === 0 || (t.f & sa) === 0 || (t.f ^= sa, fi(
        /** @type {Derived} */
        t.deps
      ));
}
function hi(e, t, r) {
  (e.f & nn) !== 0 ? t.add(e) : (e.f & er) !== 0 && r.add(e), fi(e.deps), Wt(e, tn);
}
let ts = !1;
function gu(e) {
  var t = ts;
  try {
    return ts = !1, [e(), ts];
  } finally {
    ts = t;
  }
}
function vi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Vn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let $o = !1;
function mu() {
  $o || ($o = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ls]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function bu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Qa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function pr(e) {
  var t = mt, r = pt;
  Hn(null), vr(null);
  try {
    return e();
  } finally {
    Hn(t), vr(r);
  }
}
function _u(e, t, r, a = r) {
  e.addEventListener(t, () => pr(r));
  const s = (
    /** @type {any} */
    e[ls]
  );
  s ? e[ls] = () => {
    s(), a(!0);
  } : e[ls] = () => a(!0), mu();
}
function wu(e) {
  let t = 0, r = oa(0), a;
  return () => {
    Oo() && (n(r), As(() => (t === 0 && (a = en(() => e(() => Ua(r)))), t += 1, () => {
      Vn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ua(r));
      });
    })));
  };
}
var yu = jr | Ra;
function xu(e, t, r, a) {
  new ku(e, t, r, a);
}
class ku {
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
  #b = wu(() => (this.#d = oa(this.#p), () => {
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
        pt
      );
      l.b = this, l.f |= to, a(o);
    }, this.parent = /** @type {Effect} */
    pt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = $a(() => {
      this.#h();
    }, yu);
  }
  #m() {
    try {
      this.#o = jn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Vn(s), r && (this.#i = jn(() => {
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
        fu();
        return;
      }
      r = !0, a && Zc(), this.#i !== null && ra(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        zr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = jn(() => t(this.#e)), Vn(() => {
      var r = this.#s = document.createDocumentFragment(), a = xr();
      r.append(a), this.#o = this.#v(() => jn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ht
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = jn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        No(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = jn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ht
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
    hi(t, this.#f, this.#g);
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
    var r = pt, a = mt, s = pn;
    vr(this.#a), Hn(this.#a), Sa(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return di(o), null;
    } finally {
      vr(r), Hn(a), Sa(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && ra(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Vn(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#p);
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
    ht?.is_fork ? (this.#o && ht.skip_effect(this.#o), this.#n && ht.skip_effect(this.#n), this.#i && ht.skip_effect(this.#i), ht.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Tn(this.#o), this.#o = null), this.#n && (Tn(this.#n), this.#n = null), this.#i && (Tn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return jn(() => {
            var c = (
              /** @type {Effect} */
              pt
            );
            c.b = this, c.f |= to, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return zr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Vn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        zr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => zr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Su(e, t, r, a) {
  const s = Wa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    pt
  ), i = Eu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & Cn) === 0) {
      i();
      try {
        a([...l, ...g]);
      } catch (m) {
        zr(m, c);
      }
      ps();
    }
  }
  var v = pi();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ Mu(g))).then(d).catch((g) => zr(g, c)).finally(v);
  }
  u ? u.then(() => {
    i(), f(), ps();
  }) : f();
}
function Eu() {
  var e = (
    /** @type {Effect} */
    pt
  ), t = mt, r = pn, a = (
    /** @type {Batch} */
    ht
  );
  return function(o = !0) {
    vr(e), Hn(t), Sa(r), o && (e.f & Cn) === 0 && (a?.activate(), a?.apply());
  };
}
function ps(e = !0) {
  vr(null), Hn(null), Sa(null), e && ht?.deactivate();
}
function pi() {
  var e = (
    /** @type {Effect} */
    pt
  ), t = e.b, r = (
    /** @type {Batch} */
    ht
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Wa(e) {
  var t = dn | nn;
  return pt !== null && (pt.f |= Ra), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: li,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      $t
    ),
    wv: 0,
    parent: pt,
    ac: null
  };
}
const Da = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Mu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    pt
  );
  a === null && Bc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    $t
  ), l = !mt, c = /* @__PURE__ */ new Set();
  return Hu(() => {
    var i = (
      /** @type {Effect} */
      pt
    ), u = ni();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Za && u.reject(g);
      }).finally(ps);
    } catch (g) {
      u.reject(g), ps();
    }
    var d = (
      /** @type {Batch} */
      ht
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var v = pi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Da);
      else
        for (const g of c.values())
          g.reject(Da);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const f = (g, m = void 0) => {
      v?.(), c.delete(u), m !== Da && (d.activate(), m ? (o.f |= Nr, Ea(o, m)) : ((o.f & Nr) !== 0 && (o.f ^= Nr), Ea(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), Qa(() => {
    for (const i of c)
      i.reject(Da);
  }), new Promise((i) => {
    function u(d) {
      function v() {
        d === s ? i(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function D(e) {
  const t = /* @__PURE__ */ Wa(e);
  return Li(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ro(e) {
  const t = /* @__PURE__ */ Wa(e);
  return t.equals = ii, t;
}
function Tu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Tn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Po(e) {
  var t, r = pt, a = e.parent;
  if (!Er && a !== null && e.v !== $t && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Cn | wn)) !== 0)
    return uu(), e.v;
  vr(a);
  try {
    e.f &= ~sa, Tu(e), t = Ii(e);
  } finally {
    vr(r);
  }
  return t;
}
function gi(e) {
  var t = Po(e);
  if (!e.equals(t) && (e.wv = zi(), (!ht?.is_fork || e.deps === null) && (ht !== null ? (ht.capture(e, t, !0), oo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Wt(e, tn);
    return;
  }
  Er || (Zn !== null ? (Oo() || ht?.is_fork) && Zn.set(e, t) : Ao(e));
}
function Au(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && pr(() => {
        t.ac.abort(Za), t.ac = null;
      }), t.fn !== null && (t.teardown = Ht), Ga(t, 0), zo(t));
}
function mi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ma(t);
}
let zs = null, va = null, ht = null, oo = null, Zn = null, lo = null, Ka = !1, Ns = !1, ba = null, is = null;
var el = 0;
let Ru = 1;
class Fr {
  id = Ru++;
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
    va === null ? zs = va = this : (va.#t = this, this.#r = va), va = this;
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
        Wt(s, nn), r(s);
      for (s of a.m)
        Wt(s, er), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, el++ > 1e3 && (this.#v(), Cu());
    for (const i of this.#c)
      this.#u.delete(i), Wt(i, nn), this.schedule(i);
    for (const i of this.#u)
      Wt(i, er), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ba = [], a = [], s = is = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw wi(i), this.#b() || this.discard(), u;
      }
    if (ht = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ba = null, is = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        _i(i, u);
      s.length > 0 && /** @type {unknown} */
      ht.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), oo = this, tl(a), tl(r), oo = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ht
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
    t.f ^= tn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (qn | Sr)) !== 0, c = l && (o & tn) !== 0, i = c || (o & wn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= tn : (o & ka) !== 0 ? r.push(s) : es(s) && ((o & Dn) !== 0 && this.#u.add(s), Ma(s));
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
      if (s !== null && !((a.f & dn) !== 0 && (a.f & (nn | er)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & dn) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (ya | Dn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Wt(l, nn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), ht = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      hi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== $t && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Nr) === 0 && (this.current.set(t, [r, a]), Zn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ht = this;
  }
  deactivate() {
    ht = null, Zn = null;
  }
  flush() {
    try {
      Ns = !0, ht = this, this.#m();
    } finally {
      el = 0, lo = null, ba = null, is = null, Ns = !1, ht = null, Zn = null, na.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Da);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = zs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [f, [g, m]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (t && g !== a)
            v.current.set(f, [g, m]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, g] of this.async_deriveds) {
          const m = v.async_deriveds.get(f);
          m && g.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...v.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        v.current.get(f)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const f of this.#g)
              v.unskip_effect(f, (g) => {
                (g.f & (Dn | ya)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            bi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const m = this.current.get(f);
            return m ? m[0] !== g[0] || m[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#p)
              (f.f & (Cn | wn | hs)) === 0 && Co(f, u, c) && ((f.f & (ya | Dn)) !== 0 ? (Wt(f, nn), v.schedule(f)) : v.#c.add(f));
          if (v.#s.length > 0 && !v.#d) {
            v.apply();
            for (var d of v.#s)
              v.#y(d, [], []);
            v.#s = [];
          }
          v.deactivate();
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
    this.#d || (this.#d = !0, Vn(() => {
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
    return (this.#i ??= ni()).promise;
  }
  static ensure() {
    if (ht === null) {
      const t = ht = new Fr();
      !Ns && !Ka && Vn(() => {
        t.#e || t.flush();
      });
    }
    return ht;
  }
  apply() {
    {
      Zn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (lo = t, t.b?.is_pending && (t.f & (ka | Ts | ri)) !== 0 && (t.f & ia) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ba !== null && r === pt && (mt === null || (mt.f & dn) === 0))
        return;
      if ((a & (Sr | qn)) !== 0) {
        if ((a & tn) === 0)
          return;
        r.f ^= tn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? zs = r : t.#t = r, r === null ? va = t : r.#r = t, this.linked = !1;
    }
  }
}
function Pu(e) {
  var t = Ka;
  Ka = !0;
  try {
    for (var r; ; ) {
      if (vu(), ht === null)
        return (
          /** @type {T} */
          r
        );
      ht.flush();
    }
  } finally {
    Ka = t;
  }
}
function Cu() {
  try {
    Uc();
  } catch (e) {
    zr(e, lo);
  }
}
let br = null;
function tl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Cn | wn)) === 0 && es(a) && (br = /* @__PURE__ */ new Set(), Ma(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ri(a), br?.size > 0)) {
        na.clear();
        for (const s of br) {
          if ((s.f & (Cn | wn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            br.has(l) && (br.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Cn | wn)) === 0 && Ma(i);
          }
        }
        br.clear();
      }
    }
    br = null;
  }
}
function bi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & dn) !== 0 ? bi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Dn)) !== 0 && (o & nn) === 0 && Co(s, t, a) && (Wt(s, nn), Lo(
        /** @type {Effect} */
        s
      ));
    }
}
function Co(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (fs.call(t, s))
        return !0;
      if ((s.f & dn) !== 0 && Co(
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
function Lo(e) {
  ht.schedule(e);
}
function _i(e, t) {
  if (!((e.f & qn) !== 0 && (e.f & tn) !== 0)) {
    (e.f & nn) !== 0 ? t.d.push(e) : (e.f & er) !== 0 && t.m.push(e), Wt(e, tn);
    for (var r = e.first; r !== null; )
      _i(r, t), r = r.next;
  }
}
function wi(e) {
  Wt(e, tn);
  for (var t = e.first; t !== null; )
    wi(t), t = t.next;
}
let gs = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let yi = !1;
function oa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: li,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const r = oa(e);
  return Li(r), r;
}
// @__NO_SIDE_EFFECTS__
function Lu(e, t = !1, r = !0) {
  const a = oa(e);
  return t || (a.equals = ii), a;
}
function w(e, t, r = !1) {
  mt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Jn || (mt.f & hs) !== 0) && ci() && (mt.f & (dn | Dn | ya | hs)) !== 0 && (hr === null || !hr.has(e)) && Vc();
  let a = r ? Et(t) : t;
  return Ea(e, a, is);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    na.set(e, Er ? t : e.v);
    var a = Fr.ensure();
    if (a.capture(e, t), (e.f & dn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & nn) !== 0 && Po(s), Zn === null && Ao(s);
    }
    e.wv = zi(), xi(e, nn, r), pt !== null && (pt.f & tn) !== 0 && (pt.f & (qn | Sr)) === 0 && (Nn === null ? Uu([e]) : Nn.push(e)), !a.is_fork && gs.size > 0 && !yi && Ou();
  }
  return t;
}
function Ou() {
  yi = !1;
  for (const e of gs) {
    (e.f & tn) !== 0 && Wt(e, er);
    let t;
    try {
      t = es(e);
    } catch {
      t = !0;
    }
    t && Ma(e);
  }
  gs.clear();
}
function zu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Ua(e) {
  w(e, e.v + 1);
}
function xi(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & nn) === 0;
      if (i && Wt(l, t), (c & hs) !== 0)
        gs.add(
          /** @type {Effect} */
          l
        );
      else if ((c & dn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Zn?.delete(u), (c & sa) === 0 && (c & Bn && (pt === null || (pt.f & vs) === 0) && (l.f |= sa), xi(u, er, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Dn) !== 0 && br !== null && br.add(d), r !== null ? r.push(d) : Lo(d);
      }
    }
}
function Et(e) {
  if (typeof e != "object" || e === null || ta in e)
    return e;
  const t = ti(e);
  if (t !== Rc && t !== Pc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = To(e), s = /* @__PURE__ */ Z(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = mt, u = aa;
    Hn(null), al(o);
    var d = c();
    return Hn(i), al(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Gc();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ Z(u.value);
          return r.set(i, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ Z($t));
            r.set(i, d), Ua(s);
          }
        } else
          w(u, $t), Ua(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ta)
          return e;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || wa(c, i)?.writable) && (d = l(() => {
          var g = Et(v ? c[i] : $t), m = /* @__PURE__ */ Z(g);
          return m;
        }), r.set(i, d)), d !== void 0) {
          var f = n(d);
          return f === $t ? void 0 : f;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = r.get(i);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(i), f = v?.v;
          if (v !== void 0 && f !== $t)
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
        if (i === ta)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== $t || Reflect.has(c, i);
        if (u !== void 0 || pt !== null && (!d || wa(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Et(c[i]) : $t, g = /* @__PURE__ */ Z(f);
            return g;
          }), r.set(i, u));
          var v = n(u);
          if (v === $t)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var v = r.get(i), f = i in c;
        if (a && i === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var m = r.get(g + "");
            m !== void 0 ? w(m, $t) : g in c && (m = l(() => /* @__PURE__ */ Z($t)), r.set(g + "", m));
          }
        if (v === void 0)
          (!f || wa(c, i)?.writable) && (v = l(() => /* @__PURE__ */ Z(void 0)), w(v, Et(u)), r.set(i, v));
        else {
          f = v.v !== $t;
          var _ = l(() => Et(u));
          w(v, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof i == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(i);
            Number.isInteger(k) && k >= x.v && w(x, k + 1);
          }
          Ua(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== $t;
        });
        for (var [u, d] of r)
          d.v !== $t && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Xc();
      }
    }
  );
}
function nl(e) {
  try {
    if (e !== null && typeof e == "object" && ta in e)
      return e[ta];
  } catch {
  }
  return e;
}
function Nu(e, t) {
  return Object.is(nl(e), nl(t));
}
var fn, ki, Si, Ei;
function Iu() {
  if (fn === void 0) {
    fn = window, ki = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Si = wa(t, "firstChild").get, Ei = wa(t, "nextSibling").get, Qo(e) && (e[ro] = void 0, e[ai] = null, e[ao] = void 0, e.__e = void 0), Qo(r) && (r[so] = void 0);
  }
}
function xr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
  return (
    /** @type {TemplateNode | null} */
    Si.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ja(e) {
  return (
    /** @type {TemplateNode | null} */
    Ei.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ _r(e);
}
function tt(e, t = !1) {
  {
    var r = /* @__PURE__ */ _r(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ja(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ja(a);
  return a;
}
function ju(e) {
  e.textContent = "";
}
function Mi() {
  return !1;
}
function Fu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Du(e) {
  pt === null && (mt === null && Kc(), Yc()), Er && Hc();
}
function Bu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Mr(e, t) {
  var r = pt;
  r !== null && (r.f & wn) !== 0 && (e |= wn);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: e | nn | Bn,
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
  ht?.register_created_effect(a);
  var s = a;
  if ((e & ka) !== 0)
    ba !== null ? ba.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ma(a);
    } catch (l) {
      throw Tn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ra) === 0 && (s = s.first, (e & Dn) !== 0 && (e & jr) !== 0 && s !== null && (s.f |= jr));
  }
  if (s !== null && (s.parent = r, r !== null && Bu(s, r), mt !== null && (mt.f & dn) !== 0 && (e & Sr) === 0)) {
    var o = (
      /** @type {Derived} */
      mt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Oo() {
  return mt !== null && !Jn;
}
function Qa(e) {
  const t = Mr(Ts, null);
  return Wt(t, tn), t.teardown = e, t;
}
function Tt(e) {
  Du();
  var t = (
    /** @type {Effect} */
    pt.f
  ), r = !mt && (t & qn) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(e);
  } else
    return Ti(e);
}
function Ti(e) {
  return Mr(ka | Nc, e);
}
function qu(e) {
  Fr.ensure();
  const t = Mr(Sr | Ra, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(t, () => {
      Tn(t), a(void 0);
    }) : (Tn(t), a(void 0));
  });
}
function Pa(e) {
  return Mr(ka, e);
}
function Hu(e) {
  return Mr(ya | Ra, e);
}
function As(e, t = 0) {
  return Mr(Ts | t, e);
}
function H(e, t = [], r = [], a = []) {
  Su(a, t, r, (s) => {
    Mr(Ts, () => {
      e(...s.map(n));
    });
  });
}
function $a(e, t = 0) {
  var r = Mr(Dn | t, e);
  return r;
}
function jn(e) {
  return Mr(qn | Ra, e);
}
function Ai(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Er, a = mt;
    rl(!0), Hn(null);
    try {
      t.call(null);
    } finally {
      rl(r), Hn(a);
    }
  }
}
function zo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && pr(() => {
      s.abort(Za);
    });
    var a = r.next;
    (r.f & Sr) !== 0 ? r.parent = null : Tn(r, t), r = a;
  }
}
function Yu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & qn) === 0 && Tn(t), t = r;
  }
}
function Tn(e, t = !0) {
  var r = !1;
  (t || (e.f & zc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Ku(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= no, zo(e, t && !r), Ga(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ai(e), e.f ^= no, e.f |= Cn;
  var s = e.parent;
  s !== null && s.first !== null && Ri(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Ku(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ja(e);
    e.remove(), e = r;
  }
}
function Ri(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ra(e, t, r = !0) {
  var a = [];
  Pi(e, a, !0);
  var s = () => {
    r && Tn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Pi(e, t, r) {
  if ((e.f & wn) === 0) {
    e.f ^= wn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Sr) === 0) {
        var l = (s.f & jr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & qn) !== 0 && (e.f & Dn) !== 0;
        Pi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function ms(e) {
  Ci(e, !0);
}
function Ci(e, t) {
  if ((e.f & wn) !== 0) {
    e.f ^= wn, (e.f & tn) === 0 && (Wt(e, nn), Fr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & jr) !== 0 || (r.f & qn) !== 0;
      Ci(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function No(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ja(r);
      t.append(r), r = s;
    }
}
let cs = !1, Er = !1;
function rl(e) {
  Er = e;
}
let mt = null, Jn = !1;
function Hn(e) {
  mt = e;
}
let pt = null;
function vr(e) {
  pt = e;
}
let hr = null;
function Li(e) {
  mt !== null && (hr ??= /* @__PURE__ */ new Set()).add(e);
}
let En = null, Pn = 0, Nn = null;
function Uu(e) {
  Nn = e;
}
let Oi = 1, Qr = 0, aa = Qr;
function al(e) {
  aa = e;
}
function zi() {
  return ++Oi;
}
function es(e) {
  var t = e.f;
  if ((t & nn) !== 0)
    return !0;
  if (t & dn && (e.f &= ~sa), (t & er) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (es(
        /** @type {Derived} */
        o
      ) && gi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Bn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Zn === null && Wt(e, tn);
  }
  return !1;
}
function Ni(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hr !== null && hr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & dn) !== 0 ? Ni(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Wt(o, nn) : (o.f & tn) !== 0 && Wt(o, er), Lo(
        /** @type {Effect} */
        o
      ));
    }
}
function Ii(e) {
  var t = En, r = Pn, a = Nn, s = mt, o = hr, l = pn, c = Jn, i = aa, u = e.f;
  En = /** @type {null | Value[]} */
  null, Pn = 0, Nn = null, mt = (u & (qn | Sr)) === 0 ? e : null, hr = null, Sa(e.ctx), Jn = !1, aa = ++Qr, e.ac !== null && (pr(() => {
    e.ac.abort(Za);
  }), e.ac = null);
  try {
    e.f |= vs;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ia;
    var f = e.deps, g = ht?.is_fork;
    if (En !== null) {
      var m;
      if (g || Ga(e, Pn), f !== null && Pn > 0)
        for (f.length = Pn + En.length, m = 0; m < En.length; m++)
          f[Pn + m] = En[m];
      else
        e.deps = f = En;
      if (Oo() && (e.f & Bn) !== 0)
        for (m = Pn; m < f.length; m++)
          (f[m].reactions ??= []).push(e);
    } else !g && f !== null && Pn < f.length && (Ga(e, Pn), f.length = Pn);
    if (ci() && Nn !== null && !Jn && f !== null && (e.f & (dn | er | nn)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Nn.length; m++)
        Ni(
          Nn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qr++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = Qr;
      if (t !== null)
        for (const _ of t)
          _.rv = Qr;
      Nn !== null && (a === null ? a = Nn : a.push(.../** @type {Source[]} */
      Nn));
    }
    return (e.f & Nr) !== 0 && (e.f ^= Nr), v;
  } catch (_) {
    return di(_);
  } finally {
    e.f ^= vs, En = t, Pn = r, Nn = a, mt = s, hr = o, Sa(l), Jn = c, aa = i;
  }
}
function Wu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Mc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & dn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !fs.call(En, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Bn) !== 0 && (o.f ^= Bn, o.f &= ~sa), o.v !== $t && Ao(o), o.ac !== null && pr(() => {
      o.ac.abort(Za), o.ac = null, Wt(o, nn);
    }), Au(o), Ga(o, 0);
  }
}
function Ga(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Wu(e, r[a]);
}
function Ma(e) {
  var t = e.f;
  if ((t & Cn) === 0) {
    Wt(e, tn);
    var r = pt, a = cs;
    pt = e, cs = (t & (qn | Sr)) === 0;
    try {
      (t & (Dn | ri)) !== 0 ? Yu(e) : zo(e), Ai(e);
      var s = Ii(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Oi;
      var o;
    } finally {
      cs = a, pt = r;
    }
  }
}
async function Dr() {
  await Promise.resolve(), Pu();
}
function n(e) {
  var t = e.f, r = (t & dn) !== 0;
  if (mt !== null && !Jn) {
    var a = pt !== null && (pt.f & Cn) !== 0;
    if (!a && (hr === null || !hr.has(e))) {
      var s = mt.deps;
      if ((mt.f & vs) !== 0)
        e.rv < Qr && (e.rv = Qr, En === null && s !== null && s[Pn] === e ? Pn++ : En === null ? En = [e] : En.push(e));
      else {
        mt.deps ??= [], fs.call(mt.deps, e) || mt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [mt] : fs.call(o, mt) || o.push(mt);
      }
    }
  }
  if (Er && na.has(e))
    return na.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Er) {
      var c = l.v;
      return ((l.f & tn) === 0 && l.reactions !== null || Fi(l)) && (c = Po(l)), na.set(l, c), c;
    }
    var i = (l.f & Bn) === 0 && !Jn && mt !== null && (cs || (mt.f & Bn) !== 0), u = (l.f & ia) === 0;
    es(l) && (i && (l.f |= Bn), gi(l)), i && !u && (mi(l), ji(l));
  }
  if (Zn?.has(e))
    return Zn.get(e);
  if ((e.f & Nr) !== 0)
    throw e.v;
  return e.v;
}
function ji(e) {
  if (e.f |= Bn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & dn) !== 0 && (t.f & Bn) === 0 && (mi(
        /** @type {Derived} */
        t
      ), ji(
        /** @type {Derived} */
        t
      ));
}
function Fi(e) {
  if (e.v === $t) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (na.has(t) || (t.f & dn) !== 0 && Fi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function en(e) {
  var t = Jn;
  try {
    return Jn = !0, e();
  } finally {
    Jn = t;
  }
}
const Gu = ["touchstart", "touchmove"];
function Xu(e) {
  return Gu.includes(e);
}
const Ba = Symbol("events"), Di = /* @__PURE__ */ new Set(), io = /* @__PURE__ */ new Set();
function Vu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || co.call(t, o), !o.cancelBubble)
      return pr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Vn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function zt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Vu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Qa(() => {
    t.removeEventListener(e, l, o);
  });
}
function J(e, t, r) {
  (t[Ba] ??= {})[e] = r;
}
function Ct(e) {
  for (var t = 0; t < e.length; t++)
    Di.add(e[t]);
  for (var r of io)
    r(e);
}
let sl = null;
function co(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  sl = e;
  var l = 0, c = sl === e && e[Ba];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Ba] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Tc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = mt, v = pt;
    Hn(null), vr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var m = o[Ba]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (_) {
          f ? g.push(_) : f = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let _ of g)
          queueMicrotask(() => {
            throw _;
          });
        throw f;
      }
    } finally {
      e[Ba] = t, delete e.currentTarget, Hn(d), vr(v);
    }
  }
}
const Zu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Ju(e) {
  return (
    /** @type {string} */
    Zu?.createHTML(e) ?? e
  );
}
function Bi(e) {
  var t = Fu("template");
  return t.innerHTML = Ju(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ta(e, t) {
  var r = (
    /** @type {Effect} */
    pt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function O(e, t) {
  var r = (t & oi) !== 0, a = (t & iu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Bi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _r(s)));
    var l = (
      /** @type {TemplateNode} */
      a || ki ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _r(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ta(c, i);
    } else
      Ta(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & oi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Bi(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ _r(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ _r(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ _r(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ _r(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _r(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ta(d, v);
    } else
      Ta(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function On(e, t) {
  return /* @__PURE__ */ Qu(e, t, "svg");
}
function on(e = "") {
  {
    var t = xr(e + "");
    return Ta(t, t), t;
  }
}
function Qn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = xr();
  return e.append(t, r), Ta(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let uo = !0;
function j(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[so] ??= e.nodeValue) && (e[so] = r, e.nodeValue = `${r}`);
}
function $u(e, t) {
  return ed(e, t);
}
const ns = /* @__PURE__ */ new Map();
function ed(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Iu();
  var i = void 0, u = qu(() => {
    var d = r ?? t.appendChild(xr());
    xu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        kt({});
        var m = (
          /** @type {ComponentContext} */
          pn
        );
        o && (m.c = o), s && (a.$$events = s), uo = l, i = e(g, a) || {}, uo = !0, St();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var m = 0; m < g.length; m++) {
        var _ = g[m];
        if (!v.has(_)) {
          v.add(_);
          var p = Xu(_);
          for (const P of [t, document]) {
            var x = ns.get(P);
            x === void 0 && (x = /* @__PURE__ */ new Map(), ns.set(P, x));
            var k = x.get(_);
            k === void 0 ? (P.addEventListener(_, co, { passive: p }), x.set(_, 1)) : x.set(_, k + 1);
          }
        }
      }
    };
    return f(Ms(Di)), io.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ns.get(p)
          ), _ = (
            /** @type {number} */
            m.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, co), m.delete(g), m.size === 0 && ns.delete(p)) : m.set(g, _);
        }
      io.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return td.set(i, u), i;
}
let td = /* @__PURE__ */ new WeakMap();
class Io {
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
        ms(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ms(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (Tn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            No(l, u), u.append(xr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Tn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ra(l, c, !1)) : c();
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
      r.includes(a) || (Tn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ht
    ), s = Mi();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = xr();
        o.append(l), this.#t.set(t, {
          effect: jn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          jn(() => r(this.anchor))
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
  var a = new Io(e), s = r ? jr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  $a(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const nd = Symbol("NaN");
function fo(e, t, r) {
  var a = new Io(e);
  $a(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    nd), a.ensure(s, r);
  });
}
function Xn(e, t) {
  return t;
}
function rd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let v = t[c];
    ra(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ho(e, Ms(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      ju(d), d.append(u), e.items.clear();
    }
    ho(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ho(e, t, r = !0) {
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
      o.f |= fr;
      const l = document.createDocumentFragment();
      No(o, l);
    } else
      Tn(t[s], r);
  }
}
var ol;
function gt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & si) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(xr());
  }
  var d = null, v = /* @__PURE__ */ Ro(() => {
    var P = r();
    return (
      /** @type {V[]} */
      To(P) ? P : P == null ? [] : Ms(P)
    );
  }), f, g = /* @__PURE__ */ new Map(), m = !0;
  function _(P) {
    (k.effect.f & Cn) === 0 && (k.pending.delete(P), k.fallback = d, ad(k, f, l, t, a), d !== null && (f.length === 0 ? (d.f & fr) === 0 ? ms(d) : (d.f ^= fr, qa(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function p(P) {
    k.pending.delete(P);
  }
  var x = $a(() => {
    f = /** @type {V[]} */
    n(v);
    for (var P = f.length, T = /* @__PURE__ */ new Set(), E = (
      /** @type {Batch} */
      ht
    ), L = Mi(), A = 0; A < P; A += 1) {
      var Y = f[A], B = a(Y, A), C = m ? null : c.get(B);
      C ? (C.v && Ea(C.v, Y), C.i && Ea(C.i, A), L && E.unskip_effect(C.e)) : (C = sd(
        c,
        m ? l : ol ??= xr(),
        Y,
        B,
        A,
        s,
        t,
        r
      ), m || (C.e.f |= fr), c.set(B, C)), T.add(B);
    }
    if (P === 0 && o && !d && (m ? d = jn(() => o(l)) : (d = jn(() => o(ol ??= xr())), d.f |= fr)), P > T.size && qc(), !m)
      if (g.set(E, T), L) {
        for (const [I, q] of c)
          T.has(I) || E.skip_effect(q.e);
        E.oncommit(_), E.ondiscard(p);
      } else
        _(E);
    n(v);
  }), k = { effect: x, items: c, pending: g, outrogroups: null, fallback: d };
  m = !1;
}
function ja(e) {
  for (; e !== null && (e.f & qn) === 0; )
    e = e.next;
  return e;
}
function ad(e, t, r, a, s) {
  var o = (a & $c) !== 0, l = t.length, c = e.items, i = ja(e.effect.first), u, d = null, v, f = [], g = [], m, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], _ = s(m, x), p = /** @type {EachItem} */
      c.get(_).e, (p.f & fr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], _ = s(m, x), p = /** @type {EachItem} */
    c.get(_).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & wn) !== 0 && (ms(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & fr) !== 0)
      if (p.f ^= fr, p === i)
        qa(p, null, r);
      else {
        var k = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Or(e, d, p), Or(e, p, k), qa(p, k, r), d = p, f = [], g = [], i = ja(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var P = g[0], T;
          d = P.prev;
          var E = f[0], L = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            qa(f[T], P, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Or(e, E.prev, L.next), Or(e, d, E), Or(e, L, P), i = P, d = L, x -= 1, f = [], g = [];
        } else
          u.delete(p), qa(p, i, r), Or(e, p.prev, p.next), Or(e, p, d === null ? e.effect.first : d.next), Or(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = ja(i.next);
      if (i === null)
        continue;
    }
    (p.f & fr) === 0 && f.push(p), d = p, i = ja(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (ho(e, Ms(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var A = [];
    if (u !== void 0)
      for (p of u)
        (p.f & wn) === 0 && A.push(p);
    for (; i !== null; )
      (i.f & wn) === 0 && i !== e.fallback && A.push(i), i = ja(i.next);
    var Y = A.length;
    if (Y > 0) {
      var B = (a & si) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < Y; x += 1)
          A[x].nodes?.a?.measure();
        for (x = 0; x < Y; x += 1)
          A[x].nodes?.a?.fix();
      }
      rd(e, A, B);
    }
  }
  o && Vn(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function sd(e, t, r, a, s, o, l, c) {
  var i = (l & Jc) !== 0 ? (l & eu) === 0 ? /* @__PURE__ */ Lu(r, !1, !1) : oa(r) : null, u = (l & Qc) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: jn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function qa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & fr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ja(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Rs(e, t, ...r) {
  var a = new Io(e);
  $a(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, jr);
}
const od = () => performance.now(), wr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => od(),
  tasks: /* @__PURE__ */ new Set()
};
function qi() {
  const e = wr.now();
  wr.tasks.forEach((t) => {
    t.c(e) || (wr.tasks.delete(t), t.f());
  }), wr.tasks.size !== 0 && wr.tick(qi);
}
function ld(e) {
  let t;
  return wr.tasks.size === 0 && wr.tick(qi), {
    promise: new Promise((r) => {
      wr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      wr.tasks.delete(t);
    }
  };
}
function rs(e, t) {
  pr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function id(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ll(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = id(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const cd = (e) => e;
function ud(e, t, r) {
  var a = (
    /** @type {Effect} */
    pt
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
        c = bs(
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
        var { position: u, width: d, height: v } = getComputedStyle(e);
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
          }, f.position = "absolute", f.width = d, f.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var m = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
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
function Br(e, t, r, a) {
  var s = (e & su) !== 0, o = (e & ou) !== 0, l = s && o, c = (e & lu) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function m() {
    return pr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var _ = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = bs(
        t,
        m(),
        g,
        1,
        () => {
          rs(t, "introstart");
        },
        () => {
          rs(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, g = bs(
        t,
        m(),
        f,
        0,
        () => {
          rs(t, "outrostart");
        },
        () => {
          rs(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    pt
  );
  if ((p.nodes.t ??= []).push(_), s && uo) {
    var x = c;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & jr) !== 0; )
        for (; (k = k.parent) && (k.f & Dn) === 0; )
          ;
      x = !k || (k.f & ia) !== 0;
    }
    x && Pa(() => {
      en(() => _.in());
    });
  }
}
function bs(e, t, r, a, s, o) {
  var l = a === 1;
  if (Cc(t)) {
    var c, i = !1;
    return Vn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = bs(e, x, r, a, s, o);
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
      abort: Ht,
      deactivate: Ht,
      reset: Ht,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = cd } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var m = ll(d(0, 1));
    g.push(m, m);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, P = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), T = [];
    if (P > 0) {
      var E = !1;
      if (d)
        for (var L = Math.ceil(P / 16.666666666666668), A = 0; A <= L; A += 1) {
          var Y = x + k * f(A / L), B = ll(d(Y, 1 - Y));
          T.push(B), E ||= B.overflow === "hidden";
        }
      E && (e.style.overflow = "hidden"), _ = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + k * f(C / P);
      }, v && ld(() => {
        if (p.playState !== "running") return !1;
        var C = _();
        return v(C, 1 - C), !0;
      });
    }
    p = e.animate(T, { duration: P, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Ht);
    },
    deactivate: () => {
      o = Ht;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function ln(e, t, r) {
  Pa(() => {
    var a = en(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Hi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Hi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function dd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Hi(e)) && (a && (a += " "), a += t);
  return a;
}
function jo(e) {
  return typeof e == "object" ? dd(e) : e ?? "";
}
const il = [...` 	
\r\f \v\uFEFF`];
function fd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || il.includes(a[l - 1])) && (c === a.length || il.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function cl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function hd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += cl(a)), s && (r += cl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[ro]
  );
  if (l !== r || l === void 0) {
    var c = fd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[ro] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Is(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function At(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ao]
  );
  if (s !== t) {
    var o = hd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[ao] = t;
  } else a && (Array.isArray(a) ? (Is(e, r?.[0], a[0]), Is(e, r?.[1], a[1], "important")) : Is(e, r, a));
  return a;
}
function Ha(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!To(t))
      return du();
    for (var a of e.options)
      a.selected = t.includes(ul(a));
    return;
  }
  for (a of e.options) {
    var s = ul(a);
    if (Nu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function as(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ha(e, e.__value);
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
  }), Qa(() => {
    t.disconnect();
  });
}
function ul(e) {
  return "__value" in e ? e.__value : e.value;
}
const vd = Symbol("is custom element"), pd = Symbol("is html"), gd = Fc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = Fo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== gd) || (e.value = t ?? "");
}
function md(e, t) {
  var r = Fo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function he(e, t, r, a) {
  var s = Fo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[jc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && bd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Fo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ai] ??= {
      [vd]: e.nodeName.includes("-"),
      [pd]: e.namespaceURI === cu
    }
  );
}
var dl = /* @__PURE__ */ new Map();
function bd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = dl.get(t);
  if (r) return r;
  dl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Ac(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ti(s);
  }
  return r;
}
function Yi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  _u(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = js(e) ? Fs(o) : o, r(o), ht !== null && a.add(ht), await Dr(), o !== (o = t())) {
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
  en(t) == null && e.value && (r(js(e) ? Fs(e.value) : e.value), ht !== null && a.add(ht)), As(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ht
      );
      if (a.has(o))
        return;
    }
    js(e) && s === Fs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function js(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Fs(e) {
  return e === "" ? null : +e;
}
class Do {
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
          Do.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var _d = /* @__PURE__ */ new Do({
  box: "border-box"
});
function qr(e, t, r) {
  var a = _d.observe(e, () => r(e[t]));
  Pa(() => (en(() => r(e[t])), a));
}
function Ds(e, t) {
  return e === t || e?.[ta] === t;
}
function yn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    pt
  );
  return Pa(() => {
    var l, c;
    return As(() => {
      l = c, c = [], en(() => {
        Ds(r(...c), e) || (t(e, ...c), l && Ds(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & no; )
        i = i.parent;
      const u = () => {
        c && Ds(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function wd(e, t, r = t) {
  var a = e === "x", s = () => pr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  As(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Pa(s), Qa(() => {
    removeEventListener("scroll", s);
  });
}
function Ki(e, t) {
  bu(window, ["resize"], () => pr(() => t(window[e])));
}
function ue(e, t, r, a) {
  var s = !0, o = (r & ru) !== 0, l = (r & au) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Wa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var f = ta in e || Ic in e;
    v = wa(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, m = !1;
  o ? [g, m] = gu(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Wc(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (i = !0, T);
  }, (r & nu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, E) {
        return arguments.length > 0 ? ((!E || p || m) && v(E ? _() : T), T) : _();
      })
    );
  }
  var x = !1, k = ((r & tu) !== 0 ? Wa : Ro)(() => (x = !1, _()));
  o && n(k);
  var P = (
    /** @type {Effect} */
    pt
  );
  return (
    /** @type {() => V} */
    (function(T, E) {
      if (arguments.length > 0) {
        const L = E ? n(k) : o ? Et(T) : T;
        return w(k, L), x = !0, c !== void 0 && (c = L), T;
      }
      return Er && x || (P.f & Cn) !== 0 ? k.v : n(k);
    })
  );
}
function An(e) {
  pn === null && Dc(), Tt(() => {
    const t = en(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const yd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(yd);
function xd(e) {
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
async function dr(e, t = {}) {
  const r = await fetch(e + xd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Wr(e, t) {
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
function fl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const qt = {
  // --- reads
  photos: (e) => dr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => dr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => dr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => dr("/api/triage/counts", { ...fl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dr("/api/triage/files"),
  screen: (e, t = {}) => dr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => dr("/api/triage/page", { ...fl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => dr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Wr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Wr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Wr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Wr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Wr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Wr("/api/reveal", { id: e }),
  revealOrigin: (e) => Wr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => dr("/api/triage/rebuild")
};
function kd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Sd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const hl = ["B", "KB", "MB", "GB", "TB"];
function Ln(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < hl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${hl[r]}`;
}
function vt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Ed, Md] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Ir(e, t = "long") {
  return (t === "long" ? Ed : Md).format(Ps(e));
}
const Td = new Intl.DateTimeFormat(void 0, { month: "long" }), Bo = new Intl.DateTimeFormat(void 0, { month: "short" }), Ad = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Ui = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ps(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Rd(e) {
  return e ? { name: Bo.format(Ps(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Pd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Ps(e);
  return {
    month: Bo.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Ui.format(r)
  };
}
function Cd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Ps(e), s = e.slice(0, 4), o = Ad.format(a), l = Ui.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Td : Bo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Wi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Gi = "photos.days";
function Ld() {
  const e = localStorage.getItem(Gi);
  return Wi.some(({ value: t }) => t === e) ? e : "above";
}
function Od(e) {
  return localStorage.setItem(Gi, e), e;
}
async function mr(e, t) {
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
const vl = 2e3, In = {
  status: () => mr(""),
  drives: () => mr("/drives"),
  shots: () => mr("/shots"),
  pick: () => mr("/pick", {}),
  scan: (e) => mr("/scan", e === void 0 ? {} : { source: e }),
  add: () => mr("/add", {}),
  stop: () => mr("/stop", {}),
  drop: () => mr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += vl)
      await mr("/choose", { [e]: t.slice(r, r + vl) });
  }
}, vo = (e) => `/api/import/t/${e.s}.webp`, zd = (e) => `/api/import/p/${e.s}.webp`, Nd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, _s = (e) => Nd[e.hint], Xi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", po = (e) => e ? Ir(e) : "No reliable date";
function Id(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Cs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const go = (e, t, r = t + "s") => `${vt(e)} ${e === 1 ? t : r}`, mo = (e, t) => [e && go(e, "photo"), t && go(t, "video")].filter(Boolean).join(" and "), bo = "http://www.w3.org/2000/svg", Zr = {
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
}, yr = {
  ...Zr,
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
}, jd = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: yr },
  { dark: "control", light: "controlLight", base: yr },
  { dark: "ink", light: "inkLight", base: yr },
  { dark: "tally", light: "tallyLight", base: yr },
  { dark: "tallyInk", light: "tallyInkLight", base: yr }
], _o = /* @__PURE__ */ new Set();
let Fn = { ...yr };
function Fd() {
  return Fn;
}
function Bs(e) {
  Fn = qd(e), qo();
  for (const t of _o) t(Fn);
  return Fn;
}
function Dd(e) {
  return _o.add(e), () => _o.delete(e);
}
function Ya(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Bd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: cn(Ya(e.r, t.r), 0, 255),
    g: cn(Ya(e.g, t.g), 0, 255),
    b: cn(Ya(e.b, t.b), 0, 255),
    a: cn(Ya(e.a, t.a), 0, 1)
  };
}
function qd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(yr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Bd(t[a], s) : r[a] = Ya(t[a], s);
  return r;
}
function zn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function pl(e, t) {
  const r = 0.4 + cn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - cn(t, 0, 100) / 100) };
}
function gl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? cn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return cn(o ** (0.1 + cn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Hd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Yd(e, t, r) {
  const a = cn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const m = g / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const v = [], f = (g, m, _, p) => {
    let x = Math.atan2(g, -m);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(p, _);
    k < 0 && (k += Math.PI * 2);
    const P = Ut(gl(k, r), 3);
    v.push(`rgba(255, 255, 255, ${P}) ${Ut(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, m, _] of Hd)
    for (let p = 0; p <= u; p++) {
      const [x, k] = d[_ ? u - p : p];
      f(g * (c + x), m * (i + k), g * x ** (a - 1), -m * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ut(gl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function qo() {
  const e = Fn, t = document.documentElement.style, r = pl(e.refFresnelRange, e.refFresnelHardness), a = pl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", zn(e.tint)), t.setProperty("--glass-tint-light", zn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", zn(e.sheet)), t.setProperty("--glass-tint-sheet-light", zn(e.sheetLight)), t.setProperty("--glass-ctl-dark", zn(e.control)), t.setProperty("--glass-ctl-light", zn(e.controlLight)), t.setProperty("--glass-text-dark", zn(e.ink)), t.setProperty("--glass-text-light", zn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", zn(e.tally)), t.setProperty("--glass-tint-tally-light", zn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", zn(e.tallyInk)), t.setProperty("--glass-text-tally-light", zn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ut(e.shadowX)}px ${Ut(-e.shadowY)}px ${Ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ut(cn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ut(Math.log2(cn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(cn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function cn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Kd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const Ud = 0.75;
function Wd(e, t, r) {
  const a = e / 2, s = t / 2, o = cn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (f, g) => Kd(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, m = Math.asin(cn(g * g, 0, 1)), _ = Math.asin(cn(Math.sin(m) / i, 0, 1));
    v[f] = Math.tan(m - _) * c;
  }
  return (f, g) => {
    const m = Math.max(-u(f, g), Ud);
    if (m >= c) return null;
    const _ = v[Math.round(m / c * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), k = u(f, g + p) - u(f, g - p), P = Math.hypot(x, k);
    if (P === 0) return null;
    const T = -_ / P;
    return { dx: x * T, dy: k * T };
  };
}
function Gd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (_ + 0.5) / r);
      if (!x) continue;
      const k = _ * s + p;
      v[k] = x.dx, f[k] = x.dy;
      const P = Math.hypot(x.dx, x.dy);
      P > g && (g = P);
    }
  const m = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + cn(Math.round(v[_] * m), -127, 127), u[p + 1] = 128 + cn(Math.round(f[_] * m), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const qs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Hs(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Xd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let pa = null, Vd = 0;
function Zd() {
  if (pa) return pa;
  const e = document.createElementNS(bo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), pa = document.createElementNS(bo, "defs"), e.appendChild(pa), document.body.appendChild(e), pa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Xd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, pa;
}
function un(e) {
  const t = `glass-refract-${++Vd}`, r = document.createElementNS(bo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Zd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Fn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Fn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), E = T.borderTopLeftRadius, L = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Fn,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : Fn.shapeRadius,
      shapeRoundness: L ? 2 ** L : Fn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Yd(a, s, f()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const T = f(), E = Gd(a, s, o, Wd(a, s, T)), L = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Hs(E.scale * (1 + L), qs[0], "r") + Hs(E.scale, qs[1], "g") + Hs(E.scale * (1 - L), qs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const A = getComputedStyle(e).backdropFilter.includes("url(");
    A || (d = "", v()), e.classList.toggle("bends", A), u = i.map((Y) => Fn[Y]).join(" ");
  }
  function _() {
    c || (c = requestAnimationFrame(() => {
      c = 0, m();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const E = T.borderBoxSize?.[0], L = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), _();
  }
  k();
  const P = Dd(() => {
    g(), i.map((T) => Fn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), P(), p.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Jd = /* @__PURE__ */ O('<h2 class="svelte-6fjrsh"> </h2>'), Qd = /* @__PURE__ */ O("<section><!> <!></section>");
function Ho(e, t) {
  let r = ue(t, "title", 3, ""), a = ue(t, "middle", 3, !1);
  var s = Qd();
  let o;
  var l = h(s);
  {
    var c = (u) => {
      var d = Jd(), v = h(d);
      H(() => j(v, r())), S(u, d);
    };
    $(l, (u) => {
      r() && u(c);
    });
  }
  var i = b(l, 2);
  Rs(i, () => t.children), ln(s, (u) => un?.(u)), H(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), S(e, s);
}
var $d = /* @__PURE__ */ O('<span class="where svelte-7wjaef"> </span>'), ef = /* @__PURE__ */ On('<path d="m15 25 6.5 6.5L34 18"></path>'), tf = /* @__PURE__ */ On('<path d="M24 14v13M24 33.5v.1"></path>'), nf = /* @__PURE__ */ O(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), rf = /* @__PURE__ */ O(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), af = /* @__PURE__ */ O('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), sf = /* @__PURE__ */ O('<li class="dim svelte-7wjaef"> </li>'), of = /* @__PURE__ */ O('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), lf = /* @__PURE__ */ O('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), cf = /* @__PURE__ */ O('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function uf(e, t) {
  kt(t, !0);
  const r = (c) => {
    var i = $d(), u = h(i);
    H(
      (d) => {
        he(i, "title", t.batch.source), j(u, d);
      },
      [() => Cs(t.batch.source)]
    ), S(c, i);
  }, a = /* @__PURE__ */ D(() => t.batch.summary), s = /* @__PURE__ */ D(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ D(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ D(() => [
    [
      "Added",
      mo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Ln(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && vt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && vt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && vt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && vt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && vt(n(s))
    ]
  ].filter((c) => c[1]));
  Ho(e, {
    middle: !0,
    children: (c, i) => {
      var u = cf(), d = tt(u);
      let v;
      var f = b(h(d));
      {
        var g = (Y) => {
          var B = ef();
          S(Y, B);
        }, m = (Y) => {
          var B = tf();
          S(Y, B);
        };
        $(f, (Y) => {
          n(a).complete ? Y(g) : Y(m, -1);
        });
      }
      var _ = b(d, 2);
      {
        var p = (Y) => {
          var B = nf(), C = b(tt(B), 2), I = b(h(C));
          r(I), S(Y, B);
        }, x = (Y) => {
          var B = rf(), C = b(tt(B), 2), I = h(C);
          r(I), S(Y, B);
        }, k = (Y) => {
          var B = of(), C = b(tt(B), 2), I = h(C), q = b(I);
          r(q);
          var X = b(q), Q = b(C, 2), be = h(Q);
          gt(be, 17, () => n(a).problems, (se) => se.name + se.why, (se, ye) => {
            var pe = af(), ne = h(pe), Se = h(ne), G = b(ne, 2), ve = h(G);
            H(() => {
              j(Se, n(ye).name), j(ve, n(ye).why);
            }), S(se, pe);
          });
          var ie = b(be, 2);
          {
            var me = (se) => {
              var ye = sf(), pe = h(ye);
              H((ne) => j(pe, `and ${ne ?? ""} more`), [
                () => vt(n(a).problem_count - n(a).problems.length)
              ]), S(se, ye);
            };
            $(ie, (se) => {
              n(a).problem_count > n(a).problems.length && se(me);
            });
          }
          H(
            (se) => {
              j(I, `${se ?? ""} in `), j(X, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => go(n(a).problem_count, "file")]
          ), S(Y, B);
        };
        $(_, (Y) => {
          n(a).complete ? Y(p) : n(a).checked ? Y(k, -1) : Y(x, 1);
        });
      }
      var P = b(_, 2);
      gt(P, 21, () => n(l), ([Y, B]) => Y, (Y, B) => {
        var C = /* @__PURE__ */ D(() => ea(n(B), 2));
        let I = () => n(C)[0], q = () => n(C)[1];
        var X = lf(), Q = h(X), be = h(Q), ie = b(Q), me = h(ie);
        H(() => {
          j(be, I()), j(me, q());
        }), S(Y, X);
      });
      var T = b(P, 2), E = h(T), L = b(E, 2), A = h(L);
      H(() => {
        v = Fe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), j(A, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", E, function(...Y) {
        t.onread?.apply(this, Y);
      }), J("click", L, () => {
        t.onread(), location.assign("/");
      }), S(c, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Ct(["click"]);
const df = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Vi(e) {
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
  const o = Fa(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = df[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Fa(d)[Fa(d).indexOf(t) + u];
    else if (d) {
      const v = Fa(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? Fa(f) : [];
      c = g.find((m) => m.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Fa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ws(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ys(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var ff = /* @__PURE__ */ O('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), hf = /* @__PURE__ */ O('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Zi(e, t) {
  kt(t, !0);
  let r = ue(t, "items", 19, () => []), a = ue(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
  Tt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), An(() => {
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
  var i = hf();
  zt("pointerdown", fn, (d) => n(s) && !n(s).contains(d.target) && a()()), zt("scroll", fn, () => a()()), zt("blur", fn, () => a()()), zt("keydown", fn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  gt(i, 21, r, (d) => d.label, (d, v) => {
    var f = ff(), g = h(f), m = h(g);
    H(() => j(m, n(v).label)), J("click", f, () => c(n(v))), S(d, f);
  }), yn(i, (d) => w(s, d), () => n(s)), ln(i, (d) => un?.(d)), H(() => u = At(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", i, function(...d) {
    Vi?.apply(this, d);
  }), J("contextmenu", i, (d) => d.preventDefault()), Br(1, i, () => ws, () => ({ duration: 140 })), Br(2, i, () => ws, () => ({ duration: 90 })), S(e, i), St();
}
Ct(["keydown", "contextmenu", "click"]);
var vf = /* @__PURE__ */ O('<button class="menu svelte-boz1c"> </button>'), pf = /* @__PURE__ */ O('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ys(e, t) {
  kt(t, !0);
  let r = ue(t, "no", 3, "Keep reviewing"), a = ue(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  Tt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = pf(), l = h(o), c = h(l), i = h(c), u = b(c, 2);
  Rs(u, () => t.children);
  var d = b(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = vf(), k = h(x);
      H(() => j(k, r())), J("click", x, function(...P) {
        t.onno?.apply(this, P);
      }), S(p, x);
    };
    $(v, (p) => {
      r() && p(f);
    });
  }
  var g = b(v, 2);
  let m;
  var _ = h(g);
  ln(o, (p) => un?.(p)), yn(o, (p) => w(s, p), () => n(s)), H(() => {
    he(o, "aria-label", t.title), j(i, t.title), m = Fe(g, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), j(_, t.yes);
  }), zt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), J("click", o, (p) => p.target === n(s) && t.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), S(e, o), St();
}
Ct(["click", "keydown"]);
const Gr = 236, gf = 300, _a = 6, us = 8, wo = 12, mf = 42, ml = 58, Ji = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Qi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Xi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function bf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = bl(r, s, a, t)), s = [];
  }, l = Qi(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: ml, indices: u }), a += ml;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([v], t) < Gr * 0.8) {
        o();
        const m = [[]];
        for (const p of d.items)
          Xr([{ unit: d, items: m.at(-1) }], t) <= Gr && m.push([]), m.at(-1).push(p);
        const _ = Xr([{ unit: d, items: m[0] }], t);
        m.forEach((p, x) => {
          const k = x === m.length - 1;
          a = bl(r, [{ unit: d, items: p, first: !x, last: k }], a, t, _);
        });
        continue;
      }
      const f = Xr(s, t), g = Xr([...s, v], t);
      s.length && g < Gr && Gr / g > f / Gr && o(), s.push(v), Xr(s, t) <= Gr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (e) => e.unit.items.length > 1;
function $i(e, t) {
  return xa(e) || xa(t) ? wo : _a;
}
function Xr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= _a * (s.items.length - 1) + (xa(s) ? us * 2 : 0), o && (r -= $i(e[o - 1], s));
    for (const l of s.items) a += Ji(l);
  }), a ? r / a : 1 / 0;
}
function bl(e, t, r, a, s = 0) {
  const o = Xr(t, a), l = s ? Math.min(o, s) : o <= gf ? o : Gr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], v = i && u ? mf : 0, f = d ? us : _a;
  i && e.at(-1)?.panels?.length === 0 && (r += wo - _a);
  const g = [], m = [];
  let _ = 0;
  t.forEach((x, k) => {
    k && (_ += $i(t[k - 1], x));
    const P = Math.round(_);
    if (xa(x) && (_ += us), x.items.forEach((T, E) => {
      E && (_ += _a);
      const L = Math.round(_);
      _ += Ji(T) * l, g.push({ index: T.index, twin: T.twin, x: L, y: v, w: Math.round(_) - L, h: c });
    }), xa(x)) {
      _ += us;
      const { g: T, size: E } = x.unit, L = s ? a : Math.round(_) - P;
      m.push({ g: T, size: E, x: P, w: L, h: v + c + f, label: u, last: d });
    }
  });
  const p = v + c + (i ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: m }), r + p + (i ? d ? wo : 0 : _a);
}
function _f(e, t, r) {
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
function wf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Ks(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const ds = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function ec(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const yf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function _l(e, t, r, a = ec(t)) {
  const s = t.filter((l) => ds[e].has(l, a, r)), o = Qi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function xf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function tc(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? i ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, _ = 0;
    const p = (q, X, Q) => {
      const be = [];
      for (let ie = 0; ie < X; ie++)
        for (let me = ie ? 0 : 1; me * X < q * (X - ie); me++) {
          const se = t[m + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          be.push((se / 7.5 - 1) * Q);
        }
      return be;
    }, x = p(f, g, c), k = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), T = f / g, E = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), L = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), A = document.createElement("canvas");
    A.width = E, A.height = L;
    const Y = A.getContext("2d", { willReadFrequently: !0 }), B = Y.createImageData(E, L), C = [], I = [];
    for (let q = 0, X = 0; q < L; q++)
      for (let Q = 0; Q < E; Q++, X += 4) {
        let be = s, ie = o, me = l;
        for (let ne = 0; ne < f; ne++) C[ne] = Math.cos(Math.PI / E * (Q + 0.5) * ne);
        for (let ne = 0; ne < g; ne++) I[ne] = Math.cos(Math.PI / L * (q + 0.5) * ne);
        for (let ne = 0, Se = 0; ne < g; ne++)
          for (let G = ne ? 0 : 1; G * g < f * (g - ne); G++, Se++)
            be += x[Se] * C[G] * I[ne] * 2;
        for (let ne = 0, Se = 0; ne < 3; ne++)
          for (let G = ne ? 0 : 1; G < 3 - ne; G++, Se++) {
            const ve = C[G] * I[ne] * 2;
            ie += k[Se] * ve, me += P[Se] * ve;
          }
        const se = be - 2 / 3 * ie, ye = (3 * be - se + me) / 2, pe = ye - me;
        B.data[X] = Math.max(0, Math.min(255, Math.round(255 * ye))), B.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), B.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), B.data[X + 3] = 255;
      }
    return Y.putImageData(B, 0, 0), A.toDataURL();
  } catch {
    return null;
  }
}
var kf = /* @__PURE__ */ O("<span> </span>"), Sf = /* @__PURE__ */ O('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ef = /* @__PURE__ */ O('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Mf(e, t) {
  kt(t, !0);
  const r = /* @__PURE__ */ D(() => [
    t.best && "Best",
    _s(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Ef();
  let s, o;
  var l = h(a), c = h(l), i = b(l, 2);
  gt(i, 20, () => n(r), (g) => g, (g, m) => {
    var _ = kf();
    let p;
    var x = h(_);
    H(
      (k) => {
        p = Fe(_, 1, "svelte-1q5l86f", null, p, k), j(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === _s(t.shot) })
      ]
    ), S(g, _);
  });
  var u = b(i, 2), d = h(u);
  {
    var v = (g) => {
      var m = on("Discard");
      S(g, m);
    }, f = (g) => {
      var m = Sf(), _ = tt(m), p = h(_);
      H(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), S(g, m);
    };
    $(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  H(
    (g, m) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(a, "data-shot", t.shot.s), he(a, "data-at", t.box.index), o = At(a, "", o, g), he(l, "aria-label", t.shot.files[0]), he(c, "src", m), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${tc(t.shot.th)})` : null
      }),
      () => vo(t.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), S(e, a), St();
}
Ct(["contextmenu", "click"]);
const nc = "photos.theme", rc = "dark";
function ac() {
  return document.documentElement.dataset.theme === "light" ? "light" : rc;
}
function Tf() {
  const e = localStorage.getItem(nc), t = e === "dark" || e === "light" ? e : rc;
  return document.documentElement.dataset.theme = t, t;
}
function sc(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(nc, e), e;
}
var Af = /* @__PURE__ */ On('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Rf = /* @__PURE__ */ On('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Pf = /* @__PURE__ */ O('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function yo(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ Z(Et(ac()));
  const a = /* @__PURE__ */ D(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Pf(), o = h(s), l = h(o);
  {
    var c = (u) => {
      var d = Af();
      S(u, d);
    }, i = (u) => {
      var d = Rf();
      S(u, d);
    };
    $(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  H(() => {
    he(s, "title", n(a)), he(s, "aria-label", n(a));
  }), J("click", s, () => w(r, sc(n(r) === "dark" ? "light" : "dark"), !0)), S(e, s), St();
}
Ct(["click"]);
var Cf = /* @__PURE__ */ O('<h1 class="svelte-1i8pk67">Add photos</h1>'), Lf = /* @__PURE__ */ O('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function oc(e, t) {
  kt(t, !0);
  let r = ue(t, "children", 3, void 0), a = ue(t, "wide", 3, !1), s = ue(t, "height", 15, 0);
  var o = Lf();
  let l;
  var c = h(o), i = h(c), u = h(i), d = b(i, 2), v = h(d);
  {
    var f = (p) => {
      var x = Qn(), k = tt(x);
      Rs(k, r), S(p, x);
    }, g = (p) => {
      var x = Cf();
      S(p, x);
    };
    $(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var m = b(d, 2), _ = h(m);
  yo(_, {}), ln(c, (p) => un?.(p)), Pa(() => qr(c, "clientHeight", s)), H(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), S(e, o), St();
}
Ct(["click"]);
var Of = /* @__PURE__ */ O('<span class="hint svelte-nogjv9"> </span>'), zf = /* @__PURE__ */ O('<img alt="" decoding="sync" draggable="false"/>'), Nf = /* @__PURE__ */ O('<figcaption class="svelte-nogjv9">New</figcaption>'), If = /* @__PURE__ */ O('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), jf = /* @__PURE__ */ O('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Ff = /* @__PURE__ */ O('<span class="best svelte-nogjv9">Best</span> ', 1), Df = /* @__PURE__ */ O('<span class="which svelte-nogjv9"><!> alike</span>'), Bf = /* @__PURE__ */ O('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), qf = /* @__PURE__ */ O('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Hf(e, t) {
  kt(t, !0);
  const r = 15, a = /* @__PURE__ */ D(() => t.members[t.index]), s = /* @__PURE__ */ D(() => n(a).twin ?? t.group.find((V) => V.twin)?.twin), o = /* @__PURE__ */ D(() => {
    const V = t.members.findIndex((Ke) => Ke.g === n(a).g), Ce = t.members.filter((Ke) => Ke.g === n(a).g).length, Ye = Ce > r ? t.index : V + Math.floor((Ce - 1) / 2), ot = Math.max(0, Math.min(Ye - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(ot, ot + r).map((Ke, ze) => ({ item: Ke, at: ot + ze }));
  }), l = /* @__PURE__ */ D(() => t.members.map((V, Ce) => ({ item: V, at: Ce })).filter(({ item: V, at: Ce }) => Math.abs(Ce - t.index) < 2 || V.g === n(a).g && Math.abs(Ce - t.index) < 12));
  let c = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(0);
  function u(V) {
    if (!V.w || !V.h) return { w: n(c), h: n(i) };
    const Ce = Math.min(n(c) / V.w, n(i) / V.h);
    return { w: Math.round(V.w * Ce), h: Math.round(V.h * Ce) };
  }
  let d = /* @__PURE__ */ Z(null);
  Tt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ Z(null);
  Tt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = qf(), g = h(f), m = h(g), _ = h(m), p = b(m, 2), x = h(p), k = b(p, 2);
  {
    var P = (V) => {
      var Ce = Of(), Ye = h(Ce);
      H((ot) => j(Ye, ot), [() => _s(n(a))]), S(V, Ce);
    }, T = /* @__PURE__ */ D(() => _s(n(a)));
    $(k, (V) => {
      n(T) && V(P);
    });
  }
  var E = b(k, 4), L = h(E), A = b(E, 2);
  ln(A, (V) => un?.(V));
  var Y = b(g, 2), B = h(Y);
  ln(B, (V) => un?.(V));
  var C = b(B, 2);
  let I;
  var q = h(C);
  gt(q, 21, () => n(l), ({ item: V, at: Ce }) => V.s, (V, Ce) => {
    let Ye = () => n(Ce).item, ot = () => n(Ce).at;
    const Ke = /* @__PURE__ */ D(() => u(Ye()));
    var ze = zf();
    let Ue, $e;
    H(
      (ge, Oe) => {
        he(ze, "src", ge), Ue = Fe(ze, 1, "svelte-nogjv9", null, Ue, { now: ot() === t.index }), $e = At(ze, "", $e, Oe);
      },
      [
        () => zd(Ye()),
        () => ({
          width: `${n(Ke).w ?? ""}px`,
          height: `${n(Ke).h ?? ""}px`,
          "background-image": `url(${vo(Ye()) ?? ""})`
        })
      ]
    ), S(V, ze);
  });
  var X = b(q, 2);
  {
    var Q = (V) => {
      var Ce = Nf();
      S(V, Ce);
    };
    $(X, (V) => {
      n(s) && V(Q);
    });
  }
  var be = b(C, 2);
  {
    var ie = (V) => {
      const Ce = /* @__PURE__ */ D(() => u(n(s)));
      var Ye = If(), ot = h(Ye), Ke = h(ot);
      let ze;
      var Ue = b(ot, 2), $e = h(Ue);
      H(
        (ge) => {
          he(Ke, "src", `/d/${n(s).s ?? ""}.webp`), ze = At(Ke, "", ze, {
            width: `${n(Ce).w ?? ""}px`,
            height: `${n(Ce).h ?? ""}px`
          }), j($e, `Already in your library${ge ?? ""}`);
        },
        [
          () => n(s).t ? `, ${po(n(s).t.slice(0, 10))}` : ""
        ]
      ), S(V, Ye);
    };
    $(be, (V) => {
      n(s) && V(ie);
    });
  }
  var me = b(be, 2);
  ln(me, (V) => un?.(V));
  var se = b(Y, 2), ye = h(se);
  gt(ye, 21, () => n(o), ({ item: V, at: Ce }) => V.s, (V, Ce) => {
    let Ye = () => n(Ce).item, ot = () => n(Ce).at;
    var Ke = jf();
    let ze;
    var Ue = h(Ke);
    H(
      ($e) => {
        ze = Fe(Ke, 1, "small svelte-nogjv9", null, ze, {
          now: ot() === t.index,
          out: !t.kept[Ye().s],
          linked: ot() > 0 && t.members[ot() - 1].g === Ye().g
        }), he(Ke, "aria-label", Ye().files[0]), he(Ue, "src", $e);
      },
      [() => vo(Ye())]
    ), J("click", Ke, () => t.ongo(ot() - t.index)), S(V, Ke);
  }), yn(ye, (V) => w(v, V), () => n(v));
  var pe = b(ye, 2), ne = h(pe);
  {
    var Se = (V) => {
      var Ce = Df(), Ye = h(Ce);
      {
        var ot = (ze) => {
          var Ue = Ff(), $e = b(tt(Ue));
          H(() => j($e, ` of ${t.group.length ?? ""}`)), S(ze, Ue);
        }, Ke = (ze) => {
          var Ue = on();
          H(($e) => j(Ue, `${$e ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), S(ze, Ue);
        };
        $(Ye, (ze) => {
          t.best ? ze(ot) : ze(Ke, -1);
        });
      }
      S(V, Ce);
    };
    $(ne, (V) => {
      t.group.length > 1 && V(Se);
    });
  }
  var G = b(ne, 2);
  let ve;
  var Pe = h(G), ae = b(G, 2), _e = h(ae), Be = b(_e), Ge = h(Be), we = b(ae, 2);
  {
    var Ae = (V) => {
      var Ce = Bf();
      J("click", Ce, function(...Ye) {
        t.onbest?.apply(this, Ye);
      }), S(V, Ce);
    };
    $(we, (V) => {
      t.group.length > 1 && V(Ae);
    });
  }
  ln(pe, (V) => un?.(V)), yn(f, (V) => w(d, V), () => n(d)), H(
    (V, Ce, Ye, ot) => {
      he(f, "aria-label", n(a).files[0]), j(_, V), j(x, `${Ce ?? ""}${Ye ?? ""} · ${ot ?? ""}`), j(L, `${t.index + 1} of ${t.members.length ?? ""}`), B.disabled = t.index === 0, I = Fe(C, 1, "svelte-nogjv9", null, I, { out: !t.kept[n(a).s] }), me.disabled = t.index === t.members.length - 1, ve = Fe(G, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(a).s] }), j(Pe, t.kept[n(a).s] ? "Keeping" : "Discarded"), j(_e, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), j(Ge, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => po(Xi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Ln(n(a).bytes)
    ]
  ), zt("cancel", f, (V) => {
    V.preventDefault(), t.onclose();
  }), zt("wheel", f, (V) => V.preventDefault()), J("click", A, function(...V) {
    t.onclose?.apply(this, V);
  }), J("click", B, () => t.ongo(-1)), qr(q, "clientWidth", (V) => w(c, V)), qr(q, "clientHeight", (V) => w(i, V)), J("click", me, () => t.ongo(1)), J("click", ae, function(...V) {
    t.onflip?.apply(this, V);
  }), S(e, f), St();
}
Ct(["click"]);
var Yf = /* @__PURE__ */ O('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Kf = /* @__PURE__ */ O('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Uf = /* @__PURE__ */ O('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Wf = /* @__PURE__ */ O("<div><!></div>"), Gf = /* @__PURE__ */ O('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Xf = /* @__PURE__ */ O('<div class="row svelte-1bn1j5r"><!> <!></div>'), Vf = /* @__PURE__ */ O('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Zf = /* @__PURE__ */ O('<p class="empty svelte-1bn1j5r"> </p>'), Jf = /* @__PURE__ */ O('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Qf = /* @__PURE__ */ O('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), wl = /* @__PURE__ */ O("<li> </li>"), $f = /* @__PURE__ */ O('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), eh = /* @__PURE__ */ O("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), th = /* @__PURE__ */ O('<kbd class="svelte-1bn1j5r"> </kbd>'), nh = /* @__PURE__ */ O('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), rh = /* @__PURE__ */ O('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ah = /* @__PURE__ */ O('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function sh(e, t) {
  kt(t, !0);
  let r = ue(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(Et({})), l = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z("all"), u = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ Z(!1), m = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ Z([]), p = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ Z(0), k = /* @__PURE__ */ Z(0), P = /* @__PURE__ */ Z(800), T = /* @__PURE__ */ Z(56);
  const E = /* @__PURE__ */ D(() => ec(n(s))), L = /* @__PURE__ */ D(() => new Set([...n(E).values()].filter((z) => z.length > 1).map((z) => Ks(z).s))), A = /* @__PURE__ */ D(() => bf(n(u), n(x))), Y = /* @__PURE__ */ D(() => n(A).rows.filter((z) => z.top + z.height > n(k) - a && z.top < n(k) + n(P) + a)), B = /* @__PURE__ */ D(() => {
    const z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (z.keeping += 1, z.bytes += U.bytes, U.k === "video" && (z.videos += 1)) : U.old || (z.discarding += 1);
    return z;
  }), C = /* @__PURE__ */ D(() => mo(n(B).keeping - n(B).videos, n(B).videos)), I = /* @__PURE__ */ D(() => Object.keys(ds).map((z) => [
    z,
    n(s).reduce((U, de) => U + (ds[z].has(de, n(E), n(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      w(s, yf((await In.shots()).shots)), w(o, Object.fromEntries(n(s).map((z) => [z.s, z.keep])), !0), n(l) ? w(u, _l(n(i), n(s), n(o))) : await ie(Q.view ?? n(i)), w(l, !0);
    } catch (z) {
      w(c, z.message, !0);
    }
  }
  const X = "photos.import.places";
  let Q = {};
  const be = () => {
    n(l) && (Q = {
      ...Q,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(Q)));
  };
  An(() => {
    const z = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    z.of === t.batch.created_at && (Q = z), q();
  });
  async function ie(z) {
    be();
    const U = z === n(i) && n(l) ? 0 : Q[z] ?? 0;
    w(i, z, !0), w(u, _l(z, n(s), n(o), n(E))), w(d, 0), w(v, f = !1, !0), await Dr(), scrollTo(0, U);
  }
  let me = Promise.resolve();
  function se(z) {
    for (const [U, de] of z) n(o)[U] = de;
    me = me.then(async () => {
      try {
        for (const U of [!0, !1]) {
          const de = z.filter((Le) => Le[1] === U).map((Le) => Le[0]);
          de.length && await In.choose(U ? "keep" : "discard", de);
        }
        w(c, "");
      } catch (U) {
        await q(), w(c, `That was not saved. ${U.message}`);
      }
    });
  }
  function ye(z) {
    const U = z.filter(([de, Le]) => n(o)[de.s] !== Le).map(([de, Le]) => [de.s, Le]);
    return U.length ? (w(_, [
      ...n(_),
      U.map(([de, Le]) => [de, !Le])
    ]), se(U), !0) : !1;
  }
  function pe() {
    const z = n(_).at(-1);
    if (!z) return;
    w(_, n(_).slice(0, -1)), se(z);
    const U = n(u).findIndex((de) => de.s === z[0][0]);
    U >= 0 && Pe(U);
  }
  const ne = (z, U) => ye(n(E).get(z).map((de) => [de, U]));
  function Se(z) {
    const U = Ks(n(E).get(z));
    ye(n(E).get(z).map((de) => [de, de === U])), n(g) && n(u).includes(U) && Pe(n(u).indexOf(U));
  }
  function G(z) {
    w(d, z, !0), f = w(g, !0);
  }
  function ve(z) {
    const U = [
      { label: "Open", run: () => G(n(u).indexOf(z)) },
      {
        label: n(o)[z.s] ? "Discard" : "Keep",
        run: () => ye([[z, !n(o)[z.s]]])
      }
    ];
    return n(E).get(z.g).length < 2 ? U : [
      ...U,
      {
        label: "Keep only the best alike",
        run: () => Se(z.g)
      },
      { label: "Keep all alike", run: () => ne(z.g, !0) },
      { label: "Discard all alike", run: () => ne(z.g, !1) }
    ];
  }
  async function Pe(z) {
    w(d, Math.min(Math.max(z, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const U = ae(n(d));
    if (!U) return;
    const de = n(T) + 30;
    U.top < scrollY ? scrollTo({ top: U.top - 12 }) : U.top + U.height + de > scrollY + innerHeight - 90 && scrollTo({ top: U.top + U.height + de - innerHeight + 90 });
  }
  const ae = (z) => n(A).rows.find((U) => U.tiles?.some((de) => de.index === z));
  function _e() {
    const z = ae(n(d)), U = z && z.top + n(T) + 30 - scrollY;
    return f && z && U + z.height > n(T) && U < innerHeight;
  }
  function Be(z) {
    if (!z.movementX && !z.movementY) return;
    const U = z.target.closest("[data-shot]");
    U && (w(d, Number(U.dataset.at), !0), f = !0, w(v, !1));
  }
  function Ge(z) {
    if (n(m) || n(p) || !n(u).length || z.altKey || z.metaKey) return;
    const U = z.key.length === 1 ? z.key.toLowerCase() : z.key, de = n(u)[n(d)];
    if (z.ctrlKey) {
      if (U !== "z") return;
      pe();
    } else if (U === "Escape") w(g, !1);
    else if (U === "?") w(m, "keys");
    else if (U === "u") pe();
    else {
      if ((U === "Enter" || U === " ") && z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (we.has(U)) {
        if (!n(g) && !_e()) Pe(V());
        else if (n(g) && (U === "ArrowUp" || U === "ArrowDown"))
          Pe(wf(n(u), n(d), U === "ArrowDown" ? 1 : -1));
        else if (U.startsWith("Arrow")) Pe(_f(n(A).rows, n(d), U));
        else if (U === "Enter" || U === " ")
          w(g, !n(g)), w(v, !0);
        else if (U === "a") ne(de.g, !0);
        else if (U === "b") Se(de.g);
        else if (U === "k") ye([[de, !0]]);
        else if ((U === "x" || U === "Delete") && z.shiftKey) ne(de.g, !1);
        else if (U === "x" || U === "Delete") {
          const Le = n(o)[de.s];
          ye([[de, !Le]]), Le && n(g) && Pe(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !z.ctrlKey && U.length === 1 && w(v, f, !0), z.preventDefault();
  }
  const we = /* @__PURE__ */ new Set([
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
  function Ae(z) {
    const U = z.filter((de) => n(u)[de].k === "video").length;
    return mo(z.length - U, U);
  }
  function V() {
    return n(A).rows.find((U) => U.tiles?.some((de) => de.index !== void 0) && U.top >= scrollY)?.tiles.find((U) => U.index !== void 0).index ?? 0;
  }
  function Ce(z) {
    const U = n(E).get(z.g), de = U.filter((je) => n(o)[je.s]), Le = z.size < U.length ? `${z.size} of ${U.length} alike` : `${U.length} alike`;
    return {
      several: U.length > 1,
      says: U.length > 1 ? Le : "Like one you have",
      twin: U.length > 1 && U.some((je) => je.twin) ? "and like one you have" : "",
      keeping: de.length < U.length ? `keeping ${de.length ? vt(de.length) : "none"}` : "",
      best: de.length === 1 && de[0] === Ks(U),
      all: de.length === U.length,
      none: !de.length
    };
  }
  var Ye = ah();
  zt("keydown", fn, Ge), zt("pagehide", fn, be);
  var ot = tt(Ye);
  oc(ot, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(z) {
      w(T, z, !0);
    },
    children: (z, U) => {
      var de = Qn(), Le = tt(de);
      gt(Le, 17, () => n(I), ([je, Xe]) => je, (je, Xe) => {
        var Ve = /* @__PURE__ */ D(() => ea(n(Xe), 2));
        let F = () => n(Ve)[0], ce = () => n(Ve)[1];
        var W = Qn(), le = tt(W);
        {
          var ke = (xe) => {
            var Me = Yf();
            let Ne;
            var et = h(Me), it = b(et), We = h(it);
            H(
              (at) => {
                Ne = Fe(Me, 1, "menu", null, Ne, { on: n(i) === F() }), he(Me, "aria-pressed", n(i) === F()), j(et, `${ds[F()].label ?? ""} `), j(We, at);
              },
              [() => vt(ce())]
            ), J("click", Me, () => ie(F())), S(xe, Me);
          };
          $(le, (xe) => {
            (ce() || F() === "all" || F() === n(i)) && xe(ke);
          });
        }
        S(je, W);
      }), S(z, de);
    },
    $$slots: { default: !0 }
  });
  var Ke = b(ot, 2);
  let ze;
  var Ue = h(Ke);
  let $e;
  gt(Ue, 21, () => n(Y), (z) => z.top, (z, U) => {
    var de = Qn(), Le = tt(de);
    {
      var je = (Ve) => {
        var F = Xf();
        let ce;
        var W = h(F);
        gt(W, 17, () => n(U).panels, (ke) => ke.x, (ke, xe) => {
          var Me = Wf();
          let Ne, et;
          var it = h(Me);
          {
            var We = (at) => {
              const He = /* @__PURE__ */ D(() => Ce(n(xe)));
              var ct = Uf(), oe = tt(ct), _t = h(oe), Nt = h(_t), Rt = b(_t, 2);
              {
                var Gt = (It) => {
                  var Xt = on();
                  H((te) => j(Xt, te), [
                    () => [n(He).twin, n(He).keeping].filter(Boolean).join(", ")
                  ]), S(It, Xt);
                };
                $(Rt, (It) => {
                  n(xe).w > 480 && It(Gt);
                });
              }
              var hn = b(oe, 2);
              {
                var Dt = (It) => {
                  var Xt = Kf(), te = tt(Xt), Re = b(te, 2), De = b(Re, 2);
                  H(() => {
                    te.disabled = n(He).best, Re.disabled = n(He).all, De.disabled = n(He).none;
                  }), J("click", te, () => Se(n(xe).g)), J("click", Re, () => ne(n(xe).g, !0)), J("click", De, () => ne(n(xe).g, !1)), S(It, Xt);
                };
                $(hn, (It) => {
                  n(He).several && It(Dt);
                });
              }
              H(() => j(Nt, n(He).says)), S(at, ct);
            };
            $(it, (at) => {
              n(xe).label && at(We);
            });
          }
          H(() => {
            Ne = Fe(Me, 1, "panel svelte-1bn1j5r", null, Ne, { first: n(xe).label, last: n(xe).last }), et = At(Me, "", et, {
              left: `${n(xe).x ?? ""}px`,
              width: `${n(xe).w ?? ""}px`,
              height: `${n(xe).h ?? ""}px`
            });
          }), S(ke, Me);
        });
        var le = b(W, 2);
        gt(le, 17, () => n(U).tiles, (ke) => ke.twin ? `twin ${ke.x}` : n(u)[ke.index].s, (ke, xe) => {
          var Me = Qn(), Ne = tt(Me);
          {
            var et = (We) => {
              var at = Gf();
              let He;
              var ct = h(at);
              H(() => {
                He = At(at, "", He, {
                  left: `${n(xe).x ?? ""}px`,
                  top: `${n(xe).y ?? ""}px`,
                  width: `${n(xe).w ?? ""}px`,
                  height: `${n(xe).h ?? ""}px`
                }), he(ct, "src", `/t/${n(xe).twin.s ?? ""}.webp`);
              }), S(We, at);
            }, it = (We) => {
              const at = /* @__PURE__ */ D(() => n(u)[n(xe).index]);
              {
                let He = /* @__PURE__ */ D(() => n(L).has(n(at).s)), ct = /* @__PURE__ */ D(() => n(v) && n(d) === n(xe).index);
                Mf(We, {
                  get shot() {
                    return n(at);
                  },
                  get box() {
                    return n(xe);
                  },
                  get kept() {
                    return n(o)[n(at).s];
                  },
                  get best() {
                    return n(He);
                  },
                  get focused() {
                    return n(ct);
                  },
                  onopen: () => G(n(xe).index),
                  onflip: () => ye([[n(at), !n(o)[n(at).s]]]),
                  onmenu: (oe) => {
                    oe.preventDefault(), w(d, n(xe).index, !0), w(p, { x: oe.clientX, y: oe.clientY, shot: n(at) });
                  }
                });
              }
            };
            $(Ne, (We) => {
              n(xe).twin ? We(et) : We(it, -1);
            });
          }
          S(ke, Me);
        }), H(() => ce = At(F, "", ce, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), S(Ve, F);
      }, Xe = (Ve) => {
        var F = Vf();
        let ce;
        var W = h(F), le = b(W), ke = h(le);
        H(
          (xe, Me) => {
            ce = At(F, "", ce, { top: `${n(U).top ?? ""}px` }), j(W, `${xe ?? ""} `), j(ke, Me);
          },
          [
            () => po(n(U).day),
            () => Ae(n(U).indices)
          ]
        ), S(Ve, F);
      };
      $(Le, (Ve) => {
        n(U).tiles ? Ve(je) : Ve(Xe, -1);
      });
    }
    S(z, de);
  });
  var ge = b(Ue, 2);
  {
    var Oe = (z) => {
      var U = Zf(), de = h(U);
      H(() => j(de, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(z, U);
    };
    $(ge, (z) => {
      n(l) && !n(u).length && z(Oe);
    });
  }
  var Ie = b(Ke, 2);
  {
    var rt = (z) => {
      var U = Qf(), de = h(U);
      {
        var Le = (We) => {
          var at = Jf(), He = h(at);
          H(() => j(He, n(c) || r())), S(We, at);
        };
        $(de, (We) => {
          (n(c) || r()) && We(Le);
        });
      }
      var je = b(de, 2), Xe = h(je);
      let Ve;
      var F = b(h(Xe)), ce = h(F), W = b(F, 4);
      let le;
      var ke = h(W), xe = b(Xe, 2), Me = b(xe, 2), Ne = b(Me, 2), et = b(Ne, 2), it = h(et);
      ln(je, (We) => un?.(We)), H(
        (We, at, He) => {
          Ve = At(Xe, "", Ve, We), j(ce, at), le = Fe(W, 1, "svelte-1bn1j5r", null, le, { some: n(B).discarding }), j(ke, He), Ne.disabled = !n(_).length, et.disabled = !n(l), j(it, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(n(s).length).length ?? ""}ch` }),
          () => vt(n(B).keeping),
          () => vt(n(B).discarding)
        ]
      ), J("click", xe, () => w(m, "cancel")), J("click", Me, () => w(m, "keys")), J("click", Ne, pe), J("click", et, () => w(m, "add")), S(z, U);
    };
    $(Ie, (z) => {
      (n(l) || n(c)) && z(rt);
    });
  }
  var Ze = b(Ie, 2);
  {
    var qe = (z) => {
      {
        let U = /* @__PURE__ */ D(() => ve(n(p).shot));
        Zi(z, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(U);
          },
          onclose: () => w(p, null)
        });
      }
    };
    $(Ze, (z) => {
      n(p) && z(qe);
    });
  }
  var lt = b(Ze, 2);
  {
    var Je = (z) => {
      const U = /* @__PURE__ */ D(() => n(E).get(n(u)[n(d)].g));
      {
        let de = /* @__PURE__ */ D(() => n(L).has(n(u)[n(d)].s));
        Hf(z, {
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
            return n(de);
          },
          get group() {
            return n(U);
          },
          ongo: (Le) => Pe(n(d) + Le),
          onflip: () => ye([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Se(n(u)[n(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    $(lt, (z) => {
      n(g) && n(u)[n(d)] && z(Je);
    });
  }
  var bt = b(lt, 2);
  {
    var xt = (z) => {
      {
        let U = /* @__PURE__ */ D(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), de = /* @__PURE__ */ D(() => n(C) ? `Add ${n(C)}` : "Finish");
        Ys(z, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(de);
          },
          onno: () => w(m, ""),
          onyes: async () => {
            w(m, ""), await me, t.onadd();
          },
          children: (Le, je) => {
            var Xe = $f(), Ve = h(Xe);
            {
              var F = (Me) => {
                var Ne = wl(), et = h(Ne);
                H((it) => j(et, `${it ?? ""} will be copied into the library.`), [() => Ln(n(B).bytes)]), S(Me, Ne);
              };
              $(Ve, (Me) => {
                n(C) && Me(F);
              });
            }
            var ce = b(Ve, 2);
            {
              var W = (Me) => {
                var Ne = wl(), et = h(Ne);
                H((it) => j(et, `The ${it ?? ""} discarded will be remembered as turned down.`), [() => vt(n(B).discarding)]), S(Me, Ne);
              };
              $(ce, (Me) => {
                n(B).discarding && Me(W);
              });
            }
            var le = b(ce, 2), ke = b(h(le)), xe = h(ke);
            H(
              (Me) => {
                he(ke, "title", t.batch.source), j(xe, Me);
              },
              [() => Cs(t.batch.source)]
            ), S(Le, Xe);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = (z) => {
      Ys(z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (U, de) => {
          var Le = eh();
          S(U, Le);
        },
        $$slots: { default: !0 }
      });
    }, Lt = (z) => {
      Ys(z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(m, ""),
        onyes: () => w(m, ""),
        children: (U, de) => {
          var Le = rh(), je = tt(Le);
          gt(
            je,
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
            ([Xe, Ve]) => Xe,
            (Xe, Ve) => {
              var F = /* @__PURE__ */ D(() => ea(Ve, 2));
              let ce = () => n(F)[0], W = () => n(F)[1];
              var le = nh(), ke = tt(le);
              gt(ke, 20, () => ce().split(" "), (Ne) => Ne, (Ne, et) => {
                var it = th(), We = h(it);
                H(() => j(We, et)), S(Ne, it);
              });
              var xe = b(ke, 2), Me = h(xe);
              H(() => j(Me, W())), S(Xe, le);
            }
          ), S(U, Le);
        },
        $$slots: { default: !0 }
      });
    };
    $(bt, (z) => {
      n(m) === "add" ? z(xt) : n(m) === "cancel" ? z(ut, 1) : n(m) === "keys" && z(Lt, 2);
    });
  }
  H(() => {
    ze = At(Ke, "", ze, { "padding-top": `${n(T) + 30}px` }), $e = At(Ue, "", $e, { height: `${n(A).height ?? ""}px` });
  }), wd("y", () => n(k), (z) => w(k, z, !0)), Ki("innerHeight", (z) => w(P, z, !0)), J("pointermove", Ue, Be), qr(Ue, "clientWidth", (z) => w(x, z)), S(e, Ye), St();
}
Ct(["click", "pointermove"]);
var oh = /* @__PURE__ */ O('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), lh = /* @__PURE__ */ O('<div class="drive none svelte-n43wxv"> </div>'), ih = /* @__PURE__ */ O('<p class="error svelte-n43wxv" role="alert"> </p>'), ch = /* @__PURE__ */ O(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function uh(e, t) {
  kt(t, !0);
  let r = ue(t, "error", 3, ""), a = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(void 0);
  async function u() {
    w(s, (await In.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  An(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const f = (await In.pick()).path;
      f && (w(a, f, !0), await Dr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      w(c, f.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function v(f) {
    w(l, f, !0), w(c, ""), await t.onscan(f), w(l, "");
  }
  Ho(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var m = ch(), _ = b(tt(m), 2);
      gt(
        _,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, I) => {
          var q = oh(), X = b(h(q), 2), Q = h(X), be = h(Q), ie = b(Q, 2), me = h(ie), se = b(X, 2), ye = h(se);
          H(
            (pe, ne) => {
              q.disabled = !!n(l), he(q, "title", n(I).path), j(be, n(I).label || "Card"), j(me, `${pe ?? ""} · ${ne ?? ""} on it`), j(ye, n(l) === n(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => Cs(n(I).path, 40),
              () => Ln(n(I).used)
            ]
          ), J("click", q, () => v(n(I).path)), S(C, q);
        },
        (C) => {
          var I = lh(), q = h(I);
          H(() => j(q, n(s) ? "Put a card in and it will show up here." : "")), S(C, I);
        }
      );
      var p = b(_, 2), x = b(h(p), 2), k = h(x);
      vi(k);
      var P = b(k, 2), T = h(P), E = b(P, 2);
      let L;
      var A = h(E);
      yn(E, (C) => w(i, C), () => n(i));
      var Y = b(p, 2);
      {
        var B = (C) => {
          var I = ih(), q = h(I);
          H(() => j(q, n(c) || r())), S(C, I);
        };
        $(Y, (C) => {
          (n(c) || r()) && C(B);
        });
      }
      H(
        (C, I) => {
          he(k, "title", n(a)), P.disabled = n(o), j(T, n(o) ? "Choosing…" : "Choose…"), L = Fe(E, 1, "menu", null, L, C), E.disabled = I, j(A, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), zt("submit", p, (C) => {
        C.preventDefault(), v(n(a));
      }), Yi(k, () => n(a), (C) => w(a, C)), J("click", P, d), S(f, m);
    },
    $$slots: { default: !0 }
  }), St();
}
Ct(["click"]);
var dh = /* @__PURE__ */ O('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), fh = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), hh = /* @__PURE__ */ O('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), vh = /* @__PURE__ */ O('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), ph = /* @__PURE__ */ O('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), gh = /* @__PURE__ */ O('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), mh = /* @__PURE__ */ O('<button class="menu">Cancel import</button>'), bh = /* @__PURE__ */ O('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), _h = /* @__PURE__ */ O('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), wh = /* @__PURE__ */ O('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function yh(e, t) {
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
  ], s = /* @__PURE__ */ D(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ D(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ D(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ D(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ D(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(i) ? Ln(m) : vt(m), d = /* @__PURE__ */ D(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ D(() => n(d) > 0.05 ? Id(n(l).left) : ""), f = /* @__PURE__ */ D(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), g = /* @__PURE__ */ D(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ D(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ho(e, {
      get title() {
        return n(m);
      },
      children: (_, p) => {
        var x = wh(), k = tt(x), P = h(k), T = b(k, 2);
        {
          var E = (L) => {
            var A = _h(), Y = tt(A);
            fo(Y, () => n(c), (pe) => {
              var ne = dh();
              let Se;
              var G = h(ne);
              let ve;
              H(
                (Pe) => {
                  Se = Fe(ne, 1, "track svelte-1p70u5a", null, Se, { unknown: t.running && !n(d) }), he(ne, "aria-label", r[n(o)[n(c)]]), he(ne, "aria-valuenow", Pe), ve = At(G, "", ve, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), S(pe, ne);
            });
            var B = b(Y, 2), C = h(B), I = h(C), q = b(C, 2), X = h(q), Q = b(B, 2);
            gt(Q, 22, () => n(o), (pe) => pe, (pe, ne, Se) => {
              var G = hh();
              let ve;
              var Pe = h(G), ae = h(Pe);
              {
                var _e = (Ge) => {
                  var we = fh();
                  S(Ge, we);
                };
                $(ae, (Ge) => {
                  n(Se) < n(c) && Ge(_e);
                });
              }
              var Be = b(Pe);
              H(() => {
                he(G, "aria-current", n(Se) === n(c) ? "step" : void 0), ve = Fe(G, 1, "svelte-1p70u5a", null, ve, {
                  done: n(Se) < n(c),
                  now: n(Se) === n(c),
                  still: !t.running
                }), j(Be, ` ${r[ne] ?? ""}`);
              }), S(pe, G);
            });
            var be = b(Q, 2);
            {
              var ie = (pe) => {
                var ne = ph(), Se = h(ne), G = h(Se), ve = h(G), Pe = b(G), ae = h(Pe), _e = b(Se, 2);
                gt(_e, 17, () => n(f), ([Be, Ge]) => Be, (Be, Ge) => {
                  var we = /* @__PURE__ */ D(() => ea(n(Ge), 2));
                  let Ae = () => n(we)[0], V = () => n(we)[1];
                  var Ce = vh(), Ye = h(Ce), ot = h(Ye), Ke = b(Ye), ze = h(Ke);
                  H(
                    (Ue) => {
                      Fe(Ce, 1, jo(Ae()), "svelte-1p70u5a"), j(ot, Ue), j(ze, V());
                    },
                    [
                      () => t.batch?.files ? vt(t.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), S(Be, Ce);
                }), H(
                  (Be, Ge) => {
                    j(ve, Be), j(ae, `found${Ge ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? vt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Ln(t.batch.bytes)}` : ""
                  ]
                ), S(pe, ne);
              };
              $(be, (pe) => {
                n(s) || pe(ie);
              });
            }
            var me = b(be, 2);
            {
              var se = (pe) => {
                var ne = gh(), Se = b(h(ne), 2);
                J("click", Se, function(...G) {
                  t.onstop?.apply(this, G);
                }), S(pe, ne);
              }, ye = (pe) => {
                var ne = bh(), Se = h(ne);
                let G;
                var ve = h(Se), Pe = b(Se, 2);
                {
                  var ae = (Be) => {
                    var Ge = mh();
                    J("click", Ge, function(...we) {
                      t.oncancel?.apply(this, we);
                    }), S(Be, Ge);
                  };
                  $(Pe, (Be) => {
                    n(s) || Be(ae);
                  });
                }
                var _e = b(Pe, 2);
                H(
                  (Be) => {
                    G = Fe(Se, 1, "svelte-1p70u5a", null, G, Be), j(ve, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), J("click", _e, function(...Be) {
                  t.oncontinue?.apply(this, Be);
                }), S(pe, ne);
              };
              $(me, (pe) => {
                t.running ? pe(se) : pe(ye, -1);
              });
            }
            H(
              (pe) => {
                j(I, `${pe ?? ""} `), j(X, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), S(L, A);
          };
          $(T, (L) => {
            t.running !== "drop" && L(E);
          });
        }
        H(
          (L) => {
            he(k, "title", t.batch?.source), j(P, `${L ?? ""} `);
          },
          [
            () => t.batch ? Cs(t.batch.source, 72) : ""
          ]
        ), S(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Ct(["click"]);
var xh = /* @__PURE__ */ O('<p class="quiet svelte-1aecffl"> </p>'), kh = /* @__PURE__ */ O("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Sh = /* @__PURE__ */ O('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Eh(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ D(() => n(r)?.batch ?? null), c = /* @__PURE__ */ D(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      w(r, await In.status(), !0), w(a, "");
    } catch (_) {
      w(a, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await i();
    } catch (p) {
      await i(), w(a, p.message, !0);
    }
  }
  Tt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), An(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Qn(), f = tt(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ D(() => n(r).error || n(a));
        sh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(In.add),
          oncancel: () => u(In.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, m = (_) => {
      var p = Sh(), x = tt(p);
      oc(x, {});
      var k = b(x, 2), P = h(k);
      {
        var T = (B) => {
          var C = xh(), I = h(C);
          H(() => j(I, n(a) || "Loading…")), S(B, C);
        }, E = (B) => {
          var C = kh();
          S(B, C);
        }, L = (B) => {
          {
            let C = /* @__PURE__ */ D(() => n(a) || n(r).error);
            uh(B, {
              onscan: (I) => u(() => In.scan(I)),
              get error() {
                return n(C);
              }
            });
          }
        }, A = (B) => {
          uf(B, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, Y = (B) => {
          {
            let C = /* @__PURE__ */ D(() => n(c) === "start" ? null : n(l)), I = /* @__PURE__ */ D(() => n(a) || n(r).error);
            yh(B, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(I);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => n(c) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        $(P, (B) => {
          n(r) === null ? B(T) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? B(L, 2) : n(c) === "done" && !n(r).running ? B(A, 3) : B(Y, -1) : B(E, 1);
        });
      }
      S(_, p);
    };
    $(f, (_) => {
      n(c) === "review" && !n(r).running ? _(g) : _(m, -1);
    });
  }
  S(e, v), St();
}
const Aa = "G:\\photos", yl = [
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
      value: t ? `${Aa}\\${t}\\${e.key}` : `${Aa}\\${e.key}`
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
function lc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Aa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Yo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Mh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const xl = { width: "wide", height: "tall", long_edge: "on the long side" };
function xs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in xl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${xl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Th(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function ic(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Th(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const ss = (e, t = Ht, r = Ht, a = Ht, s = Ht) => {
  var o = Ah(), l = h(o), c = h(l), i = b(l, 2), u = h(i), d = h(u), v = b(u, 2), f = h(v);
  H(
    (g, m) => {
      Fe(l, 1, jo(t()), "svelte-1vgp6n7"), j(c, r()), j(d, g), j(f, m);
    },
    [
      () => a() === void 0 ? "…" : vt(a()),
      () => a() === void 0 ? "" : Ln(s())
    ]
  ), S(e, o);
};
var Ah = /* @__PURE__ */ O('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Rh = /* @__PURE__ */ O('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Ph(e, t) {
  kt(t, !0);
  let r = ue(t, "counts", 3, null), a = ue(t, "files", 3, null), s = ue(t, "filesAt", 3, null), o = ue(t, "stale", 3, !1), l = ue(t, "busy", 3, !1);
  const c = /* @__PURE__ */ D(() => a() === "loading");
  var i = Rh(), u = h(i);
  let d;
  var v = b(h(u), 2), f = h(v);
  ss(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = b(f, 2);
  ss(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = b(u, 2), _ = b(h(m), 2), p = h(_);
  let x;
  var k = h(p);
  ss(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var P = b(k, 2);
  ss(P, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = b(p, 2), E = h(T), L = b(_, 2);
  let A;
  var Y = h(L);
  {
    var B = (X) => {
      var Q = on("This can take half a minute.");
      S(X, Q);
    }, C = (X) => {
      var Q = on("Rules changed since this count. Recounting can take half a minute.");
      S(X, Q);
    }, I = (X) => {
      var Q = on();
      H(() => j(Q, `Saved rules only, counted at ${s() ?? ""}.`)), S(X, Q);
    }, q = (X) => {
      var Q = on("Not counted yet.");
      S(X, Q);
    };
    $(Y, (X) => {
      n(c) ? X(B) : o() ? X(C, 1) : a() ? X(I, 2) : X(q, -1);
    });
  }
  H(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Fe(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), T.disabled = n(c), j(E, n(c) ? "Counting…" : "Recount"), A = Fe(L, 1, "svelte-1vgp6n7", null, A, { stale: o() });
  }), J("click", T, function(...X) {
    t.onfiles?.apply(this, X);
  }), S(e, i), St();
}
Ct(["click"]);
let kl = "";
var Ch = /* @__PURE__ */ O('<span class="badge"> </span>'), Lh = /* @__PURE__ */ O('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Oh = /* @__PURE__ */ O('<button class="link">Clear</button>'), zh = /* @__PURE__ */ O('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Nh = /* @__PURE__ */ O('<span class="n"> </span>'), Ih = /* @__PURE__ */ O('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), jh = /* @__PURE__ */ O('<p class="quiet svelte-19tg5h7"> </p>'), Fh = /* @__PURE__ */ O('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Dh = /* @__PURE__ */ O('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Bh(e, t) {
  kt(t, !0);
  let r = ue(t, "dimensions", 19, () => []), a = ue(t, "filters", 19, () => ({})), s = ue(t, "onfilter", 3, () => {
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
  }, c = (E) => {
    const [L, A] = [
      l[r()[E - 1]?.name],
      l[r()[E].name]
    ];
    return L !== void 0 && A !== void 0 && L !== A;
  };
  let i = /* @__PURE__ */ Z(Et(kl)), u = /* @__PURE__ */ Z("");
  const d = (E) => a()[E] ?? [], v = /* @__PURE__ */ D(() => r().find((E) => E.name === n(i)) ?? r().find((E) => d(E.name).length > 0) ?? r().find((E) => E.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ D(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ D(() => (n(v)?.options ?? []).filter((E) => n(f).every((L) => E.label.toLowerCase().includes(L))));
  function m(E) {
    w(i, kl = E, !0), w(u, "");
  }
  function _(E) {
    E.key !== "Escape" || !n(u) || (E.preventDefault(), E.stopPropagation(), w(u, ""));
  }
  function p(E) {
    const L = d(n(v).name);
    s()(n(v).name, L.includes(E) ? L.filter((A) => A !== E) : [...L, E]);
  }
  var x = Dh(), k = h(x);
  gt(k, 23, r, (E) => E.name, (E, L, A, Y) => {
    const B = /* @__PURE__ */ D(() => d(n(L).name).length);
    var C = Lh();
    let I;
    var q = h(C), X = h(q), Q = b(q, 2);
    {
      var be = (ie) => {
        var me = Ch(), se = h(me);
        H(() => j(se, n(B))), S(ie, me);
      };
      $(Q, (ie) => {
        n(B) && ie(be);
      });
    }
    H(
      (ie) => {
        I = Fe(C, 1, "item kind svelte-19tg5h7", null, I, ie), he(C, "aria-selected", n(L) === n(v)), he(C, "data-current", n(L) === n(v)), j(X, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(v),
          starts: c(n(A))
        })
      ]
    ), J("click", C, () => m(n(L).name)), S(E, C);
  });
  var P = b(k, 2);
  {
    var T = (E) => {
      var L = Fh(), A = h(L), Y = h(A), B = h(Y), C = b(Y, 2);
      {
        var I = (ie) => {
          var me = Oh();
          J("click", me, () => s()(n(v).name, [])), S(ie, me);
        }, q = /* @__PURE__ */ D(() => d(n(v).name).length);
        $(C, (ie) => {
          n(q) && ie(I);
        });
      }
      var X = b(A, 2);
      {
        var Q = (ie) => {
          var me = zh();
          H(() => he(me, "aria-label", `Search ${n(v).title ?? ""}`)), J("keydown", me, _), Yi(me, () => n(u), (se) => w(u, se)), S(ie, me);
        };
        $(X, (ie) => {
          n(v).options.length > o && ie(Q);
        });
      }
      var be = b(X, 2);
      gt(
        be,
        21,
        () => n(g),
        (ie) => ie.value,
        (ie, me) => {
          const se = /* @__PURE__ */ D(() => d(n(v).name).includes(n(me).value));
          var ye = Ih();
          let pe;
          var ne = b(h(ye), 2), Se = h(ne), G = b(ne, 2);
          {
            var ve = (Pe) => {
              var ae = Nh(), _e = h(ae);
              H((Be) => j(_e, Be), [() => vt(n(me).count)]), S(Pe, ae);
            };
            $(G, (Pe) => {
              n(me).count !== null && Pe(ve);
            });
          }
          H(() => {
            pe = Fe(ye, 1, "item", null, pe, { on: n(se) }), he(ye, "aria-checked", n(se)), he(ye, "title", n(me).label), j(Se, n(me).label);
          }), J("click", ye, () => p(n(me).value)), S(ie, ye);
        },
        (ie) => {
          var me = jh(), se = h(me);
          H((ye) => j(se, ye), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), S(ie, me);
        }
      ), H(() => {
        he(L, "aria-label", n(v).title), j(B, n(v).title);
      }), S(E, L);
    };
    $(P, (E) => {
      n(v) && E(T);
    });
  }
  S(e, x), St();
}
Ct(["click", "keydown"]);
var qh = /* @__PURE__ */ O('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function os(e, t) {
  kt(t, !0);
  let r = ue(t, "left", 3, 0), a = /* @__PURE__ */ Z(null);
  An(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = qh();
  let o;
  var l = h(s);
  Rs(l, () => t.children), yn(s, (c) => w(a, c), () => n(a)), ln(s, (c) => un?.(c)), H(() => {
    he(s, "aria-label", t.label), o = At(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...c) {
    Vi?.apply(this, c);
  }), Br(1, s, () => ws, () => ({ duration: 180 })), Br(2, s, () => ws, () => ({ duration: 110 })), S(e, s), St();
}
Ct(["keydown"]);
const cc = "photos.stack", Ko = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Us = { on: !0, look: Ko[0].value, level: null };
function Hh(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Us };
  }
  return t === null || typeof t != "object" ? { ...Us } : {
    on: t.on !== !1,
    look: Ko.some((r) => r.value === t.look) ? t.look : Us.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Yh() {
  return Hh(localStorage.getItem(cc));
}
function Sl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(cc, JSON.stringify(a)), a;
}
function Kh(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function El(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Uh = /* @__PURE__ */ O('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Wh = /* @__PURE__ */ O('<button role="radio" data-item=""> </button>'), Gh = /* @__PURE__ */ O('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Xh = /* @__PURE__ */ O('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Vh = /* @__PURE__ */ O('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Zh = /* @__PURE__ */ O('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Jh = /* @__PURE__ */ O('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Qh(e, t) {
  kt(t, !0);
  let r = ue(t, "offered", 3, null), a = ue(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ue(t, "none", 3, !1), o = ue(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ D(() => r()?.levels ?? []), c = /* @__PURE__ */ D(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ Z(null);
  function u(P) {
    const T = { ...t.stacking, ...P };
    a().photos > 0 ? w(i, T, !0) : o()(T);
  }
  function d(P) {
    P !== n(c) && u({ level: P === r().default ? null : P });
  }
  var v = Jh(), f = h(v), g = b(h(f), 2);
  let m;
  var _ = b(f, 2);
  {
    var p = (P) => {
      var T = Vh(), E = tt(T), L = b(h(E), 2);
      gt(L, 21, () => Ko, (I) => I.value, (I, q) => {
        var X = Uh();
        let Q;
        var be = h(X), ie = b(be);
        H(() => {
          Q = Fe(X, 1, "look svelte-qfl0n1", null, Q, { on: t.stacking.look === n(q).value }), he(X, "aria-checked", t.stacking.look === n(q).value), Fe(be, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), j(ie, ` ${n(q).label ?? ""}`);
        }), J("click", X, () => o()({ ...t.stacking, look: n(q).value })), S(I, X);
      });
      var A = b(E, 2);
      {
        var Y = (I) => {
          var q = Gh(), X = b(h(q), 2);
          gt(X, 21, () => n(l), (Q) => Q.value, (Q, be) => {
            var ie = Wh();
            let me;
            var se = h(ie);
            H(() => {
              me = Fe(ie, 1, "segment", null, me, { on: n(be).value === n(c) }), he(ie, "aria-checked", n(be).value === n(c)), j(se, n(be).label);
            }), J("click", ie, () => d(n(be).value)), S(Q, ie);
          }), S(I, q);
        };
        $(A, (I) => {
          n(l).length && I(Y);
        });
      }
      var B = b(A, 2);
      {
        var C = (I) => {
          var q = Xh();
          S(I, q);
        };
        $(B, (I) => {
          s() && I(C);
        });
      }
      S(P, T);
    };
    $(_, (P) => {
      t.stacking.on && P(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (P) => {
      var T = Zh(), E = h(T), L = h(E), A = b(E, 2), Y = h(A), B = b(Y, 2);
      H(
        (C) => j(L, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(a().photos)]
      ), J("click", Y, () => w(i, null)), J("click", B, () => {
        const C = n(i);
        w(i, null), o()(C);
      }), S(P, T);
    };
    $(x, (P) => {
      n(i) && P(k);
    });
  }
  H(() => {
    he(f, "aria-checked", t.stacking.on), m = Fe(g, 1, "switch", null, m, { on: t.stacking.on });
  }), J("click", f, () => u({ on: !t.stacking.on })), S(e, v), St();
}
Ct(["click"]);
const Yt = 4, tr = 220, uc = 340 / tr, ks = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, $h = 3;
function Ls(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (ks[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function ev(e, t, r, a, s, o, l = tr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < e.length && (u += la(e[i]), d += la(e[i]) * Ls(o, e[i]), i++, v = (r - Yt * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * uc ? l : v)), c = i;
  }
  return c;
}
const Uo = 28, xo = 34, tv = 24, nv = 160 / tr, dc = 300 / tr, rv = (e, t) => Math.min(t * nv, e * 0.3), av = 4, Ml = 64, Os = 8;
function $n(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Os && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Tl = 2 ** 20;
function sv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(la(e[i]) * Tl) / Tl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Ls(a, e[i]), c.push($n(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = Yt * (u - i - 1) + (Uo - Yt) * (d - 1);
      return (r - v + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function ov(e, t) {
  return e > t * dc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Al(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + ov(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function lv(e, t, r, a, s, o, l, c = tr) {
  const i = a ? e.length : e.length - Os, u = (_, p, x) => {
    const k = x > c * dc;
    s(_, p, Math.round(k ? c : x), k);
  }, d = rv(r, c), { day: v, wide: f, fill: g } = sv(e, t, r, o, l);
  let m = t;
  for (; m < i; ) {
    const _ = [];
    let p = m, x = !0;
    for (; p < i && p - m < Ml; ) {
      const E = v(p), L = p > 0 && (p > t ? v(p - 1) : $n(e, p - 1, l)) === E;
      let A = p + 1;
      for (; A < i && v(A) === E; ) A++;
      if (L || g(p, A, 1) < d) break;
      if (A === i && !a) {
        x = !1;
        break;
      }
      _.push({ from: p, to: A }), p = A;
    }
    if (_.length) {
      if (!x || p === i && !a) return m;
      const E = Al(_.length, d, c, (L, A) => g(_[L].from, _[A - 1].to, A - L));
      p - m >= Ml && p < i && E.length > 2 && (E.length -= 2);
      for (const L of E) u(_[L.from].from, _[L.to - 1].to, L.height);
      m = _[E[E.length - 1].to - 1].to;
      continue;
    }
    if (!x) return m;
    const k = v(m);
    let P = m + 1;
    for (; P < i && v(P) === k; ) P++;
    for (; f(m, P) * c > r * av; ) {
      let E = m + 1;
      for (; E < P && g(m, E, 1) > c; ) E++;
      u(m, E, g(m, E, 1)), m = E;
    }
    if (P === i && !a) return m;
    const T = m;
    for (const E of Al(P - T, d, c, (L, A) => g(T + L, T + A, 1)))
      u(T + E.from, T + E.to, E.height);
    m = P;
  }
  return m;
}
const Ss = 28, fc = 14;
function iv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Os;
  let u = t;
  for (; u < i; ) {
    let d = u, v = 0, f = r + Yt, g = 1 / 0;
    for (; d < i; ) {
      const _ = la(e[d]);
      if (v += _, f += _ * Ls(o, e[d]) - Yt, (d === 0 || $n(e, d, l) !== $n(e, d - 1, l)) && (f -= Ss + Yt + (d > u ? fc : 0)), d++, g = f / v, g <= c) break;
    }
    if (g > c && !a) break;
    const m = g > c * uc;
    s(u, d, Math.round(m ? c : g), m), u = d;
  }
  return u;
}
function ko(e, t, r, a, s, o, l = null, c = !1, i = tr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const v = (f, g, m, _ = !1) => {
    const p = [];
    for (let k = f; l && k < g; k++) {
      const P = $n(t, k, l), T = k > 0 ? $n(t, k - 1, l) : void 0;
      P !== T && p.push({ at: k, day: P, month: T === void 0 || P?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !c ? xo + (f > 0 ? tv : 0) : 0;
    e.push({ top: d + x, height: m, from: f, to: g, lead: x, loose: _, days: p, beside: c }), d += x + m + Yt;
  };
  return l ? (c ? iv : lv)(t, r, a, s, v, o, l, i) : ev(t, r, a, s, v, o, i);
}
function kr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Ss + Yt + (l > e.from ? fc : 0) : l > e.from && (o += Uo - Yt));
    const c = Ls(a, t[l]), i = Math.round(la(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Yt;
  }
  return s;
}
function Rl(e, t, r, a) {
  if (!e.days.length) return [];
  const s = kr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Yt - Ss;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Ss, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Uo / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - xo, height: xo };
  });
}
function cv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function So(e, t) {
  return ks[e] ? cv(t, ks[e].steps.length) : [];
}
function hc(e, t, r, a) {
  const { steps: s, lean: o } = ks[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + $h * (u + 1) / t) };
  });
}
function Ws(e, t, r, a, s) {
  const o = Mn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of kr(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Mn(e, t, r) {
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
const Xa = [95, 125, 165, tr, 290, 380], Va = Xa[0], Wo = Xa[Xa.length - 1], vc = "photos.zoom";
function uv(e, t) {
  return (t > 0 ? Xa.find((r) => r > e) : Xa.filter((r) => r < e).at(-1)) ?? null;
}
function dv(e) {
  return 100 * Math.log(e / Va) / Math.log(Wo / Va);
}
function Pl(e) {
  return Math.round(Va * (Wo / Va) ** (e / 100));
}
function fv() {
  const e = Number(localStorage.getItem(vc));
  return e >= Va && e <= Wo ? e : tr;
}
function hv(e) {
  return localStorage.setItem(vc, String(e)), e;
}
var vv = /* @__PURE__ */ O('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), pv = /* @__PURE__ */ O('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/> <!></div>');
function Cl(e, t) {
  kt(t, !0);
  const r = (_, p = Ht, x = Ht, k = Ht, P = Ht, T = Ht, E = Ht, L = Ht, A = Ht) => {
    const Y = /* @__PURE__ */ D(() => uv(t.size, p()));
    var B = vv(), C = h(B), I = h(C);
    H(() => {
      he(B, "title", k()), he(B, "aria-label", x()), he(B, "aria-disabled", n(Y) === null), he(I, "x", P()), he(I, "y", T()), he(I, "width", E()), he(I, "height", L()), he(I, "rx", A());
    }), J("pointerdown", B, c), J("pointermove", B, i), J("click", B, () => u(n(Y))), S(_, B);
  }, a = /* @__PURE__ */ D(() => dv(t.size));
  let s = /* @__PURE__ */ Z(null), o = 0, l = !1;
  function c(_) {
    o = _.clientX, l = !1, _.currentTarget.setPointerCapture(_.pointerId);
  }
  function i(_) {
    if (!_.buttons || !n(s).offsetWidth || !l && Math.abs(_.clientX - o) < 4) return;
    l = !0;
    const { left: p, width: x, height: k } = n(s).getBoundingClientRect(), P = (_.clientX - p - k / 2) / (x - k);
    t.onzoom(Pl(100 * Math.min(1, Math.max(0, P))));
  }
  function u(_) {
    !l && _ !== null && t.onzoom(_), l = !1;
  }
  var d = pv();
  let v;
  var f = h(d);
  r(f, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var g = b(f, 2);
  yn(g, (_) => w(s, _), () => n(s));
  var m = b(g, 2);
  r(m, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(() => {
    v = At(d, "", v, { "--at": n(a) / 100 }), he(g, "aria-valuetext", `${t.size ?? ""} pixels tall`), Vr(g, n(a));
  }), J("input", g, (_) => t.onzoom(Pl(_.currentTarget.valueAsNumber))), S(e, d), St();
}
Ct(["pointerdown", "pointermove", "click", "input"]);
var gv = /* @__PURE__ */ O('<span class="badge"> </span>'), mv = /* @__PURE__ */ O("Filters<!>", 1), bv = /* @__PURE__ */ O('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), _v = /* @__PURE__ */ O('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), wv = /* @__PURE__ */ O('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), yv = /* @__PURE__ */ O('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), xv = /* @__PURE__ */ O('<button class="link svelte-zne36e">Clear all</button>'), kv = /* @__PURE__ */ O("<div><!> <!></div>"), Sv = /* @__PURE__ */ O('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Ev = /* @__PURE__ */ O('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Mv = /* @__PURE__ */ O('<button role="radio" data-item=""> </button>'), Tv = /* @__PURE__ */ O('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Av = /* @__PURE__ */ O('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Rv = /* @__PURE__ */ O('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Pv = /* @__PURE__ */ O('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Cv = /* @__PURE__ */ O('<button class="menu go">Stack these</button>'), Lv = /* @__PURE__ */ O('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Ov = /* @__PURE__ */ O('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), zv = /* @__PURE__ */ O('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Nv = /* @__PURE__ */ O('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Iv(e, t) {
  kt(t, !0);
  const r = (W, le = Ht, ke) => {
    let xe = /* @__PURE__ */ Ro(() => Oc(ke?.(), !1));
    var Me = bv();
    let Ne;
    var et = h(Me);
    {
      var it = (He) => {
        var ct = on();
        H(() => j(ct, n(Se))), S(He, ct);
      }, We = (He) => {
        var ct = mv(), oe = b(tt(ct));
        {
          var _t = (Nt) => {
            var Rt = gv(), Gt = h(Rt);
            H(() => j(Gt, n(G))), S(Nt, Rt);
          };
          $(oe, (Nt) => {
            n(G) && Nt(_t);
          });
        }
        S(He, ct);
      }, at = (He) => {
        var ct = on();
        H(() => j(ct, c().on ? "Stacks" : "Stacks off")), S(He, ct);
      };
      $(et, (He) => {
        le() === "sort" ? He(it) : le() === "filters" ? He(We, 1) : He(at, -1);
      });
    }
    H(() => {
      Ne = Fe(Me, 1, "menu svelte-zne36e", null, Ne, { open: n(X) === le(), on: n(xe) }), he(Me, "aria-expanded", n(X) === le());
    }), J("click", Me, (He) => Ae(le(), He)), S(W, Me);
  };
  let a = ue(t, "facets", 3, null), s = ue(t, "filters", 19, () => ({})), o = ue(t, "sort", 3, "newest"), l = ue(t, "dates", 3, null), c = ue(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ue(t, "total", 3, null), u = ue(t, "tiles", 3, null), d = ue(t, "stacked", 3, null), v = ue(t, "loading", 3, !1), f = ue(t, "day", 3, null), g = ue(t, "selecting", 3, !1), m = ue(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ue(t, "onfilter", 3, () => {
  }), p = ue(t, "onsort", 3, () => {
  }), x = ue(t, "ondates", 3, () => {
  }), k = ue(t, "onstack", 3, () => {
  }), P = ue(t, "onzoom", 3, () => {
  }), T = ue(t, "onclear", 3, () => {
  }), E = ue(t, "onday", 3, () => {
  }), L = ue(t, "onleaveday", 3, () => {
  }), A = ue(t, "onselecting", 3, () => {
  }), Y = ue(t, "oncopy", 3, () => {
  }), B = ue(t, "ondeselect", 3, () => {
  }), C = ue(t, "onstackthese", 3, null), I = ue(t, "fixing", 3, !1), q = ue(t, "ontriage", 3, () => {
  }), X = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Q = /* @__PURE__ */ Z(null), be = /* @__PURE__ */ Z(0), ie = /* @__PURE__ */ Z(null);
  const me = /* @__PURE__ */ D(() => u() ?? i()), se = /* @__PURE__ */ D(() => c().on ? d() ?? 0 : 0), ye = ({ options: W }) => W.length > 1 || W.length === 1 && W[0].count < a().total, pe = /* @__PURE__ */ D(() => (a()?.dimensions ?? []).filter((W) => ye(W) || s()[W.name]?.length)), ne = /* @__PURE__ */ D(() => a()?.sorts ?? []), Se = /* @__PURE__ */ D(() => n(ne).find((W) => W.value === o())?.label ?? o()), G = /* @__PURE__ */ D(() => Object.values(s()).reduce((W, le) => W + le.length, 0)), ve = /* @__PURE__ */ D(() => n(pe).flatMap((W) => (s()[W.name] ?? []).map((le) => ({
    dimension: W.name,
    value: le,
    title: W.title,
    label: W.options.find((ke) => ke.value === le)?.label ?? String(le)
  }))));
  function Pe(W) {
    _()(W.dimension, s()[W.dimension].filter((le) => le !== W.value));
  }
  let ae = /* @__PURE__ */ Z(!1);
  const _e = /* @__PURE__ */ D(() => n(X) === "filters" ? n(ae) : n(ve).length > 0), Be = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ D(() => Math.min(Be[n(X)] ?? 0, n(be))), we = /* @__PURE__ */ D(() => Math.max(0, Math.min((n(ie)?.offsetLeft ?? 0) - 13, n(be) - n(Ge))));
  function Ae(W, le) {
    w(ie, le.currentTarget, !0), w(ae, n(ve).length > 0), w(X, n(X) === W ? "" : W, !0);
  }
  function V() {
    w(X, ""), n(ie)?.focus({ preventScroll: !0 });
  }
  function Ce(W) {
    W.key === "Escape" && n(X) && V();
  }
  function Ye(W) {
    n(X) && !W.target.closest(".popover, [aria-haspopup]") && w(X, "");
  }
  function ot(W) {
    n(X) && !W.target.closest(".popover, [aria-haspopup]") && w(X, "");
  }
  Tt(() => {
    f()?.day, w(X, "");
  }), An(() => {
    const W = new ResizeObserver(([le]) => {
      const ke = Math.round(le.borderBoxSize?.[0]?.blockSize ?? le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", ke + "px");
    });
    return W.observe(n(Q)), () => {
      W.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ke = Nv();
  zt("keydown", fn, Ce), zt("pointerdown", fn, Ye), zt("focusin", fn, ot);
  var ze = tt(Ke), Ue = h(ze), $e = h(Ue);
  let ge;
  var Oe = h($e), Ie = h(Oe), rt = h(Ie), Ze = b(Ie, 2), qe = h(Ze), lt = b(Ze, 2);
  {
    var Je = (W) => {
      var le = _v(), ke = b(tt(le), 2), xe = h(ke), Me = b(ke, 2), Ne = h(Me);
      H(
        (et) => {
          j(xe, et), j(Ne, n(se) === 1 ? "stack" : "stacks");
        },
        [() => vt(n(se))]
      ), S(W, le);
    };
    $(lt, (W) => {
      n(se) && W(Je);
    });
  }
  ln($e, (W) => un?.(W));
  var bt = b(Ue, 2), xt = h(bt);
  let ut;
  var Lt = h(xt);
  {
    var z = (W) => {
      var le = wv(), ke = tt(le), xe = h(ke), Me = b(ke, 2), Ne = h(Me), et = b(Ne, 2), it = h(et), We = b(et, 2), at = b(Me, 2), He = h(at);
      r(He, () => "stacks", () => !c().on);
      var ct = b(He, 2);
      Cl(ct, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var oe = b(ct, 2);
      yo(oe, {}), H(
        (_t, Nt, Rt) => {
          he(Ne, "title", _t), Ne.disabled = !f().previous, j(it, Nt), he(We, "title", Rt), We.disabled = !f().next;
        },
        [
          () => f().previous ? Ir(f().previous) : "No earlier photos",
          () => Ir(f().day),
          () => f().next ? Ir(f().next) : "No later photos"
        ]
      ), J("click", xe, () => L()()), J("click", Ne, () => E()(f().previous)), J("click", We, () => E()(f().next)), S(W, le);
    }, U = (W) => {
      var le = Sv(), ke = tt(le), xe = h(ke);
      r(xe, () => "sort");
      var Me = b(xe, 2);
      r(Me, () => "filters", () => n(G) > 0);
      var Ne = b(Me, 2);
      r(Ne, () => "stacks", () => !c().on);
      var et = b(Ne, 2);
      let it;
      var We = b(et, 2);
      {
        var at = (Rt) => {
          var Gt = kv();
          let hn;
          var Dt = h(Gt);
          gt(Dt, 17, () => n(ve), (te) => te.dimension + " " + te.value, (te, Re) => {
            var De = yv(), dt = h(De), Bt = h(dt);
            H(() => {
              he(De, "title", `${n(Re).title ?? ""}: ${n(Re).label ?? ""}`), he(De, "aria-label", `Remove ${n(Re).title ?? ""}: ${n(Re).label ?? ""}`), j(Bt, n(Re).label);
            }), J("click", De, () => Pe(n(Re))), S(te, De);
          });
          var It = b(Dt, 2);
          {
            var Xt = (te) => {
              var Re = xv();
              J("click", Re, () => T()()), S(te, Re);
            };
            $(It, (te) => {
              n(ve).length > 1 && te(Xt);
            });
          }
          H(() => hn = Fe(Gt, 1, "chips svelte-zne36e", null, hn, { waiting: !n(_e) })), S(Rt, Gt);
        };
        $(We, (Rt) => {
          (n(ve).length || n(_e)) && Rt(at);
        });
      }
      var He = b(ke, 2), ct = h(He);
      Cl(ct, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var oe = b(ct, 2);
      yo(oe, {});
      var _t = b(oe, 2);
      let Nt;
      H(() => {
        it = Fe(et, 1, "menu svelte-zne36e", null, it, { on: g() }), he(et, "aria-checked", g()), Nt = Fe(_t, 1, "menu round svelte-zne36e", null, Nt, { open: n(X) === "more" }), he(_t, "aria-expanded", n(X) === "more");
      }), J("click", et, () => A()(!g())), J("click", _t, (Rt) => Ae("more", Rt)), S(W, le);
    };
    $(Lt, (W) => {
      f() ? W(z) : W(U, -1);
    });
  }
  ln(xt, (W) => un?.(W));
  var de = b(xt, 2);
  {
    var Le = (W) => {
      os(W, {
        label: "Sort",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ge);
        },
        children: (le, ke) => {
          var xe = Av(), Me = tt(xe);
          gt(Me, 23, () => n(ne), (it) => it.value, (it, We, at) => {
            var He = Ev();
            let ct;
            var oe = h(He), _t = h(oe);
            H(() => {
              ct = Fe(He, 1, "item svelte-zne36e", null, ct, {
                pair: n(at) > 0 && n(at) % 2 === 0,
                on: n(We).value === o()
              }), he(He, "aria-checked", n(We).value === o()), he(He, "data-current", n(We).value === o()), j(_t, n(We).label);
            }), J("click", He, () => {
              p()(n(We).value), V();
            }), S(it, He);
          });
          var Ne = b(Me, 2);
          {
            var et = (it) => {
              var We = Tv(), at = b(h(We), 2);
              gt(at, 21, () => Wi, (He) => He.value, (He, ct) => {
                var oe = Mv();
                let _t;
                var Nt = h(oe);
                H(() => {
                  _t = Fe(oe, 1, "segment", null, _t, { on: n(ct).value === l() }), he(oe, "aria-checked", n(ct).value === l()), j(Nt, n(ct).label);
                }), J("click", oe, () => x()(n(ct).value)), S(He, oe);
              }), S(it, We);
            };
            $(Ne, (it) => {
              l() !== null && it(et);
            });
          }
          S(le, xe);
        },
        $$slots: { default: !0 }
      });
    }, je = (W) => {
      os(W, {
        label: "Filters",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ge);
        },
        children: (le, ke) => {
          Bh(le, {
            get dimensions() {
              return n(pe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Xe = (W) => {
      os(W, {
        label: "Stacks",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ge);
        },
        children: (le, ke) => {
          {
            let xe = /* @__PURE__ */ D(() => a()?.stacking), Me = /* @__PURE__ */ D(() => !v() && i() !== null && i() === u());
            Qh(le, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(xe);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Me);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ve = (W) => {
      os(W, {
        label: "More",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ge);
        },
        children: (le, ke) => {
          var xe = Rv(), Me = h(xe), Ne = b(Me, 2);
          J("click", Me, () => location.assign("/add")), J("click", Ne, () => q()()), S(le, xe);
        },
        $$slots: { default: !0 }
      });
    };
    $(de, (W) => {
      n(X) === "sort" ? W(Le) : n(X) === "filters" ? W(je, 1) : n(X) === "stacks" ? W(Xe, 2) : n(X) === "more" && W(Ve, 3);
    });
  }
  yn(ze, (W) => w(Q, W), () => n(Q));
  var F = b(ze, 2);
  {
    var ce = (W) => {
      var le = zv(), ke = h(le);
      {
        var xe = (Ne) => {
          var et = Lv(), it = tt(et), We = h(it), at = h(We), He = b(We, 2), ct = h(He), oe = b(He, 2);
          {
            var _t = (Dt) => {
              var It = Pv(), Xt = b(tt(It), 2), te = h(Xt), Re = b(Xt, 2), De = h(Re);
              H(
                (dt) => {
                  j(te, dt), j(De, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(m().stacks)]
              ), S(Dt, It);
            };
            $(oe, (Dt) => {
              m().stacks && Dt(_t);
            });
          }
          var Nt = b(it, 2);
          {
            var Rt = (Dt) => {
              var It = Cv();
              H(() => It.disabled = I()), J("click", It, () => C()()), S(Dt, It);
            };
            $(Nt, (Dt) => {
              C() && Dt(Rt);
            });
          }
          var Gt = b(Nt, 2), hn = b(Gt, 2);
          H(
            (Dt) => {
              j(at, Dt), j(ct, m().photos === 1 ? "photo" : "photos");
            },
            [() => vt(m().photos)]
          ), J("click", Gt, () => Y()()), J("click", hn, () => B()()), S(Ne, et);
        }, Me = (Ne) => {
          var et = Ov(), it = b(tt(et), 2);
          J("click", it, () => A()(!1)), S(Ne, et);
        };
        $(ke, (Ne) => {
          m().photos ? Ne(xe) : Ne(Me, -1);
        });
      }
      ln(le, (Ne) => un?.(Ne)), Br(1, le, () => ys, () => ({ duration: 180 })), Br(2, le, () => ys, () => ({ duration: 120 })), S(W, le);
    };
    $(F, (W) => {
      g() && !f() && W(ce);
    });
  }
  H(
    (W) => {
      ge = Fe($e, 1, "glass lifts tally svelte-zne36e", null, ge, { paired: c().on, loading: v() }), he($e, "aria-busy", v()), j(rt, W), j(qe, n(me) === 1 ? "photo" : "photos"), ut = Fe(xt, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: n(_e) });
    },
    [() => n(me) === null ? "…" : vt(n(me))]
  ), qr(bt, "clientWidth", (W) => w(be, W)), S(e, Ke), St();
}
Ct(["click"]);
const jv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ll = "That photo is no longer in the library.", Ol = "The file for that photo is not where it should be.", Fv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ll,
  "/api/reveal 404": Ll,
  "/api/reveal 403": Ol,
  "/api/reveal 409": Ol
};
function Dv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = jv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Fv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Bv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function qv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Bv } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Hv(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, m = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, k = (m - p) * f, P = (_ - x) * g, T = t.width / r.width, E = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + P * P)) : o,
    easing: l,
    css: (L, A) => {
      var Y = A * k, B = A * P, C = L + A * T, I = L + A * E;
      return `transform: ${i} translate(${Y}px, ${B}px) scale(${C}, ${I});`;
    }
  };
}
function Hv(e) {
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
function Yv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Kv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Uv(e) {
  return { action: "remove", photos: [e.s] };
}
function Wv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Gv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Xv = 25;
function zl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = la(o) * r;
    s + Yt + l > t && (a.push([]), s = -Yt), a.at(-1).push(l), s += Yt + l;
  }
  return a;
}
function Nl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(la)));
  const o = (d) => {
    const v = zl(e, t, d).length;
    return v * d + Yt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Xv && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = zl(e, t, a), c = (d) => d.reduce((v, f) => v + f, 0) + Yt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = i;
    return d.map((g) => {
      const m = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Yt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Yt, m;
    });
  });
}
function Il(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Vv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Gs = (e) => {
  var t = Zv();
  S(e, t);
};
var Zv = /* @__PURE__ */ On('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Jv = /* @__PURE__ */ O('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Qv = /* @__PURE__ */ O('<button class="picture svelte-5g1i2z" type="button"><!></button>'), $v = /* @__PURE__ */ O('<div class="picture svelte-5g1i2z"><!></div>'), ep = /* @__PURE__ */ O('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), tp = /* @__PURE__ */ O('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), np = /* @__PURE__ */ O('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), rp = /* @__PURE__ */ O("<div><!> <!></div>"), ap = /* @__PURE__ */ O('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), sp = /* @__PURE__ */ O('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), op = /* @__PURE__ */ O('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), lp = /* @__PURE__ */ O('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), ip = /* @__PURE__ */ O('<button class="reset svelte-5g1i2z" type="button"> </button>'), cp = /* @__PURE__ */ O('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function up(e, t) {
  kt(t, !0);
  const r = (te, Re = Ht) => {
    var De = Jv(), dt = tt(De), Bt = b(dt, 2);
    let Vt;
    H(
      (Yn) => {
        he(dt, "src", `/t/${Re().s ?? ""}.webp`), he(Bt, "src", `/d/${Re().s ?? ""}.webp`), he(Bt, "decoding", n(se) >= 0 ? "sync" : "async"), Vt = Fe(Bt, 1, "svelte-5g1i2z", null, Vt, Yn);
      },
      [() => ({ loaded: n(X).has(Re().id) })]
    ), zt("load", Bt, () => w(X, new Set(n(X)).add(Re().id), !0)), S(te, De);
  };
  let a = ue(t, "frames", 19, () => []), s = ue(t, "cover", 3, null), o = ue(t, "origin", 3, null), l = ue(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = ue(t, "caption", 3, async () => null), i = ue(t, "onsameday", 3, null), u = ue(t, "name", 3, null), d = ue(t, "onfix", 3, () => {
  }), v = ue(t, "fixing", 3, !1), f = ue(t, "still", 3, !1), g = ue(t, "back", 3, !1), m = ue(t, "forward", 3, !1), _ = ue(t, "onstep", 3, () => {
  }), p = ue(t, "onreveal", 3, () => {
  }), x = ue(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ Z(Et(document.documentElement.clientWidth)), P = /* @__PURE__ */ Z(Et(document.documentElement.clientHeight));
  const T = 84, E = 44, L = /* @__PURE__ */ D(() => n(k) < 640), A = /* @__PURE__ */ D(() => n(L) ? 64 : 28), Y = /* @__PURE__ */ D(() => n(L) ? 12 : 72), B = /* @__PURE__ */ D(() => a().length > 1), C = /* @__PURE__ */ D(() => n(B) ? `${a().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ D(() => a().findIndex((te) => te.id === s()));
  let q = /* @__PURE__ */ Z(null), X = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set()));
  const Q = /* @__PURE__ */ D(() => Math.max(0, n(k) - n(Y) * 2)), be = /* @__PURE__ */ D(() => Math.max(0, n(P) - n(A) - T)), ie = /* @__PURE__ */ D(() => Nl(a(), n(Q), n(be)));
  let me = /* @__PURE__ */ Z(null);
  const se = /* @__PURE__ */ D(() => Vv(a(), n(me))), ye = /* @__PURE__ */ D(() => n(ie).map((te, Re) => Re === n(se) ? Nl([a()[Re]], n(Q), n(be))[0] : te)), pe = /* @__PURE__ */ D(() => n(se) >= 0 ? `${n(se) + 1} of ${a().length}` : `${a().length} photos`), ne = /* @__PURE__ */ D(() => a()[n(se) >= 0 ? n(se) : Math.max(0, n(I))]);
  function Se(te, Re, De) {
    const dt = te.id === s() || De === n(se) ? o() : l().get(te.id);
    return dt ? Il(
      {
        x: dt.left - n(Y),
        y: dt.top - n(ve) - n(A),
        w: dt.width,
        h: dt.height
      },
      Re
    ) : null;
  }
  let G = window.scrollY, ve = /* @__PURE__ */ Z(0);
  Tt(() => {
    o(), G = window.scrollY;
  });
  let Pe = /* @__PURE__ */ Z(null);
  const ae = /* @__PURE__ */ D(() => n(ne)?.id);
  Tt(() => {
    const te = n(ae);
    let Re = !0;
    const De = setTimeout(
      async () => {
        const dt = await c()(te);
        Re && w(Pe, dt, !0);
      },
      90
    );
    return () => {
      Re = !1, clearTimeout(De);
    };
  });
  const _e = 220, Be = 110, Ge = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let we = /* @__PURE__ */ Z(null), Ae = null, V = 0;
  const Ce = (te) => n(q)?.querySelectorAll(".frame")[te];
  function Ye() {
    Ae?.cancel(), Ae = null, w(we, null);
  }
  async function ot(te, Re) {
    const De = n(q).querySelector(".frames").getBoundingClientRect(), dt = Ce(te).getBoundingClientRect();
    if (Ye(), w(me, Re, !0), Ge() || (w(we, a()[te].id, !0), await Dr(), !n(
      q
      // closed meanwhile
    ))) return;
    const Bt = {
      x: dt.left - De.left,
      y: dt.top - De.top,
      w: dt.width,
      h: dt.height
    }, Vt = Ce(te)?.animate({ transform: [Il(Bt, n(ye)[te]) ?? "none", "none"] }, {
      duration: _e,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ye();
    Ae = Vt, Vt.onfinish = () => Ae === Vt && Ye();
  }
  let Ke = !1;
  function ze(te, Re) {
    n(qe) || (Ke = Re, ot(te, { id: a()[te].id, at: te }), n(q).focus({ preventScroll: !0 }));
  }
  async function Ue() {
    const te = n(se);
    await ot(te, null), Ke && n(q) && Ce(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function $e(te) {
    const Re = n(se) + te;
    Re < 0 || Re >= a().length || (Ye(), w(me, { id: a()[Re].id, at: Re }, !0));
  }
  Tt(() => {
    n(se), a().length < 2 && w(me, null), Dr().then(() => {
      document.activeElement === document.body && n(q)?.focus({ preventScroll: !0 });
    });
  });
  const ge = 1600;
  let Oe = /* @__PURE__ */ Z(!1), Ie = 0;
  function rt() {
    w(Oe, !1), clearTimeout(Ie), Ie = setTimeout(() => w(Oe, !0), ge);
  }
  const Ze = 220;
  let qe = /* @__PURE__ */ Z(!1), lt = 0;
  function Je() {
    n(qe) || (Ye(), w(ve, window.scrollY - G), w(qe, !0), lt = setTimeout(x(), Ze));
  }
  function bt(te, Re = !1) {
    if (n(qe)) return;
    if (n(se) < 0) {
      _()(te, Re);
      return;
    }
    const De = performance.now();
    Re && De - V < Be || (V = De, $e(te));
  }
  function xt(te) {
    const Re = [...n(q).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), De = Re.indexOf(document.activeElement), dt = De >= 0 || document.activeElement === n(q);
    (te.shiftKey ? De > 0 : dt && De < Re.length - 1) || (te.preventDefault(), Re.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function ut(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        xt(te);
        return;
      }
      if (te.key === "Escape") {
        n(se) >= 0 && !n(qe) ? Ue() : Je();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === n(q)) {
        if (te.preventDefault(), te.repeat || !n(B)) return;
        n(se) >= 0 ? Ue() : ze(Math.max(0, n(I)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), bt(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function Lt(te) {
    te.button !== 0 || !n(q).contains(te.target) || te.target.closest(".frame, .lane, .actions") || Je();
  }
  An(() => (n(q)?.focus(), rt(), () => {
    Ae?.cancel(), clearTimeout(Ie), clearTimeout(lt);
  }));
  var z = cp();
  zt("keydown", fn, ut), zt("pointerdown", fn, Lt), zt("pointermove", fn, rt);
  let U;
  At(z, "", {}, { "--leave": "220ms" });
  var de = h(z);
  let Le, je;
  gt(de, 31, a, (te) => te.id, (te, Re, De) => {
    var dt = rp();
    let Bt, Vt;
    var Yn = h(dt);
    {
      var nr = (Pt) => {
        var jt = Qv(), Rn = h(jt);
        r(Rn, () => n(Re)), H(() => he(jt, "aria-label", n(De) === n(se) ? "Back to the whole stack" : `Enlarge photo ${n(De) + 1} of ${a().length}${n(De) === n(I) ? ", the cover" : ""}`)), J("click", jt, (Tr) => n(De) === n(se) ? Ue() : ze(n(De), Tr.detail === 0)), S(Pt, jt);
      }, Hr = (Pt) => {
        var jt = $v(), Rn = h(jt);
        r(Rn, () => n(Re)), S(Pt, jt);
      };
      $(Yn, (Pt) => {
        n(B) ? Pt(nr) : Pt(Hr, -1);
      });
    }
    var Mt = b(Yn, 2);
    {
      var rr = (Pt) => {
        var jt = np();
        let Rn;
        var Tr = h(jt);
        {
          var Yr = (gn) => {
            var Kn = ep(), Rr = h(Kn);
            Gs(Rr), S(gn, Kn);
          }, ca = (gn) => {
            var Kn = tp(), Rr = h(Kn);
            Gs(Rr), J("click", Kn, () => d()("cover", n(Re))), S(gn, Kn);
          };
          $(Tr, (gn) => {
            n(De) === n(I) ? gn(Yr) : gn(ca, -1);
          });
        }
        var Ar = b(Tr, 2);
        H(() => Rn = Fe(jt, 1, "tools svelte-5g1i2z", null, Rn, {
          small: n(ye)[n(De)].w < 264,
          tiny: n(ye)[n(De)].w < 130
        })), J("click", Ar, () => d()("remove", n(Re))), S(Pt, jt);
      };
      $(Mt, (Pt) => {
        n(B) && u() && Pt(rr);
      });
    }
    H(
      (Pt, jt) => {
        Bt = Fe(dt, 1, "frame svelte-5g1i2z", null, Bt, Pt), Vt = At(dt, "", Vt, jt);
      },
      [
        () => ({
          cover: n(De) === n(I),
          large: n(De) === n(se),
          top: n(Re).id === n(we),
          flies: n(De) === n(I) || l().has(n(Re).id) || n(qe) && n(De) === n(se)
        }),
        () => ({
          left: `${n(ye)[n(De)].x ?? ""}px`,
          top: `${n(ye)[n(De)].y ?? ""}px`,
          width: `${n(ye)[n(De)].w ?? ""}px`,
          height: `${n(ye)[n(De)].h ?? ""}px`,
          "--flight": Se(n(Re), n(ye)[n(De)], n(De))
        })
      ]
    ), ud(dt, () => qv, () => ({ duration: n(se) >= 0 || Ge() ? 0 : 220 })), S(te, dt);
  });
  var Xe = b(de, 2);
  let Ve;
  var F = h(Xe);
  {
    var ce = (te) => {
      var Re = ap(), De = h(Re);
      H(() => j(De, n(pe))), S(te, Re);
    };
    $(F, (te) => {
      n(B) && te(ce);
    });
  }
  var W = b(F, 2), le = h(W), ke = b(W, 2);
  {
    var xe = (te) => {
      var Re = sp(), De = tt(Re);
      let dt;
      var Bt = h(De);
      Gs(Bt);
      var Vt = b(Bt, 1, !0), Yn = b(De, 2), nr = h(Yn);
      H(() => {
        dt = Fe(De, 1, "crown svelte-5g1i2z", null, dt, { on: n(se) === n(I) }), he(De, "aria-disabled", n(se) === n(I)), j(Vt, n(se) === n(I) ? "Cover" : "Make cover"), j(nr, n(L) ? "Take out" : "Take out of stack");
      }), J("click", De, () => n(se) !== n(I) && d()("cover", n(ne))), J("click", Yn, () => d()("remove", n(ne))), S(te, Re);
    }, Me = (te) => {
      var Re = op(), De = b(h(Re)), dt = h(De);
      H(
        (Bt) => {
          Re.disabled = !n(Pe)?.day, j(dt, Bt);
        },
        [() => n(Pe)?.day ? vt(n(Pe).count) : ""]
      ), J("click", Re, () => i()(s())), S(te, Re);
    };
    $(ke, (te) => {
      n(se) >= 0 && u() ? te(xe) : i() && te(Me, 1);
    });
  }
  var Ne = b(ke, 2);
  {
    var et = (te) => {
      var Re = lp();
      H(() => he(Re, "title", n(B) && n(se) < 0 ? "Show the cover in its folder" : null)), J("click", Re, () => p()(n(ne))), S(te, Re);
    };
    $(Ne, (te) => {
      n(L) && n(se) >= 0 || te(et);
    });
  }
  var it = b(Ne, 2);
  {
    var We = (te) => {
      var Re = ip(), De = h(Re);
      H(() => j(De, n(B) ? "Reset stack" : "Put back in stack")), J("click", Re, () => d()("reset")), S(te, Re);
    }, at = /* @__PURE__ */ D(() => n(se) < 0 && u() && (n(B) || Gv(u())));
    $(it, (te) => {
      n(at) && te(We);
    });
  }
  ln(Xe, (te) => un?.(te));
  var He = b(Xe, 2);
  let ct, oe;
  var _t = h(He);
  ln(_t, (te) => un?.(te));
  var Nt = b(He, 2);
  let Rt, Gt;
  var hn = h(Nt);
  ln(hn, (te) => un?.(te));
  var Dt = b(Nt, 2);
  let It;
  var Xt = h(Dt);
  ln(Xt, (te) => un?.(te)), yn(z, (te) => w(q, te), () => n(q)), H(
    (te) => {
      U = Fe(z, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n(Oe),
        leaving: n(qe),
        still: f(),
        fixing: v()
      }), he(z, "aria-label", n(C)), Le = Fe(de, 1, "frames svelte-5g1i2z", null, Le, { one: n(se) >= 0, moving: n(we) !== null }), je = At(de, "", je, { inset: `${n(A) ?? ""}px ${n(Y) ?? ""}px 84px` }), Ve = Fe(Xe, 1, "glass actions svelte-5g1i2z", null, Ve, { narrow: n(L) }), j(le, te), ct = Fe(He, 1, "lane svelte-5g1i2z", null, ct, { narrow: n(L) }), oe = At(He, "", oe, {
        width: "44px",
        left: `${(n(L) ? n(Y) : (n(Y) - E) / 2) ?? ""}px`
      }), he(_t, "title", `${n(se) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(_t, "aria-label", n(se) >= 0 ? "Previous in this stack" : "Previous"), _t.disabled = n(se) >= 0 ? n(se) === 0 : !g(), Rt = Fe(Nt, 1, "lane svelte-5g1i2z", null, Rt, { narrow: n(L) }), Gt = At(Nt, "", Gt, {
        width: "44px",
        right: `${(n(L) ? n(Y) : (n(Y) - E) / 2) ?? ""}px`
      }), he(hn, "title", `${n(se) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(hn, "aria-label", n(se) >= 0 ? "Next in this stack" : "Next"), hn.disabled = n(se) >= 0 ? n(se) === a().length - 1 : !m(), It = At(Dt, "", It, {
        width: "44px",
        right: `${(n(L) ? n(Y) : (n(Y) - E) / 2) ?? ""}px`
      }), he(Xt, "title", n(se) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Pe)?.day ? Ir(n(Pe).day, n(L) ? "short" : "long") : ""
    ]
  ), J("click", _t, () => bt(-1)), J("click", hn, () => bt(1)), J("click", Xt, Je), qr(z, "clientWidth", (te) => w(k, te)), qr(z, "clientHeight", (te) => w(P, te)), S(e, z), St();
}
Ct(["click"]);
var dp = /* @__PURE__ */ O('<span class="err svelte-uzy12d"> </span>'), fp = /* @__PURE__ */ O('<span class="muted svelte-uzy12d"> </span>'), hp = /* @__PURE__ */ O(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), vp = /* @__PURE__ */ O('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function pp(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await qt.probe(), !0);
    } catch (f) {
      w(s, String(f), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = vp(), c = h(l), i = h(c), u = b(c, 2);
  {
    var d = (f) => {
      var g = dp(), m = h(g);
      H(() => j(m, n(s))), S(f, g);
    }, v = (f) => {
      var g = Qn(), m = tt(g);
      {
        var _ = (x) => {
          var k = fp(), P = h(k);
          H(
            (T) => j(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), S(x, k);
        }, p = (x) => {
          var k = hp(), P = h(k), T = h(P), E = b(P, 2), L = h(E);
          H(
            (A) => {
              j(T, A), j(L, n(r).command);
            },
            [() => vt(n(r).worklist)]
          ), S(x, k);
        };
        $(m, (x) => {
          n(r).worklist === 0 ? x(_) : x(p, -1);
        });
      }
      S(f, g);
    };
    $(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  H(() => {
    c.disabled = n(a), j(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", c, o), S(e, l), St();
}
Ct(["click"]);
var gp = /* @__PURE__ */ O("<button> </button>"), mp = /* @__PURE__ */ O('<p class="bad svelte-1xjbga"> </p>'), bp = /* @__PURE__ */ O('<p class="muted svelte-1xjbga"> </p>'), _p = /* @__PURE__ */ On('<path d="m3 8.5 3.2 3L13 4.5"></path>'), wp = /* @__PURE__ */ On('<path d="m4 4 8 8M12 4l-8 8"></path>'), yp = /* @__PURE__ */ On('<circle cx="8" cy="8"></circle>'), xp = /* @__PURE__ */ O('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), kp = /* @__PURE__ */ O('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Sp = /* @__PURE__ */ O(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Ep = /* @__PURE__ */ O('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Mp(e, t) {
  kt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(null);
  const i = /* @__PURE__ */ D(() => n(a)?.state === "running"), u = /* @__PURE__ */ D(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ D(() => n(a)?.steps.find((G) => G.state === "failed"));
  Tt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const G = await qt.rebuildStatus();
      w(a, G, !0), w(o, null), G.state === "done" && G.started_at !== n(c) && (w(c, G.started_at, !0), t.oncomplete?.());
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  An(() => {
    v();
  }), Tt(() => {
    if (!n(i)) return;
    const G = setInterval(v, 700);
    return () => clearInterval(G);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await qt.rebuild(), !0);
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  var g = Ep(), m = tt(g), _ = h(m), p = h(_), x = b(_, 2);
  {
    var k = (G) => {
      var ve = gp();
      let Pe;
      var ae = h(ve);
      H(() => {
        Pe = Fe(ve, 1, "link svelte-1xjbga", null, Pe, { bad: n(a).state === "failed" }), j(ae, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", ve, () => w(s, !0)), S(G, ve);
    };
    $(x, (G) => {
      n(a) && n(a).state !== "idle" && G(k);
    });
  }
  var P = b(m, 2), T = h(P), E = h(T), L = h(E), A = b(E, 2);
  {
    var Y = (G) => {
      var ve = mp(), Pe = h(ve);
      H(() => j(Pe, n(o))), S(G, ve);
    };
    $(A, (G) => {
      n(o) && G(Y);
    });
  }
  var B = b(A, 2), C = h(B);
  {
    var I = (G) => {
      var ve = on();
      H(() => j(ve, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), S(G, ve);
    }, q = (G) => {
      var ve = on("The grid now matches your rules.");
      S(G, ve);
    }, X = (G) => {
      var ve = on("This can take a few minutes. You can close this and it carries on.");
      S(G, ve);
    };
    $(C, (G) => {
      n(a)?.state === "failed" ? G(I) : n(a)?.state === "done" ? G(q, 1) : n(i) && G(X, 2);
    });
  }
  var Q = b(B, 2);
  {
    var be = (G) => {
      var ve = bp(), Pe = h(ve);
      H(() => j(Pe, n(a).error)), S(G, ve);
    };
    $(Q, (G) => {
      n(a)?.state === "failed" && G(be);
    });
  }
  var ie = b(Q, 2);
  gt(ie, 21, () => n(a)?.steps ?? [], Xn, (G, ve) => {
    var Pe = kp(), ae = h(Pe), _e = h(ae), Be = h(_e);
    {
      var Ge = (ge) => {
        var Oe = _p();
        S(ge, Oe);
      }, we = (ge) => {
        var Oe = wp();
        S(ge, Oe);
      }, Ae = (ge) => {
        var Oe = yp();
        H(() => he(Oe, "r", n(ve).state === "running" ? 4 : 2)), S(ge, Oe);
      };
      $(Be, (ge) => {
        n(ve).state === "done" ? ge(Ge) : n(ve).state === "failed" ? ge(we, 1) : ge(Ae, -1);
      });
    }
    var V = b(ae, 2), Ce = h(V), Ye = b(Ce), ot = h(Ye), Ke = b(V, 2), ze = h(Ke), Ue = b(Ke, 2);
    {
      var $e = (ge) => {
        var Oe = xp(), Ie = b(h(Oe), 2), rt = h(Ie);
        H(
          (Ze) => {
            Oe.open = n(ve).state === "failed", j(rt, Ze);
          },
          [() => n(ve).log.join(`
`)]
        ), S(ge, Oe);
      };
      $(Ue, (ge) => {
        n(ve).log.length && ge($e);
      });
    }
    H(() => {
      Fe(Pe, 1, jo(n(ve).state), "svelte-1xjbga"), j(Ce, r[n(ve).name] ?? n(ve).name), j(ot, `, ${n(ve).state ?? ""}`), j(ze, n(ve).seconds === null ? "" : n(ve).seconds + " s");
    }), S(G, Pe);
  });
  var me = b(ie, 2);
  {
    var se = (G) => {
      var ve = Sp(), Pe = b(h(ve), 6), ae = h(Pe);
      H(() => j(ae, `python -m photolib.restore_state ${n(u) ?? ""}`)), S(G, ve);
    };
    $(me, (G) => {
      n(u) && G(se);
    });
  }
  var ye = b(me, 2), pe = h(ye), ne = h(pe), Se = b(pe, 2);
  vi(Se), yn(P, (G) => w(l, G), () => n(l)), H(() => {
    _.disabled = n(i), j(p, n(i) ? "Applying…" : "Apply to grid"), j(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(ne, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", _, f), zt("close", P, () => w(s, !1)), J("click", P, (G) => G.target === n(l) && w(s, !1)), J("click", Se, () => w(s, !1)), S(e, g), St();
}
Ct(["click"]);
var Tp = /* @__PURE__ */ O('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), jl = /* @__PURE__ */ O("<option> </option>"), Ap = /* @__PURE__ */ O('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Rp = /* @__PURE__ */ O('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Pp(e, t) {
  kt(t, !0);
  let r = ue(t, "candidate", 3, null), a = ue(t, "saving", 3, !1), s = ue(t, "counts", 3, null), o = ue(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ D(() => r() ? c[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ D(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ D(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ D(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, E = Ln(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const L = `${vt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${E})`;
    return T > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function _(T, E) {
    const L = { ...r(), [T]: E };
    if (T === "column") {
      const A = c[E] ?? ["="];
      A.includes(L.op) || (L.op = A[0]), L.value = d.has(E) ? 0 : "";
    }
    T === "op" && E === "is null" && (L.value = null), T === "value" && d.has(L.column) && (L.value = Number(E) || 0), t.onedit(L);
  }
  var p = Qn(), x = tt(p);
  {
    var k = (T) => {
      var E = Tp(), L = h(E), A = h(L), Y = b(L, 2);
      H((B) => j(A, `Showing ${B ?? ""}.`), [() => xs(r()).toLowerCase()]), J("click", Y, function(...B) {
        t.onclear?.apply(this, B);
      }), S(T, E);
    }, P = (T) => {
      var E = Rp(), L = h(E), A = h(L), Y = h(A);
      Y.value = Y.__value = "exclude";
      var B = b(Y);
      B.value = B.__value = "include";
      var C;
      as(A);
      var I = b(A, 2);
      gt(I, 21, () => l, Xn, (we, Ae) => {
        var V = jl(), Ce = h(V), Ye = {};
        H(() => {
          j(Ce, i[n(Ae)]), Ye !== (Ye = n(Ae)) && (V.value = (V.__value = n(Ae)) ?? "");
        }), S(we, V);
      });
      var q;
      as(I);
      var X = b(I, 2);
      gt(X, 21, () => n(v), Xn, (we, Ae) => {
        var V = jl(), Ce = h(V), Ye = {};
        H(() => {
          j(Ce, u[n(Ae)]), Ye !== (Ye = n(Ae)) && (V.value = (V.__value = n(Ae)) ?? "");
        }), S(we, V);
      });
      var Q;
      as(X);
      var be = b(X, 2);
      {
        var ie = (we) => {
          var Ae = Ap();
          H(() => Vr(Ae, r().value ?? "")), J("input", Ae, (V) => _("value", V.currentTarget.value)), S(we, Ae);
        };
        $(be, (we) => {
          n(f) && we(ie);
        });
      }
      var me = b(be, 2), se = h(me);
      se.value = se.__value = "end";
      var ye = b(se);
      ye.value = ye.__value = "0";
      var pe;
      as(me);
      var ne = b(L, 2), Se = h(ne), G = h(Se), ve = h(G), Pe = b(G, 2), ae = h(Pe), _e = b(Se, 2), Be = h(_e), Ge = b(_e, 2);
      H(
        (we, Ae, V) => {
          C !== (C = r().decision ?? "exclude") && (A.value = (A.__value = r().decision ?? "exclude") ?? "", Ha(A, r().decision ?? "exclude")), q !== (q = r().column) && (I.value = (I.__value = r().column) ?? "", Ha(I, r().column)), Q !== (Q = r().op) && (X.value = (X.__value = r().op) ?? "", Ha(X, r().op)), pe !== (pe = we) && (me.value = (me.__value = we) ?? "", Ha(me, we)), j(ve, n(m)), he(Pe, "title", Ae), j(ae, V), _e.disabled = a(), j(Be, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Mh(r()),
          () => xs(r())
        ]
      ), J("change", A, (we) => _("decision", we.currentTarget.value)), J("change", I, (we) => _("column", we.currentTarget.value)), J("change", X, (we) => _("op", we.currentTarget.value)), J("change", me, (we) => _("at", we.currentTarget.value)), J("click", _e, function(...we) {
        t.onconfirm?.apply(this, we);
      }), J("click", Ge, function(...we) {
        t.onclear?.apply(this, we);
      }), S(T, E);
    };
    $(x, (T) => {
      r() && t.screen.rule === !1 ? T(k) : r() && T(P, 1);
    });
  }
  S(e, p), St();
}
Ct(["click", "change", "input"]);
var Cp = /* @__PURE__ */ O('<span class="svelte-aof9c2"> </span>'), Lp = /* @__PURE__ */ O('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Op = /* @__PURE__ */ O('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), zp = /* @__PURE__ */ O('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Np(e, t) {
  kt(t, !0);
  let r = ue(t, "rules", 19, () => []), a = ue(t, "unmatched", 3, null), s = ue(t, "busy", 3, !1);
  var o = zp(), l = h(o), c = b(h(l));
  {
    var i = (_) => {
      var p = Cp(), x = h(p);
      H(() => j(x, r().length)), S(_, p);
    };
    $(c, (_) => {
      r().length && _(i);
    });
  }
  var u = b(l, 2), d = h(u), v = b(u, 2), f = h(v);
  gt(f, 19, r, (_) => _.id, (_, p, x) => {
    var k = Lp(), P = h(k), T = h(P), E = b(P, 2), L = h(E), A = b(E, 2);
    let Y;
    var B = h(A), C = b(A, 2), I = h(C), q = b(C, 2), X = h(q), Q = b(X, 2), be = b(Q, 2);
    H(
      (ie, me, se) => {
        j(T, n(x) + 1), he(E, "title", n(p).predicate), j(L, ie), Y = Fe(A, 1, "dec svelte-aof9c2", null, Y, { exclude: n(p).decision === "exclude" }), j(B, n(p).decision === "exclude" ? "Exclude" : "Keep"), j(I, `${me ?? ""} files · ${se ?? ""}`), X.disabled = s() || n(x) === 0, he(X, "aria-label", `Move rule ${n(x) + 1} up`), Q.disabled = s() || n(x) === r().length - 1, he(Q, "aria-label", `Move rule ${n(x) + 1} down`), be.disabled = s(), he(be, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => xs(n(p).term),
        () => vt(n(p).paths),
        () => Ln(n(p).bytes)
      ]
    ), J("click", X, () => t.onmove(n(p), n(x) - 1)), J("click", Q, () => t.onmove(n(p), n(x) + 1)), J("click", be, () => t.ondelete(n(p))), S(_, k);
  });
  var g = b(f, 2);
  {
    var m = (_) => {
      var p = Op(), x = b(h(p), 6), k = h(x);
      H((P, T) => j(k, `${P ?? ""} files · ${T ?? ""}`), [
        () => vt(a().paths),
        () => Ln(a().bytes)
      ]), S(_, p);
    };
    $(g, (_) => {
      a() && _(m);
    });
  }
  H(() => j(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), S(e, o), St();
}
Ct(["click"]);
function Es(e) {
  return e.k ?? e.s;
}
function ga(e) {
  const t = e.m ?? [e];
  return {
    key: Es(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Ip(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || jp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function jp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Fl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Xs(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Fp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Dp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${pc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function pc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Bp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Dp(e) + `
` + r;
}
function qp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, f = null, g = !1, m = tr) {
      (!(u === a && d === s && f === o && g === l && m === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, c = m), e = i, !(a <= 0) && (r = ko(t, e, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = Mn(t, i, i);
      return u ? $n(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[gc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = Mn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => Hp({ rows: t, items: e, width: a, look: s }, i, u, d, v)
  };
}
function gc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Hp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = gc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = kr(e[d], t, r, a)[s - e[d].from], g = c ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const m = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: kr(e[v], t, r, a).reduce(
    (x, k) => m(k) < m(x) ? k : x
  ).index, goal: g };
  function p(x) {
    return Mn(e, x, x)[0];
  }
}
function Yp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: p }, x) => {
    if (!_) return;
    const k = _.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, f = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: g, tall: u + (_ === v ? 12 * i : 0), slots: Array(12).fill(null) }, x = _ === v ? i : Math.max(0, u - i) / 12;
    for (const k of _.held) {
      const P = Number(k.day.slice(5, 7)) - 1, T = l ? 11 - P : P;
      p.slots[T] = { ...k, y: g + i + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function Vs({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Kp = /* @__PURE__ */ O("<b> </b>"), Up = /* @__PURE__ */ O("<div><span> </span> <!></div>"), Wp = /* @__PURE__ */ O('<div role="presentation" aria-hidden="true"></div>');
function Gp(e, t) {
  kt(t, !0);
  let r = ue(t, "months", 19, () => []), a = ue(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Z(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Z(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ Z(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ D(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ D(() => Yp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ D(() => n(f).rungs), m = /* @__PURE__ */ D(() => n(c) === null || !n(g).length ? null : Vs(n(f), n(c))), _ = /* @__PURE__ */ D(() => {
    const I = Array.from({ length: 12 }, (q, X) => Rd(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? I.reverse() : I;
  });
  Tt(() => {
    const I = n(o)?.slice(0, 4);
    if (n(i) || !I) return;
    const q = setTimeout(() => w(d, I, !0), s);
    return () => clearTimeout(q);
  });
  let p = null;
  Tt(() => {
    a() || !r().length || (p = null, en(k));
  });
  function x({ day: I, top: q }) {
    window.scrollTo(0, q), p = { day: I, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const I = p ? p.day : t.dayAt(window.scrollY);
    I !== void 0 && I?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, I, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), An(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const P = (I) => Math.max(0, Math.min(n(l), I.clientY - I.currentTarget.getBoundingClientRect().top));
  function T(I) {
    I.button !== 0 || !n(g).length || (I.preventDefault(), I.currentTarget.setPointerCapture(I.pointerId), w(i, !0), w(c, P(I), !0), x(Vs(n(f), n(c))));
  }
  function E(I) {
    const q = n(c);
    w(c, P(I), !0), n(i) && n(c) !== q && x(Vs(n(f), n(c)));
  }
  function L(I) {
    w(i, !1), w(c, null), I.pointerType !== "mouse" && w(u, !1);
  }
  function A() {
    n(i) || (w(u, !1), w(c, null));
  }
  var Y = Wp();
  let B, C;
  gt(Y, 21, () => r().length > 1 ? n(g) : [], (I) => I.year, (I, q) => {
    const X = /* @__PURE__ */ D(() => n(o)?.startsWith(n(q).year));
    var Q = Up();
    let be, ie;
    var me = h(Q);
    let se;
    var ye = h(me), pe = b(me, 2);
    gt(pe, 17, () => n(q).slots, Xn, (ne, Se, G) => {
      var ve = Kp();
      let Pe;
      At(ve, "", {}, { "--slot": G + 1 });
      var ae = h(ve);
      H(
        (_e) => {
          Pe = Fe(ve, 1, "svelte-13u5rpl", null, Pe, _e), j(ae, n(Se) ? n(_)[G] : "");
        },
        [
          () => ({
            none: !n(Se),
            here: n(X) && n(Se)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Se) && n(Se).day === n(m)?.day
          })
        ]
      ), S(ne, ve);
    }), H(
      (ne, Se) => {
        be = Fe(Q, 1, "rung svelte-13u5rpl", null, be, { open: n(f).named && n(q).year === n(d) }), ie = At(Q, "", ie, { "--y": `${n(q).y ?? ""}px` }), se = Fe(me, 1, "svelte-13u5rpl", null, se, ne), j(ye, Se);
      },
      [
        () => ({
          here: n(X),
          aim: n(m)?.day.startsWith(n(q).year)
        }),
        () => n(q).year.slice(2)
      ]
    ), S(I, Q);
  }), H(() => {
    B = Fe(Y, 1, "edge svelte-13u5rpl", null, B, { using: n(u) }), he(Y, "hidden", a()), C = At(Y, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), zt("pointerenter", Y, () => w(u, !0)), J("pointerdown", Y, T), J("pointermove", Y, E), J("pointerup", Y, L), zt("pointercancel", Y, L), zt("pointerleave", Y, A), qr(Y, "clientHeight", (I) => w(l, I)), S(e, Y), St();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const Xp = 1.25, Vp = 0.985, Zp = 1.18, Jp = 1.12, Eo = 260, Zs = 26;
function Qp({ size: e, speed: t }, r, a) {
  const s = a / 1e3, o = Math.log(e / r), l = (t + Zs * o) * s, c = Math.exp(-Zs * s), i = (o + l) * c, u = (t - Zs * l) * c;
  return Math.abs(i) < 4e-4 && Math.abs(u) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(i), speed: u };
}
function $p({ size: e, speed: t, target: r, drawn: a, still: s, jumped: o }) {
  if (a === r) return null;
  if (s || o) return r;
  const l = e * Math.exp(t * Eo / 2e3), c = e * Math.exp(t * Eo / 1e3);
  return e > a * Xp ? Math.max(e, Math.min(r, c)) : l < a * Vp ? Math.min(e / Zp, c / 1.08) : null;
}
const eg = (e, t) => Math.max(e / t, t / e) > Jp;
function tg(e) {
  const t = Math.min(1, Math.max(0, e / Eo));
  return t * t * (3 - 2 * t);
}
function ng({ middle: e, y: t, scale: r, whole: a, head: s, foot: o, vh: l }) {
  return Math.min(s, Math.max(l - o - a * r, t - e * r));
}
function rg(e, t, r, a) {
  const s = (m, _) => {
    const p = m.rows[_];
    return kr(p, m.items, m.width, m.look).map(({ index: x, x: k, w: P, dy: T }) => ({
      index: x,
      x: k,
      y: p.top + T,
      w: P,
      h: p.height - T,
      top: p.top
    }));
  }, o = Mn(e.rows, ...r), l = Mn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = ag(e.rows, t.rows, c, i), v = [], f = (m, [_, p]) => m.top + m.height >= _ && m.top <= p;
  for (const [m, _] of u) {
    if (!f(e.rows[m], r) && !f(t.rows[_], a)) continue;
    const p = s(e, m), x = s(t, _), k = Math.max(p[0].index, x[0].index), P = Math.min(p[p.length - 1].index, x[x.length - 1].index), T = (E, L) => E[L - E[0].index];
    for (const E of p) {
      const { index: L } = E, A = L >= k && L <= P, Y = L < k ? k : P, B = A ? T(x, L) : Dl(E, T(p, Y), T(x, Y));
      v.push({ index: L, a: E, b: B, fade: A ? 0 : -1 });
    }
    for (const E of x) {
      const { index: L } = E;
      if (L >= k && L <= P) continue;
      const A = L < k ? k : P;
      v.push({ index: L, a: Dl(E, T(x, A), T(p, A)), b: E, fade: 1 });
    }
  }
  const g = (m, _, p, x, k) => {
    const [P, T] = Mo(m.rows, c, i);
    for (let E = P; E <= T; E++) {
      if (x.has(E) || !f(m.rows[E], p)) continue;
      const L = sg(m, _, x, E);
      for (const A of s(m, E)) {
        const Y = L(A);
        v.push({ index: A.index, a: k < 0 ? A : Y, b: k < 0 ? Y : A, fade: k });
      }
    }
  };
  return g(e, t, r, u, -1), g(t, e, a, d, 1), v;
}
function Mo(e, t, r) {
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
function ag(e, t, r, a) {
  const [s, o] = Mo(e, r, a), [l, c] = Mo(t, r, a), i = [];
  for (let v = s, f = l; v <= o && f <= c; ) {
    const g = Math.min(e[v].to, t[f].to) - Math.max(e[v].from, t[f].from);
    g > 0 && i.push({ i: v, j: f, both: g }), e[v].to < t[f].to ? v++ : f++;
  }
  i.sort((v, f) => f.both - v.both);
  const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const { i: v, j: f } of i)
    u.has(v) || d.has(f) || (u.set(v, f), d.set(f, v));
  return { ofA: u, ofB: d };
}
function Dl(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function sg(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, v = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (f) => ({
    x: t.centre + (f.x - e.centre) * s,
    y: v + (f.y - c) * s,
    w: f.w * s,
    h: f.h * s,
    top: v + (f.top - c) * s
  });
}
const $r = 256, Bl = $r * $r / 2, ma = 256, og = 128, lg = 64, ql = 2, ig = 2, cg = 5e3, ug = 8, dg = 16, fg = 4, hg = 5, Hl = 1, Yl = [4, 4, 4, 4, 3, 2], Js = 21, vg = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, pg = 3, gg = 12, mg = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform vec3 from; // how much larger than packed, and how far across and down
uniform vec3 to;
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
  vec4 box = mix(
    vec4(here.xy * from.x + from.yz, here.zw * from.x),
    vec4(there.xy * to.x + to.yz, there.zw * to.x), turn);
  float drawn = mix(parts.x * from.x, parts.y * to.x, turn);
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
  seen = look.w < 0.0 ? 1.0 - turn : look.w > 0.0 ? turn : 1.0;
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, bg = `#version 300 es
#define SIDE ${$r}.0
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
uniform float frame;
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
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Kl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Ul(e, t, { x: r, y: a, w: s, h: o }) {
  return hc(e, t, s, o).map(({ rest: l }) => {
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
function _g(e, t, r, a, s) {
  const o = s ? r - t * (1 + Hl) : t * Hl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function wg(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, mg], [e.FRAGMENT_SHADER, bg]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function yg(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? wg(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, m = !1, _ = !1;
  a.useProgram(o);
  const p = (ge) => a.getUniformLocation(o, ge), x = p("size"), k = p("from"), P = p("to"), T = p("turn"), E = p("spread");
  a.uniform3f(k, 1, 0, 0);
  const L = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, L);
  for (const ge of Yl.keys())
    a.enableVertexAttribArray(ge), a.vertexAttribDivisor(ge, 1);
  a.enable(a.BLEND);
  const A = [];
  let Y = 0, B = !1, C = 0, I = 0;
  function q() {
    for (; !_ && !m && !B && Y < ql && Y + A.length < ql + ig; ) {
      const ge = t.next(lg);
      if (!ge.length) break;
      for (const Oe of ge) d.add(Oe);
      Q(ge);
    }
    _ || Y || A.length || (v.size && !m && !I && C < ug && (I = setTimeout(X, cg * 2 ** Math.min(C++, 4))), t.idle());
  }
  function X() {
    clearTimeout(I), I = 0, B = !1;
    for (const ge of v) d.delete(ge);
    v.clear(), q();
  }
  async function Q(ge) {
    Y++;
    try {
      const Oe = await fetch("/g?s=" + ge.join("."));
      if (!Oe.ok) throw new Error(String(Oe.status));
      const Ie = new Uint8Array(await Oe.arrayBuffer()), rt = ge.filter((Ze, qe) => Ie[qe] === 1);
      rt.length && (A.push({ hashes: rt, data: Ie.subarray(ge.length) }), C = 0), ge.forEach((Ze, qe) => Ie[qe] === 1 || v.add(Ze));
    } catch {
      for (const Oe of ge) v.add(Oe);
      B = !0;
    }
    Y--, !_ && (A.length && me(), q());
  }
  const be = [];
  let ie = 0;
  function me() {
    !ie && !_ && (ie = requestAnimationFrame(se));
  }
  function se() {
    if (ie = 0, _) return;
    for (; be.length && a.getSyncParameter(be[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(be.shift());
    const ge = performance.now() + 2;
    let Oe = !1;
    for (; A.length && !m && be.length < fg && performance.now() < ge; ) {
      const Ie = A[0], rt = g % ma;
      if (rt === 0 && !ye()) break;
      const Ze = Math.min(dg, Ie.hashes.length, ma - rt);
      a.bindTexture(c, f[Math.floor(g / ma)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        rt,
        $r,
        $r,
        Ze,
        l,
        Ie.data.subarray(0, Ze * Bl)
      );
      for (const qe of Ie.hashes.splice(0, Ze))
        u.set(qe, g++), Pe.has(qe) && (ae = !0);
      Ie.data = Ie.data.subarray(Ze * Bl), Ie.hashes.length || A.shift(), be.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Oe = !0;
    }
    m && (A.length = 0), Oe && t.arrived(), A.length && me(), q();
  }
  function ye() {
    if (f.length >= og)
      return m = !0, !1;
    const ge = a.createTexture();
    return a.bindTexture(c, ge), a.texStorage3D(c, 1, l, $r, $r, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ge), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(ge), !0);
  }
  let pe = 0, ne = 0, Se = 0, G = 0, ve = !0;
  const Pe = /* @__PURE__ */ new Set();
  let ae = !1, _e = "", Be = null;
  function Ge(ge) {
    const Oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Oe === _e && Be === (ge === "framed") && !ve) return !1;
    _e = Oe, Be = ge === "framed";
    const { rim: Ie, ink: rt, drops: Ze, shine: qe, dim: lt } = vg[_e];
    return a.uniform1f(p("px"), G), a.uniform4fv(p("rim"), Ie), a.uniform3fv(p("shadow"), rt), a.uniform3fv(p("drops"), Ze), a.uniform1f(p("shine"), qe), a.uniform1f(p("dim"), lt), a.uniform1f(p("frame"), Be ? pg * G : 0), !0;
  }
  function we(ge, Oe, Ie) {
    Oe === ne && ge === Se && Ie === G || (ne = Oe, Se = ge, G = Ie, r.width = Math.round(ge * Ie), r.height = Math.round(Oe * Ie), r.style.width = ge + "px", r.style.height = Oe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), ve = !0);
  }
  function Ae({ rows: ge, items: Oe, width: Ie, look: rt, top: Ze, upward: qe, vh: lt, whole: Je, between: bt }) {
    if (_ || Ie <= 0) return;
    const xt = window.devicePixelRatio || 1, ut = Math.min(lt * hg, Math.ceil(Je), Math.floor(i / xt));
    if (r.hidden = ut <= 0, r.hidden) return;
    we(Ie, ut, xt), Ge(rt) && (ve = !0);
    const Lt = _g(Ze, lt, ne, Je, qe), z = Ze - pe < lt * (qe ? 2 : 0.25) && pe > 0 || pe + ne - Ze - lt < lt * (qe ? 0.25 : 2) && pe + ne < Je;
    if (!ve && (!z || Lt === pe)) return;
    ve = !1, pe = Lt, r.style.transform = "translateY(" + pe + "px)", Pe.clear(), ae = !1;
    const U = [], de = bt(pe, pe + ne);
    for (let je = de ? de[0] : 0; de && je <= de[1]; je++) {
      const { top: Xe, height: Ve } = ge[je];
      for (const { index: F, x: ce, w: W, dy: le } of kr(ge[je], Oe, Ie, rt)) {
        const ke = { x: ce, y: Xe + le, w: W, h: Ve - le };
        U.push({ index: F, a: ke, b: ke, fade: 0 });
      }
    }
    const Le = V(U, Oe, rt, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, L), a.bufferData(a.ARRAY_BUFFER, Le.data, a.STREAM_DRAW), Ce(Le);
  }
  function V(ge, Oe, Ie, rt, Ze) {
    const qe = G, lt = [[], []];
    let Je = 0;
    const bt = (z, U, de, Le, je, Xe, Ve) => {
      let F = u.get(z.s);
      F === void 0 && (Pe.add(z.s), F = u.get(U.s), z = U);
      const ce = F === void 0 ? 0 : Math.floor(F / ma), [W, le] = Kl(z, Le.w, Le.h), [ke, xe] = Le === je ? [W, le] : Kl(z, je.w, je.h), Me = lt[Ve ? 0 : 1][Math.max(0, Xe)] ??= /* @__PURE__ */ new Map();
      let Ne = Me.get(ce);
      Ne || Me.set(ce, Ne = []), Ne.push(
        Le.x * qe,
        (Le.y - rt) * qe,
        Le.w * qe,
        Le.h * qe,
        je.x * qe,
        (je.y - Ze) * qe,
        je.w * qe,
        je.h * qe,
        W,
        le,
        ke,
        xe,
        F === void 0 ? -1 : F % ma,
        (Xe < 0 ? 3 : 5) * qe,
        Xe,
        Ve,
        de[0],
        de[1],
        de[2],
        Math.min(Le.shown ?? Le.h, Le.h) * qe,
        Math.min(je.shown ?? je.h, je.h) * qe
      ), Je++;
    };
    for (const { index: z, a: U, b: de, fade: Le } of ge) {
      const je = Oe[z], Xe = u.has(je.s) ? [0, 0, 0] : t.colour(je);
      if (!Xe) {
        Pe.add(je.s);
        continue;
      }
      const Ve = So(Ie, je);
      if (bt(je, je, Xe, U, de, Ve.length ? 0 : -1, Le), !Ve.length) continue;
      const F = Ul(Ie, Ve.length, U), ce = U === de ? F : Ul(Ie, Ve.length, de);
      Ve.forEach((W, le) => bt(W, je, Xe, F[le], ce[le], le + 1, Le));
    }
    for (const z of lt) z.reverse();
    const xt = new Float32Array(Je * Js);
    let ut = 0;
    for (const z of lt.flat())
      for (const U of z?.values() ?? [])
        xt.set(U, ut), ut += U.length;
    const Lt = lt.map(
      (z) => z.filter(Boolean).map(
        (U) => [...U].map(([de, Le]) => ({ texture: de, floats: Le.length }))
      )
    );
    return { data: xt, passes: Lt };
  }
  function Ce({ passes: ge }) {
    let Oe = 0;
    for (const Ie of ge)
      for (const rt of Ie) {
        Ie.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, gg * G), Ye(Oe, rt.reduce((Ze, { floats: qe }) => Ze + qe, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, 0);
        for (const { texture: Ze, floats: qe } of rt)
          a.bindTexture(c, f[Ze] ?? null), Ye(Oe, qe), Oe += qe;
      }
  }
  function Ye(ge, Oe) {
    let Ie = ge * 4;
    Yl.forEach((rt, Ze) => {
      a.vertexAttribPointer(Ze, rt, a.FLOAT, !1, Js * 4, Ie), Ie += rt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Oe / Js);
  }
  const ot = a.createBuffer();
  let Ke = null;
  function ze(ge, Oe, Ie, { width: rt, top: Ze, vh: qe }) {
    if (_) return;
    const lt = window.devicePixelRatio || 1;
    r.hidden = !1, we(rt, Math.max(ne, qe), lt), (Ze < pe || Ze + qe > pe + ne) && (pe = Ze < pe ? Ze : Ze + qe - ne, r.style.transform = "translateY(" + pe + "px)"), Ge(ge.look), ve = !0, a.bindBuffer(a.ARRAY_BUFFER, ot), (Ke?.near !== ge.near || ae) && (Pe.clear(), ae = !1, Ke = { near: ge.near, set: V(ge.near, ge.items, ge.look, ...ge.down) }, a.bufferData(a.ARRAY_BUFFER, Ke.set.data, a.STATIC_DRAW)), [k, P].forEach((Je, bt) => {
      const { scale: xt, across: ut, pan: Lt } = Oe[bt];
      a.uniform3f(Je, xt, ut * lt, (Lt + Ze - pe) * lt);
    }), a.uniform1f(T, Ie), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ne - Ze - qe) * lt), r.width, Math.ceil(qe * lt) + 1), Ce(Ke.set), a.disable(a.SCISSOR_TEST);
  }
  function Ue() {
    Ke = null, a.uniform3f(k, 1, 0, 0), a.uniform1f(T, 0), ve = !0;
  }
  function $e() {
    _ = !0, clearTimeout(I), cancelAnimationFrame(ie), A.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || ($e(), t.lost());
  }), e.prepend(r), {
    paint: Ae,
    glide: ze,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Ue,
    /** Whether a photograph's picture is here to draw. */
    has: (ge) => u.has(ge),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ge) => d.has(ge),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, B ? X() : q();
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
      $e(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Wl = 2500, xg = 6e4, Gl = 2, kg = 200, Xl = 0.5, Sg = 2, Eg = 2, Mg = 3e3, Tg = 4, Vl = 1, Qs = 2, Zl = 4, Ag = 3e7, Jl = 1.2, $s = 110, Rg = 40, Pg = 2200, Ql = 120, Cg = 450, Gn = /* @__PURE__ */ new WeakMap();
function Lg(e) {
  return Gn.get(e).photo.getBoundingClientRect();
}
function Og(e) {
  const { cards: t } = Gn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function zg(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, m = r.beside ?? !1, _ = r.tall ?? tr, p = 0, x = null, k = null, P = null, T = null, E = !1, L = !1, A = 0, Y = 0, B = 0, C = r.onState || (() => {
  }), I = !0, q = 0, X = !1, Q = !1, be = !1;
  function ie(y) {
    if (A <= 0) return;
    const R = s.length, N = oe ? oe.began : _;
    if (v = ko(s, a, v, A, y, f, g, m, N), s.length > R) {
      const K = s[s.length - 1];
      p = K.top + K.height + Yt;
      for (const re of s.slice(R)) o.push(...Rl(re, a, A, f));
    }
    se();
  }
  function me() {
    if (k === null || E || A <= 0 || v >= k) return 0;
    const y = s.length ? v / s.length : Math.max(1, A / _), R = s.length ? p / s.length : _ + Yt, N = Math.round((k - v) / y * R);
    return Math.max(0, Math.min(N, Ag - p));
  }
  function se() {
    e.style.height = p + me() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function ye() {
    return window.scrollY - e.offsetTop;
  }
  function pe(y) {
    for (const re of [i, c])
      for (let fe = re.length - 1; fe >= 0; fe--)
        if (re[fe].classList.contains("stacked") === y) return re.splice(fe, 1)[0];
    const R = document.createElement("div");
    R.className = y ? "tile stacked" : "tile", R.tabIndex = -1;
    const N = document.createElement("div");
    N.className = "tile-photo";
    const K = document.createElement("img");
    return K.decoding = "async", K.draggable = !1, K.addEventListener("load", () => R.classList.add("loaded")), K.addEventListener("error", () => R.classList.add("missing")), N.appendChild(K), R.appendChild(N), Gn.set(R, { img: K, photo: N, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(R), R;
  }
  function ne(y, R, N = !1) {
    const K = Gn.get(R);
    for (const re of [K.img, ...K.cards.map((fe) => fe.firstChild)])
      re.complete || re.removeAttribute("src");
    if (K.asked = !1, R.classList.remove("loaded", "missing", "error", "found"), K.photo.style.backgroundImage = "", l.delete(y), K.kept = N && !R.contains(document.activeElement), K.kept) {
      i.push(R);
      return;
    }
    R.remove(), c.push(R);
  }
  function Se(y) {
    const R = Gn.get(y);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((K) => K.firstChild.complete) && y.classList.add("dealt");
  }
  function G(y, R) {
    const N = Gn.get(y);
    for (; N.cards.length < R; ) {
      const K = document.createElement("div");
      K.className = "print", K.hidden = !0;
      const re = document.createElement("img");
      re.decoding = "async", re.draggable = !1, re.fetchPriority = "low", re.addEventListener("load", () => {
        K.classList.add("in"), Se(y);
      }), re.addEventListener("error", () => Se(y)), K.appendChild(re), y.insertBefore(K, y.firstChild), K.style.setProperty("--deep", String(N.cards.length + 1)), N.cards.push(K);
    }
    N.tally || (N.tally = document.createElement("span"), N.tally.className = "tally-chip", N.tally.textContent = "0", N.photo.appendChild(N.tally));
  }
  function ve(y, R, N, K, re) {
    const fe = Gn.get(y);
    N.length && G(y, N.length), y.classList.remove("dealt"), fe.frames = N, fe.w = K, fe.h = re;
    for (const Ee of fe.cards)
      Ee.hidden || (Ee.hidden = !0, Ee.className = "print");
    fe.tally && (fe.tally.firstChild.data = String(R.n));
  }
  function Pe(y, R) {
    const N = hc(f, y.frames.length, y.w, y.h);
    y.frames.forEach((K, re) => {
      const fe = y.cards[re];
      fe.dataset.id = String(K.id), fe.className = R ? "print" : "print prompt", fe.style.setProperty("--rest", ae(N[re].rest)), fe.style.setProperty("--open", ae(N[re].open)), fe.hidden = !1, fe.firstChild.src = "/t/" + K.s + ".webp";
    });
  }
  const ae = ({ y, s: R }) => `translateY(${y.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let _e = 0;
  function Be(y = ye()) {
    if (clearTimeout(_e), _e = 0, f === "plain" || !I) return;
    const R = window.innerHeight, N = y - R / 2, K = Mn(s, N, N + R * 2);
    if (K)
      for (let re = s[K[0]].from; re < s[K[1]].to; re++) {
        const fe = Gn.get(l.get(re));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const Ee = l.get(re).classList.contains("backed");
        Pe(fe, Ae === 0 && !fe.kept && !Ee && qe.has(re));
      }
  }
  let Ge = 0, we = 0, Ae = 0;
  function V(y) {
    Ae < Jl ? Be(y) : (clearTimeout(_e), _e = setTimeout(() => {
      Ae = 0, Be();
    }, $s));
  }
  function Ce(y, R, N, K, re, fe) {
    let Ee = l.get(y);
    const nt = a[y];
    if (!Ee) {
      const st = So(f, nt);
      Ee = pe(st.length > 0), Ee.dataset.index = String(y);
      const wt = Gn.get(Ee).img;
      ve(Ee, nt, st, K, re), wt.fetchPriority = fe ? "high" : "low", Ee.classList.remove("loaded", "missing"), wt.src = "/t/" + nt.s + ".webp";
      const Jt = d?.has(nt.s) ?? !1;
      Ee.classList.toggle("backed", Jt), Jt || u.push(y), r.fill && r.fill(Ee, nt), Ee.isConnected || e.appendChild(Ee), l.set(y, Ee);
    }
    Ee.style.width = K + "px", Ee.style.height = re + "px", Ee.style.transform = "translate(" + R + "px," + N + "px)";
  }
  function Ye(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function ot(y, R) {
    R.th && (R.url === void 0 && (R.url = r.thumbHash(R.th)), R.url && (Gn.get(y).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function Ke() {
    B = 0;
    const y = performance.now() + Tg, R = [];
    for (const K of u) {
      const re = l.get(K);
      re && !re.classList.contains("loaded") && R.push(K);
    }
    R.sort((K, re) => Number(qe.has(re)) - Number(qe.has(K)));
    let N = 0;
    for (; N < R.length && performance.now() < y; ) {
      const K = R[N++];
      ot(l.get(K), a[K]);
    }
    u.length = 0;
    for (const K of R.slice(N)) u.push(K);
    u.length && (B = requestAnimationFrame(Ke));
  }
  const ze = /* @__PURE__ */ new Map(), Ue = [];
  let $e = "";
  function ge(y, R) {
    const N = o.length ? Mn(o, y - R, y + R * 2) : null, K = N ? N.join() : "";
    if (K !== $e) {
      $e = K;
      for (const [re, fe] of ze)
        N && re >= N[0] && re <= N[1] || (ze.delete(re), fe.remove(), Ue.push(fe));
      for (let re = N?.[0] ?? 0; N && re <= N[1]; re++) {
        if (ze.has(re)) continue;
        const fe = o[re], Ee = Ue.pop() ?? r.makeHead();
        Ee.dataset.head = String(re), Oe(Ee, fe), e.appendChild(Ee), ze.set(re, Ee);
      }
    }
  }
  function Oe(y, R) {
    y.style.width = R.w + "px", y.style.height = R.height + "px", y.style.transform = "translate(" + R.x + "px," + R.top + "px)", r.fillHead(y, R, rt(R.at));
  }
  function Ie() {
    for (const y of ze.values())
      y.remove(), Ue.push(y);
    ze.clear(), o.length = 0, $e = "";
  }
  function rt(y) {
    const R = $n(a, y, g);
    let N = y + 1;
    for (; N < a.length && $n(a, N, g) === R; ) N++;
    return a.slice(y, N);
  }
  let Ze = 0;
  const qe = /* @__PURE__ */ new Set();
  let lt = 0, Je = 0;
  function bt(y, R, N) {
    cancelAnimationFrame(lt), lt = 0;
    const K = N || !d ? 1 / 0 : performance.now() + Eg, re = s[y[0]].from, fe = s[y[1]].to, Ee = [];
    for (const ft of l.keys()) (ft < re || ft >= fe) && Ee.push(ft);
    const nt = [];
    for (let ft = y[0]; ft <= y[1]; ft++) nt.push(ft);
    const st = window.innerHeight, wt = (ft) => ft.top < R + st && ft.top + ft.height > R, Jt = (ft) => wt(ft) ? 0 : ft.top < R === X ? 1 : 2;
    nt.sort((ft, Zt) => Jt(s[ft]) - Jt(s[Zt]) || (X ? Zt - ft : ft - Zt)), qe.clear();
    for (const ft of nt) {
      if (!wt(s[ft])) break;
      for (let Zt = s[ft].from; Zt < s[ft].to; Zt++) qe.add(Zt);
    }
    let ar = !1, ha = 0;
    const rn = !Lt(R, st);
    for (const ft of nt) {
      const Zt = s[ft];
      if (!(l.has(Zt.from) && l.has(Zt.to - 1))) {
        if (!(rn && wt(Zt)) && K < 1 / 0 && (ar = ha++ >= Sg || performance.now() > K))
          break;
        for (let Ur = Zt.from; Ur < Zt.to && Ee.length; Ur++) {
          const Cr = Ee.pop();
          ne(Cr, l.get(Cr), !0);
        }
        xt(Zt, wt(Zt));
      }
    }
    for (const ft of i) ft.remove();
    for (c.push(...i.splice(0)); Ee.length && !(ar ||= performance.now() > K); ) {
      const ft = Ee.pop();
      ne(ft, l.get(ft));
    }
    ar && (lt = requestAnimationFrame(() => ut())), u.length && !B && (B = requestAnimationFrame(Ke));
  }
  function xt(y, R) {
    for (const N of kr(y, a, A, f))
      Ce(N.index, N.x, y.top + N.dy, N.w, y.height - N.dy, R);
  }
  function ut(y = !1) {
    if (!I || oe) return;
    const R = window.innerHeight, N = window.scrollY, K = N - e.offsetTop, re = performance.now();
    if (N !== Ge) {
      X = N > 0 && N < Ge;
      const wt = Math.max(1, re - we);
      Ae += (Math.abs(N - Ge) / wt - Ae) * (1 - Math.exp(-wt / Rg)), Ge = q = N, we = re;
    } else re - we >= $s && (Ae = 0);
    d?.paint({
      rows: s,
      items: a,
      width: A,
      look: f,
      top: K,
      upward: X,
      vh: R,
      whole: p,
      between: (wt, Jt) => Mn(s, wt, Jt)
    }), ge(K, R);
    const fe = Lt(K, R), Ee = fe ? Xl : X ? Qs : Vl, nt = fe ? Xl : X ? Vl : Qs, st = Mn(s, K - R * Ee, K + R * (1 + nt));
    if (st) {
      if (N !== Ze && (Ze = N, le = X ? Math.max(0, s[st[0]].from - kg) : s[st[0]].from), clearTimeout(Je), !y && Ae >= Jl && fe) {
        clearTimeout(_e), Je = setTimeout(ut, $s);
        return;
      }
      bt(st, K, y), V(K);
    }
  }
  function Lt(y, R) {
    const N = d && Mn(s, y, y + R);
    if (!N) return !1;
    const K = s[N[0]].from, re = s[N[1]].to;
    let fe = 0;
    for (let Ee = K; Ee < re; Ee++) d.has(a[Ee].s) || fe++;
    return fe <= (re - K) * 0.1;
  }
  function z(y = ye()) {
    return A <= 0 || !I ? !1 : p - (y + window.innerHeight) < Wl;
  }
  function U() {
    return r.readAhead && I && A > 0 && !E && a.length < xg;
  }
  function de() {
    U() ? Xe(!0) : d ? d.load() : Le();
  }
  function Le() {
    for (let y = 0; y < Gl; y++) Ne();
  }
  let je = Promise.resolve();
  function Xe(y = !1) {
    return L || E || be || (L = !0, je = F(y)), je;
  }
  function Ve(y) {
    typeof y.stacks == "number" ? (k = y.stacks, P = typeof y.total == "number" ? y.total : null, T = y.stacked ?? null) : typeof y.total == "number" && (k = y.total);
  }
  async function F(y) {
    const R = Y;
    let N = !1;
    C({ loading: !y, count: a.length, exhausted: E, total: k, tiles: P, stacked: T });
    try {
      do {
        const K = await r.fetchPage(x);
        if (R !== Y) return;
        for (const re of K.photos) a.push(re);
        x = K.next, E = x === null, Ve(K), ie(E), d?.spoil(), ut(), d?.load(), C({ loading: !y, count: a.length, exhausted: E, total: k, tiles: P, stacked: T });
      } while (!E && z());
    } catch (K) {
      N = !0, R === Y && C({ error: String(K) });
    } finally {
      R === Y && (L = !1, C({ loading: !1, count: a.length, exhausted: E, total: k, tiles: P, stacked: T }), N || de());
    }
  }
  const ce = /* @__PURE__ */ new Set();
  let W = 0, le = 0;
  function ke(y) {
    for (let R = 0; R < a.length; R++) {
      le >= a.length && (le = 0);
      const N = y(a[le]);
      if (N) return N;
      le++;
    }
    return null;
  }
  const xe = () => ke(({ s: y }) => ce.has(y) || d?.has(y) ? null : y);
  function Me(y) {
    const R = /* @__PURE__ */ new Set(), N = ({ s: fe }) => !R.has(fe) && !d.asked(fe), K = (fe) => N(fe) ? fe.s : null, re = (fe) => So(f, fe).find(N)?.s;
    for (const fe of [K, re])
      for (let Ee; R.size < y && (Ee = ke(fe)); ) R.add(Ee);
    return [...R];
  }
  async function Ne() {
    if (!r.readAhead || W >= Gl) return;
    W++;
    let y = 0;
    for (let R; I && !L && y < 3 && (R = xe()) !== null; ) {
      ce.add(R);
      try {
        await (await fetch("/t/" + R + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, ce.delete(R), await new Promise((N) => setTimeout(N, 1e3));
      }
    }
    W--;
  }
  let et = 0;
  function it() {
    I && (q = window.scrollY, !et && (et = requestAnimationFrame(() => {
      et = 0;
      const y = ye();
      ut(), Mt && Yr(), z(y) && Xe();
    })));
  }
  let We = null;
  function at() {
    const y = Mn(s, ye(), ye() + window.innerHeight), R = [];
    if (y)
      for (const N of s.slice(y[0], y[1] + 1))
        for (let K = N.from; K < N.to; K++)
          R.push({ id: a[K].id, at: K, offset: N.top - ye() });
    return R;
  }
  function He() {
    if (We?.y === window.scrollY) return [We.anchor];
    const y = at(), R = y.filter((N) => N.offset >= e.offsetTop);
    return R.length ? R : y;
  }
  function ct(y, R = null) {
    dt(), _t = null;
    const N = R ?? at();
    for (const [Ee, nt] of Array.from(l)) ne(Ee, nt);
    s.length = 0, Ie(), u.length = 0, v = 0, p = 0, d?.spoil();
    const K = N.find((Ee) => Ee.offset >= e.offsetTop) ?? N[0];
    let re = We && We.y === window.scrollY ? We.anchor : K;
    if (y) {
      y();
      const Ee = new Map(a.flatMap((st, wt) => (st.m ?? [st]).map((Jt) => [Jt.id, wt]))), nt = N.filter((st) => Ee.has(st.id)).map((st) => ({ ...st, at: Ee.get(st.id), by: Math.abs(Ee.get(st.id) - st.at) }));
      re = nt.reduce((st, wt) => wt.by < st.by ? wt : st, nt[0]);
    }
    ie(E);
    const fe = re && s.find((Ee) => Ee.to > re.at);
    fe && window.scrollY > 0 ? (window.scrollTo(0, fe.top + e.offsetTop - re.offset), We = { anchor: re, y: window.scrollY }) : We = null, ut(!0), r.laid?.(), z() && Xe();
  }
  let oe = null, _t = null;
  const Nt = () => I && d !== null && Lt(ye(), window.innerHeight);
  function Rt(y, R, N = null) {
    const K = N ?? { rows: [], packed: 0 };
    N || (K.packed = ko(K.rows, a, 0, A, E, f, g, m, y));
    const re = K.rows[K.rows.length - 1];
    K.heads ??= K.rows.flatMap((nt) => Rl(nt, a, A, f));
    const fe = K.rows.find((nt) => nt.to > R.at) ?? re, Ee = kr(fe, a, A, f).find((nt) => nt.index === Math.max(0, R.at));
    return Object.assign(K, {
      size: y,
      items: a,
      width: A,
      look: f,
      centre: !Ee || Ee.w >= A ? A / 2 : A * Ee.x / (A - Ee.w),
      middle: R.at < 0 ? 0 : fe.top + fe.height / 2,
      whole: re.top + re.height + Yt
    });
  }
  function Gt() {
    const y = window.scrollY;
    if (!oe && _t?.y === y) return _t.anchor;
    if (y <= 0) return { at: -1, y: e.offsetTop };
    const R = (e.offsetTop + window.innerHeight) / 2, [N] = Mn(s, ye() + R, ye() + R), K = (fe) => Math.abs(fe.x + fe.w / 2 - A / 2), { index: re } = kr(s[N], a, A, f).reduce((fe, Ee) => K(Ee) < K(fe) ? Ee : fe);
    return { at: re, y: s[N].top + s[N].height / 2 - ye() };
  }
  function hn(y) {
    const R = performance.now();
    if (!oe) {
      const N = Gt(), K = e.offsetTop;
      oe = {
        a: Rt(_, N, { rows: s, heads: o, packed: v }),
        b: null,
        next: null,
        set: 0,
        near: null,
        began: _,
        anchor: N,
        size: _,
        speed: 0,
        y: window.scrollY,
        since: 0,
        jumped: !1,
        then: R,
        head: K,
        foot: document.documentElement.scrollHeight - K - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(It)
      }, clearTimeout(Je), clearTimeout(_e), cancelAnimationFrame(lt);
    }
    oe.jumped = R - oe.since > Ql && eg(_, y), oe.since = R, _ = y;
  }
  function Dt(y) {
    const R = oe.size / y.size;
    return {
      scale: R,
      across: y.centre * (1 - R),
      pan: ng({
        middle: y.middle,
        y: oe.anchor.y,
        scale: R,
        whole: y.whole,
        head: oe.head,
        foot: E ? oe.foot : 1 / 0,
        vh: window.innerHeight
      })
    };
  }
  function It() {
    const y = performance.now(), R = window.innerHeight, N = window.scrollY, { size: K, speed: re } = Qp(oe, _, Math.min(40, y - oe.then));
    if (Object.assign(oe, { size: K, speed: re, then: y }), Math.abs(N - oe.y) > R) {
      oe.anchor = Gt();
      for (const rn of [oe.a, oe.b, oe.next?.view]) rn && Rt(rn.size, oe.anchor, rn);
      oe.near = null, oe.next && (oe.next.near = null);
    } else N !== oe.y && (oe.anchor = { ...oe.anchor, y: oe.anchor.y - (N - oe.y) });
    oe.y = N;
    const fe = y - oe.since;
    let Ee = oe.b ? tg(y - oe.set) : 0;
    if (Ee === 1 && (Object.assign(oe, { a: oe.b, b: null, near: null }), Ee = 0), oe.next)
      oe.next.near ? (Object.assign(oe, { b: oe.next.view, near: oe.next.near, next: null, set: y }), te()) : oe.next.near = Xt([oe.a, oe.next.view], R);
    else if (!oe.b) {
      const rn = fe > Ql, ft = $p({ size: K, speed: re, target: _, drawn: oe.a.size, still: rn, jumped: oe.jumped });
      ft !== null && (oe.next = { view: Rt(ft, oe.anchor), near: null });
    }
    const nt = [oe.a, oe.b ?? oe.a], st = nt.map(Dt), wt = oe.near?.spans.some(([rn, ft], Zt) => {
      const { scale: Ur, pan: Cr } = st[Zt];
      return -Cr / Ur < rn || (R - Cr) / Ur > ft;
    });
    (!oe.near || wt) && (oe.near = Xt(nt, R), te());
    const { near: Jt } = oe, ar = N - oe.head;
    e.classList.add("zooming"), d.glide(
      Jt,
      st.map((rn, ft) => ({ ...rn, pan: rn.pan + Jt.down[ft] * rn.scale })),
      Ee,
      { width: A, top: ar, vh: R }
    ), De(st, Ee, ar), !oe.b && !oe.next && K === _ && oe.a.size === _ && fe > Cg ? Bt() : oe.frame = requestAnimationFrame(It);
  }
  function Xt(y, R) {
    const N = y.map(Dt).map(({ scale: fe, pan: Ee }) => {
      const nt = R / fe * 0.4;
      return [-Ee / fe - nt, (R - Ee) / fe + nt];
    }), K = rg(y[0], y[1], N[0], N[1]), re = Re(y[1], 1, K);
    return y[0] !== y[1] && re.push(...Re(y[0], 0, K)), { near: K, items: a, look: f, down: N.map(([fe]) => fe), spans: N, signs: re };
  }
  function te() {
    for (const { el: y } of oe.signs) y.remove();
    oe.signs = oe.near.signs, e.append(...oe.signs.map(({ el: y }) => y));
  }
  function Re(y, R, N) {
    const K = /* @__PURE__ */ new Map();
    for (const fe of N)
      (R ? fe.fade >= 0 : fe.fade < 0) && K.set(fe.index, fe);
    const re = [];
    for (const fe of y.heads) {
      const Ee = K.get(fe.at);
      if (!Ee) continue;
      const nt = r.makeHead();
      nt.classList.add("adrift"), Oe(nt, fe);
      const st = R ? Ee.b : Ee.a;
      re.push({ el: nt, box: Ee, right: fe.x - st.x, down: fe.top - st.top });
    }
    return re;
  }
  function De(y, R, N) {
    const K = (re, { scale: fe, across: Ee, pan: nt }) => [re.x * fe + Ee, re.top * fe + nt];
    for (const { el: re, box: fe, right: Ee, down: nt } of oe.signs) {
      const [st, wt] = K(fe.a, y[0]), [Jt, ar] = K(fe.b, y[1]), ha = st + (Jt - st) * R + Ee, rn = wt + (ar - wt) * R + nt + N;
      re.style.transform = "translate(" + ha.toFixed(2) + "px," + rn.toFixed(2) + "px)", fe.fade && (re.style.opacity = (fe.fade < 0 ? 1 - R : R).toFixed(3));
    }
  }
  function dt() {
    if (oe) {
      cancelAnimationFrame(oe.frame);
      for (const { el: y } of oe.signs) y.remove();
      oe = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Bt() {
    const { a: y, anchor: R } = oe, N = Math.round(oe.head - Dt(y).pan);
    if (dt(), y.rows !== s) {
      for (const [K, re] of Array.from(l)) ne(K, re);
      Ie(), u.length = 0, s.length = 0;
      for (const K of y.rows) s.push(K);
      for (const K of y.heads) o.push(K);
      v = y.packed, p = y.whole, ie(E);
    }
    if (We = null, !I) {
      q = N;
      return;
    }
    window.scrollY !== N && window.scrollTo(0, N), Ge = q = window.scrollY, we = performance.now(), Ae = 0, _t = { anchor: R, y: window.scrollY }, ut(), r.laid?.(), z() && Xe();
  }
  function Vt() {
    oe && (oe.a.size !== _ && (oe.a = oe.b?.size === _ ? oe.b : Rt(_, oe.anchor)), oe.size = _, Bt());
  }
  async function Yn() {
    const y = ++Y;
    L = !0, C({ loading: !0 });
    const R = () => {
      if (!r.readAhead) return a.length;
      const nt = Mn(s, ye(), ye() + window.innerHeight * (1 + Qs));
      return nt ? s[nt[1]].to : 0;
    }, N = [], K = /* @__PURE__ */ new Map(), re = () => {
      if (!be || window.scrollY <= 0) return N.length >= R();
      const nt = He(), st = nt.filter((wt) => K.has(wt.id)).map((wt) => K.get(wt.id));
      return st.length * 2 > nt.length && N.length >= Math.max(...st) + 2 * at().length;
    };
    let fe = null, Ee = !1;
    try {
      do {
        const st = await r.fetchPage(fe);
        if (y !== Y) return;
        for (const wt of st.photos) {
          if (be) for (const Jt of wt.m ?? [wt]) K.set(Jt.id, N.length);
          N.push(wt);
        }
        fe = st.next, Ve(st);
      } while (fe !== null && !re());
      const nt = be ? He() : null;
      be = !1, L = !1, x = fe, E = fe === null, ct(() => {
        a.length = 0;
        for (const st of N) a.push(st);
      }, nt);
    } catch (nt) {
      Ee = !0, y === Y && C({ error: String(nt) });
    } finally {
      y === Y && (Ee && (L = !1), C({ loading: !1, count: a.length, exhausted: E, total: k, tiles: P, stacked: T }), Ee || de());
    }
  }
  function nr() {
    if (!I) return;
    const y = e.clientWidth;
    y === A || y <= 0 || (A = y, ct());
  }
  let Hr = !1, Mt = null, rr = 0, Pt = null, jt = !1;
  function Rn(y, R) {
    const N = e.getBoundingClientRect();
    return { x: y - N.left, y: R - N.top };
  }
  function Tr(y) {
    Pt || (Pt = document.createElement("div"), Pt.className = "marquee", e.appendChild(Pt)), Pt.hidden = !1, Pt.style.width = y.right - y.left + "px", Pt.style.height = y.bottom - y.top + "px", Pt.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Yr() {
    if (!Mt) return;
    const { x: y, y: R } = Rn(Mt.cx, Mt.cy);
    if (!Mt.live) {
      if (Math.abs(y - Mt.ax) < Zl && Math.abs(R - Mt.ay) < Zl) return;
      Mt.live = !0, r.sweepStart(Mt.index === null ? null : a[Mt.index], Mt.index);
    }
    const N = {
      left: Math.min(Mt.ax, y),
      right: Math.max(Mt.ax, y),
      top: Math.min(Mt.ay, R),
      bottom: Math.max(Mt.ay, R)
    };
    Tr(N), r.sweepMove(Ws(s, a, A, N, f).map((K) => a[K]));
  }
  function ca(y) {
    if (Vt(), jt = !1, !Hr || y.button !== 0 || y.shiftKey) return;
    const { x: R, y: N } = Rn(y.clientX, y.clientY), re = Ws(s, a, A, { left: R, top: N, right: R, bottom: N }, f);
    Mt = {
      ax: R,
      ay: N,
      cx: y.clientX,
      cy: y.clientY,
      index: re.length ? re[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ar), window.addEventListener("pointerup", gn), window.addEventListener("pointercancel", gn);
  }
  function Ar(y) {
    Mt && (Mt.cx = y.clientX, Mt.cy = y.clientY, !rr && (rr = requestAnimationFrame(() => {
      rr = 0, Yr();
    })));
  }
  function gn(y) {
    if (!Mt) return;
    window.removeEventListener("pointermove", Ar), window.removeEventListener("pointerup", gn), window.removeEventListener("pointercancel", gn), cancelAnimationFrame(rr), rr = 0, Mt.cx = y.clientX, Mt.cy = y.clientY, Yr();
    const R = Mt.live;
    Mt = null, Pt && (Pt.hidden = !0), R && (jt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ca);
  function Kn(y) {
    const R = y.target.closest(".tile");
    if (R || !d) return R;
    const { x: N, y: K } = Rn(y.clientX, y.clientY), [re] = Ws(s, a, A, { left: N, top: K, right: N, bottom: K }, f);
    return re === void 0 ? null : (ut(!0), l.get(re) ?? null);
  }
  function Rr(y) {
    if (jt) {
      jt = !1;
      return;
    }
    const R = y.target.closest(".day");
    if (R) {
      r.head(o[Number(R.dataset.head)], y);
      return;
    }
    const N = Kn(y);
    if (!N || !e.contains(N)) return;
    const K = Number(N.dataset.index), re = a[K];
    re && r.activate && r.activate(re, y, N, K);
  }
  e.addEventListener("click", Rr);
  function ua(y) {
    const R = Gn.get(y.target.closest(".tile"));
    for (const N of R?.cards ?? []) N.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ua);
  function da(y) {
    const R = r.menu && Kn(y);
    if (!R) return;
    const N = Number(R.dataset.index);
    a[N] && r.menu(a[N], y, R, N);
  }
  e.addEventListener("contextmenu", da), window.addEventListener("scroll", it, { passive: !0 });
  let Pr = 0;
  const Kr = new ResizeObserver(() => {
    clearTimeout(Pr), Pr = setTimeout(nr, 100);
  });
  Kr.observe(e);
  const Ca = new IntersectionObserver(
    (y) => {
      I && y.some((R) => R.isIntersecting) && Xe();
    },
    { rootMargin: "0px 0px " + Wl + "px 0px" }
  );
  Ca.observe(t);
  let La = 3, Oa = 0;
  function fa() {
    !r.readAhead || La-- <= 0 || (d = yg(e, {
      next: (y) => I ? Me(y) : [],
      colour: Ye,
      arrived: () => {
        d.freshen() && ut();
      },
      idle: Le,
      lost: () => {
        d = null, dt(), ct(), de(), Oa = setTimeout(() => {
          fa(), de();
        }, Mg);
      }
    }));
  }
  return A = e.clientWidth, Xe(), fa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, R = !1) {
      Y++, dt(), g = y, m = R, L = !1, be = !1;
      for (const [N, K] of Array.from(l)) ne(N, K);
      a.length = 0, s.length = 0, Ie(), u.length = 0, v = 0, p = 0, We = _t = null, x = null, k = null, P = null, T = null, E = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ut(), Xe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const R = typeof y == "number" ? y : null;
      R !== k && (k = R, se(), C({ total: k }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, R] of ze) r.fillHead(R, o[y], rt(o[y].at));
      if (r.fill)
        for (const [y, R] of l) r.fill(R, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, R = _, N = g, K = m) {
      const re = y === f && N === g && K === m;
      if (!(re && R === _)) {
        if (re && (oe || Nt())) {
          hn(R);
          return;
        }
        f = y, _ = R, g = N, m = K, A = e.clientWidth, ct(), de();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== I && (I = y, Vt(), clearTimeout(_e), y && (window.scrollTo(0, q), nr(), ut(!0), Q ? this.refresh() : z() ? Xe() : de()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Q = !I, Q ? Promise.resolve() : (je = Yn(), je);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return be = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const R = (K) => K.id === y || K.m?.some((re) => re.id === y);
      let N = 0;
      for (; ; ) {
        for (; N < a.length; N++) if (R(a[N])) return N;
        if (E) return -1;
        const K = a.length;
        if (await Xe(), a.length === K) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      oe && (Vt(), ut(!0));
      const R = l.get(y);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), Pg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (Vt(); y >= v && !E; ) {
        const re = v;
        if (await Xe(), v === re) break;
      }
      const R = s.find((re) => re.to > y);
      if (!R) return null;
      const N = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + R.top - N)), ut(!0);
      const K = l.get(y);
      return K ? { item: a[y], tile: K } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Vt,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Hr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const R = Y, N = $n(a, y, g);
      let K = y;
      for (; K > 0 && $n(a, K - 1, g) === N; ) K--;
      for (; ; ) {
        const re = rt(K), fe = a.length;
        if (E || K + re.length < fe - Os) return { from: K, day: N, items: re };
        if (await Xe(), R !== Y || a.length === fe) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, R) {
      return a.slice(Math.min(y, R), Math.max(y, R) + 1);
    },
    destroy() {
      Y++, I = !1, e.removeEventListener("click", Rr), e.removeEventListener("pointerover", ua), e.removeEventListener("contextmenu", da), clearTimeout(_e), e.removeEventListener("pointerdown", ca), window.removeEventListener("pointermove", Ar), window.removeEventListener("pointerup", gn), window.removeEventListener("pointercancel", gn), window.removeEventListener("scroll", it), Kr.disconnect(), Ca.disconnect(), clearTimeout(Pr), clearTimeout(Je), clearTimeout(Oa), cancelAnimationFrame(lt), cancelAnimationFrame(B), dt(), d?.destroy(), cancelAnimationFrame(rr), Pt?.remove();
    }
  };
}
var Ng = /* @__PURE__ */ O('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $l(e, t) {
  kt(t, !0);
  let r = ue(t, "key", 3, ""), a = ue(t, "grouped", 3, ""), s = ue(t, "total", 3, null), o = ue(t, "triage", 3, !1), l = ue(t, "look", 3, "plain"), c = ue(t, "tall", 3, tr), i = ue(t, "active", 3, !0), u = ue(t, "dated", 3, null), d = ue(t, "dates", 3, "above"), v = ue(t, "excludedDirs", 19, () => []), f = ue(t, "selecting", 3, !1), g = ue(t, "selectedKeys", 19, () => []), m = ue(t, "onActivate", 3, () => {
  }), _ = ue(t, "onMenu", 3, null), p = ue(t, "onDay", 3, () => {
  }), x = ue(t, "onOverride", 3, async () => null), k = ue(t, "onExcludeFolder", 3, () => {
  }), P = ue(t, "onState", 3, () => {
  }), T = ue(t, "onSweepStart", 3, () => {
  }), E = ue(t, "onSweepMove", 3, () => {
  }), L = ue(t, "onSweepEnd", 3, () => {
  }), A = /* @__PURE__ */ Z(null), Y = /* @__PURE__ */ Z(null), B = /* @__PURE__ */ Z(null), C = null, I = "", q = "";
  const X = /* @__PURE__ */ D(() => new Set(g())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function be(F) {
    const ce = F.toLowerCase().startsWith(Aa.toLowerCase()) ? F.slice(Aa.length + 1) : F;
    return ce.length > 64 ? "…" + ce.slice(-64) : ce;
  }
  function ie(F) {
    const ce = document.createElement("div");
    ce.className = "tile-path", F.appendChild(ce);
    const W = document.createElement("button");
    W.className = "chip", W.type = "button", F.appendChild(W);
    const le = document.createElement("button");
    le.className = "dirchip", le.type = "button", le.textContent = "Exclude folder", F.appendChild(le);
  }
  function me(F, ce) {
    const W = F.querySelector(".tile-path");
    W && (W.textContent = ce.p ? be(ce.p) : "");
    const le = F.querySelector(".dirchip");
    if (le) {
      const xe = lc(ce.p ?? ""), Me = xe !== "" && Yo(v(), xe);
      le.hidden = xe === "", le.disabled = Me, le.dataset.state = Me ? "exclude" : "none", le.title = Me ? `Already excluded: ${xe}` : `Exclude everything in ${xe}, subfolders too`;
    }
    const ke = F.querySelector(".chip");
    ke && (ke.dataset.state = ce.o || "none", ke.textContent = ce.o === "exclude" ? "Excluded" : ce.o === "include" ? "Kept" : "Exclude this file", ke.title = ce.o === "exclude" ? "You excluded this file. Click to keep it" : ce.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ D(() => d() === "off" ? null : u()), ye = /* @__PURE__ */ D(() => d() === "beside"), pe = qp();
  let ne = !0, Se = !1;
  function G() {
    return ne && n(A).clientWidth > 0 && (pe.update(C.itemsBetween(0, 1 / 0), n(A).clientWidth, l(), Se, n(se), n(ye), c()), ne = !1), pe;
  }
  const ve = (F) => i() ? G().dayAt(F) : void 0;
  let Pe = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ae() {
    ne = !0, n(se) && requestIdleCallback(() => {
      n(A) && n(se) && w(Pe, G() && Se ? pe.months() : []);
    });
  }
  let _e = null;
  function Be(F) {
    const ce = F.target.closest(".tile");
    if (!ce || F.ctrlKey || F.altKey || F.metaKey) return;
    const W = Number(ce.dataset.index);
    if (F.key === "Tab" && F.shiftKey) {
      n(B).tabIndex = -1, setTimeout(() => n(B).tabIndex = 0);
      return;
    }
    if (F.key === "Enter" || F.key === " " && f()) {
      F.preventDefault(), F.repeat || m()(C.at(W).item, ce, W, F.shiftKey);
      return;
    }
    const le = G().step(W, F.key, window.innerHeight - n(A).offsetTop, _e);
    le && (F.preventDefault(), _e = le.goal, le.at !== W && Ge(le.at));
  }
  async function Ge(F) {
    we(F), C.at(F).tile || await C.walkTo(F), C.focus(F);
  }
  function we(F) {
    const { top: ce, height: W, lead: le } = pe.rowOf(F), ke = ce - le, xe = W + le, Me = f() ? 78 : 14, Ne = ke + xe + n(A).offsetTop + Me - window.innerHeight;
    window.scrollY > ke ? window.scrollTo(0, ke) : window.scrollY < Ne && window.scrollTo(0, Ne);
  }
  function Ae() {
    C.finishZoom();
    const F = G().firstBelow(window.scrollY);
    F >= 0 && Ge(F);
  }
  function V(F) {
    const ce = F.target.closest(".tile"), W = ce && C.at(Number(ce.dataset.index)).item;
    if (!W) return;
    const le = W.d ? Ir(W.d) : "No date";
    ce.setAttribute("role", "button"), ce.setAttribute("aria-label", W.n > 1 ? `${le}, stack of ${W.n}` : le);
  }
  function Ce() {
    n(B).tabIndex = 0, n(B).addEventListener("focus", Ae), n(A).addEventListener("keydown", Be), n(A).addEventListener("pointerdown", () => _e = null), n(A).addEventListener("focusin", V);
  }
  function Ye(F) {
    const ce = document.createElement("span");
    ce.className = "tick", F.appendChild(ce);
  }
  function ot(F, ce) {
    F.dataset.selected = n(X).has(Es(ce)) ? "on" : "off";
  }
  function Ke() {
    const F = document.createElement("div");
    F.className = "day", F.setAttribute("role", "heading"), F.setAttribute("aria-level", "2");
    const ce = document.createElement("button");
    ce.type = "button", ce.className = "day-name", ce.tabIndex = -1;
    const W = document.createElement("button");
    return W.type = "button", W.className = "day-all", W.tabIndex = -1, F.append(ce, W), F;
  }
  function ze(F, ce, W, le) {
    const ke = Pd(ce, W);
    F.replaceChildren(...["date", "weekday", "month", "year"].map((xe) => {
      const Me = document.createElement("span");
      return Me.className = xe, Me.textContent = ke[xe], Me;
    })), F.classList.toggle("first", W), F.classList.toggle("leads", le);
  }
  function Ue(F, { day: ce, month: W, w: le, beside: ke, leads: xe }, Me) {
    F.classList.toggle("beside", ke === !0);
    const [Ne, et] = F.children;
    ke ? ze(Ne, ce, W, xe) : Ne.replaceChildren(...Cd(ce, W, le).flatMap(([He, ct], oe) => {
      const _t = document.createElement("strong");
      return _t.textContent = He, [oe ? " · " : "", _t, ct && " " + ct];
    }));
    const it = ce ? Ir(ce) : "No date";
    Ne.title = f() || !ce ? "" : `See only ${it}`;
    const We = f() ? Me.filter((He) => n(X).has(Es(He))).length : 0, at = We ? We === Me.length ? "all" : "some" : "none";
    et.dataset.state = at, et.title = at === "all" ? "Deselect the whole day" : "Select the whole day", et.setAttribute("aria-label", `Select the whole day, ${it}`), et.setAttribute("aria-pressed", at === "some" ? "mixed" : String(at === "all"));
  }
  An(() => (C = zg(n(A), n(Y), {
    fetchPage: (F) => t.fetchPage(F),
    thumbHash: tc,
    average: xf,
    readAhead: !o(),
    extend: o() ? ie : Ye,
    fill: o() ? me : ot,
    look: en(() => l()),
    tall: en(() => c()),
    order: en(() => n(se)),
    beside: en(() => n(ye)),
    makeHead: Ke,
    fillHead: Ue,
    head: ({ day: F, at: ce }, W) => {
      W.target.closest(".day-all, .day-name") && p()(F, ce);
    },
    laid: ae,
    menu: _() ? (F, ce, W, le) => {
      ce.preventDefault(), _()(F, W, le, ce.clientX, ce.clientY);
    } : null,
    onState: (F) => {
      Se = F.exhausted ?? Se, ae(), P()(F);
    },
    sweepStart: (F, ce) => T()(F, ce),
    sweepMove: (F) => E()(F),
    sweepEnd: () => L()(),
    activate: async (F, ce, W, le) => {
      if (ce.target.closest(".dirchip")) {
        k()(F);
        return;
      }
      if (!ce.target.closest(".chip")) {
        m()(F, W, le, ce.shiftKey);
        return;
      }
      const ke = Q[F.o ?? "null"];
      F.o = await x()(F, ke), me(W, F);
    }
  }), I = r(), q = a(), C.setSweeping(f()), C.setActive(i()), o() || Ce(), () => C?.destroy())), Tt(() => {
    C?.setSweeping(f());
  }), Tt(() => {
    const F = r(), ce = a(), W = s(), le = i(), ke = l(), xe = c(), Me = n(se), Ne = n(ye);
    C && (C.setActive(le), le && (ne = !0, F !== I ? (I = F, w(Pe, []), C.setLook(ke, xe), C.reset(Me, Ne)) : (C.setLook(ke, xe, Me, Ne), ce !== q && C.regroup()), q = ce, W !== null && C.setTotal(W)));
  });
  function $e() {
    C?.finishZoom();
  }
  function ge(F) {
    return C?.walkTo(F);
  }
  function Oe() {
    return C?.refresh();
  }
  function Ie(F) {
    return C?.at(F);
  }
  function rt(F) {
    C?.focus(F);
  }
  async function Ze(F) {
    return await C?.indexOf(F) ?? -1;
  }
  function qe(F) {
    C?.flash(F);
  }
  function lt(F, ce) {
    return C?.itemsBetween(F, ce) ?? [];
  }
  async function Je(F) {
    return await C?.dayAround(F) ?? { from: F, day: null, items: [] };
  }
  let bt = "";
  Tt(() => {
    const F = v().join(`
`);
    !C || F === bt || (bt = F, C.refill());
  });
  let xt = null, ut = !1;
  Tt(() => {
    const F = g(), ce = f();
    !C || F === xt && ce === ut || (xt = F, ut = ce, C.refill());
  });
  var Lt = {
    finishZoom: $e,
    walkTo: ge,
    refresh: Oe,
    tileAt: Ie,
    focusTile: rt,
    indexOf: Ze,
    flash: qe,
    itemsBetween: lt,
    dayAround: Je
  }, z = Ng();
  zt("resize", fn, () => ne = !0);
  var U = tt(z);
  {
    var de = (F) => {
      {
        let ce = /* @__PURE__ */ D(() => !i());
        Gp(F, {
          dayAt: ve,
          get months() {
            return n(Pe);
          },
          get hidden() {
            return n(ce);
          }
        });
      }
    };
    $(U, (F) => {
      n(se) && F(de);
    });
  }
  var Le = b(U, 2);
  yn(Le, (F) => w(B, F), () => n(B));
  var je = b(Le, 2);
  let Xe;
  var Ve = h(je);
  return yn(Ve, (F) => w(Y, F), () => n(Y)), yn(je, (F) => w(A, F), () => n(A)), H(() => {
    he(Le, "hidden", !i()), Xe = Fe(je, 1, "canvas", null, Xe, { selecting: f(), framed: l() === "framed" }), he(je, "hidden", !i());
  }), S(e, z), St(Lt);
}
var Ig = /* @__PURE__ */ O('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), jg = /* @__PURE__ */ O('<th class="num svelte-1v3p82v"> </th>'), Fg = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Dg = /* @__PURE__ */ O('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Bg = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), qg = /* @__PURE__ */ O('<button type="button" class="pick svelte-1v3p82v"> </button>'), Hg = /* @__PURE__ */ O('<td class="num svelte-1v3p82v"> </td>'), Yg = /* @__PURE__ */ O('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Kg = /* @__PURE__ */ O('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Ug(e, t) {
  kt(t, !0);
  let r = ue(t, "rows", 19, () => []), a = ue(t, "rules", 19, () => []), s = ue(t, "root", 3, null), o = ue(t, "picked", 3, null), l = ue(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ D(() => t.screen.rule !== !1);
  function i(m) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === m.key)?.term;
    return _ ? xs(_) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ D(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : ic(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Qn(), f = tt(v);
  {
    var g = (m) => {
      var _ = Kg(), p = h(_), x = h(p), k = h(x);
      {
        var P = (B) => {
          var C = Ig();
          S(B, C);
        };
        $(k, (B) => {
          n(c) && B(P);
        });
      }
      var T = b(k), E = h(T), L = b(T, 3);
      {
        var A = (B) => {
          var C = jg(), I = h(C);
          H(() => j(I, t.screen.heading[1])), S(B, C);
        };
        $(L, (B) => {
          t.screen.heading[1] && B(A);
        });
      }
      var Y = b(p);
      gt(Y, 21, r, Xn, (B, C, I) => {
        const q = /* @__PURE__ */ D(() => n(u).get(n(C).key));
        var X = Yg();
        let Q;
        var be = h(X);
        {
          var ie = (we) => {
            const Ae = /* @__PURE__ */ D(() => l().has(n(C).key));
            var V = Dg(), Ce = h(V);
            let Ye;
            var ot = h(Ce);
            {
              var Ke = (ze) => {
                var Ue = Fg();
                S(ze, Ue);
              };
              $(ot, (ze) => {
                n(Ae) && ze(Ke);
              });
            }
            H(
              (ze) => {
                Ye = Fe(Ce, 1, "check svelte-1v3p82v", null, Ye, { on: n(Ae) }), he(Ce, "aria-checked", n(Ae)), he(Ce, "aria-label", `Tick ${ze ?? ""}`);
              },
              [() => i(n(C))]
            ), J("click", Ce, (ze) => {
              ze.stopPropagation(), t.oncheck(n(C), I, ze.shiftKey);
            }), S(we, V);
          };
          $(be, (we) => {
            n(c) && we(ie);
          });
        }
        var me = b(be), se = h(me), ye = h(se);
        {
          var pe = (we) => {
            var Ae = Bg(), V = h(Ae);
            H(() => {
              he(Ae, "aria-label", d[n(q)]), he(V, "d", n(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), S(we, Ae);
          };
          $(ye, (we) => {
            n(q) && we(pe);
          });
        }
        var ne = b(se, 2);
        {
          var Se = (we) => {
            var Ae = qg(), V = h(Ae);
            H(
              (Ce) => {
                he(Ae, "aria-pressed", o() === n(C).key), j(V, Ce);
              },
              [() => i(n(C))]
            ), S(we, Ae);
          }, G = (we) => {
            var Ae = on();
            H((V) => j(Ae, V), [() => i(n(C))]), S(we, Ae);
          };
          $(ne, (we) => {
            t.screen.sheet !== !1 ? we(Se) : we(G, -1);
          });
        }
        var ve = b(me), Pe = h(ve), ae = b(ve), _e = h(ae), Be = b(ae);
        {
          var Ge = (we) => {
            var Ae = Hg(), V = h(Ae);
            H(() => j(V, n(C).detail ?? "")), S(we, Ae);
          };
          $(Be, (we) => {
            t.screen.heading[1] && we(Ge);
          });
        }
        H(
          (we, Ae) => {
            Q = Fe(X, 1, "svelte-1v3p82v", null, Q, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), Fe(se, 1, `mark ${n(q) ?? "" ?? ""}`, "svelte-1v3p82v"), he(se, "title", d[n(q)] ?? ""), j(Pe, we), j(_e, Ae);
          },
          [() => vt(n(C).paths), () => Ln(n(C).bytes)]
        ), J("click", X, () => t.onpick(n(C))), S(B, X);
      }), H(() => j(E, t.screen.heading[0] ?? "")), S(m, _);
    };
    $(f, (m) => {
      r().length && m(g);
    });
  }
  S(e, v), St();
}
Ct(["click"]);
var Wg = /* @__PURE__ */ On('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Gg = /* @__PURE__ */ O('<button class="menu svelte-1q6vvua"> </button>'), Xg = /* @__PURE__ */ O('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Vg = /* @__PURE__ */ O('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ei(e, t) {
  kt(t, !0);
  let r = ue(t, "error", 3, !1), a = ue(t, "action", 3, null), s = ue(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  An(() => (i(), c));
  var u = Vg();
  let d;
  var v = h(u);
  {
    var f = (P) => {
      var T = Wg();
      S(P, T);
    };
    $(v, (P) => {
      r() && P(f);
    });
  }
  var g = b(v, 2), m = h(g), _ = b(g, 2);
  {
    var p = (P) => {
      var T = Gg(), E = h(T);
      H(() => j(E, a().label)), J("click", T, () => {
        a().run(), s()();
      }), S(P, T);
    };
    $(_, (P) => {
      a() && P(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (P) => {
      var T = Xg();
      J("click", T, () => s()()), S(P, T);
    };
    $(x, (P) => {
      r() && P(k);
    });
  }
  ln(u, (P) => un?.(P)), H(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), j(m, t.text);
  }), zt("pointerenter", u, c), zt("pointerleave", u, i), J("focusin", u, c), J("focusout", u, i), Br(1, u, () => ys, () => ({ duration: 180 })), Br(2, u, () => ys, () => ({ duration: 120 })), S(e, u), St();
}
Ct(["focusin", "focusout", "click"]);
var Zg = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Jg = /* @__PURE__ */ O('<button class="twisty svelte-pucy57"><!></button>'), Qg = /* @__PURE__ */ O('<span class="twisty svelte-pucy57"></span>'), $g = /* @__PURE__ */ O('<span class="name root svelte-pucy57"> </span>'), e1 = /* @__PURE__ */ O('<button class="name svelte-pucy57"> </button>'), t1 = /* @__PURE__ */ O('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), n1 = /* @__PURE__ */ O('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), r1 = /* @__PURE__ */ O('<div class="note svelte-pucy57"> </div>'), a1 = /* @__PURE__ */ O('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), s1 = /* @__PURE__ */ O('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), o1 = /* @__PURE__ */ O('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function l1(e, t) {
  kt(t, !0);
  let r = ue(t, "version", 3, 0), a = ue(t, "excludedDirs", 19, () => []), s = ue(t, "picked", 3, null), o = ue(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set()));
  async function d(x) {
    w(i, new Set(n(i)).add(x), !0);
    const k = await t.onload(x), P = new Map(n(l)), T = new Set(n(u));
    k ? (P.set(x, k), T.delete(x)) : T.add(x), w(l, P, !0), w(u, T, !0), w(i, new Set([...n(i)].filter((E) => E !== x)), !0);
  }
  function v(x) {
    if (n(c).has(x)) {
      w(c, new Set([...n(c)].filter((k) => k !== x)), !0);
      return;
    }
    w(c, new Set(n(c)).add(x), !0), n(l).has(x) || d(x);
  }
  let f = -1;
  Tt(() => {
    const x = r();
    if (x !== f) {
      f = x, n(c).has(t.root) || w(c, new Set(n(c)).add(t.root), !0);
      for (const k of n(c)) d(k);
    }
  });
  const g = /* @__PURE__ */ D(() => {
    const x = [], k = (L, A, Y, B, C, I) => {
      const q = n(l).get(L), X = n(c).has(L);
      if (x.push({
        key: L,
        name: A,
        depth: Y,
        paths: B,
        bytes: C,
        deeper: I,
        expanded: X,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: n(i).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Yo(a(), L)
      }), !(!X || !q))
        for (const Q of q.children)
          k(Q.path, Q.name, Y + 1, Q.paths, Q.bytes, Q.deeper);
    }, P = n(l).get(t.root), T = P ? P.children.reduce((L, A) => L + A.paths, 0) + P.here.paths : 0, E = P ? P.children.reduce((L, A) => L + A.bytes, 0) + P.here.bytes : 0;
    return k(t.root, t.root, 0, T, E, !0), x;
  }), m = 8;
  var _ = o1(), p = b(h(_), 2);
  gt(p, 17, () => n(g), (x) => x.key, (x, k) => {
    var P = s1(), T = tt(P);
    let E;
    var L = h(T);
    let A;
    var Y = b(L, 2);
    {
      var B = (ae) => {
        var _e = Jg(), Be = h(_e);
        {
          var Ge = (Ae) => {
            var V = on("…");
            S(Ae, V);
          }, we = (Ae) => {
            var V = Zg(), Ce = h(V);
            H(() => he(Ce, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), S(Ae, V);
          };
          $(Be, (Ae) => {
            n(k).loading ? Ae(Ge) : Ae(we, -1);
          });
        }
        H(() => {
          he(_e, "aria-expanded", n(k).expanded), he(_e, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), he(_e, "title", n(k).expanded ? "Close" : "Open");
        }), J("click", _e, () => v(n(k).key)), S(ae, _e);
      }, C = (ae) => {
        var _e = Qg();
        S(ae, _e);
      };
      $(Y, (ae) => {
        n(k).deeper ? ae(B) : ae(C, -1);
      });
    }
    var I = b(Y, 2);
    {
      var q = (ae) => {
        var _e = $g(), Be = h(_e);
        H(() => j(Be, n(k).key)), S(ae, _e);
      }, X = (ae) => {
        var _e = e1(), Be = h(_e);
        H(() => {
          he(_e, "title", `Show the kept files in ${n(k).key ?? ""}`), j(Be, n(k).name);
        }), J("click", _e, () => t.onpick(n(k))), S(ae, _e);
      };
      $(I, (ae) => {
        n(k).depth === 0 ? ae(q) : ae(X, -1);
      });
    }
    var Q = b(I, 2), be = h(Q), ie = b(Q, 2), me = h(ie), se = b(ie, 2), ye = h(se);
    {
      var pe = (ae) => {
        var _e = t1();
        H(() => {
          _e.disabled = o() || n(k).excluded, he(_e, "aria-label", `Exclude ${n(k).name ?? ""}`), he(_e, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), J("click", _e, () => t.onexclude(n(k))), S(ae, _e);
      };
      $(ye, (ae) => {
        n(k).depth > 0 && ae(pe);
      });
    }
    var ne = b(T, 2);
    {
      var Se = (ae) => {
        var _e = n1();
        let Be;
        H((Ge) => Be = At(_e, "", Be, Ge), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(ae, _e);
      }, G = (ae) => {
        var _e = r1();
        let Be;
        var Ge = h(_e);
        H(
          (we, Ae, V) => {
            Be = At(_e, "", Be, we), j(Ge, `${Ae ?? ""} files directly inside · ${V ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
            }),
            () => vt(n(k).here.paths),
            () => Ln(n(k).here.bytes)
          ]
        ), S(ae, _e);
      };
      $(ne, (ae) => {
        n(k).expanded && n(k).failed ? ae(Se) : n(k).expanded && n(k).here && n(k).here.paths > 0 && ae(G, 1);
      });
    }
    var ve = b(ne, 2);
    {
      var Pe = (ae) => {
        var _e = a1();
        let Be;
        H((Ge) => Be = At(_e, "", Be, Ge), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(ae, _e);
      };
      $(ve, (ae) => {
        n(k).truncated && ae(Pe);
      });
    }
    H(
      (ae, _e, Be) => {
        E = Fe(T, 1, "row svelte-pucy57", null, E, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), A = At(L, "", A, ae), j(be, _e), j(me, Be);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, m) * 11}px` }),
        () => vt(n(k).paths),
        () => Ln(n(k).bytes)
      ]
    ), S(x, P);
  }), S(e, _), St();
}
Ct(["click"]);
var i1 = /* @__PURE__ */ O('<button title="Back to its default">↺</button>'), c1 = /* @__PURE__ */ O('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), u1 = /* @__PURE__ */ O('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), d1 = /* @__PURE__ */ O('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), f1 = /* @__PURE__ */ O('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), h1 = /* @__PURE__ */ O('<li><code class="svelte-1hh0fwb"> </code> </li>'), v1 = /* @__PURE__ */ O(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), p1 = /* @__PURE__ */ O('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function g1(e, t) {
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
  let c = /* @__PURE__ */ Z(Et(Fd())), i = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Et(ac())), v = /* @__PURE__ */ Z(Et(window.innerWidth));
  const f = (q) => n(d) === "light" ? q.light : q.dark, g = (q) => q in Zr ? Zr : yr, m = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, _ = /* @__PURE__ */ D(() => JSON.stringify(n(c), null, 2));
  An(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        w(c, Bs(JSON.parse(q)), !0);
        return;
      } catch {
      }
    qo();
  });
  function p(q) {
    w(c, Bs({ ...n(c), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function x(q) {
    w(c, Bs(q), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(q) {
    p({ [q]: g(q)[q] });
  }
  function P() {
    w(d, sc(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var E = p1();
  let L;
  var A = h(E), Y = b(h(A), 4), B = h(Y), C = b(A, 2);
  {
    var I = (q) => {
      var X = v1();
      {
        const Ye = (Ke, ze = Ht, Ue = Ht, $e = Ht) => {
          var ge = i1();
          let Oe;
          H(() => {
            Oe = Fe(ge, 1, "undo svelte-1hh0fwb", null, Oe, { idle: !Ue() }), he(ge, "aria-label", `Reset ${ze() ?? ""}`);
          }), J("click", ge, function(...Ie) {
            $e()?.apply(this, Ie);
          }), S(Ke, ge);
        };
        var Q = b(h(X), 2);
        gt(Q, 17, () => a, Xn, (Ke, ze) => {
          var Ue = u1(), $e = h(Ue), ge = h($e), Oe = b($e, 2), Ie = h(Oe), rt = b(Oe, 2);
          gt(rt, 17, () => n(ze).rows, Xn, (Ze, qe) => {
            var lt = /* @__PURE__ */ D(() => ea(n(qe), 5));
            let Je = () => n(lt)[0], bt = () => n(lt)[1], xt = () => n(lt)[2], ut = () => n(lt)[3], Lt = () => n(lt)[4];
            const z = /* @__PURE__ */ D(() => n(c)[Je()] !== g(Je())[Je()]), U = /* @__PURE__ */ D(() => typeof ut() == "function" ? ut()(n(v)) : ut());
            var de = c1();
            let Le;
            var je = h(de), Xe = h(je), Ve = b(je, 2), F = b(Ve, 2), ce = b(F, 2);
            Ye(ce, bt, () => n(z), () => () => k(Je())), H(() => {
              Le = Fe(de, 1, "row svelte-1hh0fwb", null, Le, { moved: n(z) }), j(Xe, bt()), he(Ve, "min", xt()), he(Ve, "max", n(U)), he(Ve, "step", Lt()), he(Ve, "aria-label", bt()), Vr(Ve, n(c)[Je()]), he(F, "min", xt()), he(F, "max", n(U)), he(F, "step", Lt()), he(F, "aria-label", `${bt() ?? ""} value`), Vr(F, n(c)[Je()]);
            }), J("input", Ve, (W) => p({ [Je()]: Number(W.currentTarget.value) })), J("input", F, (W) => p({ [Je()]: Number(W.currentTarget.value) })), S(Ze, de);
          }), H(() => {
            j(ge, n(ze).title), j(Ie, n(ze).note);
          }), S(Ke, Ue);
        });
        var be = b(Q, 2), ie = h(be), me = b(be, 2), se = h(me), ye = b(me, 2);
        gt(ye, 17, () => jd, Xn, (Ke, ze) => {
          const Ue = /* @__PURE__ */ D(() => f(n(ze))), $e = /* @__PURE__ */ D(() => n(c)[n(Ue)]), ge = /* @__PURE__ */ D(() => n(ze).base[n(Ue)]);
          var Oe = f1(), Ie = h(Oe), rt = h(Ie), Ze = b(rt), qe = h(Ze), lt = b(Ie, 2), Je = h(lt), bt = b(lt, 2);
          gt(bt, 17, () => o, Xn, (z, U) => {
            var de = /* @__PURE__ */ D(() => ea(n(U), 3));
            let Le = () => n(de)[0], je = () => n(de)[1], Xe = () => n(de)[2];
            const Ve = /* @__PURE__ */ D(() => n($e)[Le()] !== n(ge)[Le()]);
            var F = d1();
            let ce;
            var W = h(F), le = h(W), ke = b(W, 2), xe = b(ke, 2), Me = b(xe, 2);
            Ye(Me, je, () => n(Ve), () => () => p({
              [n(Ue)]: { ...n($e), [Le()]: n(ge)[Le()] }
            })), H(() => {
              ce = Fe(F, 1, "row svelte-1hh0fwb", null, ce, { moved: n(Ve) }), j(le, je()), he(ke, "max", Xe()), he(ke, "step", Xe() === 1 ? 0.01 : 1), he(ke, "aria-label", `${n(d) ?? ""} ${s[n(ze).dark].title ?? ""} ${je() ?? ""}`), Vr(ke, n($e)[Le()]), he(xe, "max", Xe()), he(xe, "step", Xe() === 1 ? 0.01 : 1), he(xe, "aria-label", `${n(d) ?? ""} ${s[n(ze).dark].title ?? ""} ${je() ?? ""} value`), Vr(xe, n($e)[Le()]);
            }), J("input", ke, (Ne) => p({
              [n(Ue)]: {
                ...n($e),
                [Le()]: Number(Ne.currentTarget.value)
              }
            })), J("input", xe, (Ne) => p({
              [n(Ue)]: {
                ...n($e),
                [Le()]: Number(Ne.currentTarget.value)
              }
            })), S(z, F);
          });
          var xt = b(bt, 2);
          let ut;
          var Lt = h(xt);
          H(
            (z, U) => {
              j(rt, `${s[n(ze).dark].title ?? ""} `), j(qe, n(d)), j(Je, s[n(ze).dark].note), ut = At(xt, "", ut, z), j(Lt, U);
            },
            [
              () => ({ background: m(n($e)) }),
              () => m(n($e))
            ]
          ), S(Ke, Oe);
        });
        var pe = b(ye, 2), ne = b(h(pe), 4);
        let ot;
        var Se = h(ne), G = h(Se), ve = b(Se, 2);
        Ye(ve, () => "Blur at the edge", () => n(c).blurEdge !== Zr.blurEdge, () => () => k("blurEdge"));
        var Pe = b(pe, 2), ae = b(h(Pe), 4);
        gt(ae, 21, () => l, Xn, (Ke, ze) => {
          var Ue = /* @__PURE__ */ D(() => ea(n(ze), 2));
          let $e = () => n(Ue)[0], ge = () => n(Ue)[1];
          var Oe = h1(), Ie = h(Oe), rt = h(Ie), Ze = b(Ie);
          H(() => {
            j(rt, $e()), j(Ze, ` — ${ge() ?? ""}`);
          }), S(Ke, Oe);
        });
        var _e = b(Pe, 2), Be = b(h(_e), 4), Ge = h(Be), we = b(Ge, 2), Ae = b(we, 2), V = h(Ae), Ce = b(Be, 2);
        H(() => {
          j(ie, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(se, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), ot = Fe(ne, 1, "row toggle svelte-1hh0fwb", null, ot, { moved: n(c).blurEdge !== Zr.blurEdge }), md(G, n(c).blurEdge), j(V, n(u) ? "Copied" : "Copy"), Vr(Ce, n(_));
        }), J("click", me, P), J("change", G, (Ke) => p({ blurEdge: Ke.currentTarget.checked })), J("click", Ge, () => x(yr)), J("click", we, () => x(Zr)), J("click", Ae, T);
      }
      S(q, X);
    };
    $(C, (q) => {
      n(i) && q(I);
    });
  }
  H(() => {
    L = Fe(E, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(i) }), he(Y, "title", n(i) ? "Fold away" : "Open"), j(B, n(i) ? "–" : "+");
  }), Ki("innerWidth", (q) => w(v, q, !0)), J("click", Y, () => w(i, !n(i))), S(e, E), St();
}
Ct(["click", "input", "change"]);
function eo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var m1 = /* @__PURE__ */ O('<button><span class="n svelte-1n46o8q"> </span> </button>'), b1 = /* @__PURE__ */ O("<h2> </h2>"), _1 = /* @__PURE__ */ O('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), w1 = /* @__PURE__ */ O('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), y1 = /* @__PURE__ */ O('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), x1 = /* @__PURE__ */ O('<div class="tablehead svelte-1n46o8q"><!></div>'), k1 = /* @__PURE__ */ O('<div class="muted pad svelte-1n46o8q">Loading…</div>'), S1 = /* @__PURE__ */ O("<!> <!> <!>", 1), E1 = /* @__PURE__ */ O('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), M1 = /* @__PURE__ */ O('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), T1 = /* @__PURE__ */ O(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), A1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), R1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), P1 = /* @__PURE__ */ O('<div class="empty svelte-1n46o8q"><!></div>'), C1 = /* @__PURE__ */ O('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), L1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), O1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), z1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), N1 = /* @__PURE__ */ O('<div class="nothing svelte-1n46o8q"><!></div>'), I1 = /* @__PURE__ */ O('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function j1(e, t) {
  kt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ Z("grid"), s = /* @__PURE__ */ Z(0), o = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ Z(Et([])), c = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), u = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ Z(null), v = /* @__PURE__ */ Z(null), f = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z(!1), P = /* @__PURE__ */ Z(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ Z(null), E = /* @__PURE__ */ Z(null), L = /* @__PURE__ */ Z(0), A = /* @__PURE__ */ Z(null), Y = /* @__PURE__ */ Z(Et({})), B = /* @__PURE__ */ Z("newest");
  const C = /* @__PURE__ */ D(() => n(B) === "newest" || n(B) === "oldest");
  let I = /* @__PURE__ */ Z(Et(
    Ld()
    // "above" their days, "beside" them, or "off"
  )), q = /* @__PURE__ */ Z(Et(Yh())), X = /* @__PURE__ */ Z(Et(
    fv()
    // how large the photographs are drawn, remembered too
  )), Q = /* @__PURE__ */ Z(null), be = /* @__PURE__ */ Z(null), ie = /* @__PURE__ */ Z(null), me = /* @__PURE__ */ Z(null), se = /* @__PURE__ */ Z(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ D(() => n(ie) ? n(me) : n(be)), pe = /* @__PURE__ */ D(() => n(ie) ? n(se) : n(P));
  let ne = /* @__PURE__ */ Z(null), Se = /* @__PURE__ */ Z(!1), G = /* @__PURE__ */ Z(Et([])), ve = /* @__PURE__ */ Z(null), Pe = null;
  const ae = /* @__PURE__ */ D(() => yl[n(s)]), _e = /* @__PURE__ */ D(() => n(ae).table !== !1), Be = /* @__PURE__ */ D(() => n(_e) || n(ae).tree === !0), Ge = /* @__PURE__ */ D(() => n(ae).sheet !== !1 && (n(i) !== null || !n(Be))), we = /* @__PURE__ */ D(() => ({
    sort: n(B),
    ...Object.fromEntries(Object.entries(n(Y)).filter(([, M]) => M.length > 0))
  })), Ae = /* @__PURE__ */ D(() => ({ ...n(we), ...El(n(q)) })), V = /* @__PURE__ */ D(() => n(Y).kind?.length ? { kind: n(Y).kind } : {}), Ce = /* @__PURE__ */ D(() => ({ sort: "oldest", day: n(ie)?.day, ...n(V) })), Ye = /* @__PURE__ */ D(() => ({ ...n(Ce), ...El(n(q)) })), ot = /* @__PURE__ */ D(() => n(q).on ? n(q).look : "plain"), Ke = /* @__PURE__ */ D(() => n(G).map((M) => M.key)), ze = /* @__PURE__ */ D(() => Fp(n(G))), Ue = /* @__PURE__ */ D(() => pc(n(q)));
  Tt(() => {
    n(Ue), en(() => {
      w(G, [], !0), n(
        E
        // it would bring back stacks that are gone
      )?.undo && w(E, null);
    });
  }), Tt(() => {
    n(Ae), en(() => {
      w(ve, null);
    });
  });
  const $e = (M) => n(a) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(s)}:${JSON.stringify(n(i))}`, ge = /* @__PURE__ */ D(() => $e(n(we))), Oe = /* @__PURE__ */ D(() => $e(n(Ae))), Ie = /* @__PURE__ */ D(() => n(ae).rule === !1 || n(u).size === 0 ? [] : n(l).filter((M) => n(u).has(M.key)).map((M) => n(ae).toRule(M, n(o))).filter((M) => M && ic(n(v)?.rules ?? [], M) !== "exclude")), rt = /* @__PURE__ */ D(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ze = kd();
  function qe(M, ee = null) {
    const { text: Te, again: Qe } = Dv(M), yt = new Set(n(T)?.retries);
    ee && Qe && yt.add(ee), w(T, { text: Te, retries: yt }, !0);
  }
  function lt() {
    const { retries: M } = n(T);
    w(T, null);
    for (const ee of M) ee();
  }
  async function Je(M, ee = null) {
    try {
      return n(T)?.retries.size || w(T, null), await M();
    } catch (Te) {
      return qe(Te, ee), null;
    }
  }
  function bt(M, { undo: ee = null } = {}) {
    w(E, { text: M, undo: ee }, !0);
  }
  const xt = () => n(ye)?.refresh();
  async function ut(M) {
    const ee = await M;
    return n(T)?.retries.has(xt) && w(T, null), ee;
  }
  function Lt({ error: M, ...ee }) {
    return M && qe(M, xt), ee;
  }
  const z = Sd(
    () => {
      w(p, !0), Je(async () => {
        const M = n(i), ee = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Te, value: Qe } = await Ze(() => qt.counts(M, ee));
        Te || (w(v, Qe, !0), w(f, M, !0));
      }).finally(() => {
        w(p, !1);
      });
    },
    220
  );
  async function U() {
    w(g, "loading");
    const M = await Je(() => qt.files());
    w(g, M, !0), w(_, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function de(M = !1) {
    if (n(a) !== "triage" || !n(_e)) {
      w(l, [], !0);
      return;
    }
    w(k, !0);
    const ee = n(ae).name === "source_folder" && n(o) ? { root: n(o) } : {};
    M && (ee.live = "1");
    const Te = await Je(() => qt.screen(n(ae).name, ee));
    w(l, Te?.rows ?? [], !0), w(k, !1);
  }
  let Le = !1;
  Tt(() => {
    n(s), n(a), en(() => {
      w(c, null), w(i, null), w(o, null), ce(), n(a) === "triage" && (de(), z.now(), Le || (Le = !0, U()));
    });
  }), Tt(() => {
    n(o), en(() => {
      n(a) === "triage" && (ce(), de());
    });
  });
  async function je() {
    await Je(
      async () => {
        w(A, await qt.facets(), !0);
      },
      je
    );
  }
  An(je), Tt(() => {
    if (!n(A)) return;
    const M = n(A).stacking?.levels ?? [];
    en(() => {
      const ee = Kh(n(q), M);
      ee !== n(q) && w(q, Sl(ee), !0);
    });
  });
  function Xe(M, ee) {
    w(Y, { ...n(Y), [M]: ee }, !0);
  }
  function Ve(M) {
    if (n(ae).sheet !== !1) {
      if (n(ae).drill && !n(o)) {
        w(c, M.key, !0), w(
          i,
          {
            ...n(ae).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(o, M.key, !0), z();
        return;
      }
      w(c, M.key, !0), w(
        i,
        {
          ...n(ae).toRule(M, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), z();
    }
  }
  function F(M, ee, Te) {
    const Qe = new Set(n(u)), yt = !Qe.has(M.key), vn = Te && n(d) !== null ? n(l).findIndex((Ot) => Ot.key === n(d)) : -1, [xn, Kt] = vn < 0 ? [ee, ee] : vn < ee ? [vn, ee] : [ee, vn];
    for (let Ot = xn; Ot <= Kt; Ot++)
      yt ? Qe.add(n(l)[Ot].key) : Qe.delete(n(l)[Ot].key);
    w(u, Qe, !0), w(d, M.key, !0);
  }
  function ce() {
    w(u, /* @__PURE__ */ new Set(), !0), w(d, null);
  }
  function W(M) {
    w(i, M, !0), w(
      c,
      null
      // it no longer corresponds to a row
    ), z();
  }
  function le(M = !1) {
    w(i, null), w(c, null), M && w(o, null), z.now();
  }
  async function ke() {
    w(
      _,
      !0
      // the distinct-content number now says so on its face
    ), zu(L), await de(), z.now();
  }
  async function xe() {
    if (!n(i)) return;
    w(x, !0);
    const M = n(i).at === "end" ? void 0 : 0, ee = await Je(() => qt.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      },
      M
    ));
    w(x, !1), ee && (w(i, null), w(c, null), await ke());
  }
  async function Me() {
    const M = n(Ie);
    if (!M.length) {
      ce();
      return;
    }
    w(x, !0);
    for (const ee of M)
      if (!await Je(() => qt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      }))) break;
    w(x, !1), ce(), w(i, null), w(c, null), await ke();
  }
  async function Ne(M) {
    if (!M || Yo(n(rt), M)) return;
    w(x, !0);
    const ee = await Je(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(ae).id} ${n(ae).title}`
    }));
    w(x, !1), ee && await ke();
  }
  const et = (M) => Ne(lc(M.p ?? "")), it = (M) => Ne(M.key);
  async function We(M) {
    w(x, !0), await Je(() => qt.deleteRule(M.id)), w(x, !1), await ke();
  }
  async function at(M, ee) {
    w(x, !0), await Je(() => qt.moveRule(M.id, ee)), w(x, !1), await ke();
  }
  async function He() {
    await Je(async () => {
      w(A, await qt.facets(), !0);
    });
  }
  async function ct(M, ee) {
    const Te = await Je(() => qt.override(M.s, ee));
    return Te ? (w(_, !0), z(), Te.decision) : M.o ?? null;
  }
  async function oe(M) {
    if (n(a) !== "grid") return qt.page(n(i), M);
    const ee = n(Oe), Te = M ? 1e3 : 200, Qe = await ut(qt.photos({ limit: Te, ...n(Ae), ...M || {} }));
    return n(G).length && ee === n(Oe) && w(G, Ip(n(G), Qe.photos.map(ga)), !0), Qe;
  }
  const _t = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Nt(M, ee, Te, Qe = !1) {
    if (n(a) === "grid") {
      if (n(Se) && !n(ie)) {
        if (Qe && n(ve) !== null) {
          const yt = n(be)?.itemsBetween(n(ve), Te) ?? [];
          w(G, Xs(n(G), yt.map(ga), !Gt(M)), !0);
        } else
          w(G, Fl(n(G), ga(M)), !0);
        w(ve, Te, !0);
        return;
      }
      Rt(M, ee, Te);
      return;
    }
    Je(() => qt.revealOrigin(M.id));
  }
  function Rt(M, ee, Te) {
    w(
      Q,
      {
        name: M.k ?? null,
        frames: _t(M),
        cover: M.id,
        origin: ee && Lg(ee),
        prints: ee ? Og(ee) : /* @__PURE__ */ new Map(),
        at: Te,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Gt = (M) => n(G).some((ee) => ee.key === Es(M));
  function hn(M, ee) {
    Pe = {
      from: n(G),
      adding: M === null || !Gt(M)
    }, ee !== null && w(ve, ee, !0);
  }
  function Dt(M) {
    w(G, Xs(Pe.from, M.map(ga), Pe.adding), !0);
  }
  function It() {
    Pe = null;
  }
  function Xt() {
    w(G, [], !0), w(ve, null);
  }
  function te() {
    const M = n(G);
    Xt(), !(M.length < 2) && bt("Selection cleared", {
      undo: () => {
        w(Se, !0), w(G, M, !0);
      }
    });
  }
  function Re(M, ee) {
    w(Se, !0), w(G, Fl(n(G), ga(M)), !0), w(ve, ee, !0);
  }
  async function De(M, ee = !1) {
    const Te = n(Oe), { from: Qe, items: yt } = await n(be)?.dayAround(M) ?? { from: M, items: [] };
    !yt.length || Te !== n(Oe) || (w(Se, !0), w(G, Xs(n(G), yt.map(ga), ee || !yt.every(Gt)), !0), w(ve, Qe, !0));
  }
  function dt(M, ee) {
    n(Se) ? De(ee) : M && Kr({ day: M }, ee);
  }
  const Bt = /* @__PURE__ */ D(() => n(Q) !== null && eo(n(Q).at, -1, n(pe).count, n(pe).exhausted) !== null), Vt = /* @__PURE__ */ D(() => n(Q) !== null && eo(n(Q).at, 1, n(pe).count, n(pe).exhausted) !== null), Yn = 120;
  let nr = !1, Hr = 0;
  async function Mt(M, ee = !1) {
    const Te = performance.now();
    if (!n(Q) || nr || ee && Te - Hr < Yn) return;
    const Qe = eo(n(Q).at, M, n(pe).count, n(pe).exhausted);
    if (Qe !== null) {
      Hr = Te, nr = !0;
      try {
        const yt = await n(ye)?.walkTo(Qe);
        if (!yt || !n(Q)) return;
        Rt(yt.item, yt.tile, Qe), n(Q).still = !0;
      } finally {
        nr = !1;
      }
    }
  }
  Tt(() => {
    const M = n(Q)?.at;
    if (M === void 0) return;
    const ee = setTimeout(
      () => {
        for (const Te of [M + 1, M - 1]) {
          const Qe = Te >= 0 && Te < n(pe).count ? n(ye)?.tileAt(Te)?.item : null;
          Qe && (new Image().src = `/d/${Qe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function rr() {
    const M = n(Q)?.at ?? null;
    w(Q, null), await Dr(), M !== null && n(ye)?.focusTile(M);
  }
  function Pt(M) {
    Je(() => qt.revealPhoto(M.id));
  }
  let jt = /* @__PURE__ */ Z(!1);
  async function Rn(M) {
    if (n(jt)) return !1;
    w(jt, !0);
    try {
      return await Je(async () => (await qt.fixStack(M), !0)) ? (n(
        ie
        // hidden, so it waits until it is shown
      ) && n(be)?.refresh(), await n(ye)?.refresh(), !0) : !1;
    } finally {
      w(jt, !1);
    }
  }
  async function Tr(M, ee) {
    const { frames: Te, cover: Qe, taken: yt } = n(Q), vn = M === "cover" ? Kv(Te, ee) : M === "remove" ? Uv(ee) : Wv(Te, yt);
    if (!await Rn(vn) || (bt(M === "reset" && Te.length === 1 ? "Put back in its stack" : Yr[M]), !n(Q))) return;
    const xn = M === "remove" ? Te.filter((sr) => sr.id !== ee.id) : Te, Kt = M === "cover" ? ee : xn.find((sr) => sr.id === Qe) ?? xn[0], Ot = await n(ye)?.indexOf(Kt.id) ?? -1;
    if (!n(Q)) return;
    if (Ot < 0) {
      w(Q, null);
      return;
    }
    const { item: kn, tile: Lr } = n(ye).tileAt(Ot);
    Rt(kn, Lr, Ot), n(Q).still = !0, n(Q).taken = M === "remove" ? [...yt, ee.s] : M === "reset" ? [] : yt;
  }
  const Yr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function ca() {
    const [M] = n(G)[0].ids, { photos: ee } = n(ze);
    if (!await Rn(Yv(n(G)))) return;
    Xt(), bt(`Stacked ${vt(ee)} photos`);
    const Te = await n(be)?.indexOf(M) ?? -1;
    Te >= 0 && n(be).flash(Te);
  }
  function Ar(M, ee, Te, Qe, yt) {
    w(ne, { item: M, tile: ee, at: Te, x: Qe, y: yt }, !0);
  }
  function gn() {
    const M = n(ne)?.at ?? null;
    w(ne, null), M !== null && n(ye)?.focusTile(M);
  }
  function Kn({ item: M, tile: ee, at: Te }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Rt(M, ee, Te)
      },
      ...n(ie) ? [] : [
        {
          label: "Same day",
          run: () => Kr({ photo: M.id }, Te)
        }
      ],
      { label: "Show in folder", run: () => Pt(M) },
      ...n(ie) ? [] : [
        {
          label: Gt(M) ? "Deselect" : "Select",
          run: () => Re(M, Te)
        }
      ],
      ...n(Se) && !n(ie) && n(C) && n(I) !== "off" ? [{ label: "Select whole day", run: () => De(Te, !0) }] : []
    ];
  }
  const Rr = (M) => qt.day({ photo: M, ...n(V) }).catch(() => null), ua = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function da(M, ee) {
    const Te = await Je(() => qt.day({ ...M, ...n(V) }), ee);
    return Te && !Te.day && bt("That photo has no date, so it is not in any day"), Te?.day ? Te : null;
  }
  let Pr = null;
  async function Kr(M, ee) {
    const Te = await da(M, () => Kr(M, ee));
    if (!Te || n(ie)) return;
    const Qe = M.photo ?? null;
    w(Q, null), Pr = ee, n(
      be
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Qe, entered: !0 }, "", ua(Te.day)), w(ie, { ...Te, photo: Qe }, !0);
  }
  async function Ca(M) {
    const ee = await da({ day: M }, () => Ca(M));
    !ee || !n(ie) || (history.replaceState({ ...history.state, photo: null }, "", ua(ee.day)), w(ie, { ...ee, photo: null }, !0));
  }
  function La() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ua(null)), Oa();
  }
  async function Oa() {
    w(Q, null), w(ne, null), n(ie) && (w(ie, null), await Dr(), Pr !== null && n(be)?.flash(Pr), Pr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), ee = M ? await da({ day: M }, fa) : null;
    if (!ee) {
      Oa();
      return;
    }
    w(Q, null), w(ne, null), w(ie, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  An(fa), Tt(() => {
    const M = n(ie)?.photo, ee = n(me);
    !M || !ee || en(async () => {
      const Te = await ee.indexOf(M);
      Te < 0 || n(ie)?.photo !== M || (await ee.walkTo(Te), ee.flash(Te));
    });
  });
  const y = (M) => ut(qt.photos({ limit: 500, ...n(Ye), ...M || {} }));
  async function R() {
    const { photos: M } = n(ze);
    try {
      await navigator.clipboard.writeText(Bp(
        {
          stacking: n(q),
          sort: n(B),
          filters: n(Y)
        },
        n(G)
      )), bt(`Copied the ${M === 1 ? "id" : "ids"} of ${vt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function N(M) {
    M.key !== "Escape" || n(a) !== "grid" || n(Q) || n(ne) || document.querySelector(".popover") || (n(ie) ? La() : n(G).length ? te() : w(Se, !1));
  }
  Tt(() => {
    document.title = n(ie) ? `${Ir(n(ie).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var K = I1();
  zt("popstate", fn, fa), zt("keydown", fn, N, !0);
  var re = tt(K);
  {
    var fe = (M) => {
      {
        let ee = /* @__PURE__ */ D(() => n(C) ? n(I) : null), Te = /* @__PURE__ */ D(() => n(q).on && n(G).length > 1 ? ca : null);
        Iv(M, {
          get facets() {
            return n(A);
          },
          get filters() {
            return n(Y);
          },
          get sort() {
            return n(B);
          },
          get dates() {
            return n(ee);
          },
          get stacking() {
            return n(q);
          },
          get total() {
            return n(pe).total;
          },
          get tiles() {
            return n(pe).tiles;
          },
          get stacked() {
            return n(pe).stacked;
          },
          get loading() {
            return n(pe).loading;
          },
          get day() {
            return n(ie);
          },
          onday: Ca,
          onleaveday: La,
          get selecting() {
            return n(Se);
          },
          get selectedTally() {
            return n(ze);
          },
          onfilter: Xe,
          onsort: (Qe) => w(B, Qe, !0),
          ondates: (Qe) => w(I, Od(Qe), !0),
          onstack: (Qe) => w(q, Sl(Qe), !0),
          get size() {
            return n(X);
          },
          onzoom: (Qe) => w(X, hv(Qe), !0),
          onclear: () => w(Y, {}, !0),
          onselecting: (Qe) => {
            w(Se, Qe, !0), Qe || te();
          },
          oncopy: R,
          get onstackthese() {
            return n(Te);
          },
          get fixing() {
            return n(jt);
          },
          ondeselect: te,
          ontriage: () => w(a, "triage")
        });
      }
    };
    $(re, (M) => {
      n(a) === "grid" && M(fe);
    });
  }
  var Ee = b(re, 2);
  {
    var nt = (M) => {
      g1(M, {});
    };
    $(Ee, (M) => {
      r && M(nt);
    });
  }
  var st = b(Ee, 2);
  let wt;
  var Jt = h(st);
  {
    var ar = (M) => {
      var ee = E1(), Te = h(ee), Qe = b(Te, 4);
      gt(Qe, 21, () => yl, Xn, (Qt, an, or) => {
        var Ft = m1();
        let Sn;
        var Un = h(Ft), gr = h(Un), sn = b(Un, 1, !0);
        H(() => {
          Sn = Fe(Ft, 1, "nav svelte-1n46o8q", null, Sn, { on: or === n(s) }), he(Ft, "aria-current", or === n(s) ? "page" : void 0), j(gr, n(an).id), j(sn, n(an).title);
        }), J("click", Ft, () => w(s, or, !0)), S(Qt, Ft);
      });
      var yt = b(Qe, 2);
      {
        var vn = (Qt) => {
          var an = b1(), or = h(an);
          H(() => j(or, n(ae).picker)), S(Qt, an);
        };
        $(yt, (Qt) => {
          n(ae).picker && Qt(vn);
        });
      }
      var xn = b(yt, 2);
      {
        var Kt = (Qt) => {
          var an = S1(), or = tt(an);
          {
            var Ft = (sn) => {
              var mn = x1(), bn = h(mn);
              {
                var Wn = (ir) => {
                  var cr = _1(), _n = tt(cr), ur = /* @__PURE__ */ D(() => le.bind(null, !0)), za = b(_n, 2), Na = h(za);
                  H(() => j(Na, `in ${n(o) ?? ""}`)), J("click", _n, function(...Ia) {
                    n(ur)?.apply(this, Ia);
                  }), S(ir, cr);
                }, lr = (ir) => {
                  var cr = y1(), _n = tt(cr), ur = h(_n), za = b(_n, 2);
                  {
                    var Na = (Ia) => {
                      var Ec = w1();
                      S(Ia, Ec);
                    };
                    $(za, (Ia) => {
                      n(l)[0]?.scope === "whole inventory" && Ia(Na);
                    });
                  }
                  H(() => j(ur, n(ae).relive)), J("click", _n, () => de(!0)), S(ir, cr);
                };
                $(bn, (ir) => {
                  n(ae).drill && n(o) ? ir(Wn) : ir(lr, -1);
                });
              }
              S(sn, mn);
            };
            $(or, (sn) => {
              (n(ae).drill && n(o) || n(ae).relive) && sn(Ft);
            });
          }
          var Sn = b(or, 2);
          {
            var Un = (sn) => {
              var mn = k1();
              S(sn, mn);
            };
            $(Sn, (sn) => {
              n(k) && sn(Un);
            });
          }
          var gr = b(Sn, 2);
          {
            let sn = /* @__PURE__ */ D(() => n(v)?.rules ?? []);
            Ug(gr, {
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
                return n(sn);
              },
              get picked() {
                return n(c);
              },
              onpick: Ve,
              oncheck: F
            });
          }
          S(Qt, an);
        };
        $(xn, (Qt) => {
          n(_e) && Qt(Kt);
        });
      }
      var Ot = b(xn, 2);
      {
        var kn = (Qt) => {
          l1(Qt, {
            get root() {
              return Aa;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(rt);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (an) => Je(() => qt.tree(an)),
            onpick: Ve,
            onexclude: it
          });
        };
        $(Ot, (Qt) => {
          n(ae).tree && Qt(kn);
        });
      }
      var Lr = b(Ot, 2);
      {
        let Qt = /* @__PURE__ */ D(() => n(v)?.rules ?? []), an = /* @__PURE__ */ D(() => n(v)?.unmatched ?? null);
        Np(Lr, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(an);
          },
          get busy() {
            return n(x);
          },
          ondelete: We,
          onmove: at
        });
      }
      var sr = b(Lr, 2);
      Mp(sr, { oncomplete: He }), J("click", Te, () => w(a, "grid")), S(M, ee);
    };
    $(Jt, (M) => {
      n(a) === "triage" && M(ar);
    });
  }
  var ha = b(Jt, 2), rn = h(ha);
  {
    var ft = (M) => {
      var ee = C1(), Te = tt(ee), Qe = h(Te), yt = b(Te, 2), vn = h(yt), xn = b(yt, 2);
      Ph(xn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(_);
        },
        get busy() {
          return n(p);
        },
        onfiles: U
      });
      var Kt = b(xn, 2);
      {
        var Ot = (Ft) => {
          pp(Ft, {});
        };
        $(Kt, (Ft) => {
          n(ae).name === "dimensions" && Ft(Ot);
        });
      }
      var kn = b(Kt, 2);
      {
        var Lr = (Ft) => {
          var Sn = M1(), Un = h(Sn), gr = h(Un), sn = b(Un, 2), mn = h(sn);
          {
            var bn = (_n) => {
              var ur = on("Already excluded.");
              S(_n, ur);
            }, Wn = (_n) => {
              var ur = on();
              H(
                (za, Na) => j(ur, `Saves ${za ?? ""} exclude ${n(Ie).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Na ?? ""}`),
                [
                  () => vt(n(Ie).length),
                  () => n(Ie).length < n(u).size ? ` ${vt(n(u).size - n(Ie).length)} already excluded.` : ""
                ]
              ), S(_n, ur);
            };
            $(mn, (_n) => {
              n(Ie).length ? _n(Wn, -1) : _n(bn);
            });
          }
          var lr = b(sn, 2), ir = h(lr), cr = b(lr, 2);
          H(
            (_n, ur) => {
              j(gr, `${_n ?? ""} ticked`), lr.disabled = n(x) || !n(Ie).length, j(ir, ur), cr.disabled = n(x);
            },
            [
              () => vt(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${vt(n(Ie).length)}`
            ]
          ), J("click", lr, Me), J("click", cr, ce), S(Ft, Sn);
        };
        $(kn, (Ft) => {
          n(u).size && Ft(Lr);
        });
      }
      var sr = b(kn, 2);
      {
        let Ft = /* @__PURE__ */ D(() => n(f) === n(i) ? n(v) : null);
        Pp(sr, {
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
            return n(Ft);
          },
          get busy() {
            return n(p);
          },
          onedit: W,
          onconfirm: xe,
          onclear: le
        });
      }
      var Qt = b(sr, 2);
      {
        var an = (Ft) => {
          var Sn = T1(), Un = h(Sn), gr = h(Un);
          {
            var sn = (bn) => {
              var Wn = on("No kept files match.");
              S(bn, Wn);
            }, mn = (bn) => {
              var Wn = on();
              H((lr) => j(Wn, `${lr ?? ""} files${n(P).loading ? " · loading…" : ""}`), [() => vt(n(P).total ?? n(P).count)]), S(bn, Wn);
            };
            $(gr, (bn) => {
              n(P).exhausted && !n(P).count ? bn(sn) : bn(mn, -1);
            });
          }
          S(Ft, Sn);
        }, or = (Ft) => {
          var Sn = P1(), Un = h(Sn);
          {
            var gr = (mn) => {
              var bn = A1();
              S(mn, bn);
            }, sn = (mn) => {
              var bn = R1(), Wn = tt(bn), lr = h(Wn), ir = b(Wn, 2), cr = h(ir);
              H(() => {
                j(lr, `${n(ae).prompt ?? ""} on the left`), j(cr, `Its files appear here${n(ae).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), S(mn, bn);
            };
            $(Un, (mn) => {
              n(ae).sheet === !1 ? mn(gr) : mn(sn, -1);
            });
          }
          S(Ft, Sn);
        };
        $(Qt, (Ft) => {
          n(Ge) ? Ft(an) : Ft(or, -1);
        });
      }
      H(() => {
        j(Qe, n(ae).title), j(vn, n(ae).blurb);
      }), S(M, ee);
    };
    $(rn, (M) => {
      n(a) === "triage" && M(ft);
    });
  }
  var Zt = b(rn, 2);
  {
    var Ur = (M) => {
      var ee = Qn(), Te = tt(ee);
      fo(Te, () => n(a), (Qe) => {
        {
          let yt = /* @__PURE__ */ D(() => n(a) === "grid" ? n(Ue) : ""), vn = /* @__PURE__ */ D(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), xn = /* @__PURE__ */ D(() => n(a) === "triage"), Kt = /* @__PURE__ */ D(() => n(a) === "grid" && n(Se)), Ot = /* @__PURE__ */ D(() => n(a) === "grid" ? n(ot) : "plain"), kn = /* @__PURE__ */ D(() => n(a) === "grid" ? n(X) : void 0), Lr = /* @__PURE__ */ D(() => !n(ie)), sr = /* @__PURE__ */ D(() => n(a) === "grid" && n(C) ? n(B) : null), Qt = /* @__PURE__ */ D(() => n(a) === "grid" ? Ar : null);
          yn(
            $l(Qe, {
              get key() {
                return n(ge);
              },
              get grouped() {
                return n(yt);
              },
              fetchPage: oe,
              get total() {
                return n(vn);
              },
              get triage() {
                return n(xn);
              },
              get excludedDirs() {
                return n(rt);
              },
              get selecting() {
                return n(Kt);
              },
              get selectedKeys() {
                return n(Ke);
              },
              get look() {
                return n(Ot);
              },
              get tall() {
                return n(kn);
              },
              get active() {
                return n(Lr);
              },
              get dated() {
                return n(sr);
              },
              get dates() {
                return n(I);
              },
              onDay: dt,
              get onMenu() {
                return n(Qt);
              },
              onActivate: Nt,
              onOverride: ct,
              onExcludeFolder: et,
              onSweepStart: hn,
              onSweepMove: Dt,
              onSweepEnd: It,
              onState: (an) => w(P, { ...n(P), ...Lt(an) }, !0)
            }),
            (an) => w(be, an, !0),
            () => n(be)
          );
        }
      }), S(M, ee);
    };
    $(Zt, (M) => {
      (n(Ge) || n(a) === "grid") && M(Ur);
    });
  }
  var Cr = b(Zt, 2);
  {
    var mc = (M) => {
      var ee = N1(), Te = h(ee);
      {
        var Qe = (Kt) => {
          var Ot = L1(), kn = b(tt(Ot), 2);
          J("click", kn, La), S(Kt, Ot);
        }, yt = (Kt) => {
          var Ot = O1(), kn = b(tt(Ot), 2);
          J("click", kn, () => w(Y, {}, !0)), S(Kt, Ot);
        }, vn = /* @__PURE__ */ D(() => Object.values(n(Y)).some((Kt) => Kt.length)), xn = (Kt) => {
          var Ot = z1(), kn = b(tt(Ot), 2);
          J("click", kn, () => location.assign("/add")), S(Kt, Ot);
        };
        $(Te, (Kt) => {
          n(ie) ? Kt(Qe) : n(vn) ? Kt(yt, 1) : Kt(xn, -1);
        });
      }
      S(M, ee);
    };
    $(Cr, (M) => {
      n(a) === "grid" && n(pe).total === 0 && !n(pe).loading && M(mc);
    });
  }
  var bc = b(Cr, 2);
  {
    var _c = (M) => {
      {
        let ee = /* @__PURE__ */ D(() => JSON.stringify(n(Ce)));
        yn(
          $l(M, {
            get key() {
              return n(ee);
            },
            get grouped() {
              return n(Ue);
            },
            fetchPage: y,
            get look() {
              return n(ot);
            },
            get tall() {
              return n(X);
            },
            onMenu: Ar,
            onActivate: Nt,
            onState: (Te) => w(se, { ...n(se), ...Lt(Te) }, !0)
          }),
          (Te) => w(me, Te, !0),
          () => n(me)
        );
      }
    };
    $(bc, (M) => {
      n(ie) && M(_c);
    });
  }
  var Go = b(st, 2);
  {
    var wc = (M) => {
      {
        let ee = /* @__PURE__ */ D(() => n(ie) ? null : (Te) => Kr({ photo: Te }, n(Q).at));
        up(M, {
          get frames() {
            return n(Q).frames;
          },
          get cover() {
            return n(Q).cover;
          },
          get origin() {
            return n(Q).origin;
          },
          get prints() {
            return n(Q).prints;
          },
          get name() {
            return n(Q).name;
          },
          get still() {
            return n(Q).still;
          },
          get fixing() {
            return n(jt);
          },
          onfix: Tr,
          caption: Rr,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Bt);
          },
          get forward() {
            return n(Vt);
          },
          onstep: Mt,
          onreveal: Pt,
          onclose: rr
        });
      }
    };
    $(Go, (M) => {
      n(Q) && M(wc);
    });
  }
  var Xo = b(Go, 2);
  {
    var yc = (M) => {
      {
        let ee = /* @__PURE__ */ D(() => Kn(n(ne)));
        Zi(M, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(ee);
          },
          onclose: gn
        });
      }
    };
    $(Xo, (M) => {
      n(ne) && M(yc);
    });
  }
  var Vo = b(Xo, 2);
  let Zo;
  var Jo = h(Vo);
  {
    var xc = (M) => {
      {
        let ee = /* @__PURE__ */ D(() => n(T)?.text), Te = /* @__PURE__ */ D(() => n(T)?.retries.size ? { label: "Try again", run: lt } : null);
        ei(M, {
          error: !0,
          get text() {
            return n(ee);
          },
          get action() {
            return n(Te);
          },
          onclose: () => w(T, null)
        });
      }
    };
    $(Jo, (M) => {
      n(T) && M(xc);
    });
  }
  var kc = b(Jo, 2);
  {
    var Sc = (M) => {
      var ee = Qn(), Te = tt(ee);
      fo(Te, () => n(E), (Qe) => {
        {
          let yt = /* @__PURE__ */ D(() => n(E)?.text), vn = /* @__PURE__ */ D(() => n(E)?.undo ? { label: "Undo", run: n(E).undo } : null);
          ei(Qe, {
            get text() {
              return n(yt);
            },
            get action() {
              return n(vn);
            },
            onclose: () => w(E, null)
          });
        }
      }), S(M, ee);
    };
    $(kc, (M) => {
      n(E) && M(Sc);
    });
  }
  H(() => {
    wt = Fe(st, 1, "shell", null, wt, { bare: n(a) === "grid" }), Zo = Fe(Vo, 1, "status", null, Zo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Q) || n(Se) && !n(ie))
    });
  }), S(e, K), St();
}
Ct(["click"]);
Tf();
qo();
$u(location.pathname === "/add" ? Eh : j1, { target: document.getElementById("app") });
