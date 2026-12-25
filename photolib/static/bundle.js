var Fs = Array.isArray, zi = Array.prototype.indexOf, za = Array.prototype.includes, Va = Array.from, Fi = Object.defineProperty, Hr = Object.getOwnPropertyDescriptor, Di = Object.getOwnPropertyDescriptors, qi = Object.prototype, Bi = Array.prototype, ul = Object.getPrototypeOf, _o = Object.isExtensible;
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
function Er(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const Wt = 2, Ur = 4, Xa = 8, fl = 1 << 24, Tn = 16, An = 32, or = 64, ms = 128, Mn = 512, zt = 1024, Ft = 2048, zn = 4096, an = 8192, gn = 16384, Nr = 32768, bs = 1 << 25, hr = 65536, Fa = 1 << 17, Ui = 1 << 18, Zr = 1 << 19, Wi = 1 << 20, Vn = 1 << 25, Cr = 65536, Da = 1 << 21, Kr = 1 << 22, vr = 1 << 23, Tr = Symbol("$state"), Gi = Symbol("legacy props"), Vi = Symbol(""), vl = Symbol("attributes"), ws = Symbol("class"), ys = Symbol("style"), xs = Symbol("text"), La = Symbol("form reset"), wa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Xi = (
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
function Wr(t) {
  Qt = t;
}
function ft(t, e = !1, r) {
  Qt = {
    p: Qt,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      rt
    ),
    l: null
  };
}
function vt(t) {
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
let kr = [];
function bl() {
  var t = kr;
  kr = [], Ki(t);
}
function On(t) {
  if (kr.length === 0 && !va) {
    var e = kr;
    queueMicrotask(() => {
      e === kr && bl();
    });
  }
  kr.push(t);
}
function Ec() {
  for (; kr.length > 0; )
    bl();
}
function wl(t) {
  var e = rt;
  if (e === null)
    return ot.f |= vr, t;
  if ((e.f & Nr) === 0 && (e.f & Ur) === 0)
    throw t;
  fr(t, e);
}
function fr(t, e) {
  if (!(e !== null && (e.f & gn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & ms) !== 0) {
        if ((e.f & Nr) === 0)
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
function Ds(t) {
  (t.f & Mn) !== 0 || t.deps === null ? Lt(t, zt) : Lt(t, zn);
}
function yl(t) {
  if (t !== null)
    for (const e of t)
      (e.f & Wt) === 0 || (e.f & Cr) === 0 || (e.f ^= Cr, yl(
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
let mo = !1;
function Ac() {
  mo || (mo = !0, document.addEventListener(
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
  var e = ot, r = rt;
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
  let e = 0, r = Lr(0), a;
  return () => {
    Ys() && (n(r), Ja(() => (e === 0 && (a = nn(() => t(() => ha(r)))), e += 1, () => {
      On(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, ha(r));
      });
    })));
  };
}
var Lc = hr | Zr;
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
  #m = Cc(() => (this.#d = Lr(this.#p), () => {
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
        rt
      );
      l.b = this, l.f |= ms, a(o);
    }, this.parent = /** @type {Effect} */
    rt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ka(() => {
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
      r = !0, a && lc(), this.#i !== null && Ar(this.#i, () => {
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
      r.append(a), this.#o = this.#h(() => En(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Ar(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        tt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = En(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Ws(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = En(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          tt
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
    var r = rt, a = ot, s = Qt;
    Jn(this.#a), Rn(this.#a), Wr(this.#a.ctx);
    try {
      return pr.ensure(), e();
    } catch (o) {
      return wl(o), null;
    } finally {
      Jn(r), Rn(a), Wr(s);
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
    this.#c += e, this.#c === 0 && (this.#w(r), this.#n && Ar(this.#n, () => {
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
      this.#u = !1, this.#d && Gr(this.#d, this.#p);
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
    tt?.is_fork ? (this.#o && tt.skip_effect(this.#o), this.#n && tt.skip_effect(this.#n), this.#i && tt.skip_effect(this.#i), tt.oncommit(() => {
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
              rt
            );
            i.b = this, i.f |= ms, r(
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
    rt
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
    rt
  ), e = ot, r = Qt, a = (
    /** @type {Batch} */
    tt
  );
  return function(o = !0) {
    Jn(t), Rn(e), Wr(r), o && (t.f & gn) === 0 && (a?.activate(), a?.apply());
  };
}
function qa(t = !0) {
  Jn(null), Rn(null), Wr(null), t && tt?.deactivate();
}
function Sl() {
  var t = (
    /** @type {Effect} */
    rt
  ), e = t.b, r = (
    /** @type {Batch} */
    tt
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ga(t) {
  var e = Wt | Ft;
  return rt !== null && (rt.f |= Zr), {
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
    parent: rt,
    ac: null
  };
}
const ia = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function zc(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    rt
  );
  a === null && Zi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Lr(
    /** @type {V} */
    It
  ), l = !ot, i = /* @__PURE__ */ new Set();
  return $c(() => {
    var c = (
      /** @type {Effect} */
      rt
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
      tt
    );
    if (l) {
      if ((c.f & Nr) !== 0)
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
      v?.(), i.delete(u), b !== ia && (d.activate(), b ? (o.f |= vr, Gr(o, b)) : ((o.f & vr) !== 0 && (o.f ^= vr), Gr(o, g)), d.deactivate());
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
function qs(t) {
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
function Bs(t) {
  var e, r = rt, a = t.parent;
  if (!lr && a !== null && t.v !== It && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (gn | an)) !== 0)
    return yc(), t.v;
  Jn(a);
  try {
    t.f &= ~Cr, Fc(t), e = Ul(t);
  } finally {
    Jn(r);
  }
  return e;
}
function El(t) {
  var e = Bs(t);
  if (!t.equals(e) && (t.wv = Kl(), (!tt?.is_fork || t.deps === null) && (tt !== null ? (tt.capture(t, e, !0), ks?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Lt(t, zt);
    return;
  }
  lr || (Nn !== null ? (Ys() || tt?.is_fork) && Nn.set(t, e) : Ds(t));
}
function Dc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && Zn(() => {
        e.ac.abort(wa), e.ac = null;
      }), e.fn !== null && (e.teardown = rn), _a(e, 0), Us(e));
}
function Tl(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Vr(e);
}
let es = null, jr = null, tt = null, ks = null, Nn = null, Ss = null, va = !1, ts = !1, Dr = null, Oa = null;
var bo = 0;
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
    jr === null ? es = jr = this : (jr.#t = this, this.#r = jr), jr = this;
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
    this.#e = !0, bo++ > 1e3 && (this.#h(), Hc());
    for (const c of this.#c)
      this.#u.delete(c), Lt(c, Ft), this.schedule(c);
    for (const c of this.#u)
      Lt(c, zn), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = Dr = [], a = [], s = Oa = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Rl(c), this.#m() || this.discard(), u;
      }
    if (tt = null, s.length > 0) {
      var o = pr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Dr = null, Oa = null, this.#m()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Al(c, u);
      s.length > 0 && /** @type {unknown} */
      tt.#_();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), ks = this, wo(a), wo(r), ks = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      tt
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
        l ? s.f ^= zt : (o & Ur) !== 0 ? r.push(s) : Sa(s) && ((o & Tn) !== 0 && this.#u.add(s), Vr(s));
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
            o & (Kr | Tn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Lt(l, Ft), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#h(), tt = this, this.#_();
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
    tt = this;
  }
  deactivate() {
    tt = null, Nn = null;
  }
  flush() {
    try {
      ts = !0, tt = this, this.#_();
    } finally {
      bo = 0, Ss = null, Dr = null, Oa = null, ts = !1, tt = null, Nn = null, Mr.clear();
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
    for (let v = es; v !== null; v = v.#t) {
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
                (g.f & (Tn | Kr)) !== 0 ? v.schedule(g) : v.#v([g]);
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
              (p.f & (gn | an | Fa)) === 0 && Hs(p, u, i) && ((p.f & (Kr | Tn)) !== 0 ? (Lt(p, Ft), v.schedule(p)) : v.#c.add(p));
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
    if (tt === null) {
      const e = tt = new pr();
      !ts && !va && On(() => {
        e.#e || e.flush();
      });
    }
    return tt;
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
    if (Ss = e, e.b?.is_pending && (e.f & (Ur | Xa | fl)) !== 0 && (e.f & Nr) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Dr !== null && r === rt && (ot === null || (ot.f & Wt) === 0))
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
      e === null ? es = r : e.#t = r, r === null ? jr = e : r.#r = e, this.linked = !1;
    }
  }
}
function Bc(t) {
  var e = va;
  va = !0;
  try {
    for (var r; ; ) {
      if (Ec(), tt === null)
        return (
          /** @type {T} */
          r
        );
      tt.flush();
    }
  } finally {
    va = e;
  }
}
function Hc() {
  try {
    nc();
  } catch (t) {
    fr(t, Ss);
  }
}
let tr = null;
function wo(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (gn | an)) === 0 && Sa(a) && (tr = /* @__PURE__ */ new Set(), Vr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Fl(a), tr?.size > 0)) {
        Mr.clear();
        for (const s of tr) {
          if ((s.f & (gn | an)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            tr.has(l) && (tr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (gn | an)) === 0 && Vr(c);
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
      ) : (o & (Kr | Tn)) !== 0 && (o & Ft) === 0 && Hs(s, e, a) && (Lt(s, Ft), Ks(
        /** @type {Effect} */
        s
      ));
    }
}
function Hs(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (za.call(e, s))
        return !0;
      if ((s.f & Wt) !== 0 && Hs(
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
function Ks(t) {
  tt.schedule(t);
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
const Mr = /* @__PURE__ */ new Map();
let Pl = !1;
function Lr(t, e) {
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
function J(t, e) {
  const r = Lr(t);
  return Bl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Kc(t, e = !1, r = !0) {
  const a = Lr(t);
  return e || (a.equals = _l), a;
}
function _(t, e, r = !1) {
  ot !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!jn || (ot.f & Fa) !== 0) && ml() && (ot.f & (Wt | Tn | Kr | Fa)) !== 0 && (Xn === null || !Xn.has(t)) && oc();
  let a = r ? gt(e) : e;
  return Gr(t, a, Oa);
}
function Gr(t, e, r = null) {
  if (!t.equals(e)) {
    Mr.set(t, lr ? e : t.v);
    var a = pr.ensure();
    if (a.capture(t, e), (t.f & Wt) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Ft) !== 0 && Bs(s), Nn === null && Ds(s);
    }
    t.wv = Kl(), Cl(t, Ft, r), rt !== null && (rt.f & zt) !== 0 && (rt.f & (An | or)) === 0 && (kn === null ? nu([t]) : kn.push(t)), !a.is_fork && Ba.size > 0 && !Pl && Yc();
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
    e && Vr(t);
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
        Nn?.delete(u), (i & Cr) === 0 && (i & Mn && (rt === null || (rt.f & Da) === 0) && (l.f |= Cr), Cl(u, zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Tn) !== 0 && tr !== null && tr.add(d), r !== null ? r.push(d) : Ks(d);
      }
    }
}
function gt(t) {
  if (typeof t != "object" || t === null || Tr in t)
    return t;
  const e = ul(t);
  if (e !== qi && e !== Bi)
    return t;
  var r = /* @__PURE__ */ new Map(), a = Fs(t), s = /* @__PURE__ */ J(0), o = Rr, l = (i) => {
    if (Rr === o)
      return i();
    var c = ot, u = Rr;
    Rn(null), ko(o);
    var d = i();
    return Rn(c), ko(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ J(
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
          var v = /* @__PURE__ */ J(u.value);
          return r.set(c, v), v;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ J(It));
            r.set(c, d), ha(s);
          }
        } else
          _(u, It), ha(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Tr)
          return t;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Hr(i, c)?.writable) && (d = l(() => {
          var g = gt(v ? i[c] : It), b = /* @__PURE__ */ J(g);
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
        if (c === Tr)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== It || Reflect.has(i, c);
        if (u !== void 0 || rt !== null && (!d || Hr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var p = d ? gt(i[c]) : It, g = /* @__PURE__ */ J(p);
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
            b !== void 0 ? _(b, It) : g in i && (b = l(() => /* @__PURE__ */ J(It)), r.set(g + "", b));
          }
        if (v === void 0)
          (!p || Hr(i, c)?.writable) && (v = l(() => /* @__PURE__ */ J(void 0)), _(v, gt(u)), r.set(c, v));
        else {
          p = v.v !== It;
          var S = l(() => gt(u));
          _(v, S);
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
function yo(t) {
  try {
    if (t !== null && typeof t == "object" && Tr in t)
      return t[Tr];
  } catch {
  }
  return t;
}
function Wc(t, e) {
  return Object.is(yo(t), yo(e));
}
var Xt, Ll, Ol, Nl;
function Gc() {
  if (Xt === void 0) {
    Xt = window, Ll = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Ol = Hr(e, "firstChild").get, Nl = Hr(e, "nextSibling").get, _o(t) && (t[ws] = void 0, t[vl] = null, t[ys] = void 0, t.__e = void 0), _o(r) && (r[xs] = void 0);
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
function Vc(t) {
  t.textContent = "";
}
function jl() {
  return !1;
}
function Xc(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Jc(t) {
  rt === null && (ot === null && tc(), ec()), lr && $i();
}
function Zc(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function ir(t, e) {
  var r = rt;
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
  tt?.register_created_effect(a);
  var s = a;
  if ((t & Ur) !== 0)
    Dr !== null ? Dr.push(a) : pr.ensure().schedule(a);
  else if (e !== null) {
    try {
      Vr(a);
    } catch (l) {
      throw vn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Zr) === 0 && (s = s.first, (t & Tn) !== 0 && (t & hr) !== 0 && s !== null && (s.f |= hr));
  }
  if (s !== null && (s.parent = r, r !== null && Zc(s, r), ot !== null && (ot.f & Wt) !== 0 && (t & or) === 0)) {
    var o = (
      /** @type {Derived} */
      ot
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Ys() {
  return ot !== null && !jn;
}
function xa(t) {
  const e = ir(Xa, null);
  return Lt(e, zt), e.teardown = t, e;
}
function yt(t) {
  Jc();
  var e = (
    /** @type {Effect} */
    rt.f
  ), r = !ot && (e & An) !== 0 && Qt !== null && !Qt.i;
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
  return ir(Ur | Wi, t);
}
function Qc(t) {
  pr.ensure();
  const e = ir(or | Zr, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? Ar(e, () => {
      vn(e), a(void 0);
    }) : (vn(e), a(void 0));
  });
}
function Qr(t) {
  return ir(Ur, t);
}
function $c(t) {
  return ir(Kr | Zr, t);
}
function Ja(t, e = 0) {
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
  return ir(An | Zr, t);
}
function zl(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = lr, a = ot;
    xo(!0), Rn(null);
    try {
      e.call(null);
    } finally {
      xo(r), Rn(a);
    }
  }
}
function Us(t, e = !1) {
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
  ), r = !0), t.f |= bs, Us(t, e && !r), _a(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  zl(t), t.f ^= bs, t.f |= gn;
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
function Ar(t, e, r = !0) {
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
function Ws(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ya(r);
      e.append(r), r = s;
    }
}
let Na = !1, lr = !1;
function xo(t) {
  lr = t;
}
let ot = null, jn = !1;
function Rn(t) {
  ot = t;
}
let rt = null;
function Jn(t) {
  rt = t;
}
let Xn = null;
function Bl(t) {
  ot !== null && (Xn ??= /* @__PURE__ */ new Set()).add(t);
}
let dn = null, pn = 0, kn = null;
function nu(t) {
  kn = t;
}
let Hl = 1, Sr = 0, Rr = Sr;
function ko(t) {
  Rr = t;
}
function Kl() {
  return ++Hl;
}
function Sa(t) {
  var e = t.f;
  if ((e & Ft) !== 0)
    return !0;
  if (e & Wt && (t.f &= ~Cr), (e & zn) !== 0) {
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
  if (a !== null && !(Xn !== null && Xn.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Wt) !== 0 ? Yl(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Lt(o, Ft) : (o.f & zt) !== 0 && Lt(o, zn), Ks(
        /** @type {Effect} */
        o
      ));
    }
}
function Ul(t) {
  var e = dn, r = pn, a = kn, s = ot, o = Xn, l = Qt, i = jn, c = Rr, u = t.f;
  dn = /** @type {null | Value[]} */
  null, pn = 0, kn = null, ot = (u & (An | or)) === 0 ? t : null, Xn = null, Wr(t.ctx), jn = !1, Rr = ++Sr, t.ac !== null && (Zn(() => {
    t.ac.abort(wa);
  }), t.ac = null);
  try {
    t.f |= Da;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= Nr;
    var p = t.deps, g = tt?.is_fork;
    if (dn !== null) {
      var b;
      if (g || _a(t, pn), p !== null && pn > 0)
        for (p.length = pn + dn.length, b = 0; b < dn.length; b++)
          p[pn + b] = dn[b];
      else
        t.deps = p = dn;
      if (Ys() && (t.f & Mn) !== 0)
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
      if (Sr++, s.deps !== null)
        for (let S = 0; S < r; S += 1)
          s.deps[S].rv = Sr;
      if (e !== null)
        for (const S of e)
          S.rv = Sr;
      kn !== null && (a === null ? a = kn : a.push(.../** @type {Source[]} */
      kn));
    }
    return (t.f & vr) !== 0 && (t.f ^= vr), v;
  } catch (S) {
    return wl(S);
  } finally {
    t.f ^= Da, dn = e, pn = r, kn = a, ot = s, Xn = o, Wr(l), jn = i, Rr = c;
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
    (o.f & Mn) !== 0 && (o.f ^= Mn, o.f &= ~Cr), o.v !== It && Ds(o), o.ac !== null && Zn(() => {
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
function Vr(t) {
  var e = t.f;
  if ((e & gn) === 0) {
    Lt(t, zt);
    var r = rt, a = Na;
    rt = t, Na = (e & (An | or)) === 0;
    try {
      (e & (Tn | fl)) !== 0 ? eu(t) : Us(t), zl(t);
      var s = Ul(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Hl;
      var o;
    } finally {
      Na = a, rt = r;
    }
  }
}
async function gr() {
  await Promise.resolve(), Bc();
}
function n(t) {
  var e = t.f, r = (e & Wt) !== 0;
  if (ot !== null && !jn) {
    var a = rt !== null && (rt.f & gn) !== 0;
    if (!a && (Xn === null || !Xn.has(t))) {
      var s = ot.deps;
      if ((ot.f & Da) !== 0)
        t.rv < Sr && (t.rv = Sr, dn === null && s !== null && s[pn] === t ? pn++ : dn === null ? dn = [t] : dn.push(t));
      else {
        ot.deps ??= [], za.call(ot.deps, t) || ot.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [ot] : za.call(o, ot) || o.push(ot);
      }
    }
  }
  if (lr && Mr.has(t))
    return Mr.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (lr) {
      var i = l.v;
      return ((l.f & zt) === 0 && l.reactions !== null || Gl(l)) && (i = Bs(l)), Mr.set(l, i), i;
    }
    var c = (l.f & Mn) === 0 && !jn && ot !== null && (Na || (ot.f & Mn) !== 0), u = (l.f & Nr) === 0;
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
    if (Mr.has(e) || (e.f & Wt) !== 0 && Gl(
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
const ca = Symbol("events"), Vl = /* @__PURE__ */ new Set(), Es = /* @__PURE__ */ new Set();
function ou(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || Ts.call(e, o), !o.cancelBubble)
      return Zn(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? On(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Rt(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = ou(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && xa(() => {
    e.removeEventListener(t, l, o);
  });
}
function Z(t, e, r) {
  (e[ca] ??= {})[t] = r;
}
function xt(t) {
  for (var e = 0; e < t.length; e++)
    Vl.add(t[e]);
  for (var r of Es)
    r(t);
}
let So = null;
function Ts(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  So = t;
  var l = 0, i = So === t && t[ca];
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
    var d = ot, v = rt;
    Rn(null), Jn(null);
    try {
      for (var p, g = []; o !== null && o !== e; ) {
        try {
          var b = o[ca]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (S) {
          p ? g.push(S) : p = S;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (p) {
        for (let S of g)
          queueMicrotask(() => {
            throw S;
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
function Xl(t) {
  var e = Xc("template");
  return e.innerHTML = iu(t.replaceAll("<!>", "<!---->")), e.content;
}
function Xr(t, e) {
  var r = (
    /** @type {Effect} */
    rt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(t, e) {
  var r = (e & pl) !== 0, a = (e & bc) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Xl(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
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
      Xr(i, c);
    } else
      Xr(l, l);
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
        Xl(o)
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
      Xr(d, v);
    } else
      Xr(u, u);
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
    return Xr(e, e), e;
  }
}
function In() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = sr();
  return t.append(e, r), Xr(e, r), t;
}
function y(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let Ms = !0;
function O(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[xs] ??= t.nodeValue) && (t[xs] = r, t.nodeValue = `${r}`);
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
        ft({});
        var b = (
          /** @type {ComponentContext} */
          Qt
        );
        o && (b.c = o), s && (a.$$events = s), Ms = l, c = t(g, a) || {}, Ms = !0, vt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), p = (g) => {
      for (var b = 0; b < g.length; b++) {
        var S = g[b];
        if (!v.has(S)) {
          v.add(S);
          var m = su(S);
          for (const M of [e, document]) {
            var w = Ma.get(M);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Ma.set(M, w));
            var E = w.get(S);
            E === void 0 ? (M.addEventListener(S, Ts, { passive: m }), w.set(S, 1)) : w.set(S, E + 1);
          }
        }
      }
    };
    return p(Va(Vl)), Es.add(p), () => {
      for (var g of v)
        for (const m of [e, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Ma.get(m)
          ), S = (
            /** @type {number} */
            b.get(g)
          );
          --S == 0 ? (m.removeEventListener(g, Ts), b.delete(g), b.size === 0 && Ma.delete(m)) : b.set(g, S);
        }
      Es.delete(p), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return fu.set(c, u), c;
}
let fu = /* @__PURE__ */ new WeakMap();
class Gs {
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
            Ws(l, u), u.append(sr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            vn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Ar(l, i, !1)) : i();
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
      tt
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
function V(t, e, r = !1) {
  var a = new Gs(t), s = r ? hr : 0;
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
function As(t, e, r) {
  var a = new Gs(t);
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
    Ar(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Rs(t, Va(o.done)), p.delete(o), p.size === 0 && (t.outrogroups = null);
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
      Vc(d), d.append(u), t.items.clear();
    }
    Rs(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Rs(t, e, r = !0) {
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
      o.f |= Vn;
      const l = document.createDocumentFragment();
      Ws(o, l);
    } else
      vn(e[s], r);
  }
}
var Eo;
function ct(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & hl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(sr());
  }
  var d = null, v = /* @__PURE__ */ qs(() => {
    var M = r();
    return (
      /** @type {V[]} */
      Fs(M) ? M : M == null ? [] : Va(M)
    );
  }), p, g = /* @__PURE__ */ new Map(), b = !0;
  function S(M) {
    (E.effect.f & gn) === 0 && (E.pending.delete(M), E.fallback = d, pu(E, p, l, e, a), d !== null && (p.length === 0 ? (d.f & Vn) === 0 ? Ha(d) : (d.f ^= Vn, ua(d, null, l)) : Ar(d, () => {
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
      tt
    ), A = jl(), K = 0; K < M; K += 1) {
      var X = p[K], D = a(X, K), L = b ? null : i.get(D);
      L ? (L.v && Gr(L.v, X), L.i && Gr(L.i, K), A && C.unskip_effect(L.e)) : (L = gu(
        i,
        b ? l : Eo ??= sr(),
        X,
        D,
        K,
        s,
        e,
        r
      ), b || (L.e.f |= Vn), i.set(D, L)), P.add(D);
    }
    if (M === 0 && o && !d && (b ? d = En(() => o(l)) : (d = En(() => o(Eo ??= sr())), d.f |= Vn)), M > P.size && Qi(), !b)
      if (g.set(C, P), A) {
        for (const [B, Y] of i)
          P.has(B) || C.skip_effect(Y.e);
        C.oncommit(S), C.ondiscard(m);
      } else
        S(C);
    n(v);
  }), E = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function sa(t) {
  for (; t !== null && (t.f & An) === 0; )
    t = t.next;
  return t;
}
function pu(t, e, r, a, s) {
  var o = (a & uc) !== 0, l = e.length, i = t.items, c = sa(t.effect.first), u, d = null, v, p = [], g = [], b, S, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = e[w], S = s(b, w), m = /** @type {EachItem} */
      i.get(S).e, (m.f & Vn) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = e[w], S = s(b, w), m = /** @type {EachItem} */
    i.get(S).e, t.outrogroups !== null)
      for (const L of t.outrogroups)
        L.pending.delete(m), L.done.delete(m);
    if ((m.f & an) !== 0 && (Ha(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Vn) !== 0)
      if (m.f ^= Vn, m === c)
        ua(m, null, r);
      else {
        var E = d ? d.next : c;
        m === t.effect.last && (t.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), dr(t, d, m), dr(t, m, E), ua(m, E, r), d = m, p = [], g = [], c = sa(d.next);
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
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = sa(c.next);
      if (c === null)
        continue;
    }
    (m.f & Vn) === 0 && p.push(m), d = m, c = sa(m.next);
  }
  if (t.outrogroups !== null) {
    for (const L of t.outrogroups)
      L.pending.size === 0 && (Rs(t, Va(L.done)), t.outrogroups?.delete(L));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & an) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & an) === 0 && c !== t.fallback && K.push(c), c = sa(c.next);
    var X = K.length;
    if (X > 0) {
      var D = (a & hl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < X; w += 1)
          K[w].nodes?.a?.measure();
        for (w = 0; w < X; w += 1)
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
  var c = (l & ic) !== 0 ? (l & dc) === 0 ? /* @__PURE__ */ Kc(r, !1, !1) : Lr(r) : null, u = (l & cc) !== 0 ? Lr(s) : null;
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
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & Vn) === 0 ? (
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
function Za(t, e, ...r) {
  var a = new Gs(t);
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
function To(t) {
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
    rt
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
function _r(t, e, r, a) {
  var s = (t & gc) !== 0, o = (t & _c) !== 0, l = s && o, i = (t & mc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = e.inert, v = e.style.overflow, p, g;
  function b() {
    return Zn(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var S = {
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
    rt
  );
  if ((m.nodes.t ??= []).push(S), s && Ms) {
    var w = i;
    if (!w) {
      for (var E = (
        /** @type {Effect | null} */
        m.parent
      ); E && (E.f & hr) !== 0; )
        for (; (E = E.parent) && (E.f & Tn) === 0; )
          ;
      w = !E || (E.f & Nr) !== 0;
    }
    w && Qr(() => {
      nn(() => S.in());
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
    var b = To(d(0, 1));
    g.push(b, b);
  }
  var S = () => 1 - a, m = t.animate(g, { duration: u, fill: "forwards" });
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
          var X = w + E * p(K / A), D = To(d(X, 1 - X));
          P.push(D), C ||= D.overflow === "hidden";
        }
      C && (t.style.overflow = "hidden"), S = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + E * p(L / M);
      }, v && mu(() => {
        if (m.playState !== "running") return !1;
        var L = S();
        return v(L, 1 - L), !0;
      });
    }
    m = t.animate(P, { duration: M, fill: "forwards" }), m.onfinish = () => {
      S = () => a, v?.(a, 1 - a), o();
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
    t: () => S()
  };
}
function Dt(t, e, r) {
  Qr(() => {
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
function Vs(t) {
  return typeof t == "object" ? xu(t) : t ?? "";
}
const Mo = [...` 	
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
          (l === 0 || Mo.includes(a[l - 1])) && (i === a.length || Mo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Ao(t, e = !1) {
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
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += Ao(a)), s && (r += Ao(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Le(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[ws]
  );
  if (l !== r || l === void 0) {
    var i = ku(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[ws] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function ns(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Et(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[ys]
  );
  if (s !== e) {
    var o = Su(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[ys] = e;
  } else a && (Array.isArray(a) ? (ns(t, r?.[0], a[0]), ns(t, r?.[1], a[1], "important")) : ns(t, r, a));
  return a;
}
function da(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!Fs(e))
      return xc();
    for (var a of t.options)
      a.selected = e.includes(Ro(a));
    return;
  }
  for (a of t.options) {
    var s = Ro(a);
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
function Ro(t) {
  return "__value" in t ? t.__value : t.value;
}
const Eu = Symbol("is custom element"), Tu = Symbol("is html"), Mu = Xi ? "progress" : "PROGRESS";
function Fr(t, e) {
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
  s[e] !== (s[e] = r) && (e === "loading" && (t[Vi] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && Ru(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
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
var Po = /* @__PURE__ */ new Map();
function Ru(t) {
  var e = t.getAttribute("is") || t.nodeName, r = Po.get(e);
  if (r) return r;
  Po.set(e, r = []);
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
    if (o = rs(t) ? as(o) : o, r(o), tt !== null && a.add(tt), await gr(), o !== (o = e())) {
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
  nn(e) == null && t.value && (r(rs(t) ? as(t.value) : t.value), tt !== null && a.add(tt)), Ja(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        tt
      );
      if (a.has(o))
        return;
    }
    rs(t) && s === as(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function rs(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function as(t) {
  return t === "" ? null : +t;
}
class Js {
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
          Js.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Pu = /* @__PURE__ */ new Js({
  box: "border-box"
});
function Or(t, e, r) {
  var a = Pu.observe(t, () => r(t[e]));
  Qr(() => (nn(() => r(t[e])), a));
}
function ss(t, e) {
  return t === e || t?.[Tr] === e;
}
function sn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Qt.r
  ), o = (
    /** @type {Effect} */
    rt
  );
  return Qr(() => {
    var l, i;
    return Ja(() => {
      l = i, i = [], nn(() => {
        ss(r(...i), t) || (e(t, ...i), l && ss(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & bs; )
        c = c.parent;
      const u = () => {
        i && ss(r(...i), t) && e(null, ...i);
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
  Ja(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Qr(s), xa(() => {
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
    var p = Tr in t || Gi in t;
    v = Hr(t, e)?.set ?? (p && e in t ? (P) => t[e] = P : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Mc(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = d(), v && (rc(), v(g)));
  var S;
  if (S = () => {
    var P = (
      /** @type {V} */
      t[e]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (r & vc) === 0)
    return S;
  if (v) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, C) {
        return arguments.length > 0 ? ((!C || m || b) && v(C ? S() : P), P) : S();
      })
    );
  }
  var w = !1, E = ((r & fc) !== 0 ? ga : qs)(() => (w = !1, S()));
  o && n(E);
  var M = (
    /** @type {Effect} */
    rt
  );
  return (
    /** @type {() => V} */
    (function(P, C) {
      if (arguments.length > 0) {
        const A = C ? n(E) : o ? gt(P) : P;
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
async function br(t, e) {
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
function Co(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const At = {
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
  counts: (t, e) => Yn("/api/triage/counts", { ...Co(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Yn("/api/triage/files"),
  screen: (t, e = {}) => Yn("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Yn("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => Yn("/api/triage/page", { ...Co(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Yn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => br("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => br("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => br("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => br("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => br("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => br("/api/reveal", { id: t }),
  revealOrigin: (t) => br("/api/reveal", { origin: t }),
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
const Lo = ["B", "KB", "MB", "GB", "TB"];
function _n(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < Lo.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${Lo[r]}`;
}
function nt(t) {
  return (Number(t) || 0).toLocaleString();
}
function Pr(t, e = "long") {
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
const Oo = 2e3, Sn = {
  status: () => er(""),
  drives: () => er("/drives"),
  shots: () => er("/shots"),
  pick: () => er("/pick", {}),
  scan: (t) => er("/scan", t === void 0 ? {} : { source: t }),
  add: () => er("/add", {}),
  stop: () => er("/stop", {}),
  drop: () => er("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += Oo)
      await er("/choose", { [t]: e.slice(r, r + Oo) });
  }
}, Ps = (t) => `/api/import/t/${t.s}.webp`, Fu = (t) => `/api/import/p/${t.s}.webp`, Du = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ya = (t) => Du[t.hint], ei = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Cs = (t) => t ? Pr(t) : "No reliable date";
function qu(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Qa(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Ls = (t, e, r = e + "s") => `${nt(t)} ${t === 1 ? e : r}`, Os = (t, e) => [t && Ls(t, "photo"), e && Ls(e, "video")].filter(Boolean).join(" and "), Ns = "http://www.w3.org/2000/svg", xr = {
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
  ...xr,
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
}, Bu = [
  { dark: "tint", light: "tintLight", base: xr },
  { dark: "sheet", light: "sheetLight", base: ar },
  { dark: "control", light: "controlLight", base: ar },
  { dark: "ink", light: "inkLight", base: ar },
  { dark: "tally", light: "tallyLight", base: ar },
  { dark: "tallyInk", light: "tallyInkLight", base: ar }
], js = /* @__PURE__ */ new Set();
let Ln = { ...ar };
function Hu() {
  return Ln;
}
function os(t) {
  Ln = Uu(t), Zs();
  for (const e of js) e(Ln);
  return Ln;
}
function Ku(t) {
  return js.add(t), () => js.delete(t);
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
function No(t, e) {
  const r = 0.4 + Ut(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Ut(e, 0, 100) / 100) };
}
function jo(t, e) {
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
  const v = [], p = (g, b, S, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let E = Math.atan2(m, S);
    E < 0 && (E += Math.PI * 2);
    const M = Ct(jo(E, r), 3);
    v.push(`rgba(255, 255, 255, ${M}) ${Ct(w / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -o, 0, 1);
  for (const [g, b, S] of Wu)
    for (let m = 0; m <= u; m++) {
      const [w, E] = d[S ? u - m : m];
      p(g * (i + w), b * (c + E), g * w ** (a - 1), -b * E ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ct(jo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Zs() {
  const t = Ln, e = document.documentElement.style, r = No(t.refFresnelRange, t.refFresnelHardness), a = No(t.glareRange, t.glareHardness);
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
function Vu(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Xu = 0.75;
function Ju(t, e, r) {
  const a = t / 2, s = e / 2, o = Ut(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (p, g) => Vu(p - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let p = 0; p <= d; p++) {
    const g = 1 - p / d, b = Math.asin(Ut(g * g, 0, 1)), S = Math.asin(Ut(Math.sin(b) / c, 0, 1));
    v[p] = Math.tan(b - S) * i;
  }
  return (p, g) => {
    const b = Math.max(-u(p, g), Xu);
    if (b >= i) return null;
    const S = v[Math.round(b / i * d)];
    if (S === 0) return null;
    const m = 0.75, w = u(p + m, g) - u(p - m, g), E = u(p, g + m) - u(p, g - m), M = Math.hypot(w, E);
    if (M === 0) return null;
    const P = -S / M;
    return { dx: w * P, dy: E * P };
  };
}
function Zu(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), p = new Float32Array(d);
  let g = 0;
  for (let S = 0; S < o; S++)
    for (let m = 0; m < s; m++) {
      const w = a((m + 0.5) / r, (S + 0.5) / r);
      if (!w) continue;
      const E = S * s + m;
      v[E] = w.dx, p[E] = w.dy;
      const M = Math.hypot(w.dx, w.dy);
      M > g && (g = M);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let S = 0; S < d; S++) {
    const m = S * 4;
    u[m] = 128 + Ut(Math.round(v[S] * b), -127, 127), u[m + 1] = 128 + Ut(Math.round(p[S] * b), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ls = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function is(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ct(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const Qu = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Ir = null, $u = 0;
function ed() {
  if (Ir) return Ir;
  const t = document.createElementNS(Ns, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), Ir = document.createElementNS(Ns, "defs"), t.appendChild(Ir), document.body.appendChild(t), Ir.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Qu}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ir;
}
function qt(t) {
  const e = `glass-refract-${++$u}`, r = document.createElementNS(Ns, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), ed().appendChild(r);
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
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${C.url}" result="map"/>` + is(C.scale * (1 + A), ls[0], "r") + is(C.scale, ls[1], "g") + is(C.scale * (1 - A), ls[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, v();
    const K = getComputedStyle(t).backdropFilter.includes("url(");
    K || (d = "", v()), t.classList.toggle("bends", K), u = c.map((X) => Ln[X]).join(" ");
  }
  function S() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([P]) => {
    const C = P.borderBoxSize?.[0], A = C ? { w: Math.round(C.inlineSize), h: Math.round(C.blockSize) } : { w: Math.round(P.contentRect.width), h: Math.round(P.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, g(), S());
  });
  m.observe(t);
  let w = null;
  function E() {
    w?.removeEventListener("change", E), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", E), S();
  }
  E();
  const M = Ku(() => {
    g(), c.map((P) => Ln[P]).join(" ") !== u ? S() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), M(), m.disconnect(), w.removeEventListener("change", E), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var td = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), nd = /* @__PURE__ */ R("<section><!> <!></section>");
function Qs(t, e) {
  let r = ae(e, "title", 3, ""), a = ae(e, "middle", 3, !1);
  var s = nd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = td(), v = f(d);
      j(() => O(v, r())), y(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = h(l, 2);
  Za(c, () => e.children), Dt(s, (u) => qt?.(u)), j(() => o = Le(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(t, s);
}
var rd = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), ad = /* @__PURE__ */ mn('<path d="m15 25 6.5 6.5L34 18"></path>'), sd = /* @__PURE__ */ mn('<path d="M24 14v13M24 33.5v.1"></path>'), od = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), ld = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), id = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), cd = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), ud = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), dd = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), fd = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function vd(t, e) {
  ft(e, !0);
  const r = (i) => {
    var c = rd(), u = f(c);
    j(
      (d) => {
        ue(c, "title", e.batch.source), O(u, d);
      },
      [() => Qa(e.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ F(() => e.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Os(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && _n(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && nt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && nt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && nt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && nt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && nt(n(s))
    ]
  ].filter((i) => i[1]));
  Qs(t, {
    middle: !0,
    children: (i, c) => {
      var u = fd(), d = Ue(u);
      let v;
      var p = h(f(d));
      {
        var g = (X) => {
          var D = ad();
          y(X, D);
        }, b = (X) => {
          var D = sd();
          y(X, D);
        };
        V(p, (X) => {
          n(a).complete ? X(g) : X(b, -1);
        });
      }
      var S = h(d, 2);
      {
        var m = (X) => {
          var D = od(), L = h(Ue(D), 2), B = h(f(L));
          r(B), y(X, D);
        }, w = (X) => {
          var D = ld(), L = h(Ue(D), 2), B = f(L);
          r(B), y(X, D);
        }, E = (X) => {
          var D = ud(), L = h(Ue(D), 2), B = f(L), Y = h(B);
          r(Y);
          var W = h(Y), te = h(L, 2), ye = f(te);
          ct(ye, 17, () => n(a).problems, (Q) => Q.name + Q.why, (Q, xe) => {
            var fe = id(), se = f(fe), ie = f(se), z = h(se, 2), re = f(z);
            j(() => {
              O(ie, n(xe).name), O(re, n(xe).why);
            }), y(Q, fe);
          });
          var de = h(ye, 2);
          {
            var oe = (Q) => {
              var xe = cd(), fe = f(xe);
              j((se) => O(fe, `and ${se ?? ""} more`), [
                () => nt(n(a).problem_count - n(a).problems.length)
              ]), y(Q, xe);
            };
            V(de, (Q) => {
              n(a).problem_count > n(a).problems.length && Q(oe);
            });
          }
          j(
            (Q) => {
              O(B, `${Q ?? ""} in `), O(W, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ls(n(a).problem_count, "file")]
          ), y(X, D);
        };
        V(S, (X) => {
          n(a).complete ? X(m) : n(a).checked ? X(E, -1) : X(w, 1);
        });
      }
      var M = h(S, 2);
      ct(M, 21, () => n(l), ([X, D]) => X, (X, D) => {
        var L = /* @__PURE__ */ F(() => Er(n(D), 2));
        let B = () => n(L)[0], Y = () => n(L)[1];
        var W = dd(), te = f(W), ye = f(te), de = h(te), oe = f(de);
        j(() => {
          O(ye, B()), O(oe, Y());
        }), y(X, W);
      });
      var P = h(M, 2), C = f(P), A = h(C, 2), K = f(A);
      j(() => {
        v = Le(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), O(K, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", C, function(...X) {
        e.onread?.apply(this, X);
      }), Z("click", A, () => {
        e.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), vt();
}
xt(["click"]);
const hd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
    const [c, u] = hd[t.key] ?? [];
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
function Wa(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var pd = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), gd = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ni(t, e) {
  ft(e, !0);
  let r = ae(e, "items", 19, () => []), a = ae(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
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
  var c = gd();
  Rt("pointerdown", Xt, (d) => n(s) && !n(s).contains(d.target) && a()()), Rt("scroll", Xt, () => a()()), Rt("blur", Xt, () => a()()), Rt("keydown", Xt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, v) => {
    var p = pd(), g = f(p), b = f(g);
    j(() => O(b, n(v).label)), Z("click", p, () => i(n(v))), y(d, p);
  }), sn(c, (d) => _(s, d), () => n(s)), Dt(c, (d) => qt?.(d)), j(() => u = Et(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    ti?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), _r(1, c, () => Ua, () => ({ duration: 140 })), _r(2, c, () => Ua, () => ({ duration: 90 })), y(t, c), vt();
}
xt(["keydown", "contextmenu", "click"]);
var _d = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), md = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function cs(t, e) {
  ft(e, !0);
  let r = ae(e, "no", 3, "Keep reviewing"), a = ae(e, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  yt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = md(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Za(u, () => e.children);
  var d = h(u, 2), v = f(d);
  {
    var p = (m) => {
      var w = _d(), E = f(w);
      j(() => O(E, r())), Z("click", w, function(...M) {
        e.onno?.apply(this, M);
      }), y(m, w);
    };
    V(v, (m) => {
      r() && m(p);
    });
  }
  var g = h(v, 2);
  let b;
  var S = f(g);
  Dt(o, (m) => qt?.(m)), sn(o, (m) => _(s, m), () => n(s)), j(() => {
    ue(o, "aria-label", e.title), O(c, e.title), b = Le(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), O(S, e.yes);
  }), Rt("cancel", o, (m) => {
    m.preventDefault(), e.onno();
  }), Z("click", o, (m) => m.target === n(s) && e.onno()), Z("keydown", o, (m) => m.stopPropagation()), Z("click", g, function(...m) {
    e.onyes?.apply(this, m);
  }), y(t, o), vt();
}
xt(["click", "keydown"]);
const wr = 236, bd = 300, qr = 6, ja = 8, Is = 12, wd = 42, Io = 58, ri = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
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
function yd(t, e) {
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
      if (yr([v], e) < wr * 0.8) {
        o();
        const b = [[]];
        for (const m of d.items)
          yr([{ unit: d, items: b.at(-1) }], e) <= wr && b.push([]), b.at(-1).push(m);
        const S = yr([{ unit: d, items: b[0] }], e);
        b.forEach((m, w) => {
          const E = w === b.length - 1;
          a = zo(r, [{ unit: d, items: m, first: !w, last: E }], a, e, S);
        });
        continue;
      }
      const p = yr(s, e), g = yr([...s, v], e);
      s.length && g < wr && wr / g > p / wr && o(), s.push(v), yr(s, e) <= wr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Yr = (t) => t.unit.items.length > 1;
function si(t, e) {
  return Yr(t) || Yr(e) ? Is : qr;
}
function yr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= qr * (s.items.length - 1) + (Yr(s) ? ja * 2 : 0), o && (r -= si(t[o - 1], s));
    for (const l of s.items) a += ri(l);
  }), a ? r / a : 1 / 0;
}
function zo(t, e, r, a, s = 0) {
  const o = yr(e, a), l = s ? Math.min(o, s) : o <= bd ? o : wr, i = Math.round(l), c = e.some(Yr), { first: u, last: d } = e[0], v = c && u ? wd : 0, p = d ? ja : qr;
  c && t.at(-1)?.panels?.length === 0 && (r += Is - qr);
  const g = [], b = [];
  let S = 0;
  e.forEach((w, E) => {
    E && (S += si(e[E - 1], w));
    const M = Math.round(S);
    if (Yr(w) && (S += ja), w.items.forEach((P, C) => {
      C && (S += qr);
      const A = Math.round(S);
      S += ri(P) * l, g.push({ index: P.index, twin: P.twin, x: A, y: v, w: Math.round(S) - A, h: i });
    }), Yr(w)) {
      S += ja;
      const { g: P, size: C } = w.unit, A = s ? a : Math.round(S) - M;
      b.push({ g: P, size: C, x: M, w: A, h: v + i + p, label: u, last: d });
    }
  });
  const m = v + i + (c ? p : 0);
  return t.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? Is : 0 : qr);
}
function xd(t, e, r) {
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
function kd(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function us(t) {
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
const Sd = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function Fo(t, e, r, a = oi(e)) {
  const s = e.filter((l) => Ia[t].has(l, a, r)), o = ai(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Ed(t) {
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
    let b = c ? 6 : 5, S = 0;
    const m = (Y, W, te) => {
      const ye = [];
      for (let de = 0; de < W; de++)
        for (let oe = de ? 0 : 1; oe * W < Y * (W - de); oe++) {
          const Q = e[b + (S >> 1)] >> ((S++ & 1) << 2) & 15;
          ye.push((Q / 7.5 - 1) * te);
        }
      return ye;
    }, w = m(p, g, i), E = m(3, 3, u * 1.25), M = m(3, 3, d * 1.25), P = p / g, C = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), A = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), K = document.createElement("canvas");
    K.width = C, K.height = A;
    const X = K.getContext("2d", { willReadFrequently: !0 }), D = X.createImageData(C, A), L = [], B = [];
    for (let Y = 0, W = 0; Y < A; Y++)
      for (let te = 0; te < C; te++, W += 4) {
        let ye = s, de = o, oe = l;
        for (let se = 0; se < p; se++) L[se] = Math.cos(Math.PI / C * (te + 0.5) * se);
        for (let se = 0; se < g; se++) B[se] = Math.cos(Math.PI / A * (Y + 0.5) * se);
        for (let se = 0, ie = 0; se < g; se++)
          for (let z = se ? 0 : 1; z * g < p * (g - se); z++, ie++)
            ye += w[ie] * L[z] * B[se] * 2;
        for (let se = 0, ie = 0; se < 3; se++)
          for (let z = se ? 0 : 1; z < 3 - se; z++, ie++) {
            const re = L[z] * B[se] * 2;
            de += E[ie] * re, oe += M[ie] * re;
          }
        const Q = ye - 2 / 3 * de, xe = (3 * ye - Q + oe) / 2, fe = xe - oe;
        D.data[W] = Math.max(0, Math.min(255, Math.round(255 * xe))), D.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), D.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * Q))), D.data[W + 3] = 255;
      }
    return X.putImageData(D, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var Td = /* @__PURE__ */ R("<span> </span>"), Md = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ad = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Rd(t, e) {
  ft(e, !0);
  const r = /* @__PURE__ */ F(() => [
    e.best && "Best",
    Ya(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Ad();
  let s, o;
  var l = f(a), i = f(l), c = h(l, 2);
  ct(c, 20, () => n(r), (g) => g, (g, b) => {
    var S = Td();
    let m;
    var w = f(S);
    j(
      (E) => {
        m = Le(S, 1, "svelte-1q5l86f", null, m, E), O(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Ya(e.shot) })
      ]
    ), y(g, S);
  });
  var u = h(c, 2), d = f(u);
  {
    var v = (g) => {
      var b = Yt("Discard");
      y(g, b);
    }, p = (g) => {
      var b = Md(), S = Ue(b), m = f(S);
      j(() => O(m, e.shot.old ? "Turned down before" : "Discarded")), y(g, b);
    };
    V(d, (g) => {
      e.kept ? g(v) : g(p, -1);
    });
  }
  j(
    (g, b) => {
      s = Le(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ue(a, "data-shot", e.shot.s), ue(a, "data-at", e.box.index), o = Et(a, "", o, g), ue(l, "aria-label", e.shot.files[0]), ue(i, "src", b), ue(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${li(e.shot.th)})` : null
      }),
      () => Ps(e.shot)
    ]
  ), Z("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), Z("click", u, function(...g) {
    e.onflip?.apply(this, g);
  }), y(t, a), vt();
}
xt(["contextmenu", "click"]);
const ii = "photos.theme", ci = "dark";
function ui() {
  return document.documentElement.dataset.theme === "light" ? "light" : ci;
}
function Pd() {
  const t = localStorage.getItem(ii), e = t === "dark" || t === "light" ? t : ci;
  return document.documentElement.dataset.theme = e, e;
}
function di(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(ii, t), t;
}
var Cd = /* @__PURE__ */ mn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ld = /* @__PURE__ */ mn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Od = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function zs(t, e) {
  ft(e, !0);
  let r = /* @__PURE__ */ J(gt(ui()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Od(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Cd();
      y(u, d);
    }, c = (u) => {
      var d = Ld();
      y(u, d);
    };
    V(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), Z("click", s, () => _(r, di(n(r) === "dark" ? "light" : "dark"), !0)), y(t, s), vt();
}
xt(["click"]);
var Nd = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), jd = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function fi(t, e) {
  ft(e, !0);
  let r = ae(e, "children", 3, void 0), a = ae(e, "wide", 3, !1), s = ae(e, "height", 15, 0);
  var o = jd();
  let l;
  var i = f(o), c = f(i), u = f(c), d = h(c, 2), v = f(d);
  {
    var p = (m) => {
      var w = In(), E = Ue(w);
      Za(E, r), y(m, w);
    }, g = (m) => {
      var w = Nd();
      y(m, w);
    };
    V(v, (m) => {
      r() ? m(p) : m(g, -1);
    });
  }
  var b = h(d, 2), S = f(b);
  zs(S, {}), Dt(i, (m) => qt?.(m)), Qr(() => Or(i, "clientHeight", s)), j(() => l = Le(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), y(t, o), vt();
}
xt(["click"]);
var Id = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), zd = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Fd = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Dd = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), qd = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Bd = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Hd = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Kd = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Yd = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Ud(t, e) {
  ft(e, !0);
  const r = 15, a = /* @__PURE__ */ F(() => e.members[e.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? e.group.find((U) => U.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const U = e.members.findIndex((Oe) => Oe.g === n(a).g), we = e.members.filter((Oe) => Oe.g === n(a).g).length, Re = we > r ? e.index : U + Math.floor((we - 1) / 2), je = Math.max(0, Math.min(Re - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(je, je + r).map((Oe, Te) => ({ item: Oe, at: je + Te }));
  }), l = /* @__PURE__ */ F(() => e.members.map((U, we) => ({ item: U, at: we })).filter(({ item: U, at: we }) => Math.abs(we - e.index) < 2 || U.g === n(a).g && Math.abs(we - e.index) < 12));
  let i = /* @__PURE__ */ J(0), c = /* @__PURE__ */ J(0);
  function u(U) {
    if (!U.w || !U.h) return { w: n(i), h: n(c) };
    const we = Math.min(n(i) / U.w, n(c) / U.h);
    return { w: Math.round(U.w * we), h: Math.round(U.h * we) };
  }
  let d = /* @__PURE__ */ J(null);
  yt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ J(null);
  yt(() => {
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var p = Yd(), g = f(p), b = f(g), S = f(b), m = h(b, 2), w = f(m), E = h(m, 2);
  {
    var M = (U) => {
      var we = Id(), Re = f(we);
      j((je) => O(Re, je), [() => Ya(n(a))]), y(U, we);
    }, P = /* @__PURE__ */ F(() => Ya(n(a)));
    V(E, (U) => {
      n(P) && U(M);
    });
  }
  var C = h(E, 4), A = f(C), K = h(C, 2);
  Dt(K, (U) => qt?.(U));
  var X = h(g, 2), D = f(X);
  Dt(D, (U) => qt?.(U));
  var L = h(D, 2);
  let B;
  var Y = f(L);
  ct(Y, 21, () => n(l), ({ item: U, at: we }) => U.s, (U, we) => {
    let Re = () => n(we).item, je = () => n(we).at;
    const Oe = /* @__PURE__ */ F(() => u(Re()));
    var Te = zd();
    let Ce, Ve;
    j(
      (Pe, qe) => {
        ue(Te, "src", Pe), Ce = Le(Te, 1, "svelte-nogjv9", null, Ce, { now: je() === e.index }), Ve = Et(Te, "", Ve, qe);
      },
      [
        () => Fu(Re()),
        () => ({
          width: `${n(Oe).w ?? ""}px`,
          height: `${n(Oe).h ?? ""}px`,
          "background-image": `url(${Ps(Re()) ?? ""})`
        })
      ]
    ), y(U, Te);
  });
  var W = h(Y, 2);
  {
    var te = (U) => {
      var we = Fd();
      y(U, we);
    };
    V(W, (U) => {
      n(s) && U(te);
    });
  }
  var ye = h(L, 2);
  {
    var de = (U) => {
      const we = /* @__PURE__ */ F(() => u(n(s)));
      var Re = Dd(), je = f(Re), Oe = f(je);
      let Te;
      var Ce = h(je, 2), Ve = f(Ce);
      j(
        (Pe) => {
          ue(Oe, "src", `/d/${n(s).s ?? ""}.webp`), Te = Et(Oe, "", Te, {
            width: `${n(we).w ?? ""}px`,
            height: `${n(we).h ?? ""}px`
          }), O(Ve, `Already in your library${Pe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Cs(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(U, Re);
    };
    V(ye, (U) => {
      n(s) && U(de);
    });
  }
  var oe = h(ye, 2);
  Dt(oe, (U) => qt?.(U));
  var Q = h(X, 2), xe = f(Q);
  ct(xe, 21, () => n(o), ({ item: U, at: we }) => U.s, (U, we) => {
    let Re = () => n(we).item, je = () => n(we).at;
    var Oe = qd();
    let Te;
    var Ce = f(Oe);
    j(
      (Ve) => {
        Te = Le(Oe, 1, "small svelte-nogjv9", null, Te, {
          now: je() === e.index,
          out: !e.kept[Re().s],
          linked: je() > 0 && e.members[je() - 1].g === Re().g
        }), ue(Oe, "aria-label", Re().files[0]), ue(Ce, "src", Ve);
      },
      [() => Ps(Re())]
    ), Z("click", Oe, () => e.ongo(je() - e.index)), y(U, Oe);
  }), sn(xe, (U) => _(v, U), () => n(v));
  var fe = h(xe, 2), se = f(fe);
  {
    var ie = (U) => {
      var we = Hd(), Re = f(we);
      {
        var je = (Te) => {
          var Ce = Bd(), Ve = h(Ue(Ce));
          j(() => O(Ve, ` of ${e.group.length ?? ""}`)), y(Te, Ce);
        }, Oe = (Te) => {
          var Ce = Yt();
          j((Ve) => O(Ce, `${Ve ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), y(Te, Ce);
        };
        V(Re, (Te) => {
          e.best ? Te(je) : Te(Oe, -1);
        });
      }
      y(U, we);
    };
    V(se, (U) => {
      e.group.length > 1 && U(ie);
    });
  }
  var z = h(se, 2);
  let re;
  var ke = f(z), ce = h(z, 2), pe = f(ce), Ae = h(pe), Ye = f(Ae), me = h(ce, 2);
  {
    var be = (U) => {
      var we = Kd();
      Z("click", we, function(...Re) {
        e.onbest?.apply(this, Re);
      }), y(U, we);
    };
    V(me, (U) => {
      e.group.length > 1 && U(be);
    });
  }
  Dt(fe, (U) => qt?.(U)), sn(p, (U) => _(d, U), () => n(d)), j(
    (U, we, Re, je) => {
      ue(p, "aria-label", n(a).files[0]), O(S, U), O(w, `${we ?? ""}${Re ?? ""} · ${je ?? ""}`), O(A, `${e.index + 1} of ${e.members.length ?? ""}`), D.disabled = e.index === 0, B = Le(L, 1, "svelte-nogjv9", null, B, { out: !e.kept[n(a).s] }), oe.disabled = e.index === e.members.length - 1, re = Le(z, 1, "state svelte-nogjv9", null, re, { gone: !e.kept[n(a).s] }), O(ke, e.kept[n(a).s] ? "Keeping" : "Discarded"), O(pe, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), O(Ye, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Cs(ei(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => _n(n(a).bytes)
    ]
  ), Rt("cancel", p, (U) => {
    U.preventDefault(), e.onclose();
  }), Rt("wheel", p, (U) => U.preventDefault()), Z("click", K, function(...U) {
    e.onclose?.apply(this, U);
  }), Z("click", D, () => e.ongo(-1)), Or(Y, "clientWidth", (U) => _(i, U)), Or(Y, "clientHeight", (U) => _(c, U)), Z("click", oe, () => e.ongo(1)), Z("click", ce, function(...U) {
    e.onflip?.apply(this, U);
  }), y(t, p), vt();
}
xt(["click"]);
var Wd = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Gd = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Vd = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Xd = /* @__PURE__ */ R("<div><!></div>"), Jd = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Zd = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Qd = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), $d = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), ef = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), tf = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Do = /* @__PURE__ */ R("<li> </li>"), nf = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), rf = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), af = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), sf = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), of = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), lf = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function cf(t, e) {
  ft(e, !0);
  let r = ae(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(gt({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), p = !1, g = /* @__PURE__ */ J(!1), b = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), S = /* @__PURE__ */ J([]), m = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(0), M = /* @__PURE__ */ J(800), P = /* @__PURE__ */ J(56);
  const C = /* @__PURE__ */ F(() => oi(n(s))), A = /* @__PURE__ */ F(() => new Set([...n(C).values()].filter((I) => I.length > 1).map((I) => us(I).s))), K = /* @__PURE__ */ F(() => yd(n(u), n(w))), X = /* @__PURE__ */ F(() => n(K).rows.filter((I) => I.top + I.height > n(E) - a && I.top < n(E) + n(M) + a)), D = /* @__PURE__ */ F(() => {
    const I = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const H of n(s))
      n(o)[H.s] ? (I.keeping += 1, I.bytes += H.bytes, H.k === "video" && (I.videos += 1)) : H.old || (I.discarding += 1);
    return I;
  }), L = /* @__PURE__ */ F(() => Os(n(D).keeping - n(D).videos, n(D).videos)), B = /* @__PURE__ */ F(() => Object.keys(Ia).map((I) => [
    I,
    n(s).reduce((H, _e) => H + (Ia[I].has(_e, n(C), n(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      _(s, Sd((await Sn.shots()).shots)), _(o, Object.fromEntries(n(s).map((I) => [I.s, I.keep])), !0), n(l) ? _(u, Fo(n(c), n(s), n(o))) : await de(te.view ?? n(c)), _(l, !0);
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
  async function de(I) {
    ye();
    const H = I === n(c) && n(l) ? 0 : te[I] ?? 0;
    _(c, I, !0), _(u, Fo(I, n(s), n(o), n(C))), _(d, 0), _(v, p = !1, !0), await gr(), scrollTo(0, H);
  }
  let oe = Promise.resolve();
  function Q(I) {
    for (const [H, _e] of I) n(o)[H] = _e;
    oe = oe.then(async () => {
      try {
        for (const H of [!0, !1]) {
          const _e = I.filter((He) => He[1] === H).map((He) => He[0]);
          _e.length && await Sn.choose(H ? "keep" : "discard", _e);
        }
        _(i, "");
      } catch (H) {
        await Y(), _(i, `That was not saved. ${H.message}`);
      }
    });
  }
  function xe(I) {
    const H = I.filter(([_e, He]) => n(o)[_e.s] !== He).map(([_e, He]) => [_e.s, He]);
    return H.length ? (_(S, [
      ...n(S),
      H.map(([_e, He]) => [_e, !He])
    ]), Q(H), !0) : !1;
  }
  function fe() {
    const I = n(S).at(-1);
    if (!I) return;
    _(S, n(S).slice(0, -1)), Q(I);
    const H = n(u).findIndex((_e) => _e.s === I[0][0]);
    H >= 0 && ke(H);
  }
  const se = (I, H) => xe(n(C).get(I).map((_e) => [_e, H]));
  function ie(I) {
    const H = us(n(C).get(I));
    xe(n(C).get(I).map((_e) => [_e, _e === H])), n(g) && n(u).includes(H) && ke(n(u).indexOf(H));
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
    const _e = n(P) + 30;
    H.top < scrollY ? scrollTo({ top: H.top - 12 }) : H.top + H.height + _e > scrollY + innerHeight - 90 && scrollTo({ top: H.top + H.height + _e - innerHeight + 90 });
  }
  const ce = (I) => n(K).rows.find((H) => H.tiles?.some((_e) => _e.index === I));
  function pe() {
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
    const H = I.key.length === 1 ? I.key.toLowerCase() : I.key, _e = n(u)[n(d)];
    if (I.ctrlKey) {
      if (H !== "z") return;
      fe();
    } else if (H === "Escape") _(g, !1);
    else if (H === "?") _(b, "keys");
    else if (H === "u") fe();
    else {
      if ((H === "Enter" || H === " ") && I.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (me.has(H)) {
        if (!n(g) && !pe()) ke(U());
        else if (n(g) && (H === "ArrowUp" || H === "ArrowDown"))
          ke(kd(n(u), n(d), H === "ArrowDown" ? 1 : -1));
        else if (H.startsWith("Arrow")) ke(xd(n(K).rows, n(d), H));
        else if (H === "Enter" || H === " ")
          _(g, !n(g)), _(v, !0);
        else if (H === "a") se(_e.g, !0);
        else if (H === "b") ie(_e.g);
        else if (H === "k") xe([[_e, !0]]);
        else if ((H === "x" || H === "Delete") && I.shiftKey) se(_e.g, !1);
        else if (H === "x" || H === "Delete") {
          const He = n(o)[_e.s];
          xe([[_e, !He]]), He && n(g) && ke(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !I.ctrlKey && H.length === 1 && _(v, p, !0), I.preventDefault();
  }
  const me = /* @__PURE__ */ new Set([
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
  function be(I) {
    const H = I.filter((_e) => n(u)[_e].k === "video").length;
    return Os(I.length - H, H);
  }
  function U() {
    return n(K).rows.find((H) => H.tiles?.some((_e) => _e.index !== void 0) && H.top >= scrollY)?.tiles.find((H) => H.index !== void 0).index ?? 0;
  }
  function we(I) {
    const H = n(C).get(I.g), _e = H.filter(($e) => n(o)[$e.s]), He = I.size < H.length ? `${I.size} of ${H.length} alike` : `${H.length} alike`;
    return {
      several: H.length > 1,
      says: H.length > 1 ? He : "Like one you have",
      twin: H.length > 1 && H.some(($e) => $e.twin) ? "and like one you have" : "",
      keeping: _e.length < H.length ? `keeping ${_e.length ? nt(_e.length) : "none"}` : "",
      best: _e.length === 1 && _e[0] === us(H),
      all: _e.length === H.length,
      none: !_e.length
    };
  }
  var Re = lf();
  Rt("keydown", Xt, Ye), Rt("pagehide", Xt, ye);
  var je = Ue(Re);
  fi(je, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(I) {
      _(P, I, !0);
    },
    children: (I, H) => {
      var _e = In(), He = Ue(_e);
      ct(He, 17, () => n(B), ([$e, ut]) => $e, ($e, ut) => {
        var ne = /* @__PURE__ */ F(() => Er(n(ut), 2));
        let he = () => n(ne)[0], Ee = () => n(ne)[1];
        var Be = In(), De = Ue(Be);
        {
          var Me = (Se) => {
            var Ie = Wd();
            let We;
            var it = f(Ie), Xe = h(it), Ke = f(Xe);
            j(
              (Je) => {
                We = Le(Ie, 1, "menu", null, We, { on: n(c) === he() }), ue(Ie, "aria-pressed", n(c) === he()), O(it, `${Ia[he()].label ?? ""} `), O(Ke, Je);
              },
              [() => nt(Ee())]
            ), Z("click", Ie, () => de(he())), y(Se, Ie);
          };
          V(De, (Se) => {
            (Ee() || he() === "all" || he() === n(c)) && Se(Me);
          });
        }
        y($e, Be);
      }), y(I, _e);
    },
    $$slots: { default: !0 }
  });
  var Oe = h(je, 2);
  let Te;
  var Ce = f(Oe);
  let Ve;
  ct(Ce, 21, () => n(X), (I) => I.top, (I, H) => {
    var _e = In(), He = Ue(_e);
    {
      var $e = (ne) => {
        var he = Zd();
        let Ee;
        var Be = f(he);
        ct(Be, 17, () => n(H).panels, (Me) => Me.x, (Me, Se) => {
          var Ie = Xd();
          let We, it;
          var Xe = f(Ie);
          {
            var Ke = (Je) => {
              const at = /* @__PURE__ */ F(() => we(n(Se)));
              var dt = Vd(), Tt = Ue(dt), Mt = f(Tt), Ht = f(Mt), Ot = h(Mt, 2);
              {
                var Gt = (T) => {
                  var q = Yt();
                  j((k) => O(q, k), [
                    () => [n(at).twin, n(at).keeping].filter(Boolean).join(", ")
                  ]), y(T, q);
                };
                V(Ot, (T) => {
                  n(Se).w > 480 && T(Gt);
                });
              }
              var kt = h(Tt, 2);
              {
                var Nt = (T) => {
                  var q = Gd(), k = Ue(q), N = h(k, 2), $ = h(N, 2);
                  j(() => {
                    k.disabled = n(at).best, N.disabled = n(at).all, $.disabled = n(at).none;
                  }), Z("click", k, () => ie(n(Se).g)), Z("click", N, () => se(n(Se).g, !0)), Z("click", $, () => se(n(Se).g, !1)), y(T, q);
                };
                V(kt, (T) => {
                  n(at).several && T(Nt);
                });
              }
              j(() => O(Ht, n(at).says)), y(Je, dt);
            };
            V(Xe, (Je) => {
              n(Se).label && Je(Ke);
            });
          }
          j(() => {
            We = Le(Ie, 1, "panel svelte-1bn1j5r", null, We, { first: n(Se).label, last: n(Se).last }), it = Et(Ie, "", it, {
              left: `${n(Se).x ?? ""}px`,
              width: `${n(Se).w ?? ""}px`,
              height: `${n(Se).h ?? ""}px`
            });
          }), y(Me, Ie);
        });
        var De = h(Be, 2);
        ct(De, 17, () => n(H).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, Se) => {
          var Ie = In(), We = Ue(Ie);
          {
            var it = (Ke) => {
              var Je = Jd();
              let at;
              var dt = f(Je);
              j(() => {
                at = Et(Je, "", at, {
                  left: `${n(Se).x ?? ""}px`,
                  top: `${n(Se).y ?? ""}px`,
                  width: `${n(Se).w ?? ""}px`,
                  height: `${n(Se).h ?? ""}px`
                }), ue(dt, "src", `/t/${n(Se).twin.s ?? ""}.webp`);
              }), y(Ke, Je);
            }, Xe = (Ke) => {
              const Je = /* @__PURE__ */ F(() => n(u)[n(Se).index]);
              {
                let at = /* @__PURE__ */ F(() => n(A).has(n(Je).s)), dt = /* @__PURE__ */ F(() => n(v) && n(d) === n(Se).index);
                Rd(Ke, {
                  get shot() {
                    return n(Je);
                  },
                  get box() {
                    return n(Se);
                  },
                  get kept() {
                    return n(o)[n(Je).s];
                  },
                  get best() {
                    return n(at);
                  },
                  get focused() {
                    return n(dt);
                  },
                  onopen: () => z(n(Se).index),
                  onflip: () => xe([[n(Je), !n(o)[n(Je).s]]]),
                  onmenu: (Tt) => {
                    Tt.preventDefault(), _(d, n(Se).index, !0), _(m, { x: Tt.clientX, y: Tt.clientY, shot: n(Je) });
                  }
                });
              }
            };
            V(We, (Ke) => {
              n(Se).twin ? Ke(it) : Ke(Xe, -1);
            });
          }
          y(Me, Ie);
        }), j(() => Ee = Et(he, "", Ee, {
          top: `${n(H).top ?? ""}px`,
          height: `${n(H).height ?? ""}px`
        })), y(ne, he);
      }, ut = (ne) => {
        var he = Qd();
        let Ee;
        var Be = f(he), De = h(Be), Me = f(De);
        j(
          (Se, Ie) => {
            Ee = Et(he, "", Ee, { top: `${n(H).top ?? ""}px` }), O(Be, `${Se ?? ""} `), O(Me, Ie);
          },
          [
            () => Cs(n(H).day),
            () => be(n(H).indices)
          ]
        ), y(ne, he);
      };
      V(He, (ne) => {
        n(H).tiles ? ne($e) : ne(ut, -1);
      });
    }
    y(I, _e);
  });
  var Pe = h(Ce, 2);
  {
    var qe = (I) => {
      var H = $d(), _e = f(H);
      j(() => O(_e, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(I, H);
    };
    V(Pe, (I) => {
      n(l) && !n(u).length && I(qe);
    });
  }
  var Qe = h(Oe, 2);
  {
    var lt = (I) => {
      var H = tf(), _e = f(H);
      {
        var He = (Ke) => {
          var Je = ef(), at = f(Je);
          j(() => O(at, n(i) || r())), y(Ke, Je);
        };
        V(_e, (Ke) => {
          (n(i) || r()) && Ke(He);
        });
      }
      var $e = h(_e, 2), ut = f($e);
      let ne;
      var he = h(f(ut)), Ee = f(he), Be = h(he, 4);
      let De;
      var Me = f(Be), Se = h(ut, 2), Ie = h(Se, 2), We = h(Ie, 2), it = h(We, 2), Xe = f(it);
      Dt($e, (Ke) => qt?.(Ke)), j(
        (Ke, Je, at) => {
          ne = Et(ut, "", ne, Ke), O(Ee, Je), De = Le(Be, 1, "svelte-1bn1j5r", null, De, { some: n(D).discarding }), O(Me, at), We.disabled = !n(S).length, it.disabled = !n(l), O(Xe, n(L) ? `Add ${n(L)}` : "Finish");
        },
        [
          () => ({ "--digits": `${nt(n(s).length).length ?? ""}ch` }),
          () => nt(n(D).keeping),
          () => nt(n(D).discarding)
        ]
      ), Z("click", Se, () => _(b, "cancel")), Z("click", Ie, () => _(b, "keys")), Z("click", We, fe), Z("click", it, () => _(b, "add")), y(I, H);
    };
    V(Qe, (I) => {
      (n(l) || n(i)) && I(lt);
    });
  }
  var G = h(Qe, 2);
  {
    var ve = (I) => {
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
    V(G, (I) => {
      n(m) && I(ve);
    });
  }
  var ze = h(G, 2);
  {
    var Fe = (I) => {
      const H = /* @__PURE__ */ F(() => n(C).get(n(u)[n(d)].g));
      {
        let _e = /* @__PURE__ */ F(() => n(A).has(n(u)[n(d)].s));
        Ud(I, {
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
            return n(_e);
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
    V(ze, (I) => {
      n(g) && n(u)[n(d)] && I(Fe);
    });
  }
  var et = h(ze, 2);
  {
    var ht = (I) => {
      {
        let H = /* @__PURE__ */ F(() => n(L) ? `Add ${n(L)}?` : "Finish without adding any?"), _e = /* @__PURE__ */ F(() => n(L) ? `Add ${n(L)}` : "Finish");
        cs(I, {
          get title() {
            return n(H);
          },
          get yes() {
            return n(_e);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await oe, e.onadd();
          },
          children: (He, $e) => {
            var ut = nf(), ne = f(ut);
            {
              var he = (Ie) => {
                var We = Do(), it = f(We);
                j((Xe) => O(it, `${Xe ?? ""} will be copied into the library.`), [() => _n(n(D).bytes)]), y(Ie, We);
              };
              V(ne, (Ie) => {
                n(L) && Ie(he);
              });
            }
            var Ee = h(ne, 2);
            {
              var Be = (Ie) => {
                var We = Do(), it = f(We);
                j((Xe) => O(it, `The ${Xe ?? ""} discarded will be remembered as turned down.`), [() => nt(n(D).discarding)]), y(Ie, We);
              };
              V(Ee, (Ie) => {
                n(D).discarding && Ie(Be);
              });
            }
            var De = h(Ee, 2), Me = h(f(De)), Se = f(Me);
            j(
              (Ie) => {
                ue(Me, "title", e.batch.source), O(Se, Ie);
              },
              [() => Qa(e.batch.source)]
            ), y(He, ut);
          },
          $$slots: { default: !0 }
        });
      }
    }, bt = (I) => {
      cs(I, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (H, _e) => {
          var He = rf();
          y(H, He);
        },
        $$slots: { default: !0 }
      });
    }, Bt = (I) => {
      cs(I, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (H, _e) => {
          var He = of(), $e = Ue(He);
          ct(
            $e,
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
            ([ut, ne]) => ut,
            (ut, ne) => {
              var he = /* @__PURE__ */ F(() => Er(ne, 2));
              let Ee = () => n(he)[0], Be = () => n(he)[1];
              var De = sf(), Me = Ue(De);
              ct(Me, 20, () => Ee().split(" "), (We) => We, (We, it) => {
                var Xe = af(), Ke = f(Xe);
                j(() => O(Ke, it)), y(We, Xe);
              });
              var Se = h(Me, 2), Ie = f(Se);
              j(() => O(Ie, Be())), y(ut, De);
            }
          ), y(H, He);
        },
        $$slots: { default: !0 }
      });
    };
    V(et, (I) => {
      n(b) === "add" ? I(ht) : n(b) === "cancel" ? I(bt, 1) : n(b) === "keys" && I(Bt, 2);
    });
  }
  j(() => {
    Te = Et(Oe, "", Te, { "padding-top": `${n(P) + 30}px` }), Ve = Et(Ce, "", Ve, { height: `${n(K).height ?? ""}px` });
  }), Cu("y", () => n(E), (I) => _(E, I, !0)), $l("innerHeight", (I) => _(M, I, !0)), Z("pointermove", Ce, Ae), Or(Ce, "clientWidth", (I) => _(w, I)), y(t, Re), vt();
}
xt(["click", "pointermove"]);
var uf = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), df = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), ff = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), vf = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function hf(t, e) {
  ft(e, !0);
  let r = ae(e, "error", 3, ""), a = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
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
  Qs(t, {
    title: "Where are the new photos?",
    children: (p, g) => {
      var b = vf(), S = h(Ue(b), 2);
      ct(
        S,
        17,
        () => n(s) ?? [],
        (L) => L.path,
        (L, B) => {
          var Y = uf(), W = h(f(Y), 2), te = f(W), ye = f(te), de = h(te, 2), oe = f(de), Q = h(W, 2), xe = f(Q);
          j(
            (fe, se) => {
              Y.disabled = !!n(l), ue(Y, "title", n(B).path), O(ye, n(B).label || "Card"), O(oe, `${fe ?? ""} · ${se ?? ""} on it`), O(xe, n(l) === n(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => Qa(n(B).path, 40),
              () => _n(n(B).used)
            ]
          ), Z("click", Y, () => v(n(B).path)), y(L, Y);
        },
        (L) => {
          var B = df(), Y = f(B);
          j(() => O(Y, n(s) ? "Put a card in and it will show up here." : "")), y(L, B);
        }
      );
      var m = h(S, 2), w = h(f(m), 2), E = f(w);
      kl(E);
      var M = h(E, 2), P = f(M), C = h(M, 2);
      let A;
      var K = f(C);
      sn(C, (L) => _(c, L), () => n(c));
      var X = h(m, 2);
      {
        var D = (L) => {
          var B = ff(), Y = f(B);
          j(() => O(Y, n(i) || r())), y(L, B);
        };
        V(X, (L) => {
          (n(i) || r()) && L(D);
        });
      }
      j(
        (L, B) => {
          ue(E, "title", n(a)), M.disabled = n(o), O(P, n(o) ? "Choosing…" : "Choose…"), A = Le(C, 1, "menu", null, A, L), C.disabled = B, O(K, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Rt("submit", m, (L) => {
        L.preventDefault(), v(n(a));
      }), Ql(E, () => n(a), (L) => _(a, L)), Z("click", M, d), y(p, b);
    },
    $$slots: { default: !0 }
  }), vt();
}
xt(["click"]);
var pf = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), gf = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), _f = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), mf = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), bf = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), wf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), yf = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), xf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), kf = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Sf = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ef(t, e) {
  ft(e, !0);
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
  ], s = /* @__PURE__ */ F(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(c) ? _n(b) : nt(b), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ F(() => n(d) > 0.05 ? qu(n(l).left) : ""), p = /* @__PURE__ */ F(() => a.filter(([b]) => b === "new" || e.batch?.counts[b])), g = /* @__PURE__ */ F(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ F(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Qs(t, {
      get title() {
        return n(b);
      },
      children: (S, m) => {
        var w = Sf(), E = Ue(w), M = f(E), P = h(E, 2);
        {
          var C = (A) => {
            var K = kf(), X = Ue(K);
            As(X, () => n(i), (fe) => {
              var se = pf();
              let ie;
              var z = f(se);
              let re;
              j(
                (ke) => {
                  ie = Le(se, 1, "track svelte-1p70u5a", null, ie, { unknown: e.running && !n(d) }), ue(se, "aria-label", r[n(o)[n(i)]]), ue(se, "aria-valuenow", ke), re = Et(z, "", re, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(fe, se);
            });
            var D = h(X, 2), L = f(D), B = f(L), Y = h(L, 2), W = f(Y), te = h(D, 2);
            ct(te, 22, () => n(o), (fe) => fe, (fe, se, ie) => {
              var z = _f();
              let re;
              var ke = f(z), ce = f(ke);
              {
                var pe = (Ye) => {
                  var me = gf();
                  y(Ye, me);
                };
                V(ce, (Ye) => {
                  n(ie) < n(i) && Ye(pe);
                });
              }
              var Ae = h(ke);
              j(() => {
                ue(z, "aria-current", n(ie) === n(i) ? "step" : void 0), re = Le(z, 1, "svelte-1p70u5a", null, re, {
                  done: n(ie) < n(i),
                  now: n(ie) === n(i),
                  still: !e.running
                }), O(Ae, ` ${r[se] ?? ""}`);
              }), y(fe, z);
            });
            var ye = h(te, 2);
            {
              var de = (fe) => {
                var se = bf(), ie = f(se), z = f(ie), re = f(z), ke = h(z), ce = f(ke), pe = h(ie, 2);
                ct(pe, 17, () => n(p), ([Ae, Ye]) => Ae, (Ae, Ye) => {
                  var me = /* @__PURE__ */ F(() => Er(n(Ye), 2));
                  let be = () => n(me)[0], U = () => n(me)[1];
                  var we = mf(), Re = f(we), je = f(Re), Oe = h(Re), Te = f(Oe);
                  j(
                    (Ce) => {
                      Le(we, 1, Vs(be()), "svelte-1p70u5a"), O(je, Ce), O(Te, U());
                    },
                    [
                      () => e.batch?.files ? nt(e.batch.counts[be()] ?? 0) : "–"
                    ]
                  ), y(Ae, we);
                }), j(
                  (Ae, Ye) => {
                    O(re, Ae), O(ce, `found${Ye ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? nt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${_n(e.batch.bytes)}` : ""
                  ]
                ), y(fe, se);
              };
              V(ye, (fe) => {
                n(s) || fe(de);
              });
            }
            var oe = h(ye, 2);
            {
              var Q = (fe) => {
                var se = wf(), ie = h(f(se), 2);
                Z("click", ie, function(...z) {
                  e.onstop?.apply(this, z);
                }), y(fe, se);
              }, xe = (fe) => {
                var se = xf(), ie = f(se);
                let z;
                var re = f(ie), ke = h(ie, 2);
                {
                  var ce = (Ae) => {
                    var Ye = yf();
                    Z("click", Ye, function(...me) {
                      e.oncancel?.apply(this, me);
                    }), y(Ae, Ye);
                  };
                  V(ke, (Ae) => {
                    n(s) || Ae(ce);
                  });
                }
                var pe = h(ke, 2);
                j(
                  (Ae) => {
                    z = Le(ie, 1, "svelte-1p70u5a", null, z, Ae), O(re, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Z("click", pe, function(...Ae) {
                  e.oncontinue?.apply(this, Ae);
                }), y(fe, se);
              };
              V(oe, (fe) => {
                e.running ? fe(Q) : fe(xe, -1);
              });
            }
            j(
              (fe) => {
                O(B, `${fe ?? ""} `), O(W, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(A, K);
          };
          V(P, (A) => {
            e.running !== "drop" && A(C);
          });
        }
        j(
          (A) => {
            ue(E, "title", e.batch?.source), O(M, `${A ?? ""} `);
          },
          [
            () => e.batch ? Qa(e.batch.source, 72) : ""
          ]
        ), y(S, w);
      },
      $$slots: { default: !0 }
    });
  }
  vt();
}
xt(["click"]);
var Tf = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Mf = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Af = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Rf(t, e) {
  ft(e, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(gt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), i = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      _(r, await Sn.status(), !0), _(a, "");
    } catch (S) {
      _(a, S.message, !0);
    }
  }
  async function u(S) {
    try {
      await S(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  yt(() => {
    const S = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = S ? `${S}…` : m ?? "Add photos";
  }), hn(() => {
    let S = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), S = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(S);
  });
  function d() {
    _(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = In(), p = Ue(v);
  {
    var g = (S) => {
      {
        let m = /* @__PURE__ */ F(() => n(r).error || n(a));
        cf(S, {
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
    }, b = (S) => {
      var m = Af(), w = Ue(m);
      fi(w, {});
      var E = h(w, 2), M = f(E);
      {
        var P = (D) => {
          var L = Tf(), B = f(L);
          j(() => O(B, n(a) || "Loading…")), y(D, L);
        }, C = (D) => {
          var L = Mf();
          y(D, L);
        }, A = (D) => {
          {
            let L = /* @__PURE__ */ F(() => n(a) || n(r).error);
            hf(D, {
              onscan: (B) => u(() => Sn.scan(B)),
              get error() {
                return n(L);
              }
            });
          }
        }, K = (D) => {
          vd(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, X = (D) => {
          {
            let L = /* @__PURE__ */ F(() => n(i) === "start" ? null : n(l)), B = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Ef(D, {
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
        V(M, (D) => {
          n(r) === null ? D(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(A, 2) : n(i) === "done" && !n(r).running ? D(K, 3) : D(X, -1) : D(C, 1);
        });
      }
      y(S, m);
    };
    V(p, (S) => {
      n(i) === "review" && !n(r).running ? S(g) : S(b, -1);
    });
  }
  y(t, v), vt();
}
const Jr = "G:\\photos", qo = [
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
      value: e ? `${Jr}\\${e}\\${t.key}` : `${Jr}\\${t.key}`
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
  const r = t.slice(0, e), a = Jr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function $s(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Pf(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Bo = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ga(t) {
  const { column: e, op: r, value: a } = t;
  if (e in Bo)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Bo[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Cf(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function hi(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Cf(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Pa = (t, e = rn, r = rn, a = rn, s = rn) => {
  var o = Lf(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), v = h(u, 2), p = f(v);
  j(
    (g, b) => {
      Le(l, 1, Vs(e()), "svelte-1vgp6n7"), O(i, r()), O(d, g), O(p, b);
    },
    [
      () => a() === void 0 ? "…" : nt(a()),
      () => a() === void 0 ? "" : _n(s())
    ]
  ), y(t, o);
};
var Lf = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Of = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Nf(t, e) {
  ft(e, !0);
  let r = ae(e, "counts", 3, null), a = ae(e, "files", 3, null), s = ae(e, "filesAt", 3, null), o = ae(e, "stale", 3, !1), l = ae(e, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => a() === "loading");
  var c = Of(), u = f(c);
  let d;
  var v = h(f(u), 2), p = f(v);
  Pa(p, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = h(p, 2);
  Pa(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = h(u, 2), S = h(f(b), 2), m = f(S);
  let w;
  var E = f(m);
  Pa(E, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var M = h(E, 2);
  Pa(M, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = h(m, 2), C = f(P), A = h(S, 2);
  let K;
  var X = f(A);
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
    V(X, (W) => {
      n(i) ? W(D) : o() ? W(L, 1) : a() ? W(B, 2) : W(Y, -1);
    });
  }
  j(() => {
    d = Le(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = Le(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || n(i) }), P.disabled = n(i), O(C, n(i) ? "Counting…" : "Recount"), K = Le(A, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Z("click", P, function(...W) {
    e.onfiles?.apply(this, W);
  }), y(t, c), vt();
}
xt(["click"]);
let Ho = "";
var jf = /* @__PURE__ */ R('<span class="badge"> </span>'), If = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), zf = /* @__PURE__ */ R('<button class="link">Clear</button>'), Ff = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Df = /* @__PURE__ */ R('<span class="n"> </span>'), qf = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Bf = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), Hf = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Kf = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Yf(t, e) {
  ft(e, !0);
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
  let c = /* @__PURE__ */ J(gt(Ho)), u = /* @__PURE__ */ J("");
  const d = (C) => a()[C] ?? [], v = /* @__PURE__ */ F(() => r().find((C) => C.name === n(c)) ?? r().find((C) => d(C.name).length > 0) ?? r().find((C) => C.options.length > 3) ?? // a list worth a look
  r()[0]), p = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ F(() => (n(v)?.options ?? []).filter((C) => n(p).every((A) => C.label.toLowerCase().includes(A))));
  function b(C) {
    _(c, Ho = C, !0), _(u, "");
  }
  function S(C) {
    C.key !== "Escape" || !n(u) || (C.preventDefault(), C.stopPropagation(), _(u, ""));
  }
  function m(C) {
    const A = d(n(v).name);
    s()(n(v).name, A.includes(C) ? A.filter((K) => K !== C) : [...A, C]);
  }
  var w = Kf(), E = f(w);
  ct(E, 23, r, (C) => C.name, (C, A, K, X) => {
    const D = /* @__PURE__ */ F(() => d(n(A).name).length);
    var L = If();
    let B;
    var Y = f(L), W = f(Y), te = h(Y, 2);
    {
      var ye = (de) => {
        var oe = jf(), Q = f(oe);
        j(() => O(Q, n(D))), y(de, oe);
      };
      V(te, (de) => {
        n(D) && de(ye);
      });
    }
    j(
      (de) => {
        B = Le(L, 1, "item kind svelte-19tg5h7", null, B, de), ue(L, "aria-selected", n(A) === n(v)), ue(L, "data-current", n(A) === n(v)), O(W, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(v),
          starts: i(n(K))
        })
      ]
    ), Z("click", L, () => b(n(A).name)), y(C, L);
  });
  var M = h(E, 2);
  {
    var P = (C) => {
      var A = Hf(), K = f(A), X = f(K), D = f(X), L = h(X, 2);
      {
        var B = (de) => {
          var oe = zf();
          Z("click", oe, () => s()(n(v).name, [])), y(de, oe);
        }, Y = /* @__PURE__ */ F(() => d(n(v).name).length);
        V(L, (de) => {
          n(Y) && de(B);
        });
      }
      var W = h(K, 2);
      {
        var te = (de) => {
          var oe = Ff();
          j(() => ue(oe, "aria-label", `Search ${n(v).title ?? ""}`)), Z("keydown", oe, S), Ql(oe, () => n(u), (Q) => _(u, Q)), y(de, oe);
        };
        V(W, (de) => {
          n(v).options.length > o && de(te);
        });
      }
      var ye = h(W, 2);
      ct(
        ye,
        21,
        () => n(g),
        (de) => de.value,
        (de, oe) => {
          const Q = /* @__PURE__ */ F(() => d(n(v).name).includes(n(oe).value));
          var xe = qf();
          let fe;
          var se = h(f(xe), 2), ie = f(se), z = h(se, 2);
          {
            var re = (ke) => {
              var ce = Df(), pe = f(ce);
              j((Ae) => O(pe, Ae), [() => nt(n(oe).count)]), y(ke, ce);
            };
            V(z, (ke) => {
              n(oe).count !== null && ke(re);
            });
          }
          j(() => {
            fe = Le(xe, 1, "item", null, fe, { on: n(Q) }), ue(xe, "aria-checked", n(Q)), ue(xe, "title", n(oe).label), O(ie, n(oe).label);
          }), Z("click", xe, () => m(n(oe).value)), y(de, xe);
        },
        (de) => {
          var oe = Bf(), Q = f(oe);
          j((xe) => O(Q, xe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(de, oe);
        }
      ), j(() => {
        ue(A, "aria-label", n(v).title), O(D, n(v).title);
      }), y(C, A);
    };
    V(M, (C) => {
      n(v) && C(P);
    });
  }
  y(t, w), vt();
}
xt(["click", "keydown"]);
var Uf = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ca(t, e) {
  ft(e, !0);
  let r = ae(e, "left", 3, 0), a = /* @__PURE__ */ J(null);
  hn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Uf();
  let o;
  var l = f(s);
  Za(l, () => e.children), sn(s, (i) => _(a, i), () => n(a)), Dt(s, (i) => qt?.(i)), j(() => {
    ue(s, "aria-label", e.label), o = Et(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    ti?.apply(this, i);
  }), _r(1, s, () => Ua, () => ({ duration: 180 })), _r(2, s, () => Ua, () => ({ duration: 110 })), y(t, s), vt();
}
xt(["keydown"]);
const pi = "photos.stack", eo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ds = { on: !0, look: eo[0].value, level: null };
function Wf(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...ds };
  }
  return e === null || typeof e != "object" ? { ...ds } : {
    on: e.on !== !1,
    look: eo.some((r) => r.value === e.look) ? e.look : ds.look,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function Gf() {
  return Wf(localStorage.getItem(pi));
}
function Ko({ on: t, look: e, level: r }) {
  const a = { on: t, look: e, level: r };
  return localStorage.setItem(pi, JSON.stringify(a)), a;
}
function Vf(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function Yo(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Xf = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Jf = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Zf = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Qf = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), $f = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), ev = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), tv = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function nv(t, e) {
  ft(e, !0);
  let r = ae(e, "offered", 3, null), a = ae(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(e, "none", 3, !1), o = ae(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), i = /* @__PURE__ */ F(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(M) {
    const P = { ...e.stacking, ...M };
    a().photos > 0 ? _(c, P, !0) : o()(P);
  }
  function d(M) {
    M !== n(i) && u({ level: M === r().default ? null : M });
  }
  var v = tv(), p = f(v), g = h(f(p), 2);
  let b;
  var S = h(p, 2);
  {
    var m = (M) => {
      var P = $f(), C = Ue(P), A = h(f(C), 2);
      ct(A, 21, () => eo, (B) => B.value, (B, Y) => {
        var W = Xf();
        let te;
        var ye = f(W), de = h(ye);
        j(() => {
          te = Le(W, 1, "look svelte-qfl0n1", null, te, { on: e.stacking.look === n(Y).value }), ue(W, "aria-checked", e.stacking.look === n(Y).value), Le(ye, 1, `mini ${n(Y).value ?? ""}`, "svelte-qfl0n1"), O(de, ` ${n(Y).label ?? ""}`);
        }), Z("click", W, () => o()({ ...e.stacking, look: n(Y).value })), y(B, W);
      });
      var K = h(C, 2);
      {
        var X = (B) => {
          var Y = Zf(), W = h(f(Y), 2);
          ct(W, 21, () => n(l), (te) => te.value, (te, ye) => {
            var de = Jf();
            let oe;
            var Q = f(de);
            j(() => {
              oe = Le(de, 1, "segment svelte-qfl0n1", null, oe, { on: n(ye).value === n(i) }), ue(de, "aria-checked", n(ye).value === n(i)), O(Q, n(ye).label);
            }), Z("click", de, () => d(n(ye).value)), y(te, de);
          }), y(B, Y);
        };
        V(K, (B) => {
          n(l).length && B(X);
        });
      }
      var D = h(K, 2);
      {
        var L = (B) => {
          var Y = Qf();
          y(B, Y);
        };
        V(D, (B) => {
          s() && B(L);
        });
      }
      y(M, P);
    };
    V(S, (M) => {
      e.stacking.on && M(m);
    });
  }
  var w = h(S, 2);
  {
    var E = (M) => {
      var P = ev(), C = f(P), A = f(C), K = h(C, 2), X = f(K), D = h(X, 2);
      j(
        (L) => O(A, `This clears your selection of ${L ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => nt(a().photos)]
      ), Z("click", X, () => _(c, null)), Z("click", D, () => {
        const L = n(c);
        _(c, null), o()(L);
      }), y(M, P);
    };
    V(w, (M) => {
      n(c) && M(E);
    });
  }
  j(() => {
    ue(p, "aria-checked", e.stacking.on), b = Le(g, 1, "switch svelte-qfl0n1", null, b, { on: e.stacking.on });
  }), Z("click", p, () => u({ on: !e.stacking.on })), y(t, v), vt();
}
xt(["click"]);
var rv = /* @__PURE__ */ R('<span class="badge"> </span>'), av = /* @__PURE__ */ R("Filters<!>", 1), sv = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), ov = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), lv = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), iv = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), cv = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), uv = /* @__PURE__ */ R("<div><!> <!></div>"), dv = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), fv = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), vv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), hv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), pv = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), gv = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), _v = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), mv = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), bv = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), wv = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function yv(t, e) {
  ft(e, !0);
  const r = (ne, he = rn, Ee) => {
    let Be = /* @__PURE__ */ qs(() => Yi(Ee?.(), !1));
    var De = sv();
    let Me;
    var Se = f(De);
    {
      var Ie = (Xe) => {
        var Ke = Yt();
        j(() => O(Ke, n(xe))), y(Xe, Ke);
      }, We = (Xe) => {
        var Ke = av(), Je = h(Ue(Ke));
        {
          var at = (dt) => {
            var Tt = rv(), Mt = f(Tt);
            j(() => O(Mt, n(fe))), y(dt, Tt);
          };
          V(Je, (dt) => {
            n(fe) && dt(at);
          });
        }
        y(Xe, Ke);
      }, it = (Xe) => {
        var Ke = Yt();
        j(() => O(Ke, l().on ? "Stacks" : "Stacks off")), y(Xe, Ke);
      };
      V(Se, (Xe) => {
        he() === "sort" ? Xe(Ie) : he() === "filters" ? Xe(We, 1) : Xe(it, -1);
      });
    }
    j(() => {
      Me = Le(De, 1, "menu svelte-zne36e", null, Me, { open: n(L) === he(), on: n(Be) }), ue(De, "aria-expanded", n(L) === he());
    }), Z("click", De, (Xe) => Ae(he(), Xe)), y(ne, De);
  };
  let a = ae(e, "facets", 3, null), s = ae(e, "filters", 19, () => ({})), o = ae(e, "sort", 3, "newest"), l = ae(e, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ae(e, "total", 3, null), c = ae(e, "tiles", 3, null), u = ae(e, "stacked", 3, null), d = ae(e, "loading", 3, !1), v = ae(e, "day", 3, null), p = ae(e, "selecting", 3, !1), g = ae(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(e, "onfilter", 3, () => {
  }), S = ae(e, "onsort", 3, () => {
  }), m = ae(e, "onstack", 3, () => {
  }), w = ae(e, "onclear", 3, () => {
  }), E = ae(e, "onday", 3, () => {
  }), M = ae(e, "onleaveday", 3, () => {
  }), P = ae(e, "onselecting", 3, () => {
  }), C = ae(e, "oncopy", 3, () => {
  }), A = ae(e, "ondeselect", 3, () => {
  }), K = ae(e, "onstackthese", 3, null), X = ae(e, "fixing", 3, !1), D = ae(e, "ontriage", 3, () => {
  }), L = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), B = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(0), W = /* @__PURE__ */ J(null);
  const te = /* @__PURE__ */ F(() => c() ?? i()), ye = /* @__PURE__ */ F(() => l().on ? u() ?? 0 : 0), de = ({ options: ne }) => ne.length > 1 || ne.length === 1 && ne[0].count < a().total, oe = /* @__PURE__ */ F(() => (a()?.dimensions ?? []).filter((ne) => de(ne) || s()[ne.name]?.length)), Q = /* @__PURE__ */ F(() => a()?.sorts ?? []), xe = /* @__PURE__ */ F(() => n(Q).find((ne) => ne.value === o())?.label ?? o()), fe = /* @__PURE__ */ F(() => Object.values(s()).reduce((ne, he) => ne + he.length, 0)), se = /* @__PURE__ */ F(() => n(oe).flatMap((ne) => (s()[ne.name] ?? []).map((he) => ({
    dimension: ne.name,
    value: he,
    title: ne.title,
    label: ne.options.find((Ee) => Ee.value === he)?.label ?? String(he)
  }))));
  function ie(ne) {
    b()(ne.dimension, s()[ne.dimension].filter((he) => he !== ne.value));
  }
  let z = /* @__PURE__ */ J(!1);
  const re = /* @__PURE__ */ F(() => n(L) === "filters" ? n(z) : n(se).length > 0), ke = { sort: 216, filters: 540, stacks: 304, more: 176 }, ce = /* @__PURE__ */ F(() => Math.min(ke[n(L)] ?? 0, n(Y))), pe = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(W)?.offsetLeft ?? 0) - 13, n(Y) - n(ce))));
  function Ae(ne, he) {
    _(W, he.currentTarget, !0), _(z, n(se).length > 0), _(L, n(L) === ne ? "" : ne, !0);
  }
  function Ye() {
    _(L, ""), n(W)?.focus({ preventScroll: !0 });
  }
  function me(ne) {
    ne.key === "Escape" && n(L) && Ye();
  }
  function be(ne) {
    n(L) && !ne.target.closest(".popover, [aria-haspopup]") && _(L, "");
  }
  function U(ne) {
    n(L) && !ne.target.closest(".popover, [aria-haspopup]") && _(L, "");
  }
  yt(() => {
    v()?.day, _(L, "");
  }), hn(() => {
    const ne = new ResizeObserver(([he]) => {
      const Ee = Math.round(he.borderBoxSize?.[0]?.blockSize ?? he.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ee + "px");
    });
    return ne.observe(n(B)), () => {
      ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var we = wv();
  Rt("keydown", Xt, me), Rt("pointerdown", Xt, be), Rt("focusin", Xt, U);
  var Re = Ue(we), je = f(Re), Oe = f(je);
  let Te;
  var Ce = f(Oe), Ve = f(Ce), Pe = f(Ve), qe = h(Ve, 2), Qe = f(qe), lt = h(qe, 2);
  {
    var G = (ne) => {
      var he = ov(), Ee = h(Ue(he), 2), Be = f(Ee), De = h(Ee, 2), Me = f(De);
      j(
        (Se) => {
          O(Be, Se), O(Me, n(ye) === 1 ? "stack" : "stacks");
        },
        [() => nt(n(ye))]
      ), y(ne, he);
    };
    V(lt, (ne) => {
      n(ye) && ne(G);
    });
  }
  Dt(Oe, (ne) => qt?.(ne));
  var ve = h(je, 2), ze = f(ve);
  let Fe;
  var et = f(ze);
  {
    var ht = (ne) => {
      var he = lv(), Ee = Ue(he), Be = f(Ee), De = h(Ee, 2), Me = f(De), Se = h(Me, 2), Ie = f(Se), We = h(Se, 2), it = h(De, 2), Xe = f(it);
      r(Xe, () => "stacks", () => !l().on);
      var Ke = h(Xe, 2);
      zs(Ke, {}), j(
        (Je, at, dt) => {
          ue(Me, "title", Je), Me.disabled = !v().previous, O(Ie, at), ue(We, "title", dt), We.disabled = !v().next;
        },
        [
          () => v().previous ? Pr(v().previous) : "No earlier photos",
          () => Pr(v().day),
          () => v().next ? Pr(v().next) : "No later photos"
        ]
      ), Z("click", Be, () => M()()), Z("click", Me, () => E()(v().previous)), Z("click", We, () => E()(v().next)), y(ne, he);
    }, bt = (ne) => {
      var he = dv(), Ee = Ue(he), Be = f(Ee);
      r(Be, () => "sort");
      var De = h(Be, 2);
      r(De, () => "filters", () => n(fe) > 0);
      var Me = h(De, 2);
      r(Me, () => "stacks", () => !l().on);
      var Se = h(Me, 2);
      let Ie;
      var We = h(Se, 2);
      {
        var it = (dt) => {
          var Tt = uv();
          let Mt;
          var Ht = f(Tt);
          ct(Ht, 17, () => n(se), (kt) => kt.dimension + " " + kt.value, (kt, Nt) => {
            var T = iv(), q = f(T), k = f(q);
            j(() => {
              ue(T, "title", `${n(Nt).title ?? ""}: ${n(Nt).label ?? ""}`), ue(T, "aria-label", `Remove ${n(Nt).title ?? ""}: ${n(Nt).label ?? ""}`), O(k, n(Nt).label);
            }), Z("click", T, () => ie(n(Nt))), y(kt, T);
          });
          var Ot = h(Ht, 2);
          {
            var Gt = (kt) => {
              var Nt = cv();
              Z("click", Nt, () => w()()), y(kt, Nt);
            };
            V(Ot, (kt) => {
              n(se).length > 1 && kt(Gt);
            });
          }
          j(() => Mt = Le(Tt, 1, "chips svelte-zne36e", null, Mt, { waiting: !n(re) })), y(dt, Tt);
        };
        V(We, (dt) => {
          (n(se).length || n(re)) && dt(it);
        });
      }
      var Xe = h(Ee, 2), Ke = f(Xe);
      zs(Ke, {});
      var Je = h(Ke, 2);
      let at;
      j(() => {
        Ie = Le(Se, 1, "menu svelte-zne36e", null, Ie, { on: p() }), ue(Se, "aria-checked", p()), at = Le(Je, 1, "menu round svelte-zne36e", null, at, { open: n(L) === "more" }), ue(Je, "aria-expanded", n(L) === "more");
      }), Z("click", Se, () => P()(!p())), Z("click", Je, (dt) => Ae("more", dt)), y(ne, he);
    };
    V(et, (ne) => {
      v() ? ne(ht) : ne(bt, -1);
    });
  }
  Dt(ze, (ne) => qt?.(ne));
  var Bt = h(ze, 2);
  {
    var I = (ne) => {
      Ca(ne, {
        label: "Sort",
        get left() {
          return n(pe);
        },
        get width() {
          return n(ce);
        },
        children: (he, Ee) => {
          var Be = vv();
          ct(Be, 23, () => n(Q), (De) => De.value, (De, Me, Se) => {
            var Ie = fv();
            let We;
            var it = f(Ie), Xe = f(it);
            j(() => {
              We = Le(Ie, 1, "item svelte-zne36e", null, We, {
                pair: n(Se) > 0 && n(Se) % 2 === 0,
                on: n(Me).value === o()
              }), ue(Ie, "aria-checked", n(Me).value === o()), ue(Ie, "data-current", n(Me).value === o()), O(Xe, n(Me).label);
            }), Z("click", Ie, () => {
              S()(n(Me).value), Ye();
            }), y(De, Ie);
          }), y(he, Be);
        },
        $$slots: { default: !0 }
      });
    }, H = (ne) => {
      Ca(ne, {
        label: "Filters",
        get left() {
          return n(pe);
        },
        get width() {
          return n(ce);
        },
        children: (he, Ee) => {
          Yf(he, {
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
    }, _e = (ne) => {
      Ca(ne, {
        label: "Stacks",
        get left() {
          return n(pe);
        },
        get width() {
          return n(ce);
        },
        children: (he, Ee) => {
          {
            let Be = /* @__PURE__ */ F(() => a()?.stacking), De = /* @__PURE__ */ F(() => !d() && i() !== null && i() === c());
            nv(he, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return g();
              },
              get none() {
                return n(De);
              },
              get onstack() {
                return m();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, He = (ne) => {
      Ca(ne, {
        label: "More",
        get left() {
          return n(pe);
        },
        get width() {
          return n(ce);
        },
        children: (he, Ee) => {
          var Be = hv(), De = f(Be), Me = h(De, 2);
          Z("click", De, () => location.assign("/add")), Z("click", Me, () => D()()), y(he, Be);
        },
        $$slots: { default: !0 }
      });
    };
    V(Bt, (ne) => {
      n(L) === "sort" ? ne(I) : n(L) === "filters" ? ne(H, 1) : n(L) === "stacks" ? ne(_e, 2) : n(L) === "more" && ne(He, 3);
    });
  }
  sn(Re, (ne) => _(B, ne), () => n(B));
  var $e = h(Re, 2);
  {
    var ut = (ne) => {
      var he = bv(), Ee = f(he);
      {
        var Be = (Me) => {
          var Se = _v(), Ie = Ue(Se), We = f(Ie), it = f(We), Xe = h(We, 2), Ke = f(Xe), Je = h(Xe, 2);
          {
            var at = (Ot) => {
              var Gt = pv(), kt = h(Ue(Gt), 2), Nt = f(kt), T = h(kt, 2), q = f(T);
              j(
                (k) => {
                  O(Nt, k), O(q, g().stacks === 1 ? "stack" : "stacks");
                },
                [() => nt(g().stacks)]
              ), y(Ot, Gt);
            };
            V(Je, (Ot) => {
              g().stacks && Ot(at);
            });
          }
          var dt = h(Ie, 2);
          {
            var Tt = (Ot) => {
              var Gt = gv();
              j(() => Gt.disabled = X()), Z("click", Gt, () => K()()), y(Ot, Gt);
            };
            V(dt, (Ot) => {
              K() && Ot(Tt);
            });
          }
          var Mt = h(dt, 2), Ht = h(Mt, 2);
          j(
            (Ot) => {
              O(it, Ot), O(Ke, g().photos === 1 ? "photo" : "photos");
            },
            [() => nt(g().photos)]
          ), Z("click", Mt, () => C()()), Z("click", Ht, () => A()()), y(Me, Se);
        }, De = (Me) => {
          var Se = mv(), Ie = h(Ue(Se), 2);
          Z("click", Ie, () => P()(!1)), y(Me, Se);
        };
        V(Ee, (Me) => {
          g().photos ? Me(Be) : Me(De, -1);
        });
      }
      Dt(he, (Me) => qt?.(Me)), _r(1, he, () => Wa, () => ({ duration: 180 })), _r(2, he, () => Wa, () => ({ duration: 120 })), y(ne, he);
    };
    V($e, (ne) => {
      p() && !v() && ne(ut);
    });
  }
  j(
    (ne) => {
      Te = Le(Oe, 1, "glass lifts tally svelte-zne36e", null, Te, { paired: l().on, loading: d() }), ue(Oe, "aria-busy", d()), O(Pe, ne), O(Qe, n(te) === 1 ? "photo" : "photos"), Fe = Le(ze, 1, "glass lifts bar svelte-zne36e", null, Fe, { chipped: n(re) });
    },
    [() => n(te) === null ? "…" : nt(n(te))]
  ), Or(ve, "clientWidth", (ne) => _(Y, ne)), y(t, we), vt();
}
xt(["click"]);
const xv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Uo = "That photo is no longer in the library.", Wo = "The file for that photo is not where it should be.", kv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Uo,
  "/api/reveal 404": Uo,
  "/api/reveal 403": Wo,
  "/api/reveal 409": Wo
};
function Sv(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = xv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: kv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Ev(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Tv(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Ev } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Mv(t), p = t.clientWidth / r.width / v, g = t.clientHeight / r.height / v, b = e.left + e.width * u, S = e.top + e.height * d, m = r.left + r.width * u, w = r.top + r.height * d, E = (b - m) * p, M = (S - w) * g, P = e.width / r.width, C = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + M * M)) : o,
    easing: l,
    css: (A, K) => {
      var X = K * E, D = K * M, L = A + K * P, B = A + K * C;
      return `transform: ${c} translate(${X}px, ${D}px) scale(${L}, ${B});`;
    }
  };
}
function Mv(t) {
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
function Av(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Rv(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Pv(t) {
  return { action: "remove", photos: [t.s] };
}
function Cv(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Lv(t) {
  return t?.endsWith("-alone") ?? !1;
}
const fn = 4, pa = 220, Ov = 340, to = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Nv = 3;
function gi(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (to[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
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
    s(l, i, Math.round(d > Ov ? pa : d)), l = i;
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
function jv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Iv(t, e, r, a) {
  const { steps: s, lean: o } = to[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (p) => ({ y: -p - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Nv * (u + 1) / e) };
  });
}
function fs(t, e, r, a, s) {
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
const zv = 25;
function Go(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = ma(o) * r;
    s + fn + l > e && (a.push([]), s = -fn), a.at(-1).push(l), s += fn + l;
  }
  return a;
}
function Vo(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(ma)));
  const o = (d) => {
    const v = Go(t, e, d).length;
    return v * d + fn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < zv && a < s; d++) {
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
function Xo(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Fv(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const vs = (t) => {
  var e = Dv();
  y(t, e);
};
var Dv = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), qv = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Bv = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Hv = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Kv = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Yv = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Uv = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Wv = /* @__PURE__ */ R("<div><!> <!></div>"), Gv = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Vv = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Xv = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Jv = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Zv = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Qv = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function $v(t, e) {
  ft(e, !0);
  const r = (k, N = rn) => {
    var $ = qv(), le = Ue($), Ne = h(le, 2);
    let Ze;
    j(
      (wt) => {
        ue(le, "src", `/t/${N().s ?? ""}.webp`), ue(Ne, "src", `/d/${N().s ?? ""}.webp`), ue(Ne, "decoding", n(Q) >= 0 ? "sync" : "async"), Ze = Le(Ne, 1, "svelte-5g1i2z", null, Ze, wt);
      },
      [() => ({ loaded: n(W).has(N().id) })]
    ), Rt("load", Ne, () => _(W, new Set(n(W)).add(N().id), !0)), y(k, $);
  };
  let a = ae(e, "frames", 19, () => []), s = ae(e, "cover", 3, null), o = ae(e, "origin", 3, null), l = ae(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(e, "caption", 3, async () => null), c = ae(e, "onsameday", 3, null), u = ae(e, "name", 3, null), d = ae(e, "onfix", 3, () => {
  }), v = ae(e, "fixing", 3, !1), p = ae(e, "still", 3, !1), g = ae(e, "back", 3, !1), b = ae(e, "forward", 3, !1), S = ae(e, "onstep", 3, () => {
  }), m = ae(e, "onreveal", 3, () => {
  }), w = ae(e, "onclose", 3, () => {
  }), E = /* @__PURE__ */ J(gt(document.documentElement.clientWidth)), M = /* @__PURE__ */ J(gt(document.documentElement.clientHeight));
  const P = 84, C = 44, A = /* @__PURE__ */ F(() => n(E) < 640), K = /* @__PURE__ */ F(() => n(A) ? 64 : 28), X = /* @__PURE__ */ F(() => n(A) ? 12 : 72), D = /* @__PURE__ */ F(() => a().length > 1), L = /* @__PURE__ */ F(() => n(D) ? `${a().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ F(() => a().findIndex((k) => k.id === s()));
  let Y = /* @__PURE__ */ J(null), W = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ F(() => Math.max(0, n(E) - n(X) * 2)), ye = /* @__PURE__ */ F(() => Math.max(0, n(M) - n(K) - P)), de = /* @__PURE__ */ F(() => Vo(a(), n(te), n(ye)));
  let oe = /* @__PURE__ */ J(null);
  const Q = /* @__PURE__ */ F(() => Fv(a(), n(oe))), xe = /* @__PURE__ */ F(() => n(de).map((k, N) => N === n(Q) ? Vo([a()[N]], n(te), n(ye))[0] : k)), fe = /* @__PURE__ */ F(() => n(Q) >= 0 ? `${n(Q) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ F(() => a()[n(Q) >= 0 ? n(Q) : Math.max(0, n(B))]);
  function ie(k, N, $) {
    const le = k.id === s() || $ === n(Q) ? o() : l().get(k.id);
    return le ? Xo(
      {
        x: le.left - n(X),
        y: le.top - n(re) - n(K),
        w: le.width,
        h: le.height
      },
      N
    ) : null;
  }
  let z = window.scrollY, re = /* @__PURE__ */ J(0);
  yt(() => {
    o(), z = window.scrollY;
  });
  let ke = /* @__PURE__ */ J(null);
  const ce = /* @__PURE__ */ F(() => n(se)?.id);
  yt(() => {
    const k = n(ce);
    let N = !0;
    const $ = setTimeout(
      async () => {
        const le = await i()(k);
        N && _(ke, le, !0);
      },
      90
    );
    return () => {
      N = !1, clearTimeout($);
    };
  });
  const pe = 220, Ae = 110, Ye = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let me = /* @__PURE__ */ J(null), be = null, U = 0;
  const we = (k) => n(Y)?.querySelectorAll(".frame")[k];
  function Re() {
    be?.cancel(), be = null, _(me, null);
  }
  async function je(k, N) {
    const $ = n(Y).querySelector(".frames").getBoundingClientRect(), le = we(k).getBoundingClientRect();
    if (Re(), _(oe, N, !0), Ye() || (_(me, a()[k].id, !0), await gr(), !n(
      Y
      // closed meanwhile
    ))) return;
    const Ne = {
      x: le.left - $.left,
      y: le.top - $.top,
      w: le.width,
      h: le.height
    }, Ze = we(k)?.animate({ transform: [Xo(Ne, n(xe)[k]) ?? "none", "none"] }, {
      duration: pe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ze) return Re();
    be = Ze, Ze.onfinish = () => be === Ze && Re();
  }
  let Oe = !1;
  function Te(k, N) {
    n(ve) || (Oe = N, je(k, { id: a()[k].id, at: k }), n(Y).focus({ preventScroll: !0 }));
  }
  async function Ce() {
    const k = n(Q);
    await je(k, null), Oe && n(Y) && we(k)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ve(k) {
    const N = n(Q) + k;
    N < 0 || N >= a().length || (Re(), _(oe, { id: a()[N].id, at: N }, !0));
  }
  yt(() => {
    n(Q), a().length < 2 && _(oe, null), gr().then(() => {
      document.activeElement === document.body && n(Y)?.focus({ preventScroll: !0 });
    });
  });
  const Pe = 1600;
  let qe = /* @__PURE__ */ J(!1), Qe = 0;
  function lt() {
    _(qe, !1), clearTimeout(Qe), Qe = setTimeout(() => _(qe, !0), Pe);
  }
  const G = 220;
  let ve = /* @__PURE__ */ J(!1), ze = 0;
  function Fe() {
    n(ve) || (Re(), _(re, window.scrollY - z), _(ve, !0), ze = setTimeout(w(), G));
  }
  function et(k, N = !1) {
    if (n(ve)) return;
    if (n(Q) < 0) {
      S()(k, N);
      return;
    }
    const $ = performance.now();
    N && $ - U < Ae || (U = $, Ve(k));
  }
  function ht(k) {
    const N = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((Ne) => Ne.checkVisibility({ visibilityProperty: !0 })), $ = N.indexOf(document.activeElement), le = $ >= 0 || document.activeElement === n(Y);
    (k.shiftKey ? $ > 0 : le && $ < N.length - 1) || (k.preventDefault(), N.at(k.shiftKey ? -1 : 0)?.focus());
  }
  function bt(k) {
    if (!(k.altKey || k.ctrlKey || k.metaKey)) {
      if (k.key === "Tab") {
        ht(k);
        return;
      }
      if (k.key === "Escape") {
        n(Q) >= 0 && !n(ve) ? Ce() : Fe();
        return;
      }
      if ((k.key === "Enter" || k.key === " ") && k.target === n(Y)) {
        if (k.preventDefault(), k.repeat || !n(D)) return;
        n(Q) >= 0 ? Ce() : Te(Math.max(0, n(B)), !1);
        return;
      }
      k.key !== "ArrowLeft" && k.key !== "ArrowRight" || (k.preventDefault(), et(k.key === "ArrowLeft" ? -1 : 1, k.repeat));
    }
  }
  function Bt(k) {
    k.button !== 0 || !n(Y).contains(k.target) || k.target.closest(".frame, .lane, .actions") || Fe();
  }
  hn(() => (n(Y)?.focus(), lt(), () => {
    be?.cancel(), clearTimeout(Qe), clearTimeout(ze);
  }));
  var I = Qv();
  Rt("keydown", Xt, bt), Rt("pointerdown", Xt, Bt), Rt("pointermove", Xt, lt);
  let H;
  Et(I, "", {}, { "--leave": "220ms" });
  var _e = f(I);
  let He, $e;
  ct(_e, 31, a, (k) => k.id, (k, N, $) => {
    var le = Wv();
    let Ne, Ze;
    var wt = f(le);
    {
      var jt = (Jt) => {
        var Ge = Bv(), _t = f(Ge);
        r(_t, () => n(N)), j(() => ue(Ge, "aria-label", n($) === n(Q) ? "Back to the whole stack" : `Enlarge photo ${n($) + 1} of ${a().length}${n($) === n(B) ? ", the cover" : ""}`)), Z("click", Ge, (wn) => n($) === n(Q) ? Ce() : Te(n($), wn.detail === 0)), y(Jt, Ge);
      }, bn = (Jt) => {
        var Ge = Hv(), _t = f(Ge);
        r(_t, () => n(N)), y(Jt, Ge);
      };
      V(wt, (Jt) => {
        n(D) ? Jt(jt) : Jt(bn, -1);
      });
    }
    var mr = h(wt, 2);
    {
      var $r = (Jt) => {
        var Ge = Uv();
        let _t;
        var wn = f(Ge);
        {
          var cr = (Qn) => {
            var Fn = Kv(), ta = f(Fn);
            vs(ta), y(Qn, Fn);
          }, Ea = (Qn) => {
            var Fn = Yv(), ta = f(Fn);
            vs(ta), Z("click", Fn, () => d()("cover", n(N))), y(Qn, Fn);
          };
          V(wn, (Qn) => {
            n($) === n(B) ? Qn(cr) : Qn(Ea, -1);
          });
        }
        var ea = h(wn, 2);
        j(() => _t = Le(Ge, 1, "tools svelte-5g1i2z", null, _t, {
          small: n(xe)[n($)].w < 264,
          tiny: n(xe)[n($)].w < 130
        })), Z("click", ea, () => d()("remove", n(N))), y(Jt, Ge);
      };
      V(mr, (Jt) => {
        n(D) && u() && Jt($r);
      });
    }
    j(
      (Jt, Ge) => {
        Ne = Le(le, 1, "frame svelte-5g1i2z", null, Ne, Jt), Ze = Et(le, "", Ze, Ge);
      },
      [
        () => ({
          cover: n($) === n(B),
          large: n($) === n(Q),
          top: n(N).id === n(me),
          flies: n($) === n(B) || l().has(n(N).id) || n(ve) && n($) === n(Q)
        }),
        () => ({
          left: `${n(xe)[n($)].x ?? ""}px`,
          top: `${n(xe)[n($)].y ?? ""}px`,
          width: `${n(xe)[n($)].w ?? ""}px`,
          height: `${n(xe)[n($)].h ?? ""}px`,
          "--flight": ie(n(N), n(xe)[n($)], n($))
        })
      ]
    ), yu(le, () => Tv, () => ({ duration: n(Q) >= 0 || Ye() ? 0 : 220 })), y(k, le);
  });
  var ut = h(_e, 2);
  let ne;
  var he = f(ut);
  {
    var Ee = (k) => {
      var N = Gv(), $ = f(N);
      j(() => O($, n(fe))), y(k, N);
    };
    V(he, (k) => {
      n(D) && k(Ee);
    });
  }
  var Be = h(he, 2), De = f(Be), Me = h(Be, 2);
  {
    var Se = (k) => {
      var N = Vv(), $ = Ue(N);
      let le;
      var Ne = f($);
      vs(Ne);
      var Ze = h(Ne, 1, !0), wt = h($, 2), jt = f(wt);
      j(() => {
        le = Le($, 1, "crown svelte-5g1i2z", null, le, { on: n(Q) === n(B) }), ue($, "aria-disabled", n(Q) === n(B)), O(Ze, n(Q) === n(B) ? "Cover" : "Make cover"), O(jt, n(A) ? "Take out" : "Take out of stack");
      }), Z("click", $, () => n(Q) !== n(B) && d()("cover", n(se))), Z("click", wt, () => d()("remove", n(se))), y(k, N);
    }, Ie = (k) => {
      var N = Xv(), $ = h(f(N)), le = f($);
      j(
        (Ne) => {
          N.disabled = !n(ke)?.day, O(le, Ne);
        },
        [() => n(ke)?.day ? nt(n(ke).count) : ""]
      ), Z("click", N, () => c()(s())), y(k, N);
    };
    V(Me, (k) => {
      n(Q) >= 0 && u() ? k(Se) : c() && k(Ie, 1);
    });
  }
  var We = h(Me, 2);
  {
    var it = (k) => {
      var N = Jv();
      j(() => ue(N, "title", n(D) && n(Q) < 0 ? "Show the cover in its folder" : null)), Z("click", N, () => m()(n(se))), y(k, N);
    };
    V(We, (k) => {
      n(A) && n(Q) >= 0 || k(it);
    });
  }
  var Xe = h(We, 2);
  {
    var Ke = (k) => {
      var N = Zv(), $ = f(N);
      j(() => O($, n(D) ? "Reset stack" : "Put back in stack")), Z("click", N, () => d()("reset")), y(k, N);
    }, Je = /* @__PURE__ */ F(() => n(Q) < 0 && u() && (n(D) || Lv(u())));
    V(Xe, (k) => {
      n(Je) && k(Ke);
    });
  }
  Dt(ut, (k) => qt?.(k));
  var at = h(ut, 2);
  let dt, Tt;
  var Mt = f(at);
  Dt(Mt, (k) => qt?.(k));
  var Ht = h(at, 2);
  let Ot, Gt;
  var kt = f(Ht);
  Dt(kt, (k) => qt?.(k));
  var Nt = h(Ht, 2);
  let T;
  var q = f(Nt);
  Dt(q, (k) => qt?.(k)), sn(I, (k) => _(Y, k), () => n(Y)), j(
    (k) => {
      H = Le(I, 1, "glass pane svelte-5g1i2z", null, H, {
        resting: n(qe),
        leaving: n(ve),
        still: p(),
        fixing: v()
      }), ue(I, "aria-label", n(L)), He = Le(_e, 1, "frames svelte-5g1i2z", null, He, { one: n(Q) >= 0, moving: n(me) !== null }), $e = Et(_e, "", $e, { inset: `${n(K) ?? ""}px ${n(X) ?? ""}px 84px` }), ne = Le(ut, 1, "glass actions svelte-5g1i2z", null, ne, { narrow: n(A) }), O(De, k), dt = Le(at, 1, "lane svelte-5g1i2z", null, dt, { narrow: n(A) }), Tt = Et(at, "", Tt, {
        width: "44px",
        left: `${(n(A) ? n(X) : (n(X) - C) / 2) ?? ""}px`
      }), ue(Mt, "title", `${n(Q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(Mt, "aria-label", n(Q) >= 0 ? "Previous in this stack" : "Previous"), Mt.disabled = n(Q) >= 0 ? n(Q) === 0 : !g(), Ot = Le(Ht, 1, "lane svelte-5g1i2z", null, Ot, { narrow: n(A) }), Gt = Et(Ht, "", Gt, {
        width: "44px",
        right: `${(n(A) ? n(X) : (n(X) - C) / 2) ?? ""}px`
      }), ue(kt, "title", `${n(Q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(kt, "aria-label", n(Q) >= 0 ? "Next in this stack" : "Next"), kt.disabled = n(Q) >= 0 ? n(Q) === a().length - 1 : !b(), T = Et(Nt, "", T, {
        width: "44px",
        right: `${(n(A) ? n(X) : (n(X) - C) / 2) ?? ""}px`
      }), ue(q, "title", n(Q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(ke)?.day ? Pr(n(ke).day, n(A) ? "short" : "long") : ""
    ]
  ), Z("click", Mt, () => et(-1)), Z("click", kt, () => et(1)), Z("click", q, Fe), Or(I, "clientWidth", (k) => _(E, k)), Or(I, "clientHeight", (k) => _(M, k)), y(t, I), vt();
}
xt(["click"]);
var eh = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), th = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), nh = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), rh = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function ah(t, e) {
  ft(e, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await At.probe(), !0);
    } catch (p) {
      _(s, String(p), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = rh(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (p) => {
      var g = eh(), b = f(g);
      j(() => O(b, n(s))), y(p, g);
    }, v = (p) => {
      var g = In(), b = Ue(g);
      {
        var S = (w) => {
          var E = th(), M = f(E);
          j(
            (P) => O(M, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(w, E);
        }, m = (w) => {
          var E = nh(), M = f(E), P = f(M), C = h(M, 2), A = f(C);
          j(
            (K) => {
              O(P, K), O(A, n(r).command);
            },
            [() => nt(n(r).worklist)]
          ), y(w, E);
        };
        V(b, (w) => {
          n(r).worklist === 0 ? w(S) : w(m, -1);
        });
      }
      y(p, g);
    };
    V(u, (p) => {
      n(s) ? p(d) : n(r) && p(v, 1);
    });
  }
  j(() => {
    i.disabled = n(a), O(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), y(t, l), vt();
}
xt(["click"]);
var sh = /* @__PURE__ */ R("<button> </button>"), oh = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), lh = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), ih = /* @__PURE__ */ mn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), ch = /* @__PURE__ */ mn('<path d="m4 4 8 8M12 4l-8 8"></path>'), uh = /* @__PURE__ */ mn('<circle cx="8" cy="8"></circle>'), dh = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), fh = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), vh = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), hh = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function ph(t, e) {
  ft(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((z) => z.state === "failed"));
  yt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const z = await At.rebuildStatus();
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
      _(a, await At.rebuild(), !0);
    } catch (z) {
      _(o, String(z), !0);
    }
  }
  var g = hh(), b = Ue(g), S = f(b), m = f(S), w = h(S, 2);
  {
    var E = (z) => {
      var re = sh();
      let ke;
      var ce = f(re);
      j(() => {
        ke = Le(re, 1, "link svelte-1xjbga", null, ke, { bad: n(a).state === "failed" }), O(ce, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", re, () => _(s, !0)), y(z, re);
    };
    V(w, (z) => {
      n(a) && n(a).state !== "idle" && z(E);
    });
  }
  var M = h(b, 2), P = f(M), C = f(P), A = f(C), K = h(C, 2);
  {
    var X = (z) => {
      var re = oh(), ke = f(re);
      j(() => O(ke, n(o))), y(z, re);
    };
    V(K, (z) => {
      n(o) && z(X);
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
    V(L, (z) => {
      n(a)?.state === "failed" ? z(B) : n(a)?.state === "done" ? z(Y, 1) : n(c) && z(W, 2);
    });
  }
  var te = h(D, 2);
  {
    var ye = (z) => {
      var re = lh(), ke = f(re);
      j(() => O(ke, n(a).error)), y(z, re);
    };
    V(te, (z) => {
      n(a)?.state === "failed" && z(ye);
    });
  }
  var de = h(te, 2);
  ct(de, 21, () => n(a)?.steps ?? [], Gn, (z, re) => {
    var ke = fh(), ce = f(ke), pe = f(ce), Ae = f(pe);
    {
      var Ye = (Pe) => {
        var qe = ih();
        y(Pe, qe);
      }, me = (Pe) => {
        var qe = ch();
        y(Pe, qe);
      }, be = (Pe) => {
        var qe = uh();
        j(() => ue(qe, "r", n(re).state === "running" ? 4 : 2)), y(Pe, qe);
      };
      V(Ae, (Pe) => {
        n(re).state === "done" ? Pe(Ye) : n(re).state === "failed" ? Pe(me, 1) : Pe(be, -1);
      });
    }
    var U = h(ce, 2), we = f(U), Re = h(we), je = f(Re), Oe = h(U, 2), Te = f(Oe), Ce = h(Oe, 2);
    {
      var Ve = (Pe) => {
        var qe = dh(), Qe = h(f(qe), 2), lt = f(Qe);
        j(
          (G) => {
            qe.open = n(re).state === "failed", O(lt, G);
          },
          [() => n(re).log.join(`
`)]
        ), y(Pe, qe);
      };
      V(Ce, (Pe) => {
        n(re).log.length && Pe(Ve);
      });
    }
    j(() => {
      Le(ke, 1, Vs(n(re).state), "svelte-1xjbga"), O(we, r[n(re).name] ?? n(re).name), O(je, `, ${n(re).state ?? ""}`), O(Te, n(re).seconds === null ? "" : n(re).seconds + " s");
    }), y(z, ke);
  });
  var oe = h(de, 2);
  {
    var Q = (z) => {
      var re = vh(), ke = h(f(re), 6), ce = f(ke);
      j(() => O(ce, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(z, re);
    };
    V(oe, (z) => {
      n(u) && z(Q);
    });
  }
  var xe = h(oe, 2), fe = f(xe), se = f(fe), ie = h(fe, 2);
  kl(ie), sn(M, (z) => _(l, z), () => n(l)), j(() => {
    S.disabled = n(c), O(m, n(c) ? "Applying…" : "Apply to grid"), O(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(se, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", S, p), Rt("close", M, () => _(s, !1)), Z("click", M, (z) => z.target === n(l) && _(s, !1)), Z("click", ie, () => _(s, !1)), y(t, g), vt();
}
xt(["click"]);
var gh = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Jo = /* @__PURE__ */ R("<option> </option>"), _h = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), mh = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function bh(t, e) {
  ft(e, !0);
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
    const A = `${nt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${C})`;
    return P > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function S(P, C) {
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
      var C = gh(), A = f(C), K = f(A), X = h(A, 2);
      j((D) => O(K, `Showing ${D ?? ""}.`), [() => Ga(r()).toLowerCase()]), Z("click", X, function(...D) {
        e.onclear?.apply(this, D);
      }), y(P, C);
    }, M = (P) => {
      var C = mh(), A = f(C), K = f(A), X = f(K);
      X.value = X.__value = "exclude";
      var D = h(X);
      D.value = D.__value = "include";
      var L;
      Ra(K);
      var B = h(K, 2);
      ct(B, 21, () => l, Gn, (me, be) => {
        var U = Jo(), we = f(U), Re = {};
        j(() => {
          O(we, c[n(be)]), Re !== (Re = n(be)) && (U.value = (U.__value = n(be)) ?? "");
        }), y(me, U);
      });
      var Y;
      Ra(B);
      var W = h(B, 2);
      ct(W, 21, () => n(v), Gn, (me, be) => {
        var U = Jo(), we = f(U), Re = {};
        j(() => {
          O(we, u[n(be)]), Re !== (Re = n(be)) && (U.value = (U.__value = n(be)) ?? "");
        }), y(me, U);
      });
      var te;
      Ra(W);
      var ye = h(W, 2);
      {
        var de = (me) => {
          var be = _h();
          j(() => Fr(be, r().value ?? "")), Z("input", be, (U) => S("value", U.currentTarget.value)), y(me, be);
        };
        V(ye, (me) => {
          n(p) && me(de);
        });
      }
      var oe = h(ye, 2), Q = f(oe);
      Q.value = Q.__value = "end";
      var xe = h(Q);
      xe.value = xe.__value = "0";
      var fe;
      Ra(oe);
      var se = h(A, 2), ie = f(se), z = f(ie), re = f(z), ke = h(z, 2), ce = f(ke), pe = h(ie, 2), Ae = f(pe), Ye = h(pe, 2);
      j(
        (me, be, U) => {
          L !== (L = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", da(K, r().decision ?? "exclude")), Y !== (Y = r().column) && (B.value = (B.__value = r().column) ?? "", da(B, r().column)), te !== (te = r().op) && (W.value = (W.__value = r().op) ?? "", da(W, r().op)), fe !== (fe = me) && (oe.value = (oe.__value = me) ?? "", da(oe, me)), O(re, n(b)), ue(ke, "title", be), O(ce, U), pe.disabled = a(), O(Ae, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Pf(r()),
          () => Ga(r())
        ]
      ), Z("change", K, (me) => S("decision", me.currentTarget.value)), Z("change", B, (me) => S("column", me.currentTarget.value)), Z("change", W, (me) => S("op", me.currentTarget.value)), Z("change", oe, (me) => S("at", me.currentTarget.value)), Z("click", pe, function(...me) {
        e.onconfirm?.apply(this, me);
      }), Z("click", Ye, function(...me) {
        e.onclear?.apply(this, me);
      }), y(P, C);
    };
    V(w, (P) => {
      r() && e.screen.rule === !1 ? P(E) : r() && P(M, 1);
    });
  }
  y(t, m), vt();
}
xt(["click", "change", "input"]);
var wh = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), yh = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), xh = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), kh = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Sh(t, e) {
  ft(e, !0);
  let r = ae(e, "rules", 19, () => []), a = ae(e, "unmatched", 3, null), s = ae(e, "busy", 3, !1);
  var o = kh(), l = f(o), i = h(f(l));
  {
    var c = (S) => {
      var m = wh(), w = f(m);
      j(() => O(w, r().length)), y(S, m);
    };
    V(i, (S) => {
      r().length && S(c);
    });
  }
  var u = h(l, 2), d = f(u), v = h(u, 2), p = f(v);
  ct(p, 19, r, (S) => S.id, (S, m, w) => {
    var E = yh(), M = f(E), P = f(M), C = h(M, 2), A = f(C), K = h(C, 2);
    let X;
    var D = f(K), L = h(K, 2), B = f(L), Y = h(L, 2), W = f(Y), te = h(W, 2), ye = h(te, 2);
    j(
      (de, oe, Q) => {
        O(P, n(w) + 1), ue(C, "title", n(m).predicate), O(A, de), X = Le(K, 1, "dec svelte-aof9c2", null, X, { exclude: n(m).decision === "exclude" }), O(D, n(m).decision === "exclude" ? "Exclude" : "Keep"), O(B, `${oe ?? ""} files · ${Q ?? ""}`), W.disabled = s() || n(w) === 0, ue(W, "aria-label", `Move rule ${n(w) + 1} up`), te.disabled = s() || n(w) === r().length - 1, ue(te, "aria-label", `Move rule ${n(w) + 1} down`), ye.disabled = s(), ue(ye, "aria-label", `Delete rule ${n(w) + 1}`);
      },
      [
        () => Ga(n(m).term),
        () => nt(n(m).paths),
        () => _n(n(m).bytes)
      ]
    ), Z("click", W, () => e.onmove(n(m), n(w) - 1)), Z("click", te, () => e.onmove(n(m), n(w) + 1)), Z("click", ye, () => e.ondelete(n(m))), y(S, E);
  });
  var g = h(p, 2);
  {
    var b = (S) => {
      var m = xh(), w = h(f(m), 6), E = f(w);
      j((M, P) => O(E, `${M ?? ""} files · ${P ?? ""}`), [
        () => nt(a().paths),
        () => _n(a().bytes)
      ]), y(S, m);
    };
    V(g, (S) => {
      a() && S(b);
    });
  }
  j(() => O(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), vt();
}
xt(["click"]);
function no(t) {
  return t.k ?? t.s;
}
function la(t) {
  const e = t.m ?? [t];
  return {
    key: no(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function Eh(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Th(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function Th(t, e) {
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
function Mh(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Ah(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${mi(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function mi(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Rh(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Ah(t) + `
` + r;
}
function Ph() {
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
    step: (o, l, i, c) => Ch({ rows: e, items: t, width: a, look: s }, o, l, i, c)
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
function Ch({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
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
var Lh = /* @__PURE__ */ R('<div class="glass date svelte-1y04kqt" aria-hidden="true">&nbsp;</div>');
function Oh(t, e) {
  ft(e, !0);
  const r = 700;
  let a = /* @__PURE__ */ J(null);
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
  var s = Lh();
  sn(s, (o) => _(a, o), () => n(a)), Dt(s, (o) => qt?.(o)), y(t, s), vt();
}
const Br = 256, $o = Br * Br / 2, zr = 256, Nh = 128, jh = 64, el = 2, Ih = 2, zh = 5e3, Fh = 8, Dh = 16, qh = 4, Bh = 5, tl = 1, hs = 11, Hh = `#version 300 es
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
}`, Kh = `#version 300 es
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
function Yh(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Uh(t, e, r, a, s) {
  const o = s ? r - e * (1 + tl) : e * tl;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function Wh(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, Hh], [t.FRAGMENT_SHADER, Kh]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function Gh(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Wh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), p = [];
  let g = 0, b = !1, S = !1;
  a.useProgram(o);
  const m = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ie of [0, 1, 2])
    a.enableVertexAttribArray(ie), a.vertexAttribDivisor(ie, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let E = 0, M = !1, P = 0, C = 0;
  function A() {
    for (; !S && !b && !M && E < el && E + w.length < el + Ih; ) {
      const ie = [];
      for (let z; ie.length < jh && (z = e.next()) !== null; )
        d.add(z), ie.push(z);
      if (!ie.length) break;
      X(ie);
    }
    S || E || w.length || (v.size && !b && !C && P < Fh && (C = setTimeout(K, zh * 2 ** Math.min(P++, 4))), e.idle());
  }
  function K() {
    clearTimeout(C), C = 0, M = !1, v.size && (xe = !0);
    for (const ie of v) d.delete(ie);
    v.clear(), A();
  }
  async function X(ie) {
    E++;
    try {
      const z = await fetch("/g?s=" + ie.join("."));
      if (!z.ok) throw new Error(String(z.status));
      const re = new Uint8Array(await z.arrayBuffer()), ke = ie.filter((ce, pe) => re[pe] === 1);
      ke.length && (w.push({ hashes: ke, data: re.subarray(ie.length) }), P = 0), ie.forEach((ce, pe) => re[pe] === 1 || v.add(ce));
    } catch {
      for (const z of ie) v.add(z);
      M = !0;
    }
    E--, !S && (w.length && B(), A());
  }
  const D = [];
  let L = 0;
  function B() {
    !L && !S && (L = requestAnimationFrame(Y));
  }
  function Y() {
    if (L = 0, S) return;
    for (; D.length && a.getSyncParameter(D[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(D.shift());
    const ie = performance.now() + 2;
    let z = !1;
    for (; w.length && !b && D.length < qh && performance.now() < ie; ) {
      const re = w[0], ke = g % zr;
      if (ke === 0 && !W()) break;
      const ce = Math.min(Dh, re.hashes.length, zr - ke);
      a.bindTexture(i, p[Math.floor(g / zr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ke,
        Br,
        Br,
        ce,
        l,
        re.data.subarray(0, ce * $o)
      );
      for (const pe of re.hashes.splice(0, ce)) u.set(pe, g++);
      re.data = re.data.subarray(ce * $o), re.hashes.length || w.shift(), D.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), z = !0;
    }
    b && (w.length = 0), z && e.arrived(), w.length && B(), A();
  }
  function W() {
    if (p.length >= Nh)
      return b = !0, !1;
    const ie = a.createTexture();
    return a.bindTexture(i, ie), a.texStorage3D(i, 1, l, Br, Br, zr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ie), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), p.push(ie), !0);
  }
  let te = 0, ye = 0, de = 0, oe = 0, Q = !0, xe = !0;
  function fe({ rows: ie, items: z, width: re, look: ke, top: ce, upward: pe, vh: Ae, whole: Ye, between: me }) {
    if (S || re <= 0) return;
    const be = window.devicePixelRatio || 1, U = Math.min(Ae * Bh, Math.ceil(Ye), Math.floor(c / be));
    if (r.hidden = U <= 0, r.hidden) return;
    (U !== ye || re !== de || be !== oe) && (ye = U, de = re, oe = be, r.width = Math.round(re * be), r.height = Math.round(U * be), r.style.width = re + "px", r.style.height = U + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(m, r.width, r.height), Q = !0);
    const we = Uh(ce, Ae, ye, Ye, pe), Re = ce - te < Ae * (pe ? 2 : 0.25) && te > 0 || te + ye - ce - Ae < Ae * (pe ? 0.25 : 2) && te + ye < Ye;
    if (!Q && (!Re || we === te)) return;
    Q = !1, te = we, r.style.transform = "translateY(" + te + "px)";
    const je = /* @__PURE__ */ new Map();
    let Oe = 0;
    xe = !1;
    const Te = me(te, te + ye);
    for (let qe = Te ? Te[0] : 0; Te && qe <= Te[1]; qe++) {
      const Qe = ie[qe];
      for (const lt of ba(Qe, z, re, ke)) {
        const G = z[lt.index], ve = u.get(G.s), ze = Qe.height - lt.dy;
        let Fe = -1, et = [0, 0, 0], ht = 0;
        if (ve === void 0) {
          if (v.has(G.s) || (xe = !0), et = e.colour(G), !et) continue;
        } else
          Fe = ve % zr, ht = Math.floor(ve / zr);
        const [bt, Bt] = Yh(G, lt.w, ze), I = (ke !== "plain" && G.m?.length > 1 ? 5 : 3) * be;
        let H = je.get(ht);
        H || je.set(ht, H = []), H.push(
          lt.x * be,
          (Qe.top + lt.dy - te) * be,
          lt.w * be,
          ze * be,
          bt,
          Bt,
          Fe,
          I,
          et[0],
          et[1],
          et[2]
        ), Oe++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Oe) return;
    const Ce = new Float32Array(Oe * hs);
    let Ve = 0;
    for (const qe of je.values())
      Ce.set(qe, Ve), Ve += qe.length;
    a.bufferData(a.ARRAY_BUFFER, Ce, a.STREAM_DRAW);
    let Pe = 0;
    for (const [qe, Qe] of je) {
      const lt = hs * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, lt, Pe), a.vertexAttribPointer(1, 4, a.FLOAT, !1, lt, Pe + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, lt, Pe + 32), a.bindTexture(i, p[qe] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Qe.length / hs), Pe += Qe.length * 4;
    }
  }
  function se() {
    S = !0, clearTimeout(C), cancelAnimationFrame(L), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    S || (se(), e.lost());
  }), t.prepend(r), {
    paint: fe,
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
const nl = 2500, Vh = 6e4, rl = 2, Xh = 200, al = 0.5, Jh = 2, Zh = 2, Qh = 3e3, $h = 4, sl = 1, ps = 2, ol = 4, ep = 3e7, ll = 1.2, gs = 110, tp = 40, np = 2200, rp = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Un = /* @__PURE__ */ new WeakMap();
function ap(t) {
  return Un.get(t).photo.getBoundingClientRect();
}
function sp(t) {
  const { cards: e } = Un.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function op(t, e, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, d = 0, v = r.look ?? "plain", p = 0, g = null, b = null, S = null, m = null, w = !1, E = !1, M = 0, P = 0, C = 0, A = r.onState || (() => {
  }), K = !0, X = 0, D = !1, L = !1;
  function B(T) {
    M <= 0 || (d = _i(a, d, M, T, (q, k, N) => {
      s.push({ top: p, height: N, from: q, to: k }), p += N + fn;
    }, v), W());
  }
  function Y() {
    if (b === null || w || M <= 0 || d >= b) return 0;
    const T = s.length ? d / s.length : Math.max(1, M / pa), q = s.length ? p / s.length : pa + fn, k = Math.round((b - d) / T * q);
    return Math.max(0, Math.min(k, ep - p));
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
    const k = document.createElement("div");
    k.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => q.classList.add("loaded")), N.addEventListener("error", () => q.classList.add("missing")), k.appendChild(N), q.appendChild(k), Un.set(q, { img: N, photo: k, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function de(T, q, k = !1) {
    const N = Un.get(q);
    for (const $ of [N.img, ...N.cards.map((le) => le.firstChild)])
      $.complete || $.removeAttribute("src");
    if (N.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", o.delete(T), N.kept = k && !q.contains(document.activeElement), N.kept) {
      i.push(q);
      return;
    }
    q.remove(), l.push(q);
  }
  function oe(T, q) {
    const k = Un.get(T);
    for (; k.cards.length < q; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const $ = document.createElement("img");
      $.decoding = "async", $.draggable = !1, $.fetchPriority = "low", $.addEventListener("load", () => N.classList.add("in")), N.appendChild($), T.insertBefore(N, T.firstChild), N.style.setProperty("--deep", String(k.cards.length + 1)), k.cards.push(N);
    }
    k.tally || (k.tally = document.createElement("span"), k.tally.className = "tally-chip", k.tally.innerHTML = rp + "<span>0</span>", k.photo.appendChild(k.tally));
  }
  const Q = (T) => v === "plain" ? [] : jv(T, to[v].steps.length);
  function xe(T, q, k, N, $) {
    const le = Un.get(T);
    k.length && oe(T, k.length), le.frames = k, le.w = N, le.h = $;
    for (const Ne of le.cards)
      Ne.hidden || (Ne.hidden = !0, Ne.className = "print");
    le.tally && (le.tally.lastChild.firstChild.data = String(q.n));
  }
  function fe(T, q) {
    const k = Iv(v, T.frames.length, T.w, T.h);
    T.frames.forEach((N, $) => {
      const le = T.cards[$];
      le.dataset.id = String(N.id), le.className = q ? "print" : "print prompt", le.style.setProperty("--rest", se(k[$].rest)), le.style.setProperty("--open", se(k[$].open)), le.hidden = !1, le.firstChild.src = "/t/" + N.s + ".webp";
    });
  }
  const se = ({ y: T, s: q }) => `translateY(${T.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let ie = 0;
  function z(T = te()) {
    if (clearTimeout(ie), ie = 0, v === "plain" || !K) return;
    const q = window.innerHeight, k = T - q / 2, N = Wn(s, k, k + q * 2);
    if (N)
      for (let $ = s[N[0]].from; $ < s[N[1]].to; $++) {
        const le = Un.get(o.get($));
        !le || le.asked || (le.asked = !0, le.frames.length && fe(le, ce === 0 && !le.kept && we.has($)));
      }
  }
  let re = 0, ke = 0, ce = 0;
  function pe(T) {
    ce < ll ? z(T) : (clearTimeout(ie), ie = setTimeout(() => {
      ce = 0, z();
    }, gs));
  }
  function Ae(T, q, k, N, $, le) {
    let Ne = o.get(T);
    const Ze = a[T];
    if (!Ne) {
      const wt = Q(Ze);
      Ne = ye(wt.length > 0), Ne.dataset.index = String(T);
      const jt = Un.get(Ne).img;
      xe(Ne, Ze, wt, N, $), jt.fetchPriority = le ? "high" : "low", Ne.classList.remove("loaded", "missing"), jt.src = "/t/" + Ze.s + ".webp";
      const bn = u?.has(Ze.s) ?? !1;
      Ne.classList.toggle("backed", bn), bn || c.push(T), r.fill && r.fill(Ne, Ze), Ne.isConnected || t.appendChild(Ne), o.set(T, Ne);
    }
    Ne.style.width = N + "px", Ne.style.height = $ + "px", Ne.style.transform = "translate(" + q + "px," + k + "px)";
  }
  function Ye(T) {
    return T.tint === void 0 && (T.tint = T.th ? r.average(T.th) : null), T.tint;
  }
  function me(T, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Un.get(T).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function be() {
    C = 0;
    const T = performance.now() + $h, q = [];
    for (const N of c) {
      const $ = o.get(N);
      $ && !$.classList.contains("loaded") && q.push(N);
    }
    q.sort((N, $) => Number(we.has($)) - Number(we.has(N)));
    let k = 0;
    for (; k < q.length && performance.now() < T; ) {
      const N = q[k++];
      me(o.get(N), a[N]);
    }
    c.length = 0;
    for (const N of q.slice(k)) c.push(N);
    c.length && (C = requestAnimationFrame(be));
  }
  let U = 0;
  const we = /* @__PURE__ */ new Set();
  let Re = 0, je = 0;
  function Oe(T, q, k) {
    cancelAnimationFrame(Re), Re = 0;
    const N = k || !u ? 1 / 0 : performance.now() + Zh, $ = s[T[0]].from, le = s[T[1]].to, Ne = [];
    for (const Ge of o.keys()) (Ge < $ || Ge >= le) && Ne.push(Ge);
    const Ze = [];
    for (let Ge = T[0]; Ge <= T[1]; Ge++) Ze.push(Ge);
    const wt = window.innerHeight, jt = (Ge) => Ge.top < q + wt && Ge.top + Ge.height > q, bn = (Ge) => jt(Ge) ? 0 : Ge.top < q === D ? 1 : 2;
    Ze.sort((Ge, _t) => bn(s[Ge]) - bn(s[_t]) || (D ? _t - Ge : Ge - _t)), we.clear();
    for (const Ge of Ze) {
      if (!jt(s[Ge])) break;
      for (let _t = s[Ge].from; _t < s[Ge].to; _t++) we.add(_t);
    }
    let mr = !1, $r = 0;
    const Jt = !Ve(q, wt);
    for (const Ge of Ze) {
      const _t = s[Ge];
      if (!(o.has(_t.from) && o.has(_t.to - 1))) {
        if (!(Jt && jt(_t)) && N < 1 / 0 && (mr = $r++ >= Jh || performance.now() > N))
          break;
        for (let wn = _t.from; wn < _t.to && Ne.length; wn++) {
          const cr = Ne.pop();
          de(cr, o.get(cr), !0);
        }
        Te(_t, jt(_t));
      }
    }
    for (const Ge of i) Ge.remove();
    for (l.push(...i.splice(0)); Ne.length && !(mr ||= performance.now() > N); ) {
      const Ge = Ne.pop();
      de(Ge, o.get(Ge));
    }
    mr && (Re = requestAnimationFrame(() => Ce())), c.length && !C && (C = requestAnimationFrame(be));
  }
  function Te(T, q) {
    for (const k of ba(T, a, M, v))
      Ae(k.index, k.x, T.top + k.dy, k.w, T.height - k.dy, q);
  }
  function Ce(T = !1) {
    if (!K) return;
    const q = window.innerHeight, k = window.scrollY, N = k - t.offsetTop, $ = performance.now();
    if (k !== re) {
      D = k > 0 && k < re;
      const jt = Math.max(1, $ - ke);
      ce += (Math.abs(k - re) / jt - ce) * (1 - Math.exp(-jt / tp)), re = X = k, ke = $;
    } else $ - ke >= gs && (ce = 0);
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
    const le = Ve(N, q), Ne = le ? al : D ? ps : sl, Ze = le ? al : D ? sl : ps, wt = Wn(s, N - q * Ne, N + q * (1 + Ze));
    if (wt) {
      if (k !== U && (U = k, bt = D ? Math.max(0, s[wt[0]].from - Xh) : s[wt[0]].from), clearTimeout(je), !T && ce >= ll && le) {
        clearTimeout(ie), je = setTimeout(Ce, gs);
        return;
      }
      Oe(wt, N, T), pe(N);
    }
  }
  function Ve(T, q) {
    const k = u && Wn(s, T, T + q);
    if (!k) return !1;
    const N = s[k[0]].from, $ = s[k[1]].to;
    let le = 0;
    for (let Ne = N; Ne < $; Ne++) u.has(a[Ne].s) || le++;
    return le <= ($ - N) * 0.1;
  }
  function Pe(T = te()) {
    return M <= 0 || !K ? !1 : p - (T + window.innerHeight) < nl;
  }
  function qe() {
    return r.readAhead && K && M > 0 && !w && a.length < Vh;
  }
  function Qe() {
    qe() ? ve(!0) : u ? u.load() : lt();
  }
  function lt() {
    for (let T = 0; T < rl; T++) H();
  }
  let G = Promise.resolve();
  function ve(T = !1) {
    return E || w || (E = !0, G = Fe(T)), G;
  }
  function ze(T) {
    typeof T.stacks == "number" ? (b = T.stacks, S = typeof T.total == "number" ? T.total : null, m = T.stacked ?? null) : typeof T.total == "number" && (b = T.total);
  }
  async function Fe(T) {
    const q = P;
    let k = !1;
    A({ loading: !T, count: a.length, exhausted: w, total: b, tiles: S, stacked: m });
    try {
      do {
        const N = await r.fetchPage(g);
        if (q !== P) return;
        for (const $ of N.photos) a.push($);
        g = N.next, w = g === null, ze(N), B(w), u?.spoil(), Ce(), u?.load(), A({ loading: !T, count: a.length, exhausted: w, total: b, tiles: S, stacked: m });
      } while (!w && Pe());
    } catch (N) {
      k = !0, q === P && A({ error: String(N) });
    } finally {
      q === P && (E = !1, A({ loading: !1, count: a.length, exhausted: w, total: b, tiles: S, stacked: m }), k || Qe());
    }
  }
  const et = /* @__PURE__ */ new Set();
  let ht = 0, bt = 0;
  function Bt(T) {
    for (let q = 0; q < a.length; q++) {
      bt >= a.length && (bt = 0);
      const { s: k } = a[bt++];
      if (!T(k)) return k;
    }
    return null;
  }
  const I = () => Bt((T) => et.has(T) || u?.has(T));
  async function H() {
    if (!r.readAhead || ht >= rl) return;
    ht++;
    let T = 0;
    for (let q; K && !E && T < 3 && (q = I()) !== null; ) {
      et.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), T = 0;
      } catch {
        T++, et.delete(q), await new Promise((k) => setTimeout(k, 1e3));
      }
    }
    ht--;
  }
  let _e = 0;
  function He() {
    K && (X = window.scrollY, !_e && (_e = requestAnimationFrame(() => {
      _e = 0;
      const T = te();
      Ce(), Ee && We(), Pe(T) && ve();
    })));
  }
  function $e(T) {
    const q = Wn(s, te(), te() + window.innerHeight), k = [];
    if (q)
      for (const le of s.slice(q[0], q[1] + 1))
        for (let Ne = le.from; Ne < le.to; Ne++)
          k.push({ id: a[Ne].id, at: Ne, offset: le.top - te() });
    for (const [le, Ne] of Array.from(o)) de(le, Ne);
    s.length = 0, c.length = 0, d = 0, p = 0, u?.spoil();
    let N = k[0];
    if (T) {
      T();
      const le = new Map(a.flatMap((Ze, wt) => (Ze.m ?? [Ze]).map((jt) => [jt.id, wt]))), Ne = k.filter((Ze) => le.has(Ze.id)).map((Ze) => ({ ...Ze, at: le.get(Ze.id), by: Math.abs(le.get(Ze.id) - Ze.at) }));
      N = Ne.reduce((Ze, wt) => wt.by < Ze.by ? wt : Ze, Ne[0]);
    }
    B(w);
    const $ = N && s.find((le) => le.to > N.at);
    $ && window.scrollY > 0 && window.scrollTo(0, $.top + t.offsetTop - N.offset), Ce(!0), Pe() && ve();
  }
  async function ut() {
    const T = ++P;
    E = !0, A({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const le = Wn(s, te(), te() + window.innerHeight * (1 + ps));
      return le ? s[le[1]].to : 0;
    }, k = [];
    let N = null, $ = !1;
    try {
      do {
        const le = await r.fetchPage(N);
        if (T !== P) return;
        k.push(...le.photos), N = le.next, ze(le);
      } while (N !== null && k.length < q());
      E = !1, g = N, w = N === null, $e(() => {
        a.length = 0;
        for (const le of k) a.push(le);
      });
    } catch (le) {
      $ = !0, T === P && A({ error: String(le) });
    } finally {
      T === P && ($ && (E = !1), A({ loading: !1, count: a.length, exhausted: w, total: b, tiles: S, stacked: m }), $ || Qe());
    }
  }
  function ne() {
    if (!K) return;
    const T = t.clientWidth;
    T === M || T <= 0 || (M = T, $e());
  }
  let he = !1, Ee = null, Be = 0, De = null, Me = !1;
  function Se(T, q) {
    const k = t.getBoundingClientRect();
    return { x: T - k.left, y: q - k.top };
  }
  function Ie(T) {
    De || (De = document.createElement("div"), De.className = "marquee", t.appendChild(De)), De.hidden = !1, De.style.width = T.right - T.left + "px", De.style.height = T.bottom - T.top + "px", De.style.transform = "translate(" + T.left + "px," + T.top + "px)";
  }
  function We() {
    if (!Ee) return;
    const { x: T, y: q } = Se(Ee.cx, Ee.cy);
    if (!Ee.live) {
      if (Math.abs(T - Ee.ax) < ol && Math.abs(q - Ee.ay) < ol) return;
      Ee.live = !0, r.sweepStart(Ee.index === null ? null : a[Ee.index], Ee.index);
    }
    const k = {
      left: Math.min(Ee.ax, T),
      right: Math.max(Ee.ax, T),
      top: Math.min(Ee.ay, q),
      bottom: Math.max(Ee.ay, q)
    };
    Ie(k), r.sweepMove(fs(s, a, M, k, v).map((N) => a[N]));
  }
  function it(T) {
    if (Me = !1, !he || T.button !== 0 || T.shiftKey) return;
    const { x: q, y: k } = Se(T.clientX, T.clientY), $ = fs(s, a, M, { left: q, top: k, right: q, bottom: k }, v);
    Ee = {
      ax: q,
      ay: k,
      cx: T.clientX,
      cy: T.clientY,
      index: $.length ? $[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Xe), window.addEventListener("pointerup", Ke), window.addEventListener("pointercancel", Ke);
  }
  function Xe(T) {
    Ee && (Ee.cx = T.clientX, Ee.cy = T.clientY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0, We();
    })));
  }
  function Ke(T) {
    if (!Ee) return;
    window.removeEventListener("pointermove", Xe), window.removeEventListener("pointerup", Ke), window.removeEventListener("pointercancel", Ke), cancelAnimationFrame(Be), Be = 0, Ee.cx = T.clientX, Ee.cy = T.clientY, We();
    const q = Ee.live;
    Ee = null, De && (De.hidden = !0), q && (Me = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", it);
  function Je(T) {
    const q = T.target.closest(".tile");
    if (q || !u) return q;
    const { x: k, y: N } = Se(T.clientX, T.clientY), [$] = fs(s, a, M, { left: k, top: N, right: k, bottom: N }, v);
    return $ === void 0 ? null : (Ce(!0), o.get($) ?? null);
  }
  function at(T) {
    if (Me) {
      Me = !1;
      return;
    }
    const q = Je(T);
    if (!q || !t.contains(q)) return;
    const k = Number(q.dataset.index), N = a[k];
    N && r.activate && r.activate(N, T, q, k);
  }
  t.addEventListener("click", at);
  function dt(T) {
    const q = Un.get(T.target.closest(".tile"));
    for (const k of q?.cards ?? []) k.classList.remove("prompt");
  }
  t.addEventListener("pointerover", dt);
  function Tt(T) {
    const q = r.menu && Je(T);
    if (!q) return;
    const k = Number(q.dataset.index);
    a[k] && r.menu(a[k], T, q, k);
  }
  t.addEventListener("contextmenu", Tt), window.addEventListener("scroll", He, { passive: !0 });
  let Mt = 0;
  const Ht = new ResizeObserver(() => {
    clearTimeout(Mt), Mt = setTimeout(ne, 100);
  });
  Ht.observe(t);
  const Ot = new IntersectionObserver(
    (T) => {
      K && T.some((q) => q.isIntersecting) && ve();
    },
    { rootMargin: "0px 0px " + nl + "px 0px" }
  );
  Ot.observe(e);
  let Gt = 3, kt = 0;
  function Nt() {
    !r.readAhead || Gt-- <= 0 || (u = Gh(t, {
      next: () => K ? Bt(u.asked) : null,
      colour: Ye,
      arrived: () => {
        u.freshen() && Ce();
      },
      idle: lt,
      lost: () => {
        u = null, $e(), Qe(), kt = setTimeout(() => {
          Nt(), Qe();
        }, Qh);
      }
    }));
  }
  return M = t.clientWidth, ve(), Nt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      P++, E = !1;
      for (const [T, q] of Array.from(o)) de(T, q);
      a.length = 0, s.length = 0, c.length = 0, d = 0, p = 0, g = null, b = null, S = null, m = null, w = !1, t.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Ce(), ve();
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
      T !== v && (v = T, M = t.clientWidth, $e());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(T) {
      T !== K && (K = T, clearTimeout(ie), T && (window.scrollTo(0, X), ne(), Ce(!0), L ? this.refresh() : Pe() ? ve() : Qe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return L = !K, L ? Promise.resolve() : (G = ut(), G);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(T) {
      return { item: a[T], tile: o.get(T) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(T) {
      const q = (N) => N.id === T || N.m?.some(($) => $.id === T);
      let k = 0;
      for (; ; ) {
        for (; k < a.length; k++) if (q(a[k])) return k;
        if (w) return -1;
        const N = a.length;
        if (await ve(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(T) {
      const q = o.get(T);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), np));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(T) {
      for (; T >= d && !w; ) {
        const $ = d;
        if (await ve(), d === $) break;
      }
      const q = s.find(($) => $.to > T);
      if (!q) return null;
      const k = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + q.top - k)), Ce(!0);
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
      he = T;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(T, q) {
      return a.slice(Math.min(T, q), Math.max(T, q) + 1);
    },
    destroy() {
      P++, K = !1, t.removeEventListener("click", at), t.removeEventListener("pointerover", dt), t.removeEventListener("contextmenu", Tt), clearTimeout(ie), t.removeEventListener("pointerdown", it), window.removeEventListener("pointermove", Xe), window.removeEventListener("pointerup", Ke), window.removeEventListener("pointercancel", Ke), window.removeEventListener("scroll", He), Ht.disconnect(), Ot.disconnect(), clearTimeout(Mt), clearTimeout(je), clearTimeout(kt), cancelAnimationFrame(Re), cancelAnimationFrame(C), u?.destroy(), cancelAnimationFrame(Be), De?.remove();
    }
  };
}
var lp = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function il(t, e) {
  ft(e, !0);
  let r = ae(e, "key", 3, ""), a = ae(e, "total", 3, null), s = ae(e, "triage", 3, !1), o = ae(e, "look", 3, "plain"), l = ae(e, "active", 3, !0), i = ae(e, "dated", 3, !1), c = ae(e, "excludedDirs", 19, () => []), u = ae(e, "selecting", 3, !1), d = ae(e, "selectedKeys", 19, () => []), v = ae(e, "onActivate", 3, () => {
  }), p = ae(e, "onMenu", 3, null), g = ae(e, "onOverride", 3, async () => null), b = ae(e, "onExcludeFolder", 3, () => {
  }), S = ae(e, "onState", 3, () => {
  }), m = ae(e, "onSweepStart", 3, () => {
  }), w = ae(e, "onSweepMove", 3, () => {
  }), E = ae(e, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), C = /* @__PURE__ */ J(null), A = null, K = "";
  const X = /* @__PURE__ */ F(() => new Set(d())), D = { null: "exclude", exclude: "include", include: "clear" };
  function L(G) {
    const ve = G.toLowerCase().startsWith(Jr.toLowerCase()) ? G.slice(Jr.length + 1) : G;
    return ve.length > 64 ? "…" + ve.slice(-64) : ve;
  }
  function B(G) {
    const ve = document.createElement("div");
    ve.className = "tile-path", G.appendChild(ve);
    const ze = document.createElement("button");
    ze.className = "chip", ze.type = "button", G.appendChild(ze);
    const Fe = document.createElement("button");
    Fe.className = "dirchip", Fe.type = "button", Fe.textContent = "Exclude folder", G.appendChild(Fe);
  }
  function Y(G, ve) {
    const ze = G.querySelector(".tile-path");
    ze && (ze.textContent = ve.p ? L(ve.p) : "");
    const Fe = G.querySelector(".dirchip");
    if (Fe) {
      const ht = vi(ve.p ?? ""), bt = ht !== "" && $s(c(), ht);
      Fe.hidden = ht === "", Fe.disabled = bt, Fe.dataset.state = bt ? "exclude" : "none", Fe.title = bt ? `Already excluded: ${ht}` : `Exclude everything in ${ht}, subfolders too`;
    }
    const et = G.querySelector(".chip");
    et && (et.dataset.state = ve.o || "none", et.textContent = ve.o === "exclude" ? "Excluded" : ve.o === "include" ? "Kept" : "Exclude this file", et.title = ve.o === "exclude" ? "You excluded this file. Click to keep it" : ve.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const W = Ph();
  let te = !0, ye = !1;
  function de() {
    return te && n(M).clientWidth > 0 && (W.update(A.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), ye), te = !1), W;
  }
  const oe = (G) => l() ? de().itemAt(G)?.d : void 0;
  let Q = null;
  function xe(G) {
    const ve = G.target.closest(".tile");
    if (!ve || G.ctrlKey || G.altKey || G.metaKey) return;
    const ze = Number(ve.dataset.index);
    if (G.key === "Tab" && G.shiftKey) {
      n(C).tabIndex = -1, setTimeout(() => n(C).tabIndex = 0);
      return;
    }
    if (G.key === "Enter" || G.key === " " && u()) {
      G.preventDefault(), G.repeat || v()(A.at(ze).item, ve, ze, G.shiftKey);
      return;
    }
    const Fe = de().step(ze, G.key, window.innerHeight - n(M).offsetTop, Q);
    Fe && (G.preventDefault(), Q = Fe.goal, Fe.at !== ze && fe(Fe.at));
  }
  async function fe(G) {
    se(G), A.at(G).tile || await A.walkTo(G), A.focus(G);
  }
  function se(G) {
    const { top: ve, height: ze } = W.rowOf(G), Fe = u() ? 78 : 14, et = ve + ze + n(M).offsetTop + Fe - window.innerHeight;
    window.scrollY > ve ? window.scrollTo(0, ve) : window.scrollY < et && window.scrollTo(0, et);
  }
  function ie() {
    const G = de().firstBelow(window.scrollY);
    G >= 0 && fe(G);
  }
  function z(G) {
    const ve = G.target.closest(".tile"), ze = ve && A.at(Number(ve.dataset.index)).item;
    if (!ze) return;
    const Fe = ze.d ? Pr(ze.d) : "No date";
    ve.setAttribute("role", "button"), ve.setAttribute("aria-label", ze.n > 1 ? `${Fe}, stack of ${ze.n}` : Fe);
  }
  function re() {
    n(C).tabIndex = 0, n(C).addEventListener("focus", ie), n(M).addEventListener("keydown", xe), n(M).addEventListener("pointerdown", () => Q = null), n(M).addEventListener("focusin", z);
  }
  function ke(G) {
    const ve = document.createElement("span");
    ve.className = "tick", G.appendChild(ve);
  }
  function ce(G, ve) {
    G.dataset.selected = n(X).has(no(ve)) ? "on" : "off";
  }
  hn(() => (A = op(n(M), n(P), {
    fetchPage: (G) => e.fetchPage(G),
    thumbHash: li,
    average: Ed,
    readAhead: !s(),
    extend: s() ? B : ke,
    fill: s() ? Y : ce,
    look: nn(() => o()),
    menu: p() ? (G, ve, ze, Fe) => {
      ve.preventDefault(), p()(G, ze, Fe, ve.clientX, ve.clientY);
    } : null,
    onState: (G) => {
      te = !0, ye = G.exhausted ?? ye, i() && requestIdleCallback(() => n(M) && de()), S()(G);
    },
    sweepStart: (G, ve) => m()(G, ve),
    sweepMove: (G) => w()(G),
    sweepEnd: () => E()(),
    activate: async (G, ve, ze, Fe) => {
      if (ve.target.closest(".dirchip")) {
        b()(G);
        return;
      }
      if (!ve.target.closest(".chip")) {
        v()(G, ze, Fe, ve.shiftKey);
        return;
      }
      const et = D[G.o ?? "null"];
      G.o = await g()(G, et), Y(ze, G);
    }
  }), K = r(), A.setSweeping(u()), A.setActive(l()), s() || re(), () => A?.destroy())), yt(() => {
    A?.setSweeping(u());
  }), yt(() => {
    const G = r(), ve = a(), ze = l(), Fe = o();
    A && (A.setActive(ze), ze && (A.setLook(Fe), te = !0, G !== K && (K = G, A.reset()), ve !== null && A.setTotal(ve)));
  });
  function pe(G) {
    return A?.walkTo(G);
  }
  function Ae() {
    return A?.refresh();
  }
  function Ye(G) {
    return A?.at(G);
  }
  function me(G) {
    A?.focus(G);
  }
  async function be(G) {
    return await A?.indexOf(G) ?? -1;
  }
  function U(G) {
    A?.flash(G);
  }
  function we(G, ve) {
    return A?.itemsBetween(G, ve) ?? [];
  }
  let Re = "";
  yt(() => {
    const G = c().join(`
`);
    !A || G === Re || (Re = G, A.refill());
  });
  let je = null;
  yt(() => {
    const G = d();
    !A || G === je || (je = G, A.refill());
  });
  var Oe = {
    walkTo: pe,
    refresh: Ae,
    tileAt: Ye,
    focusTile: me,
    indexOf: be,
    flash: U,
    itemsBetween: we
  }, Te = lp();
  Rt("resize", Xt, () => te = !0);
  var Ce = Ue(Te);
  {
    var Ve = (G) => {
      Oh(G, { dayAt: oe });
    };
    V(Ce, (G) => {
      i() && G(Ve);
    });
  }
  var Pe = h(Ce, 2);
  sn(Pe, (G) => _(C, G), () => n(C));
  var qe = h(Pe, 2);
  let Qe;
  var lt = f(qe);
  return sn(lt, (G) => _(P, G), () => n(P)), sn(qe, (G) => _(M, G), () => n(M)), j(() => {
    ue(Pe, "hidden", !l()), Qe = Le(qe, 1, "canvas", null, Qe, { selecting: u(), framed: o() === "framed" }), ue(qe, "hidden", !l());
  }), y(t, Te), vt(Oe);
}
var ip = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), cp = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), up = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), dp = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), fp = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), vp = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), hp = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), pp = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), gp = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function _p(t, e) {
  ft(e, !0);
  let r = ae(e, "rows", 19, () => []), a = ae(e, "rules", 19, () => []), s = ae(e, "root", 3, null), o = ae(e, "picked", 3, null), l = ae(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => e.screen.rule !== !1);
  function c(b) {
    const S = e.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return S ? Ga(S) : e.screen.label ? e.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((b) => [
    b.key,
    e.screen.rule === !1 ? null : hi(a(), e.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = In(), p = Ue(v);
  {
    var g = (b) => {
      var S = gp(), m = f(S), w = f(m), E = f(w);
      {
        var M = (D) => {
          var L = ip();
          y(D, L);
        };
        V(E, (D) => {
          n(i) && D(M);
        });
      }
      var P = h(E), C = f(P), A = h(P, 3);
      {
        var K = (D) => {
          var L = cp(), B = f(L);
          j(() => O(B, e.screen.heading[1])), y(D, L);
        };
        V(A, (D) => {
          e.screen.heading[1] && D(K);
        });
      }
      var X = h(m);
      ct(X, 21, r, Gn, (D, L, B) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(L).key));
        var W = pp();
        let te;
        var ye = f(W);
        {
          var de = (me) => {
            const be = /* @__PURE__ */ F(() => l().has(n(L).key));
            var U = dp(), we = f(U);
            let Re;
            var je = f(we);
            {
              var Oe = (Te) => {
                var Ce = up();
                y(Te, Ce);
              };
              V(je, (Te) => {
                n(be) && Te(Oe);
              });
            }
            j(
              (Te) => {
                Re = Le(we, 1, "check svelte-1v3p82v", null, Re, { on: n(be) }), ue(we, "aria-checked", n(be)), ue(we, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(n(L))]
            ), Z("click", we, (Te) => {
              Te.stopPropagation(), e.oncheck(n(L), B, Te.shiftKey);
            }), y(me, U);
          };
          V(ye, (me) => {
            n(i) && me(de);
          });
        }
        var oe = h(ye), Q = f(oe), xe = f(Q);
        {
          var fe = (me) => {
            var be = fp(), U = f(be);
            j(() => {
              ue(be, "aria-label", d[n(Y)]), ue(U, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(me, be);
          };
          V(xe, (me) => {
            n(Y) && me(fe);
          });
        }
        var se = h(Q, 2);
        {
          var ie = (me) => {
            var be = vp(), U = f(be);
            j(
              (we) => {
                ue(be, "aria-pressed", o() === n(L).key), O(U, we);
              },
              [() => c(n(L))]
            ), y(me, be);
          }, z = (me) => {
            var be = Yt();
            j((U) => O(be, U), [() => c(n(L))]), y(me, be);
          };
          V(se, (me) => {
            e.screen.sheet !== !1 ? me(ie) : me(z, -1);
          });
        }
        var re = h(oe), ke = f(re), ce = h(re), pe = f(ce), Ae = h(ce);
        {
          var Ye = (me) => {
            var be = hp(), U = f(be);
            j(() => O(U, n(L).detail ?? "")), y(me, be);
          };
          V(Ae, (me) => {
            e.screen.heading[1] && me(Ye);
          });
        }
        j(
          (me, be) => {
            te = Le(W, 1, "svelte-1v3p82v", null, te, {
              picked: o() === n(L).key,
              clickable: e.screen.sheet !== !1
            }), Le(Q, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(Q, "title", d[n(Y)] ?? ""), O(ke, me), O(pe, be);
          },
          [() => nt(n(L).paths), () => _n(n(L).bytes)]
        ), Z("click", W, () => e.onpick(n(L))), y(D, W);
      }), j(() => O(C, e.screen.heading[0] ?? "")), y(b, S);
    };
    V(p, (b) => {
      r().length && b(g);
    });
  }
  y(t, v), vt();
}
xt(["click"]);
var mp = /* @__PURE__ */ mn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), bp = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), wp = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), yp = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function cl(t, e) {
  ft(e, !0);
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
  var u = yp();
  let d;
  var v = f(u);
  {
    var p = (M) => {
      var P = mp();
      y(M, P);
    };
    V(v, (M) => {
      r() && M(p);
    });
  }
  var g = h(v, 2), b = f(g), S = h(g, 2);
  {
    var m = (M) => {
      var P = bp(), C = f(P);
      j(() => O(C, a().label)), Z("click", P, () => {
        a().run(), s()();
      }), y(M, P);
    };
    V(S, (M) => {
      a() && M(m);
    });
  }
  var w = h(S, 2);
  {
    var E = (M) => {
      var P = wp();
      Z("click", P, () => s()()), y(M, P);
    };
    V(w, (M) => {
      r() && M(E);
    });
  }
  Dt(u, (M) => qt?.(M)), j(() => {
    d = Le(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), O(b, e.text);
  }), Rt("pointerenter", u, i), Rt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), _r(1, u, () => Wa, () => ({ duration: 180 })), _r(2, u, () => Wa, () => ({ duration: 120 })), y(t, u), vt();
}
xt(["focusin", "focusout", "click"]);
var xp = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), kp = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), Sp = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), Ep = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), Tp = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), Mp = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ap = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Rp = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), Pp = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Cp = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Lp = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Op(t, e) {
  ft(e, !0);
  let r = ae(e, "version", 3, 0), a = ae(e, "excludedDirs", 19, () => []), s = ae(e, "picked", 3, null), o = ae(e, "busy", 3, !1), l = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Set()));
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
    const w = [], E = (A, K, X, D, L, B) => {
      const Y = n(l).get(A), W = n(i).has(A);
      if (w.push({
        key: A,
        name: K,
        depth: X,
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
        excluded: $s(a(), A)
      }), !(!W || !Y))
        for (const te of Y.children)
          E(te.path, te.name, X + 1, te.paths, te.bytes, te.deeper);
    }, M = n(l).get(e.root), P = M ? M.children.reduce((A, K) => A + K.paths, 0) + M.here.paths : 0, C = M ? M.children.reduce((A, K) => A + K.bytes, 0) + M.here.bytes : 0;
    return E(e.root, e.root, 0, P, C, !0), w;
  }), b = 8;
  var S = Lp(), m = h(f(S), 2);
  ct(m, 17, () => n(g), (w) => w.key, (w, E) => {
    var M = Cp(), P = Ue(M);
    let C;
    var A = f(P);
    let K;
    var X = h(A, 2);
    {
      var D = (ce) => {
        var pe = kp(), Ae = f(pe);
        {
          var Ye = (be) => {
            var U = Yt("…");
            y(be, U);
          }, me = (be) => {
            var U = xp(), we = f(U);
            j(() => ue(we, "d", n(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(be, U);
          };
          V(Ae, (be) => {
            n(E).loading ? be(Ye) : be(me, -1);
          });
        }
        j(() => {
          ue(pe, "aria-expanded", n(E).expanded), ue(pe, "aria-label", `${n(E).expanded ? "Close" : "Open"} ${n(E).name ?? ""}`), ue(pe, "title", n(E).expanded ? "Close" : "Open");
        }), Z("click", pe, () => v(n(E).key)), y(ce, pe);
      }, L = (ce) => {
        var pe = Sp();
        y(ce, pe);
      };
      V(X, (ce) => {
        n(E).deeper ? ce(D) : ce(L, -1);
      });
    }
    var B = h(X, 2);
    {
      var Y = (ce) => {
        var pe = Ep(), Ae = f(pe);
        j(() => O(Ae, n(E).key)), y(ce, pe);
      }, W = (ce) => {
        var pe = Tp(), Ae = f(pe);
        j(() => {
          ue(pe, "title", `Show the kept files in ${n(E).key ?? ""}`), O(Ae, n(E).name);
        }), Z("click", pe, () => e.onpick(n(E))), y(ce, pe);
      };
      V(B, (ce) => {
        n(E).depth === 0 ? ce(Y) : ce(W, -1);
      });
    }
    var te = h(B, 2), ye = f(te), de = h(te, 2), oe = f(de), Q = h(de, 2), xe = f(Q);
    {
      var fe = (ce) => {
        var pe = Mp();
        j(() => {
          pe.disabled = o() || n(E).excluded, ue(pe, "aria-label", `Exclude ${n(E).name ?? ""}`), ue(pe, "title", n(E).excluded ? "Already excluded" : `Exclude everything in ${n(E).key}, subfolders included. Saved at once.`);
        }), Z("click", pe, () => e.onexclude(n(E))), y(ce, pe);
      };
      V(xe, (ce) => {
        n(E).depth > 0 && ce(fe);
      });
    }
    var se = h(P, 2);
    {
      var ie = (ce) => {
        var pe = Ap();
        let Ae;
        j((Ye) => Ae = Et(pe, "", Ae, Ye), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), y(ce, pe);
      }, z = (ce) => {
        var pe = Rp();
        let Ae;
        var Ye = f(pe);
        j(
          (me, be, U) => {
            Ae = Et(pe, "", Ae, me), O(Ye, `${be ?? ""} files directly inside · ${U ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
            }),
            () => nt(n(E).here.paths),
            () => _n(n(E).here.bytes)
          ]
        ), y(ce, pe);
      };
      V(se, (ce) => {
        n(E).expanded && n(E).failed ? ce(ie) : n(E).expanded && n(E).here && n(E).here.paths > 0 && ce(z, 1);
      });
    }
    var re = h(se, 2);
    {
      var ke = (ce) => {
        var pe = Pp();
        let Ae;
        j((Ye) => Ae = Et(pe, "", Ae, Ye), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), y(ce, pe);
      };
      V(re, (ce) => {
        n(E).truncated && ce(ke);
      });
    }
    j(
      (ce, pe, Ae) => {
        C = Le(P, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(E).key,
          gone: n(E).excluded
        }), K = Et(A, "", K, ce), O(ye, pe), O(oe, Ae);
      },
      [
        () => ({ width: `${Math.min(n(E).depth, b) * 11}px` }),
        () => nt(n(E).paths),
        () => _n(n(E).bytes)
      ]
    ), y(w, M);
  }), y(t, S), vt();
}
xt(["click"]);
var Np = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), jp = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Ip = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), zp = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Fp = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Dp = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), qp = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Bp = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Hp(t, e) {
  ft(e, !0);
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
  let i = /* @__PURE__ */ J(gt(Hu())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(gt(ui())), v = /* @__PURE__ */ J(gt(window.innerWidth));
  const p = (Y) => n(d) === "light" ? Y.light : Y.dark, g = (Y) => Y in xr ? xr : ar, b = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, S = /* @__PURE__ */ F(() => JSON.stringify(n(i), null, 2));
  hn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        _(i, os(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    Zs();
  });
  function m(Y) {
    _(i, os({ ...n(i), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function w(Y) {
    _(i, os(Y), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function E(Y) {
    m({ [Y]: g(Y)[Y] });
  }
  function M() {
    _(d, di(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(S)), _(u, !0);
  }
  var C = Bp();
  let A;
  var K = f(C), X = h(f(K), 4), D = f(X), L = h(K, 2);
  {
    var B = (Y) => {
      var W = qp();
      {
        const Re = (Oe, Te = rn, Ce = rn, Ve = rn) => {
          var Pe = Np();
          let qe;
          j(() => {
            qe = Le(Pe, 1, "undo svelte-1hh0fwb", null, qe, { idle: !Ce() }), ue(Pe, "aria-label", `Reset ${Te() ?? ""}`);
          }), Z("click", Pe, function(...Qe) {
            Ve()?.apply(this, Qe);
          }), y(Oe, Pe);
        };
        var te = h(f(W), 2);
        ct(te, 17, () => a, Gn, (Oe, Te) => {
          var Ce = Ip(), Ve = f(Ce), Pe = f(Ve), qe = h(Ve, 2), Qe = f(qe), lt = h(qe, 2);
          ct(lt, 17, () => n(Te).rows, Gn, (G, ve) => {
            var ze = /* @__PURE__ */ F(() => Er(n(ve), 5));
            let Fe = () => n(ze)[0], et = () => n(ze)[1], ht = () => n(ze)[2], bt = () => n(ze)[3], Bt = () => n(ze)[4];
            const I = /* @__PURE__ */ F(() => n(i)[Fe()] !== g(Fe())[Fe()]), H = /* @__PURE__ */ F(() => typeof bt() == "function" ? bt()(n(v)) : bt());
            var _e = jp();
            let He;
            var $e = f(_e), ut = f($e), ne = h($e, 2), he = h(ne, 2), Ee = h(he, 2);
            Re(Ee, et, () => n(I), () => () => E(Fe())), j(() => {
              He = Le(_e, 1, "row svelte-1hh0fwb", null, He, { moved: n(I) }), O(ut, et()), ue(ne, "min", ht()), ue(ne, "max", n(H)), ue(ne, "step", Bt()), ue(ne, "aria-label", et()), Fr(ne, n(i)[Fe()]), ue(he, "min", ht()), ue(he, "max", n(H)), ue(he, "step", Bt()), ue(he, "aria-label", `${et() ?? ""} value`), Fr(he, n(i)[Fe()]);
            }), Z("input", ne, (Be) => m({ [Fe()]: Number(Be.currentTarget.value) })), Z("input", he, (Be) => m({ [Fe()]: Number(Be.currentTarget.value) })), y(G, _e);
          }), j(() => {
            O(Pe, n(Te).title), O(Qe, n(Te).note);
          }), y(Oe, Ce);
        });
        var ye = h(te, 2), de = f(ye), oe = h(ye, 2), Q = f(oe), xe = h(oe, 2);
        ct(xe, 17, () => Bu, Gn, (Oe, Te) => {
          const Ce = /* @__PURE__ */ F(() => p(n(Te))), Ve = /* @__PURE__ */ F(() => n(i)[n(Ce)]), Pe = /* @__PURE__ */ F(() => n(Te).base[n(Ce)]);
          var qe = Fp(), Qe = f(qe), lt = f(Qe), G = h(lt), ve = f(G), ze = h(Qe, 2), Fe = f(ze), et = h(ze, 2);
          ct(et, 17, () => o, Gn, (I, H) => {
            var _e = /* @__PURE__ */ F(() => Er(n(H), 3));
            let He = () => n(_e)[0], $e = () => n(_e)[1], ut = () => n(_e)[2];
            const ne = /* @__PURE__ */ F(() => n(Ve)[He()] !== n(Pe)[He()]);
            var he = zp();
            let Ee;
            var Be = f(he), De = f(Be), Me = h(Be, 2), Se = h(Me, 2), Ie = h(Se, 2);
            Re(Ie, $e, () => n(ne), () => () => m({
              [n(Ce)]: { ...n(Ve), [He()]: n(Pe)[He()] }
            })), j(() => {
              Ee = Le(he, 1, "row svelte-1hh0fwb", null, Ee, { moved: n(ne) }), O(De, $e()), ue(Me, "max", ut()), ue(Me, "step", ut() === 1 ? 0.01 : 1), ue(Me, "aria-label", `${n(d) ?? ""} ${s[n(Te).dark].title ?? ""} ${$e() ?? ""}`), Fr(Me, n(Ve)[He()]), ue(Se, "max", ut()), ue(Se, "step", ut() === 1 ? 0.01 : 1), ue(Se, "aria-label", `${n(d) ?? ""} ${s[n(Te).dark].title ?? ""} ${$e() ?? ""} value`), Fr(Se, n(Ve)[He()]);
            }), Z("input", Me, (We) => m({
              [n(Ce)]: {
                ...n(Ve),
                [He()]: Number(We.currentTarget.value)
              }
            })), Z("input", Se, (We) => m({
              [n(Ce)]: {
                ...n(Ve),
                [He()]: Number(We.currentTarget.value)
              }
            })), y(I, he);
          });
          var ht = h(et, 2);
          let bt;
          var Bt = f(ht);
          j(
            (I, H) => {
              O(lt, `${s[n(Te).dark].title ?? ""} `), O(ve, n(d)), O(Fe, s[n(Te).dark].note), bt = Et(ht, "", bt, I), O(Bt, H);
            },
            [
              () => ({ background: b(n(Ve)) }),
              () => b(n(Ve))
            ]
          ), y(Oe, qe);
        });
        var fe = h(xe, 2), se = h(f(fe), 4);
        let je;
        var ie = f(se), z = f(ie), re = h(ie, 2);
        Re(re, () => "Blur at the edge", () => n(i).blurEdge !== xr.blurEdge, () => () => E("blurEdge"));
        var ke = h(fe, 2), ce = h(f(ke), 4);
        ct(ce, 21, () => l, Gn, (Oe, Te) => {
          var Ce = /* @__PURE__ */ F(() => Er(n(Te), 2));
          let Ve = () => n(Ce)[0], Pe = () => n(Ce)[1];
          var qe = Dp(), Qe = f(qe), lt = f(Qe), G = h(Qe);
          j(() => {
            O(lt, Ve()), O(G, ` — ${Pe() ?? ""}`);
          }), y(Oe, qe);
        });
        var pe = h(ke, 2), Ae = h(f(pe), 4), Ye = f(Ae), me = h(Ye, 2), be = h(me, 2), U = f(be), we = h(Ae, 2);
        j(() => {
          O(de, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O(Q, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), je = Le(se, 1, "row toggle svelte-1hh0fwb", null, je, { moved: n(i).blurEdge !== xr.blurEdge }), Au(z, n(i).blurEdge), O(U, n(u) ? "Copied" : "Copy"), Fr(we, n(S));
        }), Z("click", oe, M), Z("change", z, (Oe) => m({ blurEdge: Oe.currentTarget.checked })), Z("click", Ye, () => w(ar)), Z("click", me, () => w(xr)), Z("click", be, P);
      }
      y(Y, W);
    };
    V(L, (Y) => {
      n(c) && Y(B);
    });
  }
  j(() => {
    A = Le(C, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(c) }), ue(X, "title", n(c) ? "Fold away" : "Open"), O(D, n(c) ? "–" : "+");
  }), $l("innerWidth", (Y) => _(v, Y, !0)), Z("click", X, () => _(c, !n(c))), y(t, C), vt();
}
xt(["click", "input", "change"]);
function _s(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Kp = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), Yp = /* @__PURE__ */ R("<h2> </h2>"), Up = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Wp = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Gp = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Vp = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Xp = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Jp = /* @__PURE__ */ R("<!> <!> <!>", 1), Zp = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Qp = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), $p = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), eg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), tg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ng = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), rg = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ag = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), sg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), og = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), lg = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), ig = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function cg(t, e) {
  ft(e, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ J(gt([])), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(gt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(null), v = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), S = /* @__PURE__ */ J(!1), m = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(!1), M = /* @__PURE__ */ J(gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ J(null), C = /* @__PURE__ */ J(null), A = /* @__PURE__ */ J(0), K = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(gt({})), D = /* @__PURE__ */ J("newest"), L = /* @__PURE__ */ J(gt(Gf())), B = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(null), W = /* @__PURE__ */ J(null), te = /* @__PURE__ */ J(null), ye = /* @__PURE__ */ J(gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const de = /* @__PURE__ */ F(() => n(W) ? n(te) : n(Y)), oe = /* @__PURE__ */ F(() => n(W) ? n(ye) : n(M));
  let Q = /* @__PURE__ */ J(null), xe = /* @__PURE__ */ J(!1), fe = /* @__PURE__ */ J(gt([])), se = /* @__PURE__ */ J(null), ie = null;
  const z = /* @__PURE__ */ F(() => qo[n(s)]), re = /* @__PURE__ */ F(() => n(z).table !== !1), ke = /* @__PURE__ */ F(() => n(re) || n(z).tree === !0), ce = /* @__PURE__ */ F(() => n(z).sheet !== !1 && (n(c) !== null || !n(ke))), pe = /* @__PURE__ */ F(() => ({
    sort: n(D),
    ...Yo(n(L)),
    ...Object.fromEntries(Object.entries(n(X)).filter(([, x]) => x.length > 0))
  })), Ae = /* @__PURE__ */ F(() => n(X).kind?.length ? { kind: n(X).kind } : {}), Ye = /* @__PURE__ */ F(() => ({
    sort: "oldest",
    day: n(W)?.day,
    ...Yo(n(L)),
    ...n(Ae)
  })), me = /* @__PURE__ */ F(() => n(L).on ? n(L).look : "plain"), be = /* @__PURE__ */ F(() => n(fe).map((x) => x.key)), U = /* @__PURE__ */ F(() => Mh(n(fe))), we = /* @__PURE__ */ F(() => mi(n(L)));
  yt(() => {
    n(we), nn(() => {
      _(fe, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && _(C, null);
    });
  }), yt(() => {
    n(pe), nn(() => {
      _(se, null);
    });
  });
  const Re = /* @__PURE__ */ F(() => n(a) === "grid" ? `grid:${JSON.stringify(n(pe))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), je = /* @__PURE__ */ F(() => n(z).rule === !1 || n(u).size === 0 ? [] : n(l).filter((x) => n(u).has(x.key)).map((x) => n(z).toRule(x, n(o))).filter((x) => x && hi(n(v)?.rules ?? [], x) !== "exclude")), Oe = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Te = Nu();
  function Ce(x, ee = null) {
    const { text: ge, again: st } = Sv(x), pt = new Set(n(P)?.retries);
    ee && st && pt.add(ee), _(P, { text: ge, retries: pt }, !0);
  }
  function Ve() {
    const { retries: x } = n(P);
    _(P, null);
    for (const ee of x) ee();
  }
  async function Pe(x, ee = null) {
    try {
      return n(P)?.retries.size || _(P, null), await x();
    } catch (ge) {
      return Ce(ge, ee), null;
    }
  }
  function qe(x, { undo: ee = null } = {}) {
    _(C, { text: x, undo: ee }, !0);
  }
  const Qe = () => n(de)?.refresh();
  async function lt(x) {
    const ee = await x;
    return n(P)?.retries.has(Qe) && _(P, null), ee;
  }
  function G({ error: x, ...ee }) {
    return x && Ce(x, Qe), ee;
  }
  const ve = ju(
    () => {
      _(m, !0), Pe(async () => {
        const x = n(c), ee = x?.at === "end" || x?.at === void 0 ? void 0 : 0, { stale: ge, value: st } = await Te(() => At.counts(x, ee));
        ge || (_(v, st, !0), _(p, x, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function ze() {
    _(g, "loading");
    const x = await Pe(() => At.files());
    _(g, x, !0), _(S, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Fe(x = !1) {
    if (n(a) !== "triage" || !n(re)) {
      _(l, [], !0);
      return;
    }
    _(E, !0);
    const ee = n(z).name === "source_folder" && n(o) ? { root: n(o) } : {};
    x && (ee.live = "1");
    const ge = await Pe(() => At.screen(n(z).name, ee));
    _(l, ge?.rows ?? [], !0), _(E, !1);
  }
  let et = !1;
  yt(() => {
    n(s), n(a), nn(() => {
      _(i, null), _(c, null), _(o, null), H(), n(a) === "triage" && (Fe(), ve.now(), et || (et = !0, ze()));
    });
  }), yt(() => {
    n(o), nn(() => {
      n(a) === "triage" && (H(), Fe());
    });
  });
  async function ht() {
    await Pe(
      async () => {
        _(K, await At.facets(), !0);
      },
      ht
    );
  }
  hn(ht), yt(() => {
    if (!n(K)) return;
    const x = n(K).stacking?.levels ?? [];
    nn(() => {
      const ee = Vf(n(L), x);
      ee !== n(L) && _(L, Ko(ee), !0);
    });
  });
  function bt(x, ee) {
    _(X, { ...n(X), [x]: ee }, !0);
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
        ), _(o, x.key, !0), ve();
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
      ), ve();
    }
  }
  function I(x, ee, ge) {
    const st = new Set(n(u)), pt = !st.has(x.key), Zt = ge && n(d) !== null ? n(l).findIndex((mt) => mt.key === n(d)) : -1, [on, Pt] = Zt < 0 ? [ee, ee] : Zt < ee ? [Zt, ee] : [ee, Zt];
    for (let mt = on; mt <= Pt; mt++)
      pt ? st.add(n(l)[mt].key) : st.delete(n(l)[mt].key);
    _(u, st, !0), _(d, x.key, !0);
  }
  function H() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function _e(x) {
    _(c, x, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), ve();
  }
  function He(x = !1) {
    _(c, null), _(i, null), x && _(o, null), ve.now();
  }
  async function $e() {
    _(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Uc(A), await Fe(), ve.now();
  }
  async function ut() {
    if (!n(c)) return;
    _(w, !0);
    const x = n(c).at === "end" ? void 0 : 0, ee = await Pe(() => At.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      },
      x
    ));
    _(w, !1), ee && (_(c, null), _(i, null), await $e());
  }
  async function ne() {
    const x = n(je);
    if (!x.length) {
      H();
      return;
    }
    _(w, !0);
    for (const ee of x)
      if (!await Pe(() => At.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      }))) break;
    _(w, !1), H(), _(c, null), _(i, null), await $e();
  }
  async function he(x) {
    if (!x || $s(n(Oe), x)) return;
    _(w, !0);
    const ee = await Pe(() => At.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${n(z).id} ${n(z).title}`
    }));
    _(w, !1), ee && await $e();
  }
  const Ee = (x) => he(vi(x.p ?? "")), Be = (x) => he(x.key);
  async function De(x) {
    _(w, !0), await Pe(() => At.deleteRule(x.id)), _(w, !1), await $e();
  }
  async function Me(x, ee) {
    _(w, !0), await Pe(() => At.moveRule(x.id, ee)), _(w, !1), await $e();
  }
  async function Se() {
    await Pe(async () => {
      _(K, await At.facets(), !0);
    });
  }
  async function Ie(x, ee) {
    const ge = await Pe(() => At.override(x.s, ee));
    return ge ? (_(S, !0), ve(), ge.decision) : x.o ?? null;
  }
  async function We(x) {
    if (n(a) !== "grid") return At.page(n(c), x);
    const ee = n(Re), ge = x ? 1e3 : 200, st = await lt(At.photos({ limit: ge, ...n(pe), ...x || {} }));
    return n(fe).length && ee === n(Re) && _(fe, Eh(n(fe), st.photos.map(la)), !0), st;
  }
  const it = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function Xe(x, ee, ge, st = !1) {
    if (n(a) === "grid") {
      if (n(xe) && !n(W)) {
        if (st && n(se) !== null) {
          const pt = n(Y)?.itemsBetween(n(se), ge) ?? [];
          _(fe, Qo(n(fe), pt.map(la), !Je(x)), !0);
        } else
          _(fe, Zo(n(fe), la(x)), !0);
        _(se, ge, !0);
        return;
      }
      Ke(x, ee, ge);
      return;
    }
    Pe(() => At.revealOrigin(x.id));
  }
  function Ke(x, ee, ge) {
    _(
      B,
      {
        name: x.k ?? null,
        frames: it(x),
        cover: x.id,
        origin: ee && ap(ee),
        prints: ee ? sp(ee) : /* @__PURE__ */ new Map(),
        at: ge,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Je = (x) => n(fe).some((ee) => ee.key === no(x));
  function at(x, ee) {
    ie = {
      from: n(fe),
      adding: x === null || !Je(x)
    }, ee !== null && _(se, ee, !0);
  }
  function dt(x) {
    _(fe, Qo(ie.from, x.map(la), ie.adding), !0);
  }
  function Tt() {
    ie = null;
  }
  function Mt() {
    _(fe, [], !0), _(se, null);
  }
  function Ht() {
    const x = n(fe);
    Mt(), !(x.length < 2) && qe("Selection cleared", {
      undo: () => {
        _(xe, !0), _(fe, x, !0);
      }
    });
  }
  function Ot(x, ee) {
    _(xe, !0), _(fe, Zo(n(fe), la(x)), !0), _(se, ee, !0);
  }
  const Gt = /* @__PURE__ */ F(() => n(B) !== null && _s(n(B).at, -1, n(oe).count, n(oe).exhausted) !== null), kt = /* @__PURE__ */ F(() => n(B) !== null && _s(n(B).at, 1, n(oe).count, n(oe).exhausted) !== null), Nt = 120;
  let T = !1, q = 0;
  async function k(x, ee = !1) {
    const ge = performance.now();
    if (!n(B) || T || ee && ge - q < Nt) return;
    const st = _s(n(B).at, x, n(oe).count, n(oe).exhausted);
    if (st !== null) {
      q = ge, T = !0;
      try {
        const pt = await n(de)?.walkTo(st);
        if (!pt || !n(B)) return;
        Ke(pt.item, pt.tile, st), n(B).still = !0;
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
        for (const ge of [x + 1, x - 1]) {
          const st = ge >= 0 && ge < n(oe).count ? n(de)?.tileAt(ge)?.item : null;
          st && (new Image().src = `/d/${st.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function N() {
    const x = n(B)?.at ?? null;
    _(B, null), await gr(), x !== null && n(de)?.focusTile(x);
  }
  function $(x) {
    Pe(() => At.revealPhoto(x.id));
  }
  let le = /* @__PURE__ */ J(!1);
  async function Ne(x) {
    if (n(le)) return !1;
    _(le, !0);
    try {
      return await Pe(async () => (await At.fixStack(x), !0)) ? (n(
        W
        // hidden, so it waits until it is shown
      ) && n(Y)?.refresh(), await n(de)?.refresh(), !0) : !1;
    } finally {
      _(le, !1);
    }
  }
  async function Ze(x, ee) {
    const { frames: ge, cover: st, taken: pt } = n(B), Zt = x === "cover" ? Rv(ge, ee) : x === "remove" ? Pv(ee) : Cv(ge, pt);
    if (!await Ne(Zt) || (qe(x === "reset" && ge.length === 1 ? "Put back in its stack" : wt[x]), !n(B))) return;
    const on = x === "remove" ? ge.filter((yn) => yn.id !== ee.id) : ge, Pt = x === "cover" ? ee : on.find((yn) => yn.id === st) ?? on[0], mt = await n(de)?.indexOf(Pt.id) ?? -1;
    if (!n(B)) return;
    if (mt < 0) {
      _(B, null);
      return;
    }
    const { item: ln, tile: ur } = n(de).tileAt(mt);
    Ke(ln, ur, mt), n(B).still = !0, n(B).taken = x === "remove" ? [...pt, ee.s] : x === "reset" ? [] : pt;
  }
  const wt = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function jt() {
    const [x] = n(fe)[0].ids, { photos: ee } = n(U);
    if (!await Ne(Av(n(fe)))) return;
    Mt(), qe(`Stacked ${nt(ee)} photos`);
    const ge = await n(Y)?.indexOf(x) ?? -1;
    ge >= 0 && n(Y).flash(ge);
  }
  function bn(x, ee, ge, st, pt) {
    _(Q, { item: x, tile: ee, at: ge, x: st, y: pt }, !0);
  }
  function mr() {
    const x = n(Q)?.at ?? null;
    _(Q, null), x !== null && n(de)?.focusTile(x);
  }
  function $r({ item: x, tile: ee, at: ge }) {
    return [
      {
        label: x.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ke(x, ee, ge)
      },
      ...n(W) ? [] : [{ label: "Same day", run: () => cr(x.id, ge) }],
      { label: "Show in folder", run: () => $(x) },
      ...n(W) ? [] : [
        {
          label: Je(x) ? "Deselect" : "Select",
          run: () => Ot(x, ge)
        }
      ]
    ];
  }
  const Jt = (x) => At.day({ photo: x, ...n(Ae) }).catch(() => null), Ge = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function _t(x, ee) {
    const ge = await Pe(() => At.day({ ...x, ...n(Ae) }), ee);
    return ge && !ge.day && qe("That photo has no date, so it is not in any day"), ge?.day ? ge : null;
  }
  let wn = null;
  async function cr(x, ee) {
    const ge = await _t({ photo: x }, () => cr(x, ee));
    !ge || n(W) || (_(B, null), wn = ee, history.pushState({ photo: x, entered: !0 }, "", Ge(ge.day)), _(W, { ...ge, photo: x }, !0));
  }
  async function Ea(x) {
    const ee = await _t({ day: x }, () => Ea(x));
    !ee || !n(W) || (history.replaceState({ ...history.state, photo: null }, "", Ge(ee.day)), _(W, { ...ee, photo: null }, !0));
  }
  function ea() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ge(null)), Qn();
  }
  async function Qn() {
    _(B, null), _(Q, null), n(W) && (_(W, null), await gr(), wn !== null && n(Y)?.flash(wn), wn = null);
  }
  async function Fn() {
    const x = new URLSearchParams(location.search).get("day"), ee = x ? await _t({ day: x }, Fn) : null;
    if (!ee) {
      Qn();
      return;
    }
    _(B, null), _(Q, null), _(W, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  hn(Fn), yt(() => {
    const x = n(W)?.photo, ee = n(te);
    !x || !ee || nn(async () => {
      const ge = await ee.indexOf(x);
      ge < 0 || n(W)?.photo !== x || (await ee.walkTo(ge), ee.flash(ge));
    });
  });
  const ta = (x) => lt(At.photos({ limit: 500, ...n(Ye), ...x || {} }));
  async function wi() {
    const { photos: x } = n(U);
    try {
      await navigator.clipboard.writeText(Rh(
        {
          stacking: n(L),
          sort: n(D),
          filters: n(X)
        },
        n(fe)
      )), qe(`Copied the ${x === 1 ? "id" : "ids"} of ${nt(x)} ${x === 1 ? "photo" : "photos"}`);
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
    x.key !== "Escape" || n(a) !== "grid" || n(B) || n(Q) || document.querySelector(".popover") || (n(W) ? ea() : n(fe).length ? Ht() : _(xe, !1));
  }
  yt(() => {
    document.title = n(W) ? `${Pr(n(W).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ro = ig();
  Rt("popstate", Xt, Fn), Rt("keydown", Xt, yi, !0);
  var ao = Ue(ro);
  {
    var xi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(L).on && n(fe).length > 1 ? jt : null);
        yv(x, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(X);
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
          onleaveday: ea,
          get selecting() {
            return n(xe);
          },
          get selectedTally() {
            return n(U);
          },
          onfilter: bt,
          onsort: (ge) => _(D, ge, !0),
          onstack: (ge) => _(L, Ko(ge), !0),
          onclear: () => _(X, {}, !0),
          onselecting: (ge) => {
            _(xe, ge, !0), ge || Ht();
          },
          oncopy: wi,
          get onstackthese() {
            return n(ee);
          },
          get fixing() {
            return n(le);
          },
          ondeselect: Ht,
          ontriage: () => _(a, "triage")
        });
      }
    };
    V(ao, (x) => {
      n(a) === "grid" && x(xi);
    });
  }
  var so = h(ao, 2);
  {
    var ki = (x) => {
      Hp(x, {});
    };
    V(so, (x) => {
      r && x(ki);
    });
  }
  var $a = h(so, 2);
  let oo;
  var lo = f($a);
  {
    var Si = (x) => {
      var ee = Zp(), ge = f(ee), st = h(ge, 4);
      ct(st, 21, () => qo, Gn, (Vt, cn, Dn) => {
        var St = Kp();
        let un;
        var Pn = f(St), $n = f(Pn), Kt = h(Pn, 1, !0);
        j(() => {
          un = Le(St, 1, "nav svelte-1n46o8q", null, un, { on: Dn === n(s) }), ue(St, "aria-current", Dn === n(s) ? "page" : void 0), O($n, n(cn).id), O(Kt, n(cn).title);
        }), Z("click", St, () => _(s, Dn, !0)), y(Vt, St);
      });
      var pt = h(st, 2);
      {
        var Zt = (Vt) => {
          var cn = Yp(), Dn = f(cn);
          j(() => O(Dn, n(z).picker)), y(Vt, cn);
        };
        V(pt, (Vt) => {
          n(z).picker && Vt(Zt);
        });
      }
      var on = h(pt, 2);
      {
        var Pt = (Vt) => {
          var cn = Jp(), Dn = Ue(cn);
          {
            var St = (Kt) => {
              var $t = Vp(), en = f($t);
              {
                var Cn = (Bn) => {
                  var Hn = Up(), tn = Ue(Hn), Kn = /* @__PURE__ */ F(() => He.bind(null, !0)), na = h(tn, 2), ra = f(na);
                  j(() => O(ra, `in ${n(o) ?? ""}`)), Z("click", tn, function(...aa) {
                    n(Kn)?.apply(this, aa);
                  }), y(Bn, Hn);
                }, qn = (Bn) => {
                  var Hn = Gp(), tn = Ue(Hn), Kn = f(tn), na = h(tn, 2);
                  {
                    var ra = (aa) => {
                      var Ii = Wp();
                      y(aa, Ii);
                    };
                    V(na, (aa) => {
                      n(l)[0]?.scope === "whole inventory" && aa(ra);
                    });
                  }
                  j(() => O(Kn, n(z).relive)), Z("click", tn, () => Fe(!0)), y(Bn, Hn);
                };
                V(en, (Bn) => {
                  n(z).drill && n(o) ? Bn(Cn) : Bn(qn, -1);
                });
              }
              y(Kt, $t);
            };
            V(Dn, (Kt) => {
              (n(z).drill && n(o) || n(z).relive) && Kt(St);
            });
          }
          var un = h(Dn, 2);
          {
            var Pn = (Kt) => {
              var $t = Xp();
              y(Kt, $t);
            };
            V(un, (Kt) => {
              n(E) && Kt(Pn);
            });
          }
          var $n = h(un, 2);
          {
            let Kt = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            _p($n, {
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
          y(Vt, cn);
        };
        V(on, (Vt) => {
          n(re) && Vt(Pt);
        });
      }
      var mt = h(on, 2);
      {
        var ln = (Vt) => {
          Op(Vt, {
            get root() {
              return Jr;
            },
            get version() {
              return n(A);
            },
            get excludedDirs() {
              return n(Oe);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(w);
            },
            onload: (cn) => Pe(() => At.tree(cn)),
            onpick: Bt,
            onexclude: Be
          });
        };
        V(mt, (Vt) => {
          n(z).tree && Vt(ln);
        });
      }
      var ur = h(mt, 2);
      {
        let Vt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), cn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        Sh(ur, {
          get rules() {
            return n(Vt);
          },
          get unmatched() {
            return n(cn);
          },
          get busy() {
            return n(w);
          },
          ondelete: De,
          onmove: Me
        });
      }
      var yn = h(ur, 2);
      ph(yn, { oncomplete: Se }), Z("click", ge, () => _(a, "grid")), y(x, ee);
    };
    V(lo, (x) => {
      n(a) === "triage" && x(Si);
    });
  }
  var Ei = h(lo, 2), io = f(Ei);
  {
    var Ti = (x) => {
      var ee = rg(), ge = Ue(ee), st = f(ge), pt = h(ge, 2), Zt = f(pt), on = h(pt, 2);
      Nf(on, {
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
          return n(S);
        },
        get busy() {
          return n(m);
        },
        onfiles: ze
      });
      var Pt = h(on, 2);
      {
        var mt = (St) => {
          ah(St, {});
        };
        V(Pt, (St) => {
          n(z).name === "dimensions" && St(mt);
        });
      }
      var ln = h(Pt, 2);
      {
        var ur = (St) => {
          var un = Qp(), Pn = f(un), $n = f(Pn), Kt = h(Pn, 2), $t = f(Kt);
          {
            var en = (tn) => {
              var Kn = Yt("Already excluded.");
              y(tn, Kn);
            }, Cn = (tn) => {
              var Kn = Yt();
              j(
                (na, ra) => O(Kn, `Saves ${na ?? ""} exclude ${n(je).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ra ?? ""}`),
                [
                  () => nt(n(je).length),
                  () => n(je).length < n(u).size ? ` ${nt(n(u).size - n(je).length)} already excluded.` : ""
                ]
              ), y(tn, Kn);
            };
            V($t, (tn) => {
              n(je).length ? tn(Cn, -1) : tn(en);
            });
          }
          var qn = h(Kt, 2), Bn = f(qn), Hn = h(qn, 2);
          j(
            (tn, Kn) => {
              O($n, `${tn ?? ""} ticked`), qn.disabled = n(w) || !n(je).length, O(Bn, Kn), Hn.disabled = n(w);
            },
            [
              () => nt(n(u).size),
              () => n(w) ? "Saving…" : `Exclude ${nt(n(je).length)}`
            ]
          ), Z("click", qn, ne), Z("click", Hn, H), y(St, un);
        };
        V(ln, (St) => {
          n(u).size && St(ur);
        });
      }
      var yn = h(ln, 2);
      {
        let St = /* @__PURE__ */ F(() => n(p) === n(c) ? n(v) : null);
        bh(yn, {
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
          onedit: _e,
          onconfirm: ut,
          onclear: He
        });
      }
      var Vt = h(yn, 2);
      {
        var cn = (St) => {
          var un = $p(), Pn = f(un), $n = f(Pn);
          {
            var Kt = (en) => {
              var Cn = Yt("No kept files match.");
              y(en, Cn);
            }, $t = (en) => {
              var Cn = Yt();
              j((qn) => O(Cn, `${qn ?? ""} files${n(M).loading ? " · loading…" : ""}`), [() => nt(n(M).total ?? n(M).count)]), y(en, Cn);
            };
            V($n, (en) => {
              n(M).exhausted && !n(M).count ? en(Kt) : en($t, -1);
            });
          }
          y(St, un);
        }, Dn = (St) => {
          var un = ng(), Pn = f(un);
          {
            var $n = ($t) => {
              var en = eg();
              y($t, en);
            }, Kt = ($t) => {
              var en = tg(), Cn = Ue(en), qn = f(Cn), Bn = h(Cn, 2), Hn = f(Bn);
              j(() => {
                O(qn, `${n(z).prompt ?? ""} on the left`), O(Hn, `Its files appear here${n(z).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y($t, en);
            };
            V(Pn, ($t) => {
              n(z).sheet === !1 ? $t($n) : $t(Kt, -1);
            });
          }
          y(St, un);
        };
        V(Vt, (St) => {
          n(ce) ? St(cn) : St(Dn, -1);
        });
      }
      j(() => {
        O(st, n(z).title), O(Zt, n(z).blurb);
      }), y(x, ee);
    };
    V(io, (x) => {
      n(a) === "triage" && x(Ti);
    });
  }
  var co = h(io, 2);
  {
    var Mi = (x) => {
      var ee = In(), ge = Ue(ee);
      As(ge, () => n(a), (st) => {
        {
          let pt = /* @__PURE__ */ F(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), Zt = /* @__PURE__ */ F(() => n(a) === "triage"), on = /* @__PURE__ */ F(() => n(a) === "grid" && n(xe)), Pt = /* @__PURE__ */ F(() => n(a) === "grid" ? n(me) : "plain"), mt = /* @__PURE__ */ F(() => !n(W)), ln = /* @__PURE__ */ F(() => n(a) === "grid" && (n(D) === "newest" || n(D) === "oldest")), ur = /* @__PURE__ */ F(() => n(a) === "grid" ? bn : null);
          sn(
            il(st, {
              get key() {
                return n(Re);
              },
              fetchPage: We,
              get total() {
                return n(pt);
              },
              get triage() {
                return n(Zt);
              },
              get excludedDirs() {
                return n(Oe);
              },
              get selecting() {
                return n(on);
              },
              get selectedKeys() {
                return n(be);
              },
              get look() {
                return n(Pt);
              },
              get active() {
                return n(mt);
              },
              get dated() {
                return n(ln);
              },
              get onMenu() {
                return n(ur);
              },
              onActivate: Xe,
              onOverride: Ie,
              onExcludeFolder: Ee,
              onSweepStart: at,
              onSweepMove: dt,
              onSweepEnd: Tt,
              onState: (yn) => _(M, { ...n(M), ...G(yn) }, !0)
            }),
            (yn) => _(Y, yn, !0),
            () => n(Y)
          );
        }
      }), y(x, ee);
    };
    V(co, (x) => {
      (n(ce) || n(a) === "grid") && x(Mi);
    });
  }
  var uo = h(co, 2);
  {
    var Ai = (x) => {
      var ee = lg(), ge = f(ee);
      {
        var st = (Pt) => {
          var mt = ag(), ln = h(Ue(mt), 2);
          Z("click", ln, ea), y(Pt, mt);
        }, pt = (Pt) => {
          var mt = sg(), ln = h(Ue(mt), 2);
          Z("click", ln, () => _(X, {}, !0)), y(Pt, mt);
        }, Zt = /* @__PURE__ */ F(() => Object.values(n(X)).some((Pt) => Pt.length)), on = (Pt) => {
          var mt = og(), ln = h(Ue(mt), 2);
          Z("click", ln, () => location.assign("/add")), y(Pt, mt);
        };
        V(ge, (Pt) => {
          n(W) ? Pt(st) : n(Zt) ? Pt(pt, 1) : Pt(on, -1);
        });
      }
      y(x, ee);
    };
    V(uo, (x) => {
      n(a) === "grid" && n(oe).total === 0 && !n(oe).loading && x(Ai);
    });
  }
  var Ri = h(uo, 2);
  {
    var Pi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => JSON.stringify(n(Ye)));
        sn(
          il(x, {
            get key() {
              return n(ee);
            },
            fetchPage: ta,
            get look() {
              return n(me);
            },
            onMenu: bn,
            onActivate: Xe,
            onState: (ge) => _(ye, { ...n(ye), ...G(ge) }, !0)
          }),
          (ge) => _(te, ge, !0),
          () => n(te)
        );
      }
    };
    V(Ri, (x) => {
      n(W) && x(Pi);
    });
  }
  var fo = h($a, 2);
  {
    var Ci = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(W) ? null : (ge) => cr(ge, n(B).at));
        $v(x, {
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
          onfix: Ze,
          caption: Jt,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Gt);
          },
          get forward() {
            return n(kt);
          },
          onstep: k,
          onreveal: $,
          onclose: N
        });
      }
    };
    V(fo, (x) => {
      n(B) && x(Ci);
    });
  }
  var vo = h(fo, 2);
  {
    var Li = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => $r(n(Q)));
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
          onclose: mr
        });
      }
    };
    V(vo, (x) => {
      n(Q) && x(Li);
    });
  }
  var ho = h(vo, 2);
  let po;
  var go = f(ho);
  {
    var Oi = (x) => {
      {
        let ee = /* @__PURE__ */ F(() => n(P)?.text), ge = /* @__PURE__ */ F(() => n(P)?.retries.size ? { label: "Try again", run: Ve } : null);
        cl(x, {
          error: !0,
          get text() {
            return n(ee);
          },
          get action() {
            return n(ge);
          },
          onclose: () => _(P, null)
        });
      }
    };
    V(go, (x) => {
      n(P) && x(Oi);
    });
  }
  var Ni = h(go, 2);
  {
    var ji = (x) => {
      var ee = In(), ge = Ue(ee);
      As(ge, () => n(C), (st) => {
        {
          let pt = /* @__PURE__ */ F(() => n(C)?.text), Zt = /* @__PURE__ */ F(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          cl(st, {
            get text() {
              return n(pt);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => _(C, null)
          });
        }
      }), y(x, ee);
    };
    V(Ni, (x) => {
      n(C) && x(ji);
    });
  }
  j(() => {
    oo = Le($a, 1, "shell", null, oo, { bare: n(a) === "grid" }), po = Le(ho, 1, "status", null, po, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(B) || n(xe) && !n(W))
    });
  }), y(t, ro), vt();
}
xt(["click"]);
Pd();
Zs();
uu(location.pathname === "/add" ? Rf : cg, { target: document.getElementById("app") });
