var Ws = Array.isArray, nc = Array.prototype.indexOf, Ka = Array.prototype.includes, ts = Array.from, rc = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, ac = Object.getOwnPropertyDescriptors, sc = Object.prototype, oc = Array.prototype, Sl = Object.getPrototypeOf, Ao = Object.isExtensible;
function lc(e) {
  return typeof e == "function";
}
const vn = () => {
};
function ic(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function El() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function cc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Nr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const tn = 2, ta = 4, ns = 8, Tl = 1 << 24, In = 16, jn = 32, pr = 64, Ts = 128, Dn = 512, Xt = 1024, Vt = 2048, Xn = 4096, hn = 8192, Tn = 16384, Hr = 32768, Ms = 1 << 25, kr = 65536, Ya = 1 << 17, uc = 1 << 18, ia = 1 << 19, dc = 1 << 20, rr = 1 << 25, Fr = 65536, Ua = 1 << 21, $r = 1 << 22, xr = 1 << 23, Or = Symbol("$state"), fc = Symbol("legacy props"), vc = Symbol(""), Ml = Symbol("attributes"), As = Symbol("class"), Rs = Symbol("style"), Ps = Symbol("text"), ja = Symbol("form reset"), Ta = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), hc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function pc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function gc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function mc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function _c(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function bc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function wc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function yc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function xc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function kc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Sc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ec() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Tc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Mc = 1, Ac = 2, Al = 4, Rc = 8, Pc = 16, Cc = 1, Lc = 4, Nc = 8, Oc = 16, Ic = 1, Dc = 2, jc = 4, Rl = 1, zc = 2, Gt = Symbol("uninitialized"), Fc = "http://www.w3.org/1999/xhtml";
function qc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Bc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Hc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Pl(e) {
  return e === this.v;
}
function Kc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Cl(e) {
  return !Kc(e, this.v);
}
let ln = null;
function na(e) {
  ln = e;
}
function pt(e, t = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      at
    ),
    l: null
  };
}
function gt(e) {
  var t = (
    /** @type {ComponentContext} */
    ln
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Jl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ln = t.p, e ?? /** @type {T} */
  {};
}
function Ll() {
  return !0;
}
let Cr = [];
function Nl() {
  var e = Cr;
  Cr = [], ic(e);
}
function Kn(e) {
  if (Cr.length === 0 && !xa) {
    var t = Cr;
    queueMicrotask(() => {
      t === Cr && Nl();
    });
  }
  Cr.push(e);
}
function Yc() {
  for (; Cr.length > 0; )
    Nl();
}
function Ol(e) {
  var t = at;
  if (t === null)
    return ct.f |= xr, e;
  if ((t.f & Hr) === 0 && (t.f & ta) === 0)
    throw e;
  yr(e, t);
}
function yr(e, t) {
  if (!(t !== null && (t.f & Tn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ts) !== 0) {
        if ((t.f & Hr) === 0)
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
const Uc = -7169;
function jt(e, t) {
  e.f = e.f & Uc | t;
}
function Gs(e) {
  (e.f & Dn) !== 0 || e.deps === null ? jt(e, Xt) : jt(e, Xn);
}
function Il(e) {
  if (e !== null)
    for (const t of e)
      (t.f & tn) === 0 || (t.f & Fr) === 0 || (t.f ^= Fr, Il(
        /** @type {Derived} */
        t.deps
      ));
}
function Dl(e, t, r) {
  (e.f & Vt) !== 0 ? t.add(e) : (e.f & Xn) !== 0 && r.add(e), Il(e.deps), jt(e, Xt);
}
let Ca = !1;
function Wc(e) {
  var t = Ca;
  try {
    return Ca = !1, [e(), Ca];
  } finally {
    Ca = t;
  }
}
function jl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Kn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ro = !1;
function Gc() {
  Ro || (Ro = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ja]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Xc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Aa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function or(e) {
  var t = ct, r = at;
  zn(null), sr(null);
  try {
    return e();
  } finally {
    zn(t), sr(r);
  }
}
function Vc(e, t, r, a = r) {
  e.addEventListener(t, () => or(r));
  const s = (
    /** @type {any} */
    e[ja]
  );
  s ? e[ja] = () => {
    s(), a(!0);
  } : e[ja] = () => a(!0), Gc();
}
function Jc(e) {
  let t = 0, r = qr(0), a;
  return () => {
    Qs() && (n(r), rs(() => (t === 0 && (a = on(() => e(() => ka(r)))), t += 1, () => {
      Kn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ka(r));
      });
    })));
  };
}
var Zc = kr | ia;
function Qc(e, t, r, a) {
  new $c(e, t, r, a);
}
class $c {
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
  #_ = Jc(() => (this.#d = qr(this.#p), () => {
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
        at
      );
      l.b = this, l.f |= Ts, a(o);
    }, this.parent = /** @type {Effect} */
    at.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ra(() => {
      this.#v();
    }, Zc);
  }
  #m() {
    try {
      this.#o = Nn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    Kn(s), r && (this.#i = Nn(() => {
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
  #b(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Hc();
        return;
      }
      r = !0, a && Tc(), this.#i !== null && Dr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        yr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Nn(() => t(this.#e)), Kn(() => {
      var r = this.#s = document.createDocumentFragment(), a = hr();
      r.append(a), this.#o = this.#h(() => Nn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Dr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        nt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Nn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        eo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Nn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          nt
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
    Dl(t, this.#f, this.#g);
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
    var r = at, a = ct, s = ln;
    sr(this.#a), zn(this.#a), na(this.#a.ctx);
    try {
      return Sr.ensure(), t();
    } catch (o) {
      return Ol(o), null;
    } finally {
      sr(r), zn(a), na(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Dr(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Kn(() => {
      this.#u = !1, this.#d && ra(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    nt?.is_fork ? (this.#o && nt.skip_effect(this.#o), this.#n && nt.skip_effect(this.#n), this.#i && nt.skip_effect(this.#i), nt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (yn(this.#o), this.#o = null), this.#n && (yn(this.#n), this.#n = null), this.#i && (yn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Nn(() => {
            var i = (
              /** @type {Effect} */
              at
            );
            i.b = this, i.f |= Ts, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return yr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Kn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        yr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => yr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function eu(e, t, r, a) {
  const s = Sa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    at
  ), c = tu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Tn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (b) {
        yr(b, i);
      }
      Wa();
    }
  }
  var h = zl();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ nu(g))).then(d).catch((g) => yr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Wa();
  }) : v();
}
function tu() {
  var e = (
    /** @type {Effect} */
    at
  ), t = ct, r = ln, a = (
    /** @type {Batch} */
    nt
  );
  return function(o = !0) {
    sr(e), zn(t), na(r), o && (e.f & Tn) === 0 && (a?.activate(), a?.apply());
  };
}
function Wa(e = !0) {
  sr(null), zn(null), na(null), e && nt?.deactivate();
}
function zl() {
  var e = (
    /** @type {Effect} */
    at
  ), t = e.b, r = (
    /** @type {Batch} */
    nt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  var t = tn | Vt;
  return at !== null && (at.f |= ia), {
    ctx: ln,
    deps: null,
    effects: null,
    equals: Pl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Gt
    ),
    wv: 0,
    parent: at,
    ac: null
  };
}
const ma = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function nu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    at
  );
  a === null && gc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = qr(
    /** @type {V} */
    Gt
  ), l = !ct, i = /* @__PURE__ */ new Set();
  return _u(() => {
    var c = (
      /** @type {Effect} */
      at
    ), u = El();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ta && u.reject(g);
      }).finally(Wa);
    } catch (g) {
      u.reject(g), Wa();
    }
    var d = (
      /** @type {Batch} */
      nt
    );
    if (l) {
      if ((c.f & Hr) !== 0)
        var h = zl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ma);
      else
        for (const g of i.values())
          g.reject(ma);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, b = void 0) => {
      h?.(), i.delete(u), b !== ma && (d.activate(), b ? (o.f |= xr, ra(o, b)) : ((o.f & xr) !== 0 && (o.f ^= xr), ra(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Aa(() => {
    for (const c of i)
      c.reject(ma);
  }), new Promise((c) => {
    function u(d) {
      function h() {
        d === s ? c(o) : u(s);
      }
      d.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function j(e) {
  const t = /* @__PURE__ */ Sa(e);
  return ti(t), t;
}
// @__NO_SIDE_EFFECTS__
function Xs(e) {
  const t = /* @__PURE__ */ Sa(e);
  return t.equals = Cl, t;
}
function ru(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      yn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Vs(e) {
  var t, r = at, a = e.parent;
  if (!gr && a !== null && e.v !== Gt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Tn | hn)) !== 0)
    return qc(), e.v;
  sr(a);
  try {
    e.f &= ~Fr, ru(e), t = si(e);
  } finally {
    sr(r);
  }
  return t;
}
function Fl(e) {
  var t = Vs(e);
  if (!e.equals(t) && (e.wv = ri(), (!nt?.is_fork || e.deps === null) && (nt !== null ? (nt.capture(e, t, !0), Cs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    jt(e, Xt);
    return;
  }
  gr || (Yn !== null ? (Qs() || nt?.is_fork) && Yn.set(e, t) : Gs(e));
}
function au(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && or(() => {
        t.ac.abort(Ta), t.ac = null;
      }), t.fn !== null && (t.teardown = vn), Ea(t, 0), $s(t));
}
function ql(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && aa(t);
}
let ls = null, Yr = null, nt = null, Cs = null, Yn = null, Ls = null, xa = !1, is = !1, Vr = null, za = null;
var Po = 0;
let su = 1;
class Sr {
  id = su++;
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
    Yr === null ? ls = Yr = this : (Yr.#t = this, this.#r = Yr), Yr = this;
  }
  #_() {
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
        jt(s, Vt), r(s);
      for (s of a.m)
        jt(s, Xn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Po++ > 1e3 && (this.#h(), lu());
    for (const c of this.#c)
      this.#u.delete(c), jt(c, Vt), this.schedule(c);
    for (const c of this.#u)
      jt(c, Xn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Vr = [], a = [], s = za = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Kl(c), this.#_() || this.discard(), u;
      }
    if (nt = null, s.length > 0) {
      var o = Sr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, za = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Hl(c, u);
      s.length > 0 && /** @type {unknown} */
      nt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Cs = this, Co(a), Co(r), Cs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      nt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Xt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (jn | pr)) !== 0, i = l && (o & Xt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Xt : (o & ta) !== 0 ? r.push(s) : Pa(s) && ((o & In) !== 0 && this.#u.add(s), aa(s));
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
      if (s !== null && !((a.f & tn) !== 0 && (a.f & (Vt | Xn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & tn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & ($r | In) && !this.async_deriveds.has(l) && (this.#u.delete(l), jt(l, Vt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), nt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Dl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Gt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & xr) === 0 && (this.current.set(t, [r, a]), Yn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    nt = this;
  }
  deactivate() {
    nt = null, Yn = null;
  }
  flush() {
    try {
      is = !0, nt = this, this.#m();
    } finally {
      Po = 0, Ls = null, Vr = null, za = null, is = !1, nt = null, Yn = null, Ir.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ma);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let h = ls; h !== null; h = h.#t) {
      var t = h.id < this.id, r = [];
      for (const [v, [g, b]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (t && g !== a)
            h.current.set(v, [g, b]);
          else
            continue;
        }
        r.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const b = h.async_deriveds.get(v);
          b && g.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && h.discard();
        else if (r.length > 0) {
          if (t)
            for (const v of this.#g)
              h.unskip_effect(v, (g) => {
                (g.f & (In | $r)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Bl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const b = this.current.get(v);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Tn | hn | Ya)) === 0 && Js(v, u, i) && ((v.f & ($r | In)) !== 0 ? (jt(v, Vt), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var d of h.#s)
              h.#y(d, [], []);
            h.#s = [];
          }
          h.deactivate();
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
    this.#d || (this.#d = !0, Kn(() => {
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
    return (this.#i ??= El()).promise;
  }
  static ensure() {
    if (nt === null) {
      const t = nt = new Sr();
      !is && !xa && Kn(() => {
        t.#e || t.flush();
      });
    }
    return nt;
  }
  apply() {
    {
      Yn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ls = t, t.b?.is_pending && (t.f & (ta | ns | Tl)) !== 0 && (t.f & Hr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === at && (ct === null || (ct.f & tn) === 0))
        return;
      if ((a & (pr | jn)) !== 0) {
        if ((a & Xt) === 0)
          return;
        r.f ^= Xt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? ls = r : t.#t = r, r === null ? Yr = t : r.#r = t, this.linked = !1;
    }
  }
}
function ou(e) {
  var t = xa;
  xa = !0;
  try {
    for (var r; ; ) {
      if (Yc(), nt === null)
        return (
          /** @type {T} */
          r
        );
      nt.flush();
    }
  } finally {
    xa = t;
  }
}
function lu() {
  try {
    yc();
  } catch (e) {
    yr(e, Ls);
  }
}
let ur = null;
function Co(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Tn | hn)) === 0 && Pa(a) && (ur = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ql(a), ur?.size > 0)) {
        Ir.clear();
        for (const s of ur) {
          if ((s.f & (Tn | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Tn | hn)) === 0 && aa(c);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function Bl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & tn) !== 0 ? Bl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & ($r | In)) !== 0 && (o & Vt) === 0 && Js(s, t, a) && (jt(s, Vt), Zs(
        /** @type {Effect} */
        s
      ));
    }
}
function Js(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ka.call(t, s))
        return !0;
      if ((s.f & tn) !== 0 && Js(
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
function Zs(e) {
  nt.schedule(e);
}
function Hl(e, t) {
  if (!((e.f & jn) !== 0 && (e.f & Xt) !== 0)) {
    (e.f & Vt) !== 0 ? t.d.push(e) : (e.f & Xn) !== 0 && t.m.push(e), jt(e, Xt);
    for (var r = e.first; r !== null; )
      Hl(r, t), r = r.next;
  }
}
function Kl(e) {
  jt(e, Xt);
  for (var t = e.first; t !== null; )
    Kl(t), t = t.next;
}
let Ga = /* @__PURE__ */ new Set();
const Ir = /* @__PURE__ */ new Map();
let Yl = !1;
function qr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Pl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = qr(e);
  return ti(r), r;
}
// @__NO_SIDE_EFFECTS__
function iu(e, t = !1, r = !0) {
  const a = qr(e);
  return t || (a.equals = Cl), a;
}
function _(e, t, r = !1) {
  ct !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Un || (ct.f & Ya) !== 0) && Ll() && (ct.f & (tn | In | $r | Ya)) !== 0 && (ar === null || !ar.has(e)) && Ec();
  let a = r ? bt(t) : t;
  return ra(e, a, za);
}
function ra(e, t, r = null) {
  if (!e.equals(t)) {
    Ir.set(e, gr ? t : e.v);
    var a = Sr.ensure();
    if (a.capture(e, t), (e.f & tn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Vt) !== 0 && Vs(s), Yn === null && Gs(s);
    }
    e.wv = ri(), Ul(e, Vt, r), at !== null && (at.f & Xt) !== 0 && (at.f & (jn | pr)) === 0 && (Cn === null ? yu([e]) : Cn.push(e)), !a.is_fork && Ga.size > 0 && !Yl && cu();
  }
  return t;
}
function cu() {
  Yl = !1;
  for (const e of Ga) {
    (e.f & Xt) !== 0 && jt(e, Xn);
    let t;
    try {
      t = Pa(e);
    } catch {
      t = !0;
    }
    t && aa(e);
  }
  Ga.clear();
}
function uu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return _(e, r), a;
}
function ka(e) {
  _(e, e.v + 1);
}
function Ul(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Vt) === 0;
      if (c && jt(l, t), (i & Ya) !== 0)
        Ga.add(
          /** @type {Effect} */
          l
        );
      else if ((i & tn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Yn?.delete(u), (i & Fr) === 0 && (i & Dn && (at === null || (at.f & Ua) === 0) && (l.f |= Fr), Ul(u, Xn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & In) !== 0 && ur !== null && ur.add(d), r !== null ? r.push(d) : Zs(d);
      }
    }
}
function bt(e) {
  if (typeof e != "object" || e === null || Or in e)
    return e;
  const t = Sl(e);
  if (t !== sc && t !== oc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Ws(e), s = /* @__PURE__ */ X(0), o = jr, l = (i) => {
    if (jr === o)
      return i();
    var c = ct, u = jr;
    zn(null), Oo(o);
    var d = i();
    return zn(c), Oo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && kc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ X(u.value);
          return r.set(c, h), h;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Gt));
            r.set(c, d), ka(s);
          }
        } else
          _(u, Gt), ka(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || Qr(i, c)?.writable) && (d = l(() => {
          var g = bt(h ? i[c] : Gt), b = /* @__PURE__ */ X(g);
          return b;
        }), r.set(c, d)), d !== void 0) {
          var v = n(d);
          return v === Gt ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var h = r.get(c), v = h?.v;
          if (h !== void 0 && v !== Gt)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Or)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Gt || Reflect.has(i, c);
        if (u !== void 0 || at !== null && (!d || Qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? bt(i[c]) : Gt, g = /* @__PURE__ */ X(v);
            return g;
          }), r.set(c, u));
          var h = n(u);
          if (h === Gt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? _(b, Gt) : g in i && (b = l(() => /* @__PURE__ */ X(Gt)), r.set(g + "", b));
          }
        if (h === void 0)
          (!v || Qr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ X(void 0)), _(h, bt(u)), r.set(c, h));
        else {
          v = h.v !== Gt;
          var x = l(() => bt(u));
          _(h, x);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= w.v && _(w, k + 1);
          }
          ka(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Gt;
        });
        for (var [u, d] of r)
          d.v !== Gt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Sc();
      }
    }
  );
}
function Lo(e) {
  try {
    if (e !== null && typeof e == "object" && Or in e)
      return e[Or];
  } catch {
  }
  return e;
}
function du(e, t) {
  return Object.is(Lo(e), Lo(t));
}
var Qt, Wl, Gl, Xl;
function fu() {
  if (Qt === void 0) {
    Qt = window, Wl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Gl = Qr(t, "firstChild").get, Xl = Qr(t, "nextSibling").get, Ao(e) && (e[As] = void 0, e[Ml] = null, e[Rs] = void 0, e.__e = void 0), Ao(r) && (r[Ps] = void 0);
  }
}
function hr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  return (
    /** @type {TemplateNode | null} */
    Gl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ma(e) {
  return (
    /** @type {TemplateNode | null} */
    Xl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ dr(e);
}
function Ve(e, t = !1) {
  {
    var r = /* @__PURE__ */ dr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ma(r) : r;
  }
}
function p(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ma(a);
  return a;
}
function vu(e) {
  e.textContent = "";
}
function Vl() {
  return !1;
}
function hu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function pu(e) {
  at === null && (ct === null && wc(), bc()), gr && _c();
}
function gu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function _r(e, t) {
  var r = at;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Vt | Dn,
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
  nt?.register_created_effect(a);
  var s = a;
  if ((e & ta) !== 0)
    Vr !== null ? Vr.push(a) : Sr.ensure().schedule(a);
  else if (t !== null) {
    try {
      aa(a);
    } catch (l) {
      throw yn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ia) === 0 && (s = s.first, (e & In) !== 0 && (e & kr) !== 0 && s !== null && (s.f |= kr));
  }
  if (s !== null && (s.parent = r, r !== null && gu(s, r), ct !== null && (ct.f & tn) !== 0 && (e & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      ct
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Qs() {
  return ct !== null && !Un;
}
function Aa(e) {
  const t = _r(ns, null);
  return jt(t, Xt), t.teardown = e, t;
}
function Et(e) {
  pu();
  var t = (
    /** @type {Effect} */
    at.f
  ), r = !ct && (t & jn) !== 0 && ln !== null && !ln.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      ln
    );
    (a.e ??= []).push(e);
  } else
    return Jl(e);
}
function Jl(e) {
  return _r(ta | dc, e);
}
function mu(e) {
  Sr.ensure();
  const t = _r(pr | ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Dr(t, () => {
      yn(t), a(void 0);
    }) : (yn(t), a(void 0));
  });
}
function ca(e) {
  return _r(ta, e);
}
function _u(e) {
  return _r($r | ia, e);
}
function rs(e, t = 0) {
  return _r(ns | t, e);
}
function I(e, t = [], r = [], a = []) {
  eu(a, t, r, (s) => {
    _r(ns, () => {
      e(...s.map(n));
    });
  });
}
function Ra(e, t = 0) {
  var r = _r(In | t, e);
  return r;
}
function Nn(e) {
  return _r(jn | ia, e);
}
function Zl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = gr, a = ct;
    No(!0), zn(null);
    try {
      t.call(null);
    } finally {
      No(r), zn(a);
    }
  }
}
function $s(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && or(() => {
      s.abort(Ta);
    });
    var a = r.next;
    (r.f & pr) !== 0 ? r.parent = null : yn(r, t), r = a;
  }
}
function bu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & jn) === 0 && yn(t), t = r;
  }
}
function yn(e, t = !0) {
  var r = !1;
  (t || (e.f & uc) !== 0) && e.nodes !== null && e.nodes.end !== null && (wu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ms, $s(e, t && !r), Ea(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Zl(e), e.f ^= Ms, e.f |= Tn;
  var s = e.parent;
  s !== null && s.first !== null && Ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function wu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ma(e);
    e.remove(), e = r;
  }
}
function Ql(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Dr(e, t, r = !0) {
  var a = [];
  $l(e, a, !0);
  var s = () => {
    r && yn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function $l(e, t, r) {
  if ((e.f & hn) === 0) {
    e.f ^= hn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & pr) === 0) {
        var l = (s.f & kr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & jn) !== 0 && (e.f & In) !== 0;
        $l(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Xa(e) {
  ei(e, !0);
}
function ei(e, t) {
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Xt) === 0 && (jt(e, Vt), Sr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & kr) !== 0 || (r.f & jn) !== 0;
      ei(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function eo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ma(r);
      t.append(r), r = s;
    }
}
let Fa = !1, gr = !1;
function No(e) {
  gr = e;
}
let ct = null, Un = !1;
function zn(e) {
  ct = e;
}
let at = null;
function sr(e) {
  at = e;
}
let ar = null;
function ti(e) {
  ct !== null && (ar ??= /* @__PURE__ */ new Set()).add(e);
}
let wn = null, En = 0, Cn = null;
function yu(e) {
  Cn = e;
}
let ni = 1, Lr = 0, jr = Lr;
function Oo(e) {
  jr = e;
}
function ri() {
  return ++ni;
}
function Pa(e) {
  var t = e.f;
  if ((t & Vt) !== 0)
    return !0;
  if (t & tn && (e.f &= ~Fr), (t & Xn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Pa(
        /** @type {Derived} */
        o
      ) && Fl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Dn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Yn === null && jt(e, Xt);
  }
  return !1;
}
function ai(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(ar !== null && ar.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & tn) !== 0 ? ai(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? jt(o, Vt) : (o.f & Xt) !== 0 && jt(o, Xn), Zs(
        /** @type {Effect} */
        o
      ));
    }
}
function si(e) {
  var t = wn, r = En, a = Cn, s = ct, o = ar, l = ln, i = Un, c = jr, u = e.f;
  wn = /** @type {null | Value[]} */
  null, En = 0, Cn = null, ct = (u & (jn | pr)) === 0 ? e : null, ar = null, na(e.ctx), Un = !1, jr = ++Lr, e.ac !== null && (or(() => {
    e.ac.abort(Ta);
  }), e.ac = null);
  try {
    e.f |= Ua;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Hr;
    var v = e.deps, g = nt?.is_fork;
    if (wn !== null) {
      var b;
      if (g || Ea(e, En), v !== null && En > 0)
        for (v.length = En + wn.length, b = 0; b < wn.length; b++)
          v[En + b] = wn[b];
      else
        e.deps = v = wn;
      if (Qs() && (e.f & Dn) !== 0)
        for (b = En; b < v.length; b++)
          (v[b].reactions ??= []).push(e);
    } else !g && v !== null && En < v.length && (Ea(e, En), v.length = En);
    if (Ll() && Cn !== null && !Un && v !== null && (e.f & (tn | Xn | Vt)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Cn.length; b++)
        ai(
          Cn[b],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Lr++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = Lr;
      if (t !== null)
        for (const x of t)
          x.rv = Lr;
      Cn !== null && (a === null ? a = Cn : a.push(.../** @type {Source[]} */
      Cn));
    }
    return (e.f & xr) !== 0 && (e.f ^= xr), h;
  } catch (x) {
    return Ol(x);
  } finally {
    e.f ^= Ua, wn = t, En = r, Cn = a, ct = s, ar = o, na(l), Un = i, jr = c;
  }
}
function xu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = nc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & tn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (wn === null || !Ka.call(wn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Dn) !== 0 && (o.f ^= Dn, o.f &= ~Fr), o.v !== Gt && Gs(o), o.ac !== null && or(() => {
      o.ac.abort(Ta), o.ac = null, jt(o, Vt);
    }), au(o), Ea(o, 0);
  }
}
function Ea(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      xu(e, r[a]);
}
function aa(e) {
  var t = e.f;
  if ((t & Tn) === 0) {
    jt(e, Xt);
    var r = at, a = Fa;
    at = e, Fa = (t & (jn | pr)) === 0;
    try {
      (t & (In | Tl)) !== 0 ? bu(e) : $s(e), Zl(e);
      var s = si(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ni;
      var o;
    } finally {
      Fa = a, at = r;
    }
  }
}
async function Er() {
  await Promise.resolve(), ou();
}
function n(e) {
  var t = e.f, r = (t & tn) !== 0;
  if (ct !== null && !Un) {
    var a = at !== null && (at.f & Tn) !== 0;
    if (!a && (ar === null || !ar.has(e))) {
      var s = ct.deps;
      if ((ct.f & Ua) !== 0)
        e.rv < Lr && (e.rv = Lr, wn === null && s !== null && s[En] === e ? En++ : wn === null ? wn = [e] : wn.push(e));
      else {
        ct.deps ??= [], Ka.call(ct.deps, e) || ct.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ct] : Ka.call(o, ct) || o.push(ct);
      }
    }
  }
  if (gr && Ir.has(e))
    return Ir.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (gr) {
      var i = l.v;
      return ((l.f & Xt) === 0 && l.reactions !== null || li(l)) && (i = Vs(l)), Ir.set(l, i), i;
    }
    var c = (l.f & Dn) === 0 && !Un && ct !== null && (Fa || (ct.f & Dn) !== 0), u = (l.f & Hr) === 0;
    Pa(l) && (c && (l.f |= Dn), Fl(l)), c && !u && (ql(l), oi(l));
  }
  if (Yn?.has(e))
    return Yn.get(e);
  if ((e.f & xr) !== 0)
    throw e.v;
  return e.v;
}
function oi(e) {
  if (e.f |= Dn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & tn) !== 0 && (t.f & Dn) === 0 && (ql(
        /** @type {Derived} */
        t
      ), oi(
        /** @type {Derived} */
        t
      ));
}
function li(e) {
  if (e.v === Gt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Ir.has(t) || (t.f & tn) !== 0 && li(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function on(e) {
  var t = Un;
  try {
    return Un = !0, e();
  } finally {
    Un = t;
  }
}
const ku = ["touchstart", "touchmove"];
function Su(e) {
  return ku.includes(e);
}
const _a = Symbol("events"), ii = /* @__PURE__ */ new Set(), Ns = /* @__PURE__ */ new Set();
function Eu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Os.call(t, o), !o.cancelBubble)
      return or(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Kn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Mt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Eu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Aa(() => {
    t.removeEventListener(e, l, o);
  });
}
function Z(e, t, r) {
  (t[_a] ??= {})[e] = r;
}
function At(e) {
  for (var t = 0; t < e.length; t++)
    ii.add(e[t]);
  for (var r of Ns)
    r(e);
}
let Io = null;
function Os(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Io = e;
  var l = 0, i = Io === e && e[_a];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[_a] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    rc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ct, h = at;
    zn(null), sr(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var b = o[_a]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && b.call(o, e);
        } catch (x) {
          v ? g.push(x) : v = x;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let x of g)
          queueMicrotask(() => {
            throw x;
          });
        throw v;
      }
    } finally {
      e[_a] = t, delete e.currentTarget, zn(d), sr(h);
    }
  }
}
const Tu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Mu(e) {
  return (
    /** @type {string} */
    Tu?.createHTML(e) ?? e
  );
}
function ci(e) {
  var t = hu("template");
  return t.innerHTML = Mu(e.replaceAll("<!>", "<!---->")), t.content;
}
function sa(e, t) {
  var r = (
    /** @type {Effect} */
    at
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var r = (t & Rl) !== 0, a = (t & zc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = ci(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Wl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      sa(i, c);
    } else
      sa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Au(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Rl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        ci(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      sa(d, h);
    } else
      sa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function An(e, t) {
  return /* @__PURE__ */ Au(e, t, "svg");
}
function $t(e = "") {
  {
    var t = hr(e + "");
    return sa(t, t), t;
  }
}
function Wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = hr();
  return e.append(t, r), sa(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Is = !0;
function N(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ps] ??= e.nodeValue) && (e[Ps] = r, e.nodeValue = `${r}`);
}
function Ru(e, t) {
  return Pu(e, t);
}
const La = /* @__PURE__ */ new Map();
function Pu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  fu();
  var c = void 0, u = mu(() => {
    var d = r ?? t.appendChild(hr());
    Qc(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        pt({});
        var b = (
          /** @type {ComponentContext} */
          ln
        );
        o && (b.c = o), s && (a.$$events = s), Is = l, c = e(g, a) || {}, Is = !0, gt();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var b = 0; b < g.length; b++) {
        var x = g[b];
        if (!h.has(x)) {
          h.add(x);
          var m = Su(x);
          for (const A of [t, document]) {
            var w = La.get(A);
            w === void 0 && (w = /* @__PURE__ */ new Map(), La.set(A, w));
            var k = w.get(x);
            k === void 0 ? (A.addEventListener(x, Os, { passive: m }), w.set(x, 1)) : w.set(x, k + 1);
          }
        }
      }
    };
    return v(ts(ii)), Ns.add(v), () => {
      for (var g of h)
        for (const m of [t, document]) {
          var b = (
            /** @type {Map<string, number>} */
            La.get(m)
          ), x = (
            /** @type {number} */
            b.get(g)
          );
          --x == 0 ? (m.removeEventListener(g, Os), b.delete(g), b.size === 0 && La.delete(m)) : b.set(g, x);
        }
      Ns.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Cu.set(c, u), c;
}
let Cu = /* @__PURE__ */ new WeakMap();
class to {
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
        Xa(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Xa(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (yn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            eo(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            yn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Dr(l, i, !1)) : i();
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
      r.includes(a) || (yn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      nt
    ), s = Vl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: Nn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Nn(() => r(this.anchor))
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
  var a = new to(e), s = r ? kr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ra(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Lu = Symbol("NaN");
function Ds(e, t, r) {
  var a = new to(e);
  Ra(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Lu), a.ensure(s, r);
  });
}
function nr(e, t) {
  return t;
}
function Nu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let h = t[i];
    Dr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            js(e, ts(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
      vu(d), d.append(u), e.items.clear();
    }
    js(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function js(e, t, r = !0) {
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
      o.f |= rr;
      const l = document.createDocumentFragment();
      eo(o, l);
    } else
      yn(t[s], r);
  }
}
var Do;
function ut(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Al) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(hr());
  }
  var d = null, h = /* @__PURE__ */ Xs(() => {
    var A = r();
    return (
      /** @type {V[]} */
      Ws(A) ? A : A == null ? [] : ts(A)
    );
  }), v, g = /* @__PURE__ */ new Map(), b = !0;
  function x(A) {
    (k.effect.f & Tn) === 0 && (k.pending.delete(A), k.fallback = d, Ou(k, v, l, t, a), d !== null && (v.length === 0 ? (d.f & rr) === 0 ? Xa(d) : (d.f ^= rr, ba(d, null, l)) : Dr(d, () => {
      d = null;
    })));
  }
  function m(A) {
    k.pending.delete(A);
  }
  var w = Ra(() => {
    v = /** @type {V[]} */
    n(h);
    for (var A = v.length, T = /* @__PURE__ */ new Set(), M = (
      /** @type {Batch} */
      nt
    ), L = Vl(), H = 0; H < A; H += 1) {
      var z = v[H], D = a(z, H), P = b ? null : i.get(D);
      P ? (P.v && ra(P.v, z), P.i && ra(P.i, H), L && M.unskip_effect(P.e)) : (P = Iu(
        i,
        b ? l : Do ??= hr(),
        z,
        D,
        H,
        s,
        t,
        r
      ), b || (P.e.f |= rr), i.set(D, P)), T.add(D);
    }
    if (A === 0 && o && !d && (b ? d = Nn(() => o(l)) : (d = Nn(() => o(Do ??= hr())), d.f |= rr)), A > T.size && mc(), !b)
      if (g.set(M, T), L) {
        for (const [K, C] of i)
          T.has(K) || M.skip_effect(C.e);
        M.oncommit(x), M.ondiscard(m);
      } else
        x(M);
    n(h);
  }), k = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function ha(e) {
  for (; e !== null && (e.f & jn) === 0; )
    e = e.next;
  return e;
}
function Ou(e, t, r, a, s) {
  var o = (a & Rc) !== 0, l = t.length, i = e.items, c = ha(e.effect.first), u, d = null, h, v = [], g = [], b, x, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = t[w], x = s(b, w), m = /** @type {EachItem} */
      i.get(x).e, (m.f & rr) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = t[w], x = s(b, w), m = /** @type {EachItem} */
    i.get(x).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(m), P.done.delete(m);
    if ((m.f & hn) !== 0 && (Xa(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & rr) !== 0)
      if (m.f ^= rr, m === c)
        ba(m, null, r);
      else {
        var k = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), wr(e, d, m), wr(e, m, k), ba(m, k, r), d = m, v = [], g = [], c = ha(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < g.length) {
          var A = g[0], T;
          d = A.prev;
          var M = v[0], L = v[v.length - 1];
          for (T = 0; T < v.length; T += 1)
            ba(v[T], A, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          wr(e, M.prev, L.next), wr(e, d, M), wr(e, L, A), c = A, d = L, w -= 1, v = [], g = [];
        } else
          u.delete(m), ba(m, c, r), wr(e, m.prev, m.next), wr(e, m, d === null ? e.effect.first : d.next), wr(e, d, m), d = m;
        continue;
      }
      for (v = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ha(c.next);
      if (c === null)
        continue;
    }
    (m.f & rr) === 0 && v.push(m), d = m, c = ha(m.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (js(e, ts(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var H = [];
    if (u !== void 0)
      for (m of u)
        (m.f & hn) === 0 && H.push(m);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && H.push(c), c = ha(c.next);
    var z = H.length;
    if (z > 0) {
      var D = (a & Al) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < z; w += 1)
          H[w].nodes?.a?.measure();
        for (w = 0; w < z; w += 1)
          H[w].nodes?.a?.fix();
      }
      Nu(e, H, D);
    }
  }
  o && Kn(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function Iu(e, t, r, a, s, o, l, i) {
  var c = (l & Mc) !== 0 ? (l & Pc) === 0 ? /* @__PURE__ */ iu(r, !1, !1) : qr(r) : null, u = (l & Ac) !== 0 ? qr(s) : null;
  return {
    v: c,
    i: u,
    e: Nn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ba(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & rr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ma(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function wr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function as(e, t, ...r) {
  var a = new to(e);
  Ra(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, kr);
}
const Du = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Du(),
  tasks: /* @__PURE__ */ new Set()
};
function ui() {
  const e = fr.now();
  fr.tasks.forEach((t) => {
    t.c(e) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(ui);
}
function ju(e) {
  let t;
  return fr.tasks.size === 0 && fr.tick(ui), {
    promise: new Promise((r) => {
      fr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function Na(e, t) {
  or(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function zu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function jo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = zu(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Fu = (e) => e;
function qu(e, t, r) {
  var a = (
    /** @type {Effect} */
    at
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
        i = Va(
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
        var { position: u, width: d, height: h } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = h;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var b = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${b}` : b;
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
function Tr(e, t, r, a) {
  var s = (e & Ic) !== 0, o = (e & Dc) !== 0, l = s && o, i = (e & jc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, h = t.style.overflow, v, g;
  function b() {
    return or(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var x = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Va(
        t,
        b(),
        g,
        1,
        () => {
          Na(t, "introstart");
        },
        () => {
          Na(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = h;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Va(
        t,
        b(),
        v,
        0,
        () => {
          Na(t, "outrostart");
        },
        () => {
          Na(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    at
  );
  if ((m.nodes.t ??= []).push(x), s && Is) {
    var w = i;
    if (!w) {
      for (var k = (
        /** @type {Effect | null} */
        m.parent
      ); k && (k.f & kr) !== 0; )
        for (; (k = k.parent) && (k.f & In) === 0; )
          ;
      w = !k || (k.f & Hr) !== 0;
    }
    w && ca(() => {
      on(() => x.in());
    });
  }
}
function Va(e, t, r, a, s, o) {
  var l = a === 1;
  if (lc(t)) {
    var i, c = !1;
    return Kn(() => {
      if (!c) {
        var w = t({ direction: l ? "in" : "out" });
        i = Va(e, w, r, a, s, o);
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
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Fu } = t;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), d)) {
    var b = jo(d(0, 1));
    g.push(b, b);
  }
  var x = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - w, A = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), T = [];
    if (A > 0) {
      var M = !1;
      if (d)
        for (var L = Math.ceil(A / 16.666666666666668), H = 0; H <= L; H += 1) {
          var z = w + k * v(H / L), D = jo(d(z, 1 - z));
          T.push(D), M ||= D.overflow === "hidden";
        }
      M && (e.style.overflow = "hidden"), x = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + k * v(P / A);
      }, h && ju(() => {
        if (m.playState !== "running") return !1;
        var P = x();
        return h(P, 1 - P), !0;
      });
    }
    m = e.animate(T, { duration: A, fill: "forwards" }), m.onfinish = () => {
      x = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => x()
  };
}
function Ht(e, t, r) {
  ca(() => {
    var a = on(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function di(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = di(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Bu() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = di(e)) && (a && (a += " "), a += t);
  return a;
}
function no(e) {
  return typeof e == "object" ? Bu(e) : e ?? "";
}
const zo = [...` 	
\r\f \v\uFEFF`];
function Hu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || zo.includes(a[l - 1])) && (i === a.length || zo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Fo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Ku(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Fo(a)), s && (r += Fo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function De(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[As]
  );
  if (l !== r || l === void 0) {
    var i = Hu(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[As] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function cs(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Tt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Rs]
  );
  if (s !== t) {
    var o = Ku(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Rs] = t;
  } else a && (Array.isArray(a) ? (cs(e, r?.[0], a[0]), cs(e, r?.[1], a[1], "important")) : cs(e, r, a));
  return a;
}
function wa(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ws(t))
      return Bc();
    for (var a of e.options)
      a.selected = t.includes(qo(a));
    return;
  }
  for (a of e.options) {
    var s = qo(a);
    if (du(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Oa(e) {
  var t = new MutationObserver(() => {
    "__value" in e && wa(e, e.__value);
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
  }), Aa(() => {
    t.disconnect();
  });
}
function qo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Yu = Symbol("is custom element"), Uu = Symbol("is html"), Wu = hc ? "progress" : "PROGRESS";
function Xr(e, t) {
  var r = ro(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Wu) || (e.value = t ?? "");
}
function Gu(e, t) {
  var r = ro(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ue(e, t, r, a) {
  var s = ro(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[vc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Xu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function ro(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ml] ??= {
      [Yu]: e.nodeName.includes("-"),
      [Uu]: e.namespaceURI === Fc
    }
  );
}
var Bo = /* @__PURE__ */ new Map();
function Xu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Bo.get(t);
  if (r) return r;
  Bo.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ac(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Sl(s);
  }
  return r;
}
function fi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Vc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = us(e) ? ds(o) : o, r(o), nt !== null && a.add(nt), await Er(), o !== (o = t())) {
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
  on(t) == null && e.value && (r(us(e) ? ds(e.value) : e.value), nt !== null && a.add(nt)), rs(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        nt
      );
      if (a.has(o))
        return;
    }
    us(e) && s === ds(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function us(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ds(e) {
  return e === "" ? null : +e;
}
class ao {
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
          ao.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Vu = /* @__PURE__ */ new ao({
  box: "border-box"
});
function Br(e, t, r) {
  var a = Vu.observe(e, () => r(e[t]));
  ca(() => (on(() => r(e[t])), a));
}
function fs(e, t) {
  return e === t || e?.[Or] === t;
}
function cn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    ln.r
  ), o = (
    /** @type {Effect} */
    at
  );
  return ca(() => {
    var l, i;
    return rs(() => {
      l = i, i = [], on(() => {
        fs(r(...i), e) || (t(e, ...i), l && fs(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ms; )
        c = c.parent;
      const u = () => {
        i && fs(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Ju(e, t, r = t) {
  var a = e === "x", s = () => or(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  rs(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ca(s), Aa(() => {
    removeEventListener("scroll", s);
  });
}
function vi(e, t) {
  Xc(window, ["resize"], () => or(() => t(window[e])));
}
function ae(e, t, r, a) {
  var s = !0, o = (r & Nc) !== 0, l = (r & Oc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Sa(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = Or in e || fc in e;
    h = Qr(e, t)?.set ?? (v && t in e ? (T) => e[t] = T : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Wc(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), h && (xc(), h(g)));
  var x;
  if (x = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (c = !0, T);
  }, (r & Lc) === 0)
    return x;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, M) {
        return arguments.length > 0 ? ((!M || m || b) && h(M ? x() : T), T) : x();
      })
    );
  }
  var w = !1, k = ((r & Cc) !== 0 ? Sa : Xs)(() => (w = !1, x()));
  o && n(k);
  var A = (
    /** @type {Effect} */
    at
  );
  return (
    /** @type {() => V} */
    (function(T, M) {
      if (arguments.length > 0) {
        const L = M ? n(k) : o ? bt(T) : T;
        return _(k, L), w = !0, i !== void 0 && (i = L), T;
      }
      return gr && w || (A.f & Tn) !== 0 ? k.v : n(k);
    })
  );
}
function pn(e) {
  ln === null && pc(), Et(() => {
    const t = on(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Zu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Zu);
function Qu(e) {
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
async function er(e, t = {}) {
  const r = await fetch(e + Qu(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Mr(e, t) {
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
function Ho(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Nt = {
  // --- reads
  photos: (e) => er("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => er("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => er("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => er("/api/triage/counts", { ...Ho(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => er("/api/triage/files"),
  screen: (e, t = {}) => er("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => er("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => er("/api/triage/page", { ...Ho(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => er("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Mr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Mr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Mr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Mr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Mr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Mr("/api/reveal", { id: e }),
  revealOrigin: (e) => Mr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => er("/api/triage/rebuild")
};
function $u() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function ed(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Ko = ["B", "KB", "MB", "GB", "TB"];
function Mn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Ko.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ko[r]}`;
}
function rt(e) {
  return (Number(e) || 0).toLocaleString();
}
function zr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
const td = new Intl.DateTimeFormat(void 0, { month: "long", year: "numeric" }), nd = new Intl.DateTimeFormat(void 0, { month: "short", year: "numeric" });
function so(e, t = !1) {
  if (!e) return "No date";
  const [r, a] = e.split("-").map(Number);
  return (t ? nd : td).format(new Date(r, a - 1));
}
const rd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "long" }), ad = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), sd = new Intl.DateTimeFormat(void 0, { weekday: "long" });
function Yo(e, t = !1) {
  if (!e) return { name: "No date", weekday: "" };
  const [r, a, s] = e.split("-").map(Number), o = new Date(r, a - 1, s);
  return { name: (t ? ad : rd).format(o), weekday: sd.format(o) };
}
const hi = "photos.days";
function od() {
  return localStorage.getItem(hi) !== "off";
}
function ld(e) {
  return localStorage.setItem(hi, e ? "on" : "off"), e;
}
async function cr(e, t) {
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
const Uo = 2e3, Ln = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (e) => cr("/scan", e === void 0 ? {} : { source: e }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Uo)
      await cr("/choose", { [e]: t.slice(r, r + Uo) });
  }
}, zs = (e) => `/api/import/t/${e.s}.webp`, id = (e) => `/api/import/p/${e.s}.webp`, cd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ja = (e) => cd[e.hint], pi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Fs = (e) => e ? zr(e) : "No reliable date";
function ud(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ss(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const qs = (e, t, r = t + "s") => `${rt(e)} ${e === 1 ? t : r}`, Bs = (e, t) => [e && qs(e, "photo"), t && qs(t, "video")].filter(Boolean).join(" and "), Hs = "http://www.w3.org/2000/svg", Pr = {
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
}, vr = {
  ...Pr,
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
}, dd = [
  { dark: "tint", light: "tintLight", base: Pr },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Ks = /* @__PURE__ */ new Set();
let Hn = { ...vr };
function fd() {
  return Hn;
}
function vs(e) {
  Hn = pd(e), oo();
  for (const t of Ks) t(Hn);
  return Hn;
}
function vd(e) {
  return Ks.add(e), () => Ks.delete(e);
}
function ya(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function hd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: en(ya(e.r, t.r), 0, 255),
    g: en(ya(e.g, t.g), 0, 255),
    b: en(ya(e.b, t.b), 0, 255),
    a: en(ya(e.a, t.a), 0, 1)
  };
}
function pd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(vr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = hd(t[a], s) : r[a] = ya(t[a], s);
  return r;
}
function Pn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Dt(a, 3)})`;
}
function Dt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Wo(e, t) {
  const r = 0.4 + en(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(t, 0, 100) / 100) };
}
function Go(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? en(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return en(o ** (0.1 + en(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const gd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function md(e, t, r) {
  const a = en(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], v = (g, b, x, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let k = Math.atan2(m, x);
    k < 0 && (k += Math.PI * 2);
    const A = Dt(Go(k, r), 3);
    h.push(`rgba(255, 255, 255, ${A}) ${Dt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, b, x] of gd)
    for (let m = 0; m <= u; m++) {
      const [w, k] = d[x ? u - m : m];
      v(g * (i + w), b * (c + k), g * w ** (a - 1), -b * k ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Dt(Go(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function oo() {
  const e = Hn, t = document.documentElement.style, r = Wo(e.refFresnelRange, e.refFresnelHardness), a = Wo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Dt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Dt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Pn(e.tint)), t.setProperty("--glass-tint-light", Pn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Pn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Pn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Pn(e.control)), t.setProperty("--glass-ctl-light", Pn(e.controlLight)), t.setProperty("--glass-text-dark", Pn(e.ink)), t.setProperty("--glass-text-light", Pn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Pn(e.tally)), t.setProperty("--glass-tint-tally-light", Pn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Pn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Pn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Dt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Dt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Dt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Dt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Dt(e.shadowX)}px ${Dt(-e.shadowY)}px ${Dt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Dt(en(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Dt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Dt(Math.log2(en(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Dt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Dt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Dt(en(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Dt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Dt(a.blur)}px`);
}
function en(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function _d(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const bd = 0.75;
function wd(e, t, r) {
  const a = e / 2, s = t / 2, o = en(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => _d(v - a, g - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, b = Math.asin(en(g * g, 0, 1)), x = Math.asin(en(Math.sin(b) / c, 0, 1));
    h[v] = Math.tan(b - x) * i;
  }
  return (v, g) => {
    const b = Math.max(-u(v, g), bd);
    if (b >= i) return null;
    const x = h[Math.round(b / i * d)];
    if (x === 0) return null;
    const m = 0.75, w = u(v + m, g) - u(v - m, g), k = u(v, g + m) - u(v, g - m), A = Math.hypot(w, k);
    if (A === 0) return null;
    const T = -x / A;
    return { dx: w * T, dy: k * T };
  };
}
function yd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let x = 0; x < o; x++)
    for (let m = 0; m < s; m++) {
      const w = a((m + 0.5) / r, (x + 0.5) / r);
      if (!w) continue;
      const k = x * s + m;
      h[k] = w.dx, v[k] = w.dy;
      const A = Math.hypot(w.dx, w.dy);
      A > g && (g = A);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let x = 0; x < d; x++) {
    const m = x * 4;
    u[m] = 128 + en(Math.round(h[x] * b), -127, 127), u[m + 1] = 128 + en(Math.round(v[x] * b), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const hs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ps(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const xd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Ur = null, kd = 0;
function Sd() {
  if (Ur) return Ur;
  const e = document.createElementNS(Hs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Ur = document.createElementNS(Hs, "defs"), e.appendChild(Ur), document.body.appendChild(e), Ur.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ur;
}
function Kt(e) {
  const t = `glass-refract-${++kd}`, r = document.createElementNS(Hs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Sd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function v() {
    const T = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return T.endsWith("px") ? { ...Hn, shapeRadius: Number.parseFloat(T) } : Hn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", md(a, s, v()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const T = v(), M = yd(a, s, o, wd(a, s, T)), L = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${M.url}" result="map"/>` + ps(M.scale * (1 + L), hs[0], "r") + ps(M.scale, hs[1], "g") + ps(M.scale * (1 - L), hs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, h();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", h()), e.classList.toggle("bends", H), u = c.map((z) => Hn[z]).join(" ");
  }
  function x() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([T]) => {
    const M = T.borderBoxSize?.[0], L = M ? { w: Math.round(M.inlineSize), h: Math.round(M.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), x());
  });
  m.observe(e);
  let w = null;
  function k() {
    w?.removeEventListener("change", k), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", k), x();
  }
  k();
  const A = vd(() => {
    g(), c.map((T) => Hn[T]).join(" ") !== u ? x() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), A(), m.disconnect(), w.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Ed = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), Td = /* @__PURE__ */ R("<section><!> <!></section>");
function lo(e, t) {
  let r = ae(t, "title", 3, ""), a = ae(t, "middle", 3, !1);
  var s = Td();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ed(), h = f(d);
      I(() => N(h, r())), y(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  as(c, () => t.children), Ht(s, (u) => Kt?.(u)), I(() => o = De(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
}
var Md = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), Ad = /* @__PURE__ */ An('<path d="m15 25 6.5 6.5L34 18"></path>'), Rd = /* @__PURE__ */ An('<path d="M24 14v13M24 33.5v.1"></path>'), Pd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Cd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Ld = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Nd = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), Od = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Id = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Dd = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jd(e, t) {
  pt(t, !0);
  const r = (i) => {
    var c = Md(), u = f(c);
    I(
      (d) => {
        ue(c, "title", t.batch.source), N(u, d);
      },
      [() => ss(t.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ j(() => t.batch.summary), s = /* @__PURE__ */ j(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ j(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      Bs(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Mn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && rt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && rt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && rt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && rt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && rt(n(s))
    ]
  ].filter((i) => i[1]));
  lo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Dd(), d = Ve(u);
      let h;
      var v = p(f(d));
      {
        var g = (z) => {
          var D = Ad();
          y(z, D);
        }, b = (z) => {
          var D = Rd();
          y(z, D);
        };
        V(v, (z) => {
          n(a).complete ? z(g) : z(b, -1);
        });
      }
      var x = p(d, 2);
      {
        var m = (z) => {
          var D = Pd(), P = p(Ve(D), 2), K = p(f(P));
          r(K), y(z, D);
        }, w = (z) => {
          var D = Cd(), P = p(Ve(D), 2), K = f(P);
          r(K), y(z, D);
        }, k = (z) => {
          var D = Od(), P = p(Ve(D), 2), K = f(P), C = p(K);
          r(C);
          var Y = p(C), ne = p(P, 2), se = f(ne);
          ut(se, 17, () => n(a).problems, ($) => $.name + $.why, ($, me) => {
            var Re = Ld(), ce = f(Re), ee = f(ce), W = p(ce, 2), oe = f(W);
            I(() => {
              N(ee, n(me).name), N(oe, n(me).why);
            }), y($, Re);
          });
          var fe = p(se, 2);
          {
            var de = ($) => {
              var me = Nd(), Re = f(me);
              I((ce) => N(Re, `and ${ce ?? ""} more`), [
                () => rt(n(a).problem_count - n(a).problems.length)
              ]), y($, me);
            };
            V(fe, ($) => {
              n(a).problem_count > n(a).problems.length && $(de);
            });
          }
          I(
            ($) => {
              N(K, `${$ ?? ""} in `), N(Y, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => qs(n(a).problem_count, "file")]
          ), y(z, D);
        };
        V(x, (z) => {
          n(a).complete ? z(m) : n(a).checked ? z(k, -1) : z(w, 1);
        });
      }
      var A = p(x, 2);
      ut(A, 21, () => n(l), ([z, D]) => z, (z, D) => {
        var P = /* @__PURE__ */ j(() => Nr(n(D), 2));
        let K = () => n(P)[0], C = () => n(P)[1];
        var Y = Id(), ne = f(Y), se = f(ne), fe = p(ne), de = f(fe);
        I(() => {
          N(se, K()), N(de, C());
        }), y(z, Y);
      });
      var T = p(A, 2), M = f(T), L = p(M, 2), H = f(L);
      I(() => {
        h = De(d, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), N(H, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", M, function(...z) {
        t.onread?.apply(this, z);
      }), Z("click", L, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), gt();
}
At(["click"]);
const zd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function gi(e) {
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
  const o = pa(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = zd[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = pa(d)[pa(d).indexOf(t) + u];
    else if (d) {
      const h = pa(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], g = v ? pa(v) : [];
      i = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function pa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Za(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Qa(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Fd = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), qd = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function mi(e, t) {
  pt(t, !0);
  let r = ae(t, "items", 19, () => []), a = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  Et(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), pn(() => {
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
  var c = qd();
  Mt("pointerdown", Qt, (d) => n(s) && !n(s).contains(d.target) && a()()), Mt("scroll", Qt, () => a()()), Mt("blur", Qt, () => a()()), Mt("keydown", Qt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ut(c, 21, r, (d) => d.label, (d, h) => {
    var v = Fd(), g = f(v), b = f(g);
    I(() => N(b, n(h).label)), Z("click", v, () => i(n(h))), y(d, v);
  }), cn(c, (d) => _(s, d), () => n(s)), Ht(c, (d) => Kt?.(d)), I(() => u = Tt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    gi?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), Tr(1, c, () => Za, () => ({ duration: 140 })), Tr(2, c, () => Za, () => ({ duration: 90 })), y(e, c), gt();
}
At(["keydown", "contextmenu", "click"]);
var Bd = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), Hd = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gs(e, t) {
  pt(t, !0);
  let r = ae(t, "no", 3, "Keep reviewing"), a = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  Et(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Hd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  as(u, () => t.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var w = Bd(), k = f(w);
      I(() => N(k, r())), Z("click", w, function(...A) {
        t.onno?.apply(this, A);
      }), y(m, w);
    };
    V(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let b;
  var x = f(g);
  Ht(o, (m) => Kt?.(m)), cn(o, (m) => _(s, m), () => n(s)), I(() => {
    ue(o, "aria-label", t.title), N(c, t.title), b = De(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), N(x, t.yes);
  }), Mt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Z("click", o, (m) => m.target === n(s) && t.onno()), Z("keydown", o, (m) => m.stopPropagation()), Z("click", g, function(...m) {
    t.onyes?.apply(this, m);
  }), y(e, o), gt();
}
At(["click", "keydown"]);
const Ar = 236, Kd = 300, Jr = 6, qa = 8, Ys = 12, Yd = 42, Xo = 58, _i = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function bi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: pi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Ud(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Vo(r, s, a, t)), s = [];
  }, l = bi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: Xo, indices: u }), a += Xo;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Rr([h], t) < Ar * 0.8) {
        o();
        const b = [[]];
        for (const m of d.items)
          Rr([{ unit: d, items: b.at(-1) }], t) <= Ar && b.push([]), b.at(-1).push(m);
        const x = Rr([{ unit: d, items: b[0] }], t);
        b.forEach((m, w) => {
          const k = w === b.length - 1;
          a = Vo(r, [{ unit: d, items: m, first: !w, last: k }], a, t, x);
        });
        continue;
      }
      const v = Rr(s, t), g = Rr([...s, h], t);
      s.length && g < Ar && Ar / g > v / Ar && o(), s.push(h), Rr(s, t) <= Ar && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ea = (e) => e.unit.items.length > 1;
function wi(e, t) {
  return ea(e) || ea(t) ? Ys : Jr;
}
function Rr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? qa * 2 : 0), o && (r -= wi(e[o - 1], s));
    for (const l of s.items) a += _i(l);
  }), a ? r / a : 1 / 0;
}
function Vo(e, t, r, a, s = 0) {
  const o = Rr(t, a), l = s ? Math.min(o, s) : o <= Kd ? o : Ar, i = Math.round(l), c = t.some(ea), { first: u, last: d } = t[0], h = c && u ? Yd : 0, v = d ? qa : Jr;
  c && e.at(-1)?.panels?.length === 0 && (r += Ys - Jr);
  const g = [], b = [];
  let x = 0;
  t.forEach((w, k) => {
    k && (x += wi(t[k - 1], w));
    const A = Math.round(x);
    if (ea(w) && (x += qa), w.items.forEach((T, M) => {
      M && (x += Jr);
      const L = Math.round(x);
      x += _i(T) * l, g.push({ index: T.index, twin: T.twin, x: L, y: h, w: Math.round(x) - L, h: i });
    }), ea(w)) {
      x += qa;
      const { g: T, size: M } = w.unit, L = s ? a : Math.round(x) - A;
      b.push({ g: T, size: M, x: A, w: L, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? Ys : 0 : Jr);
}
function Wd(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Gd(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function ms(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ba = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function yi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Xd = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Jo(e, t, r, a = yi(t)) {
  const s = t.filter((l) => Ba[e].has(l, a, r)), o = bi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Vd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function xi(e) {
  try {
    const t = Uint8Array.from(atob(e), (C) => C.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, x = 0;
    const m = (C, Y, ne) => {
      const se = [];
      for (let fe = 0; fe < Y; fe++)
        for (let de = fe ? 0 : 1; de * Y < C * (Y - fe); de++) {
          const $ = t[b + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          se.push(($ / 7.5 - 1) * ne);
        }
      return se;
    }, w = m(v, g, i), k = m(3, 3, u * 1.25), A = m(3, 3, d * 1.25), T = v / g, M = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), L = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), H = document.createElement("canvas");
    H.width = M, H.height = L;
    const z = H.getContext("2d", { willReadFrequently: !0 }), D = z.createImageData(M, L), P = [], K = [];
    for (let C = 0, Y = 0; C < L; C++)
      for (let ne = 0; ne < M; ne++, Y += 4) {
        let se = s, fe = o, de = l;
        for (let ce = 0; ce < v; ce++) P[ce] = Math.cos(Math.PI / M * (ne + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) K[ce] = Math.cos(Math.PI / L * (C + 0.5) * ce);
        for (let ce = 0, ee = 0; ce < g; ce++)
          for (let W = ce ? 0 : 1; W * g < v * (g - ce); W++, ee++)
            se += w[ee] * P[W] * K[ce] * 2;
        for (let ce = 0, ee = 0; ce < 3; ce++)
          for (let W = ce ? 0 : 1; W < 3 - ce; W++, ee++) {
            const oe = P[W] * K[ce] * 2;
            fe += k[ee] * oe, de += A[ee] * oe;
          }
        const $ = se - 2 / 3 * fe, me = (3 * se - $ + de) / 2, Re = me - de;
        D.data[Y] = Math.max(0, Math.min(255, Math.round(255 * me))), D.data[Y + 1] = Math.max(0, Math.min(255, Math.round(255 * Re))), D.data[Y + 2] = Math.max(0, Math.min(255, Math.round(255 * $))), D.data[Y + 3] = 255;
      }
    return z.putImageData(D, 0, 0), H.toDataURL();
  } catch {
    return null;
  }
}
var Jd = /* @__PURE__ */ R("<span> </span>"), Zd = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Qd = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function $d(e, t) {
  pt(t, !0);
  const r = /* @__PURE__ */ j(() => [
    t.best && "Best",
    Ja(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Qd();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  ut(c, 20, () => n(r), (g) => g, (g, b) => {
    var x = Jd();
    let m;
    var w = f(x);
    I(
      (k) => {
        m = De(x, 1, "svelte-1q5l86f", null, m, k), N(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Ja(t.shot) })
      ]
    ), y(g, x);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var b = $t("Discard");
      y(g, b);
    }, v = (g) => {
      var b = Zd(), x = Ve(b), m = f(x);
      I(() => N(m, t.shot.old ? "Turned down before" : "Discarded")), y(g, b);
    };
    V(d, (g) => {
      t.kept ? g(h) : g(v, -1);
    });
  }
  I(
    (g, b) => {
      s = De(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = Tt(a, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", b), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${xi(t.shot.th)})` : null
      }),
      () => zs(t.shot)
    ]
  ), Z("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Z("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(e, a), gt();
}
At(["contextmenu", "click"]);
const ki = "photos.theme", Si = "dark";
function Ei() {
  return document.documentElement.dataset.theme === "light" ? "light" : Si;
}
function ef() {
  const e = localStorage.getItem(ki), t = e === "dark" || e === "light" ? e : Si;
  return document.documentElement.dataset.theme = t, t;
}
function Ti(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(ki, e), e;
}
var tf = /* @__PURE__ */ An('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), nf = /* @__PURE__ */ An('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), rf = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Us(e, t) {
  pt(t, !0);
  let r = /* @__PURE__ */ X(bt(Ei()));
  const a = /* @__PURE__ */ j(() => n(r) === "dark" ? "White background" : "Black background");
  var s = rf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = tf();
      y(u, d);
    }, c = (u) => {
      var d = nf();
      y(u, d);
    };
    V(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), Z("click", s, () => _(r, Ti(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), gt();
}
At(["click"]);
var af = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), sf = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mi(e, t) {
  pt(t, !0);
  let r = ae(t, "children", 3, void 0), a = ae(t, "wide", 3, !1), s = ae(t, "height", 15, 0);
  var o = sf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var w = Wn(), k = Ve(w);
      as(k, r), y(m, w);
    }, g = (m) => {
      var w = af();
      y(m, w);
    };
    V(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var b = p(d, 2), x = f(b);
  Us(x, {}), Ht(i, (m) => Kt?.(m)), ca(() => Br(i, "clientHeight", s)), I(() => l = De(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), y(e, o), gt();
}
At(["click"]);
var of = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), lf = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), cf = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), uf = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), df = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), ff = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), vf = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), hf = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), pf = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function gf(e, t) {
  pt(t, !0);
  const r = 15, a = /* @__PURE__ */ j(() => t.members[t.index]), s = /* @__PURE__ */ j(() => n(a).twin ?? t.group.find((G) => G.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const G = t.members.findIndex((je) => je.g === n(a).g), Te = t.members.filter((je) => je.g === n(a).g).length, Oe = Te > r ? t.index : G + Math.floor((Te - 1) / 2), Xe = Math.max(0, Math.min(Oe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Xe, Xe + r).map((je, Ae) => ({ item: je, at: Xe + Ae }));
  }), l = /* @__PURE__ */ j(() => t.members.map((G, Te) => ({ item: G, at: Te })).filter(({ item: G, at: Te }) => Math.abs(Te - t.index) < 2 || G.g === n(a).g && Math.abs(Te - t.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(G) {
    if (!G.w || !G.h) return { w: n(i), h: n(c) };
    const Te = Math.min(n(i) / G.w, n(c) / G.h);
    return { w: Math.round(G.w * Te), h: Math.round(G.h * Te) };
  }
  let d = /* @__PURE__ */ X(null);
  Et(() => {
    n(d).showModal(), n(d).focus();
  });
  let h = /* @__PURE__ */ X(null);
  Et(() => {
    t.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = pf(), g = f(v), b = f(g), x = f(b), m = p(b, 2), w = f(m), k = p(m, 2);
  {
    var A = (G) => {
      var Te = of(), Oe = f(Te);
      I((Xe) => N(Oe, Xe), [() => Ja(n(a))]), y(G, Te);
    }, T = /* @__PURE__ */ j(() => Ja(n(a)));
    V(k, (G) => {
      n(T) && G(A);
    });
  }
  var M = p(k, 4), L = f(M), H = p(M, 2);
  Ht(H, (G) => Kt?.(G));
  var z = p(g, 2), D = f(z);
  Ht(D, (G) => Kt?.(G));
  var P = p(D, 2);
  let K;
  var C = f(P);
  ut(C, 21, () => n(l), ({ item: G, at: Te }) => G.s, (G, Te) => {
    let Oe = () => n(Te).item, Xe = () => n(Te).at;
    const je = /* @__PURE__ */ j(() => u(Oe()));
    var Ae = lf();
    let qe, $e;
    I(
      (Qe, We) => {
        ue(Ae, "src", Qe), qe = De(Ae, 1, "svelte-nogjv9", null, qe, { now: Xe() === t.index }), $e = Tt(Ae, "", $e, We);
      },
      [
        () => id(Oe()),
        () => ({
          width: `${n(je).w ?? ""}px`,
          height: `${n(je).h ?? ""}px`,
          "background-image": `url(${zs(Oe()) ?? ""})`
        })
      ]
    ), y(G, Ae);
  });
  var Y = p(C, 2);
  {
    var ne = (G) => {
      var Te = cf();
      y(G, Te);
    };
    V(Y, (G) => {
      n(s) && G(ne);
    });
  }
  var se = p(P, 2);
  {
    var fe = (G) => {
      const Te = /* @__PURE__ */ j(() => u(n(s)));
      var Oe = uf(), Xe = f(Oe), je = f(Xe);
      let Ae;
      var qe = p(Xe, 2), $e = f(qe);
      I(
        (Qe) => {
          ue(je, "src", `/d/${n(s).s ?? ""}.webp`), Ae = Tt(je, "", Ae, {
            width: `${n(Te).w ?? ""}px`,
            height: `${n(Te).h ?? ""}px`
          }), N($e, `Already in your library${Qe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Fs(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(G, Oe);
    };
    V(se, (G) => {
      n(s) && G(fe);
    });
  }
  var de = p(se, 2);
  Ht(de, (G) => Kt?.(G));
  var $ = p(z, 2), me = f($);
  ut(me, 21, () => n(o), ({ item: G, at: Te }) => G.s, (G, Te) => {
    let Oe = () => n(Te).item, Xe = () => n(Te).at;
    var je = df();
    let Ae;
    var qe = f(je);
    I(
      ($e) => {
        Ae = De(je, 1, "small svelte-nogjv9", null, Ae, {
          now: Xe() === t.index,
          out: !t.kept[Oe().s],
          linked: Xe() > 0 && t.members[Xe() - 1].g === Oe().g
        }), ue(je, "aria-label", Oe().files[0]), ue(qe, "src", $e);
      },
      [() => zs(Oe())]
    ), Z("click", je, () => t.ongo(Xe() - t.index)), y(G, je);
  }), cn(me, (G) => _(h, G), () => n(h));
  var Re = p(me, 2), ce = f(Re);
  {
    var ee = (G) => {
      var Te = vf(), Oe = f(Te);
      {
        var Xe = (Ae) => {
          var qe = ff(), $e = p(Ve(qe));
          I(() => N($e, ` of ${t.group.length ?? ""}`)), y(Ae, qe);
        }, je = (Ae) => {
          var qe = $t();
          I(($e) => N(qe, `${$e ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), y(Ae, qe);
        };
        V(Oe, (Ae) => {
          t.best ? Ae(Xe) : Ae(je, -1);
        });
      }
      y(G, Te);
    };
    V(ce, (G) => {
      t.group.length > 1 && G(ee);
    });
  }
  var W = p(ce, 2);
  let oe;
  var le = f(W), ve = p(W, 2), Se = f(ve), Me = p(Se), Ue = f(Me), ye = p(ve, 2);
  {
    var ke = (G) => {
      var Te = hf();
      Z("click", Te, function(...Oe) {
        t.onbest?.apply(this, Oe);
      }), y(G, Te);
    };
    V(ye, (G) => {
      t.group.length > 1 && G(ke);
    });
  }
  Ht(Re, (G) => Kt?.(G)), cn(v, (G) => _(d, G), () => n(d)), I(
    (G, Te, Oe, Xe) => {
      ue(v, "aria-label", n(a).files[0]), N(x, G), N(w, `${Te ?? ""}${Oe ?? ""} · ${Xe ?? ""}`), N(L, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, K = De(P, 1, "svelte-nogjv9", null, K, { out: !t.kept[n(a).s] }), de.disabled = t.index === t.members.length - 1, oe = De(W, 1, "state svelte-nogjv9", null, oe, { gone: !t.kept[n(a).s] }), N(le, t.kept[n(a).s] ? "Keeping" : "Discarded"), N(Se, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), N(Ue, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Fs(pi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Mn(n(a).bytes)
    ]
  ), Mt("cancel", v, (G) => {
    G.preventDefault(), t.onclose();
  }), Mt("wheel", v, (G) => G.preventDefault()), Z("click", H, function(...G) {
    t.onclose?.apply(this, G);
  }), Z("click", D, () => t.ongo(-1)), Br(C, "clientWidth", (G) => _(i, G)), Br(C, "clientHeight", (G) => _(c, G)), Z("click", de, () => t.ongo(1)), Z("click", ve, function(...G) {
    t.onflip?.apply(this, G);
  }), y(e, v), gt();
}
At(["click"]);
var mf = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), _f = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), bf = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), wf = /* @__PURE__ */ R("<div><!></div>"), yf = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), xf = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), kf = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Sf = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), Ef = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Tf = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Zo = /* @__PURE__ */ R("<li> </li>"), Mf = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Af = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Rf = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), Pf = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Cf = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Lf = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Nf(e, t) {
  pt(t, !0);
  let r = ae(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(bt({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ X(!1), b = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ X(0), k = /* @__PURE__ */ X(0), A = /* @__PURE__ */ X(800), T = /* @__PURE__ */ X(56);
  const M = /* @__PURE__ */ j(() => yi(n(s))), L = /* @__PURE__ */ j(() => new Set([...n(M).values()].filter((O) => O.length > 1).map((O) => ms(O).s))), H = /* @__PURE__ */ j(() => Ud(n(u), n(w))), z = /* @__PURE__ */ j(() => n(H).rows.filter((O) => O.top + O.height > n(k) - a && O.top < n(k) + n(A) + a)), D = /* @__PURE__ */ j(() => {
    const O = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const F of n(s))
      n(o)[F.s] ? (O.keeping += 1, O.bytes += F.bytes, F.k === "video" && (O.videos += 1)) : F.old || (O.discarding += 1);
    return O;
  }), P = /* @__PURE__ */ j(() => Bs(n(D).keeping - n(D).videos, n(D).videos)), K = /* @__PURE__ */ j(() => Object.keys(Ba).map((O) => [
    O,
    n(s).reduce((F, _e) => F + (Ba[O].has(_e, n(M), n(o)) ? 1 : 0), 0)
  ]));
  async function C() {
    try {
      _(s, Xd((await Ln.shots()).shots)), _(o, Object.fromEntries(n(s).map((O) => [O.s, O.keep])), !0), n(l) ? _(u, Jo(n(c), n(s), n(o))) : await fe(ne.view ?? n(c)), _(l, !0);
    } catch (O) {
      _(i, O.message, !0);
    }
  }
  const Y = "photos.import.places";
  let ne = {};
  const se = () => {
    n(l) && (ne = {
      ...ne,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(Y, JSON.stringify(ne)));
  };
  pn(() => {
    const O = JSON.parse(sessionStorage.getItem(Y) ?? "{}");
    O.of === t.batch.created_at && (ne = O), C();
  });
  async function fe(O) {
    se();
    const F = O === n(c) && n(l) ? 0 : ne[O] ?? 0;
    _(c, O, !0), _(u, Jo(O, n(s), n(o), n(M))), _(d, 0), _(h, v = !1, !0), await Er(), scrollTo(0, F);
  }
  let de = Promise.resolve();
  function $(O) {
    for (const [F, _e] of O) n(o)[F] = _e;
    de = de.then(async () => {
      try {
        for (const F of [!0, !1]) {
          const _e = O.filter((He) => He[1] === F).map((He) => He[0]);
          _e.length && await Ln.choose(F ? "keep" : "discard", _e);
        }
        _(i, "");
      } catch (F) {
        await C(), _(i, `That was not saved. ${F.message}`);
      }
    });
  }
  function me(O) {
    const F = O.filter(([_e, He]) => n(o)[_e.s] !== He).map(([_e, He]) => [_e.s, He]);
    return F.length ? (_(x, [
      ...n(x),
      F.map(([_e, He]) => [_e, !He])
    ]), $(F), !0) : !1;
  }
  function Re() {
    const O = n(x).at(-1);
    if (!O) return;
    _(x, n(x).slice(0, -1)), $(O);
    const F = n(u).findIndex((_e) => _e.s === O[0][0]);
    F >= 0 && le(F);
  }
  const ce = (O, F) => me(n(M).get(O).map((_e) => [_e, F]));
  function ee(O) {
    const F = ms(n(M).get(O));
    me(n(M).get(O).map((_e) => [_e, _e === F])), n(g) && n(u).includes(F) && le(n(u).indexOf(F));
  }
  function W(O) {
    _(d, O, !0), v = _(g, !0);
  }
  function oe(O) {
    const F = [
      { label: "Open", run: () => W(n(u).indexOf(O)) },
      {
        label: n(o)[O.s] ? "Discard" : "Keep",
        run: () => me([[O, !n(o)[O.s]]])
      }
    ];
    return n(M).get(O.g).length < 2 ? F : [
      ...F,
      {
        label: "Keep only the best alike",
        run: () => ee(O.g)
      },
      { label: "Keep all alike", run: () => ce(O.g, !0) },
      { label: "Discard all alike", run: () => ce(O.g, !1) }
    ];
  }
  async function le(O) {
    _(d, Math.min(Math.max(O, 0), n(u).length - 1), !0), _(h, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Er();
    const F = ve(n(d));
    if (!F) return;
    const _e = n(T) + 30;
    F.top < scrollY ? scrollTo({ top: F.top - 12 }) : F.top + F.height + _e > scrollY + innerHeight - 90 && scrollTo({ top: F.top + F.height + _e - innerHeight + 90 });
  }
  const ve = (O) => n(H).rows.find((F) => F.tiles?.some((_e) => _e.index === O));
  function Se() {
    const O = ve(n(d)), F = O && O.top + n(T) + 30 - scrollY;
    return v && O && F + O.height > n(T) && F < innerHeight;
  }
  function Me(O) {
    if (!O.movementX && !O.movementY) return;
    const F = O.target.closest("[data-shot]");
    F && (_(d, Number(F.dataset.at), !0), v = !0, _(h, !1));
  }
  function Ue(O) {
    if (n(b) || n(m) || !n(u).length || O.altKey || O.metaKey) return;
    const F = O.key.length === 1 ? O.key.toLowerCase() : O.key, _e = n(u)[n(d)];
    if (O.ctrlKey) {
      if (F !== "z") return;
      Re();
    } else if (F === "Escape") _(g, !1);
    else if (F === "?") _(b, "keys");
    else if (F === "u") Re();
    else {
      if ((F === "Enter" || F === " ") && O.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ye.has(F)) {
        if (!n(g) && !Se()) le(G());
        else if (n(g) && (F === "ArrowUp" || F === "ArrowDown"))
          le(Gd(n(u), n(d), F === "ArrowDown" ? 1 : -1));
        else if (F.startsWith("Arrow")) le(Wd(n(H).rows, n(d), F));
        else if (F === "Enter" || F === " ")
          _(g, !n(g)), _(h, !0);
        else if (F === "a") ce(_e.g, !0);
        else if (F === "b") ee(_e.g);
        else if (F === "k") me([[_e, !0]]);
        else if ((F === "x" || F === "Delete") && O.shiftKey) ce(_e.g, !1);
        else if (F === "x" || F === "Delete") {
          const He = n(o)[_e.s];
          me([[_e, !He]]), He && n(g) && le(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !O.ctrlKey && F.length === 1 && _(h, v, !0), O.preventDefault();
  }
  const ye = /* @__PURE__ */ new Set([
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
  function ke(O) {
    const F = O.filter((_e) => n(u)[_e].k === "video").length;
    return Bs(O.length - F, F);
  }
  function G() {
    return n(H).rows.find((F) => F.tiles?.some((_e) => _e.index !== void 0) && F.top >= scrollY)?.tiles.find((F) => F.index !== void 0).index ?? 0;
  }
  function Te(O) {
    const F = n(M).get(O.g), _e = F.filter((B) => n(o)[B.s]), He = O.size < F.length ? `${O.size} of ${F.length} alike` : `${F.length} alike`;
    return {
      several: F.length > 1,
      says: F.length > 1 ? He : "Like one you have",
      twin: F.length > 1 && F.some((B) => B.twin) ? "and like one you have" : "",
      keeping: _e.length < F.length ? `keeping ${_e.length ? rt(_e.length) : "none"}` : "",
      best: _e.length === 1 && _e[0] === ms(F),
      all: _e.length === F.length,
      none: !_e.length
    };
  }
  var Oe = Lf();
  Mt("keydown", Qt, Ue), Mt("pagehide", Qt, se);
  var Xe = Ve(Oe);
  Mi(Xe, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(O) {
      _(T, O, !0);
    },
    children: (O, F) => {
      var _e = Wn(), He = Ve(_e);
      ut(He, 17, () => n(K), ([B, ie]) => B, (B, ie) => {
        var ge = /* @__PURE__ */ j(() => Nr(n(ie), 2));
        let be = () => n(ge)[0], Q = () => n(ge)[1];
        var pe = Wn(), Be = Ve(pe);
        {
          var Fe = (Ee) => {
            var Ce = mf();
            let Ke;
            var et = f(Ce), Ne = p(et), Je = f(Ne);
            I(
              (Pe) => {
                Ke = De(Ce, 1, "menu", null, Ke, { on: n(c) === be() }), ue(Ce, "aria-pressed", n(c) === be()), N(et, `${Ba[be()].label ?? ""} `), N(Je, Pe);
              },
              [() => rt(Q())]
            ), Z("click", Ce, () => fe(be())), y(Ee, Ce);
          };
          V(Be, (Ee) => {
            (Q() || be() === "all" || be() === n(c)) && Ee(Fe);
          });
        }
        y(B, pe);
      }), y(O, _e);
    },
    $$slots: { default: !0 }
  });
  var je = p(Xe, 2);
  let Ae;
  var qe = f(je);
  let $e;
  ut(qe, 21, () => n(z), (O) => O.top, (O, F) => {
    var _e = Wn(), He = Ve(_e);
    {
      var B = (ge) => {
        var be = xf();
        let Q;
        var pe = f(be);
        ut(pe, 17, () => n(F).panels, (Fe) => Fe.x, (Fe, Ee) => {
          var Ce = wf();
          let Ke, et;
          var Ne = f(Ce);
          {
            var Je = (Pe) => {
              const Ye = /* @__PURE__ */ j(() => Te(n(Ee)));
              var ht = bf(), Pt = Ve(ht), mt = f(Pt), qt = f(mt), Yt = p(mt, 2);
              {
                var Bt = (yt) => {
                  var kt = $t();
                  I((te) => N(kt, te), [
                    () => [n(Ye).twin, n(Ye).keeping].filter(Boolean).join(", ")
                  ]), y(yt, kt);
                };
                V(Yt, (yt) => {
                  n(Ee).w > 480 && yt(Bt);
                });
              }
              var Ct = p(Pt, 2);
              {
                var Ut = (yt) => {
                  var kt = _f(), te = Ve(kt), Le = p(te, 2), ze = p(Le, 2);
                  I(() => {
                    te.disabled = n(Ye).best, Le.disabled = n(Ye).all, ze.disabled = n(Ye).none;
                  }), Z("click", te, () => ee(n(Ee).g)), Z("click", Le, () => ce(n(Ee).g, !0)), Z("click", ze, () => ce(n(Ee).g, !1)), y(yt, kt);
                };
                V(Ct, (yt) => {
                  n(Ye).several && yt(Ut);
                });
              }
              I(() => N(qt, n(Ye).says)), y(Pe, ht);
            };
            V(Ne, (Pe) => {
              n(Ee).label && Pe(Je);
            });
          }
          I(() => {
            Ke = De(Ce, 1, "panel svelte-1bn1j5r", null, Ke, { first: n(Ee).label, last: n(Ee).last }), et = Tt(Ce, "", et, {
              left: `${n(Ee).x ?? ""}px`,
              width: `${n(Ee).w ?? ""}px`,
              height: `${n(Ee).h ?? ""}px`
            });
          }), y(Fe, Ce);
        });
        var Be = p(pe, 2);
        ut(Be, 17, () => n(F).tiles, (Fe) => Fe.twin ? `twin ${Fe.x}` : n(u)[Fe.index].s, (Fe, Ee) => {
          var Ce = Wn(), Ke = Ve(Ce);
          {
            var et = (Je) => {
              var Pe = yf();
              let Ye;
              var ht = f(Pe);
              I(() => {
                Ye = Tt(Pe, "", Ye, {
                  left: `${n(Ee).x ?? ""}px`,
                  top: `${n(Ee).y ?? ""}px`,
                  width: `${n(Ee).w ?? ""}px`,
                  height: `${n(Ee).h ?? ""}px`
                }), ue(ht, "src", `/t/${n(Ee).twin.s ?? ""}.webp`);
              }), y(Je, Pe);
            }, Ne = (Je) => {
              const Pe = /* @__PURE__ */ j(() => n(u)[n(Ee).index]);
              {
                let Ye = /* @__PURE__ */ j(() => n(L).has(n(Pe).s)), ht = /* @__PURE__ */ j(() => n(h) && n(d) === n(Ee).index);
                $d(Je, {
                  get shot() {
                    return n(Pe);
                  },
                  get box() {
                    return n(Ee);
                  },
                  get kept() {
                    return n(o)[n(Pe).s];
                  },
                  get best() {
                    return n(Ye);
                  },
                  get focused() {
                    return n(ht);
                  },
                  onopen: () => W(n(Ee).index),
                  onflip: () => me([[n(Pe), !n(o)[n(Pe).s]]]),
                  onmenu: (Pt) => {
                    Pt.preventDefault(), _(d, n(Ee).index, !0), _(m, { x: Pt.clientX, y: Pt.clientY, shot: n(Pe) });
                  }
                });
              }
            };
            V(Ke, (Je) => {
              n(Ee).twin ? Je(et) : Je(Ne, -1);
            });
          }
          y(Fe, Ce);
        }), I(() => Q = Tt(be, "", Q, {
          top: `${n(F).top ?? ""}px`,
          height: `${n(F).height ?? ""}px`
        })), y(ge, be);
      }, ie = (ge) => {
        var be = kf();
        let Q;
        var pe = f(be), Be = p(pe), Fe = f(Be);
        I(
          (Ee, Ce) => {
            Q = Tt(be, "", Q, { top: `${n(F).top ?? ""}px` }), N(pe, `${Ee ?? ""} `), N(Fe, Ce);
          },
          [
            () => Fs(n(F).day),
            () => ke(n(F).indices)
          ]
        ), y(ge, be);
      };
      V(He, (ge) => {
        n(F).tiles ? ge(B) : ge(ie, -1);
      });
    }
    y(O, _e);
  });
  var Qe = p(qe, 2);
  {
    var We = (O) => {
      var F = Sf(), _e = f(F);
      I(() => N(_e, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(O, F);
    };
    V(Qe, (O) => {
      n(l) && !n(u).length && O(We);
    });
  }
  var Ge = p(je, 2);
  {
    var tt = (O) => {
      var F = Tf(), _e = f(F);
      {
        var He = (Je) => {
          var Pe = Ef(), Ye = f(Pe);
          I(() => N(Ye, n(i) || r())), y(Je, Pe);
        };
        V(_e, (Je) => {
          (n(i) || r()) && Je(He);
        });
      }
      var B = p(_e, 2), ie = f(B);
      let ge;
      var be = p(f(ie)), Q = f(be), pe = p(be, 4);
      let Be;
      var Fe = f(pe), Ee = p(ie, 2), Ce = p(Ee, 2), Ke = p(Ce, 2), et = p(Ke, 2), Ne = f(et);
      Ht(B, (Je) => Kt?.(Je)), I(
        (Je, Pe, Ye) => {
          ge = Tt(ie, "", ge, Je), N(Q, Pe), Be = De(pe, 1, "svelte-1bn1j5r", null, Be, { some: n(D).discarding }), N(Fe, Ye), Ke.disabled = !n(x).length, et.disabled = !n(l), N(Ne, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${rt(n(s).length).length ?? ""}ch` }),
          () => rt(n(D).keeping),
          () => rt(n(D).discarding)
        ]
      ), Z("click", Ee, () => _(b, "cancel")), Z("click", Ce, () => _(b, "keys")), Z("click", Ke, Re), Z("click", et, () => _(b, "add")), y(O, F);
    };
    V(Ge, (O) => {
      (n(l) || n(i)) && O(tt);
    });
  }
  var _t = p(Ge, 2);
  {
    var wt = (O) => {
      {
        let F = /* @__PURE__ */ j(() => oe(n(m).shot));
        mi(O, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(F);
          },
          onclose: () => _(m, null)
        });
      }
    };
    V(_t, (O) => {
      n(m) && O(wt);
    });
  }
  var lt = p(_t, 2);
  {
    var st = (O) => {
      const F = /* @__PURE__ */ j(() => n(M).get(n(u)[n(d)].g));
      {
        let _e = /* @__PURE__ */ j(() => n(L).has(n(u)[n(d)].s));
        gf(O, {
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
            return n(F);
          },
          ongo: (He) => le(n(d) + He),
          onflip: () => me([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ee(n(u)[n(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    V(lt, (O) => {
      n(g) && n(u)[n(d)] && O(st);
    });
  }
  var it = p(lt, 2);
  {
    var Rt = (O) => {
      {
        let F = /* @__PURE__ */ j(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), _e = /* @__PURE__ */ j(() => n(P) ? `Add ${n(P)}` : "Finish");
        gs(O, {
          get title() {
            return n(F);
          },
          get yes() {
            return n(_e);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await de, t.onadd();
          },
          children: (He, B) => {
            var ie = Mf(), ge = f(ie);
            {
              var be = (Ce) => {
                var Ke = Zo(), et = f(Ke);
                I((Ne) => N(et, `${Ne ?? ""} will be copied into the library.`), [() => Mn(n(D).bytes)]), y(Ce, Ke);
              };
              V(ge, (Ce) => {
                n(P) && Ce(be);
              });
            }
            var Q = p(ge, 2);
            {
              var pe = (Ce) => {
                var Ke = Zo(), et = f(Ke);
                I((Ne) => N(et, `The ${Ne ?? ""} discarded will be remembered as turned down.`), [() => rt(n(D).discarding)]), y(Ce, Ke);
              };
              V(Q, (Ce) => {
                n(D).discarding && Ce(pe);
              });
            }
            var Be = p(Q, 2), Fe = p(f(Be)), Ee = f(Fe);
            I(
              (Ce) => {
                ue(Fe, "title", t.batch.source), N(Ee, Ce);
              },
              [() => ss(t.batch.source)]
            ), y(He, ie);
          },
          $$slots: { default: !0 }
        });
      }
    }, xt = (O) => {
      gs(O, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (F, _e) => {
          var He = Af();
          y(F, He);
        },
        $$slots: { default: !0 }
      });
    }, Ft = (O) => {
      gs(O, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (F, _e) => {
          var He = Cf(), B = Ve(He);
          ut(
            B,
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
            ([ie, ge]) => ie,
            (ie, ge) => {
              var be = /* @__PURE__ */ j(() => Nr(ge, 2));
              let Q = () => n(be)[0], pe = () => n(be)[1];
              var Be = Pf(), Fe = Ve(Be);
              ut(Fe, 20, () => Q().split(" "), (Ke) => Ke, (Ke, et) => {
                var Ne = Rf(), Je = f(Ne);
                I(() => N(Je, et)), y(Ke, Ne);
              });
              var Ee = p(Fe, 2), Ce = f(Ee);
              I(() => N(Ce, pe())), y(ie, Be);
            }
          ), y(F, He);
        },
        $$slots: { default: !0 }
      });
    };
    V(it, (O) => {
      n(b) === "add" ? O(Rt) : n(b) === "cancel" ? O(xt, 1) : n(b) === "keys" && O(Ft, 2);
    });
  }
  I(() => {
    Ae = Tt(je, "", Ae, { "padding-top": `${n(T) + 30}px` }), $e = Tt(qe, "", $e, { height: `${n(H).height ?? ""}px` });
  }), Ju("y", () => n(k), (O) => _(k, O, !0)), vi("innerHeight", (O) => _(A, O, !0)), Z("pointermove", qe, Me), Br(qe, "clientWidth", (O) => _(w, O)), y(e, Oe), gt();
}
At(["click", "pointermove"]);
var Of = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), If = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), Df = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), jf = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function zf(e, t) {
  pt(t, !0);
  let r = ae(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    _(s, (await Ln.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const v = (await Ln.pick()).path;
      v && (_(a, v, !0), await Er(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      _(i, v.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function h(v) {
    _(l, v, !0), _(i, ""), await t.onscan(v), _(l, "");
  }
  lo(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var b = jf(), x = p(Ve(b), 2);
      ut(
        x,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, K) => {
          var C = Of(), Y = p(f(C), 2), ne = f(Y), se = f(ne), fe = p(ne, 2), de = f(fe), $ = p(Y, 2), me = f($);
          I(
            (Re, ce) => {
              C.disabled = !!n(l), ue(C, "title", n(K).path), N(se, n(K).label || "Card"), N(de, `${Re ?? ""} · ${ce ?? ""} on it`), N(me, n(l) === n(K).path ? "Starting…" : "Find new photos");
            },
            [
              () => ss(n(K).path, 40),
              () => Mn(n(K).used)
            ]
          ), Z("click", C, () => h(n(K).path)), y(P, C);
        },
        (P) => {
          var K = If(), C = f(K);
          I(() => N(C, n(s) ? "Put a card in and it will show up here." : "")), y(P, K);
        }
      );
      var m = p(x, 2), w = p(f(m), 2), k = f(w);
      jl(k);
      var A = p(k, 2), T = f(A), M = p(A, 2);
      let L;
      var H = f(M);
      cn(M, (P) => _(c, P), () => n(c));
      var z = p(m, 2);
      {
        var D = (P) => {
          var K = Df(), C = f(K);
          I(() => N(C, n(i) || r())), y(P, K);
        };
        V(z, (P) => {
          (n(i) || r()) && P(D);
        });
      }
      I(
        (P, K) => {
          ue(k, "title", n(a)), A.disabled = n(o), N(T, n(o) ? "Choosing…" : "Choose…"), L = De(M, 1, "menu", null, L, P), M.disabled = K, N(H, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Mt("submit", m, (P) => {
        P.preventDefault(), h(n(a));
      }), fi(k, () => n(a), (P) => _(a, P)), Z("click", A, d), y(v, b);
    },
    $$slots: { default: !0 }
  }), gt();
}
At(["click"]);
var Ff = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), qf = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Bf = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Hf = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Kf = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Yf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Uf = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), Wf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Gf = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Xf = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Vf(e, t) {
  pt(t, !0);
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
  ], s = /* @__PURE__ */ j(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ j(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ j(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(c) ? Mn(b) : rt(b), d = /* @__PURE__ */ j(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ j(() => n(d) > 0.05 ? ud(n(l).left) : ""), v = /* @__PURE__ */ j(() => a.filter(([b]) => b === "new" || t.batch?.counts[b])), g = /* @__PURE__ */ j(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ j(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    lo(e, {
      get title() {
        return n(b);
      },
      children: (x, m) => {
        var w = Xf(), k = Ve(w), A = f(k), T = p(k, 2);
        {
          var M = (L) => {
            var H = Gf(), z = Ve(H);
            Ds(z, () => n(i), (Re) => {
              var ce = Ff();
              let ee;
              var W = f(ce);
              let oe;
              I(
                (le) => {
                  ee = De(ce, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !n(d) }), ue(ce, "aria-label", r[n(o)[n(i)]]), ue(ce, "aria-valuenow", le), oe = Tt(W, "", oe, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(Re, ce);
            });
            var D = p(z, 2), P = f(D), K = f(P), C = p(P, 2), Y = f(C), ne = p(D, 2);
            ut(ne, 22, () => n(o), (Re) => Re, (Re, ce, ee) => {
              var W = Bf();
              let oe;
              var le = f(W), ve = f(le);
              {
                var Se = (Ue) => {
                  var ye = qf();
                  y(Ue, ye);
                };
                V(ve, (Ue) => {
                  n(ee) < n(i) && Ue(Se);
                });
              }
              var Me = p(le);
              I(() => {
                ue(W, "aria-current", n(ee) === n(i) ? "step" : void 0), oe = De(W, 1, "svelte-1p70u5a", null, oe, {
                  done: n(ee) < n(i),
                  now: n(ee) === n(i),
                  still: !t.running
                }), N(Me, ` ${r[ce] ?? ""}`);
              }), y(Re, W);
            });
            var se = p(ne, 2);
            {
              var fe = (Re) => {
                var ce = Kf(), ee = f(ce), W = f(ee), oe = f(W), le = p(W), ve = f(le), Se = p(ee, 2);
                ut(Se, 17, () => n(v), ([Me, Ue]) => Me, (Me, Ue) => {
                  var ye = /* @__PURE__ */ j(() => Nr(n(Ue), 2));
                  let ke = () => n(ye)[0], G = () => n(ye)[1];
                  var Te = Hf(), Oe = f(Te), Xe = f(Oe), je = p(Oe), Ae = f(je);
                  I(
                    (qe) => {
                      De(Te, 1, no(ke()), "svelte-1p70u5a"), N(Xe, qe), N(Ae, G());
                    },
                    [
                      () => t.batch?.files ? rt(t.batch.counts[ke()] ?? 0) : "–"
                    ]
                  ), y(Me, Te);
                }), I(
                  (Me, Ue) => {
                    N(oe, Me), N(ve, `found${Ue ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? rt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Mn(t.batch.bytes)}` : ""
                  ]
                ), y(Re, ce);
              };
              V(se, (Re) => {
                n(s) || Re(fe);
              });
            }
            var de = p(se, 2);
            {
              var $ = (Re) => {
                var ce = Yf(), ee = p(f(ce), 2);
                Z("click", ee, function(...W) {
                  t.onstop?.apply(this, W);
                }), y(Re, ce);
              }, me = (Re) => {
                var ce = Wf(), ee = f(ce);
                let W;
                var oe = f(ee), le = p(ee, 2);
                {
                  var ve = (Me) => {
                    var Ue = Uf();
                    Z("click", Ue, function(...ye) {
                      t.oncancel?.apply(this, ye);
                    }), y(Me, Ue);
                  };
                  V(le, (Me) => {
                    n(s) || Me(ve);
                  });
                }
                var Se = p(le, 2);
                I(
                  (Me) => {
                    W = De(ee, 1, "svelte-1p70u5a", null, W, Me), N(oe, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Z("click", Se, function(...Me) {
                  t.oncontinue?.apply(this, Me);
                }), y(Re, ce);
              };
              V(de, (Re) => {
                t.running ? Re($) : Re(me, -1);
              });
            }
            I(
              (Re) => {
                N(K, `${Re ?? ""} `), N(Y, t.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(L, H);
          };
          V(T, (L) => {
            t.running !== "drop" && L(M);
          });
        }
        I(
          (L) => {
            ue(k, "title", t.batch?.source), N(A, `${L ?? ""} `);
          },
          [
            () => t.batch ? ss(t.batch.source, 72) : ""
          ]
        ), y(x, w);
      },
      $$slots: { default: !0 }
    });
  }
  gt();
}
At(["click"]);
var Jf = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Zf = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Qf = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function $f(e, t) {
  pt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(bt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => n(r)?.batch ?? null), i = /* @__PURE__ */ j(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      _(r, await Ln.status(), !0), _(a, "");
    } catch (x) {
      _(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  Et(() => {
    const x = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = x ? `${x}…` : m ?? "Add photos";
  }), pn(() => {
    let x = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), x = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(x);
  });
  function d() {
    _(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = Wn(), v = Ve(h);
  {
    var g = (x) => {
      {
        let m = /* @__PURE__ */ j(() => n(r).error || n(a));
        Nf(x, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Ln.add),
          oncancel: () => u(Ln.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, b = (x) => {
      var m = Qf(), w = Ve(m);
      Mi(w, {});
      var k = p(w, 2), A = f(k);
      {
        var T = (D) => {
          var P = Jf(), K = f(P);
          I(() => N(K, n(a) || "Loading…")), y(D, P);
        }, M = (D) => {
          var P = Zf();
          y(D, P);
        }, L = (D) => {
          {
            let P = /* @__PURE__ */ j(() => n(a) || n(r).error);
            zf(D, {
              onscan: (K) => u(() => Ln.scan(K)),
              get error() {
                return n(P);
              }
            });
          }
        }, H = (D) => {
          jd(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, z = (D) => {
          {
            let P = /* @__PURE__ */ j(() => n(i) === "start" ? null : n(l)), K = /* @__PURE__ */ j(() => n(a) || n(r).error);
            Vf(D, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(K);
              },
              onstop: () => u(Ln.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Ln.add() : Ln.scan()),
              oncancel: () => u(Ln.drop)
            });
          }
        };
        V(A, (D) => {
          n(r) === null ? D(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(L, 2) : n(i) === "done" && !n(r).running ? D(H, 3) : D(z, -1) : D(M, 1);
        });
      }
      y(x, m);
    };
    V(v, (x) => {
      n(i) === "review" && !n(r).running ? x(g) : x(b, -1);
    });
  }
  y(e, h), gt();
}
const oa = "G:\\photos", Qo = [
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
      value: t ? `${oa}\\${t}\\${e.key}` : `${oa}\\${e.key}`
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
function Ai(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = oa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function io(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function ev(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const $o = { width: "wide", height: "tall", long_edge: "on the long side" };
function $a(e) {
  const { column: t, op: r, value: a } = e;
  if (t in $o)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${$o[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function tv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ri(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && tv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Ia = (e, t = vn, r = vn, a = vn, s = vn) => {
  var o = nv(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  I(
    (g, b) => {
      De(l, 1, no(t()), "svelte-1vgp6n7"), N(i, r()), N(d, g), N(v, b);
    },
    [
      () => a() === void 0 ? "…" : rt(a()),
      () => a() === void 0 ? "" : Mn(s())
    ]
  ), y(e, o);
};
var nv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), rv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function av(e, t) {
  pt(t, !0);
  let r = ae(t, "counts", 3, null), a = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ j(() => a() === "loading");
  var c = rv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  Ia(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  Ia(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = p(u, 2), x = p(f(b), 2), m = f(x);
  let w;
  var k = f(m);
  Ia(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = p(k, 2);
  Ia(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = p(m, 2), M = f(T), L = p(x, 2);
  let H;
  var z = f(L);
  {
    var D = (Y) => {
      var ne = $t("This can take half a minute.");
      y(Y, ne);
    }, P = (Y) => {
      var ne = $t("Rules changed since this count. Recounting can take half a minute.");
      y(Y, ne);
    }, K = (Y) => {
      var ne = $t();
      I(() => N(ne, `Saved rules only, counted at ${s() ?? ""}.`)), y(Y, ne);
    }, C = (Y) => {
      var ne = $t("Not counted yet.");
      y(Y, ne);
    };
    V(z, (Y) => {
      n(i) ? Y(D) : o() ? Y(P, 1) : a() ? Y(K, 2) : Y(C, -1);
    });
  }
  I(() => {
    d = De(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = De(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || n(i) }), T.disabled = n(i), N(M, n(i) ? "Counting…" : "Recount"), H = De(L, 1, "svelte-1vgp6n7", null, H, { stale: o() });
  }), Z("click", T, function(...Y) {
    t.onfiles?.apply(this, Y);
  }), y(e, c), gt();
}
At(["click"]);
let el = "";
var sv = /* @__PURE__ */ R('<span class="badge"> </span>'), ov = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), lv = /* @__PURE__ */ R('<button class="link">Clear</button>'), iv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), cv = /* @__PURE__ */ R('<span class="n"> </span>'), uv = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), dv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), fv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), vv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function hv(e, t) {
  pt(t, !0);
  let r = ae(t, "dimensions", 19, () => []), a = ae(t, "filters", 19, () => ({})), s = ae(t, "onfilter", 3, () => {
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
  }, i = (M) => {
    const [L, H] = [
      l[r()[M - 1]?.name],
      l[r()[M].name]
    ];
    return L !== void 0 && H !== void 0 && L !== H;
  };
  let c = /* @__PURE__ */ X(bt(el)), u = /* @__PURE__ */ X("");
  const d = (M) => a()[M] ?? [], h = /* @__PURE__ */ j(() => r().find((M) => M.name === n(c)) ?? r().find((M) => d(M.name).length > 0) ?? r().find((M) => M.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ j(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ j(() => (n(h)?.options ?? []).filter((M) => n(v).every((L) => M.label.toLowerCase().includes(L))));
  function b(M) {
    _(c, el = M, !0), _(u, "");
  }
  function x(M) {
    M.key !== "Escape" || !n(u) || (M.preventDefault(), M.stopPropagation(), _(u, ""));
  }
  function m(M) {
    const L = d(n(h).name);
    s()(n(h).name, L.includes(M) ? L.filter((H) => H !== M) : [...L, M]);
  }
  var w = vv(), k = f(w);
  ut(k, 23, r, (M) => M.name, (M, L, H, z) => {
    const D = /* @__PURE__ */ j(() => d(n(L).name).length);
    var P = ov();
    let K;
    var C = f(P), Y = f(C), ne = p(C, 2);
    {
      var se = (fe) => {
        var de = sv(), $ = f(de);
        I(() => N($, n(D))), y(fe, de);
      };
      V(ne, (fe) => {
        n(D) && fe(se);
      });
    }
    I(
      (fe) => {
        K = De(P, 1, "item kind svelte-19tg5h7", null, K, fe), ue(P, "aria-selected", n(L) === n(h)), ue(P, "data-current", n(L) === n(h)), N(Y, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(h),
          starts: i(n(H))
        })
      ]
    ), Z("click", P, () => b(n(L).name)), y(M, P);
  });
  var A = p(k, 2);
  {
    var T = (M) => {
      var L = fv(), H = f(L), z = f(H), D = f(z), P = p(z, 2);
      {
        var K = (fe) => {
          var de = lv();
          Z("click", de, () => s()(n(h).name, [])), y(fe, de);
        }, C = /* @__PURE__ */ j(() => d(n(h).name).length);
        V(P, (fe) => {
          n(C) && fe(K);
        });
      }
      var Y = p(H, 2);
      {
        var ne = (fe) => {
          var de = iv();
          I(() => ue(de, "aria-label", `Search ${n(h).title ?? ""}`)), Z("keydown", de, x), fi(de, () => n(u), ($) => _(u, $)), y(fe, de);
        };
        V(Y, (fe) => {
          n(h).options.length > o && fe(ne);
        });
      }
      var se = p(Y, 2);
      ut(
        se,
        21,
        () => n(g),
        (fe) => fe.value,
        (fe, de) => {
          const $ = /* @__PURE__ */ j(() => d(n(h).name).includes(n(de).value));
          var me = uv();
          let Re;
          var ce = p(f(me), 2), ee = f(ce), W = p(ce, 2);
          {
            var oe = (le) => {
              var ve = cv(), Se = f(ve);
              I((Me) => N(Se, Me), [() => rt(n(de).count)]), y(le, ve);
            };
            V(W, (le) => {
              n(de).count !== null && le(oe);
            });
          }
          I(() => {
            Re = De(me, 1, "item", null, Re, { on: n($) }), ue(me, "aria-checked", n($)), ue(me, "title", n(de).label), N(ee, n(de).label);
          }), Z("click", me, () => m(n(de).value)), y(fe, me);
        },
        (fe) => {
          var de = dv(), $ = f(de);
          I((me) => N($, me), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(fe, de);
        }
      ), I(() => {
        ue(L, "aria-label", n(h).title), N(D, n(h).title);
      }), y(M, L);
    };
    V(A, (M) => {
      n(h) && M(T);
    });
  }
  y(e, w), gt();
}
At(["click", "keydown"]);
var pv = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Da(e, t) {
  pt(t, !0);
  let r = ae(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  pn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = pv();
  let o;
  var l = f(s);
  as(l, () => t.children), cn(s, (i) => _(a, i), () => n(a)), Ht(s, (i) => Kt?.(i)), I(() => {
    ue(s, "aria-label", t.label), o = Tt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    gi?.apply(this, i);
  }), Tr(1, s, () => Za, () => ({ duration: 180 })), Tr(2, s, () => Za, () => ({ duration: 110 })), y(e, s), gt();
}
At(["keydown"]);
const Pi = "photos.stack", co = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], _s = { on: !0, look: co[0].value, level: null };
function gv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ..._s };
  }
  return t === null || typeof t != "object" ? { ..._s } : {
    on: t.on !== !1,
    look: co.some((r) => r.value === t.look) ? t.look : _s.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function mv() {
  return gv(localStorage.getItem(Pi));
}
function tl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Pi, JSON.stringify(a)), a;
}
function _v(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function nl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var bv = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), wv = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), yv = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), xv = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), kv = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Sv = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Ev = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Tv(e, t) {
  pt(t, !0);
  let r = ae(t, "offered", 3, null), a = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => r()?.levels ?? []), i = /* @__PURE__ */ j(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(A) {
    const T = { ...t.stacking, ...A };
    a().photos > 0 ? _(c, T, !0) : o()(T);
  }
  function d(A) {
    A !== n(i) && u({ level: A === r().default ? null : A });
  }
  var h = Ev(), v = f(h), g = p(f(v), 2);
  let b;
  var x = p(v, 2);
  {
    var m = (A) => {
      var T = kv(), M = Ve(T), L = p(f(M), 2);
      ut(L, 21, () => co, (K) => K.value, (K, C) => {
        var Y = bv();
        let ne;
        var se = f(Y), fe = p(se);
        I(() => {
          ne = De(Y, 1, "look svelte-qfl0n1", null, ne, { on: t.stacking.look === n(C).value }), ue(Y, "aria-checked", t.stacking.look === n(C).value), De(se, 1, `mini ${n(C).value ?? ""}`, "svelte-qfl0n1"), N(fe, ` ${n(C).label ?? ""}`);
        }), Z("click", Y, () => o()({ ...t.stacking, look: n(C).value })), y(K, Y);
      });
      var H = p(M, 2);
      {
        var z = (K) => {
          var C = yv(), Y = p(f(C), 2);
          ut(Y, 21, () => n(l), (ne) => ne.value, (ne, se) => {
            var fe = wv();
            let de;
            var $ = f(fe);
            I(() => {
              de = De(fe, 1, "segment svelte-qfl0n1", null, de, { on: n(se).value === n(i) }), ue(fe, "aria-checked", n(se).value === n(i)), N($, n(se).label);
            }), Z("click", fe, () => d(n(se).value)), y(ne, fe);
          }), y(K, C);
        };
        V(H, (K) => {
          n(l).length && K(z);
        });
      }
      var D = p(H, 2);
      {
        var P = (K) => {
          var C = xv();
          y(K, C);
        };
        V(D, (K) => {
          s() && K(P);
        });
      }
      y(A, T);
    };
    V(x, (A) => {
      t.stacking.on && A(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (A) => {
      var T = Sv(), M = f(T), L = f(M), H = p(M, 2), z = f(H), D = p(z, 2);
      I(
        (P) => N(L, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => rt(a().photos)]
      ), Z("click", z, () => _(c, null)), Z("click", D, () => {
        const P = n(c);
        _(c, null), o()(P);
      }), y(A, T);
    };
    V(w, (A) => {
      n(c) && A(k);
    });
  }
  I(() => {
    ue(v, "aria-checked", t.stacking.on), b = De(g, 1, "switch", null, b, { on: t.stacking.on });
  }), Z("click", v, () => u({ on: !t.stacking.on })), y(e, h), gt();
}
At(["click"]);
var Mv = /* @__PURE__ */ R('<span class="badge"> </span>'), Av = /* @__PURE__ */ R("Filters<!>", 1), Rv = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Pv = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Cv = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Lv = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Nv = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Ov = /* @__PURE__ */ R("<div><!> <!></div>"), Iv = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Dv = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), jv = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><button class="item" role="switch" data-item=""><span class="name">Day headings</span> <span aria-hidden="true"></span></button></div>'), zv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Fv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), qv = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Bv = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), Hv = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Kv = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Yv = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Uv = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Wv(e, t) {
  pt(t, !0);
  const r = (Q, pe = vn, Be) => {
    let Fe = /* @__PURE__ */ Xs(() => cc(Be?.(), !1));
    var Ee = Rv();
    let Ce;
    var Ke = f(Ee);
    {
      var et = (Pe) => {
        var Ye = $t();
        I(() => N(Ye, n(ce))), y(Pe, Ye);
      }, Ne = (Pe) => {
        var Ye = Av(), ht = p(Ve(Ye));
        {
          var Pt = (mt) => {
            var qt = Mv(), Yt = f(qt);
            I(() => N(Yt, n(ee))), y(mt, qt);
          };
          V(ht, (mt) => {
            n(ee) && mt(Pt);
          });
        }
        y(Pe, Ye);
      }, Je = (Pe) => {
        var Ye = $t();
        I(() => N(Ye, i().on ? "Stacks" : "Stacks off")), y(Pe, Ye);
      };
      V(Ke, (Pe) => {
        pe() === "sort" ? Pe(et) : pe() === "filters" ? Pe(Ne, 1) : Pe(Je, -1);
      });
    }
    I(() => {
      Ce = De(Ee, 1, "menu svelte-zne36e", null, Ce, { open: n(C) === pe(), on: n(Fe) }), ue(Ee, "aria-expanded", n(C) === pe());
    }), Z("click", Ee, (Pe) => ye(pe(), Pe)), y(Q, Ee);
  };
  let a = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "byDay", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), h = ae(t, "loading", 3, !1), v = ae(t, "day", 3, null), g = ae(t, "selecting", 3, !1), b = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), x = ae(t, "onfilter", 3, () => {
  }), m = ae(t, "onsort", 3, () => {
  }), w = ae(t, "onbyday", 3, () => {
  }), k = ae(t, "onstack", 3, () => {
  }), A = ae(t, "onclear", 3, () => {
  }), T = ae(t, "onday", 3, () => {
  }), M = ae(t, "onleaveday", 3, () => {
  }), L = ae(t, "onselecting", 3, () => {
  }), H = ae(t, "oncopy", 3, () => {
  }), z = ae(t, "ondeselect", 3, () => {
  }), D = ae(t, "onstackthese", 3, null), P = ae(t, "fixing", 3, !1), K = ae(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Y = /* @__PURE__ */ X(null), ne = /* @__PURE__ */ X(0), se = /* @__PURE__ */ X(null);
  const fe = /* @__PURE__ */ j(() => u() ?? c()), de = /* @__PURE__ */ j(() => i().on ? d() ?? 0 : 0), $ = ({ options: Q }) => Q.length > 1 || Q.length === 1 && Q[0].count < a().total, me = /* @__PURE__ */ j(() => (a()?.dimensions ?? []).filter((Q) => $(Q) || s()[Q.name]?.length)), Re = /* @__PURE__ */ j(() => a()?.sorts ?? []), ce = /* @__PURE__ */ j(() => n(Re).find((Q) => Q.value === o())?.label ?? o()), ee = /* @__PURE__ */ j(() => Object.values(s()).reduce((Q, pe) => Q + pe.length, 0)), W = /* @__PURE__ */ j(() => n(me).flatMap((Q) => (s()[Q.name] ?? []).map((pe) => ({
    dimension: Q.name,
    value: pe,
    title: Q.title,
    label: Q.options.find((Be) => Be.value === pe)?.label ?? String(pe)
  }))));
  function oe(Q) {
    x()(Q.dimension, s()[Q.dimension].filter((pe) => pe !== Q.value));
  }
  let le = /* @__PURE__ */ X(!1);
  const ve = /* @__PURE__ */ j(() => n(C) === "filters" ? n(le) : n(W).length > 0), Se = { sort: 216, filters: 540, stacks: 304, more: 176 }, Me = /* @__PURE__ */ j(() => Math.min(Se[n(C)] ?? 0, n(ne))), Ue = /* @__PURE__ */ j(() => Math.max(0, Math.min((n(se)?.offsetLeft ?? 0) - 13, n(ne) - n(Me))));
  function ye(Q, pe) {
    _(se, pe.currentTarget, !0), _(le, n(W).length > 0), _(C, n(C) === Q ? "" : Q, !0);
  }
  function ke() {
    _(C, ""), n(se)?.focus({ preventScroll: !0 });
  }
  function G(Q) {
    Q.key === "Escape" && n(C) && ke();
  }
  function Te(Q) {
    n(C) && !Q.target.closest(".popover, [aria-haspopup]") && _(C, "");
  }
  function Oe(Q) {
    n(C) && !Q.target.closest(".popover, [aria-haspopup]") && _(C, "");
  }
  Et(() => {
    v()?.day, _(C, "");
  }), pn(() => {
    const Q = new ResizeObserver(([pe]) => {
      const Be = Math.round(pe.borderBoxSize?.[0]?.blockSize ?? pe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Be + "px");
    });
    return Q.observe(n(Y)), () => {
      Q.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Xe = Uv();
  Mt("keydown", Qt, G), Mt("pointerdown", Qt, Te), Mt("focusin", Qt, Oe);
  var je = Ve(Xe), Ae = f(je), qe = f(Ae);
  let $e;
  var Qe = f(qe), We = f(Qe), Ge = f(We), tt = p(We, 2), _t = f(tt), wt = p(tt, 2);
  {
    var lt = (Q) => {
      var pe = Pv(), Be = p(Ve(pe), 2), Fe = f(Be), Ee = p(Be, 2), Ce = f(Ee);
      I(
        (Ke) => {
          N(Fe, Ke), N(Ce, n(de) === 1 ? "stack" : "stacks");
        },
        [() => rt(n(de))]
      ), y(Q, pe);
    };
    V(wt, (Q) => {
      n(de) && Q(lt);
    });
  }
  Ht(qe, (Q) => Kt?.(Q));
  var st = p(Ae, 2), it = f(st);
  let Rt;
  var xt = f(it);
  {
    var Ft = (Q) => {
      var pe = Cv(), Be = Ve(pe), Fe = f(Be), Ee = p(Be, 2), Ce = f(Ee), Ke = p(Ce, 2), et = f(Ke), Ne = p(Ke, 2), Je = p(Ee, 2), Pe = f(Je);
      r(Pe, () => "stacks", () => !i().on);
      var Ye = p(Pe, 2);
      Us(Ye, {}), I(
        (ht, Pt, mt) => {
          ue(Ce, "title", ht), Ce.disabled = !v().previous, N(et, Pt), ue(Ne, "title", mt), Ne.disabled = !v().next;
        },
        [
          () => v().previous ? zr(v().previous) : "No earlier photos",
          () => zr(v().day),
          () => v().next ? zr(v().next) : "No later photos"
        ]
      ), Z("click", Fe, () => M()()), Z("click", Ce, () => T()(v().previous)), Z("click", Ne, () => T()(v().next)), y(Q, pe);
    }, O = (Q) => {
      var pe = Iv(), Be = Ve(pe), Fe = f(Be);
      r(Fe, () => "sort");
      var Ee = p(Fe, 2);
      r(Ee, () => "filters", () => n(ee) > 0);
      var Ce = p(Ee, 2);
      r(Ce, () => "stacks", () => !i().on);
      var Ke = p(Ce, 2);
      let et;
      var Ne = p(Ke, 2);
      {
        var Je = (mt) => {
          var qt = Ov();
          let Yt;
          var Bt = f(qt);
          ut(Bt, 17, () => n(W), (yt) => yt.dimension + " " + yt.value, (yt, kt) => {
            var te = Lv(), Le = f(te), ze = f(Le);
            I(() => {
              ue(te, "title", `${n(kt).title ?? ""}: ${n(kt).label ?? ""}`), ue(te, "aria-label", `Remove ${n(kt).title ?? ""}: ${n(kt).label ?? ""}`), N(ze, n(kt).label);
            }), Z("click", te, () => oe(n(kt))), y(yt, te);
          });
          var Ct = p(Bt, 2);
          {
            var Ut = (yt) => {
              var kt = Nv();
              Z("click", kt, () => A()()), y(yt, kt);
            };
            V(Ct, (yt) => {
              n(W).length > 1 && yt(Ut);
            });
          }
          I(() => Yt = De(qt, 1, "chips svelte-zne36e", null, Yt, { waiting: !n(ve) })), y(mt, qt);
        };
        V(Ne, (mt) => {
          (n(W).length || n(ve)) && mt(Je);
        });
      }
      var Pe = p(Be, 2), Ye = f(Pe);
      Us(Ye, {});
      var ht = p(Ye, 2);
      let Pt;
      I(() => {
        et = De(Ke, 1, "menu svelte-zne36e", null, et, { on: g() }), ue(Ke, "aria-checked", g()), Pt = De(ht, 1, "menu round svelte-zne36e", null, Pt, { open: n(C) === "more" }), ue(ht, "aria-expanded", n(C) === "more");
      }), Z("click", Ke, () => L()(!g())), Z("click", ht, (mt) => ye("more", mt)), y(Q, pe);
    };
    V(xt, (Q) => {
      v() ? Q(Ft) : Q(O, -1);
    });
  }
  Ht(it, (Q) => Kt?.(Q));
  var F = p(it, 2);
  {
    var _e = (Q) => {
      Da(Q, {
        label: "Sort",
        get left() {
          return n(Ue);
        },
        get width() {
          return n(Me);
        },
        children: (pe, Be) => {
          var Fe = zv(), Ee = Ve(Fe);
          ut(Ee, 23, () => n(Re), (et) => et.value, (et, Ne, Je) => {
            var Pe = Dv();
            let Ye;
            var ht = f(Pe), Pt = f(ht);
            I(() => {
              Ye = De(Pe, 1, "item svelte-zne36e", null, Ye, {
                pair: n(Je) > 0 && n(Je) % 2 === 0,
                on: n(Ne).value === o()
              }), ue(Pe, "aria-checked", n(Ne).value === o()), ue(Pe, "data-current", n(Ne).value === o()), N(Pt, n(Ne).label);
            }), Z("click", Pe, () => {
              m()(n(Ne).value), ke();
            }), y(et, Pe);
          });
          var Ce = p(Ee, 2);
          {
            var Ke = (et) => {
              var Ne = jv(), Je = f(Ne), Pe = p(f(Je), 2);
              let Ye;
              I(() => {
                ue(Je, "aria-checked", l()), Ye = De(Pe, 1, "switch", null, Ye, { on: l() });
              }), Z("click", Je, () => w()(!l())), y(et, Ne);
            };
            V(Ce, (et) => {
              l() !== null && et(Ke);
            });
          }
          y(pe, Fe);
        },
        $$slots: { default: !0 }
      });
    }, He = (Q) => {
      Da(Q, {
        label: "Filters",
        get left() {
          return n(Ue);
        },
        get width() {
          return n(Me);
        },
        children: (pe, Be) => {
          hv(pe, {
            get dimensions() {
              return n(me);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return x();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, B = (Q) => {
      Da(Q, {
        label: "Stacks",
        get left() {
          return n(Ue);
        },
        get width() {
          return n(Me);
        },
        children: (pe, Be) => {
          {
            let Fe = /* @__PURE__ */ j(() => a()?.stacking), Ee = /* @__PURE__ */ j(() => !h() && c() !== null && c() === u());
            Tv(pe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Fe);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(Ee);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ie = (Q) => {
      Da(Q, {
        label: "More",
        get left() {
          return n(Ue);
        },
        get width() {
          return n(Me);
        },
        children: (pe, Be) => {
          var Fe = Fv(), Ee = f(Fe), Ce = p(Ee, 2);
          Z("click", Ee, () => location.assign("/add")), Z("click", Ce, () => K()()), y(pe, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    V(F, (Q) => {
      n(C) === "sort" ? Q(_e) : n(C) === "filters" ? Q(He, 1) : n(C) === "stacks" ? Q(B, 2) : n(C) === "more" && Q(ie, 3);
    });
  }
  cn(je, (Q) => _(Y, Q), () => n(Y));
  var ge = p(je, 2);
  {
    var be = (Q) => {
      var pe = Yv(), Be = f(pe);
      {
        var Fe = (Ce) => {
          var Ke = Hv(), et = Ve(Ke), Ne = f(et), Je = f(Ne), Pe = p(Ne, 2), Ye = f(Pe), ht = p(Pe, 2);
          {
            var Pt = (Ct) => {
              var Ut = qv(), yt = p(Ve(Ut), 2), kt = f(yt), te = p(yt, 2), Le = f(te);
              I(
                (ze) => {
                  N(kt, ze), N(Le, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => rt(b().stacks)]
              ), y(Ct, Ut);
            };
            V(ht, (Ct) => {
              b().stacks && Ct(Pt);
            });
          }
          var mt = p(et, 2);
          {
            var qt = (Ct) => {
              var Ut = Bv();
              I(() => Ut.disabled = P()), Z("click", Ut, () => D()()), y(Ct, Ut);
            };
            V(mt, (Ct) => {
              D() && Ct(qt);
            });
          }
          var Yt = p(mt, 2), Bt = p(Yt, 2);
          I(
            (Ct) => {
              N(Je, Ct), N(Ye, b().photos === 1 ? "photo" : "photos");
            },
            [() => rt(b().photos)]
          ), Z("click", Yt, () => H()()), Z("click", Bt, () => z()()), y(Ce, Ke);
        }, Ee = (Ce) => {
          var Ke = Kv(), et = p(Ve(Ke), 2);
          Z("click", et, () => L()(!1)), y(Ce, Ke);
        };
        V(Be, (Ce) => {
          b().photos ? Ce(Fe) : Ce(Ee, -1);
        });
      }
      Ht(pe, (Ce) => Kt?.(Ce)), Tr(1, pe, () => Qa, () => ({ duration: 180 })), Tr(2, pe, () => Qa, () => ({ duration: 120 })), y(Q, pe);
    };
    V(ge, (Q) => {
      g() && !v() && Q(be);
    });
  }
  I(
    (Q) => {
      $e = De(qe, 1, "glass lifts tally svelte-zne36e", null, $e, { paired: i().on, loading: h() }), ue(qe, "aria-busy", h()), N(Ge, Q), N(_t, n(fe) === 1 ? "photo" : "photos"), Rt = De(it, 1, "glass lifts bar svelte-zne36e", null, Rt, { chipped: n(ve) });
    },
    [() => n(fe) === null ? "…" : rt(n(fe))]
  ), Br(st, "clientWidth", (Q) => _(ne, Q)), y(e, Xe), gt();
}
At(["click"]);
const Gv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], rl = "That photo is no longer in the library.", al = "The file for that photo is not where it should be.", Xv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": rl,
  "/api/reveal 404": rl,
  "/api/reveal 403": al,
  "/api/reveal 409": al
};
function Vv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Gv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Xv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Jv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Zv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Jv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = Qv(e), v = e.clientWidth / r.width / h, g = e.clientHeight / r.height / h, b = t.left + t.width * u, x = t.top + t.height * d, m = r.left + r.width * u, w = r.top + r.height * d, k = (b - m) * v, A = (x - w) * g, T = t.width / r.width, M = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + A * A)) : o,
    easing: l,
    css: (L, H) => {
      var z = H * k, D = H * A, P = L + H * T, K = L + H * M;
      return `transform: ${c} translate(${z}px, ${D}px) scale(${P}, ${K});`;
    }
  };
}
function Qv(e) {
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
function $v(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function eh(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function th(e) {
  return { action: "remove", photos: [e.s] };
}
function nh(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function rh(e) {
  return e?.endsWith("-alone") ?? !1;
}
const an = 4, Gn = 220, ah = 340, uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, sh = 3;
function fo(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (uo[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function mr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function oh(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += mr(e[i]), u += mr(e[i]) * fo(o, e[i]), i++, d = (r - an * (i - l - 1) + u) / c, !(d <= Gn)); )
      ;
    if (d > Gn && !a) break;
    s(l, i, Math.round(d > ah ? Gn : d)), l = i;
  }
  return l;
}
const vo = 28, Ci = 30, Li = 44, lh = 22, ih = 160, Ni = 300, ch = (e) => Math.min(ih, e * 0.3), uh = 4, sl = 64, ho = 8;
function On(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + ho && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ga(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += mr(e[u]), i += mr(e[u]) * fo(o, e[u]);
  const c = an * (r - t - 1) + (vo - an) * (a - 1);
  return (s - c + i) / l;
}
function dh(e) {
  return e > Ni ? 2 + 2 * (1 - Gn / e) : 0.1 + 3 * (e / Gn - 1) ** 2;
}
function ol(e, t, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < t && l < o - 1) break;
      const c = a[l].cost + dh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function fh(e, t, r, a, s, o, l) {
  const i = a ? e.length : e.length - ho, c = (h, v, g) => {
    const b = g > Ni;
    s(h, v, Math.round(b ? Gn : g), b);
  }, u = ch(r);
  let d = t;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < sl; ) {
      const k = On(e, v, l), A = v > 0 && On(e, v - 1, l) === k;
      let T = v + 1;
      for (; T < i && On(e, T, l) === k; ) T++;
      if (A || ga(e, v, T, 1, r, o) < u) break;
      if (T === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: T }), v = T;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const k = ol(h.length, u, (A, T) => ga(e, h[A].from, h[T - 1].to, T - A, r, o));
      v - d >= sl && v < i && k.length > 2 && (k.length -= 2);
      for (const A of k) c(h[A.from].from, h[A.to - 1].to, A.height);
      d = h[k[k.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const b = On(e, d, l);
    let x = d + 1;
    for (; x < i && On(e, x, l) === b; ) x++;
    let m = 0;
    for (let k = d; k < x; k++) m += mr(e[k]) * Gn;
    for (; m > r * uh; ) {
      let k = d + 1;
      for (; k < x && ga(e, d, k, 1, r, o) > Gn; ) k++;
      for (c(d, k, ga(e, d, k, 1, r, o)); d < k; d++) m -= mr(e[d]) * Gn;
    }
    if (x === i && !a) return d;
    const w = d;
    for (const k of ol(x - w, u, (A, T) => ga(e, w + A, w + T, 1, r, o)))
      c(w + k.from, w + k.to, k.height);
    d = x;
  }
  return d;
}
function Oi(e, t, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + an : 0;
  return (l ? fh : oh)(t, r, a, s, (d, h, v, g = !1) => {
    const b = [];
    for (let m = d; l && m < h; m++) {
      const w = On(t, m, l), k = m > 0 ? On(t, m - 1, l) : void 0;
      w !== k && b.push({ at: m, day: w, month: k === void 0 || w?.slice(0, 7) !== k?.slice(0, 7) });
    }
    const x = b.length ? Ci + (b.some((m) => m.month) ? Li : 0) + (d > 0 ? lh : 0) : 0;
    e.push({ top: c + x, height: v, from: d, to: h, lead: x, loose: g, days: b }), c += x + v + an;
  }, o, l);
}
function la(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    l > e.from && e.days?.some((d) => d.at === l) && (o += vo - an);
    const i = fo(a, t[l]), c = Math.round(mr(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + an;
  }
  return s;
}
const vh = 160, hh = 210;
function ph(e, t, r, a) {
  if (!e.days.length) return [];
  const s = la(e, t, r, a), o = e.days.map((c, u) => {
    const d = s[c.at - e.from], h = e.days[u + 1], v = h ? s[h.at - e.from].x - vo : r, g = Ci + (c.month ? Li : 0);
    return { ...c, x: d.x, w: v - d.x, top: e.top - g, height: g };
  }), l = o.some((c) => c.w < vh), i = o.some((c) => c.month && c.w < hh);
  return o.map((c) => ({ ...c, short: l, brief: i }));
}
function gh(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function mh(e, t, r, a) {
  const { steps: s, lean: o } = uo[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + sh * (u + 1) / t) };
  });
}
function bs(e, t, r, a, s) {
  const o = Bn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of la(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Bn(e, t, r) {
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
const _h = 25;
function ll(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = mr(o) * r;
    s + an + l > t && (a.push([]), s = -an), a.at(-1).push(l), s += an + l;
  }
  return a;
}
function il(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(mr)));
  const o = (d) => {
    const h = ll(e, t, d).length;
    return h * d + an * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < _h && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = ll(e, t, a), i = (d) => d.reduce((h, v) => h + v, 0) + an * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - an * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((g) => {
      const b = {
        x: Math.round(v),
        y: Math.round(u + h * (a + an)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + an, b;
    });
  });
}
function cl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function bh(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const ws = (e) => {
  var t = wh();
  y(e, t);
};
var wh = /* @__PURE__ */ An('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), yh = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), xh = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), kh = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Sh = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Eh = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Th = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Mh = /* @__PURE__ */ R("<div><!> <!></div>"), Ah = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Rh = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Ph = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Ch = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Lh = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Nh = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Oh(e, t) {
  pt(t, !0);
  const r = (te, Le = vn) => {
    var ze = yh(), ft = Ve(ze), zt = p(ft, 2);
    let nn;
    I(
      (E) => {
        ue(ft, "src", `/t/${Le().s ?? ""}.webp`), ue(zt, "src", `/d/${Le().s ?? ""}.webp`), ue(zt, "decoding", n($) >= 0 ? "sync" : "async"), nn = De(zt, 1, "svelte-5g1i2z", null, nn, E);
      },
      [() => ({ loaded: n(Y).has(Le().id) })]
    ), Mt("load", zt, () => _(Y, new Set(n(Y)).add(Le().id), !0)), y(te, ze);
  };
  let a = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), h = ae(t, "fixing", 3, !1), v = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), b = ae(t, "forward", 3, !1), x = ae(t, "onstep", 3, () => {
  }), m = ae(t, "onreveal", 3, () => {
  }), w = ae(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ X(bt(document.documentElement.clientWidth)), A = /* @__PURE__ */ X(bt(document.documentElement.clientHeight));
  const T = 84, M = 44, L = /* @__PURE__ */ j(() => n(k) < 640), H = /* @__PURE__ */ j(() => n(L) ? 64 : 28), z = /* @__PURE__ */ j(() => n(L) ? 12 : 72), D = /* @__PURE__ */ j(() => a().length > 1), P = /* @__PURE__ */ j(() => n(D) ? `${a().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ j(() => a().findIndex((te) => te.id === s()));
  let C = /* @__PURE__ */ X(null), Y = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set()));
  const ne = /* @__PURE__ */ j(() => Math.max(0, n(k) - n(z) * 2)), se = /* @__PURE__ */ j(() => Math.max(0, n(A) - n(H) - T)), fe = /* @__PURE__ */ j(() => il(a(), n(ne), n(se)));
  let de = /* @__PURE__ */ X(null);
  const $ = /* @__PURE__ */ j(() => bh(a(), n(de))), me = /* @__PURE__ */ j(() => n(fe).map((te, Le) => Le === n($) ? il([a()[Le]], n(ne), n(se))[0] : te)), Re = /* @__PURE__ */ j(() => n($) >= 0 ? `${n($) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ j(() => a()[n($) >= 0 ? n($) : Math.max(0, n(K))]);
  function ee(te, Le, ze) {
    const ft = te.id === s() || ze === n($) ? o() : l().get(te.id);
    return ft ? cl(
      {
        x: ft.left - n(z),
        y: ft.top - n(oe) - n(H),
        w: ft.width,
        h: ft.height
      },
      Le
    ) : null;
  }
  let W = window.scrollY, oe = /* @__PURE__ */ X(0);
  Et(() => {
    o(), W = window.scrollY;
  });
  let le = /* @__PURE__ */ X(null);
  const ve = /* @__PURE__ */ j(() => n(ce)?.id);
  Et(() => {
    const te = n(ve);
    let Le = !0;
    const ze = setTimeout(
      async () => {
        const ft = await i()(te);
        Le && _(le, ft, !0);
      },
      90
    );
    return () => {
      Le = !1, clearTimeout(ze);
    };
  });
  const Se = 220, Me = 110, Ue = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ye = /* @__PURE__ */ X(null), ke = null, G = 0;
  const Te = (te) => n(C)?.querySelectorAll(".frame")[te];
  function Oe() {
    ke?.cancel(), ke = null, _(ye, null);
  }
  async function Xe(te, Le) {
    const ze = n(C).querySelector(".frames").getBoundingClientRect(), ft = Te(te).getBoundingClientRect();
    if (Oe(), _(de, Le, !0), Ue() || (_(ye, a()[te].id, !0), await Er(), !n(
      C
      // closed meanwhile
    ))) return;
    const zt = {
      x: ft.left - ze.left,
      y: ft.top - ze.top,
      w: ft.width,
      h: ft.height
    }, nn = Te(te)?.animate({ transform: [cl(zt, n(me)[te]) ?? "none", "none"] }, {
      duration: Se,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!nn) return Oe();
    ke = nn, nn.onfinish = () => ke === nn && Oe();
  }
  let je = !1;
  function Ae(te, Le) {
    n(wt) || (je = Le, Xe(te, { id: a()[te].id, at: te }), n(C).focus({ preventScroll: !0 }));
  }
  async function qe() {
    const te = n($);
    await Xe(te, null), je && n(C) && Te(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function $e(te) {
    const Le = n($) + te;
    Le < 0 || Le >= a().length || (Oe(), _(de, { id: a()[Le].id, at: Le }, !0));
  }
  Et(() => {
    n($), a().length < 2 && _(de, null), Er().then(() => {
      document.activeElement === document.body && n(C)?.focus({ preventScroll: !0 });
    });
  });
  const Qe = 1600;
  let We = /* @__PURE__ */ X(!1), Ge = 0;
  function tt() {
    _(We, !1), clearTimeout(Ge), Ge = setTimeout(() => _(We, !0), Qe);
  }
  const _t = 220;
  let wt = /* @__PURE__ */ X(!1), lt = 0;
  function st() {
    n(wt) || (Oe(), _(oe, window.scrollY - W), _(wt, !0), lt = setTimeout(w(), _t));
  }
  function it(te, Le = !1) {
    if (n(wt)) return;
    if (n($) < 0) {
      x()(te, Le);
      return;
    }
    const ze = performance.now();
    Le && ze - G < Me || (G = ze, $e(te));
  }
  function Rt(te) {
    const Le = [...n(C).querySelectorAll("button:not(:disabled)")].filter((zt) => zt.checkVisibility({ visibilityProperty: !0 })), ze = Le.indexOf(document.activeElement), ft = ze >= 0 || document.activeElement === n(C);
    (te.shiftKey ? ze > 0 : ft && ze < Le.length - 1) || (te.preventDefault(), Le.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function xt(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        Rt(te);
        return;
      }
      if (te.key === "Escape") {
        n($) >= 0 && !n(wt) ? qe() : st();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === n(C)) {
        if (te.preventDefault(), te.repeat || !n(D)) return;
        n($) >= 0 ? qe() : Ae(Math.max(0, n(K)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), it(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function Ft(te) {
    te.button !== 0 || !n(C).contains(te.target) || te.target.closest(".frame, .lane, .actions") || st();
  }
  pn(() => (n(C)?.focus(), tt(), () => {
    ke?.cancel(), clearTimeout(Ge), clearTimeout(lt);
  }));
  var O = Nh();
  Mt("keydown", Qt, xt), Mt("pointerdown", Qt, Ft), Mt("pointermove", Qt, tt);
  let F;
  Tt(O, "", {}, { "--leave": "220ms" });
  var _e = f(O);
  let He, B;
  ut(_e, 31, a, (te) => te.id, (te, Le, ze) => {
    var ft = Mh();
    let zt, nn;
    var E = f(ft);
    {
      var q = (he) => {
        var Ie = xh(), dt = f(Ie);
        r(dt, () => n(Le)), I(() => ue(Ie, "aria-label", n(ze) === n($) ? "Back to the whole stack" : `Enlarge photo ${n(ze) + 1} of ${a().length}${n(ze) === n(K) ? ", the cover" : ""}`)), Z("click", Ie, (Ot) => n(ze) === n($) ? qe() : Ae(n(ze), Ot.detail === 0)), y(he, Ie);
      }, U = (he) => {
        var Ie = kh(), dt = f(Ie);
        r(dt, () => n(Le)), y(he, Ie);
      };
      V(E, (he) => {
        n(D) ? he(q) : he(U, -1);
      });
    }
    var re = p(E, 2);
    {
      var xe = (he) => {
        var Ie = Th();
        let dt;
        var Ot = f(Ie);
        {
          var Jt = (kn) => {
            var Sn = Sh(), ot = f(Sn);
            ws(ot), y(kn, Sn);
          }, xn = (kn) => {
            var Sn = Eh(), ot = f(Sn);
            ws(ot), Z("click", Sn, () => d()("cover", n(Le))), y(kn, Sn);
          };
          V(Ot, (kn) => {
            n(ze) === n(K) ? kn(Jt) : kn(xn, -1);
          });
        }
        var lr = p(Ot, 2);
        I(() => dt = De(Ie, 1, "tools svelte-5g1i2z", null, dt, {
          small: n(me)[n(ze)].w < 264,
          tiny: n(me)[n(ze)].w < 130
        })), Z("click", lr, () => d()("remove", n(Le))), y(he, Ie);
      };
      V(re, (he) => {
        n(D) && u() && he(xe);
      });
    }
    I(
      (he, Ie) => {
        zt = De(ft, 1, "frame svelte-5g1i2z", null, zt, he), nn = Tt(ft, "", nn, Ie);
      },
      [
        () => ({
          cover: n(ze) === n(K),
          large: n(ze) === n($),
          top: n(Le).id === n(ye),
          flies: n(ze) === n(K) || l().has(n(Le).id) || n(wt) && n(ze) === n($)
        }),
        () => ({
          left: `${n(me)[n(ze)].x ?? ""}px`,
          top: `${n(me)[n(ze)].y ?? ""}px`,
          width: `${n(me)[n(ze)].w ?? ""}px`,
          height: `${n(me)[n(ze)].h ?? ""}px`,
          "--flight": ee(n(Le), n(me)[n(ze)], n(ze))
        })
      ]
    ), qu(ft, () => Zv, () => ({ duration: n($) >= 0 || Ue() ? 0 : 220 })), y(te, ft);
  });
  var ie = p(_e, 2);
  let ge;
  var be = f(ie);
  {
    var Q = (te) => {
      var Le = Ah(), ze = f(Le);
      I(() => N(ze, n(Re))), y(te, Le);
    };
    V(be, (te) => {
      n(D) && te(Q);
    });
  }
  var pe = p(be, 2), Be = f(pe), Fe = p(pe, 2);
  {
    var Ee = (te) => {
      var Le = Rh(), ze = Ve(Le);
      let ft;
      var zt = f(ze);
      ws(zt);
      var nn = p(zt, 1, !0), E = p(ze, 2), q = f(E);
      I(() => {
        ft = De(ze, 1, "crown svelte-5g1i2z", null, ft, { on: n($) === n(K) }), ue(ze, "aria-disabled", n($) === n(K)), N(nn, n($) === n(K) ? "Cover" : "Make cover"), N(q, n(L) ? "Take out" : "Take out of stack");
      }), Z("click", ze, () => n($) !== n(K) && d()("cover", n(ce))), Z("click", E, () => d()("remove", n(ce))), y(te, Le);
    }, Ce = (te) => {
      var Le = Ph(), ze = p(f(Le)), ft = f(ze);
      I(
        (zt) => {
          Le.disabled = !n(le)?.day, N(ft, zt);
        },
        [() => n(le)?.day ? rt(n(le).count) : ""]
      ), Z("click", Le, () => c()(s())), y(te, Le);
    };
    V(Fe, (te) => {
      n($) >= 0 && u() ? te(Ee) : c() && te(Ce, 1);
    });
  }
  var Ke = p(Fe, 2);
  {
    var et = (te) => {
      var Le = Ch();
      I(() => ue(Le, "title", n(D) && n($) < 0 ? "Show the cover in its folder" : null)), Z("click", Le, () => m()(n(ce))), y(te, Le);
    };
    V(Ke, (te) => {
      n(L) && n($) >= 0 || te(et);
    });
  }
  var Ne = p(Ke, 2);
  {
    var Je = (te) => {
      var Le = Lh(), ze = f(Le);
      I(() => N(ze, n(D) ? "Reset stack" : "Put back in stack")), Z("click", Le, () => d()("reset")), y(te, Le);
    }, Pe = /* @__PURE__ */ j(() => n($) < 0 && u() && (n(D) || rh(u())));
    V(Ne, (te) => {
      n(Pe) && te(Je);
    });
  }
  Ht(ie, (te) => Kt?.(te));
  var Ye = p(ie, 2);
  let ht, Pt;
  var mt = f(Ye);
  Ht(mt, (te) => Kt?.(te));
  var qt = p(Ye, 2);
  let Yt, Bt;
  var Ct = f(qt);
  Ht(Ct, (te) => Kt?.(te));
  var Ut = p(qt, 2);
  let yt;
  var kt = f(Ut);
  Ht(kt, (te) => Kt?.(te)), cn(O, (te) => _(C, te), () => n(C)), I(
    (te) => {
      F = De(O, 1, "glass pane svelte-5g1i2z", null, F, {
        resting: n(We),
        leaving: n(wt),
        still: v(),
        fixing: h()
      }), ue(O, "aria-label", n(P)), He = De(_e, 1, "frames svelte-5g1i2z", null, He, { one: n($) >= 0, moving: n(ye) !== null }), B = Tt(_e, "", B, { inset: `${n(H) ?? ""}px ${n(z) ?? ""}px 84px` }), ge = De(ie, 1, "glass actions svelte-5g1i2z", null, ge, { narrow: n(L) }), N(Be, te), ht = De(Ye, 1, "lane svelte-5g1i2z", null, ht, { narrow: n(L) }), Pt = Tt(Ye, "", Pt, {
        width: "44px",
        left: `${(n(L) ? n(z) : (n(z) - M) / 2) ?? ""}px`
      }), ue(mt, "title", `${n($) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(mt, "aria-label", n($) >= 0 ? "Previous in this stack" : "Previous"), mt.disabled = n($) >= 0 ? n($) === 0 : !g(), Yt = De(qt, 1, "lane svelte-5g1i2z", null, Yt, { narrow: n(L) }), Bt = Tt(qt, "", Bt, {
        width: "44px",
        right: `${(n(L) ? n(z) : (n(z) - M) / 2) ?? ""}px`
      }), ue(Ct, "title", `${n($) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Ct, "aria-label", n($) >= 0 ? "Next in this stack" : "Next"), Ct.disabled = n($) >= 0 ? n($) === a().length - 1 : !b(), yt = Tt(Ut, "", yt, {
        width: "44px",
        right: `${(n(L) ? n(z) : (n(z) - M) / 2) ?? ""}px`
      }), ue(kt, "title", n($) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(le)?.day ? zr(n(le).day, n(L) ? "short" : "long") : ""
    ]
  ), Z("click", mt, () => it(-1)), Z("click", Ct, () => it(1)), Z("click", kt, st), Br(O, "clientWidth", (te) => _(k, te)), Br(O, "clientHeight", (te) => _(A, te)), y(e, O), gt();
}
At(["click"]);
var Ih = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), Dh = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), jh = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), zh = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Fh(e, t) {
  pt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await Nt.probe(), !0);
    } catch (v) {
      _(s, String(v), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = zh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = Ih(), b = f(g);
      I(() => N(b, n(s))), y(v, g);
    }, h = (v) => {
      var g = Wn(), b = Ve(g);
      {
        var x = (w) => {
          var k = Dh(), A = f(k);
          I(
            (T) => N(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(w, k);
        }, m = (w) => {
          var k = jh(), A = f(k), T = f(A), M = p(A, 2), L = f(M);
          I(
            (H) => {
              N(T, H), N(L, n(r).command);
            },
            [() => rt(n(r).worklist)]
          ), y(w, k);
        };
        V(b, (w) => {
          n(r).worklist === 0 ? w(x) : w(m, -1);
        });
      }
      y(v, g);
    };
    V(u, (v) => {
      n(s) ? v(d) : n(r) && v(h, 1);
    });
  }
  I(() => {
    i.disabled = n(a), N(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), y(e, l), gt();
}
At(["click"]);
var qh = /* @__PURE__ */ R("<button> </button>"), Bh = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), Hh = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), Kh = /* @__PURE__ */ An('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Yh = /* @__PURE__ */ An('<path d="m4 4 8 8M12 4l-8 8"></path>'), Uh = /* @__PURE__ */ An('<circle cx="8" cy="8"></circle>'), Wh = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Gh = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Xh = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Vh = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Jh(e, t) {
  pt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ j(() => n(a)?.state === "running"), u = /* @__PURE__ */ j(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ j(() => n(a)?.steps.find((W) => W.state === "failed"));
  Et(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const W = await Nt.rebuildStatus();
      _(a, W, !0), _(o, null), W.state === "done" && W.started_at !== n(i) && (_(i, W.started_at, !0), t.oncomplete?.());
    } catch (W) {
      _(o, String(W), !0);
    }
  }
  pn(() => {
    h();
  }), Et(() => {
    if (!n(c)) return;
    const W = setInterval(h, 700);
    return () => clearInterval(W);
  });
  async function v() {
    _(s, !0), _(o, null);
    try {
      _(a, await Nt.rebuild(), !0);
    } catch (W) {
      _(o, String(W), !0);
    }
  }
  var g = Vh(), b = Ve(g), x = f(b), m = f(x), w = p(x, 2);
  {
    var k = (W) => {
      var oe = qh();
      let le;
      var ve = f(oe);
      I(() => {
        le = De(oe, 1, "link svelte-1xjbga", null, le, { bad: n(a).state === "failed" }), N(ve, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", oe, () => _(s, !0)), y(W, oe);
    };
    V(w, (W) => {
      n(a) && n(a).state !== "idle" && W(k);
    });
  }
  var A = p(b, 2), T = f(A), M = f(T), L = f(M), H = p(M, 2);
  {
    var z = (W) => {
      var oe = Bh(), le = f(oe);
      I(() => N(le, n(o))), y(W, oe);
    };
    V(H, (W) => {
      n(o) && W(z);
    });
  }
  var D = p(H, 2), P = f(D);
  {
    var K = (W) => {
      var oe = $t();
      I(() => N(oe, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(W, oe);
    }, C = (W) => {
      var oe = $t("The grid now matches your rules.");
      y(W, oe);
    }, Y = (W) => {
      var oe = $t("This can take a few minutes. You can close this and it carries on.");
      y(W, oe);
    };
    V(P, (W) => {
      n(a)?.state === "failed" ? W(K) : n(a)?.state === "done" ? W(C, 1) : n(c) && W(Y, 2);
    });
  }
  var ne = p(D, 2);
  {
    var se = (W) => {
      var oe = Hh(), le = f(oe);
      I(() => N(le, n(a).error)), y(W, oe);
    };
    V(ne, (W) => {
      n(a)?.state === "failed" && W(se);
    });
  }
  var fe = p(ne, 2);
  ut(fe, 21, () => n(a)?.steps ?? [], nr, (W, oe) => {
    var le = Gh(), ve = f(le), Se = f(ve), Me = f(Se);
    {
      var Ue = (Qe) => {
        var We = Kh();
        y(Qe, We);
      }, ye = (Qe) => {
        var We = Yh();
        y(Qe, We);
      }, ke = (Qe) => {
        var We = Uh();
        I(() => ue(We, "r", n(oe).state === "running" ? 4 : 2)), y(Qe, We);
      };
      V(Me, (Qe) => {
        n(oe).state === "done" ? Qe(Ue) : n(oe).state === "failed" ? Qe(ye, 1) : Qe(ke, -1);
      });
    }
    var G = p(ve, 2), Te = f(G), Oe = p(Te), Xe = f(Oe), je = p(G, 2), Ae = f(je), qe = p(je, 2);
    {
      var $e = (Qe) => {
        var We = Wh(), Ge = p(f(We), 2), tt = f(Ge);
        I(
          (_t) => {
            We.open = n(oe).state === "failed", N(tt, _t);
          },
          [() => n(oe).log.join(`
`)]
        ), y(Qe, We);
      };
      V(qe, (Qe) => {
        n(oe).log.length && Qe($e);
      });
    }
    I(() => {
      De(le, 1, no(n(oe).state), "svelte-1xjbga"), N(Te, r[n(oe).name] ?? n(oe).name), N(Xe, `, ${n(oe).state ?? ""}`), N(Ae, n(oe).seconds === null ? "" : n(oe).seconds + " s");
    }), y(W, le);
  });
  var de = p(fe, 2);
  {
    var $ = (W) => {
      var oe = Xh(), le = p(f(oe), 6), ve = f(le);
      I(() => N(ve, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(W, oe);
    };
    V(de, (W) => {
      n(u) && W($);
    });
  }
  var me = p(de, 2), Re = f(me), ce = f(Re), ee = p(Re, 2);
  jl(ee), cn(A, (W) => _(l, W), () => n(l)), I(() => {
    x.disabled = n(c), N(m, n(c) ? "Applying…" : "Apply to grid"), N(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", x, v), Mt("close", A, () => _(s, !1)), Z("click", A, (W) => W.target === n(l) && _(s, !1)), Z("click", ee, () => _(s, !1)), y(e, g), gt();
}
At(["click"]);
var Zh = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ul = /* @__PURE__ */ R("<option> </option>"), Qh = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), $h = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function ep(e, t) {
  pt(t, !0);
  let r = ae(t, "candidate", 3, null), a = ae(t, "saving", 3, !1), s = ae(t, "counts", 3, null), o = ae(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ j(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ j(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ j(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, M = Mn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const L = `${rt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${M})`;
    return T > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function x(T, M) {
    const L = { ...r(), [T]: M };
    if (T === "column") {
      const H = i[M] ?? ["="];
      H.includes(L.op) || (L.op = H[0]), L.value = d.has(M) ? 0 : "";
    }
    T === "op" && M === "is null" && (L.value = null), T === "value" && d.has(L.column) && (L.value = Number(M) || 0), t.onedit(L);
  }
  var m = Wn(), w = Ve(m);
  {
    var k = (T) => {
      var M = Zh(), L = f(M), H = f(L), z = p(L, 2);
      I((D) => N(H, `Showing ${D ?? ""}.`), [() => $a(r()).toLowerCase()]), Z("click", z, function(...D) {
        t.onclear?.apply(this, D);
      }), y(T, M);
    }, A = (T) => {
      var M = $h(), L = f(M), H = f(L), z = f(H);
      z.value = z.__value = "exclude";
      var D = p(z);
      D.value = D.__value = "include";
      var P;
      Oa(H);
      var K = p(H, 2);
      ut(K, 21, () => l, nr, (ye, ke) => {
        var G = ul(), Te = f(G), Oe = {};
        I(() => {
          N(Te, c[n(ke)]), Oe !== (Oe = n(ke)) && (G.value = (G.__value = n(ke)) ?? "");
        }), y(ye, G);
      });
      var C;
      Oa(K);
      var Y = p(K, 2);
      ut(Y, 21, () => n(h), nr, (ye, ke) => {
        var G = ul(), Te = f(G), Oe = {};
        I(() => {
          N(Te, u[n(ke)]), Oe !== (Oe = n(ke)) && (G.value = (G.__value = n(ke)) ?? "");
        }), y(ye, G);
      });
      var ne;
      Oa(Y);
      var se = p(Y, 2);
      {
        var fe = (ye) => {
          var ke = Qh();
          I(() => Xr(ke, r().value ?? "")), Z("input", ke, (G) => x("value", G.currentTarget.value)), y(ye, ke);
        };
        V(se, (ye) => {
          n(v) && ye(fe);
        });
      }
      var de = p(se, 2), $ = f(de);
      $.value = $.__value = "end";
      var me = p($);
      me.value = me.__value = "0";
      var Re;
      Oa(de);
      var ce = p(L, 2), ee = f(ce), W = f(ee), oe = f(W), le = p(W, 2), ve = f(le), Se = p(ee, 2), Me = f(Se), Ue = p(Se, 2);
      I(
        (ye, ke, G) => {
          P !== (P = r().decision ?? "exclude") && (H.value = (H.__value = r().decision ?? "exclude") ?? "", wa(H, r().decision ?? "exclude")), C !== (C = r().column) && (K.value = (K.__value = r().column) ?? "", wa(K, r().column)), ne !== (ne = r().op) && (Y.value = (Y.__value = r().op) ?? "", wa(Y, r().op)), Re !== (Re = ye) && (de.value = (de.__value = ye) ?? "", wa(de, ye)), N(oe, n(b)), ue(le, "title", ke), N(ve, G), Se.disabled = a(), N(Me, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => ev(r()),
          () => $a(r())
        ]
      ), Z("change", H, (ye) => x("decision", ye.currentTarget.value)), Z("change", K, (ye) => x("column", ye.currentTarget.value)), Z("change", Y, (ye) => x("op", ye.currentTarget.value)), Z("change", de, (ye) => x("at", ye.currentTarget.value)), Z("click", Se, function(...ye) {
        t.onconfirm?.apply(this, ye);
      }), Z("click", Ue, function(...ye) {
        t.onclear?.apply(this, ye);
      }), y(T, M);
    };
    V(w, (T) => {
      r() && t.screen.rule === !1 ? T(k) : r() && T(A, 1);
    });
  }
  y(e, m), gt();
}
At(["click", "change", "input"]);
var tp = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), np = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), rp = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), ap = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function sp(e, t) {
  pt(t, !0);
  let r = ae(t, "rules", 19, () => []), a = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = ap(), l = f(o), i = p(f(l));
  {
    var c = (x) => {
      var m = tp(), w = f(m);
      I(() => N(w, r().length)), y(x, m);
    };
    V(i, (x) => {
      r().length && x(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  ut(v, 19, r, (x) => x.id, (x, m, w) => {
    var k = np(), A = f(k), T = f(A), M = p(A, 2), L = f(M), H = p(M, 2);
    let z;
    var D = f(H), P = p(H, 2), K = f(P), C = p(P, 2), Y = f(C), ne = p(Y, 2), se = p(ne, 2);
    I(
      (fe, de, $) => {
        N(T, n(w) + 1), ue(M, "title", n(m).predicate), N(L, fe), z = De(H, 1, "dec svelte-aof9c2", null, z, { exclude: n(m).decision === "exclude" }), N(D, n(m).decision === "exclude" ? "Exclude" : "Keep"), N(K, `${de ?? ""} files · ${$ ?? ""}`), Y.disabled = s() || n(w) === 0, ue(Y, "aria-label", `Move rule ${n(w) + 1} up`), ne.disabled = s() || n(w) === r().length - 1, ue(ne, "aria-label", `Move rule ${n(w) + 1} down`), se.disabled = s(), ue(se, "aria-label", `Delete rule ${n(w) + 1}`);
      },
      [
        () => $a(n(m).term),
        () => rt(n(m).paths),
        () => Mn(n(m).bytes)
      ]
    ), Z("click", Y, () => t.onmove(n(m), n(w) - 1)), Z("click", ne, () => t.onmove(n(m), n(w) + 1)), Z("click", se, () => t.ondelete(n(m))), y(x, k);
  });
  var g = p(v, 2);
  {
    var b = (x) => {
      var m = rp(), w = p(f(m), 6), k = f(w);
      I((A, T) => N(k, `${A ?? ""} files · ${T ?? ""}`), [
        () => rt(a().paths),
        () => Mn(a().bytes)
      ]), y(x, m);
    };
    V(g, (x) => {
      a() && x(b);
    });
  }
  I(() => N(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), gt();
}
At(["click"]);
function es(e) {
  return e.k ?? e.s;
}
function Wr(e) {
  const t = e.m ?? [e];
  return {
    key: es(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function op(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || lp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function lp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function dl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function ys(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function ip(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function cp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Ii(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ii(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function up(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return cp(e) + `
` + r;
}
function dp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (t = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = Oi(t, e, r, a, u, s, o));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(l) {
      const i = Bn(t, l, l);
      return i ? On(e, t[i[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (l) => (l.days ?? []).filter((i) => i.month).map((i) => ({ day: i.day, top: l.top - l.lead }))
    ),
    /** The row an item is in. */
    rowOf: (l) => t[Di(t, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Bn(t, l, l);
      if (!i) return -1;
      const c = t[i[0]];
      return (c.top < l ? t[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => fp({ rows: t, items: e, width: a, look: s }, l, i, c, u)
  };
}
function Di(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function fp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Di(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = la(e[d], t, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: g };
  const b = (w) => Math.max(w.x - g, g - w.x - w.w, 0);
  return { at: la(e[h], t, r, a).reduce(
    (w, k) => b(k) < b(w) ? k : w
  ).index, goal: g };
  function m(w) {
    return Bn(e, w, w)[0];
  }
}
var vp = /* @__PURE__ */ R('<div aria-hidden="true">&nbsp;</div>');
function hp(e, t) {
  pt(t, !0);
  let r = ae(t, "quiet", 3, !1);
  const a = 700;
  let s = /* @__PURE__ */ X(null);
  pn(() => {
    const i = n(s).firstChild;
    let c = "", u = !1, d = 0;
    function h() {
      const g = window.scrollY;
      clearTimeout(d);
      const b = g > 0 ? t.dayAt(g) : void 0;
      if (b === void 0) return;
      const x = b ? b.slice(0, 7) : "none";
      x !== c && (c = x, i.data = so(b)), u || n(s).classList.toggle("shown", u = !0);
    }
    function v() {
      clearTimeout(d), d = setTimeout(() => n(s).classList.toggle("shown", u = !1), a);
    }
    return window.addEventListener("scroll", h, { passive: !0 }), window.addEventListener("scrollend", v), () => {
      clearTimeout(d), window.removeEventListener("scroll", h), window.removeEventListener("scrollend", v);
    };
  });
  var o = vp();
  let l;
  cn(o, (i) => _(s, i), () => n(s)), Ht(o, (i) => Kt?.(i)), I(() => l = De(o, 1, "glass date svelte-1y04kqt", null, l, { quiet: r() })), y(e, o), gt();
}
const Zr = 256, fl = Zr * Zr / 2, Gr = 256, pp = 128, gp = 64, vl = 2, mp = 2, _p = 5e3, bp = 8, wp = 16, yp = 4, xp = 5, hl = 1, xs = 11, kp = `#version 300 es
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
}`, Sp = `#version 300 es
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
function Ep(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Tp(e, t, r, a, s) {
  const o = s ? r - t * (1 + hl) : t * hl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Mp(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, kp], [e.FRAGMENT_SHADER, Sp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Ap(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Mp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, b = !1, x = !1;
  a.useProgram(o);
  const m = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ee of [0, 1, 2])
    a.enableVertexAttribArray(ee), a.vertexAttribDivisor(ee, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let k = 0, A = !1, T = 0, M = 0;
  function L() {
    for (; !x && !b && !A && k < vl && k + w.length < vl + mp; ) {
      const ee = [];
      for (let W; ee.length < gp && (W = t.next()) !== null; )
        d.add(W), ee.push(W);
      if (!ee.length) break;
      z(ee);
    }
    x || k || w.length || (h.size && !b && !M && T < bp && (M = setTimeout(H, _p * 2 ** Math.min(T++, 4))), t.idle());
  }
  function H() {
    clearTimeout(M), M = 0, A = !1, h.size && (me = !0);
    for (const ee of h) d.delete(ee);
    h.clear(), L();
  }
  async function z(ee) {
    k++;
    try {
      const W = await fetch("/g?s=" + ee.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const oe = new Uint8Array(await W.arrayBuffer()), le = ee.filter((ve, Se) => oe[Se] === 1);
      le.length && (w.push({ hashes: le, data: oe.subarray(ee.length) }), T = 0), ee.forEach((ve, Se) => oe[Se] === 1 || h.add(ve));
    } catch {
      for (const W of ee) h.add(W);
      A = !0;
    }
    k--, !x && (w.length && K(), L());
  }
  const D = [];
  let P = 0;
  function K() {
    !P && !x && (P = requestAnimationFrame(C));
  }
  function C() {
    if (P = 0, x) return;
    for (; D.length && a.getSyncParameter(D[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(D.shift());
    const ee = performance.now() + 2;
    let W = !1;
    for (; w.length && !b && D.length < yp && performance.now() < ee; ) {
      const oe = w[0], le = g % Gr;
      if (le === 0 && !Y()) break;
      const ve = Math.min(wp, oe.hashes.length, Gr - le);
      a.bindTexture(i, v[Math.floor(g / Gr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        le,
        Zr,
        Zr,
        ve,
        l,
        oe.data.subarray(0, ve * fl)
      );
      for (const Se of oe.hashes.splice(0, ve)) u.set(Se, g++);
      oe.data = oe.data.subarray(ve * fl), oe.hashes.length || w.shift(), D.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), W = !0;
    }
    b && (w.length = 0), W && t.arrived(), w.length && K(), L();
  }
  function Y() {
    if (v.length >= pp)
      return b = !0, !1;
    const ee = a.createTexture();
    return a.bindTexture(i, ee), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ee), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(ee), !0);
  }
  let ne = 0, se = 0, fe = 0, de = 0, $ = !0, me = !0;
  function Re({ rows: ee, items: W, width: oe, look: le, top: ve, upward: Se, vh: Me, whole: Ue, between: ye }) {
    if (x || oe <= 0) return;
    const ke = window.devicePixelRatio || 1, G = Math.min(Me * xp, Math.ceil(Ue), Math.floor(c / ke));
    if (r.hidden = G <= 0, r.hidden) return;
    (G !== se || oe !== fe || ke !== de) && (se = G, fe = oe, de = ke, r.width = Math.round(oe * ke), r.height = Math.round(G * ke), r.style.width = oe + "px", r.style.height = G + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(m, r.width, r.height), $ = !0);
    const Te = Tp(ve, Me, se, Ue, Se), Oe = ve - ne < Me * (Se ? 2 : 0.25) && ne > 0 || ne + se - ve - Me < Me * (Se ? 0.25 : 2) && ne + se < Ue;
    if (!$ && (!Oe || Te === ne)) return;
    $ = !1, ne = Te, r.style.transform = "translateY(" + ne + "px)";
    const Xe = /* @__PURE__ */ new Map();
    let je = 0;
    me = !1;
    const Ae = ye(ne, ne + se);
    for (let We = Ae ? Ae[0] : 0; Ae && We <= Ae[1]; We++) {
      const Ge = ee[We];
      for (const tt of la(Ge, W, oe, le)) {
        const _t = W[tt.index], wt = u.get(_t.s), lt = Ge.height - tt.dy;
        let st = -1, it = [0, 0, 0], Rt = 0;
        if (wt === void 0) {
          if (h.has(_t.s) || (me = !0), it = t.colour(_t), !it) continue;
        } else
          st = wt % Gr, Rt = Math.floor(wt / Gr);
        const [xt, Ft] = Ep(_t, tt.w, lt), O = (le !== "plain" && _t.m?.length > 1 ? 5 : 3) * ke;
        let F = Xe.get(Rt);
        F || Xe.set(Rt, F = []), F.push(
          tt.x * ke,
          (Ge.top + tt.dy - ne) * ke,
          tt.w * ke,
          lt * ke,
          xt,
          Ft,
          st,
          O,
          it[0],
          it[1],
          it[2]
        ), je++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !je) return;
    const qe = new Float32Array(je * xs);
    let $e = 0;
    for (const We of Xe.values())
      qe.set(We, $e), $e += We.length;
    a.bufferData(a.ARRAY_BUFFER, qe, a.STREAM_DRAW);
    let Qe = 0;
    for (const [We, Ge] of Xe) {
      const tt = xs * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, tt, Qe), a.vertexAttribPointer(1, 4, a.FLOAT, !1, tt, Qe + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, tt, Qe + 32), a.bindTexture(i, v[We] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ge.length / xs), Qe += Ge.length * 4;
    }
  }
  function ce() {
    x = !0, clearTimeout(M), cancelAnimationFrame(P), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (ce(), t.lost());
  }), e.prepend(r), {
    paint: Re,
    /** Whether a photograph's picture is here to draw. */
    has: (ee) => u.has(ee),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ee) => d.has(ee),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      T = 0, A ? H() : L();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      $ = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return me && ($ = !0), me;
    },
    destroy() {
      ce(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const pl = 2500, Rp = 6e4, gl = 2, Pp = 200, ml = 0.5, Cp = 2, Lp = 2, Np = 3e3, Op = 4, _l = 1, ks = 2, bl = 4, Ip = 3e7, wl = 1.2, Ss = 110, Dp = 40, jp = 2200, tr = /* @__PURE__ */ new WeakMap();
function zp(e) {
  return tr.get(e).photo.getBoundingClientRect();
}
function Fp(e) {
  const { cards: t } = tr.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function qp(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, b = 0, x = null, m = null, w = null, k = null, A = !1, T = !1, M = 0, L = 0, H = 0, z = r.onState || (() => {
  }), D = !0, P = 0, K = !1, C = !1;
  function Y(E) {
    if (M <= 0) return;
    const q = s.length;
    if (h = Oi(s, a, h, M, E, v, g), s.length > q) {
      const U = s[s.length - 1];
      b = U.top + U.height + an;
      for (const re of s.slice(q)) o.push(...ph(re, a, M, v));
    }
    se();
  }
  function ne() {
    if (m === null || A || M <= 0 || h >= m) return 0;
    const E = s.length ? h / s.length : Math.max(1, M / Gn), q = s.length ? b / s.length : Gn + an, U = Math.round((m - h) / E * q);
    return Math.max(0, Math.min(U, Ip - b));
  }
  function se() {
    e.style.height = b + ne() + "px", t.style.top = Math.max(0, b - 1) + "px";
  }
  function fe() {
    return window.scrollY - e.offsetTop;
  }
  function de(E) {
    for (const xe of [c, i])
      for (let he = xe.length - 1; he >= 0; he--)
        if (xe[he].classList.contains("stacked") === E) return xe.splice(he, 1)[0];
    const q = document.createElement("div");
    q.className = E ? "tile stacked" : "tile", q.tabIndex = -1;
    const U = document.createElement("div");
    U.className = "tile-photo";
    const re = document.createElement("img");
    return re.decoding = "async", re.draggable = !1, re.addEventListener("load", () => q.classList.add("loaded")), re.addEventListener("error", () => q.classList.add("missing")), U.appendChild(re), q.appendChild(U), tr.set(q, { img: re, photo: U, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function $(E, q, U = !1) {
    const re = tr.get(q);
    for (const xe of [re.img, ...re.cards.map((he) => he.firstChild)])
      xe.complete || xe.removeAttribute("src");
    if (re.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), re.photo.style.backgroundImage = "", l.delete(E), re.kept = U && !q.contains(document.activeElement), re.kept) {
      c.push(q);
      return;
    }
    q.remove(), i.push(q);
  }
  function me(E, q) {
    const U = tr.get(E);
    for (; U.cards.length < q; ) {
      const re = document.createElement("div");
      re.className = "print", re.hidden = !0;
      const xe = document.createElement("img");
      xe.decoding = "async", xe.draggable = !1, xe.fetchPriority = "low", xe.addEventListener("load", () => re.classList.add("in")), re.appendChild(xe), E.insertBefore(re, E.firstChild), re.style.setProperty("--deep", String(U.cards.length + 1)), U.cards.push(re);
    }
    U.tally || (U.tally = document.createElement("span"), U.tally.className = "tally-chip", U.tally.textContent = "0", U.photo.appendChild(U.tally));
  }
  const Re = (E) => v === "plain" ? [] : gh(E, uo[v].steps.length);
  function ce(E, q, U, re, xe) {
    const he = tr.get(E);
    U.length && me(E, U.length), he.frames = U, he.w = re, he.h = xe;
    for (const Ie of he.cards)
      Ie.hidden || (Ie.hidden = !0, Ie.className = "print");
    he.tally && (he.tally.firstChild.data = String(q.n));
  }
  function ee(E, q) {
    const U = mh(v, E.frames.length, E.w, E.h);
    E.frames.forEach((re, xe) => {
      const he = E.cards[xe];
      he.dataset.id = String(re.id), he.className = q ? "print" : "print prompt", he.style.setProperty("--rest", W(U[xe].rest)), he.style.setProperty("--open", W(U[xe].open)), he.hidden = !1, he.firstChild.src = "/t/" + re.s + ".webp";
    });
  }
  const W = ({ y: E, s: q }) => `translateY(${E.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let oe = 0;
  function le(E = fe()) {
    if (clearTimeout(oe), oe = 0, v === "plain" || !D) return;
    const q = window.innerHeight, U = E - q / 2, re = Bn(s, U, U + q * 2);
    if (re)
      for (let xe = s[re[0]].from; xe < s[re[1]].to; xe++) {
        const he = tr.get(l.get(xe));
        !he || he.asked || (he.asked = !0, he.frames.length && ee(he, Me === 0 && !he.kept && We.has(xe)));
      }
  }
  let ve = 0, Se = 0, Me = 0;
  function Ue(E) {
    Me < wl ? le(E) : (clearTimeout(oe), oe = setTimeout(() => {
      Me = 0, le();
    }, Ss));
  }
  function ye(E, q, U, re, xe, he) {
    let Ie = l.get(E);
    const dt = a[E];
    if (!Ie) {
      const Ot = Re(dt);
      Ie = de(Ot.length > 0), Ie.dataset.index = String(E);
      const Jt = tr.get(Ie).img;
      ce(Ie, dt, Ot, re, xe), Jt.fetchPriority = he ? "high" : "low", Ie.classList.remove("loaded", "missing"), Jt.src = "/t/" + dt.s + ".webp";
      const xn = d?.has(dt.s) ?? !1;
      Ie.classList.toggle("backed", xn), xn || u.push(E), r.fill && r.fill(Ie, dt), Ie.isConnected || e.appendChild(Ie), l.set(E, Ie);
    }
    Ie.style.width = re + "px", Ie.style.height = xe + "px", Ie.style.transform = "translate(" + q + "px," + U + "px)";
  }
  function ke(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function G(E, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (tr.get(E).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function Te() {
    H = 0;
    const E = performance.now() + Op, q = [];
    for (const re of u) {
      const xe = l.get(re);
      xe && !xe.classList.contains("loaded") && q.push(re);
    }
    q.sort((re, xe) => Number(We.has(xe)) - Number(We.has(re)));
    let U = 0;
    for (; U < q.length && performance.now() < E; ) {
      const re = q[U++];
      G(l.get(re), a[re]);
    }
    u.length = 0;
    for (const re of q.slice(U)) u.push(re);
    u.length && (H = requestAnimationFrame(Te));
  }
  const Oe = /* @__PURE__ */ new Map(), Xe = [];
  let je = "";
  function Ae(E, q) {
    const U = o.length ? Bn(o, E - q, E + q * 2) : null, re = U ? U.join() : "";
    if (re !== je) {
      je = re;
      for (const [xe, he] of Oe)
        U && xe >= U[0] && xe <= U[1] || (Oe.delete(xe), he.remove(), Xe.push(he));
      for (let xe = U?.[0] ?? 0; U && xe <= U[1]; xe++) {
        if (Oe.has(xe)) continue;
        const he = o[xe], Ie = Xe.pop() ?? r.makeHead();
        Ie.dataset.head = String(xe), Ie.style.width = he.w + "px", Ie.style.height = he.height + "px", Ie.style.transform = "translate(" + he.x + "px," + he.top + "px)", r.fillHead(Ie, he, $e(he.at)), e.appendChild(Ie), Oe.set(xe, Ie);
      }
    }
  }
  function qe() {
    for (const E of Oe.values())
      E.remove(), Xe.push(E);
    Oe.clear(), o.length = 0, je = "";
  }
  function $e(E) {
    const q = On(a, E, g);
    let U = E + 1;
    for (; U < a.length && On(a, U, g) === q; ) U++;
    return a.slice(E, U);
  }
  let Qe = 0;
  const We = /* @__PURE__ */ new Set();
  let Ge = 0, tt = 0;
  function _t(E, q, U) {
    cancelAnimationFrame(Ge), Ge = 0;
    const re = U || !d ? 1 / 0 : performance.now() + Lp, xe = s[E[0]].from, he = s[E[1]].to, Ie = [];
    for (const ot of l.keys()) (ot < xe || ot >= he) && Ie.push(ot);
    const dt = [];
    for (let ot = E[0]; ot <= E[1]; ot++) dt.push(ot);
    const Ot = window.innerHeight, Jt = (ot) => ot.top < q + Ot && ot.top + ot.height > q, xn = (ot) => Jt(ot) ? 0 : ot.top < q === K ? 1 : 2;
    dt.sort((ot, Wt) => xn(s[ot]) - xn(s[Wt]) || (K ? Wt - ot : ot - Wt)), We.clear();
    for (const ot of dt) {
      if (!Jt(s[ot])) break;
      for (let Wt = s[ot].from; Wt < s[ot].to; Wt++) We.add(Wt);
    }
    let lr = !1, kn = 0;
    const Sn = !st(q, Ot);
    for (const ot of dt) {
      const Wt = s[ot];
      if (!(l.has(Wt.from) && l.has(Wt.to - 1))) {
        if (!(Sn && Jt(Wt)) && re < 1 / 0 && (lr = kn++ >= Cp || performance.now() > re))
          break;
        for (let ua = Wt.from; ua < Wt.to && Ie.length; ua++) {
          const Kr = Ie.pop();
          $(Kr, l.get(Kr), !0);
        }
        wt(Wt, Jt(Wt));
      }
    }
    for (const ot of c) ot.remove();
    for (i.push(...c.splice(0)); Ie.length && !(lr ||= performance.now() > re); ) {
      const ot = Ie.pop();
      $(ot, l.get(ot));
    }
    lr && (Ge = requestAnimationFrame(() => lt())), u.length && !H && (H = requestAnimationFrame(Te));
  }
  function wt(E, q) {
    for (const U of la(E, a, M, v))
      ye(U.index, U.x, E.top + U.dy, U.w, E.height - U.dy, q);
  }
  function lt(E = !1) {
    if (!D) return;
    const q = window.innerHeight, U = window.scrollY, re = U - e.offsetTop, xe = performance.now();
    if (U !== ve) {
      K = U > 0 && U < ve;
      const Jt = Math.max(1, xe - Se);
      Me += (Math.abs(U - ve) / Jt - Me) * (1 - Math.exp(-Jt / Dp)), ve = P = U, Se = xe;
    } else xe - Se >= Ss && (Me = 0);
    d?.paint({
      rows: s,
      items: a,
      width: M,
      look: v,
      top: re,
      upward: K,
      vh: q,
      whole: b,
      between: (Jt, xn) => Bn(s, Jt, xn)
    }), Ae(re, q);
    const he = st(re, q), Ie = he ? ml : K ? ks : _l, dt = he ? ml : K ? _l : ks, Ot = Bn(s, re - q * Ie, re + q * (1 + dt));
    if (Ot) {
      if (U !== Qe && (Qe = U, ge = K ? Math.max(0, s[Ot[0]].from - Pp) : s[Ot[0]].from), clearTimeout(tt), !E && Me >= wl && he) {
        clearTimeout(oe), tt = setTimeout(lt, Ss);
        return;
      }
      _t(Ot, re, E), Ue(re);
    }
  }
  function st(E, q) {
    const U = d && Bn(s, E, E + q);
    if (!U) return !1;
    const re = s[U[0]].from, xe = s[U[1]].to;
    let he = 0;
    for (let Ie = re; Ie < xe; Ie++) d.has(a[Ie].s) || he++;
    return he <= (xe - re) * 0.1;
  }
  function it(E = fe()) {
    return M <= 0 || !D ? !1 : b - (E + window.innerHeight) < pl;
  }
  function Rt() {
    return r.readAhead && D && M > 0 && !A && a.length < Rp;
  }
  function xt() {
    Rt() ? F(!0) : d ? d.load() : Ft();
  }
  function Ft() {
    for (let E = 0; E < gl; E++) pe();
  }
  let O = Promise.resolve();
  function F(E = !1) {
    return T || A || (T = !0, O = He(E)), O;
  }
  function _e(E) {
    typeof E.stacks == "number" ? (m = E.stacks, w = typeof E.total == "number" ? E.total : null, k = E.stacked ?? null) : typeof E.total == "number" && (m = E.total);
  }
  async function He(E) {
    const q = L;
    let U = !1;
    z({ loading: !E, count: a.length, exhausted: A, total: m, tiles: w, stacked: k });
    try {
      do {
        const re = await r.fetchPage(x);
        if (q !== L) return;
        for (const xe of re.photos) a.push(xe);
        x = re.next, A = x === null, _e(re), Y(A), d?.spoil(), lt(), d?.load(), z({ loading: !E, count: a.length, exhausted: A, total: m, tiles: w, stacked: k });
      } while (!A && it());
    } catch (re) {
      U = !0, q === L && z({ error: String(re) });
    } finally {
      q === L && (T = !1, z({ loading: !1, count: a.length, exhausted: A, total: m, tiles: w, stacked: k }), U || xt());
    }
  }
  const B = /* @__PURE__ */ new Set();
  let ie = 0, ge = 0;
  function be(E) {
    for (let q = 0; q < a.length; q++) {
      ge >= a.length && (ge = 0);
      const { s: U } = a[ge++];
      if (!E(U)) return U;
    }
    return null;
  }
  const Q = () => be((E) => B.has(E) || d?.has(E));
  async function pe() {
    if (!r.readAhead || ie >= gl) return;
    ie++;
    let E = 0;
    for (let q; D && !T && E < 3 && (q = Q()) !== null; ) {
      B.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, B.delete(q), await new Promise((U) => setTimeout(U, 1e3));
      }
    }
    ie--;
  }
  let Be = 0;
  function Fe() {
    D && (P = window.scrollY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0;
      const E = fe();
      lt(), Ne && mt(), it(E) && F();
    })));
  }
  function Ee(E) {
    const q = Bn(s, fe(), fe() + window.innerHeight), U = [];
    if (q)
      for (const he of s.slice(q[0], q[1] + 1))
        for (let Ie = he.from; Ie < he.to; Ie++)
          U.push({ id: a[Ie].id, at: Ie, offset: he.top - fe() });
    for (const [he, Ie] of Array.from(l)) $(he, Ie);
    s.length = 0, qe(), u.length = 0, h = 0, b = 0, d?.spoil();
    let re = U[0];
    if (E) {
      E();
      const he = new Map(a.flatMap((dt, Ot) => (dt.m ?? [dt]).map((Jt) => [Jt.id, Ot]))), Ie = U.filter((dt) => he.has(dt.id)).map((dt) => ({ ...dt, at: he.get(dt.id), by: Math.abs(he.get(dt.id) - dt.at) }));
      re = Ie.reduce((dt, Ot) => Ot.by < dt.by ? Ot : dt, Ie[0]);
    }
    Y(A);
    const xe = re && s.find((he) => he.to > re.at);
    xe && window.scrollY > 0 && window.scrollTo(0, xe.top + e.offsetTop - re.offset), lt(!0), r.laid?.(), it() && F();
  }
  async function Ce() {
    const E = ++L;
    T = !0, z({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const he = Bn(s, fe(), fe() + window.innerHeight * (1 + ks));
      return he ? s[he[1]].to : 0;
    }, U = [];
    let re = null, xe = !1;
    try {
      do {
        const he = await r.fetchPage(re);
        if (E !== L) return;
        U.push(...he.photos), re = he.next, _e(he);
      } while (re !== null && U.length < q());
      T = !1, x = re, A = re === null, Ee(() => {
        a.length = 0;
        for (const he of U) a.push(he);
      });
    } catch (he) {
      xe = !0, E === L && z({ error: String(he) });
    } finally {
      E === L && (xe && (T = !1), z({ loading: !1, count: a.length, exhausted: A, total: m, tiles: w, stacked: k }), xe || xt());
    }
  }
  function Ke() {
    if (!D) return;
    const E = e.clientWidth;
    E === M || E <= 0 || (M = E, Ee());
  }
  let et = !1, Ne = null, Je = 0, Pe = null, Ye = !1;
  function ht(E, q) {
    const U = e.getBoundingClientRect();
    return { x: E - U.left, y: q - U.top };
  }
  function Pt(E) {
    Pe || (Pe = document.createElement("div"), Pe.className = "marquee", e.appendChild(Pe)), Pe.hidden = !1, Pe.style.width = E.right - E.left + "px", Pe.style.height = E.bottom - E.top + "px", Pe.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function mt() {
    if (!Ne) return;
    const { x: E, y: q } = ht(Ne.cx, Ne.cy);
    if (!Ne.live) {
      if (Math.abs(E - Ne.ax) < bl && Math.abs(q - Ne.ay) < bl) return;
      Ne.live = !0, r.sweepStart(Ne.index === null ? null : a[Ne.index], Ne.index);
    }
    const U = {
      left: Math.min(Ne.ax, E),
      right: Math.max(Ne.ax, E),
      top: Math.min(Ne.ay, q),
      bottom: Math.max(Ne.ay, q)
    };
    Pt(U), r.sweepMove(bs(s, a, M, U, v).map((re) => a[re]));
  }
  function qt(E) {
    if (Ye = !1, !et || E.button !== 0 || E.shiftKey) return;
    const { x: q, y: U } = ht(E.clientX, E.clientY), xe = bs(s, a, M, { left: q, top: U, right: q, bottom: U }, v);
    Ne = {
      ax: q,
      ay: U,
      cx: E.clientX,
      cy: E.clientY,
      index: xe.length ? xe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Yt), window.addEventListener("pointerup", Bt), window.addEventListener("pointercancel", Bt);
  }
  function Yt(E) {
    Ne && (Ne.cx = E.clientX, Ne.cy = E.clientY, !Je && (Je = requestAnimationFrame(() => {
      Je = 0, mt();
    })));
  }
  function Bt(E) {
    if (!Ne) return;
    window.removeEventListener("pointermove", Yt), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), cancelAnimationFrame(Je), Je = 0, Ne.cx = E.clientX, Ne.cy = E.clientY, mt();
    const q = Ne.live;
    Ne = null, Pe && (Pe.hidden = !0), q && (Ye = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", qt);
  function Ct(E) {
    const q = E.target.closest(".tile");
    if (q || !d) return q;
    const { x: U, y: re } = ht(E.clientX, E.clientY), [xe] = bs(s, a, M, { left: U, top: re, right: U, bottom: re }, v);
    return xe === void 0 ? null : (lt(!0), l.get(xe) ?? null);
  }
  function Ut(E) {
    if (Ye) {
      Ye = !1;
      return;
    }
    const q = E.target.closest(".day");
    if (q) {
      r.head(o[Number(q.dataset.head)], E);
      return;
    }
    const U = Ct(E);
    if (!U || !e.contains(U)) return;
    const re = Number(U.dataset.index), xe = a[re];
    xe && r.activate && r.activate(xe, E, U, re);
  }
  e.addEventListener("click", Ut);
  function yt(E) {
    const q = tr.get(E.target.closest(".tile"));
    for (const U of q?.cards ?? []) U.classList.remove("prompt");
  }
  e.addEventListener("pointerover", yt);
  function kt(E) {
    const q = r.menu && Ct(E);
    if (!q) return;
    const U = Number(q.dataset.index);
    a[U] && r.menu(a[U], E, q, U);
  }
  e.addEventListener("contextmenu", kt), window.addEventListener("scroll", Fe, { passive: !0 });
  let te = 0;
  const Le = new ResizeObserver(() => {
    clearTimeout(te), te = setTimeout(Ke, 100);
  });
  Le.observe(e);
  const ze = new IntersectionObserver(
    (E) => {
      D && E.some((q) => q.isIntersecting) && F();
    },
    { rootMargin: "0px 0px " + pl + "px 0px" }
  );
  ze.observe(t);
  let ft = 3, zt = 0;
  function nn() {
    !r.readAhead || ft-- <= 0 || (d = Ap(e, {
      next: () => D ? be(d.asked) : null,
      colour: ke,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: Ft,
      lost: () => {
        d = null, Ee(), xt(), zt = setTimeout(() => {
          nn(), xt();
        }, Np);
      }
    }));
  }
  return M = e.clientWidth, F(), nn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null) {
      L++, g = E, T = !1;
      for (const [q, U] of Array.from(l)) $(q, U);
      a.length = 0, s.length = 0, qe(), u.length = 0, h = 0, b = 0, x = null, m = null, w = null, k = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), F();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const q = typeof E == "number" ? E : null;
      q !== m && (m = q, se(), z({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, q] of Oe) r.fillHead(q, o[E], $e(o[E].at));
      if (r.fill)
        for (const [E, q] of l) r.fill(q, a[E]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(E, q = g) {
      E === v && q === g || (v = E, g = q, M = e.clientWidth, Ee());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== D && (D = E, clearTimeout(oe), E && (window.scrollTo(0, P), Ke(), lt(!0), C ? this.refresh() : it() ? F() : xt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return C = !D, C ? Promise.resolve() : (O = Ce(), O);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const q = (re) => re.id === E || re.m?.some((xe) => xe.id === E);
      let U = 0;
      for (; ; ) {
        for (; U < a.length; U++) if (q(a[U])) return U;
        if (A) return -1;
        const re = a.length;
        if (await F(), a.length === re) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const q = l.get(E);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), jp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= h && !A; ) {
        const xe = h;
        if (await F(), h === xe) break;
      }
      const q = s.find((xe) => xe.to > E);
      if (!q) return null;
      const U = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + q.top - U)), lt(!0);
      const re = l.get(E);
      return re ? { item: a[E], tile: re } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      et = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const q = L, U = On(a, E, g);
      let re = E;
      for (; re > 0 && On(a, re - 1, g) === U; ) re--;
      for (; ; ) {
        const xe = $e(re), he = a.length;
        if (A || re + xe.length < he - ho) return { from: re, day: U, items: xe };
        if (await F(), q !== L || a.length === he) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, q) {
      return a.slice(Math.min(E, q), Math.max(E, q) + 1);
    },
    destroy() {
      L++, D = !1, e.removeEventListener("click", Ut), e.removeEventListener("pointerover", yt), e.removeEventListener("contextmenu", kt), clearTimeout(oe), e.removeEventListener("pointerdown", qt), window.removeEventListener("pointermove", Yt), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), window.removeEventListener("scroll", Fe), Le.disconnect(), ze.disconnect(), clearTimeout(te), clearTimeout(tt), clearTimeout(zt), cancelAnimationFrame(Ge), cancelAnimationFrame(H), d?.destroy(), cancelAnimationFrame(Je), Pe?.remove();
    }
  };
}
const Ha = 18, Bp = 8, ji = (e, t, r) => Math.min(1, e / t) * r;
function Hp(e, t, r) {
  if (r <= 0) return [];
  const a = [];
  let s = -1 / 0, o = -1 / 0, l = "";
  for (const { day: i, top: c } of e) {
    if (!i) continue;
    const u = ji(c, t, r), d = i.slice(0, 4);
    if (d !== l && u - s >= Ha) {
      for (; a.length && a.at(-1).year === null && u - a.at(-1).y < Ha / 2; ) a.pop();
      a.push({ day: i, top: c, y: u, year: d }), s = o = u, l = d;
    } else u - o >= Bp && u - s >= Ha / 2 + 2 && (a.push({ day: i, top: c, y: u, year: null }), o = u);
  }
  return a;
}
function yl(e, t, r, a, s) {
  const o = t.find((i) => i.year !== null && Math.abs(i.y - s) <= Ha / 2);
  if (o) return { day: o.day, top: o.top };
  let l = e[0] ?? null;
  for (const i of e) {
    if (ji(i.top, r, a) > s) break;
    l = i;
  }
  return l;
}
var Kp = /* @__PURE__ */ R("<span> </span>"), Yp = /* @__PURE__ */ R('<div class="glass month svelte-x2htv8"> </div>'), Up = /* @__PURE__ */ R('<div aria-hidden="true"><div class="face svelte-x2htv8"><!> <i class="svelte-x2htv8"></i></div> <!></div>');
function Wp(e, t) {
  pt(t, !0);
  let r = ae(t, "hidden", 3, !1), a = ae(t, "using", 15, !1);
  const s = 900, o = 4;
  let l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(
    0
    // the track, in px
  ), c = /* @__PURE__ */ X(
    1
    // how far the page scrolls
  ), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(
    0
    // the pointer, down the track
  ), h = null;
  const v = /* @__PURE__ */ j(() => Hp(t.months, n(c), n(i))), g = /* @__PURE__ */ j(() => a() ? yl(t.months, n(v), n(c), n(i), n(d)) : null);
  Et(() => {
    t.months, r() || b();
  });
  function b() {
    _(i, n(l)?.clientHeight ?? 0, !0), _(c, Math.max(1, document.documentElement.scrollHeight - window.innerHeight), !0);
  }
  pn(() => {
    let P = 0;
    const K = () => {
      clearTimeout(P), !n(u) && window.scrollY > 0 && _(u, !0);
    }, C = () => {
      clearTimeout(P), P = setTimeout(() => _(u, !1), s);
    };
    return window.addEventListener("scroll", K, { passive: !0 }), window.addEventListener("scrollend", C), () => {
      clearTimeout(P), window.removeEventListener("scroll", K), window.removeEventListener("scrollend", C);
    };
  });
  function x(P) {
    _(d, Math.max(0, Math.min(n(i), P.clientY - n(l).getBoundingClientRect().top)), !0);
  }
  function m(P) {
    if (P.button !== 0) return;
    P.preventDefault(), b(), x(P), a(!0), n(l).setPointerCapture(P.pointerId), h = { from: n(d), live: !1 };
    const K = yl(t.months, n(v), n(c), n(i), n(d));
    K && window.scrollTo(0, K.top);
  }
  function w(P) {
    x(P), a(!0), !(!h || !h.live && Math.abs(n(d) - h.from) < o) && (h.live = !0, window.scrollTo(0, n(d) / n(i) * n(c)));
  }
  function k(P) {
    h = null, P.pointerType !== "mouse" && a(!1);
  }
  function A() {
    h || a(!1);
  }
  var T = Up();
  Mt("resize", Qt, b);
  let M;
  var L = f(T), H = f(L);
  ut(H, 17, () => n(v), (P) => P.day, (P, K) => {
    var C = Kp();
    let Y, ne;
    var se = f(C);
    I(() => {
      Y = De(C, 1, "svelte-x2htv8", null, Y, { year: n(K).year }), ne = Tt(C, "", ne, { top: `${n(K).y ?? ""}px` }), N(se, n(K).year ?? "");
    }), y(P, C);
  });
  var z = p(L, 2);
  {
    var D = (P) => {
      var K = Yp();
      let C;
      var Y = f(K);
      Ht(K, (ne) => Kt?.(ne)), I(
        (ne) => {
          C = Tt(K, "", C, { top: `${n(d) ?? ""}px` }), N(Y, ne);
        },
        [() => so(n(g).day)]
      ), y(P, K);
    };
    V(z, (P) => {
      n(g) && P(D);
    });
  }
  cn(T, (P) => _(l, P), () => n(l)), I(() => {
    M = De(T, 1, "scale svelte-x2htv8", null, M, {
      shown: n(u) || a(),
      using: a(),
      empty: n(v).length < 2
    }), ue(T, "hidden", r());
  }), Z("pointerdown", T, m), Z("pointermove", T, w), Z("pointerup", T, k), Mt("pointercancel", T, k), Mt("pointerleave", T, A), y(e, T), gt();
}
At(["pointerdown", "pointermove", "pointerup"]);
var Gp = /* @__PURE__ */ R('<!> <!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function xl(e, t) {
  pt(t, !0);
  let r = ae(t, "key", 3, ""), a = ae(t, "total", 3, null), s = ae(t, "triage", 3, !1), o = ae(t, "look", 3, "plain"), l = ae(t, "active", 3, !0), i = ae(t, "dated", 3, null), c = ae(t, "byDay", 3, !0), u = ae(t, "excludedDirs", 19, () => []), d = ae(t, "selecting", 3, !1), h = ae(t, "selectedKeys", 19, () => []), v = ae(t, "onActivate", 3, () => {
  }), g = ae(t, "onMenu", 3, null), b = ae(t, "onDay", 3, () => {
  }), x = ae(t, "onOverride", 3, async () => null), m = ae(t, "onExcludeFolder", 3, () => {
  }), w = ae(t, "onState", 3, () => {
  }), k = ae(t, "onSweepStart", 3, () => {
  }), A = ae(t, "onSweepMove", 3, () => {
  }), T = ae(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(null), z = null, D = "";
  const P = /* @__PURE__ */ j(() => new Set(h())), K = { null: "exclude", exclude: "include", include: "clear" };
  function C(B) {
    const ie = B.toLowerCase().startsWith(oa.toLowerCase()) ? B.slice(oa.length + 1) : B;
    return ie.length > 64 ? "…" + ie.slice(-64) : ie;
  }
  function Y(B) {
    const ie = document.createElement("div");
    ie.className = "tile-path", B.appendChild(ie);
    const ge = document.createElement("button");
    ge.className = "chip", ge.type = "button", B.appendChild(ge);
    const be = document.createElement("button");
    be.className = "dirchip", be.type = "button", be.textContent = "Exclude folder", B.appendChild(be);
  }
  function ne(B, ie) {
    const ge = B.querySelector(".tile-path");
    ge && (ge.textContent = ie.p ? C(ie.p) : "");
    const be = B.querySelector(".dirchip");
    if (be) {
      const pe = Ai(ie.p ?? ""), Be = pe !== "" && io(u(), pe);
      be.hidden = pe === "", be.disabled = Be, be.dataset.state = Be ? "exclude" : "none", be.title = Be ? `Already excluded: ${pe}` : `Exclude everything in ${pe}, subfolders too`;
    }
    const Q = B.querySelector(".chip");
    Q && (Q.dataset.state = ie.o || "none", Q.textContent = ie.o === "exclude" ? "Excluded" : ie.o === "include" ? "Kept" : "Exclude this file", Q.title = ie.o === "exclude" ? "You excluded this file. Click to keep it" : ie.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ j(() => c() ? i() : null), fe = dp();
  let de = !0, $ = !1;
  function me() {
    return de && n(M).clientWidth > 0 && (fe.update(z.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), $, n(se)), de = !1), fe;
  }
  const Re = (B) => l() ? me().dayAt(B) : void 0;
  let ce = /* @__PURE__ */ X(
    []
    // for the scale; none until the whole view has been read
  ), ee = /* @__PURE__ */ X(
    !1
    // the pointer is on it
  );
  function W() {
    de = !0, n(se) && requestIdleCallback(() => {
      n(M) && n(se) && _(ce, me() && $ ? fe.months() : []);
    });
  }
  let oe = null;
  function le(B) {
    const ie = B.target.closest(".tile");
    if (!ie || B.ctrlKey || B.altKey || B.metaKey) return;
    const ge = Number(ie.dataset.index);
    if (B.key === "Tab" && B.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (B.key === "Enter" || B.key === " " && d()) {
      B.preventDefault(), B.repeat || v()(z.at(ge).item, ie, ge, B.shiftKey);
      return;
    }
    const be = me().step(ge, B.key, window.innerHeight - n(M).offsetTop, oe);
    be && (B.preventDefault(), oe = be.goal, be.at !== ge && ve(be.at));
  }
  async function ve(B) {
    Se(B), z.at(B).tile || await z.walkTo(B), z.focus(B);
  }
  function Se(B) {
    const { top: ie, height: ge, lead: be } = fe.rowOf(B), Q = ie - be, pe = ge + be, Be = d() ? 78 : 14, Fe = Q + pe + n(M).offsetTop + Be - window.innerHeight;
    window.scrollY > Q ? window.scrollTo(0, Q) : window.scrollY < Fe && window.scrollTo(0, Fe);
  }
  function Me() {
    const B = me().firstBelow(window.scrollY);
    B >= 0 && ve(B);
  }
  function Ue(B) {
    const ie = B.target.closest(".tile"), ge = ie && z.at(Number(ie.dataset.index)).item;
    if (!ge) return;
    const be = ge.d ? zr(ge.d) : "No date";
    ie.setAttribute("role", "button"), ie.setAttribute("aria-label", ge.n > 1 ? `${be}, stack of ${ge.n}` : be);
  }
  function ye() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", Me), n(M).addEventListener("keydown", le), n(M).addEventListener("pointerdown", () => oe = null), n(M).addEventListener("focusin", Ue);
  }
  function ke(B) {
    const ie = document.createElement("span");
    ie.className = "tick", B.appendChild(ie);
  }
  function G(B, ie) {
    B.dataset.selected = n(P).has(es(ie)) ? "on" : "off";
  }
  function Te() {
    const B = document.createElement("div");
    B.className = "day";
    const ie = document.createElement("div");
    ie.className = "day-month", ie.setAttribute("role", "heading"), ie.setAttribute("aria-level", "2");
    const ge = document.createElement("div");
    ge.className = "day-line";
    const be = document.createElement("div");
    be.setAttribute("role", "heading"), be.setAttribute("aria-level", "3");
    const Q = document.createElement("button");
    Q.type = "button", Q.className = "day-name", Q.tabIndex = -1;
    const pe = document.createElement("span");
    pe.className = "day-week";
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, be.append(Q), ge.append(be, Be, pe), B.append(ie, ge), B;
  }
  function Oe(B, { day: ie, month: ge, short: be, brief: Q }, pe) {
    const [Be, Fe] = B.children, [Ee, Ce, Ke] = Fe.children, et = Ee.firstChild;
    Be.hidden = !ge, Be.textContent = ge && ie ? so(ie, Q) : "";
    const Ne = Yo(ie);
    et.textContent = Yo(ie, be).name, et.title = d() || !ie ? "" : `See only ${Ne.name}`, Ke.textContent = Ne.weekday;
    const Je = d() ? pe.filter((Ye) => n(P).has(es(Ye))).length : 0, Pe = Je ? Je === pe.length ? "all" : "some" : "none";
    Ce.dataset.state = Pe, Ce.title = Pe === "all" ? "Deselect the whole day" : "Select the whole day", Ce.setAttribute("aria-label", `Select the whole day, ${Ne.name}`), Ce.setAttribute("aria-pressed", Pe === "some" ? "mixed" : String(Pe === "all"));
  }
  pn(() => (z = qp(n(M), n(L), {
    fetchPage: (B) => t.fetchPage(B),
    thumbHash: xi,
    average: Vd,
    readAhead: !s(),
    extend: s() ? Y : ke,
    fill: s() ? ne : G,
    look: on(() => o()),
    order: on(() => n(se)),
    makeHead: Te,
    fillHead: Oe,
    head: ({ day: B, at: ie }, ge) => {
      const be = ge.target.closest(".day-all") !== null;
      (be || ge.target.closest(".day-name")) && b()(B, ie, be);
    },
    laid: W,
    menu: g() ? (B, ie, ge, be) => {
      ie.preventDefault(), g()(B, ge, be, ie.clientX, ie.clientY);
    } : null,
    onState: (B) => {
      $ = B.exhausted ?? $, W(), w()(B);
    },
    sweepStart: (B, ie) => k()(B, ie),
    sweepMove: (B) => A()(B),
    sweepEnd: () => T()(),
    activate: async (B, ie, ge, be) => {
      if (ie.target.closest(".dirchip")) {
        m()(B);
        return;
      }
      if (!ie.target.closest(".chip")) {
        v()(B, ge, be, ie.shiftKey);
        return;
      }
      const Q = K[B.o ?? "null"];
      B.o = await x()(B, Q), ne(ge, B);
    }
  }), D = r(), z.setSweeping(d()), z.setActive(l()), s() || ye(), () => z?.destroy())), Et(() => {
    z?.setSweeping(d());
  }), Et(() => {
    const B = r(), ie = a(), ge = l(), be = o(), Q = n(se);
    z && (z.setActive(ge), ge && (de = !0, B !== D ? (D = B, _(ce, []), z.setLook(be), z.reset(Q)) : z.setLook(be, Q), ie !== null && z.setTotal(ie)));
  });
  function Xe(B) {
    return z?.walkTo(B);
  }
  function je() {
    return z?.refresh();
  }
  function Ae(B) {
    return z?.at(B);
  }
  function qe(B) {
    z?.focus(B);
  }
  async function $e(B) {
    return await z?.indexOf(B) ?? -1;
  }
  function Qe(B) {
    z?.flash(B);
  }
  function We(B, ie) {
    return z?.itemsBetween(B, ie) ?? [];
  }
  async function Ge(B) {
    return await z?.dayAround(B) ?? { from: B, day: null, items: [] };
  }
  let tt = "";
  Et(() => {
    const B = u().join(`
`);
    !z || B === tt || (tt = B, z.refill());
  });
  let _t = null, wt = !1;
  Et(() => {
    const B = h(), ie = d();
    !z || B === _t && ie === wt || (_t = B, wt = ie, z.refill());
  });
  var lt = {
    walkTo: Xe,
    refresh: je,
    tileAt: Ae,
    focusTile: qe,
    indexOf: $e,
    flash: Qe,
    itemsBetween: We,
    dayAround: Ge
  }, st = Gp();
  Mt("resize", Qt, () => de = !0);
  var it = Ve(st);
  {
    var Rt = (B) => {
      hp(B, {
        dayAt: Re,
        get quiet() {
          return n(ee);
        }
      });
    };
    V(it, (B) => {
      i() && B(Rt);
    });
  }
  var xt = p(it, 2);
  {
    var Ft = (B) => {
      {
        let ie = /* @__PURE__ */ j(() => !l());
        Wp(B, {
          get months() {
            return n(ce);
          },
          get hidden() {
            return n(ie);
          },
          get using() {
            return n(ee);
          },
          set using(ge) {
            _(ee, ge, !0);
          }
        });
      }
    };
    V(xt, (B) => {
      n(se) && B(Ft);
    });
  }
  var O = p(xt, 2);
  cn(O, (B) => _(H, B), () => n(H));
  var F = p(O, 2);
  let _e;
  var He = f(F);
  return cn(He, (B) => _(L, B), () => n(L)), cn(F, (B) => _(M, B), () => n(M)), I(() => {
    ue(O, "hidden", !l()), _e = De(F, 1, "canvas", null, _e, { selecting: d(), framed: o() === "framed" }), ue(F, "hidden", !l());
  }), y(e, st), gt(lt);
}
var Xp = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Vp = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), Jp = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Zp = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Qp = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), $p = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), eg = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), tg = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ng = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function rg(e, t) {
  pt(t, !0);
  let r = ae(t, "rows", 19, () => []), a = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ j(() => t.screen.rule !== !1);
  function c(b) {
    const x = t.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return x ? $a(x) : t.screen.label ? t.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ j(() => new Map(r().map((b) => [
    b.key,
    t.screen.rule === !1 ? null : Ri(a(), t.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Wn(), v = Ve(h);
  {
    var g = (b) => {
      var x = ng(), m = f(x), w = f(m), k = f(w);
      {
        var A = (D) => {
          var P = Xp();
          y(D, P);
        };
        V(k, (D) => {
          n(i) && D(A);
        });
      }
      var T = p(k), M = f(T), L = p(T, 3);
      {
        var H = (D) => {
          var P = Vp(), K = f(P);
          I(() => N(K, t.screen.heading[1])), y(D, P);
        };
        V(L, (D) => {
          t.screen.heading[1] && D(H);
        });
      }
      var z = p(m);
      ut(z, 21, r, nr, (D, P, K) => {
        const C = /* @__PURE__ */ j(() => n(u).get(n(P).key));
        var Y = tg();
        let ne;
        var se = f(Y);
        {
          var fe = (ye) => {
            const ke = /* @__PURE__ */ j(() => l().has(n(P).key));
            var G = Zp(), Te = f(G);
            let Oe;
            var Xe = f(Te);
            {
              var je = (Ae) => {
                var qe = Jp();
                y(Ae, qe);
              };
              V(Xe, (Ae) => {
                n(ke) && Ae(je);
              });
            }
            I(
              (Ae) => {
                Oe = De(Te, 1, "check svelte-1v3p82v", null, Oe, { on: n(ke) }), ue(Te, "aria-checked", n(ke)), ue(Te, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(n(P))]
            ), Z("click", Te, (Ae) => {
              Ae.stopPropagation(), t.oncheck(n(P), K, Ae.shiftKey);
            }), y(ye, G);
          };
          V(se, (ye) => {
            n(i) && ye(fe);
          });
        }
        var de = p(se), $ = f(de), me = f($);
        {
          var Re = (ye) => {
            var ke = Qp(), G = f(ke);
            I(() => {
              ue(ke, "aria-label", d[n(C)]), ue(G, "d", n(C) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ye, ke);
          };
          V(me, (ye) => {
            n(C) && ye(Re);
          });
        }
        var ce = p($, 2);
        {
          var ee = (ye) => {
            var ke = $p(), G = f(ke);
            I(
              (Te) => {
                ue(ke, "aria-pressed", o() === n(P).key), N(G, Te);
              },
              [() => c(n(P))]
            ), y(ye, ke);
          }, W = (ye) => {
            var ke = $t();
            I((G) => N(ke, G), [() => c(n(P))]), y(ye, ke);
          };
          V(ce, (ye) => {
            t.screen.sheet !== !1 ? ye(ee) : ye(W, -1);
          });
        }
        var oe = p(de), le = f(oe), ve = p(oe), Se = f(ve), Me = p(ve);
        {
          var Ue = (ye) => {
            var ke = eg(), G = f(ke);
            I(() => N(G, n(P).detail ?? "")), y(ye, ke);
          };
          V(Me, (ye) => {
            t.screen.heading[1] && ye(Ue);
          });
        }
        I(
          (ye, ke) => {
            ne = De(Y, 1, "svelte-1v3p82v", null, ne, {
              picked: o() === n(P).key,
              clickable: t.screen.sheet !== !1
            }), De($, 1, `mark ${n(C) ?? "" ?? ""}`, "svelte-1v3p82v"), ue($, "title", d[n(C)] ?? ""), N(le, ye), N(Se, ke);
          },
          [() => rt(n(P).paths), () => Mn(n(P).bytes)]
        ), Z("click", Y, () => t.onpick(n(P))), y(D, Y);
      }), I(() => N(M, t.screen.heading[0] ?? "")), y(b, x);
    };
    V(v, (b) => {
      r().length && b(g);
    });
  }
  y(e, h), gt();
}
At(["click"]);
var ag = /* @__PURE__ */ An('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), sg = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), og = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), lg = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function kl(e, t) {
  pt(t, !0);
  let r = ae(t, "error", 3, !1), a = ae(t, "action", 3, null), s = ae(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  pn(() => (c(), i));
  var u = lg();
  let d;
  var h = f(u);
  {
    var v = (A) => {
      var T = ag();
      y(A, T);
    };
    V(h, (A) => {
      r() && A(v);
    });
  }
  var g = p(h, 2), b = f(g), x = p(g, 2);
  {
    var m = (A) => {
      var T = sg(), M = f(T);
      I(() => N(M, a().label)), Z("click", T, () => {
        a().run(), s()();
      }), y(A, T);
    };
    V(x, (A) => {
      a() && A(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (A) => {
      var T = og();
      Z("click", T, () => s()()), y(A, T);
    };
    V(w, (A) => {
      r() && A(k);
    });
  }
  Ht(u, (A) => Kt?.(A)), I(() => {
    d = De(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), N(b, t.text);
  }), Mt("pointerenter", u, i), Mt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), Tr(1, u, () => Qa, () => ({ duration: 180 })), Tr(2, u, () => Qa, () => ({ duration: 120 })), y(e, u), gt();
}
At(["focusin", "focusout", "click"]);
var ig = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), cg = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), ug = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), dg = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), fg = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), vg = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), hg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), pg = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), gg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), mg = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), _g = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function bg(e, t) {
  pt(t, !0);
  let r = ae(t, "version", 3, 0), a = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set()));
  async function d(w) {
    _(c, new Set(n(c)).add(w), !0);
    const k = await t.onload(w), A = new Map(n(l)), T = new Set(n(u));
    k ? (A.set(w, k), T.delete(w)) : T.add(w), _(l, A, !0), _(u, T, !0), _(c, new Set([...n(c)].filter((M) => M !== w)), !0);
  }
  function h(w) {
    if (n(i).has(w)) {
      _(i, new Set([...n(i)].filter((k) => k !== w)), !0);
      return;
    }
    _(i, new Set(n(i)).add(w), !0), n(l).has(w) || d(w);
  }
  let v = -1;
  Et(() => {
    const w = r();
    if (w !== v) {
      v = w, n(i).has(t.root) || _(i, new Set(n(i)).add(t.root), !0);
      for (const k of n(i)) d(k);
    }
  });
  const g = /* @__PURE__ */ j(() => {
    const w = [], k = (L, H, z, D, P, K) => {
      const C = n(l).get(L), Y = n(i).has(L);
      if (w.push({
        key: L,
        name: H,
        depth: z,
        paths: D,
        bytes: P,
        deeper: K,
        expanded: Y,
        here: C?.here ?? null,
        truncated: !!C?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: io(a(), L)
      }), !(!Y || !C))
        for (const ne of C.children)
          k(ne.path, ne.name, z + 1, ne.paths, ne.bytes, ne.deeper);
    }, A = n(l).get(t.root), T = A ? A.children.reduce((L, H) => L + H.paths, 0) + A.here.paths : 0, M = A ? A.children.reduce((L, H) => L + H.bytes, 0) + A.here.bytes : 0;
    return k(t.root, t.root, 0, T, M, !0), w;
  }), b = 8;
  var x = _g(), m = p(f(x), 2);
  ut(m, 17, () => n(g), (w) => w.key, (w, k) => {
    var A = mg(), T = Ve(A);
    let M;
    var L = f(T);
    let H;
    var z = p(L, 2);
    {
      var D = (ve) => {
        var Se = cg(), Me = f(Se);
        {
          var Ue = (ke) => {
            var G = $t("…");
            y(ke, G);
          }, ye = (ke) => {
            var G = ig(), Te = f(G);
            I(() => ue(Te, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(ke, G);
          };
          V(Me, (ke) => {
            n(k).loading ? ke(Ue) : ke(ye, -1);
          });
        }
        I(() => {
          ue(Se, "aria-expanded", n(k).expanded), ue(Se, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), ue(Se, "title", n(k).expanded ? "Close" : "Open");
        }), Z("click", Se, () => h(n(k).key)), y(ve, Se);
      }, P = (ve) => {
        var Se = ug();
        y(ve, Se);
      };
      V(z, (ve) => {
        n(k).deeper ? ve(D) : ve(P, -1);
      });
    }
    var K = p(z, 2);
    {
      var C = (ve) => {
        var Se = dg(), Me = f(Se);
        I(() => N(Me, n(k).key)), y(ve, Se);
      }, Y = (ve) => {
        var Se = fg(), Me = f(Se);
        I(() => {
          ue(Se, "title", `Show the kept files in ${n(k).key ?? ""}`), N(Me, n(k).name);
        }), Z("click", Se, () => t.onpick(n(k))), y(ve, Se);
      };
      V(K, (ve) => {
        n(k).depth === 0 ? ve(C) : ve(Y, -1);
      });
    }
    var ne = p(K, 2), se = f(ne), fe = p(ne, 2), de = f(fe), $ = p(fe, 2), me = f($);
    {
      var Re = (ve) => {
        var Se = vg();
        I(() => {
          Se.disabled = o() || n(k).excluded, ue(Se, "aria-label", `Exclude ${n(k).name ?? ""}`), ue(Se, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), Z("click", Se, () => t.onexclude(n(k))), y(ve, Se);
      };
      V(me, (ve) => {
        n(k).depth > 0 && ve(Re);
      });
    }
    var ce = p(T, 2);
    {
      var ee = (ve) => {
        var Se = hg();
        let Me;
        I((Ue) => Me = Tt(Se, "", Me, Ue), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
          })
        ]), y(ve, Se);
      }, W = (ve) => {
        var Se = pg();
        let Me;
        var Ue = f(Se);
        I(
          (ye, ke, G) => {
            Me = Tt(Se, "", Me, ye), N(Ue, `${ke ?? ""} files directly inside · ${G ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
            }),
            () => rt(n(k).here.paths),
            () => Mn(n(k).here.bytes)
          ]
        ), y(ve, Se);
      };
      V(ce, (ve) => {
        n(k).expanded && n(k).failed ? ve(ee) : n(k).expanded && n(k).here && n(k).here.paths > 0 && ve(W, 1);
      });
    }
    var oe = p(ce, 2);
    {
      var le = (ve) => {
        var Se = gg();
        let Me;
        I((Ue) => Me = Tt(Se, "", Me, Ue), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, b) * 11 + 24}px`
          })
        ]), y(ve, Se);
      };
      V(oe, (ve) => {
        n(k).truncated && ve(le);
      });
    }
    I(
      (ve, Se, Me) => {
        M = De(T, 1, "row svelte-pucy57", null, M, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), H = Tt(L, "", H, ve), N(se, Se), N(de, Me);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, b) * 11}px` }),
        () => rt(n(k).paths),
        () => Mn(n(k).bytes)
      ]
    ), y(w, A);
  }), y(e, x), gt();
}
At(["click"]);
var wg = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), yg = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), xg = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), kg = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Sg = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Eg = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Tg = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Mg = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ag(e, t) {
  pt(t, !0);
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
        ["headerSide", "Sides", 0, (C) => Math.floor(C / 2), 1],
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
  let i = /* @__PURE__ */ X(bt(fd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(bt(Ei())), h = /* @__PURE__ */ X(bt(window.innerWidth));
  const v = (C) => n(d) === "light" ? C.light : C.dark, g = (C) => C in Pr ? Pr : vr, b = (C) => `rgba(${C.r}, ${C.g}, ${C.b}, ${C.a})`, x = /* @__PURE__ */ j(() => JSON.stringify(n(i), null, 2));
  pn(() => {
    const C = localStorage.getItem(r);
    if (C)
      try {
        _(i, vs(JSON.parse(C)), !0);
        return;
      } catch {
      }
    oo();
  });
  function m(C) {
    _(i, vs({ ...n(i), ...C }), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function w(C) {
    _(i, vs(C), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function k(C) {
    m({ [C]: g(C)[C] });
  }
  function A() {
    _(d, Ti(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(x)), _(u, !0);
  }
  var M = Mg();
  let L;
  var H = f(M), z = p(f(H), 4), D = f(z), P = p(H, 2);
  {
    var K = (C) => {
      var Y = Tg();
      {
        const Oe = (je, Ae = vn, qe = vn, $e = vn) => {
          var Qe = wg();
          let We;
          I(() => {
            We = De(Qe, 1, "undo svelte-1hh0fwb", null, We, { idle: !qe() }), ue(Qe, "aria-label", `Reset ${Ae() ?? ""}`);
          }), Z("click", Qe, function(...Ge) {
            $e()?.apply(this, Ge);
          }), y(je, Qe);
        };
        var ne = p(f(Y), 2);
        ut(ne, 17, () => a, nr, (je, Ae) => {
          var qe = xg(), $e = f(qe), Qe = f($e), We = p($e, 2), Ge = f(We), tt = p(We, 2);
          ut(tt, 17, () => n(Ae).rows, nr, (_t, wt) => {
            var lt = /* @__PURE__ */ j(() => Nr(n(wt), 5));
            let st = () => n(lt)[0], it = () => n(lt)[1], Rt = () => n(lt)[2], xt = () => n(lt)[3], Ft = () => n(lt)[4];
            const O = /* @__PURE__ */ j(() => n(i)[st()] !== g(st())[st()]), F = /* @__PURE__ */ j(() => typeof xt() == "function" ? xt()(n(h)) : xt());
            var _e = yg();
            let He;
            var B = f(_e), ie = f(B), ge = p(B, 2), be = p(ge, 2), Q = p(be, 2);
            Oe(Q, it, () => n(O), () => () => k(st())), I(() => {
              He = De(_e, 1, "row svelte-1hh0fwb", null, He, { moved: n(O) }), N(ie, it()), ue(ge, "min", Rt()), ue(ge, "max", n(F)), ue(ge, "step", Ft()), ue(ge, "aria-label", it()), Xr(ge, n(i)[st()]), ue(be, "min", Rt()), ue(be, "max", n(F)), ue(be, "step", Ft()), ue(be, "aria-label", `${it() ?? ""} value`), Xr(be, n(i)[st()]);
            }), Z("input", ge, (pe) => m({ [st()]: Number(pe.currentTarget.value) })), Z("input", be, (pe) => m({ [st()]: Number(pe.currentTarget.value) })), y(_t, _e);
          }), I(() => {
            N(Qe, n(Ae).title), N(Ge, n(Ae).note);
          }), y(je, qe);
        });
        var se = p(ne, 2), fe = f(se), de = p(se, 2), $ = f(de), me = p(de, 2);
        ut(me, 17, () => dd, nr, (je, Ae) => {
          const qe = /* @__PURE__ */ j(() => v(n(Ae))), $e = /* @__PURE__ */ j(() => n(i)[n(qe)]), Qe = /* @__PURE__ */ j(() => n(Ae).base[n(qe)]);
          var We = Sg(), Ge = f(We), tt = f(Ge), _t = p(tt), wt = f(_t), lt = p(Ge, 2), st = f(lt), it = p(lt, 2);
          ut(it, 17, () => o, nr, (O, F) => {
            var _e = /* @__PURE__ */ j(() => Nr(n(F), 3));
            let He = () => n(_e)[0], B = () => n(_e)[1], ie = () => n(_e)[2];
            const ge = /* @__PURE__ */ j(() => n($e)[He()] !== n(Qe)[He()]);
            var be = kg();
            let Q;
            var pe = f(be), Be = f(pe), Fe = p(pe, 2), Ee = p(Fe, 2), Ce = p(Ee, 2);
            Oe(Ce, B, () => n(ge), () => () => m({
              [n(qe)]: { ...n($e), [He()]: n(Qe)[He()] }
            })), I(() => {
              Q = De(be, 1, "row svelte-1hh0fwb", null, Q, { moved: n(ge) }), N(Be, B()), ue(Fe, "max", ie()), ue(Fe, "step", ie() === 1 ? 0.01 : 1), ue(Fe, "aria-label", `${n(d) ?? ""} ${s[n(Ae).dark].title ?? ""} ${B() ?? ""}`), Xr(Fe, n($e)[He()]), ue(Ee, "max", ie()), ue(Ee, "step", ie() === 1 ? 0.01 : 1), ue(Ee, "aria-label", `${n(d) ?? ""} ${s[n(Ae).dark].title ?? ""} ${B() ?? ""} value`), Xr(Ee, n($e)[He()]);
            }), Z("input", Fe, (Ke) => m({
              [n(qe)]: {
                ...n($e),
                [He()]: Number(Ke.currentTarget.value)
              }
            })), Z("input", Ee, (Ke) => m({
              [n(qe)]: {
                ...n($e),
                [He()]: Number(Ke.currentTarget.value)
              }
            })), y(O, be);
          });
          var Rt = p(it, 2);
          let xt;
          var Ft = f(Rt);
          I(
            (O, F) => {
              N(tt, `${s[n(Ae).dark].title ?? ""} `), N(wt, n(d)), N(st, s[n(Ae).dark].note), xt = Tt(Rt, "", xt, O), N(Ft, F);
            },
            [
              () => ({ background: b(n($e)) }),
              () => b(n($e))
            ]
          ), y(je, We);
        });
        var Re = p(me, 2), ce = p(f(Re), 4);
        let Xe;
        var ee = f(ce), W = f(ee), oe = p(ee, 2);
        Oe(oe, () => "Blur at the edge", () => n(i).blurEdge !== Pr.blurEdge, () => () => k("blurEdge"));
        var le = p(Re, 2), ve = p(f(le), 4);
        ut(ve, 21, () => l, nr, (je, Ae) => {
          var qe = /* @__PURE__ */ j(() => Nr(n(Ae), 2));
          let $e = () => n(qe)[0], Qe = () => n(qe)[1];
          var We = Eg(), Ge = f(We), tt = f(Ge), _t = p(Ge);
          I(() => {
            N(tt, $e()), N(_t, ` — ${Qe() ?? ""}`);
          }), y(je, We);
        });
        var Se = p(le, 2), Me = p(f(Se), 4), Ue = f(Me), ye = p(Ue, 2), ke = p(ye, 2), G = f(ke), Te = p(Me, 2);
        I(() => {
          N(fe, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N($, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Xe = De(ce, 1, "row toggle svelte-1hh0fwb", null, Xe, { moved: n(i).blurEdge !== Pr.blurEdge }), Gu(W, n(i).blurEdge), N(G, n(u) ? "Copied" : "Copy"), Xr(Te, n(x));
        }), Z("click", de, A), Z("change", W, (je) => m({ blurEdge: je.currentTarget.checked })), Z("click", Ue, () => w(vr)), Z("click", ye, () => w(Pr)), Z("click", ke, T);
      }
      y(C, Y);
    };
    V(P, (C) => {
      n(c) && C(K);
    });
  }
  I(() => {
    L = De(M, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(c) }), ue(z, "title", n(c) ? "Fold away" : "Open"), N(D, n(c) ? "–" : "+");
  }), vi("innerWidth", (C) => _(h, C, !0)), Z("click", z, () => _(c, !n(c))), y(e, M), gt();
}
At(["click", "input", "change"]);
function Es(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Rg = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), Pg = /* @__PURE__ */ R("<h2> </h2>"), Cg = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Lg = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ng = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Og = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Ig = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Dg = /* @__PURE__ */ R("<!> <!> <!>", 1), jg = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), zg = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Fg = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), qg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Bg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Hg = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), Kg = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Yg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Ug = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Wg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Gg = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), Xg = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Vg(e, t) {
  pt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(bt([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), b = /* @__PURE__ */ X(null), x = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), w = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(!1), A = /* @__PURE__ */ X(bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ X(null), M = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(0), H = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(bt({})), D = /* @__PURE__ */ X("newest");
  const P = /* @__PURE__ */ j(() => n(D) === "newest" || n(D) === "oldest");
  let K = /* @__PURE__ */ X(bt(od())), C = /* @__PURE__ */ X(bt(mv())), Y = /* @__PURE__ */ X(null), ne = /* @__PURE__ */ X(null), se = /* @__PURE__ */ X(null), fe = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const $ = /* @__PURE__ */ j(() => n(se) ? n(fe) : n(ne)), me = /* @__PURE__ */ j(() => n(se) ? n(de) : n(A));
  let Re = /* @__PURE__ */ X(null), ce = /* @__PURE__ */ X(!1), ee = /* @__PURE__ */ X(bt([])), W = /* @__PURE__ */ X(null), oe = null;
  const le = /* @__PURE__ */ j(() => Qo[n(s)]), ve = /* @__PURE__ */ j(() => n(le).table !== !1), Se = /* @__PURE__ */ j(() => n(ve) || n(le).tree === !0), Me = /* @__PURE__ */ j(() => n(le).sheet !== !1 && (n(c) !== null || !n(Se))), Ue = /* @__PURE__ */ j(() => ({
    sort: n(D),
    ...nl(n(C)),
    ...Object.fromEntries(Object.entries(n(z)).filter(([, S]) => S.length > 0))
  })), ye = /* @__PURE__ */ j(() => n(z).kind?.length ? { kind: n(z).kind } : {}), ke = /* @__PURE__ */ j(() => ({
    sort: "oldest",
    day: n(se)?.day,
    ...nl(n(C)),
    ...n(ye)
  })), G = /* @__PURE__ */ j(() => n(C).on ? n(C).look : "plain"), Te = /* @__PURE__ */ j(() => n(ee).map((S) => S.key)), Oe = /* @__PURE__ */ j(() => ip(n(ee))), Xe = /* @__PURE__ */ j(() => Ii(n(C)));
  Et(() => {
    n(Xe), on(() => {
      _(ee, [], !0), n(
        M
        // it would bring back stacks that are gone
      )?.undo && _(M, null);
    });
  }), Et(() => {
    n(Ue), on(() => {
      _(W, null);
    });
  });
  const je = /* @__PURE__ */ j(() => n(a) === "grid" ? `grid:${JSON.stringify(n(Ue))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Ae = /* @__PURE__ */ j(() => n(le).rule === !1 || n(u).size === 0 ? [] : n(l).filter((S) => n(u).has(S.key)).map((S) => n(le).toRule(S, n(o))).filter((S) => S && Ri(n(h)?.rules ?? [], S) !== "exclude")), qe = /* @__PURE__ */ j(() => (n(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), $e = $u();
  function Qe(S, J = null) {
    const { text: we, again: Ze } = Vv(S), vt = new Set(n(T)?.retries);
    J && Ze && vt.add(J), _(T, { text: we, retries: vt }, !0);
  }
  function We() {
    const { retries: S } = n(T);
    _(T, null);
    for (const J of S) J();
  }
  async function Ge(S, J = null) {
    try {
      return n(T)?.retries.size || _(T, null), await S();
    } catch (we) {
      return Qe(we, J), null;
    }
  }
  function tt(S, { undo: J = null } = {}) {
    _(M, { text: S, undo: J }, !0);
  }
  const _t = () => n($)?.refresh();
  async function wt(S) {
    const J = await S;
    return n(T)?.retries.has(_t) && _(T, null), J;
  }
  function lt({ error: S, ...J }) {
    return S && Qe(S, _t), J;
  }
  const st = ed(
    () => {
      _(m, !0), Ge(async () => {
        const S = n(c), J = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: we, value: Ze } = await $e(() => Nt.counts(S, J));
        we || (_(h, Ze, !0), _(v, S, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function it() {
    _(g, "loading");
    const S = await Ge(() => Nt.files());
    _(g, S, !0), _(x, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Rt(S = !1) {
    if (n(a) !== "triage" || !n(ve)) {
      _(l, [], !0);
      return;
    }
    _(k, !0);
    const J = n(le).name === "source_folder" && n(o) ? { root: n(o) } : {};
    S && (J.live = "1");
    const we = await Ge(() => Nt.screen(n(le).name, J));
    _(l, we?.rows ?? [], !0), _(k, !1);
  }
  let xt = !1;
  Et(() => {
    n(s), n(a), on(() => {
      _(i, null), _(c, null), _(o, null), He(), n(a) === "triage" && (Rt(), st.now(), xt || (xt = !0, it()));
    });
  }), Et(() => {
    n(o), on(() => {
      n(a) === "triage" && (He(), Rt());
    });
  });
  async function Ft() {
    await Ge(
      async () => {
        _(H, await Nt.facets(), !0);
      },
      Ft
    );
  }
  pn(Ft), Et(() => {
    if (!n(H)) return;
    const S = n(H).stacking?.levels ?? [];
    on(() => {
      const J = _v(n(C), S);
      J !== n(C) && _(C, tl(J), !0);
    });
  });
  function O(S, J) {
    _(z, { ...n(z), [S]: J }, !0);
  }
  function F(S) {
    if (n(le).sheet !== !1) {
      if (n(le).drill && !n(o)) {
        _(i, S.key, !0), _(
          c,
          {
            ...n(le).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, S.key, !0), st();
        return;
      }
      _(i, S.key, !0), _(
        c,
        {
          ...n(le).toRule(S, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), st();
    }
  }
  function _e(S, J, we) {
    const Ze = new Set(n(u)), vt = !Ze.has(S.key), sn = we && n(d) !== null ? n(l).findIndex((St) => St.key === n(d)) : -1, [gn, It] = sn < 0 ? [J, J] : sn < J ? [sn, J] : [J, sn];
    for (let St = gn; St <= It; St++)
      vt ? Ze.add(n(l)[St].key) : Ze.delete(n(l)[St].key);
    _(u, Ze, !0), _(d, S.key, !0);
  }
  function He() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function B(S) {
    _(c, S, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), st();
  }
  function ie(S = !1) {
    _(c, null), _(i, null), S && _(o, null), st.now();
  }
  async function ge() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), uu(L), await Rt(), st.now();
  }
  async function be() {
    if (!n(c)) return;
    _(w, !0);
    const S = n(c).at === "end" ? void 0 : 0, J = await Ge(() => Nt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      },
      S
    ));
    _(w, !1), J && (_(c, null), _(i, null), await ge());
  }
  async function Q() {
    const S = n(Ae);
    if (!S.length) {
      He();
      return;
    }
    _(w, !0);
    for (const J of S)
      if (!await Ge(() => Nt.addRule({
        column: J.column,
        op: J.op,
        value: J.value,
        decision: "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      }))) break;
    _(w, !1), He(), _(c, null), _(i, null), await ge();
  }
  async function pe(S) {
    if (!S || io(n(qe), S)) return;
    _(w, !0);
    const J = await Ge(() => Nt.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${n(le).id} ${n(le).title}`
    }));
    _(w, !1), J && await ge();
  }
  const Be = (S) => pe(Ai(S.p ?? "")), Fe = (S) => pe(S.key);
  async function Ee(S) {
    _(w, !0), await Ge(() => Nt.deleteRule(S.id)), _(w, !1), await ge();
  }
  async function Ce(S, J) {
    _(w, !0), await Ge(() => Nt.moveRule(S.id, J)), _(w, !1), await ge();
  }
  async function Ke() {
    await Ge(async () => {
      _(H, await Nt.facets(), !0);
    });
  }
  async function et(S, J) {
    const we = await Ge(() => Nt.override(S.s, J));
    return we ? (_(x, !0), st(), we.decision) : S.o ?? null;
  }
  async function Ne(S) {
    if (n(a) !== "grid") return Nt.page(n(c), S);
    const J = n(je), we = S ? 1e3 : 200, Ze = await wt(Nt.photos({ limit: we, ...n(Ue), ...S || {} }));
    return n(ee).length && J === n(je) && _(ee, op(n(ee), Ze.photos.map(Wr)), !0), Ze;
  }
  const Je = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Pe(S, J, we, Ze = !1) {
    if (n(a) === "grid") {
      if (n(ce) && !n(se)) {
        if (Ze && n(W) !== null) {
          const vt = n(ne)?.itemsBetween(n(W), we) ?? [];
          _(ee, ys(n(ee), vt.map(Wr), !ht(S)), !0);
        } else
          _(ee, dl(n(ee), Wr(S)), !0);
        _(W, we, !0);
        return;
      }
      Ye(S, J, we);
      return;
    }
    Ge(() => Nt.revealOrigin(S.id));
  }
  function Ye(S, J, we) {
    _(
      Y,
      {
        name: S.k ?? null,
        frames: Je(S),
        cover: S.id,
        origin: J && zp(J),
        prints: J ? Fp(J) : /* @__PURE__ */ new Map(),
        at: we,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ht = (S) => n(ee).some((J) => J.key === es(S));
  function Pt(S, J) {
    oe = {
      from: n(ee),
      adding: S === null || !ht(S)
    }, J !== null && _(W, J, !0);
  }
  function mt(S) {
    _(ee, ys(oe.from, S.map(Wr), oe.adding), !0);
  }
  function qt() {
    oe = null;
  }
  function Yt() {
    _(ee, [], !0), _(W, null);
  }
  function Bt() {
    const S = n(ee);
    Yt(), !(S.length < 2) && tt("Selection cleared", {
      undo: () => {
        _(ce, !0), _(ee, S, !0);
      }
    });
  }
  function Ct(S, J) {
    _(ce, !0), _(ee, dl(n(ee), Wr(S)), !0), _(W, J, !0);
  }
  async function Ut(S, J = !1) {
    const we = n(je), { from: Ze, items: vt } = await n(ne)?.dayAround(S) ?? { from: S, items: [] };
    !vt.length || we !== n(je) || (_(ce, !0), _(ee, ys(n(ee), vt.map(Wr), J || !vt.every(ht)), !0), _(W, Ze, !0));
  }
  function yt(S, J, we) {
    we || n(ce) ? Ut(J) : S && Sn({ day: S }, J);
  }
  const kt = /* @__PURE__ */ j(() => n(Y) !== null && Es(n(Y).at, -1, n(me).count, n(me).exhausted) !== null), te = /* @__PURE__ */ j(() => n(Y) !== null && Es(n(Y).at, 1, n(me).count, n(me).exhausted) !== null), Le = 120;
  let ze = !1, ft = 0;
  async function zt(S, J = !1) {
    const we = performance.now();
    if (!n(Y) || ze || J && we - ft < Le) return;
    const Ze = Es(n(Y).at, S, n(me).count, n(me).exhausted);
    if (Ze !== null) {
      ft = we, ze = !0;
      try {
        const vt = await n($)?.walkTo(Ze);
        if (!vt || !n(Y)) return;
        Ye(vt.item, vt.tile, Ze), n(Y).still = !0;
      } finally {
        ze = !1;
      }
    }
  }
  Et(() => {
    const S = n(Y)?.at;
    if (S === void 0) return;
    const J = setTimeout(
      () => {
        for (const we of [S + 1, S - 1]) {
          const Ze = we >= 0 && we < n(me).count ? n($)?.tileAt(we)?.item : null;
          Ze && (new Image().src = `/d/${Ze.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(J);
  });
  async function nn() {
    const S = n(Y)?.at ?? null;
    _(Y, null), await Er(), S !== null && n($)?.focusTile(S);
  }
  function E(S) {
    Ge(() => Nt.revealPhoto(S.id));
  }
  let q = /* @__PURE__ */ X(!1);
  async function U(S) {
    if (n(q)) return !1;
    _(q, !0);
    try {
      return await Ge(async () => (await Nt.fixStack(S), !0)) ? (n(
        se
        // hidden, so it waits until it is shown
      ) && n(ne)?.refresh(), await n($)?.refresh(), !0) : !1;
    } finally {
      _(q, !1);
    }
  }
  async function re(S, J) {
    const { frames: we, cover: Ze, taken: vt } = n(Y), sn = S === "cover" ? eh(we, J) : S === "remove" ? th(J) : nh(we, vt);
    if (!await U(sn) || (tt(S === "reset" && we.length === 1 ? "Put back in its stack" : xe[S]), !n(Y))) return;
    const gn = S === "remove" ? we.filter((Rn) => Rn.id !== J.id) : we, It = S === "cover" ? J : gn.find((Rn) => Rn.id === Ze) ?? gn[0], St = await n($)?.indexOf(It.id) ?? -1;
    if (!n(Y)) return;
    if (St < 0) {
      _(Y, null);
      return;
    }
    const { item: mn, tile: br } = n($).tileAt(St);
    Ye(mn, br, St), n(Y).still = !0, n(Y).taken = S === "remove" ? [...vt, J.s] : S === "reset" ? [] : vt;
  }
  const xe = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function he() {
    const [S] = n(ee)[0].ids, { photos: J } = n(Oe);
    if (!await U($v(n(ee)))) return;
    Yt(), tt(`Stacked ${rt(J)} photos`);
    const we = await n(ne)?.indexOf(S) ?? -1;
    we >= 0 && n(ne).flash(we);
  }
  function Ie(S, J, we, Ze, vt) {
    _(Re, { item: S, tile: J, at: we, x: Ze, y: vt }, !0);
  }
  function dt() {
    const S = n(Re)?.at ?? null;
    _(Re, null), S !== null && n($)?.focusTile(S);
  }
  function Ot({ item: S, tile: J, at: we }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(S, J, we)
      },
      ...n(se) ? [] : [
        {
          label: "Same day",
          run: () => Sn({ photo: S.id }, we)
        }
      ],
      { label: "Show in folder", run: () => E(S) },
      ...n(se) ? [] : [
        {
          label: ht(S) ? "Deselect" : "Select",
          run: () => Ct(S, we)
        }
      ],
      ...!n(se) && n(P) && n(K) ? [{ label: "Select whole day", run: () => Ut(we, !0) }] : []
    ];
  }
  const Jt = (S) => Nt.day({ photo: S, ...n(ye) }).catch(() => null), xn = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function lr(S, J) {
    const we = await Ge(() => Nt.day({ ...S, ...n(ye) }), J);
    return we && !we.day && tt("That photo has no date, so it is not in any day"), we?.day ? we : null;
  }
  let kn = null;
  async function Sn(S, J) {
    const we = await lr(S, () => Sn(S, J));
    if (!we || n(se)) return;
    const Ze = S.photo ?? null;
    _(Y, null), kn = J, history.pushState({ photo: Ze, entered: !0 }, "", xn(we.day)), _(se, { ...we, photo: Ze }, !0);
  }
  async function ot(S) {
    const J = await lr({ day: S }, () => ot(S));
    !J || !n(se) || (history.replaceState({ ...history.state, photo: null }, "", xn(J.day)), _(se, { ...J, photo: null }, !0));
  }
  function Wt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", xn(null)), ua();
  }
  async function ua() {
    _(Y, null), _(Re, null), n(se) && (_(se, null), await Er(), kn !== null && n(ne)?.flash(kn), kn = null);
  }
  async function Kr() {
    const S = new URLSearchParams(location.search).get("day"), J = S ? await lr({ day: S }, Kr) : null;
    if (!J) {
      ua();
      return;
    }
    _(Y, null), _(Re, null), _(se, { ...J, photo: history.state?.photo ?? null }, !0);
  }
  pn(Kr), Et(() => {
    const S = n(se)?.photo, J = n(fe);
    !S || !J || on(async () => {
      const we = await J.indexOf(S);
      we < 0 || n(se)?.photo !== S || (await J.walkTo(we), J.flash(we));
    });
  });
  const zi = (S) => wt(Nt.photos({ limit: 500, ...n(ke), ...S || {} }));
  async function Fi() {
    const { photos: S } = n(Oe);
    try {
      await navigator.clipboard.writeText(up(
        {
          stacking: n(C),
          sort: n(D),
          filters: n(z)
        },
        n(ee)
      )), tt(`Copied the ${S === 1 ? "id" : "ids"} of ${rt(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function qi(S) {
    S.key !== "Escape" || n(a) !== "grid" || n(Y) || n(Re) || document.querySelector(".popover") || (n(se) ? Wt() : n(ee).length ? Bt() : _(ce, !1));
  }
  Et(() => {
    document.title = n(se) ? `${zr(n(se).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var po = Xg();
  Mt("popstate", Qt, Kr), Mt("keydown", Qt, qi, !0);
  var go = Ve(po);
  {
    var Bi = (S) => {
      {
        let J = /* @__PURE__ */ j(() => n(P) ? n(K) : null), we = /* @__PURE__ */ j(() => n(C).on && n(ee).length > 1 ? he : null);
        Wv(S, {
          get facets() {
            return n(H);
          },
          get filters() {
            return n(z);
          },
          get sort() {
            return n(D);
          },
          get byDay() {
            return n(J);
          },
          get stacking() {
            return n(C);
          },
          get total() {
            return n(me).total;
          },
          get tiles() {
            return n(me).tiles;
          },
          get stacked() {
            return n(me).stacked;
          },
          get loading() {
            return n(me).loading;
          },
          get day() {
            return n(se);
          },
          onday: ot,
          onleaveday: Wt,
          get selecting() {
            return n(ce);
          },
          get selectedTally() {
            return n(Oe);
          },
          onfilter: O,
          onsort: (Ze) => _(D, Ze, !0),
          onbyday: (Ze) => _(K, ld(Ze), !0),
          onstack: (Ze) => _(C, tl(Ze), !0),
          onclear: () => _(z, {}, !0),
          onselecting: (Ze) => {
            _(ce, Ze, !0), Ze || Bt();
          },
          oncopy: Fi,
          get onstackthese() {
            return n(we);
          },
          get fixing() {
            return n(q);
          },
          ondeselect: Bt,
          ontriage: () => _(a, "triage")
        });
      }
    };
    V(go, (S) => {
      n(a) === "grid" && S(Bi);
    });
  }
  var mo = p(go, 2);
  {
    var Hi = (S) => {
      Ag(S, {});
    };
    V(mo, (S) => {
      r && S(Hi);
    });
  }
  var os = p(mo, 2);
  let _o;
  var bo = f(os);
  {
    var Ki = (S) => {
      var J = jg(), we = f(J), Ze = p(we, 4);
      ut(Ze, 21, () => Qo, nr, (rn, _n, Vn) => {
        var Lt = Rg();
        let bn;
        var Fn = f(Lt), ir = f(Fn), Zt = p(Fn, 1, !0);
        I(() => {
          bn = De(Lt, 1, "nav svelte-1n46o8q", null, bn, { on: Vn === n(s) }), ue(Lt, "aria-current", Vn === n(s) ? "page" : void 0), N(ir, n(_n).id), N(Zt, n(_n).title);
        }), Z("click", Lt, () => _(s, Vn, !0)), y(rn, Lt);
      });
      var vt = p(Ze, 2);
      {
        var sn = (rn) => {
          var _n = Pg(), Vn = f(_n);
          I(() => N(Vn, n(le).picker)), y(rn, _n);
        };
        V(vt, (rn) => {
          n(le).picker && rn(sn);
        });
      }
      var gn = p(vt, 2);
      {
        var It = (rn) => {
          var _n = Dg(), Vn = Ve(_n);
          {
            var Lt = (Zt) => {
              var un = Og(), dn = f(un);
              {
                var qn = (Zn) => {
                  var Qn = Cg(), fn = Ve(Qn), $n = /* @__PURE__ */ j(() => ie.bind(null, !0)), da = p(fn, 2), fa = f(da);
                  I(() => N(fa, `in ${n(o) ?? ""}`)), Z("click", fn, function(...va) {
                    n($n)?.apply(this, va);
                  }), y(Zn, Qn);
                }, Jn = (Zn) => {
                  var Qn = Ng(), fn = Ve(Qn), $n = f(fn), da = p(fn, 2);
                  {
                    var fa = (va) => {
                      var tc = Lg();
                      y(va, tc);
                    };
                    V(da, (va) => {
                      n(l)[0]?.scope === "whole inventory" && va(fa);
                    });
                  }
                  I(() => N($n, n(le).relive)), Z("click", fn, () => Rt(!0)), y(Zn, Qn);
                };
                V(dn, (Zn) => {
                  n(le).drill && n(o) ? Zn(qn) : Zn(Jn, -1);
                });
              }
              y(Zt, un);
            };
            V(Vn, (Zt) => {
              (n(le).drill && n(o) || n(le).relive) && Zt(Lt);
            });
          }
          var bn = p(Vn, 2);
          {
            var Fn = (Zt) => {
              var un = Ig();
              y(Zt, un);
            };
            V(bn, (Zt) => {
              n(k) && Zt(Fn);
            });
          }
          var ir = p(bn, 2);
          {
            let Zt = /* @__PURE__ */ j(() => n(h)?.rules ?? []);
            rg(ir, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(le);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Zt);
              },
              get picked() {
                return n(i);
              },
              onpick: F,
              oncheck: _e
            });
          }
          y(rn, _n);
        };
        V(gn, (rn) => {
          n(ve) && rn(It);
        });
      }
      var St = p(gn, 2);
      {
        var mn = (rn) => {
          bg(rn, {
            get root() {
              return oa;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(qe);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(w);
            },
            onload: (_n) => Ge(() => Nt.tree(_n)),
            onpick: F,
            onexclude: Fe
          });
        };
        V(St, (rn) => {
          n(le).tree && rn(mn);
        });
      }
      var br = p(St, 2);
      {
        let rn = /* @__PURE__ */ j(() => n(h)?.rules ?? []), _n = /* @__PURE__ */ j(() => n(h)?.unmatched ?? null);
        sp(br, {
          get rules() {
            return n(rn);
          },
          get unmatched() {
            return n(_n);
          },
          get busy() {
            return n(w);
          },
          ondelete: Ee,
          onmove: Ce
        });
      }
      var Rn = p(br, 2);
      Jh(Rn, { oncomplete: Ke }), Z("click", we, () => _(a, "grid")), y(S, J);
    };
    V(bo, (S) => {
      n(a) === "triage" && S(Ki);
    });
  }
  var Yi = p(bo, 2), wo = f(Yi);
  {
    var Ui = (S) => {
      var J = Kg(), we = Ve(J), Ze = f(we), vt = p(we, 2), sn = f(vt), gn = p(vt, 2);
      av(gn, {
        get counts() {
          return n(h);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(m);
        },
        onfiles: it
      });
      var It = p(gn, 2);
      {
        var St = (Lt) => {
          Fh(Lt, {});
        };
        V(It, (Lt) => {
          n(le).name === "dimensions" && Lt(St);
        });
      }
      var mn = p(It, 2);
      {
        var br = (Lt) => {
          var bn = zg(), Fn = f(bn), ir = f(Fn), Zt = p(Fn, 2), un = f(Zt);
          {
            var dn = (fn) => {
              var $n = $t("Already excluded.");
              y(fn, $n);
            }, qn = (fn) => {
              var $n = $t();
              I(
                (da, fa) => N($n, `Saves ${da ?? ""} exclude ${n(Ae).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${fa ?? ""}`),
                [
                  () => rt(n(Ae).length),
                  () => n(Ae).length < n(u).size ? ` ${rt(n(u).size - n(Ae).length)} already excluded.` : ""
                ]
              ), y(fn, $n);
            };
            V(un, (fn) => {
              n(Ae).length ? fn(qn, -1) : fn(dn);
            });
          }
          var Jn = p(Zt, 2), Zn = f(Jn), Qn = p(Jn, 2);
          I(
            (fn, $n) => {
              N(ir, `${fn ?? ""} ticked`), Jn.disabled = n(w) || !n(Ae).length, N(Zn, $n), Qn.disabled = n(w);
            },
            [
              () => rt(n(u).size),
              () => n(w) ? "Saving…" : `Exclude ${rt(n(Ae).length)}`
            ]
          ), Z("click", Jn, Q), Z("click", Qn, He), y(Lt, bn);
        };
        V(mn, (Lt) => {
          n(u).size && Lt(br);
        });
      }
      var Rn = p(mn, 2);
      {
        let Lt = /* @__PURE__ */ j(() => n(v) === n(c) ? n(h) : null);
        ep(Rn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(le);
          },
          get saving() {
            return n(w);
          },
          get counts() {
            return n(Lt);
          },
          get busy() {
            return n(m);
          },
          onedit: B,
          onconfirm: be,
          onclear: ie
        });
      }
      var rn = p(Rn, 2);
      {
        var _n = (Lt) => {
          var bn = Fg(), Fn = f(bn), ir = f(Fn);
          {
            var Zt = (dn) => {
              var qn = $t("No kept files match.");
              y(dn, qn);
            }, un = (dn) => {
              var qn = $t();
              I((Jn) => N(qn, `${Jn ?? ""} files${n(A).loading ? " · loading…" : ""}`), [() => rt(n(A).total ?? n(A).count)]), y(dn, qn);
            };
            V(ir, (dn) => {
              n(A).exhausted && !n(A).count ? dn(Zt) : dn(un, -1);
            });
          }
          y(Lt, bn);
        }, Vn = (Lt) => {
          var bn = Hg(), Fn = f(bn);
          {
            var ir = (un) => {
              var dn = qg();
              y(un, dn);
            }, Zt = (un) => {
              var dn = Bg(), qn = Ve(dn), Jn = f(qn), Zn = p(qn, 2), Qn = f(Zn);
              I(() => {
                N(Jn, `${n(le).prompt ?? ""} on the left`), N(Qn, `Its files appear here${n(le).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(un, dn);
            };
            V(Fn, (un) => {
              n(le).sheet === !1 ? un(ir) : un(Zt, -1);
            });
          }
          y(Lt, bn);
        };
        V(rn, (Lt) => {
          n(Me) ? Lt(_n) : Lt(Vn, -1);
        });
      }
      I(() => {
        N(Ze, n(le).title), N(sn, n(le).blurb);
      }), y(S, J);
    };
    V(wo, (S) => {
      n(a) === "triage" && S(Ui);
    });
  }
  var yo = p(wo, 2);
  {
    var Wi = (S) => {
      var J = Wn(), we = Ve(J);
      Ds(we, () => n(a), (Ze) => {
        {
          let vt = /* @__PURE__ */ j(() => n(a) === "grid" ? null : n(h)?.page_paths ?? null), sn = /* @__PURE__ */ j(() => n(a) === "triage"), gn = /* @__PURE__ */ j(() => n(a) === "grid" && n(ce)), It = /* @__PURE__ */ j(() => n(a) === "grid" ? n(G) : "plain"), St = /* @__PURE__ */ j(() => !n(se)), mn = /* @__PURE__ */ j(() => n(a) === "grid" && n(P) ? n(D) : null), br = /* @__PURE__ */ j(() => n(a) === "grid" ? Ie : null);
          cn(
            xl(Ze, {
              get key() {
                return n(je);
              },
              fetchPage: Ne,
              get total() {
                return n(vt);
              },
              get triage() {
                return n(sn);
              },
              get excludedDirs() {
                return n(qe);
              },
              get selecting() {
                return n(gn);
              },
              get selectedKeys() {
                return n(Te);
              },
              get look() {
                return n(It);
              },
              get active() {
                return n(St);
              },
              get dated() {
                return n(mn);
              },
              get byDay() {
                return n(K);
              },
              onDay: yt,
              get onMenu() {
                return n(br);
              },
              onActivate: Pe,
              onOverride: et,
              onExcludeFolder: Be,
              onSweepStart: Pt,
              onSweepMove: mt,
              onSweepEnd: qt,
              onState: (Rn) => _(A, { ...n(A), ...lt(Rn) }, !0)
            }),
            (Rn) => _(ne, Rn, !0),
            () => n(ne)
          );
        }
      }), y(S, J);
    };
    V(yo, (S) => {
      (n(Me) || n(a) === "grid") && S(Wi);
    });
  }
  var xo = p(yo, 2);
  {
    var Gi = (S) => {
      var J = Gg(), we = f(J);
      {
        var Ze = (It) => {
          var St = Yg(), mn = p(Ve(St), 2);
          Z("click", mn, Wt), y(It, St);
        }, vt = (It) => {
          var St = Ug(), mn = p(Ve(St), 2);
          Z("click", mn, () => _(z, {}, !0)), y(It, St);
        }, sn = /* @__PURE__ */ j(() => Object.values(n(z)).some((It) => It.length)), gn = (It) => {
          var St = Wg(), mn = p(Ve(St), 2);
          Z("click", mn, () => location.assign("/add")), y(It, St);
        };
        V(we, (It) => {
          n(se) ? It(Ze) : n(sn) ? It(vt, 1) : It(gn, -1);
        });
      }
      y(S, J);
    };
    V(xo, (S) => {
      n(a) === "grid" && n(me).total === 0 && !n(me).loading && S(Gi);
    });
  }
  var Xi = p(xo, 2);
  {
    var Vi = (S) => {
      {
        let J = /* @__PURE__ */ j(() => JSON.stringify(n(ke)));
        cn(
          xl(S, {
            get key() {
              return n(J);
            },
            fetchPage: zi,
            get look() {
              return n(G);
            },
            onMenu: Ie,
            onActivate: Pe,
            onState: (we) => _(de, { ...n(de), ...lt(we) }, !0)
          }),
          (we) => _(fe, we, !0),
          () => n(fe)
        );
      }
    };
    V(Xi, (S) => {
      n(se) && S(Vi);
    });
  }
  var ko = p(os, 2);
  {
    var Ji = (S) => {
      {
        let J = /* @__PURE__ */ j(() => n(se) ? null : (we) => Sn({ photo: we }, n(Y).at));
        Oh(S, {
          get frames() {
            return n(Y).frames;
          },
          get cover() {
            return n(Y).cover;
          },
          get origin() {
            return n(Y).origin;
          },
          get prints() {
            return n(Y).prints;
          },
          get name() {
            return n(Y).name;
          },
          get still() {
            return n(Y).still;
          },
          get fixing() {
            return n(q);
          },
          onfix: re,
          caption: Jt,
          get onsameday() {
            return n(J);
          },
          get back() {
            return n(kt);
          },
          get forward() {
            return n(te);
          },
          onstep: zt,
          onreveal: E,
          onclose: nn
        });
      }
    };
    V(ko, (S) => {
      n(Y) && S(Ji);
    });
  }
  var So = p(ko, 2);
  {
    var Zi = (S) => {
      {
        let J = /* @__PURE__ */ j(() => Ot(n(Re)));
        mi(S, {
          get x() {
            return n(Re).x;
          },
          get y() {
            return n(Re).y;
          },
          get items() {
            return n(J);
          },
          onclose: dt
        });
      }
    };
    V(So, (S) => {
      n(Re) && S(Zi);
    });
  }
  var Eo = p(So, 2);
  let To;
  var Mo = f(Eo);
  {
    var Qi = (S) => {
      {
        let J = /* @__PURE__ */ j(() => n(T)?.text), we = /* @__PURE__ */ j(() => n(T)?.retries.size ? { label: "Try again", run: We } : null);
        kl(S, {
          error: !0,
          get text() {
            return n(J);
          },
          get action() {
            return n(we);
          },
          onclose: () => _(T, null)
        });
      }
    };
    V(Mo, (S) => {
      n(T) && S(Qi);
    });
  }
  var $i = p(Mo, 2);
  {
    var ec = (S) => {
      var J = Wn(), we = Ve(J);
      Ds(we, () => n(M), (Ze) => {
        {
          let vt = /* @__PURE__ */ j(() => n(M)?.text), sn = /* @__PURE__ */ j(() => n(M)?.undo ? { label: "Undo", run: n(M).undo } : null);
          kl(Ze, {
            get text() {
              return n(vt);
            },
            get action() {
              return n(sn);
            },
            onclose: () => _(M, null)
          });
        }
      }), y(S, J);
    };
    V($i, (S) => {
      n(M) && S(ec);
    });
  }
  I(() => {
    _o = De(os, 1, "shell", null, _o, { bare: n(a) === "grid" }), To = De(Eo, 1, "status", null, To, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Y) || n(ce) && !n(se))
    });
  }), y(e, po), gt();
}
At(["click"]);
ef();
oo();
Ru(location.pathname === "/add" ? $f : Vg, { target: document.getElementById("app") });
