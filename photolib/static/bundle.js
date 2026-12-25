var zs = Array.isArray, zi = Array.prototype.indexOf, za = Array.prototype.includes, Ga = Array.from, Fi = Object.defineProperty, qr = Object.getOwnPropertyDescriptor, Di = Object.getOwnPropertyDescriptors, qi = Object.prototype, Bi = Array.prototype, ul = Object.getPrototypeOf, go = Object.isExtensible;
function Hi(t) {
  return typeof t == "function";
}
const rn = () => {
};
function Ki(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function dl() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function Yi(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function Sr(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const Wt = 2, Kr = 4, Xa = 8, fl = 1 << 24, Tn = 16, An = 32, or = 64, _s = 128, Mn = 512, zt = 1024, Ft = 2048, zn = 4096, an = 8192, gn = 16384, Or = 32768, ms = 1 << 25, hr = 65536, Fa = 1 << 17, Ui = 1 << 18, Jr = 1 << 19, Wi = 1 << 20, Xn = 1 << 25, Pr = 65536, Da = 1 << 21, Br = 1 << 22, vr = 1 << 23, Er = Symbol("$state"), Gi = Symbol("legacy props"), Xi = Symbol(""), vl = Symbol("attributes"), bs = Symbol("class"), ws = Symbol("style"), ys = Symbol("text"), La = Symbol("form reset"), wa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Vi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ji(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Zi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Qi(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function $i(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ec() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function tc(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function nc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function rc(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ac() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function oc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function lc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ic = 1, cc = 2, hl = 4, uc = 8, dc = 16, fc = 1, vc = 4, hc = 8, pc = 16, gc = 1, _c = 2, mc = 4, pl = 1, bc = 2, It = Symbol("uninitialized"), wc = "http://www.w3.org/1999/xhtml";
function yc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function xc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function kc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function gl(t) {
  return t === this.v;
}
function Sc(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function _l(t) {
  return !Sc(t, this.v);
}
let Qt = null;
function Yr(t) {
  Qt = t;
}
function dt(t, e = !1, r) {
  Qt = {
    p: Qt,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      ot
    ),
    l: null
  };
}
function ft(t) {
  var e = (
    /** @type {ComponentContext} */
    Qt
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Il(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, Qt = e.p, t ?? /** @type {T} */
  {};
}
function ml() {
  return !0;
}
let xr = [];
function bl() {
  var t = xr;
  xr = [], Ki(t);
}
function On(t) {
  if (xr.length === 0 && !va) {
    var e = xr;
    queueMicrotask(() => {
      e === xr && bl();
    });
  }
  xr.push(t);
}
function Ec() {
  for (; xr.length > 0; )
    bl();
}
function wl(t) {
  var e = ot;
  if (e === null)
    return it.f |= vr, t;
  if ((e.f & Or) === 0 && (e.f & Kr) === 0)
    throw t;
  fr(t, e);
}
function fr(t, e) {
  if (!(e !== null && (e.f & gn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & _s) !== 0) {
        if ((e.f & Or) === 0)
          throw t;
        try {
          e.b.error(t);
          return;
        } catch (r) {
          t = r;
        }
      }
      e = e.parent;
    }
    throw t;
  }
}
const Tc = -7169;
function Lt(t, e) {
  t.f = t.f & Tc | e;
}
function Fs(t) {
  (t.f & Mn) !== 0 || t.deps === null ? Lt(t, zt) : Lt(t, zn);
}
function yl(t) {
  if (t !== null)
    for (const e of t)
      (e.f & Wt) === 0 || (e.f & Pr) === 0 || (e.f ^= Pr, yl(
        /** @type {Derived} */
        e.deps
      ));
}
function xl(t, e, r) {
  (t.f & Ft) !== 0 ? e.add(t) : (t.f & zn) !== 0 && r.add(t), yl(t.deps), Lt(t, zt);
}
let Ta = !1;
function Mc(t) {
  var e = Ta;
  try {
    return Ta = !1, [t(), Ta];
  } finally {
    Ta = e;
  }
}
function kl(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, On(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let _o = !1;
function Ac() {
  _o || (_o = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[La]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Rc(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  xa(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function Zn(t) {
  var e = it, r = ot;
  Rn(null), Jn(null);
  try {
    return t();
  } finally {
    Rn(e), Jn(r);
  }
}
function Pc(t, e, r, a = r) {
  t.addEventListener(e, () => Zn(r));
  const s = (
    /** @type {any} */
    t[La]
  );
  s ? t[La] = () => {
    s(), a(!0);
  } : t[La] = () => a(!0), Ac();
}
function Cc(t) {
  let e = 0, r = Cr(0), a;
  return () => {
    Ks() && (n(r), Va(() => (e === 0 && (a = nn(() => t(() => ha(r)))), e += 1, () => {
      On(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, ha(r));
      });
    })));
  };
}
var Lc = hr | Jr;
function Oc(t, e, r, a) {
  new Nc(t, e, r, a);
}
class Nc {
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
  #m = Cc(() => (this.#d = Cr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(e, r, a, s) {
    this.#e = e, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        ot
      );
      l.b = this, l.f |= _s, a(o);
    }, this.parent = /** @type {Effect} */
    ot.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ka(() => {
      this.#v();
    }, Lc);
  }
  #_() {
    try {
      this.#o = En(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(e);
    On(s), r && (this.#i = En(() => {
      r(
        this.#e,
        () => e,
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
  #b(e) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        kc();
        return;
      }
      r = !0, a && lc(), this.#i !== null && Mr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#n = En(() => e(this.#e)), On(() => {
      var r = this.#s = document.createDocumentFragment(), a = sr();
      r.append(a), this.#o = this.#h(() => En(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Mr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        at
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = En(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Us(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = En(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          at
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(e) {
    this.is_pending = !1, e.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(e) {
    xl(e, this.#f, this.#g);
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
  #h(e) {
    var r = ot, a = it, s = Qt;
    Jn(this.#a), Rn(this.#a), Yr(this.#a.ctx);
    try {
      return pr.ensure(), e();
    } catch (o) {
      return wl(o), null;
    } finally {
      Jn(r), Rn(a), Yr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(e, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(e, r);
      return;
    }
    this.#c += e, this.#c === 0 && (this.#w(r), this.#n && Mr(this.#n, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#p += e, !(!this.#d || this.#u) && (this.#u = !0, On(() => {
      this.#u = !1, this.#d && Ur(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#m(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    at?.is_fork ? (this.#o && at.skip_effect(this.#o), this.#n && at.skip_effect(this.#n), this.#i && at.skip_effect(this.#i), at.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (vn(this.#o), this.#o = null), this.#n && (vn(this.#n), this.#n = null), this.#i && (vn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return En(() => {
            var i = (
              /** @type {Effect} */
              ot
            );
            i.b = this, i.f |= _s, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return fr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    On(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        fr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => fr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function jc(t, e, r, a) {
  const s = ga;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    ot
  ), c = Ic(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & gn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (b) {
        fr(b, i);
      }
      qa();
    }
  }
  var v = Sl();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function p() {
    Promise.all(r.map((g) => /* @__PURE__ */ zc(g))).then(d).catch((g) => fr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), p(), qa();
  }) : p();
}
function Ic() {
  var t = (
    /** @type {Effect} */
    ot
  ), e = it, r = Qt, a = (
    /** @type {Batch} */
    at
  );
  return function(o = !0) {
    Jn(t), Rn(e), Yr(r), o && (t.f & gn) === 0 && (a?.activate(), a?.apply());
  };
}
function qa(t = !0) {
  Jn(null), Rn(null), Yr(null), t && at?.deactivate();
}
function Sl() {
  var t = (
    /** @type {Effect} */
    ot
  ), e = t.b, r = (
    /** @type {Batch} */
    at
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ga(t) {
  var e = Wt | Ft;
  return ot !== null && (ot.f |= Jr), {
    ctx: Qt,
    deps: null,
    effects: null,
    equals: gl,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      It
    ),
    wv: 0,
    parent: ot,
    ac: null
  };
}
const ia = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function zc(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    ot
  );
  a === null && Zi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Cr(
    /** @type {V} */
    It
  ), l = !it, i = /* @__PURE__ */ new Set();
  return $c(() => {
    var c = (
      /** @type {Effect} */
      ot
    ), u = dl();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== wa && u.reject(g);
      }).finally(qa);
    } catch (g) {
      u.reject(g), qa();
    }
    var d = (
      /** @type {Batch} */
      at
    );
    if (l) {
      if ((c.f & Or) !== 0)
        var v = Sl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ia);
      else
        for (const g of i.values())
          g.reject(ia);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const p = (g, b = void 0) => {
      v?.(), i.delete(u), b !== ia && (d.activate(), b ? (o.f |= vr, Ur(o, b)) : ((o.f & vr) !== 0 && (o.f ^= vr), Ur(o, g)), d.deactivate());
    };
    u.promise.then(p, (g) => p(null, g || "unknown"));
  }), xa(() => {
    for (const c of i)
      c.reject(ia);
  }), new Promise((c) => {
    function u(d) {
      function v() {
        d === s ? c(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function F(t) {
  const e = /* @__PURE__ */ ga(t);
  return Bl(e), e;
}
// @__NO_SIDE_EFFECTS__
function Ds(t) {
  const e = /* @__PURE__ */ ga(t);
  return e.equals = _l, e;
}
function Fc(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      vn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function qs(t) {
  var e, r = ot, a = t.parent;
  if (!lr && a !== null && t.v !== It && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (gn | an)) !== 0)
    return yc(), t.v;
  Jn(a);
  try {
    t.f &= ~Pr, Fc(t), e = Ul(t);
  } finally {
    Jn(r);
  }
  return e;
}
function El(t) {
  var e = qs(t);
  if (!t.equals(e) && (t.wv = Kl(), (!at?.is_fork || t.deps === null) && (at !== null ? (at.capture(t, e, !0), xs?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Lt(t, zt);
    return;
  }
  lr || (Nn !== null ? (Ks() || at?.is_fork) && Nn.set(t, e) : Fs(t));
}
function Dc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && Zn(() => {
        e.ac.abort(wa), e.ac = null;
      }), e.fn !== null && (e.teardown = rn), _a(e, 0), Ys(e));
}
function Tl(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Wr(e);
}
let $a = null, Nr = null, at = null, xs = null, Nn = null, ks = null, va = !1, es = !1, zr = null, Oa = null;
var mo = 0;
let qc = 1;
class pr {
  id = qc++;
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
    Nr === null ? $a = Nr = this : (Nr.#t = this, this.#r = Nr), Nr = this;
  }
  #m() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var e = a, r = !1; e.parent !== null; ) {
        if (this.#f.has(e)) {
          r = !0;
          break;
        }
        e = e.parent;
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
  skip_effect(e) {
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#g.delete(e);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(e, r = (a) => this.schedule(a)) {
    var a = this.#f.get(e);
    if (a) {
      this.#f.delete(e);
      for (var s of a.d)
        Lt(s, Ft), r(s);
      for (s of a.m)
        Lt(s, zn), r(s);
    }
    this.#g.add(e);
  }
  #_() {
    this.#e = !0, mo++ > 1e3 && (this.#h(), Hc());
    for (const c of this.#c)
      this.#u.delete(c), Lt(c, Ft), this.schedule(c);
    for (const c of this.#u)
      Lt(c, zn), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = zr = [], a = [], s = Oa = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Rl(c), this.#m() || this.discard(), u;
      }
    if (at = null, s.length > 0) {
      var o = pr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (zr = null, Oa = null, this.#m()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Al(c, u);
      s.length > 0 && /** @type {unknown} */
      at.#_();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), xs = this, bo(a), bo(r), xs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      at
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
  #y(e, r, a) {
    e.f ^= zt;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & (An | or)) !== 0, i = l && (o & zt) !== 0, c = i || (o & an) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= zt : (o & Kr) !== 0 ? r.push(s) : Sa(s) && ((o & Tn) !== 0 && this.#u.add(s), Wr(s));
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
  #b() {
    for (var e = this.#r; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(e) {
    for (const [a, s] of e.current)
      !this.previous.has(a) && e.previous.has(a) && this.previous.set(a, e.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of e.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    e.async_deriveds.clear(), this.transfer_effects(e.#c, e.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & Wt) !== 0 && (a.f & (Ft | zn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Wt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Br | Tn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Lt(l, Ft), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#h(), at = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(e) {
    for (var r = 0; r < e.length; r += 1)
      xl(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== It && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & vr) === 0 && (this.current.set(e, [r, a]), Nn?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    at = this;
  }
  deactivate() {
    at = null, Nn = null;
  }
  flush() {
    try {
      es = !0, at = this, this.#_();
    } finally {
      mo = 0, ks = null, zr = null, Oa = null, es = !1, at = null, Nn = null, Tr.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(ia);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#p.push(e);
  }
  #w() {
    for (let v = $a; v !== null; v = v.#t) {
      var e = v.id < this.id, r = [];
      for (const [p, [g, b]] of this.current) {
        if (v.current.has(p)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(p)[0]
          );
          if (e && g !== a)
            v.current.set(p, [g, b]);
          else
            continue;
        }
        r.push(p);
      }
      if (e)
        for (const [p, g] of this.async_deriveds) {
          const b = v.async_deriveds.get(p);
          b && g.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...v.current.keys()].filter(
        (p) => !/** @type {[any, boolean]} */
        v.current.get(p)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((p) => !this.current.has(p));
        if (o.length === 0)
          e && v.discard();
        else if (r.length > 0) {
          if (e)
            for (const p of this.#g)
              v.unskip_effect(p, (g) => {
                (g.f & (Tn | Br)) !== 0 ? v.schedule(g) : v.#v([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Ml(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([p, g]) => {
            const b = this.current.get(p);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([p]) => p);
          if (u.length > 0)
            for (const p of this.#p)
              (p.f & (gn | an | Fa)) === 0 && Bs(p, u, i) && ((p.f & (Br | Tn)) !== 0 ? (Lt(p, Ft), v.schedule(p)) : v.#c.add(p));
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
  increment(e, r) {
    if (this.#o += 1, e) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, On(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(e, r) {
    for (const a of e)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    e.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(e) {
    this.#l.add(e);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(e) {
    this.#a.add(e);
  }
  settled() {
    return (this.#i ??= dl()).promise;
  }
  static ensure() {
    if (at === null) {
      const e = at = new pr();
      !es && !va && On(() => {
        e.#e || e.flush();
      });
    }
    return at;
  }
  apply() {
    {
      Nn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (ks = e, e.b?.is_pending && (e.f & (Kr | Xa | fl)) !== 0 && (e.f & Or) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (zr !== null && r === ot && (it === null || (it.f & Wt) === 0))
        return;
      if ((a & (or | An)) !== 0) {
        if ((a & zt) === 0)
          return;
        r.f ^= zt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var e = this.#r, r = this.#t;
      e === null ? $a = r : e.#t = r, r === null ? Nr = e : r.#r = e, this.linked = !1;
    }
  }
}
function Bc(t) {
  var e = va;
  va = !0;
  try {
    for (var r; ; ) {
      if (Ec(), at === null)
        return (
          /** @type {T} */
          r
        );
      at.flush();
    }
  } finally {
    va = e;
  }
}
function Hc() {
  try {
    nc();
  } catch (t) {
    fr(t, ks);
  }
}
let tr = null;
function bo(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (gn | an)) === 0 && Sa(a) && (tr = /* @__PURE__ */ new Set(), Wr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Fl(a), tr?.size > 0)) {
        Tr.clear();
        for (const s of tr) {
          if ((s.f & (gn | an)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            tr.has(l) && (tr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (gn | an)) === 0 && Wr(c);
          }
        }
        tr.clear();
      }
    }
    tr = null;
  }
}
function Ml(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Wt) !== 0 ? Ml(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (Br | Tn)) !== 0 && (o & Ft) === 0 && Bs(s, e, a) && (Lt(s, Ft), Hs(
        /** @type {Effect} */
        s
      ));
    }
}
function Bs(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (za.call(e, s))
        return !0;
      if ((s.f & Wt) !== 0 && Bs(
        /** @type {Derived} */
        s,
        e,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(t, !1), !1;
}
function Hs(t) {
  at.schedule(t);
}
function Al(t, e) {
  if (!((t.f & An) !== 0 && (t.f & zt) !== 0)) {
    (t.f & Ft) !== 0 ? e.d.push(t) : (t.f & zn) !== 0 && e.m.push(t), Lt(t, zt);
    for (var r = t.first; r !== null; )
      Al(r, e), r = r.next;
  }
}
function Rl(t) {
  Lt(t, zt);
  for (var e = t.first; e !== null; )
    Rl(e), e = e.next;
}
let Ba = /* @__PURE__ */ new Set();
const Tr = /* @__PURE__ */ new Map();
let Pl = !1;
function Cr(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: gl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function V(t, e) {
  const r = Cr(t);
  return Bl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Kc(t, e = !1, r = !0) {
  const a = Cr(t);
  return e || (a.equals = _l), a;
}
function _(t, e, r = !1) {
  it !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!jn || (it.f & Fa) !== 0) && ml() && (it.f & (Wt | Tn | Br | Fa)) !== 0 && (Vn === null || !Vn.has(t)) && oc();
  let a = r ? pt(e) : e;
  return Ur(t, a, Oa);
}
function Ur(t, e, r = null) {
  if (!t.equals(e)) {
    Tr.set(t, lr ? e : t.v);
    var a = pr.ensure();
    if (a.capture(t, e), (t.f & Wt) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Ft) !== 0 && qs(s), Nn === null && Fs(s);
    }
    t.wv = Kl(), Cl(t, Ft, r), ot !== null && (ot.f & zt) !== 0 && (ot.f & (An | or)) === 0 && (kn === null ? nu([t]) : kn.push(t)), !a.is_fork && Ba.size > 0 && !Pl && Yc();
  }
  return e;
}
function Yc() {
  Pl = !1;
  for (const t of Ba) {
    (t.f & zt) !== 0 && Lt(t, zn);
    let e;
    try {
      e = Sa(t);
    } catch {
      e = !0;
    }
    e && Wr(t);
  }
  Ba.clear();
}
function Uc(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return _(t, r), a;
}
function ha(t) {
  _(t, t.v + 1);
}
function Cl(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Ft) === 0;
      if (c && Lt(l, e), (i & Fa) !== 0)
        Ba.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Nn?.delete(u), (i & Pr) === 0 && (i & Mn && (ot === null || (ot.f & Da) === 0) && (l.f |= Pr), Cl(u, zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Tn) !== 0 && tr !== null && tr.add(d), r !== null ? r.push(d) : Hs(d);
      }
    }
}
function pt(t) {
  if (typeof t != "object" || t === null || Er in t)
    return t;
  const e = ul(t);
  if (e !== qi && e !== Bi)
    return t;
  var r = /* @__PURE__ */ new Map(), a = zs(t), s = /* @__PURE__ */ V(0), o = Ar, l = (i) => {
    if (Ar === o)
      return i();
    var c = it, u = Ar;
    Rn(null), xo(o);
    var d = i();
    return Rn(c), xo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && ac();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ V(u.value);
          return r.set(c, v), v;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(It));
            r.set(c, d), ha(s);
          }
        } else
          _(u, It), ha(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Er)
          return t;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || qr(i, c)?.writable) && (d = l(() => {
          var g = pt(v ? i[c] : It), b = /* @__PURE__ */ V(g);
          return b;
        }), r.set(c, d)), d !== void 0) {
          var p = n(d);
          return p === It ? void 0 : p;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), p = v?.v;
          if (v !== void 0 && p !== It)
            return {
              enumerable: !0,
              configurable: !0,
              value: p,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Er)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== It || Reflect.has(i, c);
        if (u !== void 0 || ot !== null && (!d || qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var p = d ? pt(i[c]) : It, g = /* @__PURE__ */ V(p);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === It)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), p = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? _(b, It) : g in i && (b = l(() => /* @__PURE__ */ V(It)), r.set(g + "", b));
          }
        if (v === void 0)
          (!p || qr(i, c)?.writable) && (v = l(() => /* @__PURE__ */ V(void 0)), _(v, pt(u)), r.set(c, v));
        else {
          p = v.v !== It;
          var k = l(() => pt(u));
          _(v, k);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !p) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= w.v && _(w, E + 1);
          }
          ha(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var p = r.get(v);
          return p === void 0 || p.v !== It;
        });
        for (var [u, d] of r)
          d.v !== It && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        sc();
      }
    }
  );
}
function wo(t) {
  try {
    if (t !== null && typeof t == "object" && Er in t)
      return t[Er];
  } catch {
  }
  return t;
}
function Wc(t, e) {
  return Object.is(wo(t), wo(e));
}
var Vt, Ll, Ol, Nl;
function Gc() {
  if (Vt === void 0) {
    Vt = window, Ll = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Ol = qr(e, "firstChild").get, Nl = qr(e, "nextSibling").get, go(t) && (t[bs] = void 0, t[vl] = null, t[ws] = void 0, t.__e = void 0), go(r) && (r[ys] = void 0);
  }
}
function sr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function nr(t) {
  return (
    /** @type {TemplateNode | null} */
    Ol.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function ya(t) {
  return (
    /** @type {TemplateNode | null} */
    Nl.call(t)
  );
}
function f(t, e) {
  return /* @__PURE__ */ nr(t);
}
function Ue(t, e = !1) {
  {
    var r = /* @__PURE__ */ nr(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ya(r) : r;
  }
}
function h(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ya(a);
  return a;
}
function Xc(t) {
  t.textContent = "";
}
function jl() {
  return !1;
}
function Vc(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Jc(t) {
  ot === null && (it === null && tc(), ec()), lr && $i();
}
function Zc(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function ir(t, e) {
  var r = ot;
  r !== null && (r.f & an) !== 0 && (t |= an);
  var a = {
    ctx: Qt,
    deps: null,
    nodes: null,
    f: t | Ft | Mn,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  at?.register_created_effect(a);
  var s = a;
  if ((t & Kr) !== 0)
    zr !== null ? zr.push(a) : pr.ensure().schedule(a);
  else if (e !== null) {
    try {
      Wr(a);
    } catch (l) {
      throw vn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Jr) === 0 && (s = s.first, (t & Tn) !== 0 && (t & hr) !== 0 && s !== null && (s.f |= hr));
  }
  if (s !== null && (s.parent = r, r !== null && Zc(s, r), it !== null && (it.f & Wt) !== 0 && (t & or) === 0)) {
    var o = (
      /** @type {Derived} */
      it
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Ks() {
  return it !== null && !jn;
}
function xa(t) {
  const e = ir(Xa, null);
  return Lt(e, zt), e.teardown = t, e;
}
function yt(t) {
  Jc();
  var e = (
    /** @type {Effect} */
    ot.f
  ), r = !it && (e & An) !== 0 && Qt !== null && !Qt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Qt
    );
    (a.e ??= []).push(t);
  } else
    return Il(t);
}
function Il(t) {
  return ir(Kr | Wi, t);
}
function Qc(t) {
  pr.ensure();
  const e = ir(or | Jr, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? Mr(e, () => {
      vn(e), a(void 0);
    }) : (vn(e), a(void 0));
  });
}
function Zr(t) {
  return ir(Kr, t);
}
function $c(t) {
  return ir(Br | Jr, t);
}
function Va(t, e = 0) {
  return ir(Xa | e, t);
}
function j(t, e = [], r = [], a = []) {
  jc(a, e, r, (s) => {
    ir(Xa, () => {
      t(...s.map(n));
    });
  });
}
function ka(t, e = 0) {
  var r = ir(Tn | e, t);
  return r;
}
function En(t) {
  return ir(An | Jr, t);
}
function zl(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = lr, a = it;
    yo(!0), Rn(null);
    try {
      e.call(null);
    } finally {
      yo(r), Rn(a);
    }
  }
}
function Ys(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Zn(() => {
      s.abort(wa);
    });
    var a = r.next;
    (r.f & or) !== 0 ? r.parent = null : vn(r, e), r = a;
  }
}
function eu(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & An) === 0 && vn(e), e = r;
  }
}
function vn(t, e = !0) {
  var r = !1;
  (e || (t.f & Ui) !== 0) && t.nodes !== null && t.nodes.end !== null && (tu(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= ms, Ys(t, e && !r), _a(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  zl(t), t.f ^= ms, t.f |= gn;
  var s = t.parent;
  s !== null && s.first !== null && Fl(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function tu(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ ya(t);
    t.remove(), t = r;
  }
}
function Fl(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function Mr(t, e, r = !0) {
  var a = [];
  Dl(t, a, !0);
  var s = () => {
    r && vn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Dl(t, e, r) {
  if ((t.f & an) === 0) {
    t.f ^= an;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & or) === 0) {
        var l = (s.f & hr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & An) !== 0 && (t.f & Tn) !== 0;
        Dl(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ha(t) {
  ql(t, !0);
}
function ql(t, e) {
  if ((t.f & an) !== 0) {
    t.f ^= an, (t.f & zt) === 0 && (Lt(t, Ft), pr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & hr) !== 0 || (r.f & An) !== 0;
      ql(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Us(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ya(r);
      e.append(r), r = s;
    }
}
let Na = !1, lr = !1;
function yo(t) {
  lr = t;
}
let it = null, jn = !1;
function Rn(t) {
  it = t;
}
let ot = null;
function Jn(t) {
  ot = t;
}
let Vn = null;
function Bl(t) {
  it !== null && (Vn ??= /* @__PURE__ */ new Set()).add(t);
}
let dn = null, pn = 0, kn = null;
function nu(t) {
  kn = t;
}
let Hl = 1, kr = 0, Ar = kr;
function xo(t) {
  Ar = t;
}
function Kl() {
  return ++Hl;
}
function Sa(t) {
  var e = t.f;
  if ((e & Ft) !== 0)
    return !0;
  if (e & Wt && (t.f &= ~Pr), (e & zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Sa(
        /** @type {Derived} */
        o
      ) && El(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Mn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Nn === null && Lt(t, zt);
  }
  return !1;
}
function Yl(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(Vn !== null && Vn.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Wt) !== 0 ? Yl(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Lt(o, Ft) : (o.f & zt) !== 0 && Lt(o, zn), Hs(
        /** @type {Effect} */
        o
      ));
    }
}
function Ul(t) {
  var e = dn, r = pn, a = kn, s = it, o = Vn, l = Qt, i = jn, c = Ar, u = t.f;
  dn = /** @type {null | Value[]} */
  null, pn = 0, kn = null, it = (u & (An | or)) === 0 ? t : null, Vn = null, Yr(t.ctx), jn = !1, Ar = ++kr, t.ac !== null && (Zn(() => {
    t.ac.abort(wa);
  }), t.ac = null);
  try {
    t.f |= Da;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= Or;
    var p = t.deps, g = at?.is_fork;
    if (dn !== null) {
      var b;
      if (g || _a(t, pn), p !== null && pn > 0)
        for (p.length = pn + dn.length, b = 0; b < dn.length; b++)
          p[pn + b] = dn[b];
      else
        t.deps = p = dn;
      if (Ks() && (t.f & Mn) !== 0)
        for (b = pn; b < p.length; b++)
          (p[b].reactions ??= []).push(t);
    } else !g && p !== null && pn < p.length && (_a(t, pn), p.length = pn);
    if (ml() && kn !== null && !jn && p !== null && (t.f & (Wt | zn | Ft)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      kn.length; b++)
        Yl(
          kn[b],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (kr++, s.deps !== null)
        for (let k = 0; k < r; k += 1)
          s.deps[k].rv = kr;
      if (e !== null)
        for (const k of e)
          k.rv = kr;
      kn !== null && (a === null ? a = kn : a.push(.../** @type {Source[]} */
      kn));
    }
    return (t.f & vr) !== 0 && (t.f ^= vr), v;
  } catch (k) {
    return wl(k);
  } finally {
    t.f ^= Da, dn = e, pn = r, kn = a, it = s, Vn = o, Yr(l), jn = i, Ar = c;
  }
}
function ru(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = zi.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & Wt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (dn === null || !za.call(dn, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Mn) !== 0 && (o.f ^= Mn, o.f &= ~Pr), o.v !== It && Fs(o), o.ac !== null && Zn(() => {
      o.ac.abort(wa), o.ac = null, Lt(o, Ft);
    }), Dc(o), _a(o, 0);
  }
}
function _a(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      ru(t, r[a]);
}
function Wr(t) {
  var e = t.f;
  if ((e & gn) === 0) {
    Lt(t, zt);
    var r = ot, a = Na;
    ot = t, Na = (e & (An | or)) === 0;
    try {
      (e & (Tn | fl)) !== 0 ? eu(t) : Ys(t), zl(t);
      var s = Ul(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Hl;
      var o;
    } finally {
      Na = a, ot = r;
    }
  }
}
async function gr() {
  await Promise.resolve(), Bc();
}
function n(t) {
  var e = t.f, r = (e & Wt) !== 0;
  if (it !== null && !jn) {
    var a = ot !== null && (ot.f & gn) !== 0;
    if (!a && (Vn === null || !Vn.has(t))) {
      var s = it.deps;
      if ((it.f & Da) !== 0)
        t.rv < kr && (t.rv = kr, dn === null && s !== null && s[pn] === t ? pn++ : dn === null ? dn = [t] : dn.push(t));
      else {
        it.deps ??= [], za.call(it.deps, t) || it.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [it] : za.call(o, it) || o.push(it);
      }
    }
  }
  if (lr && Tr.has(t))
    return Tr.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (lr) {
      var i = l.v;
      return ((l.f & zt) === 0 && l.reactions !== null || Gl(l)) && (i = qs(l)), Tr.set(l, i), i;
    }
    var c = (l.f & Mn) === 0 && !jn && it !== null && (Na || (it.f & Mn) !== 0), u = (l.f & Or) === 0;
    Sa(l) && (c && (l.f |= Mn), El(l)), c && !u && (Tl(l), Wl(l));
  }
  if (Nn?.has(t))
    return Nn.get(t);
  if ((t.f & vr) !== 0)
    throw t.v;
  return t.v;
}
function Wl(t) {
  if (t.f |= Mn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & Wt) !== 0 && (e.f & Mn) === 0 && (Tl(
        /** @type {Derived} */
        e
      ), Wl(
        /** @type {Derived} */
        e
      ));
}
function Gl(t) {
  if (t.v === It) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (Tr.has(e) || (e.f & Wt) !== 0 && Gl(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function nn(t) {
  var e = jn;
  try {
    return jn = !0, t();
  } finally {
    jn = e;
  }
}
const au = ["touchstart", "touchmove"];
function su(t) {
  return au.includes(t);
}
const ca = Symbol("events"), Xl = /* @__PURE__ */ new Set(), Ss = /* @__PURE__ */ new Set();
function ou(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || Es.call(e, o), !o.cancelBubble)
      return Zn(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? On(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function At(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = ou(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && xa(() => {
    e.removeEventListener(t, l, o);
  });
}
function J(t, e, r) {
  (e[ca] ??= {})[t] = r;
}
function xt(t) {
  for (var e = 0; e < t.length; e++)
    Xl.add(t[e]);
  for (var r of Ss)
    r(t);
}
let ko = null;
function Es(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ko = t;
  var l = 0, i = ko === t && t[ca];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[ca] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Fi(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = it, v = ot;
    Rn(null), Jn(null);
    try {
      for (var p, g = []; o !== null && o !== e; ) {
        try {
          var b = o[ca]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (k) {
          p ? g.push(k) : p = k;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (p) {
        for (let k of g)
          queueMicrotask(() => {
            throw k;
          });
        throw p;
      }
    } finally {
      t[ca] = e, delete t.currentTarget, Rn(d), Jn(v);
    }
  }
}
const lu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function iu(t) {
  return (
    /** @type {string} */
    lu?.createHTML(t) ?? t
  );
}
function Vl(t) {
  var e = Vc("template");
  return e.innerHTML = iu(t.replaceAll("<!>", "<!---->")), e.content;
}
function Gr(t, e) {
  var r = (
    /** @type {Effect} */
    ot
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(t, e) {
  var r = (e & pl) !== 0, a = (e & bc) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Vl(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ nr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ll ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Gr(i, c);
    } else
      Gr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function cu(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & pl) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Vl(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ nr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ nr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ nr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ nr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Gr(d, v);
    } else
      Gr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function mn(t, e) {
  return /* @__PURE__ */ cu(t, e, "svg");
}
function Yt(t = "") {
  {
    var e = sr(t + "");
    return Gr(e, e), e;
  }
}
function In() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = sr();
  return t.append(e, r), Gr(e, r), t;
}
function y(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let Ts = !0;
function O(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[ys] ??= t.nodeValue) && (t[ys] = r, t.nodeValue = `${r}`);
}
function uu(t, e) {
  return du(t, e);
}
const Ma = /* @__PURE__ */ new Map();
function du(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Gc();
  var c = void 0, u = Qc(() => {
    var d = r ?? e.appendChild(sr());
    Oc(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        dt({});
        var b = (
          /** @type {ComponentContext} */
          Qt
        );
        o && (b.c = o), s && (a.$$events = s), Ts = l, c = t(g, a) || {}, Ts = !0, ft();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), p = (g) => {
      for (var b = 0; b < g.length; b++) {
        var k = g[b];
        if (!v.has(k)) {
          v.add(k);
          var m = su(k);
          for (const M of [e, document]) {
            var w = Ma.get(M);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Ma.set(M, w));
            var E = w.get(k);
            E === void 0 ? (M.addEventListener(k, Es, { passive: m }), w.set(k, 1)) : w.set(k, E + 1);
          }
        }
      }
    };
    return p(Ga(Xl)), Ss.add(p), () => {
      for (var g of v)
        for (const m of [e, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Ma.get(m)
          ), k = (
            /** @type {number} */
            b.get(g)
          );
          --k == 0 ? (m.removeEventListener(g, Es), b.delete(g), b.size === 0 && Ma.delete(m)) : b.set(g, k);
        }
      Ss.delete(p), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return fu.set(c, u), c;
}
let fu = /* @__PURE__ */ new WeakMap();
class Ws {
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
  constructor(e, r = !0) {
    this.anchor = e, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (e) => {
    if (this.#e.has(e)) {
      var r = (
        /** @type {Key} */
        this.#e.get(e)
      ), a = this.#r.get(r);
      if (a)
        Ha(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ha(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (vn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Us(l, u), u.append(sr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            vn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Mr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (vn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      at
    ), s = jl();
    if (r && !this.#r.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = sr();
        o.append(l), this.#t.set(e, {
          effect: En(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          e,
          En(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#r)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function X(t, e, r = !1) {
  var a = new Ws(t), s = r ? hr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  ka(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const vu = Symbol("NaN");
function Ms(t, e, r) {
  var a = new Ws(t);
  ka(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    vu), a.ensure(s, r);
  });
}
function Gn(t, e) {
  return e;
}
function hu(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let v = e[i];
    Mr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            As(t, Ga(o.done)), p.delete(o), p.size === 0 && (t.outrogroups = null);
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
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Xc(d), d.append(u), t.items.clear();
    }
    As(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function As(t, e, r = !0) {
  var a;
  if (t.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (a?.has(o)) {
      o.f |= Xn;
      const l = document.createDocumentFragment();
      Us(o, l);
    } else
      vn(e[s], r);
  }
}
var So;
function ut(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & hl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(sr());
  }
  var d = null, v = /* @__PURE__ */ Ds(() => {
    var M = r();
    return (
      /** @type {V[]} */
      zs(M) ? M : M == null ? [] : Ga(M)
    );
  }), p, g = /* @__PURE__ */ new Map(), b = !0;
  function k(M) {
    (E.effect.f & gn) === 0 && (E.pending.delete(M), E.fallback = d, pu(E, p, l, e, a), d !== null && (p.length === 0 ? (d.f & Xn) === 0 ? Ha(d) : (d.f ^= Xn, ua(d, null, l)) : Mr(d, () => {
      d = null;
    })));
  }
  function m(M) {
    E.pending.delete(M);
  }
  var w = ka(() => {
    p = /** @type {V[]} */
    n(v);
    for (var M = p.length, P = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      at
    ), A = jl(), K = 0; K < M; K += 1) {
      var Z = p[K], D = a(Z, K), L = b ? null : i.get(D);
      L ? (L.v && Ur(L.v, Z), L.i && Ur(L.i, K), A && C.unskip_effect(L.e)) : (L = gu(
        i,
        b ? l : So ??= sr(),
        Z,
        D,
        K,
        s,
        e,
        r
      ), b || (L.e.f |= Xn), i.set(D, L)), P.add(D);
    }
    if (M === 0 && o && !d && (b ? d = En(() => o(l)) : (d = En(() => o(So ??= sr())), d.f |= Xn)), M > P.size && Qi(), !b)
      if (g.set(C, P), A) {
        for (const [B, Y] of i)
          P.has(B) || C.skip_effect(Y.e);
        C.oncommit(k), C.ondiscard(m);
      } else
        k(C);
    n(v);
  }), E = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function aa(t) {
  for (; t !== null && (t.f & An) === 0; )
    t = t.next;
  return t;
}
function pu(t, e, r, a, s) {
  var o = (a & uc) !== 0, l = e.length, i = t.items, c = aa(t.effect.first), u, d = null, v, p = [], g = [], b, k, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = e[w], k = s(b, w), m = /** @type {EachItem} */
      i.get(k).e, (m.f & Xn) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = e[w], k = s(b, w), m = /** @type {EachItem} */
    i.get(k).e, t.outrogroups !== null)
      for (const L of t.outrogroups)
        L.pending.delete(m), L.done.delete(m);
    if ((m.f & an) !== 0 && (Ha(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Xn) !== 0)
      if (m.f ^= Xn, m === c)
        ua(m, null, r);
      else {
        var E = d ? d.next : c;
        m === t.effect.last && (t.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), dr(t, d, m), dr(t, m, E), ua(m, E, r), d = m, p = [], g = [], c = aa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (p.length < g.length) {
          var M = g[0], P;
          d = M.prev;
          var C = p[0], A = p[p.length - 1];
          for (P = 0; P < p.length; P += 1)
            ua(p[P], M, r);
          for (P = 0; P < g.length; P += 1)
            u.delete(g[P]);
          dr(t, C.prev, A.next), dr(t, d, C), dr(t, A, M), c = M, d = A, w -= 1, p = [], g = [];
        } else
          u.delete(m), ua(m, c, r), dr(t, m.prev, m.next), dr(t, m, d === null ? t.effect.first : d.next), dr(t, d, m), d = m;
        continue;
      }
      for (p = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = aa(c.next);
      if (c === null)
        continue;
    }
    (m.f & Xn) === 0 && p.push(m), d = m, c = aa(m.next);
  }
  if (t.outrogroups !== null) {
    for (const L of t.outrogroups)
      L.pending.size === 0 && (As(t, Ga(L.done)), t.outrogroups?.delete(L));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & an) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & an) === 0 && c !== t.fallback && K.push(c), c = aa(c.next);
    var Z = K.length;
    if (Z > 0) {
      var D = (a & hl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < Z; w += 1)
          K[w].nodes?.a?.measure();
        for (w = 0; w < Z; w += 1)
          K[w].nodes?.a?.fix();
      }
      hu(t, K, D);
    }
  }
  o && On(() => {
    if (v !== void 0)
      for (m of v)
        m.nodes?.a?.apply();
  });
}
function gu(t, e, r, a, s, o, l, i) {
  var c = (l & ic) !== 0 ? (l & dc) === 0 ? /* @__PURE__ */ Kc(r, !1, !1) : Cr(r) : null, u = (l & cc) !== 0 ? Cr(s) : null;
  return {
    v: c,
    i: u,
    e: En(() => (o(e, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function ua(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & Xn) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ya(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function dr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function Ja(t, e, ...r) {
  var a = new Ws(t);
  ka(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, hr);
}
const _u = () => performance.now(), rr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => _u(),
  tasks: /* @__PURE__ */ new Set()
};
function Jl() {
  const t = rr.now();
  rr.tasks.forEach((e) => {
    e.c(t) || (rr.tasks.delete(e), e.f());
  }), rr.tasks.size !== 0 && rr.tick(Jl);
}
function mu(t) {
  let e;
  return rr.tasks.size === 0 && rr.tick(Jl), {
    promise: new Promise((r) => {
      rr.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      rr.tasks.delete(e);
    }
  };
}
function Aa(t, e) {
  Zn(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function bu(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Eo(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = bu(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const wu = (t) => t;
function yu(t, e, r) {
  var a = (
    /** @type {Effect} */
    ot
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = e()(this.element, { from: o, to: l }, r?.());
        i = Ka(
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
      if (!t.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var p = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: p.position,
            width: p.width,
            height: p.height,
            transform: p.transform
          }, p.position = "absolute", p.width = d, p.height = v;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var b = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            p.transform = p.transform ? `${p.transform} ${b}` : b;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function Xr(t, e, r, a) {
  var s = (t & gc) !== 0, o = (t & _c) !== 0, l = s && o, i = (t & mc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = e.inert, v = e.style.overflow, p, g;
  function b() {
    return Zn(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var k = {
    is_global: i,
    in() {
      if (e.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || p?.abort(), p = Ka(
        e,
        b(),
        g,
        1,
        () => {
          Aa(e, "introstart");
        },
        () => {
          Aa(e, "introend"), p?.abort(), p = u = void 0, e.style.overflow = v;
        }
      );
    },
    out(M) {
      if (!o) {
        M?.(), u = void 0;
        return;
      }
      e.inert = !0, g = Ka(
        e,
        b(),
        p,
        0,
        () => {
          Aa(e, "outrostart");
        },
        () => {
          Aa(e, "outroend"), M?.();
        }
      );
    },
    stop: () => {
      p?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ot
  );
  if ((m.nodes.t ??= []).push(k), s && Ts) {
    var w = i;
    if (!w) {
      for (var E = (
        /** @type {Effect | null} */
        m.parent
      ); E && (E.f & hr) !== 0; )
        for (; (E = E.parent) && (E.f & Tn) === 0; )
          ;
      w = !E || (E.f & Or) !== 0;
    }
    w && Zr(() => {
      nn(() => k.in());
    });
  }
}
function Ka(t, e, r, a, s, o) {
  var l = a === 1;
  if (Hi(e)) {
    var i, c = !1;
    return On(() => {
      if (!c) {
        var w = e({ direction: l ? "in" : "out" });
        i = Ka(t, w, r, a, s, o);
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
  if (r?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: rn,
      deactivate: rn,
      reset: rn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: p = wu } = e;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var b = Eo(d(0, 1));
    g.push(b, b);
  }
  var k = () => 1 - a, m = t.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var E = a - w, M = (
      /** @type {number} */
      e.duration * Math.abs(E)
    ), P = [];
    if (M > 0) {
      var C = !1;
      if (d)
        for (var A = Math.ceil(M / 16.666666666666668), K = 0; K <= A; K += 1) {
          var Z = w + E * p(K / A), D = Eo(d(Z, 1 - Z));
          P.push(D), C ||= D.overflow === "hidden";
        }
      C && (t.style.overflow = "hidden"), k = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + E * p(L / M);
      }, v && mu(() => {
        if (m.playState !== "running") return !1;
        var L = k();
        return v(L, 1 - L), !0;
      });
    }
    m = t.animate(P, { duration: M, fill: "forwards" }), m.onfinish = () => {
      k = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = rn);
    },
    deactivate: () => {
      o = rn;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => k()
  };
}
function Dt(t, e, r) {
  Zr(() => {
    var a = nn(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Zl(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Zl(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function xu() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Zl(t)) && (a && (a += " "), a += e);
  return a;
}
function Gs(t) {
  return typeof t == "object" ? xu(t) : t ?? "";
}
const To = [...` 	
\r\f \v\uFEFF`];
function ku(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || To.includes(a[l - 1])) && (i === a.length || To.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Mo(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Su(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += Mo(a)), s && (r += Mo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Oe(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[bs]
  );
  if (l !== r || l === void 0) {
    var i = ku(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[bs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function ts(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Et(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[ws]
  );
  if (s !== e) {
    var o = Su(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[ws] = e;
  } else a && (Array.isArray(a) ? (ts(t, r?.[0], a[0]), ts(t, r?.[1], a[1], "important")) : ts(t, r, a));
  return a;
}
function da(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!zs(e))
      return xc();
    for (var a of t.options)
      a.selected = e.includes(Ao(a));
    return;
  }
  for (a of t.options) {
    var s = Ao(a);
    if (Wc(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function Ra(t) {
  var e = new MutationObserver(() => {
    "__value" in t && da(t, t.__value);
  });
  e.observe(t, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), xa(() => {
    e.disconnect();
  });
}
function Ao(t) {
  return "__value" in t ? t.__value : t.value;
}
const Eu = Symbol("is custom element"), Tu = Symbol("is html"), Mu = Vi ? "progress" : "PROGRESS";
function Ir(t, e) {
  var r = Xs(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== Mu) || (t.value = e ?? "");
}
function Au(t, e) {
  var r = Xs(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function ue(t, e, r, a) {
  var s = Xs(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[Xi] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && Ru(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Xs(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[vl] ??= {
      [Eu]: t.nodeName.includes("-"),
      [Tu]: t.namespaceURI === wc
    }
  );
}
var Ro = /* @__PURE__ */ new Map();
function Ru(t) {
  var e = t.getAttribute("is") || t.nodeName, r = Ro.get(e);
  if (r) return r;
  Ro.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Di(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ul(s);
  }
  return r;
}
function Ql(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  Pc(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = ns(t) ? rs(o) : o, r(o), at !== null && a.add(at), await gr(), o !== (o = e())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var u = t.value.length;
        l === i && i === c && u > c ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  nn(e) == null && t.value && (r(ns(t) ? rs(t.value) : t.value), at !== null && a.add(at)), Va(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        at
      );
      if (a.has(o))
        return;
    }
    ns(t) && s === rs(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function ns(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function rs(t) {
  return t === "" ? null : +t;
}
class Vs {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(e) {
    this.#t = e;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(e, r) {
    var a = this.#e.get(e) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(e, a), this.#l().observe(e, this.#t), () => {
      var s = this.#e.get(e);
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#r.unobserve(e));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Vs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Pu = /* @__PURE__ */ new Vs({
  box: "border-box"
});
function Lr(t, e, r) {
  var a = Pu.observe(t, () => r(t[e]));
  Zr(() => (nn(() => r(t[e])), a));
}
function as(t, e) {
  return t === e || t?.[Er] === e;
}
function sn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Qt.r
  ), o = (
    /** @type {Effect} */
    ot
  );
  return Zr(() => {
    var l, i;
    return Va(() => {
      l = i, i = [], nn(() => {
        as(r(...i), t) || (e(t, ...i), l && as(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & ms; )
        c = c.parent;
      const u = () => {
        i && as(r(...i), t) && e(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Cu(t, e, r = e) {
  var a = t === "x", s = () => Zn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Va(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Zr(s), xa(() => {
    removeEventListener("scroll", s);
  });
}
function $l(t, e) {
  Rc(window, ["resize"], () => Zn(() => e(window[t])));
}
function ae(t, e, r, a) {
  var s = !0, o = (r & hc) !== 0, l = (r & pc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ga(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? nn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var p = Er in t || Gi in t;
    v = qr(t, e)?.set ?? (p && e in t ? (P) => t[e] = P : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Mc(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = d(), v && (rc(), v(g)));
  var k;
  if (k = () => {
    var P = (
      /** @type {V} */
      t[e]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (r & vc) === 0)
    return k;
  if (v) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, C) {
        return arguments.length > 0 ? ((!C || m || b) && v(C ? k() : P), P) : k();
      })
    );
  }
  var w = !1, E = ((r & fc) !== 0 ? ga : Ds)(() => (w = !1, k()));
  o && n(E);
  var M = (
    /** @type {Effect} */
    ot
  );
  return (
    /** @type {() => V} */
    (function(P, C) {
      if (arguments.length > 0) {
        const A = C ? n(E) : o ? pt(P) : P;
        return _(E, A), w = !0, i !== void 0 && (i = A), P;
      }
      return lr && w || (M.f & gn) !== 0 ? E.v : n(E);
    })
  );
}
function hn(t) {
  Qt === null && Ji(), yt(() => {
    const e = nn(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
const Lu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Lu);
function Ou(t) {
  const e = new URLSearchParams();
  for (const [a, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) e.append(a, String(o));
      else
        e.set(a, String(s));
  const r = e.toString();
  return r ? "?" + r : "";
}
async function Yn(t, e = {}) {
  const r = await fetch(t + Ou(e));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function mr(t, e) {
  const r = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(e)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Po(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Mt = {
  // --- reads
  photos: (t) => Yn("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Yn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Yn("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => Yn("/api/triage/counts", { ...Po(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Yn("/api/triage/files"),
  screen: (t, e = {}) => Yn("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Yn("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => Yn("/api/triage/page", { ...Po(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Yn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => mr("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => mr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => mr("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => mr("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => mr("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => mr("/api/reveal", { id: t }),
  revealOrigin: (t) => mr("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), e = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return e;
  },
  rebuildStatus: () => Yn("/api/triage/rebuild")
};
function Nu() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function ju(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const Co = ["B", "KB", "MB", "GB", "TB"];
function _n(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < Co.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${Co[r]}`;
}
function st(t) {
  return (Number(t) || 0).toLocaleString();
}
function Rr(t, e = "long") {
  const [r, a, s] = t.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: e === "long" ? "long" : "short",
    day: "numeric",
    month: e === "long" ? "long" : "short",
    year: "numeric"
  });
}
const Iu = new Intl.DateTimeFormat(void 0, { month: "long", year: "numeric" });
function zu(t) {
  if (!t) return "No date";
  const [e, r] = t.split("-").map(Number);
  return Iu.format(new Date(e, r - 1));
}
async function er(t, e) {
  let r;
  try {
    r = await fetch(`/api/import${t}`, e === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const Lo = 2e3, Sn = {
  status: () => er(""),
  drives: () => er("/drives"),
  shots: () => er("/shots"),
  pick: () => er("/pick", {}),
  scan: (t) => er("/scan", t === void 0 ? {} : { source: t }),
  add: () => er("/add", {}),
  stop: () => er("/stop", {}),
  drop: () => er("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += Lo)
      await er("/choose", { [t]: e.slice(r, r + Lo) });
  }
}, Rs = (t) => `/api/import/t/${t.s}.webp`, Fu = (t) => `/api/import/p/${t.s}.webp`, Du = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ya = (t) => Du[t.hint], ei = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Ps = (t) => t ? Rr(t) : "No reliable date";
function qu(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Za(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Cs = (t, e, r = e + "s") => `${st(t)} ${t === 1 ? e : r}`, Ls = (t, e) => [t && Cs(t, "photo"), e && Cs(e, "video")].filter(Boolean).join(" and "), Os = "http://www.w3.org/2000/svg", yr = {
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
}, ar = {
  ...yr,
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
}, Bu = [
  { dark: "tint", light: "tintLight", base: yr },
  { dark: "sheet", light: "sheetLight", base: ar },
  { dark: "control", light: "controlLight", base: ar },
  { dark: "ink", light: "inkLight", base: ar },
  { dark: "tally", light: "tallyLight", base: ar },
  { dark: "tallyInk", light: "tallyInkLight", base: ar }
], Ns = /* @__PURE__ */ new Set();
let Ln = { ...ar };
function Hu() {
  return Ln;
}
function ss(t) {
  Ln = Uu(t), Js();
  for (const e of Ns) e(Ln);
  return Ln;
}
function Ku(t) {
  return Ns.add(t), () => Ns.delete(t);
}
function fa(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Yu(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: Ut(fa(t.r, e.r), 0, 255),
    g: Ut(fa(t.g, e.g), 0, 255),
    b: Ut(fa(t.b, e.b), 0, 255),
    a: Ut(fa(t.a, e.a), 0, 1)
  };
}
function Uu(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(ar))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Yu(e[a], s) : r[a] = fa(e[a], s);
  return r;
}
function xn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Ct(a, 3)})`;
}
function Ct(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function Oo(t, e) {
  const r = 0.4 + Ut(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Ut(e, 0, 100) / 100) };
}
function No(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Ut(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return Ut(o ** (0.1 + Ut(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Wu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Gu(t, e, r) {
  const a = Ut(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const v = [], p = (g, b, k, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let E = Math.atan2(m, k);
    E < 0 && (E += Math.PI * 2);
    const M = Ct(No(E, r), 3);
    v.push(`rgba(255, 255, 255, ${M}) ${Ct(w / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -o, 0, 1);
  for (const [g, b, k] of Wu)
    for (let m = 0; m <= u; m++) {
      const [w, E] = d[k ? u - m : m];
      p(g * (i + w), b * (c + E), g * w ** (a - 1), -b * E ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ct(No(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Js() {
  const t = Ln, e = document.documentElement.style, r = Oo(t.refFresnelRange, t.refFresnelHardness), a = Oo(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Ct(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Ct(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", xn(t.tint)), e.setProperty("--glass-tint-light", xn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", xn(t.sheet)), e.setProperty("--glass-tint-sheet-light", xn(t.sheetLight)), e.setProperty("--glass-ctl-dark", xn(t.control)), e.setProperty("--glass-ctl-light", xn(t.controlLight)), e.setProperty("--glass-text-dark", xn(t.ink)), e.setProperty("--glass-text-light", xn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", xn(t.tally)), e.setProperty("--glass-tint-tally-light", xn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", xn(t.tallyInk)), e.setProperty("--glass-text-tally-light", xn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Ct(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Ct(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Ct(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Ct(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Ct(t.shadowX)}px ${Ct(-t.shadowY)}px ${Ct(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Ct(Ut(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Ct(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Ct(Math.log2(Ut(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Ct(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Ct(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ct(Ut(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Ct(a.width)}px`), e.setProperty("--glass-glare-blur", `${Ct(a.blur)}px`);
}
function Ut(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function Xu(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Vu = 0.75;
function Ju(t, e, r) {
  const a = t / 2, s = e / 2, o = Ut(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (p, g) => Xu(p - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let p = 0; p <= d; p++) {
    const g = 1 - p / d, b = Math.asin(Ut(g * g, 0, 1)), k = Math.asin(Ut(Math.sin(b) / c, 0, 1));
    v[p] = Math.tan(b - k) * i;
  }
  return (p, g) => {
    const b = Math.max(-u(p, g), Vu);
    if (b >= i) return null;
    const k = v[Math.round(b / i * d)];
    if (k === 0) return null;
    const m = 0.75, w = u(p + m, g) - u(p - m, g), E = u(p, g + m) - u(p, g - m), M = Math.hypot(w, E);
    if (M === 0) return null;
    const P = -k / M;
    return { dx: w * P, dy: E * P };
  };
}
function Zu(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), p = new Float32Array(d);
  let g = 0;
  for (let k = 0; k < o; k++)
    for (let m = 0; m < s; m++) {
      const w = a((m + 0.5) / r, (k + 0.5) / r);
      if (!w) continue;
      const E = k * s + m;
      v[E] = w.dx, p[E] = w.dy;
      const M = Math.hypot(w.dx, w.dy);
      M > g && (g = M);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let k = 0; k < d; k++) {
    const m = k * 4;
    u[m] = 128 + Ut(Math.round(v[k] * b), -127, 127), u[m + 1] = 128 + Ut(Math.round(p[k] * b), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const os = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ls(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ct(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
let sa = null, Qu = 0;
function $u() {
  if (sa) return sa;
  const t = document.createElementNS(Os, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), sa = document.createElementNS(Os, "defs"), t.appendChild(sa), document.body.appendChild(t), sa;
}
function qt(t) {
  const e = `glass-refract-${++Qu}`, r = document.createElementNS(Os, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), $u().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    t.style.setProperty("--glass-pre", Ln.blurEdge ? "" : d), t.style.setProperty("--glass-post", Ln.blurEdge ? d : "");
  }
  function p() {
    const P = getComputedStyle(t).getPropertyValue("--glass-radius").trim();
    return P.endsWith("px") ? { ...Ln, shapeRadius: Number.parseFloat(P) } : Ln;
  }
  function g() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", Gu(a, s, p()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const P = p(), C = Zu(a, s, o, Ju(a, s, P)), A = P.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${C.url}" result="map"/>` + ls(C.scale * (1 + A), os[0], "r") + ls(C.scale, os[1], "g") + ls(C.scale * (1 - A), os[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, v(), getComputedStyle(t).backdropFilter.includes("url(") || (d = "", v()), u = c.map((K) => Ln[K]).join(" ");
  }
  function k() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([P]) => {
    const C = P.borderBoxSize?.[0], A = C ? { w: Math.round(C.inlineSize), h: Math.round(C.blockSize) } : { w: Math.round(P.contentRect.width), h: Math.round(P.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, g(), k());
  });
  m.observe(t);
  let w = null;
  function E() {
    w?.removeEventListener("change", E), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", E), k();
  }
  E();
  const M = Ku(() => {
    g(), c.map((P) => Ln[P]).join(" ") !== u ? k() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), M(), m.disconnect(), w.removeEventListener("change", E), r.remove(), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var ed = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), td = /* @__PURE__ */ R("<section><!> <!></section>");
function Zs(t, e) {
  let r = ae(e, "title", 3, ""), a = ae(e, "middle", 3, !1);
  var s = td();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = ed(), v = f(d);
      j(() => O(v, r())), y(u, d);
    };
    X(l, (u) => {
      r() && u(i);
    });
  }
  var c = h(l, 2);
  Ja(c, () => e.children), Dt(s, (u) => qt?.(u)), j(() => o = Oe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(t, s);
}
var nd = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), rd = /* @__PURE__ */ mn('<path d="m15 25 6.5 6.5L34 18"></path>'), ad = /* @__PURE__ */ mn('<path d="M24 14v13M24 33.5v.1"></path>'), sd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), od = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), ld = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), id = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), cd = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), ud = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), dd = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function fd(t, e) {
  dt(e, !0);
  const r = (i) => {
    var c = nd(), u = f(c);
    j(
      (d) => {
        ue(c, "title", e.batch.source), O(u, d);
      },
      [() => Za(e.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ F(() => e.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Ls(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && _n(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && st(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && st(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && st(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && st(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && st(n(s))
    ]
  ].filter((i) => i[1]));
  Zs(t, {
    middle: !0,
    children: (i, c) => {
      var u = dd(), d = Ue(u);
      let v;
      var p = h(f(d));
      {
        var g = (Z) => {
          var D = rd();
          y(Z, D);
        }, b = (Z) => {
          var D = ad();
          y(Z, D);
        };
        X(p, (Z) => {
          n(a).complete ? Z(g) : Z(b, -1);
        });
      }
      var k = h(d, 2);
      {
        var m = (Z) => {
          var D = sd(), L = h(Ue(D), 2), B = h(f(L));
          r(B), y(Z, D);
        }, w = (Z) => {
          var D = od(), L = h(Ue(D), 2), B = f(L);
          r(B), y(Z, D);
        }, E = (Z) => {
          var D = cd(), L = h(Ue(D), 2), B = f(L), Y = h(B);
          r(Y);
          var W = h(Y), te = h(L, 2), ye = f(te);
          ut(ye, 17, () => n(a).problems, (Q) => Q.name + Q.why, (Q, xe) => {
            var ve = ld(), se = f(ve), ie = f(se), z = h(se, 2), re = f(z);
            j(() => {
              O(ie, n(xe).name), O(re, n(xe).why);
            }), y(Q, ve);
          });
          var fe = h(ye, 2);
          {
            var oe = (Q) => {
              var xe = id(), ve = f(xe);
              j((se) => O(ve, `and ${se ?? ""} more`), [
                () => st(n(a).problem_count - n(a).problems.length)
              ]), y(Q, xe);
            };
            X(fe, (Q) => {
              n(a).problem_count > n(a).problems.length && Q(oe);
            });
          }
          j(
            (Q) => {
              O(B, `${Q ?? ""} in `), O(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Cs(n(a).problem_count, "file")]
          ), y(Z, D);
        };
        X(k, (Z) => {
          n(a).complete ? Z(m) : n(a).checked ? Z(E, -1) : Z(w, 1);
        });
      }
      var M = h(k, 2);
      ut(M, 21, () => n(l), ([Z, D]) => Z, (Z, D) => {
        var L = /* @__PURE__ */ F(() => Sr(n(D), 2));
        let B = () => n(L)[0], Y = () => n(L)[1];
        var W = ud(), te = f(W), ye = f(te), fe = h(te), oe = f(fe);
        j(() => {
          O(ye, B()), O(oe, Y());
        }), y(Z, W);
      });
      var P = h(M, 2), C = f(P), A = h(C, 2), K = f(A);
      j(() => {
        v = Oe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), O(K, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", C, function(...Z) {
        e.onread?.apply(this, Z);
      }), J("click", A, () => {
        e.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), ft();
}
xt(["click"]);
const vd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ti(t) {
  const e = (
    /** @type {HTMLElement} */
    t.target
  ), r = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (e instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = e.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = oa(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = vd[t.key] ?? [];
    if (!c) return;
    const d = e.closest("[data-row]");
    if (d && c === "x") i = oa(d)[oa(d).indexOf(e) + u];
    else if (d) {
      const v = oa(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], p = v[v.indexOf(s) + u], g = p ? oa(p) : [];
      i = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function oa(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ua(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function jo(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var hd = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), pd = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ni(t, e) {
  dt(e, !0);
  let r = ae(e, "items", 19, () => []), a = ae(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  yt(() => {
    _(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), hn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = pd();
  At("pointerdown", Vt, (d) => n(s) && !n(s).contains(d.target) && a()()), At("scroll", Vt, () => a()()), At("blur", Vt, () => a()()), At("keydown", Vt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ut(c, 21, r, (d) => d.label, (d, v) => {
    var p = hd(), g = f(p), b = f(g);
    j(() => O(b, n(v).label)), J("click", p, () => i(n(v))), y(d, p);
  }), sn(c, (d) => _(s, d), () => n(s)), Dt(c, (d) => qt?.(d)), j(() => u = Et(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", c, function(...d) {
    ti?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), Xr(1, c, () => Ua, () => ({ duration: 140 })), Xr(2, c, () => Ua, () => ({ duration: 90 })), y(t, c), ft();
}
xt(["keydown", "contextmenu", "click"]);
var gd = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), _d = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function is(t, e) {
  dt(e, !0);
  let r = ae(e, "no", 3, "Keep reviewing"), a = ae(e, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  yt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = _d(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Ja(u, () => e.children);
  var d = h(u, 2), v = f(d);
  {
    var p = (m) => {
      var w = gd(), E = f(w);
      j(() => O(E, r())), J("click", w, function(...M) {
        e.onno?.apply(this, M);
      }), y(m, w);
    };
    X(v, (m) => {
      r() && m(p);
    });
  }
  var g = h(v, 2);
  let b;
  var k = f(g);
  Dt(o, (m) => qt?.(m)), sn(o, (m) => _(s, m), () => n(s)), j(() => {
    ue(o, "aria-label", e.title), O(c, e.title), b = Oe(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), O(k, e.yes);
  }), At("cancel", o, (m) => {
    m.preventDefault(), e.onno();
  }), J("click", o, (m) => m.target === n(s) && e.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", g, function(...m) {
    e.onyes?.apply(this, m);
  }), y(t, o), ft();
}
xt(["click", "keydown"]);
const br = 236, md = 300, Fr = 6, ja = 8, js = 12, bd = 42, Io = 58, ri = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function ai(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: ei(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function wd(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = zo(r, s, a, e)), s = [];
  }, l = ai(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Io, indices: u }), a += Io;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (wr([v], e) < br * 0.8) {
        o();
        const b = [[]];
        for (const m of d.items)
          wr([{ unit: d, items: b.at(-1) }], e) <= br && b.push([]), b.at(-1).push(m);
        const k = wr([{ unit: d, items: b[0] }], e);
        b.forEach((m, w) => {
          const E = w === b.length - 1;
          a = zo(r, [{ unit: d, items: m, first: !w, last: E }], a, e, k);
        });
        continue;
      }
      const p = wr(s, e), g = wr([...s, v], e);
      s.length && g < br && br / g > p / br && o(), s.push(v), wr(s, e) <= br && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Hr = (t) => t.unit.items.length > 1;
function si(t, e) {
  return Hr(t) || Hr(e) ? js : Fr;
}
function wr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= Fr * (s.items.length - 1) + (Hr(s) ? ja * 2 : 0), o && (r -= si(t[o - 1], s));
    for (const l of s.items) a += ri(l);
  }), a ? r / a : 1 / 0;
}
function zo(t, e, r, a, s = 0) {
  const o = wr(e, a), l = s ? Math.min(o, s) : o <= md ? o : br, i = Math.round(l), c = e.some(Hr), { first: u, last: d } = e[0], v = c && u ? bd : 0, p = d ? ja : Fr;
  c && t.at(-1)?.panels?.length === 0 && (r += js - Fr);
  const g = [], b = [];
  let k = 0;
  e.forEach((w, E) => {
    E && (k += si(e[E - 1], w));
    const M = Math.round(k);
    if (Hr(w) && (k += ja), w.items.forEach((P, C) => {
      C && (k += Fr);
      const A = Math.round(k);
      k += ri(P) * l, g.push({ index: P.index, twin: P.twin, x: A, y: v, w: Math.round(k) - A, h: i });
    }), Hr(w)) {
      k += ja;
      const { g: P, size: C } = w.unit, A = s ? a : Math.round(k) - M;
      b.push({ g: P, size: C, x: M, w: A, h: v + i + p, label: u, last: d });
    }
  });
  const m = v + i + (c ? p : 0);
  return t.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? js : 0 : Fr);
}
function yd(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function xd(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function cs(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const Ia = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function oi(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const kd = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function Fo(t, e, r, a = oi(e)) {
  const s = e.filter((l) => Ia[t].has(l, a, r)), o = ai(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Sd(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function li(t) {
  try {
    const e = Uint8Array.from(atob(t), (Y) => Y.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, p = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, k = 0;
    const m = (Y, W, te) => {
      const ye = [];
      for (let fe = 0; fe < W; fe++)
        for (let oe = fe ? 0 : 1; oe * W < Y * (W - fe); oe++) {
          const Q = e[b + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          ye.push((Q / 7.5 - 1) * te);
        }
      return ye;
    }, w = m(p, g, i), E = m(3, 3, u * 1.25), M = m(3, 3, d * 1.25), P = p / g, C = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), A = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), K = document.createElement("canvas");
    K.width = C, K.height = A;
    const Z = K.getContext("2d", { willReadFrequently: !0 }), D = Z.createImageData(C, A), L = [], B = [];
    for (let Y = 0, W = 0; Y < A; Y++)
      for (let te = 0; te < C; te++, W += 4) {
        let ye = s, fe = o, oe = l;
        for (let se = 0; se < p; se++) L[se] = Math.cos(Math.PI / C * (te + 0.5) * se);
        for (let se = 0; se < g; se++) B[se] = Math.cos(Math.PI / A * (Y + 0.5) * se);
        for (let se = 0, ie = 0; se < g; se++)
          for (let z = se ? 0 : 1; z * g < p * (g - se); z++, ie++)
            ye += w[ie] * L[z] * B[se] * 2;
        for (let se = 0, ie = 0; se < 3; se++)
          for (let z = se ? 0 : 1; z < 3 - se; z++, ie++) {
            const re = L[z] * B[se] * 2;
            fe += E[ie] * re, oe += M[ie] * re;
          }
        const Q = ye - 2 / 3 * fe, xe = (3 * ye - Q + oe) / 2, ve = xe - oe;
        D.data[W] = Math.max(0, Math.min(255, Math.round(255 * xe))), D.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * ve))), D.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * Q))), D.data[W + 3] = 255;
      }
    return Z.putImageData(D, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var Ed = /* @__PURE__ */ R("<span> </span>"), Td = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Md = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ad(t, e) {
  dt(e, !0);
  const r = /* @__PURE__ */ F(() => [
    e.best && "Best",
    Ya(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Md();
  let s, o;
  var l = f(a), i = f(l), c = h(l, 2);
  ut(c, 20, () => n(r), (g) => g, (g, b) => {
    var k = Ed();
    let m;
    var w = f(k);
    j(
      (E) => {
        m = Oe(k, 1, "svelte-1q5l86f", null, m, E), O(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Ya(e.shot) })
      ]
    ), y(g, k);
  });
  var u = h(c, 2), d = f(u);
  {
    var v = (g) => {
      var b = Yt("Discard");
      y(g, b);
    }, p = (g) => {
      var b = Td(), k = Ue(b), m = f(k);
      j(() => O(m, e.shot.old ? "Turned down before" : "Discarded")), y(g, b);
    };
    X(d, (g) => {
      e.kept ? g(v) : g(p, -1);
    });
  }
  j(
    (g, b) => {
      s = Oe(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ue(a, "data-shot", e.shot.s), ue(a, "data-at", e.box.index), o = Et(a, "", o, g), ue(l, "aria-label", e.shot.files[0]), ue(i, "src", b), ue(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${li(e.shot.th)})` : null
      }),
      () => Rs(e.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    e.onflip?.apply(this, g);
  }), y(t, a), ft();
}
xt(["contextmenu", "click"]);
const ii = "photos.theme", ci = "dark";
function ui() {
  return document.documentElement.dataset.theme === "light" ? "light" : ci;
}
function Rd() {
  const t = localStorage.getItem(ii), e = t === "dark" || t === "light" ? t : ci;
  return document.documentElement.dataset.theme = e, e;
}
function di(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(ii, t), t;
}
var Pd = /* @__PURE__ */ mn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Cd = /* @__PURE__ */ mn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Ld = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Is(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ V(pt(ui()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Ld(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Pd();
      y(u, d);
    }, c = (u) => {
      var d = Cd();
      y(u, d);
    };
    X(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), J("click", s, () => _(r, di(n(r) === "dark" ? "light" : "dark"), !0)), y(t, s), ft();
}
xt(["click"]);
var Od = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), Nd = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function fi(t, e) {
  dt(e, !0);
  let r = ae(e, "children", 3, void 0), a = ae(e, "wide", 3, !1), s = ae(e, "height", 15, 0);
  var o = Nd();
  let l;
  var i = f(o), c = f(i), u = f(c), d = h(c, 2), v = f(d);
  {
    var p = (m) => {
      var w = In(), E = Ue(w);
      Ja(E, r), y(m, w);
    }, g = (m) => {
      var w = Od();
      y(m, w);
    };
    X(v, (m) => {
      r() ? m(p) : m(g, -1);
    });
  }
  var b = h(d, 2), k = f(b);
  Is(k, {}), Dt(i, (m) => qt?.(m)), Zr(() => Lr(i, "clientHeight", s)), j(() => l = Oe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), y(t, o), ft();
}
xt(["click"]);
var jd = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Id = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), zd = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Fd = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Dd = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), qd = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Bd = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Hd = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Kd = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Yd(t, e) {
  dt(e, !0);
  const r = 15, a = /* @__PURE__ */ F(() => e.members[e.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? e.group.find((U) => U.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const U = e.members.findIndex((Ne) => Ne.g === n(a).g), be = e.members.filter((Ne) => Ne.g === n(a).g).length, Re = be > r ? e.index : U + Math.floor((be - 1) / 2), Fe = Math.max(0, Math.min(Re - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(Fe, Fe + r).map((Ne, Ee) => ({ item: Ne, at: Fe + Ee }));
  }), l = /* @__PURE__ */ F(() => e.members.map((U, be) => ({ item: U, at: be })).filter(({ item: U, at: be }) => Math.abs(be - e.index) < 2 || U.g === n(a).g && Math.abs(be - e.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(U) {
    if (!U.w || !U.h) return { w: n(i), h: n(c) };
    const be = Math.min(n(i) / U.w, n(c) / U.h);
    return { w: Math.round(U.w * be), h: Math.round(U.h * be) };
  }
  let d = /* @__PURE__ */ V(null);
  yt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ V(null);
  yt(() => {
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var p = Kd(), g = f(p), b = f(g), k = f(b), m = h(b, 2), w = f(m), E = h(m, 2);
  {
    var M = (U) => {
      var be = jd(), Re = f(be);
      j((Fe) => O(Re, Fe), [() => Ya(n(a))]), y(U, be);
    }, P = /* @__PURE__ */ F(() => Ya(n(a)));
    X(E, (U) => {
      n(P) && U(M);
    });
  }
  var C = h(E, 4), A = f(C), K = h(C, 2);
  Dt(K, (U) => qt?.(U));
  var Z = h(g, 2), D = f(Z);
  Dt(D, (U) => qt?.(U));
  var L = h(D, 2);
  let B;
  var Y = f(L);
  ut(Y, 21, () => n(l), ({ item: U, at: be }) => U.s, (U, be) => {
    let Re = () => n(be).item, Fe = () => n(be).at;
    const Ne = /* @__PURE__ */ F(() => u(Re()));
    var Ee = Id();
    let Pe, Xe;
    j(
      (Me, qe) => {
        ue(Ee, "src", Me), Pe = Oe(Ee, 1, "svelte-nogjv9", null, Pe, { now: Fe() === e.index }), Xe = Et(Ee, "", Xe, qe);
      },
      [
        () => Fu(Re()),
        () => ({
          width: `${n(Ne).w ?? ""}px`,
          height: `${n(Ne).h ?? ""}px`,
          "background-image": `url(${Rs(Re()) ?? ""})`
        })
      ]
    ), y(U, Ee);
  });
  var W = h(Y, 2);
  {
    var te = (U) => {
      var be = zd();
      y(U, be);
    };
    X(W, (U) => {
      n(s) && U(te);
    });
  }
  var ye = h(L, 2);
  {
    var fe = (U) => {
      const be = /* @__PURE__ */ F(() => u(n(s)));
      var Re = Fd(), Fe = f(Re), Ne = f(Fe);
      let Ee;
      var Pe = h(Fe, 2), Xe = f(Pe);
      j(
        (Me) => {
          ue(Ne, "src", `/d/${n(s).s ?? ""}.webp`), Ee = Et(Ne, "", Ee, {
            width: `${n(be).w ?? ""}px`,
            height: `${n(be).h ?? ""}px`
          }), O(Xe, `Already in your library${Me ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Ps(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(U, Re);
    };
    X(ye, (U) => {
      n(s) && U(fe);
    });
  }
  var oe = h(ye, 2);
  Dt(oe, (U) => qt?.(U));
  var Q = h(Z, 2), xe = f(Q);
  ut(xe, 21, () => n(o), ({ item: U, at: be }) => U.s, (U, be) => {
    let Re = () => n(be).item, Fe = () => n(be).at;
    var Ne = Dd();
    let Ee;
    var Pe = f(Ne);
    j(
      (Xe) => {
        Ee = Oe(Ne, 1, "small svelte-nogjv9", null, Ee, {
          now: Fe() === e.index,
          out: !e.kept[Re().s],
          linked: Fe() > 0 && e.members[Fe() - 1].g === Re().g
        }), ue(Ne, "aria-label", Re().files[0]), ue(Pe, "src", Xe);
      },
      [() => Rs(Re())]
    ), J("click", Ne, () => e.ongo(Fe() - e.index)), y(U, Ne);
  }), sn(xe, (U) => _(v, U), () => n(v));
  var ve = h(xe, 2), se = f(ve);
  {
    var ie = (U) => {
      var be = Bd(), Re = f(be);
      {
        var Fe = (Ee) => {
          var Pe = qd(), Xe = h(Ue(Pe));
          j(() => O(Xe, ` of ${e.group.length ?? ""}`)), y(Ee, Pe);
        }, Ne = (Ee) => {
          var Pe = Yt();
          j((Xe) => O(Pe, `${Xe ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), y(Ee, Pe);
        };
        X(Re, (Ee) => {
          e.best ? Ee(Fe) : Ee(Ne, -1);
        });
      }
      y(U, be);
    };
    X(se, (U) => {
      e.group.length > 1 && U(ie);
    });
  }
  var z = h(se, 2);
  let re;
  var ke = f(z), ce = h(z, 2), he = f(ce), Ae = h(he), Ye = f(Ae), _e = h(ce, 2);
  {
    var me = (U) => {
      var be = Hd();
      J("click", be, function(...Re) {
        e.onbest?.apply(this, Re);
      }), y(U, be);
    };
    X(_e, (U) => {
      e.group.length > 1 && U(me);
    });
  }
  Dt(ve, (U) => qt?.(U)), sn(p, (U) => _(d, U), () => n(d)), j(
    (U, be, Re, Fe) => {
      ue(p, "aria-label", n(a).files[0]), O(k, U), O(w, `${be ?? ""}${Re ?? ""} · ${Fe ?? ""}`), O(A, `${e.index + 1} of ${e.members.length ?? ""}`), D.disabled = e.index === 0, B = Oe(L, 1, "svelte-nogjv9", null, B, { out: !e.kept[n(a).s] }), oe.disabled = e.index === e.members.length - 1, re = Oe(z, 1, "state svelte-nogjv9", null, re, { gone: !e.kept[n(a).s] }), O(ke, e.kept[n(a).s] ? "Keeping" : "Discarded"), O(he, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), O(Ye, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Ps(ei(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => _n(n(a).bytes)
    ]
  ), At("cancel", p, (U) => {
    U.preventDefault(), e.onclose();
  }), At("wheel", p, (U) => U.preventDefault()), J("click", K, function(...U) {
    e.onclose?.apply(this, U);
  }), J("click", D, () => e.ongo(-1)), Lr(Y, "clientWidth", (U) => _(i, U)), Lr(Y, "clientHeight", (U) => _(c, U)), J("click", oe, () => e.ongo(1)), J("click", ce, function(...U) {
    e.onflip?.apply(this, U);
  }), y(t, p), ft();
}
xt(["click"]);
var Ud = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Wd = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Gd = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Xd = /* @__PURE__ */ R("<div><!></div>"), Vd = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Jd = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Zd = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qd = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), $d = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ef = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Do = /* @__PURE__ */ R("<li> </li>"), tf = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), nf = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), rf = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), af = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), sf = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), of = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function lf(t, e) {
  dt(e, !0);
  let r = ae(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(pt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), p = !1, g = /* @__PURE__ */ V(!1), b = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), k = /* @__PURE__ */ V([]), m = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ V(0), E = /* @__PURE__ */ V(0), M = /* @__PURE__ */ V(800), P = /* @__PURE__ */ V(56);
  const C = /* @__PURE__ */ F(() => oi(n(s))), A = /* @__PURE__ */ F(() => new Set([...n(C).values()].filter((I) => I.length > 1).map((I) => cs(I).s))), K = /* @__PURE__ */ F(() => wd(n(u), n(w))), Z = /* @__PURE__ */ F(() => n(K).rows.filter((I) => I.top + I.height > n(E) - a && I.top < n(E) + n(M) + a)), D = /* @__PURE__ */ F(() => {
    const I = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const H of n(s))
      n(o)[H.s] ? (I.keeping += 1, I.bytes += H.bytes, H.k === "video" && (I.videos += 1)) : H.old || (I.discarding += 1);
    return I;
  }), L = /* @__PURE__ */ F(() => Ls(n(D).keeping - n(D).videos, n(D).videos)), B = /* @__PURE__ */ F(() => Object.keys(Ia).map((I) => [
    I,
    n(s).reduce((H, ge) => H + (Ia[I].has(ge, n(C), n(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      _(s, kd((await Sn.shots()).shots)), _(o, Object.fromEntries(n(s).map((I) => [I.s, I.keep])), !0), n(l) ? _(u, Fo(n(c), n(s), n(o))) : await fe(te.view ?? n(c)), _(l, !0);
    } catch (I) {
      _(i, I.message, !0);
    }
  }
  const W = "photos.import.places";
  let te = {};
  const ye = () => {
    n(l) && (te = {
      ...te,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(te)));
  };
  hn(() => {
    const I = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    I.of === e.batch.created_at && (te = I), Y();
  });
  async function fe(I) {
    ye();
    const H = I === n(c) && n(l) ? 0 : te[I] ?? 0;
    _(c, I, !0), _(u, Fo(I, n(s), n(o), n(C))), _(d, 0), _(v, p = !1, !0), await gr(), scrollTo(0, H);
  }
  let oe = Promise.resolve();
  function Q(I) {
    for (const [H, ge] of I) n(o)[H] = ge;
    oe = oe.then(async () => {
      try {
        for (const H of [!0, !1]) {
          const ge = I.filter((He) => He[1] === H).map((He) => He[0]);
          ge.length && await Sn.choose(H ? "keep" : "discard", ge);
        }
        _(i, "");
      } catch (H) {
        await Y(), _(i, `That was not saved. ${H.message}`);
      }
    });
  }
  function xe(I) {
    const H = I.filter(([ge, He]) => n(o)[ge.s] !== He).map(([ge, He]) => [ge.s, He]);
    return H.length ? (_(k, [
      ...n(k),
      H.map(([ge, He]) => [ge, !He])
    ]), Q(H), !0) : !1;
  }
  function ve() {
    const I = n(k).at(-1);
    if (!I) return;
    _(k, n(k).slice(0, -1)), Q(I);
    const H = n(u).findIndex((ge) => ge.s === I[0][0]);
    H >= 0 && ke(H);
  }
  const se = (I, H) => xe(n(C).get(I).map((ge) => [ge, H]));
  function ie(I) {
    const H = cs(n(C).get(I));
    xe(n(C).get(I).map((ge) => [ge, ge === H])), n(g) && n(u).includes(H) && ke(n(u).indexOf(H));
  }
  function z(I) {
    _(d, I, !0), p = _(g, !0);
  }
  function re(I) {
    const H = [
      { label: "Open", run: () => z(n(u).indexOf(I)) },
      {
        label: n(o)[I.s] ? "Discard" : "Keep",
        run: () => xe([[I, !n(o)[I.s]]])
      }
    ];
    return n(C).get(I.g).length < 2 ? H : [
      ...H,
      {
        label: "Keep only the best alike",
        run: () => ie(I.g)
      },
      { label: "Keep all alike", run: () => se(I.g, !0) },
      { label: "Discard all alike", run: () => se(I.g, !1) }
    ];
  }
  async function ke(I) {
    _(d, Math.min(Math.max(I, 0), n(u).length - 1), !0), _(v, p = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await gr();
    const H = ce(n(d));
    if (!H) return;
    const ge = n(P) + 30;
    H.top < scrollY ? scrollTo({ top: H.top - 12 }) : H.top + H.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: H.top + H.height + ge - innerHeight + 90 });
  }
  const ce = (I) => n(K).rows.find((H) => H.tiles?.some((ge) => ge.index === I));
  function he() {
    const I = ce(n(d)), H = I && I.top + n(P) + 30 - scrollY;
    return p && I && H + I.height > n(P) && H < innerHeight;
  }
  function Ae(I) {
    if (!I.movementX && !I.movementY) return;
    const H = I.target.closest("[data-shot]");
    H && (_(d, Number(H.dataset.at), !0), p = !0, _(v, !1));
  }
  function Ye(I) {
    if (n(b) || n(m) || !n(u).length || I.altKey || I.metaKey) return;
    const H = I.key.length === 1 ? I.key.toLowerCase() : I.key, ge = n(u)[n(d)];
    if (I.ctrlKey) {
      if (H !== "z") return;
      ve();
    } else if (H === "Escape") _(g, !1);
    else if (H === "?") _(b, "keys");
    else if (H === "u") ve();
    else {
      if ((H === "Enter" || H === " ") && I.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (_e.has(H)) {
        if (!n(g) && !he()) ke(U());
        else if (n(g) && (H === "ArrowUp" || H === "ArrowDown"))
          ke(xd(n(u), n(d), H === "ArrowDown" ? 1 : -1));
        else if (H.startsWith("Arrow")) ke(yd(n(K).rows, n(d), H));
        else if (H === "Enter" || H === " ")
          _(g, !n(g)), _(v, !0);
        else if (H === "a") se(ge.g, !0);
        else if (H === "b") ie(ge.g);
        else if (H === "k") xe([[ge, !0]]);
        else if ((H === "x" || H === "Delete") && I.shiftKey) se(ge.g, !1);
        else if (H === "x" || H === "Delete") {
          const He = n(o)[ge.s];
          xe([[ge, !He]]), He && n(g) && ke(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !I.ctrlKey && H.length === 1 && _(v, p, !0), I.preventDefault();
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
  function me(I) {
    const H = I.filter((ge) => n(u)[ge].k === "video").length;
    return Ls(I.length - H, H);
  }
  function U() {
    return n(K).rows.find((H) => H.tiles?.some((ge) => ge.index !== void 0) && H.top >= scrollY)?.tiles.find((H) => H.index !== void 0).index ?? 0;
  }
  function be(I) {
    const H = n(C).get(I.g), ge = H.filter((et) => n(o)[et.s]), He = I.size < H.length ? `${I.size} of ${H.length} alike` : `${H.length} alike`;
    return {
      several: H.length > 1,
      says: H.length > 1 ? He : "Like one you have",
      twin: H.length > 1 && H.some((et) => et.twin) ? "and like one you have" : "",
      keeping: ge.length < H.length ? `keeping ${ge.length ? st(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === cs(H),
      all: ge.length === H.length,
      none: !ge.length
    };
  }
  var Re = of();
  At("keydown", Vt, Ye), At("pagehide", Vt, ye);
  var Fe = Ue(Re);
  fi(Fe, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(I) {
      _(P, I, !0);
    },
    children: (I, H) => {
      var ge = In(), He = Ue(ge);
      ut(He, 17, () => n(B), ([et, ne]) => et, (et, ne) => {
        var we = /* @__PURE__ */ F(() => Sr(n(ne), 2));
        let Ce = () => n(we)[0], Te = () => n(we)[1];
        var Ie = In(), Le = Ue(Ie);
        {
          var ze = (Se) => {
            var Ke = Ud();
            let Ve;
            var Ge = f(Ke), tt = h(Ge), Je = f(tt);
            j(
              (nt) => {
                Ve = Oe(Ke, 1, "menu", null, Ve, { on: n(c) === Ce() }), ue(Ke, "aria-pressed", n(c) === Ce()), O(Ge, `${Ia[Ce()].label ?? ""} `), O(Je, nt);
              },
              [() => st(Te())]
            ), J("click", Ke, () => fe(Ce())), y(Se, Ke);
          };
          X(Le, (Se) => {
            (Te() || Ce() === "all" || Ce() === n(c)) && Se(ze);
          });
        }
        y(et, Ie);
      }), y(I, ge);
    },
    $$slots: { default: !0 }
  });
  var Ne = h(Fe, 2);
  let Ee;
  var Pe = f(Ne);
  let Xe;
  ut(Pe, 21, () => n(Z), (I) => I.top, (I, H) => {
    var ge = In(), He = Ue(ge);
    {
      var et = (we) => {
        var Ce = Jd();
        let Te;
        var Ie = f(Ce);
        ut(Ie, 17, () => n(H).panels, (ze) => ze.x, (ze, Se) => {
          var Ke = Xd();
          let Ve, Ge;
          var tt = f(Ke);
          {
            var Je = (nt) => {
              const Ze = /* @__PURE__ */ F(() => be(n(Se)));
              var Tt = Gd(), Rt = Ue(Tt), Ot = f(Rt), bt = f(Ot), Ht = h(Ot, 2);
              {
                var Nt = (T) => {
                  var q = Yt();
                  j((S) => O(q, S), [
                    () => [n(Ze).twin, n(Ze).keeping].filter(Boolean).join(", ")
                  ]), y(T, q);
                };
                X(Ht, (T) => {
                  n(Se).w > 480 && T(Nt);
                });
              }
              var kt = h(Rt, 2);
              {
                var Gt = (T) => {
                  var q = Wd(), S = Ue(q), N = h(S, 2), $ = h(N, 2);
                  j(() => {
                    S.disabled = n(Ze).best, N.disabled = n(Ze).all, $.disabled = n(Ze).none;
                  }), J("click", S, () => ie(n(Se).g)), J("click", N, () => se(n(Se).g, !0)), J("click", $, () => se(n(Se).g, !1)), y(T, q);
                };
                X(kt, (T) => {
                  n(Ze).several && T(Gt);
                });
              }
              j(() => O(bt, n(Ze).says)), y(nt, Tt);
            };
            X(tt, (nt) => {
              n(Se).label && nt(Je);
            });
          }
          j(() => {
            Ve = Oe(Ke, 1, "panel svelte-1bn1j5r", null, Ve, { first: n(Se).label, last: n(Se).last }), Ge = Et(Ke, "", Ge, {
              left: `${n(Se).x ?? ""}px`,
              width: `${n(Se).w ?? ""}px`,
              height: `${n(Se).h ?? ""}px`
            });
          }), y(ze, Ke);
        });
        var Le = h(Ie, 2);
        ut(Le, 17, () => n(H).tiles, (ze) => ze.twin ? `twin ${ze.x}` : n(u)[ze.index].s, (ze, Se) => {
          var Ke = In(), Ve = Ue(Ke);
          {
            var Ge = (Je) => {
              var nt = Vd();
              let Ze;
              var Tt = f(nt);
              j(() => {
                Ze = Et(nt, "", Ze, {
                  left: `${n(Se).x ?? ""}px`,
                  top: `${n(Se).y ?? ""}px`,
                  width: `${n(Se).w ?? ""}px`,
                  height: `${n(Se).h ?? ""}px`
                }), ue(Tt, "src", `/t/${n(Se).twin.s ?? ""}.webp`);
              }), y(Je, nt);
            }, tt = (Je) => {
              const nt = /* @__PURE__ */ F(() => n(u)[n(Se).index]);
              {
                let Ze = /* @__PURE__ */ F(() => n(A).has(n(nt).s)), Tt = /* @__PURE__ */ F(() => n(v) && n(d) === n(Se).index);
                Ad(Je, {
                  get shot() {
                    return n(nt);
                  },
                  get box() {
                    return n(Se);
                  },
                  get kept() {
                    return n(o)[n(nt).s];
                  },
                  get best() {
                    return n(Ze);
                  },
                  get focused() {
                    return n(Tt);
                  },
                  onopen: () => z(n(Se).index),
                  onflip: () => xe([[n(nt), !n(o)[n(nt).s]]]),
                  onmenu: (Rt) => {
                    Rt.preventDefault(), _(d, n(Se).index, !0), _(m, { x: Rt.clientX, y: Rt.clientY, shot: n(nt) });
                  }
                });
              }
            };
            X(Ve, (Je) => {
              n(Se).twin ? Je(Ge) : Je(tt, -1);
            });
          }
          y(ze, Ke);
        }), j(() => Te = Et(Ce, "", Te, {
          top: `${n(H).top ?? ""}px`,
          height: `${n(H).height ?? ""}px`
        })), y(we, Ce);
      }, ne = (we) => {
        var Ce = Zd();
        let Te;
        var Ie = f(Ce), Le = h(Ie), ze = f(Le);
        j(
          (Se, Ke) => {
            Te = Et(Ce, "", Te, { top: `${n(H).top ?? ""}px` }), O(Ie, `${Se ?? ""} `), O(ze, Ke);
          },
          [
            () => Ps(n(H).day),
            () => me(n(H).indices)
          ]
        ), y(we, Ce);
      };
      X(He, (we) => {
        n(H).tiles ? we(et) : we(ne, -1);
      });
    }
    y(I, ge);
  });
  var Me = h(Pe, 2);
  {
    var qe = (I) => {
      var H = Qd(), ge = f(H);
      j(() => O(ge, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(I, H);
    };
    X(Me, (I) => {
      n(l) && !n(u).length && I(qe);
    });
  }
  var $e = h(Ne, 2);
  {
    var ct = (I) => {
      var H = ef(), ge = f(H);
      {
        var He = (Je) => {
          var nt = $d(), Ze = f(nt);
          j(() => O(Ze, n(i) || r())), y(Je, nt);
        };
        X(ge, (Je) => {
          (n(i) || r()) && Je(He);
        });
      }
      var et = h(ge, 2), ne = f(et);
      let we;
      var Ce = h(f(ne)), Te = f(Ce), Ie = h(Ce, 4);
      let Le;
      var ze = f(Ie), Se = h(ne, 2), Ke = h(Se, 2), Ve = h(Ke, 2), Ge = h(Ve, 2), tt = f(Ge);
      Dt(et, (Je) => qt?.(Je)), j(
        (Je, nt, Ze) => {
          we = Et(ne, "", we, Je), O(Te, nt), Le = Oe(Ie, 1, "svelte-1bn1j5r", null, Le, { some: n(D).discarding }), O(ze, Ze), Ve.disabled = !n(k).length, Ge.disabled = !n(l), O(tt, n(L) ? `Add ${n(L)}` : "Finish");
        },
        [
          () => ({ "--digits": `${st(n(s).length).length ?? ""}ch` }),
          () => st(n(D).keeping),
          () => st(n(D).discarding)
        ]
      ), J("click", Se, () => _(b, "cancel")), J("click", Ke, () => _(b, "keys")), J("click", Ve, ve), J("click", Ge, () => _(b, "add")), y(I, H);
    };
    X($e, (I) => {
      (n(l) || n(i)) && I(ct);
    });
  }
  var G = h($e, 2);
  {
    var de = (I) => {
      {
        let H = /* @__PURE__ */ F(() => re(n(m).shot));
        ni(I, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(H);
          },
          onclose: () => _(m, null)
        });
      }
    };
    X(G, (I) => {
      n(m) && I(de);
    });
  }
  var Be = h(G, 2);
  {
    var De = (I) => {
      const H = /* @__PURE__ */ F(() => n(C).get(n(u)[n(d)].g));
      {
        let ge = /* @__PURE__ */ F(() => n(A).has(n(u)[n(d)].s));
        Yd(I, {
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
            return n(ge);
          },
          get group() {
            return n(H);
          },
          ongo: (He) => ke(n(d) + He),
          onflip: () => xe([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ie(n(u)[n(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    X(Be, (I) => {
      n(g) && n(u)[n(d)] && I(De);
    });
  }
  var rt = h(Be, 2);
  {
    var vt = (I) => {
      {
        let H = /* @__PURE__ */ F(() => n(L) ? `Add ${n(L)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ F(() => n(L) ? `Add ${n(L)}` : "Finish");
        is(I, {
          get title() {
            return n(H);
          },
          get yes() {
            return n(ge);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await oe, e.onadd();
          },
          children: (He, et) => {
            var ne = tf(), we = f(ne);
            {
              var Ce = (Ke) => {
                var Ve = Do(), Ge = f(Ve);
                j((tt) => O(Ge, `${tt ?? ""} will be copied into the library.`), [() => _n(n(D).bytes)]), y(Ke, Ve);
              };
              X(we, (Ke) => {
                n(L) && Ke(Ce);
              });
            }
            var Te = h(we, 2);
            {
              var Ie = (Ke) => {
                var Ve = Do(), Ge = f(Ve);
                j((tt) => O(Ge, `The ${tt ?? ""} discarded will be remembered as turned down.`), [() => st(n(D).discarding)]), y(Ke, Ve);
              };
              X(Te, (Ke) => {
                n(D).discarding && Ke(Ie);
              });
            }
            var Le = h(Te, 2), ze = h(f(Le)), Se = f(ze);
            j(
              (Ke) => {
                ue(ze, "title", e.batch.source), O(Se, Ke);
              },
              [() => Za(e.batch.source)]
            ), y(He, ne);
          },
          $$slots: { default: !0 }
        });
      }
    }, mt = (I) => {
      is(I, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (H, ge) => {
          var He = nf();
          y(H, He);
        },
        $$slots: { default: !0 }
      });
    }, Bt = (I) => {
      is(I, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (H, ge) => {
          var He = sf(), et = Ue(He);
          ut(
            et,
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
            ([ne, we]) => ne,
            (ne, we) => {
              var Ce = /* @__PURE__ */ F(() => Sr(we, 2));
              let Te = () => n(Ce)[0], Ie = () => n(Ce)[1];
              var Le = af(), ze = Ue(Le);
              ut(ze, 20, () => Te().split(" "), (Ve) => Ve, (Ve, Ge) => {
                var tt = rf(), Je = f(tt);
                j(() => O(Je, Ge)), y(Ve, tt);
              });
              var Se = h(ze, 2), Ke = f(Se);
              j(() => O(Ke, Ie())), y(ne, Le);
            }
          ), y(H, He);
        },
        $$slots: { default: !0 }
      });
    };
    X(rt, (I) => {
      n(b) === "add" ? I(vt) : n(b) === "cancel" ? I(mt, 1) : n(b) === "keys" && I(Bt, 2);
    });
  }
  j(() => {
    Ee = Et(Ne, "", Ee, { "padding-top": `${n(P) + 30}px` }), Xe = Et(Pe, "", Xe, { height: `${n(K).height ?? ""}px` });
  }), Cu("y", () => n(E), (I) => _(E, I, !0)), $l("innerHeight", (I) => _(M, I, !0)), J("pointermove", Pe, Ae), Lr(Pe, "clientWidth", (I) => _(w, I)), y(t, Re), ft();
}
xt(["click", "pointermove"]);
var cf = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), uf = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), df = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), ff = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function vf(t, e) {
  dt(e, !0);
  let r = ae(e, "error", 3, ""), a = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    _(s, (await Sn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    u();
    const p = setInterval(u, 4e3);
    return () => clearInterval(p);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const p = (await Sn.pick()).path;
      p && (_(a, p, !0), await gr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (p) {
      _(i, p.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function v(p) {
    _(l, p, !0), _(i, ""), await e.onscan(p), _(l, "");
  }
  Zs(t, {
    title: "Where are the new photos?",
    children: (p, g) => {
      var b = ff(), k = h(Ue(b), 2);
      ut(
        k,
        17,
        () => n(s) ?? [],
        (L) => L.path,
        (L, B) => {
          var Y = cf(), W = h(f(Y), 2), te = f(W), ye = f(te), fe = h(te, 2), oe = f(fe), Q = h(W, 2), xe = f(Q);
          j(
            (ve, se) => {
              Y.disabled = !!n(l), ue(Y, "title", n(B).path), O(ye, n(B).label || "Card"), O(oe, `${ve ?? ""} · ${se ?? ""} on it`), O(xe, n(l) === n(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => Za(n(B).path, 40),
              () => _n(n(B).used)
            ]
          ), J("click", Y, () => v(n(B).path)), y(L, Y);
        },
        (L) => {
          var B = uf(), Y = f(B);
          j(() => O(Y, n(s) ? "Put a card in and it will show up here." : "")), y(L, B);
        }
      );
      var m = h(k, 2), w = h(f(m), 2), E = f(w);
      kl(E);
      var M = h(E, 2), P = f(M), C = h(M, 2);
      let A;
      var K = f(C);
      sn(C, (L) => _(c, L), () => n(c));
      var Z = h(m, 2);
      {
        var D = (L) => {
          var B = df(), Y = f(B);
          j(() => O(Y, n(i) || r())), y(L, B);
        };
        X(Z, (L) => {
          (n(i) || r()) && L(D);
        });
      }
      j(
        (L, B) => {
          ue(E, "title", n(a)), M.disabled = n(o), O(P, n(o) ? "Choosing…" : "Choose…"), A = Oe(C, 1, "menu", null, A, L), C.disabled = B, O(K, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), At("submit", m, (L) => {
        L.preventDefault(), v(n(a));
      }), Ql(E, () => n(a), (L) => _(a, L)), J("click", M, d), y(p, b);
    },
    $$slots: { default: !0 }
  }), ft();
}
xt(["click"]);
var hf = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), pf = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), gf = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), _f = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), mf = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), bf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), wf = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), yf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), xf = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), kf = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Sf(t, e) {
  dt(e, !0);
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
  ], s = /* @__PURE__ */ F(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(c) ? _n(b) : st(b), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ F(() => n(d) > 0.05 ? qu(n(l).left) : ""), p = /* @__PURE__ */ F(() => a.filter(([b]) => b === "new" || e.batch?.counts[b])), g = /* @__PURE__ */ F(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ F(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Zs(t, {
      get title() {
        return n(b);
      },
      children: (k, m) => {
        var w = kf(), E = Ue(w), M = f(E), P = h(E, 2);
        {
          var C = (A) => {
            var K = xf(), Z = Ue(K);
            Ms(Z, () => n(i), (ve) => {
              var se = hf();
              let ie;
              var z = f(se);
              let re;
              j(
                (ke) => {
                  ie = Oe(se, 1, "track svelte-1p70u5a", null, ie, { unknown: e.running && !n(d) }), ue(se, "aria-label", r[n(o)[n(i)]]), ue(se, "aria-valuenow", ke), re = Et(z, "", re, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(ve, se);
            });
            var D = h(Z, 2), L = f(D), B = f(L), Y = h(L, 2), W = f(Y), te = h(D, 2);
            ut(te, 22, () => n(o), (ve) => ve, (ve, se, ie) => {
              var z = gf();
              let re;
              var ke = f(z), ce = f(ke);
              {
                var he = (Ye) => {
                  var _e = pf();
                  y(Ye, _e);
                };
                X(ce, (Ye) => {
                  n(ie) < n(i) && Ye(he);
                });
              }
              var Ae = h(ke);
              j(() => {
                ue(z, "aria-current", n(ie) === n(i) ? "step" : void 0), re = Oe(z, 1, "svelte-1p70u5a", null, re, {
                  done: n(ie) < n(i),
                  now: n(ie) === n(i),
                  still: !e.running
                }), O(Ae, ` ${r[se] ?? ""}`);
              }), y(ve, z);
            });
            var ye = h(te, 2);
            {
              var fe = (ve) => {
                var se = mf(), ie = f(se), z = f(ie), re = f(z), ke = h(z), ce = f(ke), he = h(ie, 2);
                ut(he, 17, () => n(p), ([Ae, Ye]) => Ae, (Ae, Ye) => {
                  var _e = /* @__PURE__ */ F(() => Sr(n(Ye), 2));
                  let me = () => n(_e)[0], U = () => n(_e)[1];
                  var be = _f(), Re = f(be), Fe = f(Re), Ne = h(Re), Ee = f(Ne);
                  j(
                    (Pe) => {
                      Oe(be, 1, Gs(me()), "svelte-1p70u5a"), O(Fe, Pe), O(Ee, U());
                    },
                    [
                      () => e.batch?.files ? st(e.batch.counts[me()] ?? 0) : "–"
                    ]
                  ), y(Ae, be);
                }), j(
                  (Ae, Ye) => {
                    O(re, Ae), O(ce, `found${Ye ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? st(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${_n(e.batch.bytes)}` : ""
                  ]
                ), y(ve, se);
              };
              X(ye, (ve) => {
                n(s) || ve(fe);
              });
            }
            var oe = h(ye, 2);
            {
              var Q = (ve) => {
                var se = bf(), ie = h(f(se), 2);
                J("click", ie, function(...z) {
                  e.onstop?.apply(this, z);
                }), y(ve, se);
              }, xe = (ve) => {
                var se = yf(), ie = f(se);
                let z;
                var re = f(ie), ke = h(ie, 2);
                {
                  var ce = (Ae) => {
                    var Ye = wf();
                    J("click", Ye, function(..._e) {
                      e.oncancel?.apply(this, _e);
                    }), y(Ae, Ye);
                  };
                  X(ke, (Ae) => {
                    n(s) || Ae(ce);
                  });
                }
                var he = h(ke, 2);
                j(
                  (Ae) => {
                    z = Oe(ie, 1, "svelte-1p70u5a", null, z, Ae), O(re, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), J("click", he, function(...Ae) {
                  e.oncontinue?.apply(this, Ae);
                }), y(ve, se);
              };
              X(oe, (ve) => {
                e.running ? ve(Q) : ve(xe, -1);
              });
            }
            j(
              (ve) => {
                O(B, `${ve ?? ""} `), O(W, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(A, K);
          };
          X(P, (A) => {
            e.running !== "drop" && A(C);
          });
        }
        j(
          (A) => {
            ue(E, "title", e.batch?.source), O(M, `${A ?? ""} `);
          },
          [
            () => e.batch ? Za(e.batch.source, 72) : ""
          ]
        ), y(k, w);
      },
      $$slots: { default: !0 }
    });
  }
  ft();
}
xt(["click"]);
var Ef = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Tf = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Mf = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Af(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), i = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      _(r, await Sn.status(), !0), _(a, "");
    } catch (k) {
      _(a, k.message, !0);
    }
  }
  async function u(k) {
    try {
      await k(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  yt(() => {
    const k = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = k ? `${k}…` : m ?? "Add photos";
  }), hn(() => {
    let k = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), k = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(k);
  });
  function d() {
    _(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = In(), p = Ue(v);
  {
    var g = (k) => {
      {
        let m = /* @__PURE__ */ F(() => n(r).error || n(a));
        lf(k, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Sn.add),
          oncancel: () => u(Sn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, b = (k) => {
      var m = Mf(), w = Ue(m);
      fi(w, {});
      var E = h(w, 2), M = f(E);
      {
        var P = (D) => {
          var L = Ef(), B = f(L);
          j(() => O(B, n(a) || "Loading…")), y(D, L);
        }, C = (D) => {
          var L = Tf();
          y(D, L);
        }, A = (D) => {
          {
            let L = /* @__PURE__ */ F(() => n(a) || n(r).error);
            vf(D, {
              onscan: (B) => u(() => Sn.scan(B)),
              get error() {
                return n(L);
              }
            });
          }
        }, K = (D) => {
          fd(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, Z = (D) => {
          {
            let L = /* @__PURE__ */ F(() => n(i) === "start" ? null : n(l)), B = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Sf(D, {
              get batch() {
                return n(L);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(B);
              },
              onstop: () => u(Sn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Sn.add() : Sn.scan()),
              oncancel: () => u(Sn.drop)
            });
          }
        };
        X(M, (D) => {
          n(r) === null ? D(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(A, 2) : n(i) === "done" && !n(r).running ? D(K, 3) : D(Z, -1) : D(C, 1);
        });
      }
      y(k, m);
    };
    X(p, (k) => {
      n(i) === "review" && !n(r).running ? k(g) : k(b, -1);
    });
  }
  y(t, v), ft();
}
const Vr = "G:\\photos", qo = [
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
    toRule: (t) => ({ column: "dir_segment", op: "=", value: t.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (t) => t.key === "" ? "(no extension)" : t.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (t) => ({ column: "ext", op: "=", value: t.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (t) => t.key === "unknown" ? "unknown" : t.key.startsWith(">") ? `over ${t.key.slice(1)} px` : `${t.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (t) => t.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : t.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(t.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (t) => ({ column: "dims", op: "=", value: t.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (t) => t.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (t) => ({
      column: "camera",
      op: "=",
      value: t.key === "exif camera" ? 1 : 0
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
    toRule: (t, e) => ({
      column: "dir_under",
      op: "=",
      value: e ? `${Vr}\\${e}\\${t.key}` : `${Vr}\\${t.key}`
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
    toRule: (t) => ({ column: "dir_under", op: "=", value: t.key })
  }
];
function vi(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Vr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Qs(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Rf(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Bo = { width: "wide", height: "tall", long_edge: "on the long side" };
function Wa(t) {
  const { column: e, op: r, value: a } = t;
  if (e in Bo)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Bo[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Pf(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function hi(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Pf(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Pa = (t, e = rn, r = rn, a = rn, s = rn) => {
  var o = Cf(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), v = h(u, 2), p = f(v);
  j(
    (g, b) => {
      Oe(l, 1, Gs(e()), "svelte-1vgp6n7"), O(i, r()), O(d, g), O(p, b);
    },
    [
      () => a() === void 0 ? "…" : st(a()),
      () => a() === void 0 ? "" : _n(s())
    ]
  ), y(t, o);
};
var Cf = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Lf = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Of(t, e) {
  dt(e, !0);
  let r = ae(e, "counts", 3, null), a = ae(e, "files", 3, null), s = ae(e, "filesAt", 3, null), o = ae(e, "stale", 3, !1), l = ae(e, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => a() === "loading");
  var c = Lf(), u = f(c);
  let d;
  var v = h(f(u), 2), p = f(v);
  Pa(p, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = h(p, 2);
  Pa(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = h(u, 2), k = h(f(b), 2), m = f(k);
  let w;
  var E = f(m);
  Pa(E, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var M = h(E, 2);
  Pa(M, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = h(m, 2), C = f(P), A = h(k, 2);
  let K;
  var Z = f(A);
  {
    var D = (W) => {
      var te = Yt("This can take half a minute.");
      y(W, te);
    }, L = (W) => {
      var te = Yt("Rules changed since this count. Recounting can take half a minute.");
      y(W, te);
    }, B = (W) => {
      var te = Yt();
      j(() => O(te, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, te);
    }, Y = (W) => {
      var te = Yt("Not counted yet.");
      y(W, te);
    };
    X(Z, (W) => {
      n(i) ? W(D) : o() ? W(L, 1) : a() ? W(B, 2) : W(Y, -1);
    });
  }
  j(() => {
    d = Oe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = Oe(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || n(i) }), P.disabled = n(i), O(C, n(i) ? "Counting…" : "Recount"), K = Oe(A, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), J("click", P, function(...W) {
    e.onfiles?.apply(this, W);
  }), y(t, c), ft();
}
xt(["click"]);
let Ho = "";
var Nf = /* @__PURE__ */ R('<span class="badge"> </span>'), jf = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), If = /* @__PURE__ */ R('<button class="link">Clear</button>'), zf = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Ff = /* @__PURE__ */ R('<span class="n"> </span>'), Df = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), qf = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), Bf = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Hf = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Kf(t, e) {
  dt(e, !0);
  let r = ae(e, "dimensions", 19, () => []), a = ae(e, "filters", 19, () => ({})), s = ae(e, "onfilter", 3, () => {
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
  }, i = (C) => {
    const [A, K] = [
      l[r()[C - 1]?.name],
      l[r()[C].name]
    ];
    return A !== void 0 && K !== void 0 && A !== K;
  };
  let c = /* @__PURE__ */ V(pt(Ho)), u = /* @__PURE__ */ V("");
  const d = (C) => a()[C] ?? [], v = /* @__PURE__ */ F(() => r().find((C) => C.name === n(c)) ?? r().find((C) => d(C.name).length > 0) ?? r().find((C) => C.options.length > 3) ?? // a list worth a look
  r()[0]), p = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ F(() => (n(v)?.options ?? []).filter((C) => n(p).every((A) => C.label.toLowerCase().includes(A))));
  function b(C) {
    _(c, Ho = C, !0), _(u, "");
  }
  function k(C) {
    C.key !== "Escape" || !n(u) || (C.preventDefault(), C.stopPropagation(), _(u, ""));
  }
  function m(C) {
    const A = d(n(v).name);
    s()(n(v).name, A.includes(C) ? A.filter((K) => K !== C) : [...A, C]);
  }
  var w = Hf(), E = f(w);
  ut(E, 23, r, (C) => C.name, (C, A, K, Z) => {
    const D = /* @__PURE__ */ F(() => d(n(A).name).length);
    var L = jf();
    let B;
    var Y = f(L), W = f(Y), te = h(Y, 2);
    {
      var ye = (fe) => {
        var oe = Nf(), Q = f(oe);
        j(() => O(Q, n(D))), y(fe, oe);
      };
      X(te, (fe) => {
        n(D) && fe(ye);
      });
    }
    j(
      (fe) => {
        B = Oe(L, 1, "item kind svelte-19tg5h7", null, B, fe), ue(L, "aria-selected", n(A) === n(v)), ue(L, "data-current", n(A) === n(v)), O(W, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(v),
          starts: i(n(K))
        })
      ]
    ), J("click", L, () => b(n(A).name)), y(C, L);
  });
  var M = h(E, 2);
  {
    var P = (C) => {
      var A = Bf(), K = f(A), Z = f(K), D = f(Z), L = h(Z, 2);
      {
        var B = (fe) => {
          var oe = If();
          J("click", oe, () => s()(n(v).name, [])), y(fe, oe);
        }, Y = /* @__PURE__ */ F(() => d(n(v).name).length);
        X(L, (fe) => {
          n(Y) && fe(B);
        });
      }
      var W = h(K, 2);
      {
        var te = (fe) => {
          var oe = zf();
          j(() => ue(oe, "aria-label", `Search ${n(v).title ?? ""}`)), J("keydown", oe, k), Ql(oe, () => n(u), (Q) => _(u, Q)), y(fe, oe);
        };
        X(W, (fe) => {
          n(v).options.length > o && fe(te);
        });
      }
      var ye = h(W, 2);
      ut(
        ye,
        21,
        () => n(g),
        (fe) => fe.value,
        (fe, oe) => {
          const Q = /* @__PURE__ */ F(() => d(n(v).name).includes(n(oe).value));
          var xe = Df();
          let ve;
          var se = h(f(xe), 2), ie = f(se), z = h(se, 2);
          {
            var re = (ke) => {
              var ce = Ff(), he = f(ce);
              j((Ae) => O(he, Ae), [() => st(n(oe).count)]), y(ke, ce);
            };
            X(z, (ke) => {
              n(oe).count !== null && ke(re);
            });
          }
          j(() => {
            ve = Oe(xe, 1, "item", null, ve, { on: n(Q) }), ue(xe, "aria-checked", n(Q)), ue(xe, "title", n(oe).label), O(ie, n(oe).label);
          }), J("click", xe, () => m(n(oe).value)), y(fe, xe);
        },
        (fe) => {
          var oe = qf(), Q = f(oe);
          j((xe) => O(Q, xe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(fe, oe);
        }
      ), j(() => {
        ue(A, "aria-label", n(v).title), O(D, n(v).title);
      }), y(C, A);
    };
    X(M, (C) => {
      n(v) && C(P);
    });
  }
  y(t, w), ft();
}
xt(["click", "keydown"]);
var Yf = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ca(t, e) {
  dt(e, !0);
  let r = ae(e, "left", 3, 0), a = /* @__PURE__ */ V(null);
  hn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Yf();
  let o;
  var l = f(s);
  Ja(l, () => e.children), sn(s, (i) => _(a, i), () => n(a)), Dt(s, (i) => qt?.(i)), j(() => {
    ue(s, "aria-label", e.label), o = Et(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    ti?.apply(this, i);
  }), Xr(1, s, () => Ua, () => ({ duration: 180 })), Xr(2, s, () => Ua, () => ({ duration: 110 })), y(t, s), ft();
}
xt(["keydown"]);
const pi = "photos.stack", $s = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], us = { on: !0, look: $s[0].value, level: null };
function Uf(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...us };
  }
  return e === null || typeof e != "object" ? { ...us } : {
    on: e.on !== !1,
    look: $s.some((r) => r.value === e.look) ? e.look : us.look,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function Wf() {
  return Uf(localStorage.getItem(pi));
}
function Ko({ on: t, look: e, level: r }) {
  const a = { on: t, look: e, level: r };
  return localStorage.setItem(pi, JSON.stringify(a)), a;
}
function Gf(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function Yo(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Xf = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Vf = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Jf = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Zf = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Qf = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), $f = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), ev = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function tv(t, e) {
  dt(e, !0);
  let r = ae(e, "offered", 3, null), a = ae(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(e, "none", 3, !1), o = ae(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), i = /* @__PURE__ */ F(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(M) {
    const P = { ...e.stacking, ...M };
    a().photos > 0 ? _(c, P, !0) : o()(P);
  }
  function d(M) {
    M !== n(i) && u({ level: M === r().default ? null : M });
  }
  var v = ev(), p = f(v), g = h(f(p), 2);
  let b;
  var k = h(p, 2);
  {
    var m = (M) => {
      var P = Qf(), C = Ue(P), A = h(f(C), 2);
      ut(A, 21, () => $s, (B) => B.value, (B, Y) => {
        var W = Xf();
        let te;
        var ye = f(W), fe = h(ye);
        j(() => {
          te = Oe(W, 1, "look svelte-qfl0n1", null, te, { on: e.stacking.look === n(Y).value }), ue(W, "aria-checked", e.stacking.look === n(Y).value), Oe(ye, 1, `mini ${n(Y).value ?? ""}`, "svelte-qfl0n1"), O(fe, ` ${n(Y).label ?? ""}`);
        }), J("click", W, () => o()({ ...e.stacking, look: n(Y).value })), y(B, W);
      });
      var K = h(C, 2);
      {
        var Z = (B) => {
          var Y = Jf(), W = h(f(Y), 2);
          ut(W, 21, () => n(l), (te) => te.value, (te, ye) => {
            var fe = Vf();
            let oe;
            var Q = f(fe);
            j(() => {
              oe = Oe(fe, 1, "segment svelte-qfl0n1", null, oe, { on: n(ye).value === n(i) }), ue(fe, "aria-checked", n(ye).value === n(i)), O(Q, n(ye).label);
            }), J("click", fe, () => d(n(ye).value)), y(te, fe);
          }), y(B, Y);
        };
        X(K, (B) => {
          n(l).length && B(Z);
        });
      }
      var D = h(K, 2);
      {
        var L = (B) => {
          var Y = Zf();
          y(B, Y);
        };
        X(D, (B) => {
          s() && B(L);
        });
      }
      y(M, P);
    };
    X(k, (M) => {
      e.stacking.on && M(m);
    });
  }
  var w = h(k, 2);
  {
    var E = (M) => {
      var P = $f(), C = f(P), A = f(C), K = h(C, 2), Z = f(K), D = h(Z, 2);
      j(
        (L) => O(A, `This clears your selection of ${L ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => st(a().photos)]
      ), J("click", Z, () => _(c, null)), J("click", D, () => {
        const L = n(c);
        _(c, null), o()(L);
      }), y(M, P);
    };
    X(w, (M) => {
      n(c) && M(E);
    });
  }
  j(() => {
    ue(p, "aria-checked", e.stacking.on), b = Oe(g, 1, "switch svelte-qfl0n1", null, b, { on: e.stacking.on });
  }), J("click", p, () => u({ on: !e.stacking.on })), y(t, v), ft();
}
xt(["click"]);
var nv = /* @__PURE__ */ R('<span class="badge"> </span>'), rv = /* @__PURE__ */ R("Filters<!>", 1), av = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), sv = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), ov = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), lv = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), iv = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), cv = /* @__PURE__ */ R("<div><!> <!></div>"), uv = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), dv = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), fv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), vv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), hv = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), pv = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), gv = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), _v = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), mv = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), bv = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function wv(t, e) {
  dt(e, !0);
  const r = (ne, we = rn, Ce) => {
    let Te = /* @__PURE__ */ Ds(() => Yi(Ce?.(), !1));
    var Ie = av();
    let Le;
    var ze = f(Ie);
    {
      var Se = (Ge) => {
        var tt = Yt();
        j(() => O(tt, n(xe))), y(Ge, tt);
      }, Ke = (Ge) => {
        var tt = rv(), Je = h(Ue(tt));
        {
          var nt = (Ze) => {
            var Tt = nv(), Rt = f(Tt);
            j(() => O(Rt, n(ve))), y(Ze, Tt);
          };
          X(Je, (Ze) => {
            n(ve) && Ze(nt);
          });
        }
        y(Ge, tt);
      }, Ve = (Ge) => {
        var tt = Yt();
        j(() => O(tt, l().on ? "Stacks" : "Stacks off")), y(Ge, tt);
      };
      X(ze, (Ge) => {
        we() === "sort" ? Ge(Se) : we() === "filters" ? Ge(Ke, 1) : Ge(Ve, -1);
      });
    }
    j(() => {
      Le = Oe(Ie, 1, "menu svelte-zne36e", null, Le, { open: n(L) === we(), on: n(Te) }), ue(Ie, "aria-expanded", n(L) === we());
    }), J("click", Ie, (Ge) => Ae(we(), Ge)), y(ne, Ie);
  };
  let a = ae(e, "facets", 3, null), s = ae(e, "filters", 19, () => ({})), o = ae(e, "sort", 3, "newest"), l = ae(e, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ae(e, "total", 3, null), c = ae(e, "tiles", 3, null), u = ae(e, "stacked", 3, null), d = ae(e, "loading", 3, !1), v = ae(e, "day", 3, null), p = ae(e, "selecting", 3, !1), g = ae(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(e, "onfilter", 3, () => {
  }), k = ae(e, "onsort", 3, () => {
  }), m = ae(e, "onstack", 3, () => {
  }), w = ae(e, "onclear", 3, () => {
  }), E = ae(e, "onday", 3, () => {
  }), M = ae(e, "onleaveday", 3, () => {
  }), P = ae(e, "onselecting", 3, () => {
  }), C = ae(e, "oncopy", 3, () => {
  }), A = ae(e, "ondeselect", 3, () => {
  }), K = ae(e, "onstackthese", 3, null), Z = ae(e, "fixing", 3, !1), D = ae(e, "ontriage", 3, () => {
  }), L = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), B = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(0), W = /* @__PURE__ */ V(null);
  const te = /* @__PURE__ */ F(() => c() ?? i()), ye = /* @__PURE__ */ F(() => l().on ? u() ?? 0 : 0), fe = ({ options: ne }) => ne.length > 1 || ne.length === 1 && ne[0].count < a().total, oe = /* @__PURE__ */ F(() => (a()?.dimensions ?? []).filter((ne) => fe(ne) || s()[ne.name]?.length)), Q = /* @__PURE__ */ F(() => a()?.sorts ?? []), xe = /* @__PURE__ */ F(() => n(Q).find((ne) => ne.value === o())?.label ?? o()), ve = /* @__PURE__ */ F(() => Object.values(s()).reduce((ne, we) => ne + we.length, 0)), se = /* @__PURE__ */ F(() => n(oe).flatMap((ne) => (s()[ne.name] ?? []).map((we) => ({
    dimension: ne.name,
    value: we,
    title: ne.title,
    label: ne.options.find((Ce) => Ce.value === we)?.label ?? String(we)
  }))));
  function ie(ne) {
    b()(ne.dimension, s()[ne.dimension].filter((we) => we !== ne.value));
  }
  let z = /* @__PURE__ */ V(!1);
  const re = /* @__PURE__ */ F(() => n(L) === "filters" ? n(z) : n(se).length > 0), ke = { sort: 216, filters: 540, stacks: 304, more: 176 }, ce = /* @__PURE__ */ F(() => Math.min(ke[n(L)] ?? 0, n(Y))), he = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(W)?.offsetLeft ?? 0) - 12, n(Y) - n(ce))));
  function Ae(ne, we) {
    _(W, we.currentTarget, !0), _(z, n(se).length > 0), _(L, n(L) === ne ? "" : ne, !0);
  }
  function Ye() {
    _(L, ""), n(W)?.focus({ preventScroll: !0 });
  }
  function _e(ne) {
    ne.key === "Escape" && n(L) && Ye();
  }
  function me(ne) {
    n(L) && !ne.target.closest(".popover, [aria-haspopup]") && _(L, "");
  }
  function U(ne) {
    n(L) && !ne.target.closest(".popover, [aria-haspopup]") && _(L, "");
  }
  yt(() => {
    v()?.day, _(L, "");
  }), hn(() => {
    const ne = new ResizeObserver(([we]) => {
      const Ce = Math.round(we.borderBoxSize?.[0]?.blockSize ?? we.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ce + "px");
    });
    return ne.observe(n(B)), () => {
      ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = bv();
  At("keydown", Vt, _e), At("pointerdown", Vt, me), At("focusin", Vt, U);
  var Re = Ue(be), Fe = f(Re), Ne = f(Fe);
  let Ee;
  var Pe = f(Ne), Xe = f(Pe), Me = h(Pe, 2), qe = f(Me), $e = h(Me, 2);
  {
    var ct = (ne) => {
      var we = sv(), Ce = h(Ue(we), 2), Te = f(Ce), Ie = h(Ce, 2), Le = f(Ie);
      j(
        (ze) => {
          O(Te, ze), O(Le, n(ye) === 1 ? "stack" : "stacks");
        },
        [() => st(n(ye))]
      ), y(ne, we);
    };
    X($e, (ne) => {
      n(ye) && ne(ct);
    });
  }
  Dt(Ne, (ne) => qt?.(ne));
  var G = h(Fe, 2), de = f(G);
  let Be;
  var De = f(de);
  {
    var rt = (ne) => {
      var we = ov(), Ce = Ue(we), Te = f(Ce), Ie = h(Ce, 2), Le = f(Ie), ze = h(Le, 2), Se = f(ze), Ke = h(ze, 2), Ve = h(Ie, 2), Ge = f(Ve);
      r(Ge, () => "stacks", () => !l().on);
      var tt = h(Ge, 2);
      Is(tt, {}), j(
        (Je, nt, Ze) => {
          ue(Le, "title", Je), Le.disabled = !v().previous, O(Se, nt), ue(Ke, "title", Ze), Ke.disabled = !v().next;
        },
        [
          () => v().previous ? Rr(v().previous) : "No earlier photos",
          () => Rr(v().day),
          () => v().next ? Rr(v().next) : "No later photos"
        ]
      ), J("click", Te, () => M()()), J("click", Le, () => E()(v().previous)), J("click", Ke, () => E()(v().next)), y(ne, we);
    }, vt = (ne) => {
      var we = uv(), Ce = Ue(we), Te = f(Ce);
      r(Te, () => "sort");
      var Ie = h(Te, 2);
      r(Ie, () => "filters", () => n(ve) > 0);
      var Le = h(Ie, 2);
      r(Le, () => "stacks", () => !l().on);
      var ze = h(Le, 2);
      let Se;
      var Ke = h(ze, 2);
      {
        var Ve = (Ze) => {
          var Tt = cv();
          let Rt;
          var Ot = f(Tt);
          ut(Ot, 17, () => n(se), (Nt) => Nt.dimension + " " + Nt.value, (Nt, kt) => {
            var Gt = lv(), T = f(Gt), q = f(T);
            j(() => {
              ue(Gt, "title", `${n(kt).title ?? ""}: ${n(kt).label ?? ""}`), ue(Gt, "aria-label", `Remove ${n(kt).title ?? ""}: ${n(kt).label ?? ""}`), O(q, n(kt).label);
            }), J("click", Gt, () => ie(n(kt))), y(Nt, Gt);
          });
          var bt = h(Ot, 2);
          {
            var Ht = (Nt) => {
              var kt = iv();
              J("click", kt, () => w()()), y(Nt, kt);
            };
            X(bt, (Nt) => {
              n(se).length > 1 && Nt(Ht);
            });
          }
          j(() => Rt = Oe(Tt, 1, "chips svelte-zne36e", null, Rt, { waiting: !n(re) })), y(Ze, Tt);
        };
        X(Ke, (Ze) => {
          (n(se).length || n(re)) && Ze(Ve);
        });
      }
      var Ge = h(Ce, 2), tt = f(Ge);
      Is(tt, {});
      var Je = h(tt, 2);
      let nt;
      j(() => {
        Se = Oe(ze, 1, "menu svelte-zne36e", null, Se, { on: p() }), ue(ze, "aria-checked", p()), nt = Oe(Je, 1, "menu round svelte-zne36e", null, nt, { open: n(L) === "more" }), ue(Je, "aria-expanded", n(L) === "more");
      }), J("click", ze, () => P()(!p())), J("click", Je, (Ze) => Ae("more", Ze)), y(ne, we);
    };
    X(De, (ne) => {
      v() ? ne(rt) : ne(vt, -1);
    });
  }
  Dt(de, (ne) => qt?.(ne));
  var mt = h(de, 2);
  {
    var Bt = (ne) => {
      Ca(ne, {
        label: "Sort",
        get left() {
          return n(he);
        },
        get width() {
          return n(ce);
        },
        children: (we, Ce) => {
          var Te = fv();
          ut(Te, 23, () => n(Q), (Ie) => Ie.value, (Ie, Le, ze) => {
            var Se = dv();
            let Ke;
            var Ve = f(Se), Ge = f(Ve);
            j(() => {
              Ke = Oe(Se, 1, "item svelte-zne36e", null, Ke, {
                pair: n(ze) > 0 && n(ze) % 2 === 0,
                on: n(Le).value === o()
              }), ue(Se, "aria-checked", n(Le).value === o()), ue(Se, "data-current", n(Le).value === o()), O(Ge, n(Le).label);
            }), J("click", Se, () => {
              k()(n(Le).value), Ye();
            }), y(Ie, Se);
          }), y(we, Te);
        },
        $$slots: { default: !0 }
      });
    }, I = (ne) => {
      Ca(ne, {
        label: "Filters",
        get left() {
          return n(he);
        },
        get width() {
          return n(ce);
        },
        children: (we, Ce) => {
          Kf(we, {
            get dimensions() {
              return n(oe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, H = (ne) => {
      Ca(ne, {
        label: "Stacks",
        get left() {
          return n(he);
        },
        get width() {
          return n(ce);
        },
        children: (we, Ce) => {
          {
            let Te = /* @__PURE__ */ F(() => a()?.stacking), Ie = /* @__PURE__ */ F(() => !d() && i() !== null && i() === c());
            tv(we, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(Te);
              },
              get selected() {
                return g();
              },
              get none() {
                return n(Ie);
              },
              get onstack() {
                return m();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ge = (ne) => {
      Ca(ne, {
        label: "More",
        get left() {
          return n(he);
        },
        get width() {
          return n(ce);
        },
        children: (we, Ce) => {
          var Te = vv(), Ie = f(Te), Le = h(Ie, 2);
          J("click", Ie, () => location.assign("/add")), J("click", Le, () => D()()), y(we, Te);
        },
        $$slots: { default: !0 }
      });
    };
    X(mt, (ne) => {
      n(L) === "sort" ? ne(Bt) : n(L) === "filters" ? ne(I, 1) : n(L) === "stacks" ? ne(H, 2) : n(L) === "more" && ne(ge, 3);
    });
  }
  sn(Re, (ne) => _(B, ne), () => n(B));
  var He = h(Re, 2);
  {
    var et = (ne) => {
      var we = mv(), Ce = f(we);
      {
        var Te = (Le) => {
          var ze = gv(), Se = Ue(ze), Ke = f(Se), Ve = f(Ke), Ge = h(Ke, 2), tt = f(Ge), Je = h(Ge, 2);
          {
            var nt = (bt) => {
              var Ht = hv(), Nt = h(Ue(Ht), 2), kt = f(Nt), Gt = h(Nt, 2), T = f(Gt);
              j(
                (q) => {
                  O(kt, q), O(T, g().stacks === 1 ? "stack" : "stacks");
                },
                [() => st(g().stacks)]
              ), y(bt, Ht);
            };
            X(Je, (bt) => {
              g().stacks && bt(nt);
            });
          }
          var Ze = h(Se, 2);
          {
            var Tt = (bt) => {
              var Ht = pv();
              j(() => Ht.disabled = Z()), J("click", Ht, () => K()()), y(bt, Ht);
            };
            X(Ze, (bt) => {
              K() && bt(Tt);
            });
          }
          var Rt = h(Ze, 2), Ot = h(Rt, 2);
          j(
            (bt) => {
              O(Ve, bt), O(tt, g().photos === 1 ? "photo" : "photos");
            },
            [() => st(g().photos)]
          ), J("click", Rt, () => C()()), J("click", Ot, () => A()()), y(Le, ze);
        }, Ie = (Le) => {
          var ze = _v(), Se = h(Ue(ze), 2);
          J("click", Se, () => P()(!1)), y(Le, ze);
        };
        X(Ce, (Le) => {
          g().photos ? Le(Te) : Le(Ie, -1);
        });
      }
      Dt(we, (Le) => qt?.(Le)), y(ne, we);
    };
    X(He, (ne) => {
      p() && !v() && ne(et);
    });
  }
  j(
    (ne) => {
      Ee = Oe(Ne, 1, "glass lifts tally svelte-zne36e", null, Ee, { paired: l().on, loading: d() }), ue(Ne, "aria-busy", d()), O(Xe, ne), O(qe, n(te) === 1 ? "photo" : "photos"), Be = Oe(de, 1, "glass lifts bar svelte-zne36e", null, Be, { chipped: n(re) });
    },
    [() => n(te) === null ? "…" : st(n(te))]
  ), Lr(G, "clientWidth", (ne) => _(Y, ne)), y(t, be), ft();
}
xt(["click"]);
const yv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Uo = "That photo is no longer in the library.", Wo = "The file for that photo is not where it should be.", xv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Uo,
  "/api/reveal 404": Uo,
  "/api/reveal 403": Wo,
  "/api/reveal 409": Wo
};
function kv(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = yv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: xv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Sv(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Ev(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Sv } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Tv(t), p = t.clientWidth / r.width / v, g = t.clientHeight / r.height / v, b = e.left + e.width * u, k = e.top + e.height * d, m = r.left + r.width * u, w = r.top + r.height * d, E = (b - m) * p, M = (k - w) * g, P = e.width / r.width, C = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + M * M)) : o,
    easing: l,
    css: (A, K) => {
      var Z = K * E, D = K * M, L = A + K * P, B = A + K * C;
      return `transform: ${c} translate(${Z}px, ${D}px) scale(${L}, ${B});`;
    }
  };
}
function Tv(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var e = t, r = 1; e !== null; )
    r *= +getComputedStyle(e).zoom, e = /** @type {Element | null} */
    e.parentElement;
  return r;
}
function Mv(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Av(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Rv(t) {
  return { action: "remove", photos: [t.s] };
}
function Pv(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Cv(t) {
  return t?.endsWith("-alone") ?? !1;
}
const fn = 4, pa = 220, Lv = 340, eo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Ov = 3;
function gi(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (eo[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ma(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
function _i(t, e, r, a, s, o) {
  let l = e;
  for (; l < t.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < t.length && (c += ma(t[i]), u += ma(t[i]) * gi(o, t[i]), i++, d = (r - fn * (i - l - 1) + u) / c, !(d <= pa)); )
      ;
    if (d > pa && !a) break;
    s(l, i, Math.round(d > Lv ? pa : d)), l = i;
  }
  return l;
}
function ba(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    const i = gi(a, e[l]), c = Math.round(ma(e[l]) * (t.height - i)), u = l === t.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + fn;
  }
  return s;
}
function Nv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function jv(t, e, r, a) {
  const { steps: s, lean: o } = eo[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (p) => ({ y: -p - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Ov * (u + 1) / e) };
  });
}
function ds(t, e, r, a, s) {
  const o = Wn(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ba(c, e, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Wn(t, e, r) {
  if (!t.length) return null;
  let a = 0, s = t.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    t[l].top + t[l].height < e ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = t.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    t[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Iv = 25;
function Go(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = ma(o) * r;
    s + fn + l > e && (a.push([]), s = -fn), a.at(-1).push(l), s += fn + l;
  }
  return a;
}
function Xo(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(ma)));
  const o = (d) => {
    const v = Go(t, e, d).length;
    return v * d + fn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Iv && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Go(t, e, a), i = (d) => d.reduce((v, p) => v + p, 0) + fn * (d.length - 1), c = (e - Math.max(...l.map(i))) / 2, u = (r - l.length * a - fn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let p = c;
    return d.map((g) => {
      const b = {
        x: Math.round(p),
        y: Math.round(u + v * (a + fn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return p += g + fn, b;
    });
  });
}
function Vo(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function zv(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const fs = (t) => {
  var e = Fv();
  y(t, e);
};
var Fv = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Dv = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), qv = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Bv = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Hv = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Kv = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Yv = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Uv = /* @__PURE__ */ R("<div><!> <!></div>"), Wv = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Gv = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Xv = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Vv = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Jv = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Zv = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Qv(t, e) {
  dt(e, !0);
  const r = (S, N = rn) => {
    var $ = Dv(), le = Ue($), je = h(le, 2);
    let Qe;
    j(
      (wt) => {
        ue(le, "src", `/t/${N().s ?? ""}.webp`), ue(je, "src", `/d/${N().s ?? ""}.webp`), ue(je, "decoding", n(Q) >= 0 ? "sync" : "async"), Qe = Oe(je, 1, "svelte-5g1i2z", null, Qe, wt);
      },
      [() => ({ loaded: n(W).has(N().id) })]
    ), At("load", je, () => _(W, new Set(n(W)).add(N().id), !0)), y(S, $);
  };
  let a = ae(e, "frames", 19, () => []), s = ae(e, "cover", 3, null), o = ae(e, "origin", 3, null), l = ae(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(e, "caption", 3, async () => null), c = ae(e, "onsameday", 3, null), u = ae(e, "name", 3, null), d = ae(e, "onfix", 3, () => {
  }), v = ae(e, "fixing", 3, !1), p = ae(e, "still", 3, !1), g = ae(e, "back", 3, !1), b = ae(e, "forward", 3, !1), k = ae(e, "onstep", 3, () => {
  }), m = ae(e, "onreveal", 3, () => {
  }), w = ae(e, "onclose", 3, () => {
  }), E = /* @__PURE__ */ V(pt(document.documentElement.clientWidth)), M = /* @__PURE__ */ V(pt(document.documentElement.clientHeight));
  const P = 84, C = 44, A = /* @__PURE__ */ F(() => n(E) < 640), K = /* @__PURE__ */ F(() => n(A) ? 64 : 28), Z = /* @__PURE__ */ F(() => n(A) ? 12 : 72), D = /* @__PURE__ */ F(() => a().length > 1), L = /* @__PURE__ */ F(() => n(D) ? `${a().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ F(() => a().findIndex((S) => S.id === s()));
  let Y = /* @__PURE__ */ V(null), W = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ F(() => Math.max(0, n(E) - n(Z) * 2)), ye = /* @__PURE__ */ F(() => Math.max(0, n(M) - n(K) - P)), fe = /* @__PURE__ */ F(() => Xo(a(), n(te), n(ye)));
  let oe = /* @__PURE__ */ V(null);
  const Q = /* @__PURE__ */ F(() => zv(a(), n(oe))), xe = /* @__PURE__ */ F(() => n(fe).map((S, N) => N === n(Q) ? Xo([a()[N]], n(te), n(ye))[0] : S)), ve = /* @__PURE__ */ F(() => n(Q) >= 0 ? `${n(Q) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ F(() => a()[n(Q) >= 0 ? n(Q) : Math.max(0, n(B))]);
  function ie(S, N, $) {
    const le = S.id === s() || $ === n(Q) ? o() : l().get(S.id);
    return le ? Vo(
      {
        x: le.left - n(Z),
        y: le.top - n(re) - n(K),
        w: le.width,
        h: le.height
      },
      N
    ) : null;
  }
  let z = window.scrollY, re = /* @__PURE__ */ V(0);
  yt(() => {
    o(), z = window.scrollY;
  });
  let ke = /* @__PURE__ */ V(null);
  const ce = /* @__PURE__ */ F(() => n(se)?.id);
  yt(() => {
    const S = n(ce);
    let N = !0;
    const $ = setTimeout(
      async () => {
        const le = await i()(S);
        N && _(ke, le, !0);
      },
      90
    );
    return () => {
      N = !1, clearTimeout($);
    };
  });
  const he = 220, Ae = 110, Ye = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let _e = /* @__PURE__ */ V(null), me = null, U = 0;
  const be = (S) => n(Y)?.querySelectorAll(".frame")[S];
  function Re() {
    me?.cancel(), me = null, _(_e, null);
  }
  async function Fe(S, N) {
    const $ = n(Y).querySelector(".frames").getBoundingClientRect(), le = be(S).getBoundingClientRect();
    if (Re(), _(oe, N, !0), Ye() || (_(_e, a()[S].id, !0), await gr(), !n(
      Y
      // closed meanwhile
    ))) return;
    const je = {
      x: le.left - $.left,
      y: le.top - $.top,
      w: le.width,
      h: le.height
    }, Qe = be(S)?.animate({ transform: [Vo(je, n(xe)[S]) ?? "none", "none"] }, {
      duration: he,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Qe) return Re();
    me = Qe, Qe.onfinish = () => me === Qe && Re();
  }
  let Ne = !1;
  function Ee(S, N) {
    n(de) || (Ne = N, Fe(S, { id: a()[S].id, at: S }), n(Y).focus({ preventScroll: !0 }));
  }
  async function Pe() {
    const S = n(Q);
    await Fe(S, null), Ne && n(Y) && be(S)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Xe(S) {
    const N = n(Q) + S;
    N < 0 || N >= a().length || (Re(), _(oe, { id: a()[N].id, at: N }, !0));
  }
  yt(() => {
    n(Q), a().length < 2 && _(oe, null), gr().then(() => {
      document.activeElement === document.body && n(Y)?.focus({ preventScroll: !0 });
    });
  });
  const Me = 1600;
  let qe = /* @__PURE__ */ V(!1), $e = 0;
  function ct() {
    _(qe, !1), clearTimeout($e), $e = setTimeout(() => _(qe, !0), Me);
  }
  const G = 220;
  let de = /* @__PURE__ */ V(!1), Be = 0;
  function De() {
    n(de) || (Re(), _(re, window.scrollY - z), _(de, !0), Be = setTimeout(w(), G));
  }
  function rt(S, N = !1) {
    if (n(de)) return;
    if (n(Q) < 0) {
      k()(S, N);
      return;
    }
    const $ = performance.now();
    N && $ - U < Ae || (U = $, Xe(S));
  }
  function vt(S) {
    const N = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((je) => je.checkVisibility({ visibilityProperty: !0 })), $ = N.indexOf(document.activeElement), le = $ >= 0 || document.activeElement === n(Y);
    (S.shiftKey ? $ > 0 : le && $ < N.length - 1) || (S.preventDefault(), N.at(S.shiftKey ? -1 : 0)?.focus());
  }
  function mt(S) {
    if (!(S.altKey || S.ctrlKey || S.metaKey)) {
      if (S.key === "Tab") {
        vt(S);
        return;
      }
      if (S.key === "Escape") {
        n(Q) >= 0 && !n(de) ? Pe() : De();
        return;
      }
      if ((S.key === "Enter" || S.key === " ") && S.target === n(Y)) {
        if (S.preventDefault(), S.repeat || !n(D)) return;
        n(Q) >= 0 ? Pe() : Ee(Math.max(0, n(B)), !1);
        return;
      }
      S.key !== "ArrowLeft" && S.key !== "ArrowRight" || (S.preventDefault(), rt(S.key === "ArrowLeft" ? -1 : 1, S.repeat));
    }
  }
  function Bt(S) {
    S.button !== 0 || !n(Y).contains(S.target) || S.target.closest(".frame, .lane, .actions") || De();
  }
  hn(() => (n(Y)?.focus(), ct(), () => {
    me?.cancel(), clearTimeout($e), clearTimeout(Be);
  }));
  var I = Zv();
  At("keydown", Vt, mt), At("pointerdown", Vt, Bt), At("pointermove", Vt, ct);
  let H;
  Et(I, "", {}, { "--leave": "220ms" });
  var ge = f(I);
  let He, et;
  ut(ge, 31, a, (S) => S.id, (S, N, $) => {
    var le = Uv();
    let je, Qe;
    var wt = f(le);
    {
      var jt = (Jt) => {
        var We = qv(), gt = f(We);
        r(gt, () => n(N)), j(() => ue(We, "aria-label", n($) === n(Q) ? "Back to the whole stack" : `Enlarge photo ${n($) + 1} of ${a().length}${n($) === n(B) ? ", the cover" : ""}`)), J("click", We, (wn) => n($) === n(Q) ? Pe() : Ee(n($), wn.detail === 0)), y(Jt, We);
      }, bn = (Jt) => {
        var We = Bv(), gt = f(We);
        r(gt, () => n(N)), y(Jt, We);
      };
      X(wt, (Jt) => {
        n(D) ? Jt(jt) : Jt(bn, -1);
      });
    }
    var _r = h(wt, 2);
    {
      var Qr = (Jt) => {
        var We = Yv();
        let gt;
        var wn = f(We);
        {
          var cr = (Qn) => {
            var Fn = Hv(), ea = f(Fn);
            fs(ea), y(Qn, Fn);
          }, Ea = (Qn) => {
            var Fn = Kv(), ea = f(Fn);
            fs(ea), J("click", Fn, () => d()("cover", n(N))), y(Qn, Fn);
          };
          X(wn, (Qn) => {
            n($) === n(B) ? Qn(cr) : Qn(Ea, -1);
          });
        }
        var $r = h(wn, 2);
        j(() => gt = Oe(We, 1, "tools svelte-5g1i2z", null, gt, {
          small: n(xe)[n($)].w < 264,
          tiny: n(xe)[n($)].w < 130
        })), J("click", $r, () => d()("remove", n(N))), y(Jt, We);
      };
      X(_r, (Jt) => {
        n(D) && u() && Jt(Qr);
      });
    }
    j(
      (Jt, We) => {
        je = Oe(le, 1, "frame svelte-5g1i2z", null, je, Jt), Qe = Et(le, "", Qe, We);
      },
      [
        () => ({
          cover: n($) === n(B),
          large: n($) === n(Q),
          top: n(N).id === n(_e),
          flies: n($) === n(B) || l().has(n(N).id) || n(de) && n($) === n(Q)
        }),
        () => ({
          left: `${n(xe)[n($)].x ?? ""}px`,
          top: `${n(xe)[n($)].y ?? ""}px`,
          width: `${n(xe)[n($)].w ?? ""}px`,
          height: `${n(xe)[n($)].h ?? ""}px`,
          "--flight": ie(n(N), n(xe)[n($)], n($))
        })
      ]
    ), yu(le, () => Ev, () => ({ duration: n(Q) >= 0 || Ye() ? 0 : 220 })), y(S, le);
  });
  var ne = h(ge, 2);
  let we;
  var Ce = f(ne);
  {
    var Te = (S) => {
      var N = Wv(), $ = f(N);
      j(() => O($, n(ve))), y(S, N);
    };
    X(Ce, (S) => {
      n(D) && S(Te);
    });
  }
  var Ie = h(Ce, 2), Le = f(Ie), ze = h(Ie, 2);
  {
    var Se = (S) => {
      var N = Gv(), $ = Ue(N);
      let le;
      var je = f($);
      fs(je);
      var Qe = h(je, 1, !0), wt = h($, 2), jt = f(wt);
      j(() => {
        le = Oe($, 1, "crown svelte-5g1i2z", null, le, { on: n(Q) === n(B) }), ue($, "aria-disabled", n(Q) === n(B)), O(Qe, n(Q) === n(B) ? "Cover" : "Make cover"), O(jt, n(A) ? "Take out" : "Take out of stack");
      }), J("click", $, () => n(Q) !== n(B) && d()("cover", n(se))), J("click", wt, () => d()("remove", n(se))), y(S, N);
    }, Ke = (S) => {
      var N = Xv(), $ = h(f(N)), le = f($);
      j(
        (je) => {
          N.disabled = !n(ke)?.day, O(le, je);
        },
        [() => n(ke)?.day ? st(n(ke).count) : ""]
      ), J("click", N, () => c()(s())), y(S, N);
    };
    X(ze, (S) => {
      n(Q) >= 0 && u() ? S(Se) : c() && S(Ke, 1);
    });
  }
  var Ve = h(ze, 2);
  {
    var Ge = (S) => {
      var N = Vv();
      j(() => ue(N, "title", n(D) && n(Q) < 0 ? "Show the cover in its folder" : null)), J("click", N, () => m()(n(se))), y(S, N);
    };
    X(Ve, (S) => {
      n(A) && n(Q) >= 0 || S(Ge);
    });
  }
  var tt = h(Ve, 2);
  {
    var Je = (S) => {
      var N = Jv(), $ = f(N);
      j(() => O($, n(D) ? "Reset stack" : "Put back in stack")), J("click", N, () => d()("reset")), y(S, N);
    }, nt = /* @__PURE__ */ F(() => n(Q) < 0 && u() && (n(D) || Cv(u())));
    X(tt, (S) => {
      n(nt) && S(Je);
    });
  }
  Dt(ne, (S) => qt?.(S));
  var Ze = h(ne, 2);
  let Tt, Rt;
  var Ot = f(Ze);
  Dt(Ot, (S) => qt?.(S));
  var bt = h(Ze, 2);
  let Ht, Nt;
  var kt = f(bt);
  Dt(kt, (S) => qt?.(S));
  var Gt = h(bt, 2);
  let T;
  var q = f(Gt);
  Dt(q, (S) => qt?.(S)), sn(I, (S) => _(Y, S), () => n(Y)), j(
    (S) => {
      H = Oe(I, 1, "glass pane svelte-5g1i2z", null, H, {
        resting: n(qe),
        leaving: n(de),
        still: p(),
        fixing: v()
      }), ue(I, "aria-label", n(L)), He = Oe(ge, 1, "frames svelte-5g1i2z", null, He, { one: n(Q) >= 0, moving: n(_e) !== null }), et = Et(ge, "", et, { inset: `${n(K) ?? ""}px ${n(Z) ?? ""}px 84px` }), we = Oe(ne, 1, "glass actions svelte-5g1i2z", null, we, { narrow: n(A) }), O(Le, S), Tt = Oe(Ze, 1, "lane svelte-5g1i2z", null, Tt, { narrow: n(A) }), Rt = Et(Ze, "", Rt, {
        width: "44px",
        left: `${(n(A) ? n(Z) : (n(Z) - C) / 2) ?? ""}px`
      }), ue(Ot, "title", `${n(Q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(Ot, "aria-label", n(Q) >= 0 ? "Previous in this stack" : "Previous"), Ot.disabled = n(Q) >= 0 ? n(Q) === 0 : !g(), Ht = Oe(bt, 1, "lane svelte-5g1i2z", null, Ht, { narrow: n(A) }), Nt = Et(bt, "", Nt, {
        width: "44px",
        right: `${(n(A) ? n(Z) : (n(Z) - C) / 2) ?? ""}px`
      }), ue(kt, "title", `${n(Q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(kt, "aria-label", n(Q) >= 0 ? "Next in this stack" : "Next"), kt.disabled = n(Q) >= 0 ? n(Q) === a().length - 1 : !b(), T = Et(Gt, "", T, {
        width: "44px",
        right: `${(n(A) ? n(Z) : (n(Z) - C) / 2) ?? ""}px`
      }), ue(q, "title", n(Q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(ke)?.day ? Rr(n(ke).day, n(A) ? "short" : "long") : ""
    ]
  ), J("click", Ot, () => rt(-1)), J("click", kt, () => rt(1)), J("click", q, De), Lr(I, "clientWidth", (S) => _(E, S)), Lr(I, "clientHeight", (S) => _(M, S)), y(t, I), ft();
}
xt(["click"]);
var $v = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), eh = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), th = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), nh = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function rh(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await Mt.probe(), !0);
    } catch (p) {
      _(s, String(p), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = nh(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (p) => {
      var g = $v(), b = f(g);
      j(() => O(b, n(s))), y(p, g);
    }, v = (p) => {
      var g = In(), b = Ue(g);
      {
        var k = (w) => {
          var E = eh(), M = f(E);
          j(
            (P) => O(M, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(w, E);
        }, m = (w) => {
          var E = th(), M = f(E), P = f(M), C = h(M, 2), A = f(C);
          j(
            (K) => {
              O(P, K), O(A, n(r).command);
            },
            [() => st(n(r).worklist)]
          ), y(w, E);
        };
        X(b, (w) => {
          n(r).worklist === 0 ? w(k) : w(m, -1);
        });
      }
      y(p, g);
    };
    X(u, (p) => {
      n(s) ? p(d) : n(r) && p(v, 1);
    });
  }
  j(() => {
    i.disabled = n(a), O(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), y(t, l), ft();
}
xt(["click"]);
var ah = /* @__PURE__ */ R("<button> </button>"), sh = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), oh = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), lh = /* @__PURE__ */ mn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), ih = /* @__PURE__ */ mn('<path d="m4 4 8 8M12 4l-8 8"></path>'), ch = /* @__PURE__ */ mn('<circle cx="8" cy="8"></circle>'), uh = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), dh = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), fh = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), vh = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function hh(t, e) {
  dt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((z) => z.state === "failed"));
  yt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const z = await Mt.rebuildStatus();
      _(a, z, !0), _(o, null), z.state === "done" && z.started_at !== n(i) && (_(i, z.started_at, !0), e.oncomplete?.());
    } catch (z) {
      _(o, String(z), !0);
    }
  }
  hn(() => {
    v();
  }), yt(() => {
    if (!n(c)) return;
    const z = setInterval(v, 700);
    return () => clearInterval(z);
  });
  async function p() {
    _(s, !0), _(o, null);
    try {
      _(a, await Mt.rebuild(), !0);
    } catch (z) {
      _(o, String(z), !0);
    }
  }
  var g = vh(), b = Ue(g), k = f(b), m = f(k), w = h(k, 2);
  {
    var E = (z) => {
      var re = ah();
      let ke;
      var ce = f(re);
      j(() => {
        ke = Oe(re, 1, "link svelte-1xjbga", null, ke, { bad: n(a).state === "failed" }), O(ce, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", re, () => _(s, !0)), y(z, re);
    };
    X(w, (z) => {
      n(a) && n(a).state !== "idle" && z(E);
    });
  }
  var M = h(b, 2), P = f(M), C = f(P), A = f(C), K = h(C, 2);
  {
    var Z = (z) => {
      var re = sh(), ke = f(re);
      j(() => O(ke, n(o))), y(z, re);
    };
    X(K, (z) => {
      n(o) && z(Z);
    });
  }
  var D = h(K, 2), L = f(D);
  {
    var B = (z) => {
      var re = Yt();
      j(() => O(re, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(z, re);
    }, Y = (z) => {
      var re = Yt("The grid now matches your rules.");
      y(z, re);
    }, W = (z) => {
      var re = Yt("This can take a few minutes. You can close this and it carries on.");
      y(z, re);
    };
    X(L, (z) => {
      n(a)?.state === "failed" ? z(B) : n(a)?.state === "done" ? z(Y, 1) : n(c) && z(W, 2);
    });
  }
  var te = h(D, 2);
  {
    var ye = (z) => {
      var re = oh(), ke = f(re);
      j(() => O(ke, n(a).error)), y(z, re);
    };
    X(te, (z) => {
      n(a)?.state === "failed" && z(ye);
    });
  }
  var fe = h(te, 2);
  ut(fe, 21, () => n(a)?.steps ?? [], Gn, (z, re) => {
    var ke = dh(), ce = f(ke), he = f(ce), Ae = f(he);
    {
      var Ye = (Me) => {
        var qe = lh();
        y(Me, qe);
      }, _e = (Me) => {
        var qe = ih();
        y(Me, qe);
      }, me = (Me) => {
        var qe = ch();
        j(() => ue(qe, "r", n(re).state === "running" ? 4 : 2)), y(Me, qe);
      };
      X(Ae, (Me) => {
        n(re).state === "done" ? Me(Ye) : n(re).state === "failed" ? Me(_e, 1) : Me(me, -1);
      });
    }
    var U = h(ce, 2), be = f(U), Re = h(be), Fe = f(Re), Ne = h(U, 2), Ee = f(Ne), Pe = h(Ne, 2);
    {
      var Xe = (Me) => {
        var qe = uh(), $e = h(f(qe), 2), ct = f($e);
        j(
          (G) => {
            qe.open = n(re).state === "failed", O(ct, G);
          },
          [() => n(re).log.join(`
`)]
        ), y(Me, qe);
      };
      X(Pe, (Me) => {
        n(re).log.length && Me(Xe);
      });
    }
    j(() => {
      Oe(ke, 1, Gs(n(re).state), "svelte-1xjbga"), O(be, r[n(re).name] ?? n(re).name), O(Fe, `, ${n(re).state ?? ""}`), O(Ee, n(re).seconds === null ? "" : n(re).seconds + " s");
    }), y(z, ke);
  });
  var oe = h(fe, 2);
  {
    var Q = (z) => {
      var re = fh(), ke = h(f(re), 6), ce = f(ke);
      j(() => O(ce, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(z, re);
    };
    X(oe, (z) => {
      n(u) && z(Q);
    });
  }
  var xe = h(oe, 2), ve = f(xe), se = f(ve), ie = h(ve, 2);
  kl(ie), sn(M, (z) => _(l, z), () => n(l)), j(() => {
    k.disabled = n(c), O(m, n(c) ? "Applying…" : "Apply to grid"), O(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(se, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", k, p), At("close", M, () => _(s, !1)), J("click", M, (z) => z.target === n(l) && _(s, !1)), J("click", ie, () => _(s, !1)), y(t, g), ft();
}
xt(["click"]);
var ph = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Jo = /* @__PURE__ */ R("<option> </option>"), gh = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), _h = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function mh(t, e) {
  dt(e, !0);
  let r = ae(e, "candidate", 3, null), a = ae(e, "saving", 3, !1), s = ae(e, "counts", 3, null), o = ae(e, "busy", 3, !1);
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
  ], i = {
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
  }, c = {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ F(() => r() ? i[r().column] ?? ["="] : ["="]), p = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, C = _n(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const A = `${st(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${C})`;
    return P > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function k(P, C) {
    const A = { ...r(), [P]: C };
    if (P === "column") {
      const K = i[C] ?? ["="];
      K.includes(A.op) || (A.op = K[0]), A.value = d.has(C) ? 0 : "";
    }
    P === "op" && C === "is null" && (A.value = null), P === "value" && d.has(A.column) && (A.value = Number(C) || 0), e.onedit(A);
  }
  var m = In(), w = Ue(m);
  {
    var E = (P) => {
      var C = ph(), A = f(C), K = f(A), Z = h(A, 2);
      j((D) => O(K, `Showing ${D ?? ""}.`), [() => Wa(r()).toLowerCase()]), J("click", Z, function(...D) {
        e.onclear?.apply(this, D);
      }), y(P, C);
    }, M = (P) => {
      var C = _h(), A = f(C), K = f(A), Z = f(K);
      Z.value = Z.__value = "exclude";
      var D = h(Z);
      D.value = D.__value = "include";
      var L;
      Ra(K);
      var B = h(K, 2);
      ut(B, 21, () => l, Gn, (_e, me) => {
        var U = Jo(), be = f(U), Re = {};
        j(() => {
          O(be, c[n(me)]), Re !== (Re = n(me)) && (U.value = (U.__value = n(me)) ?? "");
        }), y(_e, U);
      });
      var Y;
      Ra(B);
      var W = h(B, 2);
      ut(W, 21, () => n(v), Gn, (_e, me) => {
        var U = Jo(), be = f(U), Re = {};
        j(() => {
          O(be, u[n(me)]), Re !== (Re = n(me)) && (U.value = (U.__value = n(me)) ?? "");
        }), y(_e, U);
      });
      var te;
      Ra(W);
      var ye = h(W, 2);
      {
        var fe = (_e) => {
          var me = gh();
          j(() => Ir(me, r().value ?? "")), J("input", me, (U) => k("value", U.currentTarget.value)), y(_e, me);
        };
        X(ye, (_e) => {
          n(p) && _e(fe);
        });
      }
      var oe = h(ye, 2), Q = f(oe);
      Q.value = Q.__value = "end";
      var xe = h(Q);
      xe.value = xe.__value = "0";
      var ve;
      Ra(oe);
      var se = h(A, 2), ie = f(se), z = f(ie), re = f(z), ke = h(z, 2), ce = f(ke), he = h(ie, 2), Ae = f(he), Ye = h(he, 2);
      j(
        (_e, me, U) => {
          L !== (L = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", da(K, r().decision ?? "exclude")), Y !== (Y = r().column) && (B.value = (B.__value = r().column) ?? "", da(B, r().column)), te !== (te = r().op) && (W.value = (W.__value = r().op) ?? "", da(W, r().op)), ve !== (ve = _e) && (oe.value = (oe.__value = _e) ?? "", da(oe, _e)), O(re, n(b)), ue(ke, "title", me), O(ce, U), he.disabled = a(), O(Ae, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Rf(r()),
          () => Wa(r())
        ]
      ), J("change", K, (_e) => k("decision", _e.currentTarget.value)), J("change", B, (_e) => k("column", _e.currentTarget.value)), J("change", W, (_e) => k("op", _e.currentTarget.value)), J("change", oe, (_e) => k("at", _e.currentTarget.value)), J("click", he, function(..._e) {
        e.onconfirm?.apply(this, _e);
      }), J("click", Ye, function(..._e) {
        e.onclear?.apply(this, _e);
      }), y(P, C);
    };
    X(w, (P) => {
      r() && e.screen.rule === !1 ? P(E) : r() && P(M, 1);
    });
  }
  y(t, m), ft();
}
xt(["click", "change", "input"]);
var bh = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), wh = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), yh = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), xh = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function kh(t, e) {
  dt(e, !0);
  let r = ae(e, "rules", 19, () => []), a = ae(e, "unmatched", 3, null), s = ae(e, "busy", 3, !1);
  var o = xh(), l = f(o), i = h(f(l));
  {
    var c = (k) => {
      var m = bh(), w = f(m);
      j(() => O(w, r().length)), y(k, m);
    };
    X(i, (k) => {
      r().length && k(c);
    });
  }
  var u = h(l, 2), d = f(u), v = h(u, 2), p = f(v);
  ut(p, 19, r, (k) => k.id, (k, m, w) => {
    var E = wh(), M = f(E), P = f(M), C = h(M, 2), A = f(C), K = h(C, 2);
    let Z;
    var D = f(K), L = h(K, 2), B = f(L), Y = h(L, 2), W = f(Y), te = h(W, 2), ye = h(te, 2);
    j(
      (fe, oe, Q) => {
        O(P, n(w) + 1), ue(C, "title", n(m).predicate), O(A, fe), Z = Oe(K, 1, "dec svelte-aof9c2", null, Z, { exclude: n(m).decision === "exclude" }), O(D, n(m).decision === "exclude" ? "Exclude" : "Keep"), O(B, `${oe ?? ""} files · ${Q ?? ""}`), W.disabled = s() || n(w) === 0, ue(W, "aria-label", `Move rule ${n(w) + 1} up`), te.disabled = s() || n(w) === r().length - 1, ue(te, "aria-label", `Move rule ${n(w) + 1} down`), ye.disabled = s(), ue(ye, "aria-label", `Delete rule ${n(w) + 1}`);
      },
      [
        () => Wa(n(m).term),
        () => st(n(m).paths),
        () => _n(n(m).bytes)
      ]
    ), J("click", W, () => e.onmove(n(m), n(w) - 1)), J("click", te, () => e.onmove(n(m), n(w) + 1)), J("click", ye, () => e.ondelete(n(m))), y(k, E);
  });
  var g = h(p, 2);
  {
    var b = (k) => {
      var m = yh(), w = h(f(m), 6), E = f(w);
      j((M, P) => O(E, `${M ?? ""} files · ${P ?? ""}`), [
        () => st(a().paths),
        () => _n(a().bytes)
      ]), y(k, m);
    };
    X(g, (k) => {
      a() && k(b);
    });
  }
  j(() => O(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), ft();
}
xt(["click"]);
function to(t) {
  return t.k ?? t.s;
}
function la(t) {
  const e = t.m ?? [t];
  return {
    key: to(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function Sh(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Eh(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function Eh(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function Zo(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function Qo(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function Th(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Mh(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${mi(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function mi(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Ah(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Mh(t) + `
` + r;
}
function Rh() {
  let t = [], e = [], r = 0, a = 0, s = "plain";
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(o, l, i, c) {
      if ((o[0] !== t[0] || o.length < r || l !== a || i !== s) && (e = [], r = 0, a = l, s = i), t = o, a <= 0) return;
      const u = e[e.length - 1];
      let d = u ? u.top + u.height + fn : 0;
      r = _i(t, r, a, c, (v, p, g) => {
        e.push({ top: d, height: g, from: v, to: p }), d += g + fn;
      }, s);
    },
    /** The first item of the row at `y`, or null before there is one. */
    itemAt(o) {
      const l = Wn(e, o, o);
      return l && t[e[l[0]].from];
    },
    /** The row an item is in. */
    rowOf: (o) => e[bi(e, o)],
    /** The first item whose whole row is below `y`. */
    firstBelow(o) {
      const l = Wn(e, o, o);
      if (!l) return -1;
      const i = e[l[0]];
      return (i.top < o ? e[l[0] + 1] ?? i : i).from;
    },
    step: (o, l, i, c) => Ph({ rows: e, items: t, width: a, look: s }, o, l, i, c)
  };
}
function bi(t, e) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= e ? r = s + 1 : a = s;
  }
  return r;
}
function Ph({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = bi(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, m(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, m(t[d].top + l));
  else return null;
  const p = ba(t[d], e, r, a)[s - t[d].from], g = i ?? p.x + p.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const b = (w) => Math.max(w.x - g, g - w.x - w.w, 0);
  return { at: ba(t[v], e, r, a).reduce(
    (w, E) => b(E) < b(w) ? E : w
  ).index, goal: g };
  function m(w) {
    return Wn(t, w, w)[0];
  }
}
var Ch = /* @__PURE__ */ R('<div class="glass date svelte-1y04kqt" aria-hidden="true">&nbsp;</div>');
function Lh(t, e) {
  dt(e, !0);
  const r = 700;
  let a = /* @__PURE__ */ V(null);
  hn(() => {
    const o = n(a).firstChild;
    let l = "", i = !1, c = 0;
    function u() {
      const v = window.scrollY;
      clearTimeout(c);
      const p = v > 0 ? e.dayAt(v) : void 0;
      if (p === void 0) return;
      const g = p ? p.slice(0, 7) : "none";
      g !== l && (l = g, o.data = zu(p)), i || n(a).classList.toggle("shown", i = !0);
    }
    function d() {
      clearTimeout(c), c = setTimeout(() => n(a).classList.toggle("shown", i = !1), r);
    }
    return window.addEventListener("scroll", u, { passive: !0 }), window.addEventListener("scrollend", d), () => {
      clearTimeout(c), window.removeEventListener("scroll", u), window.removeEventListener("scrollend", d);
    };
  });
  var s = Ch();
  sn(s, (o) => _(a, o), () => n(a)), Dt(s, (o) => qt?.(o)), y(t, s), ft();
}
const Dr = 256, $o = Dr * Dr / 2, jr = 256, Oh = 128, Nh = 64, el = 2, jh = 2, Ih = 5e3, zh = 8, Fh = 16, Dh = 4, qh = 5, tl = 1, vs = 11, Bh = `#version 300 es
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
}`, Hh = `#version 300 es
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
function Kh(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Yh(t, e, r, a, s) {
  const o = s ? r - e * (1 + tl) : e * tl;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function Uh(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, Bh], [t.FRAGMENT_SHADER, Hh]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function Wh(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Uh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), p = [];
  let g = 0, b = !1, k = !1;
  a.useProgram(o);
  const m = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ie of [0, 1, 2])
    a.enableVertexAttribArray(ie), a.vertexAttribDivisor(ie, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let E = 0, M = !1, P = 0, C = 0;
  function A() {
    for (; !k && !b && !M && E < el && E + w.length < el + jh; ) {
      const ie = [];
      for (let z; ie.length < Nh && (z = e.next()) !== null; )
        d.add(z), ie.push(z);
      if (!ie.length) break;
      Z(ie);
    }
    k || E || w.length || (v.size && !b && !C && P < zh && (C = setTimeout(K, Ih * 2 ** Math.min(P++, 4))), e.idle());
  }
  function K() {
    clearTimeout(C), C = 0, M = !1, v.size && (xe = !0);
    for (const ie of v) d.delete(ie);
    v.clear(), A();
  }
  async function Z(ie) {
    E++;
    try {
      const z = await fetch("/g?s=" + ie.join("."));
      if (!z.ok) throw new Error(String(z.status));
      const re = new Uint8Array(await z.arrayBuffer()), ke = ie.filter((ce, he) => re[he] === 1);
      ke.length && (w.push({ hashes: ke, data: re.subarray(ie.length) }), P = 0), ie.forEach((ce, he) => re[he] === 1 || v.add(ce));
    } catch {
      for (const z of ie) v.add(z);
      M = !0;
    }
    E--, !k && (w.length && B(), A());
  }
  const D = [];
  let L = 0;
  function B() {
    !L && !k && (L = requestAnimationFrame(Y));
  }
  function Y() {
    if (L = 0, k) return;
    for (; D.length && a.getSyncParameter(D[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(D.shift());
    const ie = performance.now() + 2;
    let z = !1;
    for (; w.length && !b && D.length < Dh && performance.now() < ie; ) {
      const re = w[0], ke = g % jr;
      if (ke === 0 && !W()) break;
      const ce = Math.min(Fh, re.hashes.length, jr - ke);
      a.bindTexture(i, p[Math.floor(g / jr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ke,
        Dr,
        Dr,
        ce,
        l,
        re.data.subarray(0, ce * $o)
      );
      for (const he of re.hashes.splice(0, ce)) u.set(he, g++);
      re.data = re.data.subarray(ce * $o), re.hashes.length || w.shift(), D.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), z = !0;
    }
    b && (w.length = 0), z && e.arrived(), w.length && B(), A();
  }
  function W() {
    if (p.length >= Oh)
      return b = !0, !1;
    const ie = a.createTexture();
    return a.bindTexture(i, ie), a.texStorage3D(i, 1, l, Dr, Dr, jr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ie), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), p.push(ie), !0);
  }
  let te = 0, ye = 0, fe = 0, oe = 0, Q = !0, xe = !0;
  function ve({ rows: ie, items: z, width: re, look: ke, top: ce, upward: he, vh: Ae, whole: Ye, between: _e }) {
    if (k || re <= 0) return;
    const me = window.devicePixelRatio || 1, U = Math.min(Ae * qh, Math.ceil(Ye), Math.floor(c / me));
    if (r.hidden = U <= 0, r.hidden) return;
    (U !== ye || re !== fe || me !== oe) && (ye = U, fe = re, oe = me, r.width = Math.round(re * me), r.height = Math.round(U * me), r.style.width = re + "px", r.style.height = U + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(m, r.width, r.height), Q = !0);
    const be = Yh(ce, Ae, ye, Ye, he), Re = ce - te < Ae * (he ? 2 : 0.25) && te > 0 || te + ye - ce - Ae < Ae * (he ? 0.25 : 2) && te + ye < Ye;
    if (!Q && (!Re || be === te)) return;
    Q = !1, te = be, r.style.transform = "translateY(" + te + "px)";
    const Fe = /* @__PURE__ */ new Map();
    let Ne = 0;
    xe = !1;
    const Ee = _e(te, te + ye);
    for (let qe = Ee ? Ee[0] : 0; Ee && qe <= Ee[1]; qe++) {
      const $e = ie[qe];
      for (const ct of ba($e, z, re, ke)) {
        const G = z[ct.index], de = u.get(G.s), Be = $e.height - ct.dy;
        let De = -1, rt = [0, 0, 0], vt = 0;
        if (de === void 0) {
          if (v.has(G.s) || (xe = !0), rt = e.colour(G), !rt) continue;
        } else
          De = de % jr, vt = Math.floor(de / jr);
        const [mt, Bt] = Kh(G, ct.w, Be), I = (ke !== "plain" && G.m?.length > 1 ? 5 : 3) * me;
        let H = Fe.get(vt);
        H || Fe.set(vt, H = []), H.push(
          ct.x * me,
          ($e.top + ct.dy - te) * me,
          ct.w * me,
          Be * me,
          mt,
          Bt,
          De,
          I,
          rt[0],
          rt[1],
          rt[2]
        ), Ne++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Ne) return;
    const Pe = new Float32Array(Ne * vs);
    let Xe = 0;
    for (const qe of Fe.values())
      Pe.set(qe, Xe), Xe += qe.length;
    a.bufferData(a.ARRAY_BUFFER, Pe, a.STREAM_DRAW);
    let Me = 0;
    for (const [qe, $e] of Fe) {
      const ct = vs * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, ct, Me), a.vertexAttribPointer(1, 4, a.FLOAT, !1, ct, Me + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, ct, Me + 32), a.bindTexture(i, p[qe] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, $e.length / vs), Me += $e.length * 4;
    }
  }
  function se() {
    k = !0, clearTimeout(C), cancelAnimationFrame(L), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    k || (se(), e.lost());
  }), t.prepend(r), {
    paint: ve,
    /** Whether a photograph's picture is here to draw. */
    has: (ie) => u.has(ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ie) => d.has(ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, M ? K() : A();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Q = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return xe && (Q = !0), xe;
    },
    destroy() {
      se(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const nl = 2500, Gh = 6e4, rl = 2, Xh = 200, al = 0.5, Vh = 2, Jh = 2, Zh = 3e3, Qh = 4, sl = 1, hs = 2, ol = 4, $h = 3e7, ll = 1.2, ps = 110, ep = 40, tp = 2200, np = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Un = /* @__PURE__ */ new WeakMap();
function rp(t) {
  return Un.get(t).photo.getBoundingClientRect();
}
function ap(t) {
  const { cards: e } = Un.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function sp(t, e, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, d = 0, v = r.look ?? "plain", p = 0, g = null, b = null, k = null, m = null, w = !1, E = !1, M = 0, P = 0, C = 0, A = r.onState || (() => {
  }), K = !0, Z = 0, D = !1, L = !1;
  function B(T) {
    M <= 0 || (d = _i(a, d, M, T, (q, S, N) => {
      s.push({ top: p, height: N, from: q, to: S }), p += N + fn;
    }, v), W());
  }
  function Y() {
    if (b === null || w || M <= 0 || d >= b) return 0;
    const T = s.length ? d / s.length : Math.max(1, M / pa), q = s.length ? p / s.length : pa + fn, S = Math.round((b - d) / T * q);
    return Math.max(0, Math.min(S, $h - p));
  }
  function W() {
    t.style.height = p + Y() + "px", e.style.top = Math.max(0, p - 1) + "px";
  }
  function te() {
    return window.scrollY - t.offsetTop;
  }
  function ye(T) {
    for (const $ of [i, l])
      for (let le = $.length - 1; le >= 0; le--)
        if ($[le].classList.contains("stacked") === T) return $.splice(le, 1)[0];
    const q = document.createElement("div");
    q.className = T ? "tile stacked" : "tile", q.tabIndex = -1;
    const S = document.createElement("div");
    S.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => q.classList.add("loaded")), N.addEventListener("error", () => q.classList.add("missing")), S.appendChild(N), q.appendChild(S), Un.set(q, { img: N, photo: S, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function fe(T, q, S = !1) {
    const N = Un.get(q);
    for (const $ of [N.img, ...N.cards.map((le) => le.firstChild)])
      $.complete || $.removeAttribute("src");
    if (N.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", o.delete(T), N.kept = S && !q.contains(document.activeElement), N.kept) {
      i.push(q);
      return;
    }
    q.remove(), l.push(q);
  }
  function oe(T, q) {
    const S = Un.get(T);
    for (; S.cards.length < q; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const $ = document.createElement("img");
      $.decoding = "async", $.draggable = !1, $.fetchPriority = "low", $.addEventListener("load", () => N.classList.add("in")), N.appendChild($), T.insertBefore(N, T.firstChild), N.style.setProperty("--deep", String(S.cards.length + 1)), S.cards.push(N);
    }
    S.tally || (S.tally = document.createElement("span"), S.tally.className = "tally-chip", S.tally.innerHTML = np + "<span>0</span>", S.photo.appendChild(S.tally));
  }
  const Q = (T) => v === "plain" ? [] : Nv(T, eo[v].steps.length);
  function xe(T, q, S, N, $) {
    const le = Un.get(T);
    S.length && oe(T, S.length), le.frames = S, le.w = N, le.h = $;
    for (const je of le.cards)
      je.hidden || (je.hidden = !0, je.className = "print");
    le.tally && (le.tally.lastChild.firstChild.data = String(q.n));
  }
  function ve(T, q) {
    const S = jv(v, T.frames.length, T.w, T.h);
    T.frames.forEach((N, $) => {
      const le = T.cards[$];
      le.dataset.id = String(N.id), le.className = q ? "print" : "print prompt", le.style.setProperty("--rest", se(S[$].rest)), le.style.setProperty("--open", se(S[$].open)), le.hidden = !1, le.firstChild.src = "/t/" + N.s + ".webp";
    });
  }
  const se = ({ y: T, s: q }) => `translateY(${T.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let ie = 0;
  function z(T = te()) {
    if (clearTimeout(ie), ie = 0, v === "plain" || !K) return;
    const q = window.innerHeight, S = T - q / 2, N = Wn(s, S, S + q * 2);
    if (N)
      for (let $ = s[N[0]].from; $ < s[N[1]].to; $++) {
        const le = Un.get(o.get($));
        !le || le.asked || (le.asked = !0, le.frames.length && ve(le, ce === 0 && !le.kept && be.has($)));
      }
  }
  let re = 0, ke = 0, ce = 0;
  function he(T) {
    ce < ll ? z(T) : (clearTimeout(ie), ie = setTimeout(() => {
      ce = 0, z();
    }, ps));
  }
  function Ae(T, q, S, N, $, le) {
    let je = o.get(T);
    const Qe = a[T];
    if (!je) {
      const wt = Q(Qe);
      je = ye(wt.length > 0), je.dataset.index = String(T);
      const jt = Un.get(je).img;
      xe(je, Qe, wt, N, $), jt.fetchPriority = le ? "high" : "low", je.classList.remove("loaded", "missing"), jt.src = "/t/" + Qe.s + ".webp";
      const bn = u?.has(Qe.s) ?? !1;
      je.classList.toggle("backed", bn), bn || c.push(T), r.fill && r.fill(je, Qe), je.isConnected || t.appendChild(je), o.set(T, je);
    }
    je.style.width = N + "px", je.style.height = $ + "px", je.style.transform = "translate(" + q + "px," + S + "px)";
  }
  function Ye(T) {
    return T.tint === void 0 && (T.tint = T.th ? r.average(T.th) : null), T.tint;
  }
  function _e(T, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Un.get(T).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function me() {
    C = 0;
    const T = performance.now() + Qh, q = [];
    for (const N of c) {
      const $ = o.get(N);
      $ && !$.classList.contains("loaded") && q.push(N);
    }
    q.sort((N, $) => Number(be.has($)) - Number(be.has(N)));
    let S = 0;
    for (; S < q.length && performance.now() < T; ) {
      const N = q[S++];
      _e(o.get(N), a[N]);
    }
    c.length = 0;
    for (const N of q.slice(S)) c.push(N);
    c.length && (C = requestAnimationFrame(me));
  }
  let U = 0;
  const be = /* @__PURE__ */ new Set();
  let Re = 0, Fe = 0;
  function Ne(T, q, S) {
    cancelAnimationFrame(Re), Re = 0;
    const N = S || !u ? 1 / 0 : performance.now() + Jh, $ = s[T[0]].from, le = s[T[1]].to, je = [];
    for (const We of o.keys()) (We < $ || We >= le) && je.push(We);
    const Qe = [];
    for (let We = T[0]; We <= T[1]; We++) Qe.push(We);
    const wt = window.innerHeight, jt = (We) => We.top < q + wt && We.top + We.height > q, bn = (We) => jt(We) ? 0 : We.top < q === D ? 1 : 2;
    Qe.sort((We, gt) => bn(s[We]) - bn(s[gt]) || (D ? gt - We : We - gt)), be.clear();
    for (const We of Qe) {
      if (!jt(s[We])) break;
      for (let gt = s[We].from; gt < s[We].to; gt++) be.add(gt);
    }
    let _r = !1, Qr = 0;
    const Jt = !Xe(q, wt);
    for (const We of Qe) {
      const gt = s[We];
      if (!(o.has(gt.from) && o.has(gt.to - 1))) {
        if (!(Jt && jt(gt)) && N < 1 / 0 && (_r = Qr++ >= Vh || performance.now() > N))
          break;
        for (let wn = gt.from; wn < gt.to && je.length; wn++) {
          const cr = je.pop();
          fe(cr, o.get(cr), !0);
        }
        Ee(gt, jt(gt));
      }
    }
    for (const We of i) We.remove();
    for (l.push(...i.splice(0)); je.length && !(_r ||= performance.now() > N); ) {
      const We = je.pop();
      fe(We, o.get(We));
    }
    _r && (Re = requestAnimationFrame(() => Pe())), c.length && !C && (C = requestAnimationFrame(me));
  }
  function Ee(T, q) {
    for (const S of ba(T, a, M, v))
      Ae(S.index, S.x, T.top + S.dy, S.w, T.height - S.dy, q);
  }
  function Pe(T = !1) {
    if (!K) return;
    const q = window.innerHeight, S = window.scrollY, N = S - t.offsetTop, $ = performance.now();
    if (S !== re) {
      D = S > 0 && S < re;
      const jt = Math.max(1, $ - ke);
      ce += (Math.abs(S - re) / jt - ce) * (1 - Math.exp(-jt / ep)), re = Z = S, ke = $;
    } else $ - ke >= ps && (ce = 0);
    u?.paint({
      rows: s,
      items: a,
      width: M,
      look: v,
      top: N,
      upward: D,
      vh: q,
      whole: p,
      between: (jt, bn) => Wn(s, jt, bn)
    });
    const le = Xe(N, q), je = le ? al : D ? hs : sl, Qe = le ? al : D ? sl : hs, wt = Wn(s, N - q * je, N + q * (1 + Qe));
    if (wt) {
      if (S !== U && (U = S, mt = D ? Math.max(0, s[wt[0]].from - Xh) : s[wt[0]].from), clearTimeout(Fe), !T && ce >= ll && le) {
        clearTimeout(ie), Fe = setTimeout(Pe, ps);
        return;
      }
      Ne(wt, N, T), he(N);
    }
  }
  function Xe(T, q) {
    const S = u && Wn(s, T, T + q);
    if (!S) return !1;
    const N = s[S[0]].from, $ = s[S[1]].to;
    let le = 0;
    for (let je = N; je < $; je++) u.has(a[je].s) || le++;
    return le <= ($ - N) * 0.1;
  }
  function Me(T = te()) {
    return M <= 0 || !K ? !1 : p - (T + window.innerHeight) < nl;
  }
  function qe() {
    return r.readAhead && K && M > 0 && !w && a.length < Gh;
  }
  function $e() {
    qe() ? de(!0) : u ? u.load() : ct();
  }
  function ct() {
    for (let T = 0; T < rl; T++) H();
  }
  let G = Promise.resolve();
  function de(T = !1) {
    return E || w || (E = !0, G = De(T)), G;
  }
  function Be(T) {
    typeof T.stacks == "number" ? (b = T.stacks, k = typeof T.total == "number" ? T.total : null, m = T.stacked ?? null) : typeof T.total == "number" && (b = T.total);
  }
  async function De(T) {
    const q = P;
    let S = !1;
    A({ loading: !T, count: a.length, exhausted: w, total: b, tiles: k, stacked: m });
    try {
      do {
        const N = await r.fetchPage(g);
        if (q !== P) return;
        for (const $ of N.photos) a.push($);
        g = N.next, w = g === null, Be(N), B(w), u?.spoil(), Pe(), u?.load(), A({ loading: !T, count: a.length, exhausted: w, total: b, tiles: k, stacked: m });
      } while (!w && Me());
    } catch (N) {
      S = !0, q === P && A({ error: String(N) });
    } finally {
      q === P && (E = !1, A({ loading: !1, count: a.length, exhausted: w, total: b, tiles: k, stacked: m }), S || $e());
    }
  }
  const rt = /* @__PURE__ */ new Set();
  let vt = 0, mt = 0;
  function Bt(T) {
    for (let q = 0; q < a.length; q++) {
      mt >= a.length && (mt = 0);
      const { s: S } = a[mt++];
      if (!T(S)) return S;
    }
    return null;
  }
  const I = () => Bt((T) => rt.has(T) || u?.has(T));
  async function H() {
    if (!r.readAhead || vt >= rl) return;
    vt++;
    let T = 0;
    for (let q; K && !E && T < 3 && (q = I()) !== null; ) {
      rt.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), T = 0;
      } catch {
        T++, rt.delete(q), await new Promise((S) => setTimeout(S, 1e3));
      }
    }
    vt--;
  }
  let ge = 0;
  function He() {
    K && (Z = window.scrollY, !ge && (ge = requestAnimationFrame(() => {
      ge = 0;
      const T = te();
      Pe(), Te && Ve(), Me(T) && de();
    })));
  }
  function et(T) {
    const q = Wn(s, te(), te() + window.innerHeight), S = [];
    if (q)
      for (const le of s.slice(q[0], q[1] + 1))
        for (let je = le.from; je < le.to; je++)
          S.push({ id: a[je].id, at: je, offset: le.top - te() });
    for (const [le, je] of Array.from(o)) fe(le, je);
    s.length = 0, c.length = 0, d = 0, p = 0, u?.spoil();
    let N = S[0];
    if (T) {
      T();
      const le = new Map(a.flatMap((Qe, wt) => (Qe.m ?? [Qe]).map((jt) => [jt.id, wt]))), je = S.filter((Qe) => le.has(Qe.id)).map((Qe) => ({ ...Qe, at: le.get(Qe.id), by: Math.abs(le.get(Qe.id) - Qe.at) }));
      N = je.reduce((Qe, wt) => wt.by < Qe.by ? wt : Qe, je[0]);
    }
    B(w);
    const $ = N && s.find((le) => le.to > N.at);
    $ && window.scrollY > 0 && window.scrollTo(0, $.top + t.offsetTop - N.offset), Pe(!0), Me() && de();
  }
  async function ne() {
    const T = ++P;
    E = !0, A({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const le = Wn(s, te(), te() + window.innerHeight * (1 + hs));
      return le ? s[le[1]].to : 0;
    }, S = [];
    let N = null, $ = !1;
    try {
      do {
        const le = await r.fetchPage(N);
        if (T !== P) return;
        S.push(...le.photos), N = le.next, Be(le);
      } while (N !== null && S.length < q());
      E = !1, g = N, w = N === null, et(() => {
        a.length = 0;
        for (const le of S) a.push(le);
      });
    } catch (le) {
      $ = !0, T === P && A({ error: String(le) });
    } finally {
      T === P && ($ && (E = !1), A({ loading: !1, count: a.length, exhausted: w, total: b, tiles: k, stacked: m }), $ || $e());
    }
  }
  function we() {
    if (!K) return;
    const T = t.clientWidth;
    T === M || T <= 0 || (M = T, et());
  }
  let Ce = !1, Te = null, Ie = 0, Le = null, ze = !1;
  function Se(T, q) {
    const S = t.getBoundingClientRect();
    return { x: T - S.left, y: q - S.top };
  }
  function Ke(T) {
    Le || (Le = document.createElement("div"), Le.className = "marquee", t.appendChild(Le)), Le.hidden = !1, Le.style.width = T.right - T.left + "px", Le.style.height = T.bottom - T.top + "px", Le.style.transform = "translate(" + T.left + "px," + T.top + "px)";
  }
  function Ve() {
    if (!Te) return;
    const { x: T, y: q } = Se(Te.cx, Te.cy);
    if (!Te.live) {
      if (Math.abs(T - Te.ax) < ol && Math.abs(q - Te.ay) < ol) return;
      Te.live = !0, r.sweepStart(Te.index === null ? null : a[Te.index], Te.index);
    }
    const S = {
      left: Math.min(Te.ax, T),
      right: Math.max(Te.ax, T),
      top: Math.min(Te.ay, q),
      bottom: Math.max(Te.ay, q)
    };
    Ke(S), r.sweepMove(ds(s, a, M, S, v).map((N) => a[N]));
  }
  function Ge(T) {
    if (ze = !1, !Ce || T.button !== 0 || T.shiftKey) return;
    const { x: q, y: S } = Se(T.clientX, T.clientY), $ = ds(s, a, M, { left: q, top: S, right: q, bottom: S }, v);
    Te = {
      ax: q,
      ay: S,
      cx: T.clientX,
      cy: T.clientY,
      index: $.length ? $[0] : null,
      live: !1
    }, window.addEventListener("pointermove", tt), window.addEventListener("pointerup", Je), window.addEventListener("pointercancel", Je);
  }
  function tt(T) {
    Te && (Te.cx = T.clientX, Te.cy = T.clientY, !Ie && (Ie = requestAnimationFrame(() => {
      Ie = 0, Ve();
    })));
  }
  function Je(T) {
    if (!Te) return;
    window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Je), window.removeEventListener("pointercancel", Je), cancelAnimationFrame(Ie), Ie = 0, Te.cx = T.clientX, Te.cy = T.clientY, Ve();
    const q = Te.live;
    Te = null, Le && (Le.hidden = !0), q && (ze = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Ge);
  function nt(T) {
    const q = T.target.closest(".tile");
    if (q || !u) return q;
    const { x: S, y: N } = Se(T.clientX, T.clientY), [$] = ds(s, a, M, { left: S, top: N, right: S, bottom: N }, v);
    return $ === void 0 ? null : (Pe(!0), o.get($) ?? null);
  }
  function Ze(T) {
    if (ze) {
      ze = !1;
      return;
    }
    const q = nt(T);
    if (!q || !t.contains(q)) return;
    const S = Number(q.dataset.index), N = a[S];
    N && r.activate && r.activate(N, T, q, S);
  }
  t.addEventListener("click", Ze);
  function Tt(T) {
    const q = Un.get(T.target.closest(".tile"));
    for (const S of q?.cards ?? []) S.classList.remove("prompt");
  }
  t.addEventListener("pointerover", Tt);
  function Rt(T) {
    const q = r.menu && nt(T);
    if (!q) return;
    const S = Number(q.dataset.index);
    a[S] && r.menu(a[S], T, q, S);
  }
  t.addEventListener("contextmenu", Rt), window.addEventListener("scroll", He, { passive: !0 });
  let Ot = 0;
  const bt = new ResizeObserver(() => {
    clearTimeout(Ot), Ot = setTimeout(we, 100);
  });
  bt.observe(t);
  const Ht = new IntersectionObserver(
    (T) => {
      K && T.some((q) => q.isIntersecting) && de();
    },
    { rootMargin: "0px 0px " + nl + "px 0px" }
  );
  Ht.observe(e);
  let Nt = 3, kt = 0;
  function Gt() {
    !r.readAhead || Nt-- <= 0 || (u = Wh(t, {
      next: () => K ? Bt(u.asked) : null,
      colour: Ye,
      arrived: () => {
        u.freshen() && Pe();
      },
      idle: ct,
      lost: () => {
        u = null, et(), $e(), kt = setTimeout(() => {
          Gt(), $e();
        }, Zh);
      }
    }));
  }
  return M = t.clientWidth, de(), Gt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      P++, E = !1;
      for (const [T, q] of Array.from(o)) fe(T, q);
      a.length = 0, s.length = 0, c.length = 0, d = 0, p = 0, g = null, b = null, k = null, m = null, w = !1, t.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Pe(), de();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(T) {
      const q = typeof T == "number" ? T : null;
      q !== b && (b = q, W(), A({ total: b }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [T, q] of o) r.fill(q, a[T]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(T) {
      T !== v && (v = T, M = t.clientWidth, et());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(T) {
      T !== K && (K = T, clearTimeout(ie), T && (window.scrollTo(0, Z), we(), Pe(!0), L ? this.refresh() : Me() ? de() : $e()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return L = !K, L ? Promise.resolve() : (G = ne(), G);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(T) {
      return { item: a[T], tile: o.get(T) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(T) {
      const q = (N) => N.id === T || N.m?.some(($) => $.id === T);
      let S = 0;
      for (; ; ) {
        for (; S < a.length; S++) if (q(a[S])) return S;
        if (w) return -1;
        const N = a.length;
        if (await de(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(T) {
      const q = o.get(T);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), tp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(T) {
      for (; T >= d && !w; ) {
        const $ = d;
        if (await de(), d === $) break;
      }
      const q = s.find(($) => $.to > T);
      if (!q) return null;
      const S = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + q.top - S)), Pe(!0);
      const N = o.get(T);
      return N ? { item: a[T], tile: N } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(T) {
      o.get(T)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(T) {
      Ce = T;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(T, q) {
      return a.slice(Math.min(T, q), Math.max(T, q) + 1);
    },
    destroy() {
      P++, K = !1, t.removeEventListener("click", Ze), t.removeEventListener("pointerover", Tt), t.removeEventListener("contextmenu", Rt), clearTimeout(ie), t.removeEventListener("pointerdown", Ge), window.removeEventListener("pointermove", tt), window.removeEventListener("pointerup", Je), window.removeEventListener("pointercancel", Je), window.removeEventListener("scroll", He), bt.disconnect(), Ht.disconnect(), clearTimeout(Ot), clearTimeout(Fe), clearTimeout(kt), cancelAnimationFrame(Re), cancelAnimationFrame(C), u?.destroy(), cancelAnimationFrame(Ie), Le?.remove();
    }
  };
}
var op = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function il(t, e) {
  dt(e, !0);
  let r = ae(e, "key", 3, ""), a = ae(e, "total", 3, null), s = ae(e, "triage", 3, !1), o = ae(e, "look", 3, "plain"), l = ae(e, "active", 3, !0), i = ae(e, "dated", 3, !1), c = ae(e, "excludedDirs", 19, () => []), u = ae(e, "selecting", 3, !1), d = ae(e, "selectedKeys", 19, () => []), v = ae(e, "onActivate", 3, () => {
  }), p = ae(e, "onMenu", 3, null), g = ae(e, "onOverride", 3, async () => null), b = ae(e, "onExcludeFolder", 3, () => {
  }), k = ae(e, "onState", 3, () => {
  }), m = ae(e, "onSweepStart", 3, () => {
  }), w = ae(e, "onSweepMove", 3, () => {
  }), E = ae(e, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ V(null), P = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), A = null, K = "";
  const Z = /* @__PURE__ */ F(() => new Set(d())), D = { null: "exclude", exclude: "include", include: "clear" };
  function L(G) {
    const de = G.toLowerCase().startsWith(Vr.toLowerCase()) ? G.slice(Vr.length + 1) : G;
    return de.length > 64 ? "…" + de.slice(-64) : de;
  }
  function B(G) {
    const de = document.createElement("div");
    de.className = "tile-path", G.appendChild(de);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", G.appendChild(Be);
    const De = document.createElement("button");
    De.className = "dirchip", De.type = "button", De.textContent = "Exclude folder", G.appendChild(De);
  }
  function Y(G, de) {
    const Be = G.querySelector(".tile-path");
    Be && (Be.textContent = de.p ? L(de.p) : "");
    const De = G.querySelector(".dirchip");
    if (De) {
      const vt = vi(de.p ?? ""), mt = vt !== "" && Qs(c(), vt);
      De.hidden = vt === "", De.disabled = mt, De.dataset.state = mt ? "exclude" : "none", De.title = mt ? `Already excluded: ${vt}` : `Exclude everything in ${vt}, subfolders too`;
    }
    const rt = G.querySelector(".chip");
    rt && (rt.dataset.state = de.o || "none", rt.textContent = de.o === "exclude" ? "Excluded" : de.o === "include" ? "Kept" : "Exclude this file", rt.title = de.o === "exclude" ? "You excluded this file. Click to keep it" : de.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const W = Rh();
  let te = !0, ye = !1;
  function fe() {
    return te && n(M).clientWidth > 0 && (W.update(A.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), ye), te = !1), W;
  }
  const oe = (G) => l() ? fe().itemAt(G)?.d : void 0;
  let Q = null;
  function xe(G) {
    const de = G.target.closest(".tile");
    if (!de || G.ctrlKey || G.altKey || G.metaKey) return;
    const Be = Number(de.dataset.index);
    if (G.key === "Tab" && G.shiftKey) {
      n(C).tabIndex = -1, setTimeout(() => n(C).tabIndex = 0);
      return;
    }
    if (G.key === "Enter" || G.key === " " && u()) {
      G.preventDefault(), G.repeat || v()(A.at(Be).item, de, Be, G.shiftKey);
      return;
    }
    const De = fe().step(Be, G.key, window.innerHeight - n(M).offsetTop, Q);
    De && (G.preventDefault(), Q = De.goal, De.at !== Be && ve(De.at));
  }
  async function ve(G) {
    se(G), A.at(G).tile || await A.walkTo(G), A.focus(G);
  }
  function se(G) {
    const { top: de, height: Be } = W.rowOf(G), De = u() ? 78 : 14, rt = de + Be + n(M).offsetTop + De - window.innerHeight;
    window.scrollY > de ? window.scrollTo(0, de) : window.scrollY < rt && window.scrollTo(0, rt);
  }
  function ie() {
    const G = fe().firstBelow(window.scrollY);
    G >= 0 && ve(G);
  }
  function z(G) {
    const de = G.target.closest(".tile"), Be = de && A.at(Number(de.dataset.index)).item;
    if (!Be) return;
    const De = Be.d ? Rr(Be.d) : "No date";
    de.setAttribute("role", "button"), de.setAttribute("aria-label", Be.n > 1 ? `${De}, stack of ${Be.n}` : De);
  }
  function re() {
    n(C).tabIndex = 0, n(C).addEventListener("focus", ie), n(M).addEventListener("keydown", xe), n(M).addEventListener("pointerdown", () => Q = null), n(M).addEventListener("focusin", z);
  }
  function ke(G) {
    const de = document.createElement("span");
    de.className = "tick", G.appendChild(de);
  }
  function ce(G, de) {
    G.dataset.selected = n(Z).has(to(de)) ? "on" : "off";
  }
  hn(() => (A = sp(n(M), n(P), {
    fetchPage: (G) => e.fetchPage(G),
    thumbHash: li,
    average: Sd,
    readAhead: !s(),
    extend: s() ? B : ke,
    fill: s() ? Y : ce,
    look: nn(() => o()),
    menu: p() ? (G, de, Be, De) => {
      de.preventDefault(), p()(G, Be, De, de.clientX, de.clientY);
    } : null,
    onState: (G) => {
      te = !0, ye = G.exhausted ?? ye, i() && requestIdleCallback(() => n(M) && fe()), k()(G);
    },
    sweepStart: (G, de) => m()(G, de),
    sweepMove: (G) => w()(G),
    sweepEnd: () => E()(),
    activate: async (G, de, Be, De) => {
      if (de.target.closest(".dirchip")) {
        b()(G);
        return;
      }
      if (!de.target.closest(".chip")) {
        v()(G, Be, De, de.shiftKey);
        return;
      }
      const rt = D[G.o ?? "null"];
      G.o = await g()(G, rt), Y(Be, G);
    }
  }), K = r(), A.setSweeping(u()), A.setActive(l()), s() || re(), () => A?.destroy())), yt(() => {
    A?.setSweeping(u());
  }), yt(() => {
    const G = r(), de = a(), Be = l(), De = o();
    A && (A.setActive(Be), Be && (A.setLook(De), te = !0, G !== K && (K = G, A.reset()), de !== null && A.setTotal(de)));
  });
  function he(G) {
    return A?.walkTo(G);
  }
  function Ae() {
    return A?.refresh();
  }
  function Ye(G) {
    return A?.at(G);
  }
  function _e(G) {
    A?.focus(G);
  }
  async function me(G) {
    return await A?.indexOf(G) ?? -1;
  }
  function U(G) {
    A?.flash(G);
  }
  function be(G, de) {
    return A?.itemsBetween(G, de) ?? [];
  }
  let Re = "";
  yt(() => {
    const G = c().join(`
`);
    !A || G === Re || (Re = G, A.refill());
  });
  let Fe = null;
  yt(() => {
    const G = d();
    !A || G === Fe || (Fe = G, A.refill());
  });
  var Ne = {
    walkTo: he,
    refresh: Ae,
    tileAt: Ye,
    focusTile: _e,
    indexOf: me,
    flash: U,
    itemsBetween: be
  }, Ee = op();
  At("resize", Vt, () => te = !0);
  var Pe = Ue(Ee);
  {
    var Xe = (G) => {
      Lh(G, { dayAt: oe });
    };
    X(Pe, (G) => {
      i() && G(Xe);
    });
  }
  var Me = h(Pe, 2);
  sn(Me, (G) => _(C, G), () => n(C));
  var qe = h(Me, 2);
  let $e;
  var ct = f(qe);
  return sn(ct, (G) => _(P, G), () => n(P)), sn(qe, (G) => _(M, G), () => n(M)), j(() => {
    ue(Me, "hidden", !l()), $e = Oe(qe, 1, "canvas", null, $e, { selecting: u(), framed: o() === "framed" }), ue(qe, "hidden", !l());
  }), y(t, Ee), ft(Ne);
}
var lp = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), ip = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), cp = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), up = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), dp = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), fp = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), vp = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), hp = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), pp = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function gp(t, e) {
  dt(e, !0);
  let r = ae(e, "rows", 19, () => []), a = ae(e, "rules", 19, () => []), s = ae(e, "root", 3, null), o = ae(e, "picked", 3, null), l = ae(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => e.screen.rule !== !1);
  function c(b) {
    const k = e.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return k ? Wa(k) : e.screen.label ? e.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((b) => [
    b.key,
    e.screen.rule === !1 ? null : hi(a(), e.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = In(), p = Ue(v);
  {
    var g = (b) => {
      var k = pp(), m = f(k), w = f(m), E = f(w);
      {
        var M = (D) => {
          var L = lp();
          y(D, L);
        };
        X(E, (D) => {
          n(i) && D(M);
        });
      }
      var P = h(E), C = f(P), A = h(P, 3);
      {
        var K = (D) => {
          var L = ip(), B = f(L);
          j(() => O(B, e.screen.heading[1])), y(D, L);
        };
        X(A, (D) => {
          e.screen.heading[1] && D(K);
        });
      }
      var Z = h(m);
      ut(Z, 21, r, Gn, (D, L, B) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(L).key));
        var W = hp();
        let te;
        var ye = f(W);
        {
          var fe = (_e) => {
            const me = /* @__PURE__ */ F(() => l().has(n(L).key));
            var U = up(), be = f(U);
            let Re;
            var Fe = f(be);
            {
              var Ne = (Ee) => {
                var Pe = cp();
                y(Ee, Pe);
              };
              X(Fe, (Ee) => {
                n(me) && Ee(Ne);
              });
            }
            j(
              (Ee) => {
                Re = Oe(be, 1, "check svelte-1v3p82v", null, Re, { on: n(me) }), ue(be, "aria-checked", n(me)), ue(be, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(n(L))]
            ), J("click", be, (Ee) => {
              Ee.stopPropagation(), e.oncheck(n(L), B, Ee.shiftKey);
            }), y(_e, U);
          };
          X(ye, (_e) => {
            n(i) && _e(fe);
          });
        }
        var oe = h(ye), Q = f(oe), xe = f(Q);
        {
          var ve = (_e) => {
            var me = dp(), U = f(me);
            j(() => {
              ue(me, "aria-label", d[n(Y)]), ue(U, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(_e, me);
          };
          X(xe, (_e) => {
            n(Y) && _e(ve);
          });
        }
        var se = h(Q, 2);
        {
          var ie = (_e) => {
            var me = fp(), U = f(me);
            j(
              (be) => {
                ue(me, "aria-pressed", o() === n(L).key), O(U, be);
              },
              [() => c(n(L))]
            ), y(_e, me);
          }, z = (_e) => {
            var me = Yt();
            j((U) => O(me, U), [() => c(n(L))]), y(_e, me);
          };
          X(se, (_e) => {
            e.screen.sheet !== !1 ? _e(ie) : _e(z, -1);
          });
        }
        var re = h(oe), ke = f(re), ce = h(re), he = f(ce), Ae = h(ce);
        {
          var Ye = (_e) => {
            var me = vp(), U = f(me);
            j(() => O(U, n(L).detail ?? "")), y(_e, me);
          };
          X(Ae, (_e) => {
            e.screen.heading[1] && _e(Ye);
          });
        }
        j(
          (_e, me) => {
            te = Oe(W, 1, "svelte-1v3p82v", null, te, {
              picked: o() === n(L).key,
              clickable: e.screen.sheet !== !1
            }), Oe(Q, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(Q, "title", d[n(Y)] ?? ""), O(ke, _e), O(he, me);
          },
          [() => st(n(L).paths), () => _n(n(L).bytes)]
        ), J("click", W, () => e.onpick(n(L))), y(D, W);
      }), j(() => O(C, e.screen.heading[0] ?? "")), y(b, k);
    };
    X(p, (b) => {
      r().length && b(g);
    });
  }
  y(t, v), ft();
}
xt(["click"]);
var _p = /* @__PURE__ */ mn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), mp = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), bp = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), wp = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function cl(t, e) {
  dt(e, !0);
  let r = ae(e, "error", 3, !1), a = ae(e, "action", 3, null), s = ae(e, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  hn(() => (c(), i));
  var u = wp();
  let d;
  var v = f(u);
  {
    var p = (M) => {
      var P = _p();
      y(M, P);
    };
    X(v, (M) => {
      r() && M(p);
    });
  }
  var g = h(v, 2), b = f(g), k = h(g, 2);
  {
    var m = (M) => {
      var P = mp(), C = f(P);
      j(() => O(C, a().label)), J("click", P, () => {
        a().run(), s()();
      }), y(M, P);
    };
    X(k, (M) => {
      a() && M(m);
    });
  }
  var w = h(k, 2);
  {
    var E = (M) => {
      var P = bp();
      J("click", P, () => s()()), y(M, P);
    };
    X(w, (M) => {
      r() && M(E);
    });
  }
  Dt(u, (M) => qt?.(M)), j(() => {
    d = Oe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), O(b, e.text);
  }), At("pointerenter", u, i), At("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Xr(1, u, () => jo, () => ({ duration: 180 })), Xr(2, u, () => jo, () => ({ duration: 120 })), y(t, u), ft();
}
xt(["focusin", "focusout", "click"]);
var yp = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), xp = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), kp = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), Sp = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), Ep = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), Tp = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Mp = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ap = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), Rp = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Pp = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Cp = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Lp(t, e) {
  dt(e, !0);
  let r = ae(e, "version", 3, 0), a = ae(e, "excludedDirs", 19, () => []), s = ae(e, "picked", 3, null), o = ae(e, "busy", 3, !1), l = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Set()));
  async function d(w) {
    _(c, new Set(n(c)).add(w), !0);
    const E = await e.onload(w), M = new Map(n(l)), P = new Set(n(u));
    E ? (M.set(w, E), P.delete(w)) : P.add(w), _(l, M, !0), _(u, P, !0), _(c, new Set([...n(c)].filter((C) => C !== w)), !0);
  }
  function v(w) {
    if (n(i).has(w)) {
      _(i, new Set([...n(i)].filter((E) => E !== w)), !0);
      return;
    }
    _(i, new Set(n(i)).add(w), !0), n(l).has(w) || d(w);
  }
  let p = -1;
  yt(() => {
    const w = r();
    if (w !== p) {
      p = w, n(i).has(e.root) || _(i, new Set(n(i)).add(e.root), !0);
      for (const E of n(i)) d(E);
    }
  });
  const g = /* @__PURE__ */ F(() => {
    const w = [], E = (A, K, Z, D, L, B) => {
      const Y = n(l).get(A), W = n(i).has(A);
      if (w.push({
        key: A,
        name: K,
        depth: Z,
        paths: D,
        bytes: L,
        deeper: B,
        expanded: W,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: n(c).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Qs(a(), A)
      }), !(!W || !Y))
        for (const te of Y.children)
          E(te.path, te.name, Z + 1, te.paths, te.bytes, te.deeper);
    }, M = n(l).get(e.root), P = M ? M.children.reduce((A, K) => A + K.paths, 0) + M.here.paths : 0, C = M ? M.children.reduce((A, K) => A + K.bytes, 0) + M.here.bytes : 0;
    return E(e.root, e.root, 0, P, C, !0), w;
  }), b = 8;
  var k = Cp(), m = h(f(k), 2);
  ut(m, 17, () => n(g), (w) => w.key, (w, E) => {
    var M = Pp(), P = Ue(M);
    let C;
    var A = f(P);
    let K;
    var Z = h(A, 2);
    {
      var D = (ce) => {
        var he = xp(), Ae = f(he);
        {
          var Ye = (me) => {
            var U = Yt("…");
            y(me, U);
          }, _e = (me) => {
            var U = yp(), be = f(U);
            j(() => ue(be, "d", n(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(me, U);
          };
          X(Ae, (me) => {
            n(E).loading ? me(Ye) : me(_e, -1);
          });
        }
        j(() => {
          ue(he, "aria-expanded", n(E).expanded), ue(he, "aria-label", `${n(E).expanded ? "Close" : "Open"} ${n(E).name ?? ""}`), ue(he, "title", n(E).expanded ? "Close" : "Open");
        }), J("click", he, () => v(n(E).key)), y(ce, he);
      }, L = (ce) => {
        var he = kp();
        y(ce, he);
      };
      X(Z, (ce) => {
        n(E).deeper ? ce(D) : ce(L, -1);
      });
    }
    var B = h(Z, 2);
    {
      var Y = (ce) => {
        var he = Sp(), Ae = f(he);
        j(() => O(Ae, n(E).key)), y(ce, he);
      }, W = (ce) => {
        var he = Ep(), Ae = f(he);
        j(() => {
          ue(he, "title", `Show the kept files in ${n(E).key ?? ""}`), O(Ae, n(E).name);
        }), J("click", he, () => e.onpick(n(E))), y(ce, he);
      };
      X(B, (ce) => {
        n(E).depth === 0 ? ce(Y) : ce(W, -1);
      });
    }
    var te = h(B, 2), ye = f(te), fe = h(te, 2), oe = f(fe), Q = h(fe, 2), xe = f(Q);
    {
      var ve = (ce) => {
        var he = Tp();
        j(() => {
          he.disabled = o() || n(E).excluded, ue(he, "aria-label", `Exclude ${n(E).name ?? ""}`), ue(he, "title", n(E).excluded ? "Already excluded" : `Exclude everything in ${n(E).key}, subfolders included. Saved at once.`);
        }), J("click", he, () => e.onexclude(n(E))), y(ce, he);
      };
      X(xe, (ce) => {
        n(E).depth > 0 && ce(ve);
      });
    }
    var se = h(P, 2);
    {
      var ie = (ce) => {
        var he = Mp();
        let Ae;
        j((Ye) => Ae = Et(he, "", Ae, Ye), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), y(ce, he);
      }, z = (ce) => {
        var he = Ap();
        let Ae;
        var Ye = f(he);
        j(
          (_e, me, U) => {
            Ae = Et(he, "", Ae, _e), O(Ye, `${me ?? ""} files directly inside · ${U ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
            }),
            () => st(n(E).here.paths),
            () => _n(n(E).here.bytes)
          ]
        ), y(ce, he);
      };
      X(se, (ce) => {
        n(E).expanded && n(E).failed ? ce(ie) : n(E).expanded && n(E).here && n(E).here.paths > 0 && ce(z, 1);
      });
    }
    var re = h(se, 2);
    {
      var ke = (ce) => {
        var he = Rp();
        let Ae;
        j((Ye) => Ae = Et(he, "", Ae, Ye), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), y(ce, he);
      };
      X(re, (ce) => {
        n(E).truncated && ce(ke);
      });
    }
    j(
      (ce, he, Ae) => {
        C = Oe(P, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(E).key,
          gone: n(E).excluded
        }), K = Et(A, "", K, ce), O(ye, he), O(oe, Ae);
      },
      [
        () => ({ width: `${Math.min(n(E).depth, b) * 11}px` }),
        () => st(n(E).paths),
        () => _n(n(E).bytes)
      ]
    ), y(w, M);
  }), y(t, k), ft();
}
xt(["click"]);
var Op = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), Np = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), jp = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ip = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), zp = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Fp = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Dp = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), qp = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Bp(t, e) {
  dt(e, !0);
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
        ["headerSide", "Sides", 0, (Y) => Math.floor(Y / 2), 1],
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
  let i = /* @__PURE__ */ V(pt(Hu())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(pt(ui())), v = /* @__PURE__ */ V(pt(window.innerWidth));
  const p = (Y) => n(d) === "light" ? Y.light : Y.dark, g = (Y) => Y in yr ? yr : ar, b = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, k = /* @__PURE__ */ F(() => JSON.stringify(n(i), null, 2));
  hn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        _(i, ss(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    Js();
  });
  function m(Y) {
    _(i, ss({ ...n(i), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function w(Y) {
    _(i, ss(Y), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function E(Y) {
    m({ [Y]: g(Y)[Y] });
  }
  function M() {
    _(d, di(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(k)), _(u, !0);
  }
  var C = qp();
  let A;
  var K = f(C), Z = h(f(K), 4), D = f(Z), L = h(K, 2);
  {
    var B = (Y) => {
      var W = Dp();
      {
        const Re = (Ne, Ee = rn, Pe = rn, Xe = rn) => {
          var Me = Op();
          let qe;
          j(() => {
            qe = Oe(Me, 1, "undo svelte-1hh0fwb", null, qe, { idle: !Pe() }), ue(Me, "aria-label", `Reset ${Ee() ?? ""}`);
          }), J("click", Me, function(...$e) {
            Xe()?.apply(this, $e);
          }), y(Ne, Me);
        };
        var te = h(f(W), 2);
        ut(te, 17, () => a, Gn, (Ne, Ee) => {
          var Pe = jp(), Xe = f(Pe), Me = f(Xe), qe = h(Xe, 2), $e = f(qe), ct = h(qe, 2);
          ut(ct, 17, () => n(Ee).rows, Gn, (G, de) => {
            var Be = /* @__PURE__ */ F(() => Sr(n(de), 5));
            let De = () => n(Be)[0], rt = () => n(Be)[1], vt = () => n(Be)[2], mt = () => n(Be)[3], Bt = () => n(Be)[4];
            const I = /* @__PURE__ */ F(() => n(i)[De()] !== g(De())[De()]), H = /* @__PURE__ */ F(() => typeof mt() == "function" ? mt()(n(v)) : mt());
            var ge = Np();
            let He;
            var et = f(ge), ne = f(et), we = h(et, 2), Ce = h(we, 2), Te = h(Ce, 2);
            Re(Te, rt, () => n(I), () => () => E(De())), j(() => {
              He = Oe(ge, 1, "row svelte-1hh0fwb", null, He, { moved: n(I) }), O(ne, rt()), ue(we, "min", vt()), ue(we, "max", n(H)), ue(we, "step", Bt()), ue(we, "aria-label", rt()), Ir(we, n(i)[De()]), ue(Ce, "min", vt()), ue(Ce, "max", n(H)), ue(Ce, "step", Bt()), ue(Ce, "aria-label", `${rt() ?? ""} value`), Ir(Ce, n(i)[De()]);
            }), J("input", we, (Ie) => m({ [De()]: Number(Ie.currentTarget.value) })), J("input", Ce, (Ie) => m({ [De()]: Number(Ie.currentTarget.value) })), y(G, ge);
          }), j(() => {
            O(Me, n(Ee).title), O($e, n(Ee).note);
          }), y(Ne, Pe);
        });
        var ye = h(te, 2), fe = f(ye), oe = h(ye, 2), Q = f(oe), xe = h(oe, 2);
        ut(xe, 17, () => Bu, Gn, (Ne, Ee) => {
          const Pe = /* @__PURE__ */ F(() => p(n(Ee))), Xe = /* @__PURE__ */ F(() => n(i)[n(Pe)]), Me = /* @__PURE__ */ F(() => n(Ee).base[n(Pe)]);
          var qe = zp(), $e = f(qe), ct = f($e), G = h(ct), de = f(G), Be = h($e, 2), De = f(Be), rt = h(Be, 2);
          ut(rt, 17, () => o, Gn, (I, H) => {
            var ge = /* @__PURE__ */ F(() => Sr(n(H), 3));
            let He = () => n(ge)[0], et = () => n(ge)[1], ne = () => n(ge)[2];
            const we = /* @__PURE__ */ F(() => n(Xe)[He()] !== n(Me)[He()]);
            var Ce = Ip();
            let Te;
            var Ie = f(Ce), Le = f(Ie), ze = h(Ie, 2), Se = h(ze, 2), Ke = h(Se, 2);
            Re(Ke, et, () => n(we), () => () => m({
              [n(Pe)]: { ...n(Xe), [He()]: n(Me)[He()] }
            })), j(() => {
              Te = Oe(Ce, 1, "row svelte-1hh0fwb", null, Te, { moved: n(we) }), O(Le, et()), ue(ze, "max", ne()), ue(ze, "step", ne() === 1 ? 0.01 : 1), ue(ze, "aria-label", `${n(d) ?? ""} ${s[n(Ee).dark].title ?? ""} ${et() ?? ""}`), Ir(ze, n(Xe)[He()]), ue(Se, "max", ne()), ue(Se, "step", ne() === 1 ? 0.01 : 1), ue(Se, "aria-label", `${n(d) ?? ""} ${s[n(Ee).dark].title ?? ""} ${et() ?? ""} value`), Ir(Se, n(Xe)[He()]);
            }), J("input", ze, (Ve) => m({
              [n(Pe)]: {
                ...n(Xe),
                [He()]: Number(Ve.currentTarget.value)
              }
            })), J("input", Se, (Ve) => m({
              [n(Pe)]: {
                ...n(Xe),
                [He()]: Number(Ve.currentTarget.value)
              }
            })), y(I, Ce);
          });
          var vt = h(rt, 2);
          let mt;
          var Bt = f(vt);
          j(
            (I, H) => {
              O(ct, `${s[n(Ee).dark].title ?? ""} `), O(de, n(d)), O(De, s[n(Ee).dark].note), mt = Et(vt, "", mt, I), O(Bt, H);
            },
            [
              () => ({ background: b(n(Xe)) }),
              () => b(n(Xe))
            ]
          ), y(Ne, qe);
        });
        var ve = h(xe, 2), se = h(f(ve), 4);
        let Fe;
        var ie = f(se), z = f(ie), re = h(ie, 2);
        Re(re, () => "Blur at the edge", () => n(i).blurEdge !== yr.blurEdge, () => () => E("blurEdge"));
        var ke = h(ve, 2), ce = h(f(ke), 4);
        ut(ce, 21, () => l, Gn, (Ne, Ee) => {
          var Pe = /* @__PURE__ */ F(() => Sr(n(Ee), 2));
          let Xe = () => n(Pe)[0], Me = () => n(Pe)[1];
          var qe = Fp(), $e = f(qe), ct = f($e), G = h($e);
          j(() => {
            O(ct, Xe()), O(G, ` — ${Me() ?? ""}`);
          }), y(Ne, qe);
        });
        var he = h(ke, 2), Ae = h(f(he), 4), Ye = f(Ae), _e = h(Ye, 2), me = h(_e, 2), U = f(me), be = h(Ae, 2);
        j(() => {
          O(fe, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O(Q, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Fe = Oe(se, 1, "row toggle svelte-1hh0fwb", null, Fe, { moved: n(i).blurEdge !== yr.blurEdge }), Au(z, n(i).blurEdge), O(U, n(u) ? "Copied" : "Copy"), Ir(be, n(k));
        }), J("click", oe, M), J("change", z, (Ne) => m({ blurEdge: Ne.currentTarget.checked })), J("click", Ye, () => w(ar)), J("click", _e, () => w(yr)), J("click", me, P);
      }
      y(Y, W);
    };
    X(L, (Y) => {
      n(c) && Y(B);
    });
  }
  j(() => {
    A = Oe(C, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(c) }), ue(Z, "title", n(c) ? "Fold away" : "Open"), O(D, n(c) ? "–" : "+");
  }), $l("innerWidth", (Y) => _(v, Y, !0)), J("click", Z, () => _(c, !n(c))), y(t, C), ft();
}
xt(["click", "input", "change"]);
function gs(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Hp = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), Kp = /* @__PURE__ */ R("<h2> </h2>"), Yp = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Up = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Wp = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Gp = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Xp = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Vp = /* @__PURE__ */ R("<!> <!> <!>", 1), Jp = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Zp = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Qp = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), $p = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), eg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), tg = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), ng = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), rg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), ag = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), sg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), og = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), lg = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function ig(t, e) {
  dt(e, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ V("grid"), s = /* @__PURE__ */ V(0), o = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ V(pt([])), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(null), u = /* @__PURE__ */ V(pt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), b = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(!1), w = /* @__PURE__ */ V(!1), E = /* @__PURE__ */ V(!1), M = /* @__PURE__ */ V(pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), A = /* @__PURE__ */ V(0), K = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(pt({})), D = /* @__PURE__ */ V("newest"), L = /* @__PURE__ */ V(pt(Wf())), B = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), W = /* @__PURE__ */ V(null), te = /* @__PURE__ */ V(null), ye = /* @__PURE__ */ V(pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const fe = /* @__PURE__ */ F(() => n(W) ? n(te) : n(Y)), oe = /* @__PURE__ */ F(() => n(W) ? n(ye) : n(M));
  let Q = /* @__PURE__ */ V(null), xe = /* @__PURE__ */ V(!1), ve = /* @__PURE__ */ V(pt([])), se = /* @__PURE__ */ V(null), ie = null;
  const z = /* @__PURE__ */ F(() => qo[n(s)]), re = /* @__PURE__ */ F(() => n(z).table !== !1), ke = /* @__PURE__ */ F(() => n(re) || n(z).tree === !0), ce = /* @__PURE__ */ F(() => n(z).sheet !== !1 && (n(c) !== null || !n(ke))), he = /* @__PURE__ */ F(() => ({
    sort: n(D),
    ...Yo(n(L)),
    ...Object.fromEntries(Object.entries(n(Z)).filter(([, x]) => x.length > 0))
  })), Ae = /* @__PURE__ */ F(() => n(Z).kind?.length ? { kind: n(Z).kind } : {}), Ye = /* @__PURE__ */ F(() => ({
    sort: "oldest",
    day: n(W)?.day,
    ...Yo(n(L)),
    ...n(Ae)
  })), _e = /* @__PURE__ */ F(() => n(L).on ? n(L).look : "plain"), me = /* @__PURE__ */ F(() => n(ve).map((x) => x.key)), U = /* @__PURE__ */ F(() => Th(n(ve))), be = /* @__PURE__ */ F(() => mi(n(L)));
  yt(() => {
    n(be), nn(() => {
      _(ve, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && _(C, null);
    });
  }), yt(() => {
    n(he), nn(() => {
      _(se, null);
    });
  });
  const Re = /* @__PURE__ */ F(() => n(a) === "grid" ? `grid:${JSON.stringify(n(he))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Fe = /* @__PURE__ */ F(() => n(z).rule === !1 || n(u).size === 0 ? [] : n(l).filter((x) => n(u).has(x.key)).map((x) => n(z).toRule(x, n(o))).filter((x) => x && hi(n(v)?.rules ?? [], x) !== "exclude")), Ne = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ee = Nu();
  function Pe(x, ee = null) {
    const { text: pe, again: lt } = kv(x), ht = new Set(n(P)?.retries);
    ee && lt && ht.add(ee), _(P, { text: pe, retries: ht }, !0);
  }
  function Xe() {
    const { retries: x } = n(P);
    _(P, null);
    for (const ee of x) ee();
  }
  async function Me(x, ee = null) {
    try {
      return n(P)?.retries.size || _(P, null), await x();
    } catch (pe) {
      return Pe(pe, ee), null;
    }
  }
  function qe(x, { undo: ee = null } = {}) {
    _(C, { text: x, undo: ee }, !0);
  }
  const $e = () => n(fe)?.refresh();
  async function ct(x) {
    const ee = await x;
    return n(P)?.retries.has($e) && _(P, null), ee;
  }
  function G({ error: x, ...ee }) {
    return x && Pe(x, $e), ee;
  }
  const de = ju(
    () => {
      _(m, !0), Me(async () => {
        const x = n(c), ee = x?.at === "end" || x?.at === void 0 ? void 0 : 0, { stale: pe, value: lt } = await Ee(() => Mt.counts(x, ee));
        pe || (_(v, lt, !0), _(p, x, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function Be() {
    _(g, "loading");
    const x = await Me(() => Mt.files());
    _(g, x, !0), _(k, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function De(x = !1) {
    if (n(a) !== "triage" || !n(re)) {
      _(l, [], !0);
      return;
    }
    _(E, !0);
    const ee = n(z).name === "source_folder" && n(o) ? { root: n(o) } : {};
    x && (ee.live = "1");
    const pe = await Me(() => Mt.screen(n(z).name, ee));
    _(l, pe?.rows ?? [], !0), _(E, !1);
  }
  let rt = !1;
  yt(() => {
    n(s), n(a), nn(() => {
      _(i, null), _(c, null), _(o, null), H(), n(a) === "triage" && (De(), de.now(), rt || (rt = !0, Be()));
    });
  }), yt(() => {
    n(o), nn(() => {
      n(a) === "triage" && (H(), De());
    });
  });
  async function vt() {
    await Me(
      async () => {
        _(K, await Mt.facets(), !0);
      },
      vt
    );
  }
  hn(vt), yt(() => {
    if (!n(K)) return;
    const x = n(K).stacking?.levels ?? [];
    nn(() => {
      const ee = Gf(n(L), x);
      ee !== n(L) && _(L, Ko(ee), !0);
    });
  });
  function mt(x, ee) {
    _(Z, { ...n(Z), [x]: ee }, !0);
  }
  function Bt(x) {
    if (n(z).sheet !== !1) {
      if (n(z).drill && !n(o)) {
        _(i, x.key, !0), _(
          c,
          {
            ...n(z).toRule(x, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, x.key, !0), de();
        return;
      }
      _(i, x.key, !0), _(
        c,
        {
          ...n(z).toRule(x, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), de();
    }
  }
  function I(x, ee, pe) {
    const lt = new Set(n(u)), ht = !lt.has(x.key), Zt = pe && n(d) !== null ? n(l).findIndex((_t) => _t.key === n(d)) : -1, [on, Pt] = Zt < 0 ? [ee, ee] : Zt < ee ? [Zt, ee] : [ee, Zt];
    for (let _t = on; _t <= Pt; _t++)
      ht ? lt.add(n(l)[_t].key) : lt.delete(n(l)[_t].key);
    _(u, lt, !0), _(d, x.key, !0);
  }
  function H() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function ge(x) {
    _(c, x, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), de();
  }
  function He(x = !1) {
    _(c, null), _(i, null), x && _(o, null), de.now();
  }
  async function et() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Uc(A), await De(), de.now();
  }
  async function ne() {
    if (!n(c)) return;
    _(w, !0);
    const x = n(c).at === "end" ? void 0 : 0, ee = await Me(() => Mt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      },
      x
    ));
    _(w, !1), ee && (_(c, null), _(i, null), await et());
  }
  async function we() {
    const x = n(Fe);
    if (!x.length) {
      H();
      return;
    }
    _(w, !0);
    for (const ee of x)
      if (!await Me(() => Mt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      }))) break;
    _(w, !1), H(), _(c, null), _(i, null), await et();
  }
  async function Ce(x) {
    if (!x || Qs(n(Ne), x)) return;
    _(w, !0);
    const ee = await Me(() => Mt.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${n(z).id} ${n(z).title}`
    }));
    _(w, !1), ee && await et();
  }
  const Te = (x) => Ce(vi(x.p ?? "")), Ie = (x) => Ce(x.key);
  async function Le(x) {
    _(w, !0), await Me(() => Mt.deleteRule(x.id)), _(w, !1), await et();
  }
  async function ze(x, ee) {
    _(w, !0), await Me(() => Mt.moveRule(x.id, ee)), _(w, !1), await et();
  }
  async function Se() {
    await Me(async () => {
      _(K, await Mt.facets(), !0);
    });
  }
  async function Ke(x, ee) {
    const pe = await Me(() => Mt.override(x.s, ee));
    return pe ? (_(k, !0), de(), pe.decision) : x.o ?? null;
  }
  async function Ve(x) {
    if (n(a) !== "grid") return Mt.page(n(c), x);
    const ee = n(Re), pe = x ? 1e3 : 200, lt = await ct(Mt.photos({ limit: pe, ...n(he), ...x || {} }));
    return n(ve).length && ee === n(Re) && _(ve, Sh(n(ve), lt.photos.map(la)), !0), lt;
  }
  const Ge = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function tt(x, ee, pe, lt = !1) {
    if (n(a) === "grid") {
      if (n(xe) && !n(W)) {
        if (lt && n(se) !== null) {
          const ht = n(Y)?.itemsBetween(n(se), pe) ?? [];
          _(ve, Qo(n(ve), ht.map(la), !nt(x)), !0);
        } else
          _(ve, Zo(n(ve), la(x)), !0);
        _(se, pe, !0);
        return;
      }
      Je(x, ee, pe);
      return;
    }
    Me(() => Mt.revealOrigin(x.id));
  }
  function Je(x, ee, pe) {
    _(
      B,
      {
        name: x.k ?? null,
        frames: Ge(x),
        cover: x.id,
        origin: ee && rp(ee),
        prints: ee ? ap(ee) : /* @__PURE__ */ new Map(),
        at: pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const nt = (x) => n(ve).some((ee) => ee.key === to(x));
  function Ze(x, ee) {
    ie = {
      from: n(ve),
      adding: x === null || !nt(x)
    }, ee !== null && _(se, ee, !0);
  }
  function Tt(x) {
    _(ve, Qo(ie.from, x.map(la), ie.adding), !0);
  }
  function Rt() {
    ie = null;
  }
  function Ot() {
    _(ve, [], !0), _(se, null);
  }
  function bt() {
    const x = n(ve);
    Ot(), !(x.length < 2) && qe("Selection cleared", {
      undo: () => {
        _(xe, !0), _(ve, x, !0);
      }
    });
  }
  function Ht(x, ee) {
    _(xe, !0), _(ve, Zo(n(ve), la(x)), !0), _(se, ee, !0);
  }
  const Nt = /* @__PURE__ */ F(() => n(B) !== null && gs(n(B).at, -1, n(oe).count, n(oe).exhausted) !== null), kt = /* @__PURE__ */ F(() => n(B) !== null && gs(n(B).at, 1, n(oe).count, n(oe).exhausted) !== null), Gt = 120;
  let T = !1, q = 0;
  async function S(x, ee = !1) {
    const pe = performance.now();
    if (!n(B) || T || ee && pe - q < Gt) return;
    const lt = gs(n(B).at, x, n(oe).count, n(oe).exhausted);
    if (lt !== null) {
      q = pe, T = !0;
      try {
        const ht = await n(fe)?.walkTo(lt);
        if (!ht || !n(B)) return;
        Je(ht.item, ht.tile, lt), n(B).still = !0;
      } finally {
        T = !1;
      }
    }
  }
  yt(() => {
    const x = n(B)?.at;
    if (x === void 0) return;
    const ee = setTimeout(
      () => {
        for (const pe of [x + 1, x - 1]) {
          const lt = pe >= 0 && pe < n(oe).count ? n(fe)?.tileAt(pe)?.item : null;
          lt && (new Image().src = `/d/${lt.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function N() {
    const x = n(B)?.at ?? null;
    _(B, null), await gr(), x !== null && n(fe)?.focusTile(x);
  }
  function $(x) {
    Me(() => Mt.revealPhoto(x.id));
  }
  let le = /* @__PURE__ */ V(!1);
  async function je(x) {
    if (n(le)) return !1;
    _(le, !0);
    try {
      return await Me(async () => (await Mt.fixStack(x), !0)) ? (n(
        W
        // hidden, so it waits until it is shown
      ) && n(Y)?.refresh(), await n(fe)?.refresh(), !0) : !1;
    } finally {
      _(le, !1);
    }
  }
  async function Qe(x, ee) {
    const { frames: pe, cover: lt, taken: ht } = n(B), Zt = x === "cover" ? Av(pe, ee) : x === "remove" ? Rv(ee) : Pv(pe, ht);
    if (!await je(Zt) || (qe(x === "reset" && pe.length === 1 ? "Put back in its stack" : wt[x]), !n(B))) return;
    const on = x === "remove" ? pe.filter((yn) => yn.id !== ee.id) : pe, Pt = x === "cover" ? ee : on.find((yn) => yn.id === lt) ?? on[0], _t = await n(fe)?.indexOf(Pt.id) ?? -1;
    if (!n(B)) return;
    if (_t < 0) {
      _(B, null);
      return;
    }
    const { item: ln, tile: ur } = n(fe).tileAt(_t);
    Je(ln, ur, _t), n(B).still = !0, n(B).taken = x === "remove" ? [...ht, ee.s] : x === "reset" ? [] : ht;
  }
  const wt = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function jt() {
    const [x] = n(ve)[0].ids, { photos: ee } = n(U);
    if (!await je(Mv(n(ve)))) return;
    Ot(), qe(`Stacked ${st(ee)} photos`);
    const pe = await n(Y)?.indexOf(x) ?? -1;
    pe >= 0 && n(Y).flash(pe);
  }
  function bn(x, ee, pe, lt, ht) {
    _(Q, { item: x, tile: ee, at: pe, x: lt, y: ht }, !0);
  }
  function _r() {
    const x = n(Q)?.at ?? null;
    _(Q, null), x !== null && n(fe)?.focusTile(x);
  }
  function Qr({ item: x, tile: ee, at: pe }) {
    return [
      {
        label: x.m?.length > 1 ? "Open stack" : "Open",
        run: () => Je(x, ee, pe)
      },
      ...n(W) ? [] : [{ label: "Same day", run: () => cr(x.id, pe) }],
      { label: "Show in folder", run: () => $(x) },
      ...n(W) ? [] : [
        {
          label: nt(x) ? "Deselect" : "Select",
          run: () => Ht(x, pe)
        }
      ]
    ];
  }
  const Jt = (x) => Mt.day({ photo: x, ...n(Ae) }).catch(() => null), We = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function gt(x, ee) {
    const pe = await Me(() => Mt.day({ ...x, ...n(Ae) }), ee);
    return pe && !pe.day && qe("That photo has no date, so it is not in any day"), pe?.day ? pe : null;
  }
  let wn = null;
  async function cr(x, ee) {
    const pe = await gt({ photo: x }, () => cr(x, ee));
    !pe || n(W) || (_(B, null), wn = ee, history.pushState({ photo: x, entered: !0 }, "", We(pe.day)), _(W, { ...pe, photo: x }, !0));
  }
  async function Ea(x) {
    const ee = await gt({ day: x }, () => Ea(x));
    !ee || !n(W) || (history.replaceState({ ...history.state, photo: null }, "", We(ee.day)), _(W, { ...ee, photo: null }, !0));
  }
  function $r() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", We(null)), Qn();
  }
  async function Qn() {
    _(B, null), _(Q, null), n(W) && (_(W, null), await gr(), wn !== null && n(Y)?.flash(wn), wn = null);
  }
  async function Fn() {
    const x = new URLSearchParams(location.search).get("day"), ee = x ? await gt({ day: x }, Fn) : null;
    if (!ee) {
      Qn();
      return;
    }
    _(B, null), _(Q, null), _(W, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  hn(Fn), yt(() => {
    const x = n(W)?.photo, ee = n(te);
    !x || !ee || nn(async () => {
      const pe = await ee.indexOf(x);
      pe < 0 || n(W)?.photo !== x || (await ee.walkTo(pe), ee.flash(pe));
    });
  });
  const ea = (x) => ct(Mt.photos({ limit: 500, ...n(Ye), ...x || {} }));
  async function wi() {
    const { photos: x } = n(U);
    try {
      await navigator.clipboard.writeText(Ah(
        {
          stacking: n(L),
          sort: n(D),
          filters: n(Z)
        },
        n(ve)
      )), qe(`Copied the ${x === 1 ? "id" : "ids"} of ${st(x)} ${x === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function yi(x) {
    x.key !== "Escape" || n(a) !== "grid" || n(B) || n(Q) || document.querySelector(".popover") || (n(W) ? $r() : n(ve).length ? bt() : _(xe, !1));
  }
  yt(() => {
    document.title = n(W) ? `${Rr(n(W).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var no = lg();
  At("popstate", Vt, Fn), At("keydown", Vt, yi, !0);
  var ro = Ue(no);
  {
    var xi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(L).on && n(ve).length > 1 ? jt : null);
        wv(x, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(Z);
          },
          get sort() {
            return n(D);
          },
          get stacking() {
            return n(L);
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
            return n(W);
          },
          onday: Ea,
          onleaveday: $r,
          get selecting() {
            return n(xe);
          },
          get selectedTally() {
            return n(U);
          },
          onfilter: mt,
          onsort: (pe) => _(D, pe, !0),
          onstack: (pe) => _(L, Ko(pe), !0),
          onclear: () => _(Z, {}, !0),
          onselecting: (pe) => {
            _(xe, pe, !0), pe || bt();
          },
          oncopy: wi,
          get onstackthese() {
            return n(ee);
          },
          get fixing() {
            return n(le);
          },
          ondeselect: bt,
          ontriage: () => _(a, "triage")
        });
      }
    };
    X(ro, (x) => {
      n(a) === "grid" && x(xi);
    });
  }
  var ao = h(ro, 2);
  {
    var ki = (x) => {
      Bp(x, {});
    };
    X(ao, (x) => {
      r && x(ki);
    });
  }
  var Qa = h(ao, 2);
  let so;
  var oo = f(Qa);
  {
    var Si = (x) => {
      var ee = Jp(), pe = f(ee), lt = h(pe, 4);
      ut(lt, 21, () => qo, Gn, (Xt, cn, Dn) => {
        var St = Hp();
        let un;
        var Pn = f(St), $n = f(Pn), Kt = h(Pn, 1, !0);
        j(() => {
          un = Oe(St, 1, "nav svelte-1n46o8q", null, un, { on: Dn === n(s) }), ue(St, "aria-current", Dn === n(s) ? "page" : void 0), O($n, n(cn).id), O(Kt, n(cn).title);
        }), J("click", St, () => _(s, Dn, !0)), y(Xt, St);
      });
      var ht = h(lt, 2);
      {
        var Zt = (Xt) => {
          var cn = Kp(), Dn = f(cn);
          j(() => O(Dn, n(z).picker)), y(Xt, cn);
        };
        X(ht, (Xt) => {
          n(z).picker && Xt(Zt);
        });
      }
      var on = h(ht, 2);
      {
        var Pt = (Xt) => {
          var cn = Vp(), Dn = Ue(cn);
          {
            var St = (Kt) => {
              var $t = Gp(), en = f($t);
              {
                var Cn = (Bn) => {
                  var Hn = Yp(), tn = Ue(Hn), Kn = /* @__PURE__ */ F(() => He.bind(null, !0)), ta = h(tn, 2), na = f(ta);
                  j(() => O(na, `in ${n(o) ?? ""}`)), J("click", tn, function(...ra) {
                    n(Kn)?.apply(this, ra);
                  }), y(Bn, Hn);
                }, qn = (Bn) => {
                  var Hn = Wp(), tn = Ue(Hn), Kn = f(tn), ta = h(tn, 2);
                  {
                    var na = (ra) => {
                      var Ii = Up();
                      y(ra, Ii);
                    };
                    X(ta, (ra) => {
                      n(l)[0]?.scope === "whole inventory" && ra(na);
                    });
                  }
                  j(() => O(Kn, n(z).relive)), J("click", tn, () => De(!0)), y(Bn, Hn);
                };
                X(en, (Bn) => {
                  n(z).drill && n(o) ? Bn(Cn) : Bn(qn, -1);
                });
              }
              y(Kt, $t);
            };
            X(Dn, (Kt) => {
              (n(z).drill && n(o) || n(z).relive) && Kt(St);
            });
          }
          var un = h(Dn, 2);
          {
            var Pn = (Kt) => {
              var $t = Xp();
              y(Kt, $t);
            };
            X(un, (Kt) => {
              n(E) && Kt(Pn);
            });
          }
          var $n = h(un, 2);
          {
            let Kt = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            gp($n, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(z);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Kt);
              },
              get picked() {
                return n(i);
              },
              onpick: Bt,
              oncheck: I
            });
          }
          y(Xt, cn);
        };
        X(on, (Xt) => {
          n(re) && Xt(Pt);
        });
      }
      var _t = h(on, 2);
      {
        var ln = (Xt) => {
          Lp(Xt, {
            get root() {
              return Vr;
            },
            get version() {
              return n(A);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(w);
            },
            onload: (cn) => Me(() => Mt.tree(cn)),
            onpick: Bt,
            onexclude: Ie
          });
        };
        X(_t, (Xt) => {
          n(z).tree && Xt(ln);
        });
      }
      var ur = h(_t, 2);
      {
        let Xt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), cn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        kh(ur, {
          get rules() {
            return n(Xt);
          },
          get unmatched() {
            return n(cn);
          },
          get busy() {
            return n(w);
          },
          ondelete: Le,
          onmove: ze
        });
      }
      var yn = h(ur, 2);
      hh(yn, { oncomplete: Se }), J("click", pe, () => _(a, "grid")), y(x, ee);
    };
    X(oo, (x) => {
      n(a) === "triage" && x(Si);
    });
  }
  var Ei = h(oo, 2), lo = f(Ei);
  {
    var Ti = (x) => {
      var ee = ng(), pe = Ue(ee), lt = f(pe), ht = h(pe, 2), Zt = f(ht), on = h(ht, 2);
      Of(on, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(m);
        },
        onfiles: Be
      });
      var Pt = h(on, 2);
      {
        var _t = (St) => {
          rh(St, {});
        };
        X(Pt, (St) => {
          n(z).name === "dimensions" && St(_t);
        });
      }
      var ln = h(Pt, 2);
      {
        var ur = (St) => {
          var un = Zp(), Pn = f(un), $n = f(Pn), Kt = h(Pn, 2), $t = f(Kt);
          {
            var en = (tn) => {
              var Kn = Yt("Already excluded.");
              y(tn, Kn);
            }, Cn = (tn) => {
              var Kn = Yt();
              j(
                (ta, na) => O(Kn, `Saves ${ta ?? ""} exclude ${n(Fe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${na ?? ""}`),
                [
                  () => st(n(Fe).length),
                  () => n(Fe).length < n(u).size ? ` ${st(n(u).size - n(Fe).length)} already excluded.` : ""
                ]
              ), y(tn, Kn);
            };
            X($t, (tn) => {
              n(Fe).length ? tn(Cn, -1) : tn(en);
            });
          }
          var qn = h(Kt, 2), Bn = f(qn), Hn = h(qn, 2);
          j(
            (tn, Kn) => {
              O($n, `${tn ?? ""} ticked`), qn.disabled = n(w) || !n(Fe).length, O(Bn, Kn), Hn.disabled = n(w);
            },
            [
              () => st(n(u).size),
              () => n(w) ? "Saving…" : `Exclude ${st(n(Fe).length)}`
            ]
          ), J("click", qn, we), J("click", Hn, H), y(St, un);
        };
        X(ln, (St) => {
          n(u).size && St(ur);
        });
      }
      var yn = h(ln, 2);
      {
        let St = /* @__PURE__ */ F(() => n(p) === n(c) ? n(v) : null);
        mh(yn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(z);
          },
          get saving() {
            return n(w);
          },
          get counts() {
            return n(St);
          },
          get busy() {
            return n(m);
          },
          onedit: ge,
          onconfirm: ne,
          onclear: He
        });
      }
      var Xt = h(yn, 2);
      {
        var cn = (St) => {
          var un = Qp(), Pn = f(un), $n = f(Pn);
          {
            var Kt = (en) => {
              var Cn = Yt("No kept files match.");
              y(en, Cn);
            }, $t = (en) => {
              var Cn = Yt();
              j((qn) => O(Cn, `${qn ?? ""} files${n(M).loading ? " · loading…" : ""}`), [() => st(n(M).total ?? n(M).count)]), y(en, Cn);
            };
            X($n, (en) => {
              n(M).exhausted && !n(M).count ? en(Kt) : en($t, -1);
            });
          }
          y(St, un);
        }, Dn = (St) => {
          var un = tg(), Pn = f(un);
          {
            var $n = ($t) => {
              var en = $p();
              y($t, en);
            }, Kt = ($t) => {
              var en = eg(), Cn = Ue(en), qn = f(Cn), Bn = h(Cn, 2), Hn = f(Bn);
              j(() => {
                O(qn, `${n(z).prompt ?? ""} on the left`), O(Hn, `Its files appear here${n(z).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y($t, en);
            };
            X(Pn, ($t) => {
              n(z).sheet === !1 ? $t($n) : $t(Kt, -1);
            });
          }
          y(St, un);
        };
        X(Xt, (St) => {
          n(ce) ? St(cn) : St(Dn, -1);
        });
      }
      j(() => {
        O(lt, n(z).title), O(Zt, n(z).blurb);
      }), y(x, ee);
    };
    X(lo, (x) => {
      n(a) === "triage" && x(Ti);
    });
  }
  var io = h(lo, 2);
  {
    var Mi = (x) => {
      var ee = In(), pe = Ue(ee);
      Ms(pe, () => n(a), (lt) => {
        {
          let ht = /* @__PURE__ */ F(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), Zt = /* @__PURE__ */ F(() => n(a) === "triage"), on = /* @__PURE__ */ F(() => n(a) === "grid" && n(xe)), Pt = /* @__PURE__ */ F(() => n(a) === "grid" ? n(_e) : "plain"), _t = /* @__PURE__ */ F(() => !n(W)), ln = /* @__PURE__ */ F(() => n(a) === "grid" && (n(D) === "newest" || n(D) === "oldest")), ur = /* @__PURE__ */ F(() => n(a) === "grid" ? bn : null);
          sn(
            il(lt, {
              get key() {
                return n(Re);
              },
              fetchPage: Ve,
              get total() {
                return n(ht);
              },
              get triage() {
                return n(Zt);
              },
              get excludedDirs() {
                return n(Ne);
              },
              get selecting() {
                return n(on);
              },
              get selectedKeys() {
                return n(me);
              },
              get look() {
                return n(Pt);
              },
              get active() {
                return n(_t);
              },
              get dated() {
                return n(ln);
              },
              get onMenu() {
                return n(ur);
              },
              onActivate: tt,
              onOverride: Ke,
              onExcludeFolder: Te,
              onSweepStart: Ze,
              onSweepMove: Tt,
              onSweepEnd: Rt,
              onState: (yn) => _(M, { ...n(M), ...G(yn) }, !0)
            }),
            (yn) => _(Y, yn, !0),
            () => n(Y)
          );
        }
      }), y(x, ee);
    };
    X(io, (x) => {
      (n(ce) || n(a) === "grid") && x(Mi);
    });
  }
  var co = h(io, 2);
  {
    var Ai = (x) => {
      var ee = og(), pe = f(ee);
      {
        var lt = (Pt) => {
          var _t = rg(), ln = h(Ue(_t), 2);
          J("click", ln, $r), y(Pt, _t);
        }, ht = (Pt) => {
          var _t = ag(), ln = h(Ue(_t), 2);
          J("click", ln, () => _(Z, {}, !0)), y(Pt, _t);
        }, Zt = /* @__PURE__ */ F(() => Object.values(n(Z)).some((Pt) => Pt.length)), on = (Pt) => {
          var _t = sg(), ln = h(Ue(_t), 2);
          J("click", ln, () => location.assign("/add")), y(Pt, _t);
        };
        X(pe, (Pt) => {
          n(W) ? Pt(lt) : n(Zt) ? Pt(ht, 1) : Pt(on, -1);
        });
      }
      y(x, ee);
    };
    X(co, (x) => {
      n(a) === "grid" && n(oe).total === 0 && !n(oe).loading && x(Ai);
    });
  }
  var Ri = h(co, 2);
  {
    var Pi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => JSON.stringify(n(Ye)));
        sn(
          il(x, {
            get key() {
              return n(ee);
            },
            fetchPage: ea,
            get look() {
              return n(_e);
            },
            onMenu: bn,
            onActivate: tt,
            onState: (pe) => _(ye, { ...n(ye), ...G(pe) }, !0)
          }),
          (pe) => _(te, pe, !0),
          () => n(te)
        );
      }
    };
    X(Ri, (x) => {
      n(W) && x(Pi);
    });
  }
  var uo = h(Qa, 2);
  {
    var Ci = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(W) ? null : (pe) => cr(pe, n(B).at));
        Qv(x, {
          get frames() {
            return n(B).frames;
          },
          get cover() {
            return n(B).cover;
          },
          get origin() {
            return n(B).origin;
          },
          get prints() {
            return n(B).prints;
          },
          get name() {
            return n(B).name;
          },
          get still() {
            return n(B).still;
          },
          get fixing() {
            return n(le);
          },
          onfix: Qe,
          caption: Jt,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Nt);
          },
          get forward() {
            return n(kt);
          },
          onstep: S,
          onreveal: $,
          onclose: N
        });
      }
    };
    X(uo, (x) => {
      n(B) && x(Ci);
    });
  }
  var fo = h(uo, 2);
  {
    var Li = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => Qr(n(Q)));
        ni(x, {
          get x() {
            return n(Q).x;
          },
          get y() {
            return n(Q).y;
          },
          get items() {
            return n(ee);
          },
          onclose: _r
        });
      }
    };
    X(fo, (x) => {
      n(Q) && x(Li);
    });
  }
  var vo = h(fo, 2);
  let ho;
  var po = f(vo);
  {
    var Oi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(P)?.text), pe = /* @__PURE__ */ F(() => n(P)?.retries.size ? { label: "Try again", run: Xe } : null);
        cl(x, {
          error: !0,
          get text() {
            return n(ee);
          },
          get action() {
            return n(pe);
          },
          onclose: () => _(P, null)
        });
      }
    };
    X(po, (x) => {
      n(P) && x(Oi);
    });
  }
  var Ni = h(po, 2);
  {
    var ji = (x) => {
      var ee = In(), pe = Ue(ee);
      Ms(pe, () => n(C), (lt) => {
        {
          let ht = /* @__PURE__ */ F(() => n(C)?.text), Zt = /* @__PURE__ */ F(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          cl(lt, {
            get text() {
              return n(ht);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => _(C, null)
          });
        }
      }), y(x, ee);
    };
    X(Ni, (x) => {
      n(C) && x(ji);
    });
  }
  j(() => {
    so = Oe(Qa, 1, "shell", null, so, { bare: n(a) === "grid" }), ho = Oe(vo, 1, "status", null, ho, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(B) || n(xe) && !n(W))
    });
  }), y(t, no), ft();
}
xt(["click"]);
Rd();
Js();
uu(location.pathname === "/add" ? Af : ig, { target: document.getElementById("app") });
