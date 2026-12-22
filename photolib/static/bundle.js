var ts = Array.isArray, Fo = Array.prototype.indexOf, na = Array.prototype.includes, _a = Array.from, Do = Object.defineProperty, pr = Object.getOwnPropertyDescriptor, qo = Object.getOwnPropertyDescriptors, Bo = Object.prototype, Ho = Array.prototype, hl = Object.getPrototypeOf, Cs = Object.isExtensible;
function Wo(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Yo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function pl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Ko(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function gr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const kt = 2, br = 4, ba = 8, gl = 1 << 24, Vt = 16, Jt = 32, An = 64, Fa = 128, Xt = 512, gt = 1024, _t = 2048, on = 4096, Nt = 8192, Bt = 16384, tr = 32768, Da = 1 << 25, Dn = 65536, ra = 1 << 17, Uo = 1 << 18, xr = 1 << 19, Go = 1 << 20, vn = 1 << 25, $n = 65536, aa = 1 << 21, _r = 1 << 22, Fn = 1 << 23, Xn = Symbol("$state"), Vo = Symbol("legacy props"), Xo = Symbol(""), _l = Symbol("attributes"), qa = Symbol("class"), Ba = Symbol("style"), Ha = Symbol("text"), Zr = Symbol("form reset"), Br = new class extends Error {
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
function $o(e, t, r) {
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
function ri() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ai(e) {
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
const ci = 1, ui = 2, bl = 4, di = 8, fi = 16, vi = 1, hi = 4, pi = 8, gi = 16, _i = 1, bi = 2, mi = 4, wi = 1, yi = 2, pt = Symbol("uninitialized"), ki = "http://www.w3.org/1999/xhtml";
function xi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Si() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ei() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ml(e) {
  return e === this.v;
}
function Ti(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function wl(e) {
  return !Ti(e, this.v);
}
let At = null;
function mr(e) {
  At = e;
}
function Xe(e, t = !1, r) {
  At = {
    p: At,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      De
    ),
    l: null
  };
}
function Je(e) {
  var t = (
    /** @type {ComponentContext} */
    At
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Fl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, At = t.p, e ?? /** @type {T} */
  {};
}
function yl() {
  return !0;
}
let Un = [];
function kl() {
  var e = Un;
  Un = [], Yo(e);
}
function an(e) {
  if (Un.length === 0 && !Ir) {
    var t = Un;
    queueMicrotask(() => {
      t === Un && kl();
    });
  }
  Un.push(e);
}
function Mi() {
  for (; Un.length > 0; )
    kl();
}
function xl(e) {
  var t = De;
  if (t === null)
    return He.f |= Fn, e;
  if ((t.f & tr) === 0 && (t.f & br) === 0)
    throw e;
  zn(e, t);
}
function zn(e, t) {
  if (!(t !== null && (t.f & Bt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Fa) !== 0) {
        if ((t.f & tr) === 0)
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
const Ai = -7169;
function ot(e, t) {
  e.f = e.f & Ai | t;
}
function ns(e) {
  (e.f & Xt) !== 0 || e.deps === null ? ot(e, gt) : ot(e, on);
}
function Sl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & kt) === 0 || (t.f & $n) === 0 || (t.f ^= $n, Sl(
        /** @type {Derived} */
        t.deps
      ));
}
function El(e, t, r) {
  (e.f & _t) !== 0 ? t.add(e) : (e.f & on) !== 0 && r.add(e), Sl(e.deps), ot(e, gt);
}
let Gr = !1;
function Pi(e) {
  var t = Gr;
  try {
    return Gr = !1, [e(), Gr];
  } finally {
    Gr = t;
  }
}
function Ri(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, an(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let js = !1;
function Oi() {
  js || (js = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Zr]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ci(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Wr(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function bn(e) {
  var t = He, r = De;
  Qt(null), _n(null);
  try {
    return e();
  } finally {
    Qt(t), _n(r);
  }
}
function ji(e, t, r, a = r) {
  e.addEventListener(t, () => bn(r));
  const s = (
    /** @type {any} */
    e[Zr]
  );
  s ? e[Zr] = () => {
    s(), a(!0);
  } : e[Zr] = () => a(!0), Oi();
}
function Ni(e) {
  let t = 0, r = er(0), a;
  return () => {
    os() && (n(r), ma(() => (t === 0 && (a = Ct(() => e(() => zr(r)))), t += 1, () => {
      an(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, zr(r));
      });
    })));
  };
}
var Li = Dn | xr;
function Ii(e, t, r, a) {
  new zi(e, t, r, a);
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
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #o;
  /** @type {Effect} */
  #a;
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
  #b = Ni(() => (this.#d = er(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#o = (l) => {
      var i = (
        /** @type {Effect} */
        De
      );
      i.b = this, i.f |= Fa, a(l);
    }, this.parent = /** @type {Effect} */
    De.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Yr(() => {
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    an(s), r && (this.#i = Gt(() => {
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
        Ei();
        return;
      }
      r = !0, a && ii(), this.#i !== null && Qn(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (i) {
        zn(i, this.#a && this.#a.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Gt(() => t(this.#e)), an(() => {
      var r = this.#s = document.createDocumentFragment(), a = Mn();
      r.append(a), this.#l = this.#h(() => Gt(() => this.#o(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Qn(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ze
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = Gt(() => {
        this.#o(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        cs(this.#l, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Gt(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ze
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
    El(t, this.#f, this.#g);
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
    var r = De, a = He, s = At;
    _n(this.#a), Qt(this.#a), mr(this.#a.ctx);
    try {
      return qn.ensure(), t();
    } catch (l) {
      return xl(l), null;
    } finally {
      _n(r), Qt(a), mr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Qn(this.#n, () => {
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
    this.#x(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, an(() => {
      this.#u = !1, this.#d && wr(this.#d, this.#p);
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
    ze?.is_fork ? (this.#l && ze.skip_effect(this.#l), this.#n && ze.skip_effect(this.#n), this.#i && ze.skip_effect(this.#i), ze.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Ft(this.#l), this.#l = null), this.#n && (Ft(this.#n), this.#n = null), this.#i && (Ft(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: l, invoke_onerror: i } = this.#m(s);
      i(), r && (this.#i = this.#h(() => {
        try {
          return Gt(() => {
            var c = (
              /** @type {Effect} */
              De
            );
            c.b = this, c.f |= Fa, r(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return zn(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    an(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        zn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => zn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Fi(e, t, r, a) {
  const s = Fr;
  var l = e.filter((p) => !p.settled), i = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(i);
    return;
  }
  var c = (
    /** @type {Effect} */
    De
  ), o = Di(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((p) => p.promise)) : null;
  function f(p) {
    if ((c.f & Bt) === 0) {
      o();
      try {
        a([...i, ...p]);
      } catch (w) {
        zn(w, c);
      }
      sa();
    }
  }
  var _ = Tl();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function h() {
    Promise.all(r.map((p) => /* @__PURE__ */ qi(p))).then(f).catch((p) => zn(p, c)).finally(_);
  }
  d ? d.then(() => {
    o(), h(), sa();
  }) : h();
}
function Di() {
  var e = (
    /** @type {Effect} */
    De
  ), t = He, r = At, a = (
    /** @type {Batch} */
    ze
  );
  return function(l = !0) {
    _n(e), Qt(t), mr(r), l && (e.f & Bt) === 0 && (a?.activate(), a?.apply());
  };
}
function sa(e = !0) {
  _n(null), Qt(null), mr(null), e && ze?.deactivate();
}
function Tl() {
  var e = (
    /** @type {Effect} */
    De
  ), t = e.b, r = (
    /** @type {Batch} */
    ze
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Fr(e) {
  var t = kt | _t;
  return De !== null && (De.f |= xr), {
    ctx: At,
    deps: null,
    effects: null,
    equals: ml,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      pt
    ),
    wv: 0,
    parent: De,
    ac: null
  };
}
const Or = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function qi(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    De
  );
  a === null && Zo();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = er(
    /** @type {V} */
    pt
  ), i = !He, c = /* @__PURE__ */ new Set();
  return nc(() => {
    var o = (
      /** @type {Effect} */
      De
    ), d = pl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (p) => {
        p !== Br && d.reject(p);
      }).finally(sa);
    } catch (p) {
      d.reject(p), sa();
    }
    var f = (
      /** @type {Batch} */
      ze
    );
    if (i) {
      if ((o.f & tr) !== 0)
        var _ = Tl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(o)?.reject(Or);
      else
        for (const p of c.values())
          p.reject(Or);
      c.add(d), f.async_deriveds.set(o, d);
    }
    const h = (p, w = void 0) => {
      _?.(), c.delete(d), w !== Or && (f.activate(), w ? (l.f |= Fn, wr(l, w)) : ((l.f & Fn) !== 0 && (l.f ^= Fn), wr(l, p)), f.deactivate());
    };
    d.promise.then(h, (p) => h(null, p || "unknown"));
  }), Wr(() => {
    for (const o of c)
      o.reject(Or);
  }), new Promise((o) => {
    function d(f) {
      function _() {
        f === s ? o(l) : d(s);
      }
      f.then(_, _);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(e) {
  const t = /* @__PURE__ */ Fr(e);
  return Wl(t), t;
}
// @__NO_SIDE_EFFECTS__
function rs(e) {
  const t = /* @__PURE__ */ Fr(e);
  return t.equals = wl, t;
}
function Bi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Ft(
        /** @type {Effect} */
        t[r]
      );
  }
}
function as(e) {
  var t, r = De, a = e.parent;
  if (!Pn && a !== null && e.v !== pt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Bt | Nt)) !== 0)
    return xi(), e.v;
  _n(a);
  try {
    e.f &= ~$n, Bi(e), t = Gl(e);
  } finally {
    _n(r);
  }
  return t;
}
function Ml(e) {
  var t = as(e);
  if (!e.equals(t) && (e.wv = Kl(), (!ze?.is_fork || e.deps === null) && (ze !== null ? (ze.capture(e, t, !0), Wa?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ot(e, gt);
    return;
  }
  Pn || (sn !== null ? (os() || ze?.is_fork) && sn.set(e, t) : ns(e));
}
function Hi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Br), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), Dr(t, 0), is(t));
}
function Al(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && yr(t);
}
let Ea = null, ir = null, ze = null, Wa = null, sn = null, Ya = null, Ir = !1, Ta = !1, vr = null, $r = null;
var Ns = 0;
let Wi = 1;
class qn {
  id = Wi++;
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
  #o = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #a = /* @__PURE__ */ new Set();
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
    ir === null ? Ea = ir = this : (ir.#t = this, this.#r = ir), ir = this;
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
        ot(s, _t), r(s);
      for (s of a.m)
        ot(s, on), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Ki());
    for (const o of this.#c)
      this.#u.delete(o), ot(o, _t), this.schedule(o);
    for (const o of this.#u)
      ot(o, on), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = vr = [], a = [], s = $r = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (d) {
        throw Ol(o), this.#b() || this.discard(), d;
      }
    if (ze = null, s.length > 0) {
      var l = qn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (vr = null, $r = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, d] of this.#f)
        Rl(o, d);
      s.length > 0 && /** @type {unknown} */
      ze.#_();
      return;
    }
    const i = this.#m();
    if (i) {
      this.#v(a), this.#v(r), i.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#o) o(this);
    this.#o.clear(), Wa = this, Ls(a), Ls(r), Wa = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ze
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const o = c;
        o.#s.push(...this.#s.filter((d) => !o.#s.includes(d)));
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
  #y(t, r, a) {
    t.f ^= gt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, i = (l & (Jt | An)) !== 0, c = i && (l & gt) !== 0, o = c || (l & Nt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        i ? s.f ^= gt : (l & br) !== 0 ? r.push(s) : Kr(s) && ((l & Vt) !== 0 && this.#u.add(s), yr(s));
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
  #k(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(a);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & kt) !== 0 && (a.f & (_t | on)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & kt) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var i = (
              /** @type {Effect} */
              c
            );
            l & (_r | Vt) && !this.async_deriveds.has(i) && (this.#u.delete(i), ot(i, _t), this.schedule(i));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), ze = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      El(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== pt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Fn) === 0 && (this.current.set(t, [r, a]), sn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ze = this;
  }
  deactivate() {
    ze = null, sn = null;
  }
  flush() {
    try {
      Ta = !0, ze = this, this.#_();
    } finally {
      Ns = 0, Ya = null, vr = null, $r = null, Ta = !1, ze = null, sn = null, Jn.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Or);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let _ = Ea; _ !== null; _ = _.#t) {
      var t = _.id < this.id, r = [];
      for (const [h, [p, w]] of this.current) {
        if (_.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            _.current.get(h)[0]
          );
          if (t && p !== a)
            _.current.set(h, [p, w]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const w = _.async_deriveds.get(h);
          w && p.promise.then(w.resolve).catch(w.reject);
        }
      var s = [..._.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        _.current.get(h)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var l = s.filter((h) => !this.current.has(h));
        if (l.length === 0)
          t && _.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#g)
              _.unskip_effect(h, (p) => {
                (p.f & (Vt | _r)) !== 0 ? _.schedule(p) : _.#v([p]);
              });
          _.activate();
          var i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var o of r)
            Pl(o, l, i, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([h, p]) => {
            const w = this.current.get(h);
            return w ? w[0] !== p[0] || w[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#p)
              (h.f & (Bt | Nt | ra)) === 0 && ss(h, d, c) && ((h.f & (_r | Vt)) !== 0 ? (ot(h, _t), _.schedule(h)) : _.#c.add(h));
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
  increment(t, r) {
    if (this.#l += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#l -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, an(() => {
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
    this.#o.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= pl()).promise;
  }
  static ensure() {
    if (ze === null) {
      const t = ze = new qn();
      !Ta && !Ir && an(() => {
        t.#e || t.flush();
      });
    }
    return ze;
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
    if (Ya = t, t.b?.is_pending && (t.f & (br | ba | gl)) !== 0 && (t.f & tr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (vr !== null && r === De && (He === null || (He.f & kt) === 0))
        return;
      if ((a & (An | Jt)) !== 0) {
        if ((a & gt) === 0)
          return;
        r.f ^= gt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Ea = r : t.#t = r, r === null ? ir = t : r.#r = t, this.linked = !1;
    }
  }
}
function Yi(e) {
  var t = Ir;
  Ir = !0;
  try {
    for (var r; ; ) {
      if (Mi(), ze === null)
        return (
          /** @type {T} */
          r
        );
      ze.flush();
    }
  } finally {
    Ir = t;
  }
}
function Ki() {
  try {
    ri();
  } catch (e) {
    zn(e, Ya);
  }
}
let wn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Bt | Nt)) === 0 && Kr(a) && (wn = /* @__PURE__ */ new Set(), yr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ql(a), wn?.size > 0)) {
        Jn.clear();
        for (const s of wn) {
          if ((s.f & (Bt | Nt)) !== 0) continue;
          const l = [s];
          let i = s.parent;
          for (; i !== null; )
            wn.has(i) && (wn.delete(i), l.push(i)), i = i.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const o = l[c];
            (o.f & (Bt | Nt)) === 0 && yr(o);
          }
        }
        wn.clear();
      }
    }
    wn = null;
  }
}
function Pl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & kt) !== 0 ? Pl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (_r | Vt)) !== 0 && (l & _t) === 0 && ss(s, t, a) && (ot(s, _t), ls(
        /** @type {Effect} */
        s
      ));
    }
}
function ss(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (na.call(t, s))
        return !0;
      if ((s.f & kt) !== 0 && ss(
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
function ls(e) {
  ze.schedule(e);
}
function Rl(e, t) {
  if (!((e.f & Jt) !== 0 && (e.f & gt) !== 0)) {
    (e.f & _t) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), ot(e, gt);
    for (var r = e.first; r !== null; )
      Rl(r, t), r = r.next;
  }
}
function Ol(e) {
  ot(e, gt);
  for (var t = e.first; t !== null; )
    Ol(t), t = t.next;
}
let la = /* @__PURE__ */ new Set();
const Jn = /* @__PURE__ */ new Map();
let Cl = !1;
function er(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ml,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = er(e);
  return Wl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ui(e, t = !1, r = !0) {
  const a = er(e);
  return t || (a.equals = wl), a;
}
function b(e, t, r = !1) {
  He !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (He.f & ra) !== 0) && yl() && (He.f & (kt | Vt | _r | ra)) !== 0 && (hn === null || !hn.has(e)) && oi();
  let a = r ? Ue(t) : t;
  return wr(e, a, $r);
}
function wr(e, t, r = null) {
  if (!e.equals(t)) {
    Jn.set(e, Pn ? t : e.v);
    var a = qn.ensure();
    if (a.capture(e, t), (e.f & kt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & _t) !== 0 && as(s), sn === null && ns(s);
    }
    e.wv = Kl(), jl(e, _t, r), De !== null && (De.f & gt) !== 0 && (De.f & (Jt | An)) === 0 && (Kt === null ? sc([e]) : Kt.push(e)), !a.is_fork && la.size > 0 && !Cl && Gi();
  }
  return t;
}
function Gi() {
  Cl = !1;
  for (const e of la) {
    (e.f & gt) !== 0 && ot(e, on);
    let t;
    try {
      t = Kr(e);
    } catch {
      t = !0;
    }
    t && yr(e);
  }
  la.clear();
}
function Vi(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function zr(e) {
  b(e, e.v + 1);
}
function jl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var i = a[l], c = i.f, o = (c & _t) === 0;
      if (o && ot(i, t), (c & ra) !== 0)
        la.add(
          /** @type {Effect} */
          i
        );
      else if ((c & kt) !== 0) {
        var d = (
          /** @type {Derived} */
          i
        );
        sn?.delete(d), (c & $n) === 0 && (c & Xt && (De === null || (De.f & aa) === 0) && (i.f |= $n), jl(d, on, r));
      } else if (o) {
        var f = (
          /** @type {Effect} */
          i
        );
        (c & Vt) !== 0 && wn !== null && wn.add(f), r !== null ? r.push(f) : ls(f);
      }
    }
}
function Ue(e) {
  if (typeof e != "object" || e === null || Xn in e)
    return e;
  const t = hl(e);
  if (t !== Bo && t !== Ho)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ts(e), s = /* @__PURE__ */ X(0), l = Zn, i = (c) => {
    if (Zn === l)
      return c();
    var o = He, d = Zn;
    Qt(null), Fs(l);
    var f = c();
    return Qt(o), Fs(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, o, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && si();
        var f = r.get(o);
        return f === void 0 ? i(() => {
          var _ = /* @__PURE__ */ X(d.value);
          return r.set(o, _), _;
        }) : b(f, d.value, !0), !0;
      },
      deleteProperty(c, o) {
        var d = r.get(o);
        if (d === void 0) {
          if (o in c) {
            const f = i(() => /* @__PURE__ */ X(pt));
            r.set(o, f), zr(s);
          }
        } else
          b(d, pt), zr(s);
        return !0;
      },
      get(c, o, d) {
        if (o === Xn)
          return e;
        var f = r.get(o), _ = o in c;
        if (f === void 0 && (!_ || pr(c, o)?.writable) && (f = i(() => {
          var p = Ue(_ ? c[o] : pt), w = /* @__PURE__ */ X(p);
          return w;
        }), r.set(o, f)), f !== void 0) {
          var h = n(f);
          return h === pt ? void 0 : h;
        }
        return Reflect.get(c, o, d);
      },
      getOwnPropertyDescriptor(c, o) {
        var d = Reflect.getOwnPropertyDescriptor(c, o);
        if (d && "value" in d) {
          var f = r.get(o);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = r.get(o), h = _?.v;
          if (_ !== void 0 && h !== pt)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return d;
      },
      has(c, o) {
        if (o === Xn)
          return !0;
        var d = r.get(o), f = d !== void 0 && d.v !== pt || Reflect.has(c, o);
        if (d !== void 0 || De !== null && (!f || pr(c, o)?.writable)) {
          d === void 0 && (d = i(() => {
            var h = f ? Ue(c[o]) : pt, p = /* @__PURE__ */ X(h);
            return p;
          }), r.set(o, d));
          var _ = n(d);
          if (_ === pt)
            return !1;
        }
        return f;
      },
      set(c, o, d, f) {
        var _ = r.get(o), h = o in c;
        if (a && o === "length")
          for (var p = d; p < /** @type {Source<number>} */
          _.v; p += 1) {
            var w = r.get(p + "");
            w !== void 0 ? b(w, pt) : p in c && (w = i(() => /* @__PURE__ */ X(pt)), r.set(p + "", w));
          }
        if (_ === void 0)
          (!h || pr(c, o)?.writable) && (_ = i(() => /* @__PURE__ */ X(void 0)), b(_, Ue(d)), r.set(o, _));
        else {
          h = _.v !== pt;
          var y = i(() => Ue(d));
          b(_, y);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, o);
        if (g?.set && g.set.call(f, d), !h) {
          if (a && typeof o == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), T = Number(o);
            Number.isInteger(T) && T >= m.v && b(m, T + 1);
          }
          zr(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var o = Reflect.ownKeys(c).filter((_) => {
          var h = r.get(_);
          return h === void 0 || h.v !== pt;
        });
        for (var [d, f] of r)
          f.v !== pt && !(d in c) && o.push(d);
        return o;
      },
      setPrototypeOf() {
        li();
      }
    }
  );
}
function Is(e) {
  try {
    if (e !== null && typeof e == "object" && Xn in e)
      return e[Xn];
  } catch {
  }
  return e;
}
function Xi(e, t) {
  return Object.is(Is(e), Is(t));
}
var jt, Nl, Ll, Il;
function Ji() {
  if (jt === void 0) {
    jt = window, Nl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ll = pr(t, "firstChild").get, Il = pr(t, "nextSibling").get, Cs(e) && (e[qa] = void 0, e[_l] = null, e[Ba] = void 0, e.__e = void 0), Cs(r) && (r[Ha] = void 0);
  }
}
function Mn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function oa(e) {
  return (
    /** @type {TemplateNode | null} */
    Ll.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Hr(e) {
  return (
    /** @type {TemplateNode | null} */
    Il.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ oa(e);
}
function Fe(e, t = !1) {
  {
    var r = /* @__PURE__ */ oa(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Hr(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Hr(a);
  return a;
}
function Qi(e) {
  e.textContent = "";
}
function zl() {
  return !1;
}
function Zi(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function $i(e) {
  De === null && (He === null && ni(), ti()), Pn && ei();
}
function ec(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function On(e, t) {
  var r = De;
  r !== null && (r.f & Nt) !== 0 && (e |= Nt);
  var a = {
    ctx: At,
    deps: null,
    nodes: null,
    f: e | _t | Xt,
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
  ze?.register_created_effect(a);
  var s = a;
  if ((e & br) !== 0)
    vr !== null ? vr.push(a) : qn.ensure().schedule(a);
  else if (t !== null) {
    try {
      yr(a);
    } catch (i) {
      throw Ft(a), i;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & xr) === 0 && (s = s.first, (e & Vt) !== 0 && (e & Dn) !== 0 && s !== null && (s.f |= Dn));
  }
  if (s !== null && (s.parent = r, r !== null && ec(s, r), He !== null && (He.f & kt) !== 0 && (e & An) === 0)) {
    var l = (
      /** @type {Derived} */
      He
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function os() {
  return He !== null && !ln;
}
function Wr(e) {
  const t = On(ba, null);
  return ot(t, gt), t.teardown = e, t;
}
function wt(e) {
  $i();
  var t = (
    /** @type {Effect} */
    De.f
  ), r = !He && (t & Jt) !== 0 && At !== null && !At.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      At
    );
    (a.e ??= []).push(e);
  } else
    return Fl(e);
}
function Fl(e) {
  return On(br | Go, e);
}
function tc(e) {
  qn.ensure();
  const t = On(An | xr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Qn(t, () => {
      Ft(t), a(void 0);
    }) : (Ft(t), a(void 0));
  });
}
function Sr(e) {
  return On(br, e);
}
function nc(e) {
  return On(_r | xr, e);
}
function ma(e, t = 0) {
  return On(ba | t, e);
}
function L(e, t = [], r = [], a = []) {
  Fi(a, t, r, (s) => {
    On(ba, () => {
      e(...s.map(n));
    });
  });
}
function Yr(e, t = 0) {
  var r = On(Vt | t, e);
  return r;
}
function Gt(e) {
  return On(Jt | xr, e);
}
function Dl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Pn, a = He;
    zs(!0), Qt(null);
    try {
      t.call(null);
    } finally {
      zs(r), Qt(a);
    }
  }
}
function is(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && bn(() => {
      s.abort(Br);
    });
    var a = r.next;
    (r.f & An) !== 0 ? r.parent = null : Ft(r, t), r = a;
  }
}
function rc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Jt) === 0 && Ft(t), t = r;
  }
}
function Ft(e, t = !0) {
  var r = !1;
  (t || (e.f & Uo) !== 0) && e.nodes !== null && e.nodes.end !== null && (ac(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Da, is(e, t && !r), Dr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  Dl(e), e.f ^= Da, e.f |= Bt;
  var s = e.parent;
  s !== null && s.first !== null && ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function ac(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Hr(e);
    e.remove(), e = r;
  }
}
function ql(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Qn(e, t, r = !0) {
  var a = [];
  Bl(e, a, !0);
  var s = () => {
    r && Ft(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var i = () => --l || s();
    for (var c of a)
      c.out(i);
  } else
    s();
}
function Bl(e, t, r) {
  if ((e.f & Nt) === 0) {
    e.f ^= Nt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & An) === 0) {
        var i = (s.f & Dn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Jt) !== 0 && (e.f & Vt) !== 0;
        Bl(s, t, i ? r : !1);
      }
      s = l;
    }
  }
}
function ia(e) {
  Hl(e, !0);
}
function Hl(e, t) {
  if ((e.f & Nt) !== 0) {
    e.f ^= Nt, (e.f & gt) === 0 && (ot(e, _t), qn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Dn) !== 0 || (r.f & Jt) !== 0;
      Hl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const i of l)
        (i.is_global || t) && i.in();
  }
}
function cs(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Hr(r);
      t.append(r), r = s;
    }
}
let ea = !1, Pn = !1;
function zs(e) {
  Pn = e;
}
let He = null, ln = !1;
function Qt(e) {
  He = e;
}
let De = null;
function _n(e) {
  De = e;
}
let hn = null;
function Wl(e) {
  He !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let zt = null, qt = 0, Kt = null;
function sc(e) {
  Kt = e;
}
let Yl = 1, Gn = 0, Zn = Gn;
function Fs(e) {
  Zn = e;
}
function Kl() {
  return ++Yl;
}
function Kr(e) {
  var t = e.f;
  if ((t & _t) !== 0)
    return !0;
  if (t & kt && (e.f &= ~$n), (t & on) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (Kr(
        /** @type {Derived} */
        l
      ) && Ml(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Xt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && ot(e, gt);
  }
  return !1;
}
function Ul(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & kt) !== 0 ? Ul(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (r ? ot(l, _t) : (l.f & gt) !== 0 && ot(l, on), ls(
        /** @type {Effect} */
        l
      ));
    }
}
function Gl(e) {
  var t = zt, r = qt, a = Kt, s = He, l = hn, i = At, c = ln, o = Zn, d = e.f;
  zt = /** @type {null | Value[]} */
  null, qt = 0, Kt = null, He = (d & (Jt | An)) === 0 ? e : null, hn = null, mr(e.ctx), ln = !1, Zn = ++Gn, e.ac !== null && (bn(() => {
    e.ac.abort(Br);
  }), e.ac = null);
  try {
    e.f |= aa;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= tr;
    var h = e.deps, p = ze?.is_fork;
    if (zt !== null) {
      var w;
      if (p || Dr(e, qt), h !== null && qt > 0)
        for (h.length = qt + zt.length, w = 0; w < zt.length; w++)
          h[qt + w] = zt[w];
      else
        e.deps = h = zt;
      if (os() && (e.f & Xt) !== 0)
        for (w = qt; w < h.length; w++)
          (h[w].reactions ??= []).push(e);
    } else !p && h !== null && qt < h.length && (Dr(e, qt), h.length = qt);
    if (yl() && Kt !== null && !ln && h !== null && (e.f & (kt | on | _t)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Kt.length; w++)
        Ul(
          Kt[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Gn++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Gn;
      if (t !== null)
        for (const y of t)
          y.rv = Gn;
      Kt !== null && (a === null ? a = Kt : a.push(.../** @type {Source[]} */
      Kt));
    }
    return (e.f & Fn) !== 0 && (e.f ^= Fn), _;
  } catch (y) {
    return xl(y);
  } finally {
    e.f ^= aa, zt = t, qt = r, Kt = a, He = s, hn = l, mr(i), ln = c, Zn = o;
  }
}
function lc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Fo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & kt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (zt === null || !na.call(zt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Xt) !== 0 && (l.f ^= Xt, l.f &= ~$n), l.v !== pt && ns(l), l.ac !== null && bn(() => {
      l.ac.abort(Br), l.ac = null, ot(l, _t);
    }), Hi(l), Dr(l, 0);
  }
}
function Dr(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      lc(e, r[a]);
}
function yr(e) {
  var t = e.f;
  if ((t & Bt) === 0) {
    ot(e, gt);
    var r = De, a = ea;
    De = e, ea = (t & (Jt | An)) === 0;
    try {
      (t & (Vt | gl)) !== 0 ? rc(e) : is(e), Dl(e);
      var s = Gl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Yl;
      var l;
    } finally {
      ea = a, De = r;
    }
  }
}
async function ca() {
  await Promise.resolve(), Yi();
}
function n(e) {
  var t = e.f, r = (t & kt) !== 0;
  if (He !== null && !ln) {
    var a = De !== null && (De.f & Bt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = He.deps;
      if ((He.f & aa) !== 0)
        e.rv < Gn && (e.rv = Gn, zt === null && s !== null && s[qt] === e ? qt++ : zt === null ? zt = [e] : zt.push(e));
      else {
        He.deps ??= [], na.call(He.deps, e) || He.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [He] : na.call(l, He) || l.push(He);
      }
    }
  }
  if (Pn && Jn.has(e))
    return Jn.get(e);
  if (r) {
    var i = (
      /** @type {Derived} */
      e
    );
    if (Pn) {
      var c = i.v;
      return ((i.f & gt) === 0 && i.reactions !== null || Xl(i)) && (c = as(i)), Jn.set(i, c), c;
    }
    var o = (i.f & Xt) === 0 && !ln && He !== null && (ea || (He.f & Xt) !== 0), d = (i.f & tr) === 0;
    Kr(i) && (o && (i.f |= Xt), Ml(i)), o && !d && (Al(i), Vl(i));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Fn) !== 0)
    throw e.v;
  return e.v;
}
function Vl(e) {
  if (e.f |= Xt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & kt) !== 0 && (t.f & Xt) === 0 && (Al(
        /** @type {Derived} */
        t
      ), Vl(
        /** @type {Derived} */
        t
      ));
}
function Xl(e) {
  if (e.v === pt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Jn.has(t) || (t.f & kt) !== 0 && Xl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Ct(e) {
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
const Cr = Symbol("events"), Jl = /* @__PURE__ */ new Set(), Ka = /* @__PURE__ */ new Set();
function cc(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || Ua.call(t, l), !l.cancelBubble)
      return bn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? an(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Mt(e, t, r, a, s) {
  var l = { capture: a, passive: s }, i = cc(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Wr(() => {
    t.removeEventListener(e, i, l);
  });
}
function Q(e, t, r) {
  (t[Cr] ??= {})[e] = r;
}
function nt(e) {
  for (var t = 0; t < e.length; t++)
    Jl.add(e[t]);
  for (var r of Ka)
    r(e);
}
let Ds = null;
function Ua(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ds = e;
  var i = 0, c = Ds === e && e[Cr];
  if (c) {
    var o = s.indexOf(c);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Cr] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    o <= d && (i = o);
  }
  if (l = /** @type {Element} */
  s[i] || e.target, l !== t) {
    Do(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || r;
      }
    });
    var f = He, _ = De;
    Qt(null), _n(null);
    try {
      for (var h, p = []; l !== null && l !== t; ) {
        try {
          var w = l[Cr]?.[a];
          w != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && w.call(l, e);
        } catch (y) {
          h ? p.push(y) : h = y;
        }
        if (e.cancelBubble) break;
        i++, l = i < s.length ? (
          /** @type {Element} */
          s[i]
        ) : null;
      }
      if (h) {
        for (let y of p)
          queueMicrotask(() => {
            throw y;
          });
        throw h;
      }
    } finally {
      e[Cr] = t, delete e.currentTarget, Qt(f), _n(_);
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
function ua(e, t) {
  var r = (
    /** @type {Effect} */
    De
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & wi) !== 0, a = (t & yi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = fc(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ oa(s)));
    var i = (
      /** @type {TemplateNode} */
      a || Nl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ oa(i)
      ), o = (
        /** @type {TemplateNode} */
        i.lastChild
      );
      ua(c, o);
    } else
      ua(i, i);
    return i;
  };
}
function En(e = "") {
  {
    var t = Mn(e + "");
    return ua(t, t), t;
  }
}
function Tn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Mn();
  return e.append(t, r), ua(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ga = !0;
function E(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ha] ??= e.nodeValue) && (e[Ha] = r, e.nodeValue = `${r}`);
}
function vc(e, t) {
  return hc(e, t);
}
const Vr = /* @__PURE__ */ new Map();
function hc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: i = !0, transformError: c }) {
  Ji();
  var o = void 0, d = tc(() => {
    var f = r ?? t.appendChild(Mn());
    Ii(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (p) => {
        Xe({});
        var w = (
          /** @type {ComponentContext} */
          At
        );
        l && (w.c = l), s && (a.$$events = s), Ga = i, o = e(p, a) || {}, Ga = !0, Je();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), h = (p) => {
      for (var w = 0; w < p.length; w++) {
        var y = p[w];
        if (!_.has(y)) {
          _.add(y);
          var g = ic(y);
          for (const z of [t, document]) {
            var m = Vr.get(z);
            m === void 0 && (m = /* @__PURE__ */ new Map(), Vr.set(z, m));
            var T = m.get(y);
            T === void 0 ? (z.addEventListener(y, Ua, { passive: g }), m.set(y, 1)) : m.set(y, T + 1);
          }
        }
      }
    };
    return h(_a(Jl)), Ka.add(h), () => {
      for (var p of _)
        for (const g of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Vr.get(g)
          ), y = (
            /** @type {number} */
            w.get(p)
          );
          --y == 0 ? (g.removeEventListener(p, Ua), w.delete(p), w.size === 0 && Vr.delete(g)) : w.set(p, y);
        }
      Ka.delete(h), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return pc.set(o, d), o;
}
let pc = /* @__PURE__ */ new WeakMap();
class us {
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
  #o = /* @__PURE__ */ new Set();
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
  #l = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        ia(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ia(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, i] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(i);
        c && (Ft(c.effect), this.#t.delete(i));
      }
      for (const [l, i] of this.#r) {
        if (l === r || this.#o.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            cs(i, d), d.append(Mn()), this.#t.set(l, { effect: i, fragment: d });
          } else
            Ft(i);
          this.#o.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#o.add(l), Qn(i, c, !1)) : c();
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
      r.includes(a) || (Ft(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ze
    ), s = zl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), i = Mn();
        l.append(i), this.#t.set(t, {
          effect: Gt(() => r(i)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          Gt(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, o] of this.#r)
        c === t ? a.unskip_effect(o) : a.skip_effect(o);
      for (const [c, o] of this.#t)
        c === t ? a.unskip_effect(o.effect) : a.skip_effect(o.effect);
      a.oncommit(this.#l), a.ondiscard(this.#n);
    } else
      this.#l(a);
  }
}
function G(e, t, r = !1) {
  var a = new us(e), s = r ? Dn : 0;
  function l(i, c) {
    a.ensure(i, c);
  }
  Yr(() => {
    var i = !1;
    t((c, o = 0) => {
      i = !0, l(o, c);
    }), i || l(-1, null);
  }, s);
}
const gc = Symbol("NaN");
function _c(e, t, r) {
  var a = new us(e);
  Yr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    gc), a.ensure(s, r);
  });
}
function kn(e, t) {
  return t;
}
function bc(e, t, r) {
  for (var a = [], s = t.length, l, i = t.length, c = 0; c < s; c++) {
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
            Va(e, _a(l.done)), h.delete(l), h.size === 0 && (e.outrogroups = null);
          }
        } else
          i -= 1;
      },
      !1
    );
  }
  if (i === 0) {
    var o = a.length === 0 && r !== null;
    if (o) {
      var d = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      Qi(f), f.append(d), e.items.clear();
    }
    Va(e, t, !o);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Va(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const i of e.pending.values())
      for (const c of i)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (a?.has(l)) {
      l.f |= vn;
      const i = document.createDocumentFragment();
      cs(l, i);
    } else
      Ft(t[s], r);
  }
}
var qs;
function Ke(e, t, r, a, s, l = null) {
  var i = e, c = /* @__PURE__ */ new Map(), o = (t & bl) !== 0;
  if (o) {
    var d = (
      /** @type {Element} */
      e
    );
    i = d.appendChild(Mn());
  }
  var f = null, _ = /* @__PURE__ */ rs(() => {
    var z = r();
    return (
      /** @type {V[]} */
      ts(z) ? z : z == null ? [] : _a(z)
    );
  }), h, p = /* @__PURE__ */ new Map(), w = !0;
  function y(z) {
    (T.effect.f & Bt) === 0 && (T.pending.delete(z), T.fallback = f, mc(T, h, i, t, a), f !== null && (h.length === 0 ? (f.f & vn) === 0 ? ia(f) : (f.f ^= vn, jr(f, null, i)) : Qn(f, () => {
      f = null;
    })));
  }
  function g(z) {
    T.pending.delete(z);
  }
  var m = Yr(() => {
    h = /** @type {V[]} */
    n(_);
    for (var z = h.length, R = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      ze
    ), U = zl(), ae = 0; ae < z; ae += 1) {
      var se = h[ae], C = a(se, ae), N = w ? null : c.get(C);
      N ? (N.v && wr(N.v, se), N.i && wr(N.i, ae), U && D.unskip_effect(N.e)) : (N = wc(
        c,
        w ? i : qs ??= Mn(),
        se,
        C,
        ae,
        s,
        t,
        r
      ), w || (N.e.f |= vn), c.set(C, N)), R.add(C);
    }
    if (z === 0 && l && !f && (w ? f = Gt(() => l(i)) : (f = Gt(() => l(qs ??= Mn())), f.f |= vn)), z > R.size && $o(), !w)
      if (p.set(D, R), U) {
        for (const [F, B] of c)
          R.has(F) || D.skip_effect(B.e);
        D.oncommit(y), D.ondiscard(g);
      } else
        y(D);
    n(_);
  }), T = { effect: m, items: c, pending: p, outrogroups: null, fallback: f };
  w = !1;
}
function Ar(e) {
  for (; e !== null && (e.f & Jt) === 0; )
    e = e.next;
  return e;
}
function mc(e, t, r, a, s) {
  var l = (a & di) !== 0, i = t.length, c = e.items, o = Ar(e.effect.first), d, f = null, _, h = [], p = [], w, y, g, m;
  if (l)
    for (m = 0; m < i; m += 1)
      w = t[m], y = s(w, m), g = /** @type {EachItem} */
      c.get(y).e, (g.f & vn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (m = 0; m < i; m += 1) {
    if (w = t[m], y = s(w, m), g = /** @type {EachItem} */
    c.get(y).e, e.outrogroups !== null)
      for (const N of e.outrogroups)
        N.pending.delete(g), N.done.delete(g);
    if ((g.f & Nt) !== 0 && (ia(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vn) !== 0)
      if (g.f ^= vn, g === o)
        jr(g, null, r);
      else {
        var T = f ? f.next : o;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), In(e, f, g), In(e, g, T), jr(g, T, r), f = g, h = [], p = [], o = Ar(f.next);
        continue;
      }
    if (g !== o) {
      if (d !== void 0 && d.has(g)) {
        if (h.length < p.length) {
          var z = p[0], R;
          f = z.prev;
          var D = h[0], U = h[h.length - 1];
          for (R = 0; R < h.length; R += 1)
            jr(h[R], z, r);
          for (R = 0; R < p.length; R += 1)
            d.delete(p[R]);
          In(e, D.prev, U.next), In(e, f, D), In(e, U, z), o = z, f = U, m -= 1, h = [], p = [];
        } else
          d.delete(g), jr(g, o, r), In(e, g.prev, g.next), In(e, g, f === null ? e.effect.first : f.next), In(e, f, g), f = g;
        continue;
      }
      for (h = [], p = []; o !== null && o !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(o), p.push(o), o = Ar(o.next);
      if (o === null)
        continue;
    }
    (g.f & vn) === 0 && h.push(g), f = g, o = Ar(g.next);
  }
  if (e.outrogroups !== null) {
    for (const N of e.outrogroups)
      N.pending.size === 0 && (Va(e, _a(N.done)), e.outrogroups?.delete(N));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var ae = [];
    if (d !== void 0)
      for (g of d)
        (g.f & Nt) === 0 && ae.push(g);
    for (; o !== null; )
      (o.f & Nt) === 0 && o !== e.fallback && ae.push(o), o = Ar(o.next);
    var se = ae.length;
    if (se > 0) {
      var C = (a & bl) !== 0 && i === 0 ? r : null;
      if (l) {
        for (m = 0; m < se; m += 1)
          ae[m].nodes?.a?.measure();
        for (m = 0; m < se; m += 1)
          ae[m].nodes?.a?.fix();
      }
      bc(e, ae, C);
    }
  }
  l && an(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function wc(e, t, r, a, s, l, i, c) {
  var o = (i & ci) !== 0 ? (i & fi) === 0 ? /* @__PURE__ */ Ui(r, !1, !1) : er(r) : null, d = (i & ui) !== 0 ? er(s) : null;
  return {
    v: o,
    i: d,
    e: Gt(() => (l(t, o ?? r, d ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function jr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & vn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hr(a)
      );
      if (l.before(a), a === s)
        return;
      a = i;
    }
}
function In(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ds(e, t, ...r) {
  var a = new us(e);
  Yr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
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
function Ql() {
  const e = xn.now();
  xn.tasks.forEach((t) => {
    t.c(e) || (xn.tasks.delete(t), t.f());
  }), xn.tasks.size !== 0 && xn.tick(Ql);
}
function kc(e) {
  let t;
  return xn.tasks.size === 0 && xn.tick(Ql), {
    promise: new Promise((r) => {
      xn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      xn.tasks.delete(t);
    }
  };
}
function Xr(e, t) {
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
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Bs(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const i = xc(s.trim());
    t[i] = l.trim();
  }
  return t;
}
const Sc = (e) => e;
function da(e, t, r, a) {
  var s = (e & _i) !== 0, l = (e & bi) !== 0, i = s && l, c = (e & mi) !== 0, o = i ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, h, p;
  function w() {
    return bn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var y = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      l || h?.abort(), h = Xa(
        t,
        w(),
        p,
        1,
        () => {
          Xr(t, "introstart");
        },
        () => {
          Xr(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(z) {
      if (!l) {
        z?.(), d = void 0;
        return;
      }
      t.inert = !0, p = Xa(
        t,
        w(),
        h,
        0,
        () => {
          Xr(t, "outrostart");
        },
        () => {
          Xr(t, "outroend"), z?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    De
  );
  if ((g.nodes.t ??= []).push(y), s && Ga) {
    var m = c;
    if (!m) {
      for (var T = (
        /** @type {Effect | null} */
        g.parent
      ); T && (T.f & Dn) !== 0; )
        for (; (T = T.parent) && (T.f & Vt) === 0; )
          ;
      m = !T || (T.f & tr) !== 0;
    }
    m && Sr(() => {
      Ct(() => y.in());
    });
  }
}
function Xa(e, t, r, a, s, l) {
  var i = a === 1;
  if (Wo(t)) {
    var c, o = !1;
    return an(() => {
      if (!o) {
        var m = t({ direction: i ? "in" : "out" });
        c = Xa(e, m, r, a, s, l);
      }
    }), {
      abort: () => {
        o = !0, c?.abort();
      },
      deactivate: () => c.deactivate(),
      reset: () => c.reset(),
      t: () => c.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: fn,
      deactivate: fn,
      reset: fn,
      t: () => a
    };
  const { delay: d = 0, css: f, tick: _, easing: h = Sc } = t;
  var p = [];
  if (i && r === void 0 && (_ && _(0, 1), f)) {
    var w = Bs(f(0, 1));
    p.push(w, w);
  }
  var y = () => 1 - a, g = e.animate(p, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var m = r?.t() ?? 1 - a;
    r?.abort();
    var T = a - m, z = (
      /** @type {number} */
      t.duration * Math.abs(T)
    ), R = [];
    if (z > 0) {
      var D = !1;
      if (f)
        for (var U = Math.ceil(z / 16.666666666666668), ae = 0; ae <= U; ae += 1) {
          var se = m + T * h(ae / U), C = Bs(f(se, 1 - se));
          R.push(C), D ||= C.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), y = () => {
        var N = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return m + T * h(N / z);
      }, _ && kc(() => {
        if (g.playState !== "running") return !1;
        var N = y();
        return _(N, 1 - N), !0;
      });
    }
    g = e.animate(R, { duration: z, fill: "forwards" }), g.onfinish = () => {
      y = () => a, _?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = fn);
    },
    deactivate: () => {
      l = fn;
    },
    reset: () => {
      a === 0 && _?.(1, 0);
    },
    t: () => y()
  };
}
function pn(e, t, r) {
  Sr(() => {
    var a = Ct(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Zl(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Zl(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Ec() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Zl(e)) && (a && (a += " "), a += t);
  return a;
}
function Tc(e) {
  return typeof e == "object" ? Ec(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Mc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, i = 0; (i = a.indexOf(s, i)) >= 0; ) {
          var c = i + l;
          (i === 0 || Hs.includes(a[i - 1])) && (c === a.length || Hs.includes(a[c])) ? a = (i === 0 ? "" : a.substring(0, i)) + a.substring(c + 1) : i = c;
        }
  }
  return a === "" ? null : a;
}
function Ws(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + r);
  }
  return a;
}
function Ac(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ws(a)), s && (r += Ws(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Pe(e, t, r, a, s, l) {
  var i = (
    /** @type {any} */
    e[qa]
  );
  if (i !== r || i === void 0) {
    var c = Mc(r, a, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[qa] = r;
  } else if (l && s !== l)
    for (var o in l) {
      var d = !!l[o];
      (s == null || d !== !!s[o]) && e.classList.toggle(o, d);
    }
  return l;
}
function Ma(e, t = {}, r, a) {
  for (var s in r) {
    var l = r[s];
    t[s] !== l && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function ft(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ba]
  );
  if (s !== t) {
    var l = Ac(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ba] = t;
  } else a && (Array.isArray(a) ? (Ma(e, r?.[0], a[0]), Ma(e, r?.[1], a[1], "important")) : Ma(e, r, a));
  return a;
}
function Nr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ts(t))
      return Si();
    for (var a of e.options)
      a.selected = t.includes(Ys(a));
    return;
  }
  for (a of e.options) {
    var s = Ys(a);
    if (Xi(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Jr(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Nr(e, e.__value);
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
  }), Wr(() => {
    t.disconnect();
  });
}
function Ys(e) {
  return "__value" in e ? e.__value : e.value;
}
const Pc = Symbol("is custom element"), Rc = Symbol("is html"), Oc = Jo ? "progress" : "PROGRESS";
function ur(e, t) {
  var r = fs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Oc) || (e.value = t ?? "");
}
function Cc(e, t) {
  var r = fs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Se(e, t, r, a) {
  var s = fs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Xo] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && jc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function fs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[_l] ??= {
      [Pc]: e.nodeName.includes("-"),
      [Rc]: e.namespaceURI === ki
    }
  );
}
var Ks = /* @__PURE__ */ new Map();
function jc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ks.get(t);
  if (r) return r;
  Ks.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = qo(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && r.push(i);
    s = hl(s);
  }
  return r;
}
function $l(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  ji(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Aa(e) ? Pa(l) : l, r(l), ze !== null && a.add(ze), await ca(), l !== (l = t())) {
      var i = e.selectionStart, c = e.selectionEnd, o = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var d = e.value.length;
        i === c && c === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = i, e.selectionEnd = Math.min(c, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Ct(t) == null && e.value && (r(Aa(e) ? Pa(e.value) : e.value), ze !== null && a.add(ze)), ma(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        ze
      );
      if (a.has(l))
        return;
    }
    Aa(e) && s === Pa(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Aa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pa(e) {
  return e === "" ? null : +e;
}
class vs {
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
    return a.add(r), this.#e.set(t, a), this.#o().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #o() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          vs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Nc = /* @__PURE__ */ new vs({
  box: "border-box"
});
function qr(e, t, r) {
  var a = Nc.observe(e, () => r(e[t]));
  Sr(() => (Ct(() => r(e[t])), a));
}
function Ra(e, t) {
  return e === t || e?.[Xn] === t;
}
function Rn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    At.r
  ), l = (
    /** @type {Effect} */
    De
  );
  return Sr(() => {
    var i, c;
    return ma(() => {
      i = c, c = [], Ct(() => {
        Ra(r(...c), e) || (t(e, ...c), i && Ra(r(...i), e) && t(null, ...i));
      });
    }), () => {
      let o = l;
      for (; o !== s && o.parent !== null && o.parent.f & Da; )
        o = o.parent;
      const d = () => {
        c && Ra(r(...c), e) && t(null, ...c);
      }, f = o.teardown;
      o.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Lc(e, t, r = t) {
  var a = e === "x", s = () => bn(() => {
    l = !0, clearTimeout(i), i = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, i, c = () => {
    l = !1;
  }, o = !0;
  ma(() => {
    var d = t();
    o ? o = !1 : !l && d != null && (l = !0, clearTimeout(i), scrollTo(window.scrollX, d), i = setTimeout(c, 100));
  }), Sr(s), Wr(() => {
    removeEventListener("scroll", s);
  });
}
function eo(e, t) {
  Ci(window, ["resize"], () => bn(() => t(window[e])));
}
function le(e, t, r, a) {
  var s = !0, l = (r & pi) !== 0, i = (r & gi) !== 0, c = (
    /** @type {V} */
    a
  ), o = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => i && s ? (d ??= /* @__PURE__ */ Fr(
    /** @type {() => V} */
    a
  ), n(d)) : (o && (o = !1, c = i ? Ct(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let _;
  if (l) {
    var h = Xn in e || Vo in e;
    _ = pr(e, t)?.set ?? (h && t in e ? (R) => e[t] = R : void 0);
  }
  var p, w = !1;
  l ? [p, w] = Pi(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && a !== void 0 && (p = f(), _ && (ai(), _(p)));
  var y;
  if (y = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? f() : (o = !0, R);
  }, (r & hi) === 0)
    return y;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, D) {
        return arguments.length > 0 ? ((!D || g || w) && _(D ? y() : R), R) : y();
      })
    );
  }
  var m = !1, T = ((r & vi) !== 0 ? Fr : rs)(() => (m = !1, y()));
  l && n(T);
  var z = (
    /** @type {Effect} */
    De
  );
  return (
    /** @type {() => V} */
    (function(R, D) {
      if (arguments.length > 0) {
        const U = D ? n(T) : l ? Ue(R) : R;
        return b(T, U), m = !0, c !== void 0 && (c = U), R;
      }
      return Pn && m || (z.f & Bt) !== 0 ? T.v : n(T);
    })
  );
}
function Zt(e) {
  At === null && Qo(), wt(() => {
    const t = Ct(e);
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
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const l of s) t.append(a, String(l));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function dn(e, t = {}) {
  const r = await fetch(e + zc(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Hn(e, t) {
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
function Us(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const tt = {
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
  counts: (e, t) => dn("/api/triage/counts", { ...Us(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dn("/api/triage/files"),
  screen: (e, t = {}) => dn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => dn("/api/triage/page", { ...Us(e), limit: r, ...t || {} }),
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
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Dc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function xt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Gs.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gs[r]}`;
}
function qe(e) {
  return (Number(e) || 0).toLocaleString();
}
function hr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function mn(e, t) {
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
const Vs = 2e3, Ut = {
  status: () => mn(""),
  drives: () => mn("/drives"),
  shots: () => mn("/shots"),
  pick: () => mn("/pick", {}),
  scan: (e) => mn("/scan", e === void 0 ? {} : { source: e }),
  add: () => mn("/add", {}),
  stop: () => mn("/stop", {}),
  drop: () => mn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Vs)
      await mn("/choose", { [e]: t.slice(r, r + Vs) });
  }
}, to = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, qc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, fa = (e) => qc[e.hint], no = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ja = (e) => e ? hr(e) : "No reliable date";
function Bc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Yn = (e, t, r = t + "s") => `${qe(e)} ${e === 1 ? t : r}`, Qa = (e, t) => [e && Yn(e, "photo"), t && Yn(t, "video")].filter(Boolean).join(" and ");
var cr = /* @__PURE__ */ A('<li class="svelte-7wjaef"> </li>'), Hc = /* @__PURE__ */ A(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Wc = /* @__PURE__ */ A(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Yc = /* @__PURE__ */ A('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Kc = /* @__PURE__ */ A('<p class="why svelte-7wjaef"> </p>'), Uc = /* @__PURE__ */ A('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Gc = /* @__PURE__ */ A('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button>Add more</button></footer></section>');
function Vc(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => t.batch.summary), a = /* @__PURE__ */ Y(() => Qa(n(r).photos, n(r).videos)), s = /* @__PURE__ */ Y(() => Object.values(n(r).other).reduce((I, V) => I + V, 0)), l = /* @__PURE__ */ Y(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var i = Gc(), c = u(i), o = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} copied into the library and checked`), [() => xt(n(r).bytes)]), S(I, V);
    };
    G(f, (I) => {
      n(r).bytes && I(_);
    });
  }
  var h = v(f, 2);
  {
    var p = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} turned down, and remembered for next time`), [() => qe(n(r).discarded)]), S(I, V);
    };
    G(h, (I) => {
      n(r).discarded && I(p);
    });
  }
  var w = v(h, 2);
  {
    var y = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} already in the library`), [() => Yn(n(r).library, "file was", "files were")]), S(I, V);
    };
    G(w, (I) => {
      n(r).library && I(y);
    });
  }
  var g = v(w, 2);
  {
    var m = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} you turned down before`), [() => Yn(n(r).turned_down, "file", "files")]), S(I, V);
    };
    G(g, (I) => {
      n(r).turned_down && I(m);
    });
  }
  var T = v(g, 2);
  {
    var z = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} of another here`), [
        () => Yn(n(r).repeats, "file was a repeat", "files were repeats")
      ]), S(I, V);
    };
    G(T, (I) => {
      n(r).repeats && I(z);
    });
  }
  var R = v(T, 2);
  {
    var D = (I) => {
      var V = cr(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} (${n(l) ?? ""})`), [
        () => Yn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), S(I, V);
    };
    G(R, (I) => {
      n(s) && I(D);
    });
  }
  var U = v(d, 2);
  {
    var ae = (I) => {
      var V = Hc(), J = v(u(V), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, V);
    }, se = (I) => {
      var V = Wc(), J = v(u(V), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, V);
    }, C = (I) => {
      var V = Uc(), J = Fe(V), ne = v(u(J)), de = v(ne), fe = u(de), ve = v(de), ce = v(J, 2), j = u(ce);
      Ke(j, 17, () => n(r).problems, (ie) => ie.name + ie.why, (ie, he) => {
        var K = Yc(), ue = u(K), Ee = u(ue), Z = v(ue, 2), pe = u(Z);
        L(() => {
          E(Ee, n(he).name), E(pe, n(he).why);
        }), S(ie, K);
      });
      var oe = v(j, 2);
      {
        var $ = (ie) => {
          var he = Kc(), K = u(he);
          L((ue) => E(K, `and ${ue ?? ""} more`), [
            () => qe(n(r).problem_count - n(r).problems.length)
          ]), S(ie, he);
        };
        G(oe, (ie) => {
          n(r).problem_count > n(r).problems.length && ie($);
        });
      }
      L(
        (ie) => {
          E(ne, ` ${ie ?? ""} in `), E(fe, t.batch.source), E(ve, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Yn(n(r).problem_count, "file")]
      ), S(I, V);
    };
    G(U, (I) => {
      n(r).complete ? I(ae) : n(r).checked ? I(C, -1) : I(se, 1);
    });
  }
  var N = v(U, 2), F = u(N), B = v(F, 2);
  L(() => E(o, n(a) ? `${n(a)} added` : "Nothing new was added")), Q("click", F, function(...I) {
    t.onread?.apply(this, I);
  }), Q("click", B, function(...I) {
    t.onread?.apply(this, I);
  }), S(e, i), Je();
}
nt(["click"]);
const Za = "http://www.w3.org/2000/svg", Kn = {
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
  ...Kn,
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
  { dark: "tint", light: "tintLight", base: Kn },
  { dark: "sheet", light: "sheetLight", base: Sn },
  { dark: "control", light: "controlLight", base: Sn },
  { dark: "ink", light: "inkLight", base: Sn },
  { dark: "tally", light: "tallyLight", base: Sn },
  { dark: "tallyInk", light: "tallyInkLight", base: Sn }
], $a = /* @__PURE__ */ new Set();
let rn = { ...Sn };
function Jc() {
  return rn;
}
function Oa(e) {
  rn = $c(e), hs();
  for (const t of $a) t(rn);
  return rn;
}
function Qc(e) {
  return $a.add(e), () => $a.delete(e);
}
function Lr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Zc(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: yt(Lr(e.r, t.r), 0, 255),
    g: yt(Lr(e.g, t.g), 0, 255),
    b: yt(Lr(e.b, t.b), 0, 255),
    a: yt(Lr(e.a, t.a), 0, 1)
  };
}
function $c(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Sn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Zc(t[a], s) : r[a] = Lr(t[a], s);
  return r;
}
function Yt({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${lt(a, 3)})`;
}
function lt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Js(e, t) {
  const r = 0.4 + yt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - yt(t, 0, 100) / 100) };
}
function Qs(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? yt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return yt(l ** (0.1 + yt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const eu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function tu(e, t, r) {
  const a = yt(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, i = Math.min(r.shapeRadius, s, l), c = s - i, o = l - i, d = 8, f = [];
  for (let p = 0; p <= d; p++) {
    const w = p / d * (Math.PI / 2);
    f.push([i * Math.cos(w) ** (2 / a), i * Math.sin(w) ** (2 / a)]);
  }
  const _ = [], h = (p, w, y, g) => {
    let m = Math.atan2(p, -w);
    m < 0 && (m += Math.PI * 2);
    let T = Math.atan2(g, y);
    T < 0 && (T += Math.PI * 2);
    const z = lt(Qs(T, r), 3);
    _.push(`rgba(255, 255, 255, ${z}) ${lt(m / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -l, 0, 1);
  for (const [p, w, y] of eu)
    for (let g = 0; g <= d; g++) {
      const [m, T] = f[y ? d - g : g];
      h(p * (c + m), w * (o + T), p * m ** (a - 1), -w * T ** (a - 1));
    }
  return _.push(`rgba(255, 255, 255, ${lt(Qs(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function hs() {
  const e = rn, t = document.documentElement.style, r = Js(e.refFresnelRange, e.refFresnelHardness), a = Js(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${lt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${lt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Yt(e.tint)), t.setProperty("--glass-tint-light", Yt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Yt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Yt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Yt(e.control)), t.setProperty("--glass-ctl-light", Yt(e.controlLight)), t.setProperty("--glass-text-dark", Yt(e.ink)), t.setProperty("--glass-text-light", Yt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Yt(e.tally)), t.setProperty("--glass-tint-tally-light", Yt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Yt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Yt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${lt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${lt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${lt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${lt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${lt(e.shadowX)}px ${lt(-e.shadowY)}px ${lt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(lt(yt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${lt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(lt(Math.log2(yt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${lt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${lt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${lt(yt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${lt(a.width)}px`), t.setProperty("--glass-glare-blur", `${lt(a.blur)}px`);
}
function yt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function nu(e, t, r, a, s, l) {
  const i = Math.abs(e) - r + s, c = Math.abs(t) - a + s, o = Math.max(i, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(o, d) : (o ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(i, c), 0) + f - s;
}
function ru(e, t, r) {
  const a = e / 2, s = t / 2, l = yt(r.shapeRoundness, 2, 7), i = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), d = (h, p) => nu(h - a, p - s, a, s, i, l), f = 256, _ = new Float32Array(f + 1);
  for (let h = 0; h <= f; h++) {
    const p = 1 - h / f, w = Math.asin(yt(p * p, 0, 1)), y = Math.asin(yt(Math.sin(w) / o, 0, 1));
    _[h] = Math.tan(w - y) * c;
  }
  return (h, p) => {
    const w = -d(h, p);
    if (w < 0 || w >= c) return null;
    const y = _[Math.round(w / c * f)];
    if (y === 0) return null;
    const g = 0.75, m = d(h + g, p) - d(h - g, p), T = d(h, p + g) - d(h, p - g), z = Math.hypot(m, T);
    if (z === 0) return null;
    const R = -y / z;
    return { dx: m * R, dy: T * R };
  };
}
function au(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), i = l.data, c = e * t, o = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let h = 0; h < t; h++)
    for (let p = 0; p < e; p++) {
      const w = r(p + 0.5, h + 0.5);
      if (!w) continue;
      const y = h * e + p;
      o[y] = w.dx, d[y] = w.dy;
      const g = Math.hypot(w.dx, w.dy);
      g > f && (f = g);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let h = 0; h < c; h++) {
    const p = h * 4;
    i[p] = 128 + yt(Math.round(o[h] * _), -127, 127), i[p + 1] = 128 + yt(Math.round(d[h] * _), -127, 127), i[p + 2] = 128, i[p + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Ca = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ja(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${lt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Pr = null, su = 0;
function lu() {
  if (Pr) return Pr;
  const e = document.createElementNS(Za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Pr = document.createElementNS(Za, "defs"), e.appendChild(Pr), document.body.appendChild(e), Pr;
}
function gn(e) {
  const t = `glass-refract-${++su}`, r = document.createElementNS(Za, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), lu().appendChild(r);
  let a = 0, s = 0, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", rn.blurEdge ? "" : d), e.style.setProperty("--glass-post", rn.blurEdge ? d : "");
  }
  function _() {
    const m = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return m.endsWith("px") ? { ...rn, shapeRadius: Number.parseFloat(m) } : rn;
  }
  function h() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", tu(a, s, _()));
  }
  function p() {
    if (a < 2 || s < 2) return;
    const m = _(), T = au(a, s, ru(a, s, m)), z = m.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + ja(T.scale * (1 + z), Ca[0], "r") + ja(T.scale, Ca[1], "g") + ja(T.scale * (1 - z), Ca[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), o = c.map((R) => rn[R]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, p();
    }));
  }
  const y = new ResizeObserver(([m]) => {
    const T = m.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(m.contentRect.width), h: Math.round(m.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, h(), w());
  });
  y.observe(e);
  const g = Qc(() => {
    h(), c.map((m) => rn[m]).join(" ") !== o ? w() : f();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), g(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const ou = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ro(e) {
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
  const l = Rr(s), i = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [o, d] = ou[e.key] ?? [];
    if (!o) return;
    const f = t.closest("[data-row]");
    if (f && o === "x") c = Rr(f)[Rr(f).indexOf(t) + d];
    else if (f) {
      const _ = Rr(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[i + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], h = _[_.indexOf(s) + d], p = h ? Rr(h) : [];
      c = p.find((w) => w.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Rr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function va(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var iu = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), cu = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ao(e, t) {
  Xe(t, !0);
  let r = le(t, "items", 19, () => []), a = le(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(0), i = /* @__PURE__ */ X(0);
  wt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(i, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), Zt(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function c(f) {
    a()(), f.run();
  }
  var o = cu();
  Mt("pointerdown", jt, (f) => n(s) && !n(s).contains(f.target) && a()()), Mt("scroll", jt, () => a()()), Mt("blur", jt, () => a()()), Mt("keydown", jt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  Ke(o, 21, r, (f) => f.label, (f, _) => {
    var h = iu(), p = u(h), w = u(p);
    L(() => E(w, n(_).label)), Q("click", h, () => c(n(_))), S(f, h);
  }), Rn(o, (f) => b(s, f), () => n(s)), pn(o, (f) => gn?.(f)), L(() => d = ft(o, "", d, { left: `${n(l) ?? ""}px`, top: `${n(i) ?? ""}px` })), Q("keydown", o, function(...f) {
    ro?.apply(this, f);
  }), Q("contextmenu", o, (f) => f.preventDefault()), da(1, o, () => va, () => ({ duration: 140 })), da(2, o, () => va, () => ({ duration: 90 })), S(e, o), Je();
}
nt(["keydown", "contextmenu", "click"]);
var uu = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><button class="menu">Back</button> <button class="menu go"> </button></footer></dialog>');
function Na(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(void 0);
  wt(() => n(r).showModal());
  var a = uu(), s = u(a), l = u(s), i = v(s, 2);
  ds(i, () => t.children);
  var c = v(i, 2), o = u(c), d = v(o, 2), f = u(d);
  pn(a, (_) => gn?.(_)), Rn(a, (_) => b(r, _), () => n(r)), L(() => {
    E(l, t.title), E(f, t.yes);
  }), Mt("cancel", a, (_) => {
    _.preventDefault(), t.onno();
  }), Q("keydown", a, (_) => _.stopPropagation()), Q("click", o, function(..._) {
    t.onno?.apply(this, _);
  }), Q("click", d, function(..._) {
    t.onyes?.apply(this, _);
  }), S(e, a), Je();
}
nt(["keydown", "click"]);
const Wn = 236, du = 300, ha = 6, dr = 8, so = 12, fu = 38, Zs = 58, lo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function vu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: no(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function hu(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = $s(r, s, a, t)), s = [];
  }, i = vu(e);
  for (const c of new Set(i.map((o) => o.day))) {
    const o = i.filter((f) => f.day === c), d = o.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: c, top: a, height: Zs, indices: d }), a += Zs;
    for (const f of o) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (fr([_], t) < Wn * 0.8) {
        l();
        let w = [], y = !0;
        for (const g of f.items)
          w.push(g), fr([{ unit: f, items: w }], t) <= Wn && (a = $s(r, [{ unit: f, items: w, first: y }], a, t), w = [], y = !1);
        w.length && (s = [{ unit: f, items: w, first: y }]), l();
        continue;
      }
      const h = fr(s, t), p = fr([...s, _], t);
      s.length && p < Wn && Wn / p > h / Wn && l(), s.push(_), fr(s, t) <= Wn && l();
    }
    l();
  }
  return { rows: r, height: a };
}
const Vn = (e) => e.unit.items.length > 1;
function oo(e, t) {
  return Vn(e) || Vn(t) ? so : ha;
}
function fr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= ha * (s.items.length - 1) + (Vn(s) ? dr * 2 : 0), l && (r -= oo(e[l - 1], s));
    for (const i of s.items) a += lo(i);
  }), a ? r / a : 1 / 0;
}
function $s(e, t, r, a) {
  const s = fr(t, a), l = Math.round(s <= du ? s : Wn), i = t.some(Vn), c = i ? t.some((h) => Vn(h) && h.first) ? fu : dr : 0, o = [], d = [];
  let f = 0;
  t.forEach((h, p) => {
    p && (f += oo(t[p - 1], h));
    const w = f;
    if (Vn(h) && (f += dr), h.items.forEach((y, g) => {
      g && (f += ha);
      const m = Math.round(lo(y) * l);
      o.push({ index: y.index, twin: y.twin, x: f, y: c, w: m, h: l }), f += m;
    }), Vn(h)) {
      f += dr;
      const { g: y, size: g } = h.unit;
      d.push({ g: y, size: g, x: w, w: f - w, h: c + l + dr, label: h.first });
    }
  });
  const _ = c + l + (i ? dr : 0);
  return e.push({ top: r, height: _, tiles: o, panels: d }), r + _ + (i ? so : ha);
}
function pu(e, t, r) {
  const a = e.filter((o) => o.tiles).map((o) => o.tiles.filter((d) => d.index !== void 0)).filter((o) => o.length), s = a.findIndex((o) => o.some((d) => d.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const o = a.flat(), d = o.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return o[d]?.index ?? t;
  }
  const l = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const i = a[s].find((o) => o.index === t), c = (o) => o.x + o.w / 2;
  return l.reduce(
    (o, d) => Math.abs(c(d) - c(i)) < Math.abs(c(o) - c(i)) ? d : o
  ).index;
}
function el(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const es = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function io(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const tl = (e, t, r) => {
  const a = io(t);
  return t.filter((s) => es[e].has(s, a, r));
};
function co(e) {
  try {
    const t = Uint8Array.from(atob(e), (B) => B.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, i = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, o = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, h = Math.max(3, _ ? o ? 5 : 7 : a & 7), p = Math.max(3, _ ? a & 7 : o ? 5 : 7);
    let w = o ? 6 : 5, y = 0;
    const g = (B, I, V) => {
      const J = [];
      for (let ne = 0; ne < I; ne++)
        for (let de = ne ? 0 : 1; de * I < B * (I - ne); de++) {
          const fe = t[w + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          J.push((fe / 7.5 - 1) * V);
        }
      return J;
    }, m = g(h, p, c), T = g(3, 3, d * 1.25), z = g(3, 3, f * 1.25), R = h / p, D = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), U = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), ae = document.createElement("canvas");
    ae.width = D, ae.height = U;
    const se = ae.getContext("2d"), C = se.createImageData(D, U), N = [], F = [];
    for (let B = 0, I = 0; B < U; B++)
      for (let V = 0; V < D; V++, I += 4) {
        let J = s, ne = l, de = i;
        for (let j = 0; j < h; j++) N[j] = Math.cos(Math.PI / D * (V + 0.5) * j);
        for (let j = 0; j < p; j++) F[j] = Math.cos(Math.PI / U * (B + 0.5) * j);
        for (let j = 0, oe = 0; j < p; j++)
          for (let $ = j ? 0 : 1; $ * p < h * (p - j); $++, oe++)
            J += m[oe] * N[$] * F[j] * 2;
        for (let j = 0, oe = 0; j < 3; j++)
          for (let $ = j ? 0 : 1; $ < 3 - j; $++, oe++) {
            const ie = N[$] * F[j] * 2;
            ne += T[oe] * ie, de += z[oe] * ie;
          }
        const fe = J - 2 / 3 * ne, ve = (3 * J - fe + de) / 2, ce = ve - de;
        C.data[I] = Math.max(0, Math.min(255, Math.round(255 * ve))), C.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * ce))), C.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * fe))), C.data[I + 3] = 255;
      }
    return se.putImageData(C, 0, 0), ae.toDataURL();
  } catch {
    return null;
  }
}
var gu = /* @__PURE__ */ A("<span> </span>"), _u = /* @__PURE__ */ A('<span class="gone svelte-1q5l86f"> </span>'), bu = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function mu(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    fa(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = bu();
  let s, l;
  var i = u(a), c = u(i), o = v(i, 2);
  Ke(o, 20, () => n(r), (p) => p, (p, w) => {
    var y = gu();
    let g;
    var m = u(y);
    L(
      (T) => {
        g = Pe(y, 1, "svelte-1q5l86f", null, g, T), E(m, w);
      },
      [
        () => ({ best: w === "Best", hint: w === fa(t.shot) })
      ]
    ), S(p, y);
  });
  var d = v(o, 2);
  {
    var f = (p) => {
      var w = _u(), y = u(w);
      L(() => E(y, t.shot.old ? "Turned down before" : "Discarded")), S(p, w);
    };
    G(d, (p) => {
      t.kept || p(f);
    });
  }
  var _ = v(d, 2), h = u(_);
  L(
    (p, w) => {
      s = Pe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Se(a, "data-shot", t.shot.s), l = ft(a, "", l, p), Se(i, "aria-label", t.shot.files[0]), Se(c, "src", w), Se(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), E(h, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${co(t.shot.th)})` : null
      }),
      () => to(t.shot)
    ]
  ), Q("contextmenu", a, function(...p) {
    t.onmenu?.apply(this, p);
  }), Q("click", i, function(...p) {
    t.onopen?.apply(this, p);
  }), Q("click", _, function(...p) {
    t.onflip?.apply(this, p);
  }), S(e, a), Je();
}
nt(["contextmenu", "click"]);
const uo = "photos.theme", fo = "dark";
function ps() {
  return document.documentElement.dataset.theme === "light" ? "light" : fo;
}
function wu() {
  const e = localStorage.getItem(uo), t = e === "dark" || e === "light" ? e : fo;
  return document.documentElement.dataset.theme = t, t;
}
function gs(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(uo, e), e;
}
var yu = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), ku = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button> <div class="middle svelte-1i8pk67"><!></div> <button class="menu round"> </button></div></div>');
function vo(e, t) {
  Xe(t, !0);
  let r = le(t, "children", 3, void 0), a = le(t, "wide", 3, !1), s = le(t, "height", 15, 0), l = /* @__PURE__ */ X(Ue(ps()));
  var i = ku();
  let c;
  var o = u(i), d = u(o), f = v(d, 2), _ = u(f);
  {
    var h = (g) => {
      var m = Tn(), T = Fe(m);
      ds(T, r), S(g, m);
    }, p = (g) => {
      var m = yu();
      S(g, m);
    };
    G(_, (g) => {
      r() ? g(h) : g(p, -1);
    });
  }
  var w = v(f, 2), y = u(w);
  pn(o, (g) => gn?.(g)), Sr(() => qr(o, "clientHeight", s)), L(() => {
    c = Pe(i, 1, "topbar svelte-1i8pk67", null, c, { wide: a() }), Se(w, "title", n(l) === "dark" ? "White background" : "Black background"), Se(w, "aria-label", n(l) === "dark" ? "White background" : "Black background"), E(y, n(l) === "dark" ? "☀" : "☾");
  }), Q("click", d, () => location.assign("/")), Q("click", w, () => b(l, gs(n(l) === "dark" ? "light" : "dark"), !0)), S(e, i), Je();
}
nt(["click"]);
var xu = /* @__PURE__ */ A("<span> </span>"), Su = /* @__PURE__ */ A('<span class="tag hint svelte-nogjv9"> </span>'), Eu = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Tu = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Mu = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Au = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Pu = /* @__PURE__ */ A('<button>Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ru = /* @__PURE__ */ A('<link rel="preload" as="image"/>'), Ou = /* @__PURE__ */ A('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button>Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous">‹</button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next">›</button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Cu(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => t.members[t.index]), a = /* @__PURE__ */ Y(() => t.members.map((Z, pe) => ({ item: Z, at: pe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ Y(() => t.members[t.index + 1]);
  var l = Ou(), i = u(l), c = u(i), o = u(c), d = u(o), f = v(o, 2), _ = u(f), h = v(c, 2);
  {
    var p = (Z) => {
      var pe = xu();
      let ge;
      var Te = u(pe);
      L(() => {
        ge = Pe(pe, 1, "tag svelte-nogjv9", null, ge, { best: t.best }), E(Te, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), S(Z, pe);
    };
    G(h, (Z) => {
      t.groupSize > 1 && Z(p);
    });
  }
  var w = v(h, 2);
  {
    var y = (Z) => {
      var pe = Su(), ge = u(pe);
      L((Te) => E(ge, Te), [() => fa(n(r))]), S(Z, pe);
    }, g = /* @__PURE__ */ Y(() => fa(n(r)));
    G(w, (Z) => {
      n(g) && Z(y);
    });
  }
  var m = v(w, 4), T = u(m), z = v(m, 2), R = v(i, 2);
  let D;
  var U = u(R), ae = v(U, 2);
  let se;
  var C = u(ae);
  _c(C, () => n(r).s, (Z) => {
    var pe = Eu();
    L((ge) => Se(pe, "src", ge), [() => Xs(n(r))]), S(Z, pe);
  });
  var N = v(C, 2);
  {
    var F = (Z) => {
      var pe = Tu();
      S(Z, pe);
    };
    G(N, (Z) => {
      n(r).twin && Z(F);
    });
  }
  var B = v(ae, 2);
  {
    var I = (Z) => {
      var pe = Mu(), ge = u(pe), Te = v(ge, 2), Re = u(Te);
      L(
        (Ne) => {
          Se(ge, "src", `/d/${n(r).twin.s ?? ""}.webp`), E(Re, `Already in your library${Ne ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${Ja(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), S(Z, pe);
    };
    G(B, (Z) => {
      n(r).twin && Z(I);
    });
  }
  var V = v(B, 2), J = v(R, 2), ne = u(J);
  Ke(ne, 21, () => n(a), ({ item: Z, at: pe }) => Z.s, (Z, pe) => {
    let ge = () => n(pe).item, Te = () => n(pe).at;
    var Re = Au();
    let Ne;
    var rt = u(Re);
    L(
      (Oe) => {
        Ne = Pe(Re, 1, "small svelte-nogjv9", null, Ne, {
          now: Te() === t.index,
          out: !t.kept[ge().s],
          linked: Te() > 0 && t.members[Te() - 1].g === ge().g
        }), Se(Re, "aria-label", ge().files[0]), Se(rt, "src", Oe);
      },
      [() => to(ge())]
    ), Q("click", Re, () => t.ongo(Te() - t.index)), S(Z, Re);
  });
  var de = v(ne, 2), fe = u(de);
  let ve;
  var ce = u(fe), j = v(fe, 2), oe = u(j), $ = v(oe), ie = u($), he = v(j, 2);
  {
    var K = (Z) => {
      var pe = Pu();
      Q("click", pe, function(...ge) {
        t.onbest?.apply(this, ge);
      }), S(Z, pe);
    };
    G(he, (Z) => {
      t.groupSize > 1 && Z(K);
    });
  }
  var ue = v(J, 2);
  {
    var Ee = (Z) => {
      var pe = Ru();
      L((ge) => Se(pe, "href", ge), [() => Xs(n(s))]), S(Z, pe);
    };
    G(ue, (Z) => {
      n(s) && Z(Ee);
    });
  }
  L(
    (Z, pe, ge, Te) => {
      Se(l, "aria-label", n(r).files[0]), E(d, Z), E(_, `${pe ?? ""}${ge ?? ""} · ${Te ?? ""}`), E(T, `${t.index + 1} of ${t.members.length ?? ""}`), D = Pe(R, 1, "stage svelte-nogjv9", null, D, { pair: n(r).twin }), U.disabled = t.index === 0, se = Pe(ae, 1, "svelte-nogjv9", null, se, { out: !t.kept[n(r).s] }), V.disabled = !n(s), ve = Pe(fe, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(r).s] }), E(ce, t.kept[n(r).s] ? "Keeping" : "Discarded"), E(oe, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), E(ie, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => Ja(no(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => xt(n(r).bytes)
    ]
  ), Q("click", z, function(...Z) {
    t.onclose?.apply(this, Z);
  }), Q("click", U, () => t.ongo(-1)), Q("click", V, () => t.ongo(1)), Q("click", j, function(...Z) {
    t.onflip?.apply(this, Z);
  }), S(e, l), Je();
}
nt(["click"]);
var ju = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Nu = /* @__PURE__ */ A('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Lu = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Iu = /* @__PURE__ */ A('<div class="panel svelte-1bn1j5r"><!></div>'), zu = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Fu = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Du = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), qu = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Bu = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Hu = /* @__PURE__ */ A('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Wu = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Yu = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"> </dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ku = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl>'), Uu = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Gu(e, t) {
  Xe(t, !0);
  let r = le(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), l = /* @__PURE__ */ X(Ue({})), i = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(""), o = /* @__PURE__ */ X("all"), d = /* @__PURE__ */ X([]), f = /* @__PURE__ */ X(0), _ = /* @__PURE__ */ X(
    !1
    // no ring until a key has been used
  ), h = /* @__PURE__ */ X(!1), p = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ X([]), y = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ X(0), m = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), z = /* @__PURE__ */ X(56);
  const R = /* @__PURE__ */ Y(() => io(n(s))), D = /* @__PURE__ */ Y(() => new Set([...n(R).values()].filter((k) => k.length > 1).map((k) => el(k).s))), U = /* @__PURE__ */ Y(() => hu(n(d), n(g))), ae = /* @__PURE__ */ Y(() => n(U).rows.filter((k) => k.top + k.height > n(m) - a && k.top < n(m) + n(T) + a)), se = /* @__PURE__ */ Y(() => {
    const k = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const P of n(s))
      n(l)[P.s] ? (k.keeping += 1, k.bytes += P.bytes, P.k === "video" && (k.videos += 1)) : P.old || (k.discarding += 1);
    return k;
  }), C = /* @__PURE__ */ Y(() => Qa(n(se).keeping - n(se).videos, n(se).videos)), N = /* @__PURE__ */ Y(() => Object.keys(es).map((k) => [k, tl(k, n(s), n(l)).length]));
  async function F() {
    try {
      b(s, (await Ut.shots()).shots), b(l, Object.fromEntries(n(s).map((k) => [k.s, k.keep])), !0), B(n(o)), b(i, !0);
    } catch (k) {
      b(c, k.message, !0);
    }
  }
  Zt(F);
  function B(k) {
    b(o, k, !0), b(d, tl(k, n(s), n(l))), b(f, 0), b(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function V(k) {
    for (const [P, H] of k) n(l)[P] = H;
    I = I.then(async () => {
      try {
        for (const P of [!0, !1]) {
          const H = k.filter((te) => te[1] === P).map((te) => te[0]);
          H.length && await Ut.choose(P ? "keep" : "discard", H);
        }
        b(c, "");
      } catch (P) {
        await F(), b(c, `That was not saved. ${P.message}`);
      }
    });
  }
  function J(k) {
    const P = k.filter(([H, te]) => n(l)[H.s] !== te).map(([H, te]) => [H.s, te]);
    return P.length ? (b(w, [
      ...n(w),
      P.map(([H, te]) => [H, !te])
    ]), V(P), !0) : !1;
  }
  function ne() {
    const k = n(w).at(-1);
    if (!k) return;
    b(w, n(w).slice(0, -1)), V(k);
    const P = n(d).findIndex((H) => H.s === k[0][0]);
    P >= 0 && ce(P);
  }
  const de = (k, P) => J(n(R).get(k).map((H) => [H, P]));
  function fe(k) {
    const P = el(n(R).get(k));
    J(n(R).get(k).map((H) => [H, H === P]));
  }
  function ve(k) {
    const P = [
      { label: "Open", run: () => b(h, !0) },
      {
        label: n(l)[k.s] ? "Discard" : "Keep",
        run: () => J([[k, !n(l)[k.s]]])
      }
    ];
    return n(R).get(k.g).length < 2 ? P : [
      ...P,
      {
        label: "Keep only the best alike",
        run: () => fe(k.g)
      },
      { label: "Keep all alike", run: () => de(k.g, !0) },
      { label: "Discard all alike", run: () => de(k.g, !1) }
    ];
  }
  async function ce(k) {
    b(f, Math.min(Math.max(k, 0), n(d).length - 1), !0), b(_, !0), await ca();
    const P = n(U).rows.find((te) => te.tiles?.some((W) => W.index === n(f)));
    if (!P) return;
    const H = n(z) + 30;
    P.top < scrollY ? scrollTo({ top: P.top - 12 }) : P.top + P.height + H > scrollY + innerHeight - 90 && scrollTo({ top: P.top + P.height + H - innerHeight + 90 });
  }
  function j(k) {
    if (n(p) || n(y) || !n(d).length || k.altKey || k.metaKey) return;
    const P = k.key.length === 1 ? k.key.toLowerCase() : k.key, H = n(d)[n(f)];
    if (k.ctrlKey) {
      if (P !== "z") return;
      ne();
    } else if (P.startsWith("Arrow")) {
      if (n(h) && (P === "ArrowUp" || P === "ArrowDown")) return;
      !n(_) && !n(h) ? ce($()) : ce(pu(n(U).rows, n(f), P));
    } else if (P === "Enter" || P === " ") {
      if (k.target.closest?.("button, a") && !n(h)) return;
      b(h, !n(h)), b(_, !0);
    } else if (P === "Escape") b(h, !1);
    else if (P === "?") b(p, "keys");
    else if (P === "u") ne();
    else if (P === "a") de(H.g, !0);
    else if (P === "b") fe(H.g);
    else if (P === "k") J([[H, !0]]);
    else if ((P === "x" || P === "Delete") && k.shiftKey) de(H.g, !1);
    else if (P === "x" || P === "Delete") {
      const te = n(l)[H.s];
      J([[H, !te]]), te && n(h) && ce(n(f) + 1);
    } else return;
    k.preventDefault();
  }
  function oe(k) {
    const P = k.filter((H) => n(d)[H].k === "video").length;
    return Qa(k.length - P, P);
  }
  function $() {
    return n(U).rows.find((P) => P.tiles?.some((H) => H.index !== void 0) && P.top >= scrollY)?.tiles.find((P) => P.index !== void 0).index ?? 0;
  }
  const ie = (k) => {
    const P = n(R).get(k.g).some((H) => H.twin);
    return k.size === 1 ? "Like one you have" : `${k.size} alike${P ? ", and like one you have" : ""}`;
  };
  var he = Uu();
  Mt("keydown", jt, j);
  var K = Fe(he);
  vo(K, {
    wide: !0,
    get height() {
      return n(z);
    },
    set height(k) {
      b(z, k, !0);
    },
    children: (k, P) => {
      var H = Tn(), te = Fe(H);
      Ke(te, 17, () => n(N), ([W, re]) => W, (W, re) => {
        var _e = /* @__PURE__ */ Y(() => gr(n(re), 2));
        let ye = () => n(_e)[0], me = () => n(_e)[1];
        var Ae = Tn(), Ce = Fe(Ae);
        {
          var Ie = (we) => {
            var Me = ju();
            let je;
            var dt = u(Me), Lt = v(dt), bt = u(Lt);
            L(
              (We) => {
                je = Pe(Me, 1, "menu", null, je, { on: n(o) === ye() }), E(dt, `${es[ye()].label ?? ""} `), E(bt, We);
              },
              [() => qe(me())]
            ), Q("click", Me, () => B(ye())), S(we, Me);
          };
          G(Ce, (we) => {
            (me() || ye() === "all" || ye() === n(o)) && we(Ie);
          });
        }
        S(W, Ae);
      }), S(k, H);
    },
    $$slots: { default: !0 }
  });
  var ue = v(K, 2);
  let Ee;
  var Z = u(ue);
  let pe;
  Ke(Z, 21, () => n(ae), (k) => k.top, (k, P) => {
    var H = Tn(), te = Fe(H);
    {
      var W = (_e) => {
        var ye = Fu();
        let me;
        var Ae = u(ye);
        Ke(Ae, 17, () => n(P).panels, (Ie) => Ie.x, (Ie, we) => {
          var Me = Iu();
          let je;
          var dt = u(Me);
          {
            var Lt = (bt) => {
              var We = Lu(), Ye = Fe(We), Pt = u(Ye), cn = v(Ye, 2);
              {
                var Er = (un) => {
                  var Bn = Nu(), $t = Fe(Bn), Ht = v($t, 2), Tr = v(Ht, 2);
                  Q("click", $t, () => fe(n(we).g)), Q("click", Ht, () => de(n(we).g, !0)), Q("click", Tr, () => de(n(we).g, !1)), S(un, Bn);
                };
                G(cn, (un) => {
                  n(we).size > 1 && un(Er);
                });
              }
              L((un) => E(Pt, un), [() => ie(n(we))]), S(bt, We);
            };
            G(dt, (bt) => {
              n(we).label && bt(Lt);
            });
          }
          L(() => je = ft(Me, "", je, {
            left: `${n(we).x ?? ""}px`,
            width: `${n(we).w ?? ""}px`,
            height: `${n(we).h ?? ""}px`
          })), S(Ie, Me);
        });
        var Ce = v(Ae, 2);
        Ke(Ce, 17, () => n(P).tiles, (Ie) => Ie.twin ? `twin ${Ie.x}` : n(d)[Ie.index].s, (Ie, we) => {
          var Me = Tn(), je = Fe(Me);
          {
            var dt = (bt) => {
              var We = zu();
              let Ye;
              var Pt = u(We);
              L(() => {
                Ye = ft(We, "", Ye, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), Se(Pt, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), S(bt, We);
            }, Lt = (bt) => {
              const We = /* @__PURE__ */ Y(() => n(d)[n(we).index]);
              {
                let Ye = /* @__PURE__ */ Y(() => n(D).has(n(We).s)), Pt = /* @__PURE__ */ Y(() => n(_) && n(f) === n(we).index);
                mu(bt, {
                  get shot() {
                    return n(We);
                  },
                  get box() {
                    return n(we);
                  },
                  get kept() {
                    return n(l)[n(We).s];
                  },
                  get best() {
                    return n(Ye);
                  },
                  get focused() {
                    return n(Pt);
                  },
                  onopen: () => {
                    b(f, n(we).index, !0), b(h, !0);
                  },
                  onflip: () => J([[n(We), !n(l)[n(We).s]]]),
                  onmenu: (cn) => {
                    cn.preventDefault(), b(f, n(we).index, !0), b(y, { x: cn.clientX, y: cn.clientY, shot: n(We) });
                  }
                });
              }
            };
            G(je, (bt) => {
              n(we).twin ? bt(dt) : bt(Lt, -1);
            });
          }
          S(Ie, Me);
        }), L(() => me = ft(ye, "", me, {
          top: `${n(P).top ?? ""}px`,
          height: `${n(P).height ?? ""}px`
        })), S(_e, ye);
      }, re = (_e) => {
        var ye = Du();
        let me;
        var Ae = u(ye), Ce = v(Ae), Ie = u(Ce);
        L(
          (we, Me) => {
            me = ft(ye, "", me, { top: `${n(P).top ?? ""}px` }), E(Ae, `${we ?? ""} `), E(Ie, Me);
          },
          [
            () => Ja(n(P).day),
            () => oe(n(P).indices)
          ]
        ), S(_e, ye);
      };
      G(te, (_e) => {
        n(P).tiles ? _e(W) : _e(re, -1);
      });
    }
    S(k, H);
  });
  var ge = v(Z, 2);
  {
    var Te = (k) => {
      var P = qu(), H = u(P);
      L(() => E(H, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(k, P);
    };
    G(ge, (k) => {
      n(i) && !n(d).length && k(Te);
    });
  }
  var Re = v(ue, 2), Ne = u(Re);
  {
    var rt = (k) => {
      var P = Bu(), H = u(P);
      L(() => E(H, n(c) || r())), S(k, P);
    };
    G(Ne, (k) => {
      (n(c) || r()) && k(rt);
    });
  }
  var Oe = v(Ne, 2), xe = u(Oe), be = v(u(xe)), Be = u(be), Le = v(be, 4);
  let Ge;
  var at = u(Le), ct = v(xe, 2), Ze = v(ct, 2), vt = v(Ze, 2), $e = v(vt, 2), Ve = u($e);
  pn(Oe, (k) => gn?.(k));
  var Qe = v(Re, 2);
  {
    var St = (k) => {
      {
        let P = /* @__PURE__ */ Y(() => ve(n(y).shot));
        ao(k, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(P);
          },
          onclose: () => b(y, null)
        });
      }
    };
    G(Qe, (k) => {
      n(y) && k(St);
    });
  }
  var ht = v(Qe, 2);
  {
    var Et = (k) => {
      {
        let P = /* @__PURE__ */ Y(() => n(D).has(n(d)[n(f)].s)), H = /* @__PURE__ */ Y(() => n(R).get(n(d)[n(f)].g).length);
        Cu(k, {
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
            return n(P);
          },
          get groupSize() {
            return n(H);
          },
          ongo: (te) => ce(n(f) + te),
          onflip: () => J([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => fe(n(d)[n(f)].g),
          onclose: () => b(h, !1)
        });
      }
    };
    G(ht, (k) => {
      n(h) && n(d)[n(f)] && k(Et);
    });
  }
  var ut = v(ht, 2);
  {
    var O = (k) => {
      {
        let P = /* @__PURE__ */ Y(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), H = /* @__PURE__ */ Y(() => n(C) ? "Add to library" : "Finish");
        Na(k, {
          get title() {
            return n(P);
          },
          get yes() {
            return n(H);
          },
          onno: () => b(p, ""),
          onyes: async () => {
            b(p, ""), await I, t.onadd();
          },
          children: (te, W) => {
            var re = Hu(), _e = u(re);
            {
              var ye = (we) => {
                var Me = En();
                L((je) => E(Me, `${je ?? ""} will be copied into the library.`), [() => xt(n(se).bytes)]), S(we, Me);
              };
              G(_e, (we) => {
                n(C) && we(ye);
              });
            }
            var me = v(_e, 2);
            {
              var Ae = (we) => {
                var Me = En();
                L((je) => E(Me, `The ${je ?? ""} discarded will be remembered as turned down.`), [() => qe(n(se).discarding)]), S(we, Me);
              };
              G(me, (we) => {
                n(se).discarding && we(Ae);
              });
            }
            var Ce = v(me, 2), Ie = u(Ce);
            L(() => E(Ie, t.batch.source)), S(te, re);
          },
          $$slots: { default: !0 }
        });
      }
    }, x = (k) => {
      Na(k, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(p, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (P, H) => {
          var te = Wu();
          S(P, te);
        },
        $$slots: { default: !0 }
      });
    }, q = (k) => {
      Na(k, {
        title: "Keys",
        yes: "Got it",
        onno: () => b(p, ""),
        onyes: () => b(p, ""),
        children: (P, H) => {
          var te = Ku();
          Ke(
            te,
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
            ([W, re]) => W,
            (W, re) => {
              var _e = /* @__PURE__ */ Y(() => gr(re, 2));
              let ye = () => n(_e)[0], me = () => n(_e)[1];
              var Ae = Yu(), Ce = Fe(Ae), Ie = u(Ce), we = v(Ce, 2), Me = u(we);
              L(() => {
                E(Ie, ye()), E(Me, me());
              }), S(W, Ae);
            }
          ), S(P, te);
        },
        $$slots: { default: !0 }
      });
    };
    G(ut, (k) => {
      n(p) === "add" ? k(O) : n(p) === "cancel" ? k(x, 1) : n(p) === "keys" && k(q, 2);
    });
  }
  L(
    (k, P) => {
      Ee = ft(ue, "", Ee, { "padding-top": `${n(z) + 30}px` }), pe = ft(Z, "", pe, { height: `${n(U).height ?? ""}px` }), E(Be, k), Ge = Pe(Le, 1, "svelte-1bn1j5r", null, Ge, { some: n(se).discarding }), E(at, P), ct.disabled = !n(w).length, $e.disabled = !n(i), E(Ve, n(C) ? `Add ${n(C)}` : "Finish");
    },
    [
      () => qe(n(se).keeping),
      () => qe(n(se).discarding)
    ]
  ), Lc("y", () => n(m), (k) => b(m, k, !0)), eo("innerHeight", (k) => b(T, k, !0)), qr(Z, "clientWidth", (k) => b(g, k)), Q("click", ct, ne), Q("click", Ze, () => b(p, "keys")), Q("click", vt, () => b(p, "cancel")), Q("click", $e, () => b(p, "add")), S(e, he), Je();
}
nt(["click"]);
var Vu = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Xu = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Ju = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Qu = /* @__PURE__ */ A(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Zu(e, t) {
  Xe(t, !0);
  let r = le(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(Ue([])), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X("");
  async function o() {
    b(s, (await Ut.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Zt(() => {
    o();
    const D = setInterval(o, 4e3);
    return () => clearInterval(D);
  });
  async function d() {
    b(l, !0), b(c, "");
    try {
      b(a, (await Ut.pick()).path ?? n(a), !0);
    } catch (D) {
      b(c, D.message, !0);
    } finally {
      b(l, !1);
    }
  }
  async function f(D) {
    b(i, !0), await t.onscan(D), b(i, !1);
  }
  var _ = Qu(), h = v(u(_), 4);
  Ke(
    h,
    17,
    () => n(s),
    (D) => D.path,
    (D, U) => {
      var ae = Vu(), se = v(u(ae), 2), C = u(se), N = v(C), F = u(N), B = v(se, 2), I = u(B);
      L(
        (V) => {
          ae.disabled = n(i), E(C, `${(n(U).label || "Card") ?? ""} `), E(F, n(U).path), E(I, `${V ?? ""} on it`);
        },
        [() => xt(n(U).used)]
      ), Q("click", ae, () => f(n(U).path)), S(D, ae);
    },
    (D) => {
      var U = Xu();
      S(D, U);
    }
  );
  var p = v(h, 2), w = u(p);
  Ri(w);
  var y = v(w, 2), g = u(y), m = v(y, 2), T = u(m), z = v(p, 2);
  {
    var R = (D) => {
      var U = Ju(), ae = u(U);
      L(() => E(ae, n(c) || r())), S(D, U);
    };
    G(z, (D) => {
      (n(c) || r()) && D(R);
    });
  }
  L(
    (D) => {
      y.disabled = n(l), E(g, n(l) ? "Choosing…" : "Browse…"), m.disabled = D, E(T, n(i) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(i)]
  ), Mt("submit", p, (D) => {
    D.preventDefault(), f(n(a));
  }), $l(w, () => n(a), (D) => b(a, D)), Q("click", y, d), S(e, _), Je();
}
nt(["click"]);
var $u = /* @__PURE__ */ A('<p class="source mono svelte-1p70u5a"> </p>'), ed = /* @__PURE__ */ A("<p>Cancelling…</p>"), td = /* @__PURE__ */ A('<span class="figures svelte-1p70u5a"> </span>'), nd = /* @__PURE__ */ A('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), rd = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), ad = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), sd = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), ld = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button>Stop</button></footer>'), od = /* @__PURE__ */ A("<button>Cancel this import</button>"), id = /* @__PURE__ */ A('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), cd = /* @__PURE__ */ A('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ud = /* @__PURE__ */ A('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function dd(e, t) {
  Xe(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), i = /* @__PURE__ */ Y(() => t.batch?.progress ?? null), c = /* @__PURE__ */ Y(() => n(l).indexOf(n(i)?.step)), o = /* @__PURE__ */ Y(() => n(i)?.step === "reading" || n(i)?.step === "copying"), d = (R) => n(o) ? xt(R) : qe(R), f = /* @__PURE__ */ Y(() => n(i)?.total ? Math.min(n(i).done / n(i).total, 1) : null);
  var _ = ud(), h = u(_), p = u(h), w = u(p), y = v(p, 2);
  {
    var g = (R) => {
      var D = $u(), U = u(D);
      L(() => E(U, t.batch.source)), S(R, D);
    };
    G(y, (R) => {
      t.batch && R(g);
    });
  }
  var m = v(h, 2);
  {
    var T = (R) => {
      var D = ed();
      S(R, D);
    }, z = (R) => {
      var D = cd(), U = Fe(D);
      Ke(U, 22, () => n(l), (B) => B, (B, I, V) => {
        var J = rd(), ne = Fe(J);
        let de;
        var fe = u(ne), ve = u(fe), ce = v(fe, 2), j = u(ce), oe = v(ce, 2);
        {
          var $ = (K) => {
            var ue = td(), Ee = u(ue);
            L((Z, pe) => E(Ee, `${Z ?? ""} of ${pe ?? ""}`), [
              () => d(n(i).done),
              () => d(n(i).total)
            ]), S(K, ue);
          };
          G(oe, (K) => {
            n(V) === n(c) && n(i).total && K($);
          });
        }
        var ie = v(ne, 2);
        {
          var he = (K) => {
            var ue = nd(), Ee = Fe(ue);
            let Z;
            var pe = u(Ee);
            let ge;
            var Te = v(Ee, 2), Re = u(Te);
            L(
              (Ne) => {
                Z = Pe(Ee, 1, "track svelte-1p70u5a", null, Z, { unknown: n(f) === null }), ge = ft(pe, "", ge, { width: `${(n(f) ?? 0.3) * 100}%` }), E(Re, `${Ne ?? ""} `);
              },
              [() => Bc(n(i).left)]
            ), S(K, ue);
          };
          G(ie, (K) => {
            n(V) === n(c) && t.running && K(he);
          });
        }
        L(() => {
          de = Pe(ne, 1, "svelte-1p70u5a", null, de, { done: n(V) < n(c), now: n(V) === n(c) }), E(ve, n(V) < n(c) ? "✓" : ""), E(j, r[I]);
        }), S(B, J);
      });
      var ae = v(U, 2);
      {
        var se = (B) => {
          var I = sd(), V = u(I), J = u(V), ne = u(J), de = v(J), fe = u(de), ve = v(V, 2);
          Ke(ve, 17, () => a, ([ce, j]) => ce, (ce, j) => {
            var oe = /* @__PURE__ */ Y(() => gr(n(j), 2));
            let $ = () => n(oe)[0], ie = () => n(oe)[1];
            var he = Tn(), K = Fe(he);
            {
              var ue = (Ee) => {
                var Z = ad(), pe = u(Z), ge = u(pe), Te = v(pe), Re = u(Te);
                L(
                  (Ne) => {
                    Pe(Z, 1, Tc($()), "svelte-1p70u5a"), E(ge, Ne), E(Re, ie());
                  },
                  [() => qe(t.batch.counts[$()] ?? 0)]
                ), S(Ee, Z);
              };
              G(K, (Ee) => {
                (t.batch.counts[$()] || $() === "new") && Ee(ue);
              });
            }
            S(ce, he);
          }), L(
            (ce, j) => {
              E(ne, ce), E(fe, `found, ${j ?? ""}`);
            },
            [
              () => qe(t.batch.files),
              () => xt(t.batch.bytes)
            ]
          ), S(B, I);
        };
        G(ae, (B) => {
          t.batch && !n(s) && t.batch.files && B(se);
        });
      }
      var C = v(ae, 2);
      {
        var N = (B) => {
          var I = ld(), V = v(u(I), 2);
          Q("click", V, function(...J) {
            t.onstop?.apply(this, J);
          }), S(B, I);
        }, F = (B) => {
          var I = id(), V = Fe(I), J = u(V), ne = v(V, 2), de = u(ne), fe = v(de, 2);
          {
            var ve = (ce) => {
              var j = od();
              Q("click", j, function(...oe) {
                t.oncancel?.apply(this, oe);
              }), S(ce, j);
            };
            G(fe, (ce) => {
              n(s) || ce(ve);
            });
          }
          L(() => E(J, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", de, function(...ce) {
            t.oncontinue?.apply(this, ce);
          }), S(B, I);
        };
        G(C, (B) => {
          t.running ? B(N) : B(F, -1);
        });
      }
      S(R, D);
    };
    G(m, (R) => {
      t.running === "drop" ? R(T) : R(z, -1);
    });
  }
  L(() => E(w, n(s) ? "Adding your photos" : "Looking for new photos")), S(e, _), Je();
}
nt(["click"]);
var fd = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), vd = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), hd = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function pd(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ X(Ue(localStorage.getItem(s)));
  const i = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), c = /* @__PURE__ */ Y(() => !n(i) || n(i).phase === "done" && n(l) === n(i).created_at ? "start" : n(i).phase);
  async function o() {
    try {
      b(r, await Ut.status(), !0), b(a, "");
    } catch (y) {
      b(a, y.message, !0);
    }
  }
  async function d(y) {
    try {
      await y(), await o();
    } catch (g) {
      await o(), b(a, g.message, !0);
    }
  }
  Zt(() => {
    document.title = "Add photos";
    let y = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), y = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(y);
  });
  function f() {
    b(l, n(i).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = Tn(), h = Fe(_);
  {
    var p = (y) => {
      {
        let g = /* @__PURE__ */ Y(() => n(r).error || n(a));
        Gu(y, {
          get batch() {
            return n(i);
          },
          onadd: () => d(Ut.add),
          oncancel: () => d(Ut.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, w = (y) => {
      var g = hd(), m = Fe(g);
      vo(m, {});
      var T = v(m, 2), z = u(T);
      {
        var R = (C) => {
          var N = fd(), F = u(N);
          L(() => E(F, n(a) || "Loading…")), S(C, N);
        }, D = (C) => {
          var N = vd();
          S(C, N);
        }, U = (C) => {
          {
            let N = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            Zu(C, {
              onscan: (F) => d(() => Ut.scan(F)),
              get error() {
                return n(N);
              }
            });
          }
        }, ae = (C) => {
          Vc(C, {
            get batch() {
              return n(i);
            },
            onread: f
          });
        }, se = (C) => {
          {
            let N = /* @__PURE__ */ Y(() => n(c) === "start" ? null : n(i)), F = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            dd(C, {
              get batch() {
                return n(N);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => d(Ut.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Ut.add() : Ut.scan()),
              oncancel: () => d(Ut.drop)
            });
          }
        };
        G(z, (C) => {
          n(r) === null ? C(R) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? C(U, 2) : n(c) === "done" && !n(r).running ? C(ae, 3) : C(se, -1) : C(D, 1);
        });
      }
      S(y, g);
    };
    G(h, (y) => {
      n(c) === "review" && !n(r).running ? y(p) : y(w, -1);
    });
  }
  S(e, _), Je();
}
const kr = "G:\\photos", nl = [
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
      value: t ? `${kr}\\${t}\\${e.key}` : `${kr}\\${e.key}`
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
function ho(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = kr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function _s(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function gd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function _d(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function po(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && _d(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var bd = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), md = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), wd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), yd = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), kd = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), xd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), Sd = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Ed(e, t) {
  Xe(t, !0);
  let r = le(t, "counts", 3, null), a = le(t, "files", 3, null), s = le(t, "filesAt", 3, null), l = le(t, "stale", 3, !1), i = le(t, "candidate", 3, null), c = le(t, "busy", 3, !1);
  const o = /* @__PURE__ */ Y(() => r() && i() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = Sd(), f = u(d);
  let _;
  var h = v(u(f), 2);
  {
    var p = (C) => {
      var N = md(), F = Fe(N), B = u(F), I = u(B), V = v(B, 2), J = u(V), ne = v(V, 4), de = u(ne), fe = v(ne, 2), ve = u(fe), ce = v(F, 2);
      {
        var j = (oe) => {
          var $ = bd(), ie = v(u($), 2), he = u(ie), K = v(ie, 2), ue = u(K), Ee = v(K, 4), Z = u(Ee), pe = v(Ee, 2), ge = u(pe), Te = v(pe, 2), Re = u(Te);
          L(
            (Ne, rt, Oe, xe, be) => {
              E(he, `kept ${Ne ?? ""}`), E(ue, rt), E(Z, `excluded ${Oe ?? ""}`), E(ge, xe), E(Re, `${n(o) >= 0 ? "+" : ""}${be ?? ""} excluded`);
            },
            [
              () => qe(r().candidate_kept_paths),
              () => xt(r().candidate_kept_bytes),
              () => qe(r().candidate_excluded_paths),
              () => xt(r().candidate_excluded_bytes),
              () => qe(n(o))
            ]
          ), S(oe, $);
        };
        G(ce, (oe) => {
          i() && oe(j);
        });
      }
      L(
        (oe, $, ie, he) => {
          E(I, `kept ${oe ?? ""}`), E(J, $), E(de, `excluded ${ie ?? ""}`), E(ve, he);
        },
        [
          () => qe(r().kept_paths),
          () => xt(r().kept_bytes),
          () => qe(r().excluded_paths),
          () => xt(r().excluded_bytes)
        ]
      ), S(C, N);
    }, w = (C) => {
      var N = wd();
      S(C, N);
    };
    G(h, (C) => {
      r() ? C(p) : C(w, -1);
    });
  }
  var y = v(f, 2);
  let g;
  var m = u(y), T = v(u(m), 3), z = u(T), R = v(T, 2);
  {
    var D = (C) => {
      var N = yd();
      S(C, N);
    };
    G(R, (C) => {
      l() && a() && a() !== "loading" && C(D);
    });
  }
  var U = v(m, 2);
  {
    var ae = (C) => {
      var N = kd(), F = Fe(N);
      let B;
      var I = u(F), V = u(I), J = v(I, 2), ne = u(J), de = v(J, 4), fe = u(de), ve = v(de, 2), ce = u(ve), j = v(F, 2), oe = u(j);
      L(
        ($, ie, he, K) => {
          B = Pe(F, 1, "line svelte-1vgp6n7", null, B, { outdated: l() }), E(V, `kept ${$ ?? ""}`), E(ne, ie), E(fe, `excluded ${he ?? ""}`), E(ce, K), E(oe, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => qe(a().kept_files),
          () => xt(a().kept_bytes),
          () => qe(a().excluded_files),
          () => xt(a().excluded_bytes)
        ]
      ), S(C, N);
    }, se = (C) => {
      var N = xd(), F = u(N);
      L(() => E(F, a() === "loading" ? "counting…" : "not counted yet")), S(C, N);
    };
    G(U, (C) => {
      a() && a() !== "loading" ? C(ae) : C(se, -1);
    });
  }
  L(() => {
    _ = Pe(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Pe(y, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), T.disabled = a() === "loading", E(z, a() === "loading" ? "counting…" : "recount");
  }), Q("click", T, function(...C) {
    t.onfiles?.apply(this, C);
  }), S(e, d), Je();
}
nt(["click"]);
let rl = "";
var Td = /* @__PURE__ */ A('<span class="badge"> </span>'), Md = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ad = /* @__PURE__ */ A('<button class="link">Clear</button>'), Pd = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Rd = /* @__PURE__ */ A('<span class="n"> </span>'), Od = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Cd = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), jd = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Nd = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Ld(e, t) {
  Xe(t, !0);
  let r = le(t, "dimensions", 19, () => []), a = le(t, "filters", 19, () => ({})), s = le(t, "photos", 3, null), l = le(t, "onfilter", 3, () => {
  }), i = le(t, "onclear", 3, () => {
  });
  const c = 12;
  let o = /* @__PURE__ */ X(Ue(rl)), d = /* @__PURE__ */ X("");
  const f = (N) => a()[N] ?? [], _ = /* @__PURE__ */ Y(() => r().some((N) => f(N.name).length > 0)), h = /* @__PURE__ */ Y(() => r().find((N) => N.name === n(o)) ?? r().find((N) => f(N.name).length > 0) ?? r()[0]), p = /* @__PURE__ */ Y(() => n(d).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ Y(() => (n(h)?.options ?? []).filter((N) => n(p).every((F) => N.label.toLowerCase().includes(F))));
  function y(N) {
    b(o, rl = N, !0), b(d, "");
  }
  function g(N) {
    const F = f(n(h).name);
    l()(n(h).name, F.includes(N) ? F.filter((B) => B !== N) : [...F, N]);
  }
  var m = Nd(), T = Fe(m), z = u(T);
  Ke(z, 21, r, (N) => N.name, (N, F) => {
    const B = /* @__PURE__ */ Y(() => f(n(F).name).length);
    var I = Md();
    let V;
    var J = u(I), ne = u(J), de = v(J, 2);
    {
      var fe = (ve) => {
        var ce = Td(), j = u(ce);
        L(() => E(j, n(B))), S(ve, ce);
      };
      G(de, (ve) => {
        n(B) && ve(fe);
      });
    }
    L(() => {
      V = Pe(I, 1, "item kind svelte-19tg5h7", null, V, { here: n(F) === n(h) }), Se(I, "aria-selected", n(F) === n(h)), Se(I, "data-current", n(F) === n(h)), E(ne, n(F).title);
    }), Q("click", I, () => y(n(F).name)), S(N, I);
  });
  var R = v(z, 2);
  {
    var D = (N) => {
      var F = jd(), B = u(F), I = u(B), V = u(I), J = v(I, 2);
      {
        var ne = (j) => {
          var oe = Ad();
          Q("click", oe, () => l()(n(h).name, [])), S(j, oe);
        }, de = /* @__PURE__ */ Y(() => f(n(h).name).length);
        G(J, (j) => {
          n(de) && j(ne);
        });
      }
      var fe = v(B, 2);
      {
        var ve = (j) => {
          var oe = Pd();
          L(() => Se(oe, "aria-label", `Search ${n(h).title ?? ""}`)), $l(oe, () => n(d), ($) => b(d, $)), S(j, oe);
        };
        G(fe, (j) => {
          n(h).options.length > c && j(ve);
        });
      }
      var ce = v(fe, 2);
      Ke(
        ce,
        21,
        () => n(w),
        (j) => j.value,
        (j, oe) => {
          const $ = /* @__PURE__ */ Y(() => f(n(h).name).includes(n(oe).value));
          var ie = Od();
          let he;
          var K = v(u(ie), 2), ue = u(K), Ee = v(K, 2);
          {
            var Z = (pe) => {
              var ge = Rd(), Te = u(ge);
              L((Re) => E(Te, Re), [() => qe(n(oe).count)]), S(pe, ge);
            };
            G(Ee, (pe) => {
              n(oe).count !== null && pe(Z);
            });
          }
          L(() => {
            he = Pe(ie, 1, "item", null, he, { on: n($) }), Se(ie, "aria-checked", n($)), Se(ie, "title", n(oe).label), E(ue, n(oe).label);
          }), Q("click", ie, () => g(n(oe).value)), S(j, ie);
        },
        (j) => {
          var oe = Cd(), $ = u(oe);
          L(() => E($, n(d) ? "No match" : "Nothing here")), S(j, oe);
        }
      ), L(() => {
        Se(F, "aria-label", n(h).title), E(V, n(h).title);
      }), S(N, F);
    };
    G(R, (N) => {
      n(h) && N(D);
    });
  }
  var U = v(T, 2), ae = u(U), se = u(ae), C = v(ae, 2);
  L(
    (N) => {
      E(se, N), C.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${qe(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", C, () => i()()), S(e, m), Je();
}
nt(["click"]);
var Id = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function La(e, t) {
  Xe(t, !0);
  let r = le(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  Zt(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Id();
  let l;
  var i = u(s);
  ds(i, () => t.children), Rn(s, (c) => b(a, c), () => n(a)), pn(s, (c) => gn?.(c)), L(() => {
    Se(s, "aria-label", t.label), l = ft(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    ro?.apply(this, c);
  }), da(1, s, () => va, () => ({ duration: 180 })), da(2, s, () => va, () => ({ duration: 110 })), S(e, s), Je();
}
nt(["keydown"]);
const go = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ia = { on: !0, look: bs[0].value, level: null };
function zd(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Ia };
  }
  return t === null || typeof t != "object" ? { ...Ia } : {
    on: t.on !== !1,
    look: bs.some((r) => r.value === t.look) ? t.look : Ia.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Fd() {
  return zd(localStorage.getItem(go));
}
function al({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(go, JSON.stringify(a)), a;
}
function Dd(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var qd = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Bd = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Hd = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Wd = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Yd = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Kd = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Ud = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Gd(e, t) {
  Xe(t, !0);
  let r = le(t, "offered", 3, null), a = le(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(t, "none", 3, !1), l = le(t, "onstack", 3, () => {
  });
  const i = /* @__PURE__ */ Y(() => r()?.levels ?? []), c = /* @__PURE__ */ Y(() => t.stacking.level ?? r()?.default);
  let o = /* @__PURE__ */ X(null);
  function d(z) {
    const R = { ...t.stacking, ...z };
    a().stacks > 0 ? b(o, R, !0) : l()(R);
  }
  function f(z) {
    z !== n(c) && d({ level: z === r().default ? null : z });
  }
  var _ = Ud(), h = u(_), p = v(u(h), 2);
  let w;
  var y = v(h, 2);
  {
    var g = (z) => {
      var R = Yd(), D = Fe(R), U = v(u(D), 2);
      Ke(U, 21, () => bs, (F) => F.value, (F, B) => {
        var I = qd();
        let V;
        var J = u(I), ne = v(J);
        L(() => {
          V = Pe(I, 1, "look svelte-qfl0n1", null, V, { on: t.stacking.look === n(B).value }), Se(I, "aria-checked", t.stacking.look === n(B).value), Pe(J, 1, `mini ${n(B).value ?? ""}`, "svelte-qfl0n1"), E(ne, ` ${n(B).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(B).value })), S(F, I);
      });
      var ae = v(D, 2);
      {
        var se = (F) => {
          var B = Hd(), I = v(u(B), 2);
          Ke(I, 21, () => n(i), (V) => V.value, (V, J) => {
            var ne = Bd();
            let de;
            var fe = u(ne);
            L(() => {
              de = Pe(ne, 1, "segment svelte-qfl0n1", null, de, { on: n(J).value === n(c) }), Se(ne, "aria-checked", n(J).value === n(c)), E(fe, n(J).label);
            }), Q("click", ne, () => f(n(J).value)), S(V, ne);
          }), S(F, B);
        };
        G(ae, (F) => {
          n(i).length && F(se);
        });
      }
      var C = v(ae, 2);
      {
        var N = (F) => {
          var B = Wd();
          S(F, B);
        };
        G(C, (F) => {
          s() && F(N);
        });
      }
      S(z, R);
    };
    G(y, (z) => {
      t.stacking.on && z(g);
    });
  }
  var m = v(y, 2);
  {
    var T = (z) => {
      var R = Kd(), D = u(R), U = u(D), ae = v(D, 2), se = u(ae), C = v(se, 2);
      L(
        (N) => E(U, `This clears your selection of ${N ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => qe(a().photos)]
      ), Q("click", se, () => b(o, null)), Q("click", C, () => {
        const N = n(o);
        b(o, null), l()(N);
      }), S(z, R);
    };
    G(m, (z) => {
      n(o) && z(T);
    });
  }
  L(() => {
    Se(h, "aria-checked", t.stacking.on), w = Pe(p, 1, "switch svelte-qfl0n1", null, w, { on: t.stacking.on });
  }), Q("click", h, () => d({ on: !t.stacking.on })), S(e, _), Je();
}
nt(["click"]);
var ll = /* @__PURE__ */ A('<span class="badge"> </span>'), Vd = /* @__PURE__ */ A("Filters<!>", 1), Xd = /* @__PURE__ */ A("Stacks<!>", 1), Jd = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Qd = /* @__PURE__ */ A('<span class="spin svelte-zne36e" aria-label="loading"></span>'), Zd = /* @__PURE__ */ A('<button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), $d = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), ef = /* @__PURE__ */ A('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), tf = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), nf = /* @__PURE__ */ A('<button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button>', 1), rf = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), af = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), sf = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), lf = /* @__PURE__ */ A('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), of = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass lifts tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass lifts bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function cf(e, t) {
  Xe(t, !0);
  const r = (x, q = fn, k) => {
    let P = /* @__PURE__ */ rs(() => Ko(k?.(), !1));
    var H = Jd();
    let te;
    var W = u(H);
    {
      var re = (me) => {
        var Ae = En();
        L(() => E(Ae, n(de))), S(me, Ae);
      }, _e = (me) => {
        var Ae = Vd(), Ce = v(Fe(Ae));
        {
          var Ie = (we) => {
            var Me = ll(), je = u(Me);
            L(() => E(je, n(fe))), S(we, Me);
          };
          G(Ce, (we) => {
            n(fe) && we(Ie);
          });
        }
        S(me, Ae);
      }, ye = (me) => {
        var Ae = Xd(), Ce = v(Fe(Ae));
        {
          var Ie = (we) => {
            var Me = ll(), je = u(Me);
            L((dt) => E(je, dt), [() => qe(c())]), S(we, Me);
          };
          G(Ce, (we) => {
            i().on && c() !== null && we(Ie);
          });
        }
        S(me, Ae);
      };
      G(W, (me) => {
        q() === "sort" ? me(re) : q() === "filters" ? me(_e, 1) : me(ye, -1);
      });
    }
    L(() => {
      te = Pe(H, 1, "menu svelte-zne36e", null, te, { open: n(C) === q(), on: n(P) }), Se(H, "aria-expanded", n(C) === q());
    }), Q("click", H, (me) => ie(q(), me)), S(x, H);
  };
  let a = le(t, "facets", 3, null), s = le(t, "filters", 19, () => ({})), l = le(t, "sort", 3, "newest"), i = le(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = le(t, "total", 3, null), o = le(t, "tiles", 3, null), d = le(t, "loading", 3, !1), f = le(t, "day", 3, null), _ = le(t, "selecting", 3, !1), h = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = le(t, "onfilter", 3, () => {
  }), w = le(t, "onsort", 3, () => {
  }), y = le(t, "onstack", 3, () => {
  }), g = le(t, "onclear", 3, () => {
  }), m = le(t, "onday", 3, () => {
  }), T = le(t, "onleaveday", 3, () => {
  }), z = le(t, "onselecting", 3, () => {
  }), R = le(t, "onshare", 3, () => {
  }), D = le(t, "ondeselect", 3, () => {
  }), U = le(t, "onstackthese", 3, null), ae = le(t, "fixing", 3, !1), se = le(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), N = /* @__PURE__ */ X(Ue(ps())), F = /* @__PURE__ */ X(null), B = /* @__PURE__ */ X(0), I = /* @__PURE__ */ X(null);
  const V = /* @__PURE__ */ Y(() => o() ?? c()), J = /* @__PURE__ */ Y(() => (a()?.dimensions ?? []).filter((x) => x.options.length > 0 || s()[x.name]?.length)), ne = /* @__PURE__ */ Y(() => a()?.sorts ?? []), de = /* @__PURE__ */ Y(() => n(ne).find((x) => x.value === l())?.label ?? l()), fe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((x, q) => x + q.length, 0)), ve = /* @__PURE__ */ Y(() => n(J).flatMap((x) => (s()[x.name] ?? []).map((q) => ({
    dimension: x.name,
    value: q,
    title: x.title,
    label: x.options.find((k) => k.value === q)?.label ?? String(q)
  }))));
  function ce(x) {
    p()(x.dimension, s()[x.dimension].filter((q) => q !== x.value));
  }
  const j = { sort: 216, filters: 540, stacks: 304 }, oe = /* @__PURE__ */ Y(() => Math.min(j[n(C)] ?? 0, n(B))), $ = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(B) - n(oe))));
  function ie(x, q) {
    b(I, q.currentTarget, !0), b(C, n(C) === x ? "" : x, !0);
  }
  function he() {
    b(C, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function K(x) {
    x.key === "Escape" && n(C) && he();
  }
  function ue(x) {
    n(C) && !x.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  function Ee(x) {
    n(C) && !x.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  wt(() => {
    f()?.day, b(C, "");
  }), Zt(() => {
    const x = new ResizeObserver(([q]) => {
      const k = Math.round(q.borderBoxSize?.[0]?.blockSize ?? q.contentRect.height);
      document.documentElement.style.setProperty("--header-h", k + "px");
    });
    return x.observe(n(F)), () => {
      x.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Z = of();
  Mt("keydown", jt, K), Mt("pointerdown", jt, ue), Mt("focusin", jt, Ee);
  var pe = Fe(Z), ge = u(pe), Te = u(ge), Re = u(Te), Ne = u(Re), rt = v(Re, 2), Oe = u(rt), xe = v(rt, 2);
  {
    var be = (x) => {
      var q = Qd();
      S(x, q);
    };
    G(xe, (x) => {
      d() && x(be);
    });
  }
  pn(Te, (x) => gn?.(x));
  var Be = v(ge, 2), Le = u(Be), Ge = u(Le);
  {
    var at = (x) => {
      var q = Zd(), k = Fe(q), P = v(k, 2), H = u(P), te = v(H, 2), W = u(te), re = u(W), _e = v(W, 2), ye = u(_e), me = v(te, 2), Ae = v(P, 2);
      r(Ae, () => "stacks", () => i().on), L(
        (Ce, Ie, we, Me) => {
          Se(H, "title", Ce), H.disabled = !f().previous, E(re, Ie), E(ye, we), Se(me, "title", Me), me.disabled = !f().next;
        },
        [
          () => f().previous ? hr(f().previous) : "No earlier photos",
          () => hr(f().day),
          () => hr(f().day, "short"),
          () => f().next ? hr(f().next) : "No later photos"
        ]
      ), Q("click", k, () => T()()), Q("click", H, () => m()(f().previous)), Q("click", me, () => m()(f().next)), S(x, q);
    }, ct = (x) => {
      var q = tf(), k = u(q);
      r(k, () => "sort");
      var P = v(k, 2);
      r(P, () => "filters", () => n(fe) > 0);
      var H = v(P, 2);
      r(H, () => "stacks", () => i().on);
      var te = v(H, 2);
      let W;
      var re = v(te, 2);
      {
        var _e = (ye) => {
          var me = ef(), Ae = u(me);
          Ke(Ae, 17, () => n(ve), (Ie) => Ie.dimension + " " + Ie.value, (Ie, we) => {
            var Me = $d(), je = u(Me), dt = u(je);
            L(() => {
              Se(Me, "title", `${n(we).title ?? ""}: ${n(we).label ?? ""}`), Se(Me, "aria-label", `Remove ${n(we).title ?? ""}: ${n(we).label ?? ""}`), E(dt, n(we).label);
            }), Q("click", Me, () => ce(n(we))), S(Ie, Me);
          });
          var Ce = v(Ae, 2);
          Q("click", Ce, () => g()()), S(ye, me);
        };
        G(re, (ye) => {
          n(ve).length && ye(_e);
        });
      }
      L(() => {
        W = Pe(te, 1, "menu svelte-zne36e", null, W, { on: _() }), Se(te, "aria-checked", _());
      }), Q("click", te, () => z()(!_())), S(x, q);
    };
    G(Ge, (x) => {
      f() ? x(at) : x(ct, -1);
    });
  }
  var Ze = v(Ge, 2), vt = u(Ze), $e = v(Ze, 2);
  {
    var Ve = (x) => {
      var q = nf(), k = Fe(q), P = v(k, 2);
      Q("click", k, () => location.assign("/add")), Q("click", P, () => se()()), S(x, q);
    };
    G($e, (x) => {
      f() || x(Ve);
    });
  }
  pn(Le, (x) => gn?.(x));
  var Qe = v(Le, 2);
  {
    var St = (x) => {
      La(x, {
        label: "Sort",
        get left() {
          return n($);
        },
        get width() {
          return n(oe);
        },
        children: (q, k) => {
          var P = af();
          Ke(P, 21, () => n(ne), (H) => H.value, (H, te) => {
            var W = rf();
            let re;
            var _e = u(W), ye = u(_e);
            L(() => {
              re = Pe(W, 1, "item", null, re, { on: n(te).value === l() }), Se(W, "aria-checked", n(te).value === l()), Se(W, "data-current", n(te).value === l()), E(ye, n(te).label);
            }), Q("click", W, () => {
              w()(n(te).value), he();
            }), S(H, W);
          }), S(q, P);
        },
        $$slots: { default: !0 }
      });
    }, ht = (x) => {
      La(x, {
        label: "Filters",
        get left() {
          return n($);
        },
        get width() {
          return n(oe);
        },
        children: (q, k) => {
          Ld(q, {
            get dimensions() {
              return n(J);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(V);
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
    }, Et = (x) => {
      La(x, {
        label: "Stacks",
        get left() {
          return n($);
        },
        get width() {
          return n(oe);
        },
        children: (q, k) => {
          {
            let P = /* @__PURE__ */ Y(() => a()?.stacking), H = /* @__PURE__ */ Y(() => !d() && c() !== null && c() === o());
            Gd(q, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(P);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(H);
              },
              get onstack() {
                return y();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    G(Qe, (x) => {
      n(C) === "sort" ? x(St) : n(C) === "filters" ? x(ht, 1) : n(C) === "stacks" && x(Et, 2);
    });
  }
  Rn(pe, (x) => b(F, x), () => n(F));
  var ut = v(pe, 2);
  {
    var O = (x) => {
      var q = lf(), k = u(q), P = u(k), H = u(P), te = v(P, 2), W = u(te), re = v(te, 2), _e = u(re), ye = v(re, 2), me = u(ye), Ae = v(k, 2);
      {
        var Ce = (Me) => {
          var je = sf();
          L(() => je.disabled = ae()), Q("click", je, () => U()()), S(Me, je);
        };
        G(Ae, (Me) => {
          U() && Me(Ce);
        });
      }
      var Ie = v(Ae, 2), we = v(Ie, 2);
      pn(q, (Me) => gn?.(Me)), L(
        (Me, je) => {
          E(H, Me), E(W, h().stacks === 1 ? "stack" : "stacks"), E(_e, je), E(me, h().photos === 1 ? "photo" : "photos");
        },
        [
          () => qe(h().stacks),
          () => qe(h().photos)
        ]
      ), Q("click", Ie, () => R()()), Q("click", we, () => D()()), S(x, q);
    };
    G(ut, (x) => {
      h().stacks && !f() && x(O);
    });
  }
  L(
    (x) => {
      E(Ne, x), E(Oe, n(V) === 1 ? "photo" : "photos"), Se(Ze, "title", n(N) === "dark" ? "White background" : "Black background"), Se(Ze, "aria-label", n(N) === "dark" ? "White background" : "Black background"), E(vt, n(N) === "dark" ? "☀" : "☾");
    },
    [() => n(V) === null ? "…" : qe(n(V))]
  ), Q("click", Ze, () => b(N, gs(n(N) === "dark" ? "light" : "dark"), !0)), qr(Be, "clientWidth", (x) => b(B, x)), S(e, Z), Je();
}
nt(["click"]);
function uf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function df(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function ff(e) {
  return { action: "remove", photos: [e.s] };
}
function vf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function hf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const nn = 4, pa = 220, pf = 340, wa = {
  solitaire: { steps: [22, 12, 7, 4], lean: 0 },
  framed: { steps: [22, 13, 8], lean: 0 },
  deck: { steps: [17, 10, 6, 4, 2], lean: 0.5 }
}, _o = 8;
function ol(e) {
  const t = wa[e];
  if (!t) return { row: nn, lead: 0 };
  const r = t.steps.reduce((a, s) => a + s, 0);
  return { row: r + _o + nn, lead: r };
}
function ga(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function gf(e, t, r, a, s) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, o = 1 / 0;
    for (; i < e.length && (c += ga(e[i]), i++, o = (r - nn * (i - l - 1)) / c, !(o <= pa)); )
      ;
    if (o > pa && !a) break;
    s(l, i, Math.round(Math.min(o, pf))), l = i;
  }
  return l;
}
function bo(e, t, r) {
  const a = [];
  let s = 0;
  for (let l = e.from; l < e.to; l++) {
    const c = l === e.to - 1 ? r - s : Math.round(ga(t[l]) * e.height);
    a.push({ index: l, x: s, w: c }), s += c + nn;
  }
  return a;
}
function _f(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function bf(e, t, r, a) {
  const { steps: s, lean: l } = wa[e], i = Math.min(l, r * 0.1 / s.reduce((o, d) => o + d, 0));
  let c = 0;
  return s.slice(0, t).map((o, d) => {
    c += o;
    const f = 1 - 2 * c * i / r, _ = (h) => ({ y: -h - a * (1 - f) / 2, s: f });
    return { rest: _(c), open: _(c + _o * (d + 1) / t) };
  });
}
function il(e, t, r, a) {
  const s = ta(e, a.top, a.bottom);
  if (!s) return [];
  const l = [];
  for (let i = s[0]; i <= s[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const o of bo(c, t, r))
        o.x <= a.right && o.x + o.w >= a.left && l.push(o.index);
  }
  return l;
}
function ta(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const i = a + s >> 1;
    e[i].top + e[i].height < t ? a = i + 1 : s = i;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const i = a + s + 1 >> 1;
    e[i].top <= r ? a = i : s = i - 1;
  }
  return [l, Math.max(l, a)];
}
var mf = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt=""/>'), wf = /* @__PURE__ */ A('<span class="is svelte-5g1i2z">Cover</span>'), yf = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), kf = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), xf = /* @__PURE__ */ A('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Sf = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Ef = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Tf = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Mf(e, t) {
  Xe(t, !0);
  let r = le(t, "frames", 19, () => []), a = le(t, "cover", 3, null), s = le(t, "origin", 3, null), l = le(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(t, "caption", 3, async () => null), c = le(t, "onsameday", 3, null), o = le(t, "name", 3, null), d = le(t, "onfix", 3, () => {
  }), f = le(t, "fixing", 3, !1), _ = le(t, "still", 3, !1), h = le(t, "back", 3, !1), p = le(t, "forward", 3, !1), w = le(t, "onstep", 3, () => {
  }), y = le(t, "onreveal", 3, () => {
  }), g = le(t, "onclose", 3, () => {
  }), m = /* @__PURE__ */ X(Ue(document.documentElement.clientWidth)), T = /* @__PURE__ */ X(Ue(document.documentElement.clientHeight));
  const z = 28, R = 84, D = 44, U = /* @__PURE__ */ Y(() => n(m) < 640), ae = /* @__PURE__ */ Y(() => n(U) ? 12 : 72), se = /* @__PURE__ */ Y(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), C = /* @__PURE__ */ Y(() => r().findIndex((W) => W.id === a()));
  let N = /* @__PURE__ */ X(null), F = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set()));
  const B = 4, I = 25, V = { x: 0, y: 0, w: 0, h: 0 }, J = /* @__PURE__ */ Y(() => Math.max(0, n(m) - n(ae) * 2)), ne = /* @__PURE__ */ Y(() => Math.max(0, n(T) - z - R)), de = /* @__PURE__ */ Y(() => n(J) > 0 && n(ne) > 0 ? j(r(), n(J), n(ne)) : r().map(() => V));
  function fe(W, re, _e) {
    const ye = [];
    let me = 0, Ae = 0;
    for (let Ce = 0; Ce < W.length; Ce++)
      Ae += ga(W[Ce]), Ae * _e + nn * (Ce - me) >= re && (ye.push({ from: me, to: Ce + 1, sum: Ae }), me = Ce + 1, Ae = 0);
    return me < W.length && ye.push({ from: me, to: W.length, sum: Ae }), ye;
  }
  function ve(W, re, _e) {
    return W.map((ye, me) => {
      const Ae = (re - nn * (ye.to - ye.from - 1)) / ye.sum;
      return me === W.length - 1 && Ae > _e ? _e : Ae;
    });
  }
  function ce(W, re, _e) {
    return ve(W, re, _e).reduce((ye, me) => ye + me, 0) + nn * (W.length - 1);
  }
  function j(W, re, _e) {
    let ye = B, me = Math.max(B, _e);
    for (let Me = 0; Me < I; Me++) {
      const je = (ye + me) / 2;
      ce(fe(W, re, je), re, je) <= _e ? ye = je : me = je;
    }
    const Ae = fe(W, re, ye), Ce = ve(Ae, re, ye), Ie = [];
    let we = (_e - (Ce.reduce((Me, je) => Me + je, 0) + nn * (Ae.length - 1))) / 2;
    return Ae.forEach((Me, je) => {
      const dt = Ce[je], Lt = [];
      for (let Ye = Me.from; Ye < Me.to; Ye++) Lt.push(ga(W[Ye]) * dt);
      const bt = Lt.reduce((Ye, Pt) => Ye + Pt, 0) + nn * (Lt.length - 1);
      let We = (re - bt) / 2;
      for (const Ye of Lt)
        Ie.push({
          x: Math.round(We),
          y: Math.round(we),
          w: Math.round(Ye),
          h: Math.round(dt)
        }), We += Ye + nn;
      we += dt + nn;
    }), Ie;
  }
  function oe(W, re) {
    const _e = W.id === a() ? s() : l().get(W.id);
    if (!_e || !re.w || !re.h) return null;
    const ye = _e.left + _e.width / 2 - (n(ae) + re.x + re.w / 2), me = _e.top - n(ie) + _e.height / 2 - (z + re.y + re.h / 2);
    return `translate(${ye}px, ${me}px) scale(${_e.width / re.w}, ${_e.height / re.h})`;
  }
  let $ = window.scrollY, ie = /* @__PURE__ */ X(0);
  wt(() => {
    s(), $ = window.scrollY;
  });
  let he = /* @__PURE__ */ X(null);
  wt(() => {
    const W = a();
    b(he, null);
    const re = setTimeout(
      async () => {
        const _e = await i()(W);
        W === a() && b(he, _e, !0);
      },
      90
    );
    return () => clearTimeout(re);
  });
  const K = 1600;
  let ue = /* @__PURE__ */ X(!1), Ee = 0;
  function Z() {
    b(ue, !1), clearTimeout(Ee), Ee = setTimeout(() => b(ue, !0), K);
  }
  const pe = 220;
  let ge = /* @__PURE__ */ X(!1), Te = 0;
  function Re() {
    n(ge) || (b(ie, window.scrollY - $), b(ge, !0), Te = setTimeout(g(), pe));
  }
  function Ne(W, re = !1) {
    n(ge) || w()(W, re);
  }
  function rt(W) {
    if (W.key === "Escape") {
      Re();
      return;
    }
    W.key !== "ArrowLeft" && W.key !== "ArrowRight" || (W.preventDefault(), Ne(W.key === "ArrowLeft" ? -1 : 1, W.repeat));
  }
  function Oe(W) {
    W.target.closest(".frame, .lane, .actions") || Re();
  }
  function xe(W) {
    n(ge) || (y()(W), Re());
  }
  Zt(() => (n(N)?.focus(), Z(), () => {
    clearTimeout(Ee), clearTimeout(Te);
  }));
  var be = Tf();
  Mt("keydown", jt, rt), Mt("pointerdown", jt, Oe), Mt("pointermove", jt, Z);
  let Be;
  ft(be, "", {}, { "--leave": "220ms" });
  var Le = u(be);
  let Ge;
  Ke(Le, 23, r, (W) => W.id, (W, re, _e) => {
    var ye = xf();
    let me, Ae;
    var Ce = u(ye), Ie = u(Ce);
    {
      var we = (We) => {
        var Ye = mf();
        L(() => Se(Ye, "src", `/t/${n(re).s ?? ""}.webp`)), S(We, Ye);
      }, Me = /* @__PURE__ */ Y(() => n(_e) === n(C) || l().has(n(re).id));
      G(Ie, (We) => {
        n(Me) && We(we);
      });
    }
    var je = v(Ie, 2);
    let dt;
    var Lt = v(Ce, 2);
    {
      var bt = (We) => {
        var Ye = kf();
        let Pt;
        var cn = u(Ye);
        {
          var Er = ($t) => {
            var Ht = wf();
            S($t, Ht);
          }, un = ($t) => {
            var Ht = yf();
            L(() => Ht.disabled = f()), Q("click", Ht, () => d()("cover", n(re))), S($t, Ht);
          };
          G(cn, ($t) => {
            n(_e) === n(C) ? $t(Er) : $t(un, -1);
          });
        }
        var Bn = v(cn, 2);
        L(() => {
          Pt = Pe(Ye, 1, "tools svelte-5g1i2z", null, Pt, { small: n(de)[n(_e)].w < 236 }), Bn.disabled = f();
        }), Q("click", Bn, () => d()("remove", n(re))), S(We, Ye);
      };
      G(Lt, (We) => {
        r().length > 1 && o() && We(bt);
      });
    }
    L(
      (We, Ye, Pt) => {
        me = Pe(ye, 1, "frame svelte-5g1i2z", null, me, We), Ae = ft(ye, "", Ae, Ye), Se(je, "src", `/d/${n(re).s ?? ""}.webp`), dt = Pe(je, 1, "svelte-5g1i2z", null, dt, Pt);
      },
      [
        () => ({
          cover: n(_e) === n(C),
          flies: n(_e) === n(C) || l().has(n(re).id)
        }),
        () => ({
          left: `${n(de)[n(_e)].x ?? ""}px`,
          top: `${n(de)[n(_e)].y ?? ""}px`,
          width: `${n(de)[n(_e)].w ?? ""}px`,
          height: `${n(de)[n(_e)].h ?? ""}px`,
          "--flight": oe(n(re), n(de)[n(_e)])
        }),
        () => ({ loaded: n(F).has(n(re).id) })
      ]
    ), Q("click", Ce, () => xe(n(re))), Mt("load", je, () => b(F, new Set(n(F)).add(n(re).id), !0)), S(W, ye);
  });
  var at = v(Le, 2);
  let ct;
  var Ze = u(at), vt = u(Ze), $e = v(Ze, 2);
  {
    var Ve = (W) => {
      var re = Sf(), _e = v(u(re)), ye = u(_e);
      L(
        (me) => {
          re.disabled = !n(he)?.day, E(ye, me);
        },
        [() => n(he)?.day ? qe(n(he).count) : ""]
      ), Q("click", re, () => c()(a())), S(W, re);
    };
    G($e, (W) => {
      c() && W(Ve);
    });
  }
  var Qe = v($e, 2), St = v(Qe, 2);
  {
    var ht = (W) => {
      var re = Ef(), _e = u(re);
      L(() => {
        re.disabled = f(), E(_e, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", re, () => d()("reset")), S(W, re);
    }, Et = /* @__PURE__ */ Y(() => o() && (r().length > 1 || hf(o())));
    G(St, (W) => {
      n(Et) && W(ht);
    });
  }
  var ut = v(at, 2);
  let O, x;
  var q = u(ut);
  pn(q, (W) => gn?.(W));
  var k = v(ut, 2);
  let P, H;
  var te = u(k);
  pn(te, (W) => gn?.(W)), Rn(be, (W) => b(N, W), () => n(N)), L(
    (W) => {
      Be = Pe(be, 1, "glass pane svelte-5g1i2z", null, Be, {
        resting: n(ue),
        leaving: n(ge),
        still: _()
      }), Se(be, "aria-label", n(se)), Ge = ft(Le, "", Ge, { inset: `28px ${n(ae) ?? ""}px 84px` }), ct = Pe(at, 1, "glass actions svelte-5g1i2z", null, ct, { narrow: n(U) }), E(vt, W), O = Pe(ut, 1, "lane svelte-5g1i2z", null, O, { narrow: n(U) }), x = ft(ut, "", x, {
        width: "44px",
        left: `${(n(U) ? n(ae) : (n(ae) - D) / 2) ?? ""}px`
      }), q.disabled = !h(), P = Pe(k, 1, "lane svelte-5g1i2z", null, P, { narrow: n(U) }), H = ft(k, "", H, {
        width: "44px",
        right: `${(n(U) ? n(ae) : (n(ae) - D) / 2) ?? ""}px`
      }), te.disabled = !p();
    },
    [
      () => n(he)?.day ? hr(n(he).day, n(U) ? "short" : "long") : ""
    ]
  ), Q("click", Qe, () => xe(r()[Math.max(0, n(C))])), Q("click", q, () => Ne(-1)), Q("click", te, () => Ne(1)), qr(be, "clientWidth", (W) => b(m, W)), qr(be, "clientHeight", (W) => b(T, W)), S(e, be), Je();
}
nt(["click"]);
var Af = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Pf = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Rf = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Of = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Cf = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function jf(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function l() {
    b(a, !0), b(s, null);
    try {
      b(r, await tt.probe(), !0);
    } catch (p) {
      b(s, String(p), !0);
    } finally {
      b(a, !1);
    }
  }
  var i = Cf(), c = u(i), o = u(c), d = v(c, 2);
  {
    var f = (p) => {
      var w = Af(), y = u(w);
      L(() => E(y, n(s))), S(p, w);
    }, _ = (p) => {
      var w = Tn(), y = Fe(w);
      {
        var g = (T) => {
          var z = Pf(), R = v(u(z), 2);
          L(
            (D) => E(R, ` above are formats the header
        reader cannot measure (${D ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), S(T, z);
        }, m = (T) => {
          var z = Rf(), R = u(z), D = u(R), U = v(R, 2), ae = u(U);
          L(
            (se) => {
              E(D, se), E(ae, n(r).command);
            },
            [() => qe(n(r).worklist)]
          ), S(T, z);
        };
        G(y, (T) => {
          n(r).worklist === 0 ? T(g) : T(m, -1);
        });
      }
      S(p, w);
    }, h = (p) => {
      var w = Of(), y = u(w);
      L(() => E(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), S(p, w);
    };
    G(d, (p) => {
      n(s) ? p(f) : n(r) ? p(_, 1) : p(h, -1);
    });
  }
  L(() => {
    c.disabled = n(a), E(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), S(e, i), Je();
}
nt(["click"]);
var Nf = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Lf = /* @__PURE__ */ A('<pre class="svelte-1xjbga"> </pre>'), If = /* @__PURE__ */ A('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), zf = /* @__PURE__ */ A(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Ff = /* @__PURE__ */ A('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Df = /* @__PURE__ */ A('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), qf = /* @__PURE__ */ A(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Bf = /* @__PURE__ */ A('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Hf = /* @__PURE__ */ A(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Wf(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null);
  const i = /* @__PURE__ */ Y(() => n(r)?.state === "running"), c = /* @__PURE__ */ Y(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const T = await tt.rebuildStatus();
      b(r, T, !0), b(s, null), T.state === "done" && T.started_at !== n(l) && (b(l, T.started_at, !0), t.oncomplete?.());
    } catch (T) {
      b(s, String(T), !0);
    }
  }
  Zt(() => {
    o();
  }), wt(() => {
    if (!n(i)) return;
    const T = setInterval(o, 700);
    return () => clearInterval(T);
  });
  async function d() {
    b(a, !0), b(s, null);
    try {
      b(r, await tt.rebuild(), !0);
    } catch (T) {
      b(s, String(T), !0);
    }
  }
  function f(T) {
    T.key === "Escape" && b(a, !1);
  }
  var _ = Hf();
  Mt("keydown", jt, f);
  var h = Fe(_), p = u(h), w = u(p), y = v(p, 2), g = v(h, 2);
  {
    var m = (T) => {
      var z = Bf(), R = Fe(z), D = v(R, 2), U = u(D), ae = v(u(U), 4), se = u(ae), C = v(ae, 2), N = v(U, 2);
      {
        var F = (ve) => {
          var ce = Nf(), j = u(ce);
          L(() => E(j, n(s))), S(ve, ce);
        };
        G(N, (ve) => {
          n(s) && ve(F);
        });
      }
      var B = v(N, 2);
      Ke(B, 17, () => n(r)?.steps ?? [], kn, (ve, ce) => {
        var j = If();
        let oe;
        var $ = u(j), ie = u($), he = u(ie);
        {
          var K = (Oe) => {
            var xe = En("✓");
            S(Oe, xe);
          }, ue = (Oe) => {
            var xe = En("✕");
            S(Oe, xe);
          }, Ee = (Oe) => {
            var xe = En("·");
            S(Oe, xe);
          }, Z = (Oe) => {
            var xe = En(" ");
            S(Oe, xe);
          };
          G(he, (Oe) => {
            n(ce).state === "done" ? Oe(K) : n(ce).state === "failed" ? Oe(ue, 1) : n(ce).state === "running" ? Oe(Ee, 2) : Oe(Z, -1);
          });
        }
        var pe = v(ie, 2), ge = u(pe), Te = v(pe, 4), Re = u(Te), Ne = v($, 2);
        {
          var rt = (Oe) => {
            var xe = Lf(), be = u(xe);
            L((Be) => E(be, Be), [() => n(ce).log.join(`
`)]), S(Oe, xe);
          };
          G(Ne, (Oe) => {
            n(ce).log.length && Oe(rt);
          });
        }
        L(() => {
          oe = Pe(j, 1, "step svelte-1xjbga", null, oe, {
            on: n(ce).state === "running",
            bad: n(ce).state === "failed"
          }), E(ge, n(ce).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), E(Re, n(ce).seconds === null ? "" : n(ce).seconds + "s");
        }), S(ve, j);
      });
      var I = v(B, 2);
      {
        var V = (ve) => {
          var ce = zf(), j = Fe(ce), oe = u(j);
          L(() => E(oe, n(r).error)), S(ve, ce);
        }, J = (ve) => {
          var ce = Ff();
          S(ve, ce);
        }, ne = (ve) => {
          var ce = Df();
          S(ve, ce);
        };
        G(I, (ve) => {
          n(r)?.state === "failed" ? ve(V) : n(r)?.state === "done" ? ve(J, 1) : n(i) && ve(ne, 2);
        });
      }
      var de = v(I, 2);
      {
        var fe = (ve) => {
          var ce = qf(), j = v(u(ce), 6), oe = u(j);
          L(() => E(oe, `python -m photolib.restore_state ${n(c) ?? ""}`)), S(ve, ce);
        };
        G(de, (ve) => {
          n(c) && ve(fe);
        });
      }
      L(() => E(se, `${n(r)?.seconds ?? 0 ?? ""}s`)), Q("click", R, () => b(a, !1)), Q("click", C, () => b(a, !1)), S(T, z);
    };
    G(g, (T) => {
      n(a) && T(m);
    });
  }
  L(() => {
    p.disabled = n(i), E(w, n(i) ? "applying…" : "Apply to grid"), y.disabled = !n(r) || n(r).state === "idle";
  }), Q("click", p, d), Q("click", y, () => b(a, !0)), S(e, _), Je();
}
nt(["click"]);
var Yf = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), cl = /* @__PURE__ */ A("<option> </option>"), Kf = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Uf = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Gf = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), Vf = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function Xf(e, t) {
  Xe(t, !0);
  let r = le(t, "candidate", 3, null), a = le(t, "saving", 3, !1);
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
  }, i = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ Y(() => r() ? l[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null");
  function d(y, g) {
    const m = { ...r(), [y]: g };
    if (y === "column") {
      const T = l[g] ?? ["="];
      T.includes(m.op) || (m.op = T[0]), m.value = i.has(g) ? 0 : "";
    }
    y === "op" && g === "is null" && (m.value = null), y === "value" && i.has(m.column) && (m.value = Number(g) || 0), t.onedit(m);
  }
  var f = Vf(), _ = u(f);
  {
    var h = (y) => {
      var g = Yf(), m = u(g), T = u(m), z = v(m, 2), R = u(z);
      L(() => {
        E(T, `${t.screen.title ?? ""} does not save a rule.`), E(R, t.screen.blurb);
      }), S(y, g);
    }, p = (y) => {
      var g = Uf(), m = Fe(g), T = u(m);
      Ke(T, 21, () => s, kn, (j, oe) => {
        var $ = cl(), ie = u($), he = {};
        L(() => {
          E(ie, n(oe)), he !== (he = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), S(j, $);
      });
      var z;
      Jr(T);
      var R = v(T, 2);
      Ke(R, 21, () => n(c), kn, (j, oe) => {
        var $ = cl(), ie = u($), he = {};
        L(() => {
          E(ie, n(oe)), he !== (he = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), S(j, $);
      });
      var D;
      Jr(R);
      var U = v(R, 2);
      {
        var ae = (j) => {
          var oe = Kf();
          L(() => ur(oe, r().value ?? "")), Q("input", oe, ($) => d("value", $.currentTarget.value)), S(j, oe);
        };
        G(U, (j) => {
          n(o) && j(ae);
        });
      }
      var se = v(U, 2), C = u(se);
      C.value = C.__value = "exclude";
      var N = v(C);
      N.value = N.__value = "include";
      var F;
      Jr(se);
      var B = v(se, 2), I = u(B);
      I.value = I.__value = "end";
      var V = v(I);
      V.value = V.__value = "0";
      var J;
      Jr(B);
      var ne = v(B, 2), de = u(ne), fe = v(ne, 2), ve = v(m, 2), ce = u(ve);
      L(
        (j, oe) => {
          z !== (z = r().column) && (T.value = (T.__value = r().column) ?? "", Nr(T, r().column)), D !== (D = r().op) && (R.value = (R.__value = r().op) ?? "", Nr(R, r().op)), F !== (F = r().decision ?? "exclude") && (se.value = (se.__value = r().decision ?? "exclude") ?? "", Nr(se, r().decision ?? "exclude")), J !== (J = j) && (B.value = (B.__value = j) ?? "", Nr(B, j)), ne.disabled = a(), E(de, a() ? "saving…" : "Confirm"), E(ce, `${oe ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => gd(r())
        ]
      ), Q("change", T, (j) => d("column", j.currentTarget.value)), Q("change", R, (j) => d("op", j.currentTarget.value)), Q("change", se, (j) => d("decision", j.currentTarget.value)), Q("change", B, (j) => d("at", j.currentTarget.value)), Q("click", ne, function(...j) {
        t.onconfirm?.apply(this, j);
      }), Q("click", fe, function(...j) {
        t.onclear?.apply(this, j);
      }), S(y, g);
    }, w = (y) => {
      var g = Gf(), m = u(g);
      L(() => E(m, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), S(y, g);
    };
    G(_, (y) => {
      t.screen.rule === !1 ? y(h) : r() ? y(p, 1) : y(w, -1);
    });
  }
  S(e, f), Je();
}
nt(["change", "input", "click"]);
var Jf = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Qf = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Zf = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), $f = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function ev(e, t) {
  Xe(t, !0);
  let r = le(t, "rules", 19, () => []), a = le(t, "unmatched", 3, null), s = le(t, "busy", 3, !1);
  var l = $f(), i = u(l), c = v(u(i)), o = u(c), d = v(i, 2);
  {
    var f = (w) => {
      var y = Jf();
      S(w, y);
    };
    G(d, (w) => {
      r().length === 0 && w(f);
    });
  }
  var _ = v(d, 2);
  Ke(_, 19, r, (w) => w.id, (w, y, g) => {
    var m = Qf();
    let T;
    var z = u(m), R = u(z), D = u(R), U = v(R, 2), ae = u(U), se = v(U, 2), C = u(se), N = v(z, 2), F = u(N), B = u(F), I = v(F, 2), V = u(I), J = v(I, 4), ne = v(J, 2), de = v(ne, 2);
    L(
      (fe, ve) => {
        T = Pe(m, 1, "rule svelte-aof9c2", null, T, { exclude: n(y).decision === "exclude" }), E(D, n(g)), E(ae, n(y).predicate), E(C, n(y).decision), E(B, `${fe ?? ""} paths`), E(V, ve), J.disabled = s() || n(g) === 0, ne.disabled = s() || n(g) === r().length - 1, de.disabled = s();
      },
      [
        () => qe(n(y).paths),
        () => xt(n(y).bytes)
      ]
    ), Q("click", J, () => t.onmove(n(y), n(g) - 1)), Q("click", ne, () => t.onmove(n(y), n(g) + 1)), Q("click", de, () => t.ondelete(n(y))), S(w, m);
  });
  var h = v(_, 2);
  {
    var p = (w) => {
      var y = Zf(), g = v(u(y), 2), m = u(g), T = u(m), z = v(m, 2), R = u(z);
      L(
        (D, U) => {
          E(T, `${D ?? ""} paths`), E(R, U);
        },
        [
          () => qe(a().paths),
          () => xt(a().bytes)
        ]
      ), S(w, y);
    };
    G(h, (w) => {
      a() && w(p);
    });
  }
  L(() => E(o, `${r().length ?? ""} rules · top-down, first match wins`)), S(e, l), Je();
}
nt(["click"]);
function ms(e) {
  return e.k ?? e.s;
}
function Qr(e) {
  const t = e.m ?? [e];
  return {
    key: ms(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function tv(e, t) {
  const r = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const i = r.get(l.key);
    return i === void 0 || nv(l.ids, i.ids) ? l : (a = !0, i);
  });
  return a ? s : e;
}
function nv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function rv(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function ul(e, t, r) {
  if (!r) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function av(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function sv(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${mo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function mo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function lv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return sv(e) + `
` + r;
}
const dl = 2500, ov = 1, iv = 2, fl = 4, cv = 3e7, uv = 1.2, dv = 110, fv = 2200, vv = Math.max(...Object.values(wa).map((e) => e.steps.length)), yn = /* @__PURE__ */ new WeakMap();
function hv(e) {
  return yn.get(e).photo.getBoundingClientRect();
}
function pv(e) {
  const { cards: t } = yn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function gv(e, t, r) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), i = [], c = [];
  let o = 0, d = r.look ?? "plain", f = ol(d), _ = f.lead, h = null, p = null, w = null, y = !1, g = !1, m = 0, T = 0, z = 0, R = r.onState || (() => {
  }), D = !0, U = 0, ae = !1;
  function se(O) {
    m <= 0 || (o = gf(a, o, m, O, (x, q, k) => {
      s.push({ top: _, height: k, from: x, to: q }), _ += k + f.row;
    }), N());
  }
  function C() {
    if (p === null || y || m <= 0 || o >= p) return 0;
    const O = s.length ? o / s.length : Math.max(1, m / pa), x = s.length ? (_ - f.lead) / s.length : pa + f.row, q = Math.round((p - o) / O * x);
    return Math.max(0, Math.min(q, cv - _));
  }
  function N() {
    e.style.height = _ + C() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function F() {
    return window.scrollY - e.offsetTop;
  }
  function B() {
    const O = i.pop();
    if (O) return O;
    const x = document.createElement("div");
    x.className = "tile", x.tabIndex = -1;
    const q = document.createElement("div");
    q.className = "tile-photo";
    const k = document.createElement("img");
    return k.decoding = "async", k.draggable = !1, k.addEventListener("load", () => x.classList.add("loaded")), k.addEventListener("error", () => x.classList.add("missing")), q.appendChild(k), x.appendChild(q), yn.set(x, { img: k, photo: q, cards: [], tally: null, asked: !1 }), r.extend && r.extend(x), x;
  }
  function I(O, x) {
    const q = yn.get(x);
    q.img.removeAttribute("src");
    for (const k of q.cards) k.firstChild.removeAttribute("src");
    q.asked = !1, x.classList.remove("loaded", "missing", "error", "found"), q.photo.style.backgroundImage = "", x.remove(), l.delete(O), i.push(x);
  }
  function V(O) {
    const x = yn.get(O);
    for (let q = 0; q < vv; q++) {
      const k = document.createElement("div");
      k.className = "print";
      const P = document.createElement("img");
      P.decoding = "async", P.draggable = !1, P.fetchPriority = "low", P.addEventListener("load", () => k.classList.add("in")), k.appendChild(P), O.insertBefore(k, O.firstChild), k.style.setProperty("--deep", String(x.cards.length + 1)), x.cards.push(k);
    }
    x.tally = document.createElement("span"), x.tally.className = "tally-chip", x.photo.appendChild(x.tally);
  }
  function J(O, x, q, k) {
    const P = yn.get(O), H = d === "plain" ? [] : _f(x, wa[d].steps.length);
    O.classList.toggle("stacked", H.length > 0), H.length && !P.cards.length && V(O);
    const te = H.length ? bf(d, H.length, q, k) : [];
    P.cards.forEach((W, re) => {
      W.classList.remove("in"), W.hidden = re >= H.length, !W.hidden && (W.dataset.id = String(H[re].id), W.dataset.src = "/t/" + H[re].s + ".webp", W.style.setProperty("--rest", ne(te[re].rest)), W.style.setProperty("--open", ne(te[re].open)));
    }), P.tally && (P.tally.textContent = H.length ? String(x.n) : "");
  }
  const ne = ({ y: O, s: x }) => `translateY(${O.toFixed(2)}px) scale(${x.toFixed(4)})`;
  let de = 0;
  function fe() {
    if (clearTimeout(de), de = 0, d === "plain" || !D) return;
    const O = window.innerHeight, x = F() - O / 2, q = ta(s, x, x + O * 2);
    if (q)
      for (let k = s[q[0]].from; k < s[q[1]].to; k++) {
        const P = yn.get(l.get(k));
        if (!(!P || P.asked)) {
          P.asked = !0;
          for (const H of P.cards) H.hidden || (H.firstChild.src = H.dataset.src);
        }
      }
  }
  let ve = 0, ce = 0;
  function j() {
    const O = performance.now(), x = Math.abs(window.scrollY - ve) / Math.max(1, O - ce);
    ve = U = window.scrollY, ce = O, x < uv ? fe() : (clearTimeout(de), de = setTimeout(fe, dv));
  }
  function oe(O, x, q, k, P, H) {
    let te = l.get(O);
    const W = a[O];
    if (!te) {
      te = B(), te.dataset.index = String(O);
      const re = yn.get(te).img;
      J(te, W, k, P), re.fetchPriority = H ? "high" : "low", re.src = "/t/" + W.s + ".webp", c.push(O), r.fill && r.fill(te, W), e.appendChild(te), l.set(O, te);
    }
    te.style.width = k + "px", te.style.height = P + "px", te.style.transform = "translate(" + x + "px," + q + "px)";
  }
  function $(O, x) {
    x.th && (x.url === void 0 && (x.url = r.thumbHash(x.th)), x.url && (yn.get(O).photo.style.backgroundImage = "url(" + x.url + ")"));
  }
  function ie() {
    z = 0;
    for (const O of c) {
      const x = l.get(O);
      x && !x.classList.contains("loaded") && $(x, a[O]);
    }
    c.length = 0;
  }
  function he(O, x) {
    for (const q of bo(O, a, m))
      oe(q.index, q.x, O.top, q.w, O.height, x);
  }
  function K() {
    if (!D) return;
    const O = window.innerHeight, x = F(), q = ta(s, x - O * ov, x + O * (1 + iv));
    if (!q) return;
    const k = s[q[0]].from, P = s[q[1]].to;
    for (const [H, te] of Array.from(l))
      (H < k || H >= P) && I(H, te);
    for (let H = q[0]; H <= q[1]; H++) {
      const te = s[H];
      he(te, te.top < x + O && te.top + te.height > x);
    }
    c.length && !z && (z = requestAnimationFrame(ie)), j();
  }
  function ue() {
    return m <= 0 || !D ? !1 : _ - (F() + window.innerHeight) < dl;
  }
  let Ee = Promise.resolve();
  function Z() {
    return g || y || (g = !0, Ee = ge()), Ee;
  }
  function pe(O) {
    typeof O.stacks == "number" ? (p = O.stacks, w = typeof O.total == "number" ? O.total : null) : typeof O.total == "number" && (p = O.total);
  }
  async function ge() {
    const O = T;
    R({ loading: !0, count: a.length, exhausted: y, total: p, tiles: w });
    try {
      do {
        const x = await r.fetchPage(h);
        if (O !== T) return;
        for (const q of x.photos) a.push(q);
        h = x.next, y = h === null, pe(x), se(y), K(), R({ loading: !0, count: a.length, exhausted: y, total: p, tiles: w });
      } while (!y && ue());
    } catch (x) {
      O === T && R({ error: String(x) });
    } finally {
      O === T && (g = !1, R({ loading: !1, count: a.length, exhausted: y, total: p, tiles: w }));
    }
  }
  let Te = 0;
  function Re() {
    D && (U = window.scrollY, !Te && (Te = requestAnimationFrame(() => {
      Te = 0, K(), be && Ze(), ue() && Z();
    })));
  }
  function Ne(O) {
    const x = ta(s, F(), F() + window.innerHeight), q = [];
    if (x)
      for (const H of s.slice(x[0], x[1] + 1))
        for (let te = H.from; te < H.to; te++)
          q.push({ id: a[te].id, at: te, offset: H.top - F() });
    for (const [H, te] of Array.from(l)) I(H, te);
    s.length = 0, c.length = 0, o = 0, _ = f.lead;
    let k = q[0];
    if (O) {
      O();
      const H = new Map(a.flatMap((W, re) => (W.m ?? [W]).map((_e) => [_e.id, re]))), te = q.filter((W) => H.has(W.id)).map((W) => ({ ...W, at: H.get(W.id), by: Math.abs(H.get(W.id) - W.at) }));
      k = te.reduce((W, re) => re.by < W.by ? re : W, te[0]);
    }
    se(y);
    const P = k && s.find((H) => H.to > k.at);
    P && window.scrollY > 0 && window.scrollTo(0, P.top + e.offsetTop - k.offset), K(), ue() && Z();
  }
  async function rt() {
    const O = ++T;
    g = !0, R({ loading: !0 });
    const x = a.length, q = [];
    let k = null;
    try {
      do {
        const P = await r.fetchPage(k);
        if (O !== T) return;
        q.push(...P.photos), k = P.next, pe(P);
      } while (k !== null && q.length < x);
      g = !1, h = k, y = k === null, Ne(() => {
        a.length = 0;
        for (const P of q) a.push(P);
      });
    } catch (P) {
      O === T && R({ error: String(P) });
    } finally {
      O === T && (g = !1, R({ loading: !1, count: a.length, exhausted: y, total: p, tiles: w }));
    }
  }
  function Oe() {
    if (!D) return;
    const O = e.clientWidth;
    O === m || O <= 0 || (m = O, Ne());
  }
  let xe = !1, be = null, Be = 0, Le = null, Ge = !1;
  function at(O, x) {
    const q = e.getBoundingClientRect();
    return { x: O - q.left, y: x - q.top };
  }
  function ct(O) {
    Le || (Le = document.createElement("div"), Le.className = "marquee", e.appendChild(Le)), Le.hidden = !1, Le.style.width = O.right - O.left + "px", Le.style.height = O.bottom - O.top + "px", Le.style.transform = "translate(" + O.left + "px," + O.top + "px)";
  }
  function Ze() {
    if (!be) return;
    const { x: O, y: x } = at(be.cx, be.cy);
    if (!be.live) {
      if (Math.abs(O - be.ax) < fl && Math.abs(x - be.ay) < fl) return;
      be.live = !0, r.sweepStart(be.index === null ? null : a[be.index], be.index);
    }
    const q = {
      left: Math.min(be.ax, O),
      right: Math.max(be.ax, O),
      top: Math.min(be.ay, x),
      bottom: Math.max(be.ay, x)
    };
    ct(q), r.sweepMove(il(s, a, m, q).map((k) => a[k]));
  }
  function vt(O) {
    if (Ge = !1, !xe || O.button !== 0 || O.shiftKey) return;
    const { x, y: q } = at(O.clientX, O.clientY), P = il(s, a, m, { left: x, top: q, right: x, bottom: q });
    be = {
      ax: x,
      ay: q,
      cx: O.clientX,
      cy: O.clientY,
      index: P.length ? P[0] : null,
      live: !1
    }, window.addEventListener("pointermove", $e), window.addEventListener("pointerup", Ve), window.addEventListener("pointercancel", Ve);
  }
  function $e(O) {
    be && (be.cx = O.clientX, be.cy = O.clientY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0, Ze();
    })));
  }
  function Ve(O) {
    if (!be) return;
    window.removeEventListener("pointermove", $e), window.removeEventListener("pointerup", Ve), window.removeEventListener("pointercancel", Ve), cancelAnimationFrame(Be), Be = 0, be.cx = O.clientX, be.cy = O.clientY, Ze();
    const x = be.live;
    be = null, Le && (Le.hidden = !0), x && (Ge = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", vt);
  function Qe(O) {
    if (Ge) {
      Ge = !1;
      return;
    }
    const x = O.target.closest(".tile");
    if (!x || !e.contains(x)) return;
    const q = Number(x.dataset.index), k = a[q];
    k && r.activate && r.activate(k, O, x, q);
  }
  e.addEventListener("click", Qe);
  function St(O) {
    const x = O.target.closest(".tile");
    if (!x || !r.menu) return;
    const q = Number(x.dataset.index);
    a[q] && r.menu(a[q], O, x, q);
  }
  e.addEventListener("contextmenu", St), window.addEventListener("scroll", Re, { passive: !0 });
  let ht = 0;
  const Et = new ResizeObserver(() => {
    clearTimeout(ht), ht = setTimeout(Oe, 100);
  });
  Et.observe(e);
  const ut = new IntersectionObserver(
    (O) => {
      D && O.some((x) => x.isIntersecting) && Z();
    },
    { rootMargin: "0px 0px " + dl + "px 0px" }
  );
  return ut.observe(t), m = e.clientWidth, Z(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      T++, g = !1;
      for (const [O, x] of Array.from(l)) I(O, x);
      a.length = 0, s.length = 0, c.length = 0, o = 0, _ = f.lead, h = null, p = null, w = null, y = !1, e.style.height = "0px", window.scrollTo(0, 0), Z();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(O) {
      const x = typeof O == "number" ? O : null;
      x !== p && (p = x, N(), R({ total: p }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [O, x] of l) r.fill(x, a[O]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(O) {
      O !== d && (d = O, f = ol(O), m = e.clientWidth, Ne());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(O) {
      O !== D && (D = O, clearTimeout(de), O && (window.scrollTo(0, U), Oe(), K(), ae ? this.refresh() : ue() && Z()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ae = !D, ae ? Promise.resolve() : (Ee = rt(), Ee);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(O) {
      return { item: a[O], tile: l.get(O) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(O) {
      const x = (k) => k.id === O || k.m?.some((P) => P.id === O);
      let q = 0;
      for (; ; ) {
        for (; q < a.length; q++) if (x(a[q])) return q;
        if (y) return -1;
        const k = a.length;
        if (await Z(), a.length === k) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(O) {
      const x = l.get(O);
      x && (x.classList.add("found"), setTimeout(() => x.classList.remove("found"), fv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(O) {
      for (; O >= o && !y; ) {
        const P = o;
        if (await Z(), o === P) break;
      }
      const x = s.find((P) => P.to > O);
      if (!x) return null;
      const q = Math.max(0, (window.innerHeight - x.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + x.top - q)), K();
      const k = l.get(O);
      return k ? { item: a[O], tile: k } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(O) {
      l.get(O)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(O) {
      xe = O;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(O, x) {
      return a.slice(Math.min(O, x), Math.max(O, x) + 1);
    },
    destroy() {
      T++, e.removeEventListener("click", Qe), e.removeEventListener("contextmenu", St), clearTimeout(de), e.removeEventListener("pointerdown", vt), window.removeEventListener("pointermove", $e), window.removeEventListener("pointerup", Ve), window.removeEventListener("pointercancel", Ve), window.removeEventListener("scroll", Re), Et.disconnect(), ut.disconnect(), clearTimeout(ht), cancelAnimationFrame(z), cancelAnimationFrame(Be), Le?.remove();
    }
  };
}
var _v = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function vl(e, t) {
  Xe(t, !0);
  let r = le(t, "key", 3, ""), a = le(t, "total", 3, null), s = le(t, "triage", 3, !1), l = le(t, "look", 3, "plain"), i = le(t, "active", 3, !0), c = le(t, "excludedDirs", 19, () => []), o = le(t, "selecting", 3, !1), d = le(t, "selectedKeys", 19, () => []), f = le(t, "onActivate", 3, () => {
  }), _ = le(t, "onMenu", 3, null), h = le(t, "onOverride", 3, async () => null), p = le(t, "onExcludeFolder", 3, () => {
  }), w = le(t, "onState", 3, () => {
  }), y = le(t, "onSweepStart", 3, () => {
  }), g = le(t, "onSweepMove", 3, () => {
  }), m = le(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(null), R = null, D = "";
  const U = /* @__PURE__ */ Y(() => new Set(d())), ae = { null: "exclude", exclude: "include", include: "clear" };
  function se(K) {
    const ue = K.toLowerCase().startsWith(kr.toLowerCase()) ? K.slice(kr.length + 1) : K;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function C(K) {
    const ue = document.createElement("div");
    ue.className = "tile-path", K.appendChild(ue);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", K.appendChild(Ee);
    const Z = document.createElement("button");
    Z.className = "dirchip", Z.type = "button", Z.textContent = "dir", K.appendChild(Z);
  }
  function N(K, ue) {
    const Ee = K.querySelector(".tile-path");
    Ee && (Ee.textContent = ue.p ? se(ue.p) : "");
    const Z = K.querySelector(".dirchip");
    if (Z) {
      const ge = ho(ue.p ?? ""), Te = ge !== "" && _s(c(), ge);
      Z.hidden = ge === "", Z.disabled = Te, Z.dataset.state = Te ? "exclude" : "none", Z.title = Te ? `already excluded: ${ge}` : `exclude everything under ${ge}, subfolders included — one exclude rule at the end of the order`;
    }
    const pe = K.querySelector(".chip");
    pe && (pe.dataset.state = ue.o || "none", pe.textContent = ue.o === "exclude" ? "drop" : ue.o === "include" ? "keep" : "·", pe.title = ue.o === "exclude" ? "overridden: excluded — click to keep" : ue.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function F(K) {
    const ue = document.createElement("span");
    ue.className = "tick", K.appendChild(ue);
  }
  function B(K, ue) {
    K.dataset.selected = n(U).has(ms(ue)) ? "on" : "off";
  }
  Zt(() => (R = gv(n(T), n(z), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: co,
    extend: s() ? C : F,
    fill: s() ? N : B,
    look: Ct(() => l()),
    menu: _() ? (K, ue, Ee, Z) => {
      ue.preventDefault(), _()(K, Ee, Z, ue.clientX, ue.clientY);
    } : null,
    onState: (K) => w()(K),
    sweepStart: (K, ue) => y()(K, ue),
    sweepMove: (K) => g()(K),
    sweepEnd: () => m()(),
    activate: async (K, ue, Ee, Z) => {
      if (ue.target.closest(".dirchip")) {
        p()(K);
        return;
      }
      if (!ue.target.closest(".chip")) {
        f()(K, Ee, Z, ue.shiftKey);
        return;
      }
      const pe = ae[K.o ?? "null"];
      K.o = await h()(K, pe), N(Ee, K);
    }
  }), D = r(), R.setSweeping(o()), R.setActive(i()), () => R?.destroy())), wt(() => {
    R?.setSweeping(o());
  }), wt(() => {
    const K = r(), ue = a(), Ee = i(), Z = l();
    R && (R.setActive(Ee), Ee && (R.setLook(Z), K !== D && (D = K, R.reset()), ue !== null && R.setTotal(ue)));
  });
  function I(K) {
    return R?.walkTo(K);
  }
  function V() {
    return R?.refresh();
  }
  function J(K) {
    return R?.at(K);
  }
  function ne(K) {
    R?.focus(K);
  }
  async function de(K) {
    return await R?.indexOf(K) ?? -1;
  }
  function fe(K) {
    R?.flash(K);
  }
  function ve(K, ue) {
    return R?.itemsBetween(K, ue) ?? [];
  }
  let ce = "";
  wt(() => {
    const K = c().join(`
`);
    !R || K === ce || (ce = K, R.refill());
  });
  let j = null;
  wt(() => {
    const K = d();
    !R || K === j || (j = K, R.refill());
  });
  var oe = {
    walkTo: I,
    refresh: V,
    tileAt: J,
    focusTile: ne,
    indexOf: de,
    flash: fe,
    itemsBetween: ve
  }, $ = _v();
  let ie;
  var he = u($);
  return Rn(he, (K) => b(z, K), () => n(z)), Rn($, (K) => b(T, K), () => n(T)), L(() => {
    ie = Pe($, 1, "canvas", null, ie, { selecting: o(), framed: l() === "framed" }), Se($, "hidden", !i());
  }), S(e, $), Je(oe);
}
var bv = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), mv = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), wv = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), yv = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), kv = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), xv = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Sv = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Ev(e, t) {
  Xe(t, !0);
  let r = le(t, "rows", 19, () => []), a = le(t, "rules", 19, () => []), s = le(t, "root", 3, null), l = le(t, "picked", 3, null), i = le(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function o(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ Y(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : po(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var h = Tn(), p = Fe(h);
  {
    var w = (y) => {
      var g = Sv(), m = u(g), T = u(m), z = u(T);
      {
        var R = (N) => {
          var F = bv();
          S(N, F);
        };
        G(z, (N) => {
          n(c) && N(R);
        });
      }
      var D = v(z), U = u(D), ae = v(D, 3);
      {
        var se = (N) => {
          var F = mv(), B = u(F);
          L(() => E(B, t.screen.heading[1])), S(N, F);
        };
        G(ae, (N) => {
          t.screen.heading[1] && N(se);
        });
      }
      var C = v(m);
      Ke(C, 23, r, (N) => N.key, (N, F, B) => {
        const I = /* @__PURE__ */ Y(() => n(d).get(n(F).key));
        var V = xv();
        let J;
        var ne = u(V);
        {
          var de = (ge) => {
            const Te = /* @__PURE__ */ Y(() => i().has(n(F).key));
            var Re = wv(), Ne = u(Re);
            let rt;
            var Oe = u(Ne);
            L(
              (xe) => {
                rt = Pe(Ne, 1, "tick svelte-1v3p82v", null, rt, { on: n(Te) }), Se(Ne, "aria-checked", n(Te)), Se(Ne, "aria-label", `select ${xe ?? ""}`), E(Oe, n(Te) ? "✓" : "");
              },
              [() => o(n(F))]
            ), Q("click", Ne, (xe) => {
              xe.stopPropagation(), t.oncheck(n(F), n(B), xe.shiftKey);
            }), S(ge, Re);
          };
          G(ne, (ge) => {
            n(c) && ge(de);
          });
        }
        var fe = v(ne), ve = u(fe);
        let ce;
        var j = u(ve), oe = v(ve), $ = v(oe);
        {
          var ie = (ge) => {
            var Te = yv();
            S(ge, Te);
          };
          G($, (ge) => {
            n(F).scope === "whole inventory" && ge(ie);
          });
        }
        var he = v(fe), K = u(he), ue = v(he), Ee = u(ue), Z = v(ue);
        {
          var pe = (ge) => {
            var Te = kv(), Re = u(Te);
            L(() => E(Re, n(F).detail ?? "")), S(ge, Te);
          };
          G(Z, (ge) => {
            t.screen.heading[1] && ge(pe);
          });
        }
        L(
          (ge, Te, Re) => {
            J = Pe(V, 1, "svelte-1v3p82v", null, J, {
              picked: l() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), ce = Pe(ve, 1, "mark svelte-1v3p82v", null, ce, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Se(ve, "title", _[n(I)] ?? ""), E(j, f[n(I)] ?? ""), E(oe, `${ge ?? ""} `), E(K, Te), E(Ee, Re);
          },
          [
            () => o(n(F)),
            () => qe(n(F).paths),
            () => xt(n(F).bytes)
          ]
        ), Q("click", V, () => t.onpick(n(F))), S(N, V);
      }), L(() => E(U, t.screen.heading[0] ?? "")), S(y, g);
    };
    G(p, (y) => {
      r().length && y(w);
    });
  }
  S(e, h), Je();
}
nt(["click"]);
var Tv = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), Mv = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), Av = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Pv = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Rv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Ov = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Cv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), jv = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Nv = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function Lv(e, t) {
  Xe(t, !0);
  let r = le(t, "version", 3, 0), a = le(t, "excludedDirs", 19, () => []), s = le(t, "picked", 3, null), l = le(t, "busy", 3, !1), i = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(o, new Set(n(o)).add(g), !0);
    const m = await t.onload(g), T = new Map(n(i)), z = new Set(n(d));
    m ? (T.set(g, m), z.delete(g)) : z.add(g), b(i, T, !0), b(d, z, !0), b(o, new Set([...n(o)].filter((R) => R !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      b(c, new Set([...n(c)].filter((m) => m !== g)), !0);
      return;
    }
    b(c, new Set(n(c)).add(g), !0), n(i).has(g) || f(g);
  }
  let h = -1;
  wt(() => {
    const g = r();
    if (g !== h) {
      h = g, n(c).has(t.root) || b(c, new Set(n(c)).add(t.root), !0);
      for (const m of n(c)) f(m);
    }
  });
  const p = /* @__PURE__ */ Y(() => {
    const g = [], m = (D, U, ae, se, C, N) => {
      const F = n(i).get(D), B = n(c).has(D);
      if (g.push({
        key: D,
        name: U,
        depth: ae,
        paths: se,
        bytes: C,
        deeper: N,
        expanded: B,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(o).has(D),
        failed: n(d).has(D),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _s(a(), D)
      }), !(!B || !F))
        for (const I of F.children)
          m(I.path, I.name, ae + 1, I.paths, I.bytes, I.deeper);
    }, T = n(i).get(t.root), z = T ? T.children.reduce((D, U) => D + U.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((D, U) => D + U.bytes, 0) + T.here.bytes : 0;
    return m(t.root, t.root, 0, z, R, !0), g;
  }), w = 8;
  var y = Nv();
  Ke(y, 21, () => n(p), (g) => g.key, (g, m) => {
    var T = jv(), z = Fe(T);
    let R;
    var D = u(z);
    let U;
    var ae = v(D, 2);
    {
      var se = ($) => {
        var ie = Tv(), he = u(ie);
        L(() => {
          Se(ie, "aria-expanded", n(m).expanded), Se(ie, "aria-label", `${n(m).expanded ? "collapse" : "expand"} ${n(m).name ?? ""}`), Se(ie, "title", n(m).expanded ? "collapse" : "expand"), E(he, n(m).loading ? "·" : n(m).expanded ? "▾" : "▸");
        }), Q("click", ie, () => _(n(m).key)), S($, ie);
      }, C = ($) => {
        var ie = Mv();
        S($, ie);
      };
      G(ae, ($) => {
        n(m).deeper ? $(se) : $(C, -1);
      });
    }
    var N = v(ae, 2);
    {
      var F = ($) => {
        var ie = Av(), he = u(ie);
        L(() => E(he, n(m).key)), S($, ie);
      }, B = ($) => {
        var ie = Pv(), he = u(ie);
        L(() => {
          Se(ie, "title", `Show every kept file under ${n(m).key ?? ""}`), E(he, n(m).name);
        }), Q("click", ie, () => t.onpick(n(m))), S($, ie);
      };
      G(N, ($) => {
        n(m).depth === 0 ? $(F) : $(B, -1);
      });
    }
    var I = v(N, 2), V = u(I), J = v(I, 2), ne = u(J), de = v(J, 2), fe = v(z, 2);
    {
      var ve = ($) => {
        var ie = Rv();
        let he;
        L((K) => he = ft(ie, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), S($, ie);
      }, ce = ($) => {
        var ie = Ov();
        let he;
        var K = u(ie);
        L(
          (ue, Ee, Z) => {
            he = ft(ie, "", he, ue), E(K, `${Ee ?? ""} directly here · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
            }),
            () => qe(n(m).here.paths),
            () => xt(n(m).here.bytes)
          ]
        ), S($, ie);
      };
      G(fe, ($) => {
        n(m).expanded && n(m).failed ? $(ve) : n(m).expanded && n(m).here && n(m).here.paths > 0 && $(ce, 1);
      });
    }
    var j = v(fe, 2);
    {
      var oe = ($) => {
        var ie = Cv();
        let he;
        L((K) => he = ft(ie, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), S($, ie);
      };
      G(j, ($) => {
        n(m).truncated && $(oe);
      });
    }
    L(
      ($, ie, he) => {
        R = Pe(z, 1, "row svelte-pucy57", null, R, {
          picked: s() === n(m).key,
          gone: n(m).excluded
        }), U = ft(D, "", U, $), E(V, ie), E(ne, he), de.disabled = l() || n(m).excluded || n(m).depth === 0, Se(de, "title", n(m).depth === 0 ? "The library root is not excludable from here." : n(m).excluded ? "already excluded" : `Exclude everything under ${n(m).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(m).depth, w) * 11}px` }),
        () => qe(n(m).paths),
        () => xt(n(m).bytes)
      ]
    ), Q("click", de, () => t.onexclude(n(m))), S(g, T);
  }), S(e, y), Je();
}
nt(["click"]);
var Iv = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), zv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Fv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Dv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), qv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Bv = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Hv = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Wv = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Yv(e, t) {
  Xe(t, !0);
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
        ["headerSide", "Sides", 0, (B) => Math.floor(B / 2), 1],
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
  ], i = [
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
  let c = /* @__PURE__ */ X(Ue(Jc())), o = /* @__PURE__ */ X(!0), d = /* @__PURE__ */ X(!1), f = /* @__PURE__ */ X(Ue(ps())), _ = /* @__PURE__ */ X(Ue(window.innerWidth));
  const h = (B) => n(f) === "light" ? B.light : B.dark, p = (B) => B in Kn ? Kn : Sn, w = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, y = /* @__PURE__ */ Y(() => JSON.stringify(n(c), null, 2));
  Zt(() => {
    const B = localStorage.getItem(r);
    if (B)
      try {
        b(c, Oa(JSON.parse(B)), !0);
        return;
      } catch {
      }
    hs();
  });
  function g(B) {
    b(c, Oa({ ...n(c), ...B }), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function m(B) {
    b(c, Oa(B), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function T(B) {
    g({ [B]: p(B)[B] });
  }
  function z() {
    b(f, gs(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(y)), b(d, !0);
  }
  var D = Wv();
  let U;
  var ae = u(D), se = v(u(ae), 4), C = u(se), N = v(ae, 2);
  {
    var F = (B) => {
      var I = Hv();
      {
        const Ne = (Oe, xe = fn, be = fn, Be = fn) => {
          var Le = Iv();
          let Ge;
          L(() => {
            Ge = Pe(Le, 1, "undo svelte-1hh0fwb", null, Ge, { idle: !be() }), Se(Le, "aria-label", `Reset ${xe() ?? ""}`);
          }), Q("click", Le, function(...at) {
            Be()?.apply(this, at);
          }), S(Oe, Le);
        };
        var V = v(u(I), 2);
        Ke(V, 17, () => a, kn, (Oe, xe) => {
          var be = Fv(), Be = u(be), Le = u(Be), Ge = v(Be, 2), at = u(Ge), ct = v(Ge, 2);
          Ke(ct, 17, () => n(xe).rows, kn, (Ze, vt) => {
            var $e = /* @__PURE__ */ Y(() => gr(n(vt), 5));
            let Ve = () => n($e)[0], Qe = () => n($e)[1], St = () => n($e)[2], ht = () => n($e)[3], Et = () => n($e)[4];
            const ut = /* @__PURE__ */ Y(() => n(c)[Ve()] !== p(Ve())[Ve()]), O = /* @__PURE__ */ Y(() => typeof ht() == "function" ? ht()(n(_)) : ht());
            var x = zv();
            let q;
            var k = u(x), P = u(k), H = v(k, 2), te = v(H, 2), W = v(te, 2);
            Ne(W, Qe, () => n(ut), () => () => T(Ve())), L(() => {
              q = Pe(x, 1, "row svelte-1hh0fwb", null, q, { moved: n(ut) }), E(P, Qe()), Se(H, "min", St()), Se(H, "max", n(O)), Se(H, "step", Et()), Se(H, "aria-label", Qe()), ur(H, n(c)[Ve()]), Se(te, "min", St()), Se(te, "max", n(O)), Se(te, "step", Et()), Se(te, "aria-label", `${Qe() ?? ""} value`), ur(te, n(c)[Ve()]);
            }), Q("input", H, (re) => g({ [Ve()]: Number(re.currentTarget.value) })), Q("input", te, (re) => g({ [Ve()]: Number(re.currentTarget.value) })), S(Ze, x);
          }), L(() => {
            E(Le, n(xe).title), E(at, n(xe).note);
          }), S(Oe, be);
        });
        var J = v(V, 2), ne = u(J), de = v(J, 2), fe = u(de), ve = v(de, 2);
        Ke(ve, 17, () => Xc, kn, (Oe, xe) => {
          const be = /* @__PURE__ */ Y(() => h(n(xe))), Be = /* @__PURE__ */ Y(() => n(c)[n(be)]), Le = /* @__PURE__ */ Y(() => n(xe).base[n(be)]);
          var Ge = qv(), at = u(Ge), ct = u(at), Ze = v(ct), vt = u(Ze), $e = v(at, 2), Ve = u($e), Qe = v($e, 2);
          Ke(Qe, 17, () => l, kn, (ut, O) => {
            var x = /* @__PURE__ */ Y(() => gr(n(O), 3));
            let q = () => n(x)[0], k = () => n(x)[1], P = () => n(x)[2];
            const H = /* @__PURE__ */ Y(() => n(Be)[q()] !== n(Le)[q()]);
            var te = Dv();
            let W;
            var re = u(te), _e = u(re), ye = v(re, 2), me = v(ye, 2), Ae = v(me, 2);
            Ne(Ae, k, () => n(H), () => () => g({
              [n(be)]: { ...n(Be), [q()]: n(Le)[q()] }
            })), L(() => {
              W = Pe(te, 1, "row svelte-1hh0fwb", null, W, { moved: n(H) }), E(_e, k()), Se(ye, "max", P()), Se(ye, "step", P() === 1 ? 0.01 : 1), Se(ye, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""}`), ur(ye, n(Be)[q()]), Se(me, "max", P()), Se(me, "step", P() === 1 ? 0.01 : 1), Se(me, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""} value`), ur(me, n(Be)[q()]);
            }), Q("input", ye, (Ce) => g({
              [n(be)]: {
                ...n(Be),
                [q()]: Number(Ce.currentTarget.value)
              }
            })), Q("input", me, (Ce) => g({
              [n(be)]: {
                ...n(Be),
                [q()]: Number(Ce.currentTarget.value)
              }
            })), S(ut, te);
          });
          var St = v(Qe, 2);
          let ht;
          var Et = u(St);
          L(
            (ut, O) => {
              E(ct, `${s[n(xe).dark].title ?? ""} `), E(vt, n(f)), E(Ve, s[n(xe).dark].note), ht = ft(St, "", ht, ut), E(Et, O);
            },
            [
              () => ({ background: w(n(Be)) }),
              () => w(n(Be))
            ]
          ), S(Oe, Ge);
        });
        var ce = v(ve, 2), j = v(u(ce), 4);
        let rt;
        var oe = u(j), $ = u(oe), ie = v(oe, 2);
        Ne(ie, () => "Blur at the edge", () => n(c).blurEdge !== Kn.blurEdge, () => () => T("blurEdge"));
        var he = v(ce, 2), K = v(u(he), 4);
        Ke(K, 21, () => i, kn, (Oe, xe) => {
          var be = /* @__PURE__ */ Y(() => gr(n(xe), 2));
          let Be = () => n(be)[0], Le = () => n(be)[1];
          var Ge = Bv(), at = u(Ge), ct = u(at), Ze = v(at);
          L(() => {
            E(ct, Be()), E(Ze, ` — ${Le() ?? ""}`);
          }), S(Oe, Ge);
        });
        var ue = v(he, 2), Ee = v(u(ue), 4), Z = u(Ee), pe = v(Z, 2), ge = v(pe, 2), Te = u(ge), Re = v(Ee, 2);
        L(() => {
          E(ne, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), E(fe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), rt = Pe(j, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: n(c).blurEdge !== Kn.blurEdge }), Cc($, n(c).blurEdge), E(Te, n(d) ? "Copied" : "Copy"), ur(Re, n(y));
        }), Q("click", de, z), Q("change", $, (Oe) => g({ blurEdge: Oe.currentTarget.checked })), Q("click", Z, () => m(Sn)), Q("click", pe, () => m(Kn)), Q("click", ge, R);
      }
      S(B, I);
    };
    G(N, (B) => {
      n(o) && B(F);
    });
  }
  L(() => {
    U = Pe(D, 1, "tuner svelte-1hh0fwb", null, U, { folded: !n(o) }), Se(se, "title", n(o) ? "Fold away" : "Open"), E(C, n(o) ? "–" : "+");
  }), eo("innerWidth", (B) => b(_, B, !0)), Q("click", se, () => b(o, !n(o))), S(e, D), Je();
}
nt(["click", "input", "change"]);
function za(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Kv = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), Uv = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Gv = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Vv = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), Xv = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Jv = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Qv = /* @__PURE__ */ A('<p class="blurb"> </p>'), Zv = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), $v = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), eh = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), th = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), nh = /* @__PURE__ */ A("<div> </div>"), rh = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function ah(e, t) {
  Xe(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ X(Ue([])), c = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(null), d = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), p = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(Ue({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), z = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(0), D = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(Ue({})), ae = /* @__PURE__ */ X("newest"), se = /* @__PURE__ */ X(Ue(Fd())), C = /* @__PURE__ */ X(null), N = /* @__PURE__ */ X(null), F = /* @__PURE__ */ X(null), B = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(Ue({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const V = /* @__PURE__ */ Y(() => n(F) ? n(B) : n(N)), J = /* @__PURE__ */ Y(() => n(F) ? n(I) : n(T));
  let ne = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(!1), fe = /* @__PURE__ */ X(Ue([])), ve = /* @__PURE__ */ X(null), ce = null;
  const j = /* @__PURE__ */ Y(() => nl[n(s)]), oe = /* @__PURE__ */ Y(() => n(j).table !== !1), $ = /* @__PURE__ */ Y(() => n(oe) || n(j).tree === !0), ie = /* @__PURE__ */ Y(() => n(j).sheet !== !1 && (n(o) !== null || !n($))), he = /* @__PURE__ */ Y(() => ({
    sort: n(ae),
    ...sl(n(se)),
    ...Object.fromEntries(Object.entries(n(U)).filter(([, M]) => M.length > 0))
  })), K = /* @__PURE__ */ Y(() => n(U).kind?.length ? { kind: n(U).kind } : {}), ue = /* @__PURE__ */ Y(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...sl(n(se)),
    ...n(K)
  })), Ee = /* @__PURE__ */ Y(() => n(se).on ? n(se).look : "plain"), Z = /* @__PURE__ */ Y(() => n(fe).map((M) => M.key)), pe = /* @__PURE__ */ Y(() => av(n(fe))), ge = /* @__PURE__ */ Y(() => mo(n(se)));
  wt(() => {
    n(ge), Ct(() => {
      b(fe, [], !0);
    });
  }), wt(() => {
    n(he), Ct(() => {
      b(ve, null);
    });
  });
  const Te = /* @__PURE__ */ Y(() => n(a) === "grid" ? `grid:${JSON.stringify(n(he))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), Re = /* @__PURE__ */ Y(() => n(j).rule === !1 || n(d).size === 0 ? [] : n(i).filter((M) => n(d).has(M.key)).map((M) => n(j).toRule(M, n(l))).filter((M) => M && po(n(_)?.rules ?? [], M) !== "exclude")), Ne = /* @__PURE__ */ Y(() => (n(_)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), rt = Fc();
  function Oe(M) {
    b(z, String(M), !0);
  }
  async function xe(M) {
    try {
      return b(z, null), await M();
    } catch (ee) {
      return Oe(ee), null;
    }
  }
  const be = Dc(
    () => {
      b(y, !0), xe(async () => {
        const M = n(o)?.at === "end" || n(o)?.at === void 0 ? void 0 : 0, { stale: ee, value: ke } = await rt(() => tt.counts(n(o), M));
        ee || b(_, ke, !0);
      }).finally(() => {
        b(y, !1);
      });
    },
    220
  );
  async function Be() {
    b(h, "loading");
    const M = await xe(() => tt.files());
    b(h, M, !0), b(w, !1), b(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Le(M = !1) {
    if (n(a) !== "triage" || !n(oe)) {
      b(i, [], !0);
      return;
    }
    b(m, !0);
    const ee = n(j).name === "source_folder" && n(l) ? { root: n(l) } : {};
    M && (ee.live = "1");
    const ke = await xe(() => tt.screen(n(j).name, ee));
    b(i, ke?.rows ?? [], !0), b(m, !1);
  }
  let Ge = !1;
  wt(() => {
    n(s), n(a), Ct(() => {
      b(c, null), b(o, null), b(l, null), vt(), n(a) === "triage" && (Le(), be.now(), Ge || (Ge = !0, Be()));
    });
  }), wt(() => {
    n(l), Ct(() => {
      n(a) === "triage" && (vt(), Le());
    });
  }), Zt(() => {
    xe(async () => {
      b(D, await tt.facets(), !0);
    });
  }), wt(() => {
    if (!n(D)) return;
    const M = n(D).stacking?.levels ?? [];
    Ct(() => {
      const ee = Dd(n(se), M);
      ee !== n(se) && b(se, al(ee), !0);
    });
  });
  function at(M, ee) {
    b(U, { ...n(U), [M]: ee }, !0);
  }
  function ct(M) {
    if (n(j).sheet !== !1) {
      if (n(j).drill && !n(l)) {
        b(c, M.key, !0), b(
          o,
          {
            ...n(j).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(l, M.key, !0);
        return;
      }
      b(c, M.key, !0), b(
        o,
        {
          ...n(j).toRule(M, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ze(M, ee, ke) {
    const st = new Set(n(d)), it = !st.has(M.key), Dt = ke && n(f) !== null ? n(i).findIndex((Rt) => Rt.key === n(f)) : -1, [en, Wt] = Dt < 0 ? [ee, ee] : Dt < ee ? [Dt, ee] : [ee, Dt];
    for (let Rt = en; Rt <= Wt; Rt++)
      it ? st.add(n(i)[Rt].key) : st.delete(n(i)[Rt].key);
    b(d, st, !0), b(f, M.key, !0);
  }
  function vt() {
    b(d, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function $e(M) {
    b(o, M, !0), b(
      c,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ve(M = !1) {
    b(o, null), b(c, null), M && b(l, null), be.now();
  }
  async function Qe() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Vi(R), await Le(), be.now();
  }
  async function St() {
    if (!n(o)) return;
    b(g, !0);
    const M = n(o).at === "end" ? void 0 : 0, ee = await xe(() => tt.addRule(
      {
        column: n(o).column,
        op: n(o).op,
        value: n(o).value,
        decision: n(o).decision ?? "exclude",
        note: `screen ${n(j).id} ${n(j).title}`
      },
      M
    ));
    b(g, !1), ee && (b(o, null), b(c, null), await Qe());
  }
  async function ht() {
    const M = n(Re);
    if (!M.length) {
      vt();
      return;
    }
    b(g, !0);
    for (const ee of M)
      if (!await xe(() => tt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(j).id} ${n(j).title}`
      }))) break;
    b(g, !1), vt(), b(o, null), b(c, null), await Qe();
  }
  async function Et(M) {
    if (!M || _s(n(Ne), M)) return;
    b(g, !0);
    const ee = await xe(() => tt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(j).id} ${n(j).title}`
    }));
    b(g, !1), ee && await Qe();
  }
  const ut = (M) => Et(ho(M.p ?? "")), O = (M) => Et(M.key);
  async function x(M) {
    b(g, !0), await xe(() => tt.deleteRule(M.id)), b(g, !1), await Qe();
  }
  async function q(M, ee) {
    b(g, !0), await xe(() => tt.moveRule(M.id, ee)), b(g, !1), await Qe();
  }
  async function k() {
    await xe(async () => {
      b(D, await tt.facets(), !0);
    });
  }
  async function P(M, ee) {
    const ke = await xe(() => tt.override(M.s, ee));
    return ke ? (b(w, !0), be(), ke.decision) : M.o ?? null;
  }
  async function H(M) {
    if (n(a) !== "grid") return tt.page(n(o), M);
    const ee = n(Te), ke = await tt.photos({ limit: 500, ...n(he), ...M || {} });
    return n(fe).length && ee === n(Te) && b(fe, tv(n(fe), ke.photos.map(Qr)), !0), ke;
  }
  const te = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function W(M, ee, ke, st = !1) {
    if (n(a) === "grid") {
      if (n(de) && !n(F)) {
        if (st && n(ve) !== null) {
          const it = n(N)?.itemsBetween(n(ve), ke) ?? [];
          b(fe, ul(n(fe), it.map(Qr), !_e(M)), !0);
        } else
          b(fe, rv(n(fe), Qr(M)), !0);
        b(ve, ke, !0);
        return;
      }
      re(M, ee, ke);
      return;
    }
    xe(() => tt.revealOrigin(M.id));
  }
  function re(M, ee, ke) {
    b(
      C,
      {
        name: M.k ?? null,
        frames: te(M),
        cover: M.id,
        origin: ee && hv(ee),
        prints: ee ? pv(ee) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const _e = (M) => n(fe).some((ee) => ee.key === ms(M));
  function ye(M, ee) {
    ce = {
      from: n(fe),
      adding: M === null || !_e(M)
    }, ee !== null && b(ve, ee, !0);
  }
  function me(M) {
    b(fe, ul(ce.from, M.map(Qr), ce.adding), !0);
  }
  function Ae() {
    ce = null;
  }
  function Ce() {
    b(fe, [], !0), b(ve, null);
  }
  const Ie = /* @__PURE__ */ Y(() => n(C) !== null && za(n(C).at, -1, n(J).count, n(J).exhausted) !== null), we = /* @__PURE__ */ Y(() => n(C) !== null && za(n(C).at, 1, n(J).count, n(J).exhausted) !== null), Me = 120;
  let je = !1, dt = 0;
  async function Lt(M, ee = !1) {
    const ke = performance.now();
    if (!n(C) || je || ee && ke - dt < Me) return;
    const st = za(n(C).at, M, n(J).count, n(J).exhausted);
    if (st !== null) {
      dt = ke, je = !0;
      try {
        const it = await n(V)?.walkTo(st);
        if (!it || !n(C)) return;
        re(it.item, it.tile, st);
      } finally {
        je = !1;
      }
    }
  }
  async function bt() {
    const M = n(C)?.at ?? null;
    b(C, null), await ca(), M !== null && n(V)?.focusTile(M);
  }
  function We(M) {
    xe(() => tt.revealPhoto(M.id));
  }
  let Ye = /* @__PURE__ */ X(!1);
  async function Pt(M) {
    if (n(Ye)) return !1;
    b(Ye, !0);
    try {
      return await xe(async () => (await tt.fixStack(M), !0)) ? (n(
        F
        // hidden, so it waits until it is shown
      ) && n(N)?.refresh(), await n(V)?.refresh(), !0) : !1;
    } finally {
      b(Ye, !1);
    }
  }
  async function cn(M, ee) {
    const { frames: ke, cover: st, taken: it } = n(C), Dt = M === "cover" ? df(ke, ee) : M === "remove" ? ff(ee) : vf(ke, it);
    if (!await Pt(Dt) || !n(C)) return;
    const en = M === "remove" ? ke.filter((mt) => mt.id !== ee.id) : ke, Wt = M === "cover" ? ee : en.find((mt) => mt.id === st) ?? en[0], Rt = await n(V)?.indexOf(Wt.id) ?? -1;
    if (!n(C)) return;
    if (Rt < 0) {
      b(C, null);
      return;
    }
    const { item: nr, tile: rr } = n(V).tileAt(Rt);
    re(nr, rr, Rt), n(C).still = !0, n(C).taken = M === "remove" ? [...it, ee.s] : M === "reset" ? [] : it;
  }
  async function Er() {
    const [M] = n(fe)[0].ids;
    if (!await Pt(uf(n(fe)))) return;
    Ce();
    const ee = await n(N)?.indexOf(M) ?? -1;
    ee >= 0 && n(N).flash(ee);
  }
  function un(M, ee, ke, st, it) {
    b(ne, { item: M, tile: ee, at: ke, x: st, y: it }, !0);
  }
  function Bn({ item: M, tile: ee, at: ke }) {
    return [
      { label: "Open", run: () => re(M, ee, ke) },
      ...n(F) ? [] : [{ label: "Same day", run: () => ws(M.id, ke) }],
      { label: "Show in folder", run: () => We(M) }
    ];
  }
  const $t = (M) => tt.day({ photo: M, ...n(K) }).catch(() => null), Ht = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Tr(M) {
    const ee = await xe(() => tt.day({ ...M, ...n(K) }));
    return ee && !ee.day && Oe("That photo has no date, so it is not in any day."), ee?.day ? ee : null;
  }
  let Ur = null;
  async function ws(M, ee) {
    const ke = await Tr({ photo: M });
    !ke || n(F) || (b(C, null), Ur = ee, history.pushState({ photo: M, entered: !0 }, "", Ht(ke.day)), b(F, { ...ke, photo: M }, !0));
  }
  async function wo(M) {
    const ee = await Tr({ day: M });
    !ee || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", Ht(ee.day)), b(F, { ...ee, photo: null }, !0));
  }
  function yo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ht(null)), ys();
  }
  async function ys() {
    b(C, null), b(ne, null), n(F) && (b(F, null), await ca(), Ur !== null && n(N)?.flash(Ur), Ur = null);
  }
  async function ks() {
    const M = new URLSearchParams(location.search).get("day"), ee = M ? await Tr({ day: M }) : null;
    if (!ee) {
      ys();
      return;
    }
    b(C, null), b(ne, null), b(F, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  Zt(ks), wt(() => {
    const M = n(F)?.photo, ee = n(B);
    !M || !ee || Ct(async () => {
      const ke = await ee.indexOf(M);
      ke < 0 || n(F)?.photo !== M || (await ee.walkTo(ke), ee.flash(ke));
    });
  });
  const ko = (M) => tt.photos({ limit: 500, ...n(ue), ...M || {} });
  function xo() {
    xe(() => navigator.clipboard.writeText(lv(
      {
        stacking: n(se),
        sort: n(ae),
        filters: n(U)
      },
      n(fe)
    )));
  }
  var xs = rh();
  Mt("popstate", jt, ks);
  var Ss = Fe(xs);
  {
    var So = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(se).on && n(fe).length > 1 ? Er : null);
        cf(M, {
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
            return n(se);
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
          onfilter: at,
          onsort: (ke) => b(ae, ke, !0),
          onstack: (ke) => b(se, al(ke), !0),
          onclear: () => b(U, {}, !0),
          onselecting: (ke) => b(de, ke, !0),
          onshare: xo,
          get onstackthese() {
            return n(ee);
          },
          get fixing() {
            return n(Ye);
          },
          ondeselect: Ce,
          ontriage: () => b(a, "triage")
        });
      }
    };
    G(Ss, (M) => {
      n(a) === "grid" && M(So);
    });
  }
  var Es = v(Ss, 2);
  {
    var Eo = (M) => {
      Yv(M, {});
    };
    G(Es, (M) => {
      r && M(Eo);
    });
  }
  var ya = v(Es, 2);
  let Ts;
  var Ms = u(ya);
  {
    var To = (M) => {
      var ee = Jv(), ke = u(ee), st = u(ke), it = v(ke, 2);
      Ke(it, 21, () => nl, kn, (mt, tn, Cn) => {
        var jn = Kv();
        let ar;
        var sr = u(jn), et = u(sr), It = v(sr, 1, !0);
        L(() => {
          ar = Pe(jn, 1, "nav svelte-1n46o8q", null, ar, { on: Cn === n(s) }), E(et, n(tn).id), E(It, n(tn).title);
        }), Q("click", jn, () => b(s, Cn, !0)), S(mt, jn);
      });
      var Dt = v(it, 2);
      {
        var en = (mt) => {
          var tn = Xv(), Cn = Fe(tn), jn = u(Cn);
          {
            var ar = (Tt) => {
              var Ot = Uv(), lr = Fe(Ot), Mr = /* @__PURE__ */ Y(() => Ve.bind(null, !0)), ka = v(lr, 2), xa = u(ka);
              L(() => E(xa, `inside ${n(l) ?? ""}`)), Q("click", lr, function(...Sa) {
                n(Mr)?.apply(this, Sa);
              }), S(Tt, Ot);
            }, sr = (Tt) => {
              var Ot = Gv(), lr = u(Ot);
              L(() => E(lr, n(j).relive)), Q("click", Ot, () => Le(!0)), S(Tt, Ot);
            };
            G(jn, (Tt) => {
              n(j).drill && n(l) ? Tt(ar) : n(j).relive && Tt(sr, 1);
            });
          }
          var et = v(Cn, 2);
          {
            var It = (Tt) => {
              var Ot = Vv();
              S(Tt, Ot);
            };
            G(et, (Tt) => {
              n(m) && Tt(It);
            });
          }
          var Nn = v(et, 2);
          {
            let Tt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []);
            Ev(Nn, {
              get rows() {
                return n(i);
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
                return n(Tt);
              },
              get picked() {
                return n(c);
              },
              onpick: ct,
              oncheck: Ze
            });
          }
          S(mt, tn);
        };
        G(Dt, (mt) => {
          n(oe) && mt(en);
        });
      }
      var Wt = v(Dt, 2);
      {
        var Rt = (mt) => {
          Lv(mt, {
            get root() {
              return kr;
            },
            get version() {
              return n(R);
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
            onload: (tn) => xe(() => tt.tree(tn)),
            onpick: ct,
            onexclude: O
          });
        };
        G(Wt, (mt) => {
          n(j).tree && mt(Rt);
        });
      }
      var nr = v(Wt, 2);
      {
        let mt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []), tn = /* @__PURE__ */ Y(() => n(_)?.unmatched ?? null);
        ev(nr, {
          get rules() {
            return n(mt);
          },
          get unmatched() {
            return n(tn);
          },
          get busy() {
            return n(g);
          },
          ondelete: x,
          onmove: q
        });
      }
      var rr = v(nr, 2);
      Wf(rr, { oncomplete: k }), Q("click", st, () => b(a, "grid")), S(M, ee);
    };
    G(Ms, (M) => {
      n(a) === "triage" && M(To);
    });
  }
  var Mo = v(Ms, 2), As = u(Mo);
  {
    var Ao = (M) => {
      var ee = th(), ke = Fe(ee), st = u(ke), it = v(ke, 2), Dt = u(it), en = v(it, 2);
      {
        var Wt = (et) => {
          var It = Qv(), Nn = u(It);
          L(() => E(Nn, n(j).note)), S(et, It);
        };
        G(en, (et) => {
          n(j).note && et(Wt);
        });
      }
      var Rt = v(en, 2);
      {
        var nr = (et) => {
          jf(et, {
            get screen() {
              return n(j);
            }
          });
        };
        G(Rt, (et) => {
          n(j).name === "dimensions" && et(nr);
        });
      }
      var rr = v(Rt, 2);
      Ed(rr, {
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
          return n(w);
        },
        get candidate() {
          return n(o);
        },
        get busy() {
          return n(y);
        },
        onfiles: Be
      });
      var mt = v(rr, 2);
      {
        var tn = (et) => {
          var It = Zv(), Nn = u(It), Tt = u(Nn), Ot = v(Nn, 2), lr = u(Ot), Mr = v(Ot, 2), ka = v(Mr, 2), xa = u(ka);
          {
            var Sa = (Ln) => {
              var or = En("already excluded — nothing left to write");
              S(Ln, or);
            }, Io = (Ln) => {
              var or = En();
              L((zo) => E(or, `one exclude rule each, at the end of the order${zo ?? ""}`), [
                () => n(Re).length < n(d).size ? ` · ${qe(n(d).size - n(Re).length)} already excluded, skipped` : ""
              ]), S(Ln, or);
            };
            G(xa, (Ln) => {
              n(Re).length ? Ln(Io, -1) : Ln(Sa);
            });
          }
          L(
            (Ln, or) => {
              E(Tt, `${Ln ?? ""} ticked`), Ot.disabled = n(g) || !n(Re).length, E(lr, or), Mr.disabled = n(g);
            },
            [
              () => qe(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${qe(n(Re).length)}`
            ]
          ), Q("click", Ot, ht), Q("click", Mr, vt), S(et, It);
        };
        G(mt, (et) => {
          n(d).size && et(tn);
        });
      }
      var Cn = v(mt, 2);
      Xf(Cn, {
        get candidate() {
          return n(o);
        },
        get screen() {
          return n(j);
        },
        get saving() {
          return n(g);
        },
        onedit: $e,
        onconfirm: St,
        onclear: Ve
      });
      var jn = v(Cn, 2);
      {
        var ar = (et) => {
          var It = $v(), Nn = u(It);
          L((Tt, Ot) => E(Nn, `${Tt ?? ""}${Ot ?? ""} loaded${n(T).exhausted ? " · all of them" : ""}${n(T).loading ? " · loading…" : ""} `), [
            () => qe(n(T).count),
            () => n(T).total ? " of " + qe(n(T).total) : ""
          ]), S(et, It);
        }, sr = (et) => {
          var It = eh();
          S(et, It);
        };
        G(jn, (et) => {
          n(ie) ? et(ar) : n(j).sheet === !1 && et(sr, 1);
        });
      }
      L(() => {
        E(st, `${n(j).id ?? ""} · ${n(j).title ?? ""}`), E(Dt, n(j).blurb);
      }), S(M, ee);
    };
    G(As, (M) => {
      n(a) === "triage" && M(Ao);
    });
  }
  var Ps = v(As, 2);
  {
    var Po = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), ke = /* @__PURE__ */ Y(() => n(a) === "triage"), st = /* @__PURE__ */ Y(() => n(a) === "grid" && n(de)), it = /* @__PURE__ */ Y(() => n(a) === "grid" ? n(Ee) : "plain"), Dt = /* @__PURE__ */ Y(() => !n(F)), en = /* @__PURE__ */ Y(() => n(a) === "grid" ? un : null);
        Rn(
          vl(M, {
            get key() {
              return n(Te);
            },
            fetchPage: H,
            get total() {
              return n(ee);
            },
            get triage() {
              return n(ke);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get selecting() {
              return n(st);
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
              return n(en);
            },
            onActivate: W,
            onOverride: P,
            onExcludeFolder: ut,
            onSweepStart: ye,
            onSweepMove: me,
            onSweepEnd: Ae,
            onState: (Wt) => b(T, { ...n(T), ...Wt }, !0)
          }),
          (Wt) => b(N, Wt, !0),
          () => n(N)
        );
      }
    };
    G(Ps, (M) => {
      (n(ie) || n(a) === "grid") && M(Po);
    });
  }
  var Ro = v(Ps, 2);
  {
    var Oo = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => JSON.stringify(n(ue)));
        Rn(
          vl(M, {
            get key() {
              return n(ee);
            },
            fetchPage: ko,
            get look() {
              return n(Ee);
            },
            onMenu: un,
            onActivate: W,
            onState: (ke) => b(I, { ...n(I), ...ke }, !0)
          }),
          (ke) => b(B, ke, !0),
          () => n(B)
        );
      }
    };
    G(Ro, (M) => {
      n(F) && M(Oo);
    });
  }
  var Rs = v(ya, 2);
  {
    var Co = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(F) ? null : (ke) => ws(ke, n(C).at));
        Mf(M, {
          get frames() {
            return n(C).frames;
          },
          get cover() {
            return n(C).cover;
          },
          get origin() {
            return n(C).origin;
          },
          get prints() {
            return n(C).prints;
          },
          get name() {
            return n(C).name;
          },
          get still() {
            return n(C).still;
          },
          get fixing() {
            return n(Ye);
          },
          onfix: cn,
          caption: $t,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Ie);
          },
          get forward() {
            return n(we);
          },
          onstep: Lt,
          onreveal: We,
          onclose: bt
        });
      }
    };
    G(Rs, (M) => {
      n(C) && M(Co);
    });
  }
  var Os = v(Rs, 2);
  {
    var jo = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => Bn(n(ne)));
        ao(M, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(ee);
          },
          onclose: () => b(ne, null)
        });
      }
    };
    G(Os, (M) => {
      n(ne) && M(jo);
    });
  }
  var No = v(Os, 2);
  {
    var Lo = (M) => {
      var ee = nh();
      let ke;
      var st = u(ee);
      L(() => {
        ke = Pe(ee, 1, "status", null, ke, { bare: n(a) === "grid" }), E(st, n(z));
      }), S(M, ee);
    };
    G(No, (M) => {
      n(z) && M(Lo);
    });
  }
  L(() => Ts = Pe(ya, 1, "shell", null, Ts, { bare: n(a) === "grid" })), S(e, xs), Je();
}
nt(["click"]);
wu();
hs();
vc(location.pathname === "/add" ? pd : ah, { target: document.getElementById("app") });
