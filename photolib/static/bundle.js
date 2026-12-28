var So = Array.isArray, yc = Array.prototype.indexOf, cs = Array.prototype.includes, ks = Array.from, xc = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, kc = Object.getOwnPropertyDescriptors, Sc = Object.prototype, Ec = Array.prototype, Jl = Object.getPrototypeOf, Vo = Object.isExtensible;
function Mc(e) {
  return typeof e == "function";
}
const Dt = () => {
};
function Tc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ql() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Ac(e, t, r = !1) {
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
const ln = 2, wa = 4, Ss = 8, $l = 1 << 24, Hn = 16, Kn = 32, Tr = 64, Qs = 128, Yn = 512, $t = 1024, en = 2048, nr = 4096, _n = 8192, On = 16384, la = 32768, $s = 1 << 25, jr = 65536, us = 1 << 17, Rc = 1 << 18, Ma = 1 << 19, Pc = 1 << 20, vr = 1 << 25, aa = 65536, ds = 1 << 21, ba = 1 << 22, Nr = 1 << 23, ea = Symbol("$state"), Cc = Symbol("legacy props"), Lc = Symbol(""), ei = Symbol("attributes"), eo = Symbol("class"), to = Symbol("style"), no = Symbol("text"), as = Symbol("form reset"), Ua = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Oc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function zc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Nc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Ic(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function jc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Fc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Dc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Bc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function qc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Hc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Yc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Kc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Uc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Wc = 1, Gc = 2, ti = 4, Xc = 8, Vc = 16, Zc = 1, Jc = 4, Qc = 8, $c = 16, eu = 1, tu = 2, nu = 4, ni = 1, ru = 2, Jt = Symbol("uninitialized"), au = "http://www.w3.org/1999/xhtml";
function su() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ou() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function lu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ri(e) {
  return e === this.v;
}
function iu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ai(e) {
  return !iu(e, this.v);
}
let pn = null;
function ya(e) {
  pn = e;
}
function xt(e, t = !1, r) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ft
    ),
    l: null
  };
}
function kt(e) {
  var t = (
    /** @type {ComponentContext} */
    pn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      ki(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, pn = t.p, e ?? /** @type {T} */
  {};
}
function si() {
  return !0;
}
let Zr = [];
function oi() {
  var e = Zr;
  Zr = [], Tc(e);
}
function Jn(e) {
  if (Zr.length === 0 && !Da) {
    var t = Zr;
    queueMicrotask(() => {
      t === Zr && oi();
    });
  }
  Zr.push(e);
}
function cu() {
  for (; Zr.length > 0; )
    oi();
}
function li(e) {
  var t = ft;
  if (t === null)
    return bt.f |= Nr, e;
  if ((t.f & la) === 0 && (t.f & wa) === 0)
    throw e;
  zr(e, t);
}
function zr(e, t) {
  if (!(t !== null && (t.f & On) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Qs) !== 0) {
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
const uu = -7169;
function Kt(e, t) {
  e.f = e.f & uu | t;
}
function Eo(e) {
  (e.f & Yn) !== 0 || e.deps === null ? Kt(e, $t) : Kt(e, nr);
}
function ii(e) {
  if (e !== null)
    for (const t of e)
      (t.f & ln) === 0 || (t.f & aa) === 0 || (t.f ^= aa, ii(
        /** @type {Derived} */
        t.deps
      ));
}
function ci(e, t, r) {
  (e.f & en) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), ii(e.deps), Kt(e, $t);
}
let Qa = !1;
function du(e) {
  var t = Qa;
  try {
    return Qa = !1, [e(), Qa];
  } finally {
    Qa = t;
  }
}
function ui(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Jn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Zo = !1;
function fu() {
  Zo || (Zo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[as]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function hu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ga(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function mr(e) {
  var t = bt, r = ft;
  Un(null), gr(null);
  try {
    return e();
  } finally {
    Un(t), gr(r);
  }
}
function vu(e, t, r, a = r) {
  e.addEventListener(t, () => mr(r));
  const s = (
    /** @type {any} */
    e[as]
  );
  s ? e[as] = () => {
    s(), a(!0);
  } : e[as] = () => a(!0), fu();
}
function pu(e) {
  let t = 0, r = sa(0), a;
  return () => {
    Po() && (n(r), Es(() => (t === 0 && (a = Qt(() => e(() => Ba(r)))), t += 1, () => {
      Jn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ba(r));
      });
    })));
  };
}
var gu = jr | Ma;
function mu(e, t, r, a) {
  new bu(e, t, r, a);
}
class bu {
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
  #b = pu(() => (this.#d = sa(this.#p), () => {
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
        ft
      );
      l.b = this, l.f |= Qs, a(o);
    }, this.parent = /** @type {Effect} */
    ft.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Xa(() => {
      this.#h();
    }, gu);
  }
  #m() {
    try {
      this.#o = qn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Jn(s), r && (this.#i = qn(() => {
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
        lu();
        return;
      }
      r = !0, a && Uc(), this.#i !== null && na(this.#i, () => {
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
    t && (this.is_pending = !0, this.#n = qn(() => t(this.#e)), Jn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Er();
      r.append(a), this.#o = this.#v(() => qn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, na(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ut
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = qn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Lo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = qn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ut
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
    ci(t, this.#f, this.#g);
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
    var r = ft, a = bt, s = pn;
    gr(this.#a), Un(this.#a), ya(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return li(o), null;
    } finally {
      gr(r), Un(a), ya(s);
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
      this.#u = !1, this.#d && xa(this.#d, this.#p);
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
    ut?.is_fork ? (this.#o && ut.skip_effect(this.#o), this.#n && ut.skip_effect(this.#n), this.#i && ut.skip_effect(this.#i), ut.oncommit(() => {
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
          return qn(() => {
            var c = (
              /** @type {Effect} */
              ft
            );
            c.b = this, c.f |= Qs, r(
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
    Jn(() => {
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
function _u(e, t, r, a) {
  const s = qa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ft
  ), i = wu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & On) === 0) {
      i();
      try {
        a([...l, ...g]);
      } catch (m) {
        zr(m, c);
      }
      fs();
    }
  }
  var v = di();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ yu(g))).then(d).catch((g) => zr(g, c)).finally(v);
  }
  u ? u.then(() => {
    i(), f(), fs();
  }) : f();
}
function wu() {
  var e = (
    /** @type {Effect} */
    ft
  ), t = bt, r = pn, a = (
    /** @type {Batch} */
    ut
  );
  return function(o = !0) {
    gr(e), Un(t), ya(r), o && (e.f & On) === 0 && (a?.activate(), a?.apply());
  };
}
function fs(e = !0) {
  gr(null), Un(null), ya(null), e && ut?.deactivate();
}
function di() {
  var e = (
    /** @type {Effect} */
    ft
  ), t = e.b, r = (
    /** @type {Batch} */
    ut
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function qa(e) {
  var t = ln | en;
  return ft !== null && (ft.f |= Ma), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: ri,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Jt
    ),
    wv: 0,
    parent: ft,
    ac: null
  };
}
const za = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function yu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ft
  );
  a === null && Nc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = sa(
    /** @type {V} */
    Jt
  ), l = !bt, c = /* @__PURE__ */ new Set();
  return ju(() => {
    var i = (
      /** @type {Effect} */
      ft
    ), u = Ql();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ua && u.reject(g);
      }).finally(fs);
    } catch (g) {
      u.reject(g), fs();
    }
    var d = (
      /** @type {Batch} */
      ut
    );
    if (l) {
      if ((i.f & la) !== 0)
        var v = di();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(za);
      else
        for (const g of c.values())
          g.reject(za);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const f = (g, m = void 0) => {
      v?.(), c.delete(u), m !== za && (d.activate(), m ? (o.f |= Nr, xa(o, m)) : ((o.f & Nr) !== 0 && (o.f ^= Nr), xa(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), Ga(() => {
    for (const i of c)
      i.reject(za);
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
function j(e) {
  const t = /* @__PURE__ */ qa(e);
  return Ai(t), t;
}
// @__NO_SIDE_EFFECTS__
function Mo(e) {
  const t = /* @__PURE__ */ qa(e);
  return t.equals = ai, t;
}
function xu(e) {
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
function To(e) {
  var t, r = ft, a = e.parent;
  if (!Ar && a !== null && e.v !== Jt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (On | _n)) !== 0)
    return su(), e.v;
  gr(a);
  try {
    e.f &= ~aa, xu(e), t = Li(e);
  } finally {
    gr(r);
  }
  return t;
}
function fi(e) {
  var t = To(e);
  if (!e.equals(t) && (e.wv = Pi(), (!ut?.is_fork || e.deps === null) && (ut !== null ? (ut.capture(e, t, !0), ro?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Kt(e, $t);
    return;
  }
  Ar || (Qn !== null ? (Po() || ut?.is_fork) && Qn.set(e, t) : Eo(e));
}
function ku(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mr(() => {
        t.ac.abort(Ua), t.ac = null;
      }), t.fn !== null && (t.teardown = Dt), Ha(t, 0), Co(t));
}
function hi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && ka(t);
}
let Cs = null, da = null, ut = null, ro = null, Qn = null, ao = null, Da = !1, Ls = !1, pa = null, ss = null;
var Jo = 0;
let Su = 1;
class Fr {
  id = Su++;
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
    da === null ? Cs = da = this : (da.#t = this, this.#r = da), da = this;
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
        Kt(s, en), r(s);
      for (s of a.m)
        Kt(s, nr), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Jo++ > 1e3 && (this.#v(), Mu());
    for (const i of this.#c)
      this.#u.delete(i), Kt(i, en), this.schedule(i);
    for (const i of this.#u)
      Kt(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = pa = [], a = [], s = ss = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw gi(i), this.#b() || this.discard(), u;
      }
    if (ut = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (pa = null, ss = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        pi(i, u);
      s.length > 0 && /** @type {unknown} */
      ut.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), ro = this, Qo(a), Qo(r), ro = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ut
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
    t.f ^= $t;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Kn | Tr)) !== 0, c = l && (o & $t) !== 0, i = c || (o & _n) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= $t : (o & wa) !== 0 ? r.push(s) : Va(s) && ((o & Hn) !== 0 && this.#u.add(s), ka(s));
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
      if (s !== null && !((a.f & ln) !== 0 && (a.f & (en | nr)) === 0))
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
            o & (ba | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Kt(l, en), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), ut = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      ci(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Jt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Nr) === 0 && (this.current.set(t, [r, a]), Qn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ut = this;
  }
  deactivate() {
    ut = null, Qn = null;
  }
  flush() {
    try {
      Ls = !0, ut = this, this.#m();
    } finally {
      Jo = 0, ao = null, pa = null, ss = null, Ls = !1, ut = null, Qn = null, ta.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(za);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = Cs; v !== null; v = v.#t) {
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
                (g.f & (Hn | ba)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            vi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const m = this.current.get(f);
            return m ? m[0] !== g[0] || m[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#p)
              (f.f & (On | _n | us)) === 0 && Ao(f, u, c) && ((f.f & (ba | Hn)) !== 0 ? (Kt(f, en), v.schedule(f)) : v.#c.add(f));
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
    this.#d || (this.#d = !0, Jn(() => {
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
    return (this.#i ??= Ql()).promise;
  }
  static ensure() {
    if (ut === null) {
      const t = ut = new Fr();
      !Ls && !Da && Jn(() => {
        t.#e || t.flush();
      });
    }
    return ut;
  }
  apply() {
    {
      Qn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ao = t, t.b?.is_pending && (t.f & (wa | Ss | $l)) !== 0 && (t.f & la) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (pa !== null && r === ft && (bt === null || (bt.f & ln) === 0))
        return;
      if ((a & (Tr | Kn)) !== 0) {
        if ((a & $t) === 0)
          return;
        r.f ^= $t;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Cs = r : t.#t = r, r === null ? da = t : r.#r = t, this.linked = !1;
    }
  }
}
function Eu(e) {
  var t = Da;
  Da = !0;
  try {
    for (var r; ; ) {
      if (cu(), ut === null)
        return (
          /** @type {T} */
          r
        );
      ut.flush();
    }
  } finally {
    Da = t;
  }
}
function Mu() {
  try {
    Bc();
  } catch (e) {
    zr(e, ao);
  }
}
let yr = null;
function Qo(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (On | _n)) === 0 && Va(a) && (yr = /* @__PURE__ */ new Set(), ka(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ei(a), yr?.size > 0)) {
        ta.clear();
        for (const s of yr) {
          if ((s.f & (On | _n)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            yr.has(l) && (yr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (On | _n)) === 0 && ka(i);
          }
        }
        yr.clear();
      }
    }
    yr = null;
  }
}
function vi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & ln) !== 0 ? vi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ba | Hn)) !== 0 && (o & en) === 0 && Ao(s, t, a) && (Kt(s, en), Ro(
        /** @type {Effect} */
        s
      ));
    }
}
function Ao(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (cs.call(t, s))
        return !0;
      if ((s.f & ln) !== 0 && Ao(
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
function Ro(e) {
  ut.schedule(e);
}
function pi(e, t) {
  if (!((e.f & Kn) !== 0 && (e.f & $t) !== 0)) {
    (e.f & en) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Kt(e, $t);
    for (var r = e.first; r !== null; )
      pi(r, t), r = r.next;
  }
}
function gi(e) {
  Kt(e, $t);
  for (var t = e.first; t !== null; )
    gi(t), t = t.next;
}
let hs = /* @__PURE__ */ new Set();
const ta = /* @__PURE__ */ new Map();
let mi = !1;
function sa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ri,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function Z(e, t) {
  const r = sa(e);
  return Ai(r), r;
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t = !1, r = !0) {
  const a = sa(e);
  return t || (a.equals = ai), a;
}
function w(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (bt.f & us) !== 0) && si() && (bt.f & (ln | Hn | ba | us)) !== 0 && (pr === null || !pr.has(e)) && Kc();
  let a = r ? Et(t) : t;
  return xa(e, a, ss);
}
function xa(e, t, r = null) {
  if (!e.equals(t)) {
    ta.set(e, Ar ? t : e.v);
    var a = Fr.ensure();
    if (a.capture(e, t), (e.f & ln) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & en) !== 0 && To(s), Qn === null && Eo(s);
    }
    e.wv = Pi(), bi(e, en, r), ft !== null && (ft.f & $t) !== 0 && (ft.f & (Kn | Tr)) === 0 && (Dn === null ? Bu([e]) : Dn.push(e)), !a.is_fork && hs.size > 0 && !mi && Au();
  }
  return t;
}
function Au() {
  mi = !1;
  for (const e of hs) {
    (e.f & $t) !== 0 && Kt(e, nr);
    let t;
    try {
      t = Va(e);
    } catch {
      t = !0;
    }
    t && ka(e);
  }
  hs.clear();
}
function Ru(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Ba(e) {
  w(e, e.v + 1);
}
function bi(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & en) === 0;
      if (i && Kt(l, t), (c & us) !== 0)
        hs.add(
          /** @type {Effect} */
          l
        );
      else if ((c & ln) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (c & aa) === 0 && (c & Yn && (ft === null || (ft.f & ds) === 0) && (l.f |= aa), bi(u, nr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Hn) !== 0 && yr !== null && yr.add(d), r !== null ? r.push(d) : Ro(d);
      }
    }
}
function Et(e) {
  if (typeof e != "object" || e === null || ea in e)
    return e;
  const t = Jl(e);
  if (t !== Sc && t !== Ec)
    return e;
  var r = /* @__PURE__ */ new Map(), a = So(e), s = /* @__PURE__ */ Z(0), o = ra, l = (c) => {
    if (ra === o)
      return c();
    var i = bt, u = ra;
    Un(null), tl(o);
    var d = c();
    return Un(i), tl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Hc();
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
            const d = l(() => /* @__PURE__ */ Z(Jt));
            r.set(i, d), Ba(s);
          }
        } else
          w(u, Jt), Ba(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ea)
          return e;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || ma(c, i)?.writable) && (d = l(() => {
          var g = Et(v ? c[i] : Jt), m = /* @__PURE__ */ Z(g);
          return m;
        }), r.set(i, d)), d !== void 0) {
          var f = n(d);
          return f === Jt ? void 0 : f;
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
          if (v !== void 0 && f !== Jt)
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
        var u = r.get(i), d = u !== void 0 && u.v !== Jt || Reflect.has(c, i);
        if (u !== void 0 || ft !== null && (!d || ma(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Et(c[i]) : Jt, g = /* @__PURE__ */ Z(f);
            return g;
          }), r.set(i, u));
          var v = n(u);
          if (v === Jt)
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
            m !== void 0 ? w(m, Jt) : g in c && (m = l(() => /* @__PURE__ */ Z(Jt)), r.set(g + "", m));
          }
        if (v === void 0)
          (!f || ma(c, i)?.writable) && (v = l(() => /* @__PURE__ */ Z(void 0)), w(v, Et(u)), r.set(i, v));
        else {
          f = v.v !== Jt;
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
          Ba(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== Jt;
        });
        for (var [u, d] of r)
          d.v !== Jt && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Yc();
      }
    }
  );
}
function $o(e) {
  try {
    if (e !== null && typeof e == "object" && ea in e)
      return e[ea];
  } catch {
  }
  return e;
}
function Pu(e, t) {
  return Object.is($o(e), $o(t));
}
var dn, _i, wi, yi;
function Cu() {
  if (dn === void 0) {
    dn = window, _i = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    wi = ma(t, "firstChild").get, yi = ma(t, "nextSibling").get, Vo(e) && (e[eo] = void 0, e[ei] = null, e[to] = void 0, e.__e = void 0), Vo(r) && (r[no] = void 0);
  }
}
function Er(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function xr(e) {
  return (
    /** @type {TemplateNode | null} */
    wi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Wa(e) {
  return (
    /** @type {TemplateNode | null} */
    yi.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ xr(e);
}
function et(e, t = !1) {
  {
    var r = /* @__PURE__ */ xr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Wa(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Wa(a);
  return a;
}
function Lu(e) {
  e.textContent = "";
}
function xi() {
  return !1;
}
function Ou(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function zu(e) {
  ft === null && (bt === null && Dc(), Fc()), Ar && jc();
}
function Nu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Rr(e, t) {
  var r = ft;
  r !== null && (r.f & _n) !== 0 && (e |= _n);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: e | en | Yn,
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
  ut?.register_created_effect(a);
  var s = a;
  if ((e & wa) !== 0)
    pa !== null ? pa.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      ka(a);
    } catch (l) {
      throw Tn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ma) === 0 && (s = s.first, (e & Hn) !== 0 && (e & jr) !== 0 && s !== null && (s.f |= jr));
  }
  if (s !== null && (s.parent = r, r !== null && Nu(s, r), bt !== null && (bt.f & ln) !== 0 && (e & Tr) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Po() {
  return bt !== null && !$n;
}
function Ga(e) {
  const t = Rr(Ss, null);
  return Kt(t, $t), t.teardown = e, t;
}
function Tt(e) {
  zu();
  var t = (
    /** @type {Effect} */
    ft.f
  ), r = !bt && (t & Kn) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(e);
  } else
    return ki(e);
}
function ki(e) {
  return Rr(wa | Pc, e);
}
function Iu(e) {
  Fr.ensure();
  const t = Rr(Tr | Ma, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? na(t, () => {
      Tn(t), a(void 0);
    }) : (Tn(t), a(void 0));
  });
}
function Ta(e) {
  return Rr(wa, e);
}
function ju(e) {
  return Rr(ba | Ma, e);
}
function Es(e, t = 0) {
  return Rr(Ss | t, e);
}
function B(e, t = [], r = [], a = []) {
  _u(a, t, r, (s) => {
    Rr(Ss, () => {
      e(...s.map(n));
    });
  });
}
function Xa(e, t = 0) {
  var r = Rr(Hn | t, e);
  return r;
}
function qn(e) {
  return Rr(Kn | Ma, e);
}
function Si(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ar, a = bt;
    el(!0), Un(null);
    try {
      t.call(null);
    } finally {
      el(r), Un(a);
    }
  }
}
function Co(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mr(() => {
      s.abort(Ua);
    });
    var a = r.next;
    (r.f & Tr) !== 0 ? r.parent = null : Tn(r, t), r = a;
  }
}
function Fu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Kn) === 0 && Tn(t), t = r;
  }
}
function Tn(e, t = !0) {
  var r = !1;
  (t || (e.f & Rc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Du(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= $s, Co(e, t && !r), Ha(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Si(e), e.f ^= $s, e.f |= On;
  var s = e.parent;
  s !== null && s.first !== null && Ei(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Du(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Wa(e);
    e.remove(), e = r;
  }
}
function Ei(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function na(e, t, r = !0) {
  var a = [];
  Mi(e, a, !0);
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
function Mi(e, t, r) {
  if ((e.f & _n) === 0) {
    e.f ^= _n;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Tr) === 0) {
        var l = (s.f & jr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Kn) !== 0 && (e.f & Hn) !== 0;
        Mi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function vs(e) {
  Ti(e, !0);
}
function Ti(e, t) {
  if ((e.f & _n) !== 0) {
    e.f ^= _n, (e.f & $t) === 0 && (Kt(e, en), Fr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & jr) !== 0 || (r.f & Kn) !== 0;
      Ti(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Lo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Wa(r);
      t.append(r), r = s;
    }
}
let os = !1, Ar = !1;
function el(e) {
  Ar = e;
}
let bt = null, $n = !1;
function Un(e) {
  bt = e;
}
let ft = null;
function gr(e) {
  ft = e;
}
let pr = null;
function Ai(e) {
  bt !== null && (pr ??= /* @__PURE__ */ new Set()).add(e);
}
let En = null, Ln = 0, Dn = null;
function Bu(e) {
  Dn = e;
}
let Ri = 1, Jr = 0, ra = Jr;
function tl(e) {
  ra = e;
}
function Pi() {
  return ++Ri;
}
function Va(e) {
  var t = e.f;
  if ((t & en) !== 0)
    return !0;
  if (t & ln && (e.f &= ~aa), (t & nr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Va(
        /** @type {Derived} */
        o
      ) && fi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Kt(e, $t);
  }
  return !1;
}
function Ci(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(pr !== null && pr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & ln) !== 0 ? Ci(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Kt(o, en) : (o.f & $t) !== 0 && Kt(o, nr), Ro(
        /** @type {Effect} */
        o
      ));
    }
}
function Li(e) {
  var t = En, r = Ln, a = Dn, s = bt, o = pr, l = pn, c = $n, i = ra, u = e.f;
  En = /** @type {null | Value[]} */
  null, Ln = 0, Dn = null, bt = (u & (Kn | Tr)) === 0 ? e : null, pr = null, ya(e.ctx), $n = !1, ra = ++Jr, e.ac !== null && (mr(() => {
    e.ac.abort(Ua);
  }), e.ac = null);
  try {
    e.f |= ds;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= la;
    var f = e.deps, g = ut?.is_fork;
    if (En !== null) {
      var m;
      if (g || Ha(e, Ln), f !== null && Ln > 0)
        for (f.length = Ln + En.length, m = 0; m < En.length; m++)
          f[Ln + m] = En[m];
      else
        e.deps = f = En;
      if (Po() && (e.f & Yn) !== 0)
        for (m = Ln; m < f.length; m++)
          (f[m].reactions ??= []).push(e);
    } else !g && f !== null && Ln < f.length && (Ha(e, Ln), f.length = Ln);
    if (si() && Dn !== null && !$n && f !== null && (e.f & (ln | nr | en)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Dn.length; m++)
        Ci(
          Dn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Jr++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = Jr;
      if (t !== null)
        for (const _ of t)
          _.rv = Jr;
      Dn !== null && (a === null ? a = Dn : a.push(.../** @type {Source[]} */
      Dn));
    }
    return (e.f & Nr) !== 0 && (e.f ^= Nr), v;
  } catch (_) {
    return li(_);
  } finally {
    e.f ^= ds, En = t, Ln = r, Dn = a, bt = s, pr = o, ya(l), $n = c, ra = i;
  }
}
function qu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = yc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & ln) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !cs.call(En, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~aa), o.v !== Jt && Eo(o), o.ac !== null && mr(() => {
      o.ac.abort(Ua), o.ac = null, Kt(o, en);
    }), ku(o), Ha(o, 0);
  }
}
function Ha(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      qu(e, r[a]);
}
function ka(e) {
  var t = e.f;
  if ((t & On) === 0) {
    Kt(e, $t);
    var r = ft, a = os;
    ft = e, os = (t & (Kn | Tr)) === 0;
    try {
      (t & (Hn | $l)) !== 0 ? Fu(e) : Co(e), Si(e);
      var s = Li(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ri;
      var o;
    } finally {
      os = a, ft = r;
    }
  }
}
async function Dr() {
  await Promise.resolve(), Eu();
}
function n(e) {
  var t = e.f, r = (t & ln) !== 0;
  if (bt !== null && !$n) {
    var a = ft !== null && (ft.f & On) !== 0;
    if (!a && (pr === null || !pr.has(e))) {
      var s = bt.deps;
      if ((bt.f & ds) !== 0)
        e.rv < Jr && (e.rv = Jr, En === null && s !== null && s[Ln] === e ? Ln++ : En === null ? En = [e] : En.push(e));
      else {
        bt.deps ??= [], cs.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : cs.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Ar && ta.has(e))
    return ta.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Ar) {
      var c = l.v;
      return ((l.f & $t) === 0 && l.reactions !== null || zi(l)) && (c = To(l)), ta.set(l, c), c;
    }
    var i = (l.f & Yn) === 0 && !$n && bt !== null && (os || (bt.f & Yn) !== 0), u = (l.f & la) === 0;
    Va(l) && (i && (l.f |= Yn), fi(l)), i && !u && (hi(l), Oi(l));
  }
  if (Qn?.has(e))
    return Qn.get(e);
  if ((e.f & Nr) !== 0)
    throw e.v;
  return e.v;
}
function Oi(e) {
  if (e.f |= Yn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & ln) !== 0 && (t.f & Yn) === 0 && (hi(
        /** @type {Derived} */
        t
      ), Oi(
        /** @type {Derived} */
        t
      ));
}
function zi(e) {
  if (e.v === Jt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ta.has(t) || (t.f & ln) !== 0 && zi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Qt(e) {
  var t = $n;
  try {
    return $n = !0, e();
  } finally {
    $n = t;
  }
}
const Hu = ["touchstart", "touchmove"];
function Yu(e) {
  return Hu.includes(e);
}
const Na = Symbol("events"), Ni = /* @__PURE__ */ new Set(), so = /* @__PURE__ */ new Set();
function Ku(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || oo.call(t, o), !o.cancelBubble)
      return mr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Jn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Ct(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Ku(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ga(() => {
    t.removeEventListener(e, l, o);
  });
}
function ee(e, t, r) {
  (t[Na] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++)
    Ni.add(e[t]);
  for (var r of so)
    r(e);
}
let nl = null;
function oo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  nl = e;
  var l = 0, c = nl === e && e[Na];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Na] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    xc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, v = ft;
    Un(null), gr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var m = o[Na]?.[a];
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
      e[Na] = t, delete e.currentTarget, Un(d), gr(v);
    }
  }
}
const Uu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Wu(e) {
  return (
    /** @type {string} */
    Uu?.createHTML(e) ?? e
  );
}
function Ii(e) {
  var t = Ou("template");
  return t.innerHTML = Wu(e.replaceAll("<!>", "<!---->")), t.content;
}
function Sa(e, t) {
  var r = (
    /** @type {Effect} */
    ft
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function C(e, t) {
  var r = (t & ni) !== 0, a = (t & ru) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ii(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ xr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || _i ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Sa(c, i);
    } else
      Sa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & ni) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Ii(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ xr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ xr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ xr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ xr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Sa(d, v);
    } else
      Sa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(e, t) {
  return /* @__PURE__ */ Gu(e, t, "svg");
}
function rn(e = "") {
  {
    var t = Er(e + "");
    return Sa(t, t), t;
  }
}
function er() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Er();
  return e.append(t, r), Sa(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let lo = !0;
function N(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[no] ??= e.nodeValue) && (e[no] = r, e.nodeValue = `${r}`);
}
function Xu(e, t) {
  return Vu(e, t);
}
const $a = /* @__PURE__ */ new Map();
function Vu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Cu();
  var i = void 0, u = Iu(() => {
    var d = r ?? t.appendChild(Er());
    mu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        xt({});
        var m = (
          /** @type {ComponentContext} */
          pn
        );
        o && (m.c = o), s && (a.$$events = s), lo = l, i = e(g, a) || {}, lo = !0, kt();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var m = 0; m < g.length; m++) {
        var _ = g[m];
        if (!v.has(_)) {
          v.add(_);
          var p = Yu(_);
          for (const R of [t, document]) {
            var x = $a.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), $a.set(R, x));
            var k = x.get(_);
            k === void 0 ? (R.addEventListener(_, oo, { passive: p }), x.set(_, 1)) : x.set(_, k + 1);
          }
        }
      }
    };
    return f(ks(Ni)), so.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            $a.get(p)
          ), _ = (
            /** @type {number} */
            m.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, oo), m.delete(g), m.size === 0 && $a.delete(p)) : m.set(g, _);
        }
      so.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Zu.set(i, u), i;
}
let Zu = /* @__PURE__ */ new WeakMap();
class Oo {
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
        vs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (vs(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
            Lo(l, u), u.append(Er()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Tn(l);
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
      ut
    ), s = xi();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Er();
        o.append(l), this.#t.set(t, {
          effect: qn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          qn(() => r(this.anchor))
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
  var a = new Oo(e), s = r ? jr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  Xa(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const Ju = Symbol("NaN");
function io(e, t, r) {
  var a = new Oo(e);
  Xa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Ju), a.ensure(s, r);
  });
}
function Zn(e, t) {
  return t;
}
function Qu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let v = t[c];
    na(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            co(e, ks(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      Lu(d), d.append(u), e.items.clear();
    }
    co(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function co(e, t, r = !0) {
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
      o.f |= vr;
      const l = document.createDocumentFragment();
      Lo(o, l);
    } else
      Tn(t[s], r);
  }
}
var rl;
function ht(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & ti) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Er());
  }
  var d = null, v = /* @__PURE__ */ Mo(() => {
    var R = r();
    return (
      /** @type {V[]} */
      So(R) ? R : R == null ? [] : ks(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), m = !0;
  function _(R) {
    (k.effect.f & On) === 0 && (k.pending.delete(R), k.fallback = d, $u(k, f, l, t, a), d !== null && (f.length === 0 ? (d.f & vr) === 0 ? vs(d) : (d.f ^= vr, Ia(d, null, l)) : na(d, () => {
      d = null;
    })));
  }
  function p(R) {
    k.pending.delete(R);
  }
  var x = Xa(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, T = /* @__PURE__ */ new Set(), E = (
      /** @type {Batch} */
      ut
    ), A = xi(), L = 0; L < R; L += 1) {
      var K = f[L], O = a(K, L), D = m ? null : c.get(O);
      D ? (D.v && xa(D.v, K), D.i && xa(D.i, L), A && E.unskip_effect(D.e)) : (D = ed(
        c,
        m ? l : rl ??= Er(),
        K,
        O,
        L,
        s,
        t,
        r
      ), m || (D.e.f |= vr), c.set(O, D)), T.add(O);
    }
    if (R === 0 && o && !d && (m ? d = qn(() => o(l)) : (d = qn(() => o(rl ??= Er())), d.f |= vr)), R > T.size && Ic(), !m)
      if (g.set(E, T), A) {
        for (const [F, q] of c)
          T.has(F) || E.skip_effect(q.e);
        E.oncommit(_), E.ondiscard(p);
      } else
        _(E);
    n(v);
  }), k = { effect: x, items: c, pending: g, outrogroups: null, fallback: d };
  m = !1;
}
function La(e) {
  for (; e !== null && (e.f & Kn) === 0; )
    e = e.next;
  return e;
}
function $u(e, t, r, a, s) {
  var o = (a & Xc) !== 0, l = t.length, c = e.items, i = La(e.effect.first), u, d = null, v, f = [], g = [], m, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], _ = s(m, x), p = /** @type {EachItem} */
      c.get(_).e, (p.f & vr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], _ = s(m, x), p = /** @type {EachItem} */
    c.get(_).e, e.outrogroups !== null)
      for (const D of e.outrogroups)
        D.pending.delete(p), D.done.delete(p);
    if ((p.f & _n) !== 0 && (vs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vr) !== 0)
      if (p.f ^= vr, p === i)
        Ia(p, null, r);
      else {
        var k = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Or(e, d, p), Or(e, p, k), Ia(p, k, r), d = p, f = [], g = [], i = La(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], T;
          d = R.prev;
          var E = f[0], A = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            Ia(f[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Or(e, E.prev, A.next), Or(e, d, E), Or(e, A, R), i = R, d = A, x -= 1, f = [], g = [];
        } else
          u.delete(p), Ia(p, i, r), Or(e, p.prev, p.next), Or(e, p, d === null ? e.effect.first : d.next), Or(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = La(i.next);
      if (i === null)
        continue;
    }
    (p.f & vr) === 0 && f.push(p), d = p, i = La(p.next);
  }
  if (e.outrogroups !== null) {
    for (const D of e.outrogroups)
      D.pending.size === 0 && (co(e, ks(D.done)), e.outrogroups?.delete(D));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var L = [];
    if (u !== void 0)
      for (p of u)
        (p.f & _n) === 0 && L.push(p);
    for (; i !== null; )
      (i.f & _n) === 0 && i !== e.fallback && L.push(i), i = La(i.next);
    var K = L.length;
    if (K > 0) {
      var O = (a & ti) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < K; x += 1)
          L[x].nodes?.a?.measure();
        for (x = 0; x < K; x += 1)
          L[x].nodes?.a?.fix();
      }
      Qu(e, L, O);
    }
  }
  o && Jn(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function ed(e, t, r, a, s, o, l, c) {
  var i = (l & Wc) !== 0 ? (l & Vc) === 0 ? /* @__PURE__ */ Tu(r, !1, !1) : sa(r) : null, u = (l & Gc) !== 0 ? sa(s) : null;
  return {
    v: i,
    i: u,
    e: qn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Ia(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & vr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Wa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ms(e, t, ...r) {
  var a = new Oo(e);
  Xa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, jr);
}
const td = () => performance.now(), kr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => td(),
  tasks: /* @__PURE__ */ new Set()
};
function ji() {
  const e = kr.now();
  kr.tasks.forEach((t) => {
    t.c(e) || (kr.tasks.delete(t), t.f());
  }), kr.tasks.size !== 0 && kr.tick(ji);
}
function nd(e) {
  let t;
  return kr.tasks.size === 0 && kr.tick(ji), {
    promise: new Promise((r) => {
      kr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      kr.tasks.delete(t);
    }
  };
}
function es(e, t) {
  mr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function rd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function al(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = rd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ad = (e) => e;
function sd(e, t, r) {
  var a = (
    /** @type {Effect} */
    ft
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
        c = ps(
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
  var s = (e & eu) !== 0, o = (e & tu) !== 0, l = s && o, c = (e & nu) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function m() {
    return mr(() => u ??= r()(t, a?.() ?? /** @type {P} */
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
      o || f?.abort(), f = ps(
        t,
        m(),
        g,
        1,
        () => {
          es(t, "introstart");
        },
        () => {
          es(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = ps(
        t,
        m(),
        f,
        0,
        () => {
          es(t, "outrostart");
        },
        () => {
          es(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ft
  );
  if ((p.nodes.t ??= []).push(_), s && lo) {
    var x = c;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & jr) !== 0; )
        for (; (k = k.parent) && (k.f & Hn) === 0; )
          ;
      x = !k || (k.f & la) !== 0;
    }
    x && Ta(() => {
      Qt(() => _.in());
    });
  }
}
function ps(e, t, r, a, s, o) {
  var l = a === 1;
  if (Mc(t)) {
    var c, i = !1;
    return Jn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = ps(e, x, r, a, s, o);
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
      abort: Dt,
      deactivate: Dt,
      reset: Dt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = ad } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var m = al(d(0, 1));
    g.push(m, m);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), T = [];
    if (R > 0) {
      var E = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), L = 0; L <= A; L += 1) {
          var K = x + k * f(L / A), O = al(d(K, 1 - K));
          T.push(O), E ||= O.overflow === "hidden";
        }
      E && (e.style.overflow = "hidden"), _ = () => {
        var D = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + k * f(D / R);
      }, v && nd(() => {
        if (p.playState !== "running") return !1;
        var D = _();
        return v(D, 1 - D), !0;
      });
    }
    p = e.animate(T, { duration: R, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Dt);
    },
    deactivate: () => {
      o = Dt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function an(e, t, r) {
  Ta(() => {
    var a = Qt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Fi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Fi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function od() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Fi(e)) && (a && (a += " "), a += t);
  return a;
}
function zo(e) {
  return typeof e == "object" ? od(e) : e ?? "";
}
const sl = [...` 	
\r\f \v\uFEFF`];
function ld(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || sl.includes(a[l - 1])) && (c === a.length || sl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function ol(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function id(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ol(a)), s && (r += ol(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Be(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[eo]
  );
  if (l !== r || l === void 0) {
    var c = ld(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[eo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Os(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function At(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[to]
  );
  if (s !== t) {
    var o = id(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[to] = t;
  } else a && (Array.isArray(a) ? (Os(e, r?.[0], a[0]), Os(e, r?.[1], a[1], "important")) : Os(e, r, a));
  return a;
}
function ja(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!So(t))
      return ou();
    for (var a of e.options)
      a.selected = t.includes(ll(a));
    return;
  }
  for (a of e.options) {
    var s = ll(a);
    if (Pu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ts(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ja(e, e.__value);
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
  }), Ga(() => {
    t.disconnect();
  });
}
function ll(e) {
  return "__value" in e ? e.__value : e.value;
}
const cd = Symbol("is custom element"), ud = Symbol("is html"), dd = Oc ? "progress" : "PROGRESS";
function Xr(e, t) {
  var r = No(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== dd) || (e.value = t ?? "");
}
function fd(e, t) {
  var r = No(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function de(e, t, r, a) {
  var s = No(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Lc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && hd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function No(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ei] ??= {
      [cd]: e.nodeName.includes("-"),
      [ud]: e.namespaceURI === au
    }
  );
}
var il = /* @__PURE__ */ new Map();
function hd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = il.get(t);
  if (r) return r;
  il.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = kc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Jl(s);
  }
  return r;
}
function Di(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  vu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = zs(e) ? Ns(o) : o, r(o), ut !== null && a.add(ut), await Dr(), o !== (o = t())) {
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
  Qt(t) == null && e.value && (r(zs(e) ? Ns(e.value) : e.value), ut !== null && a.add(ut)), Es(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ut
      );
      if (a.has(o))
        return;
    }
    zs(e) && s === Ns(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function zs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ns(e) {
  return e === "" ? null : +e;
}
class Io {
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
          Io.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var vd = /* @__PURE__ */ new Io({
  box: "border-box"
});
function qr(e, t, r) {
  var a = vd.observe(e, () => r(e[t]));
  Ta(() => (Qt(() => r(e[t])), a));
}
function Is(e, t) {
  return e === t || e?.[ea] === t;
}
function An(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    ft
  );
  return Ta(() => {
    var l, c;
    return Es(() => {
      l = c, c = [], Qt(() => {
        Is(r(...c), e) || (t(e, ...c), l && Is(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & $s; )
        i = i.parent;
      const u = () => {
        c && Is(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function pd(e, t, r = t) {
  var a = e === "x", s = () => mr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Es(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Ta(s), Ga(() => {
    removeEventListener("scroll", s);
  });
}
function Bi(e, t) {
  hu(window, ["resize"], () => mr(() => t(window[e])));
}
function ue(e, t, r, a) {
  var s = !0, o = (r & Qc) !== 0, l = (r & $c) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ qa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? Qt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var f = ea in e || Cc in e;
    v = ma(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, m = !1;
  o ? [g, m] = du(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (qc(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (i = !0, T);
  }, (r & Jc) === 0)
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
  var x = !1, k = ((r & Zc) !== 0 ? qa : Mo)(() => (x = !1, _()));
  o && n(k);
  var R = (
    /** @type {Effect} */
    ft
  );
  return (
    /** @type {() => V} */
    (function(T, E) {
      if (arguments.length > 0) {
        const A = E ? n(k) : o ? Et(T) : T;
        return w(k, A), x = !0, c !== void 0 && (c = A), T;
      }
      return Ar && x || (R.f & On) !== 0 ? k.v : n(k);
    })
  );
}
function Rn(e) {
  pn === null && zc(), Tt(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const gd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(gd);
function md(e) {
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
async function hr(e, t = {}) {
  const r = await fetch(e + md(t));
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
function cl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ft = {
  // --- reads
  photos: (e) => hr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => hr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => hr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => hr("/api/triage/counts", { ...cl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => hr("/api/triage/files"),
  screen: (e, t = {}) => hr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => hr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => hr("/api/triage/page", { ...cl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => hr("/api/triage/probe"),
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
  rebuildStatus: () => hr("/api/triage/rebuild")
};
function bd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function _d(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const ul = ["B", "KB", "MB", "GB", "TB"];
function zn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < ul.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ul[r]}`;
}
function dt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [wd, yd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Ir(e, t = "long") {
  return (t === "long" ? wd : yd).format(Ts(e));
}
const xd = new Intl.DateTimeFormat(void 0, { month: "long" }), jo = new Intl.DateTimeFormat(void 0, { month: "short" }), kd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), qi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ts(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Sd(e) {
  return e ? { name: jo.format(Ts(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Ed(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Ts(e);
  return {
    month: jo.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: qi.format(r)
  };
}
function Md(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Ts(e), s = e.slice(0, 4), o = kd.format(a), l = qi.format(a);
  return t && r >= 164 ? [[(r >= 202 ? xd : jo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Hi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Yi = "photos.days";
function Td() {
  const e = localStorage.getItem(Yi);
  return Hi.some(({ value: t }) => t === e) ? e : "above";
}
function Ad(e) {
  return localStorage.setItem(Yi, e), e;
}
async function wr(e, t) {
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
const dl = 2e3, Bn = {
  status: () => wr(""),
  drives: () => wr("/drives"),
  shots: () => wr("/shots"),
  pick: () => wr("/pick", {}),
  scan: (e) => wr("/scan", e === void 0 ? {} : { source: e }),
  add: () => wr("/add", {}),
  stop: () => wr("/stop", {}),
  drop: () => wr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += dl)
      await wr("/choose", { [e]: t.slice(r, r + dl) });
  }
}, uo = (e) => `/api/import/t/${e.s}.webp`, Rd = (e) => `/api/import/p/${e.s}.webp`, Pd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, gs = (e) => Pd[e.hint], Ki = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", fo = (e) => e ? Ir(e) : "No reliable date";
function Cd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function As(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const ho = (e, t, r = t + "s") => `${dt(e)} ${e === 1 ? t : r}`, vo = (e, t) => [e && ho(e, "photo"), t && ho(t, "video")].filter(Boolean).join(" and "), po = "http://www.w3.org/2000/svg", Vr = {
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
}, Sr = {
  ...Vr,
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
}, Ld = [
  { dark: "tint", light: "tintLight", base: Vr },
  { dark: "sheet", light: "sheetLight", base: Sr },
  { dark: "control", light: "controlLight", base: Sr },
  { dark: "ink", light: "inkLight", base: Sr },
  { dark: "tally", light: "tallyLight", base: Sr },
  { dark: "tallyInk", light: "tallyInkLight", base: Sr }
], go = /* @__PURE__ */ new Set();
let Vn = { ...Sr };
function Od() {
  return Vn;
}
function js(e) {
  Vn = Id(e), Fo();
  for (const t of go) t(Vn);
  return Vn;
}
function zd(e) {
  return go.add(e), () => go.delete(e);
}
function Fa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Nd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: sn(Fa(e.r, t.r), 0, 255),
    g: sn(Fa(e.g, t.g), 0, 255),
    b: sn(Fa(e.b, t.b), 0, 255),
    a: sn(Fa(e.a, t.a), 0, 1)
  };
}
function Id(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Sr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Nd(t[a], s) : r[a] = Fa(t[a], s);
  return r;
}
function Fn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Yt(a, 3)})`;
}
function Yt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function fl(e, t) {
  const r = 0.4 + sn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - sn(t, 0, 100) / 100) };
}
function hl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? sn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return sn(o ** (0.1 + sn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const jd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Fd(e, t, r) {
  const a = sn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const m = g / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const v = [], f = (g, m, _, p) => {
    let x = Math.atan2(g, -m);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(p, _);
    k < 0 && (k += Math.PI * 2);
    const R = Yt(hl(k, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Yt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, m, _] of jd)
    for (let p = 0; p <= u; p++) {
      const [x, k] = d[_ ? u - p : p];
      f(g * (c + x), m * (i + k), g * x ** (a - 1), -m * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Yt(hl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Fo() {
  const e = Vn, t = document.documentElement.style, r = fl(e.refFresnelRange, e.refFresnelHardness), a = fl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Yt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Yt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Fn(e.tint)), t.setProperty("--glass-tint-light", Fn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Fn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Fn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Fn(e.control)), t.setProperty("--glass-ctl-light", Fn(e.controlLight)), t.setProperty("--glass-text-dark", Fn(e.ink)), t.setProperty("--glass-text-light", Fn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Fn(e.tally)), t.setProperty("--glass-tint-tally-light", Fn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Fn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Fn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Yt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Yt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Yt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Yt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Yt(e.shadowX)}px ${Yt(-e.shadowY)}px ${Yt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Yt(sn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Yt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Yt(Math.log2(sn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Yt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Yt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Yt(sn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Yt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Yt(a.blur)}px`);
}
function sn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Dd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const Bd = 0.75;
function qd(e, t, r) {
  const a = e / 2, s = t / 2, o = sn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (f, g) => Dd(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, m = Math.asin(sn(g * g, 0, 1)), _ = Math.asin(sn(Math.sin(m) / i, 0, 1));
    v[f] = Math.tan(m - _) * c;
  }
  return (f, g) => {
    const m = Math.max(-u(f, g), Bd);
    if (m >= c) return null;
    const _ = v[Math.round(m / c * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), k = u(f, g + p) - u(f, g - p), R = Math.hypot(x, k);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: x * T, dy: k * T };
  };
}
function Hd(e, t, r, a) {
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
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const m = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + sn(Math.round(v[_] * m), -127, 127), u[p + 1] = 128 + sn(Math.round(f[_] * m), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Fs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ds(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Yt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Yd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let fa = null, Kd = 0;
function Ud() {
  if (fa) return fa;
  const e = document.createElementNS(po, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), fa = document.createElementNS(po, "defs"), e.appendChild(fa), document.body.appendChild(e), fa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Yd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, fa;
}
function on(e) {
  const t = `glass-refract-${++Kd}`, r = document.createElementNS(po, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ud().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Vn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Vn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return T.endsWith("px") ? { ...Vn, shapeRadius: Number.parseFloat(T) } : Vn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Fd(a, s, f()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const T = f(), E = Hd(a, s, o, qd(a, s, T)), A = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Ds(E.scale * (1 + A), Fs[0], "r") + Ds(E.scale, Fs[1], "g") + Ds(E.scale * (1 - A), Fs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const L = getComputedStyle(e).backdropFilter.includes("url(");
    L || (d = "", v()), e.classList.toggle("bends", L), u = i.map((K) => Vn[K]).join(" ");
  }
  function _() {
    c || (c = requestAnimationFrame(() => {
      c = 0, m();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const E = T.borderBoxSize?.[0], A = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), _();
  }
  k();
  const R = zd(() => {
    g(), i.map((T) => Vn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Wd = /* @__PURE__ */ C('<h2 class="svelte-6fjrsh"> </h2>'), Gd = /* @__PURE__ */ C("<section><!> <!></section>");
function Do(e, t) {
  let r = ue(t, "title", 3, ""), a = ue(t, "middle", 3, !1);
  var s = Gd();
  let o;
  var l = h(s);
  {
    var c = (u) => {
      var d = Wd(), v = h(d);
      B(() => N(v, r())), S(u, d);
    };
    $(l, (u) => {
      r() && u(c);
    });
  }
  var i = b(l, 2);
  Ms(i, () => t.children), an(s, (u) => on?.(u)), B(() => o = Be(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), S(e, s);
}
var Xd = /* @__PURE__ */ C('<span class="where svelte-7wjaef"> </span>'), Vd = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), Zd = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), Jd = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Qd = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), $d = /* @__PURE__ */ C('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ef = /* @__PURE__ */ C('<li class="dim svelte-7wjaef"> </li>'), tf = /* @__PURE__ */ C('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), nf = /* @__PURE__ */ C('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), rf = /* @__PURE__ */ C('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function af(e, t) {
  xt(t, !0);
  const r = (c) => {
    var i = Xd(), u = h(i);
    B(
      (d) => {
        de(i, "title", t.batch.source), N(u, d);
      },
      [() => As(t.batch.source)]
    ), S(c, i);
  }, a = /* @__PURE__ */ j(() => t.batch.summary), s = /* @__PURE__ */ j(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ j(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      vo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && zn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && dt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && dt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && dt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && dt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && dt(n(s))
    ]
  ].filter((c) => c[1]));
  Do(e, {
    middle: !0,
    children: (c, i) => {
      var u = rf(), d = et(u);
      let v;
      var f = b(h(d));
      {
        var g = (K) => {
          var O = Vd();
          S(K, O);
        }, m = (K) => {
          var O = Zd();
          S(K, O);
        };
        $(f, (K) => {
          n(a).complete ? K(g) : K(m, -1);
        });
      }
      var _ = b(d, 2);
      {
        var p = (K) => {
          var O = Jd(), D = b(et(O), 2), F = b(h(D));
          r(F), S(K, O);
        }, x = (K) => {
          var O = Qd(), D = b(et(O), 2), F = h(D);
          r(F), S(K, O);
        }, k = (K) => {
          var O = tf(), D = b(et(O), 2), F = h(D), q = b(F);
          r(q);
          var X = b(q), J = b(D, 2), we = h(J);
          ht(we, 17, () => n(a).problems, (te) => te.name + te.why, (te, Ee) => {
            var ve = $d(), ie = h(ve), Se = h(ie), W = b(ie, 2), fe = h(W);
            B(() => {
              N(Se, n(Ee).name), N(fe, n(Ee).why);
            }), S(te, ve);
          });
          var le = b(we, 2);
          {
            var ge = (te) => {
              var Ee = ef(), ve = h(Ee);
              B((ie) => N(ve, `and ${ie ?? ""} more`), [
                () => dt(n(a).problem_count - n(a).problems.length)
              ]), S(te, Ee);
            };
            $(le, (te) => {
              n(a).problem_count > n(a).problems.length && te(ge);
            });
          }
          B(
            (te) => {
              N(F, `${te ?? ""} in `), N(X, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ho(n(a).problem_count, "file")]
          ), S(K, O);
        };
        $(_, (K) => {
          n(a).complete ? K(p) : n(a).checked ? K(k, -1) : K(x, 1);
        });
      }
      var R = b(_, 2);
      ht(R, 21, () => n(l), ([K, O]) => K, (K, O) => {
        var D = /* @__PURE__ */ j(() => $r(n(O), 2));
        let F = () => n(D)[0], q = () => n(D)[1];
        var X = nf(), J = h(X), we = h(J), le = b(J), ge = h(le);
        B(() => {
          N(we, F()), N(ge, q());
        }), S(K, X);
      });
      var T = b(R, 2), E = h(T), A = b(E, 2), L = h(A);
      B(() => {
        v = Be(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), N(L, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), ee("click", E, function(...K) {
        t.onread?.apply(this, K);
      }), ee("click", A, () => {
        t.onread(), location.assign("/");
      }), S(c, u);
    },
    $$slots: { default: !0 }
  }), kt();
}
Rt(["click"]);
const sf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Ui(e) {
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
  const o = Oa(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = sf[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Oa(d)[Oa(d).indexOf(t) + u];
    else if (d) {
      const v = Oa(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? Oa(f) : [];
      c = g.find((m) => m.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Oa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ms(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function bs(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var of = /* @__PURE__ */ C('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), lf = /* @__PURE__ */ C('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Wi(e, t) {
  xt(t, !0);
  let r = ue(t, "items", 19, () => []), a = ue(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
  Tt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), Rn(() => {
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
  var i = lf();
  Ct("pointerdown", dn, (d) => n(s) && !n(s).contains(d.target) && a()()), Ct("scroll", dn, () => a()()), Ct("blur", dn, () => a()()), Ct("keydown", dn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ht(i, 21, r, (d) => d.label, (d, v) => {
    var f = of(), g = h(f), m = h(g);
    B(() => N(m, n(v).label)), ee("click", f, () => c(n(v))), S(d, f);
  }), An(i, (d) => w(s, d), () => n(s)), an(i, (d) => on?.(d)), B(() => u = At(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", i, function(...d) {
    Ui?.apply(this, d);
  }), ee("contextmenu", i, (d) => d.preventDefault()), Br(1, i, () => ms, () => ({ duration: 140 })), Br(2, i, () => ms, () => ({ duration: 90 })), S(e, i), kt();
}
Rt(["keydown", "contextmenu", "click"]);
var cf = /* @__PURE__ */ C('<button class="menu svelte-boz1c"> </button>'), uf = /* @__PURE__ */ C('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Bs(e, t) {
  xt(t, !0);
  let r = ue(t, "no", 3, "Keep reviewing"), a = ue(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  Tt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = uf(), l = h(o), c = h(l), i = h(c), u = b(c, 2);
  Ms(u, () => t.children);
  var d = b(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = cf(), k = h(x);
      B(() => N(k, r())), ee("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), S(p, x);
    };
    $(v, (p) => {
      r() && p(f);
    });
  }
  var g = b(v, 2);
  let m;
  var _ = h(g);
  an(o, (p) => on?.(p)), An(o, (p) => w(s, p), () => n(s)), B(() => {
    de(o, "aria-label", t.title), N(i, t.title), m = Be(g, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), N(_, t.yes);
  }), Ct("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), ee("click", o, (p) => p.target === n(s) && t.onno()), ee("keydown", o, (p) => p.stopPropagation()), ee("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), S(e, o), kt();
}
Rt(["click", "keydown"]);
const Wr = 236, df = 300, ga = 6, ls = 8, mo = 12, ff = 42, vl = 58, Gi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Xi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Ki(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function hf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = pl(r, s, a, t)), s = [];
  }, l = Xi(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: vl, indices: u }), a += vl;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Gr([v], t) < Wr * 0.8) {
        o();
        const m = [[]];
        for (const p of d.items)
          Gr([{ unit: d, items: m.at(-1) }], t) <= Wr && m.push([]), m.at(-1).push(p);
        const _ = Gr([{ unit: d, items: m[0] }], t);
        m.forEach((p, x) => {
          const k = x === m.length - 1;
          a = pl(r, [{ unit: d, items: p, first: !x, last: k }], a, t, _);
        });
        continue;
      }
      const f = Gr(s, t), g = Gr([...s, v], t);
      s.length && g < Wr && Wr / g > f / Wr && o(), s.push(v), Gr(s, t) <= Wr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const _a = (e) => e.unit.items.length > 1;
function Vi(e, t) {
  return _a(e) || _a(t) ? mo : ga;
}
function Gr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ga * (s.items.length - 1) + (_a(s) ? ls * 2 : 0), o && (r -= Vi(e[o - 1], s));
    for (const l of s.items) a += Gi(l);
  }), a ? r / a : 1 / 0;
}
function pl(e, t, r, a, s = 0) {
  const o = Gr(t, a), l = s ? Math.min(o, s) : o <= df ? o : Wr, c = Math.round(l), i = t.some(_a), { first: u, last: d } = t[0], v = i && u ? ff : 0, f = d ? ls : ga;
  i && e.at(-1)?.panels?.length === 0 && (r += mo - ga);
  const g = [], m = [];
  let _ = 0;
  t.forEach((x, k) => {
    k && (_ += Vi(t[k - 1], x));
    const R = Math.round(_);
    if (_a(x) && (_ += ls), x.items.forEach((T, E) => {
      E && (_ += ga);
      const A = Math.round(_);
      _ += Gi(T) * l, g.push({ index: T.index, twin: T.twin, x: A, y: v, w: Math.round(_) - A, h: c });
    }), _a(x)) {
      _ += ls;
      const { g: T, size: E } = x.unit, A = s ? a : Math.round(_) - R;
      m.push({ g: T, size: E, x: R, w: A, h: v + c + f, label: u, last: d });
    }
  });
  const p = v + c + (i ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: m }), r + p + (i ? d ? mo : 0 : ga);
}
function vf(e, t, r) {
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
function pf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function qs(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const is = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Zi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const gf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function gl(e, t, r, a = Zi(t)) {
  const s = t.filter((l) => is[e].has(l, a, r)), o = Xi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function mf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function Ji(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? i ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, _ = 0;
    const p = (q, X, J) => {
      const we = [];
      for (let le = 0; le < X; le++)
        for (let ge = le ? 0 : 1; ge * X < q * (X - le); ge++) {
          const te = t[m + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          we.push((te / 7.5 - 1) * J);
        }
      return we;
    }, x = p(f, g, c), k = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = f / g, E = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), A = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), L = document.createElement("canvas");
    L.width = E, L.height = A;
    const K = L.getContext("2d", { willReadFrequently: !0 }), O = K.createImageData(E, A), D = [], F = [];
    for (let q = 0, X = 0; q < A; q++)
      for (let J = 0; J < E; J++, X += 4) {
        let we = s, le = o, ge = l;
        for (let ie = 0; ie < f; ie++) D[ie] = Math.cos(Math.PI / E * (J + 0.5) * ie);
        for (let ie = 0; ie < g; ie++) F[ie] = Math.cos(Math.PI / A * (q + 0.5) * ie);
        for (let ie = 0, Se = 0; ie < g; ie++)
          for (let W = ie ? 0 : 1; W * g < f * (g - ie); W++, Se++)
            we += x[Se] * D[W] * F[ie] * 2;
        for (let ie = 0, Se = 0; ie < 3; ie++)
          for (let W = ie ? 0 : 1; W < 3 - ie; W++, Se++) {
            const fe = D[W] * F[ie] * 2;
            le += k[Se] * fe, ge += R[Se] * fe;
          }
        const te = we - 2 / 3 * le, Ee = (3 * we - te + ge) / 2, ve = Ee - ge;
        O.data[X] = Math.max(0, Math.min(255, Math.round(255 * Ee))), O.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * ve))), O.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), O.data[X + 3] = 255;
      }
    return K.putImageData(O, 0, 0), L.toDataURL();
  } catch {
    return null;
  }
}
var bf = /* @__PURE__ */ C("<span> </span>"), _f = /* @__PURE__ */ C('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), wf = /* @__PURE__ */ C('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function yf(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ j(() => [
    t.best && "Best",
    gs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = wf();
  let s, o;
  var l = h(a), c = h(l), i = b(l, 2);
  ht(i, 20, () => n(r), (g) => g, (g, m) => {
    var _ = bf();
    let p;
    var x = h(_);
    B(
      (k) => {
        p = Be(_, 1, "svelte-1q5l86f", null, p, k), N(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === gs(t.shot) })
      ]
    ), S(g, _);
  });
  var u = b(i, 2), d = h(u);
  {
    var v = (g) => {
      var m = rn("Discard");
      S(g, m);
    }, f = (g) => {
      var m = _f(), _ = et(m), p = h(_);
      B(() => N(p, t.shot.old ? "Turned down before" : "Discarded")), S(g, m);
    };
    $(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  B(
    (g, m) => {
      s = Be(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), de(a, "data-shot", t.shot.s), de(a, "data-at", t.box.index), o = At(a, "", o, g), de(l, "aria-label", t.shot.files[0]), de(c, "src", m), de(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ji(t.shot.th)})` : null
      }),
      () => uo(t.shot)
    ]
  ), ee("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), ee("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), ee("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), S(e, a), kt();
}
Rt(["contextmenu", "click"]);
const Qi = "photos.theme", $i = "dark";
function ec() {
  return document.documentElement.dataset.theme === "light" ? "light" : $i;
}
function xf() {
  const e = localStorage.getItem(Qi), t = e === "dark" || e === "light" ? e : $i;
  return document.documentElement.dataset.theme = t, t;
}
function tc(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Qi, e), e;
}
var kf = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Sf = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Ef = /* @__PURE__ */ C('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function bo(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ Z(Et(ec()));
  const a = /* @__PURE__ */ j(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Ef(), o = h(s), l = h(o);
  {
    var c = (u) => {
      var d = kf();
      S(u, d);
    }, i = (u) => {
      var d = Sf();
      S(u, d);
    };
    $(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  B(() => {
    de(s, "title", n(a)), de(s, "aria-label", n(a));
  }), ee("click", s, () => w(r, tc(n(r) === "dark" ? "light" : "dark"), !0)), S(e, s), kt();
}
Rt(["click"]);
var Mf = /* @__PURE__ */ C('<h1 class="svelte-1i8pk67">Add photos</h1>'), Tf = /* @__PURE__ */ C('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function nc(e, t) {
  xt(t, !0);
  let r = ue(t, "children", 3, void 0), a = ue(t, "wide", 3, !1), s = ue(t, "height", 15, 0);
  var o = Tf();
  let l;
  var c = h(o), i = h(c), u = h(i), d = b(i, 2), v = h(d);
  {
    var f = (p) => {
      var x = er(), k = et(x);
      Ms(k, r), S(p, x);
    }, g = (p) => {
      var x = Mf();
      S(p, x);
    };
    $(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var m = b(d, 2), _ = h(m);
  bo(_, {}), an(c, (p) => on?.(p)), Ta(() => qr(c, "clientHeight", s)), B(() => l = Be(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), ee("click", u, () => location.assign("/")), S(e, o), kt();
}
Rt(["click"]);
var Af = /* @__PURE__ */ C('<span class="hint svelte-nogjv9"> </span>'), Rf = /* @__PURE__ */ C('<img alt="" decoding="sync" draggable="false"/>'), Pf = /* @__PURE__ */ C('<figcaption class="svelte-nogjv9">New</figcaption>'), Cf = /* @__PURE__ */ C('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Lf = /* @__PURE__ */ C('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Of = /* @__PURE__ */ C('<span class="best svelte-nogjv9">Best</span> ', 1), zf = /* @__PURE__ */ C('<span class="which svelte-nogjv9"><!> alike</span>'), Nf = /* @__PURE__ */ C('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), If = /* @__PURE__ */ C('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function jf(e, t) {
  xt(t, !0);
  const r = 15, a = /* @__PURE__ */ j(() => t.members[t.index]), s = /* @__PURE__ */ j(() => n(a).twin ?? t.group.find((V) => V.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const V = t.members.findIndex((He) => He.g === n(a).g), Ce = t.members.filter((He) => He.g === n(a).g).length, Xe = Ce > r ? t.index : V + Math.floor((Ce - 1) / 2), nt = Math.max(0, Math.min(Xe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(nt, nt + r).map((He, Ne) => ({ item: He, at: nt + Ne }));
  }), l = /* @__PURE__ */ j(() => t.members.map((V, Ce) => ({ item: V, at: Ce })).filter(({ item: V, at: Ce }) => Math.abs(Ce - t.index) < 2 || V.g === n(a).g && Math.abs(Ce - t.index) < 12));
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
  var f = If(), g = h(f), m = h(g), _ = h(m), p = b(m, 2), x = h(p), k = b(p, 2);
  {
    var R = (V) => {
      var Ce = Af(), Xe = h(Ce);
      B((nt) => N(Xe, nt), [() => gs(n(a))]), S(V, Ce);
    }, T = /* @__PURE__ */ j(() => gs(n(a)));
    $(k, (V) => {
      n(T) && V(R);
    });
  }
  var E = b(k, 4), A = h(E), L = b(E, 2);
  an(L, (V) => on?.(V));
  var K = b(g, 2), O = h(K);
  an(O, (V) => on?.(V));
  var D = b(O, 2);
  let F;
  var q = h(D);
  ht(q, 21, () => n(l), ({ item: V, at: Ce }) => V.s, (V, Ce) => {
    let Xe = () => n(Ce).item, nt = () => n(Ce).at;
    const He = /* @__PURE__ */ j(() => u(Xe()));
    var Ne = Rf();
    let Ue, tt;
    B(
      (me, Oe) => {
        de(Ne, "src", me), Ue = Be(Ne, 1, "svelte-nogjv9", null, Ue, { now: nt() === t.index }), tt = At(Ne, "", tt, Oe);
      },
      [
        () => Rd(Xe()),
        () => ({
          width: `${n(He).w ?? ""}px`,
          height: `${n(He).h ?? ""}px`,
          "background-image": `url(${uo(Xe()) ?? ""})`
        })
      ]
    ), S(V, Ne);
  });
  var X = b(q, 2);
  {
    var J = (V) => {
      var Ce = Pf();
      S(V, Ce);
    };
    $(X, (V) => {
      n(s) && V(J);
    });
  }
  var we = b(D, 2);
  {
    var le = (V) => {
      const Ce = /* @__PURE__ */ j(() => u(n(s)));
      var Xe = Cf(), nt = h(Xe), He = h(nt);
      let Ne;
      var Ue = b(nt, 2), tt = h(Ue);
      B(
        (me) => {
          de(He, "src", `/d/${n(s).s ?? ""}.webp`), Ne = At(He, "", Ne, {
            width: `${n(Ce).w ?? ""}px`,
            height: `${n(Ce).h ?? ""}px`
          }), N(tt, `Already in your library${me ?? ""}`);
        },
        [
          () => n(s).t ? `, ${fo(n(s).t.slice(0, 10))}` : ""
        ]
      ), S(V, Xe);
    };
    $(we, (V) => {
      n(s) && V(le);
    });
  }
  var ge = b(we, 2);
  an(ge, (V) => on?.(V));
  var te = b(K, 2), Ee = h(te);
  ht(Ee, 21, () => n(o), ({ item: V, at: Ce }) => V.s, (V, Ce) => {
    let Xe = () => n(Ce).item, nt = () => n(Ce).at;
    var He = Lf();
    let Ne;
    var Ue = h(He);
    B(
      (tt) => {
        Ne = Be(He, 1, "small svelte-nogjv9", null, Ne, {
          now: nt() === t.index,
          out: !t.kept[Xe().s],
          linked: nt() > 0 && t.members[nt() - 1].g === Xe().g
        }), de(He, "aria-label", Xe().files[0]), de(Ue, "src", tt);
      },
      [() => uo(Xe())]
    ), ee("click", He, () => t.ongo(nt() - t.index)), S(V, He);
  }), An(Ee, (V) => w(v, V), () => n(v));
  var ve = b(Ee, 2), ie = h(ve);
  {
    var Se = (V) => {
      var Ce = zf(), Xe = h(Ce);
      {
        var nt = (Ne) => {
          var Ue = Of(), tt = b(et(Ue));
          B(() => N(tt, ` of ${t.group.length ?? ""}`)), S(Ne, Ue);
        }, He = (Ne) => {
          var Ue = rn();
          B((tt) => N(Ue, `${tt ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), S(Ne, Ue);
        };
        $(Xe, (Ne) => {
          t.best ? Ne(nt) : Ne(He, -1);
        });
      }
      S(V, Ce);
    };
    $(ie, (V) => {
      t.group.length > 1 && V(Se);
    });
  }
  var W = b(ie, 2);
  let fe;
  var Ae = h(W), re = b(W, 2), ke = h(re), qe = b(ke), Ze = h(qe), be = b(re, 2);
  {
    var Le = (V) => {
      var Ce = Nf();
      ee("click", Ce, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), S(V, Ce);
    };
    $(be, (V) => {
      t.group.length > 1 && V(Le);
    });
  }
  an(ve, (V) => on?.(V)), An(f, (V) => w(d, V), () => n(d)), B(
    (V, Ce, Xe, nt) => {
      de(f, "aria-label", n(a).files[0]), N(_, V), N(x, `${Ce ?? ""}${Xe ?? ""} · ${nt ?? ""}`), N(A, `${t.index + 1} of ${t.members.length ?? ""}`), O.disabled = t.index === 0, F = Be(D, 1, "svelte-nogjv9", null, F, { out: !t.kept[n(a).s] }), ge.disabled = t.index === t.members.length - 1, fe = Be(W, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[n(a).s] }), N(Ae, t.kept[n(a).s] ? "Keeping" : "Discarded"), N(ke, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), N(Ze, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => fo(Ki(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => zn(n(a).bytes)
    ]
  ), Ct("cancel", f, (V) => {
    V.preventDefault(), t.onclose();
  }), Ct("wheel", f, (V) => V.preventDefault()), ee("click", L, function(...V) {
    t.onclose?.apply(this, V);
  }), ee("click", O, () => t.ongo(-1)), qr(q, "clientWidth", (V) => w(c, V)), qr(q, "clientHeight", (V) => w(i, V)), ee("click", ge, () => t.ongo(1)), ee("click", re, function(...V) {
    t.onflip?.apply(this, V);
  }), S(e, f), kt();
}
Rt(["click"]);
var Ff = /* @__PURE__ */ C('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Df = /* @__PURE__ */ C('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Bf = /* @__PURE__ */ C('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), qf = /* @__PURE__ */ C("<div><!></div>"), Hf = /* @__PURE__ */ C('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Yf = /* @__PURE__ */ C('<div class="row svelte-1bn1j5r"><!> <!></div>'), Kf = /* @__PURE__ */ C('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Uf = /* @__PURE__ */ C('<p class="empty svelte-1bn1j5r"> </p>'), Wf = /* @__PURE__ */ C('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Gf = /* @__PURE__ */ C('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ml = /* @__PURE__ */ C("<li> </li>"), Xf = /* @__PURE__ */ C('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Vf = /* @__PURE__ */ C("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Zf = /* @__PURE__ */ C('<kbd class="svelte-1bn1j5r"> </kbd>'), Jf = /* @__PURE__ */ C('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Qf = /* @__PURE__ */ C('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), $f = /* @__PURE__ */ C('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function eh(e, t) {
  xt(t, !0);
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
  ), x = /* @__PURE__ */ Z(0), k = /* @__PURE__ */ Z(0), R = /* @__PURE__ */ Z(800), T = /* @__PURE__ */ Z(56);
  const E = /* @__PURE__ */ j(() => Zi(n(s))), A = /* @__PURE__ */ j(() => new Set([...n(E).values()].filter((z) => z.length > 1).map((z) => qs(z).s))), L = /* @__PURE__ */ j(() => hf(n(u), n(x))), K = /* @__PURE__ */ j(() => n(L).rows.filter((z) => z.top + z.height > n(k) - a && z.top < n(k) + n(R) + a)), O = /* @__PURE__ */ j(() => {
    const z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const H of n(s))
      n(o)[H.s] ? (z.keeping += 1, z.bytes += H.bytes, H.k === "video" && (z.videos += 1)) : H.old || (z.discarding += 1);
    return z;
  }), D = /* @__PURE__ */ j(() => vo(n(O).keeping - n(O).videos, n(O).videos)), F = /* @__PURE__ */ j(() => Object.keys(is).map((z) => [
    z,
    n(s).reduce((H, pe) => H + (is[z].has(pe, n(E), n(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      w(s, gf((await Bn.shots()).shots)), w(o, Object.fromEntries(n(s).map((z) => [z.s, z.keep])), !0), n(l) ? w(u, gl(n(i), n(s), n(o))) : await le(J.view ?? n(i)), w(l, !0);
    } catch (z) {
      w(c, z.message, !0);
    }
  }
  const X = "photos.import.places";
  let J = {};
  const we = () => {
    n(l) && (J = {
      ...J,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(J)));
  };
  Rn(() => {
    const z = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    z.of === t.batch.created_at && (J = z), q();
  });
  async function le(z) {
    we();
    const H = z === n(i) && n(l) ? 0 : J[z] ?? 0;
    w(i, z, !0), w(u, gl(z, n(s), n(o), n(E))), w(d, 0), w(v, f = !1, !0), await Dr(), scrollTo(0, H);
  }
  let ge = Promise.resolve();
  function te(z) {
    for (const [H, pe] of z) n(o)[H] = pe;
    ge = ge.then(async () => {
      try {
        for (const H of [!0, !1]) {
          const pe = z.filter((Re) => Re[1] === H).map((Re) => Re[0]);
          pe.length && await Bn.choose(H ? "keep" : "discard", pe);
        }
        w(c, "");
      } catch (H) {
        await q(), w(c, `That was not saved. ${H.message}`);
      }
    });
  }
  function Ee(z) {
    const H = z.filter(([pe, Re]) => n(o)[pe.s] !== Re).map(([pe, Re]) => [pe.s, Re]);
    return H.length ? (w(_, [
      ...n(_),
      H.map(([pe, Re]) => [pe, !Re])
    ]), te(H), !0) : !1;
  }
  function ve() {
    const z = n(_).at(-1);
    if (!z) return;
    w(_, n(_).slice(0, -1)), te(z);
    const H = n(u).findIndex((pe) => pe.s === z[0][0]);
    H >= 0 && Ae(H);
  }
  const ie = (z, H) => Ee(n(E).get(z).map((pe) => [pe, H]));
  function Se(z) {
    const H = qs(n(E).get(z));
    Ee(n(E).get(z).map((pe) => [pe, pe === H])), n(g) && n(u).includes(H) && Ae(n(u).indexOf(H));
  }
  function W(z) {
    w(d, z, !0), f = w(g, !0);
  }
  function fe(z) {
    const H = [
      { label: "Open", run: () => W(n(u).indexOf(z)) },
      {
        label: n(o)[z.s] ? "Discard" : "Keep",
        run: () => Ee([[z, !n(o)[z.s]]])
      }
    ];
    return n(E).get(z.g).length < 2 ? H : [
      ...H,
      {
        label: "Keep only the best alike",
        run: () => Se(z.g)
      },
      { label: "Keep all alike", run: () => ie(z.g, !0) },
      { label: "Discard all alike", run: () => ie(z.g, !1) }
    ];
  }
  async function Ae(z) {
    w(d, Math.min(Math.max(z, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const H = re(n(d));
    if (!H) return;
    const pe = n(T) + 30;
    H.top < scrollY ? scrollTo({ top: H.top - 12 }) : H.top + H.height + pe > scrollY + innerHeight - 90 && scrollTo({ top: H.top + H.height + pe - innerHeight + 90 });
  }
  const re = (z) => n(L).rows.find((H) => H.tiles?.some((pe) => pe.index === z));
  function ke() {
    const z = re(n(d)), H = z && z.top + n(T) + 30 - scrollY;
    return f && z && H + z.height > n(T) && H < innerHeight;
  }
  function qe(z) {
    if (!z.movementX && !z.movementY) return;
    const H = z.target.closest("[data-shot]");
    H && (w(d, Number(H.dataset.at), !0), f = !0, w(v, !1));
  }
  function Ze(z) {
    if (n(m) || n(p) || !n(u).length || z.altKey || z.metaKey) return;
    const H = z.key.length === 1 ? z.key.toLowerCase() : z.key, pe = n(u)[n(d)];
    if (z.ctrlKey) {
      if (H !== "z") return;
      ve();
    } else if (H === "Escape") w(g, !1);
    else if (H === "?") w(m, "keys");
    else if (H === "u") ve();
    else {
      if ((H === "Enter" || H === " ") && z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (be.has(H)) {
        if (!n(g) && !ke()) Ae(V());
        else if (n(g) && (H === "ArrowUp" || H === "ArrowDown"))
          Ae(pf(n(u), n(d), H === "ArrowDown" ? 1 : -1));
        else if (H.startsWith("Arrow")) Ae(vf(n(L).rows, n(d), H));
        else if (H === "Enter" || H === " ")
          w(g, !n(g)), w(v, !0);
        else if (H === "a") ie(pe.g, !0);
        else if (H === "b") Se(pe.g);
        else if (H === "k") Ee([[pe, !0]]);
        else if ((H === "x" || H === "Delete") && z.shiftKey) ie(pe.g, !1);
        else if (H === "x" || H === "Delete") {
          const Re = n(o)[pe.s];
          Ee([[pe, !Re]]), Re && n(g) && Ae(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !z.ctrlKey && H.length === 1 && w(v, f, !0), z.preventDefault();
  }
  const be = /* @__PURE__ */ new Set([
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
  function Le(z) {
    const H = z.filter((pe) => n(u)[pe].k === "video").length;
    return vo(z.length - H, H);
  }
  function V() {
    return n(L).rows.find((H) => H.tiles?.some((pe) => pe.index !== void 0) && H.top >= scrollY)?.tiles.find((H) => H.index !== void 0).index ?? 0;
  }
  function Ce(z) {
    const H = n(E).get(z.g), pe = H.filter((ze) => n(o)[ze.s]), Re = z.size < H.length ? `${z.size} of ${H.length} alike` : `${H.length} alike`;
    return {
      several: H.length > 1,
      says: H.length > 1 ? Re : "Like one you have",
      twin: H.length > 1 && H.some((ze) => ze.twin) ? "and like one you have" : "",
      keeping: pe.length < H.length ? `keeping ${pe.length ? dt(pe.length) : "none"}` : "",
      best: pe.length === 1 && pe[0] === qs(H),
      all: pe.length === H.length,
      none: !pe.length
    };
  }
  var Xe = $f();
  Ct("keydown", dn, Ze), Ct("pagehide", dn, we);
  var nt = et(Xe);
  nc(nt, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(z) {
      w(T, z, !0);
    },
    children: (z, H) => {
      var pe = er(), Re = et(pe);
      ht(Re, 17, () => n(F), ([ze, Y]) => ze, (ze, Y) => {
        var se = /* @__PURE__ */ j(() => $r(n(Y), 2));
        let he = () => n(se)[0], Ie = () => n(se)[1];
        var G = er(), _e = et(G);
        {
          var Me = (Te) => {
            var je = Ff();
            let Fe;
            var rt = h(je), Qe = b(rt), Je = h(Qe);
            B(
              (Q) => {
                Fe = Be(je, 1, "menu", null, Fe, { on: n(i) === he() }), de(je, "aria-pressed", n(i) === he()), N(rt, `${is[he()].label ?? ""} `), N(Je, Q);
              },
              [() => dt(Ie())]
            ), ee("click", je, () => le(he())), S(Te, je);
          };
          $(_e, (Te) => {
            (Ie() || he() === "all" || he() === n(i)) && Te(Me);
          });
        }
        S(ze, G);
      }), S(z, pe);
    },
    $$slots: { default: !0 }
  });
  var He = b(nt, 2);
  let Ne;
  var Ue = h(He);
  let tt;
  ht(Ue, 21, () => n(K), (z) => z.top, (z, H) => {
    var pe = er(), Re = et(pe);
    {
      var ze = (se) => {
        var he = Yf();
        let Ie;
        var G = h(he);
        ht(G, 17, () => n(H).panels, (Me) => Me.x, (Me, Te) => {
          var je = qf();
          let Fe, rt;
          var Qe = h(je);
          {
            var Je = (Q) => {
              const Ke = /* @__PURE__ */ j(() => Ce(n(Te)));
              var ot = Bf(), pt = et(ot), Mt = h(pt), zt = h(Mt), jt = b(Mt, 2);
              {
                var Wt = (Lt) => {
                  var tn = rn();
                  B((ae) => N(tn, ae), [
                    () => [n(Ke).twin, n(Ke).keeping].filter(Boolean).join(", ")
                  ]), S(Lt, tn);
                };
                $(jt, (Lt) => {
                  n(Te).w > 480 && Lt(Wt);
                });
              }
              var Gt = b(pt, 2);
              {
                var qt = (Lt) => {
                  var tn = Df(), ae = et(tn), Pe = b(ae, 2), De = b(Pe, 2);
                  B(() => {
                    ae.disabled = n(Ke).best, Pe.disabled = n(Ke).all, De.disabled = n(Ke).none;
                  }), ee("click", ae, () => Se(n(Te).g)), ee("click", Pe, () => ie(n(Te).g, !0)), ee("click", De, () => ie(n(Te).g, !1)), S(Lt, tn);
                };
                $(Gt, (Lt) => {
                  n(Ke).several && Lt(qt);
                });
              }
              B(() => N(zt, n(Ke).says)), S(Q, ot);
            };
            $(Qe, (Q) => {
              n(Te).label && Q(Je);
            });
          }
          B(() => {
            Fe = Be(je, 1, "panel svelte-1bn1j5r", null, Fe, { first: n(Te).label, last: n(Te).last }), rt = At(je, "", rt, {
              left: `${n(Te).x ?? ""}px`,
              width: `${n(Te).w ?? ""}px`,
              height: `${n(Te).h ?? ""}px`
            });
          }), S(Me, je);
        });
        var _e = b(G, 2);
        ht(_e, 17, () => n(H).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, Te) => {
          var je = er(), Fe = et(je);
          {
            var rt = (Je) => {
              var Q = Hf();
              let Ke;
              var ot = h(Q);
              B(() => {
                Ke = At(Q, "", Ke, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), de(ot, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), S(Je, Q);
            }, Qe = (Je) => {
              const Q = /* @__PURE__ */ j(() => n(u)[n(Te).index]);
              {
                let Ke = /* @__PURE__ */ j(() => n(A).has(n(Q).s)), ot = /* @__PURE__ */ j(() => n(v) && n(d) === n(Te).index);
                yf(Je, {
                  get shot() {
                    return n(Q);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(o)[n(Q).s];
                  },
                  get best() {
                    return n(Ke);
                  },
                  get focused() {
                    return n(ot);
                  },
                  onopen: () => W(n(Te).index),
                  onflip: () => Ee([[n(Q), !n(o)[n(Q).s]]]),
                  onmenu: (pt) => {
                    pt.preventDefault(), w(d, n(Te).index, !0), w(p, { x: pt.clientX, y: pt.clientY, shot: n(Q) });
                  }
                });
              }
            };
            $(Fe, (Je) => {
              n(Te).twin ? Je(rt) : Je(Qe, -1);
            });
          }
          S(Me, je);
        }), B(() => Ie = At(he, "", Ie, {
          top: `${n(H).top ?? ""}px`,
          height: `${n(H).height ?? ""}px`
        })), S(se, he);
      }, Y = (se) => {
        var he = Kf();
        let Ie;
        var G = h(he), _e = b(G), Me = h(_e);
        B(
          (Te, je) => {
            Ie = At(he, "", Ie, { top: `${n(H).top ?? ""}px` }), N(G, `${Te ?? ""} `), N(Me, je);
          },
          [
            () => fo(n(H).day),
            () => Le(n(H).indices)
          ]
        ), S(se, he);
      };
      $(Re, (se) => {
        n(H).tiles ? se(ze) : se(Y, -1);
      });
    }
    S(z, pe);
  });
  var me = b(Ue, 2);
  {
    var Oe = (z) => {
      var H = Uf(), pe = h(H);
      B(() => N(pe, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(z, H);
    };
    $(me, (z) => {
      n(l) && !n(u).length && z(Oe);
    });
  }
  var Ye = b(He, 2);
  {
    var Ge = (z) => {
      var H = Gf(), pe = h(H);
      {
        var Re = (Je) => {
          var Q = Wf(), Ke = h(Q);
          B(() => N(Ke, n(c) || r())), S(Je, Q);
        };
        $(pe, (Je) => {
          (n(c) || r()) && Je(Re);
        });
      }
      var ze = b(pe, 2), Y = h(ze);
      let se;
      var he = b(h(Y)), Ie = h(he), G = b(he, 4);
      let _e;
      var Me = h(G), Te = b(Y, 2), je = b(Te, 2), Fe = b(je, 2), rt = b(Fe, 2), Qe = h(rt);
      an(ze, (Je) => on?.(Je)), B(
        (Je, Q, Ke) => {
          se = At(Y, "", se, Je), N(Ie, Q), _e = Be(G, 1, "svelte-1bn1j5r", null, _e, { some: n(O).discarding }), N(Me, Ke), Fe.disabled = !n(_).length, rt.disabled = !n(l), N(Qe, n(D) ? `Add ${n(D)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(O).keeping),
          () => dt(n(O).discarding)
        ]
      ), ee("click", Te, () => w(m, "cancel")), ee("click", je, () => w(m, "keys")), ee("click", Fe, ve), ee("click", rt, () => w(m, "add")), S(z, H);
    };
    $(Ye, (z) => {
      (n(l) || n(c)) && z(Ge);
    });
  }
  var Ve = b(Ye, 2);
  {
    var We = (z) => {
      {
        let H = /* @__PURE__ */ j(() => fe(n(p).shot));
        Wi(z, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(H);
          },
          onclose: () => w(p, null)
        });
      }
    };
    $(Ve, (z) => {
      n(p) && z(We);
    });
  }
  var at = b(Ve, 2);
  {
    var mt = (z) => {
      const H = /* @__PURE__ */ j(() => n(E).get(n(u)[n(d)].g));
      {
        let pe = /* @__PURE__ */ j(() => n(A).has(n(u)[n(d)].s));
        jf(z, {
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
            return n(pe);
          },
          get group() {
            return n(H);
          },
          ongo: (Re) => Ae(n(d) + Re),
          onflip: () => Ee([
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
    $(at, (z) => {
      n(g) && n(u)[n(d)] && z(mt);
    });
  }
  var vt = b(at, 2);
  {
    var lt = (z) => {
      {
        let H = /* @__PURE__ */ j(() => n(D) ? `Add ${n(D)}?` : "Finish without adding any?"), pe = /* @__PURE__ */ j(() => n(D) ? `Add ${n(D)}` : "Finish");
        Bs(z, {
          get title() {
            return n(H);
          },
          get yes() {
            return n(pe);
          },
          onno: () => w(m, ""),
          onyes: async () => {
            w(m, ""), await ge, t.onadd();
          },
          children: (Re, ze) => {
            var Y = Xf(), se = h(Y);
            {
              var he = (je) => {
                var Fe = ml(), rt = h(Fe);
                B((Qe) => N(rt, `${Qe ?? ""} will be copied into the library.`), [() => zn(n(O).bytes)]), S(je, Fe);
              };
              $(se, (je) => {
                n(D) && je(he);
              });
            }
            var Ie = b(se, 2);
            {
              var G = (je) => {
                var Fe = ml(), rt = h(Fe);
                B((Qe) => N(rt, `The ${Qe ?? ""} discarded will be remembered as turned down.`), [() => dt(n(O).discarding)]), S(je, Fe);
              };
              $(Ie, (je) => {
                n(O).discarding && je(G);
              });
            }
            var _e = b(Ie, 2), Me = b(h(_e)), Te = h(Me);
            B(
              (je) => {
                de(Me, "title", t.batch.source), N(Te, je);
              },
              [() => As(t.batch.source)]
            ), S(Re, Y);
          },
          $$slots: { default: !0 }
        });
      }
    }, wt = (z) => {
      Bs(z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (H, pe) => {
          var Re = Vf();
          S(H, Re);
        },
        $$slots: { default: !0 }
      });
    }, St = (z) => {
      Bs(z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(m, ""),
        onyes: () => w(m, ""),
        children: (H, pe) => {
          var Re = Qf(), ze = et(Re);
          ht(
            ze,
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
            ([Y, se]) => Y,
            (Y, se) => {
              var he = /* @__PURE__ */ j(() => $r(se, 2));
              let Ie = () => n(he)[0], G = () => n(he)[1];
              var _e = Jf(), Me = et(_e);
              ht(Me, 20, () => Ie().split(" "), (Fe) => Fe, (Fe, rt) => {
                var Qe = Zf(), Je = h(Qe);
                B(() => N(Je, rt)), S(Fe, Qe);
              });
              var Te = b(Me, 2), je = h(Te);
              B(() => N(je, G())), S(Y, _e);
            }
          ), S(H, Re);
        },
        $$slots: { default: !0 }
      });
    };
    $(vt, (z) => {
      n(m) === "add" ? z(lt) : n(m) === "cancel" ? z(wt, 1) : n(m) === "keys" && z(St, 2);
    });
  }
  B(() => {
    Ne = At(He, "", Ne, { "padding-top": `${n(T) + 30}px` }), tt = At(Ue, "", tt, { height: `${n(L).height ?? ""}px` });
  }), pd("y", () => n(k), (z) => w(k, z, !0)), Bi("innerHeight", (z) => w(R, z, !0)), ee("pointermove", Ue, qe), qr(Ue, "clientWidth", (z) => w(x, z)), S(e, Xe), kt();
}
Rt(["click", "pointermove"]);
var th = /* @__PURE__ */ C('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), nh = /* @__PURE__ */ C('<div class="drive none svelte-n43wxv"> </div>'), rh = /* @__PURE__ */ C('<p class="error svelte-n43wxv" role="alert"> </p>'), ah = /* @__PURE__ */ C(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function sh(e, t) {
  xt(t, !0);
  let r = ue(t, "error", 3, ""), a = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(void 0);
  async function u() {
    w(s, (await Bn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Rn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const f = (await Bn.pick()).path;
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
  Do(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var m = ah(), _ = b(et(m), 2);
      ht(
        _,
        17,
        () => n(s) ?? [],
        (D) => D.path,
        (D, F) => {
          var q = th(), X = b(h(q), 2), J = h(X), we = h(J), le = b(J, 2), ge = h(le), te = b(X, 2), Ee = h(te);
          B(
            (ve, ie) => {
              q.disabled = !!n(l), de(q, "title", n(F).path), N(we, n(F).label || "Card"), N(ge, `${ve ?? ""} · ${ie ?? ""} on it`), N(Ee, n(l) === n(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => As(n(F).path, 40),
              () => zn(n(F).used)
            ]
          ), ee("click", q, () => v(n(F).path)), S(D, q);
        },
        (D) => {
          var F = nh(), q = h(F);
          B(() => N(q, n(s) ? "Put a card in and it will show up here." : "")), S(D, F);
        }
      );
      var p = b(_, 2), x = b(h(p), 2), k = h(x);
      ui(k);
      var R = b(k, 2), T = h(R), E = b(R, 2);
      let A;
      var L = h(E);
      An(E, (D) => w(i, D), () => n(i));
      var K = b(p, 2);
      {
        var O = (D) => {
          var F = rh(), q = h(F);
          B(() => N(q, n(c) || r())), S(D, F);
        };
        $(K, (D) => {
          (n(c) || r()) && D(O);
        });
      }
      B(
        (D, F) => {
          de(k, "title", n(a)), R.disabled = n(o), N(T, n(o) ? "Choosing…" : "Choose…"), A = Be(E, 1, "menu", null, A, D), E.disabled = F, N(L, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ct("submit", p, (D) => {
        D.preventDefault(), v(n(a));
      }), Di(k, () => n(a), (D) => w(a, D)), ee("click", R, d), S(f, m);
    },
    $$slots: { default: !0 }
  }), kt();
}
Rt(["click"]);
var oh = /* @__PURE__ */ C('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), lh = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), ih = /* @__PURE__ */ C('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), ch = /* @__PURE__ */ C('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), uh = /* @__PURE__ */ C('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), dh = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), fh = /* @__PURE__ */ C('<button class="menu">Cancel import</button>'), hh = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), vh = /* @__PURE__ */ C('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ph = /* @__PURE__ */ C('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function gh(e, t) {
  xt(t, !0);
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
  ], s = /* @__PURE__ */ j(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ j(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ j(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(i) ? zn(m) : dt(m), d = /* @__PURE__ */ j(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ j(() => n(d) > 0.05 ? Cd(n(l).left) : ""), f = /* @__PURE__ */ j(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), g = /* @__PURE__ */ j(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ j(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Do(e, {
      get title() {
        return n(m);
      },
      children: (_, p) => {
        var x = ph(), k = et(x), R = h(k), T = b(k, 2);
        {
          var E = (A) => {
            var L = vh(), K = et(L);
            io(K, () => n(c), (ve) => {
              var ie = oh();
              let Se;
              var W = h(ie);
              let fe;
              B(
                (Ae) => {
                  Se = Be(ie, 1, "track svelte-1p70u5a", null, Se, { unknown: t.running && !n(d) }), de(ie, "aria-label", r[n(o)[n(c)]]), de(ie, "aria-valuenow", Ae), fe = At(W, "", fe, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), S(ve, ie);
            });
            var O = b(K, 2), D = h(O), F = h(D), q = b(D, 2), X = h(q), J = b(O, 2);
            ht(J, 22, () => n(o), (ve) => ve, (ve, ie, Se) => {
              var W = ih();
              let fe;
              var Ae = h(W), re = h(Ae);
              {
                var ke = (Ze) => {
                  var be = lh();
                  S(Ze, be);
                };
                $(re, (Ze) => {
                  n(Se) < n(c) && Ze(ke);
                });
              }
              var qe = b(Ae);
              B(() => {
                de(W, "aria-current", n(Se) === n(c) ? "step" : void 0), fe = Be(W, 1, "svelte-1p70u5a", null, fe, {
                  done: n(Se) < n(c),
                  now: n(Se) === n(c),
                  still: !t.running
                }), N(qe, ` ${r[ie] ?? ""}`);
              }), S(ve, W);
            });
            var we = b(J, 2);
            {
              var le = (ve) => {
                var ie = uh(), Se = h(ie), W = h(Se), fe = h(W), Ae = b(W), re = h(Ae), ke = b(Se, 2);
                ht(ke, 17, () => n(f), ([qe, Ze]) => qe, (qe, Ze) => {
                  var be = /* @__PURE__ */ j(() => $r(n(Ze), 2));
                  let Le = () => n(be)[0], V = () => n(be)[1];
                  var Ce = ch(), Xe = h(Ce), nt = h(Xe), He = b(Xe), Ne = h(He);
                  B(
                    (Ue) => {
                      Be(Ce, 1, zo(Le()), "svelte-1p70u5a"), N(nt, Ue), N(Ne, V());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[Le()] ?? 0) : "–"
                    ]
                  ), S(qe, Ce);
                }), B(
                  (qe, Ze) => {
                    N(fe, qe), N(re, `found${Ze ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${zn(t.batch.bytes)}` : ""
                  ]
                ), S(ve, ie);
              };
              $(we, (ve) => {
                n(s) || ve(le);
              });
            }
            var ge = b(we, 2);
            {
              var te = (ve) => {
                var ie = dh(), Se = b(h(ie), 2);
                ee("click", Se, function(...W) {
                  t.onstop?.apply(this, W);
                }), S(ve, ie);
              }, Ee = (ve) => {
                var ie = hh(), Se = h(ie);
                let W;
                var fe = h(Se), Ae = b(Se, 2);
                {
                  var re = (qe) => {
                    var Ze = fh();
                    ee("click", Ze, function(...be) {
                      t.oncancel?.apply(this, be);
                    }), S(qe, Ze);
                  };
                  $(Ae, (qe) => {
                    n(s) || qe(re);
                  });
                }
                var ke = b(Ae, 2);
                B(
                  (qe) => {
                    W = Be(Se, 1, "svelte-1p70u5a", null, W, qe), N(fe, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), ee("click", ke, function(...qe) {
                  t.oncontinue?.apply(this, qe);
                }), S(ve, ie);
              };
              $(ge, (ve) => {
                t.running ? ve(te) : ve(Ee, -1);
              });
            }
            B(
              (ve) => {
                N(F, `${ve ?? ""} `), N(X, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), S(A, L);
          };
          $(T, (A) => {
            t.running !== "drop" && A(E);
          });
        }
        B(
          (A) => {
            de(k, "title", t.batch?.source), N(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? As(t.batch.source, 72) : ""
          ]
        ), S(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  kt();
}
Rt(["click"]);
var mh = /* @__PURE__ */ C('<p class="quiet svelte-1aecffl"> </p>'), bh = /* @__PURE__ */ C("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), _h = /* @__PURE__ */ C('<!> <main class="svelte-1aecffl"><!></main>', 1);
function wh(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => n(r)?.batch ?? null), c = /* @__PURE__ */ j(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      w(r, await Bn.status(), !0), w(a, "");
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
  }), Rn(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = er(), f = et(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ j(() => n(r).error || n(a));
        eh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Bn.add),
          oncancel: () => u(Bn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, m = (_) => {
      var p = _h(), x = et(p);
      nc(x, {});
      var k = b(x, 2), R = h(k);
      {
        var T = (O) => {
          var D = mh(), F = h(D);
          B(() => N(F, n(a) || "Loading…")), S(O, D);
        }, E = (O) => {
          var D = bh();
          S(O, D);
        }, A = (O) => {
          {
            let D = /* @__PURE__ */ j(() => n(a) || n(r).error);
            sh(O, {
              onscan: (F) => u(() => Bn.scan(F)),
              get error() {
                return n(D);
              }
            });
          }
        }, L = (O) => {
          af(O, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, K = (O) => {
          {
            let D = /* @__PURE__ */ j(() => n(c) === "start" ? null : n(l)), F = /* @__PURE__ */ j(() => n(a) || n(r).error);
            gh(O, {
              get batch() {
                return n(D);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => u(Bn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? Bn.add() : Bn.scan()),
              oncancel: () => u(Bn.drop)
            });
          }
        };
        $(R, (O) => {
          n(r) === null ? O(T) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? O(A, 2) : n(c) === "done" && !n(r).running ? O(L, 3) : O(K, -1) : O(E, 1);
        });
      }
      S(_, p);
    };
    $(f, (_) => {
      n(c) === "review" && !n(r).running ? _(g) : _(m, -1);
    });
  }
  S(e, v), kt();
}
const Ea = "G:\\photos", bl = [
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
      value: t ? `${Ea}\\${t}\\${e.key}` : `${Ea}\\${e.key}`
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
function rc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ea.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Bo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function yh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const _l = { width: "wide", height: "tall", long_edge: "on the long side" };
function _s(e) {
  const { column: t, op: r, value: a } = e;
  if (t in _l)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${_l[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function xh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function ac(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && xh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const ns = (e, t = Dt, r = Dt, a = Dt, s = Dt) => {
  var o = kh(), l = h(o), c = h(l), i = b(l, 2), u = h(i), d = h(u), v = b(u, 2), f = h(v);
  B(
    (g, m) => {
      Be(l, 1, zo(t()), "svelte-1vgp6n7"), N(c, r()), N(d, g), N(f, m);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : zn(s())
    ]
  ), S(e, o);
};
var kh = /* @__PURE__ */ C('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Sh = /* @__PURE__ */ C('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Eh(e, t) {
  xt(t, !0);
  let r = ue(t, "counts", 3, null), a = ue(t, "files", 3, null), s = ue(t, "filesAt", 3, null), o = ue(t, "stale", 3, !1), l = ue(t, "busy", 3, !1);
  const c = /* @__PURE__ */ j(() => a() === "loading");
  var i = Sh(), u = h(i);
  let d;
  var v = b(h(u), 2), f = h(v);
  ns(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = b(f, 2);
  ns(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = b(u, 2), _ = b(h(m), 2), p = h(_);
  let x;
  var k = h(p);
  ns(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = b(k, 2);
  ns(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = b(p, 2), E = h(T), A = b(_, 2);
  let L;
  var K = h(A);
  {
    var O = (X) => {
      var J = rn("This can take half a minute.");
      S(X, J);
    }, D = (X) => {
      var J = rn("Rules changed since this count. Recounting can take half a minute.");
      S(X, J);
    }, F = (X) => {
      var J = rn();
      B(() => N(J, `Saved rules only, counted at ${s() ?? ""}.`)), S(X, J);
    }, q = (X) => {
      var J = rn("Not counted yet.");
      S(X, J);
    };
    $(K, (X) => {
      n(c) ? X(O) : o() ? X(D, 1) : a() ? X(F, 2) : X(q, -1);
    });
  }
  B(() => {
    d = Be(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Be(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), T.disabled = n(c), N(E, n(c) ? "Counting…" : "Recount"), L = Be(A, 1, "svelte-1vgp6n7", null, L, { stale: o() });
  }), ee("click", T, function(...X) {
    t.onfiles?.apply(this, X);
  }), S(e, i), kt();
}
Rt(["click"]);
let wl = "";
var Mh = /* @__PURE__ */ C('<span class="badge"> </span>'), Th = /* @__PURE__ */ C('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ah = /* @__PURE__ */ C('<button class="link">Clear</button>'), Rh = /* @__PURE__ */ C('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Ph = /* @__PURE__ */ C('<span class="n"> </span>'), Ch = /* @__PURE__ */ C('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Lh = /* @__PURE__ */ C('<p class="quiet svelte-19tg5h7"> </p>'), Oh = /* @__PURE__ */ C('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), zh = /* @__PURE__ */ C('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Nh(e, t) {
  xt(t, !0);
  let r = ue(t, "dimensions", 19, () => []), a = ue(t, "filters", 19, () => ({})), s = ue(t, "onfilter", 3, () => {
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
  }, c = (E) => {
    const [A, L] = [
      l[r()[E - 1]?.name],
      l[r()[E].name]
    ];
    return A !== void 0 && L !== void 0 && A !== L;
  };
  let i = /* @__PURE__ */ Z(Et(wl)), u = /* @__PURE__ */ Z("");
  const d = (E) => a()[E] ?? [], v = /* @__PURE__ */ j(() => r().find((E) => E.name === n(i)) ?? r().find((E) => d(E.name).length > 0) ?? r().find((E) => E.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ j(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ j(() => (n(v)?.options ?? []).filter((E) => n(f).every((A) => E.label.toLowerCase().includes(A))));
  function m(E) {
    w(i, wl = E, !0), w(u, "");
  }
  function _(E) {
    E.key !== "Escape" || !n(u) || (E.preventDefault(), E.stopPropagation(), w(u, ""));
  }
  function p(E) {
    const A = d(n(v).name);
    s()(n(v).name, A.includes(E) ? A.filter((L) => L !== E) : [...A, E]);
  }
  var x = zh(), k = h(x);
  ht(k, 23, r, (E) => E.name, (E, A, L, K) => {
    const O = /* @__PURE__ */ j(() => d(n(A).name).length);
    var D = Th();
    let F;
    var q = h(D), X = h(q), J = b(q, 2);
    {
      var we = (le) => {
        var ge = Mh(), te = h(ge);
        B(() => N(te, n(O))), S(le, ge);
      };
      $(J, (le) => {
        n(O) && le(we);
      });
    }
    B(
      (le) => {
        F = Be(D, 1, "item kind svelte-19tg5h7", null, F, le), de(D, "aria-selected", n(A) === n(v)), de(D, "data-current", n(A) === n(v)), N(X, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(v),
          starts: c(n(L))
        })
      ]
    ), ee("click", D, () => m(n(A).name)), S(E, D);
  });
  var R = b(k, 2);
  {
    var T = (E) => {
      var A = Oh(), L = h(A), K = h(L), O = h(K), D = b(K, 2);
      {
        var F = (le) => {
          var ge = Ah();
          ee("click", ge, () => s()(n(v).name, [])), S(le, ge);
        }, q = /* @__PURE__ */ j(() => d(n(v).name).length);
        $(D, (le) => {
          n(q) && le(F);
        });
      }
      var X = b(L, 2);
      {
        var J = (le) => {
          var ge = Rh();
          B(() => de(ge, "aria-label", `Search ${n(v).title ?? ""}`)), ee("keydown", ge, _), Di(ge, () => n(u), (te) => w(u, te)), S(le, ge);
        };
        $(X, (le) => {
          n(v).options.length > o && le(J);
        });
      }
      var we = b(X, 2);
      ht(
        we,
        21,
        () => n(g),
        (le) => le.value,
        (le, ge) => {
          const te = /* @__PURE__ */ j(() => d(n(v).name).includes(n(ge).value));
          var Ee = Ch();
          let ve;
          var ie = b(h(Ee), 2), Se = h(ie), W = b(ie, 2);
          {
            var fe = (Ae) => {
              var re = Ph(), ke = h(re);
              B((qe) => N(ke, qe), [() => dt(n(ge).count)]), S(Ae, re);
            };
            $(W, (Ae) => {
              n(ge).count !== null && Ae(fe);
            });
          }
          B(() => {
            ve = Be(Ee, 1, "item", null, ve, { on: n(te) }), de(Ee, "aria-checked", n(te)), de(Ee, "title", n(ge).label), N(Se, n(ge).label);
          }), ee("click", Ee, () => p(n(ge).value)), S(le, Ee);
        },
        (le) => {
          var ge = Lh(), te = h(ge);
          B((Ee) => N(te, Ee), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), S(le, ge);
        }
      ), B(() => {
        de(A, "aria-label", n(v).title), N(O, n(v).title);
      }), S(E, A);
    };
    $(R, (E) => {
      n(v) && E(T);
    });
  }
  S(e, x), kt();
}
Rt(["click", "keydown"]);
var Ih = /* @__PURE__ */ C('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function rs(e, t) {
  xt(t, !0);
  let r = ue(t, "left", 3, 0), a = /* @__PURE__ */ Z(null);
  Rn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Ih();
  let o;
  var l = h(s);
  Ms(l, () => t.children), An(s, (c) => w(a, c), () => n(a)), an(s, (c) => on?.(c)), B(() => {
    de(s, "aria-label", t.label), o = At(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...c) {
    Ui?.apply(this, c);
  }), Br(1, s, () => ms, () => ({ duration: 180 })), Br(2, s, () => ms, () => ({ duration: 110 })), S(e, s), kt();
}
Rt(["keydown"]);
const sc = "photos.stack", qo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Hs = { on: !0, look: qo[0].value, level: null };
function jh(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Hs };
  }
  return t === null || typeof t != "object" ? { ...Hs } : {
    on: t.on !== !1,
    look: qo.some((r) => r.value === t.look) ? t.look : Hs.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Fh() {
  return jh(localStorage.getItem(sc));
}
function yl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(sc, JSON.stringify(a)), a;
}
function Dh(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function xl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Bh = /* @__PURE__ */ C('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), qh = /* @__PURE__ */ C('<button role="radio" data-item=""> </button>'), Hh = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Yh = /* @__PURE__ */ C('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Kh = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Uh = /* @__PURE__ */ C('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Wh = /* @__PURE__ */ C('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Gh(e, t) {
  xt(t, !0);
  let r = ue(t, "offered", 3, null), a = ue(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ue(t, "none", 3, !1), o = ue(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => r()?.levels ?? []), c = /* @__PURE__ */ j(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ Z(null);
  function u(R) {
    const T = { ...t.stacking, ...R };
    a().photos > 0 ? w(i, T, !0) : o()(T);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var v = Wh(), f = h(v), g = b(h(f), 2);
  let m;
  var _ = b(f, 2);
  {
    var p = (R) => {
      var T = Kh(), E = et(T), A = b(h(E), 2);
      ht(A, 21, () => qo, (F) => F.value, (F, q) => {
        var X = Bh();
        let J;
        var we = h(X), le = b(we);
        B(() => {
          J = Be(X, 1, "look svelte-qfl0n1", null, J, { on: t.stacking.look === n(q).value }), de(X, "aria-checked", t.stacking.look === n(q).value), Be(we, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), N(le, ` ${n(q).label ?? ""}`);
        }), ee("click", X, () => o()({ ...t.stacking, look: n(q).value })), S(F, X);
      });
      var L = b(E, 2);
      {
        var K = (F) => {
          var q = Hh(), X = b(h(q), 2);
          ht(X, 21, () => n(l), (J) => J.value, (J, we) => {
            var le = qh();
            let ge;
            var te = h(le);
            B(() => {
              ge = Be(le, 1, "segment", null, ge, { on: n(we).value === n(c) }), de(le, "aria-checked", n(we).value === n(c)), N(te, n(we).label);
            }), ee("click", le, () => d(n(we).value)), S(J, le);
          }), S(F, q);
        };
        $(L, (F) => {
          n(l).length && F(K);
        });
      }
      var O = b(L, 2);
      {
        var D = (F) => {
          var q = Yh();
          S(F, q);
        };
        $(O, (F) => {
          s() && F(D);
        });
      }
      S(R, T);
    };
    $(_, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (R) => {
      var T = Uh(), E = h(T), A = h(E), L = b(E, 2), K = h(L), O = b(K, 2);
      B(
        (D) => N(A, `This clears your selection of ${D ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), ee("click", K, () => w(i, null)), ee("click", O, () => {
        const D = n(i);
        w(i, null), o()(D);
      }), S(R, T);
    };
    $(x, (R) => {
      n(i) && R(k);
    });
  }
  B(() => {
    de(f, "aria-checked", t.stacking.on), m = Be(g, 1, "switch", null, m, { on: t.stacking.on });
  }), ee("click", f, () => u({ on: !t.stacking.on })), S(e, v), kt();
}
Rt(["click"]);
const Bt = 4, rr = 220, oc = 340 / rr, ws = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Xh = 3;
function Rs(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (ws[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function oa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Vh(e, t, r, a, s, o, l = rr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < e.length && (u += oa(e[i]), d += oa(e[i]) * Rs(o, e[i]), i++, v = (r - Bt * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * oc ? l : v)), c = i;
  }
  return c;
}
const Ho = 28, _o = 34, Zh = 24, Jh = 160 / rr, lc = 300 / rr, Qh = (e, t) => Math.min(t * Jh, e * 0.3), $h = 4, kl = 64, Ps = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Ps && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Sl = 2 ** 20;
function ev(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(oa(e[i]) * Sl) / Sl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Rs(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = Bt * (u - i - 1) + (Ho - Bt) * (d - 1);
      return (r - v + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function tv(e, t) {
  return e > t * lc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function El(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + tv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function nv(e, t, r, a, s, o, l, c = rr) {
  const i = a ? e.length : e.length - Ps, u = (_, p, x) => {
    const k = x > c * lc;
    s(_, p, Math.round(k ? c : x), k);
  }, d = Qh(r, c), { day: v, wide: f, fill: g } = ev(e, t, r, o, l);
  let m = t;
  for (; m < i; ) {
    const _ = [];
    let p = m, x = !0;
    for (; p < i && p - m < kl; ) {
      const E = v(p), A = p > 0 && (p > t ? v(p - 1) : tr(e, p - 1, l)) === E;
      let L = p + 1;
      for (; L < i && v(L) === E; ) L++;
      if (A || g(p, L, 1) < d) break;
      if (L === i && !a) {
        x = !1;
        break;
      }
      _.push({ from: p, to: L }), p = L;
    }
    if (_.length) {
      if (!x || p === i && !a) return m;
      const E = El(_.length, d, c, (A, L) => g(_[A].from, _[L - 1].to, L - A));
      p - m >= kl && p < i && E.length > 2 && (E.length -= 2);
      for (const A of E) u(_[A.from].from, _[A.to - 1].to, A.height);
      m = _[E[E.length - 1].to - 1].to;
      continue;
    }
    if (!x) return m;
    const k = v(m);
    let R = m + 1;
    for (; R < i && v(R) === k; ) R++;
    for (; f(m, R) * c > r * $h; ) {
      let E = m + 1;
      for (; E < R && g(m, E, 1) > c; ) E++;
      u(m, E, g(m, E, 1)), m = E;
    }
    if (R === i && !a) return m;
    const T = m;
    for (const E of El(R - T, d, c, (A, L) => g(T + A, T + L, 1)))
      u(T + E.from, T + E.to, E.height);
    m = R;
  }
  return m;
}
const ys = 28, ic = 14;
function rv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Ps;
  let u = t;
  for (; u < i; ) {
    let d = u, v = 0, f = r + Bt, g = 1 / 0;
    for (; d < i; ) {
      const _ = oa(e[d]);
      if (v += _, f += _ * Rs(o, e[d]) - Bt, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (f -= ys + Bt + (d > u ? ic : 0)), d++, g = f / v, g <= c) break;
    }
    if (g > c && !a) break;
    const m = g > c * oc;
    s(u, d, Math.round(m ? c : g), m), u = d;
  }
  return u;
}
function wo(e, t, r, a, s, o, l = null, c = !1, i = rr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Bt : 0;
  const v = (f, g, m, _ = !1) => {
    const p = [];
    for (let k = f; l && k < g; k++) {
      const R = tr(t, k, l), T = k > 0 ? tr(t, k - 1, l) : void 0;
      R !== T && p.push({ at: k, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !c ? _o + (f > 0 ? Zh : 0) : 0;
    e.push({ top: d + x, height: m, from: f, to: g, lead: x, loose: _, days: p, beside: c }), d += x + m + Bt;
  };
  return l ? (c ? rv : nv)(t, r, a, s, v, o, l, i) : Vh(t, r, a, s, v, o, i);
}
function Mr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += ys + Bt + (l > e.from ? ic : 0) : l > e.from && (o += Ho - Bt));
    const c = Rs(a, t[l]), i = Math.round(oa(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Bt;
  }
  return s;
}
function Ml(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Mr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Bt - ys;
    return { ...o, beside: !0, leads: l === 0, x: c, w: ys, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Ho / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - _o, height: _o };
  });
}
function av(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function yo(e, t) {
  return ws[e] ? av(t, ws[e].steps.length) : [];
}
function cc(e, t, r, a) {
  const { steps: s, lean: o } = ws[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + Xh * (u + 1) / t) };
  });
}
function Ys(e, t, r, a, s) {
  const o = Mn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Mr(i, t, r, s))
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
const Ya = [95, 125, 165, rr, 290, 380], Ka = Ya[0], Yo = Ya[Ya.length - 1], uc = "photos.zoom";
function sv(e, t) {
  return (t > 0 ? Ya.find((r) => r > e) : Ya.filter((r) => r < e).at(-1)) ?? null;
}
function ov(e) {
  return 100 * Math.log(e / Ka) / Math.log(Yo / Ka);
}
function lv(e) {
  return Math.round(Ka * (Yo / Ka) ** (e / 100));
}
function iv() {
  const e = Number(localStorage.getItem(uc));
  return e >= Ka && e <= Yo ? e : rr;
}
function cv(e) {
  return localStorage.setItem(uc, String(e)), e;
}
var uv = /* @__PURE__ */ C('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), dv = /* @__PURE__ */ C('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Tl(e, t) {
  xt(t, !0);
  const r = (d, v = Dt, f = Dt, g = Dt, m = Dt, _ = Dt, p = Dt, x = Dt, k = Dt) => {
    const R = /* @__PURE__ */ j(() => sv(t.size, v()));
    var T = uv(), E = h(T), A = h(E);
    B(() => {
      de(T, "title", g()), de(T, "aria-label", f()), de(T, "aria-disabled", n(R) === null), de(A, "x", m()), de(A, "y", _()), de(A, "width", p()), de(A, "height", x()), de(A, "rx", k());
    }), ee("click", T, () => n(R) !== null && t.onzoom(n(R))), S(d, T);
  }, a = /* @__PURE__ */ j(() => ov(t.size));
  var s = dv(), o = h(s);
  r(o, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var l = b(o, 2);
  let c;
  var i = b(h(l), 6), u = b(l, 2);
  r(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(() => {
    c = At(l, "", c, { "--at": n(a) / 100 }), de(i, "aria-valuetext", `${t.size ?? ""} pixels tall`), Xr(i, n(a));
  }), ee("input", i, (d) => t.onzoom(lv(d.currentTarget.valueAsNumber))), S(e, s), kt();
}
Rt(["click", "input"]);
var fv = /* @__PURE__ */ C('<span class="badge"> </span>'), hv = /* @__PURE__ */ C("Filters<!>", 1), vv = /* @__PURE__ */ C('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), pv = /* @__PURE__ */ C('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), gv = /* @__PURE__ */ C('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), mv = /* @__PURE__ */ C('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), bv = /* @__PURE__ */ C('<button class="link svelte-zne36e">Clear all</button>'), _v = /* @__PURE__ */ C("<div><!> <!></div>"), wv = /* @__PURE__ */ C('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), yv = /* @__PURE__ */ C('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), xv = /* @__PURE__ */ C('<button role="radio" data-item=""> </button>'), kv = /* @__PURE__ */ C('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Sv = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Ev = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Mv = /* @__PURE__ */ C('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Tv = /* @__PURE__ */ C('<button class="menu go">Stack these</button>'), Av = /* @__PURE__ */ C('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Rv = /* @__PURE__ */ C('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Pv = /* @__PURE__ */ C('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Cv = /* @__PURE__ */ C('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Lv(e, t) {
  xt(t, !0);
  const r = (G, _e = Dt, Me) => {
    let Te = /* @__PURE__ */ Mo(() => Ac(Me?.(), !1));
    var je = vv();
    let Fe;
    var rt = h(je);
    {
      var Qe = (Ke) => {
        var ot = rn();
        B(() => N(ot, n(Se))), S(Ke, ot);
      }, Je = (Ke) => {
        var ot = hv(), pt = b(et(ot));
        {
          var Mt = (zt) => {
            var jt = fv(), Wt = h(jt);
            B(() => N(Wt, n(W))), S(zt, jt);
          };
          $(pt, (zt) => {
            n(W) && zt(Mt);
          });
        }
        S(Ke, ot);
      }, Q = (Ke) => {
        var ot = rn();
        B(() => N(ot, c().on ? "Stacks" : "Stacks off")), S(Ke, ot);
      };
      $(rt, (Ke) => {
        _e() === "sort" ? Ke(Qe) : _e() === "filters" ? Ke(Je, 1) : Ke(Q, -1);
      });
    }
    B(() => {
      Fe = Be(je, 1, "menu svelte-zne36e", null, Fe, { open: n(X) === _e(), on: n(Te) }), de(je, "aria-expanded", n(X) === _e());
    }), ee("click", je, (Ke) => Le(_e(), Ke)), S(G, je);
  };
  let a = ue(t, "facets", 3, null), s = ue(t, "filters", 19, () => ({})), o = ue(t, "sort", 3, "newest"), l = ue(t, "dates", 3, null), c = ue(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ue(t, "total", 3, null), u = ue(t, "tiles", 3, null), d = ue(t, "stacked", 3, null), v = ue(t, "loading", 3, !1), f = ue(t, "day", 3, null), g = ue(t, "selecting", 3, !1), m = ue(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ue(t, "onfilter", 3, () => {
  }), p = ue(t, "onsort", 3, () => {
  }), x = ue(t, "ondates", 3, () => {
  }), k = ue(t, "onstack", 3, () => {
  }), R = ue(t, "onzoom", 3, () => {
  }), T = ue(t, "onclear", 3, () => {
  }), E = ue(t, "onday", 3, () => {
  }), A = ue(t, "onleaveday", 3, () => {
  }), L = ue(t, "onselecting", 3, () => {
  }), K = ue(t, "oncopy", 3, () => {
  }), O = ue(t, "ondeselect", 3, () => {
  }), D = ue(t, "onstackthese", 3, null), F = ue(t, "fixing", 3, !1), q = ue(t, "ontriage", 3, () => {
  }), X = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), J = /* @__PURE__ */ Z(null), we = /* @__PURE__ */ Z(0), le = /* @__PURE__ */ Z(null);
  const ge = /* @__PURE__ */ j(() => u() ?? i()), te = /* @__PURE__ */ j(() => c().on ? d() ?? 0 : 0), Ee = ({ options: G }) => G.length > 1 || G.length === 1 && G[0].count < a().total, ve = /* @__PURE__ */ j(() => (a()?.dimensions ?? []).filter((G) => Ee(G) || s()[G.name]?.length)), ie = /* @__PURE__ */ j(() => a()?.sorts ?? []), Se = /* @__PURE__ */ j(() => n(ie).find((G) => G.value === o())?.label ?? o()), W = /* @__PURE__ */ j(() => Object.values(s()).reduce((G, _e) => G + _e.length, 0)), fe = /* @__PURE__ */ j(() => n(ve).flatMap((G) => (s()[G.name] ?? []).map((_e) => ({
    dimension: G.name,
    value: _e,
    title: G.title,
    label: G.options.find((Me) => Me.value === _e)?.label ?? String(_e)
  }))));
  function Ae(G) {
    _()(G.dimension, s()[G.dimension].filter((_e) => _e !== G.value));
  }
  let re = /* @__PURE__ */ Z(!1);
  const ke = /* @__PURE__ */ j(() => n(X) === "filters" ? n(re) : n(fe).length > 0), qe = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ j(() => Math.min(qe[n(X)] ?? 0, n(we))), be = /* @__PURE__ */ j(() => Math.max(0, Math.min((n(le)?.offsetLeft ?? 0) - 13, n(we) - n(Ze))));
  function Le(G, _e) {
    w(le, _e.currentTarget, !0), w(re, n(fe).length > 0), w(X, n(X) === G ? "" : G, !0);
  }
  function V() {
    w(X, ""), n(le)?.focus({ preventScroll: !0 });
  }
  function Ce(G) {
    G.key === "Escape" && n(X) && V();
  }
  function Xe(G) {
    n(X) && !G.target.closest(".popover, [aria-haspopup]") && w(X, "");
  }
  function nt(G) {
    n(X) && !G.target.closest(".popover, [aria-haspopup]") && w(X, "");
  }
  Tt(() => {
    f()?.day, w(X, "");
  }), Rn(() => {
    const G = new ResizeObserver(([_e]) => {
      const Me = Math.round(_e.borderBoxSize?.[0]?.blockSize ?? _e.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return G.observe(n(J)), () => {
      G.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var He = Cv();
  Ct("keydown", dn, Ce), Ct("pointerdown", dn, Xe), Ct("focusin", dn, nt);
  var Ne = et(He), Ue = h(Ne), tt = h(Ue);
  let me;
  var Oe = h(tt), Ye = h(Oe), Ge = h(Ye), Ve = b(Ye, 2), We = h(Ve), at = b(Ve, 2);
  {
    var mt = (G) => {
      var _e = pv(), Me = b(et(_e), 2), Te = h(Me), je = b(Me, 2), Fe = h(je);
      B(
        (rt) => {
          N(Te, rt), N(Fe, n(te) === 1 ? "stack" : "stacks");
        },
        [() => dt(n(te))]
      ), S(G, _e);
    };
    $(at, (G) => {
      n(te) && G(mt);
    });
  }
  an(tt, (G) => on?.(G));
  var vt = b(Ue, 2), lt = h(vt);
  let wt;
  var St = h(lt);
  {
    var z = (G) => {
      var _e = gv(), Me = et(_e), Te = h(Me), je = b(Me, 2), Fe = h(je), rt = b(Fe, 2), Qe = h(rt), Je = b(rt, 2), Q = b(je, 2), Ke = h(Q);
      r(Ke, () => "stacks", () => !c().on);
      var ot = b(Ke, 2);
      Tl(ot, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var pt = b(ot, 2);
      bo(pt, {}), B(
        (Mt, zt, jt) => {
          de(Fe, "title", Mt), Fe.disabled = !f().previous, N(Qe, zt), de(Je, "title", jt), Je.disabled = !f().next;
        },
        [
          () => f().previous ? Ir(f().previous) : "No earlier photos",
          () => Ir(f().day),
          () => f().next ? Ir(f().next) : "No later photos"
        ]
      ), ee("click", Te, () => A()()), ee("click", Fe, () => E()(f().previous)), ee("click", Je, () => E()(f().next)), S(G, _e);
    }, H = (G) => {
      var _e = wv(), Me = et(_e), Te = h(Me);
      r(Te, () => "sort");
      var je = b(Te, 2);
      r(je, () => "filters", () => n(W) > 0);
      var Fe = b(je, 2);
      r(Fe, () => "stacks", () => !c().on);
      var rt = b(Fe, 2);
      let Qe;
      var Je = b(rt, 2);
      {
        var Q = (jt) => {
          var Wt = _v();
          let Gt;
          var qt = h(Wt);
          ht(qt, 17, () => n(fe), (ae) => ae.dimension + " " + ae.value, (ae, Pe) => {
            var De = mv(), ct = h(De), Nt = h(ct);
            B(() => {
              de(De, "title", `${n(Pe).title ?? ""}: ${n(Pe).label ?? ""}`), de(De, "aria-label", `Remove ${n(Pe).title ?? ""}: ${n(Pe).label ?? ""}`), N(Nt, n(Pe).label);
            }), ee("click", De, () => Ae(n(Pe))), S(ae, De);
          });
          var Lt = b(qt, 2);
          {
            var tn = (ae) => {
              var Pe = bv();
              ee("click", Pe, () => T()()), S(ae, Pe);
            };
            $(Lt, (ae) => {
              n(fe).length > 1 && ae(tn);
            });
          }
          B(() => Gt = Be(Wt, 1, "chips svelte-zne36e", null, Gt, { waiting: !n(ke) })), S(jt, Wt);
        };
        $(Je, (jt) => {
          (n(fe).length || n(ke)) && jt(Q);
        });
      }
      var Ke = b(Me, 2), ot = h(Ke);
      Tl(ot, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var pt = b(ot, 2);
      bo(pt, {});
      var Mt = b(pt, 2);
      let zt;
      B(() => {
        Qe = Be(rt, 1, "menu svelte-zne36e", null, Qe, { on: g() }), de(rt, "aria-checked", g()), zt = Be(Mt, 1, "menu round svelte-zne36e", null, zt, { open: n(X) === "more" }), de(Mt, "aria-expanded", n(X) === "more");
      }), ee("click", rt, () => L()(!g())), ee("click", Mt, (jt) => Le("more", jt)), S(G, _e);
    };
    $(St, (G) => {
      f() ? G(z) : G(H, -1);
    });
  }
  an(lt, (G) => on?.(G));
  var pe = b(lt, 2);
  {
    var Re = (G) => {
      rs(G, {
        label: "Sort",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ze);
        },
        children: (_e, Me) => {
          var Te = Sv(), je = et(Te);
          ht(je, 23, () => n(ie), (Qe) => Qe.value, (Qe, Je, Q) => {
            var Ke = yv();
            let ot;
            var pt = h(Ke), Mt = h(pt);
            B(() => {
              ot = Be(Ke, 1, "item svelte-zne36e", null, ot, {
                pair: n(Q) > 0 && n(Q) % 2 === 0,
                on: n(Je).value === o()
              }), de(Ke, "aria-checked", n(Je).value === o()), de(Ke, "data-current", n(Je).value === o()), N(Mt, n(Je).label);
            }), ee("click", Ke, () => {
              p()(n(Je).value), V();
            }), S(Qe, Ke);
          });
          var Fe = b(je, 2);
          {
            var rt = (Qe) => {
              var Je = kv(), Q = b(h(Je), 2);
              ht(Q, 21, () => Hi, (Ke) => Ke.value, (Ke, ot) => {
                var pt = xv();
                let Mt;
                var zt = h(pt);
                B(() => {
                  Mt = Be(pt, 1, "segment", null, Mt, { on: n(ot).value === l() }), de(pt, "aria-checked", n(ot).value === l()), N(zt, n(ot).label);
                }), ee("click", pt, () => x()(n(ot).value)), S(Ke, pt);
              }), S(Qe, Je);
            };
            $(Fe, (Qe) => {
              l() !== null && Qe(rt);
            });
          }
          S(_e, Te);
        },
        $$slots: { default: !0 }
      });
    }, ze = (G) => {
      rs(G, {
        label: "Filters",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ze);
        },
        children: (_e, Me) => {
          Nh(_e, {
            get dimensions() {
              return n(ve);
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
    }, Y = (G) => {
      rs(G, {
        label: "Stacks",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ze);
        },
        children: (_e, Me) => {
          {
            let Te = /* @__PURE__ */ j(() => a()?.stacking), je = /* @__PURE__ */ j(() => !v() && i() !== null && i() === u());
            Gh(_e, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Te);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(je);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, se = (G) => {
      rs(G, {
        label: "More",
        get left() {
          return n(be);
        },
        get width() {
          return n(Ze);
        },
        children: (_e, Me) => {
          var Te = Ev(), je = h(Te), Fe = b(je, 2);
          ee("click", je, () => location.assign("/add")), ee("click", Fe, () => q()()), S(_e, Te);
        },
        $$slots: { default: !0 }
      });
    };
    $(pe, (G) => {
      n(X) === "sort" ? G(Re) : n(X) === "filters" ? G(ze, 1) : n(X) === "stacks" ? G(Y, 2) : n(X) === "more" && G(se, 3);
    });
  }
  An(Ne, (G) => w(J, G), () => n(J));
  var he = b(Ne, 2);
  {
    var Ie = (G) => {
      var _e = Pv(), Me = h(_e);
      {
        var Te = (Fe) => {
          var rt = Av(), Qe = et(rt), Je = h(Qe), Q = h(Je), Ke = b(Je, 2), ot = h(Ke), pt = b(Ke, 2);
          {
            var Mt = (qt) => {
              var Lt = Mv(), tn = b(et(Lt), 2), ae = h(tn), Pe = b(tn, 2), De = h(Pe);
              B(
                (ct) => {
                  N(ae, ct), N(De, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(m().stacks)]
              ), S(qt, Lt);
            };
            $(pt, (qt) => {
              m().stacks && qt(Mt);
            });
          }
          var zt = b(Qe, 2);
          {
            var jt = (qt) => {
              var Lt = Tv();
              B(() => Lt.disabled = F()), ee("click", Lt, () => D()()), S(qt, Lt);
            };
            $(zt, (qt) => {
              D() && qt(jt);
            });
          }
          var Wt = b(zt, 2), Gt = b(Wt, 2);
          B(
            (qt) => {
              N(Q, qt), N(ot, m().photos === 1 ? "photo" : "photos");
            },
            [() => dt(m().photos)]
          ), ee("click", Wt, () => K()()), ee("click", Gt, () => O()()), S(Fe, rt);
        }, je = (Fe) => {
          var rt = Rv(), Qe = b(et(rt), 2);
          ee("click", Qe, () => L()(!1)), S(Fe, rt);
        };
        $(Me, (Fe) => {
          m().photos ? Fe(Te) : Fe(je, -1);
        });
      }
      an(_e, (Fe) => on?.(Fe)), Br(1, _e, () => bs, () => ({ duration: 180 })), Br(2, _e, () => bs, () => ({ duration: 120 })), S(G, _e);
    };
    $(he, (G) => {
      g() && !f() && G(Ie);
    });
  }
  B(
    (G) => {
      me = Be(tt, 1, "glass lifts tally svelte-zne36e", null, me, { paired: c().on, loading: v() }), de(tt, "aria-busy", v()), N(Ge, G), N(We, n(ge) === 1 ? "photo" : "photos"), wt = Be(lt, 1, "glass lifts bar svelte-zne36e", null, wt, { chipped: n(ke) });
    },
    [() => n(ge) === null ? "…" : dt(n(ge))]
  ), qr(vt, "clientWidth", (G) => w(we, G)), S(e, He), kt();
}
Rt(["click"]);
const Ov = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Al = "That photo is no longer in the library.", Rl = "The file for that photo is not where it should be.", zv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Al,
  "/api/reveal 404": Al,
  "/api/reveal 403": Rl,
  "/api/reveal 409": Rl
};
function Nv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Ov.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: zv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Iv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function jv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Iv } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Fv(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, m = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, k = (m - p) * f, R = (_ - x) * g, T = t.width / r.width, E = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + R * R)) : o,
    easing: l,
    css: (A, L) => {
      var K = L * k, O = L * R, D = A + L * T, F = A + L * E;
      return `transform: ${i} translate(${K}px, ${O}px) scale(${D}, ${F});`;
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
function Dv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Bv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function qv(e) {
  return { action: "remove", photos: [e.s] };
}
function Hv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Yv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Kv = 25;
function Pl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = oa(o) * r;
    s + Bt + l > t && (a.push([]), s = -Bt), a.at(-1).push(l), s += Bt + l;
  }
  return a;
}
function Cl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(oa)));
  const o = (d) => {
    const v = Pl(e, t, d).length;
    return v * d + Bt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Kv && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Pl(e, t, a), c = (d) => d.reduce((v, f) => v + f, 0) + Bt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Bt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = i;
    return d.map((g) => {
      const m = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Bt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Bt, m;
    });
  });
}
function Ll(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Uv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Ks = (e) => {
  var t = Wv();
  S(e, t);
};
var Wv = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Gv = /* @__PURE__ */ C('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Xv = /* @__PURE__ */ C('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Vv = /* @__PURE__ */ C('<div class="picture svelte-5g1i2z"><!></div>'), Zv = /* @__PURE__ */ C('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Jv = /* @__PURE__ */ C('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Qv = /* @__PURE__ */ C('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), $v = /* @__PURE__ */ C("<div><!> <!></div>"), ep = /* @__PURE__ */ C('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), tp = /* @__PURE__ */ C('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), np = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), rp = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), ap = /* @__PURE__ */ C('<button class="reset svelte-5g1i2z" type="button"> </button>'), sp = /* @__PURE__ */ C('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function op(e, t) {
  xt(t, !0);
  const r = (ae, Pe = Dt) => {
    var De = Gv(), ct = et(De), Nt = b(ct, 2);
    let cn;
    B(
      (_t) => {
        de(ct, "src", `/t/${Pe().s ?? ""}.webp`), de(Nt, "src", `/d/${Pe().s ?? ""}.webp`), de(Nt, "decoding", n(te) >= 0 ? "sync" : "async"), cn = Be(Nt, 1, "svelte-5g1i2z", null, cn, _t);
      },
      [() => ({ loaded: n(X).has(Pe().id) })]
    ), Ct("load", Nt, () => w(X, new Set(n(X)).add(Pe().id), !0)), S(ae, De);
  };
  let a = ue(t, "frames", 19, () => []), s = ue(t, "cover", 3, null), o = ue(t, "origin", 3, null), l = ue(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = ue(t, "caption", 3, async () => null), i = ue(t, "onsameday", 3, null), u = ue(t, "name", 3, null), d = ue(t, "onfix", 3, () => {
  }), v = ue(t, "fixing", 3, !1), f = ue(t, "still", 3, !1), g = ue(t, "back", 3, !1), m = ue(t, "forward", 3, !1), _ = ue(t, "onstep", 3, () => {
  }), p = ue(t, "onreveal", 3, () => {
  }), x = ue(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ Z(Et(document.documentElement.clientWidth)), R = /* @__PURE__ */ Z(Et(document.documentElement.clientHeight));
  const T = 84, E = 44, A = /* @__PURE__ */ j(() => n(k) < 640), L = /* @__PURE__ */ j(() => n(A) ? 64 : 28), K = /* @__PURE__ */ j(() => n(A) ? 12 : 72), O = /* @__PURE__ */ j(() => a().length > 1), D = /* @__PURE__ */ j(() => n(O) ? `${a().length} photos in this stack` : "One photo"), F = /* @__PURE__ */ j(() => a().findIndex((ae) => ae.id === s()));
  let q = /* @__PURE__ */ Z(null), X = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set()));
  const J = /* @__PURE__ */ j(() => Math.max(0, n(k) - n(K) * 2)), we = /* @__PURE__ */ j(() => Math.max(0, n(R) - n(L) - T)), le = /* @__PURE__ */ j(() => Cl(a(), n(J), n(we)));
  let ge = /* @__PURE__ */ Z(null);
  const te = /* @__PURE__ */ j(() => Uv(a(), n(ge))), Ee = /* @__PURE__ */ j(() => n(le).map((ae, Pe) => Pe === n(te) ? Cl([a()[Pe]], n(J), n(we))[0] : ae)), ve = /* @__PURE__ */ j(() => n(te) >= 0 ? `${n(te) + 1} of ${a().length}` : `${a().length} photos`), ie = /* @__PURE__ */ j(() => a()[n(te) >= 0 ? n(te) : Math.max(0, n(F))]);
  function Se(ae, Pe, De) {
    const ct = ae.id === s() || De === n(te) ? o() : l().get(ae.id);
    return ct ? Ll(
      {
        x: ct.left - n(K),
        y: ct.top - n(fe) - n(L),
        w: ct.width,
        h: ct.height
      },
      Pe
    ) : null;
  }
  let W = window.scrollY, fe = /* @__PURE__ */ Z(0);
  Tt(() => {
    o(), W = window.scrollY;
  });
  let Ae = /* @__PURE__ */ Z(null);
  const re = /* @__PURE__ */ j(() => n(ie)?.id);
  Tt(() => {
    const ae = n(re);
    let Pe = !0;
    const De = setTimeout(
      async () => {
        const ct = await c()(ae);
        Pe && w(Ae, ct, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(De);
    };
  });
  const ke = 220, qe = 110, Ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let be = /* @__PURE__ */ Z(null), Le = null, V = 0;
  const Ce = (ae) => n(q)?.querySelectorAll(".frame")[ae];
  function Xe() {
    Le?.cancel(), Le = null, w(be, null);
  }
  async function nt(ae, Pe) {
    const De = n(q).querySelector(".frames").getBoundingClientRect(), ct = Ce(ae).getBoundingClientRect();
    if (Xe(), w(ge, Pe, !0), Ze() || (w(be, a()[ae].id, !0), await Dr(), !n(
      q
      // closed meanwhile
    ))) return;
    const Nt = {
      x: ct.left - De.left,
      y: ct.top - De.top,
      w: ct.width,
      h: ct.height
    }, cn = Ce(ae)?.animate({ transform: [Ll(Nt, n(Ee)[ae]) ?? "none", "none"] }, {
      duration: ke,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!cn) return Xe();
    Le = cn, cn.onfinish = () => Le === cn && Xe();
  }
  let He = !1;
  function Ne(ae, Pe) {
    n(We) || (He = Pe, nt(ae, { id: a()[ae].id, at: ae }), n(q).focus({ preventScroll: !0 }));
  }
  async function Ue() {
    const ae = n(te);
    await nt(ae, null), He && n(q) && Ce(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function tt(ae) {
    const Pe = n(te) + ae;
    Pe < 0 || Pe >= a().length || (Xe(), w(ge, { id: a()[Pe].id, at: Pe }, !0));
  }
  Tt(() => {
    n(te), a().length < 2 && w(ge, null), Dr().then(() => {
      document.activeElement === document.body && n(q)?.focus({ preventScroll: !0 });
    });
  });
  const me = 1600;
  let Oe = /* @__PURE__ */ Z(!1), Ye = 0;
  function Ge() {
    w(Oe, !1), clearTimeout(Ye), Ye = setTimeout(() => w(Oe, !0), me);
  }
  const Ve = 220;
  let We = /* @__PURE__ */ Z(!1), at = 0;
  function mt() {
    n(We) || (Xe(), w(fe, window.scrollY - W), w(We, !0), at = setTimeout(x(), Ve));
  }
  function vt(ae, Pe = !1) {
    if (n(We)) return;
    if (n(te) < 0) {
      _()(ae, Pe);
      return;
    }
    const De = performance.now();
    Pe && De - V < qe || (V = De, tt(ae));
  }
  function lt(ae) {
    const Pe = [...n(q).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), De = Pe.indexOf(document.activeElement), ct = De >= 0 || document.activeElement === n(q);
    (ae.shiftKey ? De > 0 : ct && De < Pe.length - 1) || (ae.preventDefault(), Pe.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function wt(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        lt(ae);
        return;
      }
      if (ae.key === "Escape") {
        n(te) >= 0 && !n(We) ? Ue() : mt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === n(q)) {
        if (ae.preventDefault(), ae.repeat || !n(O)) return;
        n(te) >= 0 ? Ue() : Ne(Math.max(0, n(F)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), vt(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function St(ae) {
    ae.button !== 0 || !n(q).contains(ae.target) || ae.target.closest(".frame, .lane, .actions") || mt();
  }
  Rn(() => (n(q)?.focus(), Ge(), () => {
    Le?.cancel(), clearTimeout(Ye), clearTimeout(at);
  }));
  var z = sp();
  Ct("keydown", dn, wt), Ct("pointerdown", dn, St), Ct("pointermove", dn, Ge);
  let H;
  At(z, "", {}, { "--leave": "220ms" });
  var pe = h(z);
  let Re, ze;
  ht(pe, 31, a, (ae) => ae.id, (ae, Pe, De) => {
    var ct = $v();
    let Nt, cn;
    var _t = h(ct);
    {
      var Pn = (fn) => {
        var Vt = Xv(), In = h(Vt);
        r(In, () => n(Pe)), B(() => de(Vt, "aria-label", n(De) === n(te) ? "Back to the whole stack" : `Enlarge photo ${n(De) + 1} of ${a().length}${n(De) === n(F) ? ", the cover" : ""}`)), ee("click", Vt, (ar) => n(De) === n(te) ? Ue() : Ne(n(De), ar.detail === 0)), S(fn, Vt);
      }, Xt = (fn) => {
        var Vt = Vv(), In = h(Vt);
        r(In, () => n(Pe)), S(fn, Vt);
      };
      $(_t, (fn) => {
        n(O) ? fn(Pn) : fn(Xt, -1);
      });
    }
    var br = b(_t, 2);
    {
      var Hr = (fn) => {
        var Vt = Qv();
        let In;
        var ar = h(Vt);
        {
          var sr = (Cn) => {
            var wn = Zv(), jn = h(wn);
            Ks(jn), S(Cn, wn);
          }, ia = (Cn) => {
            var wn = Jv(), jn = h(wn);
            Ks(jn), ee("click", wn, () => d()("cover", n(Pe))), S(Cn, wn);
          };
          $(ar, (Cn) => {
            n(De) === n(F) ? Cn(sr) : Cn(ia, -1);
          });
        }
        var Pr = b(ar, 2);
        B(() => In = Be(Vt, 1, "tools svelte-5g1i2z", null, In, {
          small: n(Ee)[n(De)].w < 264,
          tiny: n(Ee)[n(De)].w < 130
        })), ee("click", Pr, () => d()("remove", n(Pe))), S(fn, Vt);
      };
      $(br, (fn) => {
        n(O) && u() && fn(Hr);
      });
    }
    B(
      (fn, Vt) => {
        Nt = Be(ct, 1, "frame svelte-5g1i2z", null, Nt, fn), cn = At(ct, "", cn, Vt);
      },
      [
        () => ({
          cover: n(De) === n(F),
          large: n(De) === n(te),
          top: n(Pe).id === n(be),
          flies: n(De) === n(F) || l().has(n(Pe).id) || n(We) && n(De) === n(te)
        }),
        () => ({
          left: `${n(Ee)[n(De)].x ?? ""}px`,
          top: `${n(Ee)[n(De)].y ?? ""}px`,
          width: `${n(Ee)[n(De)].w ?? ""}px`,
          height: `${n(Ee)[n(De)].h ?? ""}px`,
          "--flight": Se(n(Pe), n(Ee)[n(De)], n(De))
        })
      ]
    ), sd(ct, () => jv, () => ({ duration: n(te) >= 0 || Ze() ? 0 : 220 })), S(ae, ct);
  });
  var Y = b(pe, 2);
  let se;
  var he = h(Y);
  {
    var Ie = (ae) => {
      var Pe = ep(), De = h(Pe);
      B(() => N(De, n(ve))), S(ae, Pe);
    };
    $(he, (ae) => {
      n(O) && ae(Ie);
    });
  }
  var G = b(he, 2), _e = h(G), Me = b(G, 2);
  {
    var Te = (ae) => {
      var Pe = tp(), De = et(Pe);
      let ct;
      var Nt = h(De);
      Ks(Nt);
      var cn = b(Nt, 1, !0), _t = b(De, 2), Pn = h(_t);
      B(() => {
        ct = Be(De, 1, "crown svelte-5g1i2z", null, ct, { on: n(te) === n(F) }), de(De, "aria-disabled", n(te) === n(F)), N(cn, n(te) === n(F) ? "Cover" : "Make cover"), N(Pn, n(A) ? "Take out" : "Take out of stack");
      }), ee("click", De, () => n(te) !== n(F) && d()("cover", n(ie))), ee("click", _t, () => d()("remove", n(ie))), S(ae, Pe);
    }, je = (ae) => {
      var Pe = np(), De = b(h(Pe)), ct = h(De);
      B(
        (Nt) => {
          Pe.disabled = !n(Ae)?.day, N(ct, Nt);
        },
        [() => n(Ae)?.day ? dt(n(Ae).count) : ""]
      ), ee("click", Pe, () => i()(s())), S(ae, Pe);
    };
    $(Me, (ae) => {
      n(te) >= 0 && u() ? ae(Te) : i() && ae(je, 1);
    });
  }
  var Fe = b(Me, 2);
  {
    var rt = (ae) => {
      var Pe = rp();
      B(() => de(Pe, "title", n(O) && n(te) < 0 ? "Show the cover in its folder" : null)), ee("click", Pe, () => p()(n(ie))), S(ae, Pe);
    };
    $(Fe, (ae) => {
      n(A) && n(te) >= 0 || ae(rt);
    });
  }
  var Qe = b(Fe, 2);
  {
    var Je = (ae) => {
      var Pe = ap(), De = h(Pe);
      B(() => N(De, n(O) ? "Reset stack" : "Put back in stack")), ee("click", Pe, () => d()("reset")), S(ae, Pe);
    }, Q = /* @__PURE__ */ j(() => n(te) < 0 && u() && (n(O) || Yv(u())));
    $(Qe, (ae) => {
      n(Q) && ae(Je);
    });
  }
  an(Y, (ae) => on?.(ae));
  var Ke = b(Y, 2);
  let ot, pt;
  var Mt = h(Ke);
  an(Mt, (ae) => on?.(ae));
  var zt = b(Ke, 2);
  let jt, Wt;
  var Gt = h(zt);
  an(Gt, (ae) => on?.(ae));
  var qt = b(zt, 2);
  let Lt;
  var tn = h(qt);
  an(tn, (ae) => on?.(ae)), An(z, (ae) => w(q, ae), () => n(q)), B(
    (ae) => {
      H = Be(z, 1, "glass pane svelte-5g1i2z", null, H, {
        resting: n(Oe),
        leaving: n(We),
        still: f(),
        fixing: v()
      }), de(z, "aria-label", n(D)), Re = Be(pe, 1, "frames svelte-5g1i2z", null, Re, { one: n(te) >= 0, moving: n(be) !== null }), ze = At(pe, "", ze, { inset: `${n(L) ?? ""}px ${n(K) ?? ""}px 84px` }), se = Be(Y, 1, "glass actions svelte-5g1i2z", null, se, { narrow: n(A) }), N(_e, ae), ot = Be(Ke, 1, "lane svelte-5g1i2z", null, ot, { narrow: n(A) }), pt = At(Ke, "", pt, {
        width: "44px",
        left: `${(n(A) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), de(Mt, "title", `${n(te) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(Mt, "aria-label", n(te) >= 0 ? "Previous in this stack" : "Previous"), Mt.disabled = n(te) >= 0 ? n(te) === 0 : !g(), jt = Be(zt, 1, "lane svelte-5g1i2z", null, jt, { narrow: n(A) }), Wt = At(zt, "", Wt, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), de(Gt, "title", `${n(te) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(Gt, "aria-label", n(te) >= 0 ? "Next in this stack" : "Next"), Gt.disabled = n(te) >= 0 ? n(te) === a().length - 1 : !m(), Lt = At(qt, "", Lt, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), de(tn, "title", n(te) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ae)?.day ? Ir(n(Ae).day, n(A) ? "short" : "long") : ""
    ]
  ), ee("click", Mt, () => vt(-1)), ee("click", Gt, () => vt(1)), ee("click", tn, mt), qr(z, "clientWidth", (ae) => w(k, ae)), qr(z, "clientHeight", (ae) => w(R, ae)), S(e, z), kt();
}
Rt(["click"]);
var lp = /* @__PURE__ */ C('<span class="err svelte-uzy12d"> </span>'), ip = /* @__PURE__ */ C('<span class="muted svelte-uzy12d"> </span>'), cp = /* @__PURE__ */ C(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), up = /* @__PURE__ */ C('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function dp(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ Z(null), a = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await Ft.probe(), !0);
    } catch (f) {
      w(s, String(f), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = up(), c = h(l), i = h(c), u = b(c, 2);
  {
    var d = (f) => {
      var g = lp(), m = h(g);
      B(() => N(m, n(s))), S(f, g);
    }, v = (f) => {
      var g = er(), m = et(g);
      {
        var _ = (x) => {
          var k = ip(), R = h(k);
          B(
            (T) => N(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), S(x, k);
        }, p = (x) => {
          var k = cp(), R = h(k), T = h(R), E = b(R, 2), A = h(E);
          B(
            (L) => {
              N(T, L), N(A, n(r).command);
            },
            [() => dt(n(r).worklist)]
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
  B(() => {
    c.disabled = n(a), N(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), ee("click", c, o), S(e, l), kt();
}
Rt(["click"]);
var fp = /* @__PURE__ */ C("<button> </button>"), hp = /* @__PURE__ */ C('<p class="bad svelte-1xjbga"> </p>'), vp = /* @__PURE__ */ C('<p class="muted svelte-1xjbga"> </p>'), pp = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), gp = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), mp = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), bp = /* @__PURE__ */ C('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), _p = /* @__PURE__ */ C('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), wp = /* @__PURE__ */ C(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), yp = /* @__PURE__ */ C('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function xp(e, t) {
  xt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(null);
  const i = /* @__PURE__ */ j(() => n(a)?.state === "running"), u = /* @__PURE__ */ j(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ j(() => n(a)?.steps.find((W) => W.state === "failed"));
  Tt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const W = await Ft.rebuildStatus();
      w(a, W, !0), w(o, null), W.state === "done" && W.started_at !== n(c) && (w(c, W.started_at, !0), t.oncomplete?.());
    } catch (W) {
      w(o, String(W), !0);
    }
  }
  Rn(() => {
    v();
  }), Tt(() => {
    if (!n(i)) return;
    const W = setInterval(v, 700);
    return () => clearInterval(W);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await Ft.rebuild(), !0);
    } catch (W) {
      w(o, String(W), !0);
    }
  }
  var g = yp(), m = et(g), _ = h(m), p = h(_), x = b(_, 2);
  {
    var k = (W) => {
      var fe = fp();
      let Ae;
      var re = h(fe);
      B(() => {
        Ae = Be(fe, 1, "link svelte-1xjbga", null, Ae, { bad: n(a).state === "failed" }), N(re, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), ee("click", fe, () => w(s, !0)), S(W, fe);
    };
    $(x, (W) => {
      n(a) && n(a).state !== "idle" && W(k);
    });
  }
  var R = b(m, 2), T = h(R), E = h(T), A = h(E), L = b(E, 2);
  {
    var K = (W) => {
      var fe = hp(), Ae = h(fe);
      B(() => N(Ae, n(o))), S(W, fe);
    };
    $(L, (W) => {
      n(o) && W(K);
    });
  }
  var O = b(L, 2), D = h(O);
  {
    var F = (W) => {
      var fe = rn();
      B(() => N(fe, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), S(W, fe);
    }, q = (W) => {
      var fe = rn("The grid now matches your rules.");
      S(W, fe);
    }, X = (W) => {
      var fe = rn("This can take a few minutes. You can close this and it carries on.");
      S(W, fe);
    };
    $(D, (W) => {
      n(a)?.state === "failed" ? W(F) : n(a)?.state === "done" ? W(q, 1) : n(i) && W(X, 2);
    });
  }
  var J = b(O, 2);
  {
    var we = (W) => {
      var fe = vp(), Ae = h(fe);
      B(() => N(Ae, n(a).error)), S(W, fe);
    };
    $(J, (W) => {
      n(a)?.state === "failed" && W(we);
    });
  }
  var le = b(J, 2);
  ht(le, 21, () => n(a)?.steps ?? [], Zn, (W, fe) => {
    var Ae = _p(), re = h(Ae), ke = h(re), qe = h(ke);
    {
      var Ze = (me) => {
        var Oe = pp();
        S(me, Oe);
      }, be = (me) => {
        var Oe = gp();
        S(me, Oe);
      }, Le = (me) => {
        var Oe = mp();
        B(() => de(Oe, "r", n(fe).state === "running" ? 4 : 2)), S(me, Oe);
      };
      $(qe, (me) => {
        n(fe).state === "done" ? me(Ze) : n(fe).state === "failed" ? me(be, 1) : me(Le, -1);
      });
    }
    var V = b(re, 2), Ce = h(V), Xe = b(Ce), nt = h(Xe), He = b(V, 2), Ne = h(He), Ue = b(He, 2);
    {
      var tt = (me) => {
        var Oe = bp(), Ye = b(h(Oe), 2), Ge = h(Ye);
        B(
          (Ve) => {
            Oe.open = n(fe).state === "failed", N(Ge, Ve);
          },
          [() => n(fe).log.join(`
`)]
        ), S(me, Oe);
      };
      $(Ue, (me) => {
        n(fe).log.length && me(tt);
      });
    }
    B(() => {
      Be(Ae, 1, zo(n(fe).state), "svelte-1xjbga"), N(Ce, r[n(fe).name] ?? n(fe).name), N(nt, `, ${n(fe).state ?? ""}`), N(Ne, n(fe).seconds === null ? "" : n(fe).seconds + " s");
    }), S(W, Ae);
  });
  var ge = b(le, 2);
  {
    var te = (W) => {
      var fe = wp(), Ae = b(h(fe), 6), re = h(Ae);
      B(() => N(re, `python -m photolib.restore_state ${n(u) ?? ""}`)), S(W, fe);
    };
    $(ge, (W) => {
      n(u) && W(te);
    });
  }
  var Ee = b(ge, 2), ve = h(Ee), ie = h(ve), Se = b(ve, 2);
  ui(Se), An(R, (W) => w(l, W), () => n(l)), B(() => {
    _.disabled = n(i), N(p, n(i) ? "Applying…" : "Apply to grid"), N(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(ie, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), ee("click", _, f), Ct("close", R, () => w(s, !1)), ee("click", R, (W) => W.target === n(l) && w(s, !1)), ee("click", Se, () => w(s, !1)), S(e, g), kt();
}
Rt(["click"]);
var kp = /* @__PURE__ */ C('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ol = /* @__PURE__ */ C("<option> </option>"), Sp = /* @__PURE__ */ C('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Ep = /* @__PURE__ */ C('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Mp(e, t) {
  xt(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ j(() => r() ? c[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ j(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ j(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, E = zn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const A = `${dt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${E})`;
    return T > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function _(T, E) {
    const A = { ...r(), [T]: E };
    if (T === "column") {
      const L = c[E] ?? ["="];
      L.includes(A.op) || (A.op = L[0]), A.value = d.has(E) ? 0 : "";
    }
    T === "op" && E === "is null" && (A.value = null), T === "value" && d.has(A.column) && (A.value = Number(E) || 0), t.onedit(A);
  }
  var p = er(), x = et(p);
  {
    var k = (T) => {
      var E = kp(), A = h(E), L = h(A), K = b(A, 2);
      B((O) => N(L, `Showing ${O ?? ""}.`), [() => _s(r()).toLowerCase()]), ee("click", K, function(...O) {
        t.onclear?.apply(this, O);
      }), S(T, E);
    }, R = (T) => {
      var E = Ep(), A = h(E), L = h(A), K = h(L);
      K.value = K.__value = "exclude";
      var O = b(K);
      O.value = O.__value = "include";
      var D;
      ts(L);
      var F = b(L, 2);
      ht(F, 21, () => l, Zn, (be, Le) => {
        var V = Ol(), Ce = h(V), Xe = {};
        B(() => {
          N(Ce, i[n(Le)]), Xe !== (Xe = n(Le)) && (V.value = (V.__value = n(Le)) ?? "");
        }), S(be, V);
      });
      var q;
      ts(F);
      var X = b(F, 2);
      ht(X, 21, () => n(v), Zn, (be, Le) => {
        var V = Ol(), Ce = h(V), Xe = {};
        B(() => {
          N(Ce, u[n(Le)]), Xe !== (Xe = n(Le)) && (V.value = (V.__value = n(Le)) ?? "");
        }), S(be, V);
      });
      var J;
      ts(X);
      var we = b(X, 2);
      {
        var le = (be) => {
          var Le = Sp();
          B(() => Xr(Le, r().value ?? "")), ee("input", Le, (V) => _("value", V.currentTarget.value)), S(be, Le);
        };
        $(we, (be) => {
          n(f) && be(le);
        });
      }
      var ge = b(we, 2), te = h(ge);
      te.value = te.__value = "end";
      var Ee = b(te);
      Ee.value = Ee.__value = "0";
      var ve;
      ts(ge);
      var ie = b(A, 2), Se = h(ie), W = h(Se), fe = h(W), Ae = b(W, 2), re = h(Ae), ke = b(Se, 2), qe = h(ke), Ze = b(ke, 2);
      B(
        (be, Le, V) => {
          D !== (D = r().decision ?? "exclude") && (L.value = (L.__value = r().decision ?? "exclude") ?? "", ja(L, r().decision ?? "exclude")), q !== (q = r().column) && (F.value = (F.__value = r().column) ?? "", ja(F, r().column)), J !== (J = r().op) && (X.value = (X.__value = r().op) ?? "", ja(X, r().op)), ve !== (ve = be) && (ge.value = (ge.__value = be) ?? "", ja(ge, be)), N(fe, n(m)), de(Ae, "title", Le), N(re, V), ke.disabled = a(), N(qe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => yh(r()),
          () => _s(r())
        ]
      ), ee("change", L, (be) => _("decision", be.currentTarget.value)), ee("change", F, (be) => _("column", be.currentTarget.value)), ee("change", X, (be) => _("op", be.currentTarget.value)), ee("change", ge, (be) => _("at", be.currentTarget.value)), ee("click", ke, function(...be) {
        t.onconfirm?.apply(this, be);
      }), ee("click", Ze, function(...be) {
        t.onclear?.apply(this, be);
      }), S(T, E);
    };
    $(x, (T) => {
      r() && t.screen.rule === !1 ? T(k) : r() && T(R, 1);
    });
  }
  S(e, p), kt();
}
Rt(["click", "change", "input"]);
var Tp = /* @__PURE__ */ C('<span class="svelte-aof9c2"> </span>'), Ap = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Rp = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Pp = /* @__PURE__ */ C('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Cp(e, t) {
  xt(t, !0);
  let r = ue(t, "rules", 19, () => []), a = ue(t, "unmatched", 3, null), s = ue(t, "busy", 3, !1);
  var o = Pp(), l = h(o), c = b(h(l));
  {
    var i = (_) => {
      var p = Tp(), x = h(p);
      B(() => N(x, r().length)), S(_, p);
    };
    $(c, (_) => {
      r().length && _(i);
    });
  }
  var u = b(l, 2), d = h(u), v = b(u, 2), f = h(v);
  ht(f, 19, r, (_) => _.id, (_, p, x) => {
    var k = Ap(), R = h(k), T = h(R), E = b(R, 2), A = h(E), L = b(E, 2);
    let K;
    var O = h(L), D = b(L, 2), F = h(D), q = b(D, 2), X = h(q), J = b(X, 2), we = b(J, 2);
    B(
      (le, ge, te) => {
        N(T, n(x) + 1), de(E, "title", n(p).predicate), N(A, le), K = Be(L, 1, "dec svelte-aof9c2", null, K, { exclude: n(p).decision === "exclude" }), N(O, n(p).decision === "exclude" ? "Exclude" : "Keep"), N(F, `${ge ?? ""} files · ${te ?? ""}`), X.disabled = s() || n(x) === 0, de(X, "aria-label", `Move rule ${n(x) + 1} up`), J.disabled = s() || n(x) === r().length - 1, de(J, "aria-label", `Move rule ${n(x) + 1} down`), we.disabled = s(), de(we, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => _s(n(p).term),
        () => dt(n(p).paths),
        () => zn(n(p).bytes)
      ]
    ), ee("click", X, () => t.onmove(n(p), n(x) - 1)), ee("click", J, () => t.onmove(n(p), n(x) + 1)), ee("click", we, () => t.ondelete(n(p))), S(_, k);
  });
  var g = b(f, 2);
  {
    var m = (_) => {
      var p = Rp(), x = b(h(p), 6), k = h(x);
      B((R, T) => N(k, `${R ?? ""} files · ${T ?? ""}`), [
        () => dt(a().paths),
        () => zn(a().bytes)
      ]), S(_, p);
    };
    $(g, (_) => {
      a() && _(m);
    });
  }
  B(() => N(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), S(e, o), kt();
}
Rt(["click"]);
function xs(e) {
  return e.k ?? e.s;
}
function ha(e) {
  const t = e.m ?? [e];
  return {
    key: xs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Lp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Op(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Op(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function zl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Us(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function zp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Np(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${dc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function dc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Ip(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Np(e) + `
` + r;
}
function jp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, f = null, g = !1, m = rr) {
      (!(u === a && d === s && f === o && g === l && m === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, c = m), e = i, !(a <= 0) && (r = wo(t, e, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = Mn(t, i, i);
      return u ? tr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[fc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = Mn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => Fp({ rows: t, items: e, width: a, look: s }, i, u, d, v)
  };
}
function fc(e, t) {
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
  const d = fc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Mr(e[d], t, r, a)[s - e[d].from], g = c ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const m = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Mr(e[v], t, r, a).reduce(
    (x, k) => m(k) < m(x) ? k : x
  ).index, goal: g };
  function p(x) {
    return Mn(e, x, x)[0];
  }
}
function Dp(e, t, r, a = null) {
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
      const R = Number(k.day.slice(5, 7)) - 1, T = l ? 11 - R : R;
      p.slots[T] = { ...k, y: g + i + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function Ws({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Bp = /* @__PURE__ */ C("<b> </b>"), qp = /* @__PURE__ */ C("<div><span> </span> <!></div>"), Hp = /* @__PURE__ */ C('<div role="presentation" aria-hidden="true"></div>');
function Yp(e, t) {
  xt(t, !0);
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
  const v = /* @__PURE__ */ j(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ j(() => Dp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ j(() => n(f).rungs), m = /* @__PURE__ */ j(() => n(c) === null || !n(g).length ? null : Ws(n(f), n(c))), _ = /* @__PURE__ */ j(() => {
    const F = Array.from({ length: 12 }, (q, X) => Sd(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? F.reverse() : F;
  });
  Tt(() => {
    const F = n(o)?.slice(0, 4);
    if (n(i) || !F) return;
    const q = setTimeout(() => w(d, F, !0), s);
    return () => clearTimeout(q);
  });
  let p = null;
  Tt(() => {
    a() || !r().length || (p = null, Qt(k));
  });
  function x({ day: F, top: q }) {
    window.scrollTo(0, q), p = { day: F, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const F = p ? p.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, F, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), Rn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const R = (F) => Math.max(0, Math.min(n(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function T(F) {
    F.button !== 0 || !n(g).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), w(i, !0), w(c, R(F), !0), x(Ws(n(f), n(c))));
  }
  function E(F) {
    const q = n(c);
    w(c, R(F), !0), n(i) && n(c) !== q && x(Ws(n(f), n(c)));
  }
  function A(F) {
    w(i, !1), w(c, null), F.pointerType !== "mouse" && w(u, !1);
  }
  function L() {
    n(i) || (w(u, !1), w(c, null));
  }
  var K = Hp();
  let O, D;
  ht(K, 21, () => r().length > 1 ? n(g) : [], (F) => F.year, (F, q) => {
    const X = /* @__PURE__ */ j(() => n(o)?.startsWith(n(q).year));
    var J = qp();
    let we, le;
    var ge = h(J);
    let te;
    var Ee = h(ge), ve = b(ge, 2);
    ht(ve, 17, () => n(q).slots, Zn, (ie, Se, W) => {
      var fe = Bp();
      let Ae;
      At(fe, "", {}, { "--slot": W + 1 });
      var re = h(fe);
      B(
        (ke) => {
          Ae = Be(fe, 1, "svelte-13u5rpl", null, Ae, ke), N(re, n(Se) ? n(_)[W] : "");
        },
        [
          () => ({
            none: !n(Se),
            here: n(X) && n(Se)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Se) && n(Se).day === n(m)?.day
          })
        ]
      ), S(ie, fe);
    }), B(
      (ie, Se) => {
        we = Be(J, 1, "rung svelte-13u5rpl", null, we, { open: n(f).named && n(q).year === n(d) }), le = At(J, "", le, { "--y": `${n(q).y ?? ""}px` }), te = Be(ge, 1, "svelte-13u5rpl", null, te, ie), N(Ee, Se);
      },
      [
        () => ({
          here: n(X),
          aim: n(m)?.day.startsWith(n(q).year)
        }),
        () => n(q).year.slice(2)
      ]
    ), S(F, J);
  }), B(() => {
    O = Be(K, 1, "edge svelte-13u5rpl", null, O, { using: n(u) }), de(K, "hidden", a()), D = At(K, "", D, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Ct("pointerenter", K, () => w(u, !0)), ee("pointerdown", K, T), ee("pointermove", K, E), ee("pointerup", K, A), Ct("pointercancel", K, A), Ct("pointerleave", K, L), qr(K, "clientHeight", (F) => w(l, F)), S(e, K), kt();
}
Rt(["pointerdown", "pointermove", "pointerup"]);
const Kp = 1.25, Up = 0.985, Wp = 1.18, Gp = 1.12, xo = 260, Gs = 26;
function Xp({ size: e, speed: t }, r, a) {
  const s = a / 1e3, o = Math.log(e / r), l = (t + Gs * o) * s, c = Math.exp(-Gs * s), i = (o + l) * c, u = (t - Gs * l) * c;
  return Math.abs(i) < 4e-4 && Math.abs(u) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(i), speed: u };
}
function Vp({ size: e, speed: t, target: r, drawn: a, still: s, jumped: o }) {
  if (a === r) return null;
  if (s || o) return r;
  const l = e * Math.exp(t * xo / 2e3), c = e * Math.exp(t * xo / 1e3);
  return e > a * Kp ? Math.max(e, Math.min(r, c)) : l < a * Up ? Math.min(e / Wp, c / 1.08) : null;
}
const Zp = (e, t) => Math.max(e / t, t / e) > Gp;
function Jp(e) {
  const t = Math.min(1, Math.max(0, e / xo));
  return t * t * (3 - 2 * t);
}
function Qp({ middle: e, y: t, scale: r, whole: a, head: s, foot: o, vh: l }) {
  return Math.min(s, Math.max(l - o - a * r, t - e * r));
}
function $p(e, t, r, a) {
  const s = (m, _) => {
    const p = m.rows[_];
    return Mr(p, m.items, m.width, m.look).map(({ index: x, x: k, w: R, dy: T }) => ({
      index: x,
      x: k,
      y: p.top + T,
      w: R,
      h: p.height - T,
      top: p.top
    }));
  }, o = Mn(e.rows, ...r), l = Mn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = eg(e.rows, t.rows, c, i), v = [], f = (m, [_, p]) => m.top + m.height >= _ && m.top <= p;
  for (const [m, _] of u) {
    if (!f(e.rows[m], r) && !f(t.rows[_], a)) continue;
    const p = s(e, m), x = s(t, _), k = Math.max(p[0].index, x[0].index), R = Math.min(p[p.length - 1].index, x[x.length - 1].index), T = (E, A) => E[A - E[0].index];
    for (const E of p) {
      const { index: A } = E, L = A >= k && A <= R, K = A < k ? k : R, O = L ? T(x, A) : Nl(E, T(p, K), T(x, K));
      v.push({ index: A, a: E, b: O, fade: L ? 0 : -1 });
    }
    for (const E of x) {
      const { index: A } = E;
      if (A >= k && A <= R) continue;
      const L = A < k ? k : R;
      v.push({ index: A, a: Nl(E, T(x, L), T(p, L)), b: E, fade: 1 });
    }
  }
  const g = (m, _, p, x, k) => {
    const [R, T] = ko(m.rows, c, i);
    for (let E = R; E <= T; E++) {
      if (x.has(E) || !f(m.rows[E], p)) continue;
      const A = tg(m, _, x, E);
      for (const L of s(m, E)) {
        const K = A(L);
        v.push({ index: L.index, a: k < 0 ? L : K, b: k < 0 ? K : L, fade: k });
      }
    }
  };
  return g(e, t, r, u, -1), g(t, e, a, d, 1), v;
}
function ko(e, t, r) {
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
function eg(e, t, r, a) {
  const [s, o] = ko(e, r, a), [l, c] = ko(t, r, a), i = [];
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
function Nl(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function tg(e, t, r, a) {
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
const Qr = 256, Il = Qr * Qr / 2, va = 256, ng = 128, rg = 64, jl = 2, ag = 2, sg = 5e3, og = 8, lg = 16, ig = 4, cg = 5, Fl = 1, Dl = [4, 4, 4, 4, 3, 2], Xs = 21, ug = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, dg = 3, fg = 12, hg = `#version 300 es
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
function Bl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function ql(e, t, { x: r, y: a, w: s, h: o }) {
  return cc(e, t, s, o).map(({ rest: l }) => {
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
  const o = s ? r - t * (1 + Fl) : t * Fl;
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
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, m = !1, _ = !1;
  a.useProgram(o);
  const p = (me) => a.getUniformLocation(o, me), x = p("size"), k = p("from"), R = p("to"), T = p("turn"), E = p("spread");
  a.uniform3f(k, 1, 0, 0);
  const A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const me of Dl.keys())
    a.enableVertexAttribArray(me), a.vertexAttribDivisor(me, 1);
  a.enable(a.BLEND);
  const L = [];
  let K = 0, O = !1, D = 0, F = 0;
  function q() {
    for (; !_ && !m && !O && K < jl && K + L.length < jl + ag; ) {
      const me = t.next(rg);
      if (!me.length) break;
      for (const Oe of me) d.add(Oe);
      J(me);
    }
    _ || K || L.length || (v.size && !m && !F && D < og && (F = setTimeout(X, sg * 2 ** Math.min(D++, 4))), t.idle());
  }
  function X() {
    clearTimeout(F), F = 0, O = !1;
    for (const me of v) d.delete(me);
    v.clear(), q();
  }
  async function J(me) {
    K++;
    try {
      const Oe = await fetch("/g?s=" + me.join("."));
      if (!Oe.ok) throw new Error(String(Oe.status));
      const Ye = new Uint8Array(await Oe.arrayBuffer()), Ge = me.filter((Ve, We) => Ye[We] === 1);
      Ge.length && (L.push({ hashes: Ge, data: Ye.subarray(me.length) }), D = 0), me.forEach((Ve, We) => Ye[We] === 1 || v.add(Ve));
    } catch {
      for (const Oe of me) v.add(Oe);
      O = !0;
    }
    K--, !_ && (L.length && ge(), q());
  }
  const we = [];
  let le = 0;
  function ge() {
    !le && !_ && (le = requestAnimationFrame(te));
  }
  function te() {
    if (le = 0, _) return;
    for (; we.length && a.getSyncParameter(we[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(we.shift());
    const me = performance.now() + 2;
    let Oe = !1;
    for (; L.length && !m && we.length < ig && performance.now() < me; ) {
      const Ye = L[0], Ge = g % va;
      if (Ge === 0 && !Ee()) break;
      const Ve = Math.min(lg, Ye.hashes.length, va - Ge);
      a.bindTexture(c, f[Math.floor(g / va)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        Ge,
        Qr,
        Qr,
        Ve,
        l,
        Ye.data.subarray(0, Ve * Il)
      );
      for (const We of Ye.hashes.splice(0, Ve))
        u.set(We, g++), Ae.has(We) && (re = !0);
      Ye.data = Ye.data.subarray(Ve * Il), Ye.hashes.length || L.shift(), we.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Oe = !0;
    }
    m && (L.length = 0), Oe && t.arrived(), L.length && ge(), q();
  }
  function Ee() {
    if (f.length >= ng)
      return m = !0, !1;
    const me = a.createTexture();
    return a.bindTexture(c, me), a.texStorage3D(c, 1, l, Qr, Qr, va), a.getError() !== a.NO_ERROR ? (a.deleteTexture(me), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(me), !0);
  }
  let ve = 0, ie = 0, Se = 0, W = 0, fe = !0;
  const Ae = /* @__PURE__ */ new Set();
  let re = !1, ke = "", qe = null;
  function Ze(me) {
    const Oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Oe === ke && qe === (me === "framed") && !fe) return !1;
    ke = Oe, qe = me === "framed";
    const { rim: Ye, ink: Ge, drops: Ve, shine: We, dim: at } = ug[ke];
    return a.uniform1f(p("px"), W), a.uniform4fv(p("rim"), Ye), a.uniform3fv(p("shadow"), Ge), a.uniform3fv(p("drops"), Ve), a.uniform1f(p("shine"), We), a.uniform1f(p("dim"), at), a.uniform1f(p("frame"), qe ? dg * W : 0), !0;
  }
  function be(me, Oe, Ye) {
    Oe === ie && me === Se && Ye === W || (ie = Oe, Se = me, W = Ye, r.width = Math.round(me * Ye), r.height = Math.round(Oe * Ye), r.style.width = me + "px", r.style.height = Oe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), fe = !0);
  }
  function Le({ rows: me, items: Oe, width: Ye, look: Ge, top: Ve, upward: We, vh: at, whole: mt, between: vt }) {
    if (_ || Ye <= 0) return;
    const lt = window.devicePixelRatio || 1, wt = Math.min(at * cg, Math.ceil(mt), Math.floor(i / lt));
    if (r.hidden = wt <= 0, r.hidden) return;
    be(Ye, wt, lt), Ze(Ge) && (fe = !0);
    const St = pg(Ve, at, ie, mt, We), z = Ve - ve < at * (We ? 2 : 0.25) && ve > 0 || ve + ie - Ve - at < at * (We ? 0.25 : 2) && ve + ie < mt;
    if (!fe && (!z || St === ve)) return;
    fe = !1, ve = St, r.style.transform = "translateY(" + ve + "px)", Ae.clear(), re = !1;
    const H = [], pe = vt(ve, ve + ie);
    for (let ze = pe ? pe[0] : 0; pe && ze <= pe[1]; ze++) {
      const { top: Y, height: se } = me[ze];
      for (const { index: he, x: Ie, w: G, dy: _e } of Mr(me[ze], Oe, Ye, Ge)) {
        const Me = { x: Ie, y: Y + _e, w: G, h: se - _e };
        H.push({ index: he, a: Me, b: Me, fade: 0 });
      }
    }
    const Re = V(H, Oe, Ge, ve, ve);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, Re.data, a.STREAM_DRAW), Ce(Re);
  }
  function V(me, Oe, Ye, Ge, Ve) {
    const We = W, at = [[], []];
    let mt = 0;
    const vt = (z, H, pe, Re, ze, Y, se) => {
      let he = u.get(z.s);
      he === void 0 && (Ae.add(z.s), he = u.get(H.s), z = H);
      const Ie = he === void 0 ? 0 : Math.floor(he / va), [G, _e] = Bl(z, Re.w, Re.h), [Me, Te] = Re === ze ? [G, _e] : Bl(z, ze.w, ze.h), je = at[se ? 0 : 1][Math.max(0, Y)] ??= /* @__PURE__ */ new Map();
      let Fe = je.get(Ie);
      Fe || je.set(Ie, Fe = []), Fe.push(
        Re.x * We,
        (Re.y - Ge) * We,
        Re.w * We,
        Re.h * We,
        ze.x * We,
        (ze.y - Ve) * We,
        ze.w * We,
        ze.h * We,
        G,
        _e,
        Me,
        Te,
        he === void 0 ? -1 : he % va,
        (Y < 0 ? 3 : 5) * We,
        Y,
        se,
        pe[0],
        pe[1],
        pe[2],
        Math.min(Re.shown ?? Re.h, Re.h) * We,
        Math.min(ze.shown ?? ze.h, ze.h) * We
      ), mt++;
    };
    for (const { index: z, a: H, b: pe, fade: Re } of me) {
      const ze = Oe[z], Y = u.has(ze.s) ? [0, 0, 0] : t.colour(ze);
      if (!Y) {
        Ae.add(ze.s);
        continue;
      }
      const se = yo(Ye, ze);
      if (vt(ze, ze, Y, H, pe, se.length ? 0 : -1, Re), !se.length) continue;
      const he = ql(Ye, se.length, H), Ie = H === pe ? he : ql(Ye, se.length, pe);
      se.forEach((G, _e) => vt(G, ze, Y, he[_e], Ie[_e], _e + 1, Re));
    }
    for (const z of at) z.reverse();
    const lt = new Float32Array(mt * Xs);
    let wt = 0;
    for (const z of at.flat())
      for (const H of z?.values() ?? [])
        lt.set(H, wt), wt += H.length;
    const St = at.map(
      (z) => z.filter(Boolean).map(
        (H) => [...H].map(([pe, Re]) => ({ texture: pe, floats: Re.length }))
      )
    );
    return { data: lt, passes: St };
  }
  function Ce({ passes: me }) {
    let Oe = 0;
    for (const Ye of me)
      for (const Ge of Ye) {
        Ye.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, fg * W), Xe(Oe, Ge.reduce((Ve, { floats: We }) => Ve + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, 0);
        for (const { texture: Ve, floats: We } of Ge)
          a.bindTexture(c, f[Ve] ?? null), Xe(Oe, We), Oe += We;
      }
  }
  function Xe(me, Oe) {
    let Ye = me * 4;
    Dl.forEach((Ge, Ve) => {
      a.vertexAttribPointer(Ve, Ge, a.FLOAT, !1, Xs * 4, Ye), Ye += Ge * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Oe / Xs);
  }
  const nt = a.createBuffer();
  let He = null;
  function Ne(me, Oe, Ye, { width: Ge, top: Ve, vh: We }) {
    if (_) return;
    const at = window.devicePixelRatio || 1;
    r.hidden = !1, be(Ge, Math.max(ie, We), at), (Ve < ve || Ve + We > ve + ie) && (ve = Ve < ve ? Ve : Ve + We - ie, r.style.transform = "translateY(" + ve + "px)"), Ze(me.look), fe = !0, a.bindBuffer(a.ARRAY_BUFFER, nt), (He?.near !== me.near || re) && (Ae.clear(), re = !1, He = { near: me.near, set: V(me.near, me.items, me.look, ...me.down) }, a.bufferData(a.ARRAY_BUFFER, He.set.data, a.STATIC_DRAW)), [k, R].forEach((mt, vt) => {
      const { scale: lt, across: wt, pan: St } = Oe[vt];
      a.uniform3f(mt, lt, wt * at, (St + Ve - ve) * at);
    }), a.uniform1f(T, Ye), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ve + ie - Ve - We) * at), r.width, Math.ceil(We * at) + 1), Ce(He.set), a.disable(a.SCISSOR_TEST);
  }
  function Ue() {
    He = null, a.uniform3f(k, 1, 0, 0), a.uniform1f(T, 0), fe = !0;
  }
  function tt() {
    _ = !0, clearTimeout(F), cancelAnimationFrame(le), L.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (tt(), t.lost());
  }), e.prepend(r), {
    paint: Le,
    glide: Ne,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Ue,
    /** Whether a photograph's picture is here to draw. */
    has: (me) => u.has(me),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (me) => d.has(me),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, O ? X() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      fe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return re && (fe = !0), re;
    },
    destroy() {
      tt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Hl = 2500, bg = 6e4, Yl = 2, _g = 200, Kl = 0.5, wg = 2, yg = 2, xg = 3e3, kg = 4, Ul = 1, Vs = 2, Wl = 4, Sg = 3e7, Gl = 1.2, Zs = 110, Eg = 40, Mg = 2200, Xl = 120, Tg = 450, Xn = /* @__PURE__ */ new WeakMap();
function Ag(e) {
  return Xn.get(e).photo.getBoundingClientRect();
}
function Rg(e) {
  const { cards: t } = Xn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Pg(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, m = r.beside ?? !1, _ = r.tall ?? rr, p = 0, x = null, k = null, R = null, T = null, E = !1, A = !1, L = 0, K = 0, O = 0, D = r.onState || (() => {
  }), F = !0, q = 0, X = !1, J = !1;
  function we(y) {
    if (L <= 0) return;
    const P = s.length, I = Q ? Q.began : _;
    if (v = wo(s, a, v, L, y, f, g, m, I), s.length > P) {
      const U = s[s.length - 1];
      p = U.top + U.height + Bt;
      for (const oe of s.slice(P)) o.push(...Ml(oe, a, L, f));
    }
    ge();
  }
  function le() {
    if (k === null || E || L <= 0 || v >= k) return 0;
    const y = s.length ? v / s.length : Math.max(1, L / _), P = s.length ? p / s.length : _ + Bt, I = Math.round((k - v) / y * P);
    return Math.max(0, Math.min(I, Sg - p));
  }
  function ge() {
    e.style.height = p + le() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function te() {
    return window.scrollY - e.offsetTop;
  }
  function Ee(y) {
    for (const oe of [i, c])
      for (let ce = oe.length - 1; ce >= 0; ce--)
        if (oe[ce].classList.contains("stacked") === y) return oe.splice(ce, 1)[0];
    const P = document.createElement("div");
    P.className = y ? "tile stacked" : "tile", P.tabIndex = -1;
    const I = document.createElement("div");
    I.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => P.classList.add("loaded")), U.addEventListener("error", () => P.classList.add("missing")), I.appendChild(U), P.appendChild(I), Xn.set(P, { img: U, photo: I, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(P), P;
  }
  function ve(y, P, I = !1) {
    const U = Xn.get(P);
    for (const oe of [U.img, ...U.cards.map((ce) => ce.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (U.asked = !1, P.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), U.kept = I && !P.contains(document.activeElement), U.kept) {
      i.push(P);
      return;
    }
    P.remove(), c.push(P);
  }
  function ie(y) {
    const P = Xn.get(y);
    if (!P.asked) return;
    P.cards.slice(0, P.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function Se(y, P) {
    const I = Xn.get(y);
    for (; I.cards.length < P; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        U.classList.add("in"), ie(y);
      }), oe.addEventListener("error", () => ie(y)), U.appendChild(oe), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(I.cards.length + 1)), I.cards.push(U);
    }
    I.tally || (I.tally = document.createElement("span"), I.tally.className = "tally-chip", I.tally.textContent = "0", I.photo.appendChild(I.tally));
  }
  function W(y, P, I, U, oe) {
    const ce = Xn.get(y);
    I.length && Se(y, I.length), y.classList.remove("dealt"), ce.frames = I, ce.w = U, ce.h = oe;
    for (const ye of ce.cards)
      ye.hidden || (ye.hidden = !0, ye.className = "print");
    ce.tally && (ce.tally.firstChild.data = String(P.n));
  }
  function fe(y, P) {
    const I = cc(f, y.frames.length, y.w, y.h);
    y.frames.forEach((U, oe) => {
      const ce = y.cards[oe];
      ce.dataset.id = String(U.id), ce.className = P ? "print" : "print prompt", ce.style.setProperty("--rest", Ae(I[oe].rest)), ce.style.setProperty("--open", Ae(I[oe].open)), ce.hidden = !1, ce.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Ae = ({ y, s: P }) => `translateY(${y.toFixed(2)}px) scale(${P.toFixed(4)})`;
  let re = 0;
  function ke(y = te()) {
    if (clearTimeout(re), re = 0, f === "plain" || !F) return;
    const P = window.innerHeight, I = y - P / 2, U = Mn(s, I, I + P * 2);
    if (U)
      for (let oe = s[U[0]].from; oe < s[U[1]].to; oe++) {
        const ce = Xn.get(l.get(oe));
        if (!ce || ce.asked || (ce.asked = !0, !ce.frames.length)) continue;
        const ye = l.get(oe).classList.contains("backed");
        fe(ce, be === 0 && !ce.kept && !ye && Ve.has(oe));
      }
  }
  let qe = 0, Ze = 0, be = 0;
  function Le(y) {
    be < Gl ? ke(y) : (clearTimeout(re), re = setTimeout(() => {
      be = 0, ke();
    }, Zs));
  }
  function V(y, P, I, U, oe, ce) {
    let ye = l.get(y);
    const st = a[y];
    if (!ye) {
      const gt = yo(f, st);
      ye = Ee(gt.length > 0), ye.dataset.index = String(y);
      const Ot = Xn.get(ye).img;
      W(ye, st, gt, U, oe), Ot.fetchPriority = ce ? "high" : "low", ye.classList.remove("loaded", "missing"), Ot.src = "/t/" + st.s + ".webp";
      const hn = d?.has(st.s) ?? !1;
      ye.classList.toggle("backed", hn), hn || u.push(y), r.fill && r.fill(ye, st), ye.isConnected || e.appendChild(ye), l.set(y, ye);
    }
    ye.style.width = U + "px", ye.style.height = oe + "px", ye.style.transform = "translate(" + P + "px," + I + "px)";
  }
  function Ce(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function Xe(y, P) {
    P.th && (P.url === void 0 && (P.url = r.thumbHash(P.th)), P.url && (Xn.get(y).photo.style.backgroundImage = "url(" + P.url + ")"));
  }
  function nt() {
    O = 0;
    const y = performance.now() + kg, P = [];
    for (const U of u) {
      const oe = l.get(U);
      oe && !oe.classList.contains("loaded") && P.push(U);
    }
    P.sort((U, oe) => Number(Ve.has(oe)) - Number(Ve.has(U)));
    let I = 0;
    for (; I < P.length && performance.now() < y; ) {
      const U = P[I++];
      Xe(l.get(U), a[U]);
    }
    u.length = 0;
    for (const U of P.slice(I)) u.push(U);
    u.length && (O = requestAnimationFrame(nt));
  }
  const He = /* @__PURE__ */ new Map(), Ne = [];
  let Ue = "";
  function tt(y, P) {
    const I = o.length ? Mn(o, y - P, y + P * 2) : null, U = I ? I.join() : "";
    if (U !== Ue) {
      Ue = U;
      for (const [oe, ce] of He)
        I && oe >= I[0] && oe <= I[1] || (He.delete(oe), ce.remove(), Ne.push(ce));
      for (let oe = I?.[0] ?? 0; I && oe <= I[1]; oe++) {
        if (He.has(oe)) continue;
        const ce = o[oe], ye = Ne.pop() ?? r.makeHead();
        ye.dataset.head = String(oe), me(ye, ce), e.appendChild(ye), He.set(oe, ye);
      }
    }
  }
  function me(y, P) {
    y.style.width = P.w + "px", y.style.height = P.height + "px", y.style.transform = "translate(" + P.x + "px," + P.top + "px)", r.fillHead(y, P, Ye(P.at));
  }
  function Oe() {
    for (const y of He.values())
      y.remove(), Ne.push(y);
    He.clear(), o.length = 0, Ue = "";
  }
  function Ye(y) {
    const P = tr(a, y, g);
    let I = y + 1;
    for (; I < a.length && tr(a, I, g) === P; ) I++;
    return a.slice(y, I);
  }
  let Ge = 0;
  const Ve = /* @__PURE__ */ new Set();
  let We = 0, at = 0;
  function mt(y, P, I) {
    cancelAnimationFrame(We), We = 0;
    const U = I || !d ? 1 / 0 : performance.now() + yg, oe = s[y[0]].from, ce = s[y[1]].to, ye = [];
    for (const it of l.keys()) (it < oe || it >= ce) && ye.push(it);
    const st = [];
    for (let it = y[0]; it <= y[1]; it++) st.push(it);
    const gt = window.innerHeight, Ot = (it) => it.top < P + gt && it.top + it.height > P, hn = (it) => Ot(it) ? 0 : it.top < P === X ? 1 : 2;
    st.sort((it, Zt) => hn(s[it]) - hn(s[Zt]) || (X ? Zt - it : it - Zt)), Ve.clear();
    for (const it of st) {
      if (!Ot(s[it])) break;
      for (let Zt = s[it].from; Zt < s[it].to; Zt++) Ve.add(Zt);
    }
    let or = !1, Yr = 0;
    const un = !wt(P, gt);
    for (const it of st) {
      const Zt = s[it];
      if (!(l.has(Zt.from) && l.has(Zt.to - 1))) {
        if (!(un && Ot(Zt)) && U < 1 / 0 && (or = Yr++ >= wg || performance.now() > U))
          break;
        for (let Cr = Zt.from; Cr < Zt.to && ye.length; Cr++) {
          const Kr = ye.pop();
          ve(Kr, l.get(Kr), !0);
        }
        vt(Zt, Ot(Zt));
      }
    }
    for (const it of i) it.remove();
    for (c.push(...i.splice(0)); ye.length && !(or ||= performance.now() > U); ) {
      const it = ye.pop();
      ve(it, l.get(it));
    }
    or && (We = requestAnimationFrame(() => lt())), u.length && !O && (O = requestAnimationFrame(nt));
  }
  function vt(y, P) {
    for (const I of Mr(y, a, L, f))
      V(I.index, I.x, y.top + I.dy, I.w, y.height - I.dy, P);
  }
  function lt(y = !1) {
    if (!F || Q) return;
    const P = window.innerHeight, I = window.scrollY, U = I - e.offsetTop, oe = performance.now();
    if (I !== qe) {
      X = I > 0 && I < qe;
      const Ot = Math.max(1, oe - Ze);
      be += (Math.abs(I - qe) / Ot - be) * (1 - Math.exp(-Ot / Eg)), qe = q = I, Ze = oe;
    } else oe - Ze >= Zs && (be = 0);
    d?.paint({
      rows: s,
      items: a,
      width: L,
      look: f,
      top: U,
      upward: X,
      vh: P,
      whole: p,
      between: (Ot, hn) => Mn(s, Ot, hn)
    }), tt(U, P);
    const ce = wt(U, P), ye = ce ? Kl : X ? Vs : Ul, st = ce ? Kl : X ? Ul : Vs, gt = Mn(s, U - P * ye, U + P * (1 + st));
    if (gt) {
      if (I !== Ge && (Ge = I, G = X ? Math.max(0, s[gt[0]].from - _g) : s[gt[0]].from), clearTimeout(at), !y && be >= Gl && ce) {
        clearTimeout(re), at = setTimeout(lt, Zs);
        return;
      }
      mt(gt, U, y), Le(U);
    }
  }
  function wt(y, P) {
    const I = d && Mn(s, y, y + P);
    if (!I) return !1;
    const U = s[I[0]].from, oe = s[I[1]].to;
    let ce = 0;
    for (let ye = U; ye < oe; ye++) d.has(a[ye].s) || ce++;
    return ce <= (oe - U) * 0.1;
  }
  function St(y = te()) {
    return L <= 0 || !F ? !1 : p - (y + window.innerHeight) < Hl;
  }
  function z() {
    return r.readAhead && F && L > 0 && !E && a.length < bg;
  }
  function H() {
    z() ? ze(!0) : d ? d.load() : pe();
  }
  function pe() {
    for (let y = 0; y < Yl; y++) je();
  }
  let Re = Promise.resolve();
  function ze(y = !1) {
    return A || E || (A = !0, Re = se(y)), Re;
  }
  function Y(y) {
    typeof y.stacks == "number" ? (k = y.stacks, R = typeof y.total == "number" ? y.total : null, T = y.stacked ?? null) : typeof y.total == "number" && (k = y.total);
  }
  async function se(y) {
    const P = K;
    let I = !1;
    D({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
    try {
      do {
        const U = await r.fetchPage(x);
        if (P !== K) return;
        for (const oe of U.photos) a.push(oe);
        x = U.next, E = x === null, Y(U), we(E), d?.spoil(), lt(), d?.load(), D({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
      } while (!E && St());
    } catch (U) {
      I = !0, P === K && D({ error: String(U) });
    } finally {
      P === K && (A = !1, D({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), I || H());
    }
  }
  const he = /* @__PURE__ */ new Set();
  let Ie = 0, G = 0;
  function _e(y) {
    for (let P = 0; P < a.length; P++) {
      G >= a.length && (G = 0);
      const I = y(a[G]);
      if (I) return I;
      G++;
    }
    return null;
  }
  const Me = () => _e(({ s: y }) => he.has(y) || d?.has(y) ? null : y);
  function Te(y) {
    const P = /* @__PURE__ */ new Set(), I = ({ s: ce }) => !P.has(ce) && !d.asked(ce), U = (ce) => I(ce) ? ce.s : null, oe = (ce) => yo(f, ce).find(I)?.s;
    for (const ce of [U, oe])
      for (let ye; P.size < y && (ye = _e(ce)); ) P.add(ye);
    return [...P];
  }
  async function je() {
    if (!r.readAhead || Ie >= Yl) return;
    Ie++;
    let y = 0;
    for (let P; F && !A && y < 3 && (P = Me()) !== null; ) {
      he.add(P);
      try {
        await (await fetch("/t/" + P + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, he.delete(P), await new Promise((I) => setTimeout(I, 1e3));
      }
    }
    Ie--;
  }
  let Fe = 0;
  function rt() {
    F && (q = window.scrollY, !Fe && (Fe = requestAnimationFrame(() => {
      Fe = 0;
      const y = te();
      lt(), _t && Vt(), St(y) && ze();
    })));
  }
  let Qe = null;
  function Je(y) {
    ae(), Ke = null;
    const P = Mn(s, te(), te() + window.innerHeight), I = [];
    if (P)
      for (const ye of s.slice(P[0], P[1] + 1))
        for (let st = ye.from; st < ye.to; st++)
          I.push({ id: a[st].id, at: st, offset: ye.top - te() });
    for (const [ye, st] of Array.from(l)) ve(ye, st);
    s.length = 0, Oe(), u.length = 0, v = 0, p = 0, d?.spoil();
    const U = I.find((ye) => ye.offset >= e.offsetTop) ?? I[0];
    let oe = Qe && Qe.y === window.scrollY ? Qe.anchor : U;
    if (y) {
      y();
      const ye = new Map(a.flatMap((gt, Ot) => (gt.m ?? [gt]).map((hn) => [hn.id, Ot]))), st = I.filter((gt) => ye.has(gt.id)).map((gt) => ({ ...gt, at: ye.get(gt.id), by: Math.abs(ye.get(gt.id) - gt.at) }));
      oe = st.reduce((gt, Ot) => Ot.by < gt.by ? Ot : gt, st[0]);
    }
    we(E);
    const ce = oe && s.find((ye) => ye.to > oe.at);
    ce && window.scrollY > 0 ? (window.scrollTo(0, ce.top + e.offsetTop - oe.offset), Qe = { anchor: oe, y: window.scrollY }) : Qe = null, lt(!0), r.laid?.(), St() && ze();
  }
  let Q = null, Ke = null;
  const ot = () => F && d !== null && wt(te(), window.innerHeight);
  function pt(y, P, I = null) {
    const U = I ?? { rows: [], packed: 0 };
    I || (U.packed = wo(U.rows, a, 0, L, E, f, g, m, y));
    const oe = U.rows[U.rows.length - 1];
    U.heads ??= U.rows.flatMap((st) => Ml(st, a, L, f));
    const ce = U.rows.find((st) => st.to > P.at) ?? oe, ye = Mr(ce, a, L, f).find((st) => st.index === Math.max(0, P.at));
    return Object.assign(U, {
      size: y,
      items: a,
      width: L,
      look: f,
      centre: !ye || ye.w >= L ? L / 2 : L * ye.x / (L - ye.w),
      middle: P.at < 0 ? 0 : ce.top + ce.height / 2,
      whole: oe.top + oe.height + Bt
    });
  }
  function Mt() {
    const y = window.scrollY;
    if (!Q && Ke?.y === y) return Ke.anchor;
    if (y <= 0) return { at: -1, y: e.offsetTop };
    const P = (e.offsetTop + window.innerHeight) / 2, [I] = Mn(s, te() + P, te() + P), U = (ce) => Math.abs(ce.x + ce.w / 2 - L / 2), { index: oe } = Mr(s[I], a, L, f).reduce((ce, ye) => U(ye) < U(ce) ? ye : ce);
    return { at: oe, y: s[I].top + s[I].height / 2 - te() };
  }
  function zt(y) {
    const P = performance.now();
    if (!Q) {
      const I = Mt(), U = e.offsetTop;
      Q = {
        a: pt(_, I, { rows: s, heads: o, packed: v }),
        b: null,
        next: null,
        set: 0,
        near: null,
        began: _,
        anchor: I,
        size: _,
        speed: 0,
        y: window.scrollY,
        since: 0,
        jumped: !1,
        then: P,
        head: U,
        foot: document.documentElement.scrollHeight - U - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Wt)
      }, clearTimeout(at), clearTimeout(re), cancelAnimationFrame(We);
    }
    Q.jumped = P - Q.since > Xl && Zp(_, y), Q.since = P, _ = y;
  }
  function jt(y) {
    const P = Q.size / y.size;
    return {
      scale: P,
      across: y.centre * (1 - P),
      pan: Qp({
        middle: y.middle,
        y: Q.anchor.y,
        scale: P,
        whole: y.whole,
        head: Q.head,
        foot: E ? Q.foot : 1 / 0,
        vh: window.innerHeight
      })
    };
  }
  function Wt() {
    const y = performance.now(), P = window.innerHeight, I = window.scrollY, { size: U, speed: oe } = Xp(Q, _, Math.min(40, y - Q.then));
    if (Object.assign(Q, { size: U, speed: oe, then: y }), Math.abs(I - Q.y) > P) {
      Q.anchor = Mt();
      for (const un of [Q.a, Q.b, Q.next?.view]) un && pt(un.size, Q.anchor, un);
      Q.near = null, Q.next && (Q.next.near = null);
    } else I !== Q.y && (Q.anchor = { ...Q.anchor, y: Q.anchor.y - (I - Q.y) });
    Q.y = I;
    const ce = y - Q.since;
    let ye = Q.b ? Jp(y - Q.set) : 0;
    if (ye === 1 && (Object.assign(Q, { a: Q.b, b: null, near: null }), ye = 0), Q.next)
      Q.next.near ? (Object.assign(Q, { b: Q.next.view, near: Q.next.near, next: null, set: y }), qt()) : Q.next.near = Gt([Q.a, Q.next.view], P);
    else if (!Q.b) {
      const un = ce > Xl, it = Vp({ size: U, speed: oe, target: _, drawn: Q.a.size, still: un, jumped: Q.jumped });
      it !== null && (Q.next = { view: pt(it, Q.anchor), near: null });
    }
    const st = [Q.a, Q.b ?? Q.a], gt = st.map(jt), Ot = Q.near?.spans.some(([un, it], Zt) => {
      const { scale: Cr, pan: Kr } = gt[Zt];
      return -Kr / Cr < un || (P - Kr) / Cr > it;
    });
    (!Q.near || Ot) && (Q.near = Gt(st, P), qt());
    const { near: hn } = Q, or = I - Q.head;
    e.classList.add("zooming"), d.glide(
      hn,
      gt.map((un, it) => ({ ...un, pan: un.pan + hn.down[it] * un.scale })),
      ye,
      { width: L, top: or, vh: P }
    ), tn(gt, ye, or), !Q.b && !Q.next && U === _ && Q.a.size === _ && ce > Tg ? Pe() : Q.frame = requestAnimationFrame(Wt);
  }
  function Gt(y, P) {
    const I = y.map(jt).map(({ scale: ce, pan: ye }) => {
      const st = P / ce * 0.4;
      return [-ye / ce - st, (P - ye) / ce + st];
    }), U = $p(y[0], y[1], I[0], I[1]), oe = Lt(y[1], 1, U);
    return y[0] !== y[1] && oe.push(...Lt(y[0], 0, U)), { near: U, items: a, look: f, down: I.map(([ce]) => ce), spans: I, signs: oe };
  }
  function qt() {
    for (const { el: y } of Q.signs) y.remove();
    Q.signs = Q.near.signs, e.append(...Q.signs.map(({ el: y }) => y));
  }
  function Lt(y, P, I) {
    const U = /* @__PURE__ */ new Map();
    for (const ce of I)
      (P ? ce.fade >= 0 : ce.fade < 0) && U.set(ce.index, ce);
    const oe = [];
    for (const ce of y.heads) {
      const ye = U.get(ce.at);
      if (!ye) continue;
      const st = r.makeHead();
      st.classList.add("adrift"), me(st, ce);
      const gt = P ? ye.b : ye.a;
      oe.push({ el: st, box: ye, right: ce.x - gt.x, down: ce.top - gt.top });
    }
    return oe;
  }
  function tn(y, P, I) {
    const U = (oe, { scale: ce, across: ye, pan: st }) => [oe.x * ce + ye, oe.top * ce + st];
    for (const { el: oe, box: ce, right: ye, down: st } of Q.signs) {
      const [gt, Ot] = U(ce.a, y[0]), [hn, or] = U(ce.b, y[1]), Yr = gt + (hn - gt) * P + ye, un = Ot + (or - Ot) * P + st + I;
      oe.style.transform = "translate(" + Yr.toFixed(2) + "px," + un.toFixed(2) + "px)", ce.fade && (oe.style.opacity = (ce.fade < 0 ? 1 - P : P).toFixed(3));
    }
  }
  function ae() {
    if (Q) {
      cancelAnimationFrame(Q.frame);
      for (const { el: y } of Q.signs) y.remove();
      Q = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Pe() {
    const { a: y, anchor: P } = Q, I = Math.round(Q.head - jt(y).pan);
    if (ae(), y.rows !== s) {
      for (const [U, oe] of Array.from(l)) ve(U, oe);
      Oe(), u.length = 0, s.length = 0;
      for (const U of y.rows) s.push(U);
      for (const U of y.heads) o.push(U);
      v = y.packed, p = y.whole, we(E);
    }
    if (Qe = null, !F) {
      q = I;
      return;
    }
    window.scrollY !== I && window.scrollTo(0, I), qe = q = window.scrollY, Ze = performance.now(), be = 0, Ke = { anchor: P, y: window.scrollY }, lt(), r.laid?.(), St() && ze();
  }
  function De() {
    Q && (Q.a.size !== _ && (Q.a = Q.b?.size === _ ? Q.b : pt(_, Q.anchor)), Q.size = _, Pe());
  }
  async function ct() {
    const y = ++K;
    A = !0, D({ loading: !0 });
    const P = () => {
      if (!r.readAhead) return a.length;
      const ce = Mn(s, te(), te() + window.innerHeight * (1 + Vs));
      return ce ? s[ce[1]].to : 0;
    }, I = [];
    let U = null, oe = !1;
    try {
      do {
        const ce = await r.fetchPage(U);
        if (y !== K) return;
        I.push(...ce.photos), U = ce.next, Y(ce);
      } while (U !== null && I.length < P());
      A = !1, x = U, E = U === null, Je(() => {
        a.length = 0;
        for (const ce of I) a.push(ce);
      });
    } catch (ce) {
      oe = !0, y === K && D({ error: String(ce) });
    } finally {
      y === K && (oe && (A = !1), D({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), oe || H());
    }
  }
  function Nt() {
    if (!F) return;
    const y = e.clientWidth;
    y === L || y <= 0 || (L = y, Je());
  }
  let cn = !1, _t = null, Pn = 0, Xt = null, br = !1;
  function Hr(y, P) {
    const I = e.getBoundingClientRect();
    return { x: y - I.left, y: P - I.top };
  }
  function fn(y) {
    Xt || (Xt = document.createElement("div"), Xt.className = "marquee", e.appendChild(Xt)), Xt.hidden = !1, Xt.style.width = y.right - y.left + "px", Xt.style.height = y.bottom - y.top + "px", Xt.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Vt() {
    if (!_t) return;
    const { x: y, y: P } = Hr(_t.cx, _t.cy);
    if (!_t.live) {
      if (Math.abs(y - _t.ax) < Wl && Math.abs(P - _t.ay) < Wl) return;
      _t.live = !0, r.sweepStart(_t.index === null ? null : a[_t.index], _t.index);
    }
    const I = {
      left: Math.min(_t.ax, y),
      right: Math.max(_t.ax, y),
      top: Math.min(_t.ay, P),
      bottom: Math.max(_t.ay, P)
    };
    fn(I), r.sweepMove(Ys(s, a, L, I, f).map((U) => a[U]));
  }
  function In(y) {
    if (De(), br = !1, !cn || y.button !== 0 || y.shiftKey) return;
    const { x: P, y: I } = Hr(y.clientX, y.clientY), oe = Ys(s, a, L, { left: P, top: I, right: P, bottom: I }, f);
    _t = {
      ax: P,
      ay: I,
      cx: y.clientX,
      cy: y.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ar), window.addEventListener("pointerup", sr), window.addEventListener("pointercancel", sr);
  }
  function ar(y) {
    _t && (_t.cx = y.clientX, _t.cy = y.clientY, !Pn && (Pn = requestAnimationFrame(() => {
      Pn = 0, Vt();
    })));
  }
  function sr(y) {
    if (!_t) return;
    window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", sr), window.removeEventListener("pointercancel", sr), cancelAnimationFrame(Pn), Pn = 0, _t.cx = y.clientX, _t.cy = y.clientY, Vt();
    const P = _t.live;
    _t = null, Xt && (Xt.hidden = !0), P && (br = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", In);
  function ia(y) {
    const P = y.target.closest(".tile");
    if (P || !d) return P;
    const { x: I, y: U } = Hr(y.clientX, y.clientY), [oe] = Ys(s, a, L, { left: I, top: U, right: I, bottom: U }, f);
    return oe === void 0 ? null : (lt(!0), l.get(oe) ?? null);
  }
  function Pr(y) {
    if (br) {
      br = !1;
      return;
    }
    const P = y.target.closest(".day");
    if (P) {
      r.head(o[Number(P.dataset.head)], y);
      return;
    }
    const I = ia(y);
    if (!I || !e.contains(I)) return;
    const U = Number(I.dataset.index), oe = a[U];
    oe && r.activate && r.activate(oe, y, I, U);
  }
  e.addEventListener("click", Pr);
  function Cn(y) {
    const P = Xn.get(y.target.closest(".tile"));
    for (const I of P?.cards ?? []) I.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Cn);
  function wn(y) {
    const P = r.menu && ia(y);
    if (!P) return;
    const I = Number(P.dataset.index);
    a[I] && r.menu(a[I], y, P, I);
  }
  e.addEventListener("contextmenu", wn), window.addEventListener("scroll", rt, { passive: !0 });
  let jn = 0;
  const Aa = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Nt, 100);
  });
  Aa.observe(e);
  const ca = new IntersectionObserver(
    (y) => {
      F && y.some((P) => P.isIntersecting) && ze();
    },
    { rootMargin: "0px 0px " + Hl + "px 0px" }
  );
  ca.observe(t);
  let Za = 3, ua = 0;
  function Ja() {
    !r.readAhead || Za-- <= 0 || (d = mg(e, {
      next: (y) => F ? Te(y) : [],
      colour: Ce,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: pe,
      lost: () => {
        d = null, ae(), Je(), H(), ua = setTimeout(() => {
          Ja(), H();
        }, xg);
      }
    }));
  }
  return L = e.clientWidth, ze(), Ja(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, P = !1) {
      K++, ae(), g = y, m = P, A = !1;
      for (const [I, U] of Array.from(l)) ve(I, U);
      a.length = 0, s.length = 0, Oe(), u.length = 0, v = 0, p = 0, Qe = Ke = null, x = null, k = null, R = null, T = null, E = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), ze();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const P = typeof y == "number" ? y : null;
      P !== k && (k = P, ge(), D({ total: k }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, P] of He) r.fillHead(P, o[y], Ye(o[y].at));
      if (r.fill)
        for (const [y, P] of l) r.fill(P, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, P = _, I = g, U = m) {
      const oe = y === f && I === g && U === m;
      if (!(oe && P === _)) {
        if (oe && (Q || ot())) {
          zt(P);
          return;
        }
        f = y, _ = P, g = I, m = U, L = e.clientWidth, Je(), H();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== F && (F = y, De(), clearTimeout(re), y && (window.scrollTo(0, q), Nt(), lt(!0), J ? this.refresh() : St() ? ze() : H()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return J = !F, J ? Promise.resolve() : (Re = ct(), Re);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const P = (U) => U.id === y || U.m?.some((oe) => oe.id === y);
      let I = 0;
      for (; ; ) {
        for (; I < a.length; I++) if (P(a[I])) return I;
        if (E) return -1;
        const U = a.length;
        if (await ze(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      Q && (De(), lt(!0));
      const P = l.get(y);
      P && (P.classList.add("found"), setTimeout(() => P.classList.remove("found"), Mg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (De(); y >= v && !E; ) {
        const oe = v;
        if (await ze(), v === oe) break;
      }
      const P = s.find((oe) => oe.to > y);
      if (!P) return null;
      const I = Math.max(0, (window.innerHeight - P.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + P.top - I)), lt(!0);
      const U = l.get(y);
      return U ? { item: a[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: De,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      cn = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const P = K, I = tr(a, y, g);
      let U = y;
      for (; U > 0 && tr(a, U - 1, g) === I; ) U--;
      for (; ; ) {
        const oe = Ye(U), ce = a.length;
        if (E || U + oe.length < ce - Ps) return { from: U, day: I, items: oe };
        if (await ze(), P !== K || a.length === ce) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, P) {
      return a.slice(Math.min(y, P), Math.max(y, P) + 1);
    },
    destroy() {
      K++, F = !1, e.removeEventListener("click", Pr), e.removeEventListener("pointerover", Cn), e.removeEventListener("contextmenu", wn), clearTimeout(re), e.removeEventListener("pointerdown", In), window.removeEventListener("pointermove", ar), window.removeEventListener("pointerup", sr), window.removeEventListener("pointercancel", sr), window.removeEventListener("scroll", rt), Aa.disconnect(), ca.disconnect(), clearTimeout(jn), clearTimeout(at), clearTimeout(ua), cancelAnimationFrame(We), cancelAnimationFrame(O), ae(), d?.destroy(), cancelAnimationFrame(Pn), Xt?.remove();
    }
  };
}
var Cg = /* @__PURE__ */ C('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Vl(e, t) {
  xt(t, !0);
  let r = ue(t, "key", 3, ""), a = ue(t, "total", 3, null), s = ue(t, "triage", 3, !1), o = ue(t, "look", 3, "plain"), l = ue(t, "tall", 3, rr), c = ue(t, "active", 3, !0), i = ue(t, "dated", 3, null), u = ue(t, "dates", 3, "above"), d = ue(t, "excludedDirs", 19, () => []), v = ue(t, "selecting", 3, !1), f = ue(t, "selectedKeys", 19, () => []), g = ue(t, "onActivate", 3, () => {
  }), m = ue(t, "onMenu", 3, null), _ = ue(t, "onDay", 3, () => {
  }), p = ue(t, "onOverride", 3, async () => null), x = ue(t, "onExcludeFolder", 3, () => {
  }), k = ue(t, "onState", 3, () => {
  }), R = ue(t, "onSweepStart", 3, () => {
  }), T = ue(t, "onSweepMove", 3, () => {
  }), E = ue(t, "onSweepEnd", 3, () => {
  }), A = /* @__PURE__ */ Z(null), L = /* @__PURE__ */ Z(null), K = /* @__PURE__ */ Z(null), O = null, D = "";
  const F = /* @__PURE__ */ j(() => new Set(f())), q = { null: "exclude", exclude: "include", include: "clear" };
  function X(Y) {
    const se = Y.toLowerCase().startsWith(Ea.toLowerCase()) ? Y.slice(Ea.length + 1) : Y;
    return se.length > 64 ? "…" + se.slice(-64) : se;
  }
  function J(Y) {
    const se = document.createElement("div");
    se.className = "tile-path", Y.appendChild(se);
    const he = document.createElement("button");
    he.className = "chip", he.type = "button", Y.appendChild(he);
    const Ie = document.createElement("button");
    Ie.className = "dirchip", Ie.type = "button", Ie.textContent = "Exclude folder", Y.appendChild(Ie);
  }
  function we(Y, se) {
    const he = Y.querySelector(".tile-path");
    he && (he.textContent = se.p ? X(se.p) : "");
    const Ie = Y.querySelector(".dirchip");
    if (Ie) {
      const _e = rc(se.p ?? ""), Me = _e !== "" && Bo(d(), _e);
      Ie.hidden = _e === "", Ie.disabled = Me, Ie.dataset.state = Me ? "exclude" : "none", Ie.title = Me ? `Already excluded: ${_e}` : `Exclude everything in ${_e}, subfolders too`;
    }
    const G = Y.querySelector(".chip");
    G && (G.dataset.state = se.o || "none", G.textContent = se.o === "exclude" ? "Excluded" : se.o === "include" ? "Kept" : "Exclude this file", G.title = se.o === "exclude" ? "You excluded this file. Click to keep it" : se.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const le = /* @__PURE__ */ j(() => u() === "off" ? null : i()), ge = /* @__PURE__ */ j(() => u() === "beside"), te = jp();
  let Ee = !0, ve = !1;
  function ie() {
    return Ee && n(A).clientWidth > 0 && (te.update(O.itemsBetween(0, 1 / 0), n(A).clientWidth, o(), ve, n(le), n(ge), l()), Ee = !1), te;
  }
  const Se = (Y) => c() ? ie().dayAt(Y) : void 0;
  let W = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function fe() {
    Ee = !0, n(le) && requestIdleCallback(() => {
      n(A) && n(le) && w(W, ie() && ve ? te.months() : []);
    });
  }
  let Ae = null;
  function re(Y) {
    const se = Y.target.closest(".tile");
    if (!se || Y.ctrlKey || Y.altKey || Y.metaKey) return;
    const he = Number(se.dataset.index);
    if (Y.key === "Tab" && Y.shiftKey) {
      n(K).tabIndex = -1, setTimeout(() => n(K).tabIndex = 0);
      return;
    }
    if (Y.key === "Enter" || Y.key === " " && v()) {
      Y.preventDefault(), Y.repeat || g()(O.at(he).item, se, he, Y.shiftKey);
      return;
    }
    const Ie = ie().step(he, Y.key, window.innerHeight - n(A).offsetTop, Ae);
    Ie && (Y.preventDefault(), Ae = Ie.goal, Ie.at !== he && ke(Ie.at));
  }
  async function ke(Y) {
    qe(Y), O.at(Y).tile || await O.walkTo(Y), O.focus(Y);
  }
  function qe(Y) {
    const { top: se, height: he, lead: Ie } = te.rowOf(Y), G = se - Ie, _e = he + Ie, Me = v() ? 78 : 14, Te = G + _e + n(A).offsetTop + Me - window.innerHeight;
    window.scrollY > G ? window.scrollTo(0, G) : window.scrollY < Te && window.scrollTo(0, Te);
  }
  function Ze() {
    O.finishZoom();
    const Y = ie().firstBelow(window.scrollY);
    Y >= 0 && ke(Y);
  }
  function be(Y) {
    const se = Y.target.closest(".tile"), he = se && O.at(Number(se.dataset.index)).item;
    if (!he) return;
    const Ie = he.d ? Ir(he.d) : "No date";
    se.setAttribute("role", "button"), se.setAttribute("aria-label", he.n > 1 ? `${Ie}, stack of ${he.n}` : Ie);
  }
  function Le() {
    n(K).tabIndex = 0, n(K).addEventListener("focus", Ze), n(A).addEventListener("keydown", re), n(A).addEventListener("pointerdown", () => Ae = null), n(A).addEventListener("focusin", be);
  }
  function V(Y) {
    const se = document.createElement("span");
    se.className = "tick", Y.appendChild(se);
  }
  function Ce(Y, se) {
    Y.dataset.selected = n(F).has(xs(se)) ? "on" : "off";
  }
  function Xe() {
    const Y = document.createElement("div");
    Y.className = "day", Y.setAttribute("role", "heading"), Y.setAttribute("aria-level", "2");
    const se = document.createElement("button");
    se.type = "button", se.className = "day-name", se.tabIndex = -1;
    const he = document.createElement("button");
    return he.type = "button", he.className = "day-all", he.tabIndex = -1, Y.append(se, he), Y;
  }
  function nt(Y, se, he, Ie) {
    const G = Ed(se, he);
    Y.replaceChildren(...["date", "weekday", "month", "year"].map((_e) => {
      const Me = document.createElement("span");
      return Me.className = _e, Me.textContent = G[_e], Me;
    })), Y.classList.toggle("first", he), Y.classList.toggle("leads", Ie);
  }
  function He(Y, { day: se, month: he, w: Ie, beside: G, leads: _e }, Me) {
    Y.classList.toggle("beside", G === !0);
    const [Te, je] = Y.children;
    G ? nt(Te, se, he, _e) : Te.replaceChildren(...Md(se, he, Ie).flatMap(([Je, Q], Ke) => {
      const ot = document.createElement("strong");
      return ot.textContent = Je, [Ke ? " · " : "", ot, Q && " " + Q];
    }));
    const Fe = se ? Ir(se) : "No date";
    Te.title = v() || !se ? "" : `See only ${Fe}`;
    const rt = v() ? Me.filter((Je) => n(F).has(xs(Je))).length : 0, Qe = rt ? rt === Me.length ? "all" : "some" : "none";
    je.dataset.state = Qe, je.title = Qe === "all" ? "Deselect the whole day" : "Select the whole day", je.setAttribute("aria-label", `Select the whole day, ${Fe}`), je.setAttribute("aria-pressed", Qe === "some" ? "mixed" : String(Qe === "all"));
  }
  Rn(() => (O = Pg(n(A), n(L), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: Ji,
    average: mf,
    readAhead: !s(),
    extend: s() ? J : V,
    fill: s() ? we : Ce,
    look: Qt(() => o()),
    tall: Qt(() => l()),
    order: Qt(() => n(le)),
    beside: Qt(() => n(ge)),
    makeHead: Xe,
    fillHead: He,
    head: ({ day: Y, at: se }, he) => {
      he.target.closest(".day-all, .day-name") && _()(Y, se);
    },
    laid: fe,
    menu: m() ? (Y, se, he, Ie) => {
      se.preventDefault(), m()(Y, he, Ie, se.clientX, se.clientY);
    } : null,
    onState: (Y) => {
      ve = Y.exhausted ?? ve, fe(), k()(Y);
    },
    sweepStart: (Y, se) => R()(Y, se),
    sweepMove: (Y) => T()(Y),
    sweepEnd: () => E()(),
    activate: async (Y, se, he, Ie) => {
      if (se.target.closest(".dirchip")) {
        x()(Y);
        return;
      }
      if (!se.target.closest(".chip")) {
        g()(Y, he, Ie, se.shiftKey);
        return;
      }
      const G = q[Y.o ?? "null"];
      Y.o = await p()(Y, G), we(he, Y);
    }
  }), D = r(), O.setSweeping(v()), O.setActive(c()), s() || Le(), () => O?.destroy())), Tt(() => {
    O?.setSweeping(v());
  }), Tt(() => {
    const Y = r(), se = a(), he = c(), Ie = o(), G = l(), _e = n(le), Me = n(ge);
    O && (O.setActive(he), he && (Ee = !0, Y !== D ? (D = Y, w(W, []), O.setLook(Ie, G), O.reset(_e, Me)) : O.setLook(Ie, G, _e, Me), se !== null && O.setTotal(se)));
  });
  function Ne() {
    O?.finishZoom();
  }
  function Ue(Y) {
    return O?.walkTo(Y);
  }
  function tt() {
    return O?.refresh();
  }
  function me(Y) {
    return O?.at(Y);
  }
  function Oe(Y) {
    O?.focus(Y);
  }
  async function Ye(Y) {
    return await O?.indexOf(Y) ?? -1;
  }
  function Ge(Y) {
    O?.flash(Y);
  }
  function Ve(Y, se) {
    return O?.itemsBetween(Y, se) ?? [];
  }
  async function We(Y) {
    return await O?.dayAround(Y) ?? { from: Y, day: null, items: [] };
  }
  let at = "";
  Tt(() => {
    const Y = d().join(`
`);
    !O || Y === at || (at = Y, O.refill());
  });
  let mt = null, vt = !1;
  Tt(() => {
    const Y = f(), se = v();
    !O || Y === mt && se === vt || (mt = Y, vt = se, O.refill());
  });
  var lt = {
    finishZoom: Ne,
    walkTo: Ue,
    refresh: tt,
    tileAt: me,
    focusTile: Oe,
    indexOf: Ye,
    flash: Ge,
    itemsBetween: Ve,
    dayAround: We
  }, wt = Cg();
  Ct("resize", dn, () => Ee = !0);
  var St = et(wt);
  {
    var z = (Y) => {
      {
        let se = /* @__PURE__ */ j(() => !c());
        Yp(Y, {
          dayAt: Se,
          get months() {
            return n(W);
          },
          get hidden() {
            return n(se);
          }
        });
      }
    };
    $(St, (Y) => {
      n(le) && Y(z);
    });
  }
  var H = b(St, 2);
  An(H, (Y) => w(K, Y), () => n(K));
  var pe = b(H, 2);
  let Re;
  var ze = h(pe);
  return An(ze, (Y) => w(L, Y), () => n(L)), An(pe, (Y) => w(A, Y), () => n(A)), B(() => {
    de(H, "hidden", !c()), Re = Be(pe, 1, "canvas", null, Re, { selecting: v(), framed: o() === "framed" }), de(pe, "hidden", !c());
  }), S(e, wt), kt(lt);
}
var Lg = /* @__PURE__ */ C('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Og = /* @__PURE__ */ C('<th class="num svelte-1v3p82v"> </th>'), zg = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ng = /* @__PURE__ */ C('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Ig = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), jg = /* @__PURE__ */ C('<button type="button" class="pick svelte-1v3p82v"> </button>'), Fg = /* @__PURE__ */ C('<td class="num svelte-1v3p82v"> </td>'), Dg = /* @__PURE__ */ C('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Bg = /* @__PURE__ */ C('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function qg(e, t) {
  xt(t, !0);
  let r = ue(t, "rows", 19, () => []), a = ue(t, "rules", 19, () => []), s = ue(t, "root", 3, null), o = ue(t, "picked", 3, null), l = ue(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ j(() => t.screen.rule !== !1);
  function i(m) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === m.key)?.term;
    return _ ? _s(_) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ j(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : ac(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = er(), f = et(v);
  {
    var g = (m) => {
      var _ = Bg(), p = h(_), x = h(p), k = h(x);
      {
        var R = (O) => {
          var D = Lg();
          S(O, D);
        };
        $(k, (O) => {
          n(c) && O(R);
        });
      }
      var T = b(k), E = h(T), A = b(T, 3);
      {
        var L = (O) => {
          var D = Og(), F = h(D);
          B(() => N(F, t.screen.heading[1])), S(O, D);
        };
        $(A, (O) => {
          t.screen.heading[1] && O(L);
        });
      }
      var K = b(p);
      ht(K, 21, r, Zn, (O, D, F) => {
        const q = /* @__PURE__ */ j(() => n(u).get(n(D).key));
        var X = Dg();
        let J;
        var we = h(X);
        {
          var le = (be) => {
            const Le = /* @__PURE__ */ j(() => l().has(n(D).key));
            var V = Ng(), Ce = h(V);
            let Xe;
            var nt = h(Ce);
            {
              var He = (Ne) => {
                var Ue = zg();
                S(Ne, Ue);
              };
              $(nt, (Ne) => {
                n(Le) && Ne(He);
              });
            }
            B(
              (Ne) => {
                Xe = Be(Ce, 1, "check svelte-1v3p82v", null, Xe, { on: n(Le) }), de(Ce, "aria-checked", n(Le)), de(Ce, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => i(n(D))]
            ), ee("click", Ce, (Ne) => {
              Ne.stopPropagation(), t.oncheck(n(D), F, Ne.shiftKey);
            }), S(be, V);
          };
          $(we, (be) => {
            n(c) && be(le);
          });
        }
        var ge = b(we), te = h(ge), Ee = h(te);
        {
          var ve = (be) => {
            var Le = Ig(), V = h(Le);
            B(() => {
              de(Le, "aria-label", d[n(q)]), de(V, "d", n(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), S(be, Le);
          };
          $(Ee, (be) => {
            n(q) && be(ve);
          });
        }
        var ie = b(te, 2);
        {
          var Se = (be) => {
            var Le = jg(), V = h(Le);
            B(
              (Ce) => {
                de(Le, "aria-pressed", o() === n(D).key), N(V, Ce);
              },
              [() => i(n(D))]
            ), S(be, Le);
          }, W = (be) => {
            var Le = rn();
            B((V) => N(Le, V), [() => i(n(D))]), S(be, Le);
          };
          $(ie, (be) => {
            t.screen.sheet !== !1 ? be(Se) : be(W, -1);
          });
        }
        var fe = b(ge), Ae = h(fe), re = b(fe), ke = h(re), qe = b(re);
        {
          var Ze = (be) => {
            var Le = Fg(), V = h(Le);
            B(() => N(V, n(D).detail ?? "")), S(be, Le);
          };
          $(qe, (be) => {
            t.screen.heading[1] && be(Ze);
          });
        }
        B(
          (be, Le) => {
            J = Be(X, 1, "svelte-1v3p82v", null, J, {
              picked: o() === n(D).key,
              clickable: t.screen.sheet !== !1
            }), Be(te, 1, `mark ${n(q) ?? "" ?? ""}`, "svelte-1v3p82v"), de(te, "title", d[n(q)] ?? ""), N(Ae, be), N(ke, Le);
          },
          [() => dt(n(D).paths), () => zn(n(D).bytes)]
        ), ee("click", X, () => t.onpick(n(D))), S(O, X);
      }), B(() => N(E, t.screen.heading[0] ?? "")), S(m, _);
    };
    $(f, (m) => {
      r().length && m(g);
    });
  }
  S(e, v), kt();
}
Rt(["click"]);
var Hg = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Yg = /* @__PURE__ */ C('<button class="menu svelte-1q6vvua"> </button>'), Kg = /* @__PURE__ */ C('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Ug = /* @__PURE__ */ C('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Zl(e, t) {
  xt(t, !0);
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
  Rn(() => (i(), c));
  var u = Ug();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var T = Hg();
      S(R, T);
    };
    $(v, (R) => {
      r() && R(f);
    });
  }
  var g = b(v, 2), m = h(g), _ = b(g, 2);
  {
    var p = (R) => {
      var T = Yg(), E = h(T);
      B(() => N(E, a().label)), ee("click", T, () => {
        a().run(), s()();
      }), S(R, T);
    };
    $(_, (R) => {
      a() && R(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (R) => {
      var T = Kg();
      ee("click", T, () => s()()), S(R, T);
    };
    $(x, (R) => {
      r() && R(k);
    });
  }
  an(u, (R) => on?.(R)), B(() => {
    d = Be(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), N(m, t.text);
  }), Ct("pointerenter", u, c), Ct("pointerleave", u, i), ee("focusin", u, c), ee("focusout", u, i), Br(1, u, () => bs, () => ({ duration: 180 })), Br(2, u, () => bs, () => ({ duration: 120 })), S(e, u), kt();
}
Rt(["focusin", "focusout", "click"]);
var Wg = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Gg = /* @__PURE__ */ C('<button class="twisty svelte-pucy57"><!></button>'), Xg = /* @__PURE__ */ C('<span class="twisty svelte-pucy57"></span>'), Vg = /* @__PURE__ */ C('<span class="name root svelte-pucy57"> </span>'), Zg = /* @__PURE__ */ C('<button class="name svelte-pucy57"> </button>'), Jg = /* @__PURE__ */ C('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Qg = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), $g = /* @__PURE__ */ C('<div class="note svelte-pucy57"> </div>'), e1 = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), t1 = /* @__PURE__ */ C('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), n1 = /* @__PURE__ */ C('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function r1(e, t) {
  xt(t, !0);
  let r = ue(t, "version", 3, 0), a = ue(t, "excludedDirs", 19, () => []), s = ue(t, "picked", 3, null), o = ue(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set()));
  async function d(x) {
    w(i, new Set(n(i)).add(x), !0);
    const k = await t.onload(x), R = new Map(n(l)), T = new Set(n(u));
    k ? (R.set(x, k), T.delete(x)) : T.add(x), w(l, R, !0), w(u, T, !0), w(i, new Set([...n(i)].filter((E) => E !== x)), !0);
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
  const g = /* @__PURE__ */ j(() => {
    const x = [], k = (A, L, K, O, D, F) => {
      const q = n(l).get(A), X = n(c).has(A);
      if (x.push({
        key: A,
        name: L,
        depth: K,
        paths: O,
        bytes: D,
        deeper: F,
        expanded: X,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: n(i).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Bo(a(), A)
      }), !(!X || !q))
        for (const J of q.children)
          k(J.path, J.name, K + 1, J.paths, J.bytes, J.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((A, L) => A + L.paths, 0) + R.here.paths : 0, E = R ? R.children.reduce((A, L) => A + L.bytes, 0) + R.here.bytes : 0;
    return k(t.root, t.root, 0, T, E, !0), x;
  }), m = 8;
  var _ = n1(), p = b(h(_), 2);
  ht(p, 17, () => n(g), (x) => x.key, (x, k) => {
    var R = t1(), T = et(R);
    let E;
    var A = h(T);
    let L;
    var K = b(A, 2);
    {
      var O = (re) => {
        var ke = Gg(), qe = h(ke);
        {
          var Ze = (Le) => {
            var V = rn("…");
            S(Le, V);
          }, be = (Le) => {
            var V = Wg(), Ce = h(V);
            B(() => de(Ce, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), S(Le, V);
          };
          $(qe, (Le) => {
            n(k).loading ? Le(Ze) : Le(be, -1);
          });
        }
        B(() => {
          de(ke, "aria-expanded", n(k).expanded), de(ke, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), de(ke, "title", n(k).expanded ? "Close" : "Open");
        }), ee("click", ke, () => v(n(k).key)), S(re, ke);
      }, D = (re) => {
        var ke = Xg();
        S(re, ke);
      };
      $(K, (re) => {
        n(k).deeper ? re(O) : re(D, -1);
      });
    }
    var F = b(K, 2);
    {
      var q = (re) => {
        var ke = Vg(), qe = h(ke);
        B(() => N(qe, n(k).key)), S(re, ke);
      }, X = (re) => {
        var ke = Zg(), qe = h(ke);
        B(() => {
          de(ke, "title", `Show the kept files in ${n(k).key ?? ""}`), N(qe, n(k).name);
        }), ee("click", ke, () => t.onpick(n(k))), S(re, ke);
      };
      $(F, (re) => {
        n(k).depth === 0 ? re(q) : re(X, -1);
      });
    }
    var J = b(F, 2), we = h(J), le = b(J, 2), ge = h(le), te = b(le, 2), Ee = h(te);
    {
      var ve = (re) => {
        var ke = Jg();
        B(() => {
          ke.disabled = o() || n(k).excluded, de(ke, "aria-label", `Exclude ${n(k).name ?? ""}`), de(ke, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), ee("click", ke, () => t.onexclude(n(k))), S(re, ke);
      };
      $(Ee, (re) => {
        n(k).depth > 0 && re(ve);
      });
    }
    var ie = b(T, 2);
    {
      var Se = (re) => {
        var ke = Qg();
        let qe;
        B((Ze) => qe = At(ke, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(re, ke);
      }, W = (re) => {
        var ke = $g();
        let qe;
        var Ze = h(ke);
        B(
          (be, Le, V) => {
            qe = At(ke, "", qe, be), N(Ze, `${Le ?? ""} files directly inside · ${V ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
            }),
            () => dt(n(k).here.paths),
            () => zn(n(k).here.bytes)
          ]
        ), S(re, ke);
      };
      $(ie, (re) => {
        n(k).expanded && n(k).failed ? re(Se) : n(k).expanded && n(k).here && n(k).here.paths > 0 && re(W, 1);
      });
    }
    var fe = b(ie, 2);
    {
      var Ae = (re) => {
        var ke = e1();
        let qe;
        B((Ze) => qe = At(ke, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(re, ke);
      };
      $(fe, (re) => {
        n(k).truncated && re(Ae);
      });
    }
    B(
      (re, ke, qe) => {
        E = Be(T, 1, "row svelte-pucy57", null, E, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), L = At(A, "", L, re), N(we, ke), N(ge, qe);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, m) * 11}px` }),
        () => dt(n(k).paths),
        () => zn(n(k).bytes)
      ]
    ), S(x, R);
  }), S(e, _), kt();
}
Rt(["click"]);
var a1 = /* @__PURE__ */ C('<button title="Back to its default">↺</button>'), s1 = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), o1 = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), l1 = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), i1 = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), c1 = /* @__PURE__ */ C('<li><code class="svelte-1hh0fwb"> </code> </li>'), u1 = /* @__PURE__ */ C(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), d1 = /* @__PURE__ */ C('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function f1(e, t) {
  xt(t, !0);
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
  let c = /* @__PURE__ */ Z(Et(Od())), i = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Et(ec())), v = /* @__PURE__ */ Z(Et(window.innerWidth));
  const f = (q) => n(d) === "light" ? q.light : q.dark, g = (q) => q in Vr ? Vr : Sr, m = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, _ = /* @__PURE__ */ j(() => JSON.stringify(n(c), null, 2));
  Rn(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        w(c, js(JSON.parse(q)), !0);
        return;
      } catch {
      }
    Fo();
  });
  function p(q) {
    w(c, js({ ...n(c), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function x(q) {
    w(c, js(q), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(q) {
    p({ [q]: g(q)[q] });
  }
  function R() {
    w(d, tc(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var E = d1();
  let A;
  var L = h(E), K = b(h(L), 4), O = h(K), D = b(L, 2);
  {
    var F = (q) => {
      var X = u1();
      {
        const Xe = (He, Ne = Dt, Ue = Dt, tt = Dt) => {
          var me = a1();
          let Oe;
          B(() => {
            Oe = Be(me, 1, "undo svelte-1hh0fwb", null, Oe, { idle: !Ue() }), de(me, "aria-label", `Reset ${Ne() ?? ""}`);
          }), ee("click", me, function(...Ye) {
            tt()?.apply(this, Ye);
          }), S(He, me);
        };
        var J = b(h(X), 2);
        ht(J, 17, () => a, Zn, (He, Ne) => {
          var Ue = o1(), tt = h(Ue), me = h(tt), Oe = b(tt, 2), Ye = h(Oe), Ge = b(Oe, 2);
          ht(Ge, 17, () => n(Ne).rows, Zn, (Ve, We) => {
            var at = /* @__PURE__ */ j(() => $r(n(We), 5));
            let mt = () => n(at)[0], vt = () => n(at)[1], lt = () => n(at)[2], wt = () => n(at)[3], St = () => n(at)[4];
            const z = /* @__PURE__ */ j(() => n(c)[mt()] !== g(mt())[mt()]), H = /* @__PURE__ */ j(() => typeof wt() == "function" ? wt()(n(v)) : wt());
            var pe = s1();
            let Re;
            var ze = h(pe), Y = h(ze), se = b(ze, 2), he = b(se, 2), Ie = b(he, 2);
            Xe(Ie, vt, () => n(z), () => () => k(mt())), B(() => {
              Re = Be(pe, 1, "row svelte-1hh0fwb", null, Re, { moved: n(z) }), N(Y, vt()), de(se, "min", lt()), de(se, "max", n(H)), de(se, "step", St()), de(se, "aria-label", vt()), Xr(se, n(c)[mt()]), de(he, "min", lt()), de(he, "max", n(H)), de(he, "step", St()), de(he, "aria-label", `${vt() ?? ""} value`), Xr(he, n(c)[mt()]);
            }), ee("input", se, (G) => p({ [mt()]: Number(G.currentTarget.value) })), ee("input", he, (G) => p({ [mt()]: Number(G.currentTarget.value) })), S(Ve, pe);
          }), B(() => {
            N(me, n(Ne).title), N(Ye, n(Ne).note);
          }), S(He, Ue);
        });
        var we = b(J, 2), le = h(we), ge = b(we, 2), te = h(ge), Ee = b(ge, 2);
        ht(Ee, 17, () => Ld, Zn, (He, Ne) => {
          const Ue = /* @__PURE__ */ j(() => f(n(Ne))), tt = /* @__PURE__ */ j(() => n(c)[n(Ue)]), me = /* @__PURE__ */ j(() => n(Ne).base[n(Ue)]);
          var Oe = i1(), Ye = h(Oe), Ge = h(Ye), Ve = b(Ge), We = h(Ve), at = b(Ye, 2), mt = h(at), vt = b(at, 2);
          ht(vt, 17, () => o, Zn, (z, H) => {
            var pe = /* @__PURE__ */ j(() => $r(n(H), 3));
            let Re = () => n(pe)[0], ze = () => n(pe)[1], Y = () => n(pe)[2];
            const se = /* @__PURE__ */ j(() => n(tt)[Re()] !== n(me)[Re()]);
            var he = l1();
            let Ie;
            var G = h(he), _e = h(G), Me = b(G, 2), Te = b(Me, 2), je = b(Te, 2);
            Xe(je, ze, () => n(se), () => () => p({
              [n(Ue)]: { ...n(tt), [Re()]: n(me)[Re()] }
            })), B(() => {
              Ie = Be(he, 1, "row svelte-1hh0fwb", null, Ie, { moved: n(se) }), N(_e, ze()), de(Me, "max", Y()), de(Me, "step", Y() === 1 ? 0.01 : 1), de(Me, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${ze() ?? ""}`), Xr(Me, n(tt)[Re()]), de(Te, "max", Y()), de(Te, "step", Y() === 1 ? 0.01 : 1), de(Te, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${ze() ?? ""} value`), Xr(Te, n(tt)[Re()]);
            }), ee("input", Me, (Fe) => p({
              [n(Ue)]: {
                ...n(tt),
                [Re()]: Number(Fe.currentTarget.value)
              }
            })), ee("input", Te, (Fe) => p({
              [n(Ue)]: {
                ...n(tt),
                [Re()]: Number(Fe.currentTarget.value)
              }
            })), S(z, he);
          });
          var lt = b(vt, 2);
          let wt;
          var St = h(lt);
          B(
            (z, H) => {
              N(Ge, `${s[n(Ne).dark].title ?? ""} `), N(We, n(d)), N(mt, s[n(Ne).dark].note), wt = At(lt, "", wt, z), N(St, H);
            },
            [
              () => ({ background: m(n(tt)) }),
              () => m(n(tt))
            ]
          ), S(He, Oe);
        });
        var ve = b(Ee, 2), ie = b(h(ve), 4);
        let nt;
        var Se = h(ie), W = h(Se), fe = b(Se, 2);
        Xe(fe, () => "Blur at the edge", () => n(c).blurEdge !== Vr.blurEdge, () => () => k("blurEdge"));
        var Ae = b(ve, 2), re = b(h(Ae), 4);
        ht(re, 21, () => l, Zn, (He, Ne) => {
          var Ue = /* @__PURE__ */ j(() => $r(n(Ne), 2));
          let tt = () => n(Ue)[0], me = () => n(Ue)[1];
          var Oe = c1(), Ye = h(Oe), Ge = h(Ye), Ve = b(Ye);
          B(() => {
            N(Ge, tt()), N(Ve, ` — ${me() ?? ""}`);
          }), S(He, Oe);
        });
        var ke = b(Ae, 2), qe = b(h(ke), 4), Ze = h(qe), be = b(Ze, 2), Le = b(be, 2), V = h(Le), Ce = b(qe, 2);
        B(() => {
          N(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(te, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), nt = Be(ie, 1, "row toggle svelte-1hh0fwb", null, nt, { moved: n(c).blurEdge !== Vr.blurEdge }), fd(W, n(c).blurEdge), N(V, n(u) ? "Copied" : "Copy"), Xr(Ce, n(_));
        }), ee("click", ge, R), ee("change", W, (He) => p({ blurEdge: He.currentTarget.checked })), ee("click", Ze, () => x(Sr)), ee("click", be, () => x(Vr)), ee("click", Le, T);
      }
      S(q, X);
    };
    $(D, (q) => {
      n(i) && q(F);
    });
  }
  B(() => {
    A = Be(E, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(i) }), de(K, "title", n(i) ? "Fold away" : "Open"), N(O, n(i) ? "–" : "+");
  }), Bi("innerWidth", (q) => w(v, q, !0)), ee("click", K, () => w(i, !n(i))), S(e, E), kt();
}
Rt(["click", "input", "change"]);
function Js(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var h1 = /* @__PURE__ */ C('<button><span class="n svelte-1n46o8q"> </span> </button>'), v1 = /* @__PURE__ */ C("<h2> </h2>"), p1 = /* @__PURE__ */ C('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), g1 = /* @__PURE__ */ C('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), m1 = /* @__PURE__ */ C('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), b1 = /* @__PURE__ */ C('<div class="tablehead svelte-1n46o8q"><!></div>'), _1 = /* @__PURE__ */ C('<div class="muted pad svelte-1n46o8q">Loading…</div>'), w1 = /* @__PURE__ */ C("<!> <!> <!>", 1), y1 = /* @__PURE__ */ C('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), x1 = /* @__PURE__ */ C('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), k1 = /* @__PURE__ */ C(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), S1 = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), E1 = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), M1 = /* @__PURE__ */ C('<div class="empty svelte-1n46o8q"><!></div>'), T1 = /* @__PURE__ */ C('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), A1 = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), R1 = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), P1 = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), C1 = /* @__PURE__ */ C('<div class="nothing svelte-1n46o8q"><!></div>'), L1 = /* @__PURE__ */ C('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function O1(e, t) {
  xt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ Z("grid"), s = /* @__PURE__ */ Z(0), o = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ Z(Et([])), c = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), u = /* @__PURE__ */ Z(Et(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ Z(null), v = /* @__PURE__ */ Z(null), f = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z(!1), R = /* @__PURE__ */ Z(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ Z(null), E = /* @__PURE__ */ Z(null), A = /* @__PURE__ */ Z(0), L = /* @__PURE__ */ Z(null), K = /* @__PURE__ */ Z(Et({})), O = /* @__PURE__ */ Z("newest");
  const D = /* @__PURE__ */ j(() => n(O) === "newest" || n(O) === "oldest");
  let F = /* @__PURE__ */ Z(Et(
    Td()
    // "above" their days, "beside" them, or "off"
  )), q = /* @__PURE__ */ Z(Et(Fh())), X = /* @__PURE__ */ Z(Et(
    iv()
    // how large the photographs are drawn, remembered too
  )), J = /* @__PURE__ */ Z(null), we = /* @__PURE__ */ Z(null), le = /* @__PURE__ */ Z(null), ge = /* @__PURE__ */ Z(null), te = /* @__PURE__ */ Z(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ j(() => n(le) ? n(ge) : n(we)), ve = /* @__PURE__ */ j(() => n(le) ? n(te) : n(R));
  let ie = /* @__PURE__ */ Z(null), Se = /* @__PURE__ */ Z(!1), W = /* @__PURE__ */ Z(Et([])), fe = /* @__PURE__ */ Z(null), Ae = null;
  const re = /* @__PURE__ */ j(() => bl[n(s)]), ke = /* @__PURE__ */ j(() => n(re).table !== !1), qe = /* @__PURE__ */ j(() => n(ke) || n(re).tree === !0), Ze = /* @__PURE__ */ j(() => n(re).sheet !== !1 && (n(i) !== null || !n(qe))), be = /* @__PURE__ */ j(() => ({
    sort: n(O),
    ...xl(n(q)),
    ...Object.fromEntries(Object.entries(n(K)).filter(([, M]) => M.length > 0))
  })), Le = /* @__PURE__ */ j(() => n(K).kind?.length ? { kind: n(K).kind } : {}), V = /* @__PURE__ */ j(() => ({
    sort: "oldest",
    day: n(le)?.day,
    ...xl(n(q)),
    ...n(Le)
  })), Ce = /* @__PURE__ */ j(() => n(q).on ? n(q).look : "plain"), Xe = /* @__PURE__ */ j(() => n(W).map((M) => M.key)), nt = /* @__PURE__ */ j(() => zp(n(W))), He = /* @__PURE__ */ j(() => dc(n(q)));
  Tt(() => {
    n(He), Qt(() => {
      w(W, [], !0), n(
        E
        // it would bring back stacks that are gone
      )?.undo && w(E, null);
    });
  }), Tt(() => {
    n(be), Qt(() => {
      w(fe, null);
    });
  });
  const Ne = /* @__PURE__ */ j(() => n(a) === "grid" ? `grid:${JSON.stringify(n(be))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Ue = /* @__PURE__ */ j(() => n(re).rule === !1 || n(u).size === 0 ? [] : n(l).filter((M) => n(u).has(M.key)).map((M) => n(re).toRule(M, n(o))).filter((M) => M && ac(n(v)?.rules ?? [], M) !== "exclude")), tt = /* @__PURE__ */ j(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), me = bd();
  function Oe(M, ne = null) {
    const { text: xe, again: $e } = Nv(M), yt = new Set(n(T)?.retries);
    ne && $e && yt.add(ne), w(T, { text: xe, retries: yt }, !0);
  }
  function Ye() {
    const { retries: M } = n(T);
    w(T, null);
    for (const ne of M) ne();
  }
  async function Ge(M, ne = null) {
    try {
      return n(T)?.retries.size || w(T, null), await M();
    } catch (xe) {
      return Oe(xe, ne), null;
    }
  }
  function Ve(M, { undo: ne = null } = {}) {
    w(E, { text: M, undo: ne }, !0);
  }
  const We = () => n(Ee)?.refresh();
  async function at(M) {
    const ne = await M;
    return n(T)?.retries.has(We) && w(T, null), ne;
  }
  function mt({ error: M, ...ne }) {
    return M && Oe(M, We), ne;
  }
  const vt = _d(
    () => {
      w(p, !0), Ge(async () => {
        const M = n(i), ne = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: xe, value: $e } = await me(() => Ft.counts(M, ne));
        xe || (w(v, $e, !0), w(f, M, !0));
      }).finally(() => {
        w(p, !1);
      });
    },
    220
  );
  async function lt() {
    w(g, "loading");
    const M = await Ge(() => Ft.files());
    w(g, M, !0), w(_, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function wt(M = !1) {
    if (n(a) !== "triage" || !n(ke)) {
      w(l, [], !0);
      return;
    }
    w(k, !0);
    const ne = n(re).name === "source_folder" && n(o) ? { root: n(o) } : {};
    M && (ne.live = "1");
    const xe = await Ge(() => Ft.screen(n(re).name, ne));
    w(l, xe?.rows ?? [], !0), w(k, !1);
  }
  let St = !1;
  Tt(() => {
    n(s), n(a), Qt(() => {
      w(c, null), w(i, null), w(o, null), ze(), n(a) === "triage" && (wt(), vt.now(), St || (St = !0, lt()));
    });
  }), Tt(() => {
    n(o), Qt(() => {
      n(a) === "triage" && (ze(), wt());
    });
  });
  async function z() {
    await Ge(
      async () => {
        w(L, await Ft.facets(), !0);
      },
      z
    );
  }
  Rn(z), Tt(() => {
    if (!n(L)) return;
    const M = n(L).stacking?.levels ?? [];
    Qt(() => {
      const ne = Dh(n(q), M);
      ne !== n(q) && w(q, yl(ne), !0);
    });
  });
  function H(M, ne) {
    w(K, { ...n(K), [M]: ne }, !0);
  }
  function pe(M) {
    if (n(re).sheet !== !1) {
      if (n(re).drill && !n(o)) {
        w(c, M.key, !0), w(
          i,
          {
            ...n(re).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(o, M.key, !0), vt();
        return;
      }
      w(c, M.key, !0), w(
        i,
        {
          ...n(re).toRule(M, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), vt();
    }
  }
  function Re(M, ne, xe) {
    const $e = new Set(n(u)), yt = !$e.has(M.key), vn = xe && n(d) !== null ? n(l).findIndex((Pt) => Pt.key === n(d)) : -1, [yn, Ht] = vn < 0 ? [ne, ne] : vn < ne ? [vn, ne] : [ne, vn];
    for (let Pt = yn; Pt <= Ht; Pt++)
      yt ? $e.add(n(l)[Pt].key) : $e.delete(n(l)[Pt].key);
    w(u, $e, !0), w(d, M.key, !0);
  }
  function ze() {
    w(u, /* @__PURE__ */ new Set(), !0), w(d, null);
  }
  function Y(M) {
    w(i, M, !0), w(
      c,
      null
      // it no longer corresponds to a row
    ), vt();
  }
  function se(M = !1) {
    w(i, null), w(c, null), M && w(o, null), vt.now();
  }
  async function he() {
    w(
      _,
      !0
      // the distinct-content number now says so on its face
    ), Ru(A), await wt(), vt.now();
  }
  async function Ie() {
    if (!n(i)) return;
    w(x, !0);
    const M = n(i).at === "end" ? void 0 : 0, ne = await Ge(() => Ft.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(re).id} ${n(re).title}`
      },
      M
    ));
    w(x, !1), ne && (w(i, null), w(c, null), await he());
  }
  async function G() {
    const M = n(Ue);
    if (!M.length) {
      ze();
      return;
    }
    w(x, !0);
    for (const ne of M)
      if (!await Ge(() => Ft.addRule({
        column: ne.column,
        op: ne.op,
        value: ne.value,
        decision: "exclude",
        note: `screen ${n(re).id} ${n(re).title}`
      }))) break;
    w(x, !1), ze(), w(i, null), w(c, null), await he();
  }
  async function _e(M) {
    if (!M || Bo(n(tt), M)) return;
    w(x, !0);
    const ne = await Ge(() => Ft.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(re).id} ${n(re).title}`
    }));
    w(x, !1), ne && await he();
  }
  const Me = (M) => _e(rc(M.p ?? "")), Te = (M) => _e(M.key);
  async function je(M) {
    w(x, !0), await Ge(() => Ft.deleteRule(M.id)), w(x, !1), await he();
  }
  async function Fe(M, ne) {
    w(x, !0), await Ge(() => Ft.moveRule(M.id, ne)), w(x, !1), await he();
  }
  async function rt() {
    await Ge(async () => {
      w(L, await Ft.facets(), !0);
    });
  }
  async function Qe(M, ne) {
    const xe = await Ge(() => Ft.override(M.s, ne));
    return xe ? (w(_, !0), vt(), xe.decision) : M.o ?? null;
  }
  async function Je(M) {
    if (n(a) !== "grid") return Ft.page(n(i), M);
    const ne = n(Ne), xe = M ? 1e3 : 200, $e = await at(Ft.photos({ limit: xe, ...n(be), ...M || {} }));
    return n(W).length && ne === n(Ne) && w(W, Lp(n(W), $e.photos.map(ha)), !0), $e;
  }
  const Q = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Ke(M, ne, xe, $e = !1) {
    if (n(a) === "grid") {
      if (n(Se) && !n(le)) {
        if ($e && n(fe) !== null) {
          const yt = n(we)?.itemsBetween(n(fe), xe) ?? [];
          w(W, Us(n(W), yt.map(ha), !pt(M)), !0);
        } else
          w(W, zl(n(W), ha(M)), !0);
        w(fe, xe, !0);
        return;
      }
      ot(M, ne, xe);
      return;
    }
    Ge(() => Ft.revealOrigin(M.id));
  }
  function ot(M, ne, xe) {
    w(
      J,
      {
        name: M.k ?? null,
        frames: Q(M),
        cover: M.id,
        origin: ne && Ag(ne),
        prints: ne ? Rg(ne) : /* @__PURE__ */ new Map(),
        at: xe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const pt = (M) => n(W).some((ne) => ne.key === xs(M));
  function Mt(M, ne) {
    Ae = {
      from: n(W),
      adding: M === null || !pt(M)
    }, ne !== null && w(fe, ne, !0);
  }
  function zt(M) {
    w(W, Us(Ae.from, M.map(ha), Ae.adding), !0);
  }
  function jt() {
    Ae = null;
  }
  function Wt() {
    w(W, [], !0), w(fe, null);
  }
  function Gt() {
    const M = n(W);
    Wt(), !(M.length < 2) && Ve("Selection cleared", {
      undo: () => {
        w(Se, !0), w(W, M, !0);
      }
    });
  }
  function qt(M, ne) {
    w(Se, !0), w(W, zl(n(W), ha(M)), !0), w(fe, ne, !0);
  }
  async function Lt(M, ne = !1) {
    const xe = n(Ne), { from: $e, items: yt } = await n(we)?.dayAround(M) ?? { from: M, items: [] };
    !yt.length || xe !== n(Ne) || (w(Se, !0), w(W, Us(n(W), yt.map(ha), ne || !yt.every(pt)), !0), w(fe, $e, !0));
  }
  function tn(M, ne) {
    n(Se) ? Lt(ne) : M && jn({ day: M }, ne);
  }
  const ae = /* @__PURE__ */ j(() => n(J) !== null && Js(n(J).at, -1, n(ve).count, n(ve).exhausted) !== null), Pe = /* @__PURE__ */ j(() => n(J) !== null && Js(n(J).at, 1, n(ve).count, n(ve).exhausted) !== null), De = 120;
  let ct = !1, Nt = 0;
  async function cn(M, ne = !1) {
    const xe = performance.now();
    if (!n(J) || ct || ne && xe - Nt < De) return;
    const $e = Js(n(J).at, M, n(ve).count, n(ve).exhausted);
    if ($e !== null) {
      Nt = xe, ct = !0;
      try {
        const yt = await n(Ee)?.walkTo($e);
        if (!yt || !n(J)) return;
        ot(yt.item, yt.tile, $e), n(J).still = !0;
      } finally {
        ct = !1;
      }
    }
  }
  Tt(() => {
    const M = n(J)?.at;
    if (M === void 0) return;
    const ne = setTimeout(
      () => {
        for (const xe of [M + 1, M - 1]) {
          const $e = xe >= 0 && xe < n(ve).count ? n(Ee)?.tileAt(xe)?.item : null;
          $e && (new Image().src = `/d/${$e.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ne);
  });
  async function _t() {
    const M = n(J)?.at ?? null;
    w(J, null), await Dr(), M !== null && n(Ee)?.focusTile(M);
  }
  function Pn(M) {
    Ge(() => Ft.revealPhoto(M.id));
  }
  let Xt = /* @__PURE__ */ Z(!1);
  async function br(M) {
    if (n(Xt)) return !1;
    w(Xt, !0);
    try {
      return await Ge(async () => (await Ft.fixStack(M), !0)) ? (n(
        le
        // hidden, so it waits until it is shown
      ) && n(we)?.refresh(), await n(Ee)?.refresh(), !0) : !1;
    } finally {
      w(Xt, !1);
    }
  }
  async function Hr(M, ne) {
    const { frames: xe, cover: $e, taken: yt } = n(J), vn = M === "cover" ? Bv(xe, ne) : M === "remove" ? qv(ne) : Hv(xe, yt);
    if (!await br(vn) || (Ve(M === "reset" && xe.length === 1 ? "Put back in its stack" : fn[M]), !n(J))) return;
    const yn = M === "remove" ? xe.filter((lr) => lr.id !== ne.id) : xe, Ht = M === "cover" ? ne : yn.find((lr) => lr.id === $e) ?? yn[0], Pt = await n(Ee)?.indexOf(Ht.id) ?? -1;
    if (!n(J)) return;
    if (Pt < 0) {
      w(J, null);
      return;
    }
    const { item: xn, tile: Lr } = n(Ee).tileAt(Pt);
    ot(xn, Lr, Pt), n(J).still = !0, n(J).taken = M === "remove" ? [...yt, ne.s] : M === "reset" ? [] : yt;
  }
  const fn = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Vt() {
    const [M] = n(W)[0].ids, { photos: ne } = n(nt);
    if (!await br(Dv(n(W)))) return;
    Wt(), Ve(`Stacked ${dt(ne)} photos`);
    const xe = await n(we)?.indexOf(M) ?? -1;
    xe >= 0 && n(we).flash(xe);
  }
  function In(M, ne, xe, $e, yt) {
    w(ie, { item: M, tile: ne, at: xe, x: $e, y: yt }, !0);
  }
  function ar() {
    const M = n(ie)?.at ?? null;
    w(ie, null), M !== null && n(Ee)?.focusTile(M);
  }
  function sr({ item: M, tile: ne, at: xe }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => ot(M, ne, xe)
      },
      ...n(le) ? [] : [
        {
          label: "Same day",
          run: () => jn({ photo: M.id }, xe)
        }
      ],
      { label: "Show in folder", run: () => Pn(M) },
      ...n(le) ? [] : [
        {
          label: pt(M) ? "Deselect" : "Select",
          run: () => qt(M, xe)
        }
      ],
      ...n(Se) && !n(le) && n(D) && n(F) !== "off" ? [{ label: "Select whole day", run: () => Lt(xe, !0) }] : []
    ];
  }
  const ia = (M) => Ft.day({ photo: M, ...n(Le) }).catch(() => null), Pr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Cn(M, ne) {
    const xe = await Ge(() => Ft.day({ ...M, ...n(Le) }), ne);
    return xe && !xe.day && Ve("That photo has no date, so it is not in any day"), xe?.day ? xe : null;
  }
  let wn = null;
  async function jn(M, ne) {
    const xe = await Cn(M, () => jn(M, ne));
    if (!xe || n(le)) return;
    const $e = M.photo ?? null;
    w(J, null), wn = ne, n(
      we
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: $e, entered: !0 }, "", Pr(xe.day)), w(le, { ...xe, photo: $e }, !0);
  }
  async function Aa(M) {
    const ne = await Cn({ day: M }, () => Aa(M));
    !ne || !n(le) || (history.replaceState({ ...history.state, photo: null }, "", Pr(ne.day)), w(le, { ...ne, photo: null }, !0));
  }
  function ca() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Pr(null)), Za();
  }
  async function Za() {
    w(J, null), w(ie, null), n(le) && (w(le, null), await Dr(), wn !== null && n(we)?.flash(wn), wn = null);
  }
  async function ua() {
    const M = new URLSearchParams(location.search).get("day"), ne = M ? await Cn({ day: M }, ua) : null;
    if (!ne) {
      Za();
      return;
    }
    w(J, null), w(ie, null), w(le, { ...ne, photo: history.state?.photo ?? null }, !0);
  }
  Rn(ua), Tt(() => {
    const M = n(le)?.photo, ne = n(ge);
    !M || !ne || Qt(async () => {
      const xe = await ne.indexOf(M);
      xe < 0 || n(le)?.photo !== M || (await ne.walkTo(xe), ne.flash(xe));
    });
  });
  const Ja = (M) => at(Ft.photos({ limit: 500, ...n(V), ...M || {} }));
  async function y() {
    const { photos: M } = n(nt);
    try {
      await navigator.clipboard.writeText(Ip(
        {
          stacking: n(q),
          sort: n(O),
          filters: n(K)
        },
        n(W)
      )), Ve(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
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
  function P(M) {
    M.key !== "Escape" || n(a) !== "grid" || n(J) || n(ie) || document.querySelector(".popover") || (n(le) ? ca() : n(W).length ? Gt() : w(Se, !1));
  }
  Tt(() => {
    document.title = n(le) ? `${Ir(n(le).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var I = L1();
  Ct("popstate", dn, ua), Ct("keydown", dn, P, !0);
  var U = et(I);
  {
    var oe = (M) => {
      {
        let ne = /* @__PURE__ */ j(() => n(D) ? n(F) : null), xe = /* @__PURE__ */ j(() => n(q).on && n(W).length > 1 ? Vt : null);
        Lv(M, {
          get facets() {
            return n(L);
          },
          get filters() {
            return n(K);
          },
          get sort() {
            return n(O);
          },
          get dates() {
            return n(ne);
          },
          get stacking() {
            return n(q);
          },
          get total() {
            return n(ve).total;
          },
          get tiles() {
            return n(ve).tiles;
          },
          get stacked() {
            return n(ve).stacked;
          },
          get loading() {
            return n(ve).loading;
          },
          get day() {
            return n(le);
          },
          onday: Aa,
          onleaveday: ca,
          get selecting() {
            return n(Se);
          },
          get selectedTally() {
            return n(nt);
          },
          onfilter: H,
          onsort: ($e) => w(O, $e, !0),
          ondates: ($e) => w(F, Ad($e), !0),
          onstack: ($e) => w(q, yl($e), !0),
          get size() {
            return n(X);
          },
          onzoom: ($e) => w(X, cv($e), !0),
          onclear: () => w(K, {}, !0),
          onselecting: ($e) => {
            w(Se, $e, !0), $e || Gt();
          },
          oncopy: y,
          get onstackthese() {
            return n(xe);
          },
          get fixing() {
            return n(Xt);
          },
          ondeselect: Gt,
          ontriage: () => w(a, "triage")
        });
      }
    };
    $(U, (M) => {
      n(a) === "grid" && M(oe);
    });
  }
  var ce = b(U, 2);
  {
    var ye = (M) => {
      f1(M, {});
    };
    $(ce, (M) => {
      r && M(ye);
    });
  }
  var st = b(ce, 2);
  let gt;
  var Ot = h(st);
  {
    var hn = (M) => {
      var ne = y1(), xe = h(ne), $e = b(xe, 4);
      ht($e, 21, () => bl, Zn, (Ut, kn, ir) => {
        var It = h1();
        let Sn;
        var Wn = h(It), _r = h(Wn), nn = b(Wn, 1, !0);
        B(() => {
          Sn = Be(It, 1, "nav svelte-1n46o8q", null, Sn, { on: ir === n(s) }), de(It, "aria-current", ir === n(s) ? "page" : void 0), N(_r, n(kn).id), N(nn, n(kn).title);
        }), ee("click", It, () => w(s, ir, !0)), S(Ut, It);
      });
      var yt = b($e, 2);
      {
        var vn = (Ut) => {
          var kn = v1(), ir = h(kn);
          B(() => N(ir, n(re).picker)), S(Ut, kn);
        };
        $(yt, (Ut) => {
          n(re).picker && Ut(vn);
        });
      }
      var yn = b(yt, 2);
      {
        var Ht = (Ut) => {
          var kn = w1(), ir = et(kn);
          {
            var It = (nn) => {
              var gn = b1(), mn = h(gn);
              {
                var Gn = (ur) => {
                  var dr = p1(), bn = et(dr), fr = /* @__PURE__ */ j(() => se.bind(null, !0)), Ra = b(bn, 2), Pa = h(Ra);
                  B(() => N(Pa, `in ${n(o) ?? ""}`)), ee("click", bn, function(...Ca) {
                    n(fr)?.apply(this, Ca);
                  }), S(ur, dr);
                }, cr = (ur) => {
                  var dr = m1(), bn = et(dr), fr = h(bn), Ra = b(bn, 2);
                  {
                    var Pa = (Ca) => {
                      var wc = g1();
                      S(Ca, wc);
                    };
                    $(Ra, (Ca) => {
                      n(l)[0]?.scope === "whole inventory" && Ca(Pa);
                    });
                  }
                  B(() => N(fr, n(re).relive)), ee("click", bn, () => wt(!0)), S(ur, dr);
                };
                $(mn, (ur) => {
                  n(re).drill && n(o) ? ur(Gn) : ur(cr, -1);
                });
              }
              S(nn, gn);
            };
            $(ir, (nn) => {
              (n(re).drill && n(o) || n(re).relive) && nn(It);
            });
          }
          var Sn = b(ir, 2);
          {
            var Wn = (nn) => {
              var gn = _1();
              S(nn, gn);
            };
            $(Sn, (nn) => {
              n(k) && nn(Wn);
            });
          }
          var _r = b(Sn, 2);
          {
            let nn = /* @__PURE__ */ j(() => n(v)?.rules ?? []);
            qg(_r, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(re);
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
              onpick: pe,
              oncheck: Re
            });
          }
          S(Ut, kn);
        };
        $(yn, (Ut) => {
          n(ke) && Ut(Ht);
        });
      }
      var Pt = b(yn, 2);
      {
        var xn = (Ut) => {
          r1(Ut, {
            get root() {
              return Ea;
            },
            get version() {
              return n(A);
            },
            get excludedDirs() {
              return n(tt);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (kn) => Ge(() => Ft.tree(kn)),
            onpick: pe,
            onexclude: Te
          });
        };
        $(Pt, (Ut) => {
          n(re).tree && Ut(xn);
        });
      }
      var Lr = b(Pt, 2);
      {
        let Ut = /* @__PURE__ */ j(() => n(v)?.rules ?? []), kn = /* @__PURE__ */ j(() => n(v)?.unmatched ?? null);
        Cp(Lr, {
          get rules() {
            return n(Ut);
          },
          get unmatched() {
            return n(kn);
          },
          get busy() {
            return n(x);
          },
          ondelete: je,
          onmove: Fe
        });
      }
      var lr = b(Lr, 2);
      xp(lr, { oncomplete: rt }), ee("click", xe, () => w(a, "grid")), S(M, ne);
    };
    $(Ot, (M) => {
      n(a) === "triage" && M(hn);
    });
  }
  var or = b(Ot, 2), Yr = h(or);
  {
    var un = (M) => {
      var ne = T1(), xe = et(ne), $e = h(xe), yt = b(xe, 2), vn = h(yt), yn = b(yt, 2);
      Eh(yn, {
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
        onfiles: lt
      });
      var Ht = b(yn, 2);
      {
        var Pt = (It) => {
          dp(It, {});
        };
        $(Ht, (It) => {
          n(re).name === "dimensions" && It(Pt);
        });
      }
      var xn = b(Ht, 2);
      {
        var Lr = (It) => {
          var Sn = x1(), Wn = h(Sn), _r = h(Wn), nn = b(Wn, 2), gn = h(nn);
          {
            var mn = (bn) => {
              var fr = rn("Already excluded.");
              S(bn, fr);
            }, Gn = (bn) => {
              var fr = rn();
              B(
                (Ra, Pa) => N(fr, `Saves ${Ra ?? ""} exclude ${n(Ue).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Pa ?? ""}`),
                [
                  () => dt(n(Ue).length),
                  () => n(Ue).length < n(u).size ? ` ${dt(n(u).size - n(Ue).length)} already excluded.` : ""
                ]
              ), S(bn, fr);
            };
            $(gn, (bn) => {
              n(Ue).length ? bn(Gn, -1) : bn(mn);
            });
          }
          var cr = b(nn, 2), ur = h(cr), dr = b(cr, 2);
          B(
            (bn, fr) => {
              N(_r, `${bn ?? ""} ticked`), cr.disabled = n(x) || !n(Ue).length, N(ur, fr), dr.disabled = n(x);
            },
            [
              () => dt(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${dt(n(Ue).length)}`
            ]
          ), ee("click", cr, G), ee("click", dr, ze), S(It, Sn);
        };
        $(xn, (It) => {
          n(u).size && It(Lr);
        });
      }
      var lr = b(xn, 2);
      {
        let It = /* @__PURE__ */ j(() => n(f) === n(i) ? n(v) : null);
        Mp(lr, {
          get candidate() {
            return n(i);
          },
          get screen() {
            return n(re);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(It);
          },
          get busy() {
            return n(p);
          },
          onedit: Y,
          onconfirm: Ie,
          onclear: se
        });
      }
      var Ut = b(lr, 2);
      {
        var kn = (It) => {
          var Sn = k1(), Wn = h(Sn), _r = h(Wn);
          {
            var nn = (mn) => {
              var Gn = rn("No kept files match.");
              S(mn, Gn);
            }, gn = (mn) => {
              var Gn = rn();
              B((cr) => N(Gn, `${cr ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => dt(n(R).total ?? n(R).count)]), S(mn, Gn);
            };
            $(_r, (mn) => {
              n(R).exhausted && !n(R).count ? mn(nn) : mn(gn, -1);
            });
          }
          S(It, Sn);
        }, ir = (It) => {
          var Sn = M1(), Wn = h(Sn);
          {
            var _r = (gn) => {
              var mn = S1();
              S(gn, mn);
            }, nn = (gn) => {
              var mn = E1(), Gn = et(mn), cr = h(Gn), ur = b(Gn, 2), dr = h(ur);
              B(() => {
                N(cr, `${n(re).prompt ?? ""} on the left`), N(dr, `Its files appear here${n(re).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), S(gn, mn);
            };
            $(Wn, (gn) => {
              n(re).sheet === !1 ? gn(_r) : gn(nn, -1);
            });
          }
          S(It, Sn);
        };
        $(Ut, (It) => {
          n(Ze) ? It(kn) : It(ir, -1);
        });
      }
      B(() => {
        N($e, n(re).title), N(vn, n(re).blurb);
      }), S(M, ne);
    };
    $(Yr, (M) => {
      n(a) === "triage" && M(un);
    });
  }
  var it = b(Yr, 2);
  {
    var Zt = (M) => {
      var ne = er(), xe = et(ne);
      io(xe, () => n(a), ($e) => {
        {
          let yt = /* @__PURE__ */ j(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), vn = /* @__PURE__ */ j(() => n(a) === "triage"), yn = /* @__PURE__ */ j(() => n(a) === "grid" && n(Se)), Ht = /* @__PURE__ */ j(() => n(a) === "grid" ? n(Ce) : "plain"), Pt = /* @__PURE__ */ j(() => n(a) === "grid" ? n(X) : void 0), xn = /* @__PURE__ */ j(() => !n(le)), Lr = /* @__PURE__ */ j(() => n(a) === "grid" && n(D) ? n(O) : null), lr = /* @__PURE__ */ j(() => n(a) === "grid" ? In : null);
          An(
            Vl($e, {
              get key() {
                return n(Ne);
              },
              fetchPage: Je,
              get total() {
                return n(yt);
              },
              get triage() {
                return n(vn);
              },
              get excludedDirs() {
                return n(tt);
              },
              get selecting() {
                return n(yn);
              },
              get selectedKeys() {
                return n(Xe);
              },
              get look() {
                return n(Ht);
              },
              get tall() {
                return n(Pt);
              },
              get active() {
                return n(xn);
              },
              get dated() {
                return n(Lr);
              },
              get dates() {
                return n(F);
              },
              onDay: tn,
              get onMenu() {
                return n(lr);
              },
              onActivate: Ke,
              onOverride: Qe,
              onExcludeFolder: Me,
              onSweepStart: Mt,
              onSweepMove: zt,
              onSweepEnd: jt,
              onState: (Ut) => w(R, { ...n(R), ...mt(Ut) }, !0)
            }),
            (Ut) => w(we, Ut, !0),
            () => n(we)
          );
        }
      }), S(M, ne);
    };
    $(it, (M) => {
      (n(Ze) || n(a) === "grid") && M(Zt);
    });
  }
  var Cr = b(it, 2);
  {
    var Kr = (M) => {
      var ne = C1(), xe = h(ne);
      {
        var $e = (Ht) => {
          var Pt = A1(), xn = b(et(Pt), 2);
          ee("click", xn, ca), S(Ht, Pt);
        }, yt = (Ht) => {
          var Pt = R1(), xn = b(et(Pt), 2);
          ee("click", xn, () => w(K, {}, !0)), S(Ht, Pt);
        }, vn = /* @__PURE__ */ j(() => Object.values(n(K)).some((Ht) => Ht.length)), yn = (Ht) => {
          var Pt = P1(), xn = b(et(Pt), 2);
          ee("click", xn, () => location.assign("/add")), S(Ht, Pt);
        };
        $(xe, (Ht) => {
          n(le) ? Ht($e) : n(vn) ? Ht(yt, 1) : Ht(yn, -1);
        });
      }
      S(M, ne);
    };
    $(Cr, (M) => {
      n(a) === "grid" && n(ve).total === 0 && !n(ve).loading && M(Kr);
    });
  }
  var hc = b(Cr, 2);
  {
    var vc = (M) => {
      {
        let ne = /* @__PURE__ */ j(() => JSON.stringify(n(V)));
        An(
          Vl(M, {
            get key() {
              return n(ne);
            },
            fetchPage: Ja,
            get look() {
              return n(Ce);
            },
            get tall() {
              return n(X);
            },
            onMenu: In,
            onActivate: Ke,
            onState: (xe) => w(te, { ...n(te), ...mt(xe) }, !0)
          }),
          (xe) => w(ge, xe, !0),
          () => n(ge)
        );
      }
    };
    $(hc, (M) => {
      n(le) && M(vc);
    });
  }
  var Ko = b(st, 2);
  {
    var pc = (M) => {
      {
        let ne = /* @__PURE__ */ j(() => n(le) ? null : (xe) => jn({ photo: xe }, n(J).at));
        op(M, {
          get frames() {
            return n(J).frames;
          },
          get cover() {
            return n(J).cover;
          },
          get origin() {
            return n(J).origin;
          },
          get prints() {
            return n(J).prints;
          },
          get name() {
            return n(J).name;
          },
          get still() {
            return n(J).still;
          },
          get fixing() {
            return n(Xt);
          },
          onfix: Hr,
          caption: ia,
          get onsameday() {
            return n(ne);
          },
          get back() {
            return n(ae);
          },
          get forward() {
            return n(Pe);
          },
          onstep: cn,
          onreveal: Pn,
          onclose: _t
        });
      }
    };
    $(Ko, (M) => {
      n(J) && M(pc);
    });
  }
  var Uo = b(Ko, 2);
  {
    var gc = (M) => {
      {
        let ne = /* @__PURE__ */ j(() => sr(n(ie)));
        Wi(M, {
          get x() {
            return n(ie).x;
          },
          get y() {
            return n(ie).y;
          },
          get items() {
            return n(ne);
          },
          onclose: ar
        });
      }
    };
    $(Uo, (M) => {
      n(ie) && M(gc);
    });
  }
  var Wo = b(Uo, 2);
  let Go;
  var Xo = h(Wo);
  {
    var mc = (M) => {
      {
        let ne = /* @__PURE__ */ j(() => n(T)?.text), xe = /* @__PURE__ */ j(() => n(T)?.retries.size ? { label: "Try again", run: Ye } : null);
        Zl(M, {
          error: !0,
          get text() {
            return n(ne);
          },
          get action() {
            return n(xe);
          },
          onclose: () => w(T, null)
        });
      }
    };
    $(Xo, (M) => {
      n(T) && M(mc);
    });
  }
  var bc = b(Xo, 2);
  {
    var _c = (M) => {
      var ne = er(), xe = et(ne);
      io(xe, () => n(E), ($e) => {
        {
          let yt = /* @__PURE__ */ j(() => n(E)?.text), vn = /* @__PURE__ */ j(() => n(E)?.undo ? { label: "Undo", run: n(E).undo } : null);
          Zl($e, {
            get text() {
              return n(yt);
            },
            get action() {
              return n(vn);
            },
            onclose: () => w(E, null)
          });
        }
      }), S(M, ne);
    };
    $(bc, (M) => {
      n(E) && M(_c);
    });
  }
  B(() => {
    gt = Be(st, 1, "shell", null, gt, { bare: n(a) === "grid" }), Go = Be(Wo, 1, "status", null, Go, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(J) || n(Se) && !n(le))
    });
  }), S(e, I), kt();
}
Rt(["click"]);
xf();
Fo();
Xu(location.pathname === "/add" ? wh : O1, { target: document.getElementById("app") });
