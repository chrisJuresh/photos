var ts = Array.isArray, qo = Array.prototype.indexOf, aa = Array.prototype.includes, ba = Array.from, Bo = Object.defineProperty, gr = Object.getOwnPropertyDescriptor, Ho = Object.getOwnPropertyDescriptors, Wo = Object.prototype, Yo = Array.prototype, gl = Object.getPrototypeOf, js = Object.isExtensible;
function Ko(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Uo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function _l() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Go(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function _r(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const kt = 2, mr = 4, ma = 8, bl = 1 << 24, Xt = 16, Qt = 32, An = 64, Fa = 128, Jt = 512, gt = 1024, _t = 2048, on = 4096, Nt = 8192, Bt = 16384, nr = 32768, Da = 1 << 25, Dn = 65536, sa = 1 << 17, Vo = 1 << 18, Sr = 1 << 19, Xo = 1 << 20, vn = 1 << 25, er = 65536, la = 1 << 21, br = 1 << 22, Fn = 1 << 23, Jn = Symbol("$state"), Jo = Symbol("legacy props"), Qo = Symbol(""), ml = Symbol("attributes"), qa = Symbol("class"), Ba = Symbol("style"), Ha = Symbol("text"), ea = Symbol("form reset"), Wr = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Zo = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function $o(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ei() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ti(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ni(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ri() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ai(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function si() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function li(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function oi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ii() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ci() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ui() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const di = 1, fi = 2, wl = 4, vi = 8, hi = 16, pi = 1, gi = 4, _i = 8, bi = 16, mi = 1, wi = 2, yi = 4, ki = 1, xi = 2, pt = Symbol("uninitialized"), Si = "http://www.w3.org/1999/xhtml";
function Ei() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ti() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Mi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function yl(e) {
  return e === this.v;
}
function Ai(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function kl(e) {
  return !Ai(e, this.v);
}
let At = null;
function wr(e) {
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
      ql(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, At = t.p, e ?? /** @type {T} */
  {};
}
function xl() {
  return !0;
}
let Gn = [];
function Sl() {
  var e = Gn;
  Gn = [], Uo(e);
}
function an(e) {
  if (Gn.length === 0 && !zr) {
    var t = Gn;
    queueMicrotask(() => {
      t === Gn && Sl();
    });
  }
  Gn.push(e);
}
function Pi() {
  for (; Gn.length > 0; )
    Sl();
}
function El(e) {
  var t = De;
  if (t === null)
    return He.f |= Fn, e;
  if ((t.f & nr) === 0 && (t.f & mr) === 0)
    throw e;
  zn(e, t);
}
function zn(e, t) {
  if (!(t !== null && (t.f & Bt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Fa) !== 0) {
        if ((t.f & nr) === 0)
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
const Ri = -7169;
function ot(e, t) {
  e.f = e.f & Ri | t;
}
function ns(e) {
  (e.f & Jt) !== 0 || e.deps === null ? ot(e, gt) : ot(e, on);
}
function Tl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & kt) === 0 || (t.f & er) === 0 || (t.f ^= er, Tl(
        /** @type {Derived} */
        t.deps
      ));
}
function Ml(e, t, r) {
  (e.f & _t) !== 0 ? t.add(e) : (e.f & on) !== 0 && r.add(e), Tl(e.deps), ot(e, gt);
}
let Xr = !1;
function Oi(e) {
  var t = Xr;
  try {
    return Xr = !1, [e(), Xr];
  } finally {
    Xr = t;
  }
}
function Ci(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, an(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ns = !1;
function ji() {
  Ns || (Ns = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ea]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ni(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Kr(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function bn(e) {
  var t = He, r = De;
  Zt(null), _n(null);
  try {
    return e();
  } finally {
    Zt(t), _n(r);
  }
}
function Li(e, t, r, a = r) {
  e.addEventListener(t, () => bn(r));
  const s = (
    /** @type {any} */
    e[ea]
  );
  s ? e[ea] = () => {
    s(), a(!0);
  } : e[ea] = () => a(!0), ji();
}
function Ii(e) {
  let t = 0, r = tr(0), a;
  return () => {
    os() && (n(r), wa(() => (t === 0 && (a = Ct(() => e(() => Fr(r)))), t += 1, () => {
      an(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Fr(r));
      });
    })));
  };
}
var zi = Dn | Sr;
function Fi(e, t, r, a) {
  new Di(e, t, r, a);
}
class Di {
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
  #b = Ii(() => (this.#d = tr(this.#p), () => {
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
      var c = (
        /** @type {Effect} */
        De
      );
      c.b = this, c.f |= Fa, a(l);
    }, this.parent = /** @type {Effect} */
    De.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Ur(() => {
      this.#v();
    }, zi);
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
        Mi();
        return;
      }
      r = !0, a && ui(), this.#i !== null && Zn(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (c) {
        zn(c, this.#a && this.#a.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Gt(() => t(this.#e)), an(() => {
      var r = this.#s = document.createDocumentFragment(), a = Mn();
      r.append(a), this.#l = this.#h(() => Gt(() => this.#o(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Zn(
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
    var r = De, a = He, s = At;
    _n(this.#a), Zt(this.#a), wr(this.#a.ctx);
    try {
      return qn.ensure(), t();
    } catch (l) {
      return El(l), null;
    } finally {
      _n(r), Zt(a), wr(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Zn(this.#n, () => {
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
      this.#u = !1, this.#d && yr(this.#d, this.#p);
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
      const { reset: l, invoke_onerror: c } = this.#m(s);
      c(), r && (this.#i = this.#h(() => {
        try {
          return Gt(() => {
            var i = (
              /** @type {Effect} */
              De
            );
            i.b = this, i.f |= Fa, r(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (i) {
          return zn(
            i,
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
function qi(e, t, r, a) {
  const s = Dr;
  var l = e.filter((p) => !p.settled), c = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(c);
    return;
  }
  var i = (
    /** @type {Effect} */
    De
  ), o = Bi(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((p) => p.promise)) : null;
  function f(p) {
    if ((i.f & Bt) === 0) {
      o();
      try {
        a([...c, ...p]);
      } catch (w) {
        zn(w, i);
      }
      oa();
    }
  }
  var _ = Al();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function h() {
    Promise.all(r.map((p) => /* @__PURE__ */ Hi(p))).then(f).catch((p) => zn(p, i)).finally(_);
  }
  d ? d.then(() => {
    o(), h(), oa();
  }) : h();
}
function Bi() {
  var e = (
    /** @type {Effect} */
    De
  ), t = He, r = At, a = (
    /** @type {Batch} */
    ze
  );
  return function(l = !0) {
    _n(e), Zt(t), wr(r), l && (e.f & Bt) === 0 && (a?.activate(), a?.apply());
  };
}
function oa(e = !0) {
  _n(null), Zt(null), wr(null), e && ze?.deactivate();
}
function Al() {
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
function Dr(e) {
  var t = kt | _t;
  return De !== null && (De.f |= Sr), {
    ctx: At,
    deps: null,
    effects: null,
    equals: yl,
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
const Cr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Hi(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    De
  );
  a === null && ei();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = tr(
    /** @type {V} */
    pt
  ), c = !He, i = /* @__PURE__ */ new Set();
  return ac(() => {
    var o = (
      /** @type {Effect} */
      De
    ), d = _l();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (p) => {
        p !== Wr && d.reject(p);
      }).finally(oa);
    } catch (p) {
      d.reject(p), oa();
    }
    var f = (
      /** @type {Batch} */
      ze
    );
    if (c) {
      if ((o.f & nr) !== 0)
        var _ = Al();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(o)?.reject(Cr);
      else
        for (const p of i.values())
          p.reject(Cr);
      i.add(d), f.async_deriveds.set(o, d);
    }
    const h = (p, w = void 0) => {
      _?.(), i.delete(d), w !== Cr && (f.activate(), w ? (l.f |= Fn, yr(l, w)) : ((l.f & Fn) !== 0 && (l.f ^= Fn), yr(l, p)), f.deactivate());
    };
    d.promise.then(h, (p) => h(null, p || "unknown"));
  }), Kr(() => {
    for (const o of i)
      o.reject(Cr);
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
  const t = /* @__PURE__ */ Dr(e);
  return Kl(t), t;
}
// @__NO_SIDE_EFFECTS__
function rs(e) {
  const t = /* @__PURE__ */ Dr(e);
  return t.equals = kl, t;
}
function Wi(e) {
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
    return Ei(), e.v;
  _n(a);
  try {
    e.f &= ~er, Wi(e), t = Xl(e);
  } finally {
    _n(r);
  }
  return t;
}
function Pl(e) {
  var t = as(e);
  if (!e.equals(t) && (e.wv = Gl(), (!ze?.is_fork || e.deps === null) && (ze !== null ? (ze.capture(e, t, !0), Wa?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ot(e, gt);
    return;
  }
  Pn || (sn !== null ? (os() || ze?.is_fork) && sn.set(e, t) : ns(e));
}
function Yi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Wr), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), qr(t, 0), is(t));
}
function Rl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && kr(t);
}
let Ea = null, cr = null, ze = null, Wa = null, sn = null, Ya = null, zr = !1, Ta = !1, hr = null, ta = null;
var Ls = 0;
let Ki = 1;
class qn {
  id = Ki++;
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
    cr === null ? Ea = cr = this : (cr.#t = this, this.#r = cr), cr = this;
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
    this.#e = !0, Ls++ > 1e3 && (this.#h(), Gi());
    for (const o of this.#c)
      this.#u.delete(o), ot(o, _t), this.schedule(o);
    for (const o of this.#u)
      ot(o, on), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = hr = [], a = [], s = ta = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (d) {
        throw jl(o), this.#b() || this.discard(), d;
      }
    if (ze = null, s.length > 0) {
      var l = qn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (hr = null, ta = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, d] of this.#f)
        Cl(o, d);
      s.length > 0 && /** @type {unknown} */
      ze.#_();
      return;
    }
    const c = this.#m();
    if (c) {
      this.#v(a), this.#v(r), c.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#o) o(this);
    this.#o.clear(), Wa = this, Is(a), Is(r), Wa = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ze
    );
    if (this.#l === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const o = i;
        o.#s.push(...this.#s.filter((d) => !o.#s.includes(d)));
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
    t.f ^= gt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, c = (l & (Qt | An)) !== 0, i = c && (l & gt) !== 0, o = i || (l & Nt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        c ? s.f ^= gt : (l & mr) !== 0 ? r.push(s) : Gr(s) && ((l & Xt) !== 0 && this.#u.add(s), kr(s));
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
        for (const i of s) {
          var l = i.f;
          if ((l & kt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var c = (
              /** @type {Effect} */
              i
            );
            l & (br | Xt) && !this.async_deriveds.has(c) && (this.#u.delete(c), ot(c, _t), this.schedule(c));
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
      Ml(t[r], this.#c, this.#u);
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
      Ls = 0, Ya = null, hr = null, ta = null, Ta = !1, ze = null, sn = null, Qn.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Cr);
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
                (p.f & (Xt | br)) !== 0 ? _.schedule(p) : _.#v([p]);
              });
          _.activate();
          var c = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var o of r)
            Ol(o, l, c, i);
          i = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([h, p]) => {
            const w = this.current.get(h);
            return w ? w[0] !== p[0] || w[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#p)
              (h.f & (Bt | Nt | sa)) === 0 && ss(h, d, i) && ((h.f & (br | Xt)) !== 0 ? (ot(h, _t), _.schedule(h)) : _.#c.add(h));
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
    return (this.#i ??= _l()).promise;
  }
  static ensure() {
    if (ze === null) {
      const t = ze = new qn();
      !Ta && !zr && an(() => {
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
    if (Ya = t, t.b?.is_pending && (t.f & (mr | ma | bl)) !== 0 && (t.f & nr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (hr !== null && r === De && (He === null || (He.f & kt) === 0))
        return;
      if ((a & (An | Qt)) !== 0) {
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
      t === null ? Ea = r : t.#t = r, r === null ? cr = t : r.#r = t, this.linked = !1;
    }
  }
}
function Ui(e) {
  var t = zr;
  zr = !0;
  try {
    for (var r; ; ) {
      if (Pi(), ze === null)
        return (
          /** @type {T} */
          r
        );
      ze.flush();
    }
  } finally {
    zr = t;
  }
}
function Gi() {
  try {
    si();
  } catch (e) {
    zn(e, Ya);
  }
}
let wn = null;
function Is(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Bt | Nt)) === 0 && Gr(a) && (wn = /* @__PURE__ */ new Set(), kr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Hl(a), wn?.size > 0)) {
        Qn.clear();
        for (const s of wn) {
          if ((s.f & (Bt | Nt)) !== 0) continue;
          const l = [s];
          let c = s.parent;
          for (; c !== null; )
            wn.has(c) && (wn.delete(c), l.push(c)), c = c.parent;
          for (let i = l.length - 1; i >= 0; i--) {
            const o = l[i];
            (o.f & (Bt | Nt)) === 0 && kr(o);
          }
        }
        wn.clear();
      }
    }
    wn = null;
  }
}
function Ol(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & kt) !== 0 ? Ol(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (br | Xt)) !== 0 && (l & _t) === 0 && ss(s, t, a) && (ot(s, _t), ls(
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
      if (aa.call(t, s))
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
function Cl(e, t) {
  if (!((e.f & Qt) !== 0 && (e.f & gt) !== 0)) {
    (e.f & _t) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), ot(e, gt);
    for (var r = e.first; r !== null; )
      Cl(r, t), r = r.next;
  }
}
function jl(e) {
  ot(e, gt);
  for (var t = e.first; t !== null; )
    jl(t), t = t.next;
}
let ia = /* @__PURE__ */ new Set();
const Qn = /* @__PURE__ */ new Map();
let Nl = !1;
function tr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: yl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = tr(e);
  return Kl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Vi(e, t = !1, r = !0) {
  const a = tr(e);
  return t || (a.equals = kl), a;
}
function b(e, t, r = !1) {
  He !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (He.f & sa) !== 0) && xl() && (He.f & (kt | Xt | br | sa)) !== 0 && (hn === null || !hn.has(e)) && ci();
  let a = r ? Ue(t) : t;
  return yr(e, a, ta);
}
function yr(e, t, r = null) {
  if (!e.equals(t)) {
    Qn.set(e, Pn ? t : e.v);
    var a = qn.ensure();
    if (a.capture(e, t), (e.f & kt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & _t) !== 0 && as(s), sn === null && ns(s);
    }
    e.wv = Gl(), Ll(e, _t, r), De !== null && (De.f & gt) !== 0 && (De.f & (Qt | An)) === 0 && (Kt === null ? oc([e]) : Kt.push(e)), !a.is_fork && ia.size > 0 && !Nl && Xi();
  }
  return t;
}
function Xi() {
  Nl = !1;
  for (const e of ia) {
    (e.f & gt) !== 0 && ot(e, on);
    let t;
    try {
      t = Gr(e);
    } catch {
      t = !0;
    }
    t && kr(e);
  }
  ia.clear();
}
function Ji(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function Fr(e) {
  b(e, e.v + 1);
}
function Ll(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var c = a[l], i = c.f, o = (i & _t) === 0;
      if (o && ot(c, t), (i & sa) !== 0)
        ia.add(
          /** @type {Effect} */
          c
        );
      else if ((i & kt) !== 0) {
        var d = (
          /** @type {Derived} */
          c
        );
        sn?.delete(d), (i & er) === 0 && (i & Jt && (De === null || (De.f & la) === 0) && (c.f |= er), Ll(d, on, r));
      } else if (o) {
        var f = (
          /** @type {Effect} */
          c
        );
        (i & Xt) !== 0 && wn !== null && wn.add(f), r !== null ? r.push(f) : ls(f);
      }
    }
}
function Ue(e) {
  if (typeof e != "object" || e === null || Jn in e)
    return e;
  const t = gl(e);
  if (t !== Wo && t !== Yo)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ts(e), s = /* @__PURE__ */ X(0), l = $n, c = (i) => {
    if ($n === l)
      return i();
    var o = He, d = $n;
    Zt(null), Ds(l);
    var f = i();
    return Zt(o), Ds(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, o, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && oi();
        var f = r.get(o);
        return f === void 0 ? c(() => {
          var _ = /* @__PURE__ */ X(d.value);
          return r.set(o, _), _;
        }) : b(f, d.value, !0), !0;
      },
      deleteProperty(i, o) {
        var d = r.get(o);
        if (d === void 0) {
          if (o in i) {
            const f = c(() => /* @__PURE__ */ X(pt));
            r.set(o, f), Fr(s);
          }
        } else
          b(d, pt), Fr(s);
        return !0;
      },
      get(i, o, d) {
        if (o === Jn)
          return e;
        var f = r.get(o), _ = o in i;
        if (f === void 0 && (!_ || gr(i, o)?.writable) && (f = c(() => {
          var p = Ue(_ ? i[o] : pt), w = /* @__PURE__ */ X(p);
          return w;
        }), r.set(o, f)), f !== void 0) {
          var h = n(f);
          return h === pt ? void 0 : h;
        }
        return Reflect.get(i, o, d);
      },
      getOwnPropertyDescriptor(i, o) {
        var d = Reflect.getOwnPropertyDescriptor(i, o);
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
      has(i, o) {
        if (o === Jn)
          return !0;
        var d = r.get(o), f = d !== void 0 && d.v !== pt || Reflect.has(i, o);
        if (d !== void 0 || De !== null && (!f || gr(i, o)?.writable)) {
          d === void 0 && (d = c(() => {
            var h = f ? Ue(i[o]) : pt, p = /* @__PURE__ */ X(h);
            return p;
          }), r.set(o, d));
          var _ = n(d);
          if (_ === pt)
            return !1;
        }
        return f;
      },
      set(i, o, d, f) {
        var _ = r.get(o), h = o in i;
        if (a && o === "length")
          for (var p = d; p < /** @type {Source<number>} */
          _.v; p += 1) {
            var w = r.get(p + "");
            w !== void 0 ? b(w, pt) : p in i && (w = c(() => /* @__PURE__ */ X(pt)), r.set(p + "", w));
          }
        if (_ === void 0)
          (!h || gr(i, o)?.writable) && (_ = c(() => /* @__PURE__ */ X(void 0)), b(_, Ue(d)), r.set(o, _));
        else {
          h = _.v !== pt;
          var y = c(() => Ue(d));
          b(_, y);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, o);
        if (g?.set && g.set.call(f, d), !h) {
          if (a && typeof o == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), T = Number(o);
            Number.isInteger(T) && T >= m.v && b(m, T + 1);
          }
          Fr(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var o = Reflect.ownKeys(i).filter((_) => {
          var h = r.get(_);
          return h === void 0 || h.v !== pt;
        });
        for (var [d, f] of r)
          f.v !== pt && !(d in i) && o.push(d);
        return o;
      },
      setPrototypeOf() {
        ii();
      }
    }
  );
}
function zs(e) {
  try {
    if (e !== null && typeof e == "object" && Jn in e)
      return e[Jn];
  } catch {
  }
  return e;
}
function Qi(e, t) {
  return Object.is(zs(e), zs(t));
}
var jt, Il, zl, Fl;
function Zi() {
  if (jt === void 0) {
    jt = window, Il = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    zl = gr(t, "firstChild").get, Fl = gr(t, "nextSibling").get, js(e) && (e[qa] = void 0, e[ml] = null, e[Ba] = void 0, e.__e = void 0), js(r) && (r[Ha] = void 0);
  }
}
function Mn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ca(e) {
  return (
    /** @type {TemplateNode | null} */
    zl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Yr(e) {
  return (
    /** @type {TemplateNode | null} */
    Fl.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ ca(e);
}
function Fe(e, t = !1) {
  {
    var r = /* @__PURE__ */ ca(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Yr(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Yr(a);
  return a;
}
function $i(e) {
  e.textContent = "";
}
function Dl() {
  return !1;
}
function ec(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function tc(e) {
  De === null && (He === null && ai(), ri()), Pn && ni();
}
function nc(e, t) {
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
    f: e | _t | Jt,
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
  if ((e & mr) !== 0)
    hr !== null ? hr.push(a) : qn.ensure().schedule(a);
  else if (t !== null) {
    try {
      kr(a);
    } catch (c) {
      throw Ft(a), c;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Sr) === 0 && (s = s.first, (e & Xt) !== 0 && (e & Dn) !== 0 && s !== null && (s.f |= Dn));
  }
  if (s !== null && (s.parent = r, r !== null && nc(s, r), He !== null && (He.f & kt) !== 0 && (e & An) === 0)) {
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
function Kr(e) {
  const t = On(ma, null);
  return ot(t, gt), t.teardown = e, t;
}
function wt(e) {
  tc();
  var t = (
    /** @type {Effect} */
    De.f
  ), r = !He && (t & Qt) !== 0 && At !== null && !At.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      At
    );
    (a.e ??= []).push(e);
  } else
    return ql(e);
}
function ql(e) {
  return On(mr | Xo, e);
}
function rc(e) {
  qn.ensure();
  const t = On(An | Sr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Zn(t, () => {
      Ft(t), a(void 0);
    }) : (Ft(t), a(void 0));
  });
}
function Er(e) {
  return On(mr, e);
}
function ac(e) {
  return On(br | Sr, e);
}
function wa(e, t = 0) {
  return On(ma | t, e);
}
function L(e, t = [], r = [], a = []) {
  qi(a, t, r, (s) => {
    On(ma, () => {
      e(...s.map(n));
    });
  });
}
function Ur(e, t = 0) {
  var r = On(Xt | t, e);
  return r;
}
function Gt(e) {
  return On(Qt | Sr, e);
}
function Bl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Pn, a = He;
    Fs(!0), Zt(null);
    try {
      t.call(null);
    } finally {
      Fs(r), Zt(a);
    }
  }
}
function is(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && bn(() => {
      s.abort(Wr);
    });
    var a = r.next;
    (r.f & An) !== 0 ? r.parent = null : Ft(r, t), r = a;
  }
}
function sc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qt) === 0 && Ft(t), t = r;
  }
}
function Ft(e, t = !0) {
  var r = !1;
  (t || (e.f & Vo) !== 0) && e.nodes !== null && e.nodes.end !== null && (lc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Da, is(e, t && !r), qr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  Bl(e), e.f ^= Da, e.f |= Bt;
  var s = e.parent;
  s !== null && s.first !== null && Hl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function lc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Yr(e);
    e.remove(), e = r;
  }
}
function Hl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Zn(e, t, r = !0) {
  var a = [];
  Wl(e, a, !0);
  var s = () => {
    r && Ft(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var c = () => --l || s();
    for (var i of a)
      i.out(c);
  } else
    s();
}
function Wl(e, t, r) {
  if ((e.f & Nt) === 0) {
    e.f ^= Nt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & An) === 0) {
        var c = (s.f & Dn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Qt) !== 0 && (e.f & Xt) !== 0;
        Wl(s, t, c ? r : !1);
      }
      s = l;
    }
  }
}
function ua(e) {
  Yl(e, !0);
}
function Yl(e, t) {
  if ((e.f & Nt) !== 0) {
    e.f ^= Nt, (e.f & gt) === 0 && (ot(e, _t), qn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Dn) !== 0 || (r.f & Qt) !== 0;
      Yl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const c of l)
        (c.is_global || t) && c.in();
  }
}
function cs(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Yr(r);
      t.append(r), r = s;
    }
}
let na = !1, Pn = !1;
function Fs(e) {
  Pn = e;
}
let He = null, ln = !1;
function Zt(e) {
  He = e;
}
let De = null;
function _n(e) {
  De = e;
}
let hn = null;
function Kl(e) {
  He !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let zt = null, qt = 0, Kt = null;
function oc(e) {
  Kt = e;
}
let Ul = 1, Vn = 0, $n = Vn;
function Ds(e) {
  $n = e;
}
function Gl() {
  return ++Ul;
}
function Gr(e) {
  var t = e.f;
  if ((t & _t) !== 0)
    return !0;
  if (t & kt && (e.f &= ~er), (t & on) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (Gr(
        /** @type {Derived} */
        l
      ) && Pl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Jt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && ot(e, gt);
  }
  return !1;
}
function Vl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & kt) !== 0 ? Vl(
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
function Xl(e) {
  var t = zt, r = qt, a = Kt, s = He, l = hn, c = At, i = ln, o = $n, d = e.f;
  zt = /** @type {null | Value[]} */
  null, qt = 0, Kt = null, He = (d & (Qt | An)) === 0 ? e : null, hn = null, wr(e.ctx), ln = !1, $n = ++Vn, e.ac !== null && (bn(() => {
    e.ac.abort(Wr);
  }), e.ac = null);
  try {
    e.f |= la;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= nr;
    var h = e.deps, p = ze?.is_fork;
    if (zt !== null) {
      var w;
      if (p || qr(e, qt), h !== null && qt > 0)
        for (h.length = qt + zt.length, w = 0; w < zt.length; w++)
          h[qt + w] = zt[w];
      else
        e.deps = h = zt;
      if (os() && (e.f & Jt) !== 0)
        for (w = qt; w < h.length; w++)
          (h[w].reactions ??= []).push(e);
    } else !p && h !== null && qt < h.length && (qr(e, qt), h.length = qt);
    if (xl() && Kt !== null && !ln && h !== null && (e.f & (kt | on | _t)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Kt.length; w++)
        Vl(
          Kt[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Vn++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Vn;
      if (t !== null)
        for (const y of t)
          y.rv = Vn;
      Kt !== null && (a === null ? a = Kt : a.push(.../** @type {Source[]} */
      Kt));
    }
    return (e.f & Fn) !== 0 && (e.f ^= Fn), _;
  } catch (y) {
    return El(y);
  } finally {
    e.f ^= la, zt = t, qt = r, Kt = a, He = s, hn = l, wr(c), ln = i, $n = o;
  }
}
function ic(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = qo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & kt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (zt === null || !aa.call(zt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Jt) !== 0 && (l.f ^= Jt, l.f &= ~er), l.v !== pt && ns(l), l.ac !== null && bn(() => {
      l.ac.abort(Wr), l.ac = null, ot(l, _t);
    }), Yi(l), qr(l, 0);
  }
}
function qr(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      ic(e, r[a]);
}
function kr(e) {
  var t = e.f;
  if ((t & Bt) === 0) {
    ot(e, gt);
    var r = De, a = na;
    De = e, na = (t & (Qt | An)) === 0;
    try {
      (t & (Xt | bl)) !== 0 ? sc(e) : is(e), Bl(e);
      var s = Xl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ul;
      var l;
    } finally {
      na = a, De = r;
    }
  }
}
async function da() {
  await Promise.resolve(), Ui();
}
function n(e) {
  var t = e.f, r = (t & kt) !== 0;
  if (He !== null && !ln) {
    var a = De !== null && (De.f & Bt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = He.deps;
      if ((He.f & la) !== 0)
        e.rv < Vn && (e.rv = Vn, zt === null && s !== null && s[qt] === e ? qt++ : zt === null ? zt = [e] : zt.push(e));
      else {
        He.deps ??= [], aa.call(He.deps, e) || He.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [He] : aa.call(l, He) || l.push(He);
      }
    }
  }
  if (Pn && Qn.has(e))
    return Qn.get(e);
  if (r) {
    var c = (
      /** @type {Derived} */
      e
    );
    if (Pn) {
      var i = c.v;
      return ((c.f & gt) === 0 && c.reactions !== null || Ql(c)) && (i = as(c)), Qn.set(c, i), i;
    }
    var o = (c.f & Jt) === 0 && !ln && He !== null && (na || (He.f & Jt) !== 0), d = (c.f & nr) === 0;
    Gr(c) && (o && (c.f |= Jt), Pl(c)), o && !d && (Rl(c), Jl(c));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Fn) !== 0)
    throw e.v;
  return e.v;
}
function Jl(e) {
  if (e.f |= Jt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & kt) !== 0 && (t.f & Jt) === 0 && (Rl(
        /** @type {Derived} */
        t
      ), Jl(
        /** @type {Derived} */
        t
      ));
}
function Ql(e) {
  if (e.v === pt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Qn.has(t) || (t.f & kt) !== 0 && Ql(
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
const cc = ["touchstart", "touchmove"];
function uc(e) {
  return cc.includes(e);
}
const jr = Symbol("events"), Zl = /* @__PURE__ */ new Set(), Ka = /* @__PURE__ */ new Set();
function dc(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || Ua.call(t, l), !l.cancelBubble)
      return bn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? an(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Mt(e, t, r, a, s) {
  var l = { capture: a, passive: s }, c = dc(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Kr(() => {
    t.removeEventListener(e, c, l);
  });
}
function Q(e, t, r) {
  (t[jr] ??= {})[e] = r;
}
function nt(e) {
  for (var t = 0; t < e.length; t++)
    Zl.add(e[t]);
  for (var r of Ka)
    r(e);
}
let qs = null;
function Ua(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  qs = e;
  var c = 0, i = qs === e && e[jr];
  if (i) {
    var o = s.indexOf(i);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[jr] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    o <= d && (c = o);
  }
  if (l = /** @type {Element} */
  s[c] || e.target, l !== t) {
    Bo(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || r;
      }
    });
    var f = He, _ = De;
    Zt(null), _n(null);
    try {
      for (var h, p = []; l !== null && l !== t; ) {
        try {
          var w = l[jr]?.[a];
          w != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && w.call(l, e);
        } catch (y) {
          h ? p.push(y) : h = y;
        }
        if (e.cancelBubble) break;
        c++, l = c < s.length ? (
          /** @type {Element} */
          s[c]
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
      e[jr] = t, delete e.currentTarget, Zt(f), _n(_);
    }
  }
}
const fc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function vc(e) {
  return (
    /** @type {string} */
    fc?.createHTML(e) ?? e
  );
}
function hc(e) {
  var t = ec("template");
  return t.innerHTML = vc(e.replaceAll("<!>", "<!---->")), t.content;
}
function fa(e, t) {
  var r = (
    /** @type {Effect} */
    De
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & ki) !== 0, a = (t & xi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = hc(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ca(s)));
    var c = (
      /** @type {TemplateNode} */
      a || Il ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ca(c)
      ), o = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      fa(i, o);
    } else
      fa(c, c);
    return c;
  };
}
function En(e = "") {
  {
    var t = Mn(e + "");
    return fa(t, t), t;
  }
}
function Tn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Mn();
  return e.append(t, r), fa(t, r), e;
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
function pc(e, t) {
  return gc(e, t);
}
const Jr = /* @__PURE__ */ new Map();
function gc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: c = !0, transformError: i }) {
  Zi();
  var o = void 0, d = rc(() => {
    var f = r ?? t.appendChild(Mn());
    Fi(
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
        l && (w.c = l), s && (a.$$events = s), Ga = c, o = e(p, a) || {}, Ga = !0, Je();
      },
      i
    );
    var _ = /* @__PURE__ */ new Set(), h = (p) => {
      for (var w = 0; w < p.length; w++) {
        var y = p[w];
        if (!_.has(y)) {
          _.add(y);
          var g = uc(y);
          for (const z of [t, document]) {
            var m = Jr.get(z);
            m === void 0 && (m = /* @__PURE__ */ new Map(), Jr.set(z, m));
            var T = m.get(y);
            T === void 0 ? (z.addEventListener(y, Ua, { passive: g }), m.set(y, 1)) : m.set(y, T + 1);
          }
        }
      }
    };
    return h(ba(Zl)), Ka.add(h), () => {
      for (var p of _)
        for (const g of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Jr.get(g)
          ), y = (
            /** @type {number} */
            w.get(p)
          );
          --y == 0 ? (g.removeEventListener(p, Ua), w.delete(p), w.size === 0 && Jr.delete(g)) : w.set(p, y);
        }
      Ka.delete(h), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return _c.set(o, d), o;
}
let _c = /* @__PURE__ */ new WeakMap();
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
        ua(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ua(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, c] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const i = this.#t.get(c);
        i && (Ft(i.effect), this.#t.delete(c));
      }
      for (const [l, c] of this.#r) {
        if (l === r || this.#o.has(l)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            cs(c, d), d.append(Mn()), this.#t.set(l, { effect: c, fragment: d });
          } else
            Ft(c);
          this.#o.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#o.add(l), Zn(c, i, !1)) : i();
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
    ), s = Dl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), c = Mn();
        l.append(c), this.#t.set(t, {
          effect: Gt(() => r(c)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          Gt(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, o] of this.#r)
        i === t ? a.unskip_effect(o) : a.skip_effect(o);
      for (const [i, o] of this.#t)
        i === t ? a.unskip_effect(o.effect) : a.skip_effect(o.effect);
      a.oncommit(this.#l), a.ondiscard(this.#n);
    } else
      this.#l(a);
  }
}
function G(e, t, r = !1) {
  var a = new us(e), s = r ? Dn : 0;
  function l(c, i) {
    a.ensure(c, i);
  }
  Ur(() => {
    var c = !1;
    t((i, o = 0) => {
      c = !0, l(o, i);
    }), c || l(-1, null);
  }, s);
}
const bc = Symbol("NaN");
function mc(e, t, r) {
  var a = new us(e);
  Ur(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    bc), a.ensure(s, r);
  });
}
function kn(e, t) {
  return t;
}
function wc(e, t, r) {
  for (var a = [], s = t.length, l, c = t.length, i = 0; i < s; i++) {
    let _ = t[i];
    Zn(
      _,
      () => {
        if (l) {
          if (l.pending.delete(_), l.done.add(_), l.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Va(e, ba(l.done)), h.delete(l), h.size === 0 && (e.outrogroups = null);
          }
        } else
          c -= 1;
      },
      !1
    );
  }
  if (c === 0) {
    var o = a.length === 0 && r !== null;
    if (o) {
      var d = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      $i(f), f.append(d), e.items.clear();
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
    for (const c of e.pending.values())
      for (const i of c)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (a?.has(l)) {
      l.f |= vn;
      const c = document.createDocumentFragment();
      cs(l, c);
    } else
      Ft(t[s], r);
  }
}
var Bs;
function Ke(e, t, r, a, s, l = null) {
  var c = e, i = /* @__PURE__ */ new Map(), o = (t & wl) !== 0;
  if (o) {
    var d = (
      /** @type {Element} */
      e
    );
    c = d.appendChild(Mn());
  }
  var f = null, _ = /* @__PURE__ */ rs(() => {
    var z = r();
    return (
      /** @type {V[]} */
      ts(z) ? z : z == null ? [] : ba(z)
    );
  }), h, p = /* @__PURE__ */ new Map(), w = !0;
  function y(z) {
    (T.effect.f & Bt) === 0 && (T.pending.delete(z), T.fallback = f, yc(T, h, c, t, a), f !== null && (h.length === 0 ? (f.f & vn) === 0 ? ua(f) : (f.f ^= vn, Nr(f, null, c)) : Zn(f, () => {
      f = null;
    })));
  }
  function g(z) {
    T.pending.delete(z);
  }
  var m = Ur(() => {
    h = /** @type {V[]} */
    n(_);
    for (var z = h.length, R = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      ze
    ), U = Dl(), ae = 0; ae < z; ae += 1) {
      var se = h[ae], C = a(se, ae), N = w ? null : i.get(C);
      N ? (N.v && yr(N.v, se), N.i && yr(N.i, ae), U && D.unskip_effect(N.e)) : (N = kc(
        i,
        w ? c : Bs ??= Mn(),
        se,
        C,
        ae,
        s,
        t,
        r
      ), w || (N.e.f |= vn), i.set(C, N)), R.add(C);
    }
    if (z === 0 && l && !f && (w ? f = Gt(() => l(c)) : (f = Gt(() => l(Bs ??= Mn())), f.f |= vn)), z > R.size && ti(), !w)
      if (p.set(D, R), U) {
        for (const [F, B] of i)
          R.has(F) || D.skip_effect(B.e);
        D.oncommit(y), D.ondiscard(g);
      } else
        y(D);
    n(_);
  }), T = { effect: m, items: i, pending: p, outrogroups: null, fallback: f };
  w = !1;
}
function Pr(e) {
  for (; e !== null && (e.f & Qt) === 0; )
    e = e.next;
  return e;
}
function yc(e, t, r, a, s) {
  var l = (a & vi) !== 0, c = t.length, i = e.items, o = Pr(e.effect.first), d, f = null, _, h = [], p = [], w, y, g, m;
  if (l)
    for (m = 0; m < c; m += 1)
      w = t[m], y = s(w, m), g = /** @type {EachItem} */
      i.get(y).e, (g.f & vn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (m = 0; m < c; m += 1) {
    if (w = t[m], y = s(w, m), g = /** @type {EachItem} */
    i.get(y).e, e.outrogroups !== null)
      for (const N of e.outrogroups)
        N.pending.delete(g), N.done.delete(g);
    if ((g.f & Nt) !== 0 && (ua(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vn) !== 0)
      if (g.f ^= vn, g === o)
        Nr(g, null, r);
      else {
        var T = f ? f.next : o;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), In(e, f, g), In(e, g, T), Nr(g, T, r), f = g, h = [], p = [], o = Pr(f.next);
        continue;
      }
    if (g !== o) {
      if (d !== void 0 && d.has(g)) {
        if (h.length < p.length) {
          var z = p[0], R;
          f = z.prev;
          var D = h[0], U = h[h.length - 1];
          for (R = 0; R < h.length; R += 1)
            Nr(h[R], z, r);
          for (R = 0; R < p.length; R += 1)
            d.delete(p[R]);
          In(e, D.prev, U.next), In(e, f, D), In(e, U, z), o = z, f = U, m -= 1, h = [], p = [];
        } else
          d.delete(g), Nr(g, o, r), In(e, g.prev, g.next), In(e, g, f === null ? e.effect.first : f.next), In(e, f, g), f = g;
        continue;
      }
      for (h = [], p = []; o !== null && o !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(o), p.push(o), o = Pr(o.next);
      if (o === null)
        continue;
    }
    (g.f & vn) === 0 && h.push(g), f = g, o = Pr(g.next);
  }
  if (e.outrogroups !== null) {
    for (const N of e.outrogroups)
      N.pending.size === 0 && (Va(e, ba(N.done)), e.outrogroups?.delete(N));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var ae = [];
    if (d !== void 0)
      for (g of d)
        (g.f & Nt) === 0 && ae.push(g);
    for (; o !== null; )
      (o.f & Nt) === 0 && o !== e.fallback && ae.push(o), o = Pr(o.next);
    var se = ae.length;
    if (se > 0) {
      var C = (a & wl) !== 0 && c === 0 ? r : null;
      if (l) {
        for (m = 0; m < se; m += 1)
          ae[m].nodes?.a?.measure();
        for (m = 0; m < se; m += 1)
          ae[m].nodes?.a?.fix();
      }
      wc(e, ae, C);
    }
  }
  l && an(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function kc(e, t, r, a, s, l, c, i) {
  var o = (c & di) !== 0 ? (c & hi) === 0 ? /* @__PURE__ */ Vi(r, !1, !1) : tr(r) : null, d = (c & fi) !== 0 ? tr(s) : null;
  return {
    v: o,
    i: d,
    e: Gt(() => (l(t, o ?? r, d ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function Nr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & vn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Yr(a)
      );
      if (l.before(a), a === s)
        return;
      a = c;
    }
}
function In(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ds(e, t, ...r) {
  var a = new us(e);
  Ur(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
  }, Dn);
}
const xc = () => performance.now(), xn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => xc(),
  tasks: /* @__PURE__ */ new Set()
};
function $l() {
  const e = xn.now();
  xn.tasks.forEach((t) => {
    t.c(e) || (xn.tasks.delete(t), t.f());
  }), xn.tasks.size !== 0 && xn.tick($l);
}
function Sc(e) {
  let t;
  return xn.tasks.size === 0 && xn.tick($l), {
    promise: new Promise((r) => {
      xn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      xn.tasks.delete(t);
    }
  };
}
function Qr(e, t) {
  bn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Ec(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Hs(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const c = Ec(s.trim());
    t[c] = l.trim();
  }
  return t;
}
const Tc = (e) => e;
function va(e, t, r, a) {
  var s = (e & mi) !== 0, l = (e & wi) !== 0, c = s && l, i = (e & yi) !== 0, o = c ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, h, p;
  function w() {
    return bn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var y = {
    is_global: i,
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
          Qr(t, "introstart");
        },
        () => {
          Qr(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = _;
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
          Qr(t, "outrostart");
        },
        () => {
          Qr(t, "outroend"), z?.();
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
    var m = i;
    if (!m) {
      for (var T = (
        /** @type {Effect | null} */
        g.parent
      ); T && (T.f & Dn) !== 0; )
        for (; (T = T.parent) && (T.f & Xt) === 0; )
          ;
      m = !T || (T.f & nr) !== 0;
    }
    m && Er(() => {
      Ct(() => y.in());
    });
  }
}
function Xa(e, t, r, a, s, l) {
  var c = a === 1;
  if (Ko(t)) {
    var i, o = !1;
    return an(() => {
      if (!o) {
        var m = t({ direction: c ? "in" : "out" });
        i = Xa(e, m, r, a, s, l);
      }
    }), {
      abort: () => {
        o = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: fn,
      deactivate: fn,
      reset: fn,
      t: () => a
    };
  const { delay: d = 0, css: f, tick: _, easing: h = Tc } = t;
  var p = [];
  if (c && r === void 0 && (_ && _(0, 1), f)) {
    var w = Hs(f(0, 1));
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
          var se = m + T * h(ae / U), C = Hs(f(se, 1 - se));
          R.push(C), D ||= C.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), y = () => {
        var N = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return m + T * h(N / z);
      }, _ && Sc(() => {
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
  Er(() => {
    var a = Ct(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function eo(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = eo(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Mc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = eo(e)) && (a && (a += " "), a += t);
  return a;
}
function Ac(e) {
  return typeof e == "object" ? Mc(e) : e ?? "";
}
const Ws = [...` 	
\r\f \v\uFEFF`];
function Pc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, c = 0; (c = a.indexOf(s, c)) >= 0; ) {
          var i = c + l;
          (c === 0 || Ws.includes(a[c - 1])) && (i === a.length || Ws.includes(a[i])) ? a = (c === 0 ? "" : a.substring(0, c)) + a.substring(i + 1) : c = i;
        }
  }
  return a === "" ? null : a;
}
function Ys(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + r);
  }
  return a;
}
function Rc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ys(a)), s && (r += Ys(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Pe(e, t, r, a, s, l) {
  var c = (
    /** @type {any} */
    e[qa]
  );
  if (c !== r || c === void 0) {
    var i = Pc(r, a, l);
    i == null ? e.removeAttribute("class") : e.className = i, e[qa] = r;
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
    var l = Rc(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ba] = t;
  } else a && (Array.isArray(a) ? (Ma(e, r?.[0], a[0]), Ma(e, r?.[1], a[1], "important")) : Ma(e, r, a));
  return a;
}
function Lr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ts(t))
      return Ti();
    for (var a of e.options)
      a.selected = t.includes(Ks(a));
    return;
  }
  for (a of e.options) {
    var s = Ks(a);
    if (Qi(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Zr(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Lr(e, e.__value);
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
  }), Kr(() => {
    t.disconnect();
  });
}
function Ks(e) {
  return "__value" in e ? e.__value : e.value;
}
const Oc = Symbol("is custom element"), Cc = Symbol("is html"), jc = Zo ? "progress" : "PROGRESS";
function dr(e, t) {
  var r = fs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== jc) || (e.value = t ?? "");
}
function Nc(e, t) {
  var r = fs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Se(e, t, r, a) {
  var s = fs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Qo] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Lc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function fs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ml] ??= {
      [Oc]: e.nodeName.includes("-"),
      [Cc]: e.namespaceURI === Si
    }
  );
}
var Us = /* @__PURE__ */ new Map();
function Lc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Us.get(t);
  if (r) return r;
  Us.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = Ho(s);
    for (var c in a)
      a[c].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.push(c);
    s = gl(s);
  }
  return r;
}
function to(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Li(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Aa(e) ? Pa(l) : l, r(l), ze !== null && a.add(ze), await da(), l !== (l = t())) {
      var c = e.selectionStart, i = e.selectionEnd, o = e.value.length;
      if (e.value = l ?? "", i !== null) {
        var d = e.value.length;
        c === i && i === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = c, e.selectionEnd = Math.min(i, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Ct(t) == null && e.value && (r(Aa(e) ? Pa(e.value) : e.value), ze !== null && a.add(ze)), wa(() => {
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
var Ic = /* @__PURE__ */ new vs({
  box: "border-box"
});
function Br(e, t, r) {
  var a = Ic.observe(e, () => r(e[t]));
  Er(() => (Ct(() => r(e[t])), a));
}
function Ra(e, t) {
  return e === t || e?.[Jn] === t;
}
function Rn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    At.r
  ), l = (
    /** @type {Effect} */
    De
  );
  return Er(() => {
    var c, i;
    return wa(() => {
      c = i, i = [], Ct(() => {
        Ra(r(...i), e) || (t(e, ...i), c && Ra(r(...c), e) && t(null, ...c));
      });
    }), () => {
      let o = l;
      for (; o !== s && o.parent !== null && o.parent.f & Da; )
        o = o.parent;
      const d = () => {
        i && Ra(r(...i), e) && t(null, ...i);
      }, f = o.teardown;
      o.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function zc(e, t, r = t) {
  var a = e === "x", s = () => bn(() => {
    l = !0, clearTimeout(c), c = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, c, i = () => {
    l = !1;
  }, o = !0;
  wa(() => {
    var d = t();
    o ? o = !1 : !l && d != null && (l = !0, clearTimeout(c), scrollTo(window.scrollX, d), c = setTimeout(i, 100));
  }), Er(s), Kr(() => {
    removeEventListener("scroll", s);
  });
}
function no(e, t) {
  Ni(window, ["resize"], () => bn(() => t(window[e])));
}
function le(e, t, r, a) {
  var s = !0, l = (r & _i) !== 0, c = (r & bi) !== 0, i = (
    /** @type {V} */
    a
  ), o = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => c && s ? (d ??= /* @__PURE__ */ Dr(
    /** @type {() => V} */
    a
  ), n(d)) : (o && (o = !1, i = c ? Ct(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let _;
  if (l) {
    var h = Jn in e || Jo in e;
    _ = gr(e, t)?.set ?? (h && t in e ? (R) => e[t] = R : void 0);
  }
  var p, w = !1;
  l ? [p, w] = Oi(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && a !== void 0 && (p = f(), _ && (li(), _(p)));
  var y;
  if (y = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? f() : (o = !0, R);
  }, (r & gi) === 0)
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
  var m = !1, T = ((r & pi) !== 0 ? Dr : rs)(() => (m = !1, y()));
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
        return b(T, U), m = !0, i !== void 0 && (i = U), R;
      }
      return Pn && m || (z.f & Bt) !== 0 ? T.v : n(T);
    })
  );
}
function $t(e) {
  At === null && $o(), wt(() => {
    const t = Ct(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Fc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Fc);
function Dc(e) {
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
  const r = await fetch(e + Dc(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Wn(e, t) {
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
function Gs(e) {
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
  counts: (e, t) => dn("/api/triage/counts", { ...Gs(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dn("/api/triage/files"),
  screen: (e, t = {}) => dn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => dn("/api/triage/page", { ...Gs(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => dn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Wn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Wn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Wn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Wn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Wn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Wn("/api/reveal", { id: e }),
  revealOrigin: (e) => Wn("/api/reveal", { origin: e }),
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
function qc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Bc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Vs = ["B", "KB", "MB", "GB", "TB"];
function xt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Vs.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Vs[r]}`;
}
function qe(e) {
  return (Number(e) || 0).toLocaleString();
}
function pr(e, t = "long") {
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
const Xs = 2e3, Ut = {
  status: () => mn(""),
  drives: () => mn("/drives"),
  shots: () => mn("/shots"),
  pick: () => mn("/pick", {}),
  scan: (e) => mn("/scan", e === void 0 ? {} : { source: e }),
  add: () => mn("/add", {}),
  stop: () => mn("/stop", {}),
  drop: () => mn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Xs)
      await mn("/choose", { [e]: t.slice(r, r + Xs) });
  }
}, ro = (e) => `/api/import/t/${e.s}.webp`, Js = (e) => `/api/import/p/${e.s}.webp`, Hc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, ha = (e) => Hc[e.hint], ao = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ja = (e) => e ? pr(e) : "No reliable date";
function Wc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Kn = (e, t, r = t + "s") => `${qe(e)} ${e === 1 ? t : r}`, Qa = (e, t) => [e && Kn(e, "photo"), t && Kn(t, "video")].filter(Boolean).join(" and ");
var ur = /* @__PURE__ */ A('<li class="svelte-7wjaef"> </li>'), Yc = /* @__PURE__ */ A(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Kc = /* @__PURE__ */ A(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Uc = /* @__PURE__ */ A('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Gc = /* @__PURE__ */ A('<p class="why svelte-7wjaef"> </p>'), Vc = /* @__PURE__ */ A('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Xc = /* @__PURE__ */ A('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button>Add more</button></footer></section>');
function Jc(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => t.batch.summary), a = /* @__PURE__ */ Y(() => Qa(n(r).photos, n(r).videos)), s = /* @__PURE__ */ Y(() => Object.values(n(r).other).reduce((I, V) => I + V, 0)), l = /* @__PURE__ */ Y(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var c = Xc(), i = u(c), o = u(i), d = v(i, 2), f = u(d);
  {
    var _ = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} copied into the library and checked`), [() => xt(n(r).bytes)]), S(I, V);
    };
    G(f, (I) => {
      n(r).bytes && I(_);
    });
  }
  var h = v(f, 2);
  {
    var p = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} turned down, and remembered for next time`), [() => qe(n(r).discarded)]), S(I, V);
    };
    G(h, (I) => {
      n(r).discarded && I(p);
    });
  }
  var w = v(h, 2);
  {
    var y = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} already in the library`), [() => Kn(n(r).library, "file was", "files were")]), S(I, V);
    };
    G(w, (I) => {
      n(r).library && I(y);
    });
  }
  var g = v(w, 2);
  {
    var m = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} you turned down before`), [() => Kn(n(r).turned_down, "file", "files")]), S(I, V);
    };
    G(g, (I) => {
      n(r).turned_down && I(m);
    });
  }
  var T = v(g, 2);
  {
    var z = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} of another here`), [
        () => Kn(n(r).repeats, "file was a repeat", "files were repeats")
      ]), S(I, V);
    };
    G(T, (I) => {
      n(r).repeats && I(z);
    });
  }
  var R = v(T, 2);
  {
    var D = (I) => {
      var V = ur(), J = u(V);
      L((ne) => E(J, `${ne ?? ""} (${n(l) ?? ""})`), [
        () => Kn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), S(I, V);
    };
    G(R, (I) => {
      n(s) && I(D);
    });
  }
  var U = v(d, 2);
  {
    var ae = (I) => {
      var V = Yc(), J = v(u(V), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, V);
    }, se = (I) => {
      var V = Kc(), J = v(u(V), 2), ne = u(J);
      L(() => E(ne, t.batch.source)), S(I, V);
    }, C = (I) => {
      var V = Vc(), J = Fe(V), ne = v(u(J)), de = v(ne), fe = u(de), ve = v(de), ce = v(J, 2), j = u(ce);
      Ke(j, 17, () => n(r).problems, (ie) => ie.name + ie.why, (ie, he) => {
        var K = Uc(), ue = u(K), Ee = u(ue), Z = v(ue, 2), pe = u(Z);
        L(() => {
          E(Ee, n(he).name), E(pe, n(he).why);
        }), S(ie, K);
      });
      var oe = v(j, 2);
      {
        var $ = (ie) => {
          var he = Gc(), K = u(he);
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
        [() => Kn(n(r).problem_count, "file")]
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
  }), S(e, c), Je();
}
nt(["click"]);
const Za = "http://www.w3.org/2000/svg", Un = {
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
}, Qc = [
  { dark: "tint", light: "tintLight", base: Un },
  { dark: "sheet", light: "sheetLight", base: Sn },
  { dark: "control", light: "controlLight", base: Sn },
  { dark: "ink", light: "inkLight", base: Sn },
  { dark: "tally", light: "tallyLight", base: Sn },
  { dark: "tallyInk", light: "tallyInkLight", base: Sn }
], $a = /* @__PURE__ */ new Set();
let rn = { ...Sn };
function Zc() {
  return rn;
}
function Oa(e) {
  rn = tu(e), hs();
  for (const t of $a) t(rn);
  return rn;
}
function $c(e) {
  return $a.add(e), () => $a.delete(e);
}
function Ir(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function eu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: yt(Ir(e.r, t.r), 0, 255),
    g: yt(Ir(e.g, t.g), 0, 255),
    b: yt(Ir(e.b, t.b), 0, 255),
    a: yt(Ir(e.a, t.a), 0, 1)
  };
}
function tu(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Sn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = eu(t[a], s) : r[a] = Ir(t[a], s);
  return r;
}
function Yt({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${lt(a, 3)})`;
}
function lt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Qs(e, t) {
  const r = 0.4 + yt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - yt(t, 0, 100) / 100) };
}
function Zs(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? yt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return yt(l ** (0.1 + yt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const nu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ru(e, t, r) {
  const a = yt(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, c = Math.min(r.shapeRadius, s, l), i = s - c, o = l - c, d = 8, f = [];
  for (let p = 0; p <= d; p++) {
    const w = p / d * (Math.PI / 2);
    f.push([c * Math.cos(w) ** (2 / a), c * Math.sin(w) ** (2 / a)]);
  }
  const _ = [], h = (p, w, y, g) => {
    let m = Math.atan2(p, -w);
    m < 0 && (m += Math.PI * 2);
    let T = Math.atan2(g, y);
    T < 0 && (T += Math.PI * 2);
    const z = lt(Zs(T, r), 3);
    _.push(`rgba(255, 255, 255, ${z}) ${lt(m / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -l, 0, 1);
  for (const [p, w, y] of nu)
    for (let g = 0; g <= d; g++) {
      const [m, T] = f[y ? d - g : g];
      h(p * (i + m), w * (o + T), p * m ** (a - 1), -w * T ** (a - 1));
    }
  return _.push(`rgba(255, 255, 255, ${lt(Zs(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function hs() {
  const e = rn, t = document.documentElement.style, r = Qs(e.refFresnelRange, e.refFresnelHardness), a = Qs(e.glareRange, e.glareHardness);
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
function au(e, t, r, a, s, l) {
  const c = Math.abs(e) - r + s, i = Math.abs(t) - a + s, o = Math.max(c, 0), d = Math.max(i, 0), f = l === 2 ? Math.hypot(o, d) : (o ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(c, i), 0) + f - s;
}
function su(e, t, r) {
  const a = e / 2, s = t / 2, l = yt(r.shapeRoundness, 2, 7), c = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), d = (h, p) => au(h - a, p - s, a, s, c, l), f = 256, _ = new Float32Array(f + 1);
  for (let h = 0; h <= f; h++) {
    const p = 1 - h / f, w = Math.asin(yt(p * p, 0, 1)), y = Math.asin(yt(Math.sin(w) / o, 0, 1));
    _[h] = Math.tan(w - y) * i;
  }
  return (h, p) => {
    const w = -d(h, p);
    if (w < 0 || w >= i) return null;
    const y = _[Math.round(w / i * f)];
    if (y === 0) return null;
    const g = 0.75, m = d(h + g, p) - d(h - g, p), T = d(h, p + g) - d(h, p - g), z = Math.hypot(m, T);
    if (z === 0) return null;
    const R = -y / z;
    return { dx: m * R, dy: T * R };
  };
}
function lu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), c = l.data, i = e * t, o = new Float32Array(i), d = new Float32Array(i);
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
  for (let h = 0; h < i; h++) {
    const p = h * 4;
    c[p] = 128 + yt(Math.round(o[h] * _), -127, 127), c[p + 1] = 128 + yt(Math.round(d[h] * _), -127, 127), c[p + 2] = 128, c[p + 3] = 255;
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
let Rr = null, ou = 0;
function iu() {
  if (Rr) return Rr;
  const e = document.createElementNS(Za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Rr = document.createElementNS(Za, "defs"), e.appendChild(Rr), document.body.appendChild(e), Rr;
}
function gn(e) {
  const t = `glass-refract-${++ou}`, r = document.createElementNS(Za, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), iu().appendChild(r);
  let a = 0, s = 0, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", rn.blurEdge ? "" : d), e.style.setProperty("--glass-post", rn.blurEdge ? d : "");
  }
  function _() {
    const m = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return m.endsWith("px") ? { ...rn, shapeRadius: Number.parseFloat(m) } : rn;
  }
  function h() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", ru(a, s, _()));
  }
  function p() {
    if (a < 2 || s < 2) return;
    const m = _(), T = lu(a, s, su(a, s, m)), z = m.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + ja(T.scale * (1 + z), Ca[0], "r") + ja(T.scale, Ca[1], "g") + ja(T.scale * (1 - z), Ca[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), o = i.map((R) => rn[R]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, p();
    }));
  }
  const y = new ResizeObserver(([m]) => {
    const T = m.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(m.contentRect.width), h: Math.round(m.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, h(), w());
  });
  y.observe(e);
  const g = $c(() => {
    h(), i.map((m) => rn[m]).join(" ") !== o ? w() : f();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), g(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const cu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function so(e) {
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
  const l = Or(s), c = l.indexOf(t);
  let i;
  if (e.key === "Home") i = l[0];
  else if (e.key === "End") i = l[l.length - 1];
  else {
    const [o, d] = cu[e.key] ?? [];
    if (!o) return;
    const f = t.closest("[data-row]");
    if (f && o === "x") i = Or(f)[Or(f).indexOf(t) + d];
    else if (f) {
      const _ = Or(f);
      i = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = l[c + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], h = _[_.indexOf(s) + d], p = h ? Or(h) : [];
      i = p.find((w) => w.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function Or(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function pa(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var uu = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), du = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function lo(e, t) {
  Xe(t, !0);
  let r = le(t, "items", 19, () => []), a = le(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  wt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(c, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), $t(() => {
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
  var o = du();
  Mt("pointerdown", jt, (f) => n(s) && !n(s).contains(f.target) && a()()), Mt("scroll", jt, () => a()()), Mt("blur", jt, () => a()()), Mt("keydown", jt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  Ke(o, 21, r, (f) => f.label, (f, _) => {
    var h = uu(), p = u(h), w = u(p);
    L(() => E(w, n(_).label)), Q("click", h, () => i(n(_))), S(f, h);
  }), Rn(o, (f) => b(s, f), () => n(s)), pn(o, (f) => gn?.(f)), L(() => d = ft(o, "", d, { left: `${n(l) ?? ""}px`, top: `${n(c) ?? ""}px` })), Q("keydown", o, function(...f) {
    so?.apply(this, f);
  }), Q("contextmenu", o, (f) => f.preventDefault()), va(1, o, () => pa, () => ({ duration: 140 })), va(2, o, () => pa, () => ({ duration: 90 })), S(e, o), Je();
}
nt(["keydown", "contextmenu", "click"]);
var fu = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><button class="menu">Back</button> <button class="menu go"> </button></footer></dialog>');
function Na(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(void 0);
  wt(() => n(r).showModal());
  var a = fu(), s = u(a), l = u(s), c = v(s, 2);
  ds(c, () => t.children);
  var i = v(c, 2), o = u(i), d = v(o, 2), f = u(d);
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
const Yn = 236, vu = 300, ga = 6, fr = 8, oo = 12, hu = 38, $s = 58, io = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function pu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: ao(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function gu(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = el(r, s, a, t)), s = [];
  }, c = pu(e);
  for (const i of new Set(c.map((o) => o.day))) {
    const o = c.filter((f) => f.day === i), d = o.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: i, top: a, height: $s, indices: d }), a += $s;
    for (const f of o) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (vr([_], t) < Yn * 0.8) {
        l();
        let w = [], y = !0;
        for (const g of f.items)
          w.push(g), vr([{ unit: f, items: w }], t) <= Yn && (a = el(r, [{ unit: f, items: w, first: y }], a, t), w = [], y = !1);
        w.length && (s = [{ unit: f, items: w, first: y }]), l();
        continue;
      }
      const h = vr(s, t), p = vr([...s, _], t);
      s.length && p < Yn && Yn / p > h / Yn && l(), s.push(_), vr(s, t) <= Yn && l();
    }
    l();
  }
  return { rows: r, height: a };
}
const Xn = (e) => e.unit.items.length > 1;
function co(e, t) {
  return Xn(e) || Xn(t) ? oo : ga;
}
function vr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= ga * (s.items.length - 1) + (Xn(s) ? fr * 2 : 0), l && (r -= co(e[l - 1], s));
    for (const c of s.items) a += io(c);
  }), a ? r / a : 1 / 0;
}
function el(e, t, r, a) {
  const s = vr(t, a), l = Math.round(s <= vu ? s : Yn), c = t.some(Xn), i = c ? t.some((h) => Xn(h) && h.first) ? hu : fr : 0, o = [], d = [];
  let f = 0;
  t.forEach((h, p) => {
    p && (f += co(t[p - 1], h));
    const w = f;
    if (Xn(h) && (f += fr), h.items.forEach((y, g) => {
      g && (f += ga);
      const m = Math.round(io(y) * l);
      o.push({ index: y.index, twin: y.twin, x: f, y: i, w: m, h: l }), f += m;
    }), Xn(h)) {
      f += fr;
      const { g: y, size: g } = h.unit;
      d.push({ g: y, size: g, x: w, w: f - w, h: i + l + fr, label: h.first });
    }
  });
  const _ = i + l + (c ? fr : 0);
  return e.push({ top: r, height: _, tiles: o, panels: d }), r + _ + (c ? oo : ga);
}
function _u(e, t, r) {
  const a = e.filter((o) => o.tiles).map((o) => o.tiles.filter((d) => d.index !== void 0)).filter((o) => o.length), s = a.findIndex((o) => o.some((d) => d.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const o = a.flat(), d = o.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return o[d]?.index ?? t;
  }
  const l = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const c = a[s].find((o) => o.index === t), i = (o) => o.x + o.w / 2;
  return l.reduce(
    (o, d) => Math.abs(i(d) - i(c)) < Math.abs(i(o) - i(c)) ? d : o
  ).index;
}
function tl(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const es = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function uo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const nl = (e, t, r) => {
  const a = uo(t);
  return t.filter((s) => es[e].has(s, a, r));
};
function fo(e) {
  try {
    const t = Uint8Array.from(atob(e), (B) => B.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, c = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, o = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, h = Math.max(3, _ ? o ? 5 : 7 : a & 7), p = Math.max(3, _ ? a & 7 : o ? 5 : 7);
    let w = o ? 6 : 5, y = 0;
    const g = (B, I, V) => {
      const J = [];
      for (let ne = 0; ne < I; ne++)
        for (let de = ne ? 0 : 1; de * I < B * (I - ne); de++) {
          const fe = t[w + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          J.push((fe / 7.5 - 1) * V);
        }
      return J;
    }, m = g(h, p, i), T = g(3, 3, d * 1.25), z = g(3, 3, f * 1.25), R = h / p, D = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), U = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), ae = document.createElement("canvas");
    ae.width = D, ae.height = U;
    const se = ae.getContext("2d"), C = se.createImageData(D, U), N = [], F = [];
    for (let B = 0, I = 0; B < U; B++)
      for (let V = 0; V < D; V++, I += 4) {
        let J = s, ne = l, de = c;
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
var bu = /* @__PURE__ */ A("<span> </span>"), mu = /* @__PURE__ */ A('<span class="gone svelte-1q5l86f"> </span>'), wu = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function yu(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    ha(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = wu();
  let s, l;
  var c = u(a), i = u(c), o = v(c, 2);
  Ke(o, 20, () => n(r), (p) => p, (p, w) => {
    var y = bu();
    let g;
    var m = u(y);
    L(
      (T) => {
        g = Pe(y, 1, "svelte-1q5l86f", null, g, T), E(m, w);
      },
      [
        () => ({ best: w === "Best", hint: w === ha(t.shot) })
      ]
    ), S(p, y);
  });
  var d = v(o, 2);
  {
    var f = (p) => {
      var w = mu(), y = u(w);
      L(() => E(y, t.shot.old ? "Turned down before" : "Discarded")), S(p, w);
    };
    G(d, (p) => {
      t.kept || p(f);
    });
  }
  var _ = v(d, 2), h = u(_);
  L(
    (p, w) => {
      s = Pe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Se(a, "data-shot", t.shot.s), l = ft(a, "", l, p), Se(c, "aria-label", t.shot.files[0]), Se(i, "src", w), Se(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), E(h, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${fo(t.shot.th)})` : null
      }),
      () => ro(t.shot)
    ]
  ), Q("contextmenu", a, function(...p) {
    t.onmenu?.apply(this, p);
  }), Q("click", c, function(...p) {
    t.onopen?.apply(this, p);
  }), Q("click", _, function(...p) {
    t.onflip?.apply(this, p);
  }), S(e, a), Je();
}
nt(["contextmenu", "click"]);
const vo = "photos.theme", ho = "dark";
function ps() {
  return document.documentElement.dataset.theme === "light" ? "light" : ho;
}
function ku() {
  const e = localStorage.getItem(vo), t = e === "dark" || e === "light" ? e : ho;
  return document.documentElement.dataset.theme = t, t;
}
function gs(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(vo, e), e;
}
var xu = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), Su = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button> <div class="middle svelte-1i8pk67"><!></div> <button class="menu round"> </button></div></div>');
function po(e, t) {
  Xe(t, !0);
  let r = le(t, "children", 3, void 0), a = le(t, "wide", 3, !1), s = le(t, "height", 15, 0), l = /* @__PURE__ */ X(Ue(ps()));
  var c = Su();
  let i;
  var o = u(c), d = u(o), f = v(d, 2), _ = u(f);
  {
    var h = (g) => {
      var m = Tn(), T = Fe(m);
      ds(T, r), S(g, m);
    }, p = (g) => {
      var m = xu();
      S(g, m);
    };
    G(_, (g) => {
      r() ? g(h) : g(p, -1);
    });
  }
  var w = v(f, 2), y = u(w);
  pn(o, (g) => gn?.(g)), Er(() => Br(o, "clientHeight", s)), L(() => {
    i = Pe(c, 1, "topbar svelte-1i8pk67", null, i, { wide: a() }), Se(w, "title", n(l) === "dark" ? "White background" : "Black background"), Se(w, "aria-label", n(l) === "dark" ? "White background" : "Black background"), E(y, n(l) === "dark" ? "☀" : "☾");
  }), Q("click", d, () => location.assign("/")), Q("click", w, () => b(l, gs(n(l) === "dark" ? "light" : "dark"), !0)), S(e, c), Je();
}
nt(["click"]);
var Eu = /* @__PURE__ */ A("<span> </span>"), Tu = /* @__PURE__ */ A('<span class="tag hint svelte-nogjv9"> </span>'), Mu = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Au = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Pu = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ru = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Ou = /* @__PURE__ */ A('<button>Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Cu = /* @__PURE__ */ A('<link rel="preload" as="image"/>'), ju = /* @__PURE__ */ A('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button>Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous">‹</button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next">›</button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Nu(e, t) {
  Xe(t, !0);
  const r = /* @__PURE__ */ Y(() => t.members[t.index]), a = /* @__PURE__ */ Y(() => t.members.map((Z, pe) => ({ item: Z, at: pe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ Y(() => t.members[t.index + 1]);
  var l = ju(), c = u(l), i = u(c), o = u(i), d = u(o), f = v(o, 2), _ = u(f), h = v(i, 2);
  {
    var p = (Z) => {
      var pe = Eu();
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
      var pe = Tu(), ge = u(pe);
      L((Te) => E(ge, Te), [() => ha(n(r))]), S(Z, pe);
    }, g = /* @__PURE__ */ Y(() => ha(n(r)));
    G(w, (Z) => {
      n(g) && Z(y);
    });
  }
  var m = v(w, 4), T = u(m), z = v(m, 2), R = v(c, 2);
  let D;
  var U = u(R), ae = v(U, 2);
  let se;
  var C = u(ae);
  mc(C, () => n(r).s, (Z) => {
    var pe = Mu();
    L((ge) => Se(pe, "src", ge), [() => Js(n(r))]), S(Z, pe);
  });
  var N = v(C, 2);
  {
    var F = (Z) => {
      var pe = Au();
      S(Z, pe);
    };
    G(N, (Z) => {
      n(r).twin && Z(F);
    });
  }
  var B = v(ae, 2);
  {
    var I = (Z) => {
      var pe = Pu(), ge = u(pe), Te = v(ge, 2), Re = u(Te);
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
    var Re = Ru();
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
      [() => ro(ge())]
    ), Q("click", Re, () => t.ongo(Te() - t.index)), S(Z, Re);
  });
  var de = v(ne, 2), fe = u(de);
  let ve;
  var ce = u(fe), j = v(fe, 2), oe = u(j), $ = v(oe), ie = u($), he = v(j, 2);
  {
    var K = (Z) => {
      var pe = Ou();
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
      var pe = Cu();
      L((ge) => Se(pe, "href", ge), [() => Js(n(s))]), S(Z, pe);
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
      () => Ja(ao(n(r))),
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
var Lu = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Iu = /* @__PURE__ */ A('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), zu = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Fu = /* @__PURE__ */ A('<div class="panel svelte-1bn1j5r"><!></div>'), Du = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), qu = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Bu = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Hu = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Wu = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Yu = /* @__PURE__ */ A('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Ku = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Uu = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"> </dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Gu = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl>'), Vu = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Xu(e, t) {
  Xe(t, !0);
  let r = le(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), l = /* @__PURE__ */ X(Ue({})), c = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), o = /* @__PURE__ */ X("all"), d = /* @__PURE__ */ X([]), f = /* @__PURE__ */ X(0), _ = /* @__PURE__ */ X(
    !1
    // no ring until a key has been used
  ), h = /* @__PURE__ */ X(!1), p = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ X([]), y = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ X(0), m = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), z = /* @__PURE__ */ X(56);
  const R = /* @__PURE__ */ Y(() => uo(n(s))), D = /* @__PURE__ */ Y(() => new Set([...n(R).values()].filter((k) => k.length > 1).map((k) => tl(k).s))), U = /* @__PURE__ */ Y(() => gu(n(d), n(g))), ae = /* @__PURE__ */ Y(() => n(U).rows.filter((k) => k.top + k.height > n(m) - a && k.top < n(m) + n(T) + a)), se = /* @__PURE__ */ Y(() => {
    const k = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const P of n(s))
      n(l)[P.s] ? (k.keeping += 1, k.bytes += P.bytes, P.k === "video" && (k.videos += 1)) : P.old || (k.discarding += 1);
    return k;
  }), C = /* @__PURE__ */ Y(() => Qa(n(se).keeping - n(se).videos, n(se).videos)), N = /* @__PURE__ */ Y(() => Object.keys(es).map((k) => [k, nl(k, n(s), n(l)).length]));
  async function F() {
    try {
      b(s, (await Ut.shots()).shots), b(l, Object.fromEntries(n(s).map((k) => [k.s, k.keep])), !0), B(n(o)), b(c, !0);
    } catch (k) {
      b(i, k.message, !0);
    }
  }
  $t(F);
  function B(k) {
    b(o, k, !0), b(d, nl(k, n(s), n(l))), b(f, 0), b(_, !1), scrollTo(0, 0);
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
        b(i, "");
      } catch (P) {
        await F(), b(i, `That was not saved. ${P.message}`);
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
    const P = tl(n(R).get(k));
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
    b(f, Math.min(Math.max(k, 0), n(d).length - 1), !0), b(_, !0), await da();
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
      !n(_) && !n(h) ? ce($()) : ce(_u(n(U).rows, n(f), P));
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
  var he = Vu();
  Mt("keydown", jt, j);
  var K = Fe(he);
  po(K, {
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
        var _e = /* @__PURE__ */ Y(() => _r(n(re), 2));
        let ye = () => n(_e)[0], me = () => n(_e)[1];
        var Ae = Tn(), Ce = Fe(Ae);
        {
          var Ie = (we) => {
            var Me = Lu();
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
        var ye = qu();
        let me;
        var Ae = u(ye);
        Ke(Ae, 17, () => n(P).panels, (Ie) => Ie.x, (Ie, we) => {
          var Me = Fu();
          let je;
          var dt = u(Me);
          {
            var Lt = (bt) => {
              var We = zu(), Ye = Fe(We), Pt = u(Ye), cn = v(Ye, 2);
              {
                var Tr = (un) => {
                  var Hn = Iu(), en = Fe(Hn), Ht = v(en, 2), Mr = v(Ht, 2);
                  Q("click", en, () => fe(n(we).g)), Q("click", Ht, () => de(n(we).g, !0)), Q("click", Mr, () => de(n(we).g, !1)), S(un, Hn);
                };
                G(cn, (un) => {
                  n(we).size > 1 && un(Tr);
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
              var We = Du();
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
                yu(bt, {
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
        var ye = Bu();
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
      var P = Hu(), H = u(P);
      L(() => E(H, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(k, P);
    };
    G(ge, (k) => {
      n(c) && !n(d).length && k(Te);
    });
  }
  var Re = v(ue, 2), Ne = u(Re);
  {
    var rt = (k) => {
      var P = Wu(), H = u(P);
      L(() => E(H, n(i) || r())), S(k, P);
    };
    G(Ne, (k) => {
      (n(i) || r()) && k(rt);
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
        lo(k, {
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
        Nu(k, {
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
            var re = Yu(), _e = u(re);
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
          var te = Ku();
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
          var te = Gu();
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
              var _e = /* @__PURE__ */ Y(() => _r(re, 2));
              let ye = () => n(_e)[0], me = () => n(_e)[1];
              var Ae = Uu(), Ce = Fe(Ae), Ie = u(Ce), we = v(Ce, 2), Me = u(we);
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
      Ee = ft(ue, "", Ee, { "padding-top": `${n(z) + 30}px` }), pe = ft(Z, "", pe, { height: `${n(U).height ?? ""}px` }), E(Be, k), Ge = Pe(Le, 1, "svelte-1bn1j5r", null, Ge, { some: n(se).discarding }), E(at, P), ct.disabled = !n(w).length, $e.disabled = !n(c), E(Ve, n(C) ? `Add ${n(C)}` : "Finish");
    },
    [
      () => qe(n(se).keeping),
      () => qe(n(se).discarding)
    ]
  ), zc("y", () => n(m), (k) => b(m, k, !0)), no("innerHeight", (k) => b(T, k, !0)), Br(Z, "clientWidth", (k) => b(g, k)), Q("click", ct, ne), Q("click", Ze, () => b(p, "keys")), Q("click", vt, () => b(p, "cancel")), Q("click", $e, () => b(p, "add")), S(e, he), Je();
}
nt(["click"]);
var Ju = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Qu = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Zu = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), $u = /* @__PURE__ */ A(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function ed(e, t) {
  Xe(t, !0);
  let r = le(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(Ue([])), l = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X("");
  async function o() {
    b(s, (await Ut.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  $t(() => {
    o();
    const D = setInterval(o, 4e3);
    return () => clearInterval(D);
  });
  async function d() {
    b(l, !0), b(i, "");
    try {
      b(a, (await Ut.pick()).path ?? n(a), !0);
    } catch (D) {
      b(i, D.message, !0);
    } finally {
      b(l, !1);
    }
  }
  async function f(D) {
    b(c, !0), await t.onscan(D), b(c, !1);
  }
  var _ = $u(), h = v(u(_), 4);
  Ke(
    h,
    17,
    () => n(s),
    (D) => D.path,
    (D, U) => {
      var ae = Ju(), se = v(u(ae), 2), C = u(se), N = v(C), F = u(N), B = v(se, 2), I = u(B);
      L(
        (V) => {
          ae.disabled = n(c), E(C, `${(n(U).label || "Card") ?? ""} `), E(F, n(U).path), E(I, `${V ?? ""} on it`);
        },
        [() => xt(n(U).used)]
      ), Q("click", ae, () => f(n(U).path)), S(D, ae);
    },
    (D) => {
      var U = Qu();
      S(D, U);
    }
  );
  var p = v(h, 2), w = u(p);
  Ci(w);
  var y = v(w, 2), g = u(y), m = v(y, 2), T = u(m), z = v(p, 2);
  {
    var R = (D) => {
      var U = Zu(), ae = u(U);
      L(() => E(ae, n(i) || r())), S(D, U);
    };
    G(z, (D) => {
      (n(i) || r()) && D(R);
    });
  }
  L(
    (D) => {
      y.disabled = n(l), E(g, n(l) ? "Choosing…" : "Browse…"), m.disabled = D, E(T, n(c) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(c)]
  ), Mt("submit", p, (D) => {
    D.preventDefault(), f(n(a));
  }), to(w, () => n(a), (D) => b(a, D)), Q("click", y, d), S(e, _), Je();
}
nt(["click"]);
var td = /* @__PURE__ */ A('<p class="source mono svelte-1p70u5a"> </p>'), nd = /* @__PURE__ */ A("<p>Cancelling…</p>"), rd = /* @__PURE__ */ A('<span class="figures svelte-1p70u5a"> </span>'), ad = /* @__PURE__ */ A('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), sd = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), ld = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), od = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), id = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button>Stop</button></footer>'), cd = /* @__PURE__ */ A("<button>Cancel this import</button>"), ud = /* @__PURE__ */ A('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), dd = /* @__PURE__ */ A('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), fd = /* @__PURE__ */ A('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function vd(e, t) {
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), c = /* @__PURE__ */ Y(() => t.batch?.progress ?? null), i = /* @__PURE__ */ Y(() => n(l).indexOf(n(c)?.step)), o = /* @__PURE__ */ Y(() => n(c)?.step === "reading" || n(c)?.step === "copying"), d = (R) => n(o) ? xt(R) : qe(R), f = /* @__PURE__ */ Y(() => n(c)?.total ? Math.min(n(c).done / n(c).total, 1) : null);
  var _ = fd(), h = u(_), p = u(h), w = u(p), y = v(p, 2);
  {
    var g = (R) => {
      var D = td(), U = u(D);
      L(() => E(U, t.batch.source)), S(R, D);
    };
    G(y, (R) => {
      t.batch && R(g);
    });
  }
  var m = v(h, 2);
  {
    var T = (R) => {
      var D = nd();
      S(R, D);
    }, z = (R) => {
      var D = dd(), U = Fe(D);
      Ke(U, 22, () => n(l), (B) => B, (B, I, V) => {
        var J = sd(), ne = Fe(J);
        let de;
        var fe = u(ne), ve = u(fe), ce = v(fe, 2), j = u(ce), oe = v(ce, 2);
        {
          var $ = (K) => {
            var ue = rd(), Ee = u(ue);
            L((Z, pe) => E(Ee, `${Z ?? ""} of ${pe ?? ""}`), [
              () => d(n(c).done),
              () => d(n(c).total)
            ]), S(K, ue);
          };
          G(oe, (K) => {
            n(V) === n(i) && n(c).total && K($);
          });
        }
        var ie = v(ne, 2);
        {
          var he = (K) => {
            var ue = ad(), Ee = Fe(ue);
            let Z;
            var pe = u(Ee);
            let ge;
            var Te = v(Ee, 2), Re = u(Te);
            L(
              (Ne) => {
                Z = Pe(Ee, 1, "track svelte-1p70u5a", null, Z, { unknown: n(f) === null }), ge = ft(pe, "", ge, { width: `${(n(f) ?? 0.3) * 100}%` }), E(Re, `${Ne ?? ""} `);
              },
              [() => Wc(n(c).left)]
            ), S(K, ue);
          };
          G(ie, (K) => {
            n(V) === n(i) && t.running && K(he);
          });
        }
        L(() => {
          de = Pe(ne, 1, "svelte-1p70u5a", null, de, { done: n(V) < n(i), now: n(V) === n(i) }), E(ve, n(V) < n(i) ? "✓" : ""), E(j, r[I]);
        }), S(B, J);
      });
      var ae = v(U, 2);
      {
        var se = (B) => {
          var I = od(), V = u(I), J = u(V), ne = u(J), de = v(J), fe = u(de), ve = v(V, 2);
          Ke(ve, 17, () => a, ([ce, j]) => ce, (ce, j) => {
            var oe = /* @__PURE__ */ Y(() => _r(n(j), 2));
            let $ = () => n(oe)[0], ie = () => n(oe)[1];
            var he = Tn(), K = Fe(he);
            {
              var ue = (Ee) => {
                var Z = ld(), pe = u(Z), ge = u(pe), Te = v(pe), Re = u(Te);
                L(
                  (Ne) => {
                    Pe(Z, 1, Ac($()), "svelte-1p70u5a"), E(ge, Ne), E(Re, ie());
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
          var I = id(), V = v(u(I), 2);
          Q("click", V, function(...J) {
            t.onstop?.apply(this, J);
          }), S(B, I);
        }, F = (B) => {
          var I = ud(), V = Fe(I), J = u(V), ne = v(V, 2), de = u(ne), fe = v(de, 2);
          {
            var ve = (ce) => {
              var j = cd();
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
var hd = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), pd = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), gd = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function _d(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ X(Ue(localStorage.getItem(s)));
  const c = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), i = /* @__PURE__ */ Y(() => !n(c) || n(c).phase === "done" && n(l) === n(c).created_at ? "start" : n(c).phase);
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
  $t(() => {
    document.title = "Add photos";
    let y = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), y = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(y);
  });
  function f() {
    b(l, n(c).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = Tn(), h = Fe(_);
  {
    var p = (y) => {
      {
        let g = /* @__PURE__ */ Y(() => n(r).error || n(a));
        Xu(y, {
          get batch() {
            return n(c);
          },
          onadd: () => d(Ut.add),
          oncancel: () => d(Ut.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, w = (y) => {
      var g = gd(), m = Fe(g);
      po(m, {});
      var T = v(m, 2), z = u(T);
      {
        var R = (C) => {
          var N = hd(), F = u(N);
          L(() => E(F, n(a) || "Loading…")), S(C, N);
        }, D = (C) => {
          var N = pd();
          S(C, N);
        }, U = (C) => {
          {
            let N = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            ed(C, {
              onscan: (F) => d(() => Ut.scan(F)),
              get error() {
                return n(N);
              }
            });
          }
        }, ae = (C) => {
          Jc(C, {
            get batch() {
              return n(c);
            },
            onread: f
          });
        }, se = (C) => {
          {
            let N = /* @__PURE__ */ Y(() => n(i) === "start" ? null : n(c)), F = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            vd(C, {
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
              oncontinue: () => d(() => n(i) === "adding" ? Ut.add() : Ut.scan()),
              oncancel: () => d(Ut.drop)
            });
          }
        };
        G(z, (C) => {
          n(r) === null ? C(R) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? C(U, 2) : n(i) === "done" && !n(r).running ? C(ae, 3) : C(se, -1) : C(D, 1);
        });
      }
      S(y, g);
    };
    G(h, (y) => {
      n(i) === "review" && !n(r).running ? y(p) : y(w, -1);
    });
  }
  S(e, _), Je();
}
const xr = "G:\\photos", rl = [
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
      value: t ? `${xr}\\${t}\\${e.key}` : `${xr}\\${e.key}`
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
function go(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = xr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function _s(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function bd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function md(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function _o(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && md(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var wd = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), yd = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), kd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), xd = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Sd = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Ed = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), Td = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Md(e, t) {
  Xe(t, !0);
  let r = le(t, "counts", 3, null), a = le(t, "files", 3, null), s = le(t, "filesAt", 3, null), l = le(t, "stale", 3, !1), c = le(t, "candidate", 3, null), i = le(t, "busy", 3, !1);
  const o = /* @__PURE__ */ Y(() => r() && c() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = Td(), f = u(d);
  let _;
  var h = v(u(f), 2);
  {
    var p = (C) => {
      var N = yd(), F = Fe(N), B = u(F), I = u(B), V = v(B, 2), J = u(V), ne = v(V, 4), de = u(ne), fe = v(ne, 2), ve = u(fe), ce = v(F, 2);
      {
        var j = (oe) => {
          var $ = wd(), ie = v(u($), 2), he = u(ie), K = v(ie, 2), ue = u(K), Ee = v(K, 4), Z = u(Ee), pe = v(Ee, 2), ge = u(pe), Te = v(pe, 2), Re = u(Te);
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
          c() && oe(j);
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
      var N = kd();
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
      var N = xd();
      S(C, N);
    };
    G(R, (C) => {
      l() && a() && a() !== "loading" && C(D);
    });
  }
  var U = v(m, 2);
  {
    var ae = (C) => {
      var N = Sd(), F = Fe(N);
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
      var N = Ed(), F = u(N);
      L(() => E(F, a() === "loading" ? "counting…" : "not counted yet")), S(C, N);
    };
    G(U, (C) => {
      a() && a() !== "loading" ? C(ae) : C(se, -1);
    });
  }
  L(() => {
    _ = Pe(f, 1, "block svelte-1vgp6n7", null, _, { busy: i() }), g = Pe(y, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), T.disabled = a() === "loading", E(z, a() === "loading" ? "counting…" : "recount");
  }), Q("click", T, function(...C) {
    t.onfiles?.apply(this, C);
  }), S(e, d), Je();
}
nt(["click"]);
let al = "";
var Ad = /* @__PURE__ */ A('<span class="badge"> </span>'), Pd = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Rd = /* @__PURE__ */ A('<button class="link">Clear</button>'), Od = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Cd = /* @__PURE__ */ A('<span class="n"> </span>'), jd = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Nd = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Ld = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Id = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function zd(e, t) {
  Xe(t, !0);
  let r = le(t, "dimensions", 19, () => []), a = le(t, "filters", 19, () => ({})), s = le(t, "photos", 3, null), l = le(t, "onfilter", 3, () => {
  }), c = le(t, "onclear", 3, () => {
  });
  const i = 12;
  let o = /* @__PURE__ */ X(Ue(al)), d = /* @__PURE__ */ X("");
  const f = (N) => a()[N] ?? [], _ = /* @__PURE__ */ Y(() => r().some((N) => f(N.name).length > 0)), h = /* @__PURE__ */ Y(() => r().find((N) => N.name === n(o)) ?? r().find((N) => f(N.name).length > 0) ?? r()[0]), p = /* @__PURE__ */ Y(() => n(d).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ Y(() => (n(h)?.options ?? []).filter((N) => n(p).every((F) => N.label.toLowerCase().includes(F))));
  function y(N) {
    b(o, al = N, !0), b(d, "");
  }
  function g(N) {
    const F = f(n(h).name);
    l()(n(h).name, F.includes(N) ? F.filter((B) => B !== N) : [...F, N]);
  }
  var m = Id(), T = Fe(m), z = u(T);
  Ke(z, 21, r, (N) => N.name, (N, F) => {
    const B = /* @__PURE__ */ Y(() => f(n(F).name).length);
    var I = Pd();
    let V;
    var J = u(I), ne = u(J), de = v(J, 2);
    {
      var fe = (ve) => {
        var ce = Ad(), j = u(ce);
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
      var F = Ld(), B = u(F), I = u(B), V = u(I), J = v(I, 2);
      {
        var ne = (j) => {
          var oe = Rd();
          Q("click", oe, () => l()(n(h).name, [])), S(j, oe);
        }, de = /* @__PURE__ */ Y(() => f(n(h).name).length);
        G(J, (j) => {
          n(de) && j(ne);
        });
      }
      var fe = v(B, 2);
      {
        var ve = (j) => {
          var oe = Od();
          L(() => Se(oe, "aria-label", `Search ${n(h).title ?? ""}`)), to(oe, () => n(d), ($) => b(d, $)), S(j, oe);
        };
        G(fe, (j) => {
          n(h).options.length > i && j(ve);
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
          var ie = jd();
          let he;
          var K = v(u(ie), 2), ue = u(K), Ee = v(K, 2);
          {
            var Z = (pe) => {
              var ge = Cd(), Te = u(ge);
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
          var oe = Nd(), $ = u(oe);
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
  ), Q("click", C, () => c()()), S(e, m), Je();
}
nt(["click"]);
var Fd = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function La(e, t) {
  Xe(t, !0);
  let r = le(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  $t(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Fd();
  let l;
  var c = u(s);
  ds(c, () => t.children), Rn(s, (i) => b(a, i), () => n(a)), pn(s, (i) => gn?.(i)), L(() => {
    Se(s, "aria-label", t.label), l = ft(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    so?.apply(this, i);
  }), va(1, s, () => pa, () => ({ duration: 180 })), va(2, s, () => pa, () => ({ duration: 110 })), S(e, s), Je();
}
nt(["keydown"]);
const bo = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ia = { on: !0, look: bs[0].value, level: null };
function Dd(e) {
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
function qd() {
  return Dd(localStorage.getItem(bo));
}
function sl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(bo, JSON.stringify(a)), a;
}
function Bd(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ll(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Hd = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Wd = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Yd = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Kd = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Ud = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Gd = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Vd = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Xd(e, t) {
  Xe(t, !0);
  let r = le(t, "offered", 3, null), a = le(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(t, "none", 3, !1), l = le(t, "onstack", 3, () => {
  });
  const c = /* @__PURE__ */ Y(() => r()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? r()?.default);
  let o = /* @__PURE__ */ X(null);
  function d(z) {
    const R = { ...t.stacking, ...z };
    a().stacks > 0 ? b(o, R, !0) : l()(R);
  }
  function f(z) {
    z !== n(i) && d({ level: z === r().default ? null : z });
  }
  var _ = Vd(), h = u(_), p = v(u(h), 2);
  let w;
  var y = v(h, 2);
  {
    var g = (z) => {
      var R = Ud(), D = Fe(R), U = v(u(D), 2);
      Ke(U, 21, () => bs, (F) => F.value, (F, B) => {
        var I = Hd();
        let V;
        var J = u(I), ne = v(J);
        L(() => {
          V = Pe(I, 1, "look svelte-qfl0n1", null, V, { on: t.stacking.look === n(B).value }), Se(I, "aria-checked", t.stacking.look === n(B).value), Pe(J, 1, `mini ${n(B).value ?? ""}`, "svelte-qfl0n1"), E(ne, ` ${n(B).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(B).value })), S(F, I);
      });
      var ae = v(D, 2);
      {
        var se = (F) => {
          var B = Yd(), I = v(u(B), 2);
          Ke(I, 21, () => n(c), (V) => V.value, (V, J) => {
            var ne = Wd();
            let de;
            var fe = u(ne);
            L(() => {
              de = Pe(ne, 1, "segment svelte-qfl0n1", null, de, { on: n(J).value === n(i) }), Se(ne, "aria-checked", n(J).value === n(i)), E(fe, n(J).label);
            }), Q("click", ne, () => f(n(J).value)), S(V, ne);
          }), S(F, B);
        };
        G(ae, (F) => {
          n(c).length && F(se);
        });
      }
      var C = v(ae, 2);
      {
        var N = (F) => {
          var B = Kd();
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
      var R = Gd(), D = u(R), U = u(D), ae = v(D, 2), se = u(ae), C = v(se, 2);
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
var ol = /* @__PURE__ */ A('<span class="badge"> </span>'), Jd = /* @__PURE__ */ A("Filters<!>", 1), Qd = /* @__PURE__ */ A("Stacks<!>", 1), Zd = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), $d = /* @__PURE__ */ A('<span class="spin svelte-zne36e" aria-label="loading"></span>'), ef = /* @__PURE__ */ A('<button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), tf = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), nf = /* @__PURE__ */ A('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), rf = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), af = /* @__PURE__ */ A('<button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button>', 1), sf = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), lf = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), of = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), cf = /* @__PURE__ */ A('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), uf = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass lifts tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass lifts bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function df(e, t) {
  Xe(t, !0);
  const r = (x, q = fn, k) => {
    let P = /* @__PURE__ */ rs(() => Go(k?.(), !1));
    var H = Zd();
    let te;
    var W = u(H);
    {
      var re = (me) => {
        var Ae = En();
        L(() => E(Ae, n(de))), S(me, Ae);
      }, _e = (me) => {
        var Ae = Jd(), Ce = v(Fe(Ae));
        {
          var Ie = (we) => {
            var Me = ol(), je = u(Me);
            L(() => E(je, n(fe))), S(we, Me);
          };
          G(Ce, (we) => {
            n(fe) && we(Ie);
          });
        }
        S(me, Ae);
      }, ye = (me) => {
        var Ae = Qd(), Ce = v(Fe(Ae));
        {
          var Ie = (we) => {
            var Me = ol(), je = u(Me);
            L((dt) => E(je, dt), [() => qe(i())]), S(we, Me);
          };
          G(Ce, (we) => {
            c().on && i() !== null && we(Ie);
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
  let a = le(t, "facets", 3, null), s = le(t, "filters", 19, () => ({})), l = le(t, "sort", 3, "newest"), c = le(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = le(t, "total", 3, null), o = le(t, "tiles", 3, null), d = le(t, "loading", 3, !1), f = le(t, "day", 3, null), _ = le(t, "selecting", 3, !1), h = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = le(t, "onfilter", 3, () => {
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
  const V = /* @__PURE__ */ Y(() => o() ?? i()), J = /* @__PURE__ */ Y(() => (a()?.dimensions ?? []).filter((x) => x.options.length > 0 || s()[x.name]?.length)), ne = /* @__PURE__ */ Y(() => a()?.sorts ?? []), de = /* @__PURE__ */ Y(() => n(ne).find((x) => x.value === l())?.label ?? l()), fe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((x, q) => x + q.length, 0)), ve = /* @__PURE__ */ Y(() => n(J).flatMap((x) => (s()[x.name] ?? []).map((q) => ({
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
  }), $t(() => {
    const x = new ResizeObserver(([q]) => {
      const k = Math.round(q.borderBoxSize?.[0]?.blockSize ?? q.contentRect.height);
      document.documentElement.style.setProperty("--header-h", k + "px");
    });
    return x.observe(n(F)), () => {
      x.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Z = uf();
  Mt("keydown", jt, K), Mt("pointerdown", jt, ue), Mt("focusin", jt, Ee);
  var pe = Fe(Z), ge = u(pe), Te = u(ge), Re = u(Te), Ne = u(Re), rt = v(Re, 2), Oe = u(rt), xe = v(rt, 2);
  {
    var be = (x) => {
      var q = $d();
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
      var q = ef(), k = Fe(q), P = v(k, 2), H = u(P), te = v(H, 2), W = u(te), re = u(W), _e = v(W, 2), ye = u(_e), me = v(te, 2), Ae = v(P, 2);
      r(Ae, () => "stacks", () => c().on), L(
        (Ce, Ie, we, Me) => {
          Se(H, "title", Ce), H.disabled = !f().previous, E(re, Ie), E(ye, we), Se(me, "title", Me), me.disabled = !f().next;
        },
        [
          () => f().previous ? pr(f().previous) : "No earlier photos",
          () => pr(f().day),
          () => pr(f().day, "short"),
          () => f().next ? pr(f().next) : "No later photos"
        ]
      ), Q("click", k, () => T()()), Q("click", H, () => m()(f().previous)), Q("click", me, () => m()(f().next)), S(x, q);
    }, ct = (x) => {
      var q = rf(), k = u(q);
      r(k, () => "sort");
      var P = v(k, 2);
      r(P, () => "filters", () => n(fe) > 0);
      var H = v(P, 2);
      r(H, () => "stacks", () => c().on);
      var te = v(H, 2);
      let W;
      var re = v(te, 2);
      {
        var _e = (ye) => {
          var me = nf(), Ae = u(me);
          Ke(Ae, 17, () => n(ve), (Ie) => Ie.dimension + " " + Ie.value, (Ie, we) => {
            var Me = tf(), je = u(Me), dt = u(je);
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
      var q = af(), k = Fe(q), P = v(k, 2);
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
          var P = lf();
          Ke(P, 21, () => n(ne), (H) => H.value, (H, te) => {
            var W = sf();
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
          zd(q, {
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
            let P = /* @__PURE__ */ Y(() => a()?.stacking), H = /* @__PURE__ */ Y(() => !d() && i() !== null && i() === o());
            Xd(q, {
              get stacking() {
                return c();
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
      var q = cf(), k = u(q), P = u(k), H = u(P), te = v(P, 2), W = u(te), re = v(te, 2), _e = u(re), ye = v(re, 2), me = u(ye), Ae = v(k, 2);
      {
        var Ce = (Me) => {
          var je = of();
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
  ), Q("click", Ze, () => b(N, gs(n(N) === "dark" ? "light" : "dark"), !0)), Br(Be, "clientWidth", (x) => b(B, x)), S(e, Z), Je();
}
nt(["click"]);
function ff(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function vf(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function hf(e) {
  return { action: "remove", photos: [e.s] };
}
function pf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function gf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Vt = 4, _a = 220, _f = 340, Bn = {
  solitaire: { steps: [22, 12, 7, 4], lean: 0 },
  framed: { steps: [22, 13, 8], lean: 0 },
  deck: { steps: [17, 10, 6, 4, 2], lean: 0.5 }
}, ms = globalThis.localStorage?.getItem("photos.variant");
ms === "slim" && (Bn.deck = { steps: [6, 4, 2, 1], lean: 0.8, open: 3 });
ms === "tuck" && (Bn.deck = { steps: [13, 8, 5, 3, 2], lean: 0.5, tuck: !0, open: 3 });
ms === "even" && (Bn.deck = { steps: [5, 3, 2], lean: 0.9, gap: 14, open: 3 });
const mo = 8;
function il(e) {
  const t = Bn[e];
  if (!t) return { gap: Vt, row: Vt, lead: 0 };
  const r = t.steps.reduce((s, l) => s + l, 0), a = t.gap ?? Vt;
  return t.tuck ? { gap: a, row: a, lead: 0 } : { gap: a, row: Math.max(a, r + (t.open ?? mo) + 2), lead: r };
}
function cl(e, t) {
  const r = Bn[e];
  return r?.tuck ? r.steps.slice(0, Math.max(0, (t.m?.length ?? 0) - 1)).reduce((a, s) => a + s, 0) : 0;
}
function Hr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function bf(e, t, r, a, s, l = Vt, c = () => 0) {
  let i = t;
  for (; i < e.length; ) {
    let o = i, d = 0, f = 0, _ = 1 / 0;
    for (; o < e.length && (d += Hr(e[o]), f += Hr(e[o]) * c(e[o]), o++, _ = (r - l * (o - i - 1) + f) / d, !(_ <= _a)); )
      ;
    if (_ > _a && !a) break;
    s(i, o, Math.round(Math.min(_, _f))), i = o;
  }
  return i;
}
function wo(e, t, r, a = Vt, s = () => 0) {
  const l = [];
  let c = 0;
  for (let i = e.from; i < e.to; i++) {
    const o = i === e.to - 1, d = s(t[i]), f = o ? r - c : Math.round(Hr(t[i]) * (e.height - d));
    l.push({ index: i, x: c, w: f, dy: d }), c += f + a;
  }
  return l;
}
function mf(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function wf(e, t, r, a) {
  const { steps: s, lean: l, open: c = mo } = Bn[e], i = Math.min(l, r * 0.1 / s.reduce((d, f) => d + f, 0));
  let o = 0;
  return s.slice(0, t).map((d, f) => {
    o += d;
    const _ = 1 - 2 * o * i / r, h = (p) => ({ y: -p - a * (1 - _) / 2, s: _ });
    return { rest: h(o), open: h(o + c * (f + 1) / t) };
  });
}
function ul(e, t, r, a) {
  const s = ra(e, a.top, a.bottom);
  if (!s) return [];
  const l = [];
  for (let c = s[0]; c <= s[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const o of wo(i, t, r))
        o.x <= a.right && o.x + o.w >= a.left && l.push(o.index);
  }
  return l;
}
function ra(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const c = a + s >> 1;
    e[c].top + e[c].height < t ? a = c + 1 : s = c;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const c = a + s + 1 >> 1;
    e[c].top <= r ? a = c : s = c - 1;
  }
  return [l, Math.max(l, a)];
}
var yf = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt=""/>'), kf = /* @__PURE__ */ A('<span class="is svelte-5g1i2z">Cover</span>'), xf = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Sf = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Ef = /* @__PURE__ */ A('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Tf = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Mf = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Af = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Pf(e, t) {
  Xe(t, !0);
  let r = le(t, "frames", 19, () => []), a = le(t, "cover", 3, null), s = le(t, "origin", 3, null), l = le(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = le(t, "caption", 3, async () => null), i = le(t, "onsameday", 3, null), o = le(t, "name", 3, null), d = le(t, "onfix", 3, () => {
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
      Ae += Hr(W[Ce]), Ae * _e + Vt * (Ce - me) >= re && (ye.push({ from: me, to: Ce + 1, sum: Ae }), me = Ce + 1, Ae = 0);
    return me < W.length && ye.push({ from: me, to: W.length, sum: Ae }), ye;
  }
  function ve(W, re, _e) {
    return W.map((ye, me) => {
      const Ae = (re - Vt * (ye.to - ye.from - 1)) / ye.sum;
      return me === W.length - 1 && Ae > _e ? _e : Ae;
    });
  }
  function ce(W, re, _e) {
    return ve(W, re, _e).reduce((ye, me) => ye + me, 0) + Vt * (W.length - 1);
  }
  function j(W, re, _e) {
    let ye = B, me = Math.max(B, _e);
    for (let Me = 0; Me < I; Me++) {
      const je = (ye + me) / 2;
      ce(fe(W, re, je), re, je) <= _e ? ye = je : me = je;
    }
    const Ae = fe(W, re, ye), Ce = ve(Ae, re, ye), Ie = [];
    let we = (_e - (Ce.reduce((Me, je) => Me + je, 0) + Vt * (Ae.length - 1))) / 2;
    return Ae.forEach((Me, je) => {
      const dt = Ce[je], Lt = [];
      for (let Ye = Me.from; Ye < Me.to; Ye++) Lt.push(Hr(W[Ye]) * dt);
      const bt = Lt.reduce((Ye, Pt) => Ye + Pt, 0) + Vt * (Lt.length - 1);
      let We = (re - bt) / 2;
      for (const Ye of Lt)
        Ie.push({
          x: Math.round(We),
          y: Math.round(we),
          w: Math.round(Ye),
          h: Math.round(dt)
        }), We += Ye + Vt;
      we += dt + Vt;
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
        const _e = await c()(W);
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
  $t(() => (n(N)?.focus(), Z(), () => {
    clearTimeout(Ee), clearTimeout(Te);
  }));
  var be = Af();
  Mt("keydown", jt, rt), Mt("pointerdown", jt, Oe), Mt("pointermove", jt, Z);
  let Be;
  ft(be, "", {}, { "--leave": "220ms" });
  var Le = u(be);
  let Ge;
  Ke(Le, 23, r, (W) => W.id, (W, re, _e) => {
    var ye = Ef();
    let me, Ae;
    var Ce = u(ye), Ie = u(Ce);
    {
      var we = (We) => {
        var Ye = yf();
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
        var Ye = Sf();
        let Pt;
        var cn = u(Ye);
        {
          var Tr = (en) => {
            var Ht = kf();
            S(en, Ht);
          }, un = (en) => {
            var Ht = xf();
            L(() => Ht.disabled = f()), Q("click", Ht, () => d()("cover", n(re))), S(en, Ht);
          };
          G(cn, (en) => {
            n(_e) === n(C) ? en(Tr) : en(un, -1);
          });
        }
        var Hn = v(cn, 2);
        L(() => {
          Pt = Pe(Ye, 1, "tools svelte-5g1i2z", null, Pt, { small: n(de)[n(_e)].w < 236 }), Hn.disabled = f();
        }), Q("click", Hn, () => d()("remove", n(re))), S(We, Ye);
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
      var re = Tf(), _e = v(u(re)), ye = u(_e);
      L(
        (me) => {
          re.disabled = !n(he)?.day, E(ye, me);
        },
        [() => n(he)?.day ? qe(n(he).count) : ""]
      ), Q("click", re, () => i()(a())), S(W, re);
    };
    G($e, (W) => {
      i() && W(Ve);
    });
  }
  var Qe = v($e, 2), St = v(Qe, 2);
  {
    var ht = (W) => {
      var re = Mf(), _e = u(re);
      L(() => {
        re.disabled = f(), E(_e, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", re, () => d()("reset")), S(W, re);
    }, Et = /* @__PURE__ */ Y(() => o() && (r().length > 1 || gf(o())));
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
      () => n(he)?.day ? pr(n(he).day, n(U) ? "short" : "long") : ""
    ]
  ), Q("click", Qe, () => xe(r()[Math.max(0, n(C))])), Q("click", q, () => Ne(-1)), Q("click", te, () => Ne(1)), Br(be, "clientWidth", (W) => b(m, W)), Br(be, "clientHeight", (W) => b(T, W)), S(e, be), Je();
}
nt(["click"]);
var Rf = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Of = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Cf = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), jf = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Nf = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Lf(e, t) {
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
  var c = Nf(), i = u(c), o = u(i), d = v(i, 2);
  {
    var f = (p) => {
      var w = Rf(), y = u(w);
      L(() => E(y, n(s))), S(p, w);
    }, _ = (p) => {
      var w = Tn(), y = Fe(w);
      {
        var g = (T) => {
          var z = Of(), R = v(u(z), 2);
          L(
            (D) => E(R, ` above are formats the header
        reader cannot measure (${D ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), S(T, z);
        }, m = (T) => {
          var z = Cf(), R = u(z), D = u(R), U = v(R, 2), ae = u(U);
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
      var w = jf(), y = u(w);
      L(() => E(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), S(p, w);
    };
    G(d, (p) => {
      n(s) ? p(f) : n(r) ? p(_, 1) : p(h, -1);
    });
  }
  L(() => {
    i.disabled = n(a), E(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", i, l), S(e, c), Je();
}
nt(["click"]);
var If = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), zf = /* @__PURE__ */ A('<pre class="svelte-1xjbga"> </pre>'), Ff = /* @__PURE__ */ A('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Df = /* @__PURE__ */ A(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), qf = /* @__PURE__ */ A('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Bf = /* @__PURE__ */ A('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Hf = /* @__PURE__ */ A(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Wf = /* @__PURE__ */ A('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Yf = /* @__PURE__ */ A(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Kf(e, t) {
  Xe(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ Y(() => n(r)?.state === "running"), i = /* @__PURE__ */ Y(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const T = await tt.rebuildStatus();
      b(r, T, !0), b(s, null), T.state === "done" && T.started_at !== n(l) && (b(l, T.started_at, !0), t.oncomplete?.());
    } catch (T) {
      b(s, String(T), !0);
    }
  }
  $t(() => {
    o();
  }), wt(() => {
    if (!n(c)) return;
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
  var _ = Yf();
  Mt("keydown", jt, f);
  var h = Fe(_), p = u(h), w = u(p), y = v(p, 2), g = v(h, 2);
  {
    var m = (T) => {
      var z = Wf(), R = Fe(z), D = v(R, 2), U = u(D), ae = v(u(U), 4), se = u(ae), C = v(ae, 2), N = v(U, 2);
      {
        var F = (ve) => {
          var ce = If(), j = u(ce);
          L(() => E(j, n(s))), S(ve, ce);
        };
        G(N, (ve) => {
          n(s) && ve(F);
        });
      }
      var B = v(N, 2);
      Ke(B, 17, () => n(r)?.steps ?? [], kn, (ve, ce) => {
        var j = Ff();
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
            var xe = zf(), be = u(xe);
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
          var ce = Df(), j = Fe(ce), oe = u(j);
          L(() => E(oe, n(r).error)), S(ve, ce);
        }, J = (ve) => {
          var ce = qf();
          S(ve, ce);
        }, ne = (ve) => {
          var ce = Bf();
          S(ve, ce);
        };
        G(I, (ve) => {
          n(r)?.state === "failed" ? ve(V) : n(r)?.state === "done" ? ve(J, 1) : n(c) && ve(ne, 2);
        });
      }
      var de = v(I, 2);
      {
        var fe = (ve) => {
          var ce = Hf(), j = v(u(ce), 6), oe = u(j);
          L(() => E(oe, `python -m photolib.restore_state ${n(i) ?? ""}`)), S(ve, ce);
        };
        G(de, (ve) => {
          n(i) && ve(fe);
        });
      }
      L(() => E(se, `${n(r)?.seconds ?? 0 ?? ""}s`)), Q("click", R, () => b(a, !1)), Q("click", C, () => b(a, !1)), S(T, z);
    };
    G(g, (T) => {
      n(a) && T(m);
    });
  }
  L(() => {
    p.disabled = n(c), E(w, n(c) ? "applying…" : "Apply to grid"), y.disabled = !n(r) || n(r).state === "idle";
  }), Q("click", p, d), Q("click", y, () => b(a, !0)), S(e, _), Je();
}
nt(["click"]);
var Uf = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), dl = /* @__PURE__ */ A("<option> </option>"), Gf = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Vf = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Xf = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), Jf = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function Qf(e, t) {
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
  }, c = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ Y(() => r() ? l[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null");
  function d(y, g) {
    const m = { ...r(), [y]: g };
    if (y === "column") {
      const T = l[g] ?? ["="];
      T.includes(m.op) || (m.op = T[0]), m.value = c.has(g) ? 0 : "";
    }
    y === "op" && g === "is null" && (m.value = null), y === "value" && c.has(m.column) && (m.value = Number(g) || 0), t.onedit(m);
  }
  var f = Jf(), _ = u(f);
  {
    var h = (y) => {
      var g = Uf(), m = u(g), T = u(m), z = v(m, 2), R = u(z);
      L(() => {
        E(T, `${t.screen.title ?? ""} does not save a rule.`), E(R, t.screen.blurb);
      }), S(y, g);
    }, p = (y) => {
      var g = Vf(), m = Fe(g), T = u(m);
      Ke(T, 21, () => s, kn, (j, oe) => {
        var $ = dl(), ie = u($), he = {};
        L(() => {
          E(ie, n(oe)), he !== (he = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), S(j, $);
      });
      var z;
      Zr(T);
      var R = v(T, 2);
      Ke(R, 21, () => n(i), kn, (j, oe) => {
        var $ = dl(), ie = u($), he = {};
        L(() => {
          E(ie, n(oe)), he !== (he = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), S(j, $);
      });
      var D;
      Zr(R);
      var U = v(R, 2);
      {
        var ae = (j) => {
          var oe = Gf();
          L(() => dr(oe, r().value ?? "")), Q("input", oe, ($) => d("value", $.currentTarget.value)), S(j, oe);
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
      Zr(se);
      var B = v(se, 2), I = u(B);
      I.value = I.__value = "end";
      var V = v(I);
      V.value = V.__value = "0";
      var J;
      Zr(B);
      var ne = v(B, 2), de = u(ne), fe = v(ne, 2), ve = v(m, 2), ce = u(ve);
      L(
        (j, oe) => {
          z !== (z = r().column) && (T.value = (T.__value = r().column) ?? "", Lr(T, r().column)), D !== (D = r().op) && (R.value = (R.__value = r().op) ?? "", Lr(R, r().op)), F !== (F = r().decision ?? "exclude") && (se.value = (se.__value = r().decision ?? "exclude") ?? "", Lr(se, r().decision ?? "exclude")), J !== (J = j) && (B.value = (B.__value = j) ?? "", Lr(B, j)), ne.disabled = a(), E(de, a() ? "saving…" : "Confirm"), E(ce, `${oe ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => bd(r())
        ]
      ), Q("change", T, (j) => d("column", j.currentTarget.value)), Q("change", R, (j) => d("op", j.currentTarget.value)), Q("change", se, (j) => d("decision", j.currentTarget.value)), Q("change", B, (j) => d("at", j.currentTarget.value)), Q("click", ne, function(...j) {
        t.onconfirm?.apply(this, j);
      }), Q("click", fe, function(...j) {
        t.onclear?.apply(this, j);
      }), S(y, g);
    }, w = (y) => {
      var g = Xf(), m = u(g);
      L(() => E(m, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), S(y, g);
    };
    G(_, (y) => {
      t.screen.rule === !1 ? y(h) : r() ? y(p, 1) : y(w, -1);
    });
  }
  S(e, f), Je();
}
nt(["change", "input", "click"]);
var Zf = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), $f = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ev = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), tv = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function nv(e, t) {
  Xe(t, !0);
  let r = le(t, "rules", 19, () => []), a = le(t, "unmatched", 3, null), s = le(t, "busy", 3, !1);
  var l = tv(), c = u(l), i = v(u(c)), o = u(i), d = v(c, 2);
  {
    var f = (w) => {
      var y = Zf();
      S(w, y);
    };
    G(d, (w) => {
      r().length === 0 && w(f);
    });
  }
  var _ = v(d, 2);
  Ke(_, 19, r, (w) => w.id, (w, y, g) => {
    var m = $f();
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
      var y = ev(), g = v(u(y), 2), m = u(g), T = u(m), z = v(m, 2), R = u(z);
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
function ws(e) {
  return e.k ?? e.s;
}
function $r(e) {
  const t = e.m ?? [e];
  return {
    key: ws(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function rv(e, t) {
  const r = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const c = r.get(l.key);
    return c === void 0 || av(l.ids, c.ids) ? l : (a = !0, c);
  });
  return a ? s : e;
}
function av(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function sv(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function fl(e, t, r) {
  if (!r) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function lv(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function ov(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${yo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function yo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function iv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return ov(e) + `
` + r;
}
const vl = 2500, cv = 1, uv = 2, hl = 4, dv = 3e7, fv = 1.2, vv = 110, hv = 2200, pv = Math.max(...Object.values(Bn).map((e) => e.steps.length)), yn = /* @__PURE__ */ new WeakMap();
function gv(e) {
  return yn.get(e).photo.getBoundingClientRect();
}
function _v(e) {
  const { cards: t } = yn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function bv(e, t, r) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), c = [], i = [];
  let o = 0, d = r.look ?? "plain", f = il(d), _ = f.lead, h = null, p = null, w = null, y = !1, g = !1, m = 0, T = 0, z = 0, R = r.onState || (() => {
  }), D = !0, U = 0, ae = !1;
  function se(O) {
    m <= 0 || (o = bf(a, o, m, O, (x, q, k) => {
      s.push({ top: _, height: k, from: x, to: q }), _ += k + f.row;
    }, f.gap, (x) => cl(d, x)), N());
  }
  function C() {
    if (p === null || y || m <= 0 || o >= p) return 0;
    const O = s.length ? o / s.length : Math.max(1, m / _a), x = s.length ? (_ - f.lead) / s.length : _a + f.row, q = Math.round((p - o) / O * x);
    return Math.max(0, Math.min(q, dv - _));
  }
  function N() {
    e.style.height = _ + C() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function F() {
    return window.scrollY - e.offsetTop;
  }
  function B() {
    const O = c.pop();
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
    q.asked = !1, x.classList.remove("loaded", "missing", "error", "found"), q.photo.style.backgroundImage = "", x.remove(), l.delete(O), c.push(x);
  }
  function V(O) {
    const x = yn.get(O);
    for (let q = 0; q < pv; q++) {
      const k = document.createElement("div");
      k.className = "print";
      const P = document.createElement("img");
      P.decoding = "async", P.draggable = !1, P.fetchPriority = "low", P.addEventListener("load", () => k.classList.add("in")), k.appendChild(P), O.insertBefore(k, O.firstChild), k.style.setProperty("--deep", String(x.cards.length + 1)), x.cards.push(k);
    }
    x.tally = document.createElement("span"), x.tally.className = "tally-chip", x.photo.appendChild(x.tally);
  }
  function J(O, x, q, k) {
    const P = yn.get(O), H = d === "plain" ? [] : mf(x, Bn[d].steps.length);
    O.classList.toggle("stacked", H.length > 0), H.length && !P.cards.length && V(O);
    const te = H.length ? wf(d, H.length, q, k) : [];
    P.cards.forEach((W, re) => {
      W.classList.remove("in"), W.hidden = re >= H.length, !W.hidden && (W.dataset.id = String(H[re].id), W.dataset.src = "/t/" + H[re].s + ".webp", W.style.setProperty("--rest", ne(te[re].rest)), W.style.setProperty("--open", ne(te[re].open)));
    }), P.tally && (P.tally.textContent = H.length ? String(x.n) : "");
  }
  const ne = ({ y: O, s: x }) => `translateY(${O.toFixed(2)}px) scale(${x.toFixed(4)})`;
  let de = 0;
  function fe() {
    if (clearTimeout(de), de = 0, d === "plain" || !D) return;
    const O = window.innerHeight, x = F() - O / 2, q = ra(s, x, x + O * 2);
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
    ve = U = window.scrollY, ce = O, x < fv ? fe() : (clearTimeout(de), de = setTimeout(fe, vv));
  }
  function oe(O, x, q, k, P, H) {
    let te = l.get(O);
    const W = a[O];
    if (!te) {
      te = B(), te.dataset.index = String(O);
      const re = yn.get(te).img;
      J(te, W, k, P), re.fetchPriority = H ? "high" : "low", re.src = "/t/" + W.s + ".webp", i.push(O), r.fill && r.fill(te, W), e.appendChild(te), l.set(O, te);
    }
    te.style.width = k + "px", te.style.height = P + "px", te.style.transform = "translate(" + x + "px," + q + "px)";
  }
  function $(O, x) {
    x.th && (x.url === void 0 && (x.url = r.thumbHash(x.th)), x.url && (yn.get(O).photo.style.backgroundImage = "url(" + x.url + ")"));
  }
  function ie() {
    z = 0;
    for (const O of i) {
      const x = l.get(O);
      x && !x.classList.contains("loaded") && $(x, a[O]);
    }
    i.length = 0;
  }
  function he(O, x) {
    for (const q of wo(O, a, m, f.gap, (k) => cl(d, k)))
      oe(q.index, q.x, O.top + q.dy, q.w, O.height - q.dy, x);
  }
  function K() {
    if (!D) return;
    const O = window.innerHeight, x = F(), q = ra(s, x - O * cv, x + O * (1 + uv));
    if (!q) return;
    const k = s[q[0]].from, P = s[q[1]].to;
    for (const [H, te] of Array.from(l))
      (H < k || H >= P) && I(H, te);
    for (let H = q[0]; H <= q[1]; H++) {
      const te = s[H];
      he(te, te.top < x + O && te.top + te.height > x);
    }
    i.length && !z && (z = requestAnimationFrame(ie)), j();
  }
  function ue() {
    return m <= 0 || !D ? !1 : _ - (F() + window.innerHeight) < vl;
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
    const x = ra(s, F(), F() + window.innerHeight), q = [];
    if (x)
      for (const H of s.slice(x[0], x[1] + 1))
        for (let te = H.from; te < H.to; te++)
          q.push({ id: a[te].id, at: te, offset: H.top - F() });
    for (const [H, te] of Array.from(l)) I(H, te);
    s.length = 0, i.length = 0, o = 0, _ = f.lead;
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
      if (Math.abs(O - be.ax) < hl && Math.abs(x - be.ay) < hl) return;
      be.live = !0, r.sweepStart(be.index === null ? null : a[be.index], be.index);
    }
    const q = {
      left: Math.min(be.ax, O),
      right: Math.max(be.ax, O),
      top: Math.min(be.ay, x),
      bottom: Math.max(be.ay, x)
    };
    ct(q), r.sweepMove(ul(s, a, m, q).map((k) => a[k]));
  }
  function vt(O) {
    if (Ge = !1, !xe || O.button !== 0 || O.shiftKey) return;
    const { x, y: q } = at(O.clientX, O.clientY), P = ul(s, a, m, { left: x, top: q, right: x, bottom: q });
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
    { rootMargin: "0px 0px " + vl + "px 0px" }
  );
  return ut.observe(t), m = e.clientWidth, Z(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      T++, g = !1;
      for (const [O, x] of Array.from(l)) I(O, x);
      a.length = 0, s.length = 0, i.length = 0, o = 0, _ = f.lead, h = null, p = null, w = null, y = !1, e.style.height = "0px", window.scrollTo(0, 0), Z();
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
      O !== d && (d = O, f = il(O), m = e.clientWidth, Ne());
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
      x && (x.classList.add("found"), setTimeout(() => x.classList.remove("found"), hv));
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
var mv = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function pl(e, t) {
  Xe(t, !0);
  let r = le(t, "key", 3, ""), a = le(t, "total", 3, null), s = le(t, "triage", 3, !1), l = le(t, "look", 3, "plain"), c = le(t, "active", 3, !0), i = le(t, "excludedDirs", 19, () => []), o = le(t, "selecting", 3, !1), d = le(t, "selectedKeys", 19, () => []), f = le(t, "onActivate", 3, () => {
  }), _ = le(t, "onMenu", 3, null), h = le(t, "onOverride", 3, async () => null), p = le(t, "onExcludeFolder", 3, () => {
  }), w = le(t, "onState", 3, () => {
  }), y = le(t, "onSweepStart", 3, () => {
  }), g = le(t, "onSweepMove", 3, () => {
  }), m = le(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(null), R = null, D = "";
  const U = /* @__PURE__ */ Y(() => new Set(d())), ae = { null: "exclude", exclude: "include", include: "clear" };
  function se(K) {
    const ue = K.toLowerCase().startsWith(xr.toLowerCase()) ? K.slice(xr.length + 1) : K;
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
      const ge = go(ue.p ?? ""), Te = ge !== "" && _s(i(), ge);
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
    K.dataset.selected = n(U).has(ws(ue)) ? "on" : "off";
  }
  $t(() => (R = bv(n(T), n(z), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: fo,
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
  }), D = r(), R.setSweeping(o()), R.setActive(c()), () => R?.destroy())), wt(() => {
    R?.setSweeping(o());
  }), wt(() => {
    const K = r(), ue = a(), Ee = c(), Z = l();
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
    const K = i().join(`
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
  }, $ = mv();
  let ie;
  var he = u($);
  return Rn(he, (K) => b(z, K), () => n(z)), Rn($, (K) => b(T, K), () => n(T)), L(() => {
    ie = Pe($, 1, "canvas", null, ie, { selecting: o(), framed: l() === "framed" }), Se($, "hidden", !c());
  }), S(e, $), Je(oe);
}
var wv = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), yv = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), kv = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), xv = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Sv = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), Ev = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Tv = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Mv(e, t) {
  Xe(t, !0);
  let r = le(t, "rows", 19, () => []), a = le(t, "rules", 19, () => []), s = le(t, "root", 3, null), l = le(t, "picked", 3, null), c = le(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function o(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ Y(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : _o(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var h = Tn(), p = Fe(h);
  {
    var w = (y) => {
      var g = Tv(), m = u(g), T = u(m), z = u(T);
      {
        var R = (N) => {
          var F = wv();
          S(N, F);
        };
        G(z, (N) => {
          n(i) && N(R);
        });
      }
      var D = v(z), U = u(D), ae = v(D, 3);
      {
        var se = (N) => {
          var F = yv(), B = u(F);
          L(() => E(B, t.screen.heading[1])), S(N, F);
        };
        G(ae, (N) => {
          t.screen.heading[1] && N(se);
        });
      }
      var C = v(m);
      Ke(C, 23, r, (N) => N.key, (N, F, B) => {
        const I = /* @__PURE__ */ Y(() => n(d).get(n(F).key));
        var V = Ev();
        let J;
        var ne = u(V);
        {
          var de = (ge) => {
            const Te = /* @__PURE__ */ Y(() => c().has(n(F).key));
            var Re = kv(), Ne = u(Re);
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
            n(i) && ge(de);
          });
        }
        var fe = v(ne), ve = u(fe);
        let ce;
        var j = u(ve), oe = v(ve), $ = v(oe);
        {
          var ie = (ge) => {
            var Te = xv();
            S(ge, Te);
          };
          G($, (ge) => {
            n(F).scope === "whole inventory" && ge(ie);
          });
        }
        var he = v(fe), K = u(he), ue = v(he), Ee = u(ue), Z = v(ue);
        {
          var pe = (ge) => {
            var Te = Sv(), Re = u(Te);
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
var Av = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), Pv = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), Rv = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Ov = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Cv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), jv = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Nv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Lv = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Iv = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function zv(e, t) {
  Xe(t, !0);
  let r = le(t, "version", 3, 0), a = le(t, "excludedDirs", 19, () => []), s = le(t, "picked", 3, null), l = le(t, "busy", 3, !1), c = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(o, new Set(n(o)).add(g), !0);
    const m = await t.onload(g), T = new Map(n(c)), z = new Set(n(d));
    m ? (T.set(g, m), z.delete(g)) : z.add(g), b(c, T, !0), b(d, z, !0), b(o, new Set([...n(o)].filter((R) => R !== g)), !0);
  }
  function _(g) {
    if (n(i).has(g)) {
      b(i, new Set([...n(i)].filter((m) => m !== g)), !0);
      return;
    }
    b(i, new Set(n(i)).add(g), !0), n(c).has(g) || f(g);
  }
  let h = -1;
  wt(() => {
    const g = r();
    if (g !== h) {
      h = g, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const m of n(i)) f(m);
    }
  });
  const p = /* @__PURE__ */ Y(() => {
    const g = [], m = (D, U, ae, se, C, N) => {
      const F = n(c).get(D), B = n(i).has(D);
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
    }, T = n(c).get(t.root), z = T ? T.children.reduce((D, U) => D + U.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((D, U) => D + U.bytes, 0) + T.here.bytes : 0;
    return m(t.root, t.root, 0, z, R, !0), g;
  }), w = 8;
  var y = Iv();
  Ke(y, 21, () => n(p), (g) => g.key, (g, m) => {
    var T = Lv(), z = Fe(T);
    let R;
    var D = u(z);
    let U;
    var ae = v(D, 2);
    {
      var se = ($) => {
        var ie = Av(), he = u(ie);
        L(() => {
          Se(ie, "aria-expanded", n(m).expanded), Se(ie, "aria-label", `${n(m).expanded ? "collapse" : "expand"} ${n(m).name ?? ""}`), Se(ie, "title", n(m).expanded ? "collapse" : "expand"), E(he, n(m).loading ? "·" : n(m).expanded ? "▾" : "▸");
        }), Q("click", ie, () => _(n(m).key)), S($, ie);
      }, C = ($) => {
        var ie = Pv();
        S($, ie);
      };
      G(ae, ($) => {
        n(m).deeper ? $(se) : $(C, -1);
      });
    }
    var N = v(ae, 2);
    {
      var F = ($) => {
        var ie = Rv(), he = u(ie);
        L(() => E(he, n(m).key)), S($, ie);
      }, B = ($) => {
        var ie = Ov(), he = u(ie);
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
        var ie = Cv();
        let he;
        L((K) => he = ft(ie, "", he, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), S($, ie);
      }, ce = ($) => {
        var ie = jv();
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
        var ie = Nv();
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
var Fv = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Dv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), qv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Bv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Hv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Wv = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Yv = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Kv = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Uv(e, t) {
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
  ], c = [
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
  let i = /* @__PURE__ */ X(Ue(Zc())), o = /* @__PURE__ */ X(!0), d = /* @__PURE__ */ X(!1), f = /* @__PURE__ */ X(Ue(ps())), _ = /* @__PURE__ */ X(Ue(window.innerWidth));
  const h = (B) => n(f) === "light" ? B.light : B.dark, p = (B) => B in Un ? Un : Sn, w = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, y = /* @__PURE__ */ Y(() => JSON.stringify(n(i), null, 2));
  $t(() => {
    const B = localStorage.getItem(r);
    if (B)
      try {
        b(i, Oa(JSON.parse(B)), !0);
        return;
      } catch {
      }
    hs();
  });
  function g(B) {
    b(i, Oa({ ...n(i), ...B }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(d, !1);
  }
  function m(B) {
    b(i, Oa(B), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(d, !1);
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
  var D = Kv();
  let U;
  var ae = u(D), se = v(u(ae), 4), C = u(se), N = v(ae, 2);
  {
    var F = (B) => {
      var I = Yv();
      {
        const Ne = (Oe, xe = fn, be = fn, Be = fn) => {
          var Le = Fv();
          let Ge;
          L(() => {
            Ge = Pe(Le, 1, "undo svelte-1hh0fwb", null, Ge, { idle: !be() }), Se(Le, "aria-label", `Reset ${xe() ?? ""}`);
          }), Q("click", Le, function(...at) {
            Be()?.apply(this, at);
          }), S(Oe, Le);
        };
        var V = v(u(I), 2);
        Ke(V, 17, () => a, kn, (Oe, xe) => {
          var be = qv(), Be = u(be), Le = u(Be), Ge = v(Be, 2), at = u(Ge), ct = v(Ge, 2);
          Ke(ct, 17, () => n(xe).rows, kn, (Ze, vt) => {
            var $e = /* @__PURE__ */ Y(() => _r(n(vt), 5));
            let Ve = () => n($e)[0], Qe = () => n($e)[1], St = () => n($e)[2], ht = () => n($e)[3], Et = () => n($e)[4];
            const ut = /* @__PURE__ */ Y(() => n(i)[Ve()] !== p(Ve())[Ve()]), O = /* @__PURE__ */ Y(() => typeof ht() == "function" ? ht()(n(_)) : ht());
            var x = Dv();
            let q;
            var k = u(x), P = u(k), H = v(k, 2), te = v(H, 2), W = v(te, 2);
            Ne(W, Qe, () => n(ut), () => () => T(Ve())), L(() => {
              q = Pe(x, 1, "row svelte-1hh0fwb", null, q, { moved: n(ut) }), E(P, Qe()), Se(H, "min", St()), Se(H, "max", n(O)), Se(H, "step", Et()), Se(H, "aria-label", Qe()), dr(H, n(i)[Ve()]), Se(te, "min", St()), Se(te, "max", n(O)), Se(te, "step", Et()), Se(te, "aria-label", `${Qe() ?? ""} value`), dr(te, n(i)[Ve()]);
            }), Q("input", H, (re) => g({ [Ve()]: Number(re.currentTarget.value) })), Q("input", te, (re) => g({ [Ve()]: Number(re.currentTarget.value) })), S(Ze, x);
          }), L(() => {
            E(Le, n(xe).title), E(at, n(xe).note);
          }), S(Oe, be);
        });
        var J = v(V, 2), ne = u(J), de = v(J, 2), fe = u(de), ve = v(de, 2);
        Ke(ve, 17, () => Qc, kn, (Oe, xe) => {
          const be = /* @__PURE__ */ Y(() => h(n(xe))), Be = /* @__PURE__ */ Y(() => n(i)[n(be)]), Le = /* @__PURE__ */ Y(() => n(xe).base[n(be)]);
          var Ge = Hv(), at = u(Ge), ct = u(at), Ze = v(ct), vt = u(Ze), $e = v(at, 2), Ve = u($e), Qe = v($e, 2);
          Ke(Qe, 17, () => l, kn, (ut, O) => {
            var x = /* @__PURE__ */ Y(() => _r(n(O), 3));
            let q = () => n(x)[0], k = () => n(x)[1], P = () => n(x)[2];
            const H = /* @__PURE__ */ Y(() => n(Be)[q()] !== n(Le)[q()]);
            var te = Bv();
            let W;
            var re = u(te), _e = u(re), ye = v(re, 2), me = v(ye, 2), Ae = v(me, 2);
            Ne(Ae, k, () => n(H), () => () => g({
              [n(be)]: { ...n(Be), [q()]: n(Le)[q()] }
            })), L(() => {
              W = Pe(te, 1, "row svelte-1hh0fwb", null, W, { moved: n(H) }), E(_e, k()), Se(ye, "max", P()), Se(ye, "step", P() === 1 ? 0.01 : 1), Se(ye, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""}`), dr(ye, n(Be)[q()]), Se(me, "max", P()), Se(me, "step", P() === 1 ? 0.01 : 1), Se(me, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""} value`), dr(me, n(Be)[q()]);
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
        Ne(ie, () => "Blur at the edge", () => n(i).blurEdge !== Un.blurEdge, () => () => T("blurEdge"));
        var he = v(ce, 2), K = v(u(he), 4);
        Ke(K, 21, () => c, kn, (Oe, xe) => {
          var be = /* @__PURE__ */ Y(() => _r(n(xe), 2));
          let Be = () => n(be)[0], Le = () => n(be)[1];
          var Ge = Wv(), at = u(Ge), ct = u(at), Ze = v(at);
          L(() => {
            E(ct, Be()), E(Ze, ` — ${Le() ?? ""}`);
          }), S(Oe, Ge);
        });
        var ue = v(he, 2), Ee = v(u(ue), 4), Z = u(Ee), pe = v(Z, 2), ge = v(pe, 2), Te = u(ge), Re = v(Ee, 2);
        L(() => {
          E(ne, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), E(fe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), rt = Pe(j, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: n(i).blurEdge !== Un.blurEdge }), Nc($, n(i).blurEdge), E(Te, n(d) ? "Copied" : "Copy"), dr(Re, n(y));
        }), Q("click", de, z), Q("change", $, (Oe) => g({ blurEdge: Oe.currentTarget.checked })), Q("click", Z, () => m(Sn)), Q("click", pe, () => m(Un)), Q("click", ge, R);
      }
      S(B, I);
    };
    G(N, (B) => {
      n(o) && B(F);
    });
  }
  L(() => {
    U = Pe(D, 1, "tuner svelte-1hh0fwb", null, U, { folded: !n(o) }), Se(se, "title", n(o) ? "Fold away" : "Open"), E(C, n(o) ? "–" : "+");
  }), no("innerWidth", (B) => b(_, B, !0)), Q("click", se, () => b(o, !n(o))), S(e, D), Je();
}
nt(["click", "input", "change"]);
function za(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Gv = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), Vv = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Xv = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Jv = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), Qv = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Zv = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), $v = /* @__PURE__ */ A('<p class="blurb"> </p>'), eh = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), th = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), nh = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), rh = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), ah = /* @__PURE__ */ A("<div> </div>"), sh = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function lh(e, t) {
  Xe(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ X(Ue([])), i = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(null), d = /* @__PURE__ */ X(Ue(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), p = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(Ue({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), z = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(0), D = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(Ue({})), ae = /* @__PURE__ */ X("newest"), se = /* @__PURE__ */ X(Ue(qd())), C = /* @__PURE__ */ X(null), N = /* @__PURE__ */ X(null), F = /* @__PURE__ */ X(null), B = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(Ue({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const V = /* @__PURE__ */ Y(() => n(F) ? n(B) : n(N)), J = /* @__PURE__ */ Y(() => n(F) ? n(I) : n(T));
  let ne = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(!1), fe = /* @__PURE__ */ X(Ue([])), ve = /* @__PURE__ */ X(null), ce = null;
  const j = /* @__PURE__ */ Y(() => rl[n(s)]), oe = /* @__PURE__ */ Y(() => n(j).table !== !1), $ = /* @__PURE__ */ Y(() => n(oe) || n(j).tree === !0), ie = /* @__PURE__ */ Y(() => n(j).sheet !== !1 && (n(o) !== null || !n($))), he = /* @__PURE__ */ Y(() => ({
    sort: n(ae),
    ...ll(n(se)),
    ...Object.fromEntries(Object.entries(n(U)).filter(([, M]) => M.length > 0))
  })), K = /* @__PURE__ */ Y(() => n(U).kind?.length ? { kind: n(U).kind } : {}), ue = /* @__PURE__ */ Y(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...ll(n(se)),
    ...n(K)
  })), Ee = /* @__PURE__ */ Y(() => n(se).on ? n(se).look : "plain"), Z = /* @__PURE__ */ Y(() => n(fe).map((M) => M.key)), pe = /* @__PURE__ */ Y(() => lv(n(fe))), ge = /* @__PURE__ */ Y(() => yo(n(se)));
  wt(() => {
    n(ge), Ct(() => {
      b(fe, [], !0);
    });
  }), wt(() => {
    n(he), Ct(() => {
      b(ve, null);
    });
  });
  const Te = /* @__PURE__ */ Y(() => n(a) === "grid" ? `grid:${JSON.stringify(n(he))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), Re = /* @__PURE__ */ Y(() => n(j).rule === !1 || n(d).size === 0 ? [] : n(c).filter((M) => n(d).has(M.key)).map((M) => n(j).toRule(M, n(l))).filter((M) => M && _o(n(_)?.rules ?? [], M) !== "exclude")), Ne = /* @__PURE__ */ Y(() => (n(_)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), rt = qc();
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
  const be = Bc(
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
      b(c, [], !0);
      return;
    }
    b(m, !0);
    const ee = n(j).name === "source_folder" && n(l) ? { root: n(l) } : {};
    M && (ee.live = "1");
    const ke = await xe(() => tt.screen(n(j).name, ee));
    b(c, ke?.rows ?? [], !0), b(m, !1);
  }
  let Ge = !1;
  wt(() => {
    n(s), n(a), Ct(() => {
      b(i, null), b(o, null), b(l, null), vt(), n(a) === "triage" && (Le(), be.now(), Ge || (Ge = !0, Be()));
    });
  }), wt(() => {
    n(l), Ct(() => {
      n(a) === "triage" && (vt(), Le());
    });
  }), $t(() => {
    xe(async () => {
      b(D, await tt.facets(), !0);
    });
  }), wt(() => {
    if (!n(D)) return;
    const M = n(D).stacking?.levels ?? [];
    Ct(() => {
      const ee = Bd(n(se), M);
      ee !== n(se) && b(se, sl(ee), !0);
    });
  });
  function at(M, ee) {
    b(U, { ...n(U), [M]: ee }, !0);
  }
  function ct(M) {
    if (n(j).sheet !== !1) {
      if (n(j).drill && !n(l)) {
        b(i, M.key, !0), b(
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
      b(i, M.key, !0), b(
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
    const st = new Set(n(d)), it = !st.has(M.key), Dt = ke && n(f) !== null ? n(c).findIndex((Rt) => Rt.key === n(f)) : -1, [tn, Wt] = Dt < 0 ? [ee, ee] : Dt < ee ? [Dt, ee] : [ee, Dt];
    for (let Rt = tn; Rt <= Wt; Rt++)
      it ? st.add(n(c)[Rt].key) : st.delete(n(c)[Rt].key);
    b(d, st, !0), b(f, M.key, !0);
  }
  function vt() {
    b(d, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function $e(M) {
    b(o, M, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ve(M = !1) {
    b(o, null), b(i, null), M && b(l, null), be.now();
  }
  async function Qe() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Ji(R), await Le(), be.now();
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
    b(g, !1), ee && (b(o, null), b(i, null), await Qe());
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
    b(g, !1), vt(), b(o, null), b(i, null), await Qe();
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
  const ut = (M) => Et(go(M.p ?? "")), O = (M) => Et(M.key);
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
    return n(fe).length && ee === n(Te) && b(fe, rv(n(fe), ke.photos.map($r)), !0), ke;
  }
  const te = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function W(M, ee, ke, st = !1) {
    if (n(a) === "grid") {
      if (n(de) && !n(F)) {
        if (st && n(ve) !== null) {
          const it = n(N)?.itemsBetween(n(ve), ke) ?? [];
          b(fe, fl(n(fe), it.map($r), !_e(M)), !0);
        } else
          b(fe, sv(n(fe), $r(M)), !0);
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
        origin: ee && gv(ee),
        prints: ee ? _v(ee) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const _e = (M) => n(fe).some((ee) => ee.key === ws(M));
  function ye(M, ee) {
    ce = {
      from: n(fe),
      adding: M === null || !_e(M)
    }, ee !== null && b(ve, ee, !0);
  }
  function me(M) {
    b(fe, fl(ce.from, M.map($r), ce.adding), !0);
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
    b(C, null), await da(), M !== null && n(V)?.focusTile(M);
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
    const { frames: ke, cover: st, taken: it } = n(C), Dt = M === "cover" ? vf(ke, ee) : M === "remove" ? hf(ee) : pf(ke, it);
    if (!await Pt(Dt) || !n(C)) return;
    const tn = M === "remove" ? ke.filter((mt) => mt.id !== ee.id) : ke, Wt = M === "cover" ? ee : tn.find((mt) => mt.id === st) ?? tn[0], Rt = await n(V)?.indexOf(Wt.id) ?? -1;
    if (!n(C)) return;
    if (Rt < 0) {
      b(C, null);
      return;
    }
    const { item: rr, tile: ar } = n(V).tileAt(Rt);
    re(rr, ar, Rt), n(C).still = !0, n(C).taken = M === "remove" ? [...it, ee.s] : M === "reset" ? [] : it;
  }
  async function Tr() {
    const [M] = n(fe)[0].ids;
    if (!await Pt(ff(n(fe)))) return;
    Ce();
    const ee = await n(N)?.indexOf(M) ?? -1;
    ee >= 0 && n(N).flash(ee);
  }
  function un(M, ee, ke, st, it) {
    b(ne, { item: M, tile: ee, at: ke, x: st, y: it }, !0);
  }
  function Hn({ item: M, tile: ee, at: ke }) {
    return [
      { label: "Open", run: () => re(M, ee, ke) },
      ...n(F) ? [] : [{ label: "Same day", run: () => ys(M.id, ke) }],
      { label: "Show in folder", run: () => We(M) }
    ];
  }
  const en = (M) => tt.day({ photo: M, ...n(K) }).catch(() => null), Ht = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Mr(M) {
    const ee = await xe(() => tt.day({ ...M, ...n(K) }));
    return ee && !ee.day && Oe("That photo has no date, so it is not in any day."), ee?.day ? ee : null;
  }
  let Vr = null;
  async function ys(M, ee) {
    const ke = await Mr({ photo: M });
    !ke || n(F) || (b(C, null), Vr = ee, history.pushState({ photo: M, entered: !0 }, "", Ht(ke.day)), b(F, { ...ke, photo: M }, !0));
  }
  async function ko(M) {
    const ee = await Mr({ day: M });
    !ee || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", Ht(ee.day)), b(F, { ...ee, photo: null }, !0));
  }
  function xo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ht(null)), ks();
  }
  async function ks() {
    b(C, null), b(ne, null), n(F) && (b(F, null), await da(), Vr !== null && n(N)?.flash(Vr), Vr = null);
  }
  async function xs() {
    const M = new URLSearchParams(location.search).get("day"), ee = M ? await Mr({ day: M }) : null;
    if (!ee) {
      ks();
      return;
    }
    b(C, null), b(ne, null), b(F, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  $t(xs), wt(() => {
    const M = n(F)?.photo, ee = n(B);
    !M || !ee || Ct(async () => {
      const ke = await ee.indexOf(M);
      ke < 0 || n(F)?.photo !== M || (await ee.walkTo(ke), ee.flash(ke));
    });
  });
  const So = (M) => tt.photos({ limit: 500, ...n(ue), ...M || {} });
  function Eo() {
    xe(() => navigator.clipboard.writeText(iv(
      {
        stacking: n(se),
        sort: n(ae),
        filters: n(U)
      },
      n(fe)
    )));
  }
  var Ss = sh();
  Mt("popstate", jt, xs);
  var Es = Fe(Ss);
  {
    var To = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(se).on && n(fe).length > 1 ? Tr : null);
        df(M, {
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
          onday: ko,
          onleaveday: xo,
          get selecting() {
            return n(de);
          },
          get selectedTally() {
            return n(pe);
          },
          onfilter: at,
          onsort: (ke) => b(ae, ke, !0),
          onstack: (ke) => b(se, sl(ke), !0),
          onclear: () => b(U, {}, !0),
          onselecting: (ke) => b(de, ke, !0),
          onshare: Eo,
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
    G(Es, (M) => {
      n(a) === "grid" && M(To);
    });
  }
  var Ts = v(Es, 2);
  {
    var Mo = (M) => {
      Uv(M, {});
    };
    G(Ts, (M) => {
      r && M(Mo);
    });
  }
  var ya = v(Ts, 2);
  let Ms;
  var As = u(ya);
  {
    var Ao = (M) => {
      var ee = Zv(), ke = u(ee), st = u(ke), it = v(ke, 2);
      Ke(it, 21, () => rl, kn, (mt, nn, Cn) => {
        var jn = Gv();
        let sr;
        var lr = u(jn), et = u(lr), It = v(lr, 1, !0);
        L(() => {
          sr = Pe(jn, 1, "nav svelte-1n46o8q", null, sr, { on: Cn === n(s) }), E(et, n(nn).id), E(It, n(nn).title);
        }), Q("click", jn, () => b(s, Cn, !0)), S(mt, jn);
      });
      var Dt = v(it, 2);
      {
        var tn = (mt) => {
          var nn = Qv(), Cn = Fe(nn), jn = u(Cn);
          {
            var sr = (Tt) => {
              var Ot = Vv(), or = Fe(Ot), Ar = /* @__PURE__ */ Y(() => Ve.bind(null, !0)), ka = v(or, 2), xa = u(ka);
              L(() => E(xa, `inside ${n(l) ?? ""}`)), Q("click", or, function(...Sa) {
                n(Ar)?.apply(this, Sa);
              }), S(Tt, Ot);
            }, lr = (Tt) => {
              var Ot = Xv(), or = u(Ot);
              L(() => E(or, n(j).relive)), Q("click", Ot, () => Le(!0)), S(Tt, Ot);
            };
            G(jn, (Tt) => {
              n(j).drill && n(l) ? Tt(sr) : n(j).relive && Tt(lr, 1);
            });
          }
          var et = v(Cn, 2);
          {
            var It = (Tt) => {
              var Ot = Jv();
              S(Tt, Ot);
            };
            G(et, (Tt) => {
              n(m) && Tt(It);
            });
          }
          var Nn = v(et, 2);
          {
            let Tt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []);
            Mv(Nn, {
              get rows() {
                return n(c);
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
                return n(i);
              },
              onpick: ct,
              oncheck: Ze
            });
          }
          S(mt, nn);
        };
        G(Dt, (mt) => {
          n(oe) && mt(tn);
        });
      }
      var Wt = v(Dt, 2);
      {
        var Rt = (mt) => {
          zv(mt, {
            get root() {
              return xr;
            },
            get version() {
              return n(R);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(g);
            },
            onload: (nn) => xe(() => tt.tree(nn)),
            onpick: ct,
            onexclude: O
          });
        };
        G(Wt, (mt) => {
          n(j).tree && mt(Rt);
        });
      }
      var rr = v(Wt, 2);
      {
        let mt = /* @__PURE__ */ Y(() => n(_)?.rules ?? []), nn = /* @__PURE__ */ Y(() => n(_)?.unmatched ?? null);
        nv(rr, {
          get rules() {
            return n(mt);
          },
          get unmatched() {
            return n(nn);
          },
          get busy() {
            return n(g);
          },
          ondelete: x,
          onmove: q
        });
      }
      var ar = v(rr, 2);
      Kf(ar, { oncomplete: k }), Q("click", st, () => b(a, "grid")), S(M, ee);
    };
    G(As, (M) => {
      n(a) === "triage" && M(Ao);
    });
  }
  var Po = v(As, 2), Ps = u(Po);
  {
    var Ro = (M) => {
      var ee = rh(), ke = Fe(ee), st = u(ke), it = v(ke, 2), Dt = u(it), tn = v(it, 2);
      {
        var Wt = (et) => {
          var It = $v(), Nn = u(It);
          L(() => E(Nn, n(j).note)), S(et, It);
        };
        G(tn, (et) => {
          n(j).note && et(Wt);
        });
      }
      var Rt = v(tn, 2);
      {
        var rr = (et) => {
          Lf(et, {
            get screen() {
              return n(j);
            }
          });
        };
        G(Rt, (et) => {
          n(j).name === "dimensions" && et(rr);
        });
      }
      var ar = v(Rt, 2);
      Md(ar, {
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
      var mt = v(ar, 2);
      {
        var nn = (et) => {
          var It = eh(), Nn = u(It), Tt = u(Nn), Ot = v(Nn, 2), or = u(Ot), Ar = v(Ot, 2), ka = v(Ar, 2), xa = u(ka);
          {
            var Sa = (Ln) => {
              var ir = En("already excluded — nothing left to write");
              S(Ln, ir);
            }, Fo = (Ln) => {
              var ir = En();
              L((Do) => E(ir, `one exclude rule each, at the end of the order${Do ?? ""}`), [
                () => n(Re).length < n(d).size ? ` · ${qe(n(d).size - n(Re).length)} already excluded, skipped` : ""
              ]), S(Ln, ir);
            };
            G(xa, (Ln) => {
              n(Re).length ? Ln(Fo, -1) : Ln(Sa);
            });
          }
          L(
            (Ln, ir) => {
              E(Tt, `${Ln ?? ""} ticked`), Ot.disabled = n(g) || !n(Re).length, E(or, ir), Ar.disabled = n(g);
            },
            [
              () => qe(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${qe(n(Re).length)}`
            ]
          ), Q("click", Ot, ht), Q("click", Ar, vt), S(et, It);
        };
        G(mt, (et) => {
          n(d).size && et(nn);
        });
      }
      var Cn = v(mt, 2);
      Qf(Cn, {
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
        var sr = (et) => {
          var It = th(), Nn = u(It);
          L((Tt, Ot) => E(Nn, `${Tt ?? ""}${Ot ?? ""} loaded${n(T).exhausted ? " · all of them" : ""}${n(T).loading ? " · loading…" : ""} `), [
            () => qe(n(T).count),
            () => n(T).total ? " of " + qe(n(T).total) : ""
          ]), S(et, It);
        }, lr = (et) => {
          var It = nh();
          S(et, It);
        };
        G(jn, (et) => {
          n(ie) ? et(sr) : n(j).sheet === !1 && et(lr, 1);
        });
      }
      L(() => {
        E(st, `${n(j).id ?? ""} · ${n(j).title ?? ""}`), E(Dt, n(j).blurb);
      }), S(M, ee);
    };
    G(Ps, (M) => {
      n(a) === "triage" && M(Ro);
    });
  }
  var Rs = v(Ps, 2);
  {
    var Oo = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), ke = /* @__PURE__ */ Y(() => n(a) === "triage"), st = /* @__PURE__ */ Y(() => n(a) === "grid" && n(de)), it = /* @__PURE__ */ Y(() => n(a) === "grid" ? n(Ee) : "plain"), Dt = /* @__PURE__ */ Y(() => !n(F)), tn = /* @__PURE__ */ Y(() => n(a) === "grid" ? un : null);
        Rn(
          pl(M, {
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
              return n(tn);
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
    G(Rs, (M) => {
      (n(ie) || n(a) === "grid") && M(Oo);
    });
  }
  var Co = v(Rs, 2);
  {
    var jo = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => JSON.stringify(n(ue)));
        Rn(
          pl(M, {
            get key() {
              return n(ee);
            },
            fetchPage: So,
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
    G(Co, (M) => {
      n(F) && M(jo);
    });
  }
  var Os = v(ya, 2);
  {
    var No = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => n(F) ? null : (ke) => ys(ke, n(C).at));
        Pf(M, {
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
          caption: en,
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
    G(Os, (M) => {
      n(C) && M(No);
    });
  }
  var Cs = v(Os, 2);
  {
    var Lo = (M) => {
      {
        let ee = /* @__PURE__ */ Y(() => Hn(n(ne)));
        lo(M, {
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
    G(Cs, (M) => {
      n(ne) && M(Lo);
    });
  }
  var Io = v(Cs, 2);
  {
    var zo = (M) => {
      var ee = ah();
      let ke;
      var st = u(ee);
      L(() => {
        ke = Pe(ee, 1, "status", null, ke, { bare: n(a) === "grid" }), E(st, n(z));
      }), S(M, ee);
    };
    G(Io, (M) => {
      n(z) && M(zo);
    });
  }
  L(() => Ms = Pe(ya, 1, "shell", null, Ms, { bare: n(a) === "grid" })), S(e, Ss), Je();
}
nt(["click"]);
ku();
hs();
pc(location.pathname === "/add" ? _d : lh, { target: document.getElementById("app") });
