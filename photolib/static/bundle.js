var gs = Array.isArray, ei = Array.prototype.indexOf, ga = Array.prototype.includes, Ma = Array.from, ti = Object.defineProperty, Sr = Object.getOwnPropertyDescriptor, ni = Object.getOwnPropertyDescriptors, ri = Object.prototype, ai = Array.prototype, Al = Object.getPrototypeOf, Us = Object.isExtensible;
function si(e) {
  return typeof e == "function";
}
const xn = () => {
};
function li(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Rl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function oi(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Er(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const zt = 2, Mr = 4, Aa = 8, Pl = 1 << 24, sn = 16, on = 32, zn = 64, Za = 128, ln = 512, Nt = 1024, jt = 2048, _n = 4096, Vt = 8192, en = 16384, dr = 32768, $a = 1 << 25, Vn = 65536, _a = 1 << 17, ii = 1 << 18, Lr = 1 << 19, ci = 1 << 20, kn = 1 << 25, cr = 65536, ba = 1 << 21, Tr = 1 << 22, Xn = 1 << 23, sr = Symbol("$state"), ui = Symbol("legacy props"), di = Symbol(""), Cl = Symbol("attributes"), es = Symbol("class"), ts = Symbol("style"), ns = Symbol("text"), va = Symbol("form reset"), ea = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), fi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function vi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function hi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function pi(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function gi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function _i() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function bi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function mi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function wi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function yi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function xi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ki() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Si() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ei = 1, Ti = 2, Ol = 4, Mi = 8, Ai = 16, Ri = 1, Pi = 4, Ci = 8, Oi = 16, Li = 1, Ni = 2, ji = 4, Ll = 1, Ii = 2, Ot = Symbol("uninitialized"), Fi = "http://www.w3.org/1999/xhtml";
function zi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Di() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function qi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Nl(e) {
  return e === this.v;
}
function Bi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function jl(e) {
  return !Bi(e, this.v);
}
let Yt = null;
function Ar(e) {
  Yt = e;
}
function dt(e, t = !1, r) {
  Yt = {
    p: Yt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      We
    ),
    l: null
  };
}
function ft(e) {
  var t = (
    /** @type {ComponentContext} */
    Yt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      $l(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Yt = t.p, e ?? /** @type {T} */
  {};
}
function Il() {
  return !0;
}
let nr = [];
function Fl() {
  var e = nr;
  nr = [], li(e);
}
function hn(e) {
  if (nr.length === 0 && !Wr) {
    var t = nr;
    queueMicrotask(() => {
      t === nr && Fl();
    });
  }
  nr.push(e);
}
function Hi() {
  for (; nr.length > 0; )
    Fl();
}
function zl(e) {
  var t = We;
  if (t === null)
    return Ze.f |= Xn, e;
  if ((t.f & dr) === 0 && (t.f & Mr) === 0)
    throw e;
  Gn(e, t);
}
function Gn(e, t) {
  if (!(t !== null && (t.f & en) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Za) !== 0) {
        if ((t.f & dr) === 0)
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
const Ui = -7169;
function St(e, t) {
  e.f = e.f & Ui | t;
}
function _s(e) {
  (e.f & ln) !== 0 || e.deps === null ? St(e, Nt) : St(e, _n);
}
function Dl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & zt) === 0 || (t.f & cr) === 0 || (t.f ^= cr, Dl(
        /** @type {Derived} */
        t.deps
      ));
}
function ql(e, t, r) {
  (e.f & jt) !== 0 ? t.add(e) : (e.f & _n) !== 0 && r.add(e), Dl(e.deps), St(e, Nt);
}
let ia = !1;
function Yi(e) {
  var t = ia;
  try {
    return ia = !1, [e(), ia];
  } finally {
    ia = t;
  }
}
function Ki(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, hn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ys = !1;
function Wi() {
  Ys || (Ys = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[va]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Gi(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  na(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function Rn(e) {
  var t = Ze, r = We;
  cn(null), Mn(null);
  try {
    return e();
  } finally {
    cn(t), Mn(r);
  }
}
function Xi(e, t, r, a = r) {
  e.addEventListener(t, () => Rn(r));
  const s = (
    /** @type {any} */
    e[va]
  );
  s ? e[va] = () => {
    s(), a(!0);
  } : e[va] = () => a(!0), Wi();
}
function Vi(e) {
  let t = 0, r = ur(0), a;
  return () => {
    xs() && (n(r), Ra(() => (t === 0 && (a = Gt(() => e(() => Gr(r)))), t += 1, () => {
      hn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Gr(r));
      });
    })));
  };
}
var Ji = Vn | Lr;
function Qi(e, t, r, a) {
  new Zi(e, t, r, a);
}
class Zi {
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
  #b = Vi(() => (this.#d = ur(this.#p), () => {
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
        We
      );
      c.b = this, c.f |= Za, a(l);
    }, this.parent = /** @type {Effect} */
    We.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = ra(() => {
      this.#v();
    }, Ji);
  }
  #_() {
    try {
      this.#l = an(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    hn(s), r && (this.#i = an(() => {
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
        qi();
        return;
      }
      r = !0, a && Si(), this.#i !== null && or(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (c) {
        Gn(c, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = an(() => t(this.#e)), hn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Fn();
      r.append(a), this.#l = this.#h(() => an(() => this.#o(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, or(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ke
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = an(() => {
        this.#o(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ss(this.#l, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = an(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ke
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
    ql(t, this.#f, this.#g);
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
    var r = We, a = Ze, s = Yt;
    Mn(this.#a), cn(this.#a), Ar(this.#a.ctx);
    try {
      return Jn.ensure(), t();
    } catch (l) {
      return zl(l), null;
    } finally {
      Mn(r), cn(a), Ar(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && or(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, hn(() => {
      this.#u = !1, this.#d && Rr(this.#d, this.#p);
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
    Ke?.is_fork ? (this.#l && Ke.skip_effect(this.#l), this.#n && Ke.skip_effect(this.#n), this.#i && Ke.skip_effect(this.#i), Ke.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Zt(this.#l), this.#l = null), this.#n && (Zt(this.#n), this.#n = null), this.#i && (Zt(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: l, invoke_onerror: c } = this.#m(s);
      c(), r && (this.#i = this.#h(() => {
        try {
          return an(() => {
            var i = (
              /** @type {Effect} */
              We
            );
            i.b = this, i.f |= Za, r(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (i) {
          return Gn(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    hn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        Gn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => Gn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function $i(e, t, r, a) {
  const s = Jr;
  var l = e.filter((h) => !h.settled), c = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(c);
    return;
  }
  var i = (
    /** @type {Effect} */
    We
  ), o = ec(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function f(h) {
    if ((i.f & en) === 0) {
      o();
      try {
        a([...c, ...h]);
      } catch (m) {
        Gn(m, i);
      }
      ma();
    }
  }
  var _ = Bl();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function g() {
    Promise.all(r.map((h) => /* @__PURE__ */ tc(h))).then(f).catch((h) => Gn(h, i)).finally(_);
  }
  d ? d.then(() => {
    o(), g(), ma();
  }) : g();
}
function ec() {
  var e = (
    /** @type {Effect} */
    We
  ), t = Ze, r = Yt, a = (
    /** @type {Batch} */
    Ke
  );
  return function(l = !0) {
    Mn(e), cn(t), Ar(r), l && (e.f & en) === 0 && (a?.activate(), a?.apply());
  };
}
function ma(e = !0) {
  Mn(null), cn(null), Ar(null), e && Ke?.deactivate();
}
function Bl() {
  var e = (
    /** @type {Effect} */
    We
  ), t = e.b, r = (
    /** @type {Batch} */
    Ke
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Jr(e) {
  var t = zt | jt;
  return We !== null && (We.f |= Lr), {
    ctx: Yt,
    deps: null,
    effects: null,
    equals: Nl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ot
    ),
    wv: 0,
    parent: We,
    ac: null
  };
}
const Br = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function tc(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    We
  );
  a === null && hi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ur(
    /** @type {V} */
    Ot
  ), c = !Ze, i = /* @__PURE__ */ new Set();
  return _c(() => {
    var o = (
      /** @type {Effect} */
      We
    ), d = Rl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (h) => {
        h !== ea && d.reject(h);
      }).finally(ma);
    } catch (h) {
      d.reject(h), ma();
    }
    var f = (
      /** @type {Batch} */
      Ke
    );
    if (c) {
      if ((o.f & dr) !== 0)
        var _ = Bl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(o)?.reject(Br);
      else
        for (const h of i.values())
          h.reject(Br);
      i.add(d), f.async_deriveds.set(o, d);
    }
    const g = (h, m = void 0) => {
      _?.(), i.delete(d), m !== Br && (f.activate(), m ? (l.f |= Xn, Rr(l, m)) : ((l.f & Xn) !== 0 && (l.f ^= Xn), Rr(l, h)), f.deactivate());
    };
    d.promise.then(g, (h) => g(null, h || "unknown"));
  }), na(() => {
    for (const o of i)
      o.reject(Br);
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
function B(e) {
  const t = /* @__PURE__ */ Jr(e);
  return ao(t), t;
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  const t = /* @__PURE__ */ Jr(e);
  return t.equals = jl, t;
}
function nc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Zt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function ms(e) {
  var t, r = We, a = e.parent;
  if (!Dn && a !== null && e.v !== Ot && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (en | Vt)) !== 0)
    return zi(), e.v;
  Mn(a);
  try {
    e.f &= ~cr, nc(e), t = io(e);
  } finally {
    Mn(r);
  }
  return t;
}
function Hl(e) {
  var t = ms(e);
  if (!e.equals(t) && (e.wv = lo(), (!Ke?.is_fork || e.deps === null) && (Ke !== null ? (Ke.capture(e, t, !0), rs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    St(e, Nt);
    return;
  }
  Dn || (pn !== null ? (xs() || Ke?.is_fork) && pn.set(e, t) : _s(e));
}
function rc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Rn(() => {
        t.ac.abort(ea), t.ac = null;
      }), t.fn !== null && (t.teardown = xn), Qr(t, 0), ks(t));
}
function Ul(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Pr(t);
}
let ja = null, gr = null, Ke = null, rs = null, pn = null, as = null, Wr = !1, Ia = !1, xr = null, ha = null;
var Ks = 0;
let ac = 1;
class Jn {
  id = ac++;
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
    gr === null ? ja = gr = this : (gr.#t = this, this.#r = gr), gr = this;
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
        St(s, jt), r(s);
      for (s of a.m)
        St(s, _n), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ks++ > 1e3 && (this.#h(), lc());
    for (const o of this.#c)
      this.#u.delete(o), St(o, jt), this.schedule(o);
    for (const o of this.#u)
      St(o, _n), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = xr = [], a = [], s = ha = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (d) {
        throw Wl(o), this.#b() || this.discard(), d;
      }
    if (Ke = null, s.length > 0) {
      var l = Jn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (xr = null, ha = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, d] of this.#f)
        Kl(o, d);
      s.length > 0 && /** @type {unknown} */
      Ke.#_();
      return;
    }
    const c = this.#m();
    if (c) {
      this.#v(a), this.#v(r), c.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#o) o(this);
    this.#o.clear(), rs = this, Ws(a), Ws(r), rs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ke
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
    t.f ^= Nt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, c = (l & (on | zn)) !== 0, i = c && (l & Nt) !== 0, o = i || (l & Vt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        c ? s.f ^= Nt : (l & Mr) !== 0 ? r.push(s) : aa(s) && ((l & sn) !== 0 && this.#u.add(s), Pr(s));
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
  #x(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(a);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & zt) !== 0 && (a.f & (jt | _n)) === 0))
        for (const i of s) {
          var l = i.f;
          if ((l & zt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var c = (
              /** @type {Effect} */
              i
            );
            l & (Tr | sn) && !this.async_deriveds.has(c) && (this.#u.delete(c), St(c, jt), this.schedule(c));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), Ke = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      ql(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Ot && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Xn) === 0 && (this.current.set(t, [r, a]), pn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    Ke = this;
  }
  deactivate() {
    Ke = null, pn = null;
  }
  flush() {
    try {
      Ia = !0, Ke = this, this.#_();
    } finally {
      Ks = 0, as = null, xr = null, ha = null, Ia = !1, Ke = null, pn = null, lr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Br);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let _ = ja; _ !== null; _ = _.#t) {
      var t = _.id < this.id, r = [];
      for (const [g, [h, m]] of this.current) {
        if (_.current.has(g)) {
          var a = (
            /** @type {[any, boolean]} */
            _.current.get(g)[0]
          );
          if (t && h !== a)
            _.current.set(g, [h, m]);
          else
            continue;
        }
        r.push(g);
      }
      if (t)
        for (const [g, h] of this.async_deriveds) {
          const m = _.async_deriveds.get(g);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [..._.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        _.current.get(g)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var l = s.filter((g) => !this.current.has(g));
        if (l.length === 0)
          t && _.discard();
        else if (r.length > 0) {
          if (t)
            for (const g of this.#g)
              _.unskip_effect(g, (h) => {
                (h.f & (sn | Tr)) !== 0 ? _.schedule(h) : _.#v([h]);
              });
          _.activate();
          var c = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var o of r)
            Yl(o, l, c, i);
          i = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([g, h]) => {
            const m = this.current.get(g);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([g]) => g);
          if (d.length > 0)
            for (const g of this.#p)
              (g.f & (en | Vt | _a)) === 0 && ws(g, d, i) && ((g.f & (Tr | sn)) !== 0 ? (St(g, jt), _.schedule(g)) : _.#c.add(g));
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
    this.#d || (this.#d = !0, hn(() => {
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
    return (this.#i ??= Rl()).promise;
  }
  static ensure() {
    if (Ke === null) {
      const t = Ke = new Jn();
      !Ia && !Wr && hn(() => {
        t.#e || t.flush();
      });
    }
    return Ke;
  }
  apply() {
    {
      pn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (as = t, t.b?.is_pending && (t.f & (Mr | Aa | Pl)) !== 0 && (t.f & dr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (xr !== null && r === We && (Ze === null || (Ze.f & zt) === 0))
        return;
      if ((a & (zn | on)) !== 0) {
        if ((a & Nt) === 0)
          return;
        r.f ^= Nt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? ja = r : t.#t = r, r === null ? gr = t : r.#r = t, this.linked = !1;
    }
  }
}
function sc(e) {
  var t = Wr;
  Wr = !0;
  try {
    for (var r; ; ) {
      if (Hi(), Ke === null)
        return (
          /** @type {T} */
          r
        );
      Ke.flush();
    }
  } finally {
    Wr = t;
  }
}
function lc() {
  try {
    mi();
  } catch (e) {
    Gn(e, as);
  }
}
let Cn = null;
function Ws(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (en | Vt)) === 0 && aa(a) && (Cn = /* @__PURE__ */ new Set(), Pr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && to(a), Cn?.size > 0)) {
        lr.clear();
        for (const s of Cn) {
          if ((s.f & (en | Vt)) !== 0) continue;
          const l = [s];
          let c = s.parent;
          for (; c !== null; )
            Cn.has(c) && (Cn.delete(c), l.push(c)), c = c.parent;
          for (let i = l.length - 1; i >= 0; i--) {
            const o = l[i];
            (o.f & (en | Vt)) === 0 && Pr(o);
          }
        }
        Cn.clear();
      }
    }
    Cn = null;
  }
}
function Yl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & zt) !== 0 ? Yl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (Tr | sn)) !== 0 && (l & jt) === 0 && ws(s, t, a) && (St(s, jt), ys(
        /** @type {Effect} */
        s
      ));
    }
}
function ws(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ga.call(t, s))
        return !0;
      if ((s.f & zt) !== 0 && ws(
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
function ys(e) {
  Ke.schedule(e);
}
function Kl(e, t) {
  if (!((e.f & on) !== 0 && (e.f & Nt) !== 0)) {
    (e.f & jt) !== 0 ? t.d.push(e) : (e.f & _n) !== 0 && t.m.push(e), St(e, Nt);
    for (var r = e.first; r !== null; )
      Kl(r, t), r = r.next;
  }
}
function Wl(e) {
  St(e, Nt);
  for (var t = e.first; t !== null; )
    Wl(t), t = t.next;
}
let wa = /* @__PURE__ */ new Set();
const lr = /* @__PURE__ */ new Map();
let Gl = !1;
function ur(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Nl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const r = ur(e);
  return ao(r), r;
}
// @__NO_SIDE_EFFECTS__
function oc(e, t = !1, r = !0) {
  const a = ur(e);
  return t || (a.equals = jl), a;
}
function w(e, t, r = !1) {
  Ze !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!gn || (Ze.f & _a) !== 0) && Il() && (Ze.f & (zt | sn | Tr | _a)) !== 0 && (Tn === null || !Tn.has(e)) && ki();
  let a = r ? it(t) : t;
  return Rr(e, a, ha);
}
function Rr(e, t, r = null) {
  if (!e.equals(t)) {
    lr.set(e, Dn ? t : e.v);
    var a = Jn.ensure();
    if (a.capture(e, t), (e.f & zt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & jt) !== 0 && ms(s), pn === null && _s(s);
    }
    e.wv = lo(), Xl(e, jt, r), We !== null && (We.f & Nt) !== 0 && (We.f & (on | zn)) === 0 && (nn === null ? wc([e]) : nn.push(e)), !a.is_fork && wa.size > 0 && !Gl && ic();
  }
  return t;
}
function ic() {
  Gl = !1;
  for (const e of wa) {
    (e.f & Nt) !== 0 && St(e, _n);
    let t;
    try {
      t = aa(e);
    } catch {
      t = !0;
    }
    t && Pr(e);
  }
  wa.clear();
}
function cc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Gr(e) {
  w(e, e.v + 1);
}
function Xl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var c = a[l], i = c.f, o = (i & jt) === 0;
      if (o && St(c, t), (i & _a) !== 0)
        wa.add(
          /** @type {Effect} */
          c
        );
      else if ((i & zt) !== 0) {
        var d = (
          /** @type {Derived} */
          c
        );
        pn?.delete(d), (i & cr) === 0 && (i & ln && (We === null || (We.f & ba) === 0) && (c.f |= cr), Xl(d, _n, r));
      } else if (o) {
        var f = (
          /** @type {Effect} */
          c
        );
        (i & sn) !== 0 && Cn !== null && Cn.add(f), r !== null ? r.push(f) : ys(f);
      }
    }
}
function it(e) {
  if (typeof e != "object" || e === null || sr in e)
    return e;
  const t = Al(e);
  if (t !== ri && t !== ai)
    return e;
  var r = /* @__PURE__ */ new Map(), a = gs(e), s = /* @__PURE__ */ Z(0), l = ir, c = (i) => {
    if (ir === l)
      return i();
    var o = Ze, d = ir;
    cn(null), Vs(l);
    var f = i();
    return cn(o), Vs(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, o, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && yi();
        var f = r.get(o);
        return f === void 0 ? c(() => {
          var _ = /* @__PURE__ */ Z(d.value);
          return r.set(o, _), _;
        }) : w(f, d.value, !0), !0;
      },
      deleteProperty(i, o) {
        var d = r.get(o);
        if (d === void 0) {
          if (o in i) {
            const f = c(() => /* @__PURE__ */ Z(Ot));
            r.set(o, f), Gr(s);
          }
        } else
          w(d, Ot), Gr(s);
        return !0;
      },
      get(i, o, d) {
        if (o === sr)
          return e;
        var f = r.get(o), _ = o in i;
        if (f === void 0 && (!_ || Sr(i, o)?.writable) && (f = c(() => {
          var h = it(_ ? i[o] : Ot), m = /* @__PURE__ */ Z(h);
          return m;
        }), r.set(o, f)), f !== void 0) {
          var g = n(f);
          return g === Ot ? void 0 : g;
        }
        return Reflect.get(i, o, d);
      },
      getOwnPropertyDescriptor(i, o) {
        var d = Reflect.getOwnPropertyDescriptor(i, o);
        if (d && "value" in d) {
          var f = r.get(o);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = r.get(o), g = _?.v;
          if (_ !== void 0 && g !== Ot)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return d;
      },
      has(i, o) {
        if (o === sr)
          return !0;
        var d = r.get(o), f = d !== void 0 && d.v !== Ot || Reflect.has(i, o);
        if (d !== void 0 || We !== null && (!f || Sr(i, o)?.writable)) {
          d === void 0 && (d = c(() => {
            var g = f ? it(i[o]) : Ot, h = /* @__PURE__ */ Z(g);
            return h;
          }), r.set(o, d));
          var _ = n(d);
          if (_ === Ot)
            return !1;
        }
        return f;
      },
      set(i, o, d, f) {
        var _ = r.get(o), g = o in i;
        if (a && o === "length")
          for (var h = d; h < /** @type {Source<number>} */
          _.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? w(m, Ot) : h in i && (m = c(() => /* @__PURE__ */ Z(Ot)), r.set(h + "", m));
          }
        if (_ === void 0)
          (!g || Sr(i, o)?.writable) && (_ = c(() => /* @__PURE__ */ Z(void 0)), w(_, it(d)), r.set(o, _));
        else {
          g = _.v !== Ot;
          var y = c(() => it(d));
          w(_, y);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, o);
        if (p?.set && p.set.call(f, d), !g) {
          if (a && typeof o == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), T = Number(o);
            Number.isInteger(T) && T >= b.v && w(b, T + 1);
          }
          Gr(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var o = Reflect.ownKeys(i).filter((_) => {
          var g = r.get(_);
          return g === void 0 || g.v !== Ot;
        });
        for (var [d, f] of r)
          f.v !== Ot && !(d in i) && o.push(d);
        return o;
      },
      setPrototypeOf() {
        xi();
      }
    }
  );
}
function Gs(e) {
  try {
    if (e !== null && typeof e == "object" && sr in e)
      return e[sr];
  } catch {
  }
  return e;
}
function uc(e, t) {
  return Object.is(Gs(e), Gs(t));
}
var Xt, Vl, Jl, Ql;
function dc() {
  if (Xt === void 0) {
    Xt = window, Vl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Jl = Sr(t, "firstChild").get, Ql = Sr(t, "nextSibling").get, Us(e) && (e[es] = void 0, e[Cl] = null, e[ts] = void 0, e.__e = void 0), Us(r) && (r[ns] = void 0);
  }
}
function Fn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Ln(e) {
  return (
    /** @type {TemplateNode | null} */
    Jl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ta(e) {
  return (
    /** @type {TemplateNode | null} */
    Ql.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ Ln(e);
}
function qe(e, t = !1) {
  {
    var r = /* @__PURE__ */ Ln(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ta(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ta(a);
  return a;
}
function fc(e) {
  e.textContent = "";
}
function Zl() {
  return !1;
}
function vc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function hc(e) {
  We === null && (Ze === null && bi(), _i()), Dn && gi();
}
function pc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function qn(e, t) {
  var r = We;
  r !== null && (r.f & Vt) !== 0 && (e |= Vt);
  var a = {
    ctx: Yt,
    deps: null,
    nodes: null,
    f: e | jt | ln,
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
  Ke?.register_created_effect(a);
  var s = a;
  if ((e & Mr) !== 0)
    xr !== null ? xr.push(a) : Jn.ensure().schedule(a);
  else if (t !== null) {
    try {
      Pr(a);
    } catch (c) {
      throw Zt(a), c;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Lr) === 0 && (s = s.first, (e & sn) !== 0 && (e & Vn) !== 0 && s !== null && (s.f |= Vn));
  }
  if (s !== null && (s.parent = r, r !== null && pc(s, r), Ze !== null && (Ze.f & zt) !== 0 && (e & zn) === 0)) {
    var l = (
      /** @type {Derived} */
      Ze
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function xs() {
  return Ze !== null && !gn;
}
function na(e) {
  const t = qn(Aa, null);
  return St(t, Nt), t.teardown = e, t;
}
function Lt(e) {
  hc();
  var t = (
    /** @type {Effect} */
    We.f
  ), r = !Ze && (t & on) !== 0 && Yt !== null && !Yt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Yt
    );
    (a.e ??= []).push(e);
  } else
    return $l(e);
}
function $l(e) {
  return qn(Mr | ci, e);
}
function gc(e) {
  Jn.ensure();
  const t = qn(zn | Lr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? or(t, () => {
      Zt(t), a(void 0);
    }) : (Zt(t), a(void 0));
  });
}
function Nr(e) {
  return qn(Mr, e);
}
function _c(e) {
  return qn(Tr | Lr, e);
}
function Ra(e, t = 0) {
  return qn(Aa | t, e);
}
function F(e, t = [], r = [], a = []) {
  $i(a, t, r, (s) => {
    qn(Aa, () => {
      e(...s.map(n));
    });
  });
}
function ra(e, t = 0) {
  var r = qn(sn | t, e);
  return r;
}
function an(e) {
  return qn(on | Lr, e);
}
function eo(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Dn, a = Ze;
    Xs(!0), cn(null);
    try {
      t.call(null);
    } finally {
      Xs(r), cn(a);
    }
  }
}
function ks(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Rn(() => {
      s.abort(ea);
    });
    var a = r.next;
    (r.f & zn) !== 0 ? r.parent = null : Zt(r, t), r = a;
  }
}
function bc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & on) === 0 && Zt(t), t = r;
  }
}
function Zt(e, t = !0) {
  var r = !1;
  (t || (e.f & ii) !== 0) && e.nodes !== null && e.nodes.end !== null && (mc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= $a, ks(e, t && !r), Qr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  eo(e), e.f ^= $a, e.f |= en;
  var s = e.parent;
  s !== null && s.first !== null && to(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function mc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ta(e);
    e.remove(), e = r;
  }
}
function to(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function or(e, t, r = !0) {
  var a = [];
  no(e, a, !0);
  var s = () => {
    r && Zt(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var c = () => --l || s();
    for (var i of a)
      i.out(c);
  } else
    s();
}
function no(e, t, r) {
  if ((e.f & Vt) === 0) {
    e.f ^= Vt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & zn) === 0) {
        var c = (s.f & Vn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & on) !== 0 && (e.f & sn) !== 0;
        no(s, t, c ? r : !1);
      }
      s = l;
    }
  }
}
function ya(e) {
  ro(e, !0);
}
function ro(e, t) {
  if ((e.f & Vt) !== 0) {
    e.f ^= Vt, (e.f & Nt) === 0 && (St(e, jt), Jn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Vn) !== 0 || (r.f & on) !== 0;
      ro(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const c of l)
        (c.is_global || t) && c.in();
  }
}
function Ss(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ta(r);
      t.append(r), r = s;
    }
}
let pa = !1, Dn = !1;
function Xs(e) {
  Dn = e;
}
let Ze = null, gn = !1;
function cn(e) {
  Ze = e;
}
let We = null;
function Mn(e) {
  We = e;
}
let Tn = null;
function ao(e) {
  Ze !== null && (Tn ??= /* @__PURE__ */ new Set()).add(e);
}
let Qt = null, $t = 0, nn = null;
function wc(e) {
  nn = e;
}
let so = 1, rr = 0, ir = rr;
function Vs(e) {
  ir = e;
}
function lo() {
  return ++so;
}
function aa(e) {
  var t = e.f;
  if ((t & jt) !== 0)
    return !0;
  if (t & zt && (e.f &= ~cr), (t & _n) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (aa(
        /** @type {Derived} */
        l
      ) && Hl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & ln) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    pn === null && St(e, Nt);
  }
  return !1;
}
function oo(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(Tn !== null && Tn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & zt) !== 0 ? oo(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (r ? St(l, jt) : (l.f & Nt) !== 0 && St(l, _n), ys(
        /** @type {Effect} */
        l
      ));
    }
}
function io(e) {
  var t = Qt, r = $t, a = nn, s = Ze, l = Tn, c = Yt, i = gn, o = ir, d = e.f;
  Qt = /** @type {null | Value[]} */
  null, $t = 0, nn = null, Ze = (d & (on | zn)) === 0 ? e : null, Tn = null, Ar(e.ctx), gn = !1, ir = ++rr, e.ac !== null && (Rn(() => {
    e.ac.abort(ea);
  }), e.ac = null);
  try {
    e.f |= ba;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= dr;
    var g = e.deps, h = Ke?.is_fork;
    if (Qt !== null) {
      var m;
      if (h || Qr(e, $t), g !== null && $t > 0)
        for (g.length = $t + Qt.length, m = 0; m < Qt.length; m++)
          g[$t + m] = Qt[m];
      else
        e.deps = g = Qt;
      if (xs() && (e.f & ln) !== 0)
        for (m = $t; m < g.length; m++)
          (g[m].reactions ??= []).push(e);
    } else !h && g !== null && $t < g.length && (Qr(e, $t), g.length = $t);
    if (Il() && nn !== null && !gn && g !== null && (e.f & (zt | _n | jt)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      nn.length; m++)
        oo(
          nn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (rr++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = rr;
      if (t !== null)
        for (const y of t)
          y.rv = rr;
      nn !== null && (a === null ? a = nn : a.push(.../** @type {Source[]} */
      nn));
    }
    return (e.f & Xn) !== 0 && (e.f ^= Xn), _;
  } catch (y) {
    return zl(y);
  } finally {
    e.f ^= ba, Qt = t, $t = r, nn = a, Ze = s, Tn = l, Ar(c), gn = i, ir = o;
  }
}
function yc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = ei.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & zt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Qt === null || !ga.call(Qt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & ln) !== 0 && (l.f ^= ln, l.f &= ~cr), l.v !== Ot && _s(l), l.ac !== null && Rn(() => {
      l.ac.abort(ea), l.ac = null, St(l, jt);
    }), rc(l), Qr(l, 0);
  }
}
function Qr(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      yc(e, r[a]);
}
function Pr(e) {
  var t = e.f;
  if ((t & en) === 0) {
    St(e, Nt);
    var r = We, a = pa;
    We = e, pa = (t & (on | zn)) === 0;
    try {
      (t & (sn | Pl)) !== 0 ? bc(e) : ks(e), eo(e);
      var s = io(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = so;
      var l;
    } finally {
      pa = a, We = r;
    }
  }
}
async function xa() {
  await Promise.resolve(), sc();
}
function n(e) {
  var t = e.f, r = (t & zt) !== 0;
  if (Ze !== null && !gn) {
    var a = We !== null && (We.f & en) !== 0;
    if (!a && (Tn === null || !Tn.has(e))) {
      var s = Ze.deps;
      if ((Ze.f & ba) !== 0)
        e.rv < rr && (e.rv = rr, Qt === null && s !== null && s[$t] === e ? $t++ : Qt === null ? Qt = [e] : Qt.push(e));
      else {
        Ze.deps ??= [], ga.call(Ze.deps, e) || Ze.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Ze] : ga.call(l, Ze) || l.push(Ze);
      }
    }
  }
  if (Dn && lr.has(e))
    return lr.get(e);
  if (r) {
    var c = (
      /** @type {Derived} */
      e
    );
    if (Dn) {
      var i = c.v;
      return ((c.f & Nt) === 0 && c.reactions !== null || uo(c)) && (i = ms(c)), lr.set(c, i), i;
    }
    var o = (c.f & ln) === 0 && !gn && Ze !== null && (pa || (Ze.f & ln) !== 0), d = (c.f & dr) === 0;
    aa(c) && (o && (c.f |= ln), Hl(c)), o && !d && (Ul(c), co(c));
  }
  if (pn?.has(e))
    return pn.get(e);
  if ((e.f & Xn) !== 0)
    throw e.v;
  return e.v;
}
function co(e) {
  if (e.f |= ln, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & zt) !== 0 && (t.f & ln) === 0 && (Ul(
        /** @type {Derived} */
        t
      ), co(
        /** @type {Derived} */
        t
      ));
}
function uo(e) {
  if (e.v === Ot) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (lr.has(t) || (t.f & zt) !== 0 && uo(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Gt(e) {
  var t = gn;
  try {
    return gn = !0, e();
  } finally {
    gn = t;
  }
}
const xc = ["touchstart", "touchmove"];
function kc(e) {
  return xc.includes(e);
}
const Hr = Symbol("events"), fo = /* @__PURE__ */ new Set(), ss = /* @__PURE__ */ new Set();
function Sc(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || ls.call(t, l), !l.cancelBubble)
      return Rn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? hn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Ut(e, t, r, a, s) {
  var l = { capture: a, passive: s }, c = Sc(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && na(() => {
    t.removeEventListener(e, c, l);
  });
}
function $(e, t, r) {
  (t[Hr] ??= {})[e] = r;
}
function _t(e) {
  for (var t = 0; t < e.length; t++)
    fo.add(e[t]);
  for (var r of ss)
    r(e);
}
let Js = null;
function ls(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Js = e;
  var c = 0, i = Js === e && e[Hr];
  if (i) {
    var o = s.indexOf(i);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Hr] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    o <= d && (c = o);
  }
  if (l = /** @type {Element} */
  s[c] || e.target, l !== t) {
    ti(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || r;
      }
    });
    var f = Ze, _ = We;
    cn(null), Mn(null);
    try {
      for (var g, h = []; l !== null && l !== t; ) {
        try {
          var m = l[Hr]?.[a];
          m != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && m.call(l, e);
        } catch (y) {
          g ? h.push(y) : g = y;
        }
        if (e.cancelBubble) break;
        c++, l = c < s.length ? (
          /** @type {Element} */
          s[c]
        ) : null;
      }
      if (g) {
        for (let y of h)
          queueMicrotask(() => {
            throw y;
          });
        throw g;
      }
    } finally {
      e[Hr] = t, delete e.currentTarget, cn(f), Mn(_);
    }
  }
}
const Ec = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Tc(e) {
  return (
    /** @type {string} */
    Ec?.createHTML(e) ?? e
  );
}
function vo(e) {
  var t = vc("template");
  return t.innerHTML = Tc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Cr(e, t) {
  var r = (
    /** @type {Effect} */
    We
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & Ll) !== 0, a = (t & Ii) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = vo(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Ln(s)));
    var c = (
      /** @type {TemplateNode} */
      a || Vl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ln(c)
      ), o = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      Cr(i, o);
    } else
      Cr(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Mc(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Ll) !== 0, l = `<${r}>${a ? e : "<!>" + e}</${r}>`, c;
  return () => {
    if (!c) {
      var i = (
        /** @type {DocumentFragment} */
        vo(l)
      ), o = (
        /** @type {Element} */
        /* @__PURE__ */ Ln(i)
      );
      if (s)
        for (c = document.createDocumentFragment(); /* @__PURE__ */ Ln(o); )
          c.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ln(o)
          );
      else
        c = /** @type {Element} */
        /* @__PURE__ */ Ln(o);
    }
    var d = (
      /** @type {TemplateNode} */
      c.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ln(d)
      ), _ = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Cr(f, _);
    } else
      Cr(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function ho(e, t) {
  return /* @__PURE__ */ Mc(e, t, "svg");
}
function Sn(e = "") {
  {
    var t = Fn(e + "");
    return Cr(t, t), t;
  }
}
function En() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Fn();
  return e.append(t, r), Cr(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let os = !0;
function S(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[ns] ??= e.nodeValue) && (e[ns] = r, e.nodeValue = `${r}`);
}
function Ac(e, t) {
  return Rc(e, t);
}
const ca = /* @__PURE__ */ new Map();
function Rc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: c = !0, transformError: i }) {
  dc();
  var o = void 0, d = gc(() => {
    var f = r ?? t.appendChild(Fn());
    Qi(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        dt({});
        var m = (
          /** @type {ComponentContext} */
          Yt
        );
        l && (m.c = l), s && (a.$$events = s), os = c, o = e(h, a) || {}, os = !0, ft();
      },
      i
    );
    var _ = /* @__PURE__ */ new Set(), g = (h) => {
      for (var m = 0; m < h.length; m++) {
        var y = h[m];
        if (!_.has(y)) {
          _.add(y);
          var p = kc(y);
          for (const R of [t, document]) {
            var b = ca.get(R);
            b === void 0 && (b = /* @__PURE__ */ new Map(), ca.set(R, b));
            var T = b.get(y);
            T === void 0 ? (R.addEventListener(y, ls, { passive: p }), b.set(y, 1)) : b.set(y, T + 1);
          }
        }
      }
    };
    return g(Ma(fo)), ss.add(g), () => {
      for (var h of _)
        for (const p of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ca.get(p)
          ), y = (
            /** @type {number} */
            m.get(h)
          );
          --y == 0 ? (p.removeEventListener(h, ls), m.delete(h), m.size === 0 && ca.delete(p)) : m.set(h, y);
        }
      ss.delete(g), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return Pc.set(o, d), o;
}
let Pc = /* @__PURE__ */ new WeakMap();
class Es {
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
        ya(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ya(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, c] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const i = this.#t.get(c);
        i && (Zt(i.effect), this.#t.delete(c));
      }
      for (const [l, c] of this.#r) {
        if (l === r || this.#o.has(l)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            Ss(c, d), d.append(Fn()), this.#t.set(l, { effect: c, fragment: d });
          } else
            Zt(c);
          this.#o.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#o.add(l), or(c, i, !1)) : i();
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
      r.includes(a) || (Zt(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      Ke
    ), s = Zl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), c = Fn();
        l.append(c), this.#t.set(t, {
          effect: an(() => r(c)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          an(() => r(this.anchor))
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
function J(e, t, r = !1) {
  var a = new Es(e), s = r ? Vn : 0;
  function l(c, i) {
    a.ensure(c, i);
  }
  ra(() => {
    var c = !1;
    t((i, o = 0) => {
      c = !0, l(o, i);
    }), c || l(-1, null);
  }, s);
}
const Cc = Symbol("NaN");
function po(e, t, r) {
  var a = new Es(e);
  ra(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Cc), a.ensure(s, r);
  });
}
function Nn(e, t) {
  return t;
}
function Oc(e, t, r) {
  for (var a = [], s = t.length, l, c = t.length, i = 0; i < s; i++) {
    let _ = t[i];
    or(
      _,
      () => {
        if (l) {
          if (l.pending.delete(_), l.done.add(_), l.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            is(e, Ma(l.done)), g.delete(l), g.size === 0 && (e.outrogroups = null);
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
      fc(f), f.append(d), e.items.clear();
    }
    is(e, t, !o);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function is(e, t, r = !0) {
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
      l.f |= kn;
      const c = document.createDocumentFragment();
      Ss(l, c);
    } else
      Zt(t[s], r);
  }
}
var Qs;
function tt(e, t, r, a, s, l = null) {
  var c = e, i = /* @__PURE__ */ new Map(), o = (t & Ol) !== 0;
  if (o) {
    var d = (
      /** @type {Element} */
      e
    );
    c = d.appendChild(Fn());
  }
  var f = null, _ = /* @__PURE__ */ bs(() => {
    var R = r();
    return (
      /** @type {V[]} */
      gs(R) ? R : R == null ? [] : Ma(R)
    );
  }), g, h = /* @__PURE__ */ new Map(), m = !0;
  function y(R) {
    (T.effect.f & en) === 0 && (T.pending.delete(R), T.fallback = f, Lc(T, g, c, t, a), f !== null && (g.length === 0 ? (f.f & kn) === 0 ? ya(f) : (f.f ^= kn, Ur(f, null, c)) : or(f, () => {
      f = null;
    })));
  }
  function p(R) {
    T.pending.delete(R);
  }
  var b = ra(() => {
    g = /** @type {V[]} */
    n(_);
    for (var R = g.length, P = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Ke
    ), K = Zl(), ne = 0; ne < R; ne += 1) {
      var re = g[ne], z = a(re, ne), C = m ? null : i.get(z);
      C ? (C.v && Rr(C.v, re), C.i && Rr(C.i, ne), K && N.unskip_effect(C.e)) : (C = Nc(
        i,
        m ? c : Qs ??= Fn(),
        re,
        z,
        ne,
        s,
        t,
        r
      ), m || (C.e.f |= kn), i.set(z, C)), P.add(z);
    }
    if (R === 0 && l && !f && (m ? f = an(() => l(c)) : (f = an(() => l(Qs ??= Fn())), f.f |= kn)), R > P.size && pi(), !m)
      if (h.set(N, P), K) {
        for (const [D, q] of i)
          P.has(D) || N.skip_effect(q.e);
        N.oncommit(y), N.ondiscard(p);
      } else
        y(N);
    n(_);
  }), T = { effect: b, items: i, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function zr(e) {
  for (; e !== null && (e.f & on) === 0; )
    e = e.next;
  return e;
}
function Lc(e, t, r, a, s) {
  var l = (a & Mi) !== 0, c = t.length, i = e.items, o = zr(e.effect.first), d, f = null, _, g = [], h = [], m, y, p, b;
  if (l)
    for (b = 0; b < c; b += 1)
      m = t[b], y = s(m, b), p = /** @type {EachItem} */
      i.get(y).e, (p.f & kn) === 0 && (p.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(p));
  for (b = 0; b < c; b += 1) {
    if (m = t[b], y = s(m, b), p = /** @type {EachItem} */
    i.get(y).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & Vt) !== 0 && (ya(p), l && (p.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & kn) !== 0)
      if (p.f ^= kn, p === o)
        Ur(p, null, r);
      else {
        var T = f ? f.next : o;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Wn(e, f, p), Wn(e, p, T), Ur(p, T, r), f = p, g = [], h = [], o = zr(f.next);
        continue;
      }
    if (p !== o) {
      if (d !== void 0 && d.has(p)) {
        if (g.length < h.length) {
          var R = h[0], P;
          f = R.prev;
          var N = g[0], K = g[g.length - 1];
          for (P = 0; P < g.length; P += 1)
            Ur(g[P], R, r);
          for (P = 0; P < h.length; P += 1)
            d.delete(h[P]);
          Wn(e, N.prev, K.next), Wn(e, f, N), Wn(e, K, R), o = R, f = K, b -= 1, g = [], h = [];
        } else
          d.delete(p), Ur(p, o, r), Wn(e, p.prev, p.next), Wn(e, p, f === null ? e.effect.first : f.next), Wn(e, f, p), f = p;
        continue;
      }
      for (g = [], h = []; o !== null && o !== p; )
        (d ??= /* @__PURE__ */ new Set()).add(o), h.push(o), o = zr(o.next);
      if (o === null)
        continue;
    }
    (p.f & kn) === 0 && g.push(p), f = p, o = zr(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (is(e, Ma(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var ne = [];
    if (d !== void 0)
      for (p of d)
        (p.f & Vt) === 0 && ne.push(p);
    for (; o !== null; )
      (o.f & Vt) === 0 && o !== e.fallback && ne.push(o), o = zr(o.next);
    var re = ne.length;
    if (re > 0) {
      var z = (a & Ol) !== 0 && c === 0 ? r : null;
      if (l) {
        for (b = 0; b < re; b += 1)
          ne[b].nodes?.a?.measure();
        for (b = 0; b < re; b += 1)
          ne[b].nodes?.a?.fix();
      }
      Oc(e, ne, z);
    }
  }
  l && hn(() => {
    if (_ !== void 0)
      for (p of _)
        p.nodes?.a?.apply();
  });
}
function Nc(e, t, r, a, s, l, c, i) {
  var o = (c & Ei) !== 0 ? (c & Ai) === 0 ? /* @__PURE__ */ oc(r, !1, !1) : ur(r) : null, d = (c & Ti) !== 0 ? ur(s) : null;
  return {
    v: o,
    i: d,
    e: an(() => (l(t, o ?? r, d ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function Ur(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & kn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ta(a)
      );
      if (l.before(a), a === s)
        return;
      a = c;
    }
}
function Wn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ts(e, t, ...r) {
  var a = new Es(e);
  ra(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
  }, Vn);
}
const jc = () => performance.now(), jn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => jc(),
  tasks: /* @__PURE__ */ new Set()
};
function go() {
  const e = jn.now();
  jn.tasks.forEach((t) => {
    t.c(e) || (jn.tasks.delete(t), t.f());
  }), jn.tasks.size !== 0 && jn.tick(go);
}
function Ic(e) {
  let t;
  return jn.tasks.size === 0 && jn.tick(go), {
    promise: new Promise((r) => {
      jn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      jn.tasks.delete(t);
    }
  };
}
function ua(e, t) {
  Rn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Fc(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Zs(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const c = Fc(s.trim());
    t[c] = l.trim();
  }
  return t;
}
const zc = (e) => e;
function ka(e, t, r, a) {
  var s = (e & Li) !== 0, l = (e & Ni) !== 0, c = s && l, i = (e & ji) !== 0, o = c ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, g, h;
  function m() {
    return Rn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var y = {
    is_global: i,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || g?.abort(), g = cs(
        t,
        m(),
        h,
        1,
        () => {
          ua(t, "introstart");
        },
        () => {
          ua(t, "introend"), g?.abort(), g = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(R) {
      if (!l) {
        R?.(), d = void 0;
        return;
      }
      t.inert = !0, h = cs(
        t,
        m(),
        g,
        0,
        () => {
          ua(t, "outrostart");
        },
        () => {
          ua(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      g?.abort(), h?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    We
  );
  if ((p.nodes.t ??= []).push(y), s && os) {
    var b = i;
    if (!b) {
      for (var T = (
        /** @type {Effect | null} */
        p.parent
      ); T && (T.f & Vn) !== 0; )
        for (; (T = T.parent) && (T.f & sn) === 0; )
          ;
      b = !T || (T.f & dr) !== 0;
    }
    b && Nr(() => {
      Gt(() => y.in());
    });
  }
}
function cs(e, t, r, a, s, l) {
  var c = a === 1;
  if (si(t)) {
    var i, o = !1;
    return hn(() => {
      if (!o) {
        var b = t({ direction: c ? "in" : "out" });
        i = cs(e, b, r, a, s, l);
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
      abort: xn,
      deactivate: xn,
      reset: xn,
      t: () => a
    };
  const { delay: d = 0, css: f, tick: _, easing: g = zc } = t;
  var h = [];
  if (c && r === void 0 && (_ && _(0, 1), f)) {
    var m = Zs(f(0, 1));
    h.push(m, m);
  }
  var y = () => 1 - a, p = e.animate(h, { duration: d, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var b = r?.t() ?? 1 - a;
    r?.abort();
    var T = a - b, R = (
      /** @type {number} */
      t.duration * Math.abs(T)
    ), P = [];
    if (R > 0) {
      var N = !1;
      if (f)
        for (var K = Math.ceil(R / 16.666666666666668), ne = 0; ne <= K; ne += 1) {
          var re = b + T * g(ne / K), z = Zs(f(re, 1 - re));
          P.push(z), N ||= z.overflow === "hidden";
        }
      N && (e.style.overflow = "hidden"), y = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return b + T * g(C / R);
      }, _ && Ic(() => {
        if (p.playState !== "running") return !1;
        var C = y();
        return _(C, 1 - C), !0;
      });
    }
    p = e.animate(P, { duration: R, fill: "forwards" }), p.onfinish = () => {
      y = () => a, _?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = xn);
    },
    deactivate: () => {
      l = xn;
    },
    reset: () => {
      a === 0 && _?.(1, 0);
    },
    t: () => y()
  };
}
function bn(e, t, r) {
  Nr(() => {
    var a = Gt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function _o(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = _o(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Dc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = _o(e)) && (a && (a += " "), a += t);
  return a;
}
function qc(e) {
  return typeof e == "object" ? Dc(e) : e ?? "";
}
const $s = [...` 	
\r\f \v\uFEFF`];
function Bc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, c = 0; (c = a.indexOf(s, c)) >= 0; ) {
          var i = c + l;
          (c === 0 || $s.includes(a[c - 1])) && (i === a.length || $s.includes(a[i])) ? a = (c === 0 ? "" : a.substring(0, c)) + a.substring(i + 1) : c = i;
        }
  }
  return a === "" ? null : a;
}
function el(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + r);
  }
  return a;
}
function Hc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += el(a)), s && (r += el(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, t, r, a, s, l) {
  var c = (
    /** @type {any} */
    e[es]
  );
  if (c !== r || c === void 0) {
    var i = Bc(r, a, l);
    i == null ? e.removeAttribute("class") : e.className = i, e[es] = r;
  } else if (l && s !== l)
    for (var o in l) {
      var d = !!l[o];
      (s == null || d !== !!s[o]) && e.classList.toggle(o, d);
    }
  return l;
}
function Fa(e, t = {}, r, a) {
  for (var s in r) {
    var l = r[s];
    t[s] !== l && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function Tt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ts]
  );
  if (s !== t) {
    var l = Hc(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[ts] = t;
  } else a && (Array.isArray(a) ? (Fa(e, r?.[0], a[0]), Fa(e, r?.[1], a[1], "important")) : Fa(e, r, a));
  return a;
}
function Yr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!gs(t))
      return Di();
    for (var a of e.options)
      a.selected = t.includes(tl(a));
    return;
  }
  for (a of e.options) {
    var s = tl(a);
    if (uc(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function da(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Yr(e, e.__value);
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
  }), na(() => {
    t.disconnect();
  });
}
function tl(e) {
  return "__value" in e ? e.__value : e.value;
}
const Uc = Symbol("is custom element"), Yc = Symbol("is html"), Kc = fi ? "progress" : "PROGRESS";
function mr(e, t) {
  var r = Ms(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Kc) || (e.value = t ?? "");
}
function Wc(e, t) {
  var r = Ms(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Me(e, t, r, a) {
  var s = Ms(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[di] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Gc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Ms(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Cl] ??= {
      [Uc]: e.nodeName.includes("-"),
      [Yc]: e.namespaceURI === Fi
    }
  );
}
var nl = /* @__PURE__ */ new Map();
function Gc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = nl.get(t);
  if (r) return r;
  nl.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = ni(s);
    for (var c in a)
      a[c].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.push(c);
    s = Al(s);
  }
  return r;
}
function bo(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Xi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = za(e) ? Da(l) : l, r(l), Ke !== null && a.add(Ke), await xa(), l !== (l = t())) {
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
  Gt(t) == null && e.value && (r(za(e) ? Da(e.value) : e.value), Ke !== null && a.add(Ke)), Ra(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Ke
      );
      if (a.has(l))
        return;
    }
    za(e) && s === Da(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function za(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Da(e) {
  return e === "" ? null : +e;
}
class As {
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
          As.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Xc = /* @__PURE__ */ new As({
  box: "border-box"
});
function Zr(e, t, r) {
  var a = Xc.observe(e, () => r(e[t]));
  Nr(() => (Gt(() => r(e[t])), a));
}
function qa(e, t) {
  return e === t || e?.[sr] === t;
}
function An(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Yt.r
  ), l = (
    /** @type {Effect} */
    We
  );
  return Nr(() => {
    var c, i;
    return Ra(() => {
      c = i, i = [], Gt(() => {
        qa(r(...i), e) || (t(e, ...i), c && qa(r(...c), e) && t(null, ...c));
      });
    }), () => {
      let o = l;
      for (; o !== s && o.parent !== null && o.parent.f & $a; )
        o = o.parent;
      const d = () => {
        i && qa(r(...i), e) && t(null, ...i);
      }, f = o.teardown;
      o.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Vc(e, t, r = t) {
  var a = e === "x", s = () => Rn(() => {
    l = !0, clearTimeout(c), c = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, c, i = () => {
    l = !1;
  }, o = !0;
  Ra(() => {
    var d = t();
    o ? o = !1 : !l && d != null && (l = !0, clearTimeout(c), scrollTo(window.scrollX, d), c = setTimeout(i, 100));
  }), Nr(s), na(() => {
    removeEventListener("scroll", s);
  });
}
function mo(e, t) {
  Gi(window, ["resize"], () => Rn(() => t(window[e])));
}
function oe(e, t, r, a) {
  var s = !0, l = (r & Ci) !== 0, c = (r & Oi) !== 0, i = (
    /** @type {V} */
    a
  ), o = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => c && s ? (d ??= /* @__PURE__ */ Jr(
    /** @type {() => V} */
    a
  ), n(d)) : (o && (o = !1, i = c ? Gt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let _;
  if (l) {
    var g = sr in e || ui in e;
    _ = Sr(e, t)?.set ?? (g && t in e ? (P) => e[t] = P : void 0);
  }
  var h, m = !1;
  l ? [h, m] = Yi(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), _ && (wi(), _(h)));
  var y;
  if (y = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? f() : (o = !0, P);
  }, (r & Pi) === 0)
    return y;
  if (_) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, N) {
        return arguments.length > 0 ? ((!N || p || m) && _(N ? y() : P), P) : y();
      })
    );
  }
  var b = !1, T = ((r & Ri) !== 0 ? Jr : bs)(() => (b = !1, y()));
  l && n(T);
  var R = (
    /** @type {Effect} */
    We
  );
  return (
    /** @type {() => V} */
    (function(P, N) {
      if (arguments.length > 0) {
        const K = N ? n(T) : l ? it(P) : P;
        return w(T, K), b = !0, i !== void 0 && (i = K), P;
      }
      return Dn && b || (R.f & en) !== 0 ? T.v : n(T);
    })
  );
}
function un(e) {
  Yt === null && vi(), Lt(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Jc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Jc);
function Qc(e) {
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
async function yn(e, t = {}) {
  const r = await fetch(e + Qc(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Qn(e, t) {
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
function rl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const yt = {
  // --- reads
  photos: (e) => yn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => yn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => yn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => yn("/api/triage/counts", { ...rl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => yn("/api/triage/files"),
  screen: (e, t = {}) => yn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => yn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => yn("/api/triage/page", { ...rl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => yn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Qn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Qn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Qn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Qn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Qn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Qn("/api/reveal", { id: e }),
  revealOrigin: (e) => Qn("/api/reveal", { origin: e }),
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
  rebuildStatus: () => yn("/api/triage/rebuild")
};
function Zc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function $c(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const al = ["B", "KB", "MB", "GB", "TB"];
function qt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < al.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${al[r]}`;
}
function Ve(e) {
  return (Number(e) || 0).toLocaleString();
}
function Xr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function Pn(e, t) {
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
const sl = 2e3, rn = {
  status: () => Pn(""),
  drives: () => Pn("/drives"),
  shots: () => Pn("/shots"),
  pick: () => Pn("/pick", {}),
  scan: (e) => Pn("/scan", e === void 0 ? {} : { source: e }),
  add: () => Pn("/add", {}),
  stop: () => Pn("/stop", {}),
  drop: () => Pn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += sl)
      await Pn("/choose", { [e]: t.slice(r, r + sl) });
  }
}, wo = (e) => `/api/import/t/${e.s}.webp`, ll = (e) => `/api/import/p/${e.s}.webp`, eu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Sa = (e) => eu[e.hint], yo = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", us = (e) => e ? Xr(e) : "No reliable date";
function tu(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const er = (e, t, r = t + "s") => `${Ve(e)} ${e === 1 ? t : r}`, ds = (e, t) => [e && er(e, "photo"), t && er(t, "video")].filter(Boolean).join(" and ");
var _r = /* @__PURE__ */ M('<li class="svelte-7wjaef"> </li>'), nu = /* @__PURE__ */ M(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), ru = /* @__PURE__ */ M(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), au = /* @__PURE__ */ M('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), su = /* @__PURE__ */ M('<p class="why svelte-7wjaef"> </p>'), lu = /* @__PURE__ */ M('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), ou = /* @__PURE__ */ M('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function iu(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ B(() => t.batch.summary), a = /* @__PURE__ */ B(() => ds(n(r).photos, n(r).videos)), s = /* @__PURE__ */ B(() => Object.values(n(r).other).reduce((I, W) => I + W, 0)), l = /* @__PURE__ */ B(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var c = ou(), i = u(c), o = u(i), d = v(i, 2), f = u(d);
  {
    var _ = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} copied into the library and checked`), [() => qt(n(r).bytes)]), x(I, W);
    };
    J(f, (I) => {
      n(r).bytes && I(_);
    });
  }
  var g = v(f, 2);
  {
    var h = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} turned down, and remembered for next time`), [() => Ve(n(r).discarded)]), x(I, W);
    };
    J(g, (I) => {
      n(r).discarded && I(h);
    });
  }
  var m = v(g, 2);
  {
    var y = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} already in the library`), [() => er(n(r).library, "file was", "files were")]), x(I, W);
    };
    J(m, (I) => {
      n(r).library && I(y);
    });
  }
  var p = v(m, 2);
  {
    var b = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} you turned down before`), [() => er(n(r).turned_down, "file", "files")]), x(I, W);
    };
    J(p, (I) => {
      n(r).turned_down && I(b);
    });
  }
  var T = v(p, 2);
  {
    var R = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} of another here`), [
        () => er(n(r).repeats, "file was a repeat", "files were repeats")
      ]), x(I, W);
    };
    J(T, (I) => {
      n(r).repeats && I(R);
    });
  }
  var P = v(T, 2);
  {
    var N = (I) => {
      var W = _r(), G = u(W);
      F((ae) => S(G, `${ae ?? ""} (${n(l) ?? ""})`), [
        () => er(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), x(I, W);
    };
    J(P, (I) => {
      n(s) && I(N);
    });
  }
  var K = v(d, 2);
  {
    var ne = (I) => {
      var W = nu(), G = v(u(W), 2), ae = u(G);
      F(() => S(ae, t.batch.source)), x(I, W);
    }, re = (I) => {
      var W = ru(), G = v(u(W), 2), ae = u(G);
      F(() => S(ae, t.batch.source)), x(I, W);
    }, z = (I) => {
      var W = lu(), G = qe(W), ae = v(u(G)), pe = v(ae), he = u(pe), be = v(pe), fe = v(G, 2), A = u(fe);
      tt(A, 17, () => n(r).problems, (Q) => Q.name + Q.why, (Q, ve) => {
        var Y = au(), ie = u(Y), Se = u(ie), Te = v(ie, 2), de = u(Te);
        F(() => {
          S(Se, n(ve).name), S(de, n(ve).why);
        }), x(Q, Y);
      });
      var U = v(A, 2);
      {
        var H = (Q) => {
          var ve = su(), Y = u(ve);
          F((ie) => S(Y, `and ${ie ?? ""} more`), [
            () => Ve(n(r).problem_count - n(r).problems.length)
          ]), x(Q, ve);
        };
        J(U, (Q) => {
          n(r).problem_count > n(r).problems.length && Q(H);
        });
      }
      F(
        (Q) => {
          S(ae, ` ${Q ?? ""} in `), S(he, t.batch.source), S(be, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => er(n(r).problem_count, "file")]
      ), x(I, W);
    };
    J(K, (I) => {
      n(r).complete ? I(ne) : n(r).checked ? I(z, -1) : I(re, 1);
    });
  }
  var C = v(K, 2), D = u(C), q = v(D, 2);
  F(() => S(o, n(a) ? `${n(a)} added` : "Nothing new was added")), $("click", D, function(...I) {
    t.onread?.apply(this, I);
  }), $("click", q, function(...I) {
    t.onread?.apply(this, I);
  }), x(e, c), ft();
}
_t(["click"]);
const fs = "http://www.w3.org/2000/svg", tr = {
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
}, In = {
  ...tr,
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
}, cu = [
  { dark: "tint", light: "tintLight", base: tr },
  { dark: "sheet", light: "sheetLight", base: In },
  { dark: "control", light: "controlLight", base: In },
  { dark: "ink", light: "inkLight", base: In },
  { dark: "tally", light: "tallyLight", base: In },
  { dark: "tallyInk", light: "tallyInkLight", base: In }
], vs = /* @__PURE__ */ new Set();
let vn = { ...In };
function uu() {
  return vn;
}
function Ba(e) {
  vn = vu(e), Rs();
  for (const t of vs) t(vn);
  return vn;
}
function du(e) {
  return vs.add(e), () => vs.delete(e);
}
function Kr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function fu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Ft(Kr(e.r, t.r), 0, 255),
    g: Ft(Kr(e.g, t.g), 0, 255),
    b: Ft(Kr(e.b, t.b), 0, 255),
    a: Ft(Kr(e.a, t.a), 0, 1)
  };
}
function vu(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(In))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = fu(t[a], s) : r[a] = Kr(t[a], s);
  return r;
}
function tn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${kt(a, 3)})`;
}
function kt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function ol(e, t) {
  const r = 0.4 + Ft(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Ft(t, 0, 100) / 100) };
}
function il(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Ft(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Ft(l ** (0.1 + Ft(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const hu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function pu(e, t, r) {
  const a = Ft(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, c = Math.min(r.shapeRadius, s, l), i = s - c, o = l - c, d = 8, f = [];
  for (let h = 0; h <= d; h++) {
    const m = h / d * (Math.PI / 2);
    f.push([c * Math.cos(m) ** (2 / a), c * Math.sin(m) ** (2 / a)]);
  }
  const _ = [], g = (h, m, y, p) => {
    let b = Math.atan2(h, -m);
    b < 0 && (b += Math.PI * 2);
    let T = Math.atan2(p, y);
    T < 0 && (T += Math.PI * 2);
    const R = kt(il(T, r), 3);
    _.push(`rgba(255, 255, 255, ${R}) ${kt(b / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -l, 0, 1);
  for (const [h, m, y] of hu)
    for (let p = 0; p <= d; p++) {
      const [b, T] = f[y ? d - p : p];
      g(h * (i + b), m * (o + T), h * b ** (a - 1), -m * T ** (a - 1));
    }
  return _.push(`rgba(255, 255, 255, ${kt(il(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function Rs() {
  const e = vn, t = document.documentElement.style, r = ol(e.refFresnelRange, e.refFresnelHardness), a = ol(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${kt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${kt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", tn(e.tint)), t.setProperty("--glass-tint-light", tn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", tn(e.sheet)), t.setProperty("--glass-tint-sheet-light", tn(e.sheetLight)), t.setProperty("--glass-ctl-dark", tn(e.control)), t.setProperty("--glass-ctl-light", tn(e.controlLight)), t.setProperty("--glass-text-dark", tn(e.ink)), t.setProperty("--glass-text-light", tn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", tn(e.tally)), t.setProperty("--glass-tint-tally-light", tn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", tn(e.tallyInk)), t.setProperty("--glass-text-tally-light", tn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${kt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${kt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${kt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${kt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${kt(e.shadowX)}px ${kt(-e.shadowY)}px ${kt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(kt(Ft(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${kt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(kt(Math.log2(Ft(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${kt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${kt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${kt(Ft(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${kt(a.width)}px`), t.setProperty("--glass-glare-blur", `${kt(a.blur)}px`);
}
function Ft(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function gu(e, t, r, a, s, l) {
  const c = Math.abs(e) - r + s, i = Math.abs(t) - a + s, o = Math.max(c, 0), d = Math.max(i, 0), f = l === 2 ? Math.hypot(o, d) : (o ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(c, i), 0) + f - s;
}
function _u(e, t, r) {
  const a = e / 2, s = t / 2, l = Ft(r.shapeRoundness, 2, 7), c = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), d = (g, h) => gu(g - a, h - s, a, s, c, l), f = 256, _ = new Float32Array(f + 1);
  for (let g = 0; g <= f; g++) {
    const h = 1 - g / f, m = Math.asin(Ft(h * h, 0, 1)), y = Math.asin(Ft(Math.sin(m) / o, 0, 1));
    _[g] = Math.tan(m - y) * i;
  }
  return (g, h) => {
    const m = -d(g, h);
    if (m < 0 || m >= i) return null;
    const y = _[Math.round(m / i * f)];
    if (y === 0) return null;
    const p = 0.75, b = d(g + p, h) - d(g - p, h), T = d(g, h + p) - d(g, h - p), R = Math.hypot(b, T);
    if (R === 0) return null;
    const P = -y / R;
    return { dx: b * P, dy: T * P };
  };
}
function bu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), c = l.data, i = e * t, o = new Float32Array(i), d = new Float32Array(i);
  let f = 0;
  for (let g = 0; g < t; g++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, g + 0.5);
      if (!m) continue;
      const y = g * e + h;
      o[y] = m.dx, d[y] = m.dy;
      const p = Math.hypot(m.dx, m.dy);
      p > f && (f = p);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let g = 0; g < i; g++) {
    const h = g * 4;
    c[h] = 128 + Ft(Math.round(o[g] * _), -127, 127), c[h + 1] = 128 + Ft(Math.round(d[g] * _), -127, 127), c[h + 2] = 128, c[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Ha = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ua(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${kt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Dr = null, mu = 0;
function wu() {
  if (Dr) return Dr;
  const e = document.createElementNS(fs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Dr = document.createElementNS(fs, "defs"), e.appendChild(Dr), document.body.appendChild(e), Dr;
}
function mn(e) {
  const t = `glass-refract-${++mu}`, r = document.createElementNS(fs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), wu().appendChild(r);
  let a = 0, s = 0, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", vn.blurEdge ? "" : d), e.style.setProperty("--glass-post", vn.blurEdge ? d : "");
  }
  function _() {
    const b = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return b.endsWith("px") ? { ...vn, shapeRadius: Number.parseFloat(b) } : vn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", pu(a, s, _()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const b = _(), T = bu(a, s, _u(a, s, b)), R = b.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Ua(T.scale * (1 + R), Ha[0], "r") + Ua(T.scale, Ha[1], "g") + Ua(T.scale * (1 - R), Ha[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), o = i.map((P) => vn[P]).join(" ");
  }
  function m() {
    c || (c = requestAnimationFrame(() => {
      c = 0, h();
    }));
  }
  const y = new ResizeObserver(([b]) => {
    const T = b.borderBoxSize?.[0], R = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(b.contentRect.width), h: Math.round(b.contentRect.height) };
    R.w === a && R.h === s || (a = R.w, s = R.h, g(), m());
  });
  y.observe(e);
  const p = du(() => {
    g(), i.map((b) => vn[b]).join(" ") !== o ? m() : f();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), p(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const yu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function xo(e) {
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
  const l = qr(s), c = l.indexOf(t);
  let i;
  if (e.key === "Home") i = l[0];
  else if (e.key === "End") i = l[l.length - 1];
  else {
    const [o, d] = yu[e.key] ?? [];
    if (!o) return;
    const f = t.closest("[data-row]");
    if (f && o === "x") i = qr(f)[qr(f).indexOf(t) + d];
    else if (f) {
      const _ = qr(f);
      i = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = l[c + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], g = _[_.indexOf(s) + d], h = g ? qr(g) : [];
      i = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function qr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ea(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var xu = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ku = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ko(e, t) {
  dt(t, !0);
  let r = oe(t, "items", 19, () => []), a = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(0), c = /* @__PURE__ */ Z(0);
  Lt(() => {
    w(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(c, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var o = ku();
  Ut("pointerdown", Xt, (f) => n(s) && !n(s).contains(f.target) && a()()), Ut("scroll", Xt, () => a()()), Ut("blur", Xt, () => a()()), Ut("keydown", Xt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  tt(o, 21, r, (f) => f.label, (f, _) => {
    var g = xu(), h = u(g), m = u(h);
    F(() => S(m, n(_).label)), $("click", g, () => i(n(_))), x(f, g);
  }), An(o, (f) => w(s, f), () => n(s)), bn(o, (f) => mn?.(f)), F(() => d = Tt(o, "", d, { left: `${n(l) ?? ""}px`, top: `${n(c) ?? ""}px` })), $("keydown", o, function(...f) {
    xo?.apply(this, f);
  }), $("contextmenu", o, (f) => f.preventDefault()), ka(1, o, () => Ea, () => ({ duration: 140 })), ka(2, o, () => Ea, () => ({ duration: 90 })), x(e, o), ft();
}
_t(["keydown", "contextmenu", "click"]);
var Su = /* @__PURE__ */ M('<button class="menu">Back</button>'), Eu = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Ya(e, t) {
  dt(t, !0);
  let r = oe(t, "back", 3, !0), a = /* @__PURE__ */ Z(void 0);
  Lt(() => n(a).showModal());
  var s = Eu(), l = u(s), c = u(l), i = v(l, 2);
  Ts(i, () => t.children);
  var o = v(i, 2), d = u(o);
  {
    var f = (h) => {
      var m = Su();
      $("click", m, function(...y) {
        t.onno?.apply(this, y);
      }), x(h, m);
    };
    J(d, (h) => {
      r() && h(f);
    });
  }
  var _ = v(d, 2), g = u(_);
  bn(s, (h) => mn?.(h)), An(s, (h) => w(a, h), () => n(a)), F(() => {
    S(c, t.title), S(g, t.yes);
  }), Ut("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), $("keydown", s, (h) => h.stopPropagation()), $("click", _, function(...h) {
    t.onyes?.apply(this, h);
  }), x(e, s), ft();
}
_t(["keydown", "click"]);
const Zn = 236, Tu = 300, Ta = 6, wr = 8, So = 12, Mu = 38, cl = 58, Eo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Au(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: yo(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Ru(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = ul(r, s, a, t)), s = [];
  }, c = Au(e);
  for (const i of new Set(c.map((o) => o.day))) {
    const o = c.filter((f) => f.day === i), d = o.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: i, top: a, height: cl, indices: d }), a += cl;
    for (const f of o) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (yr([_], t) < Zn * 0.8) {
        l();
        let m = [], y = !0;
        for (const p of f.items)
          m.push(p), yr([{ unit: f, items: m }], t) <= Zn && (a = ul(r, [{ unit: f, items: m, first: y }], a, t), m = [], y = !1);
        m.length && (s = [{ unit: f, items: m, first: y }]), l();
        continue;
      }
      const g = yr(s, t), h = yr([...s, _], t);
      s.length && h < Zn && Zn / h > g / Zn && l(), s.push(_), yr(s, t) <= Zn && l();
    }
    l();
  }
  return { rows: r, height: a };
}
const ar = (e) => e.unit.items.length > 1;
function To(e, t) {
  return ar(e) || ar(t) ? So : Ta;
}
function yr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= Ta * (s.items.length - 1) + (ar(s) ? wr * 2 : 0), l && (r -= To(e[l - 1], s));
    for (const c of s.items) a += Eo(c);
  }), a ? r / a : 1 / 0;
}
function ul(e, t, r, a) {
  const s = yr(t, a), l = s <= Tu ? s : Zn, c = Math.round(l), i = t.some(ar), o = i ? t.some((h) => ar(h) && h.first) ? Mu : wr : 0, d = [], f = [];
  let _ = 0;
  t.forEach((h, m) => {
    m && (_ += To(t[m - 1], h));
    const y = Math.round(_);
    if (ar(h) && (_ += wr), h.items.forEach((p, b) => {
      b && (_ += Ta);
      const T = Math.round(_);
      _ += Eo(p) * l, d.push({ index: p.index, twin: p.twin, x: T, y: o, w: Math.round(_) - T, h: c });
    }), ar(h)) {
      _ += wr;
      const { g: p, size: b } = h.unit;
      f.push({ g: p, size: b, x: y, w: Math.round(_) - y, h: o + c + wr, label: h.first });
    }
  });
  const g = o + c + (i ? wr : 0);
  return e.push({ top: r, height: g, tiles: d, panels: f }), r + g + (i ? So : Ta);
}
function Pu(e, t, r) {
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
function dl(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const hs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Mo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const fl = (e, t, r) => {
  const a = Mo(t);
  return t.filter((s) => hs[e].has(s, a, r));
};
function Cu(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = a - 2 / 3 * s, i = (3 * a - c + l) / 2;
    return [i, i - l, c].map((o) => Math.min(1, Math.max(0, o)));
  } catch {
    return null;
  }
}
function Ao(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, c = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, o = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, g = Math.max(3, _ ? o ? 5 : 7 : a & 7), h = Math.max(3, _ ? a & 7 : o ? 5 : 7);
    let m = o ? 6 : 5, y = 0;
    const p = (q, I, W) => {
      const G = [];
      for (let ae = 0; ae < I; ae++)
        for (let pe = ae ? 0 : 1; pe * I < q * (I - ae); pe++) {
          const he = t[m + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          G.push((he / 7.5 - 1) * W);
        }
      return G;
    }, b = p(g, h, i), T = p(3, 3, d * 1.25), R = p(3, 3, f * 1.25), P = g / h, N = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), K = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), ne = document.createElement("canvas");
    ne.width = N, ne.height = K;
    const re = ne.getContext("2d", { willReadFrequently: !0 }), z = re.createImageData(N, K), C = [], D = [];
    for (let q = 0, I = 0; q < K; q++)
      for (let W = 0; W < N; W++, I += 4) {
        let G = s, ae = l, pe = c;
        for (let A = 0; A < g; A++) C[A] = Math.cos(Math.PI / N * (W + 0.5) * A);
        for (let A = 0; A < h; A++) D[A] = Math.cos(Math.PI / K * (q + 0.5) * A);
        for (let A = 0, U = 0; A < h; A++)
          for (let H = A ? 0 : 1; H * h < g * (h - A); H++, U++)
            G += b[U] * C[H] * D[A] * 2;
        for (let A = 0, U = 0; A < 3; A++)
          for (let H = A ? 0 : 1; H < 3 - A; H++, U++) {
            const Q = C[H] * D[A] * 2;
            ae += T[U] * Q, pe += R[U] * Q;
          }
        const he = G - 2 / 3 * ae, be = (3 * G - he + pe) / 2, fe = be - pe;
        z.data[I] = Math.max(0, Math.min(255, Math.round(255 * be))), z.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), z.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * he))), z.data[I + 3] = 255;
      }
    return re.putImageData(z, 0, 0), ne.toDataURL();
  } catch {
    return null;
  }
}
var Ou = /* @__PURE__ */ M("<span> </span>"), Lu = /* @__PURE__ */ M('<span class="gone svelte-1q5l86f"> </span>'), Nu = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function ju(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ B(() => [
    t.best && "Best",
    Sa(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Nu();
  let s, l;
  var c = u(a), i = u(c), o = v(c, 2);
  tt(o, 20, () => n(r), (h) => h, (h, m) => {
    var y = Ou();
    let p;
    var b = u(y);
    F(
      (T) => {
        p = je(y, 1, "svelte-1q5l86f", null, p, T), S(b, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Sa(t.shot) })
      ]
    ), x(h, y);
  });
  var d = v(o, 2);
  {
    var f = (h) => {
      var m = Lu(), y = u(m);
      F(() => S(y, t.shot.old ? "Turned down before" : "Discarded")), x(h, m);
    };
    J(d, (h) => {
      t.kept || h(f);
    });
  }
  var _ = v(d, 2), g = u(_);
  F(
    (h, m) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Me(a, "data-shot", t.shot.s), l = Tt(a, "", l, h), Me(c, "aria-label", t.shot.files[0]), Me(i, "src", m), Me(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), S(g, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ao(t.shot.th)})` : null
      }),
      () => wo(t.shot)
    ]
  ), $("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), $("click", c, function(...h) {
    t.onopen?.apply(this, h);
  }), $("click", _, function(...h) {
    t.onflip?.apply(this, h);
  }), x(e, a), ft();
}
_t(["contextmenu", "click"]);
const Ro = "photos.theme", Po = "dark";
function Co() {
  return document.documentElement.dataset.theme === "light" ? "light" : Po;
}
function Iu() {
  const e = localStorage.getItem(Ro), t = e === "dark" || e === "light" ? e : Po;
  return document.documentElement.dataset.theme = t, t;
}
function Oo(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ro, e), e;
}
var Fu = /* @__PURE__ */ ho('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), zu = /* @__PURE__ */ ho('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Du = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ps(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ Z(it(Co()));
  const a = /* @__PURE__ */ B(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Du(), l = u(s), c = u(l);
  {
    var i = (d) => {
      var f = Fu();
      x(d, f);
    }, o = (d) => {
      var f = zu();
      x(d, f);
    };
    J(c, (d) => {
      n(r) === "dark" ? d(i) : d(o, -1);
    });
  }
  F(() => {
    Me(s, "title", n(a)), Me(s, "aria-label", n(a));
  }), $("click", s, () => w(r, Oo(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), ft();
}
_t(["click"]);
var qu = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67">Add photos</h1>'), Bu = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Lo(e, t) {
  dt(t, !0);
  let r = oe(t, "children", 3, void 0), a = oe(t, "wide", 3, !1), s = oe(t, "height", 15, 0);
  var l = Bu();
  let c;
  var i = u(l), o = u(i), d = u(o), f = v(o, 2), _ = u(f);
  {
    var g = (p) => {
      var b = En(), T = qe(b);
      Ts(T, r), x(p, b);
    }, h = (p) => {
      var b = qu();
      x(p, b);
    };
    J(_, (p) => {
      r() ? p(g) : p(h, -1);
    });
  }
  var m = v(f, 2), y = u(m);
  ps(y, {}), bn(i, (p) => mn?.(p)), Nr(() => Zr(i, "clientHeight", s)), F(() => c = je(l, 1, "topbar svelte-1i8pk67", null, c, { wide: a() })), $("click", d, () => location.assign("/")), x(e, l), ft();
}
_t(["click"]);
var Hu = /* @__PURE__ */ M("<span> </span>"), Uu = /* @__PURE__ */ M('<span class="tag hint svelte-nogjv9"> </span>'), Yu = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Ku = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), Wu = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Gu = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Xu = /* @__PURE__ */ M('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Vu = /* @__PURE__ */ M('<link rel="preload" as="image"/>'), Ju = /* @__PURE__ */ M('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Qu(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ B(() => t.members[t.index]), a = /* @__PURE__ */ B(() => t.members.map((de, se) => ({ item: de, at: se })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ B(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ Z(null);
  Lt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var c = Ju(), i = u(c), o = u(i), d = u(o), f = u(d), _ = v(d, 2), g = u(_), h = v(o, 2);
  {
    var m = (de) => {
      var se = Hu();
      let me;
      var Re = u(se);
      F(() => {
        me = je(se, 1, "tag svelte-nogjv9", null, me, { best: t.best }), S(Re, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), x(de, se);
    };
    J(h, (de) => {
      t.groupSize > 1 && de(m);
    });
  }
  var y = v(h, 2);
  {
    var p = (de) => {
      var se = Uu(), me = u(se);
      F((Re) => S(me, Re), [() => Sa(n(r))]), x(de, se);
    }, b = /* @__PURE__ */ B(() => Sa(n(r)));
    J(y, (de) => {
      n(b) && de(p);
    });
  }
  var T = v(y, 4), R = u(T), P = v(T, 2), N = v(i, 2);
  let K;
  var ne = u(N), re = v(ne, 2);
  let z;
  var C = u(re);
  po(C, () => n(r).s, (de) => {
    var se = Yu();
    F((me) => Me(se, "src", me), [() => ll(n(r))]), x(de, se);
  });
  var D = v(C, 2);
  {
    var q = (de) => {
      var se = Ku();
      x(de, se);
    };
    J(D, (de) => {
      n(r).twin && de(q);
    });
  }
  var I = v(re, 2);
  {
    var W = (de) => {
      var se = Wu(), me = u(se), Re = v(me, 2), Ie = u(Re);
      F(
        (He) => {
          Me(me, "src", `/d/${n(r).twin.s ?? ""}.webp`), S(Ie, `Already in your library${He ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${us(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), x(de, se);
    };
    J(I, (de) => {
      n(r).twin && de(W);
    });
  }
  var G = v(I, 2), ae = v(N, 2), pe = u(ae);
  tt(pe, 21, () => n(a), ({ item: de, at: se }) => de.s, (de, se) => {
    let me = () => n(se).item, Re = () => n(se).at;
    var Ie = Gu();
    let He;
    var $e = u(Ie);
    F(
      (_e) => {
        He = je(Ie, 1, "small svelte-nogjv9", null, He, {
          now: Re() === t.index,
          out: !t.kept[me().s],
          linked: Re() > 0 && t.members[Re() - 1].g === me().g
        }), Me(Ie, "aria-label", me().files[0]), Me($e, "src", _e);
      },
      [() => wo(me())]
    ), $("click", Ie, () => t.ongo(Re() - t.index)), x(de, Ie);
  }), An(pe, (de) => w(l, de), () => n(l));
  var he = v(pe, 2), be = u(he);
  let fe;
  var A = u(be), U = v(be, 2), H = u(U), Q = v(H), ve = u(Q), Y = v(U, 2);
  {
    var ie = (de) => {
      var se = Xu();
      $("click", se, function(...me) {
        t.onbest?.apply(this, me);
      }), x(de, se);
    };
    J(Y, (de) => {
      t.groupSize > 1 && de(ie);
    });
  }
  var Se = v(ae, 2);
  {
    var Te = (de) => {
      var se = Vu();
      F((me) => Me(se, "href", me), [() => ll(n(s))]), x(de, se);
    };
    J(Se, (de) => {
      n(s) && de(Te);
    });
  }
  F(
    (de, se, me, Re) => {
      Me(c, "aria-label", n(r).files[0]), S(f, de), S(g, `${se ?? ""}${me ?? ""} · ${Re ?? ""}`), S(R, `${t.index + 1} of ${t.members.length ?? ""}`), K = je(N, 1, "stage svelte-nogjv9", null, K, { pair: n(r).twin }), ne.disabled = t.index === 0, z = je(re, 1, "svelte-nogjv9", null, z, { out: !t.kept[n(r).s] }), G.disabled = !n(s), fe = je(be, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[n(r).s] }), S(A, t.kept[n(r).s] ? "Keeping" : "Discarded"), S(H, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), S(ve, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => us(yo(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => qt(n(r).bytes)
    ]
  ), $("click", P, function(...de) {
    t.onclose?.apply(this, de);
  }), $("click", ne, () => t.ongo(-1)), $("click", G, () => t.ongo(1)), $("click", U, function(...de) {
    t.onflip?.apply(this, de);
  }), x(e, c), ft();
}
_t(["click"]);
var Zu = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), $u = /* @__PURE__ */ M('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), ed = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"> </span> <!>', 1), td = /* @__PURE__ */ M('<div class="panel svelte-1bn1j5r"><!></div>'), nd = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), rd = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), ad = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), sd = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), ld = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), od = /* @__PURE__ */ M('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), id = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), cd = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), ud = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), dd = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl>'), fd = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function vd(e, t) {
  dt(t, !0);
  let r = oe(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(it({})), c = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z("all"), d = /* @__PURE__ */ Z([]), f = /* @__PURE__ */ Z(0), _ = /* @__PURE__ */ Z(
    !1
    // no ring until a key has been used
  ), g = /* @__PURE__ */ Z(!1), h = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ Z([]), y = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), p = /* @__PURE__ */ Z(0), b = /* @__PURE__ */ Z(0), T = /* @__PURE__ */ Z(800), R = /* @__PURE__ */ Z(56);
  const P = /* @__PURE__ */ B(() => Mo(n(s))), N = /* @__PURE__ */ B(() => new Set([...n(P).values()].filter((j) => j.length > 1).map((j) => dl(j).s))), K = /* @__PURE__ */ B(() => Ru(n(d), n(p))), ne = /* @__PURE__ */ B(() => n(K).rows.filter((j) => j.top + j.height > n(b) - a && j.top < n(b) + n(T) + a)), re = /* @__PURE__ */ B(() => {
    const j = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const O of n(s))
      n(l)[O.s] ? (j.keeping += 1, j.bytes += O.bytes, O.k === "video" && (j.videos += 1)) : O.old || (j.discarding += 1);
    return j;
  }), z = /* @__PURE__ */ B(() => ds(n(re).keeping - n(re).videos, n(re).videos)), C = /* @__PURE__ */ B(() => Object.keys(hs).map((j) => [j, fl(j, n(s), n(l)).length]));
  async function D() {
    try {
      w(s, (await rn.shots()).shots), w(l, Object.fromEntries(n(s).map((j) => [j.s, j.keep])), !0), q(n(o)), w(c, !0);
    } catch (j) {
      w(i, j.message, !0);
    }
  }
  un(D);
  function q(j) {
    w(o, j, !0), w(d, fl(j, n(s), n(l))), w(f, 0), w(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function W(j) {
    for (const [O, le] of j) n(l)[O] = le;
    I = I.then(async () => {
      try {
        for (const O of [!0, !1]) {
          const le = j.filter((ge) => ge[1] === O).map((ge) => ge[0]);
          le.length && await rn.choose(O ? "keep" : "discard", le);
        }
        w(i, "");
      } catch (O) {
        await D(), w(i, `That was not saved. ${O.message}`);
      }
    });
  }
  function G(j) {
    const O = j.filter(([le, ge]) => n(l)[le.s] !== ge).map(([le, ge]) => [le.s, ge]);
    return O.length ? (w(m, [
      ...n(m),
      O.map(([le, ge]) => [le, !ge])
    ]), W(O), !0) : !1;
  }
  function ae() {
    const j = n(m).at(-1);
    if (!j) return;
    w(m, n(m).slice(0, -1)), W(j);
    const O = n(d).findIndex((le) => le.s === j[0][0]);
    O >= 0 && fe(O);
  }
  const pe = (j, O) => G(n(P).get(j).map((le) => [le, O]));
  function he(j) {
    const O = dl(n(P).get(j));
    G(n(P).get(j).map((le) => [le, le === O]));
  }
  function be(j) {
    const O = [
      { label: "Open", run: () => w(g, !0) },
      {
        label: n(l)[j.s] ? "Discard" : "Keep",
        run: () => G([[j, !n(l)[j.s]]])
      }
    ];
    return n(P).get(j.g).length < 2 ? O : [
      ...O,
      {
        label: "Keep only the best alike",
        run: () => he(j.g)
      },
      { label: "Keep all alike", run: () => pe(j.g, !0) },
      { label: "Discard all alike", run: () => pe(j.g, !1) }
    ];
  }
  async function fe(j) {
    w(f, Math.min(Math.max(j, 0), n(d).length - 1), !0), w(_, !0), await xa();
    const O = n(K).rows.find((ge) => ge.tiles?.some((Be) => Be.index === n(f)));
    if (!O) return;
    const le = n(R) + 30;
    O.top < scrollY ? scrollTo({ top: O.top - 12 }) : O.top + O.height + le > scrollY + innerHeight - 90 && scrollTo({ top: O.top + O.height + le - innerHeight + 90 });
  }
  function A(j) {
    if (n(h) || n(y) || !n(d).length || j.altKey || j.metaKey) return;
    const O = j.key.length === 1 ? j.key.toLowerCase() : j.key, le = n(d)[n(f)];
    if (j.ctrlKey) {
      if (O !== "z") return;
      ae();
    } else if (O.startsWith("Arrow")) {
      if (n(g) && (O === "ArrowUp" || O === "ArrowDown")) return;
      !n(_) && !n(g) ? fe(H()) : fe(Pu(n(K).rows, n(f), O));
    } else if (O === "Enter" || O === " ") {
      if (j.target.closest?.("button, a") && !n(g)) return;
      w(g, !n(g)), w(_, !0);
    } else if (O === "Escape") w(g, !1);
    else if (O === "?") w(h, "keys");
    else if (O === "u") ae();
    else if (O === "a") pe(le.g, !0);
    else if (O === "b") he(le.g);
    else if (O === "k") G([[le, !0]]);
    else if ((O === "x" || O === "Delete") && j.shiftKey) pe(le.g, !1);
    else if (O === "x" || O === "Delete") {
      const ge = n(l)[le.s];
      G([[le, !ge]]), ge && n(g) && fe(n(f) + 1);
    } else return;
    j.preventDefault();
  }
  function U(j) {
    const O = j.filter((le) => n(d)[le].k === "video").length;
    return ds(j.length - O, O);
  }
  function H() {
    return n(K).rows.find((O) => O.tiles?.some((le) => le.index !== void 0) && O.top >= scrollY)?.tiles.find((O) => O.index !== void 0).index ?? 0;
  }
  const Q = (j) => {
    const O = n(P).get(j.g).some((le) => le.twin);
    return j.size === 1 ? "Like one you have" : `${j.size} alike${O ? ", and like one you have" : ""}`;
  };
  var ve = fd();
  Ut("keydown", Xt, A);
  var Y = qe(ve);
  Lo(Y, {
    wide: !0,
    get height() {
      return n(R);
    },
    set height(j) {
      w(R, j, !0);
    },
    children: (j, O) => {
      var le = En(), ge = qe(le);
      tt(ge, 17, () => n(C), ([Be, De]) => Be, (Be, De) => {
        var Xe = /* @__PURE__ */ B(() => Er(n(De), 2));
        let V = () => n(Xe)[0], ue = () => n(Xe)[1];
        var xe = En(), we = qe(xe);
        {
          var Ae = (ye) => {
            var Ne = Zu();
            let nt;
            var ut = u(Ne), rt = v(ut), Qe = u(rt);
            F(
              (st) => {
                nt = je(Ne, 1, "menu", null, nt, { on: n(o) === V() }), S(ut, `${hs[V()].label ?? ""} `), S(Qe, st);
              },
              [() => Ve(ue())]
            ), $("click", Ne, () => q(V())), x(ye, Ne);
          };
          J(we, (ye) => {
            (ue() || V() === "all" || V() === n(o)) && ye(Ae);
          });
        }
        x(Be, xe);
      }), x(j, le);
    },
    $$slots: { default: !0 }
  });
  var ie = v(Y, 2);
  let Se;
  var Te = u(ie);
  let de;
  tt(Te, 21, () => n(ne), (j) => j.top, (j, O) => {
    var le = En(), ge = qe(le);
    {
      var Be = (Xe) => {
        var V = rd();
        let ue;
        var xe = u(V);
        tt(xe, 17, () => n(O).panels, (Ae) => Ae.x, (Ae, ye) => {
          var Ne = td();
          let nt;
          var ut = u(Ne);
          {
            var rt = (Qe) => {
              var st = ed(), ht = qe(st), k = u(ht), L = v(ht, 2);
              {
                var X = (te) => {
                  var Ee = $u(), Ce = qe(Ee), Le = v(Ce, 2), ze = v(Le, 2);
                  $("click", Ce, () => he(n(ye).g)), $("click", Le, () => pe(n(ye).g, !0)), $("click", ze, () => pe(n(ye).g, !1)), x(te, Ee);
                };
                J(L, (te) => {
                  n(ye).size > 1 && te(X);
                });
              }
              F((te) => S(k, te), [() => Q(n(ye))]), x(Qe, st);
            };
            J(ut, (Qe) => {
              n(ye).label && Qe(rt);
            });
          }
          F(() => nt = Tt(Ne, "", nt, {
            left: `${n(ye).x ?? ""}px`,
            width: `${n(ye).w ?? ""}px`,
            height: `${n(ye).h ?? ""}px`
          })), x(Ae, Ne);
        });
        var we = v(xe, 2);
        tt(we, 17, () => n(O).tiles, (Ae) => Ae.twin ? `twin ${Ae.x}` : n(d)[Ae.index].s, (Ae, ye) => {
          var Ne = En(), nt = qe(Ne);
          {
            var ut = (Qe) => {
              var st = nd();
              let ht;
              var k = u(st);
              F(() => {
                ht = Tt(st, "", ht, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), Me(k, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), x(Qe, st);
            }, rt = (Qe) => {
              const st = /* @__PURE__ */ B(() => n(d)[n(ye).index]);
              {
                let ht = /* @__PURE__ */ B(() => n(N).has(n(st).s)), k = /* @__PURE__ */ B(() => n(_) && n(f) === n(ye).index);
                ju(Qe, {
                  get shot() {
                    return n(st);
                  },
                  get box() {
                    return n(ye);
                  },
                  get kept() {
                    return n(l)[n(st).s];
                  },
                  get best() {
                    return n(ht);
                  },
                  get focused() {
                    return n(k);
                  },
                  onopen: () => {
                    w(f, n(ye).index, !0), w(g, !0);
                  },
                  onflip: () => G([[n(st), !n(l)[n(st).s]]]),
                  onmenu: (L) => {
                    L.preventDefault(), w(f, n(ye).index, !0), w(y, { x: L.clientX, y: L.clientY, shot: n(st) });
                  }
                });
              }
            };
            J(nt, (Qe) => {
              n(ye).twin ? Qe(ut) : Qe(rt, -1);
            });
          }
          x(Ae, Ne);
        }), F(() => ue = Tt(V, "", ue, {
          top: `${n(O).top ?? ""}px`,
          height: `${n(O).height ?? ""}px`
        })), x(Xe, V);
      }, De = (Xe) => {
        var V = ad();
        let ue;
        var xe = u(V), we = v(xe), Ae = u(we);
        F(
          (ye, Ne) => {
            ue = Tt(V, "", ue, { top: `${n(O).top ?? ""}px` }), S(xe, `${ye ?? ""} `), S(Ae, Ne);
          },
          [
            () => us(n(O).day),
            () => U(n(O).indices)
          ]
        ), x(Xe, V);
      };
      J(ge, (Xe) => {
        n(O).tiles ? Xe(Be) : Xe(De, -1);
      });
    }
    x(j, le);
  });
  var se = v(Te, 2);
  {
    var me = (j) => {
      var O = sd(), le = u(O);
      F(() => S(le, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(j, O);
    };
    J(se, (j) => {
      n(c) && !n(d).length && j(me);
    });
  }
  var Re = v(ie, 2), Ie = u(Re);
  {
    var He = (j) => {
      var O = ld(), le = u(O);
      F(() => S(le, n(i) || r())), x(j, O);
    };
    J(Ie, (j) => {
      (n(i) || r()) && j(He);
    });
  }
  var $e = v(Ie, 2), _e = u($e), Oe = v(u(_e)), Ge = u(Oe), Je = v(Oe, 4);
  let Ye;
  var Ue = u(Je), et = v(_e, 2), bt = v(et, 2), pt = v(bt, 2), vt = v(pt, 2), ct = u(vt);
  bn($e, (j) => mn?.(j));
  var at = v(Re, 2);
  {
    var Rt = (j) => {
      {
        let O = /* @__PURE__ */ B(() => be(n(y).shot));
        ko(j, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(O);
          },
          onclose: () => w(y, null)
        });
      }
    };
    J(at, (j) => {
      n(y) && j(Rt);
    });
  }
  var Pt = v(at, 2);
  {
    var Ct = (j) => {
      {
        let O = /* @__PURE__ */ B(() => n(N).has(n(d)[n(f)].s)), le = /* @__PURE__ */ B(() => n(P).get(n(d)[n(f)].g).length);
        Qu(j, {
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
            return n(O);
          },
          get groupSize() {
            return n(le);
          },
          ongo: (ge) => fe(n(f) + ge),
          onflip: () => G([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => he(n(d)[n(f)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    J(Pt, (j) => {
      n(g) && n(d)[n(f)] && j(Ct);
    });
  }
  var xt = v(Pt, 2);
  {
    var ce = (j) => {
      {
        let O = /* @__PURE__ */ B(() => n(z) ? `Add ${n(z)}?` : "Finish without adding any?"), le = /* @__PURE__ */ B(() => n(z) ? "Add to library" : "Finish");
        Ya(j, {
          get title() {
            return n(O);
          },
          get yes() {
            return n(le);
          },
          onno: () => w(h, ""),
          onyes: async () => {
            w(h, ""), await I, t.onadd();
          },
          children: (ge, Be) => {
            var De = od(), Xe = u(De);
            {
              var V = (ye) => {
                var Ne = Sn();
                F((nt) => S(Ne, `${nt ?? ""} will be copied into the library.`), [() => qt(n(re).bytes)]), x(ye, Ne);
              };
              J(Xe, (ye) => {
                n(z) && ye(V);
              });
            }
            var ue = v(Xe, 2);
            {
              var xe = (ye) => {
                var Ne = Sn();
                F((nt) => S(Ne, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => Ve(n(re).discarding)]), x(ye, Ne);
              };
              J(ue, (ye) => {
                n(re).discarding && ye(xe);
              });
            }
            var we = v(ue, 2), Ae = u(we);
            F(() => S(Ae, t.batch.source)), x(ge, De);
          },
          $$slots: { default: !0 }
        });
      }
    }, Pe = (j) => {
      Ya(j, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => w(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (O, le) => {
          var ge = id();
          x(O, ge);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (j) => {
      Ya(j, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => w(h, ""),
        onyes: () => w(h, ""),
        children: (O, le) => {
          var ge = dd();
          tt(
            ge,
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
            ([Be, De]) => Be,
            (Be, De) => {
              var Xe = /* @__PURE__ */ B(() => Er(De, 2));
              let V = () => n(Xe)[0], ue = () => n(Xe)[1];
              var xe = ud(), we = qe(xe);
              tt(we, 20, () => V().split(" "), (Ne) => Ne, (Ne, nt) => {
                var ut = cd(), rt = u(ut);
                F(() => S(rt, nt)), x(Ne, ut);
              });
              var Ae = v(we, 2), ye = u(Ae);
              F(() => S(ye, ue())), x(Be, xe);
            }
          ), x(O, ge);
        },
        $$slots: { default: !0 }
      });
    };
    J(xt, (j) => {
      n(h) === "add" ? j(ce) : n(h) === "cancel" ? j(Pe, 1) : n(h) === "keys" && j(Fe, 2);
    });
  }
  F(
    (j, O) => {
      Se = Tt(ie, "", Se, { "padding-top": `${n(R) + 30}px` }), de = Tt(Te, "", de, { height: `${n(K).height ?? ""}px` }), S(Ge, j), Ye = je(Je, 1, "svelte-1bn1j5r", null, Ye, { some: n(re).discarding }), S(Ue, O), et.disabled = !n(m).length, vt.disabled = !n(c), S(ct, n(z) ? `Add ${n(z)}` : "Finish");
    },
    [
      () => Ve(n(re).keeping),
      () => Ve(n(re).discarding)
    ]
  ), Vc("y", () => n(b), (j) => w(b, j, !0)), mo("innerHeight", (j) => w(T, j, !0)), Zr(Te, "clientWidth", (j) => w(p, j)), $("click", et, ae), $("click", bt, () => w(h, "keys")), $("click", pt, () => w(h, "cancel")), $("click", vt, () => w(h, "add")), x(e, ve), ft();
}
_t(["click"]);
var hd = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), pd = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), gd = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), _d = /* @__PURE__ */ M(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function bd(e, t) {
  dt(t, !0);
  let r = oe(t, "error", 3, ""), a = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(it([])), l = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z("");
  async function o() {
    w(s, (await rn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  un(() => {
    o();
    const N = setInterval(o, 4e3);
    return () => clearInterval(N);
  });
  async function d() {
    w(l, !0), w(i, "");
    try {
      w(a, (await rn.pick()).path ?? n(a), !0);
    } catch (N) {
      w(i, N.message, !0);
    } finally {
      w(l, !1);
    }
  }
  async function f(N) {
    w(c, !0), await t.onscan(N), w(c, !1);
  }
  var _ = _d(), g = v(u(_), 4);
  tt(
    g,
    17,
    () => n(s),
    (N) => N.path,
    (N, K) => {
      var ne = hd(), re = v(u(ne), 2), z = u(re), C = v(z), D = u(C), q = v(re, 2), I = u(q);
      F(
        (W) => {
          ne.disabled = n(c), S(z, `${(n(K).label || "Card") ?? ""} `), S(D, n(K).path), S(I, `${W ?? ""} on it`);
        },
        [() => qt(n(K).used)]
      ), $("click", ne, () => f(n(K).path)), x(N, ne);
    },
    (N) => {
      var K = pd();
      x(N, K);
    }
  );
  var h = v(g, 2), m = u(h);
  Ki(m);
  var y = v(m, 2), p = u(y), b = v(y, 2), T = u(b), R = v(h, 2);
  {
    var P = (N) => {
      var K = gd(), ne = u(K);
      F(() => S(ne, n(i) || r())), x(N, K);
    };
    J(R, (N) => {
      (n(i) || r()) && N(P);
    });
  }
  F(
    (N) => {
      y.disabled = n(l), S(p, n(l) ? "Choosing…" : "Browse…"), b.disabled = N, S(T, n(c) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(c)]
  ), Ut("submit", h, (N) => {
    N.preventDefault(), f(n(a));
  }), bo(m, () => n(a), (N) => w(a, N)), $("click", y, d), x(e, _), ft();
}
_t(["click"]);
var md = /* @__PURE__ */ M('<p class="source mono svelte-1p70u5a"> </p>'), wd = /* @__PURE__ */ M("<p>Cancelling…</p>"), yd = /* @__PURE__ */ M('<span class="figures svelte-1p70u5a"> </span>'), xd = /* @__PURE__ */ M('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), kd = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), Sd = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ed = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Td = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), Md = /* @__PURE__ */ M('<button class="svelte-1p70u5a">Cancel this import</button>'), Ad = /* @__PURE__ */ M('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), Rd = /* @__PURE__ */ M('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Pd = /* @__PURE__ */ M('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function Cd(e, t) {
  dt(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), c = /* @__PURE__ */ B(() => t.batch?.progress ?? null), i = /* @__PURE__ */ B(() => n(l).indexOf(n(c)?.step)), o = /* @__PURE__ */ B(() => n(c)?.step === "reading" || n(c)?.step === "copying"), d = (P) => n(o) ? qt(P) : Ve(P), f = /* @__PURE__ */ B(() => n(c)?.total ? Math.min(n(c).done / n(c).total, 1) : null);
  var _ = Pd(), g = u(_), h = u(g), m = u(h), y = v(h, 2);
  {
    var p = (P) => {
      var N = md(), K = u(N);
      F(() => S(K, t.batch.source)), x(P, N);
    };
    J(y, (P) => {
      t.batch && P(p);
    });
  }
  var b = v(g, 2);
  {
    var T = (P) => {
      var N = wd();
      x(P, N);
    }, R = (P) => {
      var N = Rd(), K = qe(N);
      tt(K, 22, () => n(l), (q) => q, (q, I, W) => {
        var G = kd(), ae = qe(G);
        let pe;
        var he = u(ae), be = u(he), fe = v(he, 2), A = u(fe), U = v(fe, 2);
        {
          var H = (Y) => {
            var ie = yd(), Se = u(ie);
            F((Te, de) => S(Se, `${Te ?? ""} of ${de ?? ""}`), [
              () => d(n(c).done),
              () => d(n(c).total)
            ]), x(Y, ie);
          };
          J(U, (Y) => {
            n(W) === n(i) && n(c).total && Y(H);
          });
        }
        var Q = v(ae, 2);
        {
          var ve = (Y) => {
            var ie = xd(), Se = qe(ie);
            let Te;
            var de = u(Se);
            let se;
            var me = v(Se, 2), Re = u(me);
            F(
              (Ie) => {
                Te = je(Se, 1, "track svelte-1p70u5a", null, Te, { unknown: n(f) === null }), se = Tt(de, "", se, { width: `${(n(f) ?? 0.3) * 100}%` }), S(Re, `${Ie ?? ""} `);
              },
              [() => tu(n(c).left)]
            ), x(Y, ie);
          };
          J(Q, (Y) => {
            n(W) === n(i) && t.running && Y(ve);
          });
        }
        F(() => {
          pe = je(ae, 1, "svelte-1p70u5a", null, pe, { done: n(W) < n(i), now: n(W) === n(i) }), S(be, n(W) < n(i) ? "✓" : ""), S(A, r[I]);
        }), x(q, G);
      });
      var ne = v(K, 2);
      {
        var re = (q) => {
          var I = Ed(), W = u(I), G = u(W), ae = u(G), pe = v(G), he = u(pe), be = v(W, 2);
          tt(be, 17, () => a, ([fe, A]) => fe, (fe, A) => {
            var U = /* @__PURE__ */ B(() => Er(n(A), 2));
            let H = () => n(U)[0], Q = () => n(U)[1];
            var ve = En(), Y = qe(ve);
            {
              var ie = (Se) => {
                var Te = Sd(), de = u(Te), se = u(de), me = v(de), Re = u(me);
                F(
                  (Ie) => {
                    je(Te, 1, qc(H()), "svelte-1p70u5a"), S(se, Ie), S(Re, Q());
                  },
                  [() => Ve(t.batch.counts[H()] ?? 0)]
                ), x(Se, Te);
              };
              J(Y, (Se) => {
                (t.batch.counts[H()] || H() === "new") && Se(ie);
              });
            }
            x(fe, ve);
          }), F(
            (fe, A) => {
              S(ae, fe), S(he, `found, ${A ?? ""}`);
            },
            [
              () => Ve(t.batch.files),
              () => qt(t.batch.bytes)
            ]
          ), x(q, I);
        };
        J(ne, (q) => {
          t.batch && !n(s) && t.batch.files && q(re);
        });
      }
      var z = v(ne, 2);
      {
        var C = (q) => {
          var I = Td(), W = v(u(I), 2);
          $("click", W, function(...G) {
            t.onstop?.apply(this, G);
          }), x(q, I);
        }, D = (q) => {
          var I = Ad(), W = qe(I), G = u(W), ae = v(W, 2), pe = u(ae), he = v(pe, 2);
          {
            var be = (fe) => {
              var A = Md();
              $("click", A, function(...U) {
                t.oncancel?.apply(this, U);
              }), x(fe, A);
            };
            J(he, (fe) => {
              n(s) || fe(be);
            });
          }
          F(() => S(G, t.error || "This was interrupted. Everything done so far is kept.")), $("click", pe, function(...fe) {
            t.oncontinue?.apply(this, fe);
          }), x(q, I);
        };
        J(z, (q) => {
          t.running ? q(C) : q(D, -1);
        });
      }
      x(P, N);
    };
    J(b, (P) => {
      t.running === "drop" ? P(T) : P(R, -1);
    });
  }
  F(() => S(m, n(s) ? "Adding your photos" : "Looking for new photos")), x(e, _), ft();
}
_t(["click"]);
var Od = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Ld = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Nd = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function jd(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ Z(it(localStorage.getItem(s)));
  const c = /* @__PURE__ */ B(() => n(r)?.batch ?? null), i = /* @__PURE__ */ B(() => !n(c) || n(c).phase === "done" && n(l) === n(c).created_at ? "start" : n(c).phase);
  async function o() {
    try {
      w(r, await rn.status(), !0), w(a, "");
    } catch (y) {
      w(a, y.message, !0);
    }
  }
  async function d(y) {
    try {
      await y(), await o();
    } catch (p) {
      await o(), w(a, p.message, !0);
    }
  }
  un(() => {
    document.title = "Add photos";
    let y = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), y = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(y);
  });
  function f() {
    w(l, n(c).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = En(), g = qe(_);
  {
    var h = (y) => {
      {
        let p = /* @__PURE__ */ B(() => n(r).error || n(a));
        vd(y, {
          get batch() {
            return n(c);
          },
          onadd: () => d(rn.add),
          oncancel: () => d(rn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, m = (y) => {
      var p = Nd(), b = qe(p);
      Lo(b, {});
      var T = v(b, 2), R = u(T);
      {
        var P = (z) => {
          var C = Od(), D = u(C);
          F(() => S(D, n(a) || "Loading…")), x(z, C);
        }, N = (z) => {
          var C = Ld();
          x(z, C);
        }, K = (z) => {
          {
            let C = /* @__PURE__ */ B(() => n(a) || n(r).error);
            bd(z, {
              onscan: (D) => d(() => rn.scan(D)),
              get error() {
                return n(C);
              }
            });
          }
        }, ne = (z) => {
          iu(z, {
            get batch() {
              return n(c);
            },
            onread: f
          });
        }, re = (z) => {
          {
            let C = /* @__PURE__ */ B(() => n(i) === "start" ? null : n(c)), D = /* @__PURE__ */ B(() => n(a) || n(r).error);
            Cd(z, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(D);
              },
              onstop: () => d(rn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? rn.add() : rn.scan()),
              oncancel: () => d(rn.drop)
            });
          }
        };
        J(R, (z) => {
          n(r) === null ? z(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? z(K, 2) : n(i) === "done" && !n(r).running ? z(ne, 3) : z(re, -1) : z(N, 1);
        });
      }
      x(y, p);
    };
    J(g, (y) => {
      n(i) === "review" && !n(r).running ? y(h) : y(m, -1);
    });
  }
  x(e, _), ft();
}
const Or = "G:\\photos", vl = [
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
      value: t ? `${Or}\\${t}\\${e.key}` : `${Or}\\${e.key}`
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
function No(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Or.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ps(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Id(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Fd(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function jo(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Fd(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var zd = /* @__PURE__ */ M('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Dd = /* @__PURE__ */ M('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), qd = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7">…</div>'), Bd = /* @__PURE__ */ M('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Hd = /* @__PURE__ */ M('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Ud = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7"> </div>'), Yd = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Kd(e, t) {
  dt(t, !0);
  let r = oe(t, "counts", 3, null), a = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), l = oe(t, "stale", 3, !1), c = oe(t, "candidate", 3, null), i = oe(t, "busy", 3, !1);
  const o = /* @__PURE__ */ B(() => r() && c() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = Yd(), f = u(d);
  let _;
  var g = v(u(f), 2);
  {
    var h = (z) => {
      var C = Dd(), D = qe(C), q = u(D), I = u(q), W = v(q, 2), G = u(W), ae = v(W, 4), pe = u(ae), he = v(ae, 2), be = u(he), fe = v(D, 2);
      {
        var A = (U) => {
          var H = zd(), Q = v(u(H), 2), ve = u(Q), Y = v(Q, 2), ie = u(Y), Se = v(Y, 4), Te = u(Se), de = v(Se, 2), se = u(de), me = v(de, 2), Re = u(me);
          F(
            (Ie, He, $e, _e, Oe) => {
              S(ve, `kept ${Ie ?? ""}`), S(ie, He), S(Te, `excluded ${$e ?? ""}`), S(se, _e), S(Re, `${n(o) >= 0 ? "+" : ""}${Oe ?? ""} excluded`);
            },
            [
              () => Ve(r().candidate_kept_paths),
              () => qt(r().candidate_kept_bytes),
              () => Ve(r().candidate_excluded_paths),
              () => qt(r().candidate_excluded_bytes),
              () => Ve(n(o))
            ]
          ), x(U, H);
        };
        J(fe, (U) => {
          c() && U(A);
        });
      }
      F(
        (U, H, Q, ve) => {
          S(I, `kept ${U ?? ""}`), S(G, H), S(pe, `excluded ${Q ?? ""}`), S(be, ve);
        },
        [
          () => Ve(r().kept_paths),
          () => qt(r().kept_bytes),
          () => Ve(r().excluded_paths),
          () => qt(r().excluded_bytes)
        ]
      ), x(z, C);
    }, m = (z) => {
      var C = qd();
      x(z, C);
    };
    J(g, (z) => {
      r() ? z(h) : z(m, -1);
    });
  }
  var y = v(f, 2);
  let p;
  var b = u(y), T = v(u(b), 3), R = u(T), P = v(T, 2);
  {
    var N = (z) => {
      var C = Bd();
      x(z, C);
    };
    J(P, (z) => {
      l() && a() && a() !== "loading" && z(N);
    });
  }
  var K = v(b, 2);
  {
    var ne = (z) => {
      var C = Hd(), D = qe(C);
      let q;
      var I = u(D), W = u(I), G = v(I, 2), ae = u(G), pe = v(G, 4), he = u(pe), be = v(pe, 2), fe = u(be), A = v(D, 2), U = u(A);
      F(
        (H, Q, ve, Y) => {
          q = je(D, 1, "line svelte-1vgp6n7", null, q, { outdated: l() }), S(W, `kept ${H ?? ""}`), S(ae, Q), S(he, `excluded ${ve ?? ""}`), S(fe, Y), S(U, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ve(a().kept_files),
          () => qt(a().kept_bytes),
          () => Ve(a().excluded_files),
          () => qt(a().excluded_bytes)
        ]
      ), x(z, C);
    }, re = (z) => {
      var C = Ud(), D = u(C);
      F(() => S(D, a() === "loading" ? "counting…" : "not counted yet")), x(z, C);
    };
    J(K, (z) => {
      a() && a() !== "loading" ? z(ne) : z(re, -1);
    });
  }
  F(() => {
    _ = je(f, 1, "block svelte-1vgp6n7", null, _, { busy: i() }), p = je(y, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), T.disabled = a() === "loading", S(R, a() === "loading" ? "counting…" : "recount");
  }), $("click", T, function(...z) {
    t.onfiles?.apply(this, z);
  }), x(e, d), ft();
}
_t(["click"]);
let hl = "";
var Wd = /* @__PURE__ */ M('<span class="badge"> </span>'), Gd = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Xd = /* @__PURE__ */ M('<button class="link">Clear</button>'), Vd = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Jd = /* @__PURE__ */ M('<span class="n"> </span>'), Qd = /* @__PURE__ */ M('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Zd = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), $d = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), ef = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function tf(e, t) {
  dt(t, !0);
  let r = oe(t, "dimensions", 19, () => []), a = oe(t, "filters", 19, () => ({})), s = oe(t, "photos", 3, null), l = oe(t, "onfilter", 3, () => {
  }), c = oe(t, "onclear", 3, () => {
  });
  const i = 12;
  let o = /* @__PURE__ */ Z(it(hl)), d = /* @__PURE__ */ Z("");
  const f = (C) => a()[C] ?? [], _ = /* @__PURE__ */ B(() => r().some((C) => f(C.name).length > 0)), g = /* @__PURE__ */ B(() => r().find((C) => C.name === n(o)) ?? r().find((C) => f(C.name).length > 0) ?? r()[0]), h = /* @__PURE__ */ B(() => n(d).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ B(() => (n(g)?.options ?? []).filter((C) => n(h).every((D) => C.label.toLowerCase().includes(D))));
  function y(C) {
    w(o, hl = C, !0), w(d, "");
  }
  function p(C) {
    const D = f(n(g).name);
    l()(n(g).name, D.includes(C) ? D.filter((q) => q !== C) : [...D, C]);
  }
  var b = ef(), T = qe(b), R = u(T);
  tt(R, 21, r, (C) => C.name, (C, D) => {
    const q = /* @__PURE__ */ B(() => f(n(D).name).length);
    var I = Gd();
    let W;
    var G = u(I), ae = u(G), pe = v(G, 2);
    {
      var he = (be) => {
        var fe = Wd(), A = u(fe);
        F(() => S(A, n(q))), x(be, fe);
      };
      J(pe, (be) => {
        n(q) && be(he);
      });
    }
    F(() => {
      W = je(I, 1, "item kind svelte-19tg5h7", null, W, { here: n(D) === n(g) }), Me(I, "aria-selected", n(D) === n(g)), Me(I, "data-current", n(D) === n(g)), S(ae, n(D).title);
    }), $("click", I, () => y(n(D).name)), x(C, I);
  });
  var P = v(R, 2);
  {
    var N = (C) => {
      var D = $d(), q = u(D), I = u(q), W = u(I), G = v(I, 2);
      {
        var ae = (A) => {
          var U = Xd();
          $("click", U, () => l()(n(g).name, [])), x(A, U);
        }, pe = /* @__PURE__ */ B(() => f(n(g).name).length);
        J(G, (A) => {
          n(pe) && A(ae);
        });
      }
      var he = v(q, 2);
      {
        var be = (A) => {
          var U = Vd();
          F(() => Me(U, "aria-label", `Search ${n(g).title ?? ""}`)), bo(U, () => n(d), (H) => w(d, H)), x(A, U);
        };
        J(he, (A) => {
          n(g).options.length > i && A(be);
        });
      }
      var fe = v(he, 2);
      tt(
        fe,
        21,
        () => n(m),
        (A) => A.value,
        (A, U) => {
          const H = /* @__PURE__ */ B(() => f(n(g).name).includes(n(U).value));
          var Q = Qd();
          let ve;
          var Y = v(u(Q), 2), ie = u(Y), Se = v(Y, 2);
          {
            var Te = (de) => {
              var se = Jd(), me = u(se);
              F((Re) => S(me, Re), [() => Ve(n(U).count)]), x(de, se);
            };
            J(Se, (de) => {
              n(U).count !== null && de(Te);
            });
          }
          F(() => {
            ve = je(Q, 1, "item", null, ve, { on: n(H) }), Me(Q, "aria-checked", n(H)), Me(Q, "title", n(U).label), S(ie, n(U).label);
          }), $("click", Q, () => p(n(U).value)), x(A, Q);
        },
        (A) => {
          var U = Zd(), H = u(U);
          F(() => S(H, n(d) ? "No match" : "Nothing here")), x(A, U);
        }
      ), F(() => {
        Me(D, "aria-label", n(g).title), S(W, n(g).title);
      }), x(C, D);
    };
    J(P, (C) => {
      n(g) && C(N);
    });
  }
  var K = v(T, 2), ne = u(K), re = u(ne), z = v(ne, 2);
  F(
    (C) => {
      S(re, C), z.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${Ve(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), $("click", z, () => c()()), x(e, b), ft();
}
_t(["click"]);
var nf = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ka(e, t) {
  dt(t, !0);
  let r = oe(t, "left", 3, 0), a = /* @__PURE__ */ Z(null);
  un(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = nf();
  let l;
  var c = u(s);
  Ts(c, () => t.children), An(s, (i) => w(a, i), () => n(a)), bn(s, (i) => mn?.(i)), F(() => {
    Me(s, "aria-label", t.label), l = Tt(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), $("keydown", s, function(...i) {
    xo?.apply(this, i);
  }), ka(1, s, () => Ea, () => ({ duration: 180 })), ka(2, s, () => Ea, () => ({ duration: 110 })), x(e, s), ft();
}
_t(["keydown"]);
const Io = "photos.stack", Cs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Wa = { on: !0, look: Cs[0].value, level: null };
function rf(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Wa };
  }
  return t === null || typeof t != "object" ? { ...Wa } : {
    on: t.on !== !1,
    look: Cs.some((r) => r.value === t.look) ? t.look : Wa.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function af() {
  return rf(localStorage.getItem(Io));
}
function pl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Io, JSON.stringify(a)), a;
}
function sf(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function gl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var lf = /* @__PURE__ */ M('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), of = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), cf = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), uf = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), df = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), ff = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), vf = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function hf(e, t) {
  dt(t, !0);
  let r = oe(t, "offered", 3, null), a = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), l = oe(t, "onstack", 3, () => {
  });
  const c = /* @__PURE__ */ B(() => r()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? r()?.default);
  let o = /* @__PURE__ */ Z(null);
  function d(R) {
    const P = { ...t.stacking, ...R };
    a().photos > 0 ? w(o, P, !0) : l()(P);
  }
  function f(R) {
    R !== n(i) && d({ level: R === r().default ? null : R });
  }
  var _ = vf(), g = u(_), h = v(u(g), 2);
  let m;
  var y = v(g, 2);
  {
    var p = (R) => {
      var P = df(), N = qe(P), K = v(u(N), 2);
      tt(K, 21, () => Cs, (D) => D.value, (D, q) => {
        var I = lf();
        let W;
        var G = u(I), ae = v(G);
        F(() => {
          W = je(I, 1, "look svelte-qfl0n1", null, W, { on: t.stacking.look === n(q).value }), Me(I, "aria-checked", t.stacking.look === n(q).value), je(G, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), S(ae, ` ${n(q).label ?? ""}`);
        }), $("click", I, () => l()({ ...t.stacking, look: n(q).value })), x(D, I);
      });
      var ne = v(N, 2);
      {
        var re = (D) => {
          var q = cf(), I = v(u(q), 2);
          tt(I, 21, () => n(c), (W) => W.value, (W, G) => {
            var ae = of();
            let pe;
            var he = u(ae);
            F(() => {
              pe = je(ae, 1, "segment svelte-qfl0n1", null, pe, { on: n(G).value === n(i) }), Me(ae, "aria-checked", n(G).value === n(i)), S(he, n(G).label);
            }), $("click", ae, () => f(n(G).value)), x(W, ae);
          }), x(D, q);
        };
        J(ne, (D) => {
          n(c).length && D(re);
        });
      }
      var z = v(ne, 2);
      {
        var C = (D) => {
          var q = uf();
          x(D, q);
        };
        J(z, (D) => {
          s() && D(C);
        });
      }
      x(R, P);
    };
    J(y, (R) => {
      t.stacking.on && R(p);
    });
  }
  var b = v(y, 2);
  {
    var T = (R) => {
      var P = ff(), N = u(P), K = u(N), ne = v(N, 2), re = u(ne), z = v(re, 2);
      F(
        (C) => S(K, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Ve(a().photos)]
      ), $("click", re, () => w(o, null)), $("click", z, () => {
        const C = n(o);
        w(o, null), l()(C);
      }), x(R, P);
    };
    J(b, (R) => {
      n(o) && R(T);
    });
  }
  F(() => {
    Me(g, "aria-checked", t.stacking.on), m = je(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), $("click", g, () => d({ on: !t.stacking.on })), x(e, _), ft();
}
_t(["click"]);
var pf = /* @__PURE__ */ M('<span class="badge"> </span>'), gf = /* @__PURE__ */ M("Filters<!>", 1), _f = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), bf = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), mf = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), wf = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), yf = /* @__PURE__ */ M('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), xf = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), kf = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Sf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Ef = /* @__PURE__ */ M('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), Tf = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), Mf = /* @__PURE__ */ M('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), Af = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Rf(e, t) {
  dt(t, !0);
  const r = (ce, Pe = xn, Fe) => {
    let j = /* @__PURE__ */ bs(() => oi(Fe?.(), !1));
    var O = _f();
    let le;
    var ge = u(O);
    {
      var Be = (V) => {
        var ue = Sn();
        F(() => S(ue, n(he))), x(V, ue);
      }, De = (V) => {
        var ue = gf(), xe = v(qe(ue));
        {
          var we = (Ae) => {
            var ye = pf(), Ne = u(ye);
            F(() => S(Ne, n(be))), x(Ae, ye);
          };
          J(xe, (Ae) => {
            n(be) && Ae(we);
          });
        }
        x(V, ue);
      }, Xe = (V) => {
        var ue = Sn("Stacks");
        x(V, ue);
      };
      J(ge, (V) => {
        Pe() === "sort" ? V(Be) : Pe() === "filters" ? V(De, 1) : V(Xe, -1);
      });
    }
    F(() => {
      le = je(O, 1, "menu svelte-zne36e", null, le, { open: n(C) === Pe(), on: n(j) }), Me(O, "aria-expanded", n(C) === Pe());
    }), $("click", O, (V) => ve(Pe(), V)), x(ce, O);
  };
  let a = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), l = oe(t, "sort", 3, "newest"), c = oe(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = oe(t, "total", 3, null), o = oe(t, "tiles", 3, null), d = oe(t, "stacked", 3, null), f = oe(t, "loading", 3, !1), _ = oe(t, "day", 3, null), g = oe(t, "selecting", 3, !1), h = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = oe(t, "onfilter", 3, () => {
  }), y = oe(t, "onsort", 3, () => {
  }), p = oe(t, "onstack", 3, () => {
  }), b = oe(t, "onclear", 3, () => {
  }), T = oe(t, "onday", 3, () => {
  }), R = oe(t, "onleaveday", 3, () => {
  }), P = oe(t, "onselecting", 3, () => {
  }), N = oe(t, "onshare", 3, () => {
  }), K = oe(t, "ondeselect", 3, () => {
  }), ne = oe(t, "onstackthese", 3, null), re = oe(t, "fixing", 3, !1), z = oe(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), D = /* @__PURE__ */ Z(null), q = /* @__PURE__ */ Z(0), I = /* @__PURE__ */ Z(null);
  const W = /* @__PURE__ */ B(() => o() ?? i()), G = /* @__PURE__ */ B(() => c().on ? d() ?? 0 : 0), ae = /* @__PURE__ */ B(() => (a()?.dimensions ?? []).filter((ce) => ce.options.length > 0 || s()[ce.name]?.length)), pe = /* @__PURE__ */ B(() => a()?.sorts ?? []), he = /* @__PURE__ */ B(() => n(pe).find((ce) => ce.value === l())?.label ?? l()), be = /* @__PURE__ */ B(() => Object.values(s()).reduce((ce, Pe) => ce + Pe.length, 0)), fe = /* @__PURE__ */ B(() => n(ae).flatMap((ce) => (s()[ce.name] ?? []).map((Pe) => ({
    dimension: ce.name,
    value: Pe,
    title: ce.title,
    label: ce.options.find((Fe) => Fe.value === Pe)?.label ?? String(Pe)
  }))));
  function A(ce) {
    m()(ce.dimension, s()[ce.dimension].filter((Pe) => Pe !== ce.value));
  }
  const U = { sort: 216, filters: 540, stacks: 304 }, H = /* @__PURE__ */ B(() => Math.min(U[n(C)] ?? 0, n(q))), Q = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(q) - n(H))));
  function ve(ce, Pe) {
    w(I, Pe.currentTarget, !0), w(C, n(C) === ce ? "" : ce, !0);
  }
  function Y() {
    w(C, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function ie(ce) {
    ce.key === "Escape" && n(C) && Y();
  }
  function Se(ce) {
    n(C) && !ce.target.closest(".popover, [aria-haspopup]") && w(C, "");
  }
  function Te(ce) {
    n(C) && !ce.target.closest(".popover, [aria-haspopup]") && w(C, "");
  }
  Lt(() => {
    _()?.day, w(C, "");
  }), un(() => {
    const ce = new ResizeObserver(([Pe]) => {
      const Fe = Math.round(Pe.borderBoxSize?.[0]?.blockSize ?? Pe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Fe + "px");
    });
    return ce.observe(n(D)), () => {
      ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var de = Af();
  Ut("keydown", Xt, ie), Ut("pointerdown", Xt, Se), Ut("focusin", Xt, Te);
  var se = qe(de), me = u(se), Re = u(me);
  let Ie;
  var He = u(Re), $e = u(He), _e = v(He, 2), Oe = u(_e), Ge = v(_e, 2);
  {
    var Je = (ce) => {
      var Pe = bf(), Fe = v(qe(Pe), 2), j = u(Fe), O = v(Fe, 2), le = u(O);
      F(
        (ge) => {
          S(j, ge), S(le, n(G) === 1 ? "stack" : "stacks");
        },
        [() => Ve(n(G))]
      ), x(ce, Pe);
    };
    J(Ge, (ce) => {
      n(G) && ce(Je);
    });
  }
  bn(Re, (ce) => mn?.(ce));
  var Ye = v(me, 2), Ue = u(Ye);
  let et;
  var bt = u(Ue);
  {
    var pt = (ce) => {
      var Pe = mf(), Fe = qe(Pe), j = u(Fe), O = v(Fe, 2), le = u(O), ge = v(le, 2), Be = u(ge), De = v(ge, 2), Xe = v(O, 2), V = u(Xe);
      r(V, () => "stacks", () => c().on);
      var ue = v(V, 2);
      ps(ue, {}), F(
        (xe, we, Ae) => {
          Me(le, "title", xe), le.disabled = !_().previous, S(Be, we), Me(De, "title", Ae), De.disabled = !_().next;
        },
        [
          () => _().previous ? Xr(_().previous) : "No earlier photos",
          () => Xr(_().day),
          () => _().next ? Xr(_().next) : "No later photos"
        ]
      ), $("click", j, () => R()()), $("click", le, () => T()(_().previous)), $("click", De, () => T()(_().next)), x(ce, Pe);
    }, vt = (ce) => {
      var Pe = xf(), Fe = qe(Pe), j = u(Fe);
      r(j, () => "sort");
      var O = v(j, 2);
      r(O, () => "filters", () => n(be) > 0);
      var le = v(O, 2);
      r(le, () => "stacks", () => c().on);
      var ge = v(le, 2);
      let Be;
      var De = v(ge, 2);
      {
        var Xe = (Ae) => {
          var ye = yf(), Ne = u(ye);
          tt(Ne, 17, () => n(fe), (ut) => ut.dimension + " " + ut.value, (ut, rt) => {
            var Qe = wf(), st = u(Qe), ht = u(st);
            F(() => {
              Me(Qe, "title", `${n(rt).title ?? ""}: ${n(rt).label ?? ""}`), Me(Qe, "aria-label", `Remove ${n(rt).title ?? ""}: ${n(rt).label ?? ""}`), S(ht, n(rt).label);
            }), $("click", Qe, () => A(n(rt))), x(ut, Qe);
          });
          var nt = v(Ne, 2);
          $("click", nt, () => b()()), x(Ae, ye);
        };
        J(De, (Ae) => {
          n(fe).length && Ae(Xe);
        });
      }
      var V = v(Fe, 2), ue = u(V);
      ps(ue, {});
      var xe = v(ue, 2), we = v(xe, 2);
      F(() => {
        Be = je(ge, 1, "menu svelte-zne36e", null, Be, { on: g() }), Me(ge, "aria-checked", g());
      }), $("click", ge, () => P()(!g())), $("click", xe, () => location.assign("/add")), $("click", we, () => z()()), x(ce, Pe);
    };
    J(bt, (ce) => {
      _() ? ce(pt) : ce(vt, -1);
    });
  }
  bn(Ue, (ce) => mn?.(ce));
  var ct = v(Ue, 2);
  {
    var at = (ce) => {
      Ka(ce, {
        label: "Sort",
        get left() {
          return n(Q);
        },
        get width() {
          return n(H);
        },
        children: (Pe, Fe) => {
          var j = Sf();
          tt(j, 21, () => n(pe), (O) => O.value, (O, le) => {
            var ge = kf();
            let Be;
            var De = u(ge), Xe = u(De);
            F(() => {
              Be = je(ge, 1, "item", null, Be, { on: n(le).value === l() }), Me(ge, "aria-checked", n(le).value === l()), Me(ge, "data-current", n(le).value === l()), S(Xe, n(le).label);
            }), $("click", ge, () => {
              y()(n(le).value), Y();
            }), x(O, ge);
          }), x(Pe, j);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (ce) => {
      Ka(ce, {
        label: "Filters",
        get left() {
          return n(Q);
        },
        get width() {
          return n(H);
        },
        children: (Pe, Fe) => {
          tf(Pe, {
            get dimensions() {
              return n(ae);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(W);
            },
            get onfilter() {
              return m();
            },
            get onclear() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Pt = (ce) => {
      Ka(ce, {
        label: "Stacks",
        get left() {
          return n(Q);
        },
        get width() {
          return n(H);
        },
        children: (Pe, Fe) => {
          {
            let j = /* @__PURE__ */ B(() => a()?.stacking), O = /* @__PURE__ */ B(() => !f() && i() !== null && i() === o());
            hf(Pe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(j);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(O);
              },
              get onstack() {
                return p();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    J(ct, (ce) => {
      n(C) === "sort" ? ce(at) : n(C) === "filters" ? ce(Rt, 1) : n(C) === "stacks" && ce(Pt, 2);
    });
  }
  An(se, (ce) => w(D, ce), () => n(D));
  var Ct = v(se, 2);
  {
    var xt = (ce) => {
      var Pe = Mf(), Fe = u(Pe), j = u(Fe);
      {
        var O = (we) => {
          var Ae = Ef(), ye = qe(Ae), Ne = u(ye), nt = v(ye, 2), ut = u(nt);
          F(
            (rt) => {
              S(Ne, rt), S(ut, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => Ve(h().stacks)]
          ), x(we, Ae);
        };
        J(j, (we) => {
          h().stacks && we(O);
        });
      }
      var le = v(j, 2), ge = u(le), Be = v(le, 2), De = u(Be), Xe = v(Fe, 2);
      {
        var V = (we) => {
          var Ae = Tf();
          F(() => Ae.disabled = re()), $("click", Ae, () => ne()()), x(we, Ae);
        };
        J(Xe, (we) => {
          ne() && we(V);
        });
      }
      var ue = v(Xe, 2), xe = v(ue, 2);
      bn(Pe, (we) => mn?.(we)), F(
        (we) => {
          S(ge, we), S(De, h().photos === 1 ? "photo" : "photos");
        },
        [() => Ve(h().photos)]
      ), $("click", ue, () => N()()), $("click", xe, () => K()()), x(ce, Pe);
    };
    J(Ct, (ce) => {
      h().photos && !_() && ce(xt);
    });
  }
  F(
    (ce) => {
      Ie = je(Re, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: n(G) > 0, loading: f() }), Me(Re, "aria-busy", f()), S($e, ce), S(Oe, n(W) === 1 ? "photo" : "photos"), et = je(Ue, 1, "glass lifts bar svelte-zne36e", null, et, { chipped: n(fe).length > 0 });
    },
    [() => n(W) === null ? "…" : Ve(n(W))]
  ), Zr(Ye, "clientWidth", (ce) => w(q, ce)), x(e, de), ft();
}
_t(["click"]);
function Pf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Cf(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Of(e) {
  return { action: "remove", photos: [e.s] };
}
function Lf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Nf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const fn = 4, Vr = 220, jf = 340, Pa = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, If = 3;
function Fo(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Pa[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, l) => s + l, 0);
}
function $r(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Ff(e, t, r, a, s, l) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, o = 0, d = 0, f = 1 / 0;
    for (; i < e.length && (o += $r(e[i]), d += $r(e[i]) * Fo(l, e[i]), i++, f = (r - fn * (i - c - 1) + d) / o, !(f <= Vr)); )
      ;
    if (f > Vr && !a) break;
    s(c, i, Math.round(f > jf ? Vr : f)), c = i;
  }
  return c;
}
function Os(e, t, r, a) {
  const s = [];
  let l = 0;
  for (let c = e.from; c < e.to; c++) {
    const i = Fo(a, t[c]), o = Math.round($r(t[c]) * (e.height - i)), d = c === e.to - 1 && l + o > r * 0.8 ? r - l : o;
    s.push({ index: c, x: l, w: d, dy: i }), l += d + fn;
  }
  return s;
}
function zf(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Df(e, t, r, a) {
  const { steps: s, lean: l } = Pa[e], c = Math.min(l, r * 0.1 / s.reduce((o, d) => o + d, 0));
  let i = 0;
  return s.slice(0, t).map((o, d) => {
    i += o;
    const f = 1 - 2 * i * c / r, _ = (g) => ({ y: -g - a * (1 - f) / 2, s: f });
    return { rest: _(i), open: _(i + If * (d + 1) / t) };
  });
}
function Ga(e, t, r, a, s) {
  const l = $n(e, a.top, a.bottom);
  if (!l) return [];
  const c = [];
  for (let i = l[0]; i <= l[1]; i++) {
    const o = e[i];
    if (!(o.top > a.bottom || o.top + o.height < a.top))
      for (const d of Os(o, t, r, s))
        o.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && c.push(d.index);
  }
  return c;
}
function $n(e, t, r) {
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
var qf = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt=""/>'), Bf = /* @__PURE__ */ M('<span class="is svelte-5g1i2z">Cover</span>'), Hf = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Uf = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Yf = /* @__PURE__ */ M('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Kf = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Wf = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Gf = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Xf(e, t) {
  dt(t, !0);
  let r = oe(t, "frames", 19, () => []), a = oe(t, "cover", 3, null), s = oe(t, "origin", 3, null), l = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = oe(t, "caption", 3, async () => null), i = oe(t, "onsameday", 3, null), o = oe(t, "name", 3, null), d = oe(t, "onfix", 3, () => {
  }), f = oe(t, "fixing", 3, !1), _ = oe(t, "still", 3, !1), g = oe(t, "back", 3, !1), h = oe(t, "forward", 3, !1), m = oe(t, "onstep", 3, () => {
  }), y = oe(t, "onreveal", 3, () => {
  }), p = oe(t, "onclose", 3, () => {
  }), b = /* @__PURE__ */ Z(it(document.documentElement.clientWidth)), T = /* @__PURE__ */ Z(it(document.documentElement.clientHeight));
  const R = 84, P = 44, N = /* @__PURE__ */ B(() => n(b) < 640), K = /* @__PURE__ */ B(() => n(N) ? 64 : 28), ne = /* @__PURE__ */ B(() => n(N) ? 12 : 72), re = /* @__PURE__ */ B(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), z = /* @__PURE__ */ B(() => r().findIndex((V) => V.id === a()));
  let C = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Set()));
  const q = 4, I = 25, W = { x: 0, y: 0, w: 0, h: 0 }, G = /* @__PURE__ */ B(() => Math.max(0, n(b) - n(ne) * 2)), ae = /* @__PURE__ */ B(() => Math.max(0, n(T) - n(K) - R)), pe = /* @__PURE__ */ B(() => n(G) > 0 && n(ae) > 0 ? A(r(), n(G), n(ae)) : r().map(() => W));
  function he(V, ue, xe) {
    const we = [];
    let Ae = 0, ye = 0;
    for (let Ne = 0; Ne < V.length; Ne++)
      ye += $r(V[Ne]), ye * xe + fn * (Ne - Ae) >= ue && (we.push({ from: Ae, to: Ne + 1, sum: ye }), Ae = Ne + 1, ye = 0);
    return Ae < V.length && we.push({ from: Ae, to: V.length, sum: ye }), we;
  }
  function be(V, ue, xe) {
    return V.map((we, Ae) => {
      const ye = (ue - fn * (we.to - we.from - 1)) / we.sum;
      return Ae === V.length - 1 && ye > xe ? xe : ye;
    });
  }
  function fe(V, ue, xe) {
    return be(V, ue, xe).reduce((we, Ae) => we + Ae, 0) + fn * (V.length - 1);
  }
  function A(V, ue, xe) {
    let we = q, Ae = Math.max(q, xe);
    for (let rt = 0; rt < I; rt++) {
      const Qe = (we + Ae) / 2;
      fe(he(V, ue, Qe), ue, Qe) <= xe ? we = Qe : Ae = Qe;
    }
    const ye = he(V, ue, we), Ne = be(ye, ue, we), nt = [];
    let ut = (xe - (Ne.reduce((rt, Qe) => rt + Qe, 0) + fn * (ye.length - 1))) / 2;
    return ye.forEach((rt, Qe) => {
      const st = Ne[Qe], ht = [];
      for (let X = rt.from; X < rt.to; X++) ht.push($r(V[X]) * st);
      const k = ht.reduce((X, te) => X + te, 0) + fn * (ht.length - 1);
      let L = (ue - k) / 2;
      for (const X of ht)
        nt.push({
          x: Math.round(L),
          y: Math.round(ut),
          w: Math.round(X),
          h: Math.round(st)
        }), L += X + fn;
      ut += st + fn;
    }), nt;
  }
  function U(V, ue) {
    const xe = V.id === a() ? s() : l().get(V.id);
    if (!xe || !ue.w || !ue.h) return null;
    const we = xe.left + xe.width / 2 - (n(ne) + ue.x + ue.w / 2), Ae = xe.top - n(Q) + xe.height / 2 - (n(K) + ue.y + ue.h / 2);
    return `translate(${we}px, ${Ae}px) scale(${xe.width / ue.w}, ${xe.height / ue.h})`;
  }
  let H = window.scrollY, Q = /* @__PURE__ */ Z(0);
  Lt(() => {
    s(), H = window.scrollY;
  });
  let ve = /* @__PURE__ */ Z(null);
  Lt(() => {
    const V = a();
    w(ve, null);
    const ue = setTimeout(
      async () => {
        const xe = await c()(V);
        V === a() && w(ve, xe, !0);
      },
      90
    );
    return () => clearTimeout(ue);
  });
  const Y = 1600;
  let ie = /* @__PURE__ */ Z(!1), Se = 0;
  function Te() {
    w(ie, !1), clearTimeout(Se), Se = setTimeout(() => w(ie, !0), Y);
  }
  const de = 220;
  let se = /* @__PURE__ */ Z(!1), me = 0;
  function Re() {
    n(se) || (w(Q, window.scrollY - H), w(se, !0), me = setTimeout(p(), de));
  }
  function Ie(V, ue = !1) {
    n(se) || m()(V, ue);
  }
  function He(V) {
    if (V.key === "Escape") {
      Re();
      return;
    }
    V.key !== "ArrowLeft" && V.key !== "ArrowRight" || (V.preventDefault(), Ie(V.key === "ArrowLeft" ? -1 : 1, V.repeat));
  }
  function $e(V) {
    V.target.closest(".frame, .lane, .actions") || Re();
  }
  function _e(V) {
    n(se) || (y()(V), Re());
  }
  un(() => (n(C)?.focus(), Te(), () => {
    clearTimeout(Se), clearTimeout(me);
  }));
  var Oe = Gf();
  Ut("keydown", Xt, He), Ut("pointerdown", Xt, $e), Ut("pointermove", Xt, Te);
  let Ge;
  Tt(Oe, "", {}, { "--leave": "220ms" });
  var Je = u(Oe);
  let Ye;
  tt(Je, 23, r, (V) => V.id, (V, ue, xe) => {
    var we = Yf();
    let Ae, ye;
    var Ne = u(we), nt = u(Ne);
    {
      var ut = (L) => {
        var X = qf();
        F(() => Me(X, "src", `/t/${n(ue).s ?? ""}.webp`)), x(L, X);
      }, rt = /* @__PURE__ */ B(() => n(xe) === n(z) || l().has(n(ue).id));
      J(nt, (L) => {
        n(rt) && L(ut);
      });
    }
    var Qe = v(nt, 2);
    let st;
    var ht = v(Ne, 2);
    {
      var k = (L) => {
        var X = Uf();
        let te;
        var Ee = u(X);
        {
          var Ce = (lt) => {
            var Mt = Bf();
            x(lt, Mt);
          }, Le = (lt) => {
            var Mt = Hf();
            F(() => Mt.disabled = f()), $("click", Mt, () => d()("cover", n(ue))), x(lt, Mt);
          };
          J(Ee, (lt) => {
            n(xe) === n(z) ? lt(Ce) : lt(Le, -1);
          });
        }
        var ze = v(Ee, 2);
        F(() => {
          te = je(X, 1, "tools svelte-5g1i2z", null, te, { small: n(pe)[n(xe)].w < 236 }), ze.disabled = f();
        }), $("click", ze, () => d()("remove", n(ue))), x(L, X);
      };
      J(ht, (L) => {
        r().length > 1 && o() && L(k);
      });
    }
    F(
      (L, X, te) => {
        Ae = je(we, 1, "frame svelte-5g1i2z", null, Ae, L), ye = Tt(we, "", ye, X), Me(Qe, "src", `/d/${n(ue).s ?? ""}.webp`), st = je(Qe, 1, "svelte-5g1i2z", null, st, te);
      },
      [
        () => ({
          cover: n(xe) === n(z),
          flies: n(xe) === n(z) || l().has(n(ue).id)
        }),
        () => ({
          left: `${n(pe)[n(xe)].x ?? ""}px`,
          top: `${n(pe)[n(xe)].y ?? ""}px`,
          width: `${n(pe)[n(xe)].w ?? ""}px`,
          height: `${n(pe)[n(xe)].h ?? ""}px`,
          "--flight": U(n(ue), n(pe)[n(xe)])
        }),
        () => ({ loaded: n(D).has(n(ue).id) })
      ]
    ), $("click", Ne, () => _e(n(ue))), Ut("load", Qe, () => w(D, new Set(n(D)).add(n(ue).id), !0)), x(V, we);
  });
  var Ue = v(Je, 2);
  let et;
  var bt = u(Ue), pt = u(bt), vt = v(bt, 2);
  {
    var ct = (V) => {
      var ue = Kf(), xe = v(u(ue)), we = u(xe);
      F(
        (Ae) => {
          ue.disabled = !n(ve)?.day, S(we, Ae);
        },
        [() => n(ve)?.day ? Ve(n(ve).count) : ""]
      ), $("click", ue, () => i()(a())), x(V, ue);
    };
    J(vt, (V) => {
      i() && V(ct);
    });
  }
  var at = v(vt, 2), Rt = v(at, 2);
  {
    var Pt = (V) => {
      var ue = Wf(), xe = u(ue);
      F(() => {
        ue.disabled = f(), S(xe, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), $("click", ue, () => d()("reset")), x(V, ue);
    }, Ct = /* @__PURE__ */ B(() => o() && (r().length > 1 || Nf(o())));
    J(Rt, (V) => {
      n(Ct) && V(Pt);
    });
  }
  var xt = v(Ue, 2);
  let ce, Pe;
  var Fe = u(xt);
  bn(Fe, (V) => mn?.(V));
  var j = v(xt, 2);
  let O, le;
  var ge = u(j);
  bn(ge, (V) => mn?.(V));
  var Be = v(j, 2);
  let De;
  var Xe = u(Be);
  bn(Xe, (V) => mn?.(V)), An(Oe, (V) => w(C, V), () => n(C)), F(
    (V) => {
      Ge = je(Oe, 1, "glass pane svelte-5g1i2z", null, Ge, {
        resting: n(ie),
        leaving: n(se),
        still: _()
      }), Me(Oe, "aria-label", n(re)), Ye = Tt(Je, "", Ye, { inset: `${n(K) ?? ""}px ${n(ne) ?? ""}px 84px` }), et = je(Ue, 1, "glass actions svelte-5g1i2z", null, et, { narrow: n(N) }), S(pt, V), ce = je(xt, 1, "lane svelte-5g1i2z", null, ce, { narrow: n(N) }), Pe = Tt(xt, "", Pe, {
        width: "44px",
        left: `${(n(N) ? n(ne) : (n(ne) - P) / 2) ?? ""}px`
      }), Fe.disabled = !g(), O = je(j, 1, "lane svelte-5g1i2z", null, O, { narrow: n(N) }), le = Tt(j, "", le, {
        width: "44px",
        right: `${(n(N) ? n(ne) : (n(ne) - P) / 2) ?? ""}px`
      }), ge.disabled = !h(), De = Tt(Be, "", De, {
        width: "44px",
        right: `${(n(N) ? n(ne) : (n(ne) - P) / 2) ?? ""}px`
      });
    },
    [
      () => n(ve)?.day ? Xr(n(ve).day, n(N) ? "short" : "long") : ""
    ]
  ), $("click", at, () => _e(r()[Math.max(0, n(z))])), $("click", Fe, () => Ie(-1)), $("click", ge, () => Ie(1)), $("click", Xe, Re), Zr(Oe, "clientWidth", (V) => w(b, V)), Zr(Oe, "clientHeight", (V) => w(T, V)), x(e, Oe), ft();
}
_t(["click"]);
var Vf = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Jf = /* @__PURE__ */ M(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Qf = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Zf = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), $f = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function ev(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function l() {
    w(a, !0), w(s, null);
    try {
      w(r, await yt.probe(), !0);
    } catch (h) {
      w(s, String(h), !0);
    } finally {
      w(a, !1);
    }
  }
  var c = $f(), i = u(c), o = u(i), d = v(i, 2);
  {
    var f = (h) => {
      var m = Vf(), y = u(m);
      F(() => S(y, n(s))), x(h, m);
    }, _ = (h) => {
      var m = En(), y = qe(m);
      {
        var p = (T) => {
          var R = Jf(), P = v(u(R), 2);
          F(
            (N) => S(P, ` above are formats the header
        reader cannot measure (${N ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), x(T, R);
        }, b = (T) => {
          var R = Qf(), P = u(R), N = u(P), K = v(P, 2), ne = u(K);
          F(
            (re) => {
              S(N, re), S(ne, n(r).command);
            },
            [() => Ve(n(r).worklist)]
          ), x(T, R);
        };
        J(y, (T) => {
          n(r).worklist === 0 ? T(p) : T(b, -1);
        });
      }
      x(h, m);
    }, g = (h) => {
      var m = Zf(), y = u(m);
      F(() => S(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), x(h, m);
    };
    J(d, (h) => {
      n(s) ? h(f) : n(r) ? h(_, 1) : h(g, -1);
    });
  }
  F(() => {
    i.disabled = n(a), S(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), $("click", i, l), x(e, c), ft();
}
_t(["click"]);
var tv = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), nv = /* @__PURE__ */ M('<pre class="svelte-1xjbga"> </pre>'), rv = /* @__PURE__ */ M('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), av = /* @__PURE__ */ M(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), sv = /* @__PURE__ */ M('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), lv = /* @__PURE__ */ M('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), ov = /* @__PURE__ */ M(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), iv = /* @__PURE__ */ M('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), cv = /* @__PURE__ */ M(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function uv(e, t) {
  dt(t, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(null);
  const i = /* @__PURE__ */ B(() => n(a)?.state === "running"), o = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function d() {
    try {
      const R = await yt.rebuildStatus();
      w(a, R, !0), w(l, null), R.state === "done" && R.started_at !== n(c) && (w(c, R.started_at, !0), t.oncomplete?.());
    } catch (R) {
      w(l, String(R), !0);
    }
  }
  un(() => {
    d();
  }), Lt(() => {
    if (!n(i)) return;
    const R = setInterval(d, 700);
    return () => clearInterval(R);
  });
  async function f() {
    w(s, !0), w(l, null);
    try {
      w(a, await yt.rebuild(), !0);
    } catch (R) {
      w(l, String(R), !0);
    }
  }
  function _(R) {
    R.key === "Escape" && w(s, !1);
  }
  var g = cv();
  Ut("keydown", Xt, _);
  var h = qe(g), m = u(h), y = u(m), p = v(m, 2), b = v(h, 2);
  {
    var T = (R) => {
      var P = iv(), N = qe(P), K = v(N, 2), ne = u(K), re = v(u(ne), 4), z = u(re), C = v(re, 2), D = v(ne, 2);
      {
        var q = (fe) => {
          var A = tv(), U = u(A);
          F(() => S(U, n(l))), x(fe, A);
        };
        J(D, (fe) => {
          n(l) && fe(q);
        });
      }
      var I = v(D, 2);
      tt(I, 17, () => n(a)?.steps ?? [], Nn, (fe, A) => {
        var U = rv();
        let H;
        var Q = u(U), ve = u(Q), Y = u(ve);
        {
          var ie = (_e) => {
            var Oe = Sn("✓");
            x(_e, Oe);
          }, Se = (_e) => {
            var Oe = Sn("✕");
            x(_e, Oe);
          }, Te = (_e) => {
            var Oe = Sn("·");
            x(_e, Oe);
          }, de = (_e) => {
            var Oe = Sn(" ");
            x(_e, Oe);
          };
          J(Y, (_e) => {
            n(A).state === "done" ? _e(ie) : n(A).state === "failed" ? _e(Se, 1) : n(A).state === "running" ? _e(Te, 2) : _e(de, -1);
          });
        }
        var se = v(ve, 2), me = u(se), Re = v(se, 4), Ie = u(Re), He = v(Q, 2);
        {
          var $e = (_e) => {
            var Oe = nv(), Ge = u(Oe);
            F((Je) => S(Ge, Je), [() => n(A).log.join(`
`)]), x(_e, Oe);
          };
          J(He, (_e) => {
            n(A).log.length && _e($e);
          });
        }
        F(() => {
          H = je(U, 1, "step svelte-1xjbga", null, H, {
            on: n(A).state === "running",
            bad: n(A).state === "failed"
          }), S(me, r[n(A).name] ?? n(A).name), S(Ie, n(A).seconds === null ? "" : n(A).seconds + "s");
        }), x(fe, U);
      });
      var W = v(I, 2);
      {
        var G = (fe) => {
          var A = av(), U = qe(A), H = u(U);
          F(() => S(H, n(a).error)), x(fe, A);
        }, ae = (fe) => {
          var A = sv();
          x(fe, A);
        }, pe = (fe) => {
          var A = lv();
          x(fe, A);
        };
        J(W, (fe) => {
          n(a)?.state === "failed" ? fe(G) : n(a)?.state === "done" ? fe(ae, 1) : n(i) && fe(pe, 2);
        });
      }
      var he = v(W, 2);
      {
        var be = (fe) => {
          var A = ov(), U = v(u(A), 6), H = u(U);
          F(() => S(H, `python -m photolib.restore_state ${n(o) ?? ""}`)), x(fe, A);
        };
        J(he, (fe) => {
          n(o) && fe(be);
        });
      }
      F(() => S(z, `${n(a)?.seconds ?? 0 ?? ""}s`)), $("click", N, () => w(s, !1)), $("click", C, () => w(s, !1)), x(R, P);
    };
    J(b, (R) => {
      n(s) && R(T);
    });
  }
  F(() => {
    m.disabled = n(i), S(y, n(i) ? "applying…" : "Apply to grid"), p.disabled = !n(a) || n(a).state === "idle";
  }), $("click", m, f), $("click", p, () => w(s, !0)), x(e, g), ft();
}
_t(["click"]);
var dv = /* @__PURE__ */ M('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), _l = /* @__PURE__ */ M("<option> </option>"), fv = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), vv = /* @__PURE__ */ M('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), hv = /* @__PURE__ */ M('<div class="none muted svelte-bqi9ky"> </div>'), pv = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><!></div>');
function gv(e, t) {
  dt(t, !0);
  let r = oe(t, "candidate", 3, null), a = oe(t, "saving", 3, !1);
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
  }, c = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ B(() => r() ? l[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ B(() => !!r() && r().op !== "is null");
  function d(y, p) {
    const b = { ...r(), [y]: p };
    if (y === "column") {
      const T = l[p] ?? ["="];
      T.includes(b.op) || (b.op = T[0]), b.value = c.has(p) ? 0 : "";
    }
    y === "op" && p === "is null" && (b.value = null), y === "value" && c.has(b.column) && (b.value = Number(p) || 0), t.onedit(b);
  }
  var f = pv(), _ = u(f);
  {
    var g = (y) => {
      var p = dv(), b = u(p), T = u(b), R = v(b, 2), P = u(R);
      F(() => {
        S(T, `${t.screen.title ?? ""} does not save a rule.`), S(P, t.screen.blurb);
      }), x(y, p);
    }, h = (y) => {
      var p = vv(), b = qe(p), T = u(b);
      tt(T, 21, () => s, Nn, (A, U) => {
        var H = _l(), Q = u(H), ve = {};
        F(() => {
          S(Q, n(U)), ve !== (ve = n(U)) && (H.value = (H.__value = n(U)) ?? "");
        }), x(A, H);
      });
      var R;
      da(T);
      var P = v(T, 2);
      tt(P, 21, () => n(i), Nn, (A, U) => {
        var H = _l(), Q = u(H), ve = {};
        F(() => {
          S(Q, n(U)), ve !== (ve = n(U)) && (H.value = (H.__value = n(U)) ?? "");
        }), x(A, H);
      });
      var N;
      da(P);
      var K = v(P, 2);
      {
        var ne = (A) => {
          var U = fv();
          F(() => mr(U, r().value ?? "")), $("input", U, (H) => d("value", H.currentTarget.value)), x(A, U);
        };
        J(K, (A) => {
          n(o) && A(ne);
        });
      }
      var re = v(K, 2), z = u(re);
      z.value = z.__value = "exclude";
      var C = v(z);
      C.value = C.__value = "include";
      var D;
      da(re);
      var q = v(re, 2), I = u(q);
      I.value = I.__value = "end";
      var W = v(I);
      W.value = W.__value = "0";
      var G;
      da(q);
      var ae = v(q, 2), pe = u(ae), he = v(ae, 2), be = v(b, 2), fe = u(be);
      F(
        (A, U) => {
          R !== (R = r().column) && (T.value = (T.__value = r().column) ?? "", Yr(T, r().column)), N !== (N = r().op) && (P.value = (P.__value = r().op) ?? "", Yr(P, r().op)), D !== (D = r().decision ?? "exclude") && (re.value = (re.__value = r().decision ?? "exclude") ?? "", Yr(re, r().decision ?? "exclude")), G !== (G = A) && (q.value = (q.__value = A) ?? "", Yr(q, A)), ae.disabled = a(), S(pe, a() ? "saving…" : "Confirm"), S(fe, `${U ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => Id(r())
        ]
      ), $("change", T, (A) => d("column", A.currentTarget.value)), $("change", P, (A) => d("op", A.currentTarget.value)), $("change", re, (A) => d("decision", A.currentTarget.value)), $("change", q, (A) => d("at", A.currentTarget.value)), $("click", ae, function(...A) {
        t.onconfirm?.apply(this, A);
      }), $("click", he, function(...A) {
        t.onclear?.apply(this, A);
      }), x(y, p);
    }, m = (y) => {
      var p = hv(), b = u(p);
      F(() => S(b, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), x(y, p);
    };
    J(_, (y) => {
      t.screen.rule === !1 ? y(g) : r() ? y(h, 1) : y(m, -1);
    });
  }
  x(e, f), ft();
}
_t(["change", "input", "click"]);
var _v = /* @__PURE__ */ M('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), bv = /* @__PURE__ */ M('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), mv = /* @__PURE__ */ M('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), wv = /* @__PURE__ */ M('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function yv(e, t) {
  dt(t, !0);
  let r = oe(t, "rules", 19, () => []), a = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var l = wv(), c = u(l), i = v(u(c)), o = u(i), d = v(c, 2);
  {
    var f = (m) => {
      var y = _v();
      x(m, y);
    };
    J(d, (m) => {
      r().length === 0 && m(f);
    });
  }
  var _ = v(d, 2);
  tt(_, 19, r, (m) => m.id, (m, y, p) => {
    var b = bv();
    let T;
    var R = u(b), P = u(R), N = u(P), K = v(P, 2), ne = u(K), re = v(K, 2), z = u(re), C = v(R, 2), D = u(C), q = u(D), I = v(D, 2), W = u(I), G = v(I, 4), ae = v(G, 2), pe = v(ae, 2);
    F(
      (he, be) => {
        T = je(b, 1, "rule svelte-aof9c2", null, T, { exclude: n(y).decision === "exclude" }), S(N, n(p)), S(ne, n(y).predicate), S(z, n(y).decision), S(q, `${he ?? ""} paths`), S(W, be), G.disabled = s() || n(p) === 0, ae.disabled = s() || n(p) === r().length - 1, pe.disabled = s();
      },
      [
        () => Ve(n(y).paths),
        () => qt(n(y).bytes)
      ]
    ), $("click", G, () => t.onmove(n(y), n(p) - 1)), $("click", ae, () => t.onmove(n(y), n(p) + 1)), $("click", pe, () => t.ondelete(n(y))), x(m, b);
  });
  var g = v(_, 2);
  {
    var h = (m) => {
      var y = mv(), p = v(u(y), 2), b = u(p), T = u(b), R = v(b, 2), P = u(R);
      F(
        (N, K) => {
          S(T, `${N ?? ""} paths`), S(P, K);
        },
        [
          () => Ve(a().paths),
          () => qt(a().bytes)
        ]
      ), x(m, y);
    };
    J(g, (m) => {
      a() && m(h);
    });
  }
  F(() => S(o, `${r().length ?? ""} rules · top-down, first match wins`)), x(e, l), ft();
}
_t(["click"]);
function Ls(e) {
  return e.k ?? e.s;
}
function fa(e) {
  const t = e.m ?? [e];
  return {
    key: Ls(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function xv(e, t) {
  const r = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const c = r.get(l.key);
    return c === void 0 || kv(l.ids, c.ids) ? l : (a = !0, c);
  });
  return a ? s : e;
}
function kv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Sv(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function bl(e, t, r) {
  if (!r) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Ev(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Tv(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${zo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function zo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Mv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Tv(e) + `
` + r;
}
const kr = 256, ml = kr * kr / 2, br = 256, Av = 128, Rv = 64, wl = 2, Pv = 2, Cv = 5e3, Ov = 8, Lv = 16, Nv = 4, jv = 5, yl = 1, Xa = 11, Iv = `#version 300 es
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
}`, Fv = `#version 300 es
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
function zv(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Dv(e, t, r, a, s) {
  const l = s ? r - t * (1 + yl) : t * yl;
  return Math.round(Math.max(0, Math.min(e - l, a - r)));
}
function qv(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Iv], [e.FRAGMENT_SHADER, Fv]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Bv(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), l = a && s ? qv(a) : null;
  if (!l) return null;
  const c = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, o = a.getParameter(a.MAX_TEXTURE_SIZE), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), g = [];
  let h = 0, m = !1, y = !1;
  a.useProgram(l);
  const p = a.getUniformLocation(l, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const U of [0, 1, 2])
    a.enableVertexAttribArray(U), a.vertexAttribDivisor(U, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const b = [];
  let T = 0, R = !1, P = 0, N = 0;
  function K() {
    for (; !y && !m && !R && T < wl && T + b.length < wl + Pv; ) {
      const U = [];
      for (let H; U.length < Rv && (H = t.next()) !== null; )
        f.add(H), U.push(H);
      if (!U.length) break;
      re(U);
    }
    y || T || b.length || (_.size && !m && !N && P < Ov && (N = setTimeout(ne, Cv * 2 ** Math.min(P++, 4))), t.idle());
  }
  function ne() {
    clearTimeout(N), N = 0, R = !1, _.size && (be = !0);
    for (const U of _) f.delete(U);
    _.clear(), K();
  }
  async function re(U) {
    T++;
    try {
      const H = await fetch("/g?s=" + U.join("."));
      if (!H.ok) throw new Error(String(H.status));
      const Q = new Uint8Array(await H.arrayBuffer()), ve = U.filter((Y, ie) => Q[ie] === 1);
      ve.length && (b.push({ hashes: ve, data: Q.subarray(U.length) }), P = 0), U.forEach((Y, ie) => Q[ie] === 1 || _.add(Y));
    } catch {
      for (const H of U) _.add(H);
      R = !0;
    }
    T--, !y && (b.length && D(), K());
  }
  const z = [];
  let C = 0;
  function D() {
    !C && !y && (C = requestAnimationFrame(q));
  }
  function q() {
    if (C = 0, y) return;
    for (; z.length && a.getSyncParameter(z[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(z.shift());
    const U = performance.now() + 2;
    let H = !1;
    for (; b.length && !m && z.length < Nv && performance.now() < U; ) {
      const Q = b[0], ve = h % br;
      if (ve === 0 && !I()) break;
      const Y = Math.min(Lv, Q.hashes.length, br - ve);
      a.bindTexture(i, g[Math.floor(h / br)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ve,
        kr,
        kr,
        Y,
        c,
        Q.data.subarray(0, Y * ml)
      );
      for (const ie of Q.hashes.splice(0, Y)) d.set(ie, h++);
      Q.data = Q.data.subarray(Y * ml), Q.hashes.length || b.shift(), z.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), H = !0;
    }
    m && (b.length = 0), H && t.arrived(), b.length && D(), K();
  }
  function I() {
    if (g.length >= Av)
      return m = !0, !1;
    const U = a.createTexture();
    return a.bindTexture(i, U), a.texStorage3D(i, 1, c, kr, kr, br), a.getError() !== a.NO_ERROR ? (a.deleteTexture(U), m = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), g.push(U), !0);
  }
  let W = 0, G = 0, ae = 0, pe = 0, he = !0, be = !0;
  function fe({ rows: U, items: H, width: Q, look: ve, top: Y, upward: ie, vh: Se, whole: Te, between: de }) {
    if (y || Q <= 0) return;
    const se = window.devicePixelRatio || 1, me = Math.min(Se * jv, Math.ceil(Te), Math.floor(o / se));
    if (r.hidden = me <= 0, r.hidden) return;
    (me !== G || Q !== ae || se !== pe) && (G = me, ae = Q, pe = se, r.width = Math.round(Q * se), r.height = Math.round(me * se), r.style.width = Q + "px", r.style.height = me + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(p, r.width, r.height), he = !0);
    const Re = Dv(Y, Se, G, Te, ie), Ie = Y - W < Se * (ie ? 2 : 0.25) && W > 0 || W + G - Y - Se < Se * (ie ? 0.25 : 2) && W + G < Te;
    if (!he && (!Ie || Re === W)) return;
    he = !1, W = Re, r.style.transform = "translateY(" + W + "px)";
    const He = /* @__PURE__ */ new Map();
    let $e = 0;
    be = !1;
    const _e = de(W, W + G);
    for (let Ye = _e ? _e[0] : 0; _e && Ye <= _e[1]; Ye++) {
      const Ue = U[Ye];
      for (const et of Os(Ue, H, Q, ve)) {
        const bt = H[et.index], pt = d.get(bt.s), vt = Ue.height - et.dy;
        let ct = -1, at = [0, 0, 0], Rt = 0;
        if (pt === void 0) {
          if (_.has(bt.s) || (be = !0), at = t.colour(bt), !at) continue;
        } else
          ct = pt % br, Rt = Math.floor(pt / br);
        const [Pt, Ct] = zv(bt, et.w, vt), xt = (ve !== "plain" && bt.m?.length > 1 ? 5 : 3) * se;
        let ce = He.get(Rt);
        ce || He.set(Rt, ce = []), ce.push(
          et.x * se,
          (Ue.top + et.dy - W) * se,
          et.w * se,
          vt * se,
          Pt,
          Ct,
          ct,
          xt,
          at[0],
          at[1],
          at[2]
        ), $e++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !$e) return;
    const Oe = new Float32Array($e * Xa);
    let Ge = 0;
    for (const Ye of He.values())
      Oe.set(Ye, Ge), Ge += Ye.length;
    a.bufferData(a.ARRAY_BUFFER, Oe, a.STREAM_DRAW);
    let Je = 0;
    for (const [Ye, Ue] of He) {
      const et = Xa * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, et, Je), a.vertexAttribPointer(1, 4, a.FLOAT, !1, et, Je + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, et, Je + 32), a.bindTexture(i, g[Ye] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ue.length / Xa), Je += Ue.length * 4;
    }
  }
  function A() {
    y = !0, clearTimeout(N), cancelAnimationFrame(C), b.length = 0, d.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    y || (A(), t.lost());
  }), e.prepend(r), {
    paint: fe,
    /** Whether a photograph's picture is here to draw. */
    has: (U) => d.has(U),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (U) => f.has(U),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, R ? ne() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return be && (he = !0), be;
    },
    destroy() {
      A(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const xl = 2500, Hv = 6e4, kl = 2, Uv = 200, Yv = 4, Kv = 3e3, Wv = 4, Sl = 1, Va = 2, El = 4, Gv = 3e7, Tl = 1.2, Ja = 110, Xv = 2200, Vv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Jv = Math.max(...Object.values(Pa).map((e) => e.steps.length)), On = /* @__PURE__ */ new WeakMap();
function Qv(e) {
  return On.get(e).photo.getBoundingClientRect();
}
function Zv(e) {
  const { cards: t } = On.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function $v(e, t, r) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), c = [], i = [];
  let o = null, d = 0, f = r.look ?? "plain", _ = 0, g = null, h = null, m = null, y = null, p = !1, b = !1, T = 0, R = 0, P = 0, N = r.onState || (() => {
  }), K = !0, ne = 0, re = !1, z = !1;
  function C(k) {
    T <= 0 || (d = Ff(a, d, T, k, (L, X, te) => {
      s.push({ top: _, height: te, from: L, to: X }), _ += te + fn;
    }, f), q());
  }
  function D() {
    if (h === null || p || T <= 0 || d >= h) return 0;
    const k = s.length ? d / s.length : Math.max(1, T / Vr), L = s.length ? _ / s.length : Vr + fn, X = Math.round((h - d) / k * L);
    return Math.max(0, Math.min(X, Gv - _));
  }
  function q() {
    e.style.height = _ + D() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function I() {
    return window.scrollY - e.offsetTop;
  }
  function W() {
    const k = c.pop();
    if (k) return k;
    const L = document.createElement("div");
    L.className = "tile", L.tabIndex = -1;
    const X = document.createElement("div");
    X.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => L.classList.add("loaded")), te.addEventListener("error", () => L.classList.add("missing")), X.appendChild(te), L.appendChild(X), On.set(L, { img: te, photo: X, cards: [], behind: 0, tally: null, asked: !1 }), r.extend && r.extend(L), L;
  }
  function G(k, L) {
    const X = On.get(L);
    X.img.removeAttribute("src");
    for (const te of X.cards) te.firstChild.removeAttribute("src");
    X.asked = !1, L.classList.remove("loaded", "missing", "error", "found"), X.photo.style.backgroundImage = "", L.remove(), l.delete(k), c.push(L);
  }
  function ae(k) {
    const L = On.get(k);
    for (let X = 0; X < Jv; X++) {
      const te = document.createElement("div");
      te.className = "print";
      const Ee = document.createElement("img");
      Ee.decoding = "async", Ee.draggable = !1, Ee.fetchPriority = "low", Ee.addEventListener("load", () => te.classList.add("in")), te.appendChild(Ee), k.insertBefore(te, k.firstChild), te.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(te);
    }
    L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.innerHTML = Vv + "<span></span>", L.photo.appendChild(L.tally);
  }
  function pe(k, L, X, te) {
    const Ee = On.get(k), Ce = f === "plain" ? [] : zf(L, Pa[f].steps.length);
    k.classList.toggle("stacked", Ce.length > 0), Ce.length && !Ee.cards.length && ae(k), Ee.behind = Ce.length;
    const Le = Ce.length ? Df(f, Ce.length, X, te) : [];
    Ee.cards.forEach((ze, lt) => {
      ze.classList.remove("in"), ze.hidden = !0, !(lt >= Ce.length) && (ze.dataset.id = String(Ce[lt].id), ze.dataset.src = "/t/" + Ce[lt].s + ".webp", ze.style.setProperty("--rest", he(Le[lt].rest)), ze.style.setProperty("--open", he(Le[lt].open)));
    }), Ee.tally && (Ee.tally.hidden = !Ce.length, Ee.tally.lastChild.textContent = String(L.n));
  }
  const he = ({ y: k, s: L }) => `translateY(${k.toFixed(2)}px) scale(${L.toFixed(4)})`;
  let be = 0;
  function fe(k = I()) {
    if (clearTimeout(be), be = 0, f === "plain" || !K) return;
    const L = window.innerHeight, X = k - L / 2, te = $n(s, X, X + L * 2);
    if (te)
      for (let Ee = s[te[0]].from; Ee < s[te[1]].to; Ee++) {
        const Ce = On.get(l.get(Ee));
        if (!(!Ce || Ce.asked)) {
          Ce.asked = !0;
          for (const Le of Ce.cards.slice(0, Ce.behind))
            Le.hidden = !1, Le.firstChild.src = Le.dataset.src;
        }
      }
  }
  let A = 0, U = 0, H = 0;
  function Q(k) {
    H < Tl ? fe(k) : (clearTimeout(be), be = setTimeout(() => fe(), Ja));
  }
  function ve(k, L, X, te, Ee, Ce) {
    let Le = l.get(k);
    const ze = a[k];
    if (!Le) {
      Le = W(), Le.dataset.index = String(k);
      const lt = On.get(Le).img;
      pe(Le, ze, te, Ee), lt.fetchPriority = Ce ? "high" : "low", lt.src = "/t/" + ze.s + ".webp";
      const Mt = o?.has(ze.s) ?? !1;
      Le.classList.toggle("backed", Mt), Mt || i.push(k), r.fill && r.fill(Le, ze), e.appendChild(Le), l.set(k, Le);
    }
    Le.style.width = te + "px", Le.style.height = Ee + "px", Le.style.transform = "translate(" + L + "px," + X + "px)";
  }
  function Y(k) {
    return k.tint === void 0 && (k.tint = k.th ? r.average(k.th) : null), k.tint;
  }
  function ie(k, L) {
    L.th && (L.url === void 0 && (L.url = r.thumbHash(L.th)), L.url && (On.get(k).photo.style.backgroundImage = "url(" + L.url + ")"));
  }
  function Se() {
    P = 0;
    const k = performance.now() + Wv, L = [];
    for (const te of i) {
      const Ee = l.get(te);
      Ee && !Ee.classList.contains("loaded") && L.push(te);
    }
    L.sort((te, Ee) => Number(de.has(Ee)) - Number(de.has(te)));
    let X = 0;
    for (; X < L.length && performance.now() < k; ) {
      const te = L[X++];
      ie(l.get(te), a[te]);
    }
    i.length = 0;
    for (const te of L.slice(X)) i.push(te);
    i.length && (P = requestAnimationFrame(Se));
  }
  let Te = 0;
  const de = /* @__PURE__ */ new Set();
  let se = 0, me = 0;
  function Re(k, L, X) {
    cancelAnimationFrame(se), se = 0;
    const te = X || !o ? 1 / 0 : performance.now() + Yv, Ee = s[k[0]].from, Ce = s[k[1]].to, Le = [];
    for (const ot of l.keys()) (ot < Ee || ot >= Ce) && Le.push(ot);
    const ze = [];
    for (let ot = k[0]; ot <= k[1]; ot++) ze.push(ot);
    const lt = window.innerHeight, Mt = (ot) => ot.top < L + lt && ot.top + ot.height > L, sa = (ot) => Mt(ot) ? 0 : ot.top < L === re ? 1 : 2;
    ze.sort((ot, Dt) => sa(s[ot]) - sa(s[Dt]) || (re ? Dt - ot : ot - Dt)), de.clear();
    for (const ot of ze) {
      if (!Mt(s[ot])) break;
      for (let Dt = s[ot].from; Dt < s[ot].to; Dt++) de.add(Dt);
    }
    let jr = !1;
    const la = !$e(L, lt);
    for (const ot of ze) {
      const Dt = s[ot];
      if (!(l.has(Dt.from) && l.has(Dt.to - 1))) {
        if (!(la && Mt(Dt)) && (jr = performance.now() > te)) break;
        for (let oa = Dt.from; oa < Dt.to && Le.length; oa++) {
          const Ir = Le.pop();
          G(Ir, l.get(Ir));
        }
        Ie(Dt, Mt(Dt));
      }
    }
    for (; Le.length && !(jr ||= performance.now() > te); ) {
      const ot = Le.pop();
      G(ot, l.get(ot));
    }
    jr && (se = requestAnimationFrame(() => He())), i.length && !P && (P = requestAnimationFrame(Se));
  }
  function Ie(k, L) {
    for (const X of Os(k, a, T, f))
      ve(X.index, X.x, k.top + X.dy, X.w, k.height - X.dy, L);
  }
  function He(k = !1) {
    if (!K) return;
    const L = window.innerHeight, X = window.scrollY, te = X - e.offsetTop, Ee = performance.now();
    X !== A ? (re = X > 0 && X < A, H = Math.abs(X - A) / Math.max(1, Ee - U), A = ne = X, U = Ee) : Ee - U >= Ja && (H = 0), o?.paint({
      rows: s,
      items: a,
      width: T,
      look: f,
      top: te,
      upward: re,
      vh: L,
      whole: _,
      between: (lt, Mt) => $n(s, lt, Mt)
    });
    const Ce = re ? Va : Sl, Le = re ? Sl : Va, ze = $n(s, te - L * Ce, te + L * (1 + Le));
    if (ze) {
      if (X !== Te && (Te = X, ct = re ? Math.max(0, s[ze[0]].from - Uv) : s[ze[0]].from), clearTimeout(me), !k && H >= Tl && $e(te, L)) {
        me = setTimeout(He, Ja);
        return;
      }
      Re(ze, te, k), Q(te);
    }
  }
  function $e(k, L) {
    const X = o && $n(s, k, k + L);
    if (!X) return !1;
    const te = s[X[0]].from, Ee = s[X[1]].to;
    let Ce = 0;
    for (let Le = te; Le < Ee; Le++) o.has(a[Le].s) || Ce++;
    return Ce <= (Ee - te) * 0.1;
  }
  function _e(k = I()) {
    return T <= 0 || !K ? !1 : _ - (k + window.innerHeight) < xl;
  }
  function Oe() {
    return r.readAhead && K && T > 0 && !p && a.length < Hv;
  }
  function Ge() {
    Oe() ? Ue(!0) : o ? o.load() : Je();
  }
  function Je() {
    for (let k = 0; k < kl; k++) Pt();
  }
  let Ye = Promise.resolve();
  function Ue(k = !1) {
    return b || p || (b = !0, Ye = bt(k)), Ye;
  }
  function et(k) {
    typeof k.stacks == "number" ? (h = k.stacks, m = typeof k.total == "number" ? k.total : null, y = k.stacked ?? null) : typeof k.total == "number" && (h = k.total);
  }
  async function bt(k) {
    const L = R;
    let X = !1;
    N({ loading: !k, count: a.length, exhausted: p, total: h, tiles: m, stacked: y });
    try {
      do {
        const te = await r.fetchPage(g);
        if (L !== R) return;
        for (const Ee of te.photos) a.push(Ee);
        g = te.next, p = g === null, et(te), C(p), o?.spoil(), He(), o?.load(), N({ loading: !k, count: a.length, exhausted: p, total: h, tiles: m, stacked: y });
      } while (!p && _e());
    } catch (te) {
      X = !0, L === R && N({ error: String(te) });
    } finally {
      L === R && (b = !1, N({ loading: !1, count: a.length, exhausted: p, total: h, tiles: m, stacked: y }), X || Ge());
    }
  }
  const pt = /* @__PURE__ */ new Set();
  let vt = 0, ct = 0;
  function at(k) {
    for (let L = 0; L < a.length; L++) {
      ct >= a.length && (ct = 0);
      const { s: X } = a[ct++];
      if (!k(X)) return X;
    }
    return null;
  }
  const Rt = () => at((k) => pt.has(k) || o?.has(k));
  async function Pt() {
    if (!r.readAhead || vt >= kl) return;
    vt++;
    let k = 0;
    for (let L; K && !b && k < 3 && (L = Rt()) !== null; ) {
      pt.add(L);
      try {
        await (await fetch("/t/" + L + ".webp", { priority: "low" })).arrayBuffer(), k = 0;
      } catch {
        k++, pt.delete(L), await new Promise((X) => setTimeout(X, 1e3));
      }
    }
    vt--;
  }
  let Ct = 0;
  function xt() {
    K && (ne = window.scrollY, !Ct && (Ct = requestAnimationFrame(() => {
      Ct = 0;
      const k = I();
      He(), O && V(), _e(k) && Ue();
    })));
  }
  function ce(k) {
    const L = $n(s, I(), I() + window.innerHeight), X = [];
    if (L)
      for (const Ce of s.slice(L[0], L[1] + 1))
        for (let Le = Ce.from; Le < Ce.to; Le++)
          X.push({ id: a[Le].id, at: Le, offset: Ce.top - I() });
    for (const [Ce, Le] of Array.from(l)) G(Ce, Le);
    s.length = 0, i.length = 0, d = 0, _ = 0, o?.spoil();
    let te = X[0];
    if (k) {
      k();
      const Ce = new Map(a.flatMap((ze, lt) => (ze.m ?? [ze]).map((Mt) => [Mt.id, lt]))), Le = X.filter((ze) => Ce.has(ze.id)).map((ze) => ({ ...ze, at: Ce.get(ze.id), by: Math.abs(Ce.get(ze.id) - ze.at) }));
      te = Le.reduce((ze, lt) => lt.by < ze.by ? lt : ze, Le[0]);
    }
    C(p);
    const Ee = te && s.find((Ce) => Ce.to > te.at);
    Ee && window.scrollY > 0 && window.scrollTo(0, Ee.top + e.offsetTop - te.offset), He(!0), _e() && Ue();
  }
  async function Pe() {
    const k = ++R;
    b = !0, N({ loading: !0 });
    const L = () => {
      if (!r.readAhead) return a.length;
      const Ce = $n(s, I(), I() + window.innerHeight * (1 + Va));
      return Ce ? s[Ce[1]].to : 0;
    }, X = [];
    let te = null, Ee = !1;
    try {
      do {
        const Ce = await r.fetchPage(te);
        if (k !== R) return;
        X.push(...Ce.photos), te = Ce.next, et(Ce);
      } while (te !== null && X.length < L());
      b = !1, g = te, p = te === null, ce(() => {
        a.length = 0;
        for (const Ce of X) a.push(Ce);
      });
    } catch (Ce) {
      Ee = !0, k === R && N({ error: String(Ce) });
    } finally {
      k === R && (Ee && (b = !1), N({ loading: !1, count: a.length, exhausted: p, total: h, tiles: m, stacked: y }), Ee || Ge());
    }
  }
  function Fe() {
    if (!K) return;
    const k = e.clientWidth;
    k === T || k <= 0 || (T = k, ce());
  }
  let j = !1, O = null, le = 0, ge = null, Be = !1;
  function De(k, L) {
    const X = e.getBoundingClientRect();
    return { x: k - X.left, y: L - X.top };
  }
  function Xe(k) {
    ge || (ge = document.createElement("div"), ge.className = "marquee", e.appendChild(ge)), ge.hidden = !1, ge.style.width = k.right - k.left + "px", ge.style.height = k.bottom - k.top + "px", ge.style.transform = "translate(" + k.left + "px," + k.top + "px)";
  }
  function V() {
    if (!O) return;
    const { x: k, y: L } = De(O.cx, O.cy);
    if (!O.live) {
      if (Math.abs(k - O.ax) < El && Math.abs(L - O.ay) < El) return;
      O.live = !0, r.sweepStart(O.index === null ? null : a[O.index], O.index);
    }
    const X = {
      left: Math.min(O.ax, k),
      right: Math.max(O.ax, k),
      top: Math.min(O.ay, L),
      bottom: Math.max(O.ay, L)
    };
    Xe(X), r.sweepMove(Ga(s, a, T, X, f).map((te) => a[te]));
  }
  function ue(k) {
    if (Be = !1, !j || k.button !== 0 || k.shiftKey) return;
    const { x: L, y: X } = De(k.clientX, k.clientY), Ee = Ga(s, a, T, { left: L, top: X, right: L, bottom: X }, f);
    O = {
      ax: L,
      ay: X,
      cx: k.clientX,
      cy: k.clientY,
      index: Ee.length ? Ee[0] : null,
      live: !1
    }, window.addEventListener("pointermove", xe), window.addEventListener("pointerup", we), window.addEventListener("pointercancel", we);
  }
  function xe(k) {
    O && (O.cx = k.clientX, O.cy = k.clientY, !le && (le = requestAnimationFrame(() => {
      le = 0, V();
    })));
  }
  function we(k) {
    if (!O) return;
    window.removeEventListener("pointermove", xe), window.removeEventListener("pointerup", we), window.removeEventListener("pointercancel", we), cancelAnimationFrame(le), le = 0, O.cx = k.clientX, O.cy = k.clientY, V();
    const L = O.live;
    O = null, ge && (ge.hidden = !0), L && (Be = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ue);
  function Ae(k) {
    const L = k.target.closest(".tile");
    if (L || !o) return L;
    const { x: X, y: te } = De(k.clientX, k.clientY), [Ee] = Ga(s, a, T, { left: X, top: te, right: X, bottom: te }, f);
    return Ee === void 0 ? null : (He(!0), l.get(Ee) ?? null);
  }
  function ye(k) {
    if (Be) {
      Be = !1;
      return;
    }
    const L = Ae(k);
    if (!L || !e.contains(L)) return;
    const X = Number(L.dataset.index), te = a[X];
    te && r.activate && r.activate(te, k, L, X);
  }
  e.addEventListener("click", ye);
  function Ne(k) {
    const L = r.menu && Ae(k);
    if (!L) return;
    const X = Number(L.dataset.index);
    a[X] && r.menu(a[X], k, L, X);
  }
  e.addEventListener("contextmenu", Ne), window.addEventListener("scroll", xt, { passive: !0 });
  let nt = 0;
  const ut = new ResizeObserver(() => {
    clearTimeout(nt), nt = setTimeout(Fe, 100);
  });
  ut.observe(e);
  const rt = new IntersectionObserver(
    (k) => {
      K && k.some((L) => L.isIntersecting) && Ue();
    },
    { rootMargin: "0px 0px " + xl + "px 0px" }
  );
  rt.observe(t);
  let Qe = 3, st = 0;
  function ht() {
    !r.readAhead || Qe-- <= 0 || (o = Bv(e, {
      next: () => K ? at(o.asked) : null,
      colour: Y,
      arrived: () => {
        o.freshen() && He();
      },
      idle: Je,
      lost: () => {
        o = null, ce(), Ge(), st = setTimeout(() => {
          ht(), Ge();
        }, Kv);
      }
    }));
  }
  return T = e.clientWidth, Ue(), ht(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      R++, b = !1;
      for (const [k, L] of Array.from(l)) G(k, L);
      a.length = 0, s.length = 0, i.length = 0, d = 0, _ = 0, g = null, h = null, m = null, y = null, p = !1, e.style.height = "0px", o?.spoil(), window.scrollTo(0, 0), He(), Ue();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(k) {
      const L = typeof k == "number" ? k : null;
      L !== h && (h = L, q(), N({ total: h }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [k, L] of l) r.fill(L, a[k]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(k) {
      k !== f && (f = k, T = e.clientWidth, ce());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(k) {
      k !== K && (K = k, clearTimeout(be), k && (window.scrollTo(0, ne), Fe(), He(!0), z ? this.refresh() : _e() ? Ue() : Ge()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return z = !K, z ? Promise.resolve() : (Ye = Pe(), Ye);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(k) {
      return { item: a[k], tile: l.get(k) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(k) {
      const L = (te) => te.id === k || te.m?.some((Ee) => Ee.id === k);
      let X = 0;
      for (; ; ) {
        for (; X < a.length; X++) if (L(a[X])) return X;
        if (p) return -1;
        const te = a.length;
        if (await Ue(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(k) {
      const L = l.get(k);
      L && (L.classList.add("found"), setTimeout(() => L.classList.remove("found"), Xv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(k) {
      for (; k >= d && !p; ) {
        const Ee = d;
        if (await Ue(), d === Ee) break;
      }
      const L = s.find((Ee) => Ee.to > k);
      if (!L) return null;
      const X = Math.max(0, (window.innerHeight - L.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + L.top - X)), He(!0);
      const te = l.get(k);
      return te ? { item: a[k], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(k) {
      l.get(k)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(k) {
      j = k;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(k, L) {
      return a.slice(Math.min(k, L), Math.max(k, L) + 1);
    },
    destroy() {
      R++, K = !1, e.removeEventListener("click", ye), e.removeEventListener("contextmenu", Ne), clearTimeout(be), e.removeEventListener("pointerdown", ue), window.removeEventListener("pointermove", xe), window.removeEventListener("pointerup", we), window.removeEventListener("pointercancel", we), window.removeEventListener("scroll", xt), ut.disconnect(), rt.disconnect(), clearTimeout(nt), clearTimeout(me), clearTimeout(st), cancelAnimationFrame(se), cancelAnimationFrame(P), o?.destroy(), cancelAnimationFrame(le), ge?.remove();
    }
  };
}
var eh = /* @__PURE__ */ M('<main><div class="sentinel"></div></main>');
function Ml(e, t) {
  dt(t, !0);
  let r = oe(t, "key", 3, ""), a = oe(t, "total", 3, null), s = oe(t, "triage", 3, !1), l = oe(t, "look", 3, "plain"), c = oe(t, "active", 3, !0), i = oe(t, "excludedDirs", 19, () => []), o = oe(t, "selecting", 3, !1), d = oe(t, "selectedKeys", 19, () => []), f = oe(t, "onActivate", 3, () => {
  }), _ = oe(t, "onMenu", 3, null), g = oe(t, "onOverride", 3, async () => null), h = oe(t, "onExcludeFolder", 3, () => {
  }), m = oe(t, "onState", 3, () => {
  }), y = oe(t, "onSweepStart", 3, () => {
  }), p = oe(t, "onSweepMove", 3, () => {
  }), b = oe(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ Z(null), R = /* @__PURE__ */ Z(null), P = null, N = "";
  const K = /* @__PURE__ */ B(() => new Set(d())), ne = { null: "exclude", exclude: "include", include: "clear" };
  function re(Y) {
    const ie = Y.toLowerCase().startsWith(Or.toLowerCase()) ? Y.slice(Or.length + 1) : Y;
    return ie.length > 64 ? "…" + ie.slice(-64) : ie;
  }
  function z(Y) {
    const ie = document.createElement("div");
    ie.className = "tile-path", Y.appendChild(ie);
    const Se = document.createElement("button");
    Se.className = "chip", Se.type = "button", Y.appendChild(Se);
    const Te = document.createElement("button");
    Te.className = "dirchip", Te.type = "button", Te.textContent = "dir", Y.appendChild(Te);
  }
  function C(Y, ie) {
    const Se = Y.querySelector(".tile-path");
    Se && (Se.textContent = ie.p ? re(ie.p) : "");
    const Te = Y.querySelector(".dirchip");
    if (Te) {
      const se = No(ie.p ?? ""), me = se !== "" && Ps(i(), se);
      Te.hidden = se === "", Te.disabled = me, Te.dataset.state = me ? "exclude" : "none", Te.title = me ? `already excluded: ${se}` : `exclude everything under ${se}, subfolders included — one exclude rule at the end of the order`;
    }
    const de = Y.querySelector(".chip");
    de && (de.dataset.state = ie.o || "none", de.textContent = ie.o === "exclude" ? "drop" : ie.o === "include" ? "keep" : "·", de.title = ie.o === "exclude" ? "overridden: excluded — click to keep" : ie.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function D(Y) {
    const ie = document.createElement("span");
    ie.className = "tick", Y.appendChild(ie);
  }
  function q(Y, ie) {
    Y.dataset.selected = n(K).has(Ls(ie)) ? "on" : "off";
  }
  un(() => (P = $v(n(T), n(R), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: Ao,
    average: Cu,
    readAhead: !s(),
    extend: s() ? z : D,
    fill: s() ? C : q,
    look: Gt(() => l()),
    menu: _() ? (Y, ie, Se, Te) => {
      ie.preventDefault(), _()(Y, Se, Te, ie.clientX, ie.clientY);
    } : null,
    onState: (Y) => m()(Y),
    sweepStart: (Y, ie) => y()(Y, ie),
    sweepMove: (Y) => p()(Y),
    sweepEnd: () => b()(),
    activate: async (Y, ie, Se, Te) => {
      if (ie.target.closest(".dirchip")) {
        h()(Y);
        return;
      }
      if (!ie.target.closest(".chip")) {
        f()(Y, Se, Te, ie.shiftKey);
        return;
      }
      const de = ne[Y.o ?? "null"];
      Y.o = await g()(Y, de), C(Se, Y);
    }
  }), N = r(), P.setSweeping(o()), P.setActive(c()), () => P?.destroy())), Lt(() => {
    P?.setSweeping(o());
  }), Lt(() => {
    const Y = r(), ie = a(), Se = c(), Te = l();
    P && (P.setActive(Se), Se && (P.setLook(Te), Y !== N && (N = Y, P.reset()), ie !== null && P.setTotal(ie)));
  });
  function I(Y) {
    return P?.walkTo(Y);
  }
  function W() {
    return P?.refresh();
  }
  function G(Y) {
    return P?.at(Y);
  }
  function ae(Y) {
    P?.focus(Y);
  }
  async function pe(Y) {
    return await P?.indexOf(Y) ?? -1;
  }
  function he(Y) {
    P?.flash(Y);
  }
  function be(Y, ie) {
    return P?.itemsBetween(Y, ie) ?? [];
  }
  let fe = "";
  Lt(() => {
    const Y = i().join(`
`);
    !P || Y === fe || (fe = Y, P.refill());
  });
  let A = null;
  Lt(() => {
    const Y = d();
    !P || Y === A || (A = Y, P.refill());
  });
  var U = {
    walkTo: I,
    refresh: W,
    tileAt: G,
    focusTile: ae,
    indexOf: pe,
    flash: he,
    itemsBetween: be
  }, H = eh();
  let Q;
  var ve = u(H);
  return An(ve, (Y) => w(R, Y), () => n(R)), An(H, (Y) => w(T, Y), () => n(T)), F(() => {
    Q = je(H, 1, "canvas", null, Q, { selecting: o(), framed: l() === "framed" }), Me(H, "hidden", !c());
  }), x(e, H), ft(U);
}
var th = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), nh = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), rh = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), ah = /* @__PURE__ */ M('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), sh = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), lh = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), oh = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function ih(e, t) {
  dt(t, !0);
  let r = oe(t, "rows", 19, () => []), a = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), l = oe(t, "picked", 3, null), c = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function o(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ B(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : jo(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = En(), h = qe(g);
  {
    var m = (y) => {
      var p = oh(), b = u(p), T = u(b), R = u(T);
      {
        var P = (C) => {
          var D = th();
          x(C, D);
        };
        J(R, (C) => {
          n(i) && C(P);
        });
      }
      var N = v(R), K = u(N), ne = v(N, 3);
      {
        var re = (C) => {
          var D = nh(), q = u(D);
          F(() => S(q, t.screen.heading[1])), x(C, D);
        };
        J(ne, (C) => {
          t.screen.heading[1] && C(re);
        });
      }
      var z = v(b);
      tt(z, 23, r, (C) => C.key, (C, D, q) => {
        const I = /* @__PURE__ */ B(() => n(d).get(n(D).key));
        var W = lh();
        let G;
        var ae = u(W);
        {
          var pe = (se) => {
            const me = /* @__PURE__ */ B(() => c().has(n(D).key));
            var Re = rh(), Ie = u(Re);
            let He;
            var $e = u(Ie);
            F(
              (_e) => {
                He = je(Ie, 1, "tick svelte-1v3p82v", null, He, { on: n(me) }), Me(Ie, "aria-checked", n(me)), Me(Ie, "aria-label", `select ${_e ?? ""}`), S($e, n(me) ? "✓" : "");
              },
              [() => o(n(D))]
            ), $("click", Ie, (_e) => {
              _e.stopPropagation(), t.oncheck(n(D), n(q), _e.shiftKey);
            }), x(se, Re);
          };
          J(ae, (se) => {
            n(i) && se(pe);
          });
        }
        var he = v(ae), be = u(he);
        let fe;
        var A = u(be), U = v(be), H = v(U);
        {
          var Q = (se) => {
            var me = ah();
            x(se, me);
          };
          J(H, (se) => {
            n(D).scope === "whole inventory" && se(Q);
          });
        }
        var ve = v(he), Y = u(ve), ie = v(ve), Se = u(ie), Te = v(ie);
        {
          var de = (se) => {
            var me = sh(), Re = u(me);
            F(() => S(Re, n(D).detail ?? "")), x(se, me);
          };
          J(Te, (se) => {
            t.screen.heading[1] && se(de);
          });
        }
        F(
          (se, me, Re) => {
            G = je(W, 1, "svelte-1v3p82v", null, G, {
              picked: l() === n(D).key,
              clickable: t.screen.sheet !== !1
            }), fe = je(be, 1, "mark svelte-1v3p82v", null, fe, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Me(be, "title", _[n(I)] ?? ""), S(A, f[n(I)] ?? ""), S(U, `${se ?? ""} `), S(Y, me), S(Se, Re);
          },
          [
            () => o(n(D)),
            () => Ve(n(D).paths),
            () => qt(n(D).bytes)
          ]
        ), $("click", W, () => t.onpick(n(D))), x(C, W);
      }), F(() => S(K, t.screen.heading[0] ?? "")), x(y, p);
    };
    J(h, (y) => {
      r().length && y(m);
    });
  }
  x(e, g), ft();
}
_t(["click"]);
var ch = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"> </button>'), uh = /* @__PURE__ */ M('<span class="twisty leaf svelte-pucy57">·</span>'), dh = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), fh = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), vh = /* @__PURE__ */ M('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), hh = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), ph = /* @__PURE__ */ M('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), gh = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), _h = /* @__PURE__ */ M('<div class="tree svelte-pucy57"></div>');
function bh(e, t) {
  dt(t, !0);
  let r = oe(t, "version", 3, 0), a = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), l = oe(t, "busy", 3, !1), c = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Set()));
  async function f(p) {
    w(o, new Set(n(o)).add(p), !0);
    const b = await t.onload(p), T = new Map(n(c)), R = new Set(n(d));
    b ? (T.set(p, b), R.delete(p)) : R.add(p), w(c, T, !0), w(d, R, !0), w(o, new Set([...n(o)].filter((P) => P !== p)), !0);
  }
  function _(p) {
    if (n(i).has(p)) {
      w(i, new Set([...n(i)].filter((b) => b !== p)), !0);
      return;
    }
    w(i, new Set(n(i)).add(p), !0), n(c).has(p) || f(p);
  }
  let g = -1;
  Lt(() => {
    const p = r();
    if (p !== g) {
      g = p, n(i).has(t.root) || w(i, new Set(n(i)).add(t.root), !0);
      for (const b of n(i)) f(b);
    }
  });
  const h = /* @__PURE__ */ B(() => {
    const p = [], b = (N, K, ne, re, z, C) => {
      const D = n(c).get(N), q = n(i).has(N);
      if (p.push({
        key: N,
        name: K,
        depth: ne,
        paths: re,
        bytes: z,
        deeper: C,
        expanded: q,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(o).has(N),
        failed: n(d).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ps(a(), N)
      }), !(!q || !D))
        for (const I of D.children)
          b(I.path, I.name, ne + 1, I.paths, I.bytes, I.deeper);
    }, T = n(c).get(t.root), R = T ? T.children.reduce((N, K) => N + K.paths, 0) + T.here.paths : 0, P = T ? T.children.reduce((N, K) => N + K.bytes, 0) + T.here.bytes : 0;
    return b(t.root, t.root, 0, R, P, !0), p;
  }), m = 8;
  var y = _h();
  tt(y, 21, () => n(h), (p) => p.key, (p, b) => {
    var T = gh(), R = qe(T);
    let P;
    var N = u(R);
    let K;
    var ne = v(N, 2);
    {
      var re = (H) => {
        var Q = ch(), ve = u(Q);
        F(() => {
          Me(Q, "aria-expanded", n(b).expanded), Me(Q, "aria-label", `${n(b).expanded ? "collapse" : "expand"} ${n(b).name ?? ""}`), Me(Q, "title", n(b).expanded ? "collapse" : "expand"), S(ve, n(b).loading ? "·" : n(b).expanded ? "▾" : "▸");
        }), $("click", Q, () => _(n(b).key)), x(H, Q);
      }, z = (H) => {
        var Q = uh();
        x(H, Q);
      };
      J(ne, (H) => {
        n(b).deeper ? H(re) : H(z, -1);
      });
    }
    var C = v(ne, 2);
    {
      var D = (H) => {
        var Q = dh(), ve = u(Q);
        F(() => S(ve, n(b).key)), x(H, Q);
      }, q = (H) => {
        var Q = fh(), ve = u(Q);
        F(() => {
          Me(Q, "title", `Show every kept file under ${n(b).key ?? ""}`), S(ve, n(b).name);
        }), $("click", Q, () => t.onpick(n(b))), x(H, Q);
      };
      J(C, (H) => {
        n(b).depth === 0 ? H(D) : H(q, -1);
      });
    }
    var I = v(C, 2), W = u(I), G = v(I, 2), ae = u(G), pe = v(G, 2), he = v(R, 2);
    {
      var be = (H) => {
        var Q = vh();
        let ve;
        F((Y) => ve = Tt(Q, "", ve, Y), [
          () => ({
            "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
          })
        ]), x(H, Q);
      }, fe = (H) => {
        var Q = hh();
        let ve;
        var Y = u(Q);
        F(
          (ie, Se, Te) => {
            ve = Tt(Q, "", ve, ie), S(Y, `${Se ?? ""} directly here · ${Te ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
            }),
            () => Ve(n(b).here.paths),
            () => qt(n(b).here.bytes)
          ]
        ), x(H, Q);
      };
      J(he, (H) => {
        n(b).expanded && n(b).failed ? H(be) : n(b).expanded && n(b).here && n(b).here.paths > 0 && H(fe, 1);
      });
    }
    var A = v(he, 2);
    {
      var U = (H) => {
        var Q = ph();
        let ve;
        F((Y) => ve = Tt(Q, "", ve, Y), [
          () => ({
            "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
          })
        ]), x(H, Q);
      };
      J(A, (H) => {
        n(b).truncated && H(U);
      });
    }
    F(
      (H, Q, ve) => {
        P = je(R, 1, "row svelte-pucy57", null, P, {
          picked: s() === n(b).key,
          gone: n(b).excluded
        }), K = Tt(N, "", K, H), S(W, Q), S(ae, ve), pe.disabled = l() || n(b).excluded || n(b).depth === 0, Me(pe, "title", n(b).depth === 0 ? "The library root is not excludable from here." : n(b).excluded ? "already excluded" : `Exclude everything under ${n(b).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(b).depth, m) * 11}px` }),
        () => Ve(n(b).paths),
        () => qt(n(b).bytes)
      ]
    ), $("click", pe, () => t.onexclude(n(b))), x(p, T);
  }), x(e, y), ft();
}
_t(["click"]);
var mh = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), wh = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), yh = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), xh = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), kh = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Sh = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Eh = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Th = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Mh(e, t) {
  dt(t, !0);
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
  let i = /* @__PURE__ */ Z(it(uu())), o = /* @__PURE__ */ Z(!0), d = /* @__PURE__ */ Z(!1), f = /* @__PURE__ */ Z(it(Co())), _ = /* @__PURE__ */ Z(it(window.innerWidth));
  const g = (q) => n(f) === "light" ? q.light : q.dark, h = (q) => q in tr ? tr : In, m = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, y = /* @__PURE__ */ B(() => JSON.stringify(n(i), null, 2));
  un(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        w(i, Ba(JSON.parse(q)), !0);
        return;
      } catch {
      }
    Rs();
  });
  function p(q) {
    w(i, Ba({ ...n(i), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(d, !1);
  }
  function b(q) {
    w(i, Ba(q), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(d, !1);
  }
  function T(q) {
    p({ [q]: h(q)[q] });
  }
  function R() {
    w(f, Oo(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(y)), w(d, !0);
  }
  var N = Th();
  let K;
  var ne = u(N), re = v(u(ne), 4), z = u(re), C = v(ne, 2);
  {
    var D = (q) => {
      var I = Eh();
      {
        const Ie = ($e, _e = xn, Oe = xn, Ge = xn) => {
          var Je = mh();
          let Ye;
          F(() => {
            Ye = je(Je, 1, "undo svelte-1hh0fwb", null, Ye, { idle: !Oe() }), Me(Je, "aria-label", `Reset ${_e() ?? ""}`);
          }), $("click", Je, function(...Ue) {
            Ge()?.apply(this, Ue);
          }), x($e, Je);
        };
        var W = v(u(I), 2);
        tt(W, 17, () => a, Nn, ($e, _e) => {
          var Oe = yh(), Ge = u(Oe), Je = u(Ge), Ye = v(Ge, 2), Ue = u(Ye), et = v(Ye, 2);
          tt(et, 17, () => n(_e).rows, Nn, (bt, pt) => {
            var vt = /* @__PURE__ */ B(() => Er(n(pt), 5));
            let ct = () => n(vt)[0], at = () => n(vt)[1], Rt = () => n(vt)[2], Pt = () => n(vt)[3], Ct = () => n(vt)[4];
            const xt = /* @__PURE__ */ B(() => n(i)[ct()] !== h(ct())[ct()]), ce = /* @__PURE__ */ B(() => typeof Pt() == "function" ? Pt()(n(_)) : Pt());
            var Pe = wh();
            let Fe;
            var j = u(Pe), O = u(j), le = v(j, 2), ge = v(le, 2), Be = v(ge, 2);
            Ie(Be, at, () => n(xt), () => () => T(ct())), F(() => {
              Fe = je(Pe, 1, "row svelte-1hh0fwb", null, Fe, { moved: n(xt) }), S(O, at()), Me(le, "min", Rt()), Me(le, "max", n(ce)), Me(le, "step", Ct()), Me(le, "aria-label", at()), mr(le, n(i)[ct()]), Me(ge, "min", Rt()), Me(ge, "max", n(ce)), Me(ge, "step", Ct()), Me(ge, "aria-label", `${at() ?? ""} value`), mr(ge, n(i)[ct()]);
            }), $("input", le, (De) => p({ [ct()]: Number(De.currentTarget.value) })), $("input", ge, (De) => p({ [ct()]: Number(De.currentTarget.value) })), x(bt, Pe);
          }), F(() => {
            S(Je, n(_e).title), S(Ue, n(_e).note);
          }), x($e, Oe);
        });
        var G = v(W, 2), ae = u(G), pe = v(G, 2), he = u(pe), be = v(pe, 2);
        tt(be, 17, () => cu, Nn, ($e, _e) => {
          const Oe = /* @__PURE__ */ B(() => g(n(_e))), Ge = /* @__PURE__ */ B(() => n(i)[n(Oe)]), Je = /* @__PURE__ */ B(() => n(_e).base[n(Oe)]);
          var Ye = kh(), Ue = u(Ye), et = u(Ue), bt = v(et), pt = u(bt), vt = v(Ue, 2), ct = u(vt), at = v(vt, 2);
          tt(at, 17, () => l, Nn, (xt, ce) => {
            var Pe = /* @__PURE__ */ B(() => Er(n(ce), 3));
            let Fe = () => n(Pe)[0], j = () => n(Pe)[1], O = () => n(Pe)[2];
            const le = /* @__PURE__ */ B(() => n(Ge)[Fe()] !== n(Je)[Fe()]);
            var ge = xh();
            let Be;
            var De = u(ge), Xe = u(De), V = v(De, 2), ue = v(V, 2), xe = v(ue, 2);
            Ie(xe, j, () => n(le), () => () => p({
              [n(Oe)]: { ...n(Ge), [Fe()]: n(Je)[Fe()] }
            })), F(() => {
              Be = je(ge, 1, "row svelte-1hh0fwb", null, Be, { moved: n(le) }), S(Xe, j()), Me(V, "max", O()), Me(V, "step", O() === 1 ? 0.01 : 1), Me(V, "aria-label", `${n(f) ?? ""} ${s[n(_e).dark].title ?? ""} ${j() ?? ""}`), mr(V, n(Ge)[Fe()]), Me(ue, "max", O()), Me(ue, "step", O() === 1 ? 0.01 : 1), Me(ue, "aria-label", `${n(f) ?? ""} ${s[n(_e).dark].title ?? ""} ${j() ?? ""} value`), mr(ue, n(Ge)[Fe()]);
            }), $("input", V, (we) => p({
              [n(Oe)]: {
                ...n(Ge),
                [Fe()]: Number(we.currentTarget.value)
              }
            })), $("input", ue, (we) => p({
              [n(Oe)]: {
                ...n(Ge),
                [Fe()]: Number(we.currentTarget.value)
              }
            })), x(xt, ge);
          });
          var Rt = v(at, 2);
          let Pt;
          var Ct = u(Rt);
          F(
            (xt, ce) => {
              S(et, `${s[n(_e).dark].title ?? ""} `), S(pt, n(f)), S(ct, s[n(_e).dark].note), Pt = Tt(Rt, "", Pt, xt), S(Ct, ce);
            },
            [
              () => ({ background: m(n(Ge)) }),
              () => m(n(Ge))
            ]
          ), x($e, Ye);
        });
        var fe = v(be, 2), A = v(u(fe), 4);
        let He;
        var U = u(A), H = u(U), Q = v(U, 2);
        Ie(Q, () => "Blur at the edge", () => n(i).blurEdge !== tr.blurEdge, () => () => T("blurEdge"));
        var ve = v(fe, 2), Y = v(u(ve), 4);
        tt(Y, 21, () => c, Nn, ($e, _e) => {
          var Oe = /* @__PURE__ */ B(() => Er(n(_e), 2));
          let Ge = () => n(Oe)[0], Je = () => n(Oe)[1];
          var Ye = Sh(), Ue = u(Ye), et = u(Ue), bt = v(Ue);
          F(() => {
            S(et, Ge()), S(bt, ` — ${Je() ?? ""}`);
          }), x($e, Ye);
        });
        var ie = v(ve, 2), Se = v(u(ie), 4), Te = u(Se), de = v(Te, 2), se = v(de, 2), me = u(se), Re = v(Se, 2);
        F(() => {
          S(ae, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), S(he, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), He = je(A, 1, "row toggle svelte-1hh0fwb", null, He, { moved: n(i).blurEdge !== tr.blurEdge }), Wc(H, n(i).blurEdge), S(me, n(d) ? "Copied" : "Copy"), mr(Re, n(y));
        }), $("click", pe, R), $("change", H, ($e) => p({ blurEdge: $e.currentTarget.checked })), $("click", Te, () => b(In)), $("click", de, () => b(tr)), $("click", se, P);
      }
      x(q, I);
    };
    J(C, (q) => {
      n(o) && q(D);
    });
  }
  F(() => {
    K = je(N, 1, "tuner svelte-1hh0fwb", null, K, { folded: !n(o) }), Me(re, "title", n(o) ? "Fold away" : "Open"), S(z, n(o) ? "–" : "+");
  }), mo("innerWidth", (q) => w(_, q, !0)), $("click", re, () => w(o, !n(o))), x(e, N), ft();
}
_t(["click", "input", "change"]);
function Qa(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Ah = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Rh = /* @__PURE__ */ M('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Ph = /* @__PURE__ */ M('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Ch = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">loading…</div>'), Oh = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Lh = /* @__PURE__ */ M('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Nh = /* @__PURE__ */ M('<p class="blurb"> </p>'), jh = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), Ih = /* @__PURE__ */ M('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), Fh = /* @__PURE__ */ M('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), zh = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Dh = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), qh = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Bh = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Hh = /* @__PURE__ */ M("<div> </div>"), Uh = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function Yh(e, t) {
  dt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ Z("grid"), s = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Z(it([])), i = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(it(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(null), h = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(!1), y = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(!1), b = /* @__PURE__ */ Z(!1), T = /* @__PURE__ */ Z(it({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ Z(null), P = /* @__PURE__ */ Z(0), N = /* @__PURE__ */ Z(null), K = /* @__PURE__ */ Z(it({})), ne = /* @__PURE__ */ Z("newest"), re = /* @__PURE__ */ Z(it(af())), z = /* @__PURE__ */ Z(null), C = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(null), q = /* @__PURE__ */ Z(null), I = /* @__PURE__ */ Z(it({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const W = /* @__PURE__ */ B(() => n(D) ? n(q) : n(C)), G = /* @__PURE__ */ B(() => n(D) ? n(I) : n(T));
  let ae = /* @__PURE__ */ Z(null), pe = /* @__PURE__ */ Z(!1), he = /* @__PURE__ */ Z(it([])), be = /* @__PURE__ */ Z(null), fe = null;
  const A = /* @__PURE__ */ B(() => vl[n(s)]), U = /* @__PURE__ */ B(() => n(A).table !== !1), H = /* @__PURE__ */ B(() => n(U) || n(A).tree === !0), Q = /* @__PURE__ */ B(() => n(A).sheet !== !1 && (n(o) !== null || !n(H))), ve = /* @__PURE__ */ B(() => ({
    sort: n(ne),
    ...gl(n(re)),
    ...Object.fromEntries(Object.entries(n(K)).filter(([, E]) => E.length > 0))
  })), Y = /* @__PURE__ */ B(() => n(K).kind?.length ? { kind: n(K).kind } : {}), ie = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(D)?.day,
    ...gl(n(re)),
    ...n(Y)
  })), Se = /* @__PURE__ */ B(() => n(re).on ? n(re).look : "plain"), Te = /* @__PURE__ */ B(() => n(he).map((E) => E.key)), de = /* @__PURE__ */ B(() => Ev(n(he))), se = /* @__PURE__ */ B(() => zo(n(re)));
  Lt(() => {
    n(se), Gt(() => {
      w(he, [], !0);
    });
  }), Lt(() => {
    n(ve), Gt(() => {
      w(be, null);
    });
  });
  const me = /* @__PURE__ */ B(() => n(a) === "grid" ? `grid:${JSON.stringify(n(ve))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), Re = /* @__PURE__ */ B(() => n(A).rule === !1 || n(d).size === 0 ? [] : n(c).filter((E) => n(d).has(E.key)).map((E) => n(A).toRule(E, n(l))).filter((E) => E && jo(n(_)?.rules ?? [], E) !== "exclude")), Ie = /* @__PURE__ */ B(() => (n(_)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), He = Zc();
  function $e(E) {
    w(R, String(E), !0);
  }
  async function _e(E) {
    try {
      return w(R, null), await E();
    } catch (ee) {
      return $e(ee), null;
    }
  }
  const Oe = $c(
    () => {
      w(y, !0), _e(async () => {
        const E = n(o)?.at === "end" || n(o)?.at === void 0 ? void 0 : 0, { stale: ee, value: ke } = await He(() => yt.counts(n(o), E));
        ee || w(_, ke, !0);
      }).finally(() => {
        w(y, !1);
      });
    },
    220
  );
  async function Ge() {
    w(g, "loading");
    const E = await _e(() => yt.files());
    w(g, E, !0), w(m, !1), w(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Je(E = !1) {
    if (n(a) !== "triage" || !n(U)) {
      w(c, [], !0);
      return;
    }
    w(b, !0);
    const ee = n(A).name === "source_folder" && n(l) ? { root: n(l) } : {};
    E && (ee.live = "1");
    const ke = await _e(() => yt.screen(n(A).name, ee));
    w(c, ke?.rows ?? [], !0), w(b, !1);
  }
  let Ye = !1;
  Lt(() => {
    n(s), n(a), Gt(() => {
      w(i, null), w(o, null), w(l, null), pt(), n(a) === "triage" && (Je(), Oe.now(), Ye || (Ye = !0, Ge()));
    });
  }), Lt(() => {
    n(l), Gt(() => {
      n(a) === "triage" && (pt(), Je());
    });
  }), un(() => {
    _e(async () => {
      w(N, await yt.facets(), !0);
    });
  }), Lt(() => {
    if (!n(N)) return;
    const E = n(N).stacking?.levels ?? [];
    Gt(() => {
      const ee = sf(n(re), E);
      ee !== n(re) && w(re, pl(ee), !0);
    });
  });
  function Ue(E, ee) {
    w(K, { ...n(K), [E]: ee }, !0);
  }
  function et(E) {
    if (n(A).sheet !== !1) {
      if (n(A).drill && !n(l)) {
        w(i, E.key, !0), w(
          o,
          {
            ...n(A).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(l, E.key, !0);
        return;
      }
      w(i, E.key, !0), w(
        o,
        {
          ...n(A).toRule(E, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Oe();
    }
  }
  function bt(E, ee, ke) {
    const gt = new Set(n(d)), mt = !gt.has(E.key), Kt = ke && n(f) !== null ? n(c).findIndex((Et) => Et.key === n(f)) : -1, [At, Bt] = Kt < 0 ? [ee, ee] : Kt < ee ? [Kt, ee] : [ee, Kt];
    for (let Et = At; Et <= Bt; Et++)
      mt ? gt.add(n(c)[Et].key) : gt.delete(n(c)[Et].key);
    w(d, gt, !0), w(f, E.key, !0);
  }
  function pt() {
    w(d, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function vt(E) {
    w(o, E, !0), w(
      i,
      null
      // it no longer corresponds to a row
    ), Oe();
  }
  function ct(E = !1) {
    w(o, null), w(i, null), E && w(l, null), Oe.now();
  }
  async function at() {
    w(
      m,
      !0
      // the distinct-content number now says so on its face
    ), cc(P), await Je(), Oe.now();
  }
  async function Rt() {
    if (!n(o)) return;
    w(p, !0);
    const E = n(o).at === "end" ? void 0 : 0, ee = await _e(() => yt.addRule(
      {
        column: n(o).column,
        op: n(o).op,
        value: n(o).value,
        decision: n(o).decision ?? "exclude",
        note: `screen ${n(A).id} ${n(A).title}`
      },
      E
    ));
    w(p, !1), ee && (w(o, null), w(i, null), await at());
  }
  async function Pt() {
    const E = n(Re);
    if (!E.length) {
      pt();
      return;
    }
    w(p, !0);
    for (const ee of E)
      if (!await _e(() => yt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(A).id} ${n(A).title}`
      }))) break;
    w(p, !1), pt(), w(o, null), w(i, null), await at();
  }
  async function Ct(E) {
    if (!E || Ps(n(Ie), E)) return;
    w(p, !0);
    const ee = await _e(() => yt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(A).id} ${n(A).title}`
    }));
    w(p, !1), ee && await at();
  }
  const xt = (E) => Ct(No(E.p ?? "")), ce = (E) => Ct(E.key);
  async function Pe(E) {
    w(p, !0), await _e(() => yt.deleteRule(E.id)), w(p, !1), await at();
  }
  async function Fe(E, ee) {
    w(p, !0), await _e(() => yt.moveRule(E.id, ee)), w(p, !1), await at();
  }
  async function j() {
    await _e(async () => {
      w(N, await yt.facets(), !0);
    });
  }
  async function O(E, ee) {
    const ke = await _e(() => yt.override(E.s, ee));
    return ke ? (w(m, !0), Oe(), ke.decision) : E.o ?? null;
  }
  async function le(E) {
    if (n(a) !== "grid") return yt.page(n(o), E);
    const ee = n(me), ke = await yt.photos({ limit: 500, ...n(ve), ...E || {} });
    return n(he).length && ee === n(me) && w(he, xv(n(he), ke.photos.map(fa)), !0), ke;
  }
  const ge = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Be(E, ee, ke, gt = !1) {
    if (n(a) === "grid") {
      if (n(pe) && !n(D)) {
        if (gt && n(be) !== null) {
          const mt = n(C)?.itemsBetween(n(be), ke) ?? [];
          w(he, bl(n(he), mt.map(fa), !Xe(E)), !0);
        } else
          w(he, Sv(n(he), fa(E)), !0);
        w(be, ke, !0);
        return;
      }
      De(E, ee, ke);
      return;
    }
    _e(() => yt.revealOrigin(E.id));
  }
  function De(E, ee, ke) {
    w(
      z,
      {
        name: E.k ?? null,
        frames: ge(E),
        cover: E.id,
        origin: ee && Qv(ee),
        prints: ee ? Zv(ee) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const Xe = (E) => n(he).some((ee) => ee.key === Ls(E));
  function V(E, ee) {
    fe = {
      from: n(he),
      adding: E === null || !Xe(E)
    }, ee !== null && w(be, ee, !0);
  }
  function ue(E) {
    w(he, bl(fe.from, E.map(fa), fe.adding), !0);
  }
  function xe() {
    fe = null;
  }
  function we() {
    w(he, [], !0), w(be, null);
  }
  const Ae = /* @__PURE__ */ B(() => n(z) !== null && Qa(n(z).at, -1, n(G).count, n(G).exhausted) !== null), ye = /* @__PURE__ */ B(() => n(z) !== null && Qa(n(z).at, 1, n(G).count, n(G).exhausted) !== null), Ne = 120;
  let nt = !1, ut = 0;
  async function rt(E, ee = !1) {
    const ke = performance.now();
    if (!n(z) || nt || ee && ke - ut < Ne) return;
    const gt = Qa(n(z).at, E, n(G).count, n(G).exhausted);
    if (gt !== null) {
      ut = ke, nt = !0;
      try {
        const mt = await n(W)?.walkTo(gt);
        if (!mt || !n(z)) return;
        De(mt.item, mt.tile, gt);
      } finally {
        nt = !1;
      }
    }
  }
  async function Qe() {
    const E = n(z)?.at ?? null;
    w(z, null), await xa(), E !== null && n(W)?.focusTile(E);
  }
  function st(E) {
    _e(() => yt.revealPhoto(E.id));
  }
  let ht = /* @__PURE__ */ Z(!1);
  async function k(E) {
    if (n(ht)) return !1;
    w(ht, !0);
    try {
      return await _e(async () => (await yt.fixStack(E), !0)) ? (n(
        D
        // hidden, so it waits until it is shown
      ) && n(C)?.refresh(), await n(W)?.refresh(), !0) : !1;
    } finally {
      w(ht, !1);
    }
  }
  async function L(E, ee) {
    const { frames: ke, cover: gt, taken: mt } = n(z), Kt = E === "cover" ? Cf(ke, ee) : E === "remove" ? Of(ee) : Lf(ke, mt);
    if (!await k(Kt) || !n(z)) return;
    const At = E === "remove" ? ke.filter((It) => It.id !== ee.id) : ke, Bt = E === "cover" ? ee : At.find((It) => It.id === gt) ?? At[0], Et = await n(W)?.indexOf(Bt.id) ?? -1;
    if (!n(z)) return;
    if (Et < 0) {
      w(z, null);
      return;
    }
    const { item: Bn, tile: wn } = n(W).tileAt(Et);
    De(Bn, wn, Et), n(z).still = !0, n(z).taken = E === "remove" ? [...mt, ee.s] : E === "reset" ? [] : mt;
  }
  async function X() {
    const [E] = n(he)[0].ids;
    if (!await k(Pf(n(he)))) return;
    we();
    const ee = await n(C)?.indexOf(E) ?? -1;
    ee >= 0 && n(C).flash(ee);
  }
  function te(E, ee, ke, gt, mt) {
    w(ae, { item: E, tile: ee, at: ke, x: gt, y: mt }, !0);
  }
  function Ee({ item: E, tile: ee, at: ke }) {
    return [
      { label: "Open", run: () => De(E, ee, ke) },
      ...n(D) ? [] : [{ label: "Same day", run: () => Mt(E.id, ke) }],
      { label: "Show in folder", run: () => st(E) }
    ];
  }
  const Ce = (E) => yt.day({ photo: E, ...n(Y) }).catch(() => null), Le = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function ze(E) {
    const ee = await _e(() => yt.day({ ...E, ...n(Y) }));
    return ee && !ee.day && $e("That photo has no date, so it is not in any day."), ee?.day ? ee : null;
  }
  let lt = null;
  async function Mt(E, ee) {
    const ke = await ze({ photo: E });
    !ke || n(D) || (w(z, null), lt = ee, history.pushState({ photo: E, entered: !0 }, "", Le(ke.day)), w(D, { ...ke, photo: E }, !0));
  }
  async function sa(E) {
    const ee = await ze({ day: E });
    !ee || !n(D) || (history.replaceState({ ...history.state, photo: null }, "", Le(ee.day)), w(D, { ...ee, photo: null }, !0));
  }
  function jr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Le(null)), la();
  }
  async function la() {
    w(z, null), w(ae, null), n(D) && (w(D, null), await xa(), lt !== null && n(C)?.flash(lt), lt = null);
  }
  async function ot() {
    const E = new URLSearchParams(location.search).get("day"), ee = E ? await ze({ day: E }) : null;
    if (!ee) {
      la();
      return;
    }
    w(z, null), w(ae, null), w(D, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  un(ot), Lt(() => {
    const E = n(D)?.photo, ee = n(q);
    !E || !ee || Gt(async () => {
      const ke = await ee.indexOf(E);
      ke < 0 || n(D)?.photo !== E || (await ee.walkTo(ke), ee.flash(ke));
    });
  });
  const Dt = (E) => yt.photos({ limit: 500, ...n(ie), ...E || {} });
  function oa() {
    _e(() => navigator.clipboard.writeText(Mv(
      {
        stacking: n(re),
        sort: n(ne),
        filters: n(K)
      },
      n(he)
    )));
  }
  var Ir = Uh();
  Ut("popstate", Xt, ot);
  var Ns = qe(Ir);
  {
    var Do = (E) => {
      {
        let ee = /* @__PURE__ */ B(() => n(re).on && n(he).length > 1 ? X : null);
        Rf(E, {
          get facets() {
            return n(N);
          },
          get filters() {
            return n(K);
          },
          get sort() {
            return n(ne);
          },
          get stacking() {
            return n(re);
          },
          get total() {
            return n(G).total;
          },
          get tiles() {
            return n(G).tiles;
          },
          get stacked() {
            return n(G).stacked;
          },
          get loading() {
            return n(G).loading;
          },
          get day() {
            return n(D);
          },
          onday: sa,
          onleaveday: jr,
          get selecting() {
            return n(pe);
          },
          get selectedTally() {
            return n(de);
          },
          onfilter: Ue,
          onsort: (ke) => w(ne, ke, !0),
          onstack: (ke) => w(re, pl(ke), !0),
          onclear: () => w(K, {}, !0),
          onselecting: (ke) => {
            w(pe, ke, !0), ke || we();
          },
          onshare: oa,
          get onstackthese() {
            return n(ee);
          },
          get fixing() {
            return n(ht);
          },
          ondeselect: we,
          ontriage: () => w(a, "triage")
        });
      }
    };
    J(Ns, (E) => {
      n(a) === "grid" && E(Do);
    });
  }
  var js = v(Ns, 2);
  {
    var qo = (E) => {
      Mh(E, {});
    };
    J(js, (E) => {
      r && E(qo);
    });
  }
  var Ca = v(js, 2);
  let Is;
  var Fs = u(Ca);
  {
    var Bo = (E) => {
      var ee = Lh(), ke = u(ee), gt = u(ke), mt = v(ke, 2);
      tt(mt, 21, () => vl, Nn, (It, dn, Hn) => {
        var Un = Ah();
        let fr;
        var vr = u(Un), wt = u(vr), Jt = v(vr, 1, !0);
        F(() => {
          fr = je(Un, 1, "nav svelte-1n46o8q", null, fr, { on: Hn === n(s) }), S(wt, n(dn).id), S(Jt, n(dn).title);
        }), $("click", Un, () => w(s, Hn, !0)), x(It, Un);
      });
      var Kt = v(mt, 2);
      {
        var At = (It) => {
          var dn = Oh(), Hn = qe(dn), Un = u(Hn);
          {
            var fr = (Ht) => {
              var Wt = Rh(), hr = qe(Wt), Fr = /* @__PURE__ */ B(() => ct.bind(null, !0)), Oa = v(hr, 2), La = u(Oa);
              F(() => S(La, `inside ${n(l) ?? ""}`)), $("click", hr, function(...Na) {
                n(Fr)?.apply(this, Na);
              }), x(Ht, Wt);
            }, vr = (Ht) => {
              var Wt = Ph(), hr = u(Wt);
              F(() => S(hr, n(A).relive)), $("click", Wt, () => Je(!0)), x(Ht, Wt);
            };
            J(Un, (Ht) => {
              n(A).drill && n(l) ? Ht(fr) : n(A).relive && Ht(vr, 1);
            });
          }
          var wt = v(Hn, 2);
          {
            var Jt = (Ht) => {
              var Wt = Ch();
              x(Ht, Wt);
            };
            J(wt, (Ht) => {
              n(b) && Ht(Jt);
            });
          }
          var Yn = v(wt, 2);
          {
            let Ht = /* @__PURE__ */ B(() => n(_)?.rules ?? []);
            ih(Yn, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(A);
              },
              get root() {
                return n(l);
              },
              get checked() {
                return n(d);
              },
              get rules() {
                return n(Ht);
              },
              get picked() {
                return n(i);
              },
              onpick: et,
              oncheck: bt
            });
          }
          x(It, dn);
        };
        J(Kt, (It) => {
          n(U) && It(At);
        });
      }
      var Bt = v(Kt, 2);
      {
        var Et = (It) => {
          bh(It, {
            get root() {
              return Or;
            },
            get version() {
              return n(P);
            },
            get excludedDirs() {
              return n(Ie);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(p);
            },
            onload: (dn) => _e(() => yt.tree(dn)),
            onpick: et,
            onexclude: ce
          });
        };
        J(Bt, (It) => {
          n(A).tree && It(Et);
        });
      }
      var Bn = v(Bt, 2);
      {
        let It = /* @__PURE__ */ B(() => n(_)?.rules ?? []), dn = /* @__PURE__ */ B(() => n(_)?.unmatched ?? null);
        yv(Bn, {
          get rules() {
            return n(It);
          },
          get unmatched() {
            return n(dn);
          },
          get busy() {
            return n(p);
          },
          ondelete: Pe,
          onmove: Fe
        });
      }
      var wn = v(Bn, 2);
      uv(wn, { oncomplete: j }), $("click", gt, () => w(a, "grid")), x(E, ee);
    };
    J(Fs, (E) => {
      n(a) === "triage" && E(Bo);
    });
  }
  var Ho = v(Fs, 2), zs = u(Ho);
  {
    var Uo = (E) => {
      var ee = zh(), ke = qe(ee), gt = u(ke), mt = v(ke, 2), Kt = u(mt), At = v(mt, 2);
      {
        var Bt = (wt) => {
          var Jt = Nh(), Yn = u(Jt);
          F(() => S(Yn, n(A).note)), x(wt, Jt);
        };
        J(At, (wt) => {
          n(A).note && wt(Bt);
        });
      }
      var Et = v(At, 2);
      {
        var Bn = (wt) => {
          ev(wt, {
            get screen() {
              return n(A);
            }
          });
        };
        J(Et, (wt) => {
          n(A).name === "dimensions" && wt(Bn);
        });
      }
      var wn = v(Et, 2);
      Kd(wn, {
        get counts() {
          return n(_);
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
          return n(o);
        },
        get busy() {
          return n(y);
        },
        onfiles: Ge
      });
      var It = v(wn, 2);
      {
        var dn = (wt) => {
          var Jt = jh(), Yn = u(Jt), Ht = u(Yn), Wt = v(Yn, 2), hr = u(Wt), Fr = v(Wt, 2), Oa = v(Fr, 2), La = u(Oa);
          {
            var Na = (Kn) => {
              var pr = Sn("already excluded — nothing left to write");
              x(Kn, pr);
            }, Zo = (Kn) => {
              var pr = Sn();
              F(($o) => S(pr, `one exclude rule each, at the end of the order${$o ?? ""}`), [
                () => n(Re).length < n(d).size ? ` · ${Ve(n(d).size - n(Re).length)} already excluded, skipped` : ""
              ]), x(Kn, pr);
            };
            J(La, (Kn) => {
              n(Re).length ? Kn(Zo, -1) : Kn(Na);
            });
          }
          F(
            (Kn, pr) => {
              S(Ht, `${Kn ?? ""} ticked`), Wt.disabled = n(p) || !n(Re).length, S(hr, pr), Fr.disabled = n(p);
            },
            [
              () => Ve(n(d).size),
              () => n(p) ? "saving…" : `Exclude ${Ve(n(Re).length)}`
            ]
          ), $("click", Wt, Pt), $("click", Fr, pt), x(wt, Jt);
        };
        J(It, (wt) => {
          n(d).size && wt(dn);
        });
      }
      var Hn = v(It, 2);
      gv(Hn, {
        get candidate() {
          return n(o);
        },
        get screen() {
          return n(A);
        },
        get saving() {
          return n(p);
        },
        onedit: vt,
        onconfirm: Rt,
        onclear: ct
      });
      var Un = v(Hn, 2);
      {
        var fr = (wt) => {
          var Jt = Ih(), Yn = u(Jt);
          F((Ht, Wt) => S(Yn, `${Ht ?? ""}${Wt ?? ""} loaded${n(T).exhausted ? " · all of them" : ""}${n(T).loading ? " · loading…" : ""} `), [
            () => Ve(n(T).count),
            () => n(T).total ? " of " + Ve(n(T).total) : ""
          ]), x(wt, Jt);
        }, vr = (wt) => {
          var Jt = Fh();
          x(wt, Jt);
        };
        J(Un, (wt) => {
          n(Q) ? wt(fr) : n(A).sheet === !1 && wt(vr, 1);
        });
      }
      F(() => {
        S(gt, `${n(A).id ?? ""} · ${n(A).title ?? ""}`), S(Kt, n(A).blurb);
      }), x(E, ee);
    };
    J(zs, (E) => {
      n(a) === "triage" && E(Uo);
    });
  }
  var Ds = v(zs, 2);
  {
    var Yo = (E) => {
      var ee = En(), ke = qe(ee);
      po(ke, () => n(a), (gt) => {
        {
          let mt = /* @__PURE__ */ B(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), Kt = /* @__PURE__ */ B(() => n(a) === "triage"), At = /* @__PURE__ */ B(() => n(a) === "grid" && n(pe)), Bt = /* @__PURE__ */ B(() => n(a) === "grid" ? n(Se) : "plain"), Et = /* @__PURE__ */ B(() => !n(D)), Bn = /* @__PURE__ */ B(() => n(a) === "grid" ? te : null);
          An(
            Ml(gt, {
              get key() {
                return n(me);
              },
              fetchPage: le,
              get total() {
                return n(mt);
              },
              get triage() {
                return n(Kt);
              },
              get excludedDirs() {
                return n(Ie);
              },
              get selecting() {
                return n(At);
              },
              get selectedKeys() {
                return n(Te);
              },
              get look() {
                return n(Bt);
              },
              get active() {
                return n(Et);
              },
              get onMenu() {
                return n(Bn);
              },
              onActivate: Be,
              onOverride: O,
              onExcludeFolder: xt,
              onSweepStart: V,
              onSweepMove: ue,
              onSweepEnd: xe,
              onState: (wn) => w(T, { ...n(T), ...wn }, !0)
            }),
            (wn) => w(C, wn, !0),
            () => n(C)
          );
        }
      }), x(E, ee);
    };
    J(Ds, (E) => {
      (n(Q) || n(a) === "grid") && E(Yo);
    });
  }
  var qs = v(Ds, 2);
  {
    var Ko = (E) => {
      var ee = Bh(), ke = u(ee);
      {
        var gt = (At) => {
          var Bt = Dh(), Et = v(qe(Bt), 2);
          $("click", Et, () => w(K, {}, !0)), x(At, Bt);
        }, mt = /* @__PURE__ */ B(() => Object.values(n(K)).some((At) => At.length) && !n(D)), Kt = (At) => {
          var Bt = qh(), Et = v(qe(Bt), 2);
          $("click", Et, () => location.assign("/add")), x(At, Bt);
        };
        J(ke, (At) => {
          n(mt) ? At(gt) : At(Kt, -1);
        });
      }
      x(E, ee);
    };
    J(qs, (E) => {
      n(a) === "grid" && n(G).total === 0 && !n(G).loading && E(Ko);
    });
  }
  var Wo = v(qs, 2);
  {
    var Go = (E) => {
      {
        let ee = /* @__PURE__ */ B(() => JSON.stringify(n(ie)));
        An(
          Ml(E, {
            get key() {
              return n(ee);
            },
            fetchPage: Dt,
            get look() {
              return n(Se);
            },
            onMenu: te,
            onActivate: Be,
            onState: (ke) => w(I, { ...n(I), ...ke }, !0)
          }),
          (ke) => w(q, ke, !0),
          () => n(q)
        );
      }
    };
    J(Wo, (E) => {
      n(D) && E(Go);
    });
  }
  var Bs = v(Ca, 2);
  {
    var Xo = (E) => {
      {
        let ee = /* @__PURE__ */ B(() => n(D) ? null : (ke) => Mt(ke, n(z).at));
        Xf(E, {
          get frames() {
            return n(z).frames;
          },
          get cover() {
            return n(z).cover;
          },
          get origin() {
            return n(z).origin;
          },
          get prints() {
            return n(z).prints;
          },
          get name() {
            return n(z).name;
          },
          get still() {
            return n(z).still;
          },
          get fixing() {
            return n(ht);
          },
          onfix: L,
          caption: Ce,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Ae);
          },
          get forward() {
            return n(ye);
          },
          onstep: rt,
          onreveal: st,
          onclose: Qe
        });
      }
    };
    J(Bs, (E) => {
      n(z) && E(Xo);
    });
  }
  var Hs = v(Bs, 2);
  {
    var Vo = (E) => {
      {
        let ee = /* @__PURE__ */ B(() => Ee(n(ae)));
        ko(E, {
          get x() {
            return n(ae).x;
          },
          get y() {
            return n(ae).y;
          },
          get items() {
            return n(ee);
          },
          onclose: () => w(ae, null)
        });
      }
    };
    J(Hs, (E) => {
      n(ae) && E(Vo);
    });
  }
  var Jo = v(Hs, 2);
  {
    var Qo = (E) => {
      var ee = Hh();
      let ke;
      var gt = u(ee);
      F(() => {
        ke = je(ee, 1, "status", null, ke, { bare: n(a) === "grid" }), S(gt, n(R));
      }), x(E, ee);
    };
    J(Jo, (E) => {
      n(R) && E(Qo);
    });
  }
  F(() => Is = je(Ca, 1, "shell", null, Is, { bare: n(a) === "grid" })), x(e, Ir), ft();
}
_t(["click"]);
Iu();
Rs();
Ac(location.pathname === "/add" ? jd : Yh, { target: document.getElementById("app") });
