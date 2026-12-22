var ts = Array.isArray, zo = Array.prototype.indexOf, ra = Array.prototype.includes, _a = Array.from, Fo = Object.defineProperty, pr = Object.getOwnPropertyDescriptor, Do = Object.getOwnPropertyDescriptors, qo = Object.prototype, Bo = Array.prototype, vl = Object.getPrototypeOf, Cs = Object.isExtensible;
function Ho(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Wo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function hl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Yo(e, t, r = !1) {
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
const kt = 2, br = 4, ba = 8, pl = 1 << 24, Vt = 16, Jt = 32, An = 64, Fa = 128, Xt = 512, pt = 1024, gt = 2048, on = 4096, Nt = 8192, Bt = 16384, tr = 32768, Da = 1 << 25, Dn = 65536, aa = 1 << 17, Ko = 1 << 18, xr = 1 << 19, Uo = 1 << 20, vn = 1 << 25, $n = 65536, sa = 1 << 21, _r = 1 << 22, Fn = 1 << 23, Xn = Symbol("$state"), Go = Symbol("legacy props"), Vo = Symbol(""), gl = Symbol("attributes"), qa = Symbol("class"), Ba = Symbol("style"), Ha = Symbol("text"), $r = Symbol("form reset"), Hr = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Xo = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Jo(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Qo() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Zo(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function $o(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ei() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ti(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ni() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ri(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ai() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function si() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function li() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function oi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ii = 1, ci = 2, _l = 4, ui = 8, di = 16, fi = 1, vi = 4, hi = 8, pi = 16, gi = 1, _i = 2, bi = 4, mi = 1, wi = 2, ht = Symbol("uninitialized"), yi = "http://www.w3.org/1999/xhtml";
function ki() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function xi() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Si() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function bl(e) {
  return e === this.v;
}
function Ei(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ml(e) {
  return !Ei(e, this.v);
}
let At = null;
function mr(e) {
  At = e;
}
function Je(e, t = !1, r) {
  At = {
    p: At,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      qe
    ),
    l: null
  };
}
function Qe(e) {
  var t = (
    /** @type {ComponentContext} */
    At
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      zl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, At = t.p, e ?? /** @type {T} */
  {};
}
function wl() {
  return !0;
}
let Un = [];
function yl() {
  var e = Un;
  Un = [], Wo(e);
}
function an(e) {
  if (Un.length === 0 && !Ir) {
    var t = Un;
    queueMicrotask(() => {
      t === Un && yl();
    });
  }
  Un.push(e);
}
function Ti() {
  for (; Un.length > 0; )
    yl();
}
function kl(e) {
  var t = qe;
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
const Mi = -7169;
function it(e, t) {
  e.f = e.f & Mi | t;
}
function ns(e) {
  (e.f & Xt) !== 0 || e.deps === null ? it(e, pt) : it(e, on);
}
function xl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & kt) === 0 || (t.f & $n) === 0 || (t.f ^= $n, xl(
        /** @type {Derived} */
        t.deps
      ));
}
function Sl(e, t, r) {
  (e.f & gt) !== 0 ? t.add(e) : (e.f & on) !== 0 && r.add(e), xl(e.deps), it(e, pt);
}
let Vr = !1;
function Ai(e) {
  var t = Vr;
  try {
    return Vr = !1, [e(), Vr];
  } finally {
    Vr = t;
  }
}
function Pi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, an(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let js = !1;
function Ri() {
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
            t[$r]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Oi(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Yr(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function bn(e) {
  var t = He, r = qe;
  Qt(null), _n(null);
  try {
    return e();
  } finally {
    Qt(t), _n(r);
  }
}
function Ci(e, t, r, a = r) {
  e.addEventListener(t, () => bn(r));
  const s = (
    /** @type {any} */
    e[$r]
  );
  s ? e[$r] = () => {
    s(), a(!0);
  } : e[$r] = () => a(!0), Ri();
}
function ji(e) {
  let t = 0, r = er(0), a;
  return () => {
    os() && (n(r), ma(() => (t === 0 && (a = Ct(() => e(() => zr(r)))), t += 1, () => {
      an(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, zr(r));
      });
    })));
  };
}
var Ni = Dn | xr;
function Li(e, t, r, a) {
  new Ii(e, t, r, a);
}
class Ii {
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
  #b = ji(() => (this.#d = er(this.#p), () => {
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
        qe
      );
      i.b = this, i.f |= Fa, a(l);
    }, this.parent = /** @type {Effect} */
    qe.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Kr(() => {
      this.#v();
    }, Ni);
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
        Si();
        return;
      }
      r = !0, a && oi(), this.#i !== null && Qn(this.#i, () => {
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
    Sl(t, this.#f, this.#g);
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
    var r = qe, a = He, s = At;
    _n(this.#a), Qt(this.#a), mr(this.#a.ctx);
    try {
      return qn.ensure(), t();
    } catch (l) {
      return kl(l), null;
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
              qe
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
function zi(e, t, r, a) {
  const s = Fr;
  var l = e.filter((g) => !g.settled), i = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(i);
    return;
  }
  var c = (
    /** @type {Effect} */
    qe
  ), o = Fi(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((g) => g.promise)) : null;
  function f(g) {
    if ((c.f & Bt) === 0) {
      o();
      try {
        a([...i, ...g]);
      } catch (b) {
        zn(b, c);
      }
      la();
    }
  }
  var _ = El();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ Di(g))).then(f).catch((g) => zn(g, c)).finally(_);
  }
  d ? d.then(() => {
    o(), h(), la();
  }) : h();
}
function Fi() {
  var e = (
    /** @type {Effect} */
    qe
  ), t = He, r = At, a = (
    /** @type {Batch} */
    ze
  );
  return function(l = !0) {
    _n(e), Qt(t), mr(r), l && (e.f & Bt) === 0 && (a?.activate(), a?.apply());
  };
}
function la(e = !0) {
  _n(null), Qt(null), mr(null), e && ze?.deactivate();
}
function El() {
  var e = (
    /** @type {Effect} */
    qe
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
  var t = kt | gt;
  return qe !== null && (qe.f |= xr), {
    ctx: At,
    deps: null,
    effects: null,
    equals: bl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      ht
    ),
    wv: 0,
    parent: qe,
    ac: null
  };
}
const Or = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Di(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    qe
  );
  a === null && Qo();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = er(
    /** @type {V} */
    ht
  ), i = !He, c = /* @__PURE__ */ new Set();
  return tc(() => {
    var o = (
      /** @type {Effect} */
      qe
    ), d = hl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (g) => {
        g !== Hr && d.reject(g);
      }).finally(la);
    } catch (g) {
      d.reject(g), la();
    }
    var f = (
      /** @type {Batch} */
      ze
    );
    if (i) {
      if ((o.f & tr) !== 0)
        var _ = El();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(o)?.reject(Or);
      else
        for (const g of c.values())
          g.reject(Or);
      c.add(d), f.async_deriveds.set(o, d);
    }
    const h = (g, b = void 0) => {
      _?.(), c.delete(d), b !== Or && (f.activate(), b ? (l.f |= Fn, wr(l, b)) : ((l.f & Fn) !== 0 && (l.f ^= Fn), wr(l, g)), f.deactivate());
    };
    d.promise.then(h, (g) => h(null, g || "unknown"));
  }), Yr(() => {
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
function H(e) {
  const t = /* @__PURE__ */ Fr(e);
  return Hl(t), t;
}
// @__NO_SIDE_EFFECTS__
function rs(e) {
  const t = /* @__PURE__ */ Fr(e);
  return t.equals = ml, t;
}
function qi(e) {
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
  var t, r = qe, a = e.parent;
  if (!Pn && a !== null && e.v !== ht && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Bt | Nt)) !== 0)
    return ki(), e.v;
  _n(a);
  try {
    e.f &= ~$n, qi(e), t = Ul(e);
  } finally {
    _n(r);
  }
  return t;
}
function Tl(e) {
  var t = as(e);
  if (!e.equals(t) && (e.wv = Yl(), (!ze?.is_fork || e.deps === null) && (ze !== null ? (ze.capture(e, t, !0), Wa?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    it(e, pt);
    return;
  }
  Pn || (sn !== null ? (os() || ze?.is_fork) && sn.set(e, t) : ns(e));
}
function Bi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Hr), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), Dr(t, 0), is(t));
}
function Ml(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && yr(t);
}
let Ea = null, ir = null, ze = null, Wa = null, sn = null, Ya = null, Ir = !1, Ta = !1, vr = null, ea = null;
var Ns = 0;
let Hi = 1;
class qn {
  id = Hi++;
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
        it(s, gt), r(s);
      for (s of a.m)
        it(s, on), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Yi());
    for (const o of this.#c)
      this.#u.delete(o), it(o, gt), this.schedule(o);
    for (const o of this.#u)
      it(o, on), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = vr = [], a = [], s = ea = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (d) {
        throw Rl(o), this.#b() || this.discard(), d;
      }
    if (ze = null, s.length > 0) {
      var l = qn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (vr = null, ea = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, d] of this.#f)
        Pl(o, d);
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
    t.f ^= pt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, i = (l & (Jt | An)) !== 0, c = i && (l & pt) !== 0, o = c || (l & Nt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        i ? s.f ^= pt : (l & br) !== 0 ? r.push(s) : Ur(s) && ((l & Vt) !== 0 && this.#u.add(s), yr(s));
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
      if (s !== null && !((a.f & kt) !== 0 && (a.f & (gt | on)) === 0))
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
            l & (_r | Vt) && !this.async_deriveds.has(i) && (this.#u.delete(i), it(i, gt), this.schedule(i));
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
      Sl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== ht && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Fn) === 0 && (this.current.set(t, [r, a]), sn?.set(t, r)), this.is_fork || (t.v = r);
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
      Ns = 0, Ya = null, vr = null, ea = null, Ta = !1, ze = null, sn = null, Jn.clear();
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
      for (const [h, [g, b]] of this.current) {
        if (_.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            _.current.get(h)[0]
          );
          if (t && g !== a)
            _.current.set(h, [g, b]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, g] of this.async_deriveds) {
          const b = _.async_deriveds.get(h);
          b && g.promise.then(b.resolve).catch(b.reject);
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
              _.unskip_effect(h, (g) => {
                (g.f & (Vt | _r)) !== 0 ? _.schedule(g) : _.#v([g]);
              });
          _.activate();
          var i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var o of r)
            Al(o, l, i, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([h, g]) => {
            const b = this.current.get(h);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#p)
              (h.f & (Bt | Nt | aa)) === 0 && ss(h, d, c) && ((h.f & (_r | Vt)) !== 0 ? (it(h, gt), _.schedule(h)) : _.#c.add(h));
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
    return (this.#i ??= hl()).promise;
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
    if (Ya = t, t.b?.is_pending && (t.f & (br | ba | pl)) !== 0 && (t.f & tr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (vr !== null && r === qe && (He === null || (He.f & kt) === 0))
        return;
      if ((a & (An | Jt)) !== 0) {
        if ((a & pt) === 0)
          return;
        r.f ^= pt;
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
function Wi(e) {
  var t = Ir;
  Ir = !0;
  try {
    for (var r; ; ) {
      if (Ti(), ze === null)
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
function Yi() {
  try {
    ni();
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
      if ((a.f & (Bt | Nt)) === 0 && Ur(a) && (wn = /* @__PURE__ */ new Set(), yr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Dl(a), wn?.size > 0)) {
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
function Al(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & kt) !== 0 ? Al(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (_r | Vt)) !== 0 && (l & gt) === 0 && ss(s, t, a) && (it(s, gt), ls(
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
      if (ra.call(t, s))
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
function Pl(e, t) {
  if (!((e.f & Jt) !== 0 && (e.f & pt) !== 0)) {
    (e.f & gt) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), it(e, pt);
    for (var r = e.first; r !== null; )
      Pl(r, t), r = r.next;
  }
}
function Rl(e) {
  it(e, pt);
  for (var t = e.first; t !== null; )
    Rl(t), t = t.next;
}
let oa = /* @__PURE__ */ new Set();
const Jn = /* @__PURE__ */ new Map();
let Ol = !1;
function er(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: bl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const r = er(e);
  return Hl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ki(e, t = !1, r = !0) {
  const a = er(e);
  return t || (a.equals = ml), a;
}
function m(e, t, r = !1) {
  He !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (He.f & aa) !== 0) && wl() && (He.f & (kt | Vt | _r | aa)) !== 0 && (hn === null || !hn.has(e)) && li();
  let a = r ? Ge(t) : t;
  return wr(e, a, ea);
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
      (e.f & gt) !== 0 && as(s), sn === null && ns(s);
    }
    e.wv = Yl(), Cl(e, gt, r), qe !== null && (qe.f & pt) !== 0 && (qe.f & (Jt | An)) === 0 && (Kt === null ? ac([e]) : Kt.push(e)), !a.is_fork && oa.size > 0 && !Ol && Ui();
  }
  return t;
}
function Ui() {
  Ol = !1;
  for (const e of oa) {
    (e.f & pt) !== 0 && it(e, on);
    let t;
    try {
      t = Ur(e);
    } catch {
      t = !0;
    }
    t && yr(e);
  }
  oa.clear();
}
function Gi(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return m(e, r), a;
}
function zr(e) {
  m(e, e.v + 1);
}
function Cl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var i = a[l], c = i.f, o = (c & gt) === 0;
      if (o && it(i, t), (c & aa) !== 0)
        oa.add(
          /** @type {Effect} */
          i
        );
      else if ((c & kt) !== 0) {
        var d = (
          /** @type {Derived} */
          i
        );
        sn?.delete(d), (c & $n) === 0 && (c & Xt && (qe === null || (qe.f & sa) === 0) && (i.f |= $n), Cl(d, on, r));
      } else if (o) {
        var f = (
          /** @type {Effect} */
          i
        );
        (c & Vt) !== 0 && wn !== null && wn.add(f), r !== null ? r.push(f) : ls(f);
      }
    }
}
function Ge(e) {
  if (typeof e != "object" || e === null || Xn in e)
    return e;
  const t = vl(e);
  if (t !== qo && t !== Bo)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ts(e), s = /* @__PURE__ */ J(0), l = Zn, i = (c) => {
    if (Zn === l)
      return c();
    var o = He, d = Zn;
    Qt(null), Fs(l);
    var f = c();
    return Qt(o), Fs(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, o, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && ai();
        var f = r.get(o);
        return f === void 0 ? i(() => {
          var _ = /* @__PURE__ */ J(d.value);
          return r.set(o, _), _;
        }) : m(f, d.value, !0), !0;
      },
      deleteProperty(c, o) {
        var d = r.get(o);
        if (d === void 0) {
          if (o in c) {
            const f = i(() => /* @__PURE__ */ J(ht));
            r.set(o, f), zr(s);
          }
        } else
          m(d, ht), zr(s);
        return !0;
      },
      get(c, o, d) {
        if (o === Xn)
          return e;
        var f = r.get(o), _ = o in c;
        if (f === void 0 && (!_ || pr(c, o)?.writable) && (f = i(() => {
          var g = Ge(_ ? c[o] : ht), b = /* @__PURE__ */ J(g);
          return b;
        }), r.set(o, f)), f !== void 0) {
          var h = n(f);
          return h === ht ? void 0 : h;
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
          if (_ !== void 0 && h !== ht)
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
        var d = r.get(o), f = d !== void 0 && d.v !== ht || Reflect.has(c, o);
        if (d !== void 0 || qe !== null && (!f || pr(c, o)?.writable)) {
          d === void 0 && (d = i(() => {
            var h = f ? Ge(c[o]) : ht, g = /* @__PURE__ */ J(h);
            return g;
          }), r.set(o, d));
          var _ = n(d);
          if (_ === ht)
            return !1;
        }
        return f;
      },
      set(c, o, d, f) {
        var _ = r.get(o), h = o in c;
        if (a && o === "length")
          for (var g = d; g < /** @type {Source<number>} */
          _.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? m(b, ht) : g in c && (b = i(() => /* @__PURE__ */ J(ht)), r.set(g + "", b));
          }
        if (_ === void 0)
          (!h || pr(c, o)?.writable) && (_ = i(() => /* @__PURE__ */ J(void 0)), m(_, Ge(d)), r.set(o, _));
        else {
          h = _.v !== ht;
          var y = i(() => Ge(d));
          m(_, y);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, o);
        if (p?.set && p.set.call(f, d), !h) {
          if (a && typeof o == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), M = Number(o);
            Number.isInteger(M) && M >= w.v && m(w, M + 1);
          }
          zr(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var o = Reflect.ownKeys(c).filter((_) => {
          var h = r.get(_);
          return h === void 0 || h.v !== ht;
        });
        for (var [d, f] of r)
          f.v !== ht && !(d in c) && o.push(d);
        return o;
      },
      setPrototypeOf() {
        si();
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
function Vi(e, t) {
  return Object.is(Is(e), Is(t));
}
var jt, jl, Nl, Ll;
function Xi() {
  if (jt === void 0) {
    jt = window, jl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Nl = pr(t, "firstChild").get, Ll = pr(t, "nextSibling").get, Cs(e) && (e[qa] = void 0, e[gl] = null, e[Ba] = void 0, e.__e = void 0), Cs(r) && (r[Ha] = void 0);
  }
}
function Mn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ia(e) {
  return (
    /** @type {TemplateNode | null} */
    Nl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Wr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ll.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ ia(e);
}
function De(e, t = !1) {
  {
    var r = /* @__PURE__ */ ia(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Wr(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Wr(a);
  return a;
}
function Ji(e) {
  e.textContent = "";
}
function Il() {
  return !1;
}
function Qi(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Zi(e) {
  qe === null && (He === null && ti(), ei()), Pn && $o();
}
function $i(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function On(e, t) {
  var r = qe;
  r !== null && (r.f & Nt) !== 0 && (e |= Nt);
  var a = {
    ctx: At,
    deps: null,
    nodes: null,
    f: e | gt | Xt,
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
  if (s !== null && (s.parent = r, r !== null && $i(s, r), He !== null && (He.f & kt) !== 0 && (e & An) === 0)) {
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
function Yr(e) {
  const t = On(ba, null);
  return it(t, pt), t.teardown = e, t;
}
function wt(e) {
  Zi();
  var t = (
    /** @type {Effect} */
    qe.f
  ), r = !He && (t & Jt) !== 0 && At !== null && !At.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      At
    );
    (a.e ??= []).push(e);
  } else
    return zl(e);
}
function zl(e) {
  return On(br | Uo, e);
}
function ec(e) {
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
function tc(e) {
  return On(_r | xr, e);
}
function ma(e, t = 0) {
  return On(ba | t, e);
}
function L(e, t = [], r = [], a = []) {
  zi(a, t, r, (s) => {
    On(ba, () => {
      e(...s.map(n));
    });
  });
}
function Kr(e, t = 0) {
  var r = On(Vt | t, e);
  return r;
}
function Gt(e) {
  return On(Jt | xr, e);
}
function Fl(e) {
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
      s.abort(Hr);
    });
    var a = r.next;
    (r.f & An) !== 0 ? r.parent = null : Ft(r, t), r = a;
  }
}
function nc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Jt) === 0 && Ft(t), t = r;
  }
}
function Ft(e, t = !0) {
  var r = !1;
  (t || (e.f & Ko) !== 0) && e.nodes !== null && e.nodes.end !== null && (rc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Da, is(e, t && !r), Dr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  Fl(e), e.f ^= Da, e.f |= Bt;
  var s = e.parent;
  s !== null && s.first !== null && Dl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function rc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Wr(e);
    e.remove(), e = r;
  }
}
function Dl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Qn(e, t, r = !0) {
  var a = [];
  ql(e, a, !0);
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
function ql(e, t, r) {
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
        ql(s, t, i ? r : !1);
      }
      s = l;
    }
  }
}
function ca(e) {
  Bl(e, !0);
}
function Bl(e, t) {
  if ((e.f & Nt) !== 0) {
    e.f ^= Nt, (e.f & pt) === 0 && (it(e, gt), qn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Dn) !== 0 || (r.f & Jt) !== 0;
      Bl(r, s ? t : !1), r = a;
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
      var s = r === a ? null : /* @__PURE__ */ Wr(r);
      t.append(r), r = s;
    }
}
let ta = !1, Pn = !1;
function zs(e) {
  Pn = e;
}
let He = null, ln = !1;
function Qt(e) {
  He = e;
}
let qe = null;
function _n(e) {
  qe = e;
}
let hn = null;
function Hl(e) {
  He !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let zt = null, qt = 0, Kt = null;
function ac(e) {
  Kt = e;
}
let Wl = 1, Gn = 0, Zn = Gn;
function Fs(e) {
  Zn = e;
}
function Yl() {
  return ++Wl;
}
function Ur(e) {
  var t = e.f;
  if ((t & gt) !== 0)
    return !0;
  if (t & kt && (e.f &= ~$n), (t & on) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (Ur(
        /** @type {Derived} */
        l
      ) && Tl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Xt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && it(e, pt);
  }
  return !1;
}
function Kl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & kt) !== 0 ? Kl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (r ? it(l, gt) : (l.f & pt) !== 0 && it(l, on), ls(
        /** @type {Effect} */
        l
      ));
    }
}
function Ul(e) {
  var t = zt, r = qt, a = Kt, s = He, l = hn, i = At, c = ln, o = Zn, d = e.f;
  zt = /** @type {null | Value[]} */
  null, qt = 0, Kt = null, He = (d & (Jt | An)) === 0 ? e : null, hn = null, mr(e.ctx), ln = !1, Zn = ++Gn, e.ac !== null && (bn(() => {
    e.ac.abort(Hr);
  }), e.ac = null);
  try {
    e.f |= sa;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= tr;
    var h = e.deps, g = ze?.is_fork;
    if (zt !== null) {
      var b;
      if (g || Dr(e, qt), h !== null && qt > 0)
        for (h.length = qt + zt.length, b = 0; b < zt.length; b++)
          h[qt + b] = zt[b];
      else
        e.deps = h = zt;
      if (os() && (e.f & Xt) !== 0)
        for (b = qt; b < h.length; b++)
          (h[b].reactions ??= []).push(e);
    } else !g && h !== null && qt < h.length && (Dr(e, qt), h.length = qt);
    if (wl() && Kt !== null && !ln && h !== null && (e.f & (kt | on | gt)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Kt.length; b++)
        Kl(
          Kt[b],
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
    return kl(y);
  } finally {
    e.f ^= sa, zt = t, qt = r, Kt = a, He = s, hn = l, mr(i), ln = c, Zn = o;
  }
}
function sc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = zo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & kt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (zt === null || !ra.call(zt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Xt) !== 0 && (l.f ^= Xt, l.f &= ~$n), l.v !== ht && ns(l), l.ac !== null && bn(() => {
      l.ac.abort(Hr), l.ac = null, it(l, gt);
    }), Bi(l), Dr(l, 0);
  }
}
function Dr(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      sc(e, r[a]);
}
function yr(e) {
  var t = e.f;
  if ((t & Bt) === 0) {
    it(e, pt);
    var r = qe, a = ta;
    qe = e, ta = (t & (Jt | An)) === 0;
    try {
      (t & (Vt | pl)) !== 0 ? nc(e) : is(e), Fl(e);
      var s = Ul(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Wl;
      var l;
    } finally {
      ta = a, qe = r;
    }
  }
}
async function ua() {
  await Promise.resolve(), Wi();
}
function n(e) {
  var t = e.f, r = (t & kt) !== 0;
  if (He !== null && !ln) {
    var a = qe !== null && (qe.f & Bt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = He.deps;
      if ((He.f & sa) !== 0)
        e.rv < Gn && (e.rv = Gn, zt === null && s !== null && s[qt] === e ? qt++ : zt === null ? zt = [e] : zt.push(e));
      else {
        He.deps ??= [], ra.call(He.deps, e) || He.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [He] : ra.call(l, He) || l.push(He);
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
      return ((i.f & pt) === 0 && i.reactions !== null || Vl(i)) && (c = as(i)), Jn.set(i, c), c;
    }
    var o = (i.f & Xt) === 0 && !ln && He !== null && (ta || (He.f & Xt) !== 0), d = (i.f & tr) === 0;
    Ur(i) && (o && (i.f |= Xt), Tl(i)), o && !d && (Ml(i), Gl(i));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Fn) !== 0)
    throw e.v;
  return e.v;
}
function Gl(e) {
  if (e.f |= Xt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & kt) !== 0 && (t.f & Xt) === 0 && (Ml(
        /** @type {Derived} */
        t
      ), Gl(
        /** @type {Derived} */
        t
      ));
}
function Vl(e) {
  if (e.v === ht) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Jn.has(t) || (t.f & kt) !== 0 && Vl(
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
const lc = ["touchstart", "touchmove"];
function oc(e) {
  return lc.includes(e);
}
const Cr = Symbol("events"), Xl = /* @__PURE__ */ new Set(), Ka = /* @__PURE__ */ new Set();
function ic(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || Ua.call(t, l), !l.cancelBubble)
      return bn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? an(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Mt(e, t, r, a, s) {
  var l = { capture: a, passive: s }, i = ic(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Yr(() => {
    t.removeEventListener(e, i, l);
  });
}
function Z(e, t, r) {
  (t[Cr] ??= {})[e] = r;
}
function nt(e) {
  for (var t = 0; t < e.length; t++)
    Xl.add(e[t]);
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
    Fo(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || r;
      }
    });
    var f = He, _ = qe;
    Qt(null), _n(null);
    try {
      for (var h, g = []; l !== null && l !== t; ) {
        try {
          var b = l[Cr]?.[a];
          b != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && b.call(l, e);
        } catch (y) {
          h ? g.push(y) : h = y;
        }
        if (e.cancelBubble) break;
        i++, l = i < s.length ? (
          /** @type {Element} */
          s[i]
        ) : null;
      }
      if (h) {
        for (let y of g)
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
const cc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function uc(e) {
  return (
    /** @type {string} */
    cc?.createHTML(e) ?? e
  );
}
function dc(e) {
  var t = Qi("template");
  return t.innerHTML = uc(e.replaceAll("<!>", "<!---->")), t.content;
}
function da(e, t) {
  var r = (
    /** @type {Effect} */
    qe
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var r = (t & mi) !== 0, a = (t & wi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = dc(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ia(s)));
    var i = (
      /** @type {TemplateNode} */
      a || jl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ia(i)
      ), o = (
        /** @type {TemplateNode} */
        i.lastChild
      );
      da(c, o);
    } else
      da(i, i);
    return i;
  };
}
function En(e = "") {
  {
    var t = Mn(e + "");
    return da(t, t), t;
  }
}
function Tn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Mn();
  return e.append(t, r), da(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ga = !0;
function S(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ha] ??= e.nodeValue) && (e[Ha] = r, e.nodeValue = `${r}`);
}
function fc(e, t) {
  return vc(e, t);
}
const Xr = /* @__PURE__ */ new Map();
function vc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: i = !0, transformError: c }) {
  Xi();
  var o = void 0, d = ec(() => {
    var f = r ?? t.appendChild(Mn());
    Li(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (g) => {
        Je({});
        var b = (
          /** @type {ComponentContext} */
          At
        );
        l && (b.c = l), s && (a.$$events = s), Ga = i, o = e(g, a) || {}, Ga = !0, Qe();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), h = (g) => {
      for (var b = 0; b < g.length; b++) {
        var y = g[b];
        if (!_.has(y)) {
          _.add(y);
          var p = oc(y);
          for (const I of [t, document]) {
            var w = Xr.get(I);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Xr.set(I, w));
            var M = w.get(y);
            M === void 0 ? (I.addEventListener(y, Ua, { passive: p }), w.set(y, 1)) : w.set(y, M + 1);
          }
        }
      }
    };
    return h(_a(Xl)), Ka.add(h), () => {
      for (var g of _)
        for (const p of [t, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Xr.get(p)
          ), y = (
            /** @type {number} */
            b.get(g)
          );
          --y == 0 ? (p.removeEventListener(g, Ua), b.delete(g), b.size === 0 && Xr.delete(p)) : b.set(g, y);
        }
      Ka.delete(h), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return hc.set(o, d), o;
}
let hc = /* @__PURE__ */ new WeakMap();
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
        ca(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ca(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
    ), s = Il();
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
function V(e, t, r = !1) {
  var a = new us(e), s = r ? Dn : 0;
  function l(i, c) {
    a.ensure(i, c);
  }
  Kr(() => {
    var i = !1;
    t((c, o = 0) => {
      i = !0, l(o, c);
    }), i || l(-1, null);
  }, s);
}
const pc = Symbol("NaN");
function gc(e, t, r) {
  var a = new us(e);
  Kr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    pc), a.ensure(s, r);
  });
}
function kn(e, t) {
  return t;
}
function _c(e, t, r) {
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
      Ji(f), f.append(d), e.items.clear();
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
function Ue(e, t, r, a, s, l = null) {
  var i = e, c = /* @__PURE__ */ new Map(), o = (t & _l) !== 0;
  if (o) {
    var d = (
      /** @type {Element} */
      e
    );
    i = d.appendChild(Mn());
  }
  var f = null, _ = /* @__PURE__ */ rs(() => {
    var I = r();
    return (
      /** @type {V[]} */
      ts(I) ? I : I == null ? [] : _a(I)
    );
  }), h, g = /* @__PURE__ */ new Map(), b = !0;
  function y(I) {
    (M.effect.f & Bt) === 0 && (M.pending.delete(I), M.fallback = f, bc(M, h, i, t, a), f !== null && (h.length === 0 ? (f.f & vn) === 0 ? ca(f) : (f.f ^= vn, jr(f, null, i)) : Qn(f, () => {
      f = null;
    })));
  }
  function p(I) {
    M.pending.delete(I);
  }
  var w = Kr(() => {
    h = /** @type {V[]} */
    n(_);
    for (var I = h.length, A = /* @__PURE__ */ new Set(), q = (
      /** @type {Batch} */
      ze
    ), G = Il(), re = 0; re < I; re += 1) {
      var le = h[re], C = a(le, re), j = b ? null : c.get(C);
      j ? (j.v && wr(j.v, le), j.i && wr(j.i, re), G && q.unskip_effect(j.e)) : (j = mc(
        c,
        b ? i : qs ??= Mn(),
        le,
        C,
        re,
        s,
        t,
        r
      ), b || (j.e.f |= vn), c.set(C, j)), A.add(C);
    }
    if (I === 0 && l && !f && (b ? f = Gt(() => l(i)) : (f = Gt(() => l(qs ??= Mn())), f.f |= vn)), I > A.size && Zo(), !b)
      if (g.set(q, A), G) {
        for (const [D, F] of c)
          A.has(D) || q.skip_effect(F.e);
        q.oncommit(y), q.ondiscard(p);
      } else
        y(q);
    n(_);
  }), M = { effect: w, items: c, pending: g, outrogroups: null, fallback: f };
  b = !1;
}
function Ar(e) {
  for (; e !== null && (e.f & Jt) === 0; )
    e = e.next;
  return e;
}
function bc(e, t, r, a, s) {
  var l = (a & ui) !== 0, i = t.length, c = e.items, o = Ar(e.effect.first), d, f = null, _, h = [], g = [], b, y, p, w;
  if (l)
    for (w = 0; w < i; w += 1)
      b = t[w], y = s(b, w), p = /** @type {EachItem} */
      c.get(y).e, (p.f & vn) === 0 && (p.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(p));
  for (w = 0; w < i; w += 1) {
    if (b = t[w], y = s(b, w), p = /** @type {EachItem} */
    c.get(y).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(p), j.done.delete(p);
    if ((p.f & Nt) !== 0 && (ca(p), l && (p.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vn) !== 0)
      if (p.f ^= vn, p === o)
        jr(p, null, r);
      else {
        var M = f ? f.next : o;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), In(e, f, p), In(e, p, M), jr(p, M, r), f = p, h = [], g = [], o = Ar(f.next);
        continue;
      }
    if (p !== o) {
      if (d !== void 0 && d.has(p)) {
        if (h.length < g.length) {
          var I = g[0], A;
          f = I.prev;
          var q = h[0], G = h[h.length - 1];
          for (A = 0; A < h.length; A += 1)
            jr(h[A], I, r);
          for (A = 0; A < g.length; A += 1)
            d.delete(g[A]);
          In(e, q.prev, G.next), In(e, f, q), In(e, G, I), o = I, f = G, w -= 1, h = [], g = [];
        } else
          d.delete(p), jr(p, o, r), In(e, p.prev, p.next), In(e, p, f === null ? e.effect.first : f.next), In(e, f, p), f = p;
        continue;
      }
      for (h = [], g = []; o !== null && o !== p; )
        (d ??= /* @__PURE__ */ new Set()).add(o), g.push(o), o = Ar(o.next);
      if (o === null)
        continue;
    }
    (p.f & vn) === 0 && h.push(p), f = p, o = Ar(p.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Va(e, _a(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var re = [];
    if (d !== void 0)
      for (p of d)
        (p.f & Nt) === 0 && re.push(p);
    for (; o !== null; )
      (o.f & Nt) === 0 && o !== e.fallback && re.push(o), o = Ar(o.next);
    var le = re.length;
    if (le > 0) {
      var C = (a & _l) !== 0 && i === 0 ? r : null;
      if (l) {
        for (w = 0; w < le; w += 1)
          re[w].nodes?.a?.measure();
        for (w = 0; w < le; w += 1)
          re[w].nodes?.a?.fix();
      }
      _c(e, re, C);
    }
  }
  l && an(() => {
    if (_ !== void 0)
      for (p of _)
        p.nodes?.a?.apply();
  });
}
function mc(e, t, r, a, s, l, i, c) {
  var o = (i & ii) !== 0 ? (i & di) === 0 ? /* @__PURE__ */ Ki(r, !1, !1) : er(r) : null, d = (i & ci) !== 0 ? er(s) : null;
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
        /* @__PURE__ */ Wr(a)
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
  Kr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
  }, Dn);
}
const wc = () => performance.now(), xn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => wc(),
  tasks: /* @__PURE__ */ new Set()
};
function Jl() {
  const e = xn.now();
  xn.tasks.forEach((t) => {
    t.c(e) || (xn.tasks.delete(t), t.f());
  }), xn.tasks.size !== 0 && xn.tick(Jl);
}
function yc(e) {
  let t;
  return xn.tasks.size === 0 && xn.tick(Jl), {
    promise: new Promise((r) => {
      xn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      xn.tasks.delete(t);
    }
  };
}
function Jr(e, t) {
  bn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function kc(e) {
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
    const i = kc(s.trim());
    t[i] = l.trim();
  }
  return t;
}
const xc = (e) => e;
function fa(e, t, r, a) {
  var s = (e & gi) !== 0, l = (e & _i) !== 0, i = s && l, c = (e & bi) !== 0, o = i ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, h, g;
  function b() {
    return bn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var y = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      l || h?.abort(), h = Xa(
        t,
        b(),
        g,
        1,
        () => {
          Jr(t, "introstart");
        },
        () => {
          Jr(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(I) {
      if (!l) {
        I?.(), d = void 0;
        return;
      }
      t.inert = !0, g = Xa(
        t,
        b(),
        h,
        0,
        () => {
          Jr(t, "outrostart");
        },
        () => {
          Jr(t, "outroend"), I?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    qe
  );
  if ((p.nodes.t ??= []).push(y), s && Ga) {
    var w = c;
    if (!w) {
      for (var M = (
        /** @type {Effect | null} */
        p.parent
      ); M && (M.f & Dn) !== 0; )
        for (; (M = M.parent) && (M.f & Vt) === 0; )
          ;
      w = !M || (M.f & tr) !== 0;
    }
    w && Sr(() => {
      Ct(() => y.in());
    });
  }
}
function Xa(e, t, r, a, s, l) {
  var i = a === 1;
  if (Ho(t)) {
    var c, o = !1;
    return an(() => {
      if (!o) {
        var w = t({ direction: i ? "in" : "out" });
        c = Xa(e, w, r, a, s, l);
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
  const { delay: d = 0, css: f, tick: _, easing: h = xc } = t;
  var g = [];
  if (i && r === void 0 && (_ && _(0, 1), f)) {
    var b = Bs(f(0, 1));
    g.push(b, b);
  }
  var y = () => 1 - a, p = e.animate(g, { duration: d, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var M = a - w, I = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), A = [];
    if (I > 0) {
      var q = !1;
      if (f)
        for (var G = Math.ceil(I / 16.666666666666668), re = 0; re <= G; re += 1) {
          var le = w + M * h(re / G), C = Bs(f(le, 1 - le));
          A.push(C), q ||= C.overflow === "hidden";
        }
      q && (e.style.overflow = "hidden"), y = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return w + M * h(j / I);
      }, _ && yc(() => {
        if (p.playState !== "running") return !1;
        var j = y();
        return _(j, 1 - j), !0;
      });
    }
    p = e.animate(A, { duration: I, fill: "forwards" }), p.onfinish = () => {
      y = () => a, _?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = fn);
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
function Ql(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Ql(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Sc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Ql(e)) && (a && (a += " "), a += t);
  return a;
}
function Ec(e) {
  return typeof e == "object" ? Sc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Tc(e, t, r) {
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
function Mc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ws(a)), s && (r += Ws(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Re(e, t, r, a, s, l) {
  var i = (
    /** @type {any} */
    e[qa]
  );
  if (i !== r || i === void 0) {
    var c = Tc(r, a, l);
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
function vt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ba]
  );
  if (s !== t) {
    var l = Mc(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ba] = t;
  } else a && (Array.isArray(a) ? (Ma(e, r?.[0], a[0]), Ma(e, r?.[1], a[1], "important")) : Ma(e, r, a));
  return a;
}
function Nr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ts(t))
      return xi();
    for (var a of e.options)
      a.selected = t.includes(Ys(a));
    return;
  }
  for (a of e.options) {
    var s = Ys(a);
    if (Vi(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Qr(e) {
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
  }), Yr(() => {
    t.disconnect();
  });
}
function Ys(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ac = Symbol("is custom element"), Pc = Symbol("is html"), Rc = Xo ? "progress" : "PROGRESS";
function ur(e, t) {
  var r = fs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Rc) || (e.value = t ?? "");
}
function Oc(e, t) {
  var r = fs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Ee(e, t, r, a) {
  var s = fs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Vo] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Cc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function fs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[gl] ??= {
      [Ac]: e.nodeName.includes("-"),
      [Pc]: e.namespaceURI === yi
    }
  );
}
var Ks = /* @__PURE__ */ new Map();
function Cc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ks.get(t);
  if (r) return r;
  Ks.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = Do(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && r.push(i);
    s = vl(s);
  }
  return r;
}
function Zl(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Ci(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Aa(e) ? Pa(l) : l, r(l), ze !== null && a.add(ze), await ua(), l !== (l = t())) {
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
var jc = /* @__PURE__ */ new vs({
  box: "border-box"
});
function qr(e, t, r) {
  var a = jc.observe(e, () => r(e[t]));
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
    qe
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
function Nc(e, t, r = t) {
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
  }), Sr(s), Yr(() => {
    removeEventListener("scroll", s);
  });
}
function $l(e, t) {
  Oi(window, ["resize"], () => bn(() => t(window[e])));
}
function se(e, t, r, a) {
  var s = !0, l = (r & hi) !== 0, i = (r & pi) !== 0, c = (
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
    var h = Xn in e || Go in e;
    _ = pr(e, t)?.set ?? (h && t in e ? (A) => e[t] = A : void 0);
  }
  var g, b = !1;
  l ? [g, b] = Ai(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = f(), _ && (ri(), _(g)));
  var y;
  if (y = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? f() : (o = !0, A);
  }, (r & vi) === 0)
    return y;
  if (_) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, q) {
        return arguments.length > 0 ? ((!q || p || b) && _(q ? y() : A), A) : y();
      })
    );
  }
  var w = !1, M = ((r & fi) !== 0 ? Fr : rs)(() => (w = !1, y()));
  l && n(M);
  var I = (
    /** @type {Effect} */
    qe
  );
  return (
    /** @type {() => V} */
    (function(A, q) {
      if (arguments.length > 0) {
        const G = q ? n(M) : l ? Ge(A) : A;
        return m(M, G), w = !0, c !== void 0 && (c = G), A;
      }
      return Pn && w || (I.f & Bt) !== 0 ? M.v : n(M);
    })
  );
}
function Zt(e) {
  At === null && Jo(), wt(() => {
    const t = Ct(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Lc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Lc);
function Ic(e) {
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
  const r = await fetch(e + Ic(t));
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
function zc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Fc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function St(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Gs.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gs[r]}`;
}
function Be(e) {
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
}, eo = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Dc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, va = (e) => Dc[e.hint], to = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ja = (e) => e ? hr(e) : "No reliable date";
function qc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Yn = (e, t, r = t + "s") => `${Be(e)} ${e === 1 ? t : r}`, Qa = (e, t) => [e && Yn(e, "photo"), t && Yn(t, "video")].filter(Boolean).join(" and ");
var cr = /* @__PURE__ */ T('<li class="svelte-7wjaef"> </li>'), Bc = /* @__PURE__ */ T(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Hc = /* @__PURE__ */ T(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Wc = /* @__PURE__ */ T('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Yc = /* @__PURE__ */ T('<p class="why svelte-7wjaef"> </p>'), Kc = /* @__PURE__ */ T('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Uc = /* @__PURE__ */ T('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button>Add more</button></footer></section>');
function Gc(e, t) {
  Je(t, !0);
  const r = /* @__PURE__ */ H(() => t.batch.summary), a = /* @__PURE__ */ H(() => Qa(n(r).photos, n(r).videos)), s = /* @__PURE__ */ H(() => Object.values(n(r).other).reduce((z, X) => z + X, 0)), l = /* @__PURE__ */ H(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var i = Uc(), c = u(i), o = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} copied into the library and checked`), [() => St(n(r).bytes)]), k(z, X);
    };
    V(f, (z) => {
      n(r).bytes && z(_);
    });
  }
  var h = v(f, 2);
  {
    var g = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} turned down, and remembered for next time`), [() => Be(n(r).discarded)]), k(z, X);
    };
    V(h, (z) => {
      n(r).discarded && z(g);
    });
  }
  var b = v(h, 2);
  {
    var y = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} already in the library`), [() => Yn(n(r).library, "file was", "files were")]), k(z, X);
    };
    V(b, (z) => {
      n(r).library && z(y);
    });
  }
  var p = v(b, 2);
  {
    var w = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} you turned down before`), [() => Yn(n(r).turned_down, "file", "files")]), k(z, X);
    };
    V(p, (z) => {
      n(r).turned_down && z(w);
    });
  }
  var M = v(p, 2);
  {
    var I = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} of another here`), [
        () => Yn(n(r).repeats, "file was a repeat", "files were repeats")
      ]), k(z, X);
    };
    V(M, (z) => {
      n(r).repeats && z(I);
    });
  }
  var A = v(M, 2);
  {
    var q = (z) => {
      var X = cr(), Q = u(X);
      L(($) => S(Q, `${$ ?? ""} (${n(l) ?? ""})`), [
        () => Yn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), k(z, X);
    };
    V(A, (z) => {
      n(s) && z(q);
    });
  }
  var G = v(d, 2);
  {
    var re = (z) => {
      var X = Bc(), Q = v(u(X), 2), $ = u(Q);
      L(() => S($, t.batch.source)), k(z, X);
    }, le = (z) => {
      var X = Hc(), Q = v(u(X), 2), $ = u(Q);
      L(() => S($, t.batch.source)), k(z, X);
    }, C = (z) => {
      var X = Kc(), Q = De(X), $ = v(u(Q)), ge = v($), ve = u(ge), pe = v(ge), ce = v(Q, 2), N = u(ce);
      Ue(N, 17, () => n(r).problems, (ie) => ie.name + ie.why, (ie, he) => {
        var U = Wc(), de = u(U), we = u(de), ne = v(de, 2), _e = u(ne);
        L(() => {
          S(we, n(he).name), S(_e, n(he).why);
        }), k(ie, U);
      });
      var oe = v(N, 2);
      {
        var ee = (ie) => {
          var he = Yc(), U = u(he);
          L((de) => S(U, `and ${de ?? ""} more`), [
            () => Be(n(r).problem_count - n(r).problems.length)
          ]), k(ie, he);
        };
        V(oe, (ie) => {
          n(r).problem_count > n(r).problems.length && ie(ee);
        });
      }
      L(
        (ie) => {
          S($, ` ${ie ?? ""} in `), S(ve, t.batch.source), S(pe, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Yn(n(r).problem_count, "file")]
      ), k(z, X);
    };
    V(G, (z) => {
      n(r).complete ? z(re) : n(r).checked ? z(C, -1) : z(le, 1);
    });
  }
  var j = v(G, 2), D = u(j), F = v(D, 2);
  L(() => S(o, n(a) ? `${n(a)} added` : "Nothing new was added")), Z("click", D, function(...z) {
    t.onread?.apply(this, z);
  }), Z("click", F, function(...z) {
    t.onread?.apply(this, z);
  }), k(e, i), Qe();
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
}, Vc = [
  { dark: "tint", light: "tintLight", base: Kn },
  { dark: "sheet", light: "sheetLight", base: Sn },
  { dark: "control", light: "controlLight", base: Sn },
  { dark: "ink", light: "inkLight", base: Sn },
  { dark: "tally", light: "tallyLight", base: Sn },
  { dark: "tallyInk", light: "tallyInkLight", base: Sn }
], $a = /* @__PURE__ */ new Set();
let rn = { ...Sn };
function Xc() {
  return rn;
}
function Oa(e) {
  rn = Zc(e), hs();
  for (const t of $a) t(rn);
  return rn;
}
function Jc(e) {
  return $a.add(e), () => $a.delete(e);
}
function Lr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Qc(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: yt(Lr(e.r, t.r), 0, 255),
    g: yt(Lr(e.g, t.g), 0, 255),
    b: yt(Lr(e.b, t.b), 0, 255),
    a: yt(Lr(e.a, t.a), 0, 1)
  };
}
function Zc(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Sn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Qc(t[a], s) : r[a] = Lr(t[a], s);
  return r;
}
function Yt({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${ot(a, 3)})`;
}
function ot(e, t = 2) {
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
const $c = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function eu(e, t, r) {
  const a = yt(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, i = Math.min(r.shapeRadius, s, l), c = s - i, o = l - i, d = 8, f = [];
  for (let g = 0; g <= d; g++) {
    const b = g / d * (Math.PI / 2);
    f.push([i * Math.cos(b) ** (2 / a), i * Math.sin(b) ** (2 / a)]);
  }
  const _ = [], h = (g, b, y, p) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let M = Math.atan2(p, y);
    M < 0 && (M += Math.PI * 2);
    const I = ot(Qs(M, r), 3);
    _.push(`rgba(255, 255, 255, ${I}) ${ot(w / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -l, 0, 1);
  for (const [g, b, y] of $c)
    for (let p = 0; p <= d; p++) {
      const [w, M] = f[y ? d - p : p];
      h(g * (c + w), b * (o + M), g * w ** (a - 1), -b * M ** (a - 1));
    }
  return _.push(`rgba(255, 255, 255, ${ot(Qs(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function hs() {
  const e = rn, t = document.documentElement.style, r = Js(e.refFresnelRange, e.refFresnelHardness), a = Js(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${ot(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${ot(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Yt(e.tint)), t.setProperty("--glass-tint-light", Yt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Yt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Yt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Yt(e.control)), t.setProperty("--glass-ctl-light", Yt(e.controlLight)), t.setProperty("--glass-text-dark", Yt(e.ink)), t.setProperty("--glass-text-light", Yt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Yt(e.tally)), t.setProperty("--glass-tint-tally-light", Yt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Yt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Yt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${ot(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${ot(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${ot(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${ot(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${ot(e.shadowX)}px ${ot(-e.shadowY)}px ${ot(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(ot(yt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${ot(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(ot(Math.log2(yt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${ot(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${ot(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${ot(yt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${ot(a.width)}px`), t.setProperty("--glass-glare-blur", `${ot(a.blur)}px`);
}
function yt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function tu(e, t, r, a, s, l) {
  const i = Math.abs(e) - r + s, c = Math.abs(t) - a + s, o = Math.max(i, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(o, d) : (o ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(i, c), 0) + f - s;
}
function nu(e, t, r) {
  const a = e / 2, s = t / 2, l = yt(r.shapeRoundness, 2, 7), i = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), d = (h, g) => tu(h - a, g - s, a, s, i, l), f = 256, _ = new Float32Array(f + 1);
  for (let h = 0; h <= f; h++) {
    const g = 1 - h / f, b = Math.asin(yt(g * g, 0, 1)), y = Math.asin(yt(Math.sin(b) / o, 0, 1));
    _[h] = Math.tan(b - y) * c;
  }
  return (h, g) => {
    const b = -d(h, g);
    if (b < 0 || b >= c) return null;
    const y = _[Math.round(b / c * f)];
    if (y === 0) return null;
    const p = 0.75, w = d(h + p, g) - d(h - p, g), M = d(h, g + p) - d(h, g - p), I = Math.hypot(w, M);
    if (I === 0) return null;
    const A = -y / I;
    return { dx: w * A, dy: M * A };
  };
}
function ru(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), i = l.data, c = e * t, o = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let h = 0; h < t; h++)
    for (let g = 0; g < e; g++) {
      const b = r(g + 0.5, h + 0.5);
      if (!b) continue;
      const y = h * e + g;
      o[y] = b.dx, d[y] = b.dy;
      const p = Math.hypot(b.dx, b.dy);
      p > f && (f = p);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let h = 0; h < c; h++) {
    const g = h * 4;
    i[g] = 128 + yt(Math.round(o[h] * _), -127, 127), i[g + 1] = 128 + yt(Math.round(d[h] * _), -127, 127), i[g + 2] = 128, i[g + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Ca = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ja(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${ot(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Pr = null, au = 0;
function su() {
  if (Pr) return Pr;
  const e = document.createElementNS(Za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Pr = document.createElementNS(Za, "defs"), e.appendChild(Pr), document.body.appendChild(e), Pr;
}
function gn(e) {
  const t = `glass-refract-${++au}`, r = document.createElementNS(Za, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), su().appendChild(r);
  let a = 0, s = 0, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", rn.blurEdge ? "" : d), e.style.setProperty("--glass-post", rn.blurEdge ? d : "");
  }
  function _() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...rn, shapeRadius: Number.parseFloat(w) } : rn;
  }
  function h() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", eu(a, s, _()));
  }
  function g() {
    if (a < 2 || s < 2) return;
    const w = _(), M = ru(a, s, nu(a, s, w)), I = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${M.url}" result="map"/>` + ja(M.scale * (1 + I), Ca[0], "r") + ja(M.scale, Ca[1], "g") + ja(M.scale * (1 - I), Ca[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), o = c.map((A) => rn[A]).join(" ");
  }
  function b() {
    i || (i = requestAnimationFrame(() => {
      i = 0, g();
    }));
  }
  const y = new ResizeObserver(([w]) => {
    const M = w.borderBoxSize?.[0], I = M ? { w: Math.round(M.inlineSize), h: Math.round(M.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    I.w === a && I.h === s || (a = I.w, s = I.h, h(), b());
  });
  y.observe(e);
  const p = Jc(() => {
    h(), c.map((w) => rn[w]).join(" ") !== o ? b() : f();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), p(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const lu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function no(e) {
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
    const [o, d] = lu[e.key] ?? [];
    if (!o) return;
    const f = t.closest("[data-row]");
    if (f && o === "x") c = Rr(f)[Rr(f).indexOf(t) + d];
    else if (f) {
      const _ = Rr(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[i + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], h = _[_.indexOf(s) + d], g = h ? Rr(h) : [];
      c = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Rr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ha(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var ou = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), iu = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ro(e, t) {
  Je(t, !0);
  let r = se(t, "items", 19, () => []), a = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(0);
  wt(() => {
    m(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), m(i, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var o = iu();
  Mt("pointerdown", jt, (f) => n(s) && !n(s).contains(f.target) && a()()), Mt("scroll", jt, () => a()()), Mt("blur", jt, () => a()()), Mt("keydown", jt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  Ue(o, 21, r, (f) => f.label, (f, _) => {
    var h = ou(), g = u(h), b = u(g);
    L(() => S(b, n(_).label)), Z("click", h, () => c(n(_))), k(f, h);
  }), Rn(o, (f) => m(s, f), () => n(s)), pn(o, (f) => gn?.(f)), L(() => d = vt(o, "", d, { left: `${n(l) ?? ""}px`, top: `${n(i) ?? ""}px` })), Z("keydown", o, function(...f) {
    no?.apply(this, f);
  }), Z("contextmenu", o, (f) => f.preventDefault()), fa(1, o, () => ha, () => ({ duration: 140 })), fa(2, o, () => ha, () => ({ duration: 90 })), k(e, o), Qe();
}
nt(["keydown", "contextmenu", "click"]);
var cu = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><button class="menu">Back</button> <button class="menu go"> </button></footer></dialog>');
function Na(e, t) {
  Je(t, !0);
  let r = /* @__PURE__ */ J(void 0);
  wt(() => n(r).showModal());
  var a = cu(), s = u(a), l = u(s), i = v(s, 2);
  ds(i, () => t.children);
  var c = v(i, 2), o = u(c), d = v(o, 2), f = u(d);
  pn(a, (_) => gn?.(_)), Rn(a, (_) => m(r, _), () => n(r)), L(() => {
    S(l, t.title), S(f, t.yes);
  }), Mt("cancel", a, (_) => {
    _.preventDefault(), t.onno();
  }), Z("keydown", a, (_) => _.stopPropagation()), Z("click", o, function(..._) {
    t.onno?.apply(this, _);
  }), Z("click", d, function(..._) {
    t.onyes?.apply(this, _);
  }), k(e, a), Qe();
}
nt(["keydown", "click"]);
const Wn = 236, uu = 300, pa = 6, dr = 8, ao = 12, du = 38, Zs = 58, so = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function fu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: to(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function vu(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = $s(r, s, a, t)), s = [];
  }, i = fu(e);
  for (const c of new Set(i.map((o) => o.day))) {
    const o = i.filter((f) => f.day === c), d = o.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: c, top: a, height: Zs, indices: d }), a += Zs;
    for (const f of o) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (fr([_], t) < Wn * 0.8) {
        l();
        let b = [], y = !0;
        for (const p of f.items)
          b.push(p), fr([{ unit: f, items: b }], t) <= Wn && (a = $s(r, [{ unit: f, items: b, first: y }], a, t), b = [], y = !1);
        b.length && (s = [{ unit: f, items: b, first: y }]), l();
        continue;
      }
      const h = fr(s, t), g = fr([...s, _], t);
      s.length && g < Wn && Wn / g > h / Wn && l(), s.push(_), fr(s, t) <= Wn && l();
    }
    l();
  }
  return { rows: r, height: a };
}
const Vn = (e) => e.unit.items.length > 1;
function lo(e, t) {
  return Vn(e) || Vn(t) ? ao : pa;
}
function fr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= pa * (s.items.length - 1) + (Vn(s) ? dr * 2 : 0), l && (r -= lo(e[l - 1], s));
    for (const i of s.items) a += so(i);
  }), a ? r / a : 1 / 0;
}
function $s(e, t, r, a) {
  const s = fr(t, a), l = Math.round(s <= uu ? s : Wn), i = t.some(Vn), c = i ? t.some((h) => Vn(h) && h.first) ? du : dr : 0, o = [], d = [];
  let f = 0;
  t.forEach((h, g) => {
    g && (f += lo(t[g - 1], h));
    const b = f;
    if (Vn(h) && (f += dr), h.items.forEach((y, p) => {
      p && (f += pa);
      const w = Math.round(so(y) * l);
      o.push({ index: y.index, twin: y.twin, x: f, y: c, w, h: l }), f += w;
    }), Vn(h)) {
      f += dr;
      const { g: y, size: p } = h.unit;
      d.push({ g: y, size: p, x: b, w: f - b, h: c + l + dr, label: h.first });
    }
  });
  const _ = c + l + (i ? dr : 0);
  return e.push({ top: r, height: _, tiles: o, panels: d }), r + _ + (i ? ao : pa);
}
function hu(e, t, r) {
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
function oo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const tl = (e, t, r) => {
  const a = oo(t);
  return t.filter((s) => es[e].has(s, a, r));
};
function io(e) {
  try {
    const t = Uint8Array.from(atob(e), (F) => F.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, i = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, o = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, h = Math.max(3, _ ? o ? 5 : 7 : a & 7), g = Math.max(3, _ ? a & 7 : o ? 5 : 7);
    let b = o ? 6 : 5, y = 0;
    const p = (F, z, X) => {
      const Q = [];
      for (let $ = 0; $ < z; $++)
        for (let ge = $ ? 0 : 1; ge * z < F * (z - $); ge++) {
          const ve = t[b + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          Q.push((ve / 7.5 - 1) * X);
        }
      return Q;
    }, w = p(h, g, c), M = p(3, 3, d * 1.25), I = p(3, 3, f * 1.25), A = h / g, q = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), G = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), re = document.createElement("canvas");
    re.width = q, re.height = G;
    const le = re.getContext("2d"), C = le.createImageData(q, G), j = [], D = [];
    for (let F = 0, z = 0; F < G; F++)
      for (let X = 0; X < q; X++, z += 4) {
        let Q = s, $ = l, ge = i;
        for (let N = 0; N < h; N++) j[N] = Math.cos(Math.PI / q * (X + 0.5) * N);
        for (let N = 0; N < g; N++) D[N] = Math.cos(Math.PI / G * (F + 0.5) * N);
        for (let N = 0, oe = 0; N < g; N++)
          for (let ee = N ? 0 : 1; ee * g < h * (g - N); ee++, oe++)
            Q += w[oe] * j[ee] * D[N] * 2;
        for (let N = 0, oe = 0; N < 3; N++)
          for (let ee = N ? 0 : 1; ee < 3 - N; ee++, oe++) {
            const ie = j[ee] * D[N] * 2;
            $ += M[oe] * ie, ge += I[oe] * ie;
          }
        const ve = Q - 2 / 3 * $, pe = (3 * Q - ve + ge) / 2, ce = pe - ge;
        C.data[z] = Math.max(0, Math.min(255, Math.round(255 * pe))), C.data[z + 1] = Math.max(0, Math.min(255, Math.round(255 * ce))), C.data[z + 2] = Math.max(0, Math.min(255, Math.round(255 * ve))), C.data[z + 3] = 255;
      }
    return le.putImageData(C, 0, 0), re.toDataURL();
  } catch {
    return null;
  }
}
var pu = /* @__PURE__ */ T("<span> </span>"), gu = /* @__PURE__ */ T('<span class="gone svelte-1q5l86f"> </span>'), _u = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function bu(e, t) {
  Je(t, !0);
  const r = /* @__PURE__ */ H(() => [
    t.best && "Best",
    va(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = _u();
  let s, l;
  var i = u(a), c = u(i), o = v(i, 2);
  Ue(o, 20, () => n(r), (g) => g, (g, b) => {
    var y = pu();
    let p;
    var w = u(y);
    L(
      (M) => {
        p = Re(y, 1, "svelte-1q5l86f", null, p, M), S(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === va(t.shot) })
      ]
    ), k(g, y);
  });
  var d = v(o, 2);
  {
    var f = (g) => {
      var b = gu(), y = u(b);
      L(() => S(y, t.shot.old ? "Turned down before" : "Discarded")), k(g, b);
    };
    V(d, (g) => {
      t.kept || g(f);
    });
  }
  var _ = v(d, 2), h = u(_);
  L(
    (g, b) => {
      s = Re(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Ee(a, "data-shot", t.shot.s), l = vt(a, "", l, g), Ee(i, "aria-label", t.shot.files[0]), Ee(c, "src", b), Ee(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), S(h, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${io(t.shot.th)})` : null
      }),
      () => eo(t.shot)
    ]
  ), Z("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Z("click", i, function(...g) {
    t.onopen?.apply(this, g);
  }), Z("click", _, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), Qe();
}
nt(["contextmenu", "click"]);
const co = "photos.theme", uo = "dark";
function ps() {
  return document.documentElement.dataset.theme === "light" ? "light" : uo;
}
function mu() {
  const e = localStorage.getItem(co), t = e === "dark" || e === "light" ? e : uo;
  return document.documentElement.dataset.theme = t, t;
}
function gs(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(co, e), e;
}
var wu = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), yu = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button> <div class="middle svelte-1i8pk67"><!></div> <button class="menu round"> </button></div></div>');
function fo(e, t) {
  Je(t, !0);
  let r = se(t, "children", 3, void 0), a = se(t, "wide", 3, !1), s = se(t, "height", 15, 0), l = /* @__PURE__ */ J(Ge(ps()));
  var i = yu();
  let c;
  var o = u(i), d = u(o), f = v(d, 2), _ = u(f);
  {
    var h = (p) => {
      var w = Tn(), M = De(w);
      ds(M, r), k(p, w);
    }, g = (p) => {
      var w = wu();
      k(p, w);
    };
    V(_, (p) => {
      r() ? p(h) : p(g, -1);
    });
  }
  var b = v(f, 2), y = u(b);
  pn(o, (p) => gn?.(p)), Sr(() => qr(o, "clientHeight", s)), L(() => {
    c = Re(i, 1, "topbar svelte-1i8pk67", null, c, { wide: a() }), Ee(b, "title", n(l) === "dark" ? "White background" : "Black background"), Ee(b, "aria-label", n(l) === "dark" ? "White background" : "Black background"), S(y, n(l) === "dark" ? "☀" : "☾");
  }), Z("click", d, () => location.assign("/")), Z("click", b, () => m(l, gs(n(l) === "dark" ? "light" : "dark"), !0)), k(e, i), Qe();
}
nt(["click"]);
var ku = /* @__PURE__ */ T("<span> </span>"), xu = /* @__PURE__ */ T('<span class="tag hint svelte-nogjv9"> </span>'), Su = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Eu = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Tu = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Mu = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Au = /* @__PURE__ */ T('<button>Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Pu = /* @__PURE__ */ T('<link rel="preload" as="image"/>'), Ru = /* @__PURE__ */ T('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button>Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous">‹</button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next">›</button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Ou(e, t) {
  Je(t, !0);
  const r = /* @__PURE__ */ H(() => t.members[t.index]), a = /* @__PURE__ */ H(() => t.members.map((ne, _e) => ({ item: ne, at: _e })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ H(() => t.members[t.index + 1]);
  var l = Ru(), i = u(l), c = u(i), o = u(c), d = u(o), f = v(o, 2), _ = u(f), h = v(c, 2);
  {
    var g = (ne) => {
      var _e = ku();
      let be;
      var Me = u(_e);
      L(() => {
        be = Re(_e, 1, "tag svelte-nogjv9", null, be, { best: t.best }), S(Me, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), k(ne, _e);
    };
    V(h, (ne) => {
      t.groupSize > 1 && ne(g);
    });
  }
  var b = v(h, 2);
  {
    var y = (ne) => {
      var _e = xu(), be = u(_e);
      L((Me) => S(be, Me), [() => va(n(r))]), k(ne, _e);
    }, p = /* @__PURE__ */ H(() => va(n(r)));
    V(b, (ne) => {
      n(p) && ne(y);
    });
  }
  var w = v(b, 4), M = u(w), I = v(w, 2), A = v(i, 2);
  let q;
  var G = u(A), re = v(G, 2);
  let le;
  var C = u(re);
  gc(C, () => n(r).s, (ne) => {
    var _e = Su();
    L((be) => Ee(_e, "src", be), [() => Xs(n(r))]), k(ne, _e);
  });
  var j = v(C, 2);
  {
    var D = (ne) => {
      var _e = Eu();
      k(ne, _e);
    };
    V(j, (ne) => {
      n(r).twin && ne(D);
    });
  }
  var F = v(re, 2);
  {
    var z = (ne) => {
      var _e = Tu(), be = u(_e), Me = v(be, 2), Pe = u(Me);
      L(
        (Fe) => {
          Ee(be, "src", `/d/${n(r).twin.s ?? ""}.webp`), S(Pe, `Already in your library${Fe ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${Ja(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), k(ne, _e);
    };
    V(F, (ne) => {
      n(r).twin && ne(z);
    });
  }
  var X = v(F, 2), Q = v(A, 2), $ = u(Q);
  Ue($, 21, () => n(a), ({ item: ne, at: _e }) => ne.s, (ne, _e) => {
    let be = () => n(_e).item, Me = () => n(_e).at;
    var Pe = Mu();
    let Fe;
    var $e = u(Pe);
    L(
      (Oe) => {
        Fe = Re(Pe, 1, "small svelte-nogjv9", null, Fe, {
          now: Me() === t.index,
          out: !t.kept[be().s],
          linked: Me() > 0 && t.members[Me() - 1].g === be().g
        }), Ee(Pe, "aria-label", be().files[0]), Ee($e, "src", Oe);
      },
      [() => eo(be())]
    ), Z("click", Pe, () => t.ongo(Me() - t.index)), k(ne, Pe);
  });
  var ge = v($, 2), ve = u(ge);
  let pe;
  var ce = u(ve), N = v(ve, 2), oe = u(N), ee = v(oe), ie = u(ee), he = v(N, 2);
  {
    var U = (ne) => {
      var _e = Au();
      Z("click", _e, function(...be) {
        t.onbest?.apply(this, be);
      }), k(ne, _e);
    };
    V(he, (ne) => {
      t.groupSize > 1 && ne(U);
    });
  }
  var de = v(Q, 2);
  {
    var we = (ne) => {
      var _e = Pu();
      L((be) => Ee(_e, "href", be), [() => Xs(n(s))]), k(ne, _e);
    };
    V(de, (ne) => {
      n(s) && ne(we);
    });
  }
  L(
    (ne, _e, be, Me) => {
      Ee(l, "aria-label", n(r).files[0]), S(d, ne), S(_, `${_e ?? ""}${be ?? ""} · ${Me ?? ""}`), S(M, `${t.index + 1} of ${t.members.length ?? ""}`), q = Re(A, 1, "stage svelte-nogjv9", null, q, { pair: n(r).twin }), G.disabled = t.index === 0, le = Re(re, 1, "svelte-nogjv9", null, le, { out: !t.kept[n(r).s] }), X.disabled = !n(s), pe = Re(ve, 1, "state svelte-nogjv9", null, pe, { gone: !t.kept[n(r).s] }), S(ce, t.kept[n(r).s] ? "Keeping" : "Discarded"), S(oe, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), S(ie, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => Ja(to(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => St(n(r).bytes)
    ]
  ), Z("click", I, function(...ne) {
    t.onclose?.apply(this, ne);
  }), Z("click", G, () => t.ongo(-1)), Z("click", X, () => t.ongo(1)), Z("click", N, function(...ne) {
    t.onflip?.apply(this, ne);
  }), k(e, l), Qe();
}
nt(["click"]);
var Cu = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ju = /* @__PURE__ */ T('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Nu = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Lu = /* @__PURE__ */ T('<div class="panel svelte-1bn1j5r"><!></div>'), Iu = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), zu = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), Fu = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Du = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), qu = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Bu = /* @__PURE__ */ T('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Hu = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Wu = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"> </dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Yu = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl>'), Ku = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Uu(e, t) {
  Je(t, !0);
  let r = se(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Ge({})), i = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), f = /* @__PURE__ */ J(0), _ = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), h = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ J([]), y = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), p = /* @__PURE__ */ J(0), w = /* @__PURE__ */ J(0), M = /* @__PURE__ */ J(800), I = /* @__PURE__ */ J(56);
  const A = /* @__PURE__ */ H(() => oo(n(s))), q = /* @__PURE__ */ H(() => new Set([...n(A).values()].filter((x) => x.length > 1).map((x) => el(x).s))), G = /* @__PURE__ */ H(() => vu(n(d), n(p))), re = /* @__PURE__ */ H(() => n(G).rows.filter((x) => x.top + x.height > n(w) - a && x.top < n(w) + n(M) + a)), le = /* @__PURE__ */ H(() => {
    const x = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const R of n(s))
      n(l)[R.s] ? (x.keeping += 1, x.bytes += R.bytes, R.k === "video" && (x.videos += 1)) : R.old || (x.discarding += 1);
    return x;
  }), C = /* @__PURE__ */ H(() => Qa(n(le).keeping - n(le).videos, n(le).videos)), j = /* @__PURE__ */ H(() => Object.keys(es).map((x) => [x, tl(x, n(s), n(l)).length]));
  async function D() {
    try {
      m(s, (await Ut.shots()).shots), m(l, Object.fromEntries(n(s).map((x) => [x.s, x.keep])), !0), F(n(o)), m(i, !0);
    } catch (x) {
      m(c, x.message, !0);
    }
  }
  Zt(D);
  function F(x) {
    m(o, x, !0), m(d, tl(x, n(s), n(l))), m(f, 0), m(_, !1), scrollTo(0, 0);
  }
  let z = Promise.resolve();
  function X(x) {
    for (const [R, W] of x) n(l)[R] = W;
    z = z.then(async () => {
      try {
        for (const R of [!0, !1]) {
          const W = x.filter((ae) => ae[1] === R).map((ae) => ae[0]);
          W.length && await Ut.choose(R ? "keep" : "discard", W);
        }
        m(c, "");
      } catch (R) {
        await D(), m(c, `That was not saved. ${R.message}`);
      }
    });
  }
  function Q(x) {
    const R = x.filter(([W, ae]) => n(l)[W.s] !== ae).map(([W, ae]) => [W.s, ae]);
    return R.length ? (m(b, [
      ...n(b),
      R.map(([W, ae]) => [W, !ae])
    ]), X(R), !0) : !1;
  }
  function $() {
    const x = n(b).at(-1);
    if (!x) return;
    m(b, n(b).slice(0, -1)), X(x);
    const R = n(d).findIndex((W) => W.s === x[0][0]);
    R >= 0 && ce(R);
  }
  const ge = (x, R) => Q(n(A).get(x).map((W) => [W, R]));
  function ve(x) {
    const R = el(n(A).get(x));
    Q(n(A).get(x).map((W) => [W, W === R]));
  }
  function pe(x) {
    const R = [
      { label: "Open", run: () => m(h, !0) },
      {
        label: n(l)[x.s] ? "Discard" : "Keep",
        run: () => Q([[x, !n(l)[x.s]]])
      }
    ];
    return n(A).get(x.g).length < 2 ? R : [
      ...R,
      {
        label: "Keep only the best alike",
        run: () => ve(x.g)
      },
      { label: "Keep all alike", run: () => ge(x.g, !0) },
      { label: "Discard all alike", run: () => ge(x.g, !1) }
    ];
  }
  async function ce(x) {
    m(f, Math.min(Math.max(x, 0), n(d).length - 1), !0), m(_, !0), await ua();
    const R = n(G).rows.find((ae) => ae.tiles?.some((K) => K.index === n(f)));
    if (!R) return;
    const W = n(I) + 30;
    R.top < scrollY ? scrollTo({ top: R.top - 12 }) : R.top + R.height + W > scrollY + innerHeight - 90 && scrollTo({ top: R.top + R.height + W - innerHeight + 90 });
  }
  function N(x) {
    if (n(g) || n(y) || !n(d).length || x.altKey || x.metaKey) return;
    const R = x.key.length === 1 ? x.key.toLowerCase() : x.key, W = n(d)[n(f)];
    if (x.ctrlKey) {
      if (R !== "z") return;
      $();
    } else if (R.startsWith("Arrow")) {
      if (n(h) && (R === "ArrowUp" || R === "ArrowDown")) return;
      !n(_) && !n(h) ? ce(ee()) : ce(hu(n(G).rows, n(f), R));
    } else if (R === "Enter" || R === " ") {
      if (x.target.closest?.("button, a") && !n(h)) return;
      m(h, !n(h)), m(_, !0);
    } else if (R === "Escape") m(h, !1);
    else if (R === "?") m(g, "keys");
    else if (R === "u") $();
    else if (R === "a") ge(W.g, !0);
    else if (R === "b") ve(W.g);
    else if (R === "k") Q([[W, !0]]);
    else if ((R === "x" || R === "Delete") && x.shiftKey) ge(W.g, !1);
    else if (R === "x" || R === "Delete") {
      const ae = n(l)[W.s];
      Q([[W, !ae]]), ae && n(h) && ce(n(f) + 1);
    } else return;
    x.preventDefault();
  }
  function oe(x) {
    const R = x.filter((W) => n(d)[W].k === "video").length;
    return Qa(x.length - R, R);
  }
  function ee() {
    return n(G).rows.find((R) => R.tiles?.some((W) => W.index !== void 0) && R.top >= scrollY)?.tiles.find((R) => R.index !== void 0).index ?? 0;
  }
  const ie = (x) => {
    const R = n(A).get(x.g).some((W) => W.twin);
    return x.size === 1 ? "Like one you have" : `${x.size} alike${R ? ", and like one you have" : ""}`;
  };
  var he = Ku();
  Mt("keydown", jt, N);
  var U = De(he);
  fo(U, {
    wide: !0,
    get height() {
      return n(I);
    },
    set height(x) {
      m(I, x, !0);
    },
    children: (x, R) => {
      var W = Tn(), ae = De(W);
      Ue(ae, 17, () => n(j), ([K, fe]) => K, (K, fe) => {
        var me = /* @__PURE__ */ H(() => gr(n(fe), 2));
        let xe = () => n(me)[0], ye = () => n(me)[1];
        var Ae = Tn(), je = De(Ae);
        {
          var Ie = (ke) => {
            var Te = Cu();
            let Le;
            var ft = u(Te), Lt = v(ft), bt = u(Lt);
            L(
              (Ye) => {
                Le = Re(Te, 1, "menu", null, Le, { on: n(o) === xe() }), S(ft, `${es[xe()].label ?? ""} `), S(bt, Ye);
              },
              [() => Be(ye())]
            ), Z("click", Te, () => F(xe())), k(ke, Te);
          };
          V(je, (ke) => {
            (ye() || xe() === "all" || xe() === n(o)) && ke(Ie);
          });
        }
        k(K, Ae);
      }), k(x, W);
    },
    $$slots: { default: !0 }
  });
  var de = v(U, 2);
  let we;
  var ne = u(de);
  let _e;
  Ue(ne, 21, () => n(re), (x) => x.top, (x, R) => {
    var W = Tn(), ae = De(W);
    {
      var K = (me) => {
        var xe = zu();
        let ye;
        var Ae = u(xe);
        Ue(Ae, 17, () => n(R).panels, (Ie) => Ie.x, (Ie, ke) => {
          var Te = Lu();
          let Le;
          var ft = u(Te);
          {
            var Lt = (bt) => {
              var Ye = Nu(), Ke = De(Ye), Pt = u(Ke), cn = v(Ke, 2);
              {
                var Er = (un) => {
                  var Bn = ju(), $t = De(Bn), Ht = v($t, 2), Tr = v(Ht, 2);
                  Z("click", $t, () => ve(n(ke).g)), Z("click", Ht, () => ge(n(ke).g, !0)), Z("click", Tr, () => ge(n(ke).g, !1)), k(un, Bn);
                };
                V(cn, (un) => {
                  n(ke).size > 1 && un(Er);
                });
              }
              L((un) => S(Pt, un), [() => ie(n(ke))]), k(bt, Ye);
            };
            V(ft, (bt) => {
              n(ke).label && bt(Lt);
            });
          }
          L(() => Le = vt(Te, "", Le, {
            left: `${n(ke).x ?? ""}px`,
            width: `${n(ke).w ?? ""}px`,
            height: `${n(ke).h ?? ""}px`
          })), k(Ie, Te);
        });
        var je = v(Ae, 2);
        Ue(je, 17, () => n(R).tiles, (Ie) => Ie.twin ? `twin ${Ie.x}` : n(d)[Ie.index].s, (Ie, ke) => {
          var Te = Tn(), Le = De(Te);
          {
            var ft = (bt) => {
              var Ye = Iu();
              let Ke;
              var Pt = u(Ye);
              L(() => {
                Ke = vt(Ye, "", Ke, {
                  left: `${n(ke).x ?? ""}px`,
                  top: `${n(ke).y ?? ""}px`,
                  width: `${n(ke).w ?? ""}px`,
                  height: `${n(ke).h ?? ""}px`
                }), Ee(Pt, "src", `/t/${n(ke).twin.s ?? ""}.webp`);
              }), k(bt, Ye);
            }, Lt = (bt) => {
              const Ye = /* @__PURE__ */ H(() => n(d)[n(ke).index]);
              {
                let Ke = /* @__PURE__ */ H(() => n(q).has(n(Ye).s)), Pt = /* @__PURE__ */ H(() => n(_) && n(f) === n(ke).index);
                bu(bt, {
                  get shot() {
                    return n(Ye);
                  },
                  get box() {
                    return n(ke);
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
                    m(f, n(ke).index, !0), m(h, !0);
                  },
                  onflip: () => Q([[n(Ye), !n(l)[n(Ye).s]]]),
                  onmenu: (cn) => {
                    cn.preventDefault(), m(f, n(ke).index, !0), m(y, { x: cn.clientX, y: cn.clientY, shot: n(Ye) });
                  }
                });
              }
            };
            V(Le, (bt) => {
              n(ke).twin ? bt(ft) : bt(Lt, -1);
            });
          }
          k(Ie, Te);
        }), L(() => ye = vt(xe, "", ye, {
          top: `${n(R).top ?? ""}px`,
          height: `${n(R).height ?? ""}px`
        })), k(me, xe);
      }, fe = (me) => {
        var xe = Fu();
        let ye;
        var Ae = u(xe), je = v(Ae), Ie = u(je);
        L(
          (ke, Te) => {
            ye = vt(xe, "", ye, { top: `${n(R).top ?? ""}px` }), S(Ae, `${ke ?? ""} `), S(Ie, Te);
          },
          [
            () => Ja(n(R).day),
            () => oe(n(R).indices)
          ]
        ), k(me, xe);
      };
      V(ae, (me) => {
        n(R).tiles ? me(K) : me(fe, -1);
      });
    }
    k(x, W);
  });
  var be = v(ne, 2);
  {
    var Me = (x) => {
      var R = Du(), W = u(R);
      L(() => S(W, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(x, R);
    };
    V(be, (x) => {
      n(i) && !n(d).length && x(Me);
    });
  }
  var Pe = v(de, 2), Fe = u(Pe);
  {
    var $e = (x) => {
      var R = qu(), W = u(R);
      L(() => S(W, n(c) || r())), k(x, R);
    };
    V(Fe, (x) => {
      (n(c) || r()) && x($e);
    });
  }
  var Oe = v(Fe, 2), ue = u(Oe), Ce = v(u(ue)), Ne = u(Ce), We = v(Ce, 4);
  let Ve;
  var ct = u(We), rt = v(ue, 2), at = v(rt, 2), dt = v(at, 2), Xe = v(dt, 2), st = u(Xe);
  pn(Oe, (x) => gn?.(x));
  var Ze = v(Pe, 2);
  {
    var xt = (x) => {
      {
        let R = /* @__PURE__ */ H(() => pe(n(y).shot));
        ro(x, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(R);
          },
          onclose: () => m(y, null)
        });
      }
    };
    V(Ze, (x) => {
      n(y) && x(xt);
    });
  }
  var _t = v(Ze, 2);
  {
    var Et = (x) => {
      {
        let R = /* @__PURE__ */ H(() => n(q).has(n(d)[n(f)].s)), W = /* @__PURE__ */ H(() => n(A).get(n(d)[n(f)].g).length);
        Ou(x, {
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
            return n(R);
          },
          get groupSize() {
            return n(W);
          },
          ongo: (ae) => ce(n(f) + ae),
          onflip: () => Q([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => ve(n(d)[n(f)].g),
          onclose: () => m(h, !1)
        });
      }
    };
    V(_t, (x) => {
      n(h) && n(d)[n(f)] && x(Et);
    });
  }
  var O = v(_t, 2);
  {
    var B = (x) => {
      {
        let R = /* @__PURE__ */ H(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), W = /* @__PURE__ */ H(() => n(C) ? "Add to library" : "Finish");
        Na(x, {
          get title() {
            return n(R);
          },
          get yes() {
            return n(W);
          },
          onno: () => m(g, ""),
          onyes: async () => {
            m(g, ""), await z, t.onadd();
          },
          children: (ae, K) => {
            var fe = Bu(), me = u(fe);
            {
              var xe = (ke) => {
                var Te = En();
                L((Le) => S(Te, `${Le ?? ""} will be copied into the library.`), [() => St(n(le).bytes)]), k(ke, Te);
              };
              V(me, (ke) => {
                n(C) && ke(xe);
              });
            }
            var ye = v(me, 2);
            {
              var Ae = (ke) => {
                var Te = En();
                L((Le) => S(Te, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => Be(n(le).discarding)]), k(ke, Te);
              };
              V(ye, (ke) => {
                n(le).discarding && ke(Ae);
              });
            }
            var je = v(ye, 2), Ie = u(je);
            L(() => S(Ie, t.batch.source)), k(ae, fe);
          },
          $$slots: { default: !0 }
        });
      }
    }, P = (x) => {
      Na(x, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => m(g, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (R, W) => {
          var ae = Hu();
          k(R, ae);
        },
        $$slots: { default: !0 }
      });
    }, Y = (x) => {
      Na(x, {
        title: "Keys",
        yes: "Got it",
        onno: () => m(g, ""),
        onyes: () => m(g, ""),
        children: (R, W) => {
          var ae = Yu();
          Ue(
            ae,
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
            ([K, fe]) => K,
            (K, fe) => {
              var me = /* @__PURE__ */ H(() => gr(fe, 2));
              let xe = () => n(me)[0], ye = () => n(me)[1];
              var Ae = Wu(), je = De(Ae), Ie = u(je), ke = v(je, 2), Te = u(ke);
              L(() => {
                S(Ie, xe()), S(Te, ye());
              }), k(K, Ae);
            }
          ), k(R, ae);
        },
        $$slots: { default: !0 }
      });
    };
    V(O, (x) => {
      n(g) === "add" ? x(B) : n(g) === "cancel" ? x(P, 1) : n(g) === "keys" && x(Y, 2);
    });
  }
  L(
    (x, R) => {
      we = vt(de, "", we, { "padding-top": `${n(I) + 30}px` }), _e = vt(ne, "", _e, { height: `${n(G).height ?? ""}px` }), S(Ne, x), Ve = Re(We, 1, "svelte-1bn1j5r", null, Ve, { some: n(le).discarding }), S(ct, R), rt.disabled = !n(b).length, Xe.disabled = !n(i), S(st, n(C) ? `Add ${n(C)}` : "Finish");
    },
    [
      () => Be(n(le).keeping),
      () => Be(n(le).discarding)
    ]
  ), Nc("y", () => n(w), (x) => m(w, x, !0)), $l("innerHeight", (x) => m(M, x, !0)), qr(ne, "clientWidth", (x) => m(p, x)), Z("click", rt, $), Z("click", at, () => m(g, "keys")), Z("click", dt, () => m(g, "cancel")), Z("click", Xe, () => m(g, "add")), k(e, he), Qe();
}
nt(["click"]);
var Gu = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Vu = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Xu = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Ju = /* @__PURE__ */ T(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Qu(e, t) {
  Je(t, !0);
  let r = se(t, "error", 3, ""), a = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Ge([])), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
  async function o() {
    m(s, (await Ut.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Zt(() => {
    o();
    const q = setInterval(o, 4e3);
    return () => clearInterval(q);
  });
  async function d() {
    m(l, !0), m(c, "");
    try {
      m(a, (await Ut.pick()).path ?? n(a), !0);
    } catch (q) {
      m(c, q.message, !0);
    } finally {
      m(l, !1);
    }
  }
  async function f(q) {
    m(i, !0), await t.onscan(q), m(i, !1);
  }
  var _ = Ju(), h = v(u(_), 4);
  Ue(
    h,
    17,
    () => n(s),
    (q) => q.path,
    (q, G) => {
      var re = Gu(), le = v(u(re), 2), C = u(le), j = v(C), D = u(j), F = v(le, 2), z = u(F);
      L(
        (X) => {
          re.disabled = n(i), S(C, `${(n(G).label || "Card") ?? ""} `), S(D, n(G).path), S(z, `${X ?? ""} on it`);
        },
        [() => St(n(G).used)]
      ), Z("click", re, () => f(n(G).path)), k(q, re);
    },
    (q) => {
      var G = Vu();
      k(q, G);
    }
  );
  var g = v(h, 2), b = u(g);
  Pi(b);
  var y = v(b, 2), p = u(y), w = v(y, 2), M = u(w), I = v(g, 2);
  {
    var A = (q) => {
      var G = Xu(), re = u(G);
      L(() => S(re, n(c) || r())), k(q, G);
    };
    V(I, (q) => {
      (n(c) || r()) && q(A);
    });
  }
  L(
    (q) => {
      y.disabled = n(l), S(p, n(l) ? "Choosing…" : "Browse…"), w.disabled = q, S(M, n(i) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(i)]
  ), Mt("submit", g, (q) => {
    q.preventDefault(), f(n(a));
  }), Zl(b, () => n(a), (q) => m(a, q)), Z("click", y, d), k(e, _), Qe();
}
nt(["click"]);
var Zu = /* @__PURE__ */ T('<p class="source mono svelte-1p70u5a"> </p>'), $u = /* @__PURE__ */ T("<p>Cancelling…</p>"), ed = /* @__PURE__ */ T('<span class="figures svelte-1p70u5a"> </span>'), td = /* @__PURE__ */ T('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), nd = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), rd = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), ad = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), sd = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button>Stop</button></footer>'), ld = /* @__PURE__ */ T("<button>Cancel this import</button>"), od = /* @__PURE__ */ T('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), id = /* @__PURE__ */ T('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), cd = /* @__PURE__ */ T('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function ud(e, t) {
  Je(t, !0);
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
  ], s = /* @__PURE__ */ H(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), i = /* @__PURE__ */ H(() => t.batch?.progress ?? null), c = /* @__PURE__ */ H(() => n(l).indexOf(n(i)?.step)), o = /* @__PURE__ */ H(() => n(i)?.step === "reading" || n(i)?.step === "copying"), d = (A) => n(o) ? St(A) : Be(A), f = /* @__PURE__ */ H(() => n(i)?.total ? Math.min(n(i).done / n(i).total, 1) : null);
  var _ = cd(), h = u(_), g = u(h), b = u(g), y = v(g, 2);
  {
    var p = (A) => {
      var q = Zu(), G = u(q);
      L(() => S(G, t.batch.source)), k(A, q);
    };
    V(y, (A) => {
      t.batch && A(p);
    });
  }
  var w = v(h, 2);
  {
    var M = (A) => {
      var q = $u();
      k(A, q);
    }, I = (A) => {
      var q = id(), G = De(q);
      Ue(G, 22, () => n(l), (F) => F, (F, z, X) => {
        var Q = nd(), $ = De(Q);
        let ge;
        var ve = u($), pe = u(ve), ce = v(ve, 2), N = u(ce), oe = v(ce, 2);
        {
          var ee = (U) => {
            var de = ed(), we = u(de);
            L((ne, _e) => S(we, `${ne ?? ""} of ${_e ?? ""}`), [
              () => d(n(i).done),
              () => d(n(i).total)
            ]), k(U, de);
          };
          V(oe, (U) => {
            n(X) === n(c) && n(i).total && U(ee);
          });
        }
        var ie = v($, 2);
        {
          var he = (U) => {
            var de = td(), we = De(de);
            let ne;
            var _e = u(we);
            let be;
            var Me = v(we, 2), Pe = u(Me);
            L(
              (Fe) => {
                ne = Re(we, 1, "track svelte-1p70u5a", null, ne, { unknown: n(f) === null }), be = vt(_e, "", be, { width: `${(n(f) ?? 0.3) * 100}%` }), S(Pe, `${Fe ?? ""} `);
              },
              [() => qc(n(i).left)]
            ), k(U, de);
          };
          V(ie, (U) => {
            n(X) === n(c) && t.running && U(he);
          });
        }
        L(() => {
          ge = Re($, 1, "svelte-1p70u5a", null, ge, { done: n(X) < n(c), now: n(X) === n(c) }), S(pe, n(X) < n(c) ? "✓" : ""), S(N, r[z]);
        }), k(F, Q);
      });
      var re = v(G, 2);
      {
        var le = (F) => {
          var z = ad(), X = u(z), Q = u(X), $ = u(Q), ge = v(Q), ve = u(ge), pe = v(X, 2);
          Ue(pe, 17, () => a, ([ce, N]) => ce, (ce, N) => {
            var oe = /* @__PURE__ */ H(() => gr(n(N), 2));
            let ee = () => n(oe)[0], ie = () => n(oe)[1];
            var he = Tn(), U = De(he);
            {
              var de = (we) => {
                var ne = rd(), _e = u(ne), be = u(_e), Me = v(_e), Pe = u(Me);
                L(
                  (Fe) => {
                    Re(ne, 1, Ec(ee()), "svelte-1p70u5a"), S(be, Fe), S(Pe, ie());
                  },
                  [() => Be(t.batch.counts[ee()] ?? 0)]
                ), k(we, ne);
              };
              V(U, (we) => {
                (t.batch.counts[ee()] || ee() === "new") && we(de);
              });
            }
            k(ce, he);
          }), L(
            (ce, N) => {
              S($, ce), S(ve, `found, ${N ?? ""}`);
            },
            [
              () => Be(t.batch.files),
              () => St(t.batch.bytes)
            ]
          ), k(F, z);
        };
        V(re, (F) => {
          t.batch && !n(s) && t.batch.files && F(le);
        });
      }
      var C = v(re, 2);
      {
        var j = (F) => {
          var z = sd(), X = v(u(z), 2);
          Z("click", X, function(...Q) {
            t.onstop?.apply(this, Q);
          }), k(F, z);
        }, D = (F) => {
          var z = od(), X = De(z), Q = u(X), $ = v(X, 2), ge = u($), ve = v(ge, 2);
          {
            var pe = (ce) => {
              var N = ld();
              Z("click", N, function(...oe) {
                t.oncancel?.apply(this, oe);
              }), k(ce, N);
            };
            V(ve, (ce) => {
              n(s) || ce(pe);
            });
          }
          L(() => S(Q, t.error || "This was interrupted. Everything done so far is kept.")), Z("click", ge, function(...ce) {
            t.oncontinue?.apply(this, ce);
          }), k(F, z);
        };
        V(C, (F) => {
          t.running ? F(j) : F(D, -1);
        });
      }
      k(A, q);
    };
    V(w, (A) => {
      t.running === "drop" ? A(M) : A(I, -1);
    });
  }
  L(() => S(b, n(s) ? "Adding your photos" : "Looking for new photos")), k(e, _), Qe();
}
nt(["click"]);
var dd = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), fd = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), vd = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function hd(e, t) {
  Je(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Ge(localStorage.getItem(s)));
  const i = /* @__PURE__ */ H(() => n(r)?.batch ?? null), c = /* @__PURE__ */ H(() => !n(i) || n(i).phase === "done" && n(l) === n(i).created_at ? "start" : n(i).phase);
  async function o() {
    try {
      m(r, await Ut.status(), !0), m(a, "");
    } catch (y) {
      m(a, y.message, !0);
    }
  }
  async function d(y) {
    try {
      await y(), await o();
    } catch (p) {
      await o(), m(a, p.message, !0);
    }
  }
  Zt(() => {
    document.title = "Add photos";
    let y = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), y = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(y);
  });
  function f() {
    m(l, n(i).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = Tn(), h = De(_);
  {
    var g = (y) => {
      {
        let p = /* @__PURE__ */ H(() => n(r).error || n(a));
        Uu(y, {
          get batch() {
            return n(i);
          },
          onadd: () => d(Ut.add),
          oncancel: () => d(Ut.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, b = (y) => {
      var p = vd(), w = De(p);
      fo(w, {});
      var M = v(w, 2), I = u(M);
      {
        var A = (C) => {
          var j = dd(), D = u(j);
          L(() => S(D, n(a) || "Loading…")), k(C, j);
        }, q = (C) => {
          var j = fd();
          k(C, j);
        }, G = (C) => {
          {
            let j = /* @__PURE__ */ H(() => n(a) || n(r).error);
            Qu(C, {
              onscan: (D) => d(() => Ut.scan(D)),
              get error() {
                return n(j);
              }
            });
          }
        }, re = (C) => {
          Gc(C, {
            get batch() {
              return n(i);
            },
            onread: f
          });
        }, le = (C) => {
          {
            let j = /* @__PURE__ */ H(() => n(c) === "start" ? null : n(i)), D = /* @__PURE__ */ H(() => n(a) || n(r).error);
            ud(C, {
              get batch() {
                return n(j);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(D);
              },
              onstop: () => d(Ut.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Ut.add() : Ut.scan()),
              oncancel: () => d(Ut.drop)
            });
          }
        };
        V(I, (C) => {
          n(r) === null ? C(A) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? C(G, 2) : n(c) === "done" && !n(r).running ? C(re, 3) : C(le, -1) : C(q, 1);
        });
      }
      k(y, p);
    };
    V(h, (y) => {
      n(c) === "review" && !n(r).running ? y(g) : y(b, -1);
    });
  }
  k(e, _), Qe();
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
function vo(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = kr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function _s(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function pd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function gd(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function ho(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && gd(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var _d = /* @__PURE__ */ T('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), bd = /* @__PURE__ */ T('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), md = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7">…</div>'), wd = /* @__PURE__ */ T('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), yd = /* @__PURE__ */ T('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), kd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7"> </div>'), xd = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Sd(e, t) {
  Je(t, !0);
  let r = se(t, "counts", 3, null), a = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), l = se(t, "stale", 3, !1), i = se(t, "candidate", 3, null), c = se(t, "busy", 3, !1);
  const o = /* @__PURE__ */ H(() => r() && i() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = xd(), f = u(d);
  let _;
  var h = v(u(f), 2);
  {
    var g = (C) => {
      var j = bd(), D = De(j), F = u(D), z = u(F), X = v(F, 2), Q = u(X), $ = v(X, 4), ge = u($), ve = v($, 2), pe = u(ve), ce = v(D, 2);
      {
        var N = (oe) => {
          var ee = _d(), ie = v(u(ee), 2), he = u(ie), U = v(ie, 2), de = u(U), we = v(U, 4), ne = u(we), _e = v(we, 2), be = u(_e), Me = v(_e, 2), Pe = u(Me);
          L(
            (Fe, $e, Oe, ue, Ce) => {
              S(he, `kept ${Fe ?? ""}`), S(de, $e), S(ne, `excluded ${Oe ?? ""}`), S(be, ue), S(Pe, `${n(o) >= 0 ? "+" : ""}${Ce ?? ""} excluded`);
            },
            [
              () => Be(r().candidate_kept_paths),
              () => St(r().candidate_kept_bytes),
              () => Be(r().candidate_excluded_paths),
              () => St(r().candidate_excluded_bytes),
              () => Be(n(o))
            ]
          ), k(oe, ee);
        };
        V(ce, (oe) => {
          i() && oe(N);
        });
      }
      L(
        (oe, ee, ie, he) => {
          S(z, `kept ${oe ?? ""}`), S(Q, ee), S(ge, `excluded ${ie ?? ""}`), S(pe, he);
        },
        [
          () => Be(r().kept_paths),
          () => St(r().kept_bytes),
          () => Be(r().excluded_paths),
          () => St(r().excluded_bytes)
        ]
      ), k(C, j);
    }, b = (C) => {
      var j = md();
      k(C, j);
    };
    V(h, (C) => {
      r() ? C(g) : C(b, -1);
    });
  }
  var y = v(f, 2);
  let p;
  var w = u(y), M = v(u(w), 3), I = u(M), A = v(M, 2);
  {
    var q = (C) => {
      var j = wd();
      k(C, j);
    };
    V(A, (C) => {
      l() && a() && a() !== "loading" && C(q);
    });
  }
  var G = v(w, 2);
  {
    var re = (C) => {
      var j = yd(), D = De(j);
      let F;
      var z = u(D), X = u(z), Q = v(z, 2), $ = u(Q), ge = v(Q, 4), ve = u(ge), pe = v(ge, 2), ce = u(pe), N = v(D, 2), oe = u(N);
      L(
        (ee, ie, he, U) => {
          F = Re(D, 1, "line svelte-1vgp6n7", null, F, { outdated: l() }), S(X, `kept ${ee ?? ""}`), S($, ie), S(ve, `excluded ${he ?? ""}`), S(ce, U), S(oe, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Be(a().kept_files),
          () => St(a().kept_bytes),
          () => Be(a().excluded_files),
          () => St(a().excluded_bytes)
        ]
      ), k(C, j);
    }, le = (C) => {
      var j = kd(), D = u(j);
      L(() => S(D, a() === "loading" ? "counting…" : "not counted yet")), k(C, j);
    };
    V(G, (C) => {
      a() && a() !== "loading" ? C(re) : C(le, -1);
    });
  }
  L(() => {
    _ = Re(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), p = Re(y, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), M.disabled = a() === "loading", S(I, a() === "loading" ? "counting…" : "recount");
  }), Z("click", M, function(...C) {
    t.onfiles?.apply(this, C);
  }), k(e, d), Qe();
}
nt(["click"]);
let rl = "";
var Ed = /* @__PURE__ */ T('<span class="badge"> </span>'), Td = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Md = /* @__PURE__ */ T('<button class="link">Clear</button>'), Ad = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Pd = /* @__PURE__ */ T('<span class="n"> </span>'), Rd = /* @__PURE__ */ T('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Od = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), Cd = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), jd = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Nd(e, t) {
  Je(t, !0);
  let r = se(t, "dimensions", 19, () => []), a = se(t, "filters", 19, () => ({})), s = se(t, "photos", 3, null), l = se(t, "onfilter", 3, () => {
  }), i = se(t, "onclear", 3, () => {
  });
  const c = 12;
  let o = /* @__PURE__ */ J(Ge(rl)), d = /* @__PURE__ */ J("");
  const f = (j) => a()[j] ?? [], _ = /* @__PURE__ */ H(() => r().some((j) => f(j.name).length > 0)), h = /* @__PURE__ */ H(() => r().find((j) => j.name === n(o)) ?? r().find((j) => f(j.name).length > 0) ?? r()[0]), g = /* @__PURE__ */ H(() => n(d).trim().toLowerCase().split(/\s+/)), b = /* @__PURE__ */ H(() => (n(h)?.options ?? []).filter((j) => n(g).every((D) => j.label.toLowerCase().includes(D))));
  function y(j) {
    m(o, rl = j, !0), m(d, "");
  }
  function p(j) {
    const D = f(n(h).name);
    l()(n(h).name, D.includes(j) ? D.filter((F) => F !== j) : [...D, j]);
  }
  var w = jd(), M = De(w), I = u(M);
  Ue(I, 21, r, (j) => j.name, (j, D) => {
    const F = /* @__PURE__ */ H(() => f(n(D).name).length);
    var z = Td();
    let X;
    var Q = u(z), $ = u(Q), ge = v(Q, 2);
    {
      var ve = (pe) => {
        var ce = Ed(), N = u(ce);
        L(() => S(N, n(F))), k(pe, ce);
      };
      V(ge, (pe) => {
        n(F) && pe(ve);
      });
    }
    L(() => {
      X = Re(z, 1, "item kind svelte-19tg5h7", null, X, { here: n(D) === n(h) }), Ee(z, "aria-selected", n(D) === n(h)), Ee(z, "data-current", n(D) === n(h)), S($, n(D).title);
    }), Z("click", z, () => y(n(D).name)), k(j, z);
  });
  var A = v(I, 2);
  {
    var q = (j) => {
      var D = Cd(), F = u(D), z = u(F), X = u(z), Q = v(z, 2);
      {
        var $ = (N) => {
          var oe = Md();
          Z("click", oe, () => l()(n(h).name, [])), k(N, oe);
        }, ge = /* @__PURE__ */ H(() => f(n(h).name).length);
        V(Q, (N) => {
          n(ge) && N($);
        });
      }
      var ve = v(F, 2);
      {
        var pe = (N) => {
          var oe = Ad();
          L(() => Ee(oe, "aria-label", `Search ${n(h).title ?? ""}`)), Zl(oe, () => n(d), (ee) => m(d, ee)), k(N, oe);
        };
        V(ve, (N) => {
          n(h).options.length > c && N(pe);
        });
      }
      var ce = v(ve, 2);
      Ue(
        ce,
        21,
        () => n(b),
        (N) => N.value,
        (N, oe) => {
          const ee = /* @__PURE__ */ H(() => f(n(h).name).includes(n(oe).value));
          var ie = Rd();
          let he;
          var U = v(u(ie), 2), de = u(U), we = v(U, 2);
          {
            var ne = (_e) => {
              var be = Pd(), Me = u(be);
              L((Pe) => S(Me, Pe), [() => Be(n(oe).count)]), k(_e, be);
            };
            V(we, (_e) => {
              n(oe).count !== null && _e(ne);
            });
          }
          L(() => {
            he = Re(ie, 1, "item", null, he, { on: n(ee) }), Ee(ie, "aria-checked", n(ee)), Ee(ie, "title", n(oe).label), S(de, n(oe).label);
          }), Z("click", ie, () => p(n(oe).value)), k(N, ie);
        },
        (N) => {
          var oe = Od(), ee = u(oe);
          L(() => S(ee, n(d) ? "No match" : "Nothing here")), k(N, oe);
        }
      ), L(() => {
        Ee(D, "aria-label", n(h).title), S(X, n(h).title);
      }), k(j, D);
    };
    V(A, (j) => {
      n(h) && j(q);
    });
  }
  var G = v(M, 2), re = u(G), le = u(re), C = v(re, 2);
  L(
    (j) => {
      S(le, j), C.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${Be(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Z("click", C, () => i()()), k(e, w), Qe();
}
nt(["click"]);
var Ld = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function La(e, t) {
  Je(t, !0);
  let r = se(t, "left", 3, 0), a = /* @__PURE__ */ J(null);
  Zt(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Ld();
  let l;
  var i = u(s);
  ds(i, () => t.children), Rn(s, (c) => m(a, c), () => n(a)), pn(s, (c) => gn?.(c)), L(() => {
    Ee(s, "aria-label", t.label), l = vt(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...c) {
    no?.apply(this, c);
  }), fa(1, s, () => ha, () => ({ duration: 180 })), fa(2, s, () => ha, () => ({ duration: 110 })), k(e, s), Qe();
}
nt(["keydown"]);
const po = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ia = { on: !0, look: bs[0].value, level: null };
function Id(e) {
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
function zd() {
  return Id(localStorage.getItem(po));
}
function al({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(po, JSON.stringify(a)), a;
}
function Fd(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Dd = /* @__PURE__ */ T('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), qd = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Bd = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Hd = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Wd = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Yd = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Kd = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ud(e, t) {
  Je(t, !0);
  let r = se(t, "offered", 3, null), a = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), l = se(t, "onstack", 3, () => {
  });
  const i = /* @__PURE__ */ H(() => r()?.levels ?? []), c = /* @__PURE__ */ H(() => t.stacking.level ?? r()?.default);
  let o = /* @__PURE__ */ J(null);
  function d(I) {
    const A = { ...t.stacking, ...I };
    a().stacks > 0 ? m(o, A, !0) : l()(A);
  }
  function f(I) {
    I !== n(c) && d({ level: I === r().default ? null : I });
  }
  var _ = Kd(), h = u(_), g = v(u(h), 2);
  let b;
  var y = v(h, 2);
  {
    var p = (I) => {
      var A = Wd(), q = De(A), G = v(u(q), 2);
      Ue(G, 21, () => bs, (D) => D.value, (D, F) => {
        var z = Dd();
        let X;
        var Q = u(z), $ = v(Q);
        L(() => {
          X = Re(z, 1, "look svelte-qfl0n1", null, X, { on: t.stacking.look === n(F).value }), Ee(z, "aria-checked", t.stacking.look === n(F).value), Re(Q, 1, `mini ${n(F).value ?? ""}`, "svelte-qfl0n1"), S($, ` ${n(F).label ?? ""}`);
        }), Z("click", z, () => l()({ ...t.stacking, look: n(F).value })), k(D, z);
      });
      var re = v(q, 2);
      {
        var le = (D) => {
          var F = Bd(), z = v(u(F), 2);
          Ue(z, 21, () => n(i), (X) => X.value, (X, Q) => {
            var $ = qd();
            let ge;
            var ve = u($);
            L(() => {
              ge = Re($, 1, "segment svelte-qfl0n1", null, ge, { on: n(Q).value === n(c) }), Ee($, "aria-checked", n(Q).value === n(c)), S(ve, n(Q).label);
            }), Z("click", $, () => f(n(Q).value)), k(X, $);
          }), k(D, F);
        };
        V(re, (D) => {
          n(i).length && D(le);
        });
      }
      var C = v(re, 2);
      {
        var j = (D) => {
          var F = Hd();
          k(D, F);
        };
        V(C, (D) => {
          s() && D(j);
        });
      }
      k(I, A);
    };
    V(y, (I) => {
      t.stacking.on && I(p);
    });
  }
  var w = v(y, 2);
  {
    var M = (I) => {
      var A = Yd(), q = u(A), G = u(q), re = v(q, 2), le = u(re), C = v(le, 2);
      L(
        (j) => S(G, `This clears your selection of ${j ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Be(a().photos)]
      ), Z("click", le, () => m(o, null)), Z("click", C, () => {
        const j = n(o);
        m(o, null), l()(j);
      }), k(I, A);
    };
    V(w, (I) => {
      n(o) && I(M);
    });
  }
  L(() => {
    Ee(h, "aria-checked", t.stacking.on), b = Re(g, 1, "switch svelte-qfl0n1", null, b, { on: t.stacking.on });
  }), Z("click", h, () => d({ on: !t.stacking.on })), k(e, _), Qe();
}
nt(["click"]);
var ll = /* @__PURE__ */ T('<span class="badge"> </span>'), Gd = /* @__PURE__ */ T("Filters<!>", 1), Vd = /* @__PURE__ */ T("Stacks<!>", 1), Xd = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Jd = /* @__PURE__ */ T('<span class="spin svelte-zne36e" aria-label="loading"></span>'), Qd = /* @__PURE__ */ T('<button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), Zd = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), $d = /* @__PURE__ */ T('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), ef = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), tf = /* @__PURE__ */ T('<button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button>', 1), nf = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), rf = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), af = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), sf = /* @__PURE__ */ T('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), lf = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass lifts tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass lifts bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function of(e, t) {
  Je(t, !0);
  const r = (P, Y = fn, x) => {
    let R = /* @__PURE__ */ rs(() => Yo(x?.(), !1));
    var W = Xd();
    let ae;
    var K = u(W);
    {
      var fe = (ye) => {
        var Ae = En();
        L(() => S(Ae, n(ge))), k(ye, Ae);
      }, me = (ye) => {
        var Ae = Gd(), je = v(De(Ae));
        {
          var Ie = (ke) => {
            var Te = ll(), Le = u(Te);
            L(() => S(Le, n(ve))), k(ke, Te);
          };
          V(je, (ke) => {
            n(ve) && ke(Ie);
          });
        }
        k(ye, Ae);
      }, xe = (ye) => {
        var Ae = Vd(), je = v(De(Ae));
        {
          var Ie = (ke) => {
            var Te = ll(), Le = u(Te);
            L((ft) => S(Le, ft), [() => Be(c())]), k(ke, Te);
          };
          V(je, (ke) => {
            i().on && c() !== null && ke(Ie);
          });
        }
        k(ye, Ae);
      };
      V(K, (ye) => {
        Y() === "sort" ? ye(fe) : Y() === "filters" ? ye(me, 1) : ye(xe, -1);
      });
    }
    L(() => {
      ae = Re(W, 1, "menu svelte-zne36e", null, ae, { open: n(C) === Y(), on: n(R) }), Ee(W, "aria-expanded", n(C) === Y());
    }), Z("click", W, (ye) => ie(Y(), ye)), k(P, W);
  };
  let a = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = se(t, "total", 3, null), o = se(t, "tiles", 3, null), d = se(t, "loading", 3, !1), f = se(t, "day", 3, null), _ = se(t, "selecting", 3, !1), h = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = se(t, "onfilter", 3, () => {
  }), b = se(t, "onsort", 3, () => {
  }), y = se(t, "onstack", 3, () => {
  }), p = se(t, "onclear", 3, () => {
  }), w = se(t, "onday", 3, () => {
  }), M = se(t, "onleaveday", 3, () => {
  }), I = se(t, "onselecting", 3, () => {
  }), A = se(t, "onshare", 3, () => {
  }), q = se(t, "ondeselect", 3, () => {
  }), G = se(t, "onstackthese", 3, null), re = se(t, "fixing", 3, !1), le = se(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), j = /* @__PURE__ */ J(Ge(ps())), D = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(0), z = /* @__PURE__ */ J(null);
  const X = /* @__PURE__ */ H(() => o() ?? c()), Q = /* @__PURE__ */ H(() => (a()?.dimensions ?? []).filter((P) => P.options.length > 0 || s()[P.name]?.length)), $ = /* @__PURE__ */ H(() => a()?.sorts ?? []), ge = /* @__PURE__ */ H(() => n($).find((P) => P.value === l())?.label ?? l()), ve = /* @__PURE__ */ H(() => Object.values(s()).reduce((P, Y) => P + Y.length, 0)), pe = /* @__PURE__ */ H(() => n(Q).flatMap((P) => (s()[P.name] ?? []).map((Y) => ({
    dimension: P.name,
    value: Y,
    title: P.title,
    label: P.options.find((x) => x.value === Y)?.label ?? String(Y)
  }))));
  function ce(P) {
    g()(P.dimension, s()[P.dimension].filter((Y) => Y !== P.value));
  }
  const N = { sort: 216, filters: 540, stacks: 304 }, oe = /* @__PURE__ */ H(() => Math.min(N[n(C)] ?? 0, n(F))), ee = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(z)?.offsetLeft ?? 0) - 12, n(F) - n(oe))));
  function ie(P, Y) {
    m(z, Y.currentTarget, !0), m(C, n(C) === P ? "" : P, !0);
  }
  function he() {
    m(C, ""), n(z)?.focus({ preventScroll: !0 });
  }
  function U(P) {
    P.key === "Escape" && n(C) && he();
  }
  function de(P) {
    n(C) && !P.target.closest(".popover, [aria-haspopup]") && m(C, "");
  }
  function we(P) {
    n(C) && !P.target.closest(".popover, [aria-haspopup]") && m(C, "");
  }
  wt(() => {
    f()?.day, m(C, "");
  }), Zt(() => {
    const P = new ResizeObserver(([Y]) => {
      const x = Math.round(Y.borderBoxSize?.[0]?.blockSize ?? Y.contentRect.height);
      document.documentElement.style.setProperty("--header-h", x + "px");
    });
    return P.observe(n(D)), () => {
      P.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ne = lf();
  Mt("keydown", jt, U), Mt("pointerdown", jt, de), Mt("focusin", jt, we);
  var _e = De(ne), be = u(_e), Me = u(be), Pe = u(Me), Fe = u(Pe), $e = v(Pe, 2), Oe = u($e), ue = v($e, 2);
  {
    var Ce = (P) => {
      var Y = Jd();
      k(P, Y);
    };
    V(ue, (P) => {
      d() && P(Ce);
    });
  }
  pn(Me, (P) => gn?.(P));
  var Ne = v(be, 2), We = u(Ne), Ve = u(We);
  {
    var ct = (P) => {
      var Y = Qd(), x = De(Y), R = v(x, 2), W = u(R), ae = v(W, 2), K = u(ae), fe = u(K), me = v(K, 2), xe = u(me), ye = v(ae, 2), Ae = v(R, 2);
      r(Ae, () => "stacks", () => i().on), L(
        (je, Ie, ke, Te) => {
          Ee(W, "title", je), W.disabled = !f().previous, S(fe, Ie), S(xe, ke), Ee(ye, "title", Te), ye.disabled = !f().next;
        },
        [
          () => f().previous ? hr(f().previous) : "No earlier photos",
          () => hr(f().day),
          () => hr(f().day, "short"),
          () => f().next ? hr(f().next) : "No later photos"
        ]
      ), Z("click", x, () => M()()), Z("click", W, () => w()(f().previous)), Z("click", ye, () => w()(f().next)), k(P, Y);
    }, rt = (P) => {
      var Y = ef(), x = u(Y);
      r(x, () => "sort");
      var R = v(x, 2);
      r(R, () => "filters", () => n(ve) > 0);
      var W = v(R, 2);
      r(W, () => "stacks", () => i().on);
      var ae = v(W, 2);
      let K;
      var fe = v(ae, 2);
      {
        var me = (xe) => {
          var ye = $d(), Ae = u(ye);
          Ue(Ae, 17, () => n(pe), (Ie) => Ie.dimension + " " + Ie.value, (Ie, ke) => {
            var Te = Zd(), Le = u(Te), ft = u(Le);
            L(() => {
              Ee(Te, "title", `${n(ke).title ?? ""}: ${n(ke).label ?? ""}`), Ee(Te, "aria-label", `Remove ${n(ke).title ?? ""}: ${n(ke).label ?? ""}`), S(ft, n(ke).label);
            }), Z("click", Te, () => ce(n(ke))), k(Ie, Te);
          });
          var je = v(Ae, 2);
          Z("click", je, () => p()()), k(xe, ye);
        };
        V(fe, (xe) => {
          n(pe).length && xe(me);
        });
      }
      L(() => {
        K = Re(ae, 1, "menu svelte-zne36e", null, K, { on: _() }), Ee(ae, "aria-checked", _());
      }), Z("click", ae, () => I()(!_())), k(P, Y);
    };
    V(Ve, (P) => {
      f() ? P(ct) : P(rt, -1);
    });
  }
  var at = v(Ve, 2), dt = u(at), Xe = v(at, 2);
  {
    var st = (P) => {
      var Y = tf(), x = De(Y), R = v(x, 2);
      Z("click", x, () => location.assign("/add")), Z("click", R, () => le()()), k(P, Y);
    };
    V(Xe, (P) => {
      f() || P(st);
    });
  }
  pn(We, (P) => gn?.(P));
  var Ze = v(We, 2);
  {
    var xt = (P) => {
      La(P, {
        label: "Sort",
        get left() {
          return n(ee);
        },
        get width() {
          return n(oe);
        },
        children: (Y, x) => {
          var R = rf();
          Ue(R, 21, () => n($), (W) => W.value, (W, ae) => {
            var K = nf();
            let fe;
            var me = u(K), xe = u(me);
            L(() => {
              fe = Re(K, 1, "item", null, fe, { on: n(ae).value === l() }), Ee(K, "aria-checked", n(ae).value === l()), Ee(K, "data-current", n(ae).value === l()), S(xe, n(ae).label);
            }), Z("click", K, () => {
              b()(n(ae).value), he();
            }), k(W, K);
          }), k(Y, R);
        },
        $$slots: { default: !0 }
      });
    }, _t = (P) => {
      La(P, {
        label: "Filters",
        get left() {
          return n(ee);
        },
        get width() {
          return n(oe);
        },
        children: (Y, x) => {
          Nd(Y, {
            get dimensions() {
              return n(Q);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(X);
            },
            get onfilter() {
              return g();
            },
            get onclear() {
              return p();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Et = (P) => {
      La(P, {
        label: "Stacks",
        get left() {
          return n(ee);
        },
        get width() {
          return n(oe);
        },
        children: (Y, x) => {
          {
            let R = /* @__PURE__ */ H(() => a()?.stacking), W = /* @__PURE__ */ H(() => !d() && c() !== null && c() === o());
            Ud(Y, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(R);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(W);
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
    V(Ze, (P) => {
      n(C) === "sort" ? P(xt) : n(C) === "filters" ? P(_t, 1) : n(C) === "stacks" && P(Et, 2);
    });
  }
  Rn(_e, (P) => m(D, P), () => n(D));
  var O = v(_e, 2);
  {
    var B = (P) => {
      var Y = sf(), x = u(Y), R = u(x), W = u(R), ae = v(R, 2), K = u(ae), fe = v(ae, 2), me = u(fe), xe = v(fe, 2), ye = u(xe), Ae = v(x, 2);
      {
        var je = (Te) => {
          var Le = af();
          L(() => Le.disabled = re()), Z("click", Le, () => G()()), k(Te, Le);
        };
        V(Ae, (Te) => {
          G() && Te(je);
        });
      }
      var Ie = v(Ae, 2), ke = v(Ie, 2);
      pn(Y, (Te) => gn?.(Te)), L(
        (Te, Le) => {
          S(W, Te), S(K, h().stacks === 1 ? "stack" : "stacks"), S(me, Le), S(ye, h().photos === 1 ? "photo" : "photos");
        },
        [
          () => Be(h().stacks),
          () => Be(h().photos)
        ]
      ), Z("click", Ie, () => A()()), Z("click", ke, () => q()()), k(P, Y);
    };
    V(O, (P) => {
      h().stacks && !f() && P(B);
    });
  }
  L(
    (P) => {
      S(Fe, P), S(Oe, n(X) === 1 ? "photo" : "photos"), Ee(at, "title", n(j) === "dark" ? "White background" : "Black background"), Ee(at, "aria-label", n(j) === "dark" ? "White background" : "Black background"), S(dt, n(j) === "dark" ? "☀" : "☾");
    },
    [() => n(X) === null ? "…" : Be(n(X))]
  ), Z("click", at, () => m(j, gs(n(j) === "dark" ? "light" : "dark"), !0)), qr(Ne, "clientWidth", (P) => m(F, P)), k(e, ne), Qe();
}
nt(["click"]);
function cf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function uf(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function df(e) {
  return { action: "remove", photos: [e.s] };
}
function ff(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function vf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const nn = 4, ga = 220, hf = 340, wa = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, pf = 3;
function go(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (wa[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, l) => s + l, 0);
}
function Br(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function gf(e, t, r, a, s, l) {
  let i = t;
  for (; i < e.length; ) {
    let c = i, o = 0, d = 0, f = 1 / 0;
    for (; c < e.length && (o += Br(e[c]), d += Br(e[c]) * go(l, e[c]), c++, f = (r - nn * (c - i - 1) + d) / o, !(f <= ga)); )
      ;
    if (f > ga && !a) break;
    s(i, c, Math.round(Math.min(f, hf))), i = c;
  }
  return i;
}
function _o(e, t, r, a) {
  const s = [];
  let l = 0;
  for (let i = e.from; i < e.to; i++) {
    const c = i === e.to - 1, o = go(a, t[i]), d = c ? r - l : Math.round(Br(t[i]) * (e.height - o));
    s.push({ index: i, x: l, w: d, dy: o }), l += d + nn;
  }
  return s;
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
    return { rest: _(c), open: _(c + pf * (d + 1) / t) };
  });
}
function ol(e, t, r, a, s) {
  const l = na(e, a.top, a.bottom);
  if (!l) return [];
  const i = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const o = e[c];
    if (!(o.top > a.bottom || o.top + o.height < a.top))
      for (const d of _o(o, t, r, s))
        o.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && i.push(d.index);
  }
  return i;
}
function na(e, t, r) {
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
var mf = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt=""/>'), wf = /* @__PURE__ */ T('<span class="is svelte-5g1i2z">Cover</span>'), yf = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), kf = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), xf = /* @__PURE__ */ T('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Sf = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Ef = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), Tf = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Mf(e, t) {
  Je(t, !0);
  let r = se(t, "frames", 19, () => []), a = se(t, "cover", 3, null), s = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), o = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), f = se(t, "fixing", 3, !1), _ = se(t, "still", 3, !1), h = se(t, "back", 3, !1), g = se(t, "forward", 3, !1), b = se(t, "onstep", 3, () => {
  }), y = se(t, "onreveal", 3, () => {
  }), p = se(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ J(Ge(document.documentElement.clientWidth)), M = /* @__PURE__ */ J(Ge(document.documentElement.clientHeight));
  const I = 28, A = 84, q = 44, G = /* @__PURE__ */ H(() => n(w) < 640), re = /* @__PURE__ */ H(() => n(G) ? 12 : 72), le = /* @__PURE__ */ H(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), C = /* @__PURE__ */ H(() => r().findIndex((K) => K.id === a()));
  let j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  const F = 4, z = 25, X = { x: 0, y: 0, w: 0, h: 0 }, Q = /* @__PURE__ */ H(() => Math.max(0, n(w) - n(re) * 2)), $ = /* @__PURE__ */ H(() => Math.max(0, n(M) - I - A)), ge = /* @__PURE__ */ H(() => n(Q) > 0 && n($) > 0 ? N(r(), n(Q), n($)) : r().map(() => X));
  function ve(K, fe, me) {
    const xe = [];
    let ye = 0, Ae = 0;
    for (let je = 0; je < K.length; je++)
      Ae += Br(K[je]), Ae * me + nn * (je - ye) >= fe && (xe.push({ from: ye, to: je + 1, sum: Ae }), ye = je + 1, Ae = 0);
    return ye < K.length && xe.push({ from: ye, to: K.length, sum: Ae }), xe;
  }
  function pe(K, fe, me) {
    return K.map((xe, ye) => {
      const Ae = (fe - nn * (xe.to - xe.from - 1)) / xe.sum;
      return ye === K.length - 1 && Ae > me ? me : Ae;
    });
  }
  function ce(K, fe, me) {
    return pe(K, fe, me).reduce((xe, ye) => xe + ye, 0) + nn * (K.length - 1);
  }
  function N(K, fe, me) {
    let xe = F, ye = Math.max(F, me);
    for (let Te = 0; Te < z; Te++) {
      const Le = (xe + ye) / 2;
      ce(ve(K, fe, Le), fe, Le) <= me ? xe = Le : ye = Le;
    }
    const Ae = ve(K, fe, xe), je = pe(Ae, fe, xe), Ie = [];
    let ke = (me - (je.reduce((Te, Le) => Te + Le, 0) + nn * (Ae.length - 1))) / 2;
    return Ae.forEach((Te, Le) => {
      const ft = je[Le], Lt = [];
      for (let Ke = Te.from; Ke < Te.to; Ke++) Lt.push(Br(K[Ke]) * ft);
      const bt = Lt.reduce((Ke, Pt) => Ke + Pt, 0) + nn * (Lt.length - 1);
      let Ye = (fe - bt) / 2;
      for (const Ke of Lt)
        Ie.push({
          x: Math.round(Ye),
          y: Math.round(ke),
          w: Math.round(Ke),
          h: Math.round(ft)
        }), Ye += Ke + nn;
      ke += ft + nn;
    }), Ie;
  }
  function oe(K, fe) {
    const me = K.id === a() ? s() : l().get(K.id);
    if (!me || !fe.w || !fe.h) return null;
    const xe = me.left + me.width / 2 - (n(re) + fe.x + fe.w / 2), ye = me.top - n(ie) + me.height / 2 - (I + fe.y + fe.h / 2);
    return `translate(${xe}px, ${ye}px) scale(${me.width / fe.w}, ${me.height / fe.h})`;
  }
  let ee = window.scrollY, ie = /* @__PURE__ */ J(0);
  wt(() => {
    s(), ee = window.scrollY;
  });
  let he = /* @__PURE__ */ J(null);
  wt(() => {
    const K = a();
    m(he, null);
    const fe = setTimeout(
      async () => {
        const me = await i()(K);
        K === a() && m(he, me, !0);
      },
      90
    );
    return () => clearTimeout(fe);
  });
  const U = 1600;
  let de = /* @__PURE__ */ J(!1), we = 0;
  function ne() {
    m(de, !1), clearTimeout(we), we = setTimeout(() => m(de, !0), U);
  }
  const _e = 220;
  let be = /* @__PURE__ */ J(!1), Me = 0;
  function Pe() {
    n(be) || (m(ie, window.scrollY - ee), m(be, !0), Me = setTimeout(p(), _e));
  }
  function Fe(K, fe = !1) {
    n(be) || b()(K, fe);
  }
  function $e(K) {
    if (K.key === "Escape") {
      Pe();
      return;
    }
    K.key !== "ArrowLeft" && K.key !== "ArrowRight" || (K.preventDefault(), Fe(K.key === "ArrowLeft" ? -1 : 1, K.repeat));
  }
  function Oe(K) {
    K.target.closest(".frame, .lane, .actions") || Pe();
  }
  function ue(K) {
    n(be) || (y()(K), Pe());
  }
  Zt(() => (n(j)?.focus(), ne(), () => {
    clearTimeout(we), clearTimeout(Me);
  }));
  var Ce = Tf();
  Mt("keydown", jt, $e), Mt("pointerdown", jt, Oe), Mt("pointermove", jt, ne);
  let Ne;
  vt(Ce, "", {}, { "--leave": "220ms" });
  var We = u(Ce);
  let Ve;
  Ue(We, 23, r, (K) => K.id, (K, fe, me) => {
    var xe = xf();
    let ye, Ae;
    var je = u(xe), Ie = u(je);
    {
      var ke = (Ye) => {
        var Ke = mf();
        L(() => Ee(Ke, "src", `/t/${n(fe).s ?? ""}.webp`)), k(Ye, Ke);
      }, Te = /* @__PURE__ */ H(() => n(me) === n(C) || l().has(n(fe).id));
      V(Ie, (Ye) => {
        n(Te) && Ye(ke);
      });
    }
    var Le = v(Ie, 2);
    let ft;
    var Lt = v(je, 2);
    {
      var bt = (Ye) => {
        var Ke = kf();
        let Pt;
        var cn = u(Ke);
        {
          var Er = ($t) => {
            var Ht = wf();
            k($t, Ht);
          }, un = ($t) => {
            var Ht = yf();
            L(() => Ht.disabled = f()), Z("click", Ht, () => d()("cover", n(fe))), k($t, Ht);
          };
          V(cn, ($t) => {
            n(me) === n(C) ? $t(Er) : $t(un, -1);
          });
        }
        var Bn = v(cn, 2);
        L(() => {
          Pt = Re(Ke, 1, "tools svelte-5g1i2z", null, Pt, { small: n(ge)[n(me)].w < 236 }), Bn.disabled = f();
        }), Z("click", Bn, () => d()("remove", n(fe))), k(Ye, Ke);
      };
      V(Lt, (Ye) => {
        r().length > 1 && o() && Ye(bt);
      });
    }
    L(
      (Ye, Ke, Pt) => {
        ye = Re(xe, 1, "frame svelte-5g1i2z", null, ye, Ye), Ae = vt(xe, "", Ae, Ke), Ee(Le, "src", `/d/${n(fe).s ?? ""}.webp`), ft = Re(Le, 1, "svelte-5g1i2z", null, ft, Pt);
      },
      [
        () => ({
          cover: n(me) === n(C),
          flies: n(me) === n(C) || l().has(n(fe).id)
        }),
        () => ({
          left: `${n(ge)[n(me)].x ?? ""}px`,
          top: `${n(ge)[n(me)].y ?? ""}px`,
          width: `${n(ge)[n(me)].w ?? ""}px`,
          height: `${n(ge)[n(me)].h ?? ""}px`,
          "--flight": oe(n(fe), n(ge)[n(me)])
        }),
        () => ({ loaded: n(D).has(n(fe).id) })
      ]
    ), Z("click", je, () => ue(n(fe))), Mt("load", Le, () => m(D, new Set(n(D)).add(n(fe).id), !0)), k(K, xe);
  });
  var ct = v(We, 2);
  let rt;
  var at = u(ct), dt = u(at), Xe = v(at, 2);
  {
    var st = (K) => {
      var fe = Sf(), me = v(u(fe)), xe = u(me);
      L(
        (ye) => {
          fe.disabled = !n(he)?.day, S(xe, ye);
        },
        [() => n(he)?.day ? Be(n(he).count) : ""]
      ), Z("click", fe, () => c()(a())), k(K, fe);
    };
    V(Xe, (K) => {
      c() && K(st);
    });
  }
  var Ze = v(Xe, 2), xt = v(Ze, 2);
  {
    var _t = (K) => {
      var fe = Ef(), me = u(fe);
      L(() => {
        fe.disabled = f(), S(me, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Z("click", fe, () => d()("reset")), k(K, fe);
    }, Et = /* @__PURE__ */ H(() => o() && (r().length > 1 || vf(o())));
    V(xt, (K) => {
      n(Et) && K(_t);
    });
  }
  var O = v(ct, 2);
  let B, P;
  var Y = u(O);
  pn(Y, (K) => gn?.(K));
  var x = v(O, 2);
  let R, W;
  var ae = u(x);
  pn(ae, (K) => gn?.(K)), Rn(Ce, (K) => m(j, K), () => n(j)), L(
    (K) => {
      Ne = Re(Ce, 1, "glass pane svelte-5g1i2z", null, Ne, {
        resting: n(de),
        leaving: n(be),
        still: _()
      }), Ee(Ce, "aria-label", n(le)), Ve = vt(We, "", Ve, { inset: `28px ${n(re) ?? ""}px 84px` }), rt = Re(ct, 1, "glass actions svelte-5g1i2z", null, rt, { narrow: n(G) }), S(dt, K), B = Re(O, 1, "lane svelte-5g1i2z", null, B, { narrow: n(G) }), P = vt(O, "", P, {
        width: "44px",
        left: `${(n(G) ? n(re) : (n(re) - q) / 2) ?? ""}px`
      }), Y.disabled = !h(), R = Re(x, 1, "lane svelte-5g1i2z", null, R, { narrow: n(G) }), W = vt(x, "", W, {
        width: "44px",
        right: `${(n(G) ? n(re) : (n(re) - q) / 2) ?? ""}px`
      }), ae.disabled = !g();
    },
    [
      () => n(he)?.day ? hr(n(he).day, n(G) ? "short" : "long") : ""
    ]
  ), Z("click", Ze, () => ue(r()[Math.max(0, n(C))])), Z("click", Y, () => Fe(-1)), Z("click", ae, () => Fe(1)), qr(Ce, "clientWidth", (K) => m(w, K)), qr(Ce, "clientHeight", (K) => m(M, K)), k(e, Ce), Qe();
}
nt(["click"]);
var Af = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Pf = /* @__PURE__ */ T(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Rf = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Of = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), Cf = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function jf(e, t) {
  Je(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    m(a, !0), m(s, null);
    try {
      m(r, await tt.probe(), !0);
    } catch (g) {
      m(s, String(g), !0);
    } finally {
      m(a, !1);
    }
  }
  var i = Cf(), c = u(i), o = u(c), d = v(c, 2);
  {
    var f = (g) => {
      var b = Af(), y = u(b);
      L(() => S(y, n(s))), k(g, b);
    }, _ = (g) => {
      var b = Tn(), y = De(b);
      {
        var p = (M) => {
          var I = Pf(), A = v(u(I), 2);
          L(
            (q) => S(A, ` above are formats the header
        reader cannot measure (${q ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), k(M, I);
        }, w = (M) => {
          var I = Rf(), A = u(I), q = u(A), G = v(A, 2), re = u(G);
          L(
            (le) => {
              S(q, le), S(re, n(r).command);
            },
            [() => Be(n(r).worklist)]
          ), k(M, I);
        };
        V(y, (M) => {
          n(r).worklist === 0 ? M(p) : M(w, -1);
        });
      }
      k(g, b);
    }, h = (g) => {
      var b = Of(), y = u(b);
      L(() => S(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), k(g, b);
    };
    V(d, (g) => {
      n(s) ? g(f) : n(r) ? g(_, 1) : g(h, -1);
    });
  }
  L(() => {
    c.disabled = n(a), S(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Z("click", c, l), k(e, i), Qe();
}
nt(["click"]);
var Nf = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), Lf = /* @__PURE__ */ T('<pre class="svelte-1xjbga"> </pre>'), If = /* @__PURE__ */ T('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), zf = /* @__PURE__ */ T(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Ff = /* @__PURE__ */ T('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Df = /* @__PURE__ */ T('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), qf = /* @__PURE__ */ T(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Bf = /* @__PURE__ */ T('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Hf = /* @__PURE__ */ T(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Wf(e, t) {
  Je(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const i = /* @__PURE__ */ H(() => n(r)?.state === "running"), c = /* @__PURE__ */ H(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const M = await tt.rebuildStatus();
      m(r, M, !0), m(s, null), M.state === "done" && M.started_at !== n(l) && (m(l, M.started_at, !0), t.oncomplete?.());
    } catch (M) {
      m(s, String(M), !0);
    }
  }
  Zt(() => {
    o();
  }), wt(() => {
    if (!n(i)) return;
    const M = setInterval(o, 700);
    return () => clearInterval(M);
  });
  async function d() {
    m(a, !0), m(s, null);
    try {
      m(r, await tt.rebuild(), !0);
    } catch (M) {
      m(s, String(M), !0);
    }
  }
  function f(M) {
    M.key === "Escape" && m(a, !1);
  }
  var _ = Hf();
  Mt("keydown", jt, f);
  var h = De(_), g = u(h), b = u(g), y = v(g, 2), p = v(h, 2);
  {
    var w = (M) => {
      var I = Bf(), A = De(I), q = v(A, 2), G = u(q), re = v(u(G), 4), le = u(re), C = v(re, 2), j = v(G, 2);
      {
        var D = (pe) => {
          var ce = Nf(), N = u(ce);
          L(() => S(N, n(s))), k(pe, ce);
        };
        V(j, (pe) => {
          n(s) && pe(D);
        });
      }
      var F = v(j, 2);
      Ue(F, 17, () => n(r)?.steps ?? [], kn, (pe, ce) => {
        var N = If();
        let oe;
        var ee = u(N), ie = u(ee), he = u(ie);
        {
          var U = (Oe) => {
            var ue = En("✓");
            k(Oe, ue);
          }, de = (Oe) => {
            var ue = En("✕");
            k(Oe, ue);
          }, we = (Oe) => {
            var ue = En("·");
            k(Oe, ue);
          }, ne = (Oe) => {
            var ue = En(" ");
            k(Oe, ue);
          };
          V(he, (Oe) => {
            n(ce).state === "done" ? Oe(U) : n(ce).state === "failed" ? Oe(de, 1) : n(ce).state === "running" ? Oe(we, 2) : Oe(ne, -1);
          });
        }
        var _e = v(ie, 2), be = u(_e), Me = v(_e, 4), Pe = u(Me), Fe = v(ee, 2);
        {
          var $e = (Oe) => {
            var ue = Lf(), Ce = u(ue);
            L((Ne) => S(Ce, Ne), [() => n(ce).log.join(`
`)]), k(Oe, ue);
          };
          V(Fe, (Oe) => {
            n(ce).log.length && Oe($e);
          });
        }
        L(() => {
          oe = Re(N, 1, "step svelte-1xjbga", null, oe, {
            on: n(ce).state === "running",
            bad: n(ce).state === "failed"
          }), S(be, n(ce).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), S(Pe, n(ce).seconds === null ? "" : n(ce).seconds + "s");
        }), k(pe, N);
      });
      var z = v(F, 2);
      {
        var X = (pe) => {
          var ce = zf(), N = De(ce), oe = u(N);
          L(() => S(oe, n(r).error)), k(pe, ce);
        }, Q = (pe) => {
          var ce = Ff();
          k(pe, ce);
        }, $ = (pe) => {
          var ce = Df();
          k(pe, ce);
        };
        V(z, (pe) => {
          n(r)?.state === "failed" ? pe(X) : n(r)?.state === "done" ? pe(Q, 1) : n(i) && pe($, 2);
        });
      }
      var ge = v(z, 2);
      {
        var ve = (pe) => {
          var ce = qf(), N = v(u(ce), 6), oe = u(N);
          L(() => S(oe, `python -m photolib.restore_state ${n(c) ?? ""}`)), k(pe, ce);
        };
        V(ge, (pe) => {
          n(c) && pe(ve);
        });
      }
      L(() => S(le, `${n(r)?.seconds ?? 0 ?? ""}s`)), Z("click", A, () => m(a, !1)), Z("click", C, () => m(a, !1)), k(M, I);
    };
    V(p, (M) => {
      n(a) && M(w);
    });
  }
  L(() => {
    g.disabled = n(i), S(b, n(i) ? "applying…" : "Apply to grid"), y.disabled = !n(r) || n(r).state === "idle";
  }), Z("click", g, d), Z("click", y, () => m(a, !0)), k(e, _), Qe();
}
nt(["click"]);
var Yf = /* @__PURE__ */ T('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), il = /* @__PURE__ */ T("<option> </option>"), Kf = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Uf = /* @__PURE__ */ T('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Gf = /* @__PURE__ */ T('<div class="none muted svelte-bqi9ky"> </div>'), Vf = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><!></div>');
function Xf(e, t) {
  Je(t, !0);
  let r = se(t, "candidate", 3, null), a = se(t, "saving", 3, !1);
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
  }, i = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ H(() => r() ? l[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ H(() => !!r() && r().op !== "is null");
  function d(y, p) {
    const w = { ...r(), [y]: p };
    if (y === "column") {
      const M = l[p] ?? ["="];
      M.includes(w.op) || (w.op = M[0]), w.value = i.has(p) ? 0 : "";
    }
    y === "op" && p === "is null" && (w.value = null), y === "value" && i.has(w.column) && (w.value = Number(p) || 0), t.onedit(w);
  }
  var f = Vf(), _ = u(f);
  {
    var h = (y) => {
      var p = Yf(), w = u(p), M = u(w), I = v(w, 2), A = u(I);
      L(() => {
        S(M, `${t.screen.title ?? ""} does not save a rule.`), S(A, t.screen.blurb);
      }), k(y, p);
    }, g = (y) => {
      var p = Uf(), w = De(p), M = u(w);
      Ue(M, 21, () => s, kn, (N, oe) => {
        var ee = il(), ie = u(ee), he = {};
        L(() => {
          S(ie, n(oe)), he !== (he = n(oe)) && (ee.value = (ee.__value = n(oe)) ?? "");
        }), k(N, ee);
      });
      var I;
      Qr(M);
      var A = v(M, 2);
      Ue(A, 21, () => n(c), kn, (N, oe) => {
        var ee = il(), ie = u(ee), he = {};
        L(() => {
          S(ie, n(oe)), he !== (he = n(oe)) && (ee.value = (ee.__value = n(oe)) ?? "");
        }), k(N, ee);
      });
      var q;
      Qr(A);
      var G = v(A, 2);
      {
        var re = (N) => {
          var oe = Kf();
          L(() => ur(oe, r().value ?? "")), Z("input", oe, (ee) => d("value", ee.currentTarget.value)), k(N, oe);
        };
        V(G, (N) => {
          n(o) && N(re);
        });
      }
      var le = v(G, 2), C = u(le);
      C.value = C.__value = "exclude";
      var j = v(C);
      j.value = j.__value = "include";
      var D;
      Qr(le);
      var F = v(le, 2), z = u(F);
      z.value = z.__value = "end";
      var X = v(z);
      X.value = X.__value = "0";
      var Q;
      Qr(F);
      var $ = v(F, 2), ge = u($), ve = v($, 2), pe = v(w, 2), ce = u(pe);
      L(
        (N, oe) => {
          I !== (I = r().column) && (M.value = (M.__value = r().column) ?? "", Nr(M, r().column)), q !== (q = r().op) && (A.value = (A.__value = r().op) ?? "", Nr(A, r().op)), D !== (D = r().decision ?? "exclude") && (le.value = (le.__value = r().decision ?? "exclude") ?? "", Nr(le, r().decision ?? "exclude")), Q !== (Q = N) && (F.value = (F.__value = N) ?? "", Nr(F, N)), $.disabled = a(), S(ge, a() ? "saving…" : "Confirm"), S(ce, `${oe ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => pd(r())
        ]
      ), Z("change", M, (N) => d("column", N.currentTarget.value)), Z("change", A, (N) => d("op", N.currentTarget.value)), Z("change", le, (N) => d("decision", N.currentTarget.value)), Z("change", F, (N) => d("at", N.currentTarget.value)), Z("click", $, function(...N) {
        t.onconfirm?.apply(this, N);
      }), Z("click", ve, function(...N) {
        t.onclear?.apply(this, N);
      }), k(y, p);
    }, b = (y) => {
      var p = Gf(), w = u(p);
      L(() => S(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), k(y, p);
    };
    V(_, (y) => {
      t.screen.rule === !1 ? y(h) : r() ? y(g, 1) : y(b, -1);
    });
  }
  k(e, f), Qe();
}
nt(["change", "input", "click"]);
var Jf = /* @__PURE__ */ T('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Qf = /* @__PURE__ */ T('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Zf = /* @__PURE__ */ T('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), $f = /* @__PURE__ */ T('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function ev(e, t) {
  Je(t, !0);
  let r = se(t, "rules", 19, () => []), a = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var l = $f(), i = u(l), c = v(u(i)), o = u(c), d = v(i, 2);
  {
    var f = (b) => {
      var y = Jf();
      k(b, y);
    };
    V(d, (b) => {
      r().length === 0 && b(f);
    });
  }
  var _ = v(d, 2);
  Ue(_, 19, r, (b) => b.id, (b, y, p) => {
    var w = Qf();
    let M;
    var I = u(w), A = u(I), q = u(A), G = v(A, 2), re = u(G), le = v(G, 2), C = u(le), j = v(I, 2), D = u(j), F = u(D), z = v(D, 2), X = u(z), Q = v(z, 4), $ = v(Q, 2), ge = v($, 2);
    L(
      (ve, pe) => {
        M = Re(w, 1, "rule svelte-aof9c2", null, M, { exclude: n(y).decision === "exclude" }), S(q, n(p)), S(re, n(y).predicate), S(C, n(y).decision), S(F, `${ve ?? ""} paths`), S(X, pe), Q.disabled = s() || n(p) === 0, $.disabled = s() || n(p) === r().length - 1, ge.disabled = s();
      },
      [
        () => Be(n(y).paths),
        () => St(n(y).bytes)
      ]
    ), Z("click", Q, () => t.onmove(n(y), n(p) - 1)), Z("click", $, () => t.onmove(n(y), n(p) + 1)), Z("click", ge, () => t.ondelete(n(y))), k(b, w);
  });
  var h = v(_, 2);
  {
    var g = (b) => {
      var y = Zf(), p = v(u(y), 2), w = u(p), M = u(w), I = v(w, 2), A = u(I);
      L(
        (q, G) => {
          S(M, `${q ?? ""} paths`), S(A, G);
        },
        [
          () => Be(a().paths),
          () => St(a().bytes)
        ]
      ), k(b, y);
    };
    V(h, (b) => {
      a() && b(g);
    });
  }
  L(() => S(o, `${r().length ?? ""} rules · top-down, first match wins`)), k(e, l), Qe();
}
nt(["click"]);
function ms(e) {
  return e.k ?? e.s;
}
function Zr(e) {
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
function cl(e, t, r) {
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
  return `stack=${bo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function bo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function lv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return sv(e) + `
` + r;
}
const ul = 2500, ov = 1, iv = 2, dl = 4, cv = 3e7, uv = 1.2, dv = 110, fv = 2200, vv = Math.max(...Object.values(wa).map((e) => e.steps.length)), yn = /* @__PURE__ */ new WeakMap();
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
  let o = 0, d = r.look ?? "plain", f = 0, _ = null, h = null, g = null, b = !1, y = !1, p = 0, w = 0, M = 0, I = r.onState || (() => {
  }), A = !0, q = 0, G = !1;
  function re(O) {
    p <= 0 || (o = gf(a, o, p, O, (B, P, Y) => {
      s.push({ top: f, height: Y, from: B, to: P }), f += Y + nn;
    }, d), C());
  }
  function le() {
    if (h === null || b || p <= 0 || o >= h) return 0;
    const O = s.length ? o / s.length : Math.max(1, p / ga), B = s.length ? f / s.length : ga + nn, P = Math.round((h - o) / O * B);
    return Math.max(0, Math.min(P, cv - f));
  }
  function C() {
    e.style.height = f + le() + "px", t.style.top = Math.max(0, f - 1) + "px";
  }
  function j() {
    return window.scrollY - e.offsetTop;
  }
  function D() {
    const O = i.pop();
    if (O) return O;
    const B = document.createElement("div");
    B.className = "tile", B.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => B.classList.add("loaded")), Y.addEventListener("error", () => B.classList.add("missing")), P.appendChild(Y), B.appendChild(P), yn.set(B, { img: Y, photo: P, cards: [], tally: null, asked: !1 }), r.extend && r.extend(B), B;
  }
  function F(O, B) {
    const P = yn.get(B);
    P.img.removeAttribute("src");
    for (const Y of P.cards) Y.firstChild.removeAttribute("src");
    P.asked = !1, B.classList.remove("loaded", "missing", "error", "found"), P.photo.style.backgroundImage = "", B.remove(), l.delete(O), i.push(B);
  }
  function z(O) {
    const B = yn.get(O);
    for (let P = 0; P < vv; P++) {
      const Y = document.createElement("div");
      Y.className = "print";
      const x = document.createElement("img");
      x.decoding = "async", x.draggable = !1, x.fetchPriority = "low", x.addEventListener("load", () => Y.classList.add("in")), Y.appendChild(x), O.insertBefore(Y, O.firstChild), Y.style.setProperty("--deep", String(B.cards.length + 1)), B.cards.push(Y);
    }
    B.tally = document.createElement("span"), B.tally.className = "tally-chip", B.photo.appendChild(B.tally);
  }
  function X(O, B, P, Y) {
    const x = yn.get(O), R = d === "plain" ? [] : _f(B, wa[d].steps.length);
    O.classList.toggle("stacked", R.length > 0), R.length && !x.cards.length && z(O);
    const W = R.length ? bf(d, R.length, P, Y) : [];
    x.cards.forEach((ae, K) => {
      ae.classList.remove("in"), ae.hidden = K >= R.length, !ae.hidden && (ae.dataset.id = String(R[K].id), ae.dataset.src = "/t/" + R[K].s + ".webp", ae.style.setProperty("--rest", Q(W[K].rest)), ae.style.setProperty("--open", Q(W[K].open)));
    }), x.tally && (x.tally.textContent = R.length ? String(B.n) : "");
  }
  const Q = ({ y: O, s: B }) => `translateY(${O.toFixed(2)}px) scale(${B.toFixed(4)})`;
  let $ = 0;
  function ge() {
    if (clearTimeout($), $ = 0, d === "plain" || !A) return;
    const O = window.innerHeight, B = j() - O / 2, P = na(s, B, B + O * 2);
    if (P)
      for (let Y = s[P[0]].from; Y < s[P[1]].to; Y++) {
        const x = yn.get(l.get(Y));
        if (!(!x || x.asked)) {
          x.asked = !0;
          for (const R of x.cards) R.hidden || (R.firstChild.src = R.dataset.src);
        }
      }
  }
  let ve = 0, pe = 0;
  function ce() {
    const O = performance.now(), B = Math.abs(window.scrollY - ve) / Math.max(1, O - pe);
    ve = q = window.scrollY, pe = O, B < uv ? ge() : (clearTimeout($), $ = setTimeout(ge, dv));
  }
  function N(O, B, P, Y, x, R) {
    let W = l.get(O);
    const ae = a[O];
    if (!W) {
      W = D(), W.dataset.index = String(O);
      const K = yn.get(W).img;
      X(W, ae, Y, x), K.fetchPriority = R ? "high" : "low", K.src = "/t/" + ae.s + ".webp", c.push(O), r.fill && r.fill(W, ae), e.appendChild(W), l.set(O, W);
    }
    W.style.width = Y + "px", W.style.height = x + "px", W.style.transform = "translate(" + B + "px," + P + "px)";
  }
  function oe(O, B) {
    B.th && (B.url === void 0 && (B.url = r.thumbHash(B.th)), B.url && (yn.get(O).photo.style.backgroundImage = "url(" + B.url + ")"));
  }
  function ee() {
    M = 0;
    for (const O of c) {
      const B = l.get(O);
      B && !B.classList.contains("loaded") && oe(B, a[O]);
    }
    c.length = 0;
  }
  function ie(O, B) {
    for (const P of _o(O, a, p, d))
      N(P.index, P.x, O.top + P.dy, P.w, O.height - P.dy, B);
  }
  function he() {
    if (!A) return;
    const O = window.innerHeight, B = j(), P = na(s, B - O * ov, B + O * (1 + iv));
    if (!P) return;
    const Y = s[P[0]].from, x = s[P[1]].to;
    for (const [R, W] of Array.from(l))
      (R < Y || R >= x) && F(R, W);
    for (let R = P[0]; R <= P[1]; R++) {
      const W = s[R];
      ie(W, W.top < B + O && W.top + W.height > B);
    }
    c.length && !M && (M = requestAnimationFrame(ee)), ce();
  }
  function U() {
    return p <= 0 || !A ? !1 : f - (j() + window.innerHeight) < ul;
  }
  let de = Promise.resolve();
  function we() {
    return y || b || (y = !0, de = _e()), de;
  }
  function ne(O) {
    typeof O.stacks == "number" ? (h = O.stacks, g = typeof O.total == "number" ? O.total : null) : typeof O.total == "number" && (h = O.total);
  }
  async function _e() {
    const O = w;
    I({ loading: !0, count: a.length, exhausted: b, total: h, tiles: g });
    try {
      do {
        const B = await r.fetchPage(_);
        if (O !== w) return;
        for (const P of B.photos) a.push(P);
        _ = B.next, b = _ === null, ne(B), re(b), he(), I({ loading: !0, count: a.length, exhausted: b, total: h, tiles: g });
      } while (!b && U());
    } catch (B) {
      O === w && I({ error: String(B) });
    } finally {
      O === w && (y = !1, I({ loading: !1, count: a.length, exhausted: b, total: h, tiles: g }));
    }
  }
  let be = 0;
  function Me() {
    A && (q = window.scrollY, !be && (be = requestAnimationFrame(() => {
      be = 0, he(), ue && rt(), U() && we();
    })));
  }
  function Pe(O) {
    const B = na(s, j(), j() + window.innerHeight), P = [];
    if (B)
      for (const R of s.slice(B[0], B[1] + 1))
        for (let W = R.from; W < R.to; W++)
          P.push({ id: a[W].id, at: W, offset: R.top - j() });
    for (const [R, W] of Array.from(l)) F(R, W);
    s.length = 0, c.length = 0, o = 0, f = 0;
    let Y = P[0];
    if (O) {
      O();
      const R = new Map(a.flatMap((ae, K) => (ae.m ?? [ae]).map((fe) => [fe.id, K]))), W = P.filter((ae) => R.has(ae.id)).map((ae) => ({ ...ae, at: R.get(ae.id), by: Math.abs(R.get(ae.id) - ae.at) }));
      Y = W.reduce((ae, K) => K.by < ae.by ? K : ae, W[0]);
    }
    re(b);
    const x = Y && s.find((R) => R.to > Y.at);
    x && window.scrollY > 0 && window.scrollTo(0, x.top + e.offsetTop - Y.offset), he(), U() && we();
  }
  async function Fe() {
    const O = ++w;
    y = !0, I({ loading: !0 });
    const B = a.length, P = [];
    let Y = null;
    try {
      do {
        const x = await r.fetchPage(Y);
        if (O !== w) return;
        P.push(...x.photos), Y = x.next, ne(x);
      } while (Y !== null && P.length < B);
      y = !1, _ = Y, b = Y === null, Pe(() => {
        a.length = 0;
        for (const x of P) a.push(x);
      });
    } catch (x) {
      O === w && I({ error: String(x) });
    } finally {
      O === w && (y = !1, I({ loading: !1, count: a.length, exhausted: b, total: h, tiles: g }));
    }
  }
  function $e() {
    if (!A) return;
    const O = e.clientWidth;
    O === p || O <= 0 || (p = O, Pe());
  }
  let Oe = !1, ue = null, Ce = 0, Ne = null, We = !1;
  function Ve(O, B) {
    const P = e.getBoundingClientRect();
    return { x: O - P.left, y: B - P.top };
  }
  function ct(O) {
    Ne || (Ne = document.createElement("div"), Ne.className = "marquee", e.appendChild(Ne)), Ne.hidden = !1, Ne.style.width = O.right - O.left + "px", Ne.style.height = O.bottom - O.top + "px", Ne.style.transform = "translate(" + O.left + "px," + O.top + "px)";
  }
  function rt() {
    if (!ue) return;
    const { x: O, y: B } = Ve(ue.cx, ue.cy);
    if (!ue.live) {
      if (Math.abs(O - ue.ax) < dl && Math.abs(B - ue.ay) < dl) return;
      ue.live = !0, r.sweepStart(ue.index === null ? null : a[ue.index], ue.index);
    }
    const P = {
      left: Math.min(ue.ax, O),
      right: Math.max(ue.ax, O),
      top: Math.min(ue.ay, B),
      bottom: Math.max(ue.ay, B)
    };
    ct(P), r.sweepMove(ol(s, a, p, P, d).map((Y) => a[Y]));
  }
  function at(O) {
    if (We = !1, !Oe || O.button !== 0 || O.shiftKey) return;
    const { x: B, y: P } = Ve(O.clientX, O.clientY), x = ol(s, a, p, { left: B, top: P, right: B, bottom: P }, d);
    ue = {
      ax: B,
      ay: P,
      cx: O.clientX,
      cy: O.clientY,
      index: x.length ? x[0] : null,
      live: !1
    }, window.addEventListener("pointermove", dt), window.addEventListener("pointerup", Xe), window.addEventListener("pointercancel", Xe);
  }
  function dt(O) {
    ue && (ue.cx = O.clientX, ue.cy = O.clientY, !Ce && (Ce = requestAnimationFrame(() => {
      Ce = 0, rt();
    })));
  }
  function Xe(O) {
    if (!ue) return;
    window.removeEventListener("pointermove", dt), window.removeEventListener("pointerup", Xe), window.removeEventListener("pointercancel", Xe), cancelAnimationFrame(Ce), Ce = 0, ue.cx = O.clientX, ue.cy = O.clientY, rt();
    const B = ue.live;
    ue = null, Ne && (Ne.hidden = !0), B && (We = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", at);
  function st(O) {
    if (We) {
      We = !1;
      return;
    }
    const B = O.target.closest(".tile");
    if (!B || !e.contains(B)) return;
    const P = Number(B.dataset.index), Y = a[P];
    Y && r.activate && r.activate(Y, O, B, P);
  }
  e.addEventListener("click", st);
  function Ze(O) {
    const B = O.target.closest(".tile");
    if (!B || !r.menu) return;
    const P = Number(B.dataset.index);
    a[P] && r.menu(a[P], O, B, P);
  }
  e.addEventListener("contextmenu", Ze), window.addEventListener("scroll", Me, { passive: !0 });
  let xt = 0;
  const _t = new ResizeObserver(() => {
    clearTimeout(xt), xt = setTimeout($e, 100);
  });
  _t.observe(e);
  const Et = new IntersectionObserver(
    (O) => {
      A && O.some((B) => B.isIntersecting) && we();
    },
    { rootMargin: "0px 0px " + ul + "px 0px" }
  );
  return Et.observe(t), p = e.clientWidth, we(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      w++, y = !1;
      for (const [O, B] of Array.from(l)) F(O, B);
      a.length = 0, s.length = 0, c.length = 0, o = 0, f = 0, _ = null, h = null, g = null, b = !1, e.style.height = "0px", window.scrollTo(0, 0), we();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(O) {
      const B = typeof O == "number" ? O : null;
      B !== h && (h = B, C(), I({ total: h }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [O, B] of l) r.fill(B, a[O]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(O) {
      O !== d && (d = O, p = e.clientWidth, Pe());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(O) {
      O !== A && (A = O, clearTimeout($), O && (window.scrollTo(0, q), $e(), he(), G ? this.refresh() : U() && we()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return G = !A, G ? Promise.resolve() : (de = Fe(), de);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(O) {
      return { item: a[O], tile: l.get(O) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(O) {
      const B = (Y) => Y.id === O || Y.m?.some((x) => x.id === O);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (B(a[P])) return P;
        if (b) return -1;
        const Y = a.length;
        if (await we(), a.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(O) {
      const B = l.get(O);
      B && (B.classList.add("found"), setTimeout(() => B.classList.remove("found"), fv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(O) {
      for (; O >= o && !b; ) {
        const x = o;
        if (await we(), o === x) break;
      }
      const B = s.find((x) => x.to > O);
      if (!B) return null;
      const P = Math.max(0, (window.innerHeight - B.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + B.top - P)), he();
      const Y = l.get(O);
      return Y ? { item: a[O], tile: Y } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(O) {
      l.get(O)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(O) {
      Oe = O;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(O, B) {
      return a.slice(Math.min(O, B), Math.max(O, B) + 1);
    },
    destroy() {
      w++, e.removeEventListener("click", st), e.removeEventListener("contextmenu", Ze), clearTimeout($), e.removeEventListener("pointerdown", at), window.removeEventListener("pointermove", dt), window.removeEventListener("pointerup", Xe), window.removeEventListener("pointercancel", Xe), window.removeEventListener("scroll", Me), _t.disconnect(), Et.disconnect(), clearTimeout(xt), cancelAnimationFrame(M), cancelAnimationFrame(Ce), Ne?.remove();
    }
  };
}
var _v = /* @__PURE__ */ T('<main><div class="sentinel"></div></main>');
function fl(e, t) {
  Je(t, !0);
  let r = se(t, "key", 3, ""), a = se(t, "total", 3, null), s = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "active", 3, !0), c = se(t, "excludedDirs", 19, () => []), o = se(t, "selecting", 3, !1), d = se(t, "selectedKeys", 19, () => []), f = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), h = se(t, "onOverride", 3, async () => null), g = se(t, "onExcludeFolder", 3, () => {
  }), b = se(t, "onState", 3, () => {
  }), y = se(t, "onSweepStart", 3, () => {
  }), p = se(t, "onSweepMove", 3, () => {
  }), w = se(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), A = null, q = "";
  const G = /* @__PURE__ */ H(() => new Set(d())), re = { null: "exclude", exclude: "include", include: "clear" };
  function le(U) {
    const de = U.toLowerCase().startsWith(kr.toLowerCase()) ? U.slice(kr.length + 1) : U;
    return de.length > 64 ? "…" + de.slice(-64) : de;
  }
  function C(U) {
    const de = document.createElement("div");
    de.className = "tile-path", U.appendChild(de);
    const we = document.createElement("button");
    we.className = "chip", we.type = "button", U.appendChild(we);
    const ne = document.createElement("button");
    ne.className = "dirchip", ne.type = "button", ne.textContent = "dir", U.appendChild(ne);
  }
  function j(U, de) {
    const we = U.querySelector(".tile-path");
    we && (we.textContent = de.p ? le(de.p) : "");
    const ne = U.querySelector(".dirchip");
    if (ne) {
      const be = vo(de.p ?? ""), Me = be !== "" && _s(c(), be);
      ne.hidden = be === "", ne.disabled = Me, ne.dataset.state = Me ? "exclude" : "none", ne.title = Me ? `already excluded: ${be}` : `exclude everything under ${be}, subfolders included — one exclude rule at the end of the order`;
    }
    const _e = U.querySelector(".chip");
    _e && (_e.dataset.state = de.o || "none", _e.textContent = de.o === "exclude" ? "drop" : de.o === "include" ? "keep" : "·", _e.title = de.o === "exclude" ? "overridden: excluded — click to keep" : de.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function D(U) {
    const de = document.createElement("span");
    de.className = "tick", U.appendChild(de);
  }
  function F(U, de) {
    U.dataset.selected = n(G).has(ms(de)) ? "on" : "off";
  }
  Zt(() => (A = gv(n(M), n(I), {
    fetchPage: (U) => t.fetchPage(U),
    thumbHash: io,
    extend: s() ? C : D,
    fill: s() ? j : F,
    look: Ct(() => l()),
    menu: _() ? (U, de, we, ne) => {
      de.preventDefault(), _()(U, we, ne, de.clientX, de.clientY);
    } : null,
    onState: (U) => b()(U),
    sweepStart: (U, de) => y()(U, de),
    sweepMove: (U) => p()(U),
    sweepEnd: () => w()(),
    activate: async (U, de, we, ne) => {
      if (de.target.closest(".dirchip")) {
        g()(U);
        return;
      }
      if (!de.target.closest(".chip")) {
        f()(U, we, ne, de.shiftKey);
        return;
      }
      const _e = re[U.o ?? "null"];
      U.o = await h()(U, _e), j(we, U);
    }
  }), q = r(), A.setSweeping(o()), A.setActive(i()), () => A?.destroy())), wt(() => {
    A?.setSweeping(o());
  }), wt(() => {
    const U = r(), de = a(), we = i(), ne = l();
    A && (A.setActive(we), we && (A.setLook(ne), U !== q && (q = U, A.reset()), de !== null && A.setTotal(de)));
  });
  function z(U) {
    return A?.walkTo(U);
  }
  function X() {
    return A?.refresh();
  }
  function Q(U) {
    return A?.at(U);
  }
  function $(U) {
    A?.focus(U);
  }
  async function ge(U) {
    return await A?.indexOf(U) ?? -1;
  }
  function ve(U) {
    A?.flash(U);
  }
  function pe(U, de) {
    return A?.itemsBetween(U, de) ?? [];
  }
  let ce = "";
  wt(() => {
    const U = c().join(`
`);
    !A || U === ce || (ce = U, A.refill());
  });
  let N = null;
  wt(() => {
    const U = d();
    !A || U === N || (N = U, A.refill());
  });
  var oe = {
    walkTo: z,
    refresh: X,
    tileAt: Q,
    focusTile: $,
    indexOf: ge,
    flash: ve,
    itemsBetween: pe
  }, ee = _v();
  let ie;
  var he = u(ee);
  return Rn(he, (U) => m(I, U), () => n(I)), Rn(ee, (U) => m(M, U), () => n(M)), L(() => {
    ie = Re(ee, 1, "canvas", null, ie, { selecting: o(), framed: l() === "framed" }), Ee(ee, "hidden", !i());
  }), k(e, ee), Qe(oe);
}
var bv = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), mv = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), wv = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), yv = /* @__PURE__ */ T('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), kv = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), xv = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Sv = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Ev(e, t) {
  Je(t, !0);
  let r = se(t, "rows", 19, () => []), a = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), l = se(t, "picked", 3, null), i = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ H(() => t.screen.rule !== !1);
  function o(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ H(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : ho(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var h = Tn(), g = De(h);
  {
    var b = (y) => {
      var p = Sv(), w = u(p), M = u(w), I = u(M);
      {
        var A = (j) => {
          var D = bv();
          k(j, D);
        };
        V(I, (j) => {
          n(c) && j(A);
        });
      }
      var q = v(I), G = u(q), re = v(q, 3);
      {
        var le = (j) => {
          var D = mv(), F = u(D);
          L(() => S(F, t.screen.heading[1])), k(j, D);
        };
        V(re, (j) => {
          t.screen.heading[1] && j(le);
        });
      }
      var C = v(w);
      Ue(C, 23, r, (j) => j.key, (j, D, F) => {
        const z = /* @__PURE__ */ H(() => n(d).get(n(D).key));
        var X = xv();
        let Q;
        var $ = u(X);
        {
          var ge = (be) => {
            const Me = /* @__PURE__ */ H(() => i().has(n(D).key));
            var Pe = wv(), Fe = u(Pe);
            let $e;
            var Oe = u(Fe);
            L(
              (ue) => {
                $e = Re(Fe, 1, "tick svelte-1v3p82v", null, $e, { on: n(Me) }), Ee(Fe, "aria-checked", n(Me)), Ee(Fe, "aria-label", `select ${ue ?? ""}`), S(Oe, n(Me) ? "✓" : "");
              },
              [() => o(n(D))]
            ), Z("click", Fe, (ue) => {
              ue.stopPropagation(), t.oncheck(n(D), n(F), ue.shiftKey);
            }), k(be, Pe);
          };
          V($, (be) => {
            n(c) && be(ge);
          });
        }
        var ve = v($), pe = u(ve);
        let ce;
        var N = u(pe), oe = v(pe), ee = v(oe);
        {
          var ie = (be) => {
            var Me = yv();
            k(be, Me);
          };
          V(ee, (be) => {
            n(D).scope === "whole inventory" && be(ie);
          });
        }
        var he = v(ve), U = u(he), de = v(he), we = u(de), ne = v(de);
        {
          var _e = (be) => {
            var Me = kv(), Pe = u(Me);
            L(() => S(Pe, n(D).detail ?? "")), k(be, Me);
          };
          V(ne, (be) => {
            t.screen.heading[1] && be(_e);
          });
        }
        L(
          (be, Me, Pe) => {
            Q = Re(X, 1, "svelte-1v3p82v", null, Q, {
              picked: l() === n(D).key,
              clickable: t.screen.sheet !== !1
            }), ce = Re(pe, 1, "mark svelte-1v3p82v", null, ce, {
              exclude: n(z) === "exclude",
              include: n(z) === "include"
            }), Ee(pe, "title", _[n(z)] ?? ""), S(N, f[n(z)] ?? ""), S(oe, `${be ?? ""} `), S(U, Me), S(we, Pe);
          },
          [
            () => o(n(D)),
            () => Be(n(D).paths),
            () => St(n(D).bytes)
          ]
        ), Z("click", X, () => t.onpick(n(D))), k(j, X);
      }), L(() => S(G, t.screen.heading[0] ?? "")), k(y, p);
    };
    V(g, (y) => {
      r().length && y(b);
    });
  }
  k(e, h), Qe();
}
nt(["click"]);
var Tv = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"> </button>'), Mv = /* @__PURE__ */ T('<span class="twisty leaf svelte-pucy57">·</span>'), Av = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), Pv = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), Rv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Ov = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Cv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), jv = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Nv = /* @__PURE__ */ T('<div class="tree svelte-pucy57"></div>');
function Lv(e, t) {
  Je(t, !0);
  let r = se(t, "version", 3, 0), a = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), l = se(t, "busy", 3, !1), i = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  async function f(p) {
    m(o, new Set(n(o)).add(p), !0);
    const w = await t.onload(p), M = new Map(n(i)), I = new Set(n(d));
    w ? (M.set(p, w), I.delete(p)) : I.add(p), m(i, M, !0), m(d, I, !0), m(o, new Set([...n(o)].filter((A) => A !== p)), !0);
  }
  function _(p) {
    if (n(c).has(p)) {
      m(c, new Set([...n(c)].filter((w) => w !== p)), !0);
      return;
    }
    m(c, new Set(n(c)).add(p), !0), n(i).has(p) || f(p);
  }
  let h = -1;
  wt(() => {
    const p = r();
    if (p !== h) {
      h = p, n(c).has(t.root) || m(c, new Set(n(c)).add(t.root), !0);
      for (const w of n(c)) f(w);
    }
  });
  const g = /* @__PURE__ */ H(() => {
    const p = [], w = (q, G, re, le, C, j) => {
      const D = n(i).get(q), F = n(c).has(q);
      if (p.push({
        key: q,
        name: G,
        depth: re,
        paths: le,
        bytes: C,
        deeper: j,
        expanded: F,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(o).has(q),
        failed: n(d).has(q),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _s(a(), q)
      }), !(!F || !D))
        for (const z of D.children)
          w(z.path, z.name, re + 1, z.paths, z.bytes, z.deeper);
    }, M = n(i).get(t.root), I = M ? M.children.reduce((q, G) => q + G.paths, 0) + M.here.paths : 0, A = M ? M.children.reduce((q, G) => q + G.bytes, 0) + M.here.bytes : 0;
    return w(t.root, t.root, 0, I, A, !0), p;
  }), b = 8;
  var y = Nv();
  Ue(y, 21, () => n(g), (p) => p.key, (p, w) => {
    var M = jv(), I = De(M);
    let A;
    var q = u(I);
    let G;
    var re = v(q, 2);
    {
      var le = (ee) => {
        var ie = Tv(), he = u(ie);
        L(() => {
          Ee(ie, "aria-expanded", n(w).expanded), Ee(ie, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), Ee(ie, "title", n(w).expanded ? "collapse" : "expand"), S(he, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), Z("click", ie, () => _(n(w).key)), k(ee, ie);
      }, C = (ee) => {
        var ie = Mv();
        k(ee, ie);
      };
      V(re, (ee) => {
        n(w).deeper ? ee(le) : ee(C, -1);
      });
    }
    var j = v(re, 2);
    {
      var D = (ee) => {
        var ie = Av(), he = u(ie);
        L(() => S(he, n(w).key)), k(ee, ie);
      }, F = (ee) => {
        var ie = Pv(), he = u(ie);
        L(() => {
          Ee(ie, "title", `Show every kept file under ${n(w).key ?? ""}`), S(he, n(w).name);
        }), Z("click", ie, () => t.onpick(n(w))), k(ee, ie);
      };
      V(j, (ee) => {
        n(w).depth === 0 ? ee(D) : ee(F, -1);
      });
    }
    var z = v(j, 2), X = u(z), Q = v(z, 2), $ = u(Q), ge = v(Q, 2), ve = v(I, 2);
    {
      var pe = (ee) => {
        var ie = Rv();
        let he;
        L((U) => he = vt(ie, "", he, U), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
          })
        ]), k(ee, ie);
      }, ce = (ee) => {
        var ie = Ov();
        let he;
        var U = u(ie);
        L(
          (de, we, ne) => {
            he = vt(ie, "", he, de), S(U, `${we ?? ""} directly here · ${ne ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
            }),
            () => Be(n(w).here.paths),
            () => St(n(w).here.bytes)
          ]
        ), k(ee, ie);
      };
      V(ve, (ee) => {
        n(w).expanded && n(w).failed ? ee(pe) : n(w).expanded && n(w).here && n(w).here.paths > 0 && ee(ce, 1);
      });
    }
    var N = v(ve, 2);
    {
      var oe = (ee) => {
        var ie = Cv();
        let he;
        L((U) => he = vt(ie, "", he, U), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
          })
        ]), k(ee, ie);
      };
      V(N, (ee) => {
        n(w).truncated && ee(oe);
      });
    }
    L(
      (ee, ie, he) => {
        A = Re(I, 1, "row svelte-pucy57", null, A, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), G = vt(q, "", G, ee), S(X, ie), S($, he), ge.disabled = l() || n(w).excluded || n(w).depth === 0, Ee(ge, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, b) * 11}px` }),
        () => Be(n(w).paths),
        () => St(n(w).bytes)
      ]
    ), Z("click", ge, () => t.onexclude(n(w))), k(p, M);
  }), k(e, y), Qe();
}
nt(["click"]);
var Iv = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), zv = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Fv = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Dv = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), qv = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Bv = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), Hv = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Wv = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Yv(e, t) {
  Je(t, !0);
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
        ["headerSide", "Sides", 0, (F) => Math.floor(F / 2), 1],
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
  let c = /* @__PURE__ */ J(Ge(Xc())), o = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), f = /* @__PURE__ */ J(Ge(ps())), _ = /* @__PURE__ */ J(Ge(window.innerWidth));
  const h = (F) => n(f) === "light" ? F.light : F.dark, g = (F) => F in Kn ? Kn : Sn, b = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, y = /* @__PURE__ */ H(() => JSON.stringify(n(c), null, 2));
  Zt(() => {
    const F = localStorage.getItem(r);
    if (F)
      try {
        m(c, Oa(JSON.parse(F)), !0);
        return;
      } catch {
      }
    hs();
  });
  function p(F) {
    m(c, Oa({ ...n(c), ...F }), !0), localStorage.setItem(r, JSON.stringify(n(c))), m(d, !1);
  }
  function w(F) {
    m(c, Oa(F), !0), localStorage.setItem(r, JSON.stringify(n(c))), m(d, !1);
  }
  function M(F) {
    p({ [F]: g(F)[F] });
  }
  function I() {
    m(f, gs(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(y)), m(d, !0);
  }
  var q = Wv();
  let G;
  var re = u(q), le = v(u(re), 4), C = u(le), j = v(re, 2);
  {
    var D = (F) => {
      var z = Hv();
      {
        const Fe = (Oe, ue = fn, Ce = fn, Ne = fn) => {
          var We = Iv();
          let Ve;
          L(() => {
            Ve = Re(We, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !Ce() }), Ee(We, "aria-label", `Reset ${ue() ?? ""}`);
          }), Z("click", We, function(...ct) {
            Ne()?.apply(this, ct);
          }), k(Oe, We);
        };
        var X = v(u(z), 2);
        Ue(X, 17, () => a, kn, (Oe, ue) => {
          var Ce = Fv(), Ne = u(Ce), We = u(Ne), Ve = v(Ne, 2), ct = u(Ve), rt = v(Ve, 2);
          Ue(rt, 17, () => n(ue).rows, kn, (at, dt) => {
            var Xe = /* @__PURE__ */ H(() => gr(n(dt), 5));
            let st = () => n(Xe)[0], Ze = () => n(Xe)[1], xt = () => n(Xe)[2], _t = () => n(Xe)[3], Et = () => n(Xe)[4];
            const O = /* @__PURE__ */ H(() => n(c)[st()] !== g(st())[st()]), B = /* @__PURE__ */ H(() => typeof _t() == "function" ? _t()(n(_)) : _t());
            var P = zv();
            let Y;
            var x = u(P), R = u(x), W = v(x, 2), ae = v(W, 2), K = v(ae, 2);
            Fe(K, Ze, () => n(O), () => () => M(st())), L(() => {
              Y = Re(P, 1, "row svelte-1hh0fwb", null, Y, { moved: n(O) }), S(R, Ze()), Ee(W, "min", xt()), Ee(W, "max", n(B)), Ee(W, "step", Et()), Ee(W, "aria-label", Ze()), ur(W, n(c)[st()]), Ee(ae, "min", xt()), Ee(ae, "max", n(B)), Ee(ae, "step", Et()), Ee(ae, "aria-label", `${Ze() ?? ""} value`), ur(ae, n(c)[st()]);
            }), Z("input", W, (fe) => p({ [st()]: Number(fe.currentTarget.value) })), Z("input", ae, (fe) => p({ [st()]: Number(fe.currentTarget.value) })), k(at, P);
          }), L(() => {
            S(We, n(ue).title), S(ct, n(ue).note);
          }), k(Oe, Ce);
        });
        var Q = v(X, 2), $ = u(Q), ge = v(Q, 2), ve = u(ge), pe = v(ge, 2);
        Ue(pe, 17, () => Vc, kn, (Oe, ue) => {
          const Ce = /* @__PURE__ */ H(() => h(n(ue))), Ne = /* @__PURE__ */ H(() => n(c)[n(Ce)]), We = /* @__PURE__ */ H(() => n(ue).base[n(Ce)]);
          var Ve = qv(), ct = u(Ve), rt = u(ct), at = v(rt), dt = u(at), Xe = v(ct, 2), st = u(Xe), Ze = v(Xe, 2);
          Ue(Ze, 17, () => l, kn, (O, B) => {
            var P = /* @__PURE__ */ H(() => gr(n(B), 3));
            let Y = () => n(P)[0], x = () => n(P)[1], R = () => n(P)[2];
            const W = /* @__PURE__ */ H(() => n(Ne)[Y()] !== n(We)[Y()]);
            var ae = Dv();
            let K;
            var fe = u(ae), me = u(fe), xe = v(fe, 2), ye = v(xe, 2), Ae = v(ye, 2);
            Fe(Ae, x, () => n(W), () => () => p({
              [n(Ce)]: { ...n(Ne), [Y()]: n(We)[Y()] }
            })), L(() => {
              K = Re(ae, 1, "row svelte-1hh0fwb", null, K, { moved: n(W) }), S(me, x()), Ee(xe, "max", R()), Ee(xe, "step", R() === 1 ? 0.01 : 1), Ee(xe, "aria-label", `${n(f) ?? ""} ${s[n(ue).dark].title ?? ""} ${x() ?? ""}`), ur(xe, n(Ne)[Y()]), Ee(ye, "max", R()), Ee(ye, "step", R() === 1 ? 0.01 : 1), Ee(ye, "aria-label", `${n(f) ?? ""} ${s[n(ue).dark].title ?? ""} ${x() ?? ""} value`), ur(ye, n(Ne)[Y()]);
            }), Z("input", xe, (je) => p({
              [n(Ce)]: {
                ...n(Ne),
                [Y()]: Number(je.currentTarget.value)
              }
            })), Z("input", ye, (je) => p({
              [n(Ce)]: {
                ...n(Ne),
                [Y()]: Number(je.currentTarget.value)
              }
            })), k(O, ae);
          });
          var xt = v(Ze, 2);
          let _t;
          var Et = u(xt);
          L(
            (O, B) => {
              S(rt, `${s[n(ue).dark].title ?? ""} `), S(dt, n(f)), S(st, s[n(ue).dark].note), _t = vt(xt, "", _t, O), S(Et, B);
            },
            [
              () => ({ background: b(n(Ne)) }),
              () => b(n(Ne))
            ]
          ), k(Oe, Ve);
        });
        var ce = v(pe, 2), N = v(u(ce), 4);
        let $e;
        var oe = u(N), ee = u(oe), ie = v(oe, 2);
        Fe(ie, () => "Blur at the edge", () => n(c).blurEdge !== Kn.blurEdge, () => () => M("blurEdge"));
        var he = v(ce, 2), U = v(u(he), 4);
        Ue(U, 21, () => i, kn, (Oe, ue) => {
          var Ce = /* @__PURE__ */ H(() => gr(n(ue), 2));
          let Ne = () => n(Ce)[0], We = () => n(Ce)[1];
          var Ve = Bv(), ct = u(Ve), rt = u(ct), at = v(ct);
          L(() => {
            S(rt, Ne()), S(at, ` — ${We() ?? ""}`);
          }), k(Oe, Ve);
        });
        var de = v(he, 2), we = v(u(de), 4), ne = u(we), _e = v(ne, 2), be = v(_e, 2), Me = u(be), Pe = v(we, 2);
        L(() => {
          S($, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), S(ve, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), $e = Re(N, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: n(c).blurEdge !== Kn.blurEdge }), Oc(ee, n(c).blurEdge), S(Me, n(d) ? "Copied" : "Copy"), ur(Pe, n(y));
        }), Z("click", ge, I), Z("change", ee, (Oe) => p({ blurEdge: Oe.currentTarget.checked })), Z("click", ne, () => w(Sn)), Z("click", _e, () => w(Kn)), Z("click", be, A);
      }
      k(F, z);
    };
    V(j, (F) => {
      n(o) && F(D);
    });
  }
  L(() => {
    G = Re(q, 1, "tuner svelte-1hh0fwb", null, G, { folded: !n(o) }), Ee(le, "title", n(o) ? "Fold away" : "Open"), S(C, n(o) ? "–" : "+");
  }), $l("innerWidth", (F) => m(_, F, !0)), Z("click", le, () => m(o, !n(o))), k(e, q), Qe();
}
nt(["click", "input", "change"]);
function za(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Kv = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), Uv = /* @__PURE__ */ T('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Gv = /* @__PURE__ */ T('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Vv = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">loading…</div>'), Xv = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Jv = /* @__PURE__ */ T('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Qv = /* @__PURE__ */ T('<p class="blurb"> </p>'), Zv = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), $v = /* @__PURE__ */ T('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), eh = /* @__PURE__ */ T('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), th = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), nh = /* @__PURE__ */ T("<div> </div>"), rh = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function ah(e, t) {
  Je(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ J(Ge([])), c = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), M = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), I = /* @__PURE__ */ J(null), A = /* @__PURE__ */ J(0), q = /* @__PURE__ */ J(null), G = /* @__PURE__ */ J(Ge({})), re = /* @__PURE__ */ J("newest"), le = /* @__PURE__ */ J(Ge(zd())), C = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const X = /* @__PURE__ */ H(() => n(D) ? n(F) : n(j)), Q = /* @__PURE__ */ H(() => n(D) ? n(z) : n(M));
  let $ = /* @__PURE__ */ J(null), ge = /* @__PURE__ */ J(!1), ve = /* @__PURE__ */ J(Ge([])), pe = /* @__PURE__ */ J(null), ce = null;
  const N = /* @__PURE__ */ H(() => nl[n(s)]), oe = /* @__PURE__ */ H(() => n(N).table !== !1), ee = /* @__PURE__ */ H(() => n(oe) || n(N).tree === !0), ie = /* @__PURE__ */ H(() => n(N).sheet !== !1 && (n(o) !== null || !n(ee))), he = /* @__PURE__ */ H(() => ({
    sort: n(re),
    ...sl(n(le)),
    ...Object.fromEntries(Object.entries(n(G)).filter(([, E]) => E.length > 0))
  })), U = /* @__PURE__ */ H(() => n(G).kind?.length ? { kind: n(G).kind } : {}), de = /* @__PURE__ */ H(() => ({
    sort: "oldest",
    day: n(D)?.day,
    ...sl(n(le)),
    ...n(U)
  })), we = /* @__PURE__ */ H(() => n(le).on ? n(le).look : "plain"), ne = /* @__PURE__ */ H(() => n(ve).map((E) => E.key)), _e = /* @__PURE__ */ H(() => av(n(ve))), be = /* @__PURE__ */ H(() => bo(n(le)));
  wt(() => {
    n(be), Ct(() => {
      m(ve, [], !0);
    });
  }), wt(() => {
    n(he), Ct(() => {
      m(pe, null);
    });
  });
  const Me = /* @__PURE__ */ H(() => n(a) === "grid" ? `grid:${JSON.stringify(n(he))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), Pe = /* @__PURE__ */ H(() => n(N).rule === !1 || n(d).size === 0 ? [] : n(i).filter((E) => n(d).has(E.key)).map((E) => n(N).toRule(E, n(l))).filter((E) => E && ho(n(_)?.rules ?? [], E) !== "exclude")), Fe = /* @__PURE__ */ H(() => (n(_)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), $e = zc();
  function Oe(E) {
    m(I, String(E), !0);
  }
  async function ue(E) {
    try {
      return m(I, null), await E();
    } catch (te) {
      return Oe(te), null;
    }
  }
  const Ce = Fc(
    () => {
      m(y, !0), ue(async () => {
        const E = n(o)?.at === "end" || n(o)?.at === void 0 ? void 0 : 0, { stale: te, value: Se } = await $e(() => tt.counts(n(o), E));
        te || m(_, Se, !0);
      }).finally(() => {
        m(y, !1);
      });
    },
    220
  );
  async function Ne() {
    m(h, "loading");
    const E = await ue(() => tt.files());
    m(h, E, !0), m(b, !1), m(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function We(E = !1) {
    if (n(a) !== "triage" || !n(oe)) {
      m(i, [], !0);
      return;
    }
    m(w, !0);
    const te = n(N).name === "source_folder" && n(l) ? { root: n(l) } : {};
    E && (te.live = "1");
    const Se = await ue(() => tt.screen(n(N).name, te));
    m(i, Se?.rows ?? [], !0), m(w, !1);
  }
  let Ve = !1;
  wt(() => {
    n(s), n(a), Ct(() => {
      m(c, null), m(o, null), m(l, null), dt(), n(a) === "triage" && (We(), Ce.now(), Ve || (Ve = !0, Ne()));
    });
  }), wt(() => {
    n(l), Ct(() => {
      n(a) === "triage" && (dt(), We());
    });
  }), Zt(() => {
    ue(async () => {
      m(q, await tt.facets(), !0);
    });
  }), wt(() => {
    if (!n(q)) return;
    const E = n(q).stacking?.levels ?? [];
    Ct(() => {
      const te = Fd(n(le), E);
      te !== n(le) && m(le, al(te), !0);
    });
  });
  function ct(E, te) {
    m(G, { ...n(G), [E]: te }, !0);
  }
  function rt(E) {
    if (n(N).sheet !== !1) {
      if (n(N).drill && !n(l)) {
        m(c, E.key, !0), m(
          o,
          {
            ...n(N).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(l, E.key, !0);
        return;
      }
      m(c, E.key, !0), m(
        o,
        {
          ...n(N).toRule(E, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ce();
    }
  }
  function at(E, te, Se) {
    const lt = new Set(n(d)), ut = !lt.has(E.key), Dt = Se && n(f) !== null ? n(i).findIndex((Rt) => Rt.key === n(f)) : -1, [en, Wt] = Dt < 0 ? [te, te] : Dt < te ? [Dt, te] : [te, Dt];
    for (let Rt = en; Rt <= Wt; Rt++)
      ut ? lt.add(n(i)[Rt].key) : lt.delete(n(i)[Rt].key);
    m(d, lt, !0), m(f, E.key, !0);
  }
  function dt() {
    m(d, /* @__PURE__ */ new Set(), !0), m(f, null);
  }
  function Xe(E) {
    m(o, E, !0), m(
      c,
      null
      // it no longer corresponds to a row
    ), Ce();
  }
  function st(E = !1) {
    m(o, null), m(c, null), E && m(l, null), Ce.now();
  }
  async function Ze() {
    m(
      b,
      !0
      // the distinct-content number now says so on its face
    ), Gi(A), await We(), Ce.now();
  }
  async function xt() {
    if (!n(o)) return;
    m(p, !0);
    const E = n(o).at === "end" ? void 0 : 0, te = await ue(() => tt.addRule(
      {
        column: n(o).column,
        op: n(o).op,
        value: n(o).value,
        decision: n(o).decision ?? "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      },
      E
    ));
    m(p, !1), te && (m(o, null), m(c, null), await Ze());
  }
  async function _t() {
    const E = n(Pe);
    if (!E.length) {
      dt();
      return;
    }
    m(p, !0);
    for (const te of E)
      if (!await ue(() => tt.addRule({
        column: te.column,
        op: te.op,
        value: te.value,
        decision: "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      }))) break;
    m(p, !1), dt(), m(o, null), m(c, null), await Ze();
  }
  async function Et(E) {
    if (!E || _s(n(Fe), E)) return;
    m(p, !0);
    const te = await ue(() => tt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(N).id} ${n(N).title}`
    }));
    m(p, !1), te && await Ze();
  }
  const O = (E) => Et(vo(E.p ?? "")), B = (E) => Et(E.key);
  async function P(E) {
    m(p, !0), await ue(() => tt.deleteRule(E.id)), m(p, !1), await Ze();
  }
  async function Y(E, te) {
    m(p, !0), await ue(() => tt.moveRule(E.id, te)), m(p, !1), await Ze();
  }
  async function x() {
    await ue(async () => {
      m(q, await tt.facets(), !0);
    });
  }
  async function R(E, te) {
    const Se = await ue(() => tt.override(E.s, te));
    return Se ? (m(b, !0), Ce(), Se.decision) : E.o ?? null;
  }
  async function W(E) {
    if (n(a) !== "grid") return tt.page(n(o), E);
    const te = n(Me), Se = await tt.photos({ limit: 500, ...n(he), ...E || {} });
    return n(ve).length && te === n(Me) && m(ve, tv(n(ve), Se.photos.map(Zr)), !0), Se;
  }
  const ae = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function K(E, te, Se, lt = !1) {
    if (n(a) === "grid") {
      if (n(ge) && !n(D)) {
        if (lt && n(pe) !== null) {
          const ut = n(j)?.itemsBetween(n(pe), Se) ?? [];
          m(ve, cl(n(ve), ut.map(Zr), !me(E)), !0);
        } else
          m(ve, rv(n(ve), Zr(E)), !0);
        m(pe, Se, !0);
        return;
      }
      fe(E, te, Se);
      return;
    }
    ue(() => tt.revealOrigin(E.id));
  }
  function fe(E, te, Se) {
    m(
      C,
      {
        name: E.k ?? null,
        frames: ae(E),
        cover: E.id,
        origin: te && hv(te),
        prints: te ? pv(te) : /* @__PURE__ */ new Map(),
        at: Se,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const me = (E) => n(ve).some((te) => te.key === ms(E));
  function xe(E, te) {
    ce = {
      from: n(ve),
      adding: E === null || !me(E)
    }, te !== null && m(pe, te, !0);
  }
  function ye(E) {
    m(ve, cl(ce.from, E.map(Zr), ce.adding), !0);
  }
  function Ae() {
    ce = null;
  }
  function je() {
    m(ve, [], !0), m(pe, null);
  }
  const Ie = /* @__PURE__ */ H(() => n(C) !== null && za(n(C).at, -1, n(Q).count, n(Q).exhausted) !== null), ke = /* @__PURE__ */ H(() => n(C) !== null && za(n(C).at, 1, n(Q).count, n(Q).exhausted) !== null), Te = 120;
  let Le = !1, ft = 0;
  async function Lt(E, te = !1) {
    const Se = performance.now();
    if (!n(C) || Le || te && Se - ft < Te) return;
    const lt = za(n(C).at, E, n(Q).count, n(Q).exhausted);
    if (lt !== null) {
      ft = Se, Le = !0;
      try {
        const ut = await n(X)?.walkTo(lt);
        if (!ut || !n(C)) return;
        fe(ut.item, ut.tile, lt);
      } finally {
        Le = !1;
      }
    }
  }
  async function bt() {
    const E = n(C)?.at ?? null;
    m(C, null), await ua(), E !== null && n(X)?.focusTile(E);
  }
  function Ye(E) {
    ue(() => tt.revealPhoto(E.id));
  }
  let Ke = /* @__PURE__ */ J(!1);
  async function Pt(E) {
    if (n(Ke)) return !1;
    m(Ke, !0);
    try {
      return await ue(async () => (await tt.fixStack(E), !0)) ? (n(
        D
        // hidden, so it waits until it is shown
      ) && n(j)?.refresh(), await n(X)?.refresh(), !0) : !1;
    } finally {
      m(Ke, !1);
    }
  }
  async function cn(E, te) {
    const { frames: Se, cover: lt, taken: ut } = n(C), Dt = E === "cover" ? uf(Se, te) : E === "remove" ? df(te) : ff(Se, ut);
    if (!await Pt(Dt) || !n(C)) return;
    const en = E === "remove" ? Se.filter((mt) => mt.id !== te.id) : Se, Wt = E === "cover" ? te : en.find((mt) => mt.id === lt) ?? en[0], Rt = await n(X)?.indexOf(Wt.id) ?? -1;
    if (!n(C)) return;
    if (Rt < 0) {
      m(C, null);
      return;
    }
    const { item: nr, tile: rr } = n(X).tileAt(Rt);
    fe(nr, rr, Rt), n(C).still = !0, n(C).taken = E === "remove" ? [...ut, te.s] : E === "reset" ? [] : ut;
  }
  async function Er() {
    const [E] = n(ve)[0].ids;
    if (!await Pt(cf(n(ve)))) return;
    je();
    const te = await n(j)?.indexOf(E) ?? -1;
    te >= 0 && n(j).flash(te);
  }
  function un(E, te, Se, lt, ut) {
    m($, { item: E, tile: te, at: Se, x: lt, y: ut }, !0);
  }
  function Bn({ item: E, tile: te, at: Se }) {
    return [
      { label: "Open", run: () => fe(E, te, Se) },
      ...n(D) ? [] : [{ label: "Same day", run: () => ws(E.id, Se) }],
      { label: "Show in folder", run: () => Ye(E) }
    ];
  }
  const $t = (E) => tt.day({ photo: E, ...n(U) }).catch(() => null), Ht = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Tr(E) {
    const te = await ue(() => tt.day({ ...E, ...n(U) }));
    return te && !te.day && Oe("That photo has no date, so it is not in any day."), te?.day ? te : null;
  }
  let Gr = null;
  async function ws(E, te) {
    const Se = await Tr({ photo: E });
    !Se || n(D) || (m(C, null), Gr = te, history.pushState({ photo: E, entered: !0 }, "", Ht(Se.day)), m(D, { ...Se, photo: E }, !0));
  }
  async function mo(E) {
    const te = await Tr({ day: E });
    !te || !n(D) || (history.replaceState({ ...history.state, photo: null }, "", Ht(te.day)), m(D, { ...te, photo: null }, !0));
  }
  function wo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ht(null)), ys();
  }
  async function ys() {
    m(C, null), m($, null), n(D) && (m(D, null), await ua(), Gr !== null && n(j)?.flash(Gr), Gr = null);
  }
  async function ks() {
    const E = new URLSearchParams(location.search).get("day"), te = E ? await Tr({ day: E }) : null;
    if (!te) {
      ys();
      return;
    }
    m(C, null), m($, null), m(D, { ...te, photo: history.state?.photo ?? null }, !0);
  }
  Zt(ks), wt(() => {
    const E = n(D)?.photo, te = n(F);
    !E || !te || Ct(async () => {
      const Se = await te.indexOf(E);
      Se < 0 || n(D)?.photo !== E || (await te.walkTo(Se), te.flash(Se));
    });
  });
  const yo = (E) => tt.photos({ limit: 500, ...n(de), ...E || {} });
  function ko() {
    ue(() => navigator.clipboard.writeText(lv(
      {
        stacking: n(le),
        sort: n(re),
        filters: n(G)
      },
      n(ve)
    )));
  }
  var xs = rh();
  Mt("popstate", jt, ks);
  var Ss = De(xs);
  {
    var xo = (E) => {
      {
        let te = /* @__PURE__ */ H(() => n(le).on && n(ve).length > 1 ? Er : null);
        of(E, {
          get facets() {
            return n(q);
          },
          get filters() {
            return n(G);
          },
          get sort() {
            return n(re);
          },
          get stacking() {
            return n(le);
          },
          get total() {
            return n(Q).total;
          },
          get tiles() {
            return n(Q).tiles;
          },
          get loading() {
            return n(Q).loading;
          },
          get day() {
            return n(D);
          },
          onday: mo,
          onleaveday: wo,
          get selecting() {
            return n(ge);
          },
          get selectedTally() {
            return n(_e);
          },
          onfilter: ct,
          onsort: (Se) => m(re, Se, !0),
          onstack: (Se) => m(le, al(Se), !0),
          onclear: () => m(G, {}, !0),
          onselecting: (Se) => m(ge, Se, !0),
          onshare: ko,
          get onstackthese() {
            return n(te);
          },
          get fixing() {
            return n(Ke);
          },
          ondeselect: je,
          ontriage: () => m(a, "triage")
        });
      }
    };
    V(Ss, (E) => {
      n(a) === "grid" && E(xo);
    });
  }
  var Es = v(Ss, 2);
  {
    var So = (E) => {
      Yv(E, {});
    };
    V(Es, (E) => {
      r && E(So);
    });
  }
  var ya = v(Es, 2);
  let Ts;
  var Ms = u(ya);
  {
    var Eo = (E) => {
      var te = Jv(), Se = u(te), lt = u(Se), ut = v(Se, 2);
      Ue(ut, 21, () => nl, kn, (mt, tn, Cn) => {
        var jn = Kv();
        let ar;
        var sr = u(jn), et = u(sr), It = v(sr, 1, !0);
        L(() => {
          ar = Re(jn, 1, "nav svelte-1n46o8q", null, ar, { on: Cn === n(s) }), S(et, n(tn).id), S(It, n(tn).title);
        }), Z("click", jn, () => m(s, Cn, !0)), k(mt, jn);
      });
      var Dt = v(ut, 2);
      {
        var en = (mt) => {
          var tn = Xv(), Cn = De(tn), jn = u(Cn);
          {
            var ar = (Tt) => {
              var Ot = Uv(), lr = De(Ot), Mr = /* @__PURE__ */ H(() => st.bind(null, !0)), ka = v(lr, 2), xa = u(ka);
              L(() => S(xa, `inside ${n(l) ?? ""}`)), Z("click", lr, function(...Sa) {
                n(Mr)?.apply(this, Sa);
              }), k(Tt, Ot);
            }, sr = (Tt) => {
              var Ot = Gv(), lr = u(Ot);
              L(() => S(lr, n(N).relive)), Z("click", Ot, () => We(!0)), k(Tt, Ot);
            };
            V(jn, (Tt) => {
              n(N).drill && n(l) ? Tt(ar) : n(N).relive && Tt(sr, 1);
            });
          }
          var et = v(Cn, 2);
          {
            var It = (Tt) => {
              var Ot = Vv();
              k(Tt, Ot);
            };
            V(et, (Tt) => {
              n(w) && Tt(It);
            });
          }
          var Nn = v(et, 2);
          {
            let Tt = /* @__PURE__ */ H(() => n(_)?.rules ?? []);
            Ev(Nn, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(N);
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
              onpick: rt,
              oncheck: at
            });
          }
          k(mt, tn);
        };
        V(Dt, (mt) => {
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
              return n(A);
            },
            get excludedDirs() {
              return n(Fe);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(p);
            },
            onload: (tn) => ue(() => tt.tree(tn)),
            onpick: rt,
            onexclude: B
          });
        };
        V(Wt, (mt) => {
          n(N).tree && mt(Rt);
        });
      }
      var nr = v(Wt, 2);
      {
        let mt = /* @__PURE__ */ H(() => n(_)?.rules ?? []), tn = /* @__PURE__ */ H(() => n(_)?.unmatched ?? null);
        ev(nr, {
          get rules() {
            return n(mt);
          },
          get unmatched() {
            return n(tn);
          },
          get busy() {
            return n(p);
          },
          ondelete: P,
          onmove: Y
        });
      }
      var rr = v(nr, 2);
      Wf(rr, { oncomplete: x }), Z("click", lt, () => m(a, "grid")), k(E, te);
    };
    V(Ms, (E) => {
      n(a) === "triage" && E(Eo);
    });
  }
  var To = v(Ms, 2), As = u(To);
  {
    var Mo = (E) => {
      var te = th(), Se = De(te), lt = u(Se), ut = v(Se, 2), Dt = u(ut), en = v(ut, 2);
      {
        var Wt = (et) => {
          var It = Qv(), Nn = u(It);
          L(() => S(Nn, n(N).note)), k(et, It);
        };
        V(en, (et) => {
          n(N).note && et(Wt);
        });
      }
      var Rt = v(en, 2);
      {
        var nr = (et) => {
          jf(et, {
            get screen() {
              return n(N);
            }
          });
        };
        V(Rt, (et) => {
          n(N).name === "dimensions" && et(nr);
        });
      }
      var rr = v(Rt, 2);
      Sd(rr, {
        get counts() {
          return n(_);
        },
        get files() {
          return n(h);
        },
        get filesAt() {
          return n(g);
        },
        get stale() {
          return n(b);
        },
        get candidate() {
          return n(o);
        },
        get busy() {
          return n(y);
        },
        onfiles: Ne
      });
      var mt = v(rr, 2);
      {
        var tn = (et) => {
          var It = Zv(), Nn = u(It), Tt = u(Nn), Ot = v(Nn, 2), lr = u(Ot), Mr = v(Ot, 2), ka = v(Mr, 2), xa = u(ka);
          {
            var Sa = (Ln) => {
              var or = En("already excluded — nothing left to write");
              k(Ln, or);
            }, Lo = (Ln) => {
              var or = En();
              L((Io) => S(or, `one exclude rule each, at the end of the order${Io ?? ""}`), [
                () => n(Pe).length < n(d).size ? ` · ${Be(n(d).size - n(Pe).length)} already excluded, skipped` : ""
              ]), k(Ln, or);
            };
            V(xa, (Ln) => {
              n(Pe).length ? Ln(Lo, -1) : Ln(Sa);
            });
          }
          L(
            (Ln, or) => {
              S(Tt, `${Ln ?? ""} ticked`), Ot.disabled = n(p) || !n(Pe).length, S(lr, or), Mr.disabled = n(p);
            },
            [
              () => Be(n(d).size),
              () => n(p) ? "saving…" : `Exclude ${Be(n(Pe).length)}`
            ]
          ), Z("click", Ot, _t), Z("click", Mr, dt), k(et, It);
        };
        V(mt, (et) => {
          n(d).size && et(tn);
        });
      }
      var Cn = v(mt, 2);
      Xf(Cn, {
        get candidate() {
          return n(o);
        },
        get screen() {
          return n(N);
        },
        get saving() {
          return n(p);
        },
        onedit: Xe,
        onconfirm: xt,
        onclear: st
      });
      var jn = v(Cn, 2);
      {
        var ar = (et) => {
          var It = $v(), Nn = u(It);
          L((Tt, Ot) => S(Nn, `${Tt ?? ""}${Ot ?? ""} loaded${n(M).exhausted ? " · all of them" : ""}${n(M).loading ? " · loading…" : ""} `), [
            () => Be(n(M).count),
            () => n(M).total ? " of " + Be(n(M).total) : ""
          ]), k(et, It);
        }, sr = (et) => {
          var It = eh();
          k(et, It);
        };
        V(jn, (et) => {
          n(ie) ? et(ar) : n(N).sheet === !1 && et(sr, 1);
        });
      }
      L(() => {
        S(lt, `${n(N).id ?? ""} · ${n(N).title ?? ""}`), S(Dt, n(N).blurb);
      }), k(E, te);
    };
    V(As, (E) => {
      n(a) === "triage" && E(Mo);
    });
  }
  var Ps = v(As, 2);
  {
    var Ao = (E) => {
      {
        let te = /* @__PURE__ */ H(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), Se = /* @__PURE__ */ H(() => n(a) === "triage"), lt = /* @__PURE__ */ H(() => n(a) === "grid" && n(ge)), ut = /* @__PURE__ */ H(() => n(a) === "grid" ? n(we) : "plain"), Dt = /* @__PURE__ */ H(() => !n(D)), en = /* @__PURE__ */ H(() => n(a) === "grid" ? un : null);
        Rn(
          fl(E, {
            get key() {
              return n(Me);
            },
            fetchPage: W,
            get total() {
              return n(te);
            },
            get triage() {
              return n(Se);
            },
            get excludedDirs() {
              return n(Fe);
            },
            get selecting() {
              return n(lt);
            },
            get selectedKeys() {
              return n(ne);
            },
            get look() {
              return n(ut);
            },
            get active() {
              return n(Dt);
            },
            get onMenu() {
              return n(en);
            },
            onActivate: K,
            onOverride: R,
            onExcludeFolder: O,
            onSweepStart: xe,
            onSweepMove: ye,
            onSweepEnd: Ae,
            onState: (Wt) => m(M, { ...n(M), ...Wt }, !0)
          }),
          (Wt) => m(j, Wt, !0),
          () => n(j)
        );
      }
    };
    V(Ps, (E) => {
      (n(ie) || n(a) === "grid") && E(Ao);
    });
  }
  var Po = v(Ps, 2);
  {
    var Ro = (E) => {
      {
        let te = /* @__PURE__ */ H(() => JSON.stringify(n(de)));
        Rn(
          fl(E, {
            get key() {
              return n(te);
            },
            fetchPage: yo,
            get look() {
              return n(we);
            },
            onMenu: un,
            onActivate: K,
            onState: (Se) => m(z, { ...n(z), ...Se }, !0)
          }),
          (Se) => m(F, Se, !0),
          () => n(F)
        );
      }
    };
    V(Po, (E) => {
      n(D) && E(Ro);
    });
  }
  var Rs = v(ya, 2);
  {
    var Oo = (E) => {
      {
        let te = /* @__PURE__ */ H(() => n(D) ? null : (Se) => ws(Se, n(C).at));
        Mf(E, {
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
            return n(Ke);
          },
          onfix: cn,
          caption: $t,
          get onsameday() {
            return n(te);
          },
          get back() {
            return n(Ie);
          },
          get forward() {
            return n(ke);
          },
          onstep: Lt,
          onreveal: Ye,
          onclose: bt
        });
      }
    };
    V(Rs, (E) => {
      n(C) && E(Oo);
    });
  }
  var Os = v(Rs, 2);
  {
    var Co = (E) => {
      {
        let te = /* @__PURE__ */ H(() => Bn(n($)));
        ro(E, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(te);
          },
          onclose: () => m($, null)
        });
      }
    };
    V(Os, (E) => {
      n($) && E(Co);
    });
  }
  var jo = v(Os, 2);
  {
    var No = (E) => {
      var te = nh();
      let Se;
      var lt = u(te);
      L(() => {
        Se = Re(te, 1, "status", null, Se, { bare: n(a) === "grid" }), S(lt, n(I));
      }), k(E, te);
    };
    V(jo, (E) => {
      n(I) && E(No);
    });
  }
  L(() => Ts = Re(ya, 1, "shell", null, Ts, { bare: n(a) === "grid" })), k(e, xs), Qe();
}
nt(["click"]);
mu();
hs();
fc(location.pathname === "/add" ? hd : ah, { target: document.getElementById("app") });
