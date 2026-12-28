var tl = Array.isArray, eu = Array.prototype.indexOf, Ds = Array.prototype.includes, eo = Array.from, tu = Object.defineProperty, Ea = Object.getOwnPropertyDescriptor, nu = Object.getOwnPropertyDescriptors, ru = Object.prototype, au = Array.prototype, Oi = Object.getPrototypeOf, Sl = Object.isExtensible;
function su(e) {
  return typeof e == "function";
}
const St = () => {
};
function ou(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ni() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function nl(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function la(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const hn = 2, za = 4, to = 8, Ii = 1 << 24, Wn = 16, Vn = 32, Lr = 64, zo = 128, Xn = 512, rn = 1024, an = 2048, ar = 4096, kn = 8192, In = 16384, va = 32768, Po = 1 << 25, Or = 65536, Fs = 1 << 17, lu = 1 << 18, Da = 1 << 19, iu = 1 << 20, pr = 1 << 25, fa = 65536, js = 1 << 21, Ta = 1 << 22, Yr = 1 << 23, ia = Symbol("$state"), cu = Symbol("legacy props"), uu = Symbol(""), Di = Symbol("attributes"), Co = Symbol("class"), Lo = Symbol("style"), Oo = Symbol("text"), Ps = Symbol("form reset"), ds = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), du = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function fu(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function hu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function vu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function gu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function pu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function mu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _u() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function bu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function wu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function yu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function xu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ku() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Su = 1, Mu = 2, Fi = 4, Eu = 8, Tu = 16, Au = 1, Ru = 4, zu = 8, Pu = 16, Cu = 1, Lu = 2, Ou = 4, ji = 1, Nu = 2, tn = Symbol("uninitialized"), Iu = "http://www.w3.org/1999/xhtml";
function Du() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Fu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ju() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Bi(e) {
  return e === this.v;
}
function Bu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function qi(e) {
  return !Bu(e, this.v);
}
let mn = null;
function Pa(e) {
  mn = e;
}
function Et(e, t = !1, r) {
  mn = {
    p: mn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      mt
    ),
    l: null
  };
}
function Tt(e) {
  var t = (
    /** @type {ComponentContext} */
    mn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      lc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, mn = t.p, e ?? /** @type {T} */
  {};
}
function Hi() {
  return !0;
}
let sa = [];
function Yi() {
  var e = sa;
  sa = [], ou(e);
}
function tr(e) {
  if (sa.length === 0 && !ss) {
    var t = sa;
    queueMicrotask(() => {
      t === sa && Yi();
    });
  }
  sa.push(e);
}
function qu() {
  for (; sa.length > 0; )
    Yi();
}
function Ui(e) {
  var t = mt;
  if (t === null)
    return xt.f |= Yr, e;
  if ((t.f & va) === 0 && (t.f & za) === 0)
    throw e;
  Hr(e, t);
}
function Hr(e, t) {
  if (!(t !== null && (t.f & In) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & zo) !== 0) {
        if ((t.f & va) === 0)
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
const Hu = -7169;
function Gt(e, t) {
  e.f = e.f & Hu | t;
}
function rl(e) {
  (e.f & Xn) !== 0 || e.deps === null ? Gt(e, rn) : Gt(e, ar);
}
function Ki(e) {
  if (e !== null)
    for (const t of e)
      (t.f & hn) === 0 || (t.f & fa) === 0 || (t.f ^= fa, Ki(
        /** @type {Derived} */
        t.deps
      ));
}
function Wi(e, t, r) {
  (e.f & an) !== 0 ? t.add(e) : (e.f & ar) !== 0 && r.add(e), Ki(e.deps), Gt(e, rn);
}
let ks = !1;
function Yu(e) {
  var t = ks;
  try {
    return ks = !1, [e(), ks];
  } finally {
    ks = t;
  }
}
function Gi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, tr(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ml = !1;
function Uu() {
  Ml || (Ml = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Ps]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ku(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  vs(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function br(e) {
  var t = xt, r = mt;
  Zn(null), _r(null);
  try {
    return e();
  } finally {
    Zn(t), _r(r);
  }
}
function Wu(e, t, r, a = r) {
  e.addEventListener(t, () => br(r));
  const s = (
    /** @type {any} */
    e[Ps]
  );
  s ? e[Ps] = () => {
    s(), a(!0);
  } : e[Ps] = () => a(!0), Uu();
}
function Xi(e) {
  let t = 0, r = ha(0), a;
  return () => {
    ll() && (n(r), no(() => (t === 0 && (a = nn(() => e(() => os(r)))), t += 1, () => {
      tr(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, os(r));
      });
    })));
  };
}
var Gu = Or | Da;
function Xu(e, t, r, a) {
  new Vu(e, t, r, a);
}
class Vu {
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
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #r = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #_ = Xi(() => (this.#d = ha(this.#g), () => {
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
        mt
      );
      l.b = this, l.f |= zo, a(o);
    }, this.parent = /** @type {Effect} */
    mt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ja(() => {
      this.#h();
    }, Gu);
  }
  #m() {
    try {
      this.#o = Un(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    tr(s), r && (this.#i = Un(() => {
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
        ju();
        return;
      }
      r = !0, a && ku(), this.#i !== null && ua(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Hr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Un(() => t(this.#e)), tr(() => {
      var r = this.#s = document.createDocumentFragment(), a = zr();
      r.append(a), this.#o = this.#v(() => Un(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ua(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        pt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Un(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        cl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Un(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          pt
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Wi(t, this.#f, this.#p);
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
    var r = mt, a = xt, s = mn;
    _r(this.#a), Zn(this.#a), Pa(this.#a.ctx);
    try {
      return Ur.ensure(), t();
    } catch (o) {
      return Ui(o), null;
    } finally {
      _r(r), Zn(a), Pa(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && ua(this.#r, () => {
      this.#r = null;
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, tr(() => {
      this.#u = !1, this.#d && Ca(this.#d, this.#g);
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
    pt?.is_fork ? (this.#o && pt.skip_effect(this.#o), this.#r && pt.skip_effect(this.#r), this.#i && pt.skip_effect(this.#i), pt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Rn(this.#o), this.#o = null), this.#r && (Rn(this.#r), this.#r = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Un(() => {
            var i = (
              /** @type {Effect} */
              mt
            );
            i.b = this, i.f |= zo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Hr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    tr(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Hr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Hr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Zu(e, t, r, a) {
  const s = is;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    mt
  ), c = Ju(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & In) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (m) {
        Hr(m, i);
      }
      Bs();
    }
  }
  var v = Vi();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ Qu(g))).then(d).catch((g) => Hr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), Bs();
  }) : f();
}
function Ju() {
  var e = (
    /** @type {Effect} */
    mt
  ), t = xt, r = mn, a = (
    /** @type {Batch} */
    pt
  );
  return function(o = !0) {
    _r(e), Zn(t), Pa(r), o && (e.f & In) === 0 && (a?.activate(), a?.apply());
  };
}
function Bs(e = !0) {
  _r(null), Zn(null), Pa(null), e && pt?.deactivate();
}
function Vi() {
  var e = (
    /** @type {Effect} */
    mt
  ), t = e.b, r = (
    /** @type {Batch} */
    pt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function is(e) {
  var t = hn | an;
  return mt !== null && (mt.f |= Da), {
    ctx: mn,
    deps: null,
    effects: null,
    equals: Bi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      tn
    ),
    wv: 0,
    parent: mt,
    ac: null
  };
}
const es = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Qu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    mt
  );
  a === null && hu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ha(
    /** @type {V} */
    tn
  ), l = !xt, i = /* @__PURE__ */ new Set();
  return vd(() => {
    var c = (
      /** @type {Effect} */
      mt
    ), u = Ni();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== ds && u.reject(g);
      }).finally(Bs);
    } catch (g) {
      u.reject(g), Bs();
    }
    var d = (
      /** @type {Batch} */
      pt
    );
    if (l) {
      if ((c.f & va) !== 0)
        var v = Vi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(es);
      else
        for (const g of i.values())
          g.reject(es);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const f = (g, m = void 0) => {
      v?.(), i.delete(u), m !== es && (d.activate(), m ? (o.f |= Yr, Ca(o, m)) : ((o.f & Yr) !== 0 && (o.f ^= Yr), Ca(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), vs(() => {
    for (const c of i)
      c.reject(es);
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
function F(e) {
  const t = /* @__PURE__ */ is(e);
  return fc(t), t;
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  const t = /* @__PURE__ */ is(e);
  return t.equals = qi, t;
}
function $u(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function al(e) {
  var t, r = mt, a = e.parent;
  if (!Nr && a !== null && e.v !== tn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (In | kn)) !== 0)
    return Du(), e.v;
  _r(a);
  try {
    e.f &= ~fa, $u(e), t = pc(e);
  } finally {
    _r(r);
  }
  return t;
}
function Zi(e) {
  var t = al(e);
  if (!e.equals(t) && (e.wv = vc(), (!pt?.is_fork || e.deps === null) && (pt !== null ? (pt.capture(e, t, !0), No?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Gt(e, rn);
    return;
  }
  Nr || (nr !== null ? (ll() || pt?.is_fork) && nr.set(e, t) : rl(e));
}
function ed(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && br(() => {
        t.ac.abort(ds), t.ac = null;
      }), t.fn !== null && (t.teardown = St), cs(t, 0), il(t));
}
function Ji(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && La(t);
}
let co = null, ba = null, pt = null, No = null, nr = null, Io = null, ss = !1, uo = !1, Sa = null, Cs = null;
var El = 0;
let td = 1;
class Ur {
  id = td++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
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
  #r = /* @__PURE__ */ new Map();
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
  #g = [];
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
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    ba === null ? co = ba = this : (ba.#t = this, this.#n = ba), ba = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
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
        Gt(s, an), r(s);
      for (s of a.m)
        Gt(s, ar), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, El++ > 1e3 && (this.#v(), rd());
    for (const c of this.#c)
      this.#u.delete(c), Gt(c, an), this.schedule(c);
    for (const c of this.#u)
      Gt(c, ar), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Sa = [], a = [], s = Cs = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw ec(c), this.#_() || this.discard(), u;
      }
    if (pt = null, s.length > 0) {
      var o = Ur.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Sa = null, Cs = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        $i(c, u);
      s.length > 0 && /** @type {unknown} */
      pt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), No = this, Tl(a), Tl(r), No = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      pt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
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
    t.f ^= rn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Vn | Lr)) !== 0, i = l && (o & rn) !== 0, c = i || (o & kn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= rn : (o & za) !== 0 ? r.push(s) : gs(s) && ((o & Wn) !== 0 && this.#u.add(s), La(s));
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
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#n;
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
      if (s !== null && !((a.f & hn) !== 0 && (a.f & (an | ar)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & hn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ta | Wn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Gt(l, an), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), pt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      Wi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== tn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Yr) === 0 && (this.current.set(t, [r, a]), nr?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    pt = this;
  }
  deactivate() {
    pt = null, nr = null;
  }
  flush() {
    try {
      uo = !0, pt = this, this.#m();
    } finally {
      El = 0, Io = null, Sa = null, Cs = null, uo = !1, pt = null, nr = null, ca.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(es);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let v = co; v !== null; v = v.#t) {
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
            for (const f of this.#p)
              v.unskip_effect(f, (g) => {
                (g.f & (Wn | Ta)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Qi(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const m = this.current.get(f);
            return m ? m[0] !== g[0] || m[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (In | kn | Fs)) === 0 && sl(f, u, i) && ((f.f & (Ta | Wn)) !== 0 ? (Gt(f, an), v.schedule(f)) : v.#c.add(f));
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
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, tr(() => {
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
    return (this.#i ??= Ni()).promise;
  }
  static ensure() {
    if (pt === null) {
      const t = pt = new Ur();
      !uo && !ss && tr(() => {
        t.#e || t.flush();
      });
    }
    return pt;
  }
  apply() {
    {
      nr = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Io = t, t.b?.is_pending && (t.f & (za | to | Ii)) !== 0 && (t.f & va) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Sa !== null && r === mt && (xt === null || (xt.f & hn) === 0))
        return;
      if ((a & (Lr | Vn)) !== 0) {
        if ((a & rn) === 0)
          return;
        r.f ^= rn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? co = r : t.#t = r, r === null ? ba = t : r.#n = t, this.linked = !1;
    }
  }
}
function nd(e) {
  var t = ss;
  ss = !0;
  try {
    for (var r; ; ) {
      if (qu(), pt === null)
        return (
          /** @type {T} */
          r
        );
      pt.flush();
    }
  } finally {
    ss = t;
  }
}
function rd() {
  try {
    _u();
  } catch (e) {
    Hr(e, Io);
  }
}
let Mr = null;
function Tl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (In | kn)) === 0 && gs(a) && (Mr = /* @__PURE__ */ new Set(), La(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && cc(a), Mr?.size > 0)) {
        ca.clear();
        for (const s of Mr) {
          if ((s.f & (In | kn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Mr.has(l) && (Mr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (In | kn)) === 0 && La(c);
          }
        }
        Mr.clear();
      }
    }
    Mr = null;
  }
}
function Qi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & hn) !== 0 ? Qi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ta | Wn)) !== 0 && (o & an) === 0 && sl(s, t, a) && (Gt(s, an), ol(
        /** @type {Effect} */
        s
      ));
    }
}
function sl(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ds.call(t, s))
        return !0;
      if ((s.f & hn) !== 0 && sl(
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
function ol(e) {
  pt.schedule(e);
}
function $i(e, t) {
  if (!((e.f & Vn) !== 0 && (e.f & rn) !== 0)) {
    (e.f & an) !== 0 ? t.d.push(e) : (e.f & ar) !== 0 && t.m.push(e), Gt(e, rn);
    for (var r = e.first; r !== null; )
      $i(r, t), r = r.next;
  }
}
function ec(e) {
  Gt(e, rn);
  for (var t = e.first; t !== null; )
    ec(t), t = t.next;
}
let qs = /* @__PURE__ */ new Set();
const ca = /* @__PURE__ */ new Map();
let tc = !1;
function ha(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Bi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  const r = ha(e);
  return fc(r), r;
}
// @__NO_SIDE_EFFECTS__
function ad(e, t = !1, r = !0) {
  const a = ha(e);
  return t || (a.equals = qi), a;
}
function y(e, t, r = !1) {
  xt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!rr || (xt.f & Fs) !== 0) && Hi() && (xt.f & (hn | Wn | Ta | Fs)) !== 0 && (mr === null || !mr.has(e)) && xu();
  let a = r ? Rt(t) : t;
  return Ca(e, a, Cs);
}
function Ca(e, t, r = null) {
  if (!e.equals(t)) {
    ca.set(e, Nr ? t : e.v);
    var a = Ur.ensure();
    if (a.capture(e, t), (e.f & hn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & an) !== 0 && al(s), nr === null && rl(s);
    }
    e.wv = vc(), nc(e, an, r), mt !== null && (mt.f & rn) !== 0 && (mt.f & (Vn | Lr)) === 0 && (Hn === null ? md([e]) : Hn.push(e)), !a.is_fork && qs.size > 0 && !tc && sd();
  }
  return t;
}
function sd() {
  tc = !1;
  for (const e of qs) {
    (e.f & rn) !== 0 && Gt(e, ar);
    let t;
    try {
      t = gs(e);
    } catch {
      t = !0;
    }
    t && La(e);
  }
  qs.clear();
}
function od(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function os(e) {
  y(e, e.v + 1);
}
function nc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & an) === 0;
      if (c && Gt(l, t), (i & Fs) !== 0)
        qs.add(
          /** @type {Effect} */
          l
        );
      else if ((i & hn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        nr?.delete(u), (i & fa) === 0 && (i & Xn && (mt === null || (mt.f & js) === 0) && (l.f |= fa), nc(u, ar, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Wn) !== 0 && Mr !== null && Mr.add(d), r !== null ? r.push(d) : ol(d);
      }
    }
}
function Rt(e) {
  if (typeof e != "object" || e === null || ia in e)
    return e;
  const t = Oi(e);
  if (t !== ru && t !== au)
    return e;
  var r = /* @__PURE__ */ new Map(), a = tl(e), s = /* @__PURE__ */ ne(0), o = da, l = (i) => {
    if (da === o)
      return i();
    var c = xt, u = da;
    Zn(null), zl(o);
    var d = i();
    return Zn(c), zl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ne(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && wu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ ne(u.value);
          return r.set(c, v), v;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ne(tn));
            r.set(c, d), os(s);
          }
        } else
          y(u, tn), os(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ia)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ea(i, c)?.writable) && (d = l(() => {
          var g = Rt(v ? i[c] : tn), m = /* @__PURE__ */ ne(g);
          return m;
        }), r.set(c, d)), d !== void 0) {
          var f = n(d);
          return f === tn ? void 0 : f;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), f = v?.v;
          if (v !== void 0 && f !== tn)
            return {
              enumerable: !0,
              configurable: !0,
              value: f,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ia)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== tn || Reflect.has(i, c);
        if (u !== void 0 || mt !== null && (!d || Ea(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Rt(i[c]) : tn, g = /* @__PURE__ */ ne(f);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === tn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), f = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var m = r.get(g + "");
            m !== void 0 ? y(m, tn) : g in i && (m = l(() => /* @__PURE__ */ ne(tn)), r.set(g + "", m));
          }
        if (v === void 0)
          (!f || Ea(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ne(void 0)), y(v, Rt(u)), r.set(c, v));
        else {
          f = v.v !== tn;
          var w = l(() => Rt(u));
          y(v, w);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= x.v && y(x, E + 1);
          }
          os(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== tn;
        });
        for (var [u, d] of r)
          d.v !== tn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        yu();
      }
    }
  );
}
function Al(e) {
  try {
    if (e !== null && typeof e == "object" && ia in e)
      return e[ia];
  } catch {
  }
  return e;
}
function ld(e, t) {
  return Object.is(Al(e), Al(t));
}
var sn, rc, ac, sc;
function id() {
  if (sn === void 0) {
    sn = window, rc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ac = Ea(t, "firstChild").get, sc = Ea(t, "nextSibling").get, Sl(e) && (e[Co] = void 0, e[Di] = null, e[Lo] = void 0, e.__e = void 0), Sl(r) && (r[Oo] = void 0);
  }
}
function zr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
  return (
    /** @type {TemplateNode | null} */
    ac.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function hs(e) {
  return (
    /** @type {TemplateNode | null} */
    sc.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Er(e);
}
function Qe(e, t = !1) {
  {
    var r = /* @__PURE__ */ Er(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ hs(r) : r;
  }
}
function _(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ hs(a);
  return a;
}
function cd(e) {
  e.textContent = "";
}
function oc() {
  return !1;
}
function ud(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function dd(e) {
  mt === null && (xt === null && mu(), pu()), Nr && gu();
}
function fd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ir(e, t) {
  var r = mt;
  r !== null && (r.f & kn) !== 0 && (e |= kn);
  var a = {
    ctx: mn,
    deps: null,
    nodes: null,
    f: e | an | Xn,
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
  pt?.register_created_effect(a);
  var s = a;
  if ((e & za) !== 0)
    Sa !== null ? Sa.push(a) : Ur.ensure().schedule(a);
  else if (t !== null) {
    try {
      La(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Da) === 0 && (s = s.first, (e & Wn) !== 0 && (e & Or) !== 0 && s !== null && (s.f |= Or));
  }
  if (s !== null && (s.parent = r, r !== null && fd(s, r), xt !== null && (xt.f & hn) !== 0 && (e & Lr) === 0)) {
    var o = (
      /** @type {Derived} */
      xt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function ll() {
  return xt !== null && !rr;
}
function vs(e) {
  const t = Ir(to, null);
  return Gt(t, rn), t.teardown = e, t;
}
function zt(e) {
  dd();
  var t = (
    /** @type {Effect} */
    mt.f
  ), r = !xt && (t & Vn) !== 0 && mn !== null && !mn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      mn
    );
    (a.e ??= []).push(e);
  } else
    return lc(e);
}
function lc(e) {
  return Ir(za | iu, e);
}
function hd(e) {
  Ur.ensure();
  const t = Ir(Lr | Da, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ua(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function Fa(e) {
  return Ir(za, e);
}
function vd(e) {
  return Ir(Ta | Da, e);
}
function no(e, t = 0) {
  return Ir(to | t, e);
}
function B(e, t = [], r = [], a = []) {
  Zu(a, t, r, (s) => {
    Ir(to, () => {
      e(...s.map(n));
    });
  });
}
function ja(e, t = 0) {
  var r = Ir(Wn | t, e);
  return r;
}
function Un(e) {
  return Ir(Vn | Da, e);
}
function ic(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Nr, a = xt;
    Rl(!0), Zn(null);
    try {
      t.call(null);
    } finally {
      Rl(r), Zn(a);
    }
  }
}
function il(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && br(() => {
      s.abort(ds);
    });
    var a = r.next;
    (r.f & Lr) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function gd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Vn) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & lu) !== 0) && e.nodes !== null && e.nodes.end !== null && (pd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Po, il(e, t && !r), cs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ic(e), e.f ^= Po, e.f |= In;
  var s = e.parent;
  s !== null && s.first !== null && cc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function pd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ hs(e);
    e.remove(), e = r;
  }
}
function cc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ua(e, t, r = !0) {
  var a = [];
  uc(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function uc(e, t, r) {
  if ((e.f & kn) === 0) {
    e.f ^= kn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Lr) === 0) {
        var l = (s.f & Or) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Vn) !== 0 && (e.f & Wn) !== 0;
        uc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Hs(e) {
  dc(e, !0);
}
function dc(e, t) {
  if ((e.f & kn) !== 0) {
    e.f ^= kn, (e.f & rn) === 0 && (Gt(e, an), Ur.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Or) !== 0 || (r.f & Vn) !== 0;
      dc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function cl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ hs(r);
      t.append(r), r = s;
    }
}
let Ls = !1, Nr = !1;
function Rl(e) {
  Nr = e;
}
let xt = null, rr = !1;
function Zn(e) {
  xt = e;
}
let mt = null;
function _r(e) {
  mt = e;
}
let mr = null;
function fc(e) {
  xt !== null && (mr ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, On = 0, Hn = null;
function md(e) {
  Hn = e;
}
let hc = 1, oa = 0, da = oa;
function zl(e) {
  da = e;
}
function vc() {
  return ++hc;
}
function gs(e) {
  var t = e.f;
  if ((t & an) !== 0)
    return !0;
  if (t & hn && (e.f &= ~fa), (t & ar) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (gs(
        /** @type {Derived} */
        o
      ) && Zi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Xn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    nr === null && Gt(e, rn);
  }
  return !1;
}
function gc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(mr !== null && mr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & hn) !== 0 ? gc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Gt(o, an) : (o.f & rn) !== 0 && Gt(o, ar), ol(
        /** @type {Effect} */
        o
      ));
    }
}
function pc(e) {
  var t = An, r = On, a = Hn, s = xt, o = mr, l = mn, i = rr, c = da, u = e.f;
  An = /** @type {null | Value[]} */
  null, On = 0, Hn = null, xt = (u & (Vn | Lr)) === 0 ? e : null, mr = null, Pa(e.ctx), rr = !1, da = ++oa, e.ac !== null && (br(() => {
    e.ac.abort(ds);
  }), e.ac = null);
  try {
    e.f |= js;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= va;
    var f = e.deps, g = pt?.is_fork;
    if (An !== null) {
      var m;
      if (g || cs(e, On), f !== null && On > 0)
        for (f.length = On + An.length, m = 0; m < An.length; m++)
          f[On + m] = An[m];
      else
        e.deps = f = An;
      if (ll() && (e.f & Xn) !== 0)
        for (m = On; m < f.length; m++)
          (f[m].reactions ??= []).push(e);
    } else !g && f !== null && On < f.length && (cs(e, On), f.length = On);
    if (Hi() && Hn !== null && !rr && f !== null && (e.f & (hn | ar | an)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Hn.length; m++)
        gc(
          Hn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (oa++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = oa;
      if (t !== null)
        for (const w of t)
          w.rv = oa;
      Hn !== null && (a === null ? a = Hn : a.push(.../** @type {Source[]} */
      Hn));
    }
    return (e.f & Yr) !== 0 && (e.f ^= Yr), v;
  } catch (w) {
    return Ui(w);
  } finally {
    e.f ^= js, An = t, On = r, Hn = a, xt = s, mr = o, Pa(l), rr = i, da = c;
  }
}
function _d(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = eu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & hn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !Ds.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Xn) !== 0 && (o.f ^= Xn, o.f &= ~fa), o.v !== tn && rl(o), o.ac !== null && br(() => {
      o.ac.abort(ds), o.ac = null, Gt(o, an);
    }), ed(o), cs(o, 0);
  }
}
function cs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      _d(e, r[a]);
}
function La(e) {
  var t = e.f;
  if ((t & In) === 0) {
    Gt(e, rn);
    var r = mt, a = Ls;
    mt = e, Ls = (t & (Vn | Lr)) === 0;
    try {
      (t & (Wn | Ii)) !== 0 ? gd(e) : il(e), ic(e);
      var s = pc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = hc;
      var o;
    } finally {
      Ls = a, mt = r;
    }
  }
}
async function Kr() {
  await Promise.resolve(), nd();
}
function n(e) {
  var t = e.f, r = (t & hn) !== 0;
  if (xt !== null && !rr) {
    var a = mt !== null && (mt.f & In) !== 0;
    if (!a && (mr === null || !mr.has(e))) {
      var s = xt.deps;
      if ((xt.f & js) !== 0)
        e.rv < oa && (e.rv = oa, An === null && s !== null && s[On] === e ? On++ : An === null ? An = [e] : An.push(e));
      else {
        xt.deps ??= [], Ds.call(xt.deps, e) || xt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [xt] : Ds.call(o, xt) || o.push(xt);
      }
    }
  }
  if (Nr && ca.has(e))
    return ca.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Nr) {
      var i = l.v;
      return ((l.f & rn) === 0 && l.reactions !== null || _c(l)) && (i = al(l)), ca.set(l, i), i;
    }
    var c = (l.f & Xn) === 0 && !rr && xt !== null && (Ls || (xt.f & Xn) !== 0), u = (l.f & va) === 0;
    gs(l) && (c && (l.f |= Xn), Zi(l)), c && !u && (Ji(l), mc(l));
  }
  if (nr?.has(e))
    return nr.get(e);
  if ((e.f & Yr) !== 0)
    throw e.v;
  return e.v;
}
function mc(e) {
  if (e.f |= Xn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & hn) !== 0 && (t.f & Xn) === 0 && (Ji(
        /** @type {Derived} */
        t
      ), mc(
        /** @type {Derived} */
        t
      ));
}
function _c(e) {
  if (e.v === tn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ca.has(t) || (t.f & hn) !== 0 && _c(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function nn(e) {
  var t = rr;
  try {
    return rr = !0, e();
  } finally {
    rr = t;
  }
}
const bd = ["touchstart", "touchmove"];
function wd(e) {
  return bd.includes(e);
}
const ts = Symbol("events"), bc = /* @__PURE__ */ new Set(), Do = /* @__PURE__ */ new Set();
function wc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Fo.call(t, o), !o.cancelBubble)
      return br(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? tr(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function yd(e, t, r, a = {}) {
  var s = wc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Lt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = wc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && vs(() => {
    t.removeEventListener(e, l, o);
  });
}
function J(e, t, r) {
  (t[ts] ??= {})[e] = r;
}
function Pt(e) {
  for (var t = 0; t < e.length; t++)
    bc.add(e[t]);
  for (var r of Do)
    r(e);
}
let Pl = null;
function Fo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Pl = e;
  var l = 0, i = Pl === e && e[ts];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ts] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    tu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = xt, v = mt;
    Zn(null), _r(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var m = o[ts]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (w) {
          f ? g.push(w) : f = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let w of g)
          queueMicrotask(() => {
            throw w;
          });
        throw f;
      }
    } finally {
      e[ts] = t, delete e.currentTarget, Zn(d), _r(v);
    }
  }
}
const xd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function kd(e) {
  return (
    /** @type {string} */
    xd?.createHTML(e) ?? e
  );
}
function yc(e) {
  var t = ud("template");
  return t.innerHTML = kd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Oa(e, t) {
  var r = (
    /** @type {Effect} */
    mt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  var r = (t & ji) !== 0, a = (t & Nu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = yc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Er(s)));
    var l = (
      /** @type {TemplateNode} */
      a || rc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Er(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Oa(i, c);
    } else
      Oa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Sd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & ji) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        yc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Er(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Er(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Er(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Er(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Er(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Oa(d, v);
    } else
      Oa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(e, t) {
  return /* @__PURE__ */ Sd(e, t, "svg");
}
function dn(e = "") {
  {
    var t = zr(e + "");
    return Oa(t, t), t;
  }
}
function Gn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = zr();
  return e.append(t, r), Oa(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let jo = !0;
function j(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Oo] ??= e.nodeValue) && (e[Oo] = r, e.nodeValue = `${r}`);
}
function Md(e, t) {
  return Ed(e, t);
}
const Ss = /* @__PURE__ */ new Map();
function Ed(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  id();
  var c = void 0, u = hd(() => {
    var d = r ?? t.appendChild(zr());
    Xu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Et({});
        var m = (
          /** @type {ComponentContext} */
          mn
        );
        o && (m.c = o), s && (a.$$events = s), jo = l, c = e(g, a) || {}, jo = !0, Tt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var m = 0; m < g.length; m++) {
        var w = g[m];
        if (!v.has(w)) {
          v.add(w);
          var p = wd(w);
          for (const R of [t, document]) {
            var x = Ss.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Ss.set(R, x));
            var E = x.get(w);
            E === void 0 ? (R.addEventListener(w, Fo, { passive: p }), x.set(w, 1)) : x.set(w, E + 1);
          }
        }
      }
    };
    return f(eo(bc)), Do.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            Ss.get(p)
          ), w = (
            /** @type {number} */
            m.get(g)
          );
          --w == 0 ? (p.removeEventListener(g, Fo), m.delete(g), m.size === 0 && Ss.delete(p)) : m.set(g, w);
        }
      Do.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Td.set(c, u), c;
}
let Td = /* @__PURE__ */ new WeakMap();
class ro {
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
  #n = /* @__PURE__ */ new Map();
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
      ), a = this.#n.get(r);
      if (a)
        Hs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Hs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            cl(l, u), u.append(zr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ua(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      pt
    ), s = oc();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = zr();
        o.append(l), this.#t.set(t, {
          effect: Un(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Un(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#n)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Q(e, t, r = !1) {
  var a = new ro(e), s = r ? Or : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  ja(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Ad = Symbol("NaN");
function Bo(e, t, r) {
  var a = new ro(e);
  ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Ad), a.ensure(s, r);
  });
}
function er(e, t) {
  return t;
}
function Rd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    ua(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            qo(e, eo(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      cd(d), d.append(u), e.items.clear();
    }
    qo(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function qo(e, t, r = !0) {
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
      o.f |= pr;
      const l = document.createDocumentFragment();
      cl(o, l);
    } else
      Rn(t[s], r);
  }
}
var Cl;
function gt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Fi) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(zr());
  }
  var d = null, v = /* @__PURE__ */ fs(() => {
    var R = r();
    return (
      /** @type {V[]} */
      tl(R) ? R : R == null ? [] : eo(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), m = !0;
  function w(R) {
    (E.effect.f & In) === 0 && (E.pending.delete(R), E.fallback = d, zd(E, f, l, t, a), d !== null && (f.length === 0 ? (d.f & pr) === 0 ? Hs(d) : (d.f ^= pr, ns(d, null, l)) : ua(d, () => {
      d = null;
    })));
  }
  function p(R) {
    E.pending.delete(R);
  }
  var x = ja(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, A = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      pt
    ), L = oc(), H = 0; H < R; H += 1) {
      var q = f[H], I = a(q, H), C = m ? null : i.get(I);
      C ? (C.v && Ca(C.v, q), C.i && Ca(C.i, H), L && N.unskip_effect(C.e)) : (C = Pd(
        i,
        m ? l : Cl ??= zr(),
        q,
        I,
        H,
        s,
        t,
        r
      ), m || (C.e.f |= pr), i.set(I, C)), A.add(I);
    }
    if (R === 0 && o && !d && (m ? d = Un(() => o(l)) : (d = Un(() => o(Cl ??= zr())), d.f |= pr)), R > A.size && vu(), !m)
      if (g.set(N, A), L) {
        for (const [G, D] of i)
          A.has(G) || N.skip_effect(D.e);
        N.oncommit(w), N.ondiscard(p);
      } else
        w(N);
    n(v);
  }), E = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  m = !1;
}
function Qa(e) {
  for (; e !== null && (e.f & Vn) === 0; )
    e = e.next;
  return e;
}
function zd(e, t, r, a, s) {
  var o = (a & Eu) !== 0, l = t.length, i = e.items, c = Qa(e.effect.first), u, d = null, v, f = [], g = [], m, w, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], w = s(m, x), p = /** @type {EachItem} */
      i.get(w).e, (p.f & pr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], w = s(m, x), p = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & kn) !== 0 && (Hs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & pr) !== 0)
      if (p.f ^= pr, p === c)
        ns(p, null, r);
      else {
        var E = d ? d.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), jr(e, d, p), jr(e, p, E), ns(p, E, r), d = p, f = [], g = [], c = Qa(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], A;
          d = R.prev;
          var N = f[0], L = f[f.length - 1];
          for (A = 0; A < f.length; A += 1)
            ns(f[A], R, r);
          for (A = 0; A < g.length; A += 1)
            u.delete(g[A]);
          jr(e, N.prev, L.next), jr(e, d, N), jr(e, L, R), c = R, d = L, x -= 1, f = [], g = [];
        } else
          u.delete(p), ns(p, c, r), jr(e, p.prev, p.next), jr(e, p, d === null ? e.effect.first : d.next), jr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Qa(c.next);
      if (c === null)
        continue;
    }
    (p.f & pr) === 0 && f.push(p), d = p, c = Qa(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (qo(e, eo(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var H = [];
    if (u !== void 0)
      for (p of u)
        (p.f & kn) === 0 && H.push(p);
    for (; c !== null; )
      (c.f & kn) === 0 && c !== e.fallback && H.push(c), c = Qa(c.next);
    var q = H.length;
    if (q > 0) {
      var I = (a & Fi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < q; x += 1)
          H[x].nodes?.a?.measure();
        for (x = 0; x < q; x += 1)
          H[x].nodes?.a?.fix();
      }
      Rd(e, H, I);
    }
  }
  o && tr(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function Pd(e, t, r, a, s, o, l, i) {
  var c = (l & Su) !== 0 ? (l & Tu) === 0 ? /* @__PURE__ */ ad(r, !1, !1) : ha(r) : null, u = (l & Mu) !== 0 ? ha(s) : null;
  return {
    v: c,
    i: u,
    e: Un(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ns(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & pr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hs(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function jr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ps(e, t, ...r) {
  var a = new ro(e);
  ja(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Or);
}
function Cd(e, t, r) {
  var a = new ro(e);
  ja(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Or);
}
const Ld = () => performance.now(), Tr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ld(),
  tasks: /* @__PURE__ */ new Set()
};
function xc() {
  const e = Tr.now();
  Tr.tasks.forEach((t) => {
    t.c(e) || (Tr.tasks.delete(t), t.f());
  }), Tr.tasks.size !== 0 && Tr.tick(xc);
}
function Od(e) {
  let t;
  return Tr.tasks.size === 0 && Tr.tick(xc), {
    promise: new Promise((r) => {
      Tr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Tr.tasks.delete(t);
    }
  };
}
function Ms(e, t) {
  br(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Nd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Ll(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Nd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Id = (e) => e;
function Dd(e, t, r) {
  var a = (
    /** @type {Effect} */
    mt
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
        i = Ys(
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
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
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
function sr(e, t, r, a) {
  var s = (e & Cu) !== 0, o = (e & Lu) !== 0, l = s && o, i = (e & Ou) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function m() {
    return br(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = Ys(
        t,
        m(),
        g,
        1,
        () => {
          Ms(t, "introstart");
        },
        () => {
          Ms(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ys(
        t,
        m(),
        f,
        0,
        () => {
          Ms(t, "outrostart");
        },
        () => {
          Ms(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    mt
  );
  if ((p.nodes.t ??= []).push(w), s && jo) {
    var x = i;
    if (!x) {
      for (var E = (
        /** @type {Effect | null} */
        p.parent
      ); E && (E.f & Or) !== 0; )
        for (; (E = E.parent) && (E.f & Wn) === 0; )
          ;
      x = !E || (E.f & va) !== 0;
    }
    x && Fa(() => {
      nn(() => w.in());
    });
  }
}
function Ys(e, t, r, a, s, o) {
  var l = a === 1;
  if (su(t)) {
    var i, c = !1;
    return tr(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Ys(e, x, r, a, s, o);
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
      abort: St,
      deactivate: St,
      reset: St,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Id } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var m = Ll(d(0, 1));
    g.push(m, m);
  }
  var w = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var E = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), A = [];
    if (R > 0) {
      var N = !1;
      if (d)
        for (var L = Math.ceil(R / 16.666666666666668), H = 0; H <= L; H += 1) {
          var q = x + E * f(H / L), I = Ll(d(q, 1 - q));
          A.push(I), N ||= I.overflow === "hidden";
        }
      N && (e.style.overflow = "hidden"), w = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + E * f(C / R);
      }, v && Od(() => {
        if (p.playState !== "running") return !1;
        var C = w();
        return v(C, 1 - C), !0;
      });
    }
    p = e.animate(A, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = St);
    },
    deactivate: () => {
      o = St;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => w()
  };
}
function Zt(e, t, r) {
  Fa(() => {
    var a = nn(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function kc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = kc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Fd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = kc(e)) && (a && (a += " "), a += t);
  return a;
}
function ao(e) {
  return typeof e == "object" ? Fd(e) : e ?? "";
}
const Ol = [...` 	
\r\f \v\uFEFF`];
function jd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ol.includes(a[l - 1])) && (i === a.length || Ol.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Nl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Bd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Nl(a)), s && (r += Nl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ye(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Co]
  );
  if (l !== r || l === void 0) {
    var i = jd(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Co] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function fo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Ct(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Lo]
  );
  if (s !== t) {
    var o = Bd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Lo] = t;
  } else a && (Array.isArray(a) ? (fo(e, r?.[0], a[0]), fo(e, r?.[1], a[1], "important")) : fo(e, r, a));
  return a;
}
function rs(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!tl(t))
      return Fu();
    for (var a of e.options)
      a.selected = t.includes(Il(a));
    return;
  }
  for (a of e.options) {
    var s = Il(a);
    if (ld(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Es(e) {
  var t = new MutationObserver(() => {
    "__value" in e && rs(e, e.__value);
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
  }), vs(() => {
    t.disconnect();
  });
}
function Il(e) {
  return "__value" in e ? e.__value : e.value;
}
const qd = Symbol("is custom element"), Hd = Symbol("is html"), Yd = du ? "progress" : "PROGRESS";
function Br(e, t) {
  var r = ul(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Yd) || (e.value = t ?? "");
}
function Ud(e, t) {
  var r = ul(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ue(e, t, r, a) {
  var s = ul(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[uu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Kd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function ul(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Di] ??= {
      [qd]: e.nodeName.includes("-"),
      [Hd]: e.namespaceURI === Iu
    }
  );
}
var Dl = /* @__PURE__ */ new Map();
function Kd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Dl.get(t);
  if (r) return r;
  Dl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = nu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Oi(s);
  }
  return r;
}
function Sc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Wu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = ho(e) ? vo(o) : o, r(o), pt !== null && a.add(pt), await Kr(), o !== (o = t())) {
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
  nn(t) == null && e.value && (r(ho(e) ? vo(e.value) : e.value), pt !== null && a.add(pt)), no(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        pt
      );
      if (a.has(o))
        return;
    }
    ho(e) && s === vo(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ho(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function vo(e) {
  return e === "" ? null : +e;
}
class dl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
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
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          dl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Wd = /* @__PURE__ */ new dl({
  box: "border-box"
});
function Wr(e, t, r) {
  var a = Wd.observe(e, () => r(e[t]));
  Fa(() => (nn(() => r(e[t])), a));
}
function go(e, t) {
  return e === t || e?.[ia] === t;
}
function _n(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    mn.r
  ), o = (
    /** @type {Effect} */
    mt
  );
  return Fa(() => {
    var l, i;
    return no(() => {
      l = i, i = [], nn(() => {
        go(r(...i), e) || (t(e, ...i), l && go(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Po; )
        c = c.parent;
      const u = () => {
        i && go(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Gd(e, t, r = t) {
  var a = e === "x", s = () => br(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  no(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Fa(s), vs(() => {
    removeEventListener("scroll", s);
  });
}
function Mc(e, t) {
  Ku(window, ["resize"], () => br(() => t(window[e])));
}
function te(e, t, r, a) {
  var s = !0, o = (r & zu) !== 0, l = (r & Pu) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ is(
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
    var f = ia in e || cu in e;
    v = Ea(e, t)?.set ?? (f && t in e ? (A) => e[t] = A : void 0);
  }
  var g, m = !1;
  o ? [g, m] = Yu(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (bu(), v(g)));
  var w;
  if (w = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (r & Ru) === 0)
    return w;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, N) {
        return arguments.length > 0 ? ((!N || p || m) && v(N ? w() : A), A) : w();
      })
    );
  }
  var x = !1, E = ((r & Au) !== 0 ? is : fs)(() => (x = !1, w()));
  o && n(E);
  var R = (
    /** @type {Effect} */
    mt
  );
  return (
    /** @type {() => V} */
    (function(A, N) {
      if (arguments.length > 0) {
        const L = N ? n(E) : o ? Rt(A) : A;
        return y(E, L), x = !0, i !== void 0 && (i = L), A;
      }
      return Nr && x || (R.f & In) !== 0 ? E.v : n(E);
    })
  );
}
function bn(e) {
  mn === null && fu(), zt(() => {
    const t = nn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Xd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Xd);
function Vd(e) {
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
async function gr(e, t = {}) {
  const r = await fetch(e + Vd(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function $r(e, t) {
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
function Fl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ht = {
  // --- reads
  photos: (e) => gr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => gr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => gr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => gr("/api/triage/counts", { ...Fl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => gr("/api/triage/files"),
  screen: (e, t = {}) => gr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => gr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => gr("/api/triage/page", { ...Fl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => gr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => $r("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => $r("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => $r("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => $r("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => $r("/api/stack", e),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const e = document.documentElement;
    e.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw e.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (e) => $r("/api/reveal", { id: e }),
  revealOrigin: (e) => $r("/api/reveal", { origin: e }),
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
  rebuildStatus: () => gr("/api/triage/rebuild")
};
function Zd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Jd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const jl = ["B", "KB", "MB", "GB", "TB"];
function Dn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < jl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${jl[r]}`;
}
function vt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Qd, $d] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Pr(e, t = "long") {
  return (t === "long" ? Qd : $d).format(so(e));
}
const ef = new Intl.DateTimeFormat(void 0, { month: "long" }), fl = new Intl.DateTimeFormat(void 0, { month: "short" }), tf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Ec = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function so(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function nf(e) {
  return e ? { name: fl.format(so(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function rf(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = so(e);
  return {
    month: fl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Ec.format(r)
  };
}
function af(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = so(e), s = e.slice(0, 4), o = tf.format(a), l = Ec.format(a);
  return t && r >= 164 ? [[(r >= 202 ? ef : fl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const hl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Tc = "photos.days";
function sf() {
  const e = localStorage.getItem(Tc);
  return hl.some(({ value: t }) => t === e) ? e : "above";
}
function of(e) {
  return localStorage.setItem(Tc, e), e;
}
async function kr(e, t) {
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
const Bl = 2e3, Yn = {
  status: () => kr(""),
  drives: () => kr("/drives"),
  shots: () => kr("/shots"),
  pick: () => kr("/pick", {}),
  scan: (e) => kr("/scan", e === void 0 ? {} : { source: e }),
  add: () => kr("/add", {}),
  stop: () => kr("/stop", {}),
  drop: () => kr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Bl)
      await kr("/choose", { [e]: t.slice(r, r + Bl) });
  }
}, Ho = (e) => `/api/import/t/${e.s}.webp`, lf = (e) => `/api/import/p/${e.s}.webp`, cf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Us = (e) => cf[e.hint], Ac = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Yo = (e) => e ? Pr(e) : "No reliable date";
function uf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function oo(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Uo = (e, t, r = t + "s") => `${vt(e)} ${e === 1 ? t : r}`, Ko = (e, t) => [e && Uo(e, "photo"), t && Uo(t, "video")].filter(Boolean).join(" and "), Wo = "http://www.w3.org/2000/svg", na = {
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
}, Ar = {
  ...na,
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
}, df = [
  { dark: "tint", light: "tintLight", base: na },
  { dark: "sheet", light: "sheetLight", base: Ar },
  { dark: "control", light: "controlLight", base: Ar },
  { dark: "ink", light: "inkLight", base: Ar },
  { dark: "tally", light: "tallyLight", base: Ar },
  { dark: "tallyInk", light: "tallyInkLight", base: Ar }
], Go = /* @__PURE__ */ new Set();
let Kn = { ...Ar };
function ff() {
  return Kn;
}
function po(e) {
  Kn = gf(e), vl();
  for (const t of Go) t(Kn);
  return Kn;
}
function hf(e) {
  return Go.add(e), () => Go.delete(e);
}
function as(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function vf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: fn(as(e.r, t.r), 0, 255),
    g: fn(as(e.g, t.g), 0, 255),
    b: fn(as(e.b, t.b), 0, 255),
    a: fn(as(e.a, t.a), 0, 1)
  };
}
function gf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Ar))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = vf(t[a], s) : r[a] = as(t[a], s);
  return r;
}
function qn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Wt(a, 3)})`;
}
function Wt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function ql(e, t) {
  const r = 0.4 + fn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - fn(t, 0, 100) / 100) };
}
function Hl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? fn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return fn(o ** (0.1 + fn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const pf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mf(e, t, r) {
  const a = fn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const m = g / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const v = [], f = (g, m, w, p) => {
    let x = Math.atan2(g, -m);
    x < 0 && (x += Math.PI * 2);
    let E = Math.atan2(p, w);
    E < 0 && (E += Math.PI * 2);
    const R = Wt(Hl(E, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Wt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, m, w] of pf)
    for (let p = 0; p <= u; p++) {
      const [x, E] = d[w ? u - p : p];
      f(g * (i + x), m * (c + E), g * x ** (a - 1), -m * E ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Wt(Hl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function vl() {
  const e = Kn, t = document.documentElement.style, r = ql(e.refFresnelRange, e.refFresnelHardness), a = ql(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Wt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Wt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", qn(e.tint)), t.setProperty("--glass-tint-light", qn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", qn(e.sheet)), t.setProperty("--glass-tint-sheet-light", qn(e.sheetLight)), t.setProperty("--glass-ctl-dark", qn(e.control)), t.setProperty("--glass-ctl-light", qn(e.controlLight)), t.setProperty("--glass-text-dark", qn(e.ink)), t.setProperty("--glass-text-light", qn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", qn(e.tally)), t.setProperty("--glass-tint-tally-light", qn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", qn(e.tallyInk)), t.setProperty("--glass-text-tally-light", qn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Wt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Wt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Wt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Wt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Wt(e.shadowX)}px ${Wt(-e.shadowY)}px ${Wt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Wt(fn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Wt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Wt(Math.log2(fn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Wt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Wt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Wt(fn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Wt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Wt(a.blur)}px`);
}
function fn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function _f(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const bf = 0.75;
function wf(e, t, r) {
  const a = e / 2, s = t / 2, o = fn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => _f(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, m = Math.asin(fn(g * g, 0, 1)), w = Math.asin(fn(Math.sin(m) / c, 0, 1));
    v[f] = Math.tan(m - w) * i;
  }
  return (f, g) => {
    const m = Math.max(-u(f, g), bf);
    if (m >= i) return null;
    const w = v[Math.round(m / i * d)];
    if (w === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), E = u(f, g + p) - u(f, g - p), R = Math.hypot(x, E);
    if (R === 0) return null;
    const A = -w / R;
    return { dx: x * A, dy: E * A };
  };
}
function yf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (w + 0.5) / r);
      if (!x) continue;
      const E = w * s + p;
      v[E] = x.dx, f[E] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const m = g > 0 ? 127 / g : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    u[p] = 128 + fn(Math.round(v[w] * m), -127, 127), u[p + 1] = 128 + fn(Math.round(f[w] * m), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const mo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function _o(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Wt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const xf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let wa = null, kf = 0;
function Sf() {
  if (wa) return wa;
  const e = document.createElementNS(Wo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), wa = document.createElementNS(Wo, "defs"), e.appendChild(wa), document.body.appendChild(e), wa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, wa;
}
function Jt(e) {
  const t = `glass-refract-${++kf}`, r = document.createElementNS(Wo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Sf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Kn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Kn.blurEdge ? d : "");
  }
  function f() {
    const A = getComputedStyle(e), N = A.borderTopLeftRadius, L = Number.parseFloat(A.getPropertyValue("--glass-roundness"));
    return {
      ...Kn,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : Kn.shapeRadius,
      shapeRoundness: L ? 2 ** L : Kn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", mf(a, s, f()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const A = f(), N = yf(a, s, o, wf(a, s, A)), L = A.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + _o(N.scale * (1 + L), mo[0], "r") + _o(N.scale, mo[1], "g") + _o(N.scale * (1 - L), mo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", v()), e.classList.toggle("bends", H), u = c.map((q) => Kn[q]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const p = new ResizeObserver(([A]) => {
    const N = A.borderBoxSize?.[0], L = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), w());
  });
  p.observe(e);
  let x = null;
  function E() {
    x?.removeEventListener("change", E), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", E), w();
  }
  E();
  const R = hf(() => {
    g(), c.map((A) => Kn[A]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), x.removeEventListener("change", E), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Mf = /* @__PURE__ */ z('<h2 class="svelte-6fjrsh"> </h2>'), Ef = /* @__PURE__ */ z("<section><!> <!></section>");
function gl(e, t) {
  let r = te(t, "title", 3, ""), a = te(t, "middle", 3, !1);
  var s = Ef();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = Mf(), v = h(d);
      B(() => j(v, r())), k(u, d);
    };
    Q(l, (u) => {
      r() && u(i);
    });
  }
  var c = _(l, 2);
  ps(c, () => t.children), Zt(s, (u) => Jt?.(u)), B(() => o = Ye(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var Tf = /* @__PURE__ */ z('<span class="where svelte-7wjaef"> </span>'), Af = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), Rf = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), zf = /* @__PURE__ */ z(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Pf = /* @__PURE__ */ z(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Cf = /* @__PURE__ */ z('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Lf = /* @__PURE__ */ z('<li class="dim svelte-7wjaef"> </li>'), Of = /* @__PURE__ */ z('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Nf = /* @__PURE__ */ z('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), If = /* @__PURE__ */ z('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Df(e, t) {
  Et(t, !0);
  const r = (i) => {
    var c = Tf(), u = h(c);
    B(
      (d) => {
        ue(c, "title", t.batch.source), j(u, d);
      },
      [() => oo(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Ko(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Dn(n(a).bytes)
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
  ].filter((i) => i[1]));
  gl(e, {
    middle: !0,
    children: (i, c) => {
      var u = If(), d = Qe(u);
      let v;
      var f = _(h(d));
      {
        var g = (q) => {
          var I = Af();
          k(q, I);
        }, m = (q) => {
          var I = Rf();
          k(q, I);
        };
        Q(f, (q) => {
          n(a).complete ? q(g) : q(m, -1);
        });
      }
      var w = _(d, 2);
      {
        var p = (q) => {
          var I = zf(), C = _(Qe(I), 2), G = _(h(C));
          r(G), k(q, I);
        }, x = (q) => {
          var I = Pf(), C = _(Qe(I), 2), G = h(C);
          r(G), k(q, I);
        }, E = (q) => {
          var I = Of(), C = _(Qe(I), 2), G = h(C), D = _(G);
          r(D);
          var X = _(D), U = _(C, 2), Se = h(U);
          gt(Se, 17, () => n(a).problems, (V) => V.name + V.why, (V, Be) => {
            var ze = Cf(), he = h(ze), fe = h(he), $ = _(he, 2), ye = h($);
            B(() => {
              j(fe, n(Be).name), j(ye, n(Be).why);
            }), k(V, ze);
          });
          var re = _(Se, 2);
          {
            var we = (V) => {
              var Be = Lf(), ze = h(Be);
              B((he) => j(ze, `and ${he ?? ""} more`), [
                () => vt(n(a).problem_count - n(a).problems.length)
              ]), k(V, Be);
            };
            Q(re, (V) => {
              n(a).problem_count > n(a).problems.length && V(we);
            });
          }
          B(
            (V) => {
              j(G, `${V ?? ""} in `), j(X, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Uo(n(a).problem_count, "file")]
          ), k(q, I);
        };
        Q(w, (q) => {
          n(a).complete ? q(p) : n(a).checked ? q(E, -1) : q(x, 1);
        });
      }
      var R = _(w, 2);
      gt(R, 21, () => n(l), ([q, I]) => q, (q, I) => {
        var C = /* @__PURE__ */ F(() => la(n(I), 2));
        let G = () => n(C)[0], D = () => n(C)[1];
        var X = Nf(), U = h(X), Se = h(U), re = _(U), we = h(re);
        B(() => {
          j(Se, G()), j(we, D());
        }), k(q, X);
      });
      var A = _(R, 2), N = h(A), L = _(N, 2), H = h(L);
      B(() => {
        v = Ye(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), j(H, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", N, function(...q) {
        t.onread?.apply(this, q);
      }), J("click", L, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Pt(["click"]);
const Ff = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function pl(e) {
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
  const o = $a(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Ff[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = $a(d)[$a(d).indexOf(t) + u];
    else if (d) {
      const v = $a(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? $a(f) : [];
      i = g.find((m) => m.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function $a(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ks(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ws(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var jf = /* @__PURE__ */ z('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Bf = /* @__PURE__ */ z('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Rc(e, t) {
  Et(t, !0);
  let r = te(t, "items", 19, () => []), a = te(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ne(null), o = /* @__PURE__ */ ne(0), l = /* @__PURE__ */ ne(0);
  zt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), bn(() => {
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
  var c = Bf();
  Lt("pointerdown", sn, (d) => n(s) && !n(s).contains(d.target) && a()()), Lt("scroll", sn, () => a()()), Lt("blur", sn, () => a()()), Lt("keydown", sn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  gt(c, 21, r, (d) => d.label, (d, v) => {
    var f = jf(), g = h(f), m = h(g);
    B(() => j(m, n(v).label)), J("click", f, () => i(n(v))), k(d, f);
  }), _n(c, (d) => y(s, d), () => n(s)), Zt(c, (d) => Jt?.(d)), B(() => u = Ct(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", c, function(...d) {
    pl?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), sr(1, c, () => Ks, () => ({ duration: 140 })), sr(2, c, () => Ks, () => ({ duration: 90 })), k(e, c), Tt();
}
Pt(["keydown", "contextmenu", "click"]);
var qf = /* @__PURE__ */ z('<button class="menu svelte-boz1c"> </button>'), Hf = /* @__PURE__ */ z('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function bo(e, t) {
  Et(t, !0);
  let r = te(t, "no", 3, "Keep reviewing"), a = te(t, "lasting", 3, !1), s = /* @__PURE__ */ ne(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Hf(), l = h(o), i = h(l), c = h(i), u = _(i, 2);
  ps(u, () => t.children);
  var d = _(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = qf(), E = h(x);
      B(() => j(E, r())), J("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), k(p, x);
    };
    Q(v, (p) => {
      r() && p(f);
    });
  }
  var g = _(v, 2);
  let m;
  var w = h(g);
  Zt(o, (p) => Jt?.(p)), _n(o, (p) => y(s, p), () => n(s)), B(() => {
    ue(o, "aria-label", t.title), j(c, t.title), m = Ye(g, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), j(w, t.yes);
  }), Lt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), J("click", o, (p) => p.target === n(s) && t.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), Tt();
}
Pt(["click", "keydown"]);
const ea = 236, Yf = 300, Ma = 6, Os = 8, Xo = 12, Uf = 42, Yl = 58, zc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Pc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Ac(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Kf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Ul(r, s, a, t)), s = [];
  }, l = Pc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Yl, indices: u }), a += Yl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (ta([v], t) < ea * 0.8) {
        o();
        const m = [[]];
        for (const p of d.items)
          ta([{ unit: d, items: m.at(-1) }], t) <= ea && m.push([]), m.at(-1).push(p);
        const w = ta([{ unit: d, items: m[0] }], t);
        m.forEach((p, x) => {
          const E = x === m.length - 1;
          a = Ul(r, [{ unit: d, items: p, first: !x, last: E }], a, t, w);
        });
        continue;
      }
      const f = ta(s, t), g = ta([...s, v], t);
      s.length && g < ea && ea / g > f / ea && o(), s.push(v), ta(s, t) <= ea && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Aa = (e) => e.unit.items.length > 1;
function Cc(e, t) {
  return Aa(e) || Aa(t) ? Xo : Ma;
}
function ta(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ma * (s.items.length - 1) + (Aa(s) ? Os * 2 : 0), o && (r -= Cc(e[o - 1], s));
    for (const l of s.items) a += zc(l);
  }), a ? r / a : 1 / 0;
}
function Ul(e, t, r, a, s = 0) {
  const o = ta(t, a), l = s ? Math.min(o, s) : o <= Yf ? o : ea, i = Math.round(l), c = t.some(Aa), { first: u, last: d } = t[0], v = c && u ? Uf : 0, f = d ? Os : Ma;
  c && e.at(-1)?.panels?.length === 0 && (r += Xo - Ma);
  const g = [], m = [];
  let w = 0;
  t.forEach((x, E) => {
    E && (w += Cc(t[E - 1], x));
    const R = Math.round(w);
    if (Aa(x) && (w += Os), x.items.forEach((A, N) => {
      N && (w += Ma);
      const L = Math.round(w);
      w += zc(A) * l, g.push({ index: A.index, twin: A.twin, x: L, y: v, w: Math.round(w) - L, h: i });
    }), Aa(x)) {
      w += Os;
      const { g: A, size: N } = x.unit, L = s ? a : Math.round(w) - R;
      m.push({ g: A, size: N, x: R, w: L, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: m }), r + p + (c ? d ? Xo : 0 : Ma);
}
function Wf(e, t, r) {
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
function Gf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function wo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ns = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Lc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Xf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Kl(e, t, r, a = Lc(t)) {
  const s = t.filter((l) => Ns[e].has(l, a, r)), o = Pc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Vf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Oc(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let m = c ? 6 : 5, w = 0;
    const p = (D, X, U) => {
      const Se = [];
      for (let re = 0; re < X; re++)
        for (let we = re ? 0 : 1; we * X < D * (X - re); we++) {
          const V = t[m + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Se.push((V / 7.5 - 1) * U);
        }
      return Se;
    }, x = p(f, g, i), E = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), A = f / g, N = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), L = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), H = document.createElement("canvas");
    H.width = N, H.height = L;
    const q = H.getContext("2d", { willReadFrequently: !0 }), I = q.createImageData(N, L), C = [], G = [];
    for (let D = 0, X = 0; D < L; D++)
      for (let U = 0; U < N; U++, X += 4) {
        let Se = s, re = o, we = l;
        for (let he = 0; he < f; he++) C[he] = Math.cos(Math.PI / N * (U + 0.5) * he);
        for (let he = 0; he < g; he++) G[he] = Math.cos(Math.PI / L * (D + 0.5) * he);
        for (let he = 0, fe = 0; he < g; he++)
          for (let $ = he ? 0 : 1; $ * g < f * (g - he); $++, fe++)
            Se += x[fe] * C[$] * G[he] * 2;
        for (let he = 0, fe = 0; he < 3; he++)
          for (let $ = he ? 0 : 1; $ < 3 - he; $++, fe++) {
            const ye = C[$] * G[he] * 2;
            re += E[fe] * ye, we += R[fe] * ye;
          }
        const V = Se - 2 / 3 * re, Be = (3 * Se - V + we) / 2, ze = Be - we;
        I.data[X] = Math.max(0, Math.min(255, Math.round(255 * Be))), I.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * ze))), I.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * V))), I.data[X + 3] = 255;
      }
    return q.putImageData(I, 0, 0), H.toDataURL();
  } catch {
    return null;
  }
}
var Zf = /* @__PURE__ */ z("<span> </span>"), Jf = /* @__PURE__ */ z('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Qf = /* @__PURE__ */ z('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function $f(e, t) {
  Et(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    Us(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Qf();
  let s, o;
  var l = h(a), i = h(l), c = _(l, 2);
  gt(c, 20, () => n(r), (g) => g, (g, m) => {
    var w = Zf();
    let p;
    var x = h(w);
    B(
      (E) => {
        p = Ye(w, 1, "svelte-1q5l86f", null, p, E), j(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Us(t.shot) })
      ]
    ), k(g, w);
  });
  var u = _(c, 2), d = h(u);
  {
    var v = (g) => {
      var m = dn("Discard");
      k(g, m);
    }, f = (g) => {
      var m = Jf(), w = Qe(m), p = h(w);
      B(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, m);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  B(
    (g, m) => {
      s = Ye(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = Ct(a, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", m), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Oc(t.shot.th)})` : null
      }),
      () => Ho(t.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), Tt();
}
Pt(["contextmenu", "click"]);
const Nc = "photos.theme", Ic = "dark";
function ml() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ic;
}
function eh() {
  const e = localStorage.getItem(Nc), t = e === "dark" || e === "light" ? e : Ic;
  return document.documentElement.dataset.theme = t, t;
}
function _l(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Nc, e), e;
}
var th = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), nh = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), rh = /* @__PURE__ */ z('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Vo(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ ne(Rt(ml()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = rh(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = th();
      k(u, d);
    }, c = (u) => {
      var d = nh();
      k(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  B(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), J("click", s, () => y(r, _l(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), Tt();
}
Pt(["click"]);
var ah = /* @__PURE__ */ z('<h1 class="svelte-1i8pk67">Add photos</h1>'), sh = /* @__PURE__ */ z('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Dc(e, t) {
  Et(t, !0);
  let r = te(t, "children", 3, void 0), a = te(t, "wide", 3, !1), s = te(t, "height", 15, 0);
  var o = sh();
  let l;
  var i = h(o), c = h(i), u = h(c), d = _(c, 2), v = h(d);
  {
    var f = (p) => {
      var x = Gn(), E = Qe(x);
      ps(E, r), k(p, x);
    }, g = (p) => {
      var x = ah();
      k(p, x);
    };
    Q(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var m = _(d, 2), w = h(m);
  Vo(w, {}), Zt(i, (p) => Jt?.(p)), Fa(() => Wr(i, "clientHeight", s)), B(() => l = Ye(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), k(e, o), Tt();
}
Pt(["click"]);
var oh = /* @__PURE__ */ z('<span class="hint svelte-nogjv9"> </span>'), lh = /* @__PURE__ */ z('<img alt="" decoding="sync" draggable="false"/>'), ih = /* @__PURE__ */ z('<figcaption class="svelte-nogjv9">New</figcaption>'), ch = /* @__PURE__ */ z('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), uh = /* @__PURE__ */ z('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), dh = /* @__PURE__ */ z('<span class="best svelte-nogjv9">Best</span> ', 1), fh = /* @__PURE__ */ z('<span class="which svelte-nogjv9"><!> alike</span>'), hh = /* @__PURE__ */ z('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), vh = /* @__PURE__ */ z('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function gh(e, t) {
  Et(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((ae) => ae.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const ae = t.members.findIndex((We) => We.g === n(a).g), Oe = t.members.filter((We) => We.g === n(a).g).length, Xe = Oe > r ? t.index : ae + Math.floor((Oe - 1) / 2), ot = Math.max(0, Math.min(Xe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(ot, ot + r).map((We, Ue) => ({ item: We, at: ot + Ue }));
  }), l = /* @__PURE__ */ F(() => t.members.map((ae, Oe) => ({ item: ae, at: Oe })).filter(({ item: ae, at: Oe }) => Math.abs(Oe - t.index) < 2 || ae.g === n(a).g && Math.abs(Oe - t.index) < 12));
  let i = /* @__PURE__ */ ne(0), c = /* @__PURE__ */ ne(0);
  function u(ae) {
    if (!ae.w || !ae.h) return { w: n(i), h: n(c) };
    const Oe = Math.min(n(i) / ae.w, n(c) / ae.h);
    return { w: Math.round(ae.w * Oe), h: Math.round(ae.h * Oe) };
  }
  let d = /* @__PURE__ */ ne(null);
  zt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ ne(null);
  zt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = vh(), g = h(f), m = h(g), w = h(m), p = _(m, 2), x = h(p), E = _(p, 2);
  {
    var R = (ae) => {
      var Oe = oh(), Xe = h(Oe);
      B((ot) => j(Xe, ot), [() => Us(n(a))]), k(ae, Oe);
    }, A = /* @__PURE__ */ F(() => Us(n(a)));
    Q(E, (ae) => {
      n(A) && ae(R);
    });
  }
  var N = _(E, 4), L = h(N), H = _(N, 2);
  Zt(H, (ae) => Jt?.(ae));
  var q = _(g, 2), I = h(q);
  Zt(I, (ae) => Jt?.(ae));
  var C = _(I, 2);
  let G;
  var D = h(C);
  gt(D, 21, () => n(l), ({ item: ae, at: Oe }) => ae.s, (ae, Oe) => {
    let Xe = () => n(Oe).item, ot = () => n(Oe).at;
    const We = /* @__PURE__ */ F(() => u(Xe()));
    var Ue = lh();
    let rt, at;
    B(
      (st, ut) => {
        ue(Ue, "src", st), rt = Ye(Ue, 1, "svelte-nogjv9", null, rt, { now: ot() === t.index }), at = Ct(Ue, "", at, ut);
      },
      [
        () => lf(Xe()),
        () => ({
          width: `${n(We).w ?? ""}px`,
          height: `${n(We).h ?? ""}px`,
          "background-image": `url(${Ho(Xe()) ?? ""})`
        })
      ]
    ), k(ae, Ue);
  });
  var X = _(D, 2);
  {
    var U = (ae) => {
      var Oe = ih();
      k(ae, Oe);
    };
    Q(X, (ae) => {
      n(s) && ae(U);
    });
  }
  var Se = _(C, 2);
  {
    var re = (ae) => {
      const Oe = /* @__PURE__ */ F(() => u(n(s)));
      var Xe = ch(), ot = h(Xe), We = h(ot);
      let Ue;
      var rt = _(ot, 2), at = h(rt);
      B(
        (st) => {
          ue(We, "src", `/d/${n(s).s ?? ""}.webp`), Ue = Ct(We, "", Ue, {
            width: `${n(Oe).w ?? ""}px`,
            height: `${n(Oe).h ?? ""}px`
          }), j(at, `Already in your library${st ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Yo(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(ae, Xe);
    };
    Q(Se, (ae) => {
      n(s) && ae(re);
    });
  }
  var we = _(Se, 2);
  Zt(we, (ae) => Jt?.(ae));
  var V = _(q, 2), Be = h(V);
  gt(Be, 21, () => n(o), ({ item: ae, at: Oe }) => ae.s, (ae, Oe) => {
    let Xe = () => n(Oe).item, ot = () => n(Oe).at;
    var We = uh();
    let Ue;
    var rt = h(We);
    B(
      (at) => {
        Ue = Ye(We, 1, "small svelte-nogjv9", null, Ue, {
          now: ot() === t.index,
          out: !t.kept[Xe().s],
          linked: ot() > 0 && t.members[ot() - 1].g === Xe().g
        }), ue(We, "aria-label", Xe().files[0]), ue(rt, "src", at);
      },
      [() => Ho(Xe())]
    ), J("click", We, () => t.ongo(ot() - t.index)), k(ae, We);
  }), _n(Be, (ae) => y(v, ae), () => n(v));
  var ze = _(Be, 2), he = h(ze);
  {
    var fe = (ae) => {
      var Oe = fh(), Xe = h(Oe);
      {
        var ot = (Ue) => {
          var rt = dh(), at = _(Qe(rt));
          B(() => j(at, ` of ${t.group.length ?? ""}`)), k(Ue, rt);
        }, We = (Ue) => {
          var rt = dn();
          B((at) => j(rt, `${at ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ue, rt);
        };
        Q(Xe, (Ue) => {
          t.best ? Ue(ot) : Ue(We, -1);
        });
      }
      k(ae, Oe);
    };
    Q(he, (ae) => {
      t.group.length > 1 && ae(fe);
    });
  }
  var $ = _(he, 2);
  let ye;
  var _e = h($), Te = _($, 2), Re = h(Te), xe = _(Re), $e = h(xe), Ae = _(Te, 2);
  {
    var Ne = (ae) => {
      var Oe = hh();
      J("click", Oe, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), k(ae, Oe);
    };
    Q(Ae, (ae) => {
      t.group.length > 1 && ae(Ne);
    });
  }
  Zt(ze, (ae) => Jt?.(ae)), _n(f, (ae) => y(d, ae), () => n(d)), B(
    (ae, Oe, Xe, ot) => {
      ue(f, "aria-label", n(a).files[0]), j(w, ae), j(x, `${Oe ?? ""}${Xe ?? ""} · ${ot ?? ""}`), j(L, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, G = Ye(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), we.disabled = t.index === t.members.length - 1, ye = Ye($, 1, "state svelte-nogjv9", null, ye, { gone: !t.kept[n(a).s] }), j(_e, t.kept[n(a).s] ? "Keeping" : "Discarded"), j(Re, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), j($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Yo(Ac(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Dn(n(a).bytes)
    ]
  ), Lt("cancel", f, (ae) => {
    ae.preventDefault(), t.onclose();
  }), Lt("wheel", f, (ae) => ae.preventDefault()), J("click", H, function(...ae) {
    t.onclose?.apply(this, ae);
  }), J("click", I, () => t.ongo(-1)), Wr(D, "clientWidth", (ae) => y(i, ae)), Wr(D, "clientHeight", (ae) => y(c, ae)), J("click", we, () => t.ongo(1)), J("click", Te, function(...ae) {
    t.onflip?.apply(this, ae);
  }), k(e, f), Tt();
}
Pt(["click"]);
var ph = /* @__PURE__ */ z('<button> <span class="size svelte-1bn1j5r"> </span></button>'), mh = /* @__PURE__ */ z('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), _h = /* @__PURE__ */ z('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), bh = /* @__PURE__ */ z("<div><!></div>"), wh = /* @__PURE__ */ z('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), yh = /* @__PURE__ */ z('<div class="row svelte-1bn1j5r"><!> <!></div>'), xh = /* @__PURE__ */ z('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), kh = /* @__PURE__ */ z('<p class="empty svelte-1bn1j5r"> </p>'), Sh = /* @__PURE__ */ z('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Mh = /* @__PURE__ */ z('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Wl = /* @__PURE__ */ z("<li> </li>"), Eh = /* @__PURE__ */ z('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Th = /* @__PURE__ */ z("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Ah = /* @__PURE__ */ z('<kbd class="svelte-1bn1j5r"> </kbd>'), Rh = /* @__PURE__ */ z('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), zh = /* @__PURE__ */ z('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Ph = /* @__PURE__ */ z('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ch(e, t) {
  Et(t, !0);
  let r = te(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ne([]), o = /* @__PURE__ */ ne(Rt({})), l = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne("all"), u = /* @__PURE__ */ ne([]), d = /* @__PURE__ */ ne(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ ne(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ ne(!1), m = /* @__PURE__ */ ne(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ ne([]), p = /* @__PURE__ */ ne(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ ne(0), E = /* @__PURE__ */ ne(0), R = /* @__PURE__ */ ne(800), A = /* @__PURE__ */ ne(56);
  const N = /* @__PURE__ */ F(() => Lc(n(s))), L = /* @__PURE__ */ F(() => new Set([...n(N).values()].filter((Y) => Y.length > 1).map((Y) => wo(Y).s))), H = /* @__PURE__ */ F(() => Kf(n(u), n(x))), q = /* @__PURE__ */ F(() => n(H).rows.filter((Y) => Y.top + Y.height > n(E) - a && Y.top < n(E) + n(R) + a)), I = /* @__PURE__ */ F(() => {
    const Y = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const Z of n(s))
      n(o)[Z.s] ? (Y.keeping += 1, Y.bytes += Z.bytes, Z.k === "video" && (Y.videos += 1)) : Z.old || (Y.discarding += 1);
    return Y;
  }), C = /* @__PURE__ */ F(() => Ko(n(I).keeping - n(I).videos, n(I).videos)), G = /* @__PURE__ */ F(() => Object.keys(Ns).map((Y) => [
    Y,
    n(s).reduce((Z, Me) => Z + (Ns[Y].has(Me, n(N), n(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      y(s, Xf((await Yn.shots()).shots)), y(o, Object.fromEntries(n(s).map((Y) => [Y.s, Y.keep])), !0), n(l) ? y(u, Kl(n(c), n(s), n(o))) : await re(U.view ?? n(c)), y(l, !0);
    } catch (Y) {
      y(i, Y.message, !0);
    }
  }
  const X = "photos.import.places";
  let U = {};
  const Se = () => {
    n(l) && (U = {
      ...U,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(U)));
  };
  bn(() => {
    const Y = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    Y.of === t.batch.created_at && (U = Y), D();
  });
  async function re(Y) {
    Se();
    const Z = Y === n(c) && n(l) ? 0 : U[Y] ?? 0;
    y(c, Y, !0), y(u, Kl(Y, n(s), n(o), n(N))), y(d, 0), y(v, f = !1, !0), await Kr(), scrollTo(0, Z);
  }
  let we = Promise.resolve();
  function V(Y) {
    for (const [Z, Me] of Y) n(o)[Z] = Me;
    we = we.then(async () => {
      try {
        for (const Z of [!0, !1]) {
          const Me = Y.filter((Fe) => Fe[1] === Z).map((Fe) => Fe[0]);
          Me.length && await Yn.choose(Z ? "keep" : "discard", Me);
        }
        y(i, "");
      } catch (Z) {
        await D(), y(i, `That was not saved. ${Z.message}`);
      }
    });
  }
  function Be(Y) {
    const Z = Y.filter(([Me, Fe]) => n(o)[Me.s] !== Fe).map(([Me, Fe]) => [Me.s, Fe]);
    return Z.length ? (y(w, [
      ...n(w),
      Z.map(([Me, Fe]) => [Me, !Fe])
    ]), V(Z), !0) : !1;
  }
  function ze() {
    const Y = n(w).at(-1);
    if (!Y) return;
    y(w, n(w).slice(0, -1)), V(Y);
    const Z = n(u).findIndex((Me) => Me.s === Y[0][0]);
    Z >= 0 && _e(Z);
  }
  const he = (Y, Z) => Be(n(N).get(Y).map((Me) => [Me, Z]));
  function fe(Y) {
    const Z = wo(n(N).get(Y));
    Be(n(N).get(Y).map((Me) => [Me, Me === Z])), n(g) && n(u).includes(Z) && _e(n(u).indexOf(Z));
  }
  function $(Y) {
    y(d, Y, !0), f = y(g, !0);
  }
  function ye(Y) {
    const Z = [
      { label: "Open", run: () => $(n(u).indexOf(Y)) },
      {
        label: n(o)[Y.s] ? "Discard" : "Keep",
        run: () => Be([[Y, !n(o)[Y.s]]])
      }
    ];
    return n(N).get(Y.g).length < 2 ? Z : [
      ...Z,
      {
        label: "Keep only the best alike",
        run: () => fe(Y.g)
      },
      { label: "Keep all alike", run: () => he(Y.g, !0) },
      { label: "Discard all alike", run: () => he(Y.g, !1) }
    ];
  }
  async function _e(Y) {
    y(d, Math.min(Math.max(Y, 0), n(u).length - 1), !0), y(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Kr();
    const Z = Te(n(d));
    if (!Z) return;
    const Me = n(A) + 30;
    Z.top < scrollY ? scrollTo({ top: Z.top - 12 }) : Z.top + Z.height + Me > scrollY + innerHeight - 90 && scrollTo({ top: Z.top + Z.height + Me - innerHeight + 90 });
  }
  const Te = (Y) => n(H).rows.find((Z) => Z.tiles?.some((Me) => Me.index === Y));
  function Re() {
    const Y = Te(n(d)), Z = Y && Y.top + n(A) + 30 - scrollY;
    return f && Y && Z + Y.height > n(A) && Z < innerHeight;
  }
  function xe(Y) {
    if (!Y.movementX && !Y.movementY) return;
    const Z = Y.target.closest("[data-shot]");
    Z && (y(d, Number(Z.dataset.at), !0), f = !0, y(v, !1));
  }
  function $e(Y) {
    if (n(m) || n(p) || !n(u).length || Y.altKey || Y.metaKey) return;
    const Z = Y.key.length === 1 ? Y.key.toLowerCase() : Y.key, Me = n(u)[n(d)];
    if (Y.ctrlKey) {
      if (Z !== "z") return;
      ze();
    } else if (Z === "Escape") y(g, !1);
    else if (Z === "?") y(m, "keys");
    else if (Z === "u") ze();
    else {
      if ((Z === "Enter" || Z === " ") && Y.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ae.has(Z)) {
        if (!n(g) && !Re()) _e(ae());
        else if (n(g) && (Z === "ArrowUp" || Z === "ArrowDown"))
          _e(Gf(n(u), n(d), Z === "ArrowDown" ? 1 : -1));
        else if (Z.startsWith("Arrow")) _e(Wf(n(H).rows, n(d), Z));
        else if (Z === "Enter" || Z === " ")
          y(g, !n(g)), y(v, !0);
        else if (Z === "a") he(Me.g, !0);
        else if (Z === "b") fe(Me.g);
        else if (Z === "k") Be([[Me, !0]]);
        else if ((Z === "x" || Z === "Delete") && Y.shiftKey) he(Me.g, !1);
        else if (Z === "x" || Z === "Delete") {
          const Fe = n(o)[Me.s];
          Be([[Me, !Fe]]), Fe && n(g) && _e(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !Y.ctrlKey && Z.length === 1 && y(v, f, !0), Y.preventDefault();
  }
  const Ae = /* @__PURE__ */ new Set([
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
  function Ne(Y) {
    const Z = Y.filter((Me) => n(u)[Me].k === "video").length;
    return Ko(Y.length - Z, Z);
  }
  function ae() {
    return n(H).rows.find((Z) => Z.tiles?.some((Me) => Me.index !== void 0) && Z.top >= scrollY)?.tiles.find((Z) => Z.index !== void 0).index ?? 0;
  }
  function Oe(Y) {
    const Z = n(N).get(Y.g), Me = Z.filter((oe) => n(o)[oe.s]), Fe = Y.size < Z.length ? `${Y.size} of ${Z.length} alike` : `${Z.length} alike`;
    return {
      several: Z.length > 1,
      says: Z.length > 1 ? Fe : "Like one you have",
      twin: Z.length > 1 && Z.some((oe) => oe.twin) ? "and like one you have" : "",
      keeping: Me.length < Z.length ? `keeping ${Me.length ? vt(Me.length) : "none"}` : "",
      best: Me.length === 1 && Me[0] === wo(Z),
      all: Me.length === Z.length,
      none: !Me.length
    };
  }
  var Xe = Ph();
  Lt("keydown", sn, $e), Lt("pagehide", sn, Se);
  var ot = Qe(Xe);
  Dc(ot, {
    wide: !0,
    get height() {
      return n(A);
    },
    set height(Y) {
      y(A, Y, !0);
    },
    children: (Y, Z) => {
      var Me = Gn(), Fe = Qe(Me);
      gt(Fe, 17, () => n(G), ([oe, pe]) => oe, (oe, pe) => {
        var Ee = /* @__PURE__ */ F(() => la(n(pe), 2));
        let T = () => n(Ee)[0], ee = () => n(Ee)[1];
        var K = Gn(), se = Qe(K);
        {
          var me = (ve) => {
            var de = ph();
            let ke;
            var Pe = h(de), qe = _(Pe), He = h(qe);
            B(
              (Ke) => {
                ke = Ye(de, 1, "menu", null, ke, { on: n(c) === T() }), ue(de, "aria-pressed", n(c) === T()), j(Pe, `${Ns[T()].label ?? ""} `), j(He, Ke);
              },
              [() => vt(ee())]
            ), J("click", de, () => re(T())), k(ve, de);
          };
          Q(se, (ve) => {
            (ee() || T() === "all" || T() === n(c)) && ve(me);
          });
        }
        k(oe, K);
      }), k(Y, Me);
    },
    $$slots: { default: !0 }
  });
  var We = _(ot, 2);
  let Ue;
  var rt = h(We);
  let at;
  gt(rt, 21, () => n(q), (Y) => Y.top, (Y, Z) => {
    var Me = Gn(), Fe = Qe(Me);
    {
      var oe = (Ee) => {
        var T = yh();
        let ee;
        var K = h(T);
        gt(K, 17, () => n(Z).panels, (me) => me.x, (me, ve) => {
          var de = bh();
          let ke, Pe;
          var qe = h(de);
          {
            var He = (Ke) => {
              const Ie = /* @__PURE__ */ F(() => Oe(n(ve)));
              var lt = _h(), wt = Qe(lt), kt = h(wt), Ot = h(kt), Yt = _(kt, 2);
              {
                var on = (Ft) => {
                  var $t = dn();
                  B((ie) => j($t, ie), [
                    () => [n(Ie).twin, n(Ie).keeping].filter(Boolean).join(", ")
                  ]), k(Ft, $t);
                };
                Q(Yt, (Ft) => {
                  n(ve).w > 480 && Ft(on);
                });
              }
              var Qt = _(wt, 2);
              {
                var jt = (Ft) => {
                  var $t = mh(), ie = Qe($t), De = _(ie, 2), Ge = _(De, 2);
                  B(() => {
                    ie.disabled = n(Ie).best, De.disabled = n(Ie).all, Ge.disabled = n(Ie).none;
                  }), J("click", ie, () => fe(n(ve).g)), J("click", De, () => he(n(ve).g, !0)), J("click", Ge, () => he(n(ve).g, !1)), k(Ft, $t);
                };
                Q(Qt, (Ft) => {
                  n(Ie).several && Ft(jt);
                });
              }
              B(() => j(Ot, n(Ie).says)), k(Ke, lt);
            };
            Q(qe, (Ke) => {
              n(ve).label && Ke(He);
            });
          }
          B(() => {
            ke = Ye(de, 1, "panel svelte-1bn1j5r", null, ke, { first: n(ve).label, last: n(ve).last }), Pe = Ct(de, "", Pe, {
              left: `${n(ve).x ?? ""}px`,
              width: `${n(ve).w ?? ""}px`,
              height: `${n(ve).h ?? ""}px`
            });
          }), k(me, de);
        });
        var se = _(K, 2);
        gt(se, 17, () => n(Z).tiles, (me) => me.twin ? `twin ${me.x}` : n(u)[me.index].s, (me, ve) => {
          var de = Gn(), ke = Qe(de);
          {
            var Pe = (He) => {
              var Ke = wh();
              let Ie;
              var lt = h(Ke);
              B(() => {
                Ie = Ct(Ke, "", Ie, {
                  left: `${n(ve).x ?? ""}px`,
                  top: `${n(ve).y ?? ""}px`,
                  width: `${n(ve).w ?? ""}px`,
                  height: `${n(ve).h ?? ""}px`
                }), ue(lt, "src", `/t/${n(ve).twin.s ?? ""}.webp`);
              }), k(He, Ke);
            }, qe = (He) => {
              const Ke = /* @__PURE__ */ F(() => n(u)[n(ve).index]);
              {
                let Ie = /* @__PURE__ */ F(() => n(L).has(n(Ke).s)), lt = /* @__PURE__ */ F(() => n(v) && n(d) === n(ve).index);
                $f(He, {
                  get shot() {
                    return n(Ke);
                  },
                  get box() {
                    return n(ve);
                  },
                  get kept() {
                    return n(o)[n(Ke).s];
                  },
                  get best() {
                    return n(Ie);
                  },
                  get focused() {
                    return n(lt);
                  },
                  onopen: () => $(n(ve).index),
                  onflip: () => Be([[n(Ke), !n(o)[n(Ke).s]]]),
                  onmenu: (wt) => {
                    wt.preventDefault(), y(d, n(ve).index, !0), y(p, { x: wt.clientX, y: wt.clientY, shot: n(Ke) });
                  }
                });
              }
            };
            Q(ke, (He) => {
              n(ve).twin ? He(Pe) : He(qe, -1);
            });
          }
          k(me, de);
        }), B(() => ee = Ct(T, "", ee, {
          top: `${n(Z).top ?? ""}px`,
          height: `${n(Z).height ?? ""}px`
        })), k(Ee, T);
      }, pe = (Ee) => {
        var T = xh();
        let ee;
        var K = h(T), se = _(K), me = h(se);
        B(
          (ve, de) => {
            ee = Ct(T, "", ee, { top: `${n(Z).top ?? ""}px` }), j(K, `${ve ?? ""} `), j(me, de);
          },
          [
            () => Yo(n(Z).day),
            () => Ne(n(Z).indices)
          ]
        ), k(Ee, T);
      };
      Q(Fe, (Ee) => {
        n(Z).tiles ? Ee(oe) : Ee(pe, -1);
      });
    }
    k(Y, Me);
  });
  var st = _(rt, 2);
  {
    var ut = (Y) => {
      var Z = kh(), Me = h(Z);
      B(() => j(Me, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Y, Z);
    };
    Q(st, (Y) => {
      n(l) && !n(u).length && Y(ut);
    });
  }
  var bt = _(We, 2);
  {
    var Ce = (Y) => {
      var Z = Mh(), Me = h(Z);
      {
        var Fe = (He) => {
          var Ke = Sh(), Ie = h(Ke);
          B(() => j(Ie, n(i) || r())), k(He, Ke);
        };
        Q(Me, (He) => {
          (n(i) || r()) && He(Fe);
        });
      }
      var oe = _(Me, 2), pe = h(oe);
      let Ee;
      var T = _(h(pe)), ee = h(T), K = _(T, 4);
      let se;
      var me = h(K), ve = _(pe, 2), de = _(ve, 2), ke = _(de, 2), Pe = _(ke, 2), qe = h(Pe);
      Zt(oe, (He) => Jt?.(He)), B(
        (He, Ke, Ie) => {
          Ee = Ct(pe, "", Ee, He), j(ee, Ke), se = Ye(K, 1, "svelte-1bn1j5r", null, se, { some: n(I).discarding }), j(me, Ie), ke.disabled = !n(w).length, Pe.disabled = !n(l), j(qe, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(n(s).length).length ?? ""}ch` }),
          () => vt(n(I).keeping),
          () => vt(n(I).discarding)
        ]
      ), J("click", ve, () => y(m, "cancel")), J("click", de, () => y(m, "keys")), J("click", ke, ze), J("click", Pe, () => y(m, "add")), k(Y, Z);
    };
    Q(bt, (Y) => {
      (n(l) || n(i)) && Y(Ce);
    });
  }
  var je = _(bt, 2);
  {
    var Ze = (Y) => {
      {
        let Z = /* @__PURE__ */ F(() => ye(n(p).shot));
        Rc(Y, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(Z);
          },
          onclose: () => y(p, null)
        });
      }
    };
    Q(je, (Y) => {
      n(p) && Y(Ze);
    });
  }
  var ct = _(je, 2);
  {
    var et = (Y) => {
      const Z = /* @__PURE__ */ F(() => n(N).get(n(u)[n(d)].g));
      {
        let Me = /* @__PURE__ */ F(() => n(L).has(n(u)[n(d)].s));
        gh(Y, {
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
            return n(Me);
          },
          get group() {
            return n(Z);
          },
          ongo: (Fe) => _e(n(d) + Fe),
          onflip: () => Be([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => fe(n(u)[n(d)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    Q(ct, (Y) => {
      n(g) && n(u)[n(d)] && Y(et);
    });
  }
  var Je = _(ct, 2);
  {
    var nt = (Y) => {
      {
        let Z = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), Me = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}` : "Finish");
        bo(Y, {
          get title() {
            return n(Z);
          },
          get yes() {
            return n(Me);
          },
          onno: () => y(m, ""),
          onyes: async () => {
            y(m, ""), await we, t.onadd();
          },
          children: (Fe, oe) => {
            var pe = Eh(), Ee = h(pe);
            {
              var T = (de) => {
                var ke = Wl(), Pe = h(ke);
                B((qe) => j(Pe, `${qe ?? ""} will be copied into the library.`), [() => Dn(n(I).bytes)]), k(de, ke);
              };
              Q(Ee, (de) => {
                n(C) && de(T);
              });
            }
            var ee = _(Ee, 2);
            {
              var K = (de) => {
                var ke = Wl(), Pe = h(ke);
                B((qe) => j(Pe, `The ${qe ?? ""} discarded will be remembered as turned down.`), [() => vt(n(I).discarding)]), k(de, ke);
              };
              Q(ee, (de) => {
                n(I).discarding && de(K);
              });
            }
            var se = _(ee, 2), me = _(h(se)), ve = h(me);
            B(
              (de) => {
                ue(me, "title", t.batch.source), j(ve, de);
              },
              [() => oo(t.batch.source)]
            ), k(Fe, pe);
          },
          $$slots: { default: !0 }
        });
      }
    }, ft = (Y) => {
      bo(Y, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (Z, Me) => {
          var Fe = Th();
          k(Z, Fe);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (Y) => {
      bo(Y, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(m, ""),
        onyes: () => y(m, ""),
        children: (Z, Me) => {
          var Fe = zh(), oe = Qe(Fe);
          gt(
            oe,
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
            ([pe, Ee]) => pe,
            (pe, Ee) => {
              var T = /* @__PURE__ */ F(() => la(Ee, 2));
              let ee = () => n(T)[0], K = () => n(T)[1];
              var se = Rh(), me = Qe(se);
              gt(me, 20, () => ee().split(" "), (ke) => ke, (ke, Pe) => {
                var qe = Ah(), He = h(qe);
                B(() => j(He, Pe)), k(ke, qe);
              });
              var ve = _(me, 2), de = h(ve);
              B(() => j(de, K())), k(pe, se);
            }
          ), k(Z, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    Q(Je, (Y) => {
      n(m) === "add" ? Y(nt) : n(m) === "cancel" ? Y(ft, 1) : n(m) === "keys" && Y(Dt, 2);
    });
  }
  B(() => {
    Ue = Ct(We, "", Ue, { "padding-top": `${n(A) + 30}px` }), at = Ct(rt, "", at, { height: `${n(H).height ?? ""}px` });
  }), Gd("y", () => n(E), (Y) => y(E, Y, !0)), Mc("innerHeight", (Y) => y(R, Y, !0)), J("pointermove", rt, xe), Wr(rt, "clientWidth", (Y) => y(x, Y)), k(e, Xe), Tt();
}
Pt(["click", "pointermove"]);
var Lh = /* @__PURE__ */ z('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Oh = /* @__PURE__ */ z('<div class="drive none svelte-n43wxv"> </div>'), Nh = /* @__PURE__ */ z('<p class="error svelte-n43wxv" role="alert"> </p>'), Ih = /* @__PURE__ */ z(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Dh(e, t) {
  Et(t, !0);
  let r = te(t, "error", 3, ""), a = /* @__PURE__ */ ne(""), s = /* @__PURE__ */ ne(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(""), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne(void 0);
  async function u() {
    y(s, (await Yn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const f = (await Yn.pick()).path;
      f && (y(a, f, !0), await Kr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      y(i, f.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function v(f) {
    y(l, f, !0), y(i, ""), await t.onscan(f), y(l, "");
  }
  gl(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var m = Ih(), w = _(Qe(m), 2);
      gt(
        w,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var D = Lh(), X = _(h(D), 2), U = h(X), Se = h(U), re = _(U, 2), we = h(re), V = _(X, 2), Be = h(V);
          B(
            (ze, he) => {
              D.disabled = !!n(l), ue(D, "title", n(G).path), j(Se, n(G).label || "Card"), j(we, `${ze ?? ""} · ${he ?? ""} on it`), j(Be, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => oo(n(G).path, 40),
              () => Dn(n(G).used)
            ]
          ), J("click", D, () => v(n(G).path)), k(C, D);
        },
        (C) => {
          var G = Oh(), D = h(G);
          B(() => j(D, n(s) ? "Put a card in and it will show up here." : "")), k(C, G);
        }
      );
      var p = _(w, 2), x = _(h(p), 2), E = h(x);
      Gi(E);
      var R = _(E, 2), A = h(R), N = _(R, 2);
      let L;
      var H = h(N);
      _n(N, (C) => y(c, C), () => n(c));
      var q = _(p, 2);
      {
        var I = (C) => {
          var G = Nh(), D = h(G);
          B(() => j(D, n(i) || r())), k(C, G);
        };
        Q(q, (C) => {
          (n(i) || r()) && C(I);
        });
      }
      B(
        (C, G) => {
          ue(E, "title", n(a)), R.disabled = n(o), j(A, n(o) ? "Choosing…" : "Choose…"), L = Ye(N, 1, "menu", null, L, C), N.disabled = G, j(H, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Lt("submit", p, (C) => {
        C.preventDefault(), v(n(a));
      }), Sc(E, () => n(a), (C) => y(a, C)), J("click", R, d), k(f, m);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Pt(["click"]);
var Fh = /* @__PURE__ */ z('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), jh = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Bh = /* @__PURE__ */ z('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), qh = /* @__PURE__ */ z('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Hh = /* @__PURE__ */ z('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Yh = /* @__PURE__ */ z('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Uh = /* @__PURE__ */ z('<button class="menu">Cancel import</button>'), Kh = /* @__PURE__ */ z('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Wh = /* @__PURE__ */ z('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Gh = /* @__PURE__ */ z('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Xh(e, t) {
  Et(t, !0);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(c) ? Dn(m) : vt(m), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ F(() => n(d) > 0.05 ? uf(n(l).left) : ""), f = /* @__PURE__ */ F(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), g = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    gl(e, {
      get title() {
        return n(m);
      },
      children: (w, p) => {
        var x = Gh(), E = Qe(x), R = h(E), A = _(E, 2);
        {
          var N = (L) => {
            var H = Wh(), q = Qe(H);
            Bo(q, () => n(i), (ze) => {
              var he = Fh();
              let fe;
              var $ = h(he);
              let ye;
              B(
                (_e) => {
                  fe = Ye(he, 1, "track svelte-1p70u5a", null, fe, { unknown: t.running && !n(d) }), ue(he, "aria-label", r[n(o)[n(i)]]), ue(he, "aria-valuenow", _e), ye = Ct($, "", ye, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(ze, he);
            });
            var I = _(q, 2), C = h(I), G = h(C), D = _(C, 2), X = h(D), U = _(I, 2);
            gt(U, 22, () => n(o), (ze) => ze, (ze, he, fe) => {
              var $ = Bh();
              let ye;
              var _e = h($), Te = h(_e);
              {
                var Re = ($e) => {
                  var Ae = jh();
                  k($e, Ae);
                };
                Q(Te, ($e) => {
                  n(fe) < n(i) && $e(Re);
                });
              }
              var xe = _(_e);
              B(() => {
                ue($, "aria-current", n(fe) === n(i) ? "step" : void 0), ye = Ye($, 1, "svelte-1p70u5a", null, ye, {
                  done: n(fe) < n(i),
                  now: n(fe) === n(i),
                  still: !t.running
                }), j(xe, ` ${r[he] ?? ""}`);
              }), k(ze, $);
            });
            var Se = _(U, 2);
            {
              var re = (ze) => {
                var he = Hh(), fe = h(he), $ = h(fe), ye = h($), _e = _($), Te = h(_e), Re = _(fe, 2);
                gt(Re, 17, () => n(f), ([xe, $e]) => xe, (xe, $e) => {
                  var Ae = /* @__PURE__ */ F(() => la(n($e), 2));
                  let Ne = () => n(Ae)[0], ae = () => n(Ae)[1];
                  var Oe = qh(), Xe = h(Oe), ot = h(Xe), We = _(Xe), Ue = h(We);
                  B(
                    (rt) => {
                      Ye(Oe, 1, ao(Ne()), "svelte-1p70u5a"), j(ot, rt), j(Ue, ae());
                    },
                    [
                      () => t.batch?.files ? vt(t.batch.counts[Ne()] ?? 0) : "–"
                    ]
                  ), k(xe, Oe);
                }), B(
                  (xe, $e) => {
                    j(ye, xe), j(Te, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? vt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Dn(t.batch.bytes)}` : ""
                  ]
                ), k(ze, he);
              };
              Q(Se, (ze) => {
                n(s) || ze(re);
              });
            }
            var we = _(Se, 2);
            {
              var V = (ze) => {
                var he = Yh(), fe = _(h(he), 2);
                J("click", fe, function(...$) {
                  t.onstop?.apply(this, $);
                }), k(ze, he);
              }, Be = (ze) => {
                var he = Kh(), fe = h(he);
                let $;
                var ye = h(fe), _e = _(fe, 2);
                {
                  var Te = (xe) => {
                    var $e = Uh();
                    J("click", $e, function(...Ae) {
                      t.oncancel?.apply(this, Ae);
                    }), k(xe, $e);
                  };
                  Q(_e, (xe) => {
                    n(s) || xe(Te);
                  });
                }
                var Re = _(_e, 2);
                B(
                  (xe) => {
                    $ = Ye(fe, 1, "svelte-1p70u5a", null, $, xe), j(ye, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), J("click", Re, function(...xe) {
                  t.oncontinue?.apply(this, xe);
                }), k(ze, he);
              };
              Q(we, (ze) => {
                t.running ? ze(V) : ze(Be, -1);
              });
            }
            B(
              (ze) => {
                j(G, `${ze ?? ""} `), j(X, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(L, H);
          };
          Q(A, (L) => {
            t.running !== "drop" && L(N);
          });
        }
        B(
          (L) => {
            ue(E, "title", t.batch?.source), j(R, `${L ?? ""} `);
          },
          [
            () => t.batch ? oo(t.batch.source, 72) : ""
          ]
        ), k(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  Tt();
}
Pt(["click"]);
var Vh = /* @__PURE__ */ z('<p class="quiet svelte-1aecffl"> </p>'), Zh = /* @__PURE__ */ z("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Jh = /* @__PURE__ */ z('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Qh(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ne(Rt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), i = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(r, await Yn.status(), !0), y(a, "");
    } catch (w) {
      y(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (p) {
      await c(), y(a, p.message, !0);
    }
  }
  zt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), bn(() => {
    let w = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), w = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Gn(), f = Qe(v);
  {
    var g = (w) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        Ch(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Yn.add),
          oncancel: () => u(Yn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, m = (w) => {
      var p = Jh(), x = Qe(p);
      Dc(x, {});
      var E = _(x, 2), R = h(E);
      {
        var A = (I) => {
          var C = Vh(), G = h(C);
          B(() => j(G, n(a) || "Loading…")), k(I, C);
        }, N = (I) => {
          var C = Zh();
          k(I, C);
        }, L = (I) => {
          {
            let C = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Dh(I, {
              onscan: (G) => u(() => Yn.scan(G)),
              get error() {
                return n(C);
              }
            });
          }
        }, H = (I) => {
          Df(I, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, q = (I) => {
          {
            let C = /* @__PURE__ */ F(() => n(i) === "start" ? null : n(l)), G = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Xh(I, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(Yn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Yn.add() : Yn.scan()),
              oncancel: () => u(Yn.drop)
            });
          }
        };
        Q(R, (I) => {
          n(r) === null ? I(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? I(L, 2) : n(i) === "done" && !n(r).running ? I(H, 3) : I(q, -1) : I(N, 1);
        });
      }
      k(w, p);
    };
    Q(f, (w) => {
      n(i) === "review" && !n(r).running ? w(g) : w(m, -1);
    });
  }
  k(e, v), Tt();
}
class $h {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = Xi(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const ev = /\(.+\)/, tv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class nv extends $h {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = ev.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => tv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => yd(s, "change", o)
    );
  }
}
const Na = "G:\\photos", Gl = [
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
      value: t ? `${Na}\\${t}\\${e.key}` : `${Na}\\${e.key}`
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
function Fc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Na.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function bl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function rv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Xl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Gs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Xl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Xl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function av(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function jc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && av(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Ts = (e, t = St, r = St, a = St, s = St) => {
  var o = sv(), l = h(o), i = h(l), c = _(l, 2), u = h(c), d = h(u), v = _(u, 2), f = h(v);
  B(
    (g, m) => {
      Ye(l, 1, ao(t()), "svelte-1vgp6n7"), j(i, r()), j(d, g), j(f, m);
    },
    [
      () => a() === void 0 ? "…" : vt(a()),
      () => a() === void 0 ? "" : Dn(s())
    ]
  ), k(e, o);
};
var sv = /* @__PURE__ */ z('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), ov = /* @__PURE__ */ z('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function lv(e, t) {
  Et(t, !0);
  let r = te(t, "counts", 3, null), a = te(t, "files", 3, null), s = te(t, "filesAt", 3, null), o = te(t, "stale", 3, !1), l = te(t, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => a() === "loading");
  var c = ov(), u = h(c);
  let d;
  var v = _(h(u), 2), f = h(v);
  Ts(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = _(f, 2);
  Ts(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = _(u, 2), w = _(h(m), 2), p = h(w);
  let x;
  var E = h(p);
  Ts(E, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = _(E, 2);
  Ts(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var A = _(p, 2), N = h(A), L = _(w, 2);
  let H;
  var q = h(L);
  {
    var I = (X) => {
      var U = dn("This can take half a minute.");
      k(X, U);
    }, C = (X) => {
      var U = dn("Rules changed since this count. Recounting can take half a minute.");
      k(X, U);
    }, G = (X) => {
      var U = dn();
      B(() => j(U, `Saved rules only, counted at ${s() ?? ""}.`)), k(X, U);
    }, D = (X) => {
      var U = dn("Not counted yet.");
      k(X, U);
    };
    Q(q, (X) => {
      n(i) ? X(I) : o() ? X(C, 1) : a() ? X(G, 2) : X(D, -1);
    });
  }
  B(() => {
    d = Ye(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ye(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), A.disabled = n(i), j(N, n(i) ? "Counting…" : "Recount"), H = Ye(L, 1, "svelte-1vgp6n7", null, H, { stale: o() });
  }), J("click", A, function(...X) {
    t.onfiles?.apply(this, X);
  }), k(e, c), Tt();
}
Pt(["click"]);
function Bc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function iv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function cv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function qc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let Vl = "";
var uv = /* @__PURE__ */ z('<span class="badge"> </span>'), dv = /* @__PURE__ */ z('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), fv = /* @__PURE__ */ z('<button class="link">Clear</button>'), hv = /* @__PURE__ */ z('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), vv = /* @__PURE__ */ z('<span class="n"> </span>'), gv = /* @__PURE__ */ z('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ z('<p class="quiet svelte-19tg5h7"> </p>'), mv = /* @__PURE__ */ z('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), _v = /* @__PURE__ */ z('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Hc(e, t) {
  Et(t, !0);
  let r = te(t, "dimensions", 19, () => []), a = te(t, "filters", 19, () => ({})), s = te(t, "onfilter", 3, () => {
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
  }, i = (A) => {
    const [N, L] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return N !== void 0 && L !== void 0 && N !== L;
  };
  let c = /* @__PURE__ */ ne(Rt(Vl)), u = /* @__PURE__ */ ne("");
  const d = (A) => a()[A] ?? [], v = /* @__PURE__ */ F(() => r().find((A) => A.name === n(c)) ?? r().find((A) => d(A.name).length > 0) ?? r().find(({ one: A, options: N }) => !A && N.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ F(() => (n(v)?.options ?? []).filter((A) => n(f).every((N) => A.label.toLowerCase().includes(N))));
  function m(A) {
    y(c, Vl = A, !0), y(u, "");
  }
  function w(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), y(u, ""));
  }
  var p = _v(), x = h(p);
  gt(x, 23, r, (A) => A.name, (A, N, L, H) => {
    const q = /* @__PURE__ */ F(() => d(n(N).name).length);
    var I = dv();
    let C;
    var G = h(I), D = h(G), X = _(G, 2);
    {
      var U = (Se) => {
        var re = uv(), we = h(re);
        B(() => j(we, n(q))), k(Se, re);
      };
      Q(X, (Se) => {
        n(q) && Se(U);
      });
    }
    B(
      (Se) => {
        C = Ye(I, 1, "item kind svelte-19tg5h7", null, C, Se), ue(I, "aria-selected", n(N) === n(v)), ue(I, "data-current", n(N) === n(v)), j(D, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(L))
        })
      ]
    ), J("click", I, () => m(n(N).name)), k(A, I);
  });
  var E = _(x, 2);
  {
    var R = (A) => {
      var N = mv(), L = h(N), H = h(L), q = h(H), I = _(H, 2);
      {
        var C = (Se) => {
          var re = fv();
          J("click", re, () => s()(n(v).name, [])), k(Se, re);
        }, G = /* @__PURE__ */ F(() => d(n(v).name).length);
        Q(I, (Se) => {
          n(G) && Se(C);
        });
      }
      var D = _(L, 2);
      {
        var X = (Se) => {
          var re = hv();
          B(() => ue(re, "aria-label", `Search ${n(v).title ?? ""}`)), J("keydown", re, w), Sc(re, () => n(u), (we) => y(u, we)), k(Se, re);
        };
        Q(D, (Se) => {
          n(v).options.length > o && Se(X);
        });
      }
      var U = _(D, 2);
      gt(
        U,
        21,
        () => n(g),
        (Se) => Se.value,
        (Se, re) => {
          const we = /* @__PURE__ */ F(() => iv(n(v), a(), n(re).value));
          var V = gv();
          let Be;
          var ze = h(V), he = _(ze, 2), fe = h(he), $ = _(he, 2);
          {
            var ye = (_e) => {
              var Te = vv(), Re = h(Te);
              B((xe) => j(Re, xe), [() => vt(n(re).count)]), k(_e, Te);
            };
            Q($, (_e) => {
              n(re).count !== null && _e(ye);
            });
          }
          B(() => {
            Be = Ye(V, 1, "item", null, Be, { on: n(we) }), ue(V, "role", n(v).one ? "radio" : "checkbox"), ue(V, "aria-checked", n(we)), ue(V, "title", n(re).label), Ye(ze, 1, ao(n(v).one ? "tickmark" : "box")), j(fe, n(re).label);
          }), J("click", V, () => s()(n(v).name, cv(n(v), a(), n(re).value))), k(Se, V);
        },
        (Se) => {
          var re = pv(), we = h(re);
          B((V) => j(we, V), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(Se, re);
        }
      ), B(() => {
        ue(N, "aria-label", n(v).title), j(q, n(v).title), ue(U, "role", n(v).one ? "radiogroup" : null), ue(U, "aria-label", n(v).one ? n(v).title : null);
      }), k(A, N);
    };
    Q(E, (A) => {
      n(v) && A(R);
    });
  }
  k(e, p), Tt();
}
Pt(["click", "keydown"]);
var bv = /* @__PURE__ */ z('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function As(e, t) {
  Et(t, !0);
  let r = te(t, "left", 3, 0), a = /* @__PURE__ */ ne(null);
  bn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = bv();
  let o;
  var l = h(s);
  ps(l, () => t.children), _n(s, (i) => y(a, i), () => n(a)), Zt(s, (i) => Jt?.(i)), B(() => {
    ue(s, "aria-label", t.label), o = Ct(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    pl?.apply(this, i);
  }), sr(1, s, () => Ks, () => ({ duration: 180 })), sr(2, s, () => Ks, () => ({ duration: 110 })), k(e, s), Tt();
}
Pt(["keydown"]);
var wv = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), yv = /* @__PURE__ */ z('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), xv = /* @__PURE__ */ z('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), kv = /* @__PURE__ */ z("<!> <!>", 1), Sv = /* @__PURE__ */ z('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Mv = /* @__PURE__ */ z('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Yc(e, t) {
  Et(t, !0);
  let r = te(t, "offered", 3, null), a = te(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = te(t, "none", 3, !1), o = te(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), i = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ne(null);
  function u(R) {
    const A = { ...t.stacking, ...R };
    a().photos > 0 ? y(c, A, !0) : o()(A);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = Mv(), f = h(v), g = _(h(f), 2);
  let m;
  var w = _(f, 2);
  {
    var p = (R) => {
      var A = kv(), N = Qe(A);
      {
        var L = (I) => {
          var C = yv(), G = _(h(C), 2);
          gt(G, 21, () => n(l), (U) => U.value, (U, Se) => {
            var re = wv();
            let we;
            var V = h(re);
            B(() => {
              we = Ye(re, 1, "segment", null, we, { on: n(Se).value === n(i) }), ue(re, "aria-checked", n(Se).value === n(i)), j(V, n(Se).label);
            }), J("click", re, () => d(n(Se).value)), k(U, re);
          });
          var D = _(G, 2), X = h(D);
          B((U) => j(X, U), [
            () => n(l).find((U) => U.value === n(i))?.hint ?? ""
          ]), k(I, C);
        };
        Q(N, (I) => {
          n(l).length && I(L);
        });
      }
      var H = _(N, 2);
      {
        var q = (I) => {
          var C = xv();
          k(I, C);
        };
        Q(H, (I) => {
          s() && I(q);
        });
      }
      k(R, A);
    };
    Q(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = _(w, 2);
  {
    var E = (R) => {
      var A = Sv(), N = h(A), L = h(N), H = _(N, 2), q = h(H), I = _(q, 2);
      B(
        (C) => j(L, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(a().photos)]
      ), J("click", q, () => y(c, null)), J("click", I, () => {
        const C = n(c);
        y(c, null), o()(C);
      }), k(R, A);
    };
    Q(x, (R) => {
      n(c) && R(E);
    });
  }
  B(() => {
    ue(f, "aria-checked", t.stacking.on), m = Ye(g, 1, "switch", null, m, { on: t.stacking.on });
  }), J("click", f, () => u({ on: !t.stacking.on })), k(e, v), Tt();
}
Pt(["click"]);
const Vt = 4, ga = 220, Xs = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Zl = 384, Ev = 0.9;
function Tv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= Zl ? !1 : Math.max(t, r) * a >= Zl * Ev;
}
const Av = 3;
function Uc(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Xs[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function lo(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const wl = 28, Zo = 34, Rv = 24, Vs = 28, Kc = 14, Jl = 6, zv = 2, Pv = 300 / ga, Cv = 0.375, Lv = 0.95, Ov = 2e-3, Nv = 0.01, yl = 8;
function Rr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + yl && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Ql = 2 ** 20;
function Iv(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Rr(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(lo(e[v]) * Ql) / Ql, g = s ? Rr(e, v, s) : u;
    l[v - t + 1] = l[v - t] + f, i[v - t + 1] = i[v - t] + f * Uc(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, f) => c[f - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, f) => l[f - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, f) {
      const g = d(v + 1, f), m = o ? (Vs + Vt) * d(v, f) + Kc * g : (wl - Vt) * g;
      return (r - Vt * (f - v - 1) - m + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function Dv(e, t, r, a, { fill: s, starts: o, started: l }) {
  const i = t - e, c = new Uint8Array(i);
  for (let m = e, w; m < t; m = w) {
    for (w = m + 1; w < t && !o(w); ) w++;
    (!o(m) || s(m, w) < r * Lv) && c.fill(1, m - e, w - e);
  }
  const u = (m) => m === e || m === t || o(m) || c[m - e] === 1, d = new Float64Array(i + 1).fill(1 / 0), v = new Int32Array(i + 1), f = new Uint8Array(i + 1);
  d[0] = 0;
  for (let m = e + 1; m <= t; m++) {
    if (!u(m)) continue;
    const w = m === t ? a : o(m), p = c[m - 1 - e];
    for (let x = m - 1; x >= e && !(c[x - e] !== p || p && l(x + 1, m)); x--) {
      if (!u(x)) continue;
      const E = s(x, m);
      let R = Math.log(E / r) ** 2;
      if (E < r && R >= d[m - e]) break;
      let A = 0;
      if (E > r) {
        const L = Ov + Nv * (1 - r / E);
        m === t && !a ? R = 0 : w && L < R && ([R, A] = [L, 1]);
      }
      const N = d[x - e] + R;
      N < d[m - e] && (d[m - e] = N, v[m - e] = x, f[m - e] = A);
    }
  }
  const g = [];
  for (let m = t; m > e; m = g[0].from) {
    const w = v[m - e];
    g.unshift({ from: w, to: m, height: s(w, m), short: f[m - e] === 1 });
  }
  return g;
}
function Fv(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - yl, d = Iv(e, t, r, o, l, i), v = c / (1 + Cv * c / r);
  let f = t, g = t;
  for (; f < u; ) {
    for (; g < u && d.wide(f, g) * v < r * Jl; ) g++;
    const m = d.wide(f, g) * v < r * Jl;
    if (m && !a) break;
    const w = Dv(f, g, v, m, d);
    m || (w.length = Math.max(1, w.length - zv));
    for (const p of w) {
      const x = p.short || p.height > c * Pv;
      s(p.from, p.to, Math.round(x ? v : p.height), x), f = p.to;
    }
  }
  return f;
}
function Jo(e, t, r, a, s, o, l = null, i = !1, c = ga) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Vt : 0;
  return Fv(t, r, a, s, (f, g, m, w = !1) => {
    const p = [];
    for (let E = f; l && E < g; E++) {
      const R = Rr(t, E, l), A = E > 0 ? Rr(t, E - 1, l) : void 0;
      R !== A && p.push({ at: E, day: R, month: A === void 0 || R?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const x = p.length && !i ? Zo + (f > 0 ? Rv : 0) : 0;
    e.push({ top: d + x, height: m, from: f, to: g, lead: x, loose: w, days: p, beside: i }), d += x + m + Vt;
  }, o, l, i, c);
}
function Cr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Vs + Vt + (l > e.from ? Kc : 0) : l > e.from && (o += wl - Vt));
    const i = Uc(a, t[l]), c = Math.round(lo(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Vt;
  }
  return s;
}
function yo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Cr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Vt - Vs;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Vs, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - wl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - Zo, height: Zo };
  });
}
function jv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Qo(e, t) {
  return Xs[e] ? jv(t, Xs[e].steps.length) : [];
}
function Wc(e, t, r, a) {
  const { steps: s, lean: o } = Xs[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Av * (u + 1) / t) };
  });
}
function xo(e, t, r, a, s) {
  const o = pn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Cr(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function pn(e, t, r) {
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
const Ia = [95, 125, 165, ga, 290, 380], xl = Ia.flatMap((e, t) => t ? [Math.round(Math.sqrt(Ia[t - 1] * e)), e] : [e]);
function Ra(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return xl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const us = Ia[0], kl = Ia[Ia.length - 1], Gc = "photos.zoom";
function ls(e, t, r = Ia) {
  const a = Ra(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Xc(e) {
  return 100 * Math.log(e / us) / Math.log(kl / us);
}
function Vc(e) {
  return Math.round(us * (kl / us) ** (e / 100));
}
function Bv() {
  const e = Number(localStorage.getItem(Gc));
  return e >= us && e <= kl ? e : ga;
}
function qv(e) {
  return localStorage.setItem(Gc, String(e)), e;
}
var Hv = /* @__PURE__ */ z('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Yv = /* @__PURE__ */ z('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function $l(e, t) {
  Et(t, !0);
  const r = (v, f = St, g = St, m = St, w = St, p = St, x = St, E = St, R = St) => {
    const A = /* @__PURE__ */ F(() => ls(t.size, f()));
    var N = Hv(), L = h(N), H = h(L);
    B(() => {
      ue(N, "title", m()), ue(N, "aria-label", g()), ue(N, "aria-disabled", n(A) === null), ue(H, "x", w()), ue(H, "y", p()), ue(H, "width", x()), ue(H, "height", E()), ue(H, "rx", R());
    }), J("click", N, () => n(A) !== null && t.onzoom(n(A))), k(v, N);
  }, a = /* @__PURE__ */ F(() => Xc(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = ls(t.size, f, xl);
    g !== null && t.onzoom(g);
  }
  var o = Yv(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = _(l, 2);
  let c;
  var u = _(h(i), 6), d = _(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (v) => {
      c = Ct(i, "", c, { "--at": n(a) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), Br(u, n(a));
    },
    [() => Ra(t.size)]
  ), J("keydown", u, s), J("input", u, (v) => t.onzoom(Vc(v.currentTarget.valueAsNumber))), k(e, o), Tt();
}
Pt(["click", "keydown", "input"]);
var Uv = /* @__PURE__ */ z('<span class="badge"> </span>'), Kv = /* @__PURE__ */ z("Filters<!>", 1), Wv = /* @__PURE__ */ z('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Gv = /* @__PURE__ */ z('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Xv = /* @__PURE__ */ z('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Vv = /* @__PURE__ */ z('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Zv = /* @__PURE__ */ z('<button class="link svelte-zne36e">Clear all</button>'), Jv = /* @__PURE__ */ z("<div><!> <!></div>"), Qv = /* @__PURE__ */ z('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), $v = /* @__PURE__ */ z('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), eg = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), tg = /* @__PURE__ */ z('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), ng = /* @__PURE__ */ z('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), rg = /* @__PURE__ */ z('<button class="item" data-item=""><span class="name">Sign out</span></button>'), ag = /* @__PURE__ */ z('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), sg = /* @__PURE__ */ z('<div class="sorts svelte-zne36e" data-col=""><!></div>'), og = /* @__PURE__ */ z('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), lg = /* @__PURE__ */ z('<button class="menu go">Stack these</button>'), ig = /* @__PURE__ */ z('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), cg = /* @__PURE__ */ z('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ug = /* @__PURE__ */ z('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), dg = /* @__PURE__ */ z('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function fg(e, t) {
  Et(t, !0);
  const r = (K, se = St, me) => {
    let ve = /* @__PURE__ */ fs(() => nl(me?.(), !1));
    var de = Wv();
    let ke;
    var Pe = h(de);
    {
      var qe = (Ie) => {
        var lt = dn();
        B(() => j(lt, n(fe))), k(Ie, lt);
      }, He = (Ie) => {
        var lt = Kv(), wt = _(Qe(lt));
        {
          var kt = (Ot) => {
            var Yt = Uv(), on = h(Yt);
            B(() => j(on, n($))), k(Ot, Yt);
          };
          Q(wt, (Ot) => {
            n($) && Ot(kt);
          });
        }
        k(Ie, lt);
      }, Ke = (Ie) => {
        var lt = dn();
        B(() => j(lt, i().on ? "Stacks" : "Stacks off")), k(Ie, lt);
      };
      Q(Pe, (Ie) => {
        se() === "sort" ? Ie(qe) : se() === "filters" ? Ie(He, 1) : Ie(Ke, -1);
      });
    }
    B(() => {
      ke = Ye(de, 1, "menu svelte-zne36e", null, ke, { open: n(U) === se(), on: n(ve) }), ue(de, "aria-expanded", n(U) === se());
    }), J("click", de, (Ie) => Ne(se(), Ie)), k(K, de);
  };
  let a = te(t, "facets", 3, null), s = te(t, "filters", 19, () => ({})), o = te(t, "sort", 3, "newest"), l = te(t, "dates", 3, null), i = te(t, "stacking", 19, () => ({ on: !1, level: null })), c = te(t, "total", 3, null), u = te(t, "tiles", 3, null), d = te(t, "stacked", 3, null), v = te(t, "loading", 3, !1), f = te(t, "day", 3, null), g = te(t, "selecting", 3, !1), m = te(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = te(t, "onfilter", 3, () => {
  }), p = te(t, "onsort", 3, () => {
  }), x = te(t, "ondates", 3, () => {
  }), E = te(t, "onstack", 3, () => {
  }), R = te(t, "onzoom", 3, () => {
  }), A = te(t, "onclear", 3, () => {
  }), N = te(t, "onday", 3, () => {
  }), L = te(t, "onleaveday", 3, () => {
  }), H = te(t, "onselecting", 3, () => {
  }), q = te(t, "oncopy", 3, () => {
  }), I = te(t, "ondeselect", 3, () => {
  }), C = te(t, "onstackthese", 3, null), G = te(t, "fixing", 3, !1), D = te(t, "ontriage", 3, () => {
  }), X = te(t, "onsignout", 3, null), U = /* @__PURE__ */ ne(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Se = /* @__PURE__ */ ne(null), re = /* @__PURE__ */ ne(0), we = /* @__PURE__ */ ne(null);
  const V = /* @__PURE__ */ F(() => u() ?? c()), Be = /* @__PURE__ */ F(() => i().on ? d() ?? 0 : 0), ze = /* @__PURE__ */ F(() => Bc(a(), s())), he = /* @__PURE__ */ F(() => a()?.sorts ?? []), fe = /* @__PURE__ */ F(() => n(he).find((K) => K.value === o())?.label ?? o()), $ = /* @__PURE__ */ F(() => Object.values(s()).reduce((K, se) => K + se.length, 0)), ye = /* @__PURE__ */ F(() => qc(n(ze), s()));
  function _e(K) {
    w()(K.dimension, s()[K.dimension].filter((se) => se !== K.value));
  }
  let Te = /* @__PURE__ */ ne(!1);
  const Re = /* @__PURE__ */ F(() => n(U) === "filters" ? n(Te) : n(ye).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, $e = /* @__PURE__ */ F(() => Math.min(xe[n(U)] ?? 0, n(re))), Ae = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(we)?.offsetLeft ?? 0) - 13, n(re) - n($e))));
  function Ne(K, se) {
    y(we, se.currentTarget, !0), y(Te, n(ye).length > 0), y(U, n(U) === K ? "" : K, !0);
  }
  function ae() {
    y(U, ""), n(we)?.focus({ preventScroll: !0 });
  }
  function Oe(K) {
    K.key === "Escape" && n(U) && ae();
  }
  function Xe(K) {
    n(U) && !K.target.closest(".popover, [aria-haspopup]") && y(U, "");
  }
  function ot(K) {
    n(U) && !K.target.closest(".popover, [aria-haspopup]") && y(U, "");
  }
  zt(() => {
    f()?.day, y(U, "");
  }), bn(() => {
    const K = new ResizeObserver(([se]) => {
      const me = Math.round(se.borderBoxSize?.[0]?.blockSize ?? se.contentRect.height);
      document.documentElement.style.setProperty("--header-h", me + "px");
    });
    return K.observe(n(Se)), () => {
      K.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var We = dg();
  Lt("keydown", sn, Oe), Lt("pointerdown", sn, Xe), Lt("focusin", sn, ot);
  var Ue = Qe(We), rt = h(Ue), at = h(rt);
  let st;
  var ut = h(at), bt = h(ut), Ce = h(bt), je = _(bt, 2), Ze = h(je), ct = _(je, 2);
  {
    var et = (K) => {
      var se = Gv(), me = _(Qe(se), 2), ve = h(me), de = _(me, 2), ke = h(de);
      B(
        (Pe) => {
          j(ve, Pe), j(ke, n(Be) === 1 ? "stack" : "stacks");
        },
        [() => vt(n(Be))]
      ), k(K, se);
    };
    Q(ct, (K) => {
      n(Be) && K(et);
    });
  }
  Zt(at, (K) => Jt?.(K));
  var Je = _(rt, 2), nt = h(Je);
  let ft;
  var Dt = h(nt);
  {
    var Y = (K) => {
      var se = Xv(), me = Qe(se), ve = h(me), de = _(me, 2), ke = h(de), Pe = _(ke, 2), qe = h(Pe), He = _(Pe, 2), Ke = _(de, 2), Ie = h(Ke);
      r(Ie, () => "stacks", () => !i().on);
      var lt = _(Ie, 2);
      $l(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = _(lt, 2);
      Vo(wt, {}), B(
        (kt, Ot, Yt) => {
          ue(ke, "title", kt), ke.disabled = !f().previous, j(qe, Ot), ue(He, "title", Yt), He.disabled = !f().next;
        },
        [
          () => f().previous ? Pr(f().previous) : "No earlier photos",
          () => Pr(f().day),
          () => f().next ? Pr(f().next) : "No later photos"
        ]
      ), J("click", ve, () => L()()), J("click", ke, () => N()(f().previous)), J("click", He, () => N()(f().next)), k(K, se);
    }, Z = (K) => {
      var se = Qv(), me = Qe(se), ve = h(me);
      r(ve, () => "sort");
      var de = _(ve, 2);
      r(de, () => "filters", () => n($) > 0);
      var ke = _(de, 2);
      r(ke, () => "stacks", () => !i().on);
      var Pe = _(ke, 2);
      let qe;
      var He = _(Pe, 2);
      {
        var Ke = (Yt) => {
          var on = Jv();
          let Qt;
          var jt = h(on);
          gt(jt, 17, () => n(ye), (ie) => ie.dimension + " " + ie.value, (ie, De) => {
            var Ge = Vv(), ht = h(Ge), ge = h(ht);
            B(() => {
              ue(Ge, "title", `${n(De).title ?? ""}: ${n(De).label ?? ""}`), ue(Ge, "aria-label", `Remove ${n(De).title ?? ""}: ${n(De).label ?? ""}`), j(ge, n(De).label);
            }), J("click", Ge, () => _e(n(De))), k(ie, Ge);
          });
          var Ft = _(jt, 2);
          {
            var $t = (ie) => {
              var De = Zv();
              J("click", De, () => A()()), k(ie, De);
            };
            Q(Ft, (ie) => {
              n(ye).length > 1 && ie($t);
            });
          }
          B(() => Qt = Ye(on, 1, "chips svelte-zne36e", null, Qt, { waiting: !n(Re) })), k(Yt, on);
        };
        Q(He, (Yt) => {
          (n(ye).length || n(Re)) && Yt(Ke);
        });
      }
      var Ie = _(me, 2), lt = h(Ie);
      $l(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = _(lt, 2);
      Vo(wt, {});
      var kt = _(wt, 2);
      let Ot;
      B(() => {
        qe = Ye(Pe, 1, "menu svelte-zne36e", null, qe, { on: g() }), ue(Pe, "aria-checked", g()), Ot = Ye(kt, 1, "menu round svelte-zne36e", null, Ot, { open: n(U) === "more" }), ue(kt, "aria-expanded", n(U) === "more");
      }), J("click", Pe, () => H()(!g())), J("click", kt, (Yt) => Ne("more", Yt)), k(K, se);
    };
    Q(Dt, (K) => {
      f() ? K(Y) : K(Z, -1);
    });
  }
  Zt(nt, (K) => Jt?.(K));
  var Me = _(nt, 2);
  {
    var Fe = (K) => {
      As(K, {
        label: "Sort",
        get left() {
          return n(Ae);
        },
        get width() {
          return n($e);
        },
        children: (se, me) => {
          var ve = ng(), de = Qe(ve);
          gt(de, 23, () => n(he), (qe) => qe.value, (qe, He, Ke) => {
            var Ie = $v();
            let lt;
            var wt = h(Ie), kt = h(wt);
            B(() => {
              lt = Ye(Ie, 1, "item svelte-zne36e", null, lt, {
                pair: n(Ke) > 0 && n(Ke) % 2 === 0,
                on: n(He).value === o()
              }), ue(Ie, "aria-checked", n(He).value === o()), ue(Ie, "data-current", n(He).value === o()), j(kt, n(He).label);
            }), J("click", Ie, () => {
              p()(n(He).value), ae();
            }), k(qe, Ie);
          });
          var ke = _(de, 2);
          {
            var Pe = (qe) => {
              var He = tg(), Ke = _(h(He), 2);
              gt(Ke, 21, () => hl, (Ie) => Ie.value, (Ie, lt) => {
                var wt = eg();
                let kt;
                var Ot = h(wt);
                B(() => {
                  kt = Ye(wt, 1, "segment", null, kt, { on: n(lt).value === l() }), ue(wt, "aria-checked", n(lt).value === l()), j(Ot, n(lt).label);
                }), J("click", wt, () => x()(n(lt).value)), k(Ie, wt);
              }), k(qe, He);
            };
            Q(ke, (qe) => {
              l() !== null && qe(Pe);
            });
          }
          k(se, ve);
        },
        $$slots: { default: !0 }
      });
    }, oe = (K) => {
      As(K, {
        label: "Filters",
        get left() {
          return n(Ae);
        },
        get width() {
          return n($e);
        },
        children: (se, me) => {
          Hc(se, {
            get dimensions() {
              return n(ze);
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
    }, pe = (K) => {
      As(K, {
        label: "Stacks",
        get left() {
          return n(Ae);
        },
        get width() {
          return n($e);
        },
        children: (se, me) => {
          {
            let ve = /* @__PURE__ */ F(() => a()?.stacking), de = /* @__PURE__ */ F(() => !v() && c() !== null && c() === u());
            Yc(se, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(ve);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(de);
              },
              get onstack() {
                return E();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ee = (K) => {
      As(K, {
        label: "More",
        get left() {
          return n(Ae);
        },
        get width() {
          return n($e);
        },
        children: (se, me) => {
          var ve = sg(), de = h(ve);
          {
            var ke = (qe) => {
              var He = rg();
              J("click", He, () => X()()), k(qe, He);
            }, Pe = (qe) => {
              var He = ag(), Ke = Qe(He), Ie = _(Ke, 2);
              J("click", Ke, () => location.assign("/add")), J("click", Ie, () => D()()), k(qe, He);
            };
            Q(de, (qe) => {
              X() ? qe(ke) : qe(Pe, -1);
            });
          }
          k(se, ve);
        },
        $$slots: { default: !0 }
      });
    };
    Q(Me, (K) => {
      n(U) === "sort" ? K(Fe) : n(U) === "filters" ? K(oe, 1) : n(U) === "stacks" ? K(pe, 2) : n(U) === "more" && K(Ee, 3);
    });
  }
  _n(Ue, (K) => y(Se, K), () => n(Se));
  var T = _(Ue, 2);
  {
    var ee = (K) => {
      var se = ug(), me = h(se);
      {
        var ve = (ke) => {
          var Pe = ig(), qe = Qe(Pe), He = h(qe), Ke = h(He), Ie = _(He, 2), lt = h(Ie), wt = _(Ie, 2);
          {
            var kt = (jt) => {
              var Ft = og(), $t = _(Qe(Ft), 2), ie = h($t), De = _($t, 2), Ge = h(De);
              B(
                (ht) => {
                  j(ie, ht), j(Ge, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(m().stacks)]
              ), k(jt, Ft);
            };
            Q(wt, (jt) => {
              m().stacks && jt(kt);
            });
          }
          var Ot = _(qe, 2);
          {
            var Yt = (jt) => {
              var Ft = lg();
              B(() => Ft.disabled = G()), J("click", Ft, () => C()()), k(jt, Ft);
            };
            Q(Ot, (jt) => {
              C() && jt(Yt);
            });
          }
          var on = _(Ot, 2), Qt = _(on, 2);
          B(
            (jt) => {
              j(Ke, jt), j(lt, m().photos === 1 ? "photo" : "photos");
            },
            [() => vt(m().photos)]
          ), J("click", on, () => q()()), J("click", Qt, () => I()()), k(ke, Pe);
        }, de = (ke) => {
          var Pe = cg(), qe = _(Qe(Pe), 2);
          J("click", qe, () => H()(!1)), k(ke, Pe);
        };
        Q(me, (ke) => {
          m().photos ? ke(ve) : ke(de, -1);
        });
      }
      Zt(se, (ke) => Jt?.(ke)), sr(1, se, () => Ws, () => ({ duration: 180 })), sr(2, se, () => Ws, () => ({ duration: 120 })), k(K, se);
    };
    Q(T, (K) => {
      g() && !f() && K(ee);
    });
  }
  B(
    (K) => {
      st = Ye(at, 1, "glass lifts tally svelte-zne36e", null, st, { paired: i().on, loading: v() }), ue(at, "aria-busy", v()), j(Ce, K), j(Ze, n(V) === 1 ? "photo" : "photos"), ft = Ye(nt, 1, "glass lifts bar svelte-zne36e", null, ft, { chipped: n(Re) });
    },
    [() => n(V) === null ? "…" : vt(n(V))]
  ), Wr(Je, "clientWidth", (K) => y(re, K)), k(e, We), Tt();
}
Pt(["click"]);
function hg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function vg(e, { delay: t = 0, duration: r = 400, easing: a = hg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), m = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * v}px;padding-${u[1]}: ${x * f}px;margin-${u[0]}: ${x * g}px;margin-${u[1]}: ${x * m}px;border-${u[0]}-width: ${x * w}px;border-${u[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var gg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Zs(e, t) {
  const r = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var a = gg(), s = h(a);
  B(() => ue(s, "d", r[t.name])), k(e, a);
}
var pg = /* @__PURE__ */ z('<div role="dialog" tabindex="-1"><!></div>');
function Rs(e, t) {
  Et(t, !0);
  let r = te(t, "slim", 3, !1), a = /* @__PURE__ */ ne(null);
  bn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const f = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * f}px) scale(${1 - 0.1 * f})`;
      }
    };
  }
  var o = pg();
  let l;
  var i = h(o);
  ps(i, () => t.children), _n(o, (c) => y(a, c), () => n(a)), Zt(o, (c) => Jt?.(c)), B(() => {
    l = Ye(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ue(o, "aria-label", t.label);
  }), J("keydown", o, function(...c) {
    pl?.apply(this, c);
  }), sr(1, o, () => s, () => ({ duration: 240 })), sr(2, o, () => s, () => ({ duration: 120 })), k(e, o), Tt();
}
Pt(["keydown"]);
var mg = /* @__PURE__ */ z('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function _g(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ ne(!1);
  const a = /* @__PURE__ */ F(() => Xc(t.size) / 100);
  function s(w) {
    const p = ls(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = mg();
  let i, c;
  var u = h(l), d = h(u);
  Zs(d, { name: "smaller" });
  var v = _(u, 2), f = _(h(v), 4), g = _(v, 2), m = h(g);
  Zs(m, { name: "larger" }), B(
    (w, p) => {
      i = Ye(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Ct(l, "", c, { "--at": n(a) }), u.disabled = w, ue(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), Br(f, n(a) * 100), g.disabled = p;
    },
    [
      () => ls(t.size, -1) === null,
      () => ls(t.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", f, (w) => t.onzoom(Vc(w.currentTarget.valueAsNumber))), J("keydown", f, o), J("pointerdown", f, () => y(r, !0)), J("pointerup", f, () => y(r, !1)), Lt("pointercancel", f, () => y(r, !1)), J("change", f, () => y(r, !1)), J("click", g, () => s(1)), k(e, l), Tt();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ya = (e, t = St, r = St, a = St, s) => {
  let o = /* @__PURE__ */ fs(() => nl(s?.(), !1));
  var l = yg(), i = h(l);
  Zs(i, {
    get name() {
      return t();
    }
  }), B(() => {
    ue(l, "aria-label", r()), l.disabled = n(o);
  }), J("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, ei = (e, t = St, r = St, a = St, s = St) => {
  var o = Sg();
  gt(o, 21, r, (l) => l.value, (l, i) => {
    var c = kg();
    let u;
    var d = h(c);
    B(() => {
      u = Ye(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ue(c, "aria-checked", n(i).value === a()), j(d, n(i).label);
    }), J("click", c, () => s()(n(i).value)), k(l, c);
  }), B(() => ue(o, "aria-label", t())), k(e, o);
};
var bg = /* @__PURE__ */ z('<span class="badge svelte-cmxzsd"> </span>'), wg = /* @__PURE__ */ z('<button aria-haspopup="dialog"><!> <!></button>'), yg = /* @__PURE__ */ z('<button class="tool svelte-cmxzsd"><!></button>'), xg = /* @__PURE__ */ z("<!> <!> <!>", 1), kg = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), Sg = /* @__PURE__ */ z('<div class="segments" role="radiogroup" data-row=""></div>'), Mg = /* @__PURE__ */ z('<button class="out svelte-cmxzsd">Sign out</button>'), Eg = /* @__PURE__ */ z('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Tg = /* @__PURE__ */ z('<div class="chips svelte-cmxzsd"></div>'), Ag = /* @__PURE__ */ z('<small class="svelte-cmxzsd"> </small>'), Rg = /* @__PURE__ */ z('<strong class="svelte-cmxzsd"> </strong> <!>', 1), zg = /* @__PURE__ */ z('<strong class="svelte-cmxzsd">Tap photos</strong>'), Pg = /* @__PURE__ */ z('<button class="word go svelte-cmxzsd">Stack</button>'), Cg = /* @__PURE__ */ z('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Lg = /* @__PURE__ */ z('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), ti = /* @__PURE__ */ z("<!> <!> <!> <!>", 1), Og = /* @__PURE__ */ z('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Ng = /* @__PURE__ */ z('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Ig = /* @__PURE__ */ z('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Dg = /* @__PURE__ */ z('<section class="svelte-cmxzsd"><!></section>'), Fg = /* @__PURE__ */ z('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), jg = /* @__PURE__ */ z('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Bg = /* @__PURE__ */ z('<div class="stacks svelte-cmxzsd"><!></div>'), qg = /* @__PURE__ */ z('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Hg(e, t) {
  Et(t, !0);
  const r = (oe, pe = St, Ee = St, T = St, ee) => {
    let K = /* @__PURE__ */ fs(() => nl(ee?.(), 0));
    var se = wg();
    let me;
    var ve = h(se);
    Zs(ve, {
      get name() {
        return Ee();
      }
    });
    var de = _(ve, 2);
    {
      var ke = (Pe) => {
        var qe = bg(), He = h(qe);
        B(() => j(He, n(K))), k(Pe, qe);
      };
      Q(de, (Pe) => {
        n(K) && Pe(ke);
      });
    }
    B(() => {
      me = Ye(se, 1, "tool svelte-cmxzsd", null, me, { on: n(X) === pe() }), ue(se, "aria-label", T()), ue(se, "aria-expanded", n(X) === pe());
    }), J("click", se, (Pe) => Ae(pe(), Pe)), k(oe, se);
  }, a = (oe) => {
    var pe = xg(), Ee = Qe(pe);
    r(Ee, () => "stacks", () => "stacks", () => "Stacks");
    var T = _(Ee, 2);
    r(T, () => "zoom", () => "zoom", () => "Zoom");
    var ee = _(T, 2);
    ya(ee, () => n(we) === "dark" ? "sun" : "moon", () => n(we) === "dark" ? "White background" : "Black background", () => () => y(we, _l(n(we) === "dark" ? "light" : "dark"), !0)), k(oe, pe);
  };
  let s = te(t, "facets", 3, null), o = te(t, "filters", 19, () => ({})), l = te(t, "sort", 3, "newest"), i = te(t, "dates", 3, null), c = te(t, "stacking", 19, () => ({ on: !1, level: null })), u = te(t, "total", 3, null), d = te(t, "tiles", 3, null), v = te(t, "stacked", 3, null), f = te(t, "loading", 3, !1), g = te(t, "day", 3, null), m = te(t, "selecting", 3, !1), w = te(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = te(t, "onfilter", 3, () => {
  }), x = te(t, "onsort", 3, () => {
  }), E = te(t, "ondates", 3, () => {
  }), R = te(t, "onstack", 3, () => {
  }), A = te(t, "onzoom", 3, () => {
  }), N = te(t, "onclear", 3, () => {
  }), L = te(t, "onday", 3, () => {
  }), H = te(t, "onleaveday", 3, () => {
  }), q = te(t, "onselecting", 3, () => {
  }), I = te(t, "oncopy", 3, () => {
  }), C = te(t, "onstackthese", 3, null), G = te(t, "fixing", 3, !1), D = te(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), X = /* @__PURE__ */ ne(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), U = /* @__PURE__ */ ne(0), Se = null, re = /* @__PURE__ */ ne(null), we = /* @__PURE__ */ ne(Rt(ml()));
  const V = /* @__PURE__ */ F(() => d() ?? u()), Be = /* @__PURE__ */ F(() => c().on ? v() ?? 0 : 0), ze = /* @__PURE__ */ F(() => Bc(s(), o())), he = /* @__PURE__ */ F(() => qc(n(ze), o())), fe = /* @__PURE__ */ F(() => m() && !g()), $ = (oe, pe) => `${vt(oe)} ${oe === 1 ? pe : pe + "s"}`, ye = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, _e = /* @__PURE__ */ F(() => s()?.sorts ?? []), Te = /* @__PURE__ */ F(() => n(_e).flatMap((oe, pe) => pe % 2 ? [] : [
    {
      name: ye[oe.value] ?? oe.label,
      ways: n(_e).slice(pe, pe + 2)
    }
  ])), Re = /* @__PURE__ */ F(() => n(Te).find(({ ways: oe }) => oe.some((pe) => pe.value === l()))), xe = /* @__PURE__ */ F(() => n(_e).find((oe) => oe.value === l())?.label ?? "");
  function $e(oe) {
    p()(oe.dimension, o()[oe.dimension].filter((pe) => pe !== oe.value));
  }
  function Ae(oe, pe) {
    Se = pe.currentTarget;
    const { left: Ee, width: T } = Se.getBoundingClientRect();
    y(U, Ee + T / 2), y(X, n(X) === oe ? "" : oe, !0);
  }
  function Ne(oe) {
    oe.key !== "Escape" || !n(X) || (y(X, ""), Se?.focus({ preventScroll: !0 }));
  }
  function ae(oe) {
    !n(X) || oe.target.closest(".popover, .pill") || (oe.preventDefault(), oe.stopPropagation(), y(X, ""));
  }
  zt(() => {
    g()?.day, n(fe), y(X, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(X) ? "hidden" : "visible"));
  const Oe = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const oe = document.documentElement.style, pe = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${n(re).offsetHeight}px - var(--header-top))`));
    pe.observe(n(re));
    for (const [Ee, T] of Object.entries(Oe)) oe.setProperty(Ee, T);
    return () => {
      pe.disconnect();
      for (const Ee in Oe) oe.removeProperty(Ee);
    };
  });
  var Xe = qg();
  Lt("keydown", sn, Ne), Lt("click", sn, ae, !0);
  var ot = Qe(Xe), We = h(ot);
  let Ue;
  var rt = h(We), at = _(We, 2), st = h(at), ut = _(at, 2);
  {
    var bt = (oe) => {
      var pe = Mg();
      J("click", pe, () => D()()), k(oe, pe);
    };
    Q(ut, (oe) => {
      D() && !g() && oe(bt);
    });
  }
  var Ce = _(ut, 2);
  {
    var je = (oe) => {
      var pe = Tg();
      gt(pe, 21, () => n(he), (Ee) => Ee.dimension + " " + Ee.value, (Ee, T) => {
        var ee = Eg(), K = h(ee), se = h(K);
        B(() => {
          ue(ee, "aria-label", `Remove ${n(T).title ?? ""}: ${n(T).label ?? ""}`), j(se, n(T).label);
        }), J("click", ee, () => $e(n(T))), k(Ee, ee);
      }), k(oe, pe);
    };
    Q(Ce, (oe) => {
      n(he).length && !g() && oe(je);
    });
  }
  _n(ot, (oe) => y(re, oe), () => n(re));
  var Ze = _(ot, 2);
  let ct;
  var et = h(Ze);
  {
    var Je = (oe) => {
      var pe = Lg(), Ee = Qe(pe);
      ya(Ee, () => "close", () => "Stop selecting", () => () => q()(!1));
      var T = _(Ee, 2), ee = h(T);
      {
        var K = (de) => {
          var ke = Rg(), Pe = Qe(ke), qe = h(Pe), He = _(Pe, 2);
          {
            var Ke = (Ie) => {
              var lt = Ag(), wt = h(lt);
              B((kt) => j(wt, kt), [() => $(w().stacks, "stack")]), k(Ie, lt);
            };
            Q(He, (Ie) => {
              w().stacks && Ie(Ke);
            });
          }
          B((Ie) => j(qe, Ie), [() => $(w().photos, "photo")]), k(de, ke);
        }, se = (de) => {
          var ke = zg();
          k(de, ke);
        };
        Q(ee, (de) => {
          w().photos ? de(K) : de(se, -1);
        });
      }
      var me = _(T, 2);
      {
        var ve = (de) => {
          var ke = Cg(), Pe = Qe(ke), qe = _(Pe, 2);
          {
            var He = (Ke) => {
              var Ie = Pg();
              B(() => Ie.disabled = G()), J("click", Ie, () => C()()), k(Ke, Ie);
            };
            Q(qe, (Ke) => {
              C() && Ke(He);
            });
          }
          J("click", Pe, () => I()()), k(de, ke);
        };
        Q(me, (de) => {
          w().photos && de(ve);
        });
      }
      k(oe, pe);
    }, nt = (oe) => {
      var pe = ti(), Ee = Qe(pe);
      ya(Ee, () => "close", () => "Back to all photos", () => () => H()());
      var T = _(Ee, 2);
      ya(T, () => "back", () => "Previous day", () => () => L()(g().previous), () => !g().previous);
      var ee = _(T, 2);
      ya(ee, () => "next", () => "Next day", () => () => L()(g().next), () => !g().next);
      var K = _(ee, 2);
      a(K), k(oe, pe);
    }, ft = (oe) => {
      var pe = ti(), Ee = Qe(pe);
      r(Ee, () => "filters", () => "filter", () => "Filters", () => n(he).length);
      var T = _(Ee, 2);
      r(T, () => "sort", () => "sort", () => "Sort");
      var ee = _(T, 2);
      a(ee);
      var K = _(ee, 2);
      ya(K, () => "select", () => "Select", () => () => q()(!0)), k(oe, pe);
    };
    Q(et, (oe) => {
      n(fe) ? oe(Je) : g() ? oe(nt, 1) : oe(ft, -1);
    });
  }
  Zt(Ze, (oe) => Jt?.(oe));
  var Dt = _(Ze, 2);
  {
    var Y = (oe) => {
      Rs(oe, {
        label: "Filters",
        get from() {
          return n(U);
        },
        children: (pe, Ee) => {
          var T = Ng(), ee = Qe(T), K = _(h(ee), 2);
          {
            var se = (de) => {
              var ke = Og(), Pe = Qe(ke), qe = h(Pe), He = _(Pe, 2);
              B((Ke) => j(qe, Ke), [
                () => n(V) === null ? "" : $(n(V), "photo")
              ]), J("click", He, () => N()()), k(de, ke);
            };
            Q(K, (de) => {
              n(he).length && de(se);
            });
          }
          var me = _(ee, 2), ve = h(me);
          Hc(ve, {
            get dimensions() {
              return n(ze);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), k(pe, T);
        },
        $$slots: { default: !0 }
      });
    }, Z = (oe) => {
      Rs(oe, {
        label: "Sort",
        get from() {
          return n(U);
        },
        children: (pe, Ee) => {
          var T = jg(), ee = _(Qe(T), 2), K = h(ee);
          gt(K, 21, () => n(Te), (ke) => ke.name, (ke, Pe) => {
            var qe = Ig();
            let He;
            var Ke = h(qe), Ie = h(Ke);
            B(() => {
              He = Ye(qe, 1, "item svelte-cmxzsd", null, He, { on: n(Pe) === n(Re) }), ue(qe, "aria-checked", n(Pe) === n(Re)), j(Ie, n(Pe).name);
            }), J("click", qe, () => n(Pe) !== n(Re) && x()(n(Pe).ways[0].value)), k(ke, qe);
          });
          var se = _(K, 2);
          {
            var me = (ke) => {
              var Pe = Dg(), qe = h(Pe);
              ei(qe, () => "Order", () => n(Re).ways, l, x), k(ke, Pe);
            };
            Q(se, (ke) => {
              n(Re) && ke(me);
            });
          }
          var ve = _(se, 2);
          {
            var de = (ke) => {
              var Pe = Fg(), qe = _(h(Pe), 2);
              ei(qe, () => "Dates", () => hl, i, E), sr(3, Pe, () => vg, () => ({ duration: 200 })), k(ke, Pe);
            };
            Q(ve, (ke) => {
              i() !== null && ke(de);
            });
          }
          k(pe, T);
        },
        $$slots: { default: !0 }
      });
    }, Me = (oe) => {
      Rs(oe, {
        label: "Stacks",
        get from() {
          return n(U);
        },
        children: (pe, Ee) => {
          var T = Bg(), ee = h(T);
          {
            let K = /* @__PURE__ */ F(() => s()?.stacking), se = /* @__PURE__ */ F(() => !f() && u() !== null && u() === d());
            Yc(ee, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(K);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(se);
              },
              get onstack() {
                return R();
              }
            });
          }
          k(pe, T);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (oe) => {
      Rs(oe, {
        label: "Zoom",
        get from() {
          return n(U);
        },
        slim: !0,
        children: (pe, Ee) => {
          _g(pe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Q(Dt, (oe) => {
      n(X) === "filters" ? oe(Y) : n(X) === "sort" ? oe(Z, 1) : n(X) === "stacks" ? oe(Me, 2) : n(X) === "zoom" && oe(Fe, 3);
    });
  }
  B(
    (oe, pe) => {
      ue(We, "aria-busy", f()), Ue = Ye(We, 1, "svelte-cmxzsd", null, Ue, { loading: f() }), j(rt, oe), j(st, pe), ct = Ye(Ze, 1, "glass pill svelte-cmxzsd", null, ct, { picking: n(fe) });
    },
    [
      () => g() ? Pr(g().day, "short") : n(V) === null ? "…" : $(n(V), "photo"),
      () => [
        g() ? n(V) !== null && $(n(V), "photo") : n(xe),
        n(Be) > 0 && $(n(Be), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, Xe), Tt();
}
Pt(["click"]);
const Yg = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], ni = "That photo is no longer in the library.", ri = "The file for that photo is not where it should be.", Ug = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ni,
  "/api/reveal 404": ni,
  "/api/reveal 403": ri,
  "/api/reveal 409": ri
};
function Kg(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Yg.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ug[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Wg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Gg(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Wg } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Xg(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, m = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, E = (m - p) * f, R = (w - x) * g, A = t.width / r.width, N = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + R * R)) : o,
    easing: l,
    css: (L, H) => {
      var q = H * E, I = H * R, C = L + H * A, G = L + H * N;
      return `transform: ${c} translate(${q}px, ${I}px) scale(${C}, ${G});`;
    }
  };
}
function Xg(e) {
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
function Vg(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Zg(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Jg(e) {
  return { action: "remove", photos: [e.s] };
}
function Qg(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function $g(e) {
  return e?.endsWith("-alone") ?? !1;
}
const ep = 25;
function ai(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = lo(o) * r;
    s + Vt + l > t && (a.push([]), s = -Vt), a.at(-1).push(l), s += Vt + l;
  }
  return a;
}
function si(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(lo)));
  const o = (d) => {
    const v = ai(e, t, d).length;
    return v * d + Vt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < ep && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ai(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + Vt * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Vt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const m = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Vt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Vt, m;
    });
  });
}
function oi(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function tp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Is = [768, 1536], np = 0.9, Nn = globalThis.document?.documentElement.dataset.hosted !== void 0, $o = (e, t = Nn) => t ? `/p/384/${e}` : `/t/${e}.webp`, rp = (e, t = Nn) => t ? `/p/160/${e}` : `/t/${e}.webp`, ra = (e) => Is.find((t) => e * np <= t) ?? Is[Is.length - 1], Js = (e, t = 1 / 0, r = Nn) => r ? `/p/${ra(t)}/${e}` : `/${ra(t) === Is[0] ? "m" : "d"}/${e}.webp`, ko = (e) => {
  var t = ap();
  k(e, t);
};
var ap = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), sp = /* @__PURE__ */ z('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), op = /* @__PURE__ */ z('<button class="picture svelte-5g1i2z" type="button"><!></button>'), lp = /* @__PURE__ */ z('<div class="picture svelte-5g1i2z"><!></div>'), ip = /* @__PURE__ */ z('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), cp = /* @__PURE__ */ z('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), up = /* @__PURE__ */ z('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), dp = /* @__PURE__ */ z("<div><!> <!></div>"), fp = /* @__PURE__ */ z('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), hp = /* @__PURE__ */ z('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), vp = /* @__PURE__ */ z('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), gp = /* @__PURE__ */ z('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), pp = /* @__PURE__ */ z('<button class="reset svelte-5g1i2z" type="button"> </button>'), mp = /* @__PURE__ */ z('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function _p(e, t) {
  Et(t, !0);
  const r = (ie, De = St, Ge = St) => {
    var ht = sp(), ge = Qe(ht), Ut = _(ge, 2);
    let Fn;
    B(
      (or, wr, Pn) => {
        ue(ge, "src", or), ue(Ut, "src", wr), ue(Ut, "decoding", n(V) >= 0 ? "sync" : "async"), Fn = Ye(Ut, 1, "svelte-5g1i2z", null, Fn, Pn);
      },
      [
        () => $o(De().s),
        () => Js(De().s, Math.max(Ge().w, Ge().h) * devicePixelRatio),
        () => ({ loaded: n(X).has(De().id) })
      ]
    ), Lt("load", Ut, () => y(X, new Set(n(X)).add(De().id), !0)), k(ie, ht);
  };
  let a = te(t, "frames", 19, () => []), s = te(t, "cover", 3, null), o = te(t, "origin", 3, null), l = te(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = te(t, "caption", 3, async () => null), c = te(t, "onsameday", 3, null), u = te(t, "name", 3, null), d = te(t, "onfix", 3, () => {
  }), v = te(t, "fixing", 3, !1), f = te(t, "still", 3, !1), g = te(t, "back", 3, !1), m = te(t, "forward", 3, !1), w = te(t, "onstep", 3, () => {
  }), p = te(t, "onreveal", 3, null), x = te(t, "onclose", 3, () => {
  }), E = /* @__PURE__ */ ne(Rt(document.documentElement.clientWidth)), R = /* @__PURE__ */ ne(Rt(document.documentElement.clientHeight));
  const A = 84, N = 44, L = /* @__PURE__ */ F(() => n(E) < 640), H = /* @__PURE__ */ F(() => n(L) ? 64 : 28), q = /* @__PURE__ */ F(() => n(L) ? 12 : 72), I = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(I) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => a().findIndex((ie) => ie.id === s()));
  let D = /* @__PURE__ */ ne(null), X = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Set()));
  const U = /* @__PURE__ */ F(() => Math.max(0, n(E) - n(q) * 2)), Se = /* @__PURE__ */ F(() => Math.max(0, n(R) - n(H) - A)), re = /* @__PURE__ */ F(() => si(a(), n(U), n(Se)));
  let we = /* @__PURE__ */ ne(null);
  const V = /* @__PURE__ */ F(() => tp(a(), n(we))), Be = /* @__PURE__ */ F(() => n(re).map((ie, De) => De === n(V) ? si([a()[De]], n(U), n(Se))[0] : ie)), ze = /* @__PURE__ */ F(() => n(V) >= 0 ? `${n(V) + 1} of ${a().length}` : `${a().length} photos`), he = /* @__PURE__ */ F(() => a()[n(V) >= 0 ? n(V) : Math.max(0, n(G))]);
  function fe(ie, De, Ge) {
    const ht = ie.id === s() || Ge === n(V) ? o() : l().get(ie.id);
    return ht ? oi(
      {
        x: ht.left - n(q),
        y: ht.top - n(ye) - n(H),
        w: ht.width,
        h: ht.height
      },
      De
    ) : null;
  }
  let $ = window.scrollY, ye = /* @__PURE__ */ ne(0);
  zt(() => {
    o(), $ = window.scrollY;
  });
  let _e = /* @__PURE__ */ ne(null);
  const Te = /* @__PURE__ */ F(() => n(he)?.id);
  zt(() => {
    const ie = n(Te);
    let De = !0;
    const Ge = setTimeout(
      async () => {
        const ht = await i()(ie);
        De && y(_e, ht, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(Ge);
    };
  });
  const Re = 220, xe = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ae = /* @__PURE__ */ ne(null), Ne = null, ae = 0;
  const Oe = (ie) => n(D)?.querySelectorAll(".frame")[ie];
  function Xe() {
    Ne?.cancel(), Ne = null, y(Ae, null);
  }
  async function ot(ie, De) {
    const Ge = n(D).querySelector(".frames").getBoundingClientRect(), ht = Oe(ie).getBoundingClientRect();
    if (Xe(), y(we, De, !0), $e() || (y(Ae, a()[ie].id, !0), await Kr(), !n(
      D
      // closed meanwhile
    ))) return;
    const ge = {
      x: ht.left - Ge.left,
      y: ht.top - Ge.top,
      w: ht.width,
      h: ht.height
    }, Ut = Oe(ie)?.animate({ transform: [oi(ge, n(Be)[ie]) ?? "none", "none"] }, {
      duration: Re,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ut) return Xe();
    Ne = Ut, Ut.onfinish = () => Ne === Ut && Xe();
  }
  let We = !1;
  function Ue(ie, De) {
    n(Ze) || (We = De, ot(ie, { id: a()[ie].id, at: ie }), n(D).focus({ preventScroll: !0 }));
  }
  async function rt() {
    const ie = n(V);
    await ot(ie, null), We && n(D) && Oe(ie)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function at(ie) {
    const De = n(V) + ie;
    De < 0 || De >= a().length || (Xe(), y(we, { id: a()[De].id, at: De }, !0));
  }
  zt(() => {
    n(V), a().length < 2 && y(we, null), Kr().then(() => {
      document.activeElement === document.body && n(D)?.focus({ preventScroll: !0 });
    });
  });
  const st = 1600;
  let ut = /* @__PURE__ */ ne(!1), bt = 0;
  function Ce() {
    y(ut, !1), clearTimeout(bt), bt = setTimeout(() => y(ut, !0), st);
  }
  const je = 220;
  let Ze = /* @__PURE__ */ ne(!1), ct = 0;
  function et() {
    n(Ze) || (Xe(), y(ye, window.scrollY - $), y(Ze, !0), ct = setTimeout(x(), je));
  }
  function Je(ie, De = !1) {
    if (n(Ze)) return;
    if (n(V) < 0) {
      w()(ie, De);
      return;
    }
    const Ge = performance.now();
    De && Ge - ae < xe || (ae = Ge, at(ie));
  }
  function nt(ie) {
    const De = [...n(D).querySelectorAll("button:not(:disabled)")].filter((ge) => ge.checkVisibility({ visibilityProperty: !0 })), Ge = De.indexOf(document.activeElement), ht = Ge >= 0 || document.activeElement === n(D);
    (ie.shiftKey ? Ge > 0 : ht && Ge < De.length - 1) || (ie.preventDefault(), De.at(ie.shiftKey ? -1 : 0)?.focus());
  }
  function ft(ie) {
    if (!(ie.altKey || ie.ctrlKey || ie.metaKey)) {
      if (ie.key === "Tab") {
        nt(ie);
        return;
      }
      if (ie.key === "Escape") {
        n(V) >= 0 && !n(Ze) ? rt() : et();
        return;
      }
      if ((ie.key === "Enter" || ie.key === " ") && ie.target === n(D)) {
        if (ie.preventDefault(), ie.repeat || !n(I)) return;
        n(V) >= 0 ? rt() : Ue(Math.max(0, n(G)), !1);
        return;
      }
      ie.key !== "ArrowLeft" && ie.key !== "ArrowRight" || (ie.preventDefault(), Je(ie.key === "ArrowLeft" ? -1 : 1, ie.repeat));
    }
  }
  function Dt(ie) {
    ie.button !== 0 || !n(D).contains(ie.target) || ie.target.closest(".frame, .lane, .actions") || et();
  }
  bn(() => (n(D)?.focus(), Ce(), () => {
    Ne?.cancel(), clearTimeout(bt), clearTimeout(ct);
  }));
  var Y = mp();
  Lt("keydown", sn, ft), Lt("pointerdown", sn, Dt), Lt("pointermove", sn, Ce);
  let Z;
  Ct(Y, "", {}, { "--leave": "220ms" });
  var Me = h(Y);
  let Fe, oe;
  gt(Me, 31, a, (ie) => ie.id, (ie, De, Ge) => {
    var ht = dp();
    let ge, Ut;
    var Fn = h(ht);
    {
      var or = (vn) => {
        var Xt = op(), Jn = h(Xt);
        r(Jn, () => n(De), () => n(Be)[n(Ge)]), B(() => ue(Xt, "aria-label", n(Ge) === n(V) ? "Back to the whole stack" : `Enlarge photo ${n(Ge) + 1} of ${a().length}${n(Ge) === n(G) ? ", the cover" : ""}`)), J("click", Xt, (Cn) => n(Ge) === n(V) ? rt() : Ue(n(Ge), Cn.detail === 0)), k(vn, Xt);
      }, wr = (vn) => {
        var Xt = lp(), Jn = h(Xt);
        r(Jn, () => n(De), () => n(Be)[n(Ge)]), k(vn, Xt);
      };
      Q(Fn, (vn) => {
        n(I) ? vn(or) : vn(wr, -1);
      });
    }
    var Pn = _(Fn, 2);
    {
      var Gr = (vn) => {
        var Xt = up();
        let Jn;
        var Cn = h(Xt);
        {
          var Xr = (lr) => {
            var jn = ip(), Vr = h(jn);
            ko(Vr), k(lr, jn);
          }, Ba = (lr) => {
            var jn = cp(), Vr = h(jn);
            ko(Vr), J("click", jn, () => d()("cover", n(De))), k(lr, jn);
          };
          Q(Cn, (lr) => {
            n(Ge) === n(G) ? lr(Xr) : lr(Ba, -1);
          });
        }
        var qa = _(Cn, 2);
        B(() => Jn = Ye(Xt, 1, "tools svelte-5g1i2z", null, Jn, {
          small: n(Be)[n(Ge)].w < 264,
          tiny: n(Be)[n(Ge)].w < 130
        })), J("click", qa, () => d()("remove", n(De))), k(vn, Xt);
      };
      Q(Pn, (vn) => {
        n(I) && u() && vn(Gr);
      });
    }
    B(
      (vn, Xt) => {
        ge = Ye(ht, 1, "frame svelte-5g1i2z", null, ge, vn), Ut = Ct(ht, "", Ut, Xt);
      },
      [
        () => ({
          cover: n(Ge) === n(G),
          large: n(Ge) === n(V),
          top: n(De).id === n(Ae),
          flies: n(Ge) === n(G) || l().has(n(De).id) || n(Ze) && n(Ge) === n(V)
        }),
        () => ({
          left: `${n(Be)[n(Ge)].x ?? ""}px`,
          top: `${n(Be)[n(Ge)].y ?? ""}px`,
          width: `${n(Be)[n(Ge)].w ?? ""}px`,
          height: `${n(Be)[n(Ge)].h ?? ""}px`,
          "--flight": fe(n(De), n(Be)[n(Ge)], n(Ge))
        })
      ]
    ), Dd(ht, () => Gg, () => ({ duration: n(V) >= 0 || $e() ? 0 : 220 })), k(ie, ht);
  });
  var pe = _(Me, 2);
  let Ee;
  var T = h(pe);
  {
    var ee = (ie) => {
      var De = fp(), Ge = h(De);
      B(() => j(Ge, n(ze))), k(ie, De);
    };
    Q(T, (ie) => {
      n(I) && ie(ee);
    });
  }
  var K = _(T, 2), se = h(K), me = _(K, 2);
  {
    var ve = (ie) => {
      var De = hp(), Ge = Qe(De);
      let ht;
      var ge = h(Ge);
      ko(ge);
      var Ut = _(ge, 1, !0), Fn = _(Ge, 2), or = h(Fn);
      B(() => {
        ht = Ye(Ge, 1, "crown svelte-5g1i2z", null, ht, { on: n(V) === n(G) }), ue(Ge, "aria-disabled", n(V) === n(G)), j(Ut, n(V) === n(G) ? "Cover" : "Make cover"), j(or, n(L) ? "Take out" : "Take out of stack");
      }), J("click", Ge, () => n(V) !== n(G) && d()("cover", n(he))), J("click", Fn, () => d()("remove", n(he))), k(ie, De);
    }, de = (ie) => {
      var De = vp(), Ge = _(h(De)), ht = h(Ge);
      B(
        (ge) => {
          De.disabled = !n(_e)?.day, j(ht, ge);
        },
        [() => n(_e)?.day ? vt(n(_e).count) : ""]
      ), J("click", De, () => c()(s())), k(ie, De);
    };
    Q(me, (ie) => {
      n(V) >= 0 && u() ? ie(ve) : c() && ie(de, 1);
    });
  }
  var ke = _(me, 2);
  {
    var Pe = (ie) => {
      var De = gp();
      B(() => ue(De, "title", n(I) && n(V) < 0 ? "Show the cover in its folder" : null)), J("click", De, () => p()(n(he))), k(ie, De);
    };
    Q(ke, (ie) => {
      p() && !(n(L) && n(V) >= 0) && ie(Pe);
    });
  }
  var qe = _(ke, 2);
  {
    var He = (ie) => {
      var De = pp(), Ge = h(De);
      B(() => j(Ge, n(I) ? "Reset stack" : "Put back in stack")), J("click", De, () => d()("reset")), k(ie, De);
    }, Ke = /* @__PURE__ */ F(() => n(V) < 0 && u() && (n(I) || $g(u())));
    Q(qe, (ie) => {
      n(Ke) && ie(He);
    });
  }
  Zt(pe, (ie) => Jt?.(ie));
  var Ie = _(pe, 2);
  let lt, wt;
  var kt = h(Ie);
  Zt(kt, (ie) => Jt?.(ie));
  var Ot = _(Ie, 2);
  let Yt, on;
  var Qt = h(Ot);
  Zt(Qt, (ie) => Jt?.(ie));
  var jt = _(Ot, 2);
  let Ft;
  var $t = h(jt);
  Zt($t, (ie) => Jt?.(ie)), _n(Y, (ie) => y(D, ie), () => n(D)), B(
    (ie) => {
      Z = Ye(Y, 1, "glass pane svelte-5g1i2z", null, Z, {
        resting: n(ut),
        leaving: n(Ze),
        still: f(),
        fixing: v()
      }), ue(Y, "aria-label", n(C)), Fe = Ye(Me, 1, "frames svelte-5g1i2z", null, Fe, { one: n(V) >= 0, moving: n(Ae) !== null }), oe = Ct(Me, "", oe, { inset: `${n(H) ?? ""}px ${n(q) ?? ""}px 84px` }), Ee = Ye(pe, 1, "glass actions svelte-5g1i2z", null, Ee, { narrow: n(L) }), j(se, ie), lt = Ye(Ie, 1, "lane svelte-5g1i2z", null, lt, { narrow: n(L) }), wt = Ct(Ie, "", wt, {
        width: "44px",
        left: `${(n(L) ? n(q) : (n(q) - N) / 2) ?? ""}px`
      }), ue(kt, "title", `${n(V) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(kt, "aria-label", n(V) >= 0 ? "Previous in this stack" : "Previous"), kt.disabled = n(V) >= 0 ? n(V) === 0 : !g(), Yt = Ye(Ot, 1, "lane svelte-5g1i2z", null, Yt, { narrow: n(L) }), on = Ct(Ot, "", on, {
        width: "44px",
        right: `${(n(L) ? n(q) : (n(q) - N) / 2) ?? ""}px`
      }), ue(Qt, "title", `${n(V) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Qt, "aria-label", n(V) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = n(V) >= 0 ? n(V) === a().length - 1 : !m(), Ft = Ct(jt, "", Ft, {
        width: "44px",
        right: `${(n(L) ? n(q) : (n(q) - N) / 2) ?? ""}px`
      }), ue($t, "title", n(V) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(_e)?.day ? Pr(n(_e).day, n(L) ? "short" : "long") : ""
    ]
  ), J("click", kt, () => Je(-1)), J("click", Qt, () => Je(1)), J("click", $t, et), Wr(Y, "clientWidth", (ie) => y(E, ie)), Wr(Y, "clientHeight", (ie) => y(R, ie)), k(e, Y), Tt();
}
Pt(["click"]);
var bp = /* @__PURE__ */ z('<span class="err svelte-uzy12d"> </span>'), wp = /* @__PURE__ */ z('<span class="muted svelte-uzy12d"> </span>'), yp = /* @__PURE__ */ z(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), xp = /* @__PURE__ */ z('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function kp(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne(!1), s = /* @__PURE__ */ ne(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Ht.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = xp(), i = h(l), c = h(i), u = _(i, 2);
  {
    var d = (f) => {
      var g = bp(), m = h(g);
      B(() => j(m, n(s))), k(f, g);
    }, v = (f) => {
      var g = Gn(), m = Qe(g);
      {
        var w = (x) => {
          var E = wp(), R = h(E);
          B(
            (A) => j(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, E);
        }, p = (x) => {
          var E = yp(), R = h(E), A = h(R), N = _(R, 2), L = h(N);
          B(
            (H) => {
              j(A, H), j(L, n(r).command);
            },
            [() => vt(n(r).worklist)]
          ), k(x, E);
        };
        Q(m, (x) => {
          n(r).worklist === 0 ? x(w) : x(p, -1);
        });
      }
      k(f, g);
    };
    Q(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  B(() => {
    i.disabled = n(a), j(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), k(e, l), Tt();
}
Pt(["click"]);
var Sp = /* @__PURE__ */ z("<button> </button>"), Mp = /* @__PURE__ */ z('<p class="bad svelte-1xjbga"> </p>'), Ep = /* @__PURE__ */ z('<p class="muted svelte-1xjbga"> </p>'), Tp = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Ap = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Rp = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), zp = /* @__PURE__ */ z('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Pp = /* @__PURE__ */ z('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Cp = /* @__PURE__ */ z(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Lp = /* @__PURE__ */ z('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Op(e, t) {
  Et(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(null), l = /* @__PURE__ */ ne(null), i = /* @__PURE__ */ ne(null);
  const c = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find(($) => $.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const $ = await Ht.rebuildStatus();
      y(a, $, !0), y(o, null), $.state === "done" && $.started_at !== n(i) && (y(i, $.started_at, !0), t.oncomplete?.());
    } catch ($) {
      y(o, String($), !0);
    }
  }
  bn(() => {
    v();
  }), zt(() => {
    if (!n(c)) return;
    const $ = setInterval(v, 700);
    return () => clearInterval($);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Ht.rebuild(), !0);
    } catch ($) {
      y(o, String($), !0);
    }
  }
  var g = Lp(), m = Qe(g), w = h(m), p = h(w), x = _(w, 2);
  {
    var E = ($) => {
      var ye = Sp();
      let _e;
      var Te = h(ye);
      B(() => {
        _e = Ye(ye, 1, "link svelte-1xjbga", null, _e, { bad: n(a).state === "failed" }), j(Te, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", ye, () => y(s, !0)), k($, ye);
    };
    Q(x, ($) => {
      n(a) && n(a).state !== "idle" && $(E);
    });
  }
  var R = _(m, 2), A = h(R), N = h(A), L = h(N), H = _(N, 2);
  {
    var q = ($) => {
      var ye = Mp(), _e = h(ye);
      B(() => j(_e, n(o))), k($, ye);
    };
    Q(H, ($) => {
      n(o) && $(q);
    });
  }
  var I = _(H, 2), C = h(I);
  {
    var G = ($) => {
      var ye = dn();
      B(() => j(ye, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k($, ye);
    }, D = ($) => {
      var ye = dn("The grid now matches your rules.");
      k($, ye);
    }, X = ($) => {
      var ye = dn("This can take a few minutes. You can close this and it carries on.");
      k($, ye);
    };
    Q(C, ($) => {
      n(a)?.state === "failed" ? $(G) : n(a)?.state === "done" ? $(D, 1) : n(c) && $(X, 2);
    });
  }
  var U = _(I, 2);
  {
    var Se = ($) => {
      var ye = Ep(), _e = h(ye);
      B(() => j(_e, n(a).error)), k($, ye);
    };
    Q(U, ($) => {
      n(a)?.state === "failed" && $(Se);
    });
  }
  var re = _(U, 2);
  gt(re, 21, () => n(a)?.steps ?? [], er, ($, ye) => {
    var _e = Pp(), Te = h(_e), Re = h(Te), xe = h(Re);
    {
      var $e = (st) => {
        var ut = Tp();
        k(st, ut);
      }, Ae = (st) => {
        var ut = Ap();
        k(st, ut);
      }, Ne = (st) => {
        var ut = Rp();
        B(() => ue(ut, "r", n(ye).state === "running" ? 4 : 2)), k(st, ut);
      };
      Q(xe, (st) => {
        n(ye).state === "done" ? st($e) : n(ye).state === "failed" ? st(Ae, 1) : st(Ne, -1);
      });
    }
    var ae = _(Te, 2), Oe = h(ae), Xe = _(Oe), ot = h(Xe), We = _(ae, 2), Ue = h(We), rt = _(We, 2);
    {
      var at = (st) => {
        var ut = zp(), bt = _(h(ut), 2), Ce = h(bt);
        B(
          (je) => {
            ut.open = n(ye).state === "failed", j(Ce, je);
          },
          [() => n(ye).log.join(`
`)]
        ), k(st, ut);
      };
      Q(rt, (st) => {
        n(ye).log.length && st(at);
      });
    }
    B(() => {
      Ye(_e, 1, ao(n(ye).state), "svelte-1xjbga"), j(Oe, r[n(ye).name] ?? n(ye).name), j(ot, `, ${n(ye).state ?? ""}`), j(Ue, n(ye).seconds === null ? "" : n(ye).seconds + " s");
    }), k($, _e);
  });
  var we = _(re, 2);
  {
    var V = ($) => {
      var ye = Cp(), _e = _(h(ye), 6), Te = h(_e);
      B(() => j(Te, `python -m photolib.restore_state ${n(u) ?? ""}`)), k($, ye);
    };
    Q(we, ($) => {
      n(u) && $(V);
    });
  }
  var Be = _(we, 2), ze = h(Be), he = h(ze), fe = _(ze, 2);
  Gi(fe), _n(R, ($) => y(l, $), () => n(l)), B(() => {
    w.disabled = n(c), j(p, n(c) ? "Applying…" : "Apply to grid"), j(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(he, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", w, f), Lt("close", R, () => y(s, !1)), J("click", R, ($) => $.target === n(l) && y(s, !1)), J("click", fe, () => y(s, !1)), k(e, g), Tt();
}
Pt(["click"]);
var Np = /* @__PURE__ */ z('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), li = /* @__PURE__ */ z("<option> </option>"), Ip = /* @__PURE__ */ z('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Dp = /* @__PURE__ */ z('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Fp(e, t) {
  Et(t, !0);
  let r = te(t, "candidate", 3, null), a = te(t, "saving", 3, !1), s = te(t, "counts", 3, null), o = te(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ F(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, N = Dn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const L = `${vt(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${N})`;
    return A > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function w(A, N) {
    const L = { ...r(), [A]: N };
    if (A === "column") {
      const H = i[N] ?? ["="];
      H.includes(L.op) || (L.op = H[0]), L.value = d.has(N) ? 0 : "";
    }
    A === "op" && N === "is null" && (L.value = null), A === "value" && d.has(L.column) && (L.value = Number(N) || 0), t.onedit(L);
  }
  var p = Gn(), x = Qe(p);
  {
    var E = (A) => {
      var N = Np(), L = h(N), H = h(L), q = _(L, 2);
      B((I) => j(H, `Showing ${I ?? ""}.`), [() => Gs(r()).toLowerCase()]), J("click", q, function(...I) {
        t.onclear?.apply(this, I);
      }), k(A, N);
    }, R = (A) => {
      var N = Dp(), L = h(N), H = h(L), q = h(H);
      q.value = q.__value = "exclude";
      var I = _(q);
      I.value = I.__value = "include";
      var C;
      Es(H);
      var G = _(H, 2);
      gt(G, 21, () => l, er, (Ae, Ne) => {
        var ae = li(), Oe = h(ae), Xe = {};
        B(() => {
          j(Oe, c[n(Ne)]), Xe !== (Xe = n(Ne)) && (ae.value = (ae.__value = n(Ne)) ?? "");
        }), k(Ae, ae);
      });
      var D;
      Es(G);
      var X = _(G, 2);
      gt(X, 21, () => n(v), er, (Ae, Ne) => {
        var ae = li(), Oe = h(ae), Xe = {};
        B(() => {
          j(Oe, u[n(Ne)]), Xe !== (Xe = n(Ne)) && (ae.value = (ae.__value = n(Ne)) ?? "");
        }), k(Ae, ae);
      });
      var U;
      Es(X);
      var Se = _(X, 2);
      {
        var re = (Ae) => {
          var Ne = Ip();
          B(() => Br(Ne, r().value ?? "")), J("input", Ne, (ae) => w("value", ae.currentTarget.value)), k(Ae, Ne);
        };
        Q(Se, (Ae) => {
          n(f) && Ae(re);
        });
      }
      var we = _(Se, 2), V = h(we);
      V.value = V.__value = "end";
      var Be = _(V);
      Be.value = Be.__value = "0";
      var ze;
      Es(we);
      var he = _(L, 2), fe = h(he), $ = h(fe), ye = h($), _e = _($, 2), Te = h(_e), Re = _(fe, 2), xe = h(Re), $e = _(Re, 2);
      B(
        (Ae, Ne, ae) => {
          C !== (C = r().decision ?? "exclude") && (H.value = (H.__value = r().decision ?? "exclude") ?? "", rs(H, r().decision ?? "exclude")), D !== (D = r().column) && (G.value = (G.__value = r().column) ?? "", rs(G, r().column)), U !== (U = r().op) && (X.value = (X.__value = r().op) ?? "", rs(X, r().op)), ze !== (ze = Ae) && (we.value = (we.__value = Ae) ?? "", rs(we, Ae)), j(ye, n(m)), ue(_e, "title", Ne), j(Te, ae), Re.disabled = a(), j(xe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => rv(r()),
          () => Gs(r())
        ]
      ), J("change", H, (Ae) => w("decision", Ae.currentTarget.value)), J("change", G, (Ae) => w("column", Ae.currentTarget.value)), J("change", X, (Ae) => w("op", Ae.currentTarget.value)), J("change", we, (Ae) => w("at", Ae.currentTarget.value)), J("click", Re, function(...Ae) {
        t.onconfirm?.apply(this, Ae);
      }), J("click", $e, function(...Ae) {
        t.onclear?.apply(this, Ae);
      }), k(A, N);
    };
    Q(x, (A) => {
      r() && t.screen.rule === !1 ? A(E) : r() && A(R, 1);
    });
  }
  k(e, p), Tt();
}
Pt(["click", "change", "input"]);
var jp = /* @__PURE__ */ z('<span class="svelte-aof9c2"> </span>'), Bp = /* @__PURE__ */ z('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), qp = /* @__PURE__ */ z('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Hp = /* @__PURE__ */ z('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Yp(e, t) {
  Et(t, !0);
  let r = te(t, "rules", 19, () => []), a = te(t, "unmatched", 3, null), s = te(t, "busy", 3, !1);
  var o = Hp(), l = h(o), i = _(h(l));
  {
    var c = (w) => {
      var p = jp(), x = h(p);
      B(() => j(x, r().length)), k(w, p);
    };
    Q(i, (w) => {
      r().length && w(c);
    });
  }
  var u = _(l, 2), d = h(u), v = _(u, 2), f = h(v);
  gt(f, 19, r, (w) => w.id, (w, p, x) => {
    var E = Bp(), R = h(E), A = h(R), N = _(R, 2), L = h(N), H = _(N, 2);
    let q;
    var I = h(H), C = _(H, 2), G = h(C), D = _(C, 2), X = h(D), U = _(X, 2), Se = _(U, 2);
    B(
      (re, we, V) => {
        j(A, n(x) + 1), ue(N, "title", n(p).predicate), j(L, re), q = Ye(H, 1, "dec svelte-aof9c2", null, q, { exclude: n(p).decision === "exclude" }), j(I, n(p).decision === "exclude" ? "Exclude" : "Keep"), j(G, `${we ?? ""} files · ${V ?? ""}`), X.disabled = s() || n(x) === 0, ue(X, "aria-label", `Move rule ${n(x) + 1} up`), U.disabled = s() || n(x) === r().length - 1, ue(U, "aria-label", `Move rule ${n(x) + 1} down`), Se.disabled = s(), ue(Se, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Gs(n(p).term),
        () => vt(n(p).paths),
        () => Dn(n(p).bytes)
      ]
    ), J("click", X, () => t.onmove(n(p), n(x) - 1)), J("click", U, () => t.onmove(n(p), n(x) + 1)), J("click", Se, () => t.ondelete(n(p))), k(w, E);
  });
  var g = _(f, 2);
  {
    var m = (w) => {
      var p = qp(), x = _(h(p), 6), E = h(x);
      B((R, A) => j(E, `${R ?? ""} files · ${A ?? ""}`), [
        () => vt(a().paths),
        () => Dn(a().bytes)
      ]), k(w, p);
    };
    Q(g, (w) => {
      a() && w(m);
    });
  }
  B(() => j(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), Tt();
}
Pt(["click"]);
function Qs(e) {
  return e.k ?? e.s;
}
function xa(e) {
  const t = e.m ?? [e];
  return {
    key: Qs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Up(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Kp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Kp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function ii(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function So(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Wp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Gp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Zc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Zc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Xp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Gp(e) + `
` + r;
}
function Vp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, m = ga) {
      (!(u === a && d === s && f === o && g === l && m === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = m), e = c, !(a <= 0) && (r = Jo(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = pn(t, c, c);
      return u ? Rr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Jc(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = pn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => Zp({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function Jc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Zp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Jc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Cr(e[d], t, r, a)[s - e[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const m = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Cr(e[v], t, r, a).reduce(
    (x, E) => m(E) < m(x) ? E : x
  ).index, goal: g };
  function p(x) {
    return pn(e, x, x)[0];
  }
}
function Jp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: p }, x) => {
    if (!w) return;
    const E = w.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: w, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((w) => w.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: g, tall: u + (w === v ? 12 * c : 0), slots: Array(12).fill(null) }, x = w === v ? c : Math.max(0, u - c) / 12;
    for (const E of w.held) {
      const R = Number(E.day.slice(5, 7)) - 1, A = l ? 11 - R : R;
      p.slots[A] = { ...E, y: g + c + A * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Mo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Qp = /* @__PURE__ */ z("<b> </b>"), $p = /* @__PURE__ */ z("<div><span> </span> <!></div>"), e1 = /* @__PURE__ */ z('<div role="presentation" aria-hidden="true"></div>');
function t1(e, t) {
  Et(t, !0);
  let r = te(t, "months", 19, () => []), a = te(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ne(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ne(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ne(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ne(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ F(() => Jp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ F(() => n(f).rungs), m = /* @__PURE__ */ F(() => n(i) === null || !n(g).length ? null : Mo(n(f), n(i))), w = /* @__PURE__ */ F(() => {
    const G = Array.from({ length: 12 }, (D, X) => nf(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? G.reverse() : G;
  });
  zt(() => {
    const G = n(o)?.slice(0, 4);
    if (n(c) || !G) return;
    const D = setTimeout(() => y(d, G, !0), s);
    return () => clearTimeout(D);
  });
  let p = null;
  zt(() => {
    a() || !r().length || (p = null, nn(E));
  });
  function x({ day: G, top: D }) {
    window.scrollTo(0, D), p = { day: G, y: window.scrollY }, E();
  }
  function E() {
    p?.y !== window.scrollY && (p = null);
    const G = p ? p.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, G, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const R = (G) => Math.max(0, Math.min(n(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function A(G) {
    G.button !== 0 || !n(g).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), y(c, !0), y(i, R(G), !0), x(Mo(n(f), n(i))));
  }
  function N(G) {
    const D = n(i);
    y(i, R(G), !0), n(c) && n(i) !== D && x(Mo(n(f), n(i)));
  }
  function L(G) {
    y(c, !1), y(i, null), G.pointerType !== "mouse" && y(u, !1);
  }
  function H() {
    n(c) || (y(u, !1), y(i, null));
  }
  var q = e1();
  let I, C;
  gt(q, 21, () => r().length > 1 ? n(g) : [], (G) => G.year, (G, D) => {
    const X = /* @__PURE__ */ F(() => n(o)?.startsWith(n(D).year));
    var U = $p();
    let Se, re;
    var we = h(U);
    let V;
    var Be = h(we), ze = _(we, 2);
    gt(ze, 17, () => n(D).slots, er, (he, fe, $) => {
      var ye = Qp();
      let _e;
      Ct(ye, "", {}, { "--slot": $ + 1 });
      var Te = h(ye);
      B(
        (Re) => {
          _e = Ye(ye, 1, "svelte-13u5rpl", null, _e, Re), j(Te, n(fe) ? n(w)[$] : "");
        },
        [
          () => ({
            none: !n(fe),
            here: n(X) && n(fe)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(fe) && n(fe).day === n(m)?.day
          })
        ]
      ), k(he, ye);
    }), B(
      (he, fe) => {
        Se = Ye(U, 1, "rung svelte-13u5rpl", null, Se, { open: n(f).named && n(D).year === n(d) }), re = Ct(U, "", re, { "--y": `${n(D).y ?? ""}px` }), V = Ye(we, 1, "svelte-13u5rpl", null, V, he), j(Be, fe);
      },
      [
        () => ({
          here: n(X),
          aim: n(m)?.day.startsWith(n(D).year)
        }),
        () => n(D).year.slice(2)
      ]
    ), k(G, U);
  }), B(() => {
    I = Ye(q, 1, "edge svelte-13u5rpl", null, I, { using: n(u) }), ue(q, "hidden", a()), C = Ct(q, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Lt("pointerenter", q, () => y(u, !0)), J("pointerdown", q, A), J("pointermove", q, N), J("pointerup", q, L), Lt("pointercancel", q, L), Lt("pointerleave", q, H), Wr(q, "clientHeight", (G) => y(l, G)), k(e, q), Tt();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const n1 = 1.35, r1 = 1.55, a1 = 1.1, s1 = 25, o1 = 15;
function l1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? s1 : o1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function ci(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = xl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? r1 : n1));
  return r ? l.find((i) => s(r(i), r(e)) >= a1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const ui = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function i1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function c1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function u1(e, t, r, a) {
  const s = (w, p) => {
    const x = w.rows[p];
    return Cr(x, w.items, w.width, w.look).map(({ index: E, x: R, w: A, dy: N }) => ({
      index: E,
      x: R,
      y: x.top + N,
      w: A,
      h: x.height - N,
      top: x.top
    }));
  }, o = pn(e.rows, ...r), l = pn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = f1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, g = (w, [p, x]) => w.top + w.height >= p && w.top <= x;
  for (const [w, p] of u) {
    if (!g(e.rows[w], r) && !g(t.rows[p], a)) continue;
    const x = s(e, w), E = s(t, p), R = Math.max(x[0].index, E[0].index), A = Math.min(x[x.length - 1].index, E[E.length - 1].index), N = (L, H) => L[H - L[0].index];
    for (const L of x) {
      const { index: H } = L, q = H >= R && H <= A, I = H < R ? R : A, C = q ? N(E, H) : di(L, N(x, I), N(E, I));
      v.push({ index: H, a: L, b: C, only: q ? 0 : -1, fade: q || f(C) ? 0 : -1 });
    }
    for (const L of E) {
      const { index: H } = L;
      if (H >= R && H <= A) continue;
      const q = H < R ? R : A, I = di(L, N(E, q), N(x, q));
      v.push({ index: H, a: I, b: L, only: 1, fade: f(I) ? 0 : 1 });
    }
  }
  const m = (w, p, x, E, R) => {
    const [A, N] = $s(w.rows, i, c);
    for (let L = A; L <= N; L++) {
      if (E.has(L) || !g(w.rows[L], x)) continue;
      const H = h1(w, p, E, L);
      for (const q of s(w, L)) {
        const I = H(q);
        v.push({ index: q.index, a: R < 0 ? q : I, b: R < 0 ? I : q, only: R, fade: R });
      }
    }
  };
  return m(e, t, r, u, -1), m(t, e, a, d, 1), v;
}
function $s(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      e[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function d1(e, t, r) {
  let [a] = $s(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function f1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = $s(e, r, a), [c, u] = $s(t, r, a), d = [];
  for (let g = l, m = c; g <= i && m <= u; ) {
    const w = Math.min(e[g].to, t[m].to) - Math.max(e[g].from, t[m].from), p = Math.abs(e[g].top + e[g].height / 2 - s);
    w > 0 && d.push({ i: g, j: m, worth: w / (1 + 2 * p / o) }), e[g].to < t[m].to ? g++ : m++;
  }
  d.sort((g, m) => m.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: g, j: m } of d)
    v.has(g) || f.has(m) || (v.set(g, m), f.set(m, g));
  return { ofA: v, ofB: f };
}
function di(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function h1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const aa = 640, v1 = aa * aa / 2, Sr = 32, fi = 24, hi = 8, g1 = 3, p1 = 15e3, m1 = 2, _1 = 4, b1 = 80;
function w1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), w = 0, p = 0, x = 0, E = 0, R = !1, A = !1;
  function N(D) {
    if (!A) {
      v = D.slice(0, Sr * (R ? s.length : fi)), f = new Set(v);
      for (let X = v.length - 1; X >= 0; X--) {
        const U = o.get(v[X]);
        U !== void 0 && (o.delete(v[X]), o.set(v[X], U));
      }
      L();
    }
  }
  function L() {
    const D = performance.now();
    for (; !A && x < g1 && u.length < hi * 2; ) {
      const X = [];
      for (const U of v)
        if (!(o.has(U) || i.has(U) || D - (c.get(U) ?? -1 / 0) < p1) && X.push(U) === hi)
          break;
      if (!X.length) return;
      for (const U of X) i.add(U);
      H(X);
    }
  }
  async function H(D) {
    x++;
    try {
      const X = await fetch("/g?l=" + D.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const U = new Uint8Array(await X.arrayBuffer());
      let Se = D.length;
      D.forEach((re, we) => {
        if (U[we] !== 1) {
          c.set(re, performance.now()), i.delete(re);
          return;
        }
        u.push({ hash: re, data: U.subarray(Se, Se += v1) });
      });
    } catch {
      for (const X of D)
        c.set(X, performance.now()), i.delete(X);
    }
    x--, !A && (u.length && !E && (E = requestAnimationFrame(C)), L());
  }
  function q() {
    for (; !R; ) I();
    if (l.length) return l.pop();
    for (const [D, X] of o)
      if (!(f.has(D) || g.has(D)))
        return o.delete(D), X;
    return null;
  }
  function I() {
    const D = e.createTexture();
    if (e.bindTexture(a, D), e.texStorage3D(a, 1, t, aa, aa, Sr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(D), R = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const X = s.push(D) * Sr - Sr;
    for (let U = Sr - 1; U >= 0; U--) l.push(X + U);
    R = s.length === fi;
  }
  function C() {
    if (E = 0, A) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < _1 && performance.now() < D; ) {
      for (let X = 0; X < m1 && u.length; ) {
        const { hash: U, data: Se } = u.shift();
        if (i.delete(U), !f.has(U)) continue;
        const re = q();
        if (re === null) {
          c.set(U, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(re / Sr)]), e.compressedTexSubImage3D(a, 0, 0, 0, re % Sr, aa, aa, 1, t, Se), o.set(U, re), m.add(U), X++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (E = requestAnimationFrame(C)), m.size && !p && (p = setTimeout(G, Math.max(0, w + b1 - performance.now()))), L();
  }
  function G() {
    p = 0, w = performance.now();
    const D = m;
    m = /* @__PURE__ */ new Set(), r(D);
  }
  return {
    SIDE: aa,
    want: N,
    /** Where a photograph's is, or null. */
    find(D) {
      const X = o.get(D);
      return X === void 0 ? null : { texture: s[Math.floor(X / Sr)], layer: X % Sr };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      A = !0, cancelAnimationFrame(E), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const qr = 256, vi = qr * qr / 2, y1 = 0.9, ka = 256, x1 = 128, k1 = 64, gi = 2, S1 = 2, M1 = 5e3, E1 = 8, T1 = 16, A1 = 4, R1 = 5, pi = 1, mi = [4, 4, 4, 4, 3, 2], Eo = 21, z1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, P1 = 12, C1 = `#version 300 es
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
}`, L1 = `#version 300 es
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
uniform highp float side; // of the pictures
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
  highp float most = max(length(across), length(down)) * side;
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
function _i(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function bi(e, t, { x: r, y: a, w: s, h: o }) {
  return Wc(e, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const el = (e) => e > qr * y1;
function O1(e, t, r, a, s) {
  const o = s ? r - t * (1 + pi) : t * pi;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function N1(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, C1], [e.FRAGMENT_SHADER, L1]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function I1(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? N1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, m = !1, w = !1;
  a.useProgram(o);
  const p = (Ce) => a.getUniformLocation(o, Ce), x = p("size"), E = p("from"), R = p("to"), A = p("turn"), N = p("spread"), L = p("side"), H = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, H);
  for (const Ce of mi.keys())
    a.enableVertexAttribArray(Ce), a.vertexAttribDivisor(Ce, 1);
  a.enable(a.BLEND);
  const q = w1(a, l, (Ce) => {
    for (const je of Ce) xe.has(je) && (Ae = !0);
    Ae && t.arrived();
  }), I = [];
  let C = 0, G = !1, D = 0, X = 0;
  function U() {
    for (; !w && !m && !G && C < gi && C + I.length < gi + S1; ) {
      const Ce = t.next(k1);
      if (!Ce.length) break;
      for (const je of Ce) d.add(je);
      re(Ce);
    }
    w || C || I.length || (v.size && !m && !X && D < E1 && (X = setTimeout(Se, M1 * 2 ** Math.min(D++, 4))), t.idle());
  }
  function Se() {
    clearTimeout(X), X = 0, G = !1;
    for (const Ce of v) d.delete(Ce);
    v.clear(), U();
  }
  async function re(Ce) {
    C++;
    try {
      const je = await fetch("/g?s=" + Ce.join("."));
      if (!je.ok) throw new Error(String(je.status));
      const Ze = new Uint8Array(await je.arrayBuffer()), ct = Ce.filter((et, Je) => Ze[Je] === 1);
      ct.length && (I.push({ hashes: ct, data: Ze.subarray(Ce.length) }), D = 0), Ce.forEach((et, Je) => Ze[Je] === 1 || v.add(et));
    } catch {
      for (const je of Ce) v.add(je);
      G = !0;
    }
    C--, !w && (I.length && Be(), U());
  }
  const we = [];
  let V = 0;
  function Be() {
    !V && !w && (V = requestAnimationFrame(ze));
  }
  function ze() {
    if (V = 0, w) return;
    for (; we.length && a.getSyncParameter(we[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(we.shift());
    const Ce = performance.now() + 2;
    let je = !1;
    for (; I.length && !m && we.length < A1 && performance.now() < Ce; ) {
      const Ze = I[0], ct = g % ka;
      if (ct === 0 && !he()) break;
      const et = Math.min(T1, Ze.hashes.length, ka - ct);
      a.bindTexture(i, f[Math.floor(g / ka)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ct,
        qr,
        qr,
        et,
        l,
        Ze.data.subarray(0, et * vi)
      );
      for (const Je of Ze.hashes.splice(0, et))
        u.set(Je, g++), Re.has(Je) && (Ae = !0);
      Ze.data = Ze.data.subarray(et * vi), Ze.hashes.length || I.shift(), we.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), je = !0;
    }
    m && (I.length = 0), je && t.arrived(), I.length && Be(), U();
  }
  function he() {
    if (f.length >= x1)
      return m = !0, !1;
    const Ce = a.createTexture();
    return a.bindTexture(i, Ce), a.texStorage3D(i, 1, l, qr, qr, ka), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Ce), m = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Ce), !0);
  }
  let fe = 0, $ = 0, ye = 0, _e = 0, Te = !0;
  const Re = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set();
  let $e = /* @__PURE__ */ new Set(), Ae = !1, Ne = "";
  function ae() {
    const Ce = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ce === Ne && !Te) return !1;
    Ne = Ce;
    const { rim: je, ink: Ze, drops: ct, shine: et, dim: Je } = z1[Ne];
    return a.uniform1f(p("px"), _e), a.uniform4fv(p("rim"), je), a.uniform3fv(p("shadow"), Ze), a.uniform3fv(p("drops"), ct), a.uniform1f(p("shine"), et), a.uniform1f(p("dim"), Je), !0;
  }
  function Oe(Ce, je, Ze) {
    je === $ && Ce === ye && Ze === _e || ($ = je, ye = Ce, _e = Ze, r.width = Math.round(Ce * Ze), r.height = Math.round(je * Ze), r.style.width = Ce + "px", r.style.height = je + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Te = !0);
  }
  function Xe({ rows: Ce, items: je, width: Ze, look: ct, top: et, upward: Je, vh: nt, whole: ft, between: Dt }) {
    if (w || Ze <= 0) return;
    const Y = window.devicePixelRatio || 1, Z = Math.min(nt * R1, Math.ceil(ft), Math.floor(c / Y));
    if (r.hidden = Z <= 0, r.hidden) return;
    Oe(Ze, Z, Y), ae() && (Te = !0);
    const Me = O1(et, nt, $, ft, Je), Fe = et - fe < nt * (Je ? 2 : 0.25) && fe > 0 || fe + $ - et - nt < nt * (Je ? 0.25 : 2) && fe + $ < ft;
    if (!Te && (!Fe || Me === fe)) return;
    Te = !1, fe = Me, r.style.transform = "translateY(" + fe + "px)";
    const oe = [], pe = Dt(fe, fe + $);
    for (let T = pe ? pe[0] : 0; pe && T <= pe[1]; T++) {
      const { top: ee, height: K } = Ce[T];
      for (const { index: se, x: me, w: ve, dy: de } of Cr(Ce[T], je, Ze, ct)) {
        const ke = { x: me, y: ee + de, w: ve, h: K - de };
        oe.push({ index: se, a: ke, b: ke, fade: 0 });
      }
    }
    const Ee = ot(oe, je, ct, fe, fe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, H), a.bufferData(a.ARRAY_BUFFER, Ee.data, a.STREAM_DRAW), We(Ee);
  }
  function ot(Ce, je, Ze, ct, et) {
    const Je = _e;
    Re.clear(), xe.clear(), $e = /* @__PURE__ */ new Set(), Ae = !1;
    const nt = [[], []];
    let ft = 0;
    const Dt = (Fe, oe, pe, Ee, T, ee, K) => {
      let se = u.get(Fe.s);
      se === void 0 && (Re.add(Fe.s), se = u.get(oe.s), Fe = oe);
      let me = se === void 0 ? null : f[Math.floor(se / ka)], ve = se === void 0 ? -1 : se % ka;
      const de = el(Math.max(Ee.w, Ee.h, T.w, T.h) * Je);
      if (ee <= 0 && (de || se === void 0)) {
        const lt = q.find(Fe.s);
        lt && ({ texture: me, layer: ve } = lt), de && (lt ? $e : xe).add(Fe.s);
      }
      const [ke, Pe] = _i(Fe, Ee.w, Ee.h), [qe, He] = Ee === T ? [ke, Pe] : _i(Fe, T.w, T.h), Ke = nt[K ? 0 : 1][Math.max(0, ee)] ??= /* @__PURE__ */ new Map();
      let Ie = Ke.get(me);
      Ie || Ke.set(me, Ie = []), Ie.push(
        Ee.x * Je,
        (Ee.y - ct) * Je,
        Ee.w * Je,
        Ee.h * Je,
        T.x * Je,
        (T.y - et) * Je,
        T.w * Je,
        T.h * Je,
        ke,
        Pe,
        qe,
        He,
        ve,
        (ee < 0 ? 3 : 5) * Je,
        ee,
        K,
        pe[0],
        pe[1],
        pe[2],
        Math.min(Ee.shown ?? Ee.h, Ee.h) * Je,
        Math.min(T.shown ?? T.h, T.h) * Je
      ), ft++;
    };
    for (const { index: Fe, a: oe, b: pe, fade: Ee } of Ce) {
      const T = je[Fe], ee = u.has(T.s) ? [0, 0, 0] : t.colour(T);
      if (!ee) {
        Re.add(T.s);
        continue;
      }
      const K = Qo(Ze, T);
      if (Dt(T, T, ee, oe, pe, K.length ? 0 : -1, Ee), !K.length) continue;
      const se = bi(Ze, K.length, oe), me = oe === pe ? se : bi(Ze, K.length, pe);
      K.forEach((ve, de) => Dt(ve, T, ee, se[de], me[de], de + 1, Ee));
    }
    for (const Fe of nt) Fe.reverse();
    const Y = new Float32Array(ft * Eo);
    let Z = 0;
    for (const Fe of nt.flat())
      for (const oe of Fe?.values() ?? [])
        Y.set(oe, Z), Z += oe.length;
    const Me = nt.map(
      (Fe) => Fe.filter(Boolean).map(
        (oe) => [...oe].map(([pe, Ee]) => ({ texture: pe, floats: Ee.length }))
      )
    );
    return { data: Y, passes: Me };
  }
  function We({ passes: Ce }) {
    let je = 0;
    for (const Ze of Ce)
      for (const ct of Ze) {
        Ze.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, P1 * _e), Ue(je, ct.reduce((et, { floats: Je }) => et + Je, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, 0);
        for (const { texture: et, floats: Je } of ct)
          a.bindTexture(i, et), a.uniform1f(L, f.includes(et) ? qr : q.SIDE), Ue(je, Je), je += Je;
      }
  }
  function Ue(Ce, je) {
    let Ze = Ce * 4;
    mi.forEach((ct, et) => {
      a.vertexAttribPointer(et, ct, a.FLOAT, !1, Eo * 4, Ze), Ze += ct * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, je / Eo);
  }
  const rt = a.createBuffer();
  let at = null;
  function st(Ce, je, Ze, { width: ct, top: et, vh: Je }) {
    if (w) return;
    const nt = window.devicePixelRatio || 1;
    r.hidden = !1, Oe(ct, Math.max($, Je), nt), (et < fe || et + Je > fe + $) && (fe = et < fe ? et : et + Je - $, r.style.transform = "translateY(" + fe + "px)"), ae(), Te = !0, a.bindBuffer(a.ARRAY_BUFFER, rt), (at?.near !== Ce.near || Ae) && (at = { near: Ce.near, set: ot(Ce.near, Ce.items, Ce.look, ...Ce.down) }, a.bufferData(a.ARRAY_BUFFER, at.set.data, a.STATIC_DRAW), q.pin($e)), a.uniform1f(E, (je[0] + et - fe) * nt), a.uniform1f(R, (je[1] + et - fe) * nt), a.uniform1f(A, Ze), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((fe + $ - et - Je) * nt), r.width, Math.ceil(Je * nt) + 1), We(at.set), a.disable(a.SCISSOR_TEST);
  }
  function ut() {
    at = null, q.pin(/* @__PURE__ */ new Set()), a.uniform1f(E, 0), a.uniform1f(A, 0), Te = !0;
  }
  function bt() {
    w = !0, clearTimeout(X), cancelAnimationFrame(V), I.length = 0, u.clear(), q.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (bt(), t.lost());
  }), e.prepend(r), {
    paint: Xe,
    glide: st,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ut,
    /** Whether a photograph's picture is here to draw. */
    has: (Ce) => u.has(Ce),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: q.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ce) => $e.has(Ce),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ce) => d.has(Ce),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, G ? Se() : U();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Te = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Ae && (Te = !0), Ae;
    },
    destroy() {
      bt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const wi = 2500, D1 = 6e4, yi = 2, F1 = 200, xi = 0.5, j1 = 2, B1 = 2, q1 = 3e3, H1 = 4, ki = 1, To = 2, Si = 4, Y1 = 3e7, Ao = 1.2, zs = 110, U1 = 40, K1 = 2200, Mi = 120, W1 = 450, G1 = 4, X1 = 80, Ei = 150, Ti = 4, Ai = 1, V1 = 200, en = /* @__PURE__ */ new WeakMap();
function Z1(e) {
  return en.get(e).photo.getBoundingClientRect();
}
function J1(e) {
  const { cards: t } = en.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Q1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, m = r.beside ?? !1, w = r.tall ?? ga, p = Ra(w), x = 0, E = null, R = null, A = null, N = null, L = !1, H = !1, q = 0, I = 0, C = 0, G = r.onState || (() => {
  }), D = !0, X = 0, U = !1, Se = !1, re = !1;
  function we(b) {
    if (q <= 0) return;
    const S = s.length, P = ge ? ge.began : p;
    if (v = Jo(s, a, v, q, b, f, g, m, P), s.length > S) {
      const O = s[s.length - 1];
      x = O.top + O.height + Vt;
      for (const W of s.slice(S)) o.push(...yo(W, a, q, f));
    }
    Be();
  }
  function V() {
    if (R === null || L || q <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, q / p), S = s.length ? x / s.length : p + Vt, P = Math.round((R - v) / b * S);
    return Math.max(0, Math.min(P, Y1 - x));
  }
  function Be() {
    e.style.height = x + V() + "px", t.style.top = Math.max(0, x - 1) + "px";
  }
  function ze() {
    return window.scrollY - e.offsetTop;
  }
  function he(b) {
    for (const W of [c, i])
      for (let ce = W.length - 1; ce >= 0; ce--)
        if (W[ce].classList.contains("stacked") === b) return W.splice(ce, 1)[0];
    const S = document.createElement("div");
    S.className = b ? "tile stacked" : "tile", S.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const O = document.createElement("img");
    return O.decoding = "async", O.draggable = !1, O.addEventListener("load", () => {
      en.get(S).thumbed = !0, ot(S);
    }), O.addEventListener("error", () => S.classList.add("missing")), P.appendChild(O), S.appendChild(P), en.set(S, { img: O, photo: P, cards: [], frames: [], sharp: null, coming: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(S), S;
  }
  function fe(b, S, P = !1) {
    const O = en.get(S);
    for (const W of [O.img, ...O.cards.map((ce) => ce.firstChild)])
      W.complete || W.removeAttribute("src");
    if (Xe(O), O.asked = O.thumbed = !1, S.classList.remove("loaded", "missing", "error", "found"), O.photo.style.backgroundImage = "", l.delete(b), O.kept = P && !S.contains(document.activeElement), O.kept) {
      c.push(S);
      return;
    }
    S.remove(), i.push(S);
  }
  function $(b) {
    const S = en.get(b);
    if (!S.asked) return;
    S.cards.slice(0, S.frames.length).every((O) => O.firstChild.complete) && b.classList.add("dealt");
  }
  function ye(b, S) {
    const P = en.get(b);
    for (; P.cards.length < S; ) {
      const O = document.createElement("div");
      O.className = "print", O.hidden = !0;
      const W = document.createElement("img");
      W.decoding = "async", W.draggable = !1, W.fetchPriority = "low", W.addEventListener("load", () => {
        O.classList.add("in"), $(b);
      }), W.addEventListener("error", () => $(b)), O.appendChild(W), b.insertBefore(O, b.firstChild), O.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(O);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function _e(b, S, P, O, W) {
    const ce = en.get(b);
    P.length && ye(b, P.length), b.classList.remove("dealt"), ce.frames = P, ce.w = O, ce.h = W;
    for (const be of ce.cards)
      be.hidden || (be.hidden = !0, be.className = "print");
    ce.tally && (ce.tally.firstChild.data = String(S.n));
  }
  function Te(b, S) {
    const P = Wc(f, b.frames.length, b.w, b.h);
    b.frames.forEach((O, W) => {
      const ce = b.cards[W];
      ce.dataset.id = String(O.id), ce.className = S ? "print" : "print prompt", ce.style.setProperty("--rest", at(P[W].rest)), ce.style.setProperty("--open", at(P[W].open)), ce.hidden = !1, ce.firstChild.src = rp(O.s);
    });
  }
  const Re = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Map();
  let $e = 0;
  const Ae = (b, S) => r.sharp && !Re.has(b.s) && Tv(b, S.w, S.h, devicePixelRatio);
  function Ne(b = ze()) {
    if (!r.sharp || !D || ge || d && je >= Ao) return;
    const S = window.innerHeight, P = d ? 0 : Math.min(S, je * Ei) * (U ? -1 : 1), O = [];
    for (const [W, ce] of l) {
      const be = en.get(ce), Ve = a[W];
      if (!be.edge && !Ae(Ve, be)) continue;
      const tt = be.y + be.h / 2 - b - S / 2, it = Math.abs(tt - P) - be.h / 2, Mt = Math.max(be.w, be.h) * devicePixelRatio;
      be.edge && it > S * 2 ? (Xe(be), ot(ce)) : ra(Mt) > be.edge && it < S && O.push({ el: ce, item: Ve, away: it, long: Mt });
    }
    O.sort((W, ce) => W.away - ce.away);
    for (const { el: W, item: ce, long: be } of O.slice(0, G1 - $e)) ae(W, ce.s, be);
  }
  async function ae(b, S, P) {
    const O = en.get(b), W = new Image();
    O.coming?.removeAttribute("src"), O.coming = W, O.edge = ra(P), W.alt = "", W.draggable = !1, W.src = Js(S, P), $e++;
    try {
      await W.decode().catch((ce) => {
        if (O.coming !== W || Nn || O.edge === ra(1 / 0)) throw ce;
        return O.edge = ra(1 / 0), W.src = Js(S), W.decode();
      }), O.coming === W && Oe(O, S, W);
    } catch {
      O.coming === W && (O.coming = null, O.sharp || (O.edge = 0, Re.add(S)));
    }
    ot(b), $e--, Ne();
  }
  function Oe(b, S, P) {
    b.sharp?.remove(), b.sharp = P, b.coming = null, b.img.after(P), xe.delete(S), xe.set(S, { img: P, edge: b.edge }), xe.size > X1 && xe.delete(xe.keys().next().value);
  }
  function Xe(b) {
    b.sharp?.remove(), b.coming?.removeAttribute("src"), b.sharp = b.coming = null, b.edge = 0;
  }
  function ot(b) {
    const S = en.get(b), P = a[Number(b.dataset.index)];
    if (!P || !S.thumbed) return;
    const O = !S.sharp && b.classList.contains("backed") && d?.clear(P.s) && Ae(P, S);
    b.classList.toggle("loaded", !O);
  }
  let We = null, Ue = 0;
  function rt(b, S) {
    if (!d) return;
    const P = je === 0;
    if (clearTimeout(Ue), P || (Ue = setTimeout(() => {
      !D || ge || (je = 0, rt(ze(), window.innerHeight));
    }, zs)), We && We.tall === p && We.still === P && We.count === s.length && Math.abs(We.top - b) < S / 4) return;
    We = { top: b, tall: p, still: P, count: s.length };
    const W = U ? -1 : 1, ce = b + S / 2 + je * Ei * W, [be, Ve] = U ? [Ti, Ai] : [Ai, Ti], tt = pn(s, ce - S * (0.5 + be), ce + S * (0.5 + Ve));
    if (!tt) return d.want([]);
    const it = [];
    for (let Nt = tt[0]; Nt <= tt[1]; Nt++) {
      const Ln = s[Nt], Bn = (Ln.top + Ln.height / 2 - ce) * W;
      it.push({ row: Ln, away: Bn < 0 ? -Bn * 2 : Bn });
    }
    it.sort((Nt, Ln) => Nt.away - Ln.away);
    const Mt = [];
    for (const { row: Nt } of it)
      for (const { index: Ln, w: Bn } of Cr(Nt, a, q, f))
        (el(Math.max(Bn, Nt.height) * devicePixelRatio) || P && Mt.length < V1) && Mt.push(a[Ln].s);
    d.want(Mt);
  }
  const at = ({ y: b, s: S }) => `translateY(${b.toFixed(2)}px) scale(${S.toFixed(4)})`;
  let st = 0;
  function ut(b = ze()) {
    if (clearTimeout(st), st = 0, f === "plain" || !D) return;
    const S = window.innerHeight, P = b - S / 2, O = pn(s, P, P + S * 2);
    if (O)
      for (let W = s[O[0]].from; W < s[O[1]].to; W++) {
        const ce = en.get(l.get(W));
        if (!ce || ce.asked || (ce.asked = !0, !ce.frames.length)) continue;
        const be = l.get(W).classList.contains("backed");
        Te(ce, je === 0 && !ce.kept && !be && Ee.has(W));
      }
  }
  let bt = 0, Ce = 0, je = 0;
  function Ze(b) {
    je < Ao ? (ut(b), Ne(b)) : (d || Ne(b), clearTimeout(st), st = setTimeout(() => {
      je = 0, ut(), Ne();
    }, zs));
  }
  function ct(b, S, P, O, W, ce) {
    let be = l.get(b);
    const Ve = a[b];
    if (!be) {
      const tt = Qo(f, Ve);
      be = he(tt.length > 0), be.dataset.index = String(b);
      const it = en.get(be).img;
      _e(be, Ve, tt, O, W), it.fetchPriority = ce ? "high" : "low", be.classList.remove("loaded", "missing"), it.src = $o(Ve.s);
      const Mt = d?.has(Ve.s) ?? !1;
      be.classList.toggle("backed", Mt);
      const Nt = Ae(Ve, en.get(be)) ? xe.get(Ve.s) : null;
      Nt && !Nt.img.isConnected && Nt.edge >= ra(Math.max(O, W) * devicePixelRatio) && (en.get(be).edge = Nt.edge, Oe(en.get(be), Ve.s, Nt.img)), Mt || u.push(b), r.fill && r.fill(be, Ve), be.isConnected || e.appendChild(be), l.set(b, be);
    }
    en.get(be).y = P, be.style.width = O + "px", be.style.height = W + "px", be.style.transform = "translate(" + S + "px," + P + "px)";
  }
  function et(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function Je(b, S) {
    S.th && (S.url === void 0 && (S.url = r.thumbHash(S.th)), S.url && (en.get(b).photo.style.backgroundImage = "url(" + S.url + ")"));
  }
  function nt() {
    C = 0;
    const b = performance.now() + H1, S = [];
    for (const O of u) {
      const W = l.get(O);
      W && !W.classList.contains("loaded") && S.push(O);
    }
    S.sort((O, W) => Number(Ee.has(W)) - Number(Ee.has(O)));
    let P = 0;
    for (; P < S.length && performance.now() < b; ) {
      const O = S[P++];
      Je(l.get(O), a[O]);
    }
    u.length = 0;
    for (const O of S.slice(P)) u.push(O);
    u.length && (C = requestAnimationFrame(nt));
  }
  const ft = /* @__PURE__ */ new Map(), Dt = [];
  let Y = "";
  function Z(b, S) {
    const P = o.length ? pn(o, b - S, b + S * 2) : null, O = P ? P.join() : "";
    if (O !== Y) {
      Y = O;
      for (const [W, ce] of ft)
        P && W >= P[0] && W <= P[1] || (ft.delete(W), ce.remove(), Dt.push(ce));
      for (let W = P?.[0] ?? 0; P && W <= P[1]; W++) {
        if (ft.has(W)) continue;
        const ce = o[W], be = Dt.pop() ?? r.makeHead();
        be.dataset.head = String(W), Me(be, ce), e.appendChild(be), ft.set(W, be);
      }
    }
  }
  function Me(b, S) {
    b.style.width = S.w + "px", b.style.height = S.height + "px", b.style.transform = "translate(" + S.x + "px," + S.top + "px)", r.fillHead(b, S, oe(S.at));
  }
  function Fe() {
    for (const b of ft.values())
      b.remove(), Dt.push(b);
    ft.clear(), o.length = 0, Y = "";
  }
  function oe(b) {
    const S = Rr(a, b, g);
    let P = b + 1;
    for (; P < a.length && Rr(a, P, g) === S; ) P++;
    return a.slice(b, P);
  }
  let pe = 0;
  const Ee = /* @__PURE__ */ new Set();
  let T = 0, ee = 0;
  function K(b, S, P) {
    cancelAnimationFrame(T), T = 0;
    const O = P || !d ? 1 / 0 : performance.now() + B1, W = s[b[0]].from, ce = s[b[1]].to, be = [];
    for (const At of l.keys()) (At < W || At >= ce) && be.push(At);
    const Ve = [];
    for (let At = b[0]; At <= b[1]; At++) Ve.push(At);
    const tt = window.innerHeight, it = (At) => At.top < S + tt && At.top + At.height > S, Mt = (At) => it(At) ? 0 : At.top < S === U ? 1 : 2;
    Ve.sort((At, M) => Mt(s[At]) - Mt(s[M]) || (U ? M - At : At - M)), Ee.clear();
    for (const At of Ve) {
      if (!it(s[At])) break;
      for (let M = s[At].from; M < s[At].to; M++) Ee.add(M);
    }
    let Nt = !1, Ln = 0;
    const Bn = !ve(S, tt);
    for (const At of Ve) {
      const M = s[At];
      if (!(l.has(M.from) && l.has(M.to - 1))) {
        if (!(Bn && it(M)) && O < 1 / 0 && (Nt = Ln++ >= j1 || performance.now() > O))
          break;
        for (let le = M.from; le < M.to && be.length; le++) {
          const Le = be.pop();
          fe(Le, l.get(Le), !0);
        }
        se(M, it(M));
      }
    }
    for (const At of c) At.remove();
    for (i.push(...c.splice(0)); be.length && !(Nt ||= performance.now() > O); ) {
      const At = be.pop();
      fe(At, l.get(At));
    }
    Nt && (T = requestAnimationFrame(() => me())), u.length && !C && (C = requestAnimationFrame(nt));
  }
  function se(b, S) {
    for (const P of Cr(b, a, q, f))
      ct(P.index, P.x, b.top + P.dy, P.w, b.height - P.dy, S);
  }
  function me(b = !1) {
    if (!D || ge) return;
    const S = window.innerHeight, P = window.scrollY, O = P - e.offsetTop, W = performance.now();
    if (P !== bt) {
      U = P > 0 && P < bt;
      const it = Math.max(1, W - Ce);
      je += (Math.abs(P - bt) / it - je) * (1 - Math.exp(-it / U1)), bt = X = P, Ce = W;
    } else W - Ce >= zs && (je = 0);
    d?.paint({
      rows: s,
      items: a,
      width: q,
      look: f,
      top: O,
      upward: U,
      vh: S,
      whole: x,
      between: (it, Mt) => pn(s, it, Mt)
    }), rt(O, S), Z(O, S);
    const ce = ve(O, S), be = ce ? xi : U ? To : ki, Ve = ce ? xi : U ? ki : To, tt = pn(s, O - S * be, O + S * (1 + Ve));
    if (tt) {
      if (P !== pe && (pe = P, Ot = U ? Math.max(0, s[tt[0]].from - F1) : s[tt[0]].from), clearTimeout(ee), !b && je >= Ao && ce) {
        clearTimeout(st), ee = setTimeout(me, zs);
        return;
      }
      K(tt, O, b), Ze(O);
    }
  }
  function ve(b, S) {
    const P = d && pn(s, b, b + S);
    if (!P) return !1;
    const O = s[P[0]].from, W = s[P[1]].to;
    let ce = 0;
    for (let be = O; be < W; be++) d.has(a[be].s) || ce++;
    return ce <= (W - O) * 0.1;
  }
  function de(b = ze()) {
    return q <= 0 || !D ? !1 : x - (b + window.innerHeight) < wi;
  }
  function ke() {
    return r.readAhead && D && q > 0 && !L && a.length < D1;
  }
  function Pe() {
    ke() ? Ke(!0) : d ? d.load() : qe();
  }
  function qe() {
    for (let b = 0; b < yi; b++) jt();
  }
  let He = Promise.resolve();
  function Ke(b = !1) {
    return H || L || re || (H = !0, He = lt(b)), He;
  }
  function Ie(b) {
    typeof b.stacks == "number" ? (R = b.stacks, A = typeof b.total == "number" ? b.total : null, N = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function lt(b) {
    const S = I;
    let P = !1;
    G({ loading: !b, count: a.length, exhausted: L, total: R, tiles: A, stacked: N });
    try {
      do {
        const O = await r.fetchPage(E);
        if (S !== I) return;
        for (const W of O.photos) a.push(W);
        E = O.next, L = E === null, Ie(O), we(L), d?.spoil(), me(), d?.load(), G({ loading: !b, count: a.length, exhausted: L, total: R, tiles: A, stacked: N });
      } while (!L && de());
    } catch (O) {
      P = !0, S === I && G({ error: String(O) });
    } finally {
      S === I && (H = !1, G({ loading: !1, count: a.length, exhausted: L, total: R, tiles: A, stacked: N }), P || Pe());
    }
  }
  const wt = /* @__PURE__ */ new Set();
  let kt = 0, Ot = 0;
  function Yt(b) {
    for (let S = 0; S < a.length; S++) {
      Ot >= a.length && (Ot = 0);
      const P = b(a[Ot]);
      if (P) return P;
      Ot++;
    }
    return null;
  }
  const on = () => Yt(({ s: b }) => wt.has(b) || d?.has(b) ? null : b);
  function Qt(b) {
    const S = /* @__PURE__ */ new Set(), P = ({ s: ce }) => !S.has(ce) && !d.asked(ce), O = (ce) => P(ce) ? ce.s : null, W = (ce) => Qo(f, ce).find(P)?.s;
    for (const ce of [O, W])
      for (let be; S.size < b && (be = Yt(ce)); ) S.add(be);
    return [...S];
  }
  async function jt() {
    if (!r.readAhead || r.sparing || kt >= yi) return;
    kt++;
    let b = 0;
    for (let S; D && !H && b < 3 && (S = on()) !== null; ) {
      wt.add(S);
      try {
        await (await fetch($o(S), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, wt.delete(S), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    kt--;
  }
  let Ft = 0;
  function $t() {
    D && (X = window.scrollY, !Ft && (Ft = requestAnimationFrame(() => {
      Ft = 0;
      const b = ze();
      me(), It && Ua(), de(b) && Ke();
    })));
  }
  let ie = null;
  function De() {
    const b = pn(s, ze(), ze() + window.innerHeight), S = [];
    if (b)
      for (const P of s.slice(b[0], b[1] + 1))
        for (let O = P.from; O < P.to; O++)
          S.push({ id: a[O].id, at: O, offset: P.top - ze() });
    return S;
  }
  function Ge() {
    if (ie?.y === window.scrollY) return [ie.anchor];
    const b = De(), S = b.filter((P) => P.offset >= e.offsetTop);
    return S.length ? S : b;
  }
  function ht(b, S = null) {
    Zr(), Ut = We = null;
    const P = S ?? De();
    for (const [be, Ve] of Array.from(l)) fe(be, Ve);
    s.length = 0, Fe(), u.length = 0, v = 0, x = 0, d?.spoil();
    const O = P.find((be) => be.offset >= e.offsetTop) ?? P[0];
    let W = ie && ie.y === window.scrollY ? ie.anchor : O;
    if (b) {
      b();
      const be = new Map(a.flatMap((tt, it) => (tt.m ?? [tt]).map((Mt) => [Mt.id, it]))), Ve = P.filter((tt) => be.has(tt.id)).map((tt) => ({ ...tt, at: be.get(tt.id), by: Math.abs(be.get(tt.id) - tt.at) }));
      W = Ve.reduce((tt, it) => it.by < tt.by ? it : tt, Ve[0]);
    }
    we(L);
    const ce = W && s.find((be) => be.to > W.at);
    ce && window.scrollY > 0 ? (window.scrollTo(0, ce.top + e.offsetTop - W.offset), ie = { anchor: W, y: window.scrollY }) : ie = null, me(!0), r.laid?.(), de() && Ke();
  }
  let ge = null, Ut = null;
  const Fn = () => D && d !== null && ve(ze(), window.innerHeight);
  function or(b, S) {
    const P = b.rows.find((O) => O.to > S.at) ?? b.rows[b.rows.length - 1];
    return b.middle = S.at < 0 ? 0 : P.top + P.height / 2, b;
  }
  function wr(b) {
    const S = -Xt(b), P = pn(b.rows, S, S + window.innerHeight) ?? [0, 0], { from: O } = b.rows[P[0]], { to: W } = b.rows[P[1]];
    return (ce) => d1(Pn(ce).rows, O, W);
  }
  function Pn(b) {
    let S = ge.views.get(b);
    if (S) return S;
    S = b === ge.began ? { rows: s, packed: v } : { rows: [] }, S.packed ??= Jo(S.rows, a, 0, q, L, f, g, m, b);
    const P = S.rows[S.rows.length - 1];
    return Object.assign(S, { size: b, items: a, width: q, look: f, whole: P.top + P.height + Vt }), ge.views.set(b, or(S, ge.anchor)), S;
  }
  function Gr() {
    const b = window.scrollY;
    if (!ge && Ut?.y === b) return Ut.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const S = (e.offsetTop + window.innerHeight) / 2, [P] = pn(s, ze() + S, ze() + S), O = (ce) => Math.abs(ce.x + ce.w / 2 - q / 2), { index: W } = Cr(s[P], a, q, f).reduce((ce, be) => O(be) < O(ce) ? be : ce);
    return { at: W, y: s[P].top + s[P].height / 2 - ze() };
  }
  function vn(b) {
    const S = performance.now();
    if (!ge) {
      const P = Gr(), O = e.offsetTop;
      ge = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: P,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: S,
        head: O,
        foot: document.documentElement.scrollHeight - O - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Cn)
      }, ge.a = Pn(p), clearTimeout(ee), clearTimeout(st), cancelAnimationFrame(T);
    }
    ge.dragged = S - ge.since < Mi, ge.since = S, w = b, p = Ra(b);
  }
  const Xt = (b) => c1({
    middle: b.middle,
    y: ge.anchor.y,
    whole: b.whole,
    head: ge.head,
    foot: L ? ge.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Jn(b) {
    const S = ge.dragged && b - ge.since < Mi;
    let P = S ? w : p;
    if (ge.b && !S) {
      const { a: { size: O }, b: { size: W } } = ge;
      if (P > Math.min(O, W) && P < Math.max(O, W)) {
        const ce = wr(ge.a);
        P = ui(ce(p), ce(O), ce(W)) < 0.5 ? O : W;
      }
    }
    for (Object.assign(ge, l1(ge, P, Math.min(40, b - ge.then), S), { then: b }); ; ) {
      if (!ge.b) {
        const { size: W, a: ce } = ge;
        if (W === ce.size) return 0;
        const be = W > ce.size ? Math.max(W, P) : Math.min(W, P), Ve = ci(ce.size, be, S ? wr(ce) : null);
        if (Ve === null) return 0;
        ge.b = Pn(Ve);
      }
      const O = ui(ge.size, ge.a.size, ge.b.size);
      if (O > 0 && O < 1) return O;
      O >= 1 && (ge.a = ge.b), ge.b = null;
    }
  }
  function Cn() {
    const b = performance.now(), S = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - ge.y) > S) {
      ge.anchor = Gr();
      for (const Mt of ge.views.values()) or(Mt, ge.anchor);
      ge.near = ge.ahead = null;
    } else P !== ge.y && (ge.anchor = { ...ge.anchor, y: ge.anchor.y - (P - ge.y) });
    ge.y = P;
    const O = Jn(b), { a: W } = ge, ce = ge.b ?? W, be = [W, ce].map(Xt), Ve = (Mt) => Mt?.a === W && Mt.b === ce && Mt.spans.every(([Nt, Ln], Bn) => -be[Bn] >= Nt && S - be[Bn] <= Ln);
    Ve(ge.near) ? ge.b && qa(S) : (ge.near = Ve(ge.ahead) ? ge.ahead : Xr(W, ce, S), ge.ahead = null, Ba(ge.near, S), lr());
    const { near: tt } = ge, it = P - ge.head;
    e.classList.add("zooming"), d.glide(tt, be.map((Mt, Nt) => Mt + tt.down[Nt]), O, { width: q, top: it, vh: S }), Vr(be, O, it), !ge.b && ge.size === p && b - ge.since > W1 ? ms() : ge.frame = requestAnimationFrame(Cn);
  }
  function Xr(b, S, P) {
    const O = P * 0.4, W = [b, S].map(Xt).map((Ve) => [-Ve - O, P - Ve + O]), ce = u1(b, S, W[0], W[1]), be = jn(S, 1, ce);
    return b !== S && be.push(...jn(b, 0, ce)), { a: b, b: S, near: ce, items: a, look: f, down: W.map(([Ve]) => Ve), spans: W, signs: be };
  }
  function Ba(b, S) {
    const [{ down: P }, O] = [b, S / 2 + S * 0.4], W = [];
    for (const { index: ce, a: be, b: Ve } of b.near)
      el(Math.max(be.w, be.h, Ve.w, Ve.h) * devicePixelRatio) && W.push({ s: a[ce].s, away: Math.abs(Ve.y + Ve.h / 2 - P[1] - O) });
    We = null, d.want(W.sort((ce, be) => ce.away - be.away).map(({ s: ce }) => ce));
  }
  function qa(b) {
    if (ge.ahead) return;
    const { a: S, b: P } = ge, O = P.size > S.size ? 1 / 0 : 0;
    let W = !1;
    const ce = wr(P), be = ci(P.size, O, (Ve) => ge.views.has(Ve) ? ce(Ve) : W ? O : (W = !0, ce(Ve)));
    be !== null && !W && (ge.ahead = Xr(P, Pn(be), b));
  }
  function lr() {
    for (const { el: b } of ge.signs) b.remove();
    ge.signs = ge.near.signs, e.append(...ge.signs.map(({ el: b }) => b));
  }
  function jn(b, S, P) {
    const O = /* @__PURE__ */ new Map();
    for (const tt of P)
      (S ? tt.only >= 0 : tt.only < 0) && O.set(tt.index, tt);
    const W = [];
    if (!O.size) return W;
    const ce = Math.max(...O.keys()), be = Math.min(...O.keys()), Ve = b.rows.filter((tt) => tt.to > be && tt.from <= ce);
    for (const tt of Ve.flatMap((it) => yo(it, a, q, f))) {
      const it = O.get(tt.at);
      if (!it) continue;
      const Mt = r.makeHead();
      Mt.classList.add("adrift"), Me(Mt, tt);
      const Nt = S ? it.b : it.a;
      W.push({ el: Mt, box: it, right: tt.x - Nt.x, down: tt.top - Nt.top });
    }
    return W;
  }
  function Vr(b, S, P) {
    for (const { el: O, box: W, right: ce, down: be } of ge.signs) {
      const Ve = W.a.top + b[0], tt = W.a.x + (W.b.x - W.a.x) * S + ce, it = Ve + (W.b.top + b[1] - Ve) * S + be + P;
      O.style.transform = "translate(" + tt.toFixed(2) + "px," + it.toFixed(2) + "px)", W.only && (O.style.opacity = i1(W.only, S).toFixed(3));
    }
  }
  function Zr() {
    if (ge) {
      cancelAnimationFrame(ge.frame);
      for (const { el: b } of ge.signs) b.remove();
      ge = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function ms() {
    const { a: b, anchor: S } = ge, P = Math.round(ge.head - Xt(b));
    if (Zr(), b.rows !== s) {
      for (const [O, W] of Array.from(l)) fe(O, W);
      Fe(), u.length = 0, s.length = 0;
      for (const O of b.rows) {
        s.push(O);
        for (const W of yo(O, a, q, f)) o.push(W);
      }
      v = b.packed, x = b.whole, we(L);
    }
    if (ie = null, !D) {
      X = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), bt = X = window.scrollY, Ce = performance.now(), je = 0, Ut = { anchor: S, y: window.scrollY }, me(), r.laid?.(), de() && Ke();
  }
  function yr() {
    ge && (ge.a = Pn(p), ms());
  }
  async function Ha() {
    const b = ++I;
    H = !0, G({ loading: !0 });
    const S = () => {
      if (!r.readAhead) return a.length;
      const Ve = pn(s, ze(), ze() + window.innerHeight * (1 + To));
      return Ve ? s[Ve[1]].to : 0;
    }, P = [], O = /* @__PURE__ */ new Map(), W = () => {
      if (!re || window.scrollY <= 0) return P.length >= S();
      const Ve = Ge(), tt = Ve.filter((it) => O.has(it.id)).map((it) => O.get(it.id));
      return tt.length * 2 > Ve.length && P.length >= Math.max(...tt) + 2 * De().length;
    };
    let ce = null, be = !1;
    try {
      do {
        const tt = await r.fetchPage(ce);
        if (b !== I) return;
        for (const it of tt.photos) {
          if (re) for (const Mt of it.m ?? [it]) O.set(Mt.id, P.length);
          P.push(it);
        }
        ce = tt.next, Ie(tt);
      } while (ce !== null && !W());
      const Ve = re ? Ge() : null;
      re = !1, H = !1, E = ce, L = ce === null, ht(() => {
        a.length = 0;
        for (const tt of P) a.push(tt);
      }, Ve);
    } catch (Ve) {
      be = !0, b === I && G({ error: String(Ve) });
    } finally {
      b === I && (be && (H = !1), G({ loading: !1, count: a.length, exhausted: L, total: R, tiles: A, stacked: N }), be || Pe());
    }
  }
  function Jr() {
    if (!D) return;
    const b = e.clientWidth;
    b === q || b <= 0 || (q = b, ht());
  }
  let Qr = !1, It = null, ir = 0, Sn = null, Dr = !1;
  function Ya(b, S) {
    const P = e.getBoundingClientRect();
    return { x: b - P.left, y: S - P.top };
  }
  function io(b) {
    Sn || (Sn = document.createElement("div"), Sn.className = "marquee", e.appendChild(Sn)), Sn.hidden = !1, Sn.style.width = b.right - b.left + "px", Sn.style.height = b.bottom - b.top + "px", Sn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Ua() {
    if (!It) return;
    const { x: b, y: S } = Ya(It.cx, It.cy);
    if (!It.live) {
      if (Math.abs(b - It.ax) < Si && Math.abs(S - It.ay) < Si) return;
      It.live = !0, r.sweepStart(It.index === null ? null : a[It.index], It.index);
    }
    const P = {
      left: Math.min(It.ax, b),
      right: Math.max(It.ax, b),
      top: Math.min(It.ay, S),
      bottom: Math.max(It.ay, S)
    };
    io(P), r.sweepMove(xo(s, a, q, P, f).map((O) => a[O]));
  }
  function Ka(b) {
    if (yr(), Dr = !1, !Qr || b.button !== 0 || b.shiftKey) return;
    const { x: S, y: P } = Ya(b.clientX, b.clientY), W = xo(s, a, q, { left: S, top: P, right: S, bottom: P }, f);
    It = {
      ax: S,
      ay: P,
      cx: b.clientX,
      cy: b.clientY,
      index: W.length ? W[0] : null,
      live: !1
    }, window.addEventListener("pointermove", pa), window.addEventListener("pointerup", Fr), window.addEventListener("pointercancel", Fr);
  }
  function pa(b) {
    It && (It.cx = b.clientX, It.cy = b.clientY, !ir && (ir = requestAnimationFrame(() => {
      ir = 0, Ua();
    })));
  }
  function Fr(b) {
    if (!It) return;
    window.removeEventListener("pointermove", pa), window.removeEventListener("pointerup", Fr), window.removeEventListener("pointercancel", Fr), cancelAnimationFrame(ir), ir = 0, It.cx = b.clientX, It.cy = b.clientY, Ua();
    const S = It.live;
    It = null, Sn && (Sn.hidden = !0), S && (Dr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ka);
  function Wa(b) {
    const S = b.target.closest(".tile");
    if (S || !d) return S;
    const { x: P, y: O } = Ya(b.clientX, b.clientY), [W] = xo(s, a, q, { left: P, top: O, right: P, bottom: O }, f);
    return W === void 0 ? null : (me(!0), l.get(W) ?? null);
  }
  function _s(b) {
    if (Dr) {
      Dr = !1;
      return;
    }
    const S = b.target.closest(".day");
    if (S) {
      r.head(o[Number(S.dataset.head)], b);
      return;
    }
    const P = Wa(b);
    if (!P || !e.contains(P)) return;
    const O = Number(P.dataset.index), W = a[O];
    W && r.activate && r.activate(W, b, P, O);
  }
  e.addEventListener("click", _s);
  function ma(b) {
    const S = en.get(b.target.closest(".tile"));
    for (const P of S?.cards ?? []) P.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ma);
  function Ga(b) {
    const S = r.menu && Wa(b);
    if (!S) return;
    const P = Number(S.dataset.index);
    a[P] && r.menu(a[P], b, S, P);
  }
  e.addEventListener("contextmenu", Ga), window.addEventListener("scroll", $t, { passive: !0 });
  let _a = 0;
  const bs = new ResizeObserver(() => {
    clearTimeout(_a), _a = setTimeout(Jr, 100);
  });
  bs.observe(e);
  const ws = new IntersectionObserver(
    (b) => {
      D && b.some((S) => S.isIntersecting) && Ke();
    },
    { rootMargin: "0px 0px " + wi + "px 0px" }
  );
  ws.observe(t);
  let ys = 3, xs = 0;
  function Xa() {
    !r.readAhead || r.sparing || ys-- <= 0 || (We = null, d = I1(e, {
      next: (b) => D ? Qt(b) : [],
      colour: et,
      arrived: () => {
        d.freshen() && me();
      },
      idle: qe,
      lost: () => {
        d = null, Zr(), ht(), Pe(), xs = setTimeout(() => {
          Xa(), Pe();
        }, q1);
      }
    }));
  }
  return q = e.clientWidth, Ke(), Xa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, S = !1) {
      I++, Zr(), g = b, m = S, H = !1, re = !1;
      for (const [P, O] of Array.from(l)) fe(P, O);
      a.length = 0, s.length = 0, Fe(), u.length = 0, v = 0, x = 0, ie = Ut = null, E = null, R = null, A = null, N = null, L = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), me(), Ke();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const S = typeof b == "number" ? b : null;
      S !== R && (R = S, Be(), G({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, S] of ft) r.fillHead(S, o[b], oe(o[b].at));
      if (r.fill)
        for (const [b, S] of l) r.fill(S, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, S = w, P = g, O = m) {
      const W = b === f && P === g && O === m;
      if (!(W && S === w)) {
        if (W && (ge || Fn())) {
          vn(S);
          return;
        }
        f = b, w = S, p = Ra(S), g = P, m = O, q = e.clientWidth, ht(), Pe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== D && (D = b, yr(), clearTimeout(st), b && (window.scrollTo(0, X), Jr(), me(!0), Se ? this.refresh() : de() ? Ke() : Pe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Se = !D, Se ? Promise.resolve() : (He = Ha(), He);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return re = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const S = (O) => O.id === b || O.m?.some((W) => W.id === b);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (S(a[P])) return P;
        if (L) return -1;
        const O = a.length;
        if (await Ke(), a.length === O) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      ge && (yr(), me(!0));
      const S = l.get(b);
      S && (S.classList.add("found"), setTimeout(() => S.classList.remove("found"), K1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (yr(); b >= v && !L; ) {
        const W = v;
        if (await Ke(), v === W) break;
      }
      const S = s.find((W) => W.to > b);
      if (!S) return null;
      const P = Math.max(0, (window.innerHeight - S.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + S.top - P)), me(!0);
      const O = l.get(b);
      return O ? { item: a[b], tile: O } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: yr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Qr = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const S = I, P = Rr(a, b, g);
      let O = b;
      for (; O > 0 && Rr(a, O - 1, g) === P; ) O--;
      for (; ; ) {
        const W = oe(O), ce = a.length;
        if (L || O + W.length < ce - yl) return { from: O, day: P, items: W };
        if (await Ke(), S !== I || a.length === ce) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, S) {
      return a.slice(Math.min(b, S), Math.max(b, S) + 1);
    },
    destroy() {
      I++, D = !1, e.removeEventListener("click", _s), e.removeEventListener("pointerover", ma), e.removeEventListener("contextmenu", Ga), clearTimeout(st), e.removeEventListener("pointerdown", Ka), window.removeEventListener("pointermove", pa), window.removeEventListener("pointerup", Fr), window.removeEventListener("pointercancel", Fr), window.removeEventListener("scroll", $t), bs.disconnect(), ws.disconnect(), clearTimeout(_a), clearTimeout(ee), clearTimeout(xs), cancelAnimationFrame(T), cancelAnimationFrame(C), Zr(), d?.destroy(), cancelAnimationFrame(ir), Sn?.remove();
    }
  };
}
var $1 = /* @__PURE__ */ z('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Ri(e, t) {
  Et(t, !0);
  let r = te(t, "key", 3, ""), a = te(t, "grouped", 3, ""), s = te(t, "total", 3, null), o = te(t, "triage", 3, !1), l = te(t, "look", 3, "plain"), i = te(t, "tall", 3, ga), c = te(t, "active", 3, !0), u = te(t, "dated", 3, null), d = te(t, "dates", 3, "above"), v = te(t, "excludedDirs", 19, () => []), f = te(t, "selecting", 3, !1), g = te(t, "selectedKeys", 19, () => []), m = te(t, "onActivate", 3, () => {
  }), w = te(t, "onMenu", 3, null), p = te(t, "onDay", 3, () => {
  }), x = te(t, "onOverride", 3, async () => null), E = te(t, "onExcludeFolder", 3, () => {
  }), R = te(t, "onState", 3, () => {
  }), A = te(t, "onSweepStart", 3, () => {
  }), N = te(t, "onSweepMove", 3, () => {
  }), L = te(t, "onSweepEnd", 3, () => {
  }), H = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(null), I = /* @__PURE__ */ ne(null), C = null, G = "", D = "";
  const X = /* @__PURE__ */ F(() => new Set(g())), U = { null: "exclude", exclude: "include", include: "clear" };
  function Se(T) {
    const ee = T.toLowerCase().startsWith(Na.toLowerCase()) ? T.slice(Na.length + 1) : T;
    return ee.length > 64 ? "…" + ee.slice(-64) : ee;
  }
  function re(T) {
    const ee = document.createElement("div");
    ee.className = "tile-path", T.appendChild(ee);
    const K = document.createElement("button");
    K.className = "chip", K.type = "button", T.appendChild(K);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", T.appendChild(se);
  }
  function we(T, ee) {
    const K = T.querySelector(".tile-path");
    K && (K.textContent = ee.p ? Se(ee.p) : "");
    const se = T.querySelector(".dirchip");
    if (se) {
      const ve = Fc(ee.p ?? ""), de = ve !== "" && bl(v(), ve);
      se.hidden = ve === "", se.disabled = de, se.dataset.state = de ? "exclude" : "none", se.title = de ? `Already excluded: ${ve}` : `Exclude everything in ${ve}, subfolders too`;
    }
    const me = T.querySelector(".chip");
    me && (me.dataset.state = ee.o || "none", me.textContent = ee.o === "exclude" ? "Excluded" : ee.o === "include" ? "Kept" : "Exclude this file", me.title = ee.o === "exclude" ? "You excluded this file. Click to keep it" : ee.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const V = /* @__PURE__ */ F(() => d() === "off" ? null : u()), Be = /* @__PURE__ */ F(() => d() === "beside"), ze = Vp();
  let he = !0, fe = !1;
  function $() {
    if (he && n(H).clientWidth > 0) {
      const T = Ra(i());
      ze.update(C.itemsBetween(0, 1 / 0), n(H).clientWidth, l(), fe, n(V), n(Be), T), he = !1;
    }
    return ze;
  }
  const ye = (T) => c() ? $().dayAt(T) : void 0;
  let _e = /* @__PURE__ */ ne(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Te() {
    he = !0, n(V) && requestIdleCallback(() => {
      n(H) && n(V) && y(_e, $() && fe ? ze.months() : []);
    });
  }
  let Re = null;
  function xe(T) {
    const ee = T.target.closest(".tile");
    if (!ee || T.ctrlKey || T.altKey || T.metaKey) return;
    const K = Number(ee.dataset.index);
    if (T.key === "Tab" && T.shiftKey) {
      n(I).tabIndex = -1, setTimeout(() => n(I).tabIndex = 0);
      return;
    }
    if (T.key === "Enter" || T.key === " " && f()) {
      T.preventDefault(), T.repeat || m()(C.at(K).item, ee, K, T.shiftKey);
      return;
    }
    const se = $().step(K, T.key, window.innerHeight - n(H).offsetTop, Re);
    se && (T.preventDefault(), Re = se.goal, se.at !== K && $e(se.at));
  }
  async function $e(T) {
    Ae(T), C.at(T).tile || await C.walkTo(T), C.focus(T);
  }
  function Ae(T) {
    const { top: ee, height: K, lead: se } = ze.rowOf(T), me = ee - se, ve = K + se, de = f() ? 78 : 14, ke = me + ve + n(H).offsetTop + de - window.innerHeight;
    window.scrollY > me ? window.scrollTo(0, me) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function Ne() {
    C.finishZoom();
    const T = $().firstBelow(window.scrollY);
    T >= 0 && $e(T);
  }
  function ae(T) {
    const ee = T.target.closest(".tile"), K = ee && C.at(Number(ee.dataset.index)).item;
    if (!K) return;
    const se = K.d ? Pr(K.d) : "No date";
    ee.setAttribute("role", "button"), ee.setAttribute("aria-label", K.n > 1 ? `${se}, stack of ${K.n}` : se);
  }
  function Oe() {
    n(I).tabIndex = 0, n(I).addEventListener("focus", Ne), n(H).addEventListener("keydown", xe), n(H).addEventListener("pointerdown", () => Re = null), n(H).addEventListener("focusin", ae);
  }
  function Xe(T) {
    const ee = document.createElement("span");
    ee.className = "tick", T.appendChild(ee);
  }
  function ot(T, ee) {
    T.dataset.selected = n(X).has(Qs(ee)) ? "on" : "off";
  }
  function We() {
    const T = document.createElement("div");
    T.className = "day", T.setAttribute("role", "heading"), T.setAttribute("aria-level", "2");
    const ee = document.createElement("button");
    ee.type = "button", ee.className = "day-name", ee.tabIndex = -1;
    const K = document.createElement("button");
    return K.type = "button", K.className = "day-all", K.tabIndex = -1, T.append(ee, K), T;
  }
  function Ue(T, ee, K, se) {
    const me = rf(ee, K);
    T.replaceChildren(...["date", "weekday", "month", "year"].map((ve) => {
      const de = document.createElement("span");
      return de.className = ve, de.textContent = me[ve], de;
    })), T.classList.toggle("first", K), T.classList.toggle("leads", se);
  }
  function rt(T, { day: ee, month: K, w: se, beside: me, leads: ve }, de) {
    T.classList.toggle("beside", me === !0);
    const [ke, Pe] = T.children;
    me ? Ue(ke, ee, K, ve) : ke.replaceChildren(...af(ee, K, se).flatMap(([Ie, lt], wt) => {
      const kt = document.createElement("strong");
      return kt.textContent = Ie, [wt ? " · " : "", kt, lt && " " + lt];
    }));
    const qe = ee ? Pr(ee) : "No date";
    ke.title = f() || !ee ? "" : `See only ${qe}`;
    const He = f() ? de.filter((Ie) => n(X).has(Qs(Ie))).length : 0, Ke = He ? He === de.length ? "all" : "some" : "none";
    Pe.dataset.state = Ke, Pe.title = Ke === "all" ? "Deselect the whole day" : "Select the whole day", Pe.setAttribute("aria-label", `Select the whole day, ${qe}`), Pe.setAttribute("aria-pressed", Ke === "some" ? "mixed" : String(Ke === "all"));
  }
  bn(() => (C = Q1(n(H), n(q), {
    fetchPage: (T) => t.fetchPage(T),
    thumbHash: Oc,
    average: Vf,
    readAhead: !o(),
    sparing: Nn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? re : Xe,
    fill: o() ? we : ot,
    look: nn(() => l()),
    tall: nn(() => i()),
    order: nn(() => n(V)),
    beside: nn(() => n(Be)),
    makeHead: We,
    fillHead: rt,
    head: ({ day: T, at: ee }, K) => {
      K.target.closest(".day-all, .day-name") && p()(T, ee);
    },
    laid: Te,
    menu: w() ? (T, ee, K, se) => {
      ee.preventDefault(), w()(T, K, se, ee.clientX, ee.clientY);
    } : null,
    onState: (T) => {
      fe = T.exhausted ?? fe, Te(), R()(T);
    },
    sweepStart: (T, ee) => A()(T, ee),
    sweepMove: (T) => N()(T),
    sweepEnd: () => L()(),
    activate: async (T, ee, K, se) => {
      if (ee.target.closest(".dirchip")) {
        E()(T);
        return;
      }
      if (!ee.target.closest(".chip")) {
        m()(T, K, se, ee.shiftKey);
        return;
      }
      const me = U[T.o ?? "null"];
      T.o = await x()(T, me), we(K, T);
    }
  }), G = r(), D = a(), C.setSweeping(f()), C.setActive(c()), o() || Oe(), () => C?.destroy())), zt(() => {
    C?.setSweeping(f());
  }), zt(() => {
    const T = r(), ee = a(), K = s(), se = c(), me = l(), ve = i(), de = n(V), ke = n(Be);
    C && (C.setActive(se), se && (he = !0, T !== G ? (G = T, y(_e, []), C.setLook(me, ve), C.reset(de, ke)) : (C.setLook(me, ve, de, ke), ee !== D && C.regroup()), D = ee, K !== null && C.setTotal(K)));
  });
  function at() {
    C?.finishZoom();
  }
  function st(T) {
    return C?.walkTo(T);
  }
  function ut() {
    return C?.refresh();
  }
  function bt(T) {
    return C?.at(T);
  }
  function Ce(T) {
    C?.focus(T);
  }
  async function je(T) {
    return await C?.indexOf(T) ?? -1;
  }
  function Ze(T) {
    C?.flash(T);
  }
  function ct(T, ee) {
    return C?.itemsBetween(T, ee) ?? [];
  }
  async function et(T) {
    return await C?.dayAround(T) ?? { from: T, day: null, items: [] };
  }
  let Je = "";
  zt(() => {
    const T = v().join(`
`);
    !C || T === Je || (Je = T, C.refill());
  });
  let nt = null, ft = !1;
  zt(() => {
    const T = g(), ee = f();
    !C || T === nt && ee === ft || (nt = T, ft = ee, C.refill());
  });
  var Dt = {
    finishZoom: at,
    walkTo: st,
    refresh: ut,
    tileAt: bt,
    focusTile: Ce,
    indexOf: je,
    flash: Ze,
    itemsBetween: ct,
    dayAround: et
  }, Y = $1();
  Lt("resize", sn, () => he = !0);
  var Z = Qe(Y);
  {
    var Me = (T) => {
      {
        let ee = /* @__PURE__ */ F(() => !c());
        t1(T, {
          dayAt: ye,
          get months() {
            return n(_e);
          },
          get hidden() {
            return n(ee);
          }
        });
      }
    };
    Q(Z, (T) => {
      n(V) && T(Me);
    });
  }
  var Fe = _(Z, 2);
  _n(Fe, (T) => y(I, T), () => n(I));
  var oe = _(Fe, 2);
  let pe;
  var Ee = h(oe);
  return _n(Ee, (T) => y(q, T), () => n(q)), _n(oe, (T) => y(H, T), () => n(H)), B(() => {
    ue(Fe, "hidden", !c()), pe = Ye(oe, 1, "canvas", null, pe, { selecting: f() }), ue(oe, "hidden", !c());
  }), k(e, Y), Tt(Dt);
}
const Qc = "photos.stack", zi = { on: !0, level: null };
function em(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...zi };
  }
  return t === null || typeof t != "object" ? { ...zi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function tm() {
  return em(localStorage.getItem(Qc));
}
function Pi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(Qc, JSON.stringify(r)), r;
}
function nm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ci(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var rm = /* @__PURE__ */ z('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), am = /* @__PURE__ */ z('<th class="num svelte-1v3p82v"> </th>'), sm = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), om = /* @__PURE__ */ z('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), lm = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), im = /* @__PURE__ */ z('<button type="button" class="pick svelte-1v3p82v"> </button>'), cm = /* @__PURE__ */ z('<td class="num svelte-1v3p82v"> </td>'), um = /* @__PURE__ */ z('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), dm = /* @__PURE__ */ z('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function fm(e, t) {
  Et(t, !0);
  let r = te(t, "rows", 19, () => []), a = te(t, "rules", 19, () => []), s = te(t, "root", 3, null), o = te(t, "picked", 3, null), l = te(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function c(m) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === m.key)?.term;
    return w ? Gs(w) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : jc(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Gn(), f = Qe(v);
  {
    var g = (m) => {
      var w = dm(), p = h(w), x = h(p), E = h(x);
      {
        var R = (I) => {
          var C = rm();
          k(I, C);
        };
        Q(E, (I) => {
          n(i) && I(R);
        });
      }
      var A = _(E), N = h(A), L = _(A, 3);
      {
        var H = (I) => {
          var C = am(), G = h(C);
          B(() => j(G, t.screen.heading[1])), k(I, C);
        };
        Q(L, (I) => {
          t.screen.heading[1] && I(H);
        });
      }
      var q = _(p);
      gt(q, 21, r, er, (I, C, G) => {
        const D = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var X = um();
        let U;
        var Se = h(X);
        {
          var re = (Ae) => {
            const Ne = /* @__PURE__ */ F(() => l().has(n(C).key));
            var ae = om(), Oe = h(ae);
            let Xe;
            var ot = h(Oe);
            {
              var We = (Ue) => {
                var rt = sm();
                k(Ue, rt);
              };
              Q(ot, (Ue) => {
                n(Ne) && Ue(We);
              });
            }
            B(
              (Ue) => {
                Xe = Ye(Oe, 1, "check svelte-1v3p82v", null, Xe, { on: n(Ne) }), ue(Oe, "aria-checked", n(Ne)), ue(Oe, "aria-label", `Tick ${Ue ?? ""}`);
              },
              [() => c(n(C))]
            ), J("click", Oe, (Ue) => {
              Ue.stopPropagation(), t.oncheck(n(C), G, Ue.shiftKey);
            }), k(Ae, ae);
          };
          Q(Se, (Ae) => {
            n(i) && Ae(re);
          });
        }
        var we = _(Se), V = h(we), Be = h(V);
        {
          var ze = (Ae) => {
            var Ne = lm(), ae = h(Ne);
            B(() => {
              ue(Ne, "aria-label", d[n(D)]), ue(ae, "d", n(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(Ae, Ne);
          };
          Q(Be, (Ae) => {
            n(D) && Ae(ze);
          });
        }
        var he = _(V, 2);
        {
          var fe = (Ae) => {
            var Ne = im(), ae = h(Ne);
            B(
              (Oe) => {
                ue(Ne, "aria-pressed", o() === n(C).key), j(ae, Oe);
              },
              [() => c(n(C))]
            ), k(Ae, Ne);
          }, $ = (Ae) => {
            var Ne = dn();
            B((ae) => j(Ne, ae), [() => c(n(C))]), k(Ae, Ne);
          };
          Q(he, (Ae) => {
            t.screen.sheet !== !1 ? Ae(fe) : Ae($, -1);
          });
        }
        var ye = _(we), _e = h(ye), Te = _(ye), Re = h(Te), xe = _(Te);
        {
          var $e = (Ae) => {
            var Ne = cm(), ae = h(Ne);
            B(() => j(ae, n(C).detail ?? "")), k(Ae, Ne);
          };
          Q(xe, (Ae) => {
            t.screen.heading[1] && Ae($e);
          });
        }
        B(
          (Ae, Ne) => {
            U = Ye(X, 1, "svelte-1v3p82v", null, U, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), Ye(V, 1, `mark ${n(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(V, "title", d[n(D)] ?? ""), j(_e, Ae), j(Re, Ne);
          },
          [() => vt(n(C).paths), () => Dn(n(C).bytes)]
        ), J("click", X, () => t.onpick(n(C))), k(I, X);
      }), B(() => j(N, t.screen.heading[0] ?? "")), k(m, w);
    };
    Q(f, (m) => {
      r().length && m(g);
    });
  }
  k(e, v), Tt();
}
Pt(["click"]);
var hm = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), vm = /* @__PURE__ */ z('<button class="menu svelte-1q6vvua"> </button>'), gm = /* @__PURE__ */ z('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), pm = /* @__PURE__ */ z('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Li(e, t) {
  Et(t, !0);
  let r = te(t, "error", 3, !1), a = te(t, "action", 3, null), s = te(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = pm();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var A = hm();
      k(R, A);
    };
    Q(v, (R) => {
      r() && R(f);
    });
  }
  var g = _(v, 2), m = h(g), w = _(g, 2);
  {
    var p = (R) => {
      var A = vm(), N = h(A);
      B(() => j(N, a().label)), J("click", A, () => {
        a().run(), s()();
      }), k(R, A);
    };
    Q(w, (R) => {
      a() && R(p);
    });
  }
  var x = _(w, 2);
  {
    var E = (R) => {
      var A = gm();
      J("click", A, () => s()()), k(R, A);
    };
    Q(x, (R) => {
      r() && R(E);
    });
  }
  Zt(u, (R) => Jt?.(R)), B(() => {
    d = Ye(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), j(m, t.text);
  }), Lt("pointerenter", u, i), Lt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), sr(1, u, () => Ws, () => ({ duration: 180 })), sr(2, u, () => Ws, () => ({ duration: 120 })), k(e, u), Tt();
}
Pt(["focusin", "focusout", "click"]);
var mm = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), _m = /* @__PURE__ */ z('<button class="twisty svelte-pucy57"><!></button>'), bm = /* @__PURE__ */ z('<span class="twisty svelte-pucy57"></span>'), wm = /* @__PURE__ */ z('<span class="name root svelte-pucy57"> </span>'), ym = /* @__PURE__ */ z('<button class="name svelte-pucy57"> </button>'), xm = /* @__PURE__ */ z('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), km = /* @__PURE__ */ z('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Sm = /* @__PURE__ */ z('<div class="note svelte-pucy57"> </div>'), Mm = /* @__PURE__ */ z('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Em = /* @__PURE__ */ z('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Tm = /* @__PURE__ */ z('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Am(e, t) {
  Et(t, !0);
  let r = te(t, "version", 3, 0), a = te(t, "excludedDirs", 19, () => []), s = te(t, "picked", 3, null), o = te(t, "busy", 3, !1), l = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Set()));
  async function d(x) {
    y(c, new Set(n(c)).add(x), !0);
    const E = await t.onload(x), R = new Map(n(l)), A = new Set(n(u));
    E ? (R.set(x, E), A.delete(x)) : A.add(x), y(l, R, !0), y(u, A, !0), y(c, new Set([...n(c)].filter((N) => N !== x)), !0);
  }
  function v(x) {
    if (n(i).has(x)) {
      y(i, new Set([...n(i)].filter((E) => E !== x)), !0);
      return;
    }
    y(i, new Set(n(i)).add(x), !0), n(l).has(x) || d(x);
  }
  let f = -1;
  zt(() => {
    const x = r();
    if (x !== f) {
      f = x, n(i).has(t.root) || y(i, new Set(n(i)).add(t.root), !0);
      for (const E of n(i)) d(E);
    }
  });
  const g = /* @__PURE__ */ F(() => {
    const x = [], E = (L, H, q, I, C, G) => {
      const D = n(l).get(L), X = n(i).has(L);
      if (x.push({
        key: L,
        name: H,
        depth: q,
        paths: I,
        bytes: C,
        deeper: G,
        expanded: X,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: bl(a(), L)
      }), !(!X || !D))
        for (const U of D.children)
          E(U.path, U.name, q + 1, U.paths, U.bytes, U.deeper);
    }, R = n(l).get(t.root), A = R ? R.children.reduce((L, H) => L + H.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((L, H) => L + H.bytes, 0) + R.here.bytes : 0;
    return E(t.root, t.root, 0, A, N, !0), x;
  }), m = 8;
  var w = Tm(), p = _(h(w), 2);
  gt(p, 17, () => n(g), (x) => x.key, (x, E) => {
    var R = Em(), A = Qe(R);
    let N;
    var L = h(A);
    let H;
    var q = _(L, 2);
    {
      var I = (Te) => {
        var Re = _m(), xe = h(Re);
        {
          var $e = (Ne) => {
            var ae = dn("…");
            k(Ne, ae);
          }, Ae = (Ne) => {
            var ae = mm(), Oe = h(ae);
            B(() => ue(Oe, "d", n(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Ne, ae);
          };
          Q(xe, (Ne) => {
            n(E).loading ? Ne($e) : Ne(Ae, -1);
          });
        }
        B(() => {
          ue(Re, "aria-expanded", n(E).expanded), ue(Re, "aria-label", `${n(E).expanded ? "Close" : "Open"} ${n(E).name ?? ""}`), ue(Re, "title", n(E).expanded ? "Close" : "Open");
        }), J("click", Re, () => v(n(E).key)), k(Te, Re);
      }, C = (Te) => {
        var Re = bm();
        k(Te, Re);
      };
      Q(q, (Te) => {
        n(E).deeper ? Te(I) : Te(C, -1);
      });
    }
    var G = _(q, 2);
    {
      var D = (Te) => {
        var Re = wm(), xe = h(Re);
        B(() => j(xe, n(E).key)), k(Te, Re);
      }, X = (Te) => {
        var Re = ym(), xe = h(Re);
        B(() => {
          ue(Re, "title", `Show the kept files in ${n(E).key ?? ""}`), j(xe, n(E).name);
        }), J("click", Re, () => t.onpick(n(E))), k(Te, Re);
      };
      Q(G, (Te) => {
        n(E).depth === 0 ? Te(D) : Te(X, -1);
      });
    }
    var U = _(G, 2), Se = h(U), re = _(U, 2), we = h(re), V = _(re, 2), Be = h(V);
    {
      var ze = (Te) => {
        var Re = xm();
        B(() => {
          Re.disabled = o() || n(E).excluded, ue(Re, "aria-label", `Exclude ${n(E).name ?? ""}`), ue(Re, "title", n(E).excluded ? "Already excluded" : `Exclude everything in ${n(E).key}, subfolders included. Saved at once.`);
        }), J("click", Re, () => t.onexclude(n(E))), k(Te, Re);
      };
      Q(Be, (Te) => {
        n(E).depth > 0 && Te(ze);
      });
    }
    var he = _(A, 2);
    {
      var fe = (Te) => {
        var Re = km();
        let xe;
        B(($e) => xe = Ct(Re, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, m) * 11 + 24}px`
          })
        ]), k(Te, Re);
      }, $ = (Te) => {
        var Re = Sm();
        let xe;
        var $e = h(Re);
        B(
          (Ae, Ne, ae) => {
            xe = Ct(Re, "", xe, Ae), j($e, `${Ne ?? ""} files directly inside · ${ae ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(E).depth, m) * 11 + 24}px`
            }),
            () => vt(n(E).here.paths),
            () => Dn(n(E).here.bytes)
          ]
        ), k(Te, Re);
      };
      Q(he, (Te) => {
        n(E).expanded && n(E).failed ? Te(fe) : n(E).expanded && n(E).here && n(E).here.paths > 0 && Te($, 1);
      });
    }
    var ye = _(he, 2);
    {
      var _e = (Te) => {
        var Re = Mm();
        let xe;
        B(($e) => xe = Ct(Re, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, m) * 11 + 24}px`
          })
        ]), k(Te, Re);
      };
      Q(ye, (Te) => {
        n(E).truncated && Te(_e);
      });
    }
    B(
      (Te, Re, xe) => {
        N = Ye(A, 1, "row svelte-pucy57", null, N, {
          picked: s() === n(E).key,
          gone: n(E).excluded
        }), H = Ct(L, "", H, Te), j(Se, Re), j(we, xe);
      },
      [
        () => ({ width: `${Math.min(n(E).depth, m) * 11}px` }),
        () => vt(n(E).paths),
        () => Dn(n(E).bytes)
      ]
    ), k(x, R);
  }), k(e, w), Tt();
}
Pt(["click"]);
var Rm = /* @__PURE__ */ z('<button title="Back to its default">↺</button>'), zm = /* @__PURE__ */ z('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Pm = /* @__PURE__ */ z('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Cm = /* @__PURE__ */ z('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Lm = /* @__PURE__ */ z('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Om = /* @__PURE__ */ z('<li><code class="svelte-1hh0fwb"> </code> </li>'), Nm = /* @__PURE__ */ z(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Im = /* @__PURE__ */ z('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Dm(e, t) {
  Et(t, !0);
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
        ["headerSide", "Sides", 0, (D) => Math.floor(D / 2), 1],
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
  let i = /* @__PURE__ */ ne(Rt(ff())), c = /* @__PURE__ */ ne(!0), u = /* @__PURE__ */ ne(!1), d = /* @__PURE__ */ ne(Rt(ml())), v = /* @__PURE__ */ ne(Rt(window.innerWidth));
  const f = (D) => n(d) === "light" ? D.light : D.dark, g = (D) => D in na ? na : Ar, m = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, w = /* @__PURE__ */ F(() => JSON.stringify(n(i), null, 2));
  bn(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        y(i, po(JSON.parse(D)), !0);
        return;
      } catch {
      }
    vl();
  });
  function p(D) {
    y(i, po({ ...n(i), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function x(D) {
    y(i, po(D), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function E(D) {
    p({ [D]: g(D)[D] });
  }
  function R() {
    y(d, _l(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var N = Im();
  let L;
  var H = h(N), q = _(h(H), 4), I = h(q), C = _(H, 2);
  {
    var G = (D) => {
      var X = Nm();
      {
        const Xe = (We, Ue = St, rt = St, at = St) => {
          var st = Rm();
          let ut;
          B(() => {
            ut = Ye(st, 1, "undo svelte-1hh0fwb", null, ut, { idle: !rt() }), ue(st, "aria-label", `Reset ${Ue() ?? ""}`);
          }), J("click", st, function(...bt) {
            at()?.apply(this, bt);
          }), k(We, st);
        };
        var U = _(h(X), 2);
        gt(U, 17, () => a, er, (We, Ue) => {
          var rt = Pm(), at = h(rt), st = h(at), ut = _(at, 2), bt = h(ut), Ce = _(ut, 2);
          gt(Ce, 17, () => n(Ue).rows, er, (je, Ze) => {
            var ct = /* @__PURE__ */ F(() => la(n(Ze), 5));
            let et = () => n(ct)[0], Je = () => n(ct)[1], nt = () => n(ct)[2], ft = () => n(ct)[3], Dt = () => n(ct)[4];
            const Y = /* @__PURE__ */ F(() => n(i)[et()] !== g(et())[et()]), Z = /* @__PURE__ */ F(() => typeof ft() == "function" ? ft()(n(v)) : ft());
            var Me = zm();
            let Fe;
            var oe = h(Me), pe = h(oe), Ee = _(oe, 2), T = _(Ee, 2), ee = _(T, 2);
            Xe(ee, Je, () => n(Y), () => () => E(et())), B(() => {
              Fe = Ye(Me, 1, "row svelte-1hh0fwb", null, Fe, { moved: n(Y) }), j(pe, Je()), ue(Ee, "min", nt()), ue(Ee, "max", n(Z)), ue(Ee, "step", Dt()), ue(Ee, "aria-label", Je()), Br(Ee, n(i)[et()]), ue(T, "min", nt()), ue(T, "max", n(Z)), ue(T, "step", Dt()), ue(T, "aria-label", `${Je() ?? ""} value`), Br(T, n(i)[et()]);
            }), J("input", Ee, (K) => p({ [et()]: Number(K.currentTarget.value) })), J("input", T, (K) => p({ [et()]: Number(K.currentTarget.value) })), k(je, Me);
          }), B(() => {
            j(st, n(Ue).title), j(bt, n(Ue).note);
          }), k(We, rt);
        });
        var Se = _(U, 2), re = h(Se), we = _(Se, 2), V = h(we), Be = _(we, 2);
        gt(Be, 17, () => df, er, (We, Ue) => {
          const rt = /* @__PURE__ */ F(() => f(n(Ue))), at = /* @__PURE__ */ F(() => n(i)[n(rt)]), st = /* @__PURE__ */ F(() => n(Ue).base[n(rt)]);
          var ut = Lm(), bt = h(ut), Ce = h(bt), je = _(Ce), Ze = h(je), ct = _(bt, 2), et = h(ct), Je = _(ct, 2);
          gt(Je, 17, () => o, er, (Y, Z) => {
            var Me = /* @__PURE__ */ F(() => la(n(Z), 3));
            let Fe = () => n(Me)[0], oe = () => n(Me)[1], pe = () => n(Me)[2];
            const Ee = /* @__PURE__ */ F(() => n(at)[Fe()] !== n(st)[Fe()]);
            var T = Cm();
            let ee;
            var K = h(T), se = h(K), me = _(K, 2), ve = _(me, 2), de = _(ve, 2);
            Xe(de, oe, () => n(Ee), () => () => p({
              [n(rt)]: { ...n(at), [Fe()]: n(st)[Fe()] }
            })), B(() => {
              ee = Ye(T, 1, "row svelte-1hh0fwb", null, ee, { moved: n(Ee) }), j(se, oe()), ue(me, "max", pe()), ue(me, "step", pe() === 1 ? 0.01 : 1), ue(me, "aria-label", `${n(d) ?? ""} ${s[n(Ue).dark].title ?? ""} ${oe() ?? ""}`), Br(me, n(at)[Fe()]), ue(ve, "max", pe()), ue(ve, "step", pe() === 1 ? 0.01 : 1), ue(ve, "aria-label", `${n(d) ?? ""} ${s[n(Ue).dark].title ?? ""} ${oe() ?? ""} value`), Br(ve, n(at)[Fe()]);
            }), J("input", me, (ke) => p({
              [n(rt)]: {
                ...n(at),
                [Fe()]: Number(ke.currentTarget.value)
              }
            })), J("input", ve, (ke) => p({
              [n(rt)]: {
                ...n(at),
                [Fe()]: Number(ke.currentTarget.value)
              }
            })), k(Y, T);
          });
          var nt = _(Je, 2);
          let ft;
          var Dt = h(nt);
          B(
            (Y, Z) => {
              j(Ce, `${s[n(Ue).dark].title ?? ""} `), j(Ze, n(d)), j(et, s[n(Ue).dark].note), ft = Ct(nt, "", ft, Y), j(Dt, Z);
            },
            [
              () => ({ background: m(n(at)) }),
              () => m(n(at))
            ]
          ), k(We, ut);
        });
        var ze = _(Be, 2), he = _(h(ze), 4);
        let ot;
        var fe = h(he), $ = h(fe), ye = _(fe, 2);
        Xe(ye, () => "Blur at the edge", () => n(i).blurEdge !== na.blurEdge, () => () => E("blurEdge"));
        var _e = _(ze, 2), Te = _(h(_e), 4);
        gt(Te, 21, () => l, er, (We, Ue) => {
          var rt = /* @__PURE__ */ F(() => la(n(Ue), 2));
          let at = () => n(rt)[0], st = () => n(rt)[1];
          var ut = Om(), bt = h(ut), Ce = h(bt), je = _(bt);
          B(() => {
            j(Ce, at()), j(je, ` — ${st() ?? ""}`);
          }), k(We, ut);
        });
        var Re = _(_e, 2), xe = _(h(Re), 4), $e = h(xe), Ae = _($e, 2), Ne = _(Ae, 2), ae = h(Ne), Oe = _(xe, 2);
        B(() => {
          j(re, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(V, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), ot = Ye(he, 1, "row toggle svelte-1hh0fwb", null, ot, { moved: n(i).blurEdge !== na.blurEdge }), Ud($, n(i).blurEdge), j(ae, n(u) ? "Copied" : "Copy"), Br(Oe, n(w));
        }), J("click", we, R), J("change", $, (We) => p({ blurEdge: We.currentTarget.checked })), J("click", $e, () => x(Ar)), J("click", Ae, () => x(na)), J("click", Ne, A);
      }
      k(D, X);
    };
    Q(C, (D) => {
      n(c) && D(G);
    });
  }
  B(() => {
    L = Ye(N, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(c) }), ue(q, "title", n(c) ? "Fold away" : "Open"), j(I, n(c) ? "–" : "+");
  }), Mc("innerWidth", (D) => y(v, D, !0)), J("click", q, () => y(c, !n(c))), k(e, N), Tt();
}
Pt(["click", "input", "change"]);
function Ro(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Fm = /* @__PURE__ */ z('<button><span class="n svelte-1n46o8q"> </span> </button>'), jm = /* @__PURE__ */ z("<h2> </h2>"), Bm = /* @__PURE__ */ z('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), qm = /* @__PURE__ */ z('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Hm = /* @__PURE__ */ z('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Ym = /* @__PURE__ */ z('<div class="tablehead svelte-1n46o8q"><!></div>'), Um = /* @__PURE__ */ z('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Km = /* @__PURE__ */ z("<!> <!> <!>", 1), Wm = /* @__PURE__ */ z('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Gm = /* @__PURE__ */ z('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Xm = /* @__PURE__ */ z(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Vm = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Zm = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Jm = /* @__PURE__ */ z('<div class="empty svelte-1n46o8q"><!></div>'), Qm = /* @__PURE__ */ z('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), $m = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), e0 = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), t0 = /* @__PURE__ */ z('<button class="svelte-1n46o8q">Add photos</button>'), n0 = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), r0 = /* @__PURE__ */ z('<div class="nothing svelte-1n46o8q"><!></div>'), a0 = /* @__PURE__ */ z('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function s0(e, t) {
  Et(t, !0);
  const r = location.pathname === "/tune", a = new nv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Hg : fg);
  let o = /* @__PURE__ */ ne("grid"), l = /* @__PURE__ */ ne(0), i = /* @__PURE__ */ ne(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ne(Rt([])), u = /* @__PURE__ */ ne(null), d = /* @__PURE__ */ ne(null), v = /* @__PURE__ */ ne(Rt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ne(null), g = /* @__PURE__ */ ne(null), m = /* @__PURE__ */ ne(null), w = /* @__PURE__ */ ne(null), p = /* @__PURE__ */ ne(null), x = /* @__PURE__ */ ne(!1), E = /* @__PURE__ */ ne(!1), R = /* @__PURE__ */ ne(!1), A = /* @__PURE__ */ ne(!1), N = /* @__PURE__ */ ne(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), L = /* @__PURE__ */ ne(null), H = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(0), I = /* @__PURE__ */ ne(null), C = /* @__PURE__ */ ne(Rt({})), G = /* @__PURE__ */ ne("newest");
  const D = /* @__PURE__ */ F(() => n(G) === "newest" || n(G) === "oldest");
  let X = /* @__PURE__ */ ne(Rt(
    sf()
    // "above" their days, "beside" them, or "off"
  )), U = /* @__PURE__ */ ne(Rt(tm())), Se = /* @__PURE__ */ ne(Rt(
    Bv()
    // how large the photographs are drawn, remembered too
  )), re = /* @__PURE__ */ ne(null), we = /* @__PURE__ */ ne(null), V = /* @__PURE__ */ ne(null), Be = /* @__PURE__ */ ne(null), ze = /* @__PURE__ */ ne(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const he = /* @__PURE__ */ F(() => n(V) ? n(Be) : n(we)), fe = /* @__PURE__ */ F(() => n(V) ? n(ze) : n(N));
  let $ = /* @__PURE__ */ ne(null), ye = /* @__PURE__ */ ne(!1), _e = /* @__PURE__ */ ne(Rt([])), Te = /* @__PURE__ */ ne(null), Re = null;
  const xe = /* @__PURE__ */ F(() => Gl[n(l)]), $e = /* @__PURE__ */ F(() => n(xe).table !== !1), Ae = /* @__PURE__ */ F(() => n($e) || n(xe).tree === !0), Ne = /* @__PURE__ */ F(() => n(xe).sheet !== !1 && (n(d) !== null || !n(Ae))), ae = /* @__PURE__ */ F(() => ({
    sort: n(G),
    ...Object.fromEntries(Object.entries(n(C)).filter(([, M]) => M.length > 0))
  })), Oe = /* @__PURE__ */ F(() => ({ ...n(ae), ...Ci(n(U)) })), Xe = /* @__PURE__ */ F(() => n(C).kind?.length ? { kind: n(C).kind } : {}), ot = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(V)?.day, ...n(Xe) })), We = /* @__PURE__ */ F(() => ({ ...n(ot), ...Ci(n(U)) })), Ue = /* @__PURE__ */ F(() => n(U).on ? "deck" : "plain"), rt = /* @__PURE__ */ F(() => n(_e).map((M) => M.key)), at = /* @__PURE__ */ F(() => Wp(n(_e))), st = /* @__PURE__ */ F(() => Zc(n(U)));
  zt(() => {
    n(st), nn(() => {
      y(_e, [], !0), n(
        H
        // it would bring back stacks that are gone
      )?.undo && y(H, null);
    });
  }), zt(() => {
    n(Oe), nn(() => {
      y(Te, null);
    });
  });
  const ut = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, bt = /* @__PURE__ */ F(() => ut(n(ae))), Ce = /* @__PURE__ */ F(() => ut(n(Oe))), je = /* @__PURE__ */ F(() => n(xe).rule === !1 || n(v).size === 0 ? [] : n(c).filter((M) => n(v).has(M.key)).map((M) => n(xe).toRule(M, n(i))).filter((M) => M && jc(n(g)?.rules ?? [], M) !== "exclude")), Ze = /* @__PURE__ */ F(() => (n(g)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), ct = Zd();
  function et(M, le = null) {
    const { text: Le, again: dt } = Kg(M), yt = new Set(n(L)?.retries);
    le && dt && yt.add(le), y(L, { text: Le, retries: yt }, !0);
  }
  function Je() {
    const { retries: M } = n(L);
    y(L, null);
    for (const le of M) le();
  }
  async function nt(M, le = null) {
    try {
      return n(L)?.retries.size || y(L, null), await M();
    } catch (Le) {
      return et(Le, le), null;
    }
  }
  function ft(M, { undo: le = null } = {}) {
    y(H, { text: M, undo: le }, !0);
  }
  const Dt = () => n(he)?.refresh();
  async function Y(M) {
    const le = await M;
    return n(L)?.retries.has(Dt) && y(L, null), le;
  }
  function Z({ error: M, ...le }) {
    return M && et(M, Dt), le;
  }
  const Me = Jd(
    () => {
      y(E, !0), nt(async () => {
        const M = n(d), le = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Le, value: dt } = await ct(() => Ht.counts(M, le));
        Le || (y(g, dt, !0), y(m, M, !0));
      }).finally(() => {
        y(E, !1);
      });
    },
    220
  );
  async function Fe() {
    y(w, "loading");
    const M = await nt(() => Ht.files());
    y(w, M, !0), y(x, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function oe(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      y(c, [], !0);
      return;
    }
    y(A, !0);
    const le = n(xe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    M && (le.live = "1");
    const Le = await nt(() => Ht.screen(n(xe).name, le));
    y(c, Le?.rows ?? [], !0), y(A, !1);
  }
  let pe = !1;
  zt(() => {
    n(l), n(o), nn(() => {
      y(u, null), y(d, null), y(i, null), se(), n(o) === "triage" && (oe(), Me.now(), pe || (pe = !0, Fe()));
    });
  }), zt(() => {
    n(i), nn(() => {
      n(o) === "triage" && (se(), oe());
    });
  });
  async function Ee() {
    await nt(
      async () => {
        y(I, await Ht.facets(), !0);
      },
      Ee
    );
  }
  bn(Ee), zt(() => {
    if (!n(I)) return;
    const M = n(I).stacking?.levels ?? [];
    nn(() => {
      const le = nm(n(U), M);
      le !== n(U) && y(U, Pi(le), !0);
    });
  });
  function T(M, le) {
    y(C, { ...n(C), [M]: le }, !0);
  }
  function ee(M) {
    if (n(xe).sheet !== !1) {
      if (n(xe).drill && !n(i)) {
        y(u, M.key, !0), y(
          d,
          {
            ...n(xe).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, M.key, !0), Me();
        return;
      }
      y(u, M.key, !0), y(
        d,
        {
          ...n(xe).toRule(M, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Me();
    }
  }
  function K(M, le, Le) {
    const dt = new Set(n(v)), yt = !dt.has(M.key), ln = Le && n(f) !== null ? n(c).findIndex((_t) => _t.key === n(f)) : -1, [gn, Bt] = ln < 0 ? [le, le] : ln < le ? [ln, le] : [le, ln];
    for (let _t = gn; _t <= Bt; _t++)
      yt ? dt.add(n(c)[_t].key) : dt.delete(n(c)[_t].key);
    y(v, dt, !0), y(f, M.key, !0);
  }
  function se() {
    y(v, /* @__PURE__ */ new Set(), !0), y(f, null);
  }
  function me(M) {
    y(d, M, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), Me();
  }
  function ve(M = !1) {
    y(d, null), y(u, null), M && y(i, null), Me.now();
  }
  async function de() {
    y(
      x,
      !0
      // the distinct-content number now says so on its face
    ), od(q), await oe(), Me.now();
  }
  async function ke() {
    if (!n(d)) return;
    y(R, !0);
    const M = n(d).at === "end" ? void 0 : 0, le = await nt(() => Ht.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(xe).id} ${n(xe).title}`
      },
      M
    ));
    y(R, !1), le && (y(d, null), y(u, null), await de());
  }
  async function Pe() {
    const M = n(je);
    if (!M.length) {
      se();
      return;
    }
    y(R, !0);
    for (const le of M)
      if (!await nt(() => Ht.addRule({
        column: le.column,
        op: le.op,
        value: le.value,
        decision: "exclude",
        note: `screen ${n(xe).id} ${n(xe).title}`
      }))) break;
    y(R, !1), se(), y(d, null), y(u, null), await de();
  }
  async function qe(M) {
    if (!M || bl(n(Ze), M)) return;
    y(R, !0);
    const le = await nt(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(xe).id} ${n(xe).title}`
    }));
    y(R, !1), le && await de();
  }
  const He = (M) => qe(Fc(M.p ?? "")), Ke = (M) => qe(M.key);
  async function Ie(M) {
    y(R, !0), await nt(() => Ht.deleteRule(M.id)), y(R, !1), await de();
  }
  async function lt(M, le) {
    y(R, !0), await nt(() => Ht.moveRule(M.id, le)), y(R, !1), await de();
  }
  async function wt() {
    await nt(async () => {
      y(I, await Ht.facets(), !0);
    });
  }
  async function kt(M, le) {
    const Le = await nt(() => Ht.override(M.s, le));
    return Le ? (y(x, !0), Me(), Le.decision) : M.o ?? null;
  }
  async function Ot(M) {
    if (n(o) !== "grid") return Ht.page(n(d), M);
    const le = n(Ce), Le = M ? 1e3 : 200, dt = await Y(Ht.photos({ limit: Le, ...n(Oe), ...M || {} }));
    return n(_e).length && le === n(Ce) && y(_e, Up(n(_e), dt.photos.map(xa)), !0), dt;
  }
  const Yt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function on(M, le, Le, dt = !1) {
    if (n(o) === "grid") {
      if (n(ye) && !n(V)) {
        if (dt && n(Te) !== null) {
          const yt = n(we)?.itemsBetween(n(Te), Le) ?? [];
          y(_e, So(n(_e), yt.map(xa), !jt(M)), !0);
        } else
          y(_e, ii(n(_e), xa(M)), !0);
        y(Te, Le, !0);
        return;
      }
      Qt(M, le, Le);
      return;
    }
    nt(() => Ht.revealOrigin(M.id));
  }
  function Qt(M, le, Le) {
    y(
      re,
      {
        name: M.k ?? null,
        frames: Yt(M),
        cover: M.id,
        origin: le && Z1(le),
        prints: le ? J1(le) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const jt = (M) => n(_e).some((le) => le.key === Qs(M));
  function Ft(M, le) {
    Re = {
      from: n(_e),
      adding: M === null || !jt(M)
    }, le !== null && y(Te, le, !0);
  }
  function $t(M) {
    y(_e, So(Re.from, M.map(xa), Re.adding), !0);
  }
  function ie() {
    Re = null;
  }
  function De() {
    y(_e, [], !0), y(Te, null);
  }
  function Ge() {
    const M = n(_e);
    De(), !(M.length < 2) && ft("Selection cleared", {
      undo: () => {
        y(ye, !0), y(_e, M, !0);
      }
    });
  }
  function ht(M, le) {
    y(ye, !0), y(_e, ii(n(_e), xa(M)), !0), y(Te, le, !0);
  }
  async function ge(M, le = !1) {
    const Le = n(Ce), { from: dt, items: yt } = await n(we)?.dayAround(M) ?? { from: M, items: [] };
    !yt.length || Le !== n(Ce) || (y(ye, !0), y(_e, So(n(_e), yt.map(xa), le || !yt.every(jt)), !0), y(Te, dt, !0));
  }
  function Ut(M, le) {
    n(ye) ? ge(le) : M && Qr({ day: M }, le);
  }
  const Fn = /* @__PURE__ */ F(() => n(re) !== null && Ro(n(re).at, -1, n(fe).count, n(fe).exhausted) !== null), or = /* @__PURE__ */ F(() => n(re) !== null && Ro(n(re).at, 1, n(fe).count, n(fe).exhausted) !== null), wr = 120;
  let Pn = !1, Gr = 0;
  async function vn(M, le = !1) {
    const Le = performance.now();
    if (!n(re) || Pn || le && Le - Gr < wr) return;
    const dt = Ro(n(re).at, M, n(fe).count, n(fe).exhausted);
    if (dt !== null) {
      Gr = Le, Pn = !0;
      try {
        const yt = await n(he)?.walkTo(dt);
        if (!yt || !n(re)) return;
        Qt(yt.item, yt.tile, dt), n(re).still = !0;
      } finally {
        Pn = !1;
      }
    }
  }
  zt(() => {
    const M = n(re)?.at;
    if (M === void 0 || Nn && !n(re).still) return;
    const le = setTimeout(
      () => {
        for (const Le of [M + 1, M - 1]) {
          const dt = Le >= 0 && Le < n(fe).count ? n(he)?.tileAt(Le)?.item : null;
          dt && !(Nn && dt.m) && (new Image().src = Js(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(le);
  });
  async function Xt() {
    const M = n(re)?.at ?? null;
    y(re, null), await Kr(), M !== null && n(he)?.focusTile(M);
  }
  function Jn(M) {
    nt(() => Ht.revealPhoto(M.id));
  }
  let Cn = /* @__PURE__ */ ne(!1);
  async function Xr(M) {
    if (n(Cn)) return !1;
    y(Cn, !0);
    try {
      return await nt(async () => (await Ht.fixStack(M), !0)) ? (n(
        V
        // hidden, so it waits until it is shown
      ) && n(we)?.refresh(), await n(he)?.refresh(), !0) : !1;
    } finally {
      y(Cn, !1);
    }
  }
  async function Ba(M, le) {
    const { frames: Le, cover: dt, taken: yt } = n(re), ln = M === "cover" ? Zg(Le, le) : M === "remove" ? Jg(le) : Qg(Le, yt);
    if (!await Xr(ln) || (ft(M === "reset" && Le.length === 1 ? "Put back in its stack" : qa[M]), !n(re))) return;
    const gn = M === "remove" ? Le.filter((En) => En.id !== le.id) : Le, Bt = M === "cover" ? le : gn.find((En) => En.id === dt) ?? gn[0], _t = await n(he)?.indexOf(Bt.id) ?? -1;
    if (!n(re)) return;
    if (_t < 0) {
      y(re, null);
      return;
    }
    const { item: Mn, tile: cr } = n(he).tileAt(_t);
    Qt(Mn, cr, _t), n(re).still = !0, n(re).taken = M === "remove" ? [...yt, le.s] : M === "reset" ? [] : yt;
  }
  const qa = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function lr() {
    const [M] = n(_e)[0].ids, { photos: le } = n(at);
    if (!await Xr(Vg(n(_e)))) return;
    De(), ft(`Stacked ${vt(le)} photos`);
    const Le = await n(we)?.indexOf(M) ?? -1;
    Le >= 0 && n(we).flash(Le);
  }
  function jn(M, le, Le, dt, yt) {
    y($, { item: M, tile: le, at: Le, x: dt, y: yt }, !0);
  }
  function Vr() {
    const M = n($)?.at ?? null;
    y($, null), M !== null && n(he)?.focusTile(M);
  }
  function Zr({ item: M, tile: le, at: Le }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Qt(M, le, Le)
      },
      ...n(V) ? [] : [
        {
          label: "Same day",
          run: () => Qr({ photo: M.id }, Le)
        }
      ],
      ...Nn ? [] : [{ label: "Show in folder", run: () => Jn(M) }],
      ...n(V) ? [] : [
        {
          label: jt(M) ? "Deselect" : "Select",
          run: () => ht(M, Le)
        }
      ],
      ...n(ye) && !n(V) && n(D) && n(X) !== "off" ? [{ label: "Select whole day", run: () => ge(Le, !0) }] : []
    ];
  }
  const ms = (M) => Ht.day({ photo: M, ...n(Xe) }).catch(() => null), yr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Ha(M, le) {
    const Le = await nt(() => Ht.day({ ...M, ...n(Xe) }), le);
    return Le && !Le.day && ft("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let Jr = null;
  async function Qr(M, le) {
    const Le = await Ha(M, () => Qr(M, le));
    if (!Le || n(V)) return;
    const dt = M.photo ?? null;
    y(re, null), Jr = le, n(
      we
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", yr(Le.day)), y(V, { ...Le, photo: dt }, !0);
  }
  async function It(M) {
    const le = await Ha({ day: M }, () => It(M));
    !le || !n(V) || (history.replaceState({ ...history.state, photo: null }, "", yr(le.day)), y(V, { ...le, photo: null }, !0));
  }
  function ir() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", yr(null)), Sn();
  }
  async function Sn() {
    y(re, null), y($, null), n(V) && (y(V, null), await Kr(), Jr !== null && n(we)?.flash(Jr), Jr = null);
  }
  async function Dr() {
    const M = new URLSearchParams(location.search).get("day"), le = M ? await Ha({ day: M }, Dr) : null;
    if (!le) {
      Sn();
      return;
    }
    y(re, null), y($, null), y(V, { ...le, photo: history.state?.photo ?? null }, !0);
  }
  bn(Dr), zt(() => {
    const M = n(V)?.photo, le = n(Be);
    !M || !le || nn(async () => {
      const Le = await le.indexOf(M);
      Le < 0 || n(V)?.photo !== M || (await le.walkTo(Le), le.flash(Le));
    });
  });
  const Ya = (M) => Y(Ht.photos({ limit: 500, ...n(We), ...M || {} }));
  async function io() {
    const { photos: M } = n(at);
    try {
      await navigator.clipboard.writeText(Xp(
        {
          stacking: n(U),
          sort: n(G),
          filters: n(C)
        },
        n(_e)
      )), ft(`Copied the ${M === 1 ? "id" : "ids"} of ${vt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        L,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ua(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(re) || n($) || document.querySelector(".popover") || (n(V) ? ir() : n(_e).length ? Ge() : y(ye, !1));
  }
  zt(() => {
    document.title = n(V) ? `${Pr(n(V).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ka = a0();
  Lt("popstate", sn, Dr), Lt("keydown", sn, Ua, !0);
  var pa = Qe(Ka);
  {
    var Fr = (M) => {
      var le = Gn(), Le = Qe(le);
      {
        let dt = /* @__PURE__ */ F(() => n(D) ? n(X) : null), yt = /* @__PURE__ */ F(() => !Nn && n(U).on && n(_e).length > 1 ? lr : null), ln = /* @__PURE__ */ F(() => Nn ? () => nt(Ht.signOut) : null);
        Cd(Le, () => n(s), (gn, Bt) => {
          Bt(gn, {
            get facets() {
              return n(I);
            },
            get filters() {
              return n(C);
            },
            get sort() {
              return n(G);
            },
            get dates() {
              return n(dt);
            },
            get stacking() {
              return n(U);
            },
            get total() {
              return n(fe).total;
            },
            get tiles() {
              return n(fe).tiles;
            },
            get stacked() {
              return n(fe).stacked;
            },
            get loading() {
              return n(fe).loading;
            },
            get day() {
              return n(V);
            },
            onday: It,
            onleaveday: ir,
            get selecting() {
              return n(ye);
            },
            get selectedTally() {
              return n(at);
            },
            onfilter: T,
            onsort: (_t) => y(G, _t, !0),
            ondates: (_t) => y(X, of(_t), !0),
            onstack: (_t) => y(U, Pi(_t), !0),
            get size() {
              return n(Se);
            },
            onzoom: (_t) => y(Se, qv(_t), !0),
            onclear: () => y(C, {}, !0),
            onselecting: (_t) => {
              y(ye, _t, !0), _t || Ge();
            },
            oncopy: io,
            get onstackthese() {
              return n(yt);
            },
            get fixing() {
              return n(Cn);
            },
            ondeselect: Ge,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(ln);
            }
          });
        });
      }
      k(M, le);
    };
    Q(pa, (M) => {
      n(o) === "grid" && M(Fr);
    });
  }
  var Wa = _(pa, 2);
  {
    var _s = (M) => {
      Dm(M, {});
    };
    Q(Wa, (M) => {
      r && M(_s);
    });
  }
  var ma = _(Wa, 2);
  let Ga;
  var _a = h(ma);
  {
    var bs = (M) => {
      var le = Wm(), Le = h(le), dt = _(Le, 4);
      gt(dt, 21, () => Gl, er, (Kt, cn, ur) => {
        var qt = Fm();
        let Tn;
        var Qn = h(qt), xr = h(Qn), un = _(Qn, 1, !0);
        B(() => {
          Tn = Ye(qt, 1, "nav svelte-1n46o8q", null, Tn, { on: ur === n(l) }), ue(qt, "aria-current", ur === n(l) ? "page" : void 0), j(xr, n(cn).id), j(un, n(cn).title);
        }), J("click", qt, () => y(l, ur, !0)), k(Kt, qt);
      });
      var yt = _(dt, 2);
      {
        var ln = (Kt) => {
          var cn = jm(), ur = h(cn);
          B(() => j(ur, n(xe).picker)), k(Kt, cn);
        };
        Q(yt, (Kt) => {
          n(xe).picker && Kt(ln);
        });
      }
      var gn = _(yt, 2);
      {
        var Bt = (Kt) => {
          var cn = Km(), ur = Qe(cn);
          {
            var qt = (un) => {
              var wn = Ym(), yn = h(wn);
              {
                var $n = (fr) => {
                  var hr = Bm(), xn = Qe(hr), vr = /* @__PURE__ */ F(() => ve.bind(null, !0)), Va = _(xn, 2), Za = h(Va);
                  B(() => j(Za, `in ${n(i) ?? ""}`)), J("click", xn, function(...Ja) {
                    n(vr)?.apply(this, Ja);
                  }), k(fr, hr);
                }, dr = (fr) => {
                  var hr = Hm(), xn = Qe(hr), vr = h(xn), Va = _(xn, 2);
                  {
                    var Za = (Ja) => {
                      var $c = qm();
                      k(Ja, $c);
                    };
                    Q(Va, (Ja) => {
                      n(c)[0]?.scope === "whole inventory" && Ja(Za);
                    });
                  }
                  B(() => j(vr, n(xe).relive)), J("click", xn, () => oe(!0)), k(fr, hr);
                };
                Q(yn, (fr) => {
                  n(xe).drill && n(i) ? fr($n) : fr(dr, -1);
                });
              }
              k(un, wn);
            };
            Q(ur, (un) => {
              (n(xe).drill && n(i) || n(xe).relive) && un(qt);
            });
          }
          var Tn = _(ur, 2);
          {
            var Qn = (un) => {
              var wn = Um();
              k(un, wn);
            };
            Q(Tn, (un) => {
              n(A) && un(Qn);
            });
          }
          var xr = _(Tn, 2);
          {
            let un = /* @__PURE__ */ F(() => n(g)?.rules ?? []);
            fm(xr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(xe);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(v);
              },
              get rules() {
                return n(un);
              },
              get picked() {
                return n(u);
              },
              onpick: ee,
              oncheck: K
            });
          }
          k(Kt, cn);
        };
        Q(gn, (Kt) => {
          n($e) && Kt(Bt);
        });
      }
      var _t = _(gn, 2);
      {
        var Mn = (Kt) => {
          Am(Kt, {
            get root() {
              return Na;
            },
            get version() {
              return n(q);
            },
            get excludedDirs() {
              return n(Ze);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (cn) => nt(() => Ht.tree(cn)),
            onpick: ee,
            onexclude: Ke
          });
        };
        Q(_t, (Kt) => {
          n(xe).tree && Kt(Mn);
        });
      }
      var cr = _(_t, 2);
      {
        let Kt = /* @__PURE__ */ F(() => n(g)?.rules ?? []), cn = /* @__PURE__ */ F(() => n(g)?.unmatched ?? null);
        Yp(cr, {
          get rules() {
            return n(Kt);
          },
          get unmatched() {
            return n(cn);
          },
          get busy() {
            return n(R);
          },
          ondelete: Ie,
          onmove: lt
        });
      }
      var En = _(cr, 2);
      Op(En, { oncomplete: wt }), J("click", Le, () => y(o, "grid")), k(M, le);
    };
    Q(_a, (M) => {
      n(o) === "triage" && M(bs);
    });
  }
  var ws = _(_a, 2), ys = h(ws);
  {
    var xs = (M) => {
      var le = Qm(), Le = Qe(le), dt = h(Le), yt = _(Le, 2), ln = h(yt), gn = _(yt, 2);
      lv(gn, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(w);
        },
        get filesAt() {
          return n(p);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(E);
        },
        onfiles: Fe
      });
      var Bt = _(gn, 2);
      {
        var _t = (qt) => {
          kp(qt, {});
        };
        Q(Bt, (qt) => {
          n(xe).name === "dimensions" && qt(_t);
        });
      }
      var Mn = _(Bt, 2);
      {
        var cr = (qt) => {
          var Tn = Gm(), Qn = h(Tn), xr = h(Qn), un = _(Qn, 2), wn = h(un);
          {
            var yn = (xn) => {
              var vr = dn("Already excluded.");
              k(xn, vr);
            }, $n = (xn) => {
              var vr = dn();
              B(
                (Va, Za) => j(vr, `Saves ${Va ?? ""} exclude ${n(je).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Za ?? ""}`),
                [
                  () => vt(n(je).length),
                  () => n(je).length < n(v).size ? ` ${vt(n(v).size - n(je).length)} already excluded.` : ""
                ]
              ), k(xn, vr);
            };
            Q(wn, (xn) => {
              n(je).length ? xn($n, -1) : xn(yn);
            });
          }
          var dr = _(un, 2), fr = h(dr), hr = _(dr, 2);
          B(
            (xn, vr) => {
              j(xr, `${xn ?? ""} ticked`), dr.disabled = n(R) || !n(je).length, j(fr, vr), hr.disabled = n(R);
            },
            [
              () => vt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${vt(n(je).length)}`
            ]
          ), J("click", dr, Pe), J("click", hr, se), k(qt, Tn);
        };
        Q(Mn, (qt) => {
          n(v).size && qt(cr);
        });
      }
      var En = _(Mn, 2);
      {
        let qt = /* @__PURE__ */ F(() => n(m) === n(d) ? n(g) : null);
        Fp(En, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(xe);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(qt);
          },
          get busy() {
            return n(E);
          },
          onedit: me,
          onconfirm: ke,
          onclear: ve
        });
      }
      var Kt = _(En, 2);
      {
        var cn = (qt) => {
          var Tn = Xm(), Qn = h(Tn), xr = h(Qn);
          {
            var un = (yn) => {
              var $n = dn("No kept files match.");
              k(yn, $n);
            }, wn = (yn) => {
              var $n = dn();
              B((dr) => j($n, `${dr ?? ""} files${n(N).loading ? " · loading…" : ""}`), [() => vt(n(N).total ?? n(N).count)]), k(yn, $n);
            };
            Q(xr, (yn) => {
              n(N).exhausted && !n(N).count ? yn(un) : yn(wn, -1);
            });
          }
          k(qt, Tn);
        }, ur = (qt) => {
          var Tn = Jm(), Qn = h(Tn);
          {
            var xr = (wn) => {
              var yn = Vm();
              k(wn, yn);
            }, un = (wn) => {
              var yn = Zm(), $n = Qe(yn), dr = h($n), fr = _($n, 2), hr = h(fr);
              B(() => {
                j(dr, `${n(xe).prompt ?? ""} on the left`), j(hr, `Its files appear here${n(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(wn, yn);
            };
            Q(Qn, (wn) => {
              n(xe).sheet === !1 ? wn(xr) : wn(un, -1);
            });
          }
          k(qt, Tn);
        };
        Q(Kt, (qt) => {
          n(Ne) ? qt(cn) : qt(ur, -1);
        });
      }
      B(() => {
        j(dt, n(xe).title), j(ln, n(xe).blurb);
      }), k(M, le);
    };
    Q(ys, (M) => {
      n(o) === "triage" && M(xs);
    });
  }
  var Xa = _(ys, 2);
  {
    var b = (M) => {
      var le = Gn(), Le = Qe(le);
      Bo(Le, () => n(o), (dt) => {
        {
          let yt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(st) : ""), ln = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), gn = /* @__PURE__ */ F(() => n(o) === "triage"), Bt = /* @__PURE__ */ F(() => n(o) === "grid" && n(ye)), _t = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ue) : "plain"), Mn = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Se) : void 0), cr = /* @__PURE__ */ F(() => !n(V)), En = /* @__PURE__ */ F(() => n(o) === "grid" && n(D) ? n(G) : null), Kt = /* @__PURE__ */ F(() => n(o) === "grid" ? jn : null);
          _n(
            Ri(dt, {
              get key() {
                return n(bt);
              },
              get grouped() {
                return n(yt);
              },
              fetchPage: Ot,
              get total() {
                return n(ln);
              },
              get triage() {
                return n(gn);
              },
              get excludedDirs() {
                return n(Ze);
              },
              get selecting() {
                return n(Bt);
              },
              get selectedKeys() {
                return n(rt);
              },
              get look() {
                return n(_t);
              },
              get tall() {
                return n(Mn);
              },
              get active() {
                return n(cr);
              },
              get dated() {
                return n(En);
              },
              get dates() {
                return n(X);
              },
              onDay: Ut,
              get onMenu() {
                return n(Kt);
              },
              onActivate: on,
              onOverride: kt,
              onExcludeFolder: He,
              onSweepStart: Ft,
              onSweepMove: $t,
              onSweepEnd: ie,
              onState: (cn) => y(N, { ...n(N), ...Z(cn) }, !0)
            }),
            (cn) => y(we, cn, !0),
            () => n(we)
          );
        }
      }), k(M, le);
    };
    Q(Xa, (M) => {
      (n(Ne) || n(o) === "grid") && M(b);
    });
  }
  var S = _(Xa, 2);
  {
    var P = (M) => {
      var le = r0(), Le = h(le);
      {
        var dt = (Bt) => {
          var _t = $m(), Mn = _(Qe(_t), 2);
          J("click", Mn, ir), k(Bt, _t);
        }, yt = (Bt) => {
          var _t = e0(), Mn = _(Qe(_t), 2);
          J("click", Mn, () => y(C, {}, !0)), k(Bt, _t);
        }, ln = /* @__PURE__ */ F(() => Object.values(n(C)).some((Bt) => Bt.length)), gn = (Bt) => {
          var _t = n0(), Mn = _(Qe(_t), 2);
          {
            var cr = (En) => {
              var Kt = t0();
              J("click", Kt, () => location.assign("/add")), k(En, Kt);
            };
            Q(Mn, (En) => {
              Nn || En(cr);
            });
          }
          k(Bt, _t);
        };
        Q(Le, (Bt) => {
          n(V) ? Bt(dt) : n(ln) ? Bt(yt, 1) : Bt(gn, -1);
        });
      }
      k(M, le);
    };
    Q(S, (M) => {
      n(o) === "grid" && n(fe).total === 0 && !n(fe).loading && M(P);
    });
  }
  var O = _(S, 2);
  {
    var W = (M) => {
      {
        let le = /* @__PURE__ */ F(() => JSON.stringify(n(ot)));
        _n(
          Ri(M, {
            get key() {
              return n(le);
            },
            get grouped() {
              return n(st);
            },
            fetchPage: Ya,
            get look() {
              return n(Ue);
            },
            get tall() {
              return n(Se);
            },
            onMenu: jn,
            onActivate: on,
            onState: (Le) => y(ze, { ...n(ze), ...Z(Le) }, !0)
          }),
          (Le) => y(Be, Le, !0),
          () => n(Be)
        );
      }
    };
    Q(O, (M) => {
      n(V) && M(W);
    });
  }
  var ce = _(ma, 2);
  {
    var be = (M) => {
      {
        let le = /* @__PURE__ */ F(() => Nn ? null : n(re).name), Le = /* @__PURE__ */ F(() => n(V) ? null : (yt) => Qr({ photo: yt }, n(re).at)), dt = /* @__PURE__ */ F(() => Nn ? null : Jn);
        _p(M, {
          get frames() {
            return n(re).frames;
          },
          get cover() {
            return n(re).cover;
          },
          get origin() {
            return n(re).origin;
          },
          get prints() {
            return n(re).prints;
          },
          get name() {
            return n(le);
          },
          get still() {
            return n(re).still;
          },
          get fixing() {
            return n(Cn);
          },
          onfix: Ba,
          caption: ms,
          get onsameday() {
            return n(Le);
          },
          get back() {
            return n(Fn);
          },
          get forward() {
            return n(or);
          },
          onstep: vn,
          get onreveal() {
            return n(dt);
          },
          onclose: Xt
        });
      }
    };
    Q(ce, (M) => {
      n(re) && M(be);
    });
  }
  var Ve = _(ce, 2);
  {
    var tt = (M) => {
      {
        let le = /* @__PURE__ */ F(() => Zr(n($)));
        Rc(M, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(le);
          },
          onclose: Vr
        });
      }
    };
    Q(Ve, (M) => {
      n($) && M(tt);
    });
  }
  var it = _(Ve, 2);
  let Mt;
  var Nt = h(it);
  {
    var Ln = (M) => {
      {
        let le = /* @__PURE__ */ F(() => n(L)?.text), Le = /* @__PURE__ */ F(() => n(L)?.retries.size ? { label: "Try again", run: Je } : null);
        Li(M, {
          error: !0,
          get text() {
            return n(le);
          },
          get action() {
            return n(Le);
          },
          onclose: () => y(L, null)
        });
      }
    };
    Q(Nt, (M) => {
      n(L) && M(Ln);
    });
  }
  var Bn = _(Nt, 2);
  {
    var At = (M) => {
      var le = Gn(), Le = Qe(le);
      Bo(Le, () => n(H), (dt) => {
        {
          let yt = /* @__PURE__ */ F(() => n(H)?.text), ln = /* @__PURE__ */ F(() => n(H)?.undo ? { label: "Undo", run: n(H).undo } : null);
          Li(dt, {
            get text() {
              return n(yt);
            },
            get action() {
              return n(ln);
            },
            onclose: () => y(H, null)
          });
        }
      }), k(M, le);
    };
    Q(Bn, (M) => {
      n(H) && M(At);
    });
  }
  B(() => {
    Ga = Ye(ma, 1, "shell", null, Ga, { bare: n(o) === "grid" }), Mt = Ye(it, 1, "status", null, Mt, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(re) || n(ye) && !n(V))
    });
  }), k(e, Ka), Tt();
}
Pt(["click"]);
eh();
vl();
Md(location.pathname === "/add" ? Qh : s0, { target: document.getElementById("app") });
