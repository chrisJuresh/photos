var Co = Array.isArray, qc = Array.prototype.indexOf, ms = Array.prototype.includes, Ps = Array.from, Hc = Object.defineProperty, ya = Object.getOwnPropertyDescriptor, Yc = Object.getOwnPropertyDescriptors, Kc = Object.prototype, Uc = Array.prototype, di = Object.getPrototypeOf, ol = Object.isExtensible;
function Wc(t) {
  return typeof t == "function";
}
const St = () => {
};
function Gc(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function fi() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function Lo(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function ea(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const fn = 2, Sa = 4, Cs = 8, hi = 1 << 24, Yn = 16, Un = 32, Er = 64, so = 128, Kn = 512, rn = 1024, an = 2048, rr = 4096, Mn = 8192, On = 16384, ia = 32768, oo = 1 << 25, Tr = 65536, _s = 1 << 17, Vc = 1 << 18, za = 1 << 19, Xc = 1 << 20, hr = 1 << 25, sa = 65536, bs = 1 << 21, xa = 1 << 22, jr = 1 << 23, ta = Symbol("$state"), Zc = Symbol("legacy props"), Jc = Symbol(""), vi = Symbol("attributes"), lo = Symbol("class"), io = Symbol("style"), co = Symbol("text"), ds = Symbol("form reset"), Za = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Qc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function $c(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function eu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function tu(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function nu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ru() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function au(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function su() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ou(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function lu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function iu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function cu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function uu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const du = 1, fu = 2, pi = 4, hu = 8, vu = 16, pu = 1, gu = 4, mu = 8, _u = 16, bu = 1, wu = 2, yu = 4, gi = 1, xu = 2, tn = Symbol("uninitialized"), ku = "http://www.w3.org/1999/xhtml";
function Su() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Mu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Eu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function mi(t) {
  return t === this.v;
}
function Tu(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function _i(t) {
  return !Tu(t, this.v);
}
let gn = null;
function Ma(t) {
  gn = t;
}
function Mt(t, e = !1, r) {
  gn = {
    p: gn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      pt
    ),
    l: null
  };
}
function Et(t) {
  var e = (
    /** @type {ComponentContext} */
    gn
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      ji(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, gn = e.p, t ?? /** @type {T} */
  {};
}
function bi() {
  return !0;
}
let Jr = [];
function wi() {
  var t = Jr;
  Jr = [], Gc(t);
}
function $n(t) {
  if (Jr.length === 0 && !Ka) {
    var e = Jr;
    queueMicrotask(() => {
      e === Jr && wi();
    });
  }
  Jr.push(t);
}
function Au() {
  for (; Jr.length > 0; )
    wi();
}
function yi(t) {
  var e = pt;
  if (e === null)
    return wt.f |= jr, t;
  if ((e.f & ia) === 0 && (e.f & Sa) === 0)
    throw t;
  Fr(t, e);
}
function Fr(t, e) {
  if (!(e !== null && (e.f & On) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & so) !== 0) {
        if ((e.f & ia) === 0)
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
const Ru = -7169;
function Ut(t, e) {
  t.f = t.f & Ru | e;
}
function Oo(t) {
  (t.f & Kn) !== 0 || t.deps === null ? Ut(t, rn) : Ut(t, rr);
}
function xi(t) {
  if (t !== null)
    for (const e of t)
      (e.f & fn) === 0 || (e.f & sa) === 0 || (e.f ^= sa, xi(
        /** @type {Derived} */
        e.deps
      ));
}
function ki(t, e, r) {
  (t.f & an) !== 0 ? e.add(t) : (t.f & rr) !== 0 && r.add(t), xi(t.deps), Ut(t, rn);
}
let as = !1;
function zu(t) {
  var e = as;
  try {
    return as = !1, [t(), as];
  } finally {
    as = e;
  }
}
function Si(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, $n(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let ll = !1;
function Pu() {
  ll || (ll = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[ds]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Cu(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  $a(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function gr(t) {
  var e = wt, r = pt;
  Wn(null), pr(null);
  try {
    return t();
  } finally {
    Wn(e), pr(r);
  }
}
function Lu(t, e, r, a = r) {
  t.addEventListener(e, () => gr(r));
  const s = (
    /** @type {any} */
    t[ds]
  );
  s ? t[ds] = () => {
    s(), a(!0);
  } : t[ds] = () => a(!0), Pu();
}
function Mi(t) {
  let e = 0, r = oa(0), a;
  return () => {
    jo() && (n(r), Ls(() => (e === 0 && (a = nn(() => t(() => Ua(r)))), e += 1, () => {
      $n(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, Ua(r));
      });
    })));
  };
}
var Ou = Tr | za;
function Nu(t, e, r, a) {
  new Iu(t, e, r, a);
}
class Iu {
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
  #_ = Mi(() => (this.#d = oa(this.#p), () => {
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
        pt
      );
      l.b = this, l.f |= so, a(o);
    }, this.parent = /** @type {Effect} */
    pt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ca(() => {
      this.#h();
    }, Ou);
  }
  #m() {
    try {
      this.#o = qn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(e);
    $n(s), r && (this.#i = qn(() => {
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
        Eu();
        return;
      }
      r = !0, a && uu(), this.#i !== null && ra(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        Fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#r = qn(() => e(this.#e)), $n(() => {
      var r = this.#s = document.createDocumentFragment(), a = kr();
      r.append(a), this.#o = this.#v(() => qn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        vt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = qn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Bo(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = qn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          vt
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
    ki(e, this.#f, this.#g);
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
  #v(e) {
    var r = pt, a = wt, s = gn;
    pr(this.#a), Wn(this.#a), Ma(this.#a.ctx);
    try {
      return Dr.ensure(), e();
    } catch (o) {
      return yi(o), null;
    } finally {
      pr(r), Wn(a), Ma(s);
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
    this.#c += e, this.#c === 0 && (this.#w(r), this.#r && ra(this.#r, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#p += e, !(!this.#d || this.#u) && (this.#u = !0, $n(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    vt?.is_fork ? (this.#o && vt.skip_effect(this.#o), this.#r && vt.skip_effect(this.#r), this.#i && vt.skip_effect(this.#i), vt.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (Pn(this.#o), this.#o = null), this.#r && (Pn(this.#r), this.#r = null), this.#i && (Pn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return qn(() => {
            var c = (
              /** @type {Effect} */
              pt
            );
            c.b = this, c.f |= so, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Fr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    $n(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        Fr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Fr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Fu(t, e, r, a) {
  const s = Wa;
  var o = t.filter((p) => !p.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    pt
  ), i = ju(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((c.f & On) === 0) {
      i();
      try {
        a([...l, ...p]);
      } catch (b) {
        Fr(b, c);
      }
      ws();
    }
  }
  var v = Ei();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((p) => /* @__PURE__ */ Du(p))).then(d).catch((p) => Fr(p, c)).finally(v);
  }
  u ? u.then(() => {
    i(), f(), ws();
  }) : f();
}
function ju() {
  var t = (
    /** @type {Effect} */
    pt
  ), e = wt, r = gn, a = (
    /** @type {Batch} */
    vt
  );
  return function(o = !0) {
    pr(t), Wn(e), Ma(r), o && (t.f & On) === 0 && (a?.activate(), a?.apply());
  };
}
function ws(t = !0) {
  pr(null), Wn(null), Ma(null), t && vt?.deactivate();
}
function Ei() {
  var t = (
    /** @type {Effect} */
    pt
  ), e = t.b, r = (
    /** @type {Batch} */
    vt
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function Wa(t) {
  var e = fn | an;
  return pt !== null && (pt.f |= za), {
    ctx: gn,
    deps: null,
    effects: null,
    equals: mi,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      tn
    ),
    wv: 0,
    parent: pt,
    ac: null
  };
}
const Da = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Du(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    pt
  );
  a === null && eu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    tn
  ), l = !wt, c = /* @__PURE__ */ new Set();
  return td(() => {
    var i = (
      /** @type {Effect} */
      pt
    ), u = fi();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (p) => {
        p !== Za && u.reject(p);
      }).finally(ws);
    } catch (p) {
      u.reject(p), ws();
    }
    var d = (
      /** @type {Batch} */
      vt
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var v = Ei();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Da);
      else
        for (const p of c.values())
          p.reject(Da);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const f = (p, b = void 0) => {
      v?.(), c.delete(u), b !== Da && (d.activate(), b ? (o.f |= jr, Ea(o, b)) : ((o.f & jr) !== 0 && (o.f ^= jr), Ea(o, p)), d.deactivate());
    };
    u.promise.then(f, (p) => f(null, p || "unknown"));
  }), $a(() => {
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
function I(t) {
  const e = /* @__PURE__ */ Wa(t);
  return Yi(e), e;
}
// @__NO_SIDE_EFFECTS__
function Ja(t) {
  const e = /* @__PURE__ */ Wa(t);
  return e.equals = _i, e;
}
function Bu(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      Pn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function No(t) {
  var e, r = pt, a = t.parent;
  if (!Ar && a !== null && t.v !== tn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (On | Mn)) !== 0)
    return Su(), t.v;
  pr(a);
  try {
    t.f &= ~sa, Bu(t), e = Gi(t);
  } finally {
    pr(r);
  }
  return e;
}
function Ti(t) {
  var e = No(t);
  if (!t.equals(e) && (t.wv = Ui(), (!vt?.is_fork || t.deps === null) && (vt !== null ? (vt.capture(t, e, !0), uo?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Ut(t, rn);
    return;
  }
  Ar || (er !== null ? (jo() || vt?.is_fork) && er.set(t, e) : Oo(t));
}
function qu(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && gr(() => {
        e.ac.abort(Za), e.ac = null;
      }), e.fn !== null && (e.teardown = St), Ga(e, 0), Do(e));
}
function Ai(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Ta(e);
}
let Ds = null, va = null, vt = null, uo = null, er = null, fo = null, Ka = !1, Bs = !1, ba = null, fs = null;
var il = 0;
let Hu = 1;
class Dr {
  id = Hu++;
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
    va === null ? Ds = va = this : (va.#t = this, this.#n = va), va = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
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
        Ut(s, an), r(s);
      for (s of a.m)
        Ut(s, rr), r(s);
    }
    this.#g.add(e);
  }
  #m() {
    this.#e = !0, il++ > 1e3 && (this.#v(), Ku());
    for (const i of this.#c)
      this.#u.delete(i), Ut(i, an), this.schedule(i);
    for (const i of this.#u)
      Ut(i, rr), this.schedule(i);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = ba = [], a = [], s = fs = [];
    for (const i of e)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Pi(i), this.#_() || this.discard(), u;
      }
    if (vt = null, s.length > 0) {
      var o = Dr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ba = null, fs = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        zi(i, u);
      s.length > 0 && /** @type {unknown} */
      vt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), uo = this, cl(a), cl(r), uo = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      vt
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
  #y(e, r, a) {
    e.f ^= rn;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Er)) !== 0, c = l && (o & rn) !== 0, i = c || (o & Mn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= rn : (o & Sa) !== 0 ? r.push(s) : es(s) && ((o & Yn) !== 0 && this.#u.add(s), Ta(s));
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
    for (var e = this.#n; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#n;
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
      if (s !== null && !((a.f & fn) !== 0 && (a.f & (an | rr)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & fn) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (xa | Yn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Ut(l, an), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#v(), vt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var r = 0; r < e.length; r += 1)
      ki(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== tn && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & jr) === 0 && (this.current.set(e, [r, a]), er?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    vt = this;
  }
  deactivate() {
    vt = null, er = null;
  }
  flush() {
    try {
      Bs = !0, vt = this, this.#m();
    } finally {
      il = 0, fo = null, ba = null, fs = null, Bs = !1, vt = null, er = null, na.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(Da);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#p.push(e);
  }
  #w() {
    for (let v = Ds; v !== null; v = v.#t) {
      var e = v.id < this.id, r = [];
      for (const [f, [p, b]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (e && p !== a)
            v.current.set(f, [p, b]);
          else
            continue;
        }
        r.push(f);
      }
      if (e)
        for (const [f, p] of this.async_deriveds) {
          const b = v.async_deriveds.get(f);
          b && p.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...v.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        v.current.get(f)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          e && v.discard();
        else if (r.length > 0) {
          if (e)
            for (const f of this.#g)
              v.unskip_effect(f, (p) => {
                (p.f & (Yn | xa)) !== 0 ? v.schedule(p) : v.#h([p]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Ri(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, p]) => {
            const b = this.current.get(f);
            return b ? b[0] !== p[0] || b[1] !== p[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#p)
              (f.f & (On | Mn | _s)) === 0 && Io(f, u, c) && ((f.f & (xa | Yn)) !== 0 ? (Ut(f, an), v.schedule(f)) : v.#c.add(f));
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
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, $n(() => {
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
    return (this.#i ??= fi()).promise;
  }
  static ensure() {
    if (vt === null) {
      const e = vt = new Dr();
      !Bs && !Ka && $n(() => {
        e.#e || e.flush();
      });
    }
    return vt;
  }
  apply() {
    {
      er = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (fo = e, e.b?.is_pending && (e.f & (Sa | Cs | hi)) !== 0 && (e.f & ia) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ba !== null && r === pt && (wt === null || (wt.f & fn) === 0))
        return;
      if ((a & (Er | Un)) !== 0) {
        if ((a & rn) === 0)
          return;
        r.f ^= rn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var e = this.#n, r = this.#t;
      e === null ? Ds = r : e.#t = r, r === null ? va = e : r.#n = e, this.linked = !1;
    }
  }
}
function Yu(t) {
  var e = Ka;
  Ka = !0;
  try {
    for (var r; ; ) {
      if (Au(), vt === null)
        return (
          /** @type {T} */
          r
        );
      vt.flush();
    }
  } finally {
    Ka = e;
  }
}
function Ku() {
  try {
    su();
  } catch (t) {
    Fr(t, fo);
  }
}
let br = null;
function cl(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (On | Mn)) === 0 && es(a) && (br = /* @__PURE__ */ new Set(), Ta(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Bi(a), br?.size > 0)) {
        na.clear();
        for (const s of br) {
          if ((s.f & (On | Mn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            br.has(l) && (br.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (On | Mn)) === 0 && Ta(i);
          }
        }
        br.clear();
      }
    }
    br = null;
  }
}
function Ri(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & fn) !== 0 ? Ri(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (xa | Yn)) !== 0 && (o & an) === 0 && Io(s, e, a) && (Ut(s, an), Fo(
        /** @type {Effect} */
        s
      ));
    }
}
function Io(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (ms.call(e, s))
        return !0;
      if ((s.f & fn) !== 0 && Io(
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
function Fo(t) {
  vt.schedule(t);
}
function zi(t, e) {
  if (!((t.f & Un) !== 0 && (t.f & rn) !== 0)) {
    (t.f & an) !== 0 ? e.d.push(t) : (t.f & rr) !== 0 && e.m.push(t), Ut(t, rn);
    for (var r = t.first; r !== null; )
      zi(r, e), r = r.next;
  }
}
function Pi(t) {
  Ut(t, rn);
  for (var e = t.first; e !== null; )
    Pi(e), e = e.next;
}
let ys = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let Ci = !1;
function oa(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: mi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(t, e) {
  const r = oa(t);
  return Yi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Uu(t, e = !1, r = !0) {
  const a = oa(t);
  return e || (a.equals = _i), a;
}
function w(t, e, r = !1) {
  wt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!tr || (wt.f & _s) !== 0) && bi() && (wt.f & (fn | Yn | xa | _s)) !== 0 && (vr === null || !vr.has(t)) && cu();
  let a = r ? Rt(e) : e;
  return Ea(t, a, fs);
}
function Ea(t, e, r = null) {
  if (!t.equals(e)) {
    na.set(t, Ar ? e : t.v);
    var a = Dr.ensure();
    if (a.capture(t, e), (t.f & fn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & an) !== 0 && No(s), er === null && Oo(s);
    }
    t.wv = Ui(), Li(t, an, r), pt !== null && (pt.f & rn) !== 0 && (pt.f & (Un | Er)) === 0 && (Dn === null ? ad([t]) : Dn.push(t)), !a.is_fork && ys.size > 0 && !Ci && Wu();
  }
  return e;
}
function Wu() {
  Ci = !1;
  for (const t of ys) {
    (t.f & rn) !== 0 && Ut(t, rr);
    let e;
    try {
      e = es(t);
    } catch {
      e = !0;
    }
    e && Ta(t);
  }
  ys.clear();
}
function Gu(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return w(t, r), a;
}
function Ua(t) {
  w(t, t.v + 1);
}
function Li(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & an) === 0;
      if (i && Ut(l, e), (c & _s) !== 0)
        ys.add(
          /** @type {Effect} */
          l
        );
      else if ((c & fn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        er?.delete(u), (c & sa) === 0 && (c & Kn && (pt === null || (pt.f & bs) === 0) && (l.f |= sa), Li(u, rr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Yn) !== 0 && br !== null && br.add(d), r !== null ? r.push(d) : Fo(d);
      }
    }
}
function Rt(t) {
  if (typeof t != "object" || t === null || ta in t)
    return t;
  const e = di(t);
  if (e !== Kc && e !== Uc)
    return t;
  var r = /* @__PURE__ */ new Map(), a = Co(t), s = /* @__PURE__ */ $(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = wt, u = aa;
    Wn(null), fl(o);
    var d = c();
    return Wn(i), fl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && lu();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ $(u.value);
          return r.set(i, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ $(tn));
            r.set(i, d), Ua(s);
          }
        } else
          w(u, tn), Ua(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ta)
          return t;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || ya(c, i)?.writable) && (d = l(() => {
          var p = Rt(v ? c[i] : tn), b = /* @__PURE__ */ $(p);
          return b;
        }), r.set(i, d)), d !== void 0) {
          var f = n(d);
          return f === tn ? void 0 : f;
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
      has(c, i) {
        if (i === ta)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== tn || Reflect.has(c, i);
        if (u !== void 0 || pt !== null && (!d || ya(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Rt(c[i]) : tn, p = /* @__PURE__ */ $(f);
            return p;
          }), r.set(i, u));
          var v = n(u);
          if (v === tn)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var v = r.get(i), f = i in c;
        if (a && i === "length")
          for (var p = u; p < /** @type {Source<number>} */
          v.v; p += 1) {
            var b = r.get(p + "");
            b !== void 0 ? w(b, tn) : p in c && (b = l(() => /* @__PURE__ */ $(tn)), r.set(p + "", b));
          }
        if (v === void 0)
          (!f || ya(c, i)?.writable) && (v = l(() => /* @__PURE__ */ $(void 0)), w(v, Rt(u)), r.set(i, v));
        else {
          f = v.v !== tn;
          var _ = l(() => Rt(u));
          w(v, _);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(d, u), !f) {
          if (a && typeof i == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= k.v && w(k, S + 1);
          }
          Ua(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== tn;
        });
        for (var [u, d] of r)
          d.v !== tn && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        iu();
      }
    }
  );
}
function ul(t) {
  try {
    if (t !== null && typeof t == "object" && ta in t)
      return t[ta];
  } catch {
  }
  return t;
}
function Vu(t, e) {
  return Object.is(ul(t), ul(e));
}
var sn, Oi, Ni, Ii;
function Xu() {
  if (sn === void 0) {
    sn = window, Oi = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Ni = ya(e, "firstChild").get, Ii = ya(e, "nextSibling").get, ol(t) && (t[lo] = void 0, t[vi] = null, t[io] = void 0, t.__e = void 0), ol(r) && (r[co] = void 0);
  }
}
function kr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function wr(t) {
  return (
    /** @type {TemplateNode | null} */
    Ni.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Qa(t) {
  return (
    /** @type {TemplateNode | null} */
    Ii.call(t)
  );
}
function h(t, e) {
  return /* @__PURE__ */ wr(t);
}
function Ue(t, e = !1) {
  {
    var r = /* @__PURE__ */ wr(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Qa(r) : r;
  }
}
function m(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Qa(a);
  return a;
}
function Zu(t) {
  t.textContent = "";
}
function Fi() {
  return !1;
}
function Ju(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Qu(t) {
  pt === null && (wt === null && au(), ru()), Ar && nu();
}
function $u(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Rr(t, e) {
  var r = pt;
  r !== null && (r.f & Mn) !== 0 && (t |= Mn);
  var a = {
    ctx: gn,
    deps: null,
    nodes: null,
    f: t | an | Kn,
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
  vt?.register_created_effect(a);
  var s = a;
  if ((t & Sa) !== 0)
    ba !== null ? ba.push(a) : Dr.ensure().schedule(a);
  else if (e !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw Pn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & za) === 0 && (s = s.first, (t & Yn) !== 0 && (t & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && $u(s, r), wt !== null && (wt.f & fn) !== 0 && (t & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      wt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function jo() {
  return wt !== null && !tr;
}
function $a(t) {
  const e = Rr(Cs, null);
  return Ut(e, rn), e.teardown = t, e;
}
function zt(t) {
  Qu();
  var e = (
    /** @type {Effect} */
    pt.f
  ), r = !wt && (e & Un) !== 0 && gn !== null && !gn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      gn
    );
    (a.e ??= []).push(t);
  } else
    return ji(t);
}
function ji(t) {
  return Rr(Sa | Xc, t);
}
function ed(t) {
  Dr.ensure();
  const e = Rr(Er | za, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(e, () => {
      Pn(e), a(void 0);
    }) : (Pn(e), a(void 0));
  });
}
function Pa(t) {
  return Rr(Sa, t);
}
function td(t) {
  return Rr(xa | za, t);
}
function Ls(t, e = 0) {
  return Rr(Cs | e, t);
}
function j(t, e = [], r = [], a = []) {
  Fu(a, e, r, (s) => {
    Rr(Cs, () => {
      t(...s.map(n));
    });
  });
}
function Ca(t, e = 0) {
  var r = Rr(Yn | e, t);
  return r;
}
function qn(t) {
  return Rr(Un | za, t);
}
function Di(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Ar, a = wt;
    dl(!0), Wn(null);
    try {
      e.call(null);
    } finally {
      dl(r), Wn(a);
    }
  }
}
function Do(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && gr(() => {
      s.abort(Za);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : Pn(r, e), r = a;
  }
}
function nd(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Un) === 0 && Pn(e), e = r;
  }
}
function Pn(t, e = !0) {
  var r = !1;
  (e || (t.f & Vc) !== 0) && t.nodes !== null && t.nodes.end !== null && (rd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= oo, Do(t, e && !r), Ga(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Di(t), t.f ^= oo, t.f |= On;
  var s = t.parent;
  s !== null && s.first !== null && Bi(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function rd(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ Qa(t);
    t.remove(), t = r;
  }
}
function Bi(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function ra(t, e, r = !0) {
  var a = [];
  qi(t, a, !0);
  var s = () => {
    r && Pn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function qi(t, e, r) {
  if ((t.f & Mn) === 0) {
    t.f ^= Mn;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && e.push(c);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Er) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (t.f & Yn) !== 0;
        qi(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function xs(t) {
  Hi(t, !0);
}
function Hi(t, e) {
  if ((t.f & Mn) !== 0) {
    t.f ^= Mn, (t.f & rn) === 0 && (Ut(t, an), Dr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Un) !== 0;
      Hi(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Bo(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Qa(r);
      e.append(r), r = s;
    }
}
let hs = !1, Ar = !1;
function dl(t) {
  Ar = t;
}
let wt = null, tr = !1;
function Wn(t) {
  wt = t;
}
let pt = null;
function pr(t) {
  pt = t;
}
let vr = null;
function Yi(t) {
  wt !== null && (vr ??= /* @__PURE__ */ new Set()).add(t);
}
let An = null, Ln = 0, Dn = null;
function ad(t) {
  Dn = t;
}
let Ki = 1, Qr = 0, aa = Qr;
function fl(t) {
  aa = t;
}
function Ui() {
  return ++Ki;
}
function es(t) {
  var e = t.f;
  if ((e & an) !== 0)
    return !0;
  if (e & fn && (t.f &= ~sa), (e & rr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (es(
        /** @type {Derived} */
        o
      ) && Ti(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Kn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    er === null && Ut(t, rn);
  }
  return !1;
}
function Wi(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(vr !== null && vr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & fn) !== 0 ? Wi(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Ut(o, an) : (o.f & rn) !== 0 && Ut(o, rr), Fo(
        /** @type {Effect} */
        o
      ));
    }
}
function Gi(t) {
  var e = An, r = Ln, a = Dn, s = wt, o = vr, l = gn, c = tr, i = aa, u = t.f;
  An = /** @type {null | Value[]} */
  null, Ln = 0, Dn = null, wt = (u & (Un | Er)) === 0 ? t : null, vr = null, Ma(t.ctx), tr = !1, aa = ++Qr, t.ac !== null && (gr(() => {
    t.ac.abort(Za);
  }), t.ac = null);
  try {
    t.f |= bs;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= ia;
    var f = t.deps, p = vt?.is_fork;
    if (An !== null) {
      var b;
      if (p || Ga(t, Ln), f !== null && Ln > 0)
        for (f.length = Ln + An.length, b = 0; b < An.length; b++)
          f[Ln + b] = An[b];
      else
        t.deps = f = An;
      if (jo() && (t.f & Kn) !== 0)
        for (b = Ln; b < f.length; b++)
          (f[b].reactions ??= []).push(t);
    } else !p && f !== null && Ln < f.length && (Ga(t, Ln), f.length = Ln);
    if (bi() && Dn !== null && !tr && f !== null && (t.f & (fn | rr | an)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Dn.length; b++)
        Wi(
          Dn[b],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Qr++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = Qr;
      if (e !== null)
        for (const _ of e)
          _.rv = Qr;
      Dn !== null && (a === null ? a = Dn : a.push(.../** @type {Source[]} */
      Dn));
    }
    return (t.f & jr) !== 0 && (t.f ^= jr), v;
  } catch (_) {
    return yi(_);
  } finally {
    t.f ^= bs, An = e, Ln = r, Dn = a, wt = s, vr = o, Ma(l), tr = c, aa = i;
  }
}
function sd(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = qc.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & fn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !ms.call(An, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Kn) !== 0 && (o.f ^= Kn, o.f &= ~sa), o.v !== tn && Oo(o), o.ac !== null && gr(() => {
      o.ac.abort(Za), o.ac = null, Ut(o, an);
    }), qu(o), Ga(o, 0);
  }
}
function Ga(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      sd(t, r[a]);
}
function Ta(t) {
  var e = t.f;
  if ((e & On) === 0) {
    Ut(t, rn);
    var r = pt, a = hs;
    pt = t, hs = (e & (Un | Er)) === 0;
    try {
      (e & (Yn | hi)) !== 0 ? nd(t) : Do(t), Di(t);
      var s = Gi(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Ki;
      var o;
    } finally {
      hs = a, pt = r;
    }
  }
}
async function Br() {
  await Promise.resolve(), Yu();
}
function n(t) {
  var e = t.f, r = (e & fn) !== 0;
  if (wt !== null && !tr) {
    var a = pt !== null && (pt.f & On) !== 0;
    if (!a && (vr === null || !vr.has(t))) {
      var s = wt.deps;
      if ((wt.f & bs) !== 0)
        t.rv < Qr && (t.rv = Qr, An === null && s !== null && s[Ln] === t ? Ln++ : An === null ? An = [t] : An.push(t));
      else {
        wt.deps ??= [], ms.call(wt.deps, t) || wt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [wt] : ms.call(o, wt) || o.push(wt);
      }
    }
  }
  if (Ar && na.has(t))
    return na.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Ar) {
      var c = l.v;
      return ((l.f & rn) === 0 && l.reactions !== null || Xi(l)) && (c = No(l)), na.set(l, c), c;
    }
    var i = (l.f & Kn) === 0 && !tr && wt !== null && (hs || (wt.f & Kn) !== 0), u = (l.f & ia) === 0;
    es(l) && (i && (l.f |= Kn), Ti(l)), i && !u && (Ai(l), Vi(l));
  }
  if (er?.has(t))
    return er.get(t);
  if ((t.f & jr) !== 0)
    throw t.v;
  return t.v;
}
function Vi(t) {
  if (t.f |= Kn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & fn) !== 0 && (e.f & Kn) === 0 && (Ai(
        /** @type {Derived} */
        e
      ), Vi(
        /** @type {Derived} */
        e
      ));
}
function Xi(t) {
  if (t.v === tn) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (na.has(e) || (e.f & fn) !== 0 && Xi(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function nn(t) {
  var e = tr;
  try {
    return tr = !0, t();
  } finally {
    tr = e;
  }
}
const od = ["touchstart", "touchmove"];
function ld(t) {
  return od.includes(t);
}
const Ba = Symbol("events"), Zi = /* @__PURE__ */ new Set(), ho = /* @__PURE__ */ new Set();
function Ji(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || vo.call(e, o), !o.cancelBubble)
      return gr(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? $n(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function id(t, e, r, a = {}) {
  var s = Ji(e, t, r, a);
  return () => {
    t.removeEventListener(e, s, a);
  };
}
function Lt(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = Ji(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && $a(() => {
    e.removeEventListener(t, l, o);
  });
}
function V(t, e, r) {
  (e[Ba] ??= {})[t] = r;
}
function Pt(t) {
  for (var e = 0; e < t.length; e++)
    Zi.add(t[e]);
  for (var r of ho)
    r(t);
}
let hl = null;
function vo(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  hl = t;
  var l = 0, c = hl === t && t[Ba];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[Ba] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Hc(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = wt, v = pt;
    Wn(null), pr(null);
    try {
      for (var f, p = []; o !== null && o !== e; ) {
        try {
          var b = o[Ba]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (_) {
          f ? p.push(_) : f = _;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let _ of p)
          queueMicrotask(() => {
            throw _;
          });
        throw f;
      }
    } finally {
      t[Ba] = e, delete t.currentTarget, Wn(d), pr(v);
    }
  }
}
const cd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function ud(t) {
  return (
    /** @type {string} */
    cd?.createHTML(t) ?? t
  );
}
function Qi(t) {
  var e = Ju("template");
  return e.innerHTML = ud(t.replaceAll("<!>", "<!---->")), e.content;
}
function Aa(t, e) {
  var r = (
    /** @type {Effect} */
    pt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, e) {
  var r = (e & gi) !== 0, a = (e & xu) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Qi(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ wr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Oi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Aa(c, i);
    } else
      Aa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function dd(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & gi) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Qi(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ wr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ wr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ wr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ wr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Aa(d, v);
    } else
      Aa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function _n(t, e) {
  return /* @__PURE__ */ dd(t, e, "svg");
}
function un(t = "") {
  {
    var e = kr(t + "");
    return Aa(e, e), e;
  }
}
function zn() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = kr();
  return t.append(e, r), Aa(e, r), t;
}
function x(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let po = !0;
function F(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[co] ??= t.nodeValue) && (t[co] = r, t.nodeValue = `${r}`);
}
function fd(t, e) {
  return hd(t, e);
}
const ss = /* @__PURE__ */ new Map();
function hd(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Xu();
  var i = void 0, u = ed(() => {
    var d = r ?? e.appendChild(kr());
    Nu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        Mt({});
        var b = (
          /** @type {ComponentContext} */
          gn
        );
        o && (b.c = o), s && (a.$$events = s), po = l, i = t(p, a) || {}, po = !0, Et();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), f = (p) => {
      for (var b = 0; b < p.length; b++) {
        var _ = p[b];
        if (!v.has(_)) {
          v.add(_);
          var g = ld(_);
          for (const R of [e, document]) {
            var k = ss.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ss.set(R, k));
            var S = k.get(_);
            S === void 0 ? (R.addEventListener(_, vo, { passive: g }), k.set(_, 1)) : k.set(_, S + 1);
          }
        }
      }
    };
    return f(Ps(Zi)), ho.add(f), () => {
      for (var p of v)
        for (const g of [e, document]) {
          var b = (
            /** @type {Map<string, number>} */
            ss.get(g)
          ), _ = (
            /** @type {number} */
            b.get(p)
          );
          --_ == 0 ? (g.removeEventListener(p, vo), b.delete(p), b.size === 0 && ss.delete(g)) : b.set(p, _);
        }
      ho.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return vd.set(i, u), i;
}
let vd = /* @__PURE__ */ new WeakMap();
class Os {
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
      ), a = this.#n.get(r);
      if (a)
        xs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (xs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const c = this.#t.get(l);
        c && (Pn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Bo(l, u), u.append(kr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Pn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ra(l, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Pn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      vt
    ), s = Fi();
    if (r && !this.#n.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = kr();
        o.append(l), this.#t.set(e, {
          effect: qn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          e,
          qn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [c, i] of this.#n)
        c === e ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === e ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Z(t, e, r = !1) {
  var a = new Os(t), s = r ? Tr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  Ca(() => {
    var l = !1;
    e((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const pd = Symbol("NaN");
function go(t, e, r) {
  var a = new Os(t);
  Ca(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    pd), a.ensure(s, r);
  });
}
function Sn(t, e) {
  return e;
}
function gd(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, c = 0; c < s; c++) {
    let v = e[c];
    ra(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            mo(t, Ps(o.done)), f.delete(o), f.size === 0 && (t.outrogroups = null);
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
      Zu(d), d.append(u), t.items.clear();
    }
    mo(t, e, !i);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function mo(t, e, r = !0) {
  var a;
  if (t.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const c of l)
        a.add(
          /** @type {EachItem} */
          t.items.get(c).e
        );
  }
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (a?.has(o)) {
      o.f |= hr;
      const l = document.createDocumentFragment();
      Bo(o, l);
    } else
      Pn(e[s], r);
  }
}
var vl;
function it(t, e, r, a, s, o = null) {
  var l = t, c = /* @__PURE__ */ new Map(), i = (e & pi) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(kr());
  }
  var d = null, v = /* @__PURE__ */ Ja(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Co(R) ? R : R == null ? [] : Ps(R)
    );
  }), f, p = /* @__PURE__ */ new Map(), b = !0;
  function _(R) {
    (S.effect.f & On) === 0 && (S.pending.delete(R), S.fallback = d, md(S, f, l, e, a), d !== null && (f.length === 0 ? (d.f & hr) === 0 ? xs(d) : (d.f ^= hr, qa(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var k = Ca(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, O = /* @__PURE__ */ new Set(), M = (
      /** @type {Batch} */
      vt
    ), z = Fi(), C = 0; C < R; C += 1) {
      var G = f[C], H = a(G, C), P = b ? null : c.get(H);
      P ? (P.v && Ea(P.v, G), P.i && Ea(P.i, C), z && M.unskip_effect(P.e)) : (P = _d(
        c,
        b ? l : vl ??= kr(),
        G,
        H,
        C,
        s,
        e,
        r
      ), b || (P.e.f |= hr), c.set(H, P)), O.add(H);
    }
    if (R === 0 && o && !d && (b ? d = qn(() => o(l)) : (d = qn(() => o(vl ??= kr())), d.f |= hr)), R > O.size && tu(), !b)
      if (p.set(M, O), z) {
        for (const [Y, K] of c)
          O.has(Y) || M.skip_effect(K.e);
        M.oncommit(_), M.ondiscard(g);
      } else
        _(M);
    n(v);
  }), S = { effect: k, items: c, pending: p, outrogroups: null, fallback: d };
  b = !1;
}
function Fa(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function md(t, e, r, a, s) {
  var o = (a & hu) !== 0, l = e.length, c = t.items, i = Fa(t.effect.first), u, d = null, v, f = [], p = [], b, _, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      b = e[k], _ = s(b, k), g = /** @type {EachItem} */
      c.get(_).e, (g.f & hr) === 0 && (g.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (b = e[k], _ = s(b, k), g = /** @type {EachItem} */
    c.get(_).e, t.outrogroups !== null)
      for (const P of t.outrogroups)
        P.pending.delete(g), P.done.delete(g);
    if ((g.f & Mn) !== 0 && (xs(g), o && (g.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & hr) !== 0)
      if (g.f ^= hr, g === i)
        qa(g, null, r);
      else {
        var S = d ? d.next : i;
        g === t.effect.last && (t.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Nr(t, d, g), Nr(t, g, S), qa(g, S, r), d = g, f = [], p = [], i = Fa(d.next);
        continue;
      }
    if (g !== i) {
      if (u !== void 0 && u.has(g)) {
        if (f.length < p.length) {
          var R = p[0], O;
          d = R.prev;
          var M = f[0], z = f[f.length - 1];
          for (O = 0; O < f.length; O += 1)
            qa(f[O], R, r);
          for (O = 0; O < p.length; O += 1)
            u.delete(p[O]);
          Nr(t, M.prev, z.next), Nr(t, d, M), Nr(t, z, R), i = R, d = z, k -= 1, f = [], p = [];
        } else
          u.delete(g), qa(g, i, r), Nr(t, g.prev, g.next), Nr(t, g, d === null ? t.effect.first : d.next), Nr(t, d, g), d = g;
        continue;
      }
      for (f = [], p = []; i !== null && i !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(i), p.push(i), i = Fa(i.next);
      if (i === null)
        continue;
    }
    (g.f & hr) === 0 && f.push(g), d = g, i = Fa(g.next);
  }
  if (t.outrogroups !== null) {
    for (const P of t.outrogroups)
      P.pending.size === 0 && (mo(t, Ps(P.done)), t.outrogroups?.delete(P));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var C = [];
    if (u !== void 0)
      for (g of u)
        (g.f & Mn) === 0 && C.push(g);
    for (; i !== null; )
      (i.f & Mn) === 0 && i !== t.fallback && C.push(i), i = Fa(i.next);
    var G = C.length;
    if (G > 0) {
      var H = (a & pi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < G; k += 1)
          C[k].nodes?.a?.measure();
        for (k = 0; k < G; k += 1)
          C[k].nodes?.a?.fix();
      }
      gd(t, C, H);
    }
  }
  o && $n(() => {
    if (v !== void 0)
      for (g of v)
        g.nodes?.a?.apply();
  });
}
function _d(t, e, r, a, s, o, l, c) {
  var i = (l & du) !== 0 ? (l & vu) === 0 ? /* @__PURE__ */ Uu(r, !1, !1) : oa(r) : null, u = (l & fu) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: qn(() => (o(e, i ?? r, u ?? s, c), () => {
      t.delete(a);
    }))
  };
}
function qa(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & hr) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Qa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Nr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function ts(t, e, ...r) {
  var a = new Os(t);
  Ca(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function bd(t, e, r) {
  var a = new Os(t);
  Ca(() => {
    var s = e() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Tr);
}
const wd = () => performance.now(), yr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => wd(),
  tasks: /* @__PURE__ */ new Set()
};
function $i() {
  const t = yr.now();
  yr.tasks.forEach((e) => {
    e.c(t) || (yr.tasks.delete(e), e.f());
  }), yr.tasks.size !== 0 && yr.tick($i);
}
function yd(t) {
  let e;
  return yr.tasks.size === 0 && yr.tick($i), {
    promise: new Promise((r) => {
      yr.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      yr.tasks.delete(e);
    }
  };
}
function os(t, e) {
  gr(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function xd(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function pl(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = xd(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const kd = (t) => t;
function Sd(t, e, r) {
  var a = (
    /** @type {Effect} */
    pt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, c, i = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (c?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = e()(this.element, { from: o, to: l }, r?.());
        c = ks(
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
      if (!t.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          i = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = v;
          var p = t.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var b = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            f.transform = f.transform ? `${f.transform} ${b}` : b;
          }
        }
      }
    },
    unfix() {
      if (i) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        u.position = i.position, u.width = i.width, u.height = i.height, u.transform = i.transform;
      }
    }
  }, s.a.element = t;
}
function ar(t, e, r, a) {
  var s = (t & bu) !== 0, o = (t & wu) !== 0, l = s && o, c = (t & yu) !== 0, i = l ? "both" : s ? "in" : "out", u, d = e.inert, v = e.style.overflow, f, p;
  function b() {
    return gr(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var _ = {
    is_global: c,
    in() {
      if (e.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || f?.abort(), f = ks(
        e,
        b(),
        p,
        1,
        () => {
          os(e, "introstart");
        },
        () => {
          os(e, "introend"), f?.abort(), f = u = void 0, e.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      e.inert = !0, p = ks(
        e,
        b(),
        f,
        0,
        () => {
          os(e, "outrostart");
        },
        () => {
          os(e, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    pt
  );
  if ((g.nodes.t ??= []).push(_), s && po) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & Tr) !== 0; )
        for (; (S = S.parent) && (S.f & Yn) === 0; )
          ;
      k = !S || (S.f & ia) !== 0;
    }
    k && Pa(() => {
      nn(() => _.in());
    });
  }
}
function ks(t, e, r, a, s, o) {
  var l = a === 1;
  if (Wc(e)) {
    var c, i = !1;
    return $n(() => {
      if (!i) {
        var k = e({ direction: l ? "in" : "out" });
        c = ks(t, k, r, a, s, o);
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
  if (r?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: St,
      deactivate: St,
      reset: St,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = kd } = e;
  var p = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var b = pl(d(0, 1));
    p.push(b, b);
  }
  var _ = () => 1 - a, g = t.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, R = (
      /** @type {number} */
      e.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var M = !1;
      if (d)
        for (var z = Math.ceil(R / 16.666666666666668), C = 0; C <= z; C += 1) {
          var G = k + S * f(C / z), H = pl(d(G, 1 - G));
          O.push(H), M ||= H.overflow === "hidden";
        }
      M && (t.style.overflow = "hidden"), _ = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + S * f(P / R);
      }, v && yd(() => {
        if (g.playState !== "running") return !1;
        var P = _();
        return v(P, 1 - P), !0;
      });
    }
    g = t.animate(O, { duration: R, fill: "forwards" }), g.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = St);
    },
    deactivate: () => {
      o = St;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function Qt(t, e, r) {
  Pa(() => {
    var a = nn(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function ec(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = ec(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function Md() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = ec(t)) && (a && (a += " "), a += e);
  return a;
}
function qo(t) {
  return typeof t == "object" ? Md(t) : t ?? "";
}
const gl = [...` 	
\r\f \v\uFEFF`];
function Ed(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || gl.includes(a[l - 1])) && (c === a.length || gl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function ml(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Td(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += ml(a)), s && (r += ml(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function qe(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[lo]
  );
  if (l !== r || l === void 0) {
    var c = Ed(r, a, o);
    c == null ? t.removeAttribute("class") : e ? t.className = c : t.setAttribute("class", c), t[lo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && t.classList.toggle(i, u);
    }
  return o;
}
function qs(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Ct(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[io]
  );
  if (s !== e) {
    var o = Td(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[io] = e;
  } else a && (Array.isArray(a) ? (qs(t, r?.[0], a[0]), qs(t, r?.[1], a[1], "important")) : qs(t, r, a));
  return a;
}
function Ha(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!Co(e))
      return Mu();
    for (var a of t.options)
      a.selected = e.includes(_l(a));
    return;
  }
  for (a of t.options) {
    var s = _l(a);
    if (Vu(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function ls(t) {
  var e = new MutationObserver(() => {
    "__value" in t && Ha(t, t.__value);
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
  }), $a(() => {
    e.disconnect();
  });
}
function _l(t) {
  return "__value" in t ? t.__value : t.value;
}
const Ad = Symbol("is custom element"), Rd = Symbol("is html"), zd = Qc ? "progress" : "PROGRESS";
function Ir(t, e) {
  var r = Ho(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== zd) || (t.value = e ?? "");
}
function Pd(t, e) {
  var r = Ho(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function se(t, e, r, a) {
  var s = Ho(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[Jc] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && Cd(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Ho(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[vi] ??= {
      [Ad]: t.nodeName.includes("-"),
      [Rd]: t.namespaceURI === ku
    }
  );
}
var bl = /* @__PURE__ */ new Map();
function Cd(t) {
  var e = t.getAttribute("is") || t.nodeName, r = bl.get(e);
  if (r) return r;
  bl.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Yc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = di(s);
  }
  return r;
}
function tc(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  Lu(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Hs(t) ? Ys(o) : o, r(o), vt !== null && a.add(vt), await Br(), o !== (o = e())) {
      var l = t.selectionStart, c = t.selectionEnd, i = t.value.length;
      if (t.value = o ?? "", c !== null) {
        var u = t.value.length;
        l === c && c === i && u > i ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  nn(e) == null && t.value && (r(Hs(t) ? Ys(t.value) : t.value), vt !== null && a.add(vt)), Ls(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        vt
      );
      if (a.has(o))
        return;
    }
    Hs(t) && s === Ys(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Hs(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function Ys(t) {
  return t === "" ? null : +t;
}
class Yo {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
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
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#n.unobserve(e));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Yo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Ld = /* @__PURE__ */ new Yo({
  box: "border-box"
});
function qr(t, e, r) {
  var a = Ld.observe(t, () => r(t[e]));
  Pa(() => (nn(() => r(t[e])), a));
}
function Ks(t, e) {
  return t === e || t?.[ta] === e;
}
function vn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    gn.r
  ), o = (
    /** @type {Effect} */
    pt
  );
  return Pa(() => {
    var l, c;
    return Ls(() => {
      l = c, c = [], nn(() => {
        Ks(r(...c), t) || (e(t, ...c), l && Ks(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & oo; )
        i = i.parent;
      const u = () => {
        c && Ks(r(...c), t) && e(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Od(t, e, r = e) {
  var a = t === "x", s = () => gr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Ls(() => {
    var u = e();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Pa(s), $a(() => {
    removeEventListener("scroll", s);
  });
}
function nc(t, e) {
  Cu(window, ["resize"], () => gr(() => e(window[t])));
}
function J(t, e, r, a) {
  var s = !0, o = (r & mu) !== 0, l = (r & _u) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Wa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? nn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var f = ta in t || Zc in t;
    v = ya(t, e)?.set ?? (f && e in t ? (O) => t[e] = O : void 0);
  }
  var p, b = !1;
  o ? [p, b] = zu(() => (
    /** @type {V} */
    t[e]
  )) : p = /** @type {V} */
  t[e], p === void 0 && a !== void 0 && (p = d(), v && (ou(), v(p)));
  var _;
  if (_ = () => {
    var O = (
      /** @type {V} */
      t[e]
    );
    return O === void 0 ? d() : (i = !0, O);
  }, (r & gu) === 0)
    return _;
  if (v) {
    var g = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, M) {
        return arguments.length > 0 ? ((!M || g || b) && v(M ? _() : O), O) : _();
      })
    );
  }
  var k = !1, S = ((r & pu) !== 0 ? Wa : Ja)(() => (k = !1, _()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    pt
  );
  return (
    /** @type {() => V} */
    (function(O, M) {
      if (arguments.length > 0) {
        const z = M ? n(S) : o ? Rt(O) : O;
        return w(S, z), k = !0, c !== void 0 && (c = z), O;
      }
      return Ar && k || (R.f & On) !== 0 ? S.v : n(S);
    })
  );
}
function mn(t) {
  gn === null && $c(), zt(() => {
    const e = nn(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
const Nd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Nd);
function Id(t) {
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
async function fr(t, e = {}) {
  const r = await fetch(t + Id(e));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Gr(t, e) {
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
function wl(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (t) => fr("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => fr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => fr("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => fr("/api/triage/counts", { ...wl(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => fr("/api/triage/files"),
  screen: (t, e = {}) => fr("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => fr("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => fr("/api/triage/page", { ...wl(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => fr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => Gr("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => Gr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => Gr("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => Gr("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Gr("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Gr("/api/reveal", { id: t }),
  revealOrigin: (t) => Gr("/api/reveal", { origin: t }),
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
  rebuildStatus: () => fr("/api/triage/rebuild")
};
function Fd() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function jd(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const yl = ["B", "KB", "MB", "GB", "TB"];
function Nn(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < yl.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${yl[r]}`;
}
function ut(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Dd, Bd] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Sr(t, e = "long") {
  return (e === "long" ? Dd : Bd).format(Ns(t));
}
const qd = new Intl.DateTimeFormat(void 0, { month: "long" }), Ko = new Intl.DateTimeFormat(void 0, { month: "short" }), Hd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), rc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ns(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Yd(t) {
  return t ? { name: Ko.format(Ns(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Kd(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Ns(t);
  return {
    month: Ko.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: rc.format(r)
  };
}
function Ud(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = Ns(t), s = t.slice(0, 4), o = Hd.format(a), l = rc.format(a);
  return e && r >= 164 ? [[(r >= 202 ? qd : Ko).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const Uo = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], ac = "photos.days";
function Wd() {
  const t = localStorage.getItem(ac);
  return Uo.some(({ value: e }) => e === t) ? t : "above";
}
function Gd(t) {
  return localStorage.setItem(ac, t), t;
}
async function _r(t, e) {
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
const xl = 2e3, Bn = {
  status: () => _r(""),
  drives: () => _r("/drives"),
  shots: () => _r("/shots"),
  pick: () => _r("/pick", {}),
  scan: (t) => _r("/scan", t === void 0 ? {} : { source: t }),
  add: () => _r("/add", {}),
  stop: () => _r("/stop", {}),
  drop: () => _r("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += xl)
      await _r("/choose", { [t]: e.slice(r, r + xl) });
  }
}, _o = (t) => `/api/import/t/${t.s}.webp`, Vd = (t) => `/api/import/p/${t.s}.webp`, Xd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ss = (t) => Xd[t.hint], sc = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", bo = (t) => t ? Sr(t) : "No reliable date";
function Zd(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Is(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const wo = (t, e, r = e + "s") => `${ut(t)} ${t === 1 ? e : r}`, yo = (t, e) => [t && wo(t, "photo"), e && wo(e, "video")].filter(Boolean).join(" and "), xo = "http://www.w3.org/2000/svg", Zr = {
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
}, xr = {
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
}, Jd = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: xr },
  { dark: "control", light: "controlLight", base: xr },
  { dark: "ink", light: "inkLight", base: xr },
  { dark: "tally", light: "tallyLight", base: xr },
  { dark: "tallyInk", light: "tallyInkLight", base: xr }
], ko = /* @__PURE__ */ new Set();
let Hn = { ...xr };
function Qd() {
  return Hn;
}
function Us(t) {
  Hn = tf(t), Wo();
  for (const e of ko) e(Hn);
  return Hn;
}
function $d(t) {
  return ko.add(t), () => ko.delete(t);
}
function Ya(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function ef(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: dn(Ya(t.r, e.r), 0, 255),
    g: dn(Ya(t.g, e.g), 0, 255),
    b: dn(Ya(t.b, e.b), 0, 255),
    a: dn(Ya(t.a, e.a), 0, 1)
  };
}
function tf(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(xr))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = ef(e[a], s) : r[a] = Ya(e[a], s);
  return r;
}
function jn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Kt(a, 3)})`;
}
function Kt(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function kl(t, e) {
  const r = 0.4 + dn(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - dn(e, 0, 100) / 100) };
}
function Sl(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? dn(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return dn(o ** (0.1 + dn(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const nf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function rf(t, e, r) {
  const a = dn(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const b = p / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const v = [], f = (p, b, _, g) => {
    let k = Math.atan2(p, -b);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, _);
    S < 0 && (S += Math.PI * 2);
    const R = Kt(Sl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Kt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [p, b, _] of nf)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[_ ? u - g : g];
      f(p * (c + k), b * (i + S), p * k ** (a - 1), -b * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Kt(Sl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Wo() {
  const t = Hn, e = document.documentElement.style, r = kl(t.refFresnelRange, t.refFresnelHardness), a = kl(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Kt(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Kt(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", jn(t.tint)), e.setProperty("--glass-tint-light", jn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", jn(t.sheet)), e.setProperty("--glass-tint-sheet-light", jn(t.sheetLight)), e.setProperty("--glass-ctl-dark", jn(t.control)), e.setProperty("--glass-ctl-light", jn(t.controlLight)), e.setProperty("--glass-text-dark", jn(t.ink)), e.setProperty("--glass-text-light", jn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", jn(t.tally)), e.setProperty("--glass-tint-tally-light", jn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", jn(t.tallyInk)), e.setProperty("--glass-text-tally-light", jn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Kt(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Kt(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Kt(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Kt(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Kt(t.shadowX)}px ${Kt(-t.shadowY)}px ${Kt(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Kt(dn(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Kt(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Kt(Math.log2(dn(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Kt(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Kt(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Kt(dn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Kt(a.width)}px`), e.setProperty("--glass-glare-blur", `${Kt(a.blur)}px`);
}
function dn(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function af(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, c = Math.abs(e) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const sf = 0.75;
function of(t, e, r) {
  const a = t / 2, s = e / 2, o = dn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (f, p) => af(f - a, p - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const p = 1 - f / d, b = Math.asin(dn(p * p, 0, 1)), _ = Math.asin(dn(Math.sin(b) / i, 0, 1));
    v[f] = Math.tan(b - _) * c;
  }
  return (f, p) => {
    const b = Math.max(-u(f, p), sf);
    if (b >= c) return null;
    const _ = v[Math.round(b / c * d)];
    if (_ === 0) return null;
    const g = 0.75, k = u(f + g, p) - u(f - g, p), S = u(f, p + g) - u(f, p - g), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -_ / R;
    return { dx: k * O, dy: S * O };
  };
}
function lf(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let p = 0;
  for (let _ = 0; _ < o; _++)
    for (let g = 0; g < s; g++) {
      const k = a((g + 0.5) / r, (_ + 0.5) / r);
      if (!k) continue;
      const S = _ * s + g;
      v[S] = k.dx, f[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > p && (p = R);
    }
  const b = p > 0 ? 127 / p : 0;
  for (let _ = 0; _ < d; _++) {
    const g = _ * 4;
    u[g] = 128 + dn(Math.round(v[_] * b), -127, 127), u[g + 1] = 128 + dn(Math.round(f[_] * b), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Ws = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Gs(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Kt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const cf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let pa = null, uf = 0;
function df() {
  if (pa) return pa;
  const t = document.createElementNS(xo, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), pa = document.createElementNS(xo, "defs"), t.appendChild(pa), document.body.appendChild(t), pa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${cf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, pa;
}
function $t(t) {
  const e = `glass-refract-${++uf}`, r = document.createElementNS(xo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), df().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    t.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), t.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function f() {
    const O = getComputedStyle(t), M = O.borderTopLeftRadius, z = Number.parseFloat(O.getPropertyValue("--glass-roundness"));
    return {
      ...Hn,
      shapeRadius: M.endsWith("px") ? Number.parseFloat(M) : Hn.shapeRadius,
      shapeRoundness: z ? 2 ** z : Hn.shapeRoundness
    };
  }
  function p() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", rf(a, s, f()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const O = f(), M = lf(a, s, o, of(a, s, O)), z = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${M.url}" result="map"/>` + Gs(M.scale * (1 + z), Ws[0], "r") + Gs(M.scale, Ws[1], "g") + Gs(M.scale * (1 - z), Ws[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, v();
    const C = getComputedStyle(t).backdropFilter.includes("url(");
    C || (d = "", v()), t.classList.toggle("bends", C), u = i.map((G) => Hn[G]).join(" ");
  }
  function _() {
    c || (c = requestAnimationFrame(() => {
      c = 0, b();
    }));
  }
  const g = new ResizeObserver(([O]) => {
    const M = O.borderBoxSize?.[0], z = M ? { w: Math.round(M.inlineSize), h: Math.round(M.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, p(), _());
  });
  g.observe(t);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), _();
  }
  S();
  const R = $d(() => {
    p(), i.map((O) => Hn[O]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), g.disconnect(), k.removeEventListener("change", S), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var ff = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), hf = /* @__PURE__ */ A("<section><!> <!></section>");
function Go(t, e) {
  let r = J(e, "title", 3, ""), a = J(e, "middle", 3, !1);
  var s = hf();
  let o;
  var l = h(s);
  {
    var c = (u) => {
      var d = ff(), v = h(d);
      j(() => F(v, r())), x(u, d);
    };
    Z(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  ts(i, () => e.children), Qt(s, (u) => $t?.(u)), j(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(t, s);
}
var vf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), pf = /* @__PURE__ */ _n('<path d="m15 25 6.5 6.5L34 18"></path>'), gf = /* @__PURE__ */ _n('<path d="M24 14v13M24 33.5v.1"></path>'), mf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), _f = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), bf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), wf = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), yf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), xf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), kf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Sf(t, e) {
  Mt(e, !0);
  const r = (c) => {
    var i = vf(), u = h(i);
    j(
      (d) => {
        se(i, "title", e.batch.source), F(u, d);
      },
      [() => Is(e.batch.source)]
    ), x(c, i);
  }, a = /* @__PURE__ */ I(() => e.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      yo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Nn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ut(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ut(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ut(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ut(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ut(n(s))
    ]
  ].filter((c) => c[1]));
  Go(t, {
    middle: !0,
    children: (c, i) => {
      var u = kf(), d = Ue(u);
      let v;
      var f = m(h(d));
      {
        var p = (G) => {
          var H = pf();
          x(G, H);
        }, b = (G) => {
          var H = gf();
          x(G, H);
        };
        Z(f, (G) => {
          n(a).complete ? G(p) : G(b, -1);
        });
      }
      var _ = m(d, 2);
      {
        var g = (G) => {
          var H = mf(), P = m(Ue(H), 2), Y = m(h(P));
          r(Y), x(G, H);
        }, k = (G) => {
          var H = _f(), P = m(Ue(H), 2), Y = h(P);
          r(Y), x(G, H);
        }, S = (G) => {
          var H = yf(), P = m(Ue(H), 2), Y = h(P), K = m(Y);
          r(K);
          var Q = m(K), he = m(P, 2), Re = h(he);
          it(Re, 17, () => n(a).problems, (X) => X.name + X.why, (X, Ee) => {
            var Se = bf(), oe = h(Se), ke = h(oe), ne = m(oe, 2), ge = h(ne);
            j(() => {
              F(ke, n(Ee).name), F(ge, n(Ee).why);
            }), x(X, Se);
          });
          var ie = m(Re, 2);
          {
            var me = (X) => {
              var Ee = wf(), Se = h(Ee);
              j((oe) => F(Se, `and ${oe ?? ""} more`), [
                () => ut(n(a).problem_count - n(a).problems.length)
              ]), x(X, Ee);
            };
            Z(ie, (X) => {
              n(a).problem_count > n(a).problems.length && X(me);
            });
          }
          j(
            (X) => {
              F(Y, `${X ?? ""} in `), F(Q, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => wo(n(a).problem_count, "file")]
          ), x(G, H);
        };
        Z(_, (G) => {
          n(a).complete ? G(g) : n(a).checked ? G(S, -1) : G(k, 1);
        });
      }
      var R = m(_, 2);
      it(R, 21, () => n(l), ([G, H]) => G, (G, H) => {
        var P = /* @__PURE__ */ I(() => ea(n(H), 2));
        let Y = () => n(P)[0], K = () => n(P)[1];
        var Q = xf(), he = h(Q), Re = h(he), ie = m(he), me = h(ie);
        j(() => {
          F(Re, Y()), F(me, K());
        }), x(G, Q);
      });
      var O = m(R, 2), M = h(O), z = m(M, 2), C = h(z);
      j(() => {
        v = qe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), F(C, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", M, function(...G) {
        e.onread?.apply(this, G);
      }), V("click", z, () => {
        e.onread(), location.assign("/");
      }), x(c, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Pt(["click"]);
const Mf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Vo(t) {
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
  const o = ja(s), l = o.indexOf(e);
  let c;
  if (t.key === "Home") c = o[0];
  else if (t.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = Mf[t.key] ?? [];
    if (!i) return;
    const d = e.closest("[data-row]");
    if (d && i === "x") c = ja(d)[ja(d).indexOf(e) + u];
    else if (d) {
      const v = ja(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], p = f ? ja(f) : [];
      c = p.find((b) => b.dataset.current === "true") ?? p[0];
    }
  }
  t.preventDefault(), c?.focus();
}
function ja(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ms(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Es(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Ef = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Tf = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function oc(t, e) {
  Mt(e, !0);
  let r = J(e, "items", 19, () => []), a = J(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  zt(() => {
    w(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), mn(() => {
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
  var i = Tf();
  Lt("pointerdown", sn, (d) => n(s) && !n(s).contains(d.target) && a()()), Lt("scroll", sn, () => a()()), Lt("blur", sn, () => a()()), Lt("keydown", sn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  it(i, 21, r, (d) => d.label, (d, v) => {
    var f = Ef(), p = h(f), b = h(p);
    j(() => F(b, n(v).label)), V("click", f, () => c(n(v))), x(d, f);
  }), vn(i, (d) => w(s, d), () => n(s)), Qt(i, (d) => $t?.(d)), j(() => u = Ct(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", i, function(...d) {
    Vo?.apply(this, d);
  }), V("contextmenu", i, (d) => d.preventDefault()), ar(1, i, () => Ms, () => ({ duration: 140 })), ar(2, i, () => Ms, () => ({ duration: 90 })), x(t, i), Et();
}
Pt(["keydown", "contextmenu", "click"]);
var Af = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Rf = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Vs(t, e) {
  Mt(e, !0);
  let r = J(e, "no", 3, "Keep reviewing"), a = J(e, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Rf(), l = h(o), c = h(l), i = h(c), u = m(c, 2);
  ts(u, () => e.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (g) => {
      var k = Af(), S = h(k);
      j(() => F(S, r())), V("click", k, function(...R) {
        e.onno?.apply(this, R);
      }), x(g, k);
    };
    Z(v, (g) => {
      r() && g(f);
    });
  }
  var p = m(v, 2);
  let b;
  var _ = h(p);
  Qt(o, (g) => $t?.(g)), vn(o, (g) => w(s, g), () => n(s)), j(() => {
    se(o, "aria-label", e.title), F(i, e.title), b = qe(p, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), F(_, e.yes);
  }), Lt("cancel", o, (g) => {
    g.preventDefault(), e.onno();
  }), V("click", o, (g) => g.target === n(s) && e.onno()), V("keydown", o, (g) => g.stopPropagation()), V("click", p, function(...g) {
    e.onyes?.apply(this, g);
  }), x(t, o), Et();
}
Pt(["click", "keydown"]);
const Vr = 236, zf = 300, wa = 6, vs = 8, So = 12, Pf = 42, Ml = 58, lc = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function ic(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: sc(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Cf(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = El(r, s, a, e)), s = [];
  }, l = ic(t);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: Ml, indices: u }), a += Ml;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([v], e) < Vr * 0.8) {
        o();
        const b = [[]];
        for (const g of d.items)
          Xr([{ unit: d, items: b.at(-1) }], e) <= Vr && b.push([]), b.at(-1).push(g);
        const _ = Xr([{ unit: d, items: b[0] }], e);
        b.forEach((g, k) => {
          const S = k === b.length - 1;
          a = El(r, [{ unit: d, items: g, first: !k, last: S }], a, e, _);
        });
        continue;
      }
      const f = Xr(s, e), p = Xr([...s, v], e);
      s.length && p < Vr && Vr / p > f / Vr && o(), s.push(v), Xr(s, e) <= Vr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ka = (t) => t.unit.items.length > 1;
function cc(t, e) {
  return ka(t) || ka(e) ? So : wa;
}
function Xr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= wa * (s.items.length - 1) + (ka(s) ? vs * 2 : 0), o && (r -= cc(t[o - 1], s));
    for (const l of s.items) a += lc(l);
  }), a ? r / a : 1 / 0;
}
function El(t, e, r, a, s = 0) {
  const o = Xr(e, a), l = s ? Math.min(o, s) : o <= zf ? o : Vr, c = Math.round(l), i = e.some(ka), { first: u, last: d } = e[0], v = i && u ? Pf : 0, f = d ? vs : wa;
  i && t.at(-1)?.panels?.length === 0 && (r += So - wa);
  const p = [], b = [];
  let _ = 0;
  e.forEach((k, S) => {
    S && (_ += cc(e[S - 1], k));
    const R = Math.round(_);
    if (ka(k) && (_ += vs), k.items.forEach((O, M) => {
      M && (_ += wa);
      const z = Math.round(_);
      _ += lc(O) * l, p.push({ index: O.index, twin: O.twin, x: z, y: v, w: Math.round(_) - z, h: c });
    }), ka(k)) {
      _ += vs;
      const { g: O, size: M } = k.unit, z = s ? a : Math.round(_) - R;
      b.push({ g: O, size: M, x: R, w: z, h: v + c + f, label: u, last: d });
    }
  });
  const g = v + c + (i ? f : 0);
  return t.push({ top: r, height: g, tiles: p, panels: b }), r + g + (i ? d ? So : 0 : wa);
}
function Lf(t, e, r) {
  const a = t.filter((i) => i.tiles).map((i) => i.tiles.filter((u) => u.index !== void 0)).filter((i) => i.length), s = a.findIndex((i) => i.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const i = a.flat(), u = i.findIndex((d) => d.index === e) + (r === "ArrowRight" ? 1 : -1);
    return i[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((i) => i.index === e), c = (i) => i.x + i.w / 2;
  return o.reduce(
    (i, u) => Math.abs(c(u) - c(l)) < Math.abs(c(i) - c(l)) ? u : i
  ).index;
}
function Of(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function Xs(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const ps = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function uc(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const Nf = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function Tl(t, e, r, a = uc(e)) {
  const s = e.filter((l) => ps[t].has(l, a, r)), o = ic(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function If(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function dc(t) {
  try {
    const e = Uint8Array.from(atob(t), (K) => K.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? i ? 5 : 7 : a & 7), p = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let b = i ? 6 : 5, _ = 0;
    const g = (K, Q, he) => {
      const Re = [];
      for (let ie = 0; ie < Q; ie++)
        for (let me = ie ? 0 : 1; me * Q < K * (Q - ie); me++) {
          const X = e[b + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          Re.push((X / 7.5 - 1) * he);
        }
      return Re;
    }, k = g(f, p, c), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), O = f / p, M = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), z = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), C = document.createElement("canvas");
    C.width = M, C.height = z;
    const G = C.getContext("2d", { willReadFrequently: !0 }), H = G.createImageData(M, z), P = [], Y = [];
    for (let K = 0, Q = 0; K < z; K++)
      for (let he = 0; he < M; he++, Q += 4) {
        let Re = s, ie = o, me = l;
        for (let oe = 0; oe < f; oe++) P[oe] = Math.cos(Math.PI / M * (he + 0.5) * oe);
        for (let oe = 0; oe < p; oe++) Y[oe] = Math.cos(Math.PI / z * (K + 0.5) * oe);
        for (let oe = 0, ke = 0; oe < p; oe++)
          for (let ne = oe ? 0 : 1; ne * p < f * (p - oe); ne++, ke++)
            Re += k[ke] * P[ne] * Y[oe] * 2;
        for (let oe = 0, ke = 0; oe < 3; oe++)
          for (let ne = oe ? 0 : 1; ne < 3 - oe; ne++, ke++) {
            const ge = P[ne] * Y[oe] * 2;
            ie += S[ke] * ge, me += R[ke] * ge;
          }
        const X = Re - 2 / 3 * ie, Ee = (3 * Re - X + me) / 2, Se = Ee - me;
        H.data[Q] = Math.max(0, Math.min(255, Math.round(255 * Ee))), H.data[Q + 1] = Math.max(0, Math.min(255, Math.round(255 * Se))), H.data[Q + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), H.data[Q + 3] = 255;
      }
    return G.putImageData(H, 0, 0), C.toDataURL();
  } catch {
    return null;
  }
}
var Ff = /* @__PURE__ */ A("<span> </span>"), jf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Df = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Bf(t, e) {
  Mt(e, !0);
  const r = /* @__PURE__ */ I(() => [
    e.best && "Best",
    Ss(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Df();
  let s, o;
  var l = h(a), c = h(l), i = m(l, 2);
  it(i, 20, () => n(r), (p) => p, (p, b) => {
    var _ = Ff();
    let g;
    var k = h(_);
    j(
      (S) => {
        g = qe(_, 1, "svelte-1q5l86f", null, g, S), F(k, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Ss(e.shot) })
      ]
    ), x(p, _);
  });
  var u = m(i, 2), d = h(u);
  {
    var v = (p) => {
      var b = un("Discard");
      x(p, b);
    }, f = (p) => {
      var b = jf(), _ = Ue(b), g = h(_);
      j(() => F(g, e.shot.old ? "Turned down before" : "Discarded")), x(p, b);
    };
    Z(d, (p) => {
      e.kept ? p(v) : p(f, -1);
    });
  }
  j(
    (p, b) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), se(a, "data-shot", e.shot.s), se(a, "data-at", e.box.index), o = Ct(a, "", o, p), se(l, "aria-label", e.shot.files[0]), se(c, "src", b), se(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${dc(e.shot.th)})` : null
      }),
      () => _o(e.shot)
    ]
  ), V("contextmenu", a, function(...p) {
    e.onmenu?.apply(this, p);
  }), V("click", l, function(...p) {
    e.onopen?.apply(this, p);
  }), V("click", u, function(...p) {
    e.onflip?.apply(this, p);
  }), x(t, a), Et();
}
Pt(["contextmenu", "click"]);
const fc = "photos.theme", hc = "dark";
function Xo() {
  return document.documentElement.dataset.theme === "light" ? "light" : hc;
}
function qf() {
  const t = localStorage.getItem(fc), e = t === "dark" || t === "light" ? t : hc;
  return document.documentElement.dataset.theme = e, e;
}
function Zo(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(fc, t), t;
}
var Hf = /* @__PURE__ */ _n('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Yf = /* @__PURE__ */ _n('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Kf = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Mo(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ $(Rt(Xo()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Kf(), o = h(s), l = h(o);
  {
    var c = (u) => {
      var d = Hf();
      x(u, d);
    }, i = (u) => {
      var d = Yf();
      x(u, d);
    };
    Z(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  j(() => {
    se(s, "title", n(a)), se(s, "aria-label", n(a));
  }), V("click", s, () => w(r, Zo(n(r) === "dark" ? "light" : "dark"), !0)), x(t, s), Et();
}
Pt(["click"]);
var Uf = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), Wf = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function vc(t, e) {
  Mt(e, !0);
  let r = J(e, "children", 3, void 0), a = J(e, "wide", 3, !1), s = J(e, "height", 15, 0);
  var o = Wf();
  let l;
  var c = h(o), i = h(c), u = h(i), d = m(i, 2), v = h(d);
  {
    var f = (g) => {
      var k = zn(), S = Ue(k);
      ts(S, r), x(g, k);
    }, p = (g) => {
      var k = Uf();
      x(g, k);
    };
    Z(v, (g) => {
      r() ? g(f) : g(p, -1);
    });
  }
  var b = m(d, 2), _ = h(b);
  Mo(_, {}), Qt(c, (g) => $t?.(g)), Pa(() => qr(c, "clientHeight", s)), j(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), x(t, o), Et();
}
Pt(["click"]);
var Gf = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Vf = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Xf = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Zf = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Jf = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Qf = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), $f = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), eh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), th = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function nh(t, e) {
  Mt(e, !0);
  const r = 15, a = /* @__PURE__ */ I(() => e.members[e.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? e.group.find((te) => te.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const te = e.members.findIndex((Ze) => Ze.g === n(a).g), Oe = e.members.filter((Ze) => Ze.g === n(a).g).length, Ke = Oe > r ? e.index : te + Math.floor((Oe - 1) / 2), et = Math.max(0, Math.min(Ke - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(et, et + r).map((Ze, Fe) => ({ item: Ze, at: et + Fe }));
  }), l = /* @__PURE__ */ I(() => e.members.map((te, Oe) => ({ item: te, at: Oe })).filter(({ item: te, at: Oe }) => Math.abs(Oe - e.index) < 2 || te.g === n(a).g && Math.abs(Oe - e.index) < 12));
  let c = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(0);
  function u(te) {
    if (!te.w || !te.h) return { w: n(c), h: n(i) };
    const Oe = Math.min(n(c) / te.w, n(i) / te.h);
    return { w: Math.round(te.w * Oe), h: Math.round(te.h * Oe) };
  }
  let d = /* @__PURE__ */ $(null);
  zt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ $(null);
  zt(() => {
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = th(), p = h(f), b = h(p), _ = h(b), g = m(b, 2), k = h(g), S = m(g, 2);
  {
    var R = (te) => {
      var Oe = Gf(), Ke = h(Oe);
      j((et) => F(Ke, et), [() => Ss(n(a))]), x(te, Oe);
    }, O = /* @__PURE__ */ I(() => Ss(n(a)));
    Z(S, (te) => {
      n(O) && te(R);
    });
  }
  var M = m(S, 4), z = h(M), C = m(M, 2);
  Qt(C, (te) => $t?.(te));
  var G = m(p, 2), H = h(G);
  Qt(H, (te) => $t?.(te));
  var P = m(H, 2);
  let Y;
  var K = h(P);
  it(K, 21, () => n(l), ({ item: te, at: Oe }) => te.s, (te, Oe) => {
    let Ke = () => n(Oe).item, et = () => n(Oe).at;
    const Ze = /* @__PURE__ */ I(() => u(Ke()));
    var Fe = Vf();
    let We, we;
    j(
      (Ie, Ne) => {
        se(Fe, "src", Ie), We = qe(Fe, 1, "svelte-nogjv9", null, We, { now: et() === e.index }), we = Ct(Fe, "", we, Ne);
      },
      [
        () => Vd(Ke()),
        () => ({
          width: `${n(Ze).w ?? ""}px`,
          height: `${n(Ze).h ?? ""}px`,
          "background-image": `url(${_o(Ke()) ?? ""})`
        })
      ]
    ), x(te, Fe);
  });
  var Q = m(K, 2);
  {
    var he = (te) => {
      var Oe = Xf();
      x(te, Oe);
    };
    Z(Q, (te) => {
      n(s) && te(he);
    });
  }
  var Re = m(P, 2);
  {
    var ie = (te) => {
      const Oe = /* @__PURE__ */ I(() => u(n(s)));
      var Ke = Zf(), et = h(Ke), Ze = h(et);
      let Fe;
      var We = m(et, 2), we = h(We);
      j(
        (Ie) => {
          se(Ze, "src", `/d/${n(s).s ?? ""}.webp`), Fe = Ct(Ze, "", Fe, {
            width: `${n(Oe).w ?? ""}px`,
            height: `${n(Oe).h ?? ""}px`
          }), F(we, `Already in your library${Ie ?? ""}`);
        },
        [
          () => n(s).t ? `, ${bo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(te, Ke);
    };
    Z(Re, (te) => {
      n(s) && te(ie);
    });
  }
  var me = m(Re, 2);
  Qt(me, (te) => $t?.(te));
  var X = m(G, 2), Ee = h(X);
  it(Ee, 21, () => n(o), ({ item: te, at: Oe }) => te.s, (te, Oe) => {
    let Ke = () => n(Oe).item, et = () => n(Oe).at;
    var Ze = Jf();
    let Fe;
    var We = h(Ze);
    j(
      (we) => {
        Fe = qe(Ze, 1, "small svelte-nogjv9", null, Fe, {
          now: et() === e.index,
          out: !e.kept[Ke().s],
          linked: et() > 0 && e.members[et() - 1].g === Ke().g
        }), se(Ze, "aria-label", Ke().files[0]), se(We, "src", we);
      },
      [() => _o(Ke())]
    ), V("click", Ze, () => e.ongo(et() - e.index)), x(te, Ze);
  }), vn(Ee, (te) => w(v, te), () => n(v));
  var Se = m(Ee, 2), oe = h(Se);
  {
    var ke = (te) => {
      var Oe = $f(), Ke = h(Oe);
      {
        var et = (Fe) => {
          var We = Qf(), we = m(Ue(We));
          j(() => F(we, ` of ${e.group.length ?? ""}`)), x(Fe, We);
        }, Ze = (Fe) => {
          var We = un();
          j((we) => F(We, `${we ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), x(Fe, We);
        };
        Z(Ke, (Fe) => {
          e.best ? Fe(et) : Fe(Ze, -1);
        });
      }
      x(te, Oe);
    };
    Z(oe, (te) => {
      e.group.length > 1 && te(ke);
    });
  }
  var ne = m(oe, 2);
  let ge;
  var be = h(ne), xe = m(ne, 2), Me = h(xe), ye = m(Me), Je = h(ye), Ae = m(xe, 2);
  {
    var ze = (te) => {
      var Oe = eh();
      V("click", Oe, function(...Ke) {
        e.onbest?.apply(this, Ke);
      }), x(te, Oe);
    };
    Z(Ae, (te) => {
      e.group.length > 1 && te(ze);
    });
  }
  Qt(Se, (te) => $t?.(te)), vn(f, (te) => w(d, te), () => n(d)), j(
    (te, Oe, Ke, et) => {
      se(f, "aria-label", n(a).files[0]), F(_, te), F(k, `${Oe ?? ""}${Ke ?? ""} · ${et ?? ""}`), F(z, `${e.index + 1} of ${e.members.length ?? ""}`), H.disabled = e.index === 0, Y = qe(P, 1, "svelte-nogjv9", null, Y, { out: !e.kept[n(a).s] }), me.disabled = e.index === e.members.length - 1, ge = qe(ne, 1, "state svelte-nogjv9", null, ge, { gone: !e.kept[n(a).s] }), F(be, e.kept[n(a).s] ? "Keeping" : "Discarded"), F(Me, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), F(Je, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => bo(sc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), Lt("cancel", f, (te) => {
    te.preventDefault(), e.onclose();
  }), Lt("wheel", f, (te) => te.preventDefault()), V("click", C, function(...te) {
    e.onclose?.apply(this, te);
  }), V("click", H, () => e.ongo(-1)), qr(K, "clientWidth", (te) => w(c, te)), qr(K, "clientHeight", (te) => w(i, te)), V("click", me, () => e.ongo(1)), V("click", xe, function(...te) {
    e.onflip?.apply(this, te);
  }), x(t, f), Et();
}
Pt(["click"]);
var rh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ah = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), sh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), oh = /* @__PURE__ */ A("<div><!></div>"), lh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), ih = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), ch = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), uh = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), dh = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), fh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Al = /* @__PURE__ */ A("<li> </li>"), hh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), vh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), ph = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), gh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), mh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), _h = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function bh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Rt({})), l = /* @__PURE__ */ $(!1), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), f = !1, p = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ $([]), g = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const M = /* @__PURE__ */ I(() => uc(n(s))), z = /* @__PURE__ */ I(() => new Set([...n(M).values()].filter((D) => D.length > 1).map((D) => Xs(D).s))), C = /* @__PURE__ */ I(() => Cf(n(u), n(k))), G = /* @__PURE__ */ I(() => n(C).rows.filter((D) => D.top + D.height > n(S) - a && D.top < n(S) + n(R) + a)), H = /* @__PURE__ */ I(() => {
    const D = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const T of n(s))
      n(o)[T.s] ? (D.keeping += 1, D.bytes += T.bytes, T.k === "video" && (D.videos += 1)) : T.old || (D.discarding += 1);
    return D;
  }), P = /* @__PURE__ */ I(() => yo(n(H).keeping - n(H).videos, n(H).videos)), Y = /* @__PURE__ */ I(() => Object.keys(ps).map((D) => [
    D,
    n(s).reduce((T, U) => T + (ps[D].has(U, n(M), n(o)) ? 1 : 0), 0)
  ]));
  async function K() {
    try {
      w(s, Nf((await Bn.shots()).shots)), w(o, Object.fromEntries(n(s).map((D) => [D.s, D.keep])), !0), n(l) ? w(u, Tl(n(i), n(s), n(o))) : await ie(he.view ?? n(i)), w(l, !0);
    } catch (D) {
      w(c, D.message, !0);
    }
  }
  const Q = "photos.import.places";
  let he = {};
  const Re = () => {
    n(l) && (he = {
      ...he,
      of: e.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(Q, JSON.stringify(he)));
  };
  mn(() => {
    const D = JSON.parse(sessionStorage.getItem(Q) ?? "{}");
    D.of === e.batch.created_at && (he = D), K();
  });
  async function ie(D) {
    Re();
    const T = D === n(i) && n(l) ? 0 : he[D] ?? 0;
    w(i, D, !0), w(u, Tl(D, n(s), n(o), n(M))), w(d, 0), w(v, f = !1, !0), await Br(), scrollTo(0, T);
  }
  let me = Promise.resolve();
  function X(D) {
    for (const [T, U] of D) n(o)[T] = U;
    me = me.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const U = D.filter((de) => de[1] === T).map((de) => de[0]);
          U.length && await Bn.choose(T ? "keep" : "discard", U);
        }
        w(c, "");
      } catch (T) {
        await K(), w(c, `That was not saved. ${T.message}`);
      }
    });
  }
  function Ee(D) {
    const T = D.filter(([U, de]) => n(o)[U.s] !== de).map(([U, de]) => [U.s, de]);
    return T.length ? (w(_, [
      ...n(_),
      T.map(([U, de]) => [U, !de])
    ]), X(T), !0) : !1;
  }
  function Se() {
    const D = n(_).at(-1);
    if (!D) return;
    w(_, n(_).slice(0, -1)), X(D);
    const T = n(u).findIndex((U) => U.s === D[0][0]);
    T >= 0 && be(T);
  }
  const oe = (D, T) => Ee(n(M).get(D).map((U) => [U, T]));
  function ke(D) {
    const T = Xs(n(M).get(D));
    Ee(n(M).get(D).map((U) => [U, U === T])), n(p) && n(u).includes(T) && be(n(u).indexOf(T));
  }
  function ne(D) {
    w(d, D, !0), f = w(p, !0);
  }
  function ge(D) {
    const T = [
      { label: "Open", run: () => ne(n(u).indexOf(D)) },
      {
        label: n(o)[D.s] ? "Discard" : "Keep",
        run: () => Ee([[D, !n(o)[D.s]]])
      }
    ];
    return n(M).get(D.g).length < 2 ? T : [
      ...T,
      {
        label: "Keep only the best alike",
        run: () => ke(D.g)
      },
      { label: "Keep all alike", run: () => oe(D.g, !0) },
      { label: "Discard all alike", run: () => oe(D.g, !1) }
    ];
  }
  async function be(D) {
    w(d, Math.min(Math.max(D, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Br();
    const T = xe(n(d));
    if (!T) return;
    const U = n(O) + 30;
    T.top < scrollY ? scrollTo({ top: T.top - 12 }) : T.top + T.height + U > scrollY + innerHeight - 90 && scrollTo({ top: T.top + T.height + U - innerHeight + 90 });
  }
  const xe = (D) => n(C).rows.find((T) => T.tiles?.some((U) => U.index === D));
  function Me() {
    const D = xe(n(d)), T = D && D.top + n(O) + 30 - scrollY;
    return f && D && T + D.height > n(O) && T < innerHeight;
  }
  function ye(D) {
    if (!D.movementX && !D.movementY) return;
    const T = D.target.closest("[data-shot]");
    T && (w(d, Number(T.dataset.at), !0), f = !0, w(v, !1));
  }
  function Je(D) {
    if (n(b) || n(g) || !n(u).length || D.altKey || D.metaKey) return;
    const T = D.key.length === 1 ? D.key.toLowerCase() : D.key, U = n(u)[n(d)];
    if (D.ctrlKey) {
      if (T !== "z") return;
      Se();
    } else if (T === "Escape") w(p, !1);
    else if (T === "?") w(b, "keys");
    else if (T === "u") Se();
    else {
      if ((T === "Enter" || T === " ") && D.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ae.has(T)) {
        if (!n(p) && !Me()) be(te());
        else if (n(p) && (T === "ArrowUp" || T === "ArrowDown"))
          be(Of(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) be(Lf(n(C).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          w(p, !n(p)), w(v, !0);
        else if (T === "a") oe(U.g, !0);
        else if (T === "b") ke(U.g);
        else if (T === "k") Ee([[U, !0]]);
        else if ((T === "x" || T === "Delete") && D.shiftKey) oe(U.g, !1);
        else if (T === "x" || T === "Delete") {
          const de = n(o)[U.s];
          Ee([[U, !de]]), de && n(p) && be(n(d) + 1);
        }
      } else return;
    }
    !n(p) && !D.ctrlKey && T.length === 1 && w(v, f, !0), D.preventDefault();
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
  function ze(D) {
    const T = D.filter((U) => n(u)[U].k === "video").length;
    return yo(D.length - T, T);
  }
  function te() {
    return n(C).rows.find((T) => T.tiles?.some((U) => U.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function Oe(D) {
    const T = n(M).get(D.g), U = T.filter((Te) => n(o)[Te.s]), de = D.size < T.length ? `${D.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? de : "Like one you have",
      twin: T.length > 1 && T.some((Te) => Te.twin) ? "and like one you have" : "",
      keeping: U.length < T.length ? `keeping ${U.length ? ut(U.length) : "none"}` : "",
      best: U.length === 1 && U[0] === Xs(T),
      all: U.length === T.length,
      none: !U.length
    };
  }
  var Ke = _h();
  Lt("keydown", sn, Je), Lt("pagehide", sn, Re);
  var et = Ue(Ke);
  vc(et, {
    wide: !0,
    get height() {
      return n(O);
    },
    set height(D) {
      w(O, D, !0);
    },
    children: (D, T) => {
      var U = zn(), de = Ue(U);
      it(de, 17, () => n(Y), ([Te, Pe]) => Te, (Te, Pe) => {
        var Be = /* @__PURE__ */ I(() => ea(n(Pe), 2));
        let N = () => n(Be)[0], B = () => n(Be)[1];
        var ee = zn(), ve = Ue(ee);
        {
          var _e = (re) => {
            var fe = rh();
            let je;
            var Ve = h(fe), Qe = m(Ve), nt = h(Qe);
            j(
              (He) => {
                je = qe(fe, 1, "menu", null, je, { on: n(i) === N() }), se(fe, "aria-pressed", n(i) === N()), F(Ve, `${ps[N()].label ?? ""} `), F(nt, He);
              },
              [() => ut(B())]
            ), V("click", fe, () => ie(N())), x(re, fe);
          };
          Z(ve, (re) => {
            (B() || N() === "all" || N() === n(i)) && re(_e);
          });
        }
        x(Te, ee);
      }), x(D, U);
    },
    $$slots: { default: !0 }
  });
  var Ze = m(et, 2);
  let Fe;
  var We = h(Ze);
  let we;
  it(We, 21, () => n(G), (D) => D.top, (D, T) => {
    var U = zn(), de = Ue(U);
    {
      var Te = (Be) => {
        var N = ih();
        let B;
        var ee = h(N);
        it(ee, 17, () => n(T).panels, (_e) => _e.x, (_e, re) => {
          var fe = oh();
          let je, Ve;
          var Qe = h(fe);
          {
            var nt = (He) => {
              const $e = /* @__PURE__ */ I(() => Oe(n(re)));
              var _t = sh(), ue = Ue(_t), xt = h(ue), Dt = h(xt), Wt = m(xt, 2);
              {
                var bn = (Gt) => {
                  var Ft = un();
                  j((le) => F(Ft, le), [
                    () => [n($e).twin, n($e).keeping].filter(Boolean).join(", ")
                  ]), x(Gt, Ft);
                };
                Z(Wt, (Gt) => {
                  n(re).w > 480 && Gt(bn);
                });
              }
              var Ot = m(ue, 2);
              {
                var Ht = (Gt) => {
                  var Ft = ah(), le = Ue(Ft), De = m(le, 2), Xe = m(De, 2);
                  j(() => {
                    le.disabled = n($e).best, De.disabled = n($e).all, Xe.disabled = n($e).none;
                  }), V("click", le, () => ke(n(re).g)), V("click", De, () => oe(n(re).g, !0)), V("click", Xe, () => oe(n(re).g, !1)), x(Gt, Ft);
                };
                Z(Ot, (Gt) => {
                  n($e).several && Gt(Ht);
                });
              }
              j(() => F(Dt, n($e).says)), x(He, _t);
            };
            Z(Qe, (He) => {
              n(re).label && He(nt);
            });
          }
          j(() => {
            je = qe(fe, 1, "panel svelte-1bn1j5r", null, je, { first: n(re).label, last: n(re).last }), Ve = Ct(fe, "", Ve, {
              left: `${n(re).x ?? ""}px`,
              width: `${n(re).w ?? ""}px`,
              height: `${n(re).h ?? ""}px`
            });
          }), x(_e, fe);
        });
        var ve = m(ee, 2);
        it(ve, 17, () => n(T).tiles, (_e) => _e.twin ? `twin ${_e.x}` : n(u)[_e.index].s, (_e, re) => {
          var fe = zn(), je = Ue(fe);
          {
            var Ve = (nt) => {
              var He = lh();
              let $e;
              var _t = h(He);
              j(() => {
                $e = Ct(He, "", $e, {
                  left: `${n(re).x ?? ""}px`,
                  top: `${n(re).y ?? ""}px`,
                  width: `${n(re).w ?? ""}px`,
                  height: `${n(re).h ?? ""}px`
                }), se(_t, "src", `/t/${n(re).twin.s ?? ""}.webp`);
              }), x(nt, He);
            }, Qe = (nt) => {
              const He = /* @__PURE__ */ I(() => n(u)[n(re).index]);
              {
                let $e = /* @__PURE__ */ I(() => n(z).has(n(He).s)), _t = /* @__PURE__ */ I(() => n(v) && n(d) === n(re).index);
                Bf(nt, {
                  get shot() {
                    return n(He);
                  },
                  get box() {
                    return n(re);
                  },
                  get kept() {
                    return n(o)[n(He).s];
                  },
                  get best() {
                    return n($e);
                  },
                  get focused() {
                    return n(_t);
                  },
                  onopen: () => ne(n(re).index),
                  onflip: () => Ee([[n(He), !n(o)[n(He).s]]]),
                  onmenu: (ue) => {
                    ue.preventDefault(), w(d, n(re).index, !0), w(g, { x: ue.clientX, y: ue.clientY, shot: n(He) });
                  }
                });
              }
            };
            Z(je, (nt) => {
              n(re).twin ? nt(Ve) : nt(Qe, -1);
            });
          }
          x(_e, fe);
        }), j(() => B = Ct(N, "", B, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), x(Be, N);
      }, Pe = (Be) => {
        var N = ch();
        let B;
        var ee = h(N), ve = m(ee), _e = h(ve);
        j(
          (re, fe) => {
            B = Ct(N, "", B, { top: `${n(T).top ?? ""}px` }), F(ee, `${re ?? ""} `), F(_e, fe);
          },
          [
            () => bo(n(T).day),
            () => ze(n(T).indices)
          ]
        ), x(Be, N);
      };
      Z(de, (Be) => {
        n(T).tiles ? Be(Te) : Be(Pe, -1);
      });
    }
    x(D, U);
  });
  var Ie = m(We, 2);
  {
    var Ne = (D) => {
      var T = uh(), U = h(T);
      j(() => F(U, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(D, T);
    };
    Z(Ie, (D) => {
      n(l) && !n(u).length && D(Ne);
    });
  }
  var tt = m(Ze, 2);
  {
    var Ge = (D) => {
      var T = fh(), U = h(T);
      {
        var de = (nt) => {
          var He = dh(), $e = h(He);
          j(() => F($e, n(c) || r())), x(nt, He);
        };
        Z(U, (nt) => {
          (n(c) || r()) && nt(de);
        });
      }
      var Te = m(U, 2), Pe = h(Te);
      let Be;
      var N = m(h(Pe)), B = h(N), ee = m(N, 4);
      let ve;
      var _e = h(ee), re = m(Pe, 2), fe = m(re, 2), je = m(fe, 2), Ve = m(je, 2), Qe = h(Ve);
      Qt(Te, (nt) => $t?.(nt)), j(
        (nt, He, $e) => {
          Be = Ct(Pe, "", Be, nt), F(B, He), ve = qe(ee, 1, "svelte-1bn1j5r", null, ve, { some: n(H).discarding }), F(_e, $e), je.disabled = !n(_).length, Ve.disabled = !n(l), F(Qe, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ut(n(s).length).length ?? ""}ch` }),
          () => ut(n(H).keeping),
          () => ut(n(H).discarding)
        ]
      ), V("click", re, () => w(b, "cancel")), V("click", fe, () => w(b, "keys")), V("click", je, Se), V("click", Ve, () => w(b, "add")), x(D, T);
    };
    Z(tt, (D) => {
      (n(l) || n(c)) && D(Ge);
    });
  }
  var Ye = m(tt, 2);
  {
    var at = (D) => {
      {
        let T = /* @__PURE__ */ I(() => ge(n(g).shot));
        oc(D, {
          get x() {
            return n(g).x;
          },
          get y() {
            return n(g).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => w(g, null)
        });
      }
    };
    Z(Ye, (D) => {
      n(g) && D(at);
    });
  }
  var gt = m(Ye, 2);
  {
    var dt = (D) => {
      const T = /* @__PURE__ */ I(() => n(M).get(n(u)[n(d)].g));
      {
        let U = /* @__PURE__ */ I(() => n(z).has(n(u)[n(d)].s));
        nh(D, {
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
            return n(U);
          },
          get group() {
            return n(T);
          },
          ongo: (de) => be(n(d) + de),
          onflip: () => Ee([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ke(n(u)[n(d)].g),
          onclose: () => w(p, !1)
        });
      }
    };
    Z(gt, (D) => {
      n(p) && n(u)[n(d)] && D(dt);
    });
  }
  var bt = m(gt, 2);
  {
    var ot = (D) => {
      {
        let T = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), U = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}` : "Finish");
        Vs(D, {
          get title() {
            return n(T);
          },
          get yes() {
            return n(U);
          },
          onno: () => w(b, ""),
          onyes: async () => {
            w(b, ""), await me, e.onadd();
          },
          children: (de, Te) => {
            var Pe = hh(), Be = h(Pe);
            {
              var N = (fe) => {
                var je = Al(), Ve = h(je);
                j((Qe) => F(Ve, `${Qe ?? ""} will be copied into the library.`), [() => Nn(n(H).bytes)]), x(fe, je);
              };
              Z(Be, (fe) => {
                n(P) && fe(N);
              });
            }
            var B = m(Be, 2);
            {
              var ee = (fe) => {
                var je = Al(), Ve = h(je);
                j((Qe) => F(Ve, `The ${Qe ?? ""} discarded will be remembered as turned down.`), [() => ut(n(H).discarding)]), x(fe, je);
              };
              Z(B, (fe) => {
                n(H).discarding && fe(ee);
              });
            }
            var ve = m(B, 2), _e = m(h(ve)), re = h(_e);
            j(
              (fe) => {
                se(_e, "title", e.batch.source), F(re, fe);
              },
              [() => Is(e.batch.source)]
            ), x(de, Pe);
          },
          $$slots: { default: !0 }
        });
      }
    }, lt = (D) => {
      Vs(D, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(b, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (T, U) => {
          var de = vh();
          x(T, de);
        },
        $$slots: { default: !0 }
      });
    }, mt = (D) => {
      Vs(D, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(b, ""),
        onyes: () => w(b, ""),
        children: (T, U) => {
          var de = mh(), Te = Ue(de);
          it(
            Te,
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
            ([Pe, Be]) => Pe,
            (Pe, Be) => {
              var N = /* @__PURE__ */ I(() => ea(Be, 2));
              let B = () => n(N)[0], ee = () => n(N)[1];
              var ve = gh(), _e = Ue(ve);
              it(_e, 20, () => B().split(" "), (je) => je, (je, Ve) => {
                var Qe = ph(), nt = h(Qe);
                j(() => F(nt, Ve)), x(je, Qe);
              });
              var re = m(_e, 2), fe = h(re);
              j(() => F(fe, ee())), x(Pe, ve);
            }
          ), x(T, de);
        },
        $$slots: { default: !0 }
      });
    };
    Z(bt, (D) => {
      n(b) === "add" ? D(ot) : n(b) === "cancel" ? D(lt, 1) : n(b) === "keys" && D(mt, 2);
    });
  }
  j(() => {
    Fe = Ct(Ze, "", Fe, { "padding-top": `${n(O) + 30}px` }), we = Ct(We, "", we, { height: `${n(C).height ?? ""}px` });
  }), Od("y", () => n(S), (D) => w(S, D, !0)), nc("innerHeight", (D) => w(R, D, !0)), V("pointermove", We, ye), qr(We, "clientWidth", (D) => w(k, D)), x(t, Ke), Et();
}
Pt(["click", "pointermove"]);
var wh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), yh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), xh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), kh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Sh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(void 0);
  async function u() {
    w(s, (await Bn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const f = (await Bn.pick()).path;
      f && (w(a, f, !0), await Br(), n(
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
    w(l, f, !0), w(c, ""), await e.onscan(f), w(l, "");
  }
  Go(t, {
    title: "Where are the new photos?",
    children: (f, p) => {
      var b = kh(), _ = m(Ue(b), 2);
      it(
        _,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, Y) => {
          var K = wh(), Q = m(h(K), 2), he = h(Q), Re = h(he), ie = m(he, 2), me = h(ie), X = m(Q, 2), Ee = h(X);
          j(
            (Se, oe) => {
              K.disabled = !!n(l), se(K, "title", n(Y).path), F(Re, n(Y).label || "Card"), F(me, `${Se ?? ""} · ${oe ?? ""} on it`), F(Ee, n(l) === n(Y).path ? "Starting…" : "Find new photos");
            },
            [
              () => Is(n(Y).path, 40),
              () => Nn(n(Y).used)
            ]
          ), V("click", K, () => v(n(Y).path)), x(P, K);
        },
        (P) => {
          var Y = yh(), K = h(Y);
          j(() => F(K, n(s) ? "Put a card in and it will show up here." : "")), x(P, Y);
        }
      );
      var g = m(_, 2), k = m(h(g), 2), S = h(k);
      Si(S);
      var R = m(S, 2), O = h(R), M = m(R, 2);
      let z;
      var C = h(M);
      vn(M, (P) => w(i, P), () => n(i));
      var G = m(g, 2);
      {
        var H = (P) => {
          var Y = xh(), K = h(Y);
          j(() => F(K, n(c) || r())), x(P, Y);
        };
        Z(G, (P) => {
          (n(c) || r()) && P(H);
        });
      }
      j(
        (P, Y) => {
          se(S, "title", n(a)), R.disabled = n(o), F(O, n(o) ? "Choosing…" : "Choose…"), z = qe(M, 1, "menu", null, z, P), M.disabled = Y, F(C, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Lt("submit", g, (P) => {
        P.preventDefault(), v(n(a));
      }), tc(S, () => n(a), (P) => w(a, P)), V("click", R, d), x(f, b);
    },
    $$slots: { default: !0 }
  }), Et();
}
Pt(["click"]);
var Mh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Eh = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Th = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ah = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Rh = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), zh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ph = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Ch = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Lh = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Oh = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Nh(t, e) {
  Mt(e, !0);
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
  ], s = /* @__PURE__ */ I(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), c = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(i) ? Nn(b) : ut(b), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? Zd(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([b]) => b === "new" || e.batch?.counts[b])), p = /* @__PURE__ */ I(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ I(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Go(t, {
      get title() {
        return n(b);
      },
      children: (_, g) => {
        var k = Oh(), S = Ue(k), R = h(S), O = m(S, 2);
        {
          var M = (z) => {
            var C = Lh(), G = Ue(C);
            go(G, () => n(c), (Se) => {
              var oe = Mh();
              let ke;
              var ne = h(oe);
              let ge;
              j(
                (be) => {
                  ke = qe(oe, 1, "track svelte-1p70u5a", null, ke, { unknown: e.running && !n(d) }), se(oe, "aria-label", r[n(o)[n(c)]]), se(oe, "aria-valuenow", be), ge = Ct(ne, "", ge, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(Se, oe);
            });
            var H = m(G, 2), P = h(H), Y = h(P), K = m(P, 2), Q = h(K), he = m(H, 2);
            it(he, 22, () => n(o), (Se) => Se, (Se, oe, ke) => {
              var ne = Th();
              let ge;
              var be = h(ne), xe = h(be);
              {
                var Me = (Je) => {
                  var Ae = Eh();
                  x(Je, Ae);
                };
                Z(xe, (Je) => {
                  n(ke) < n(c) && Je(Me);
                });
              }
              var ye = m(be);
              j(() => {
                se(ne, "aria-current", n(ke) === n(c) ? "step" : void 0), ge = qe(ne, 1, "svelte-1p70u5a", null, ge, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !e.running
                }), F(ye, ` ${r[oe] ?? ""}`);
              }), x(Se, ne);
            });
            var Re = m(he, 2);
            {
              var ie = (Se) => {
                var oe = Rh(), ke = h(oe), ne = h(ke), ge = h(ne), be = m(ne), xe = h(be), Me = m(ke, 2);
                it(Me, 17, () => n(f), ([ye, Je]) => ye, (ye, Je) => {
                  var Ae = /* @__PURE__ */ I(() => ea(n(Je), 2));
                  let ze = () => n(Ae)[0], te = () => n(Ae)[1];
                  var Oe = Ah(), Ke = h(Oe), et = h(Ke), Ze = m(Ke), Fe = h(Ze);
                  j(
                    (We) => {
                      qe(Oe, 1, qo(ze()), "svelte-1p70u5a"), F(et, We), F(Fe, te());
                    },
                    [
                      () => e.batch?.files ? ut(e.batch.counts[ze()] ?? 0) : "–"
                    ]
                  ), x(ye, Oe);
                }), j(
                  (ye, Je) => {
                    F(ge, ye), F(xe, `found${Je ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? ut(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${Nn(e.batch.bytes)}` : ""
                  ]
                ), x(Se, oe);
              };
              Z(Re, (Se) => {
                n(s) || Se(ie);
              });
            }
            var me = m(Re, 2);
            {
              var X = (Se) => {
                var oe = zh(), ke = m(h(oe), 2);
                V("click", ke, function(...ne) {
                  e.onstop?.apply(this, ne);
                }), x(Se, oe);
              }, Ee = (Se) => {
                var oe = Ch(), ke = h(oe);
                let ne;
                var ge = h(ke), be = m(ke, 2);
                {
                  var xe = (ye) => {
                    var Je = Ph();
                    V("click", Je, function(...Ae) {
                      e.oncancel?.apply(this, Ae);
                    }), x(ye, Je);
                  };
                  Z(be, (ye) => {
                    n(s) || ye(xe);
                  });
                }
                var Me = m(be, 2);
                j(
                  (ye) => {
                    ne = qe(ke, 1, "svelte-1p70u5a", null, ne, ye), F(ge, n(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(p)) })
                  ]
                ), V("click", Me, function(...ye) {
                  e.oncontinue?.apply(this, ye);
                }), x(Se, oe);
              };
              Z(me, (Se) => {
                e.running ? Se(X) : Se(Ee, -1);
              });
            }
            j(
              (Se) => {
                F(Y, `${Se ?? ""} `), F(Q, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(z, C);
          };
          Z(O, (z) => {
            e.running !== "drop" && z(M);
          });
        }
        j(
          (z) => {
            se(S, "title", e.batch?.source), F(R, `${z ?? ""} `);
          },
          [
            () => e.batch ? Is(e.batch.source, 72) : ""
          ]
        ), x(_, k);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Pt(["click"]);
var Ih = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Fh = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), jh = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Dh(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Rt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), c = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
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
    } catch (g) {
      await i(), w(a, g.message, !0);
    }
  }
  zt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], g = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = _ ? `${_}…` : g ?? "Add photos";
  }), mn(() => {
    let _ = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), _ = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = zn(), f = Ue(v);
  {
    var p = (_) => {
      {
        let g = /* @__PURE__ */ I(() => n(r).error || n(a));
        bh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Bn.add),
          oncancel: () => u(Bn.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, b = (_) => {
      var g = jh(), k = Ue(g);
      vc(k, {});
      var S = m(k, 2), R = h(S);
      {
        var O = (H) => {
          var P = Ih(), Y = h(P);
          j(() => F(Y, n(a) || "Loading…")), x(H, P);
        }, M = (H) => {
          var P = Fh();
          x(H, P);
        }, z = (H) => {
          {
            let P = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Sh(H, {
              onscan: (Y) => u(() => Bn.scan(Y)),
              get error() {
                return n(P);
              }
            });
          }
        }, C = (H) => {
          Sf(H, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, G = (H) => {
          {
            let P = /* @__PURE__ */ I(() => n(c) === "start" ? null : n(l)), Y = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Nh(H, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(Y);
              },
              onstop: () => u(Bn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? Bn.add() : Bn.scan()),
              oncancel: () => u(Bn.drop)
            });
          }
        };
        Z(R, (H) => {
          n(r) === null ? H(O) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? H(z, 2) : n(c) === "done" && !n(r).running ? H(C, 3) : H(G, -1) : H(M, 1);
        });
      }
      x(_, g);
    };
    Z(f, (_) => {
      n(c) === "review" && !n(r).running ? _(p) : _(b, -1);
    });
  }
  x(t, v), Et();
}
class Bh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, r) {
    this.#e = e, this.#n = Mi(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const qh = /\(.+\)/, Hh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Yh extends Bh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(e, r) {
    let a = qh.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => Hh.has(o.trim())) ? e : `(${e})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => id(s, "change", o)
    );
  }
}
const Ra = "G:\\photos", Rl = [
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
      value: e ? `${Ra}\\${e}\\${t.key}` : `${Ra}\\${t.key}`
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
function pc(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Jo(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Kh(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const zl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ts(t) {
  const { column: e, op: r, value: a } = t;
  if (e in zl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${zl[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Uh(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function gc(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Uh(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const is = (t, e = St, r = St, a = St, s = St) => {
  var o = Wh(), l = h(o), c = h(l), i = m(l, 2), u = h(i), d = h(u), v = m(u, 2), f = h(v);
  j(
    (p, b) => {
      qe(l, 1, qo(e()), "svelte-1vgp6n7"), F(c, r()), F(d, p), F(f, b);
    },
    [
      () => a() === void 0 ? "…" : ut(a()),
      () => a() === void 0 ? "" : Nn(s())
    ]
  ), x(t, o);
};
var Wh = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Gh = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Vh(t, e) {
  Mt(e, !0);
  let r = J(e, "counts", 3, null), a = J(e, "files", 3, null), s = J(e, "filesAt", 3, null), o = J(e, "stale", 3, !1), l = J(e, "busy", 3, !1);
  const c = /* @__PURE__ */ I(() => a() === "loading");
  var i = Gh(), u = h(i);
  let d;
  var v = m(h(u), 2), f = h(v);
  is(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var p = m(f, 2);
  is(p, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = m(u, 2), _ = m(h(b), 2), g = h(_);
  let k;
  var S = h(g);
  is(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  is(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = m(g, 2), M = h(O), z = m(_, 2);
  let C;
  var G = h(z);
  {
    var H = (Q) => {
      var he = un("This can take half a minute.");
      x(Q, he);
    }, P = (Q) => {
      var he = un("Rules changed since this count. Recounting can take half a minute.");
      x(Q, he);
    }, Y = (Q) => {
      var he = un();
      j(() => F(he, `Saved rules only, counted at ${s() ?? ""}.`)), x(Q, he);
    }, K = (Q) => {
      var he = un("Not counted yet.");
      x(Q, he);
    };
    Z(G, (Q) => {
      n(c) ? Q(H) : o() ? Q(P, 1) : a() ? Q(Y, 2) : Q(K, -1);
    });
  }
  j(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = qe(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), O.disabled = n(c), F(M, n(c) ? "Counting…" : "Recount"), C = qe(z, 1, "svelte-1vgp6n7", null, C, { stale: o() });
  }), V("click", O, function(...Q) {
    e.onfiles?.apply(this, Q);
  }), x(t, i), Et();
}
Pt(["click"]);
let Pl = "";
var Xh = /* @__PURE__ */ A('<span class="badge"> </span>'), Zh = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Jh = /* @__PURE__ */ A('<button class="link">Clear</button>'), Qh = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), $h = /* @__PURE__ */ A('<span class="n"> </span>'), ev = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), tv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), nv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), rv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function mc(t, e) {
  Mt(e, !0);
  let r = J(e, "dimensions", 19, () => []), a = J(e, "filters", 19, () => ({})), s = J(e, "onfilter", 3, () => {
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
  }, c = (M) => {
    const [z, C] = [
      l[r()[M - 1]?.name],
      l[r()[M].name]
    ];
    return z !== void 0 && C !== void 0 && z !== C;
  };
  let i = /* @__PURE__ */ $(Rt(Pl)), u = /* @__PURE__ */ $("");
  const d = (M) => a()[M] ?? [], v = /* @__PURE__ */ I(() => r().find((M) => M.name === n(i)) ?? r().find((M) => d(M.name).length > 0) ?? r().find((M) => M.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((M) => n(f).every((z) => M.label.toLowerCase().includes(z))));
  function b(M) {
    w(i, Pl = M, !0), w(u, "");
  }
  function _(M) {
    M.key !== "Escape" || !n(u) || (M.preventDefault(), M.stopPropagation(), w(u, ""));
  }
  function g(M) {
    const z = d(n(v).name);
    s()(n(v).name, z.includes(M) ? z.filter((C) => C !== M) : [...z, M]);
  }
  var k = rv(), S = h(k);
  it(S, 23, r, (M) => M.name, (M, z, C, G) => {
    const H = /* @__PURE__ */ I(() => d(n(z).name).length);
    var P = Zh();
    let Y;
    var K = h(P), Q = h(K), he = m(K, 2);
    {
      var Re = (ie) => {
        var me = Xh(), X = h(me);
        j(() => F(X, n(H))), x(ie, me);
      };
      Z(he, (ie) => {
        n(H) && ie(Re);
      });
    }
    j(
      (ie) => {
        Y = qe(P, 1, "item kind svelte-19tg5h7", null, Y, ie), se(P, "aria-selected", n(z) === n(v)), se(P, "data-current", n(z) === n(v)), F(Q, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(v),
          starts: c(n(C))
        })
      ]
    ), V("click", P, () => b(n(z).name)), x(M, P);
  });
  var R = m(S, 2);
  {
    var O = (M) => {
      var z = nv(), C = h(z), G = h(C), H = h(G), P = m(G, 2);
      {
        var Y = (ie) => {
          var me = Jh();
          V("click", me, () => s()(n(v).name, [])), x(ie, me);
        }, K = /* @__PURE__ */ I(() => d(n(v).name).length);
        Z(P, (ie) => {
          n(K) && ie(Y);
        });
      }
      var Q = m(C, 2);
      {
        var he = (ie) => {
          var me = Qh();
          j(() => se(me, "aria-label", `Search ${n(v).title ?? ""}`)), V("keydown", me, _), tc(me, () => n(u), (X) => w(u, X)), x(ie, me);
        };
        Z(Q, (ie) => {
          n(v).options.length > o && ie(he);
        });
      }
      var Re = m(Q, 2);
      it(
        Re,
        21,
        () => n(p),
        (ie) => ie.value,
        (ie, me) => {
          const X = /* @__PURE__ */ I(() => d(n(v).name).includes(n(me).value));
          var Ee = ev();
          let Se;
          var oe = m(h(Ee), 2), ke = h(oe), ne = m(oe, 2);
          {
            var ge = (be) => {
              var xe = $h(), Me = h(xe);
              j((ye) => F(Me, ye), [() => ut(n(me).count)]), x(be, xe);
            };
            Z(ne, (be) => {
              n(me).count !== null && be(ge);
            });
          }
          j(() => {
            Se = qe(Ee, 1, "item", null, Se, { on: n(X) }), se(Ee, "aria-checked", n(X)), se(Ee, "title", n(me).label), F(ke, n(me).label);
          }), V("click", Ee, () => g(n(me).value)), x(ie, Ee);
        },
        (ie) => {
          var me = tv(), X = h(me);
          j((Ee) => F(X, Ee), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(ie, me);
        }
      ), j(() => {
        se(z, "aria-label", n(v).title), F(H, n(v).title);
      }), x(M, z);
    };
    Z(R, (M) => {
      n(v) && M(O);
    });
  }
  x(t, k), Et();
}
Pt(["click", "keydown"]);
function _c(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function bc(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
var av = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function cs(t, e) {
  Mt(e, !0);
  let r = J(e, "left", 3, 0), a = /* @__PURE__ */ $(null);
  mn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = av();
  let o;
  var l = h(s);
  ts(l, () => e.children), vn(s, (c) => w(a, c), () => n(a)), Qt(s, (c) => $t?.(c)), j(() => {
    se(s, "aria-label", e.label), o = Ct(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), V("keydown", s, function(...c) {
    Vo?.apply(this, c);
  }), ar(1, s, () => Ms, () => ({ duration: 180 })), ar(2, s, () => Ms, () => ({ duration: 110 })), x(t, s), Et();
}
Pt(["keydown"]);
var sv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), ov = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), lv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), iv = /* @__PURE__ */ A("<!> <!>", 1), cv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), uv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function wc(t, e) {
  Mt(e, !0);
  let r = J(e, "offered", 3, null), a = J(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(e, "none", 3, !1), o = J(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), c = /* @__PURE__ */ I(() => e.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ $(null);
  function u(R) {
    const O = { ...e.stacking, ...R };
    a().photos > 0 ? w(i, O, !0) : o()(O);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var v = uv(), f = h(v), p = m(h(f), 2);
  let b;
  var _ = m(f, 2);
  {
    var g = (R) => {
      var O = iv(), M = Ue(O);
      {
        var z = (H) => {
          var P = ov(), Y = m(h(P), 2);
          it(Y, 21, () => n(l), (K) => K.value, (K, Q) => {
            var he = sv();
            let Re;
            var ie = h(he);
            j(() => {
              Re = qe(he, 1, "segment", null, Re, { on: n(Q).value === n(c) }), se(he, "aria-checked", n(Q).value === n(c)), F(ie, n(Q).label);
            }), V("click", he, () => d(n(Q).value)), x(K, he);
          }), x(H, P);
        };
        Z(M, (H) => {
          n(l).length && H(z);
        });
      }
      var C = m(M, 2);
      {
        var G = (H) => {
          var P = lv();
          x(H, P);
        };
        Z(C, (H) => {
          s() && H(G);
        });
      }
      x(R, O);
    };
    Z(_, (R) => {
      e.stacking.on && R(g);
    });
  }
  var k = m(_, 2);
  {
    var S = (R) => {
      var O = cv(), M = h(O), z = h(M), C = m(M, 2), G = h(C), H = m(G, 2);
      j(
        (P) => F(z, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ut(a().photos)]
      ), V("click", G, () => w(i, null)), V("click", H, () => {
        const P = n(i);
        w(i, null), o()(P);
      }), x(R, O);
    };
    Z(k, (R) => {
      n(i) && R(S);
    });
  }
  j(() => {
    se(f, "aria-checked", e.stacking.on), b = qe(p, 1, "switch", null, b, { on: e.stacking.on });
  }), V("click", f, () => u({ on: !e.stacking.on })), x(t, v), Et();
}
Pt(["click"]);
const qt = 4, sr = 220, yc = 340 / sr, As = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, dv = 3;
function Fs(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (As[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
function fv(t, e, r, a, s, o, l = sr) {
  let c = e;
  for (; c < t.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < t.length && (u += la(t[i]), d += la(t[i]) * Fs(o, t[i]), i++, v = (r - qt * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * yc ? l : v)), c = i;
  }
  return c;
}
const Qo = 28, Eo = 34, hv = 24, vv = 160 / sr, xc = 300 / sr, pv = (t, e) => Math.min(e * vv, t * 0.3), gv = 4, Cl = 64, js = 8;
function nr(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + js && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Ll = 2 ** 20;
function mv(t, e, r, a, s) {
  const o = new Float64Array(t.length - e + 1), l = new Float64Array(o.length), c = [];
  for (let i = e; i < t.length; i++) {
    const u = Math.round(la(t[i]) * Ll) / Ll;
    o[i - e + 1] = o[i - e] + u, l[i - e + 1] = l[i - e] + u * Fs(a, t[i]), c.push(nr(t, i, s));
  }
  return {
    day: (i) => c[i - e],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - e] - o[i - e],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = qt * (u - i - 1) + (Qo - qt) * (d - 1);
      return (r - v + l[u - e] - l[i - e]) / (o[u - e] - o[i - e]);
    }
  };
}
function _v(t, e) {
  return t > e * xc ? 2 + 2 * (1 - e / t) : 0.1 + 3 * (t / e - 1) ** 2;
}
function Ol(t, e, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= t; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < e && c < l - 1) break;
      const u = s[c].cost + _v(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = t; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function bv(t, e, r, a, s, o, l, c = sr) {
  const i = a ? t.length : t.length - js, u = (_, g, k) => {
    const S = k > c * xc;
    s(_, g, Math.round(S ? c : k), S);
  }, d = pv(r, c), { day: v, wide: f, fill: p } = mv(t, e, r, o, l);
  let b = e;
  for (; b < i; ) {
    const _ = [];
    let g = b, k = !0;
    for (; g < i && g - b < Cl; ) {
      const M = v(g), z = g > 0 && (g > e ? v(g - 1) : nr(t, g - 1, l)) === M;
      let C = g + 1;
      for (; C < i && v(C) === M; ) C++;
      if (z || p(g, C, 1) < d) break;
      if (C === i && !a) {
        k = !1;
        break;
      }
      _.push({ from: g, to: C }), g = C;
    }
    if (_.length) {
      if (!k || g === i && !a) return b;
      const M = Ol(_.length, d, c, (z, C) => p(_[z].from, _[C - 1].to, C - z));
      g - b >= Cl && g < i && M.length > 2 && (M.length -= 2);
      for (const z of M) u(_[z.from].from, _[z.to - 1].to, z.height);
      b = _[M[M.length - 1].to - 1].to;
      continue;
    }
    if (!k) return b;
    const S = v(b);
    let R = b + 1;
    for (; R < i && v(R) === S; ) R++;
    for (; f(b, R) * c > r * gv; ) {
      let M = b + 1;
      for (; M < R && p(b, M, 1) > c; ) M++;
      u(b, M, p(b, M, 1)), b = M;
    }
    if (R === i && !a) return b;
    const O = b;
    for (const M of Ol(R - O, d, c, (z, C) => p(O + z, O + C, 1)))
      u(O + M.from, O + M.to, M.height);
    b = R;
  }
  return b;
}
const Rs = 28, kc = 14;
function wv(t, e, r, a, s, o, l, c) {
  const i = a ? t.length : t.length - js;
  let u = e;
  for (; u < i; ) {
    let d = u, v = 0, f = r + qt, p = 1 / 0;
    for (; d < i; ) {
      const _ = la(t[d]);
      if (v += _, f += _ * Fs(o, t[d]) - qt, (d === 0 || nr(t, d, l) !== nr(t, d - 1, l)) && (f -= Rs + qt + (d > u ? kc : 0)), d++, p = f / v, p <= c) break;
    }
    if (p > c && !a) break;
    const b = p > c * yc;
    s(u, d, Math.round(b ? c : p), b), u = d;
  }
  return u;
}
function To(t, e, r, a, s, o, l = null, c = !1, i = sr) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + qt : 0;
  const v = (f, p, b, _ = !1) => {
    const g = [];
    for (let S = f; l && S < p; S++) {
      const R = nr(e, S, l), O = S > 0 ? nr(e, S - 1, l) : void 0;
      R !== O && g.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = g.length && !c ? Eo + (f > 0 ? hv : 0) : 0;
    t.push({ top: d + k, height: b, from: f, to: p, lead: k, loose: _, days: g, beside: c }), d += k + b + qt;
  };
  return l ? (c ? wv : bv)(e, r, a, s, v, o, l, i) : fv(e, r, a, s, v, o, i);
}
function Mr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Rs + qt + (l > t.from ? kc : 0) : l > t.from && (o += Qo - qt));
    const c = Fs(a, e[l]), i = Math.round(la(e[l]) * (t.height - c)), u = l === t.to - 1 && !t.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + qt;
  }
  return s;
}
function Nl(t, e, r, a) {
  if (!t.days.length) return [];
  const s = Mr(t, e, r, a);
  return t.beside ? t.days.map((o, l) => {
    const c = s[o.at - t.from].x - qt - Rs;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Rs, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const c = s[o.at - t.from], i = t.days[l + 1], u = i ? s[i.at - t.from].x - Qo / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: t.top - Eo, height: Eo };
  });
}
function yv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Ao(t, e) {
  return As[t] ? yv(e, As[t].steps.length) : [];
}
function Sc(t, e, r, a) {
  const { steps: s, lean: o } = As[t], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, e).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + dv * (u + 1) / e) };
  });
}
function Zs(t, e, r, a, s) {
  const o = Rn(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = t[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Mr(i, e, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Rn(t, e, r) {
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
const Va = [95, 125, 165, sr, 290, 380], Xa = Va[0], $o = Va[Va.length - 1], Mc = "photos.zoom";
function gs(t, e) {
  return (e > 0 ? Va.find((r) => r > t) : Va.filter((r) => r < t).at(-1)) ?? null;
}
function Ec(t) {
  return 100 * Math.log(t / Xa) / Math.log($o / Xa);
}
function Ro(t) {
  return Math.round(Xa * ($o / Xa) ** (t / 100));
}
function xv() {
  const t = Number(localStorage.getItem(Mc));
  return t >= Xa && t <= $o ? t : sr;
}
function kv(t) {
  return localStorage.setItem(Mc, String(t)), t;
}
var Sv = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Mv = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/> <!></div>');
function Il(t, e) {
  Mt(e, !0);
  const r = (_, g = St, k = St, S = St, R = St, O = St, M = St, z = St, C = St) => {
    const G = /* @__PURE__ */ I(() => gs(e.size, g()));
    var H = Sv(), P = h(H), Y = h(P);
    j(() => {
      se(H, "title", S()), se(H, "aria-label", k()), se(H, "aria-disabled", n(G) === null), se(Y, "x", R()), se(Y, "y", O()), se(Y, "width", M()), se(Y, "height", z()), se(Y, "rx", C());
    }), V("pointerdown", H, c), V("pointermove", H, i), V("click", H, () => u(n(G))), x(_, H);
  }, a = /* @__PURE__ */ I(() => Ec(e.size));
  let s = /* @__PURE__ */ $(null), o = 0, l = !1;
  function c(_) {
    o = _.clientX, l = !1, _.currentTarget.setPointerCapture(_.pointerId);
  }
  function i(_) {
    if (!_.buttons || !n(s).offsetWidth || !l && Math.abs(_.clientX - o) < 4) return;
    l = !0;
    const { left: g, width: k, height: S } = n(s).getBoundingClientRect(), R = (_.clientX - g - S / 2) / (k - S);
    e.onzoom(Ro(100 * Math.min(1, Math.max(0, R))));
  }
  function u(_) {
    !l && _ !== null && e.onzoom(_), l = !1;
  }
  var d = Mv();
  let v;
  var f = h(d);
  r(f, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var p = m(f, 2);
  vn(p, (_) => w(s, _), () => n(s));
  var b = m(p, 2);
  r(b, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), j(() => {
    v = Ct(d, "", v, { "--at": n(a) / 100 }), se(p, "aria-valuetext", `${e.size ?? ""} pixels tall`), Ir(p, n(a));
  }), V("input", p, (_) => e.onzoom(Ro(_.currentTarget.valueAsNumber))), x(t, d), Et();
}
Pt(["pointerdown", "pointermove", "click", "input"]);
var Ev = /* @__PURE__ */ A('<span class="badge"> </span>'), Tv = /* @__PURE__ */ A("Filters<!>", 1), Av = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Rv = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), zv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Pv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Cv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Lv = /* @__PURE__ */ A("<div><!> <!></div>"), Ov = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Nv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Iv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Fv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), jv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Dv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Bv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), qv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Hv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Yv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Kv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Uv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Wv(t, e) {
  Mt(e, !0);
  const r = (B, ee = St, ve) => {
    let _e = /* @__PURE__ */ Ja(() => Lo(ve?.(), !1));
    var re = Av();
    let fe;
    var je = h(re);
    {
      var Ve = (He) => {
        var $e = un();
        j(() => F($e, n(oe))), x(He, $e);
      }, Qe = (He) => {
        var $e = Tv(), _t = m(Ue($e));
        {
          var ue = (xt) => {
            var Dt = Ev(), Wt = h(Dt);
            j(() => F(Wt, n(ke))), x(xt, Dt);
          };
          Z(_t, (xt) => {
            n(ke) && xt(ue);
          });
        }
        x(He, $e);
      }, nt = (He) => {
        var $e = un();
        j(() => F($e, c().on ? "Stacks" : "Stacks off")), x(He, $e);
      };
      Z(je, (He) => {
        ee() === "sort" ? He(Ve) : ee() === "filters" ? He(Qe, 1) : He(nt, -1);
      });
    }
    j(() => {
      fe = qe(re, 1, "menu svelte-zne36e", null, fe, { open: n(Q) === ee(), on: n(_e) }), se(re, "aria-expanded", n(Q) === ee());
    }), V("click", re, (He) => Ae(ee(), He)), x(B, re);
  };
  let a = J(e, "facets", 3, null), s = J(e, "filters", 19, () => ({})), o = J(e, "sort", 3, "newest"), l = J(e, "dates", 3, null), c = J(e, "stacking", 19, () => ({ on: !1, level: null })), i = J(e, "total", 3, null), u = J(e, "tiles", 3, null), d = J(e, "stacked", 3, null), v = J(e, "loading", 3, !1), f = J(e, "day", 3, null), p = J(e, "selecting", 3, !1), b = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = J(e, "onfilter", 3, () => {
  }), g = J(e, "onsort", 3, () => {
  }), k = J(e, "ondates", 3, () => {
  }), S = J(e, "onstack", 3, () => {
  }), R = J(e, "onzoom", 3, () => {
  }), O = J(e, "onclear", 3, () => {
  }), M = J(e, "onday", 3, () => {
  }), z = J(e, "onleaveday", 3, () => {
  }), C = J(e, "onselecting", 3, () => {
  }), G = J(e, "oncopy", 3, () => {
  }), H = J(e, "ondeselect", 3, () => {
  }), P = J(e, "onstackthese", 3, null), Y = J(e, "fixing", 3, !1), K = J(e, "ontriage", 3, () => {
  }), Q = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), he = /* @__PURE__ */ $(null), Re = /* @__PURE__ */ $(0), ie = /* @__PURE__ */ $(null);
  const me = /* @__PURE__ */ I(() => u() ?? i()), X = /* @__PURE__ */ I(() => c().on ? d() ?? 0 : 0), Ee = /* @__PURE__ */ I(() => _c(a(), s())), Se = /* @__PURE__ */ I(() => a()?.sorts ?? []), oe = /* @__PURE__ */ I(() => n(Se).find((B) => B.value === o())?.label ?? o()), ke = /* @__PURE__ */ I(() => Object.values(s()).reduce((B, ee) => B + ee.length, 0)), ne = /* @__PURE__ */ I(() => bc(n(Ee), s()));
  function ge(B) {
    _()(B.dimension, s()[B.dimension].filter((ee) => ee !== B.value));
  }
  let be = /* @__PURE__ */ $(!1);
  const xe = /* @__PURE__ */ I(() => n(Q) === "filters" ? n(be) : n(ne).length > 0), Me = { sort: 216, filters: 540, stacks: 304, more: 176 }, ye = /* @__PURE__ */ I(() => Math.min(Me[n(Q)] ?? 0, n(Re))), Je = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(ie)?.offsetLeft ?? 0) - 13, n(Re) - n(ye))));
  function Ae(B, ee) {
    w(ie, ee.currentTarget, !0), w(be, n(ne).length > 0), w(Q, n(Q) === B ? "" : B, !0);
  }
  function ze() {
    w(Q, ""), n(ie)?.focus({ preventScroll: !0 });
  }
  function te(B) {
    B.key === "Escape" && n(Q) && ze();
  }
  function Oe(B) {
    n(Q) && !B.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  function Ke(B) {
    n(Q) && !B.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  zt(() => {
    f()?.day, w(Q, "");
  }), mn(() => {
    const B = new ResizeObserver(([ee]) => {
      const ve = Math.round(ee.borderBoxSize?.[0]?.blockSize ?? ee.contentRect.height);
      document.documentElement.style.setProperty("--header-h", ve + "px");
    });
    return B.observe(n(he)), () => {
      B.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var et = Uv();
  Lt("keydown", sn, te), Lt("pointerdown", sn, Oe), Lt("focusin", sn, Ke);
  var Ze = Ue(et), Fe = h(Ze), We = h(Fe);
  let we;
  var Ie = h(We), Ne = h(Ie), tt = h(Ne), Ge = m(Ne, 2), Ye = h(Ge), at = m(Ge, 2);
  {
    var gt = (B) => {
      var ee = Rv(), ve = m(Ue(ee), 2), _e = h(ve), re = m(ve, 2), fe = h(re);
      j(
        (je) => {
          F(_e, je), F(fe, n(X) === 1 ? "stack" : "stacks");
        },
        [() => ut(n(X))]
      ), x(B, ee);
    };
    Z(at, (B) => {
      n(X) && B(gt);
    });
  }
  Qt(We, (B) => $t?.(B));
  var dt = m(Fe, 2), bt = h(dt);
  let ot;
  var lt = h(bt);
  {
    var mt = (B) => {
      var ee = zv(), ve = Ue(ee), _e = h(ve), re = m(ve, 2), fe = h(re), je = m(fe, 2), Ve = h(je), Qe = m(je, 2), nt = m(re, 2), He = h(nt);
      r(He, () => "stacks", () => !c().on);
      var $e = m(He, 2);
      Il($e, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var _t = m($e, 2);
      Mo(_t, {}), j(
        (ue, xt, Dt) => {
          se(fe, "title", ue), fe.disabled = !f().previous, F(Ve, xt), se(Qe, "title", Dt), Qe.disabled = !f().next;
        },
        [
          () => f().previous ? Sr(f().previous) : "No earlier photos",
          () => Sr(f().day),
          () => f().next ? Sr(f().next) : "No later photos"
        ]
      ), V("click", _e, () => z()()), V("click", fe, () => M()(f().previous)), V("click", Qe, () => M()(f().next)), x(B, ee);
    }, D = (B) => {
      var ee = Ov(), ve = Ue(ee), _e = h(ve);
      r(_e, () => "sort");
      var re = m(_e, 2);
      r(re, () => "filters", () => n(ke) > 0);
      var fe = m(re, 2);
      r(fe, () => "stacks", () => !c().on);
      var je = m(fe, 2);
      let Ve;
      var Qe = m(je, 2);
      {
        var nt = (Dt) => {
          var Wt = Lv();
          let bn;
          var Ot = h(Wt);
          it(Ot, 17, () => n(ne), (Ft) => Ft.dimension + " " + Ft.value, (Ft, le) => {
            var De = Pv(), Xe = h(De), ft = h(Xe);
            j(() => {
              se(De, "title", `${n(le).title ?? ""}: ${n(le).label ?? ""}`), se(De, "aria-label", `Remove ${n(le).title ?? ""}: ${n(le).label ?? ""}`), F(ft, n(le).label);
            }), V("click", De, () => ge(n(le))), x(Ft, De);
          });
          var Ht = m(Ot, 2);
          {
            var Gt = (Ft) => {
              var le = Cv();
              V("click", le, () => O()()), x(Ft, le);
            };
            Z(Ht, (Ft) => {
              n(ne).length > 1 && Ft(Gt);
            });
          }
          j(() => bn = qe(Wt, 1, "chips svelte-zne36e", null, bn, { waiting: !n(xe) })), x(Dt, Wt);
        };
        Z(Qe, (Dt) => {
          (n(ne).length || n(xe)) && Dt(nt);
        });
      }
      var He = m(ve, 2), $e = h(He);
      Il($e, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var _t = m($e, 2);
      Mo(_t, {});
      var ue = m(_t, 2);
      let xt;
      j(() => {
        Ve = qe(je, 1, "menu svelte-zne36e", null, Ve, { on: p() }), se(je, "aria-checked", p()), xt = qe(ue, 1, "menu round svelte-zne36e", null, xt, { open: n(Q) === "more" }), se(ue, "aria-expanded", n(Q) === "more");
      }), V("click", je, () => C()(!p())), V("click", ue, (Dt) => Ae("more", Dt)), x(B, ee);
    };
    Z(lt, (B) => {
      f() ? B(mt) : B(D, -1);
    });
  }
  Qt(bt, (B) => $t?.(B));
  var T = m(bt, 2);
  {
    var U = (B) => {
      cs(B, {
        label: "Sort",
        get left() {
          return n(Je);
        },
        get width() {
          return n(ye);
        },
        children: (ee, ve) => {
          var _e = jv(), re = Ue(_e);
          it(re, 23, () => n(Se), (Ve) => Ve.value, (Ve, Qe, nt) => {
            var He = Nv();
            let $e;
            var _t = h(He), ue = h(_t);
            j(() => {
              $e = qe(He, 1, "item svelte-zne36e", null, $e, {
                pair: n(nt) > 0 && n(nt) % 2 === 0,
                on: n(Qe).value === o()
              }), se(He, "aria-checked", n(Qe).value === o()), se(He, "data-current", n(Qe).value === o()), F(ue, n(Qe).label);
            }), V("click", He, () => {
              g()(n(Qe).value), ze();
            }), x(Ve, He);
          });
          var fe = m(re, 2);
          {
            var je = (Ve) => {
              var Qe = Fv(), nt = m(h(Qe), 2);
              it(nt, 21, () => Uo, (He) => He.value, (He, $e) => {
                var _t = Iv();
                let ue;
                var xt = h(_t);
                j(() => {
                  ue = qe(_t, 1, "segment", null, ue, { on: n($e).value === l() }), se(_t, "aria-checked", n($e).value === l()), F(xt, n($e).label);
                }), V("click", _t, () => k()(n($e).value)), x(He, _t);
              }), x(Ve, Qe);
            };
            Z(fe, (Ve) => {
              l() !== null && Ve(je);
            });
          }
          x(ee, _e);
        },
        $$slots: { default: !0 }
      });
    }, de = (B) => {
      cs(B, {
        label: "Filters",
        get left() {
          return n(Je);
        },
        get width() {
          return n(ye);
        },
        children: (ee, ve) => {
          mc(ee, {
            get dimensions() {
              return n(Ee);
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
    }, Te = (B) => {
      cs(B, {
        label: "Stacks",
        get left() {
          return n(Je);
        },
        get width() {
          return n(ye);
        },
        children: (ee, ve) => {
          {
            let _e = /* @__PURE__ */ I(() => a()?.stacking), re = /* @__PURE__ */ I(() => !v() && i() !== null && i() === u());
            wc(ee, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(_e);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(re);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Pe = (B) => {
      cs(B, {
        label: "More",
        get left() {
          return n(Je);
        },
        get width() {
          return n(ye);
        },
        children: (ee, ve) => {
          var _e = Dv(), re = h(_e), fe = m(re, 2);
          V("click", re, () => location.assign("/add")), V("click", fe, () => K()()), x(ee, _e);
        },
        $$slots: { default: !0 }
      });
    };
    Z(T, (B) => {
      n(Q) === "sort" ? B(U) : n(Q) === "filters" ? B(de, 1) : n(Q) === "stacks" ? B(Te, 2) : n(Q) === "more" && B(Pe, 3);
    });
  }
  vn(Ze, (B) => w(he, B), () => n(he));
  var Be = m(Ze, 2);
  {
    var N = (B) => {
      var ee = Kv(), ve = h(ee);
      {
        var _e = (fe) => {
          var je = Hv(), Ve = Ue(je), Qe = h(Ve), nt = h(Qe), He = m(Qe, 2), $e = h(He), _t = m(He, 2);
          {
            var ue = (Ot) => {
              var Ht = Bv(), Gt = m(Ue(Ht), 2), Ft = h(Gt), le = m(Gt, 2), De = h(le);
              j(
                (Xe) => {
                  F(Ft, Xe), F(De, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => ut(b().stacks)]
              ), x(Ot, Ht);
            };
            Z(_t, (Ot) => {
              b().stacks && Ot(ue);
            });
          }
          var xt = m(Ve, 2);
          {
            var Dt = (Ot) => {
              var Ht = qv();
              j(() => Ht.disabled = Y()), V("click", Ht, () => P()()), x(Ot, Ht);
            };
            Z(xt, (Ot) => {
              P() && Ot(Dt);
            });
          }
          var Wt = m(xt, 2), bn = m(Wt, 2);
          j(
            (Ot) => {
              F(nt, Ot), F($e, b().photos === 1 ? "photo" : "photos");
            },
            [() => ut(b().photos)]
          ), V("click", Wt, () => G()()), V("click", bn, () => H()()), x(fe, je);
        }, re = (fe) => {
          var je = Yv(), Ve = m(Ue(je), 2);
          V("click", Ve, () => C()(!1)), x(fe, je);
        };
        Z(ve, (fe) => {
          b().photos ? fe(_e) : fe(re, -1);
        });
      }
      Qt(ee, (fe) => $t?.(fe)), ar(1, ee, () => Es, () => ({ duration: 180 })), ar(2, ee, () => Es, () => ({ duration: 120 })), x(B, ee);
    };
    Z(Be, (B) => {
      p() && !f() && B(N);
    });
  }
  j(
    (B) => {
      we = qe(We, 1, "glass lifts tally svelte-zne36e", null, we, { paired: c().on, loading: v() }), se(We, "aria-busy", v()), F(tt, B), F(Ye, n(me) === 1 ? "photo" : "photos"), ot = qe(bt, 1, "glass lifts bar svelte-zne36e", null, ot, { chipped: n(xe) });
    },
    [() => n(me) === null ? "…" : ut(n(me))]
  ), qr(dt, "clientWidth", (B) => w(Re, B)), x(t, et), Et();
}
Pt(["click"]);
function Gv(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Vv(t, { delay: e = 0, duration: r = 400, easing: a = Gv, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, c = s === "y" ? "height" : "width", i = parseFloat(o[c]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), b = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: e,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${c}: ${k * i}px;padding-${u[0]}: ${k * v}px;padding-${u[1]}: ${k * f}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * b}px;border-${u[0]}-width: ${k * _}px;border-${u[1]}-width: ${k * g}px;min-${c}: 0`
  };
}
var Xv = /* @__PURE__ */ _n('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Tc(t, e) {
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
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2"
  };
  var a = Xv(), s = h(a);
  j(() => se(s, "d", r[e.name])), x(t, a);
}
var Zv = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function us(t, e) {
  Mt(e, !0);
  let r = J(e, "slim", 3, !1), a = /* @__PURE__ */ $(null);
  mn(() => n(a).focus({ preventScroll: !0 }));
  function s(i, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return i.style.transformOrigin = `${e.from - i.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const f = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * f}px) scale(${1 - 0.1 * f})`;
      }
    };
  }
  var o = Zv();
  let l;
  var c = h(o);
  ts(c, () => e.children), vn(o, (i) => w(a, i), () => n(a)), Qt(o, (i) => $t?.(i)), j(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), se(o, "aria-label", e.label);
  }), V("keydown", o, function(...i) {
    Vo?.apply(this, i);
  }), ar(1, o, () => s, () => ({ duration: 240 })), ar(2, o, () => s, () => ({ duration: 120 })), x(t, o), Et();
}
Pt(["keydown"]);
var Jv = /* @__PURE__ */ _n('<rect width="4" height="4" rx="1.1"></rect>'), Qv = /* @__PURE__ */ _n('<rect width="7.5" height="7.5" rx="2"></rect>'), $v = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button></div>');
function ep(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ $(!1);
  const a = /* @__PURE__ */ I(() => Ec(e.size) / 100);
  function s(_) {
    const g = gs(e.size, _);
    g !== null && e.onzoom(g);
  }
  function o(_) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    g && (_.preventDefault(), _.stopPropagation(), s(g));
  }
  var l = $v();
  let c, i;
  var u = h(l), d = h(u);
  it(d, 20, () => [4, 10, 16], Sn, (_, g) => {
    var k = zn(), S = Ue(k);
    it(S, 16, () => [4, 10, 16], Sn, (R, O) => {
      var M = Jv();
      j(() => {
        se(M, "x", g), se(M, "y", O);
      }), x(R, M);
    }), x(_, k);
  });
  var v = m(u, 2), f = m(h(v), 4), p = m(v, 2), b = h(p);
  it(b, 20, () => [3.5, 13], Sn, (_, g) => {
    var k = zn(), S = Ue(k);
    it(S, 16, () => [3.5, 13], Sn, (R, O) => {
      var M = Qv();
      j(() => {
        se(M, "x", g), se(M, "y", O);
      }), x(R, M);
    }), x(_, k);
  }), j(
    (_, g) => {
      c = qe(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Ct(l, "", i, { "--at": n(a) }), u.disabled = _, se(f, "aria-valuetext", `${e.size ?? ""} pixels tall`), Ir(f, n(a) * 100), p.disabled = g;
    },
    [
      () => gs(e.size, -1) === null,
      () => gs(e.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", f, (_) => e.onzoom(Ro(_.currentTarget.valueAsNumber))), V("keydown", f, o), V("pointerdown", f, () => w(r, !0)), V("pointerup", f, () => w(r, !1)), Lt("pointercancel", f, () => w(r, !1)), V("change", f, () => w(r, !1)), V("click", p, () => s(1)), x(t, l), Et();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ga = (t, e = St, r = St, a = St, s) => {
  let o = /* @__PURE__ */ Ja(() => Lo(s?.(), !1));
  var l = rp(), c = h(l);
  Tc(c, {
    get name() {
      return e();
    }
  }), j(() => {
    se(l, "aria-label", r()), l.disabled = n(o);
  }), V("click", l, function(...i) {
    a()?.apply(this, i);
  }), x(t, l);
}, Fl = (t, e = St, r = St, a = St, s = St) => {
  var o = op();
  it(o, 21, r, (l) => l.value, (l, c) => {
    var i = sp();
    let u;
    var d = h(i);
    j(() => {
      u = qe(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), se(i, "aria-checked", n(c).value === a()), F(d, n(c).label);
    }), V("click", i, () => s()(n(c).value)), x(l, i);
  }), j(() => se(o, "aria-label", e())), x(t, o);
};
var tp = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), np = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), rp = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), ap = /* @__PURE__ */ A("<!> <!> <!>", 1), sp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), op = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), lp = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ip = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), cp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), up = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), dp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), fp = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), hp = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), vp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), jl = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), pp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), gp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), mp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), _p = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), bp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), wp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), yp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), xp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function kp(t, e) {
  Mt(e, !0);
  const r = (T, U = St, de = St, Te = St, Pe) => {
    let Be = /* @__PURE__ */ Ja(() => Lo(Pe?.(), 0));
    var N = np();
    let B;
    var ee = h(N);
    Tc(ee, {
      get name() {
        return de();
      }
    });
    var ve = m(ee, 2);
    {
      var _e = (re) => {
        var fe = tp(), je = h(fe);
        j(() => F(je, n(Be))), x(re, fe);
      };
      Z(ve, (re) => {
        n(Be) && re(_e);
      });
    }
    j(() => {
      B = qe(N, 1, "tool svelte-cmxzsd", null, B, { on: n(K) === U() }), se(N, "aria-label", Te()), se(N, "aria-expanded", n(K) === U());
    }), V("click", N, (re) => Je(U(), re)), x(T, N);
  }, a = (T) => {
    var U = ap(), de = Ue(U);
    r(de, () => "stacks", () => "stacks", () => "Stacks");
    var Te = m(de, 2);
    r(Te, () => "zoom", () => "zoom", () => "Zoom");
    var Pe = m(Te, 2);
    ga(Pe, () => n(ie) === "dark" ? "sun" : "moon", () => n(ie) === "dark" ? "White background" : "Black background", () => () => w(ie, Zo(n(ie) === "dark" ? "light" : "dark"), !0)), x(T, U);
  };
  let s = J(e, "facets", 3, null), o = J(e, "filters", 19, () => ({})), l = J(e, "sort", 3, "newest"), c = J(e, "dates", 3, null), i = J(e, "stacking", 19, () => ({ on: !1, level: null })), u = J(e, "total", 3, null), d = J(e, "tiles", 3, null), v = J(e, "stacked", 3, null), f = J(e, "loading", 3, !1), p = J(e, "day", 3, null), b = J(e, "selecting", 3, !1), _ = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = J(e, "onfilter", 3, () => {
  }), k = J(e, "onsort", 3, () => {
  }), S = J(e, "ondates", 3, () => {
  }), R = J(e, "onstack", 3, () => {
  }), O = J(e, "onzoom", 3, () => {
  }), M = J(e, "onclear", 3, () => {
  }), z = J(e, "onday", 3, () => {
  }), C = J(e, "onleaveday", 3, () => {
  }), G = J(e, "onselecting", 3, () => {
  }), H = J(e, "oncopy", 3, () => {
  }), P = J(e, "onstackthese", 3, null), Y = J(e, "fixing", 3, !1), K = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), Q = /* @__PURE__ */ $(0), he = null, Re = /* @__PURE__ */ $(null), ie = /* @__PURE__ */ $(Rt(Xo()));
  const me = /* @__PURE__ */ I(() => d() ?? u()), X = /* @__PURE__ */ I(() => i().on ? v() ?? 0 : 0), Ee = /* @__PURE__ */ I(() => _c(s(), o())), Se = /* @__PURE__ */ I(() => bc(n(Ee), o())), oe = /* @__PURE__ */ I(() => b() && !p()), ke = (T, U) => `${ut(T)} ${T === 1 ? U : U + "s"}`, ne = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, ge = /* @__PURE__ */ I(() => s()?.sorts ?? []), be = /* @__PURE__ */ I(() => n(ge).flatMap((T, U) => U % 2 ? [] : [
    {
      name: ne[T.value] ?? T.label,
      ways: n(ge).slice(U, U + 2)
    }
  ])), xe = /* @__PURE__ */ I(() => n(be).find(({ ways: T }) => T.some((U) => U.value === l()))), Me = /* @__PURE__ */ I(() => n(ge).find((T) => T.value === l())?.label ?? "");
  function ye(T) {
    g()(T.dimension, o()[T.dimension].filter((U) => U !== T.value));
  }
  function Je(T, U) {
    he = U.currentTarget;
    const { left: de, width: Te } = he.getBoundingClientRect();
    w(Q, de + Te / 2), w(K, n(K) === T ? "" : T, !0);
  }
  function Ae(T) {
    T.key !== "Escape" || !n(K) || (w(K, ""), he?.focus({ preventScroll: !0 }));
  }
  function ze(T) {
    !n(K) || T.target.closest(".popover, .pill") || (T.preventDefault(), T.stopPropagation(), w(K, ""));
  }
  zt(() => {
    p()?.day, n(oe), w(K, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(K) ? "hidden" : "visible"));
  const te = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const T = document.documentElement.style, U = new ResizeObserver(() => T.setProperty("--header-h", `calc(${n(Re).offsetHeight}px - var(--header-top))`));
    U.observe(n(Re));
    for (const [de, Te] of Object.entries(te)) T.setProperty(de, Te);
    return () => {
      U.disconnect();
      for (const de in te) T.removeProperty(de);
    };
  });
  var Oe = xp();
  Lt("keydown", sn, Ae), Lt("click", sn, ze, !0);
  var Ke = Ue(Oe), et = h(Ke);
  let Ze;
  var Fe = h(et), We = m(et, 2), we = h(We), Ie = m(We, 2);
  {
    var Ne = (T) => {
      var U = ip();
      it(U, 21, () => n(Se), (de) => de.dimension + " " + de.value, (de, Te) => {
        var Pe = lp(), Be = h(Pe), N = h(Be);
        j(() => {
          se(Pe, "aria-label", `Remove ${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), F(N, n(Te).label);
        }), V("click", Pe, () => ye(n(Te))), x(de, Pe);
      }), x(T, U);
    };
    Z(Ie, (T) => {
      n(Se).length && !p() && T(Ne);
    });
  }
  vn(Ke, (T) => w(Re, T), () => n(Re));
  var tt = m(Ke, 2);
  let Ge;
  var Ye = h(tt);
  {
    var at = (T) => {
      var U = vp(), de = Ue(U);
      ga(de, () => "close", () => "Stop selecting", () => () => G()(!1));
      var Te = m(de, 2), Pe = h(Te);
      {
        var Be = (ve) => {
          var _e = up(), re = Ue(_e), fe = h(re), je = m(re, 2);
          {
            var Ve = (Qe) => {
              var nt = cp(), He = h(nt);
              j(($e) => F(He, $e), [() => ke(_().stacks, "stack")]), x(Qe, nt);
            };
            Z(je, (Qe) => {
              _().stacks && Qe(Ve);
            });
          }
          j((Qe) => F(fe, Qe), [() => ke(_().photos, "photo")]), x(ve, _e);
        }, N = (ve) => {
          var _e = dp();
          x(ve, _e);
        };
        Z(Pe, (ve) => {
          _().photos ? ve(Be) : ve(N, -1);
        });
      }
      var B = m(Te, 2);
      {
        var ee = (ve) => {
          var _e = hp(), re = Ue(_e), fe = m(re, 2);
          {
            var je = (Ve) => {
              var Qe = fp();
              j(() => Qe.disabled = Y()), V("click", Qe, () => P()()), x(Ve, Qe);
            };
            Z(fe, (Ve) => {
              P() && Ve(je);
            });
          }
          V("click", re, () => H()()), x(ve, _e);
        };
        Z(B, (ve) => {
          _().photos && ve(ee);
        });
      }
      x(T, U);
    }, gt = (T) => {
      var U = jl(), de = Ue(U);
      ga(de, () => "close", () => "Back to all photos", () => () => C()());
      var Te = m(de, 2);
      ga(Te, () => "back", () => "Previous day", () => () => z()(p().previous), () => !p().previous);
      var Pe = m(Te, 2);
      ga(Pe, () => "next", () => "Next day", () => () => z()(p().next), () => !p().next);
      var Be = m(Pe, 2);
      a(Be), x(T, U);
    }, dt = (T) => {
      var U = jl(), de = Ue(U);
      r(de, () => "filters", () => "filter", () => "Filters", () => n(Se).length);
      var Te = m(de, 2);
      r(Te, () => "sort", () => "sort", () => "Sort");
      var Pe = m(Te, 2);
      a(Pe);
      var Be = m(Pe, 2);
      ga(Be, () => "select", () => "Select", () => () => G()(!0)), x(T, U);
    };
    Z(Ye, (T) => {
      n(oe) ? T(at) : p() ? T(gt, 1) : T(dt, -1);
    });
  }
  Qt(tt, (T) => $t?.(T));
  var bt = m(tt, 2);
  {
    var ot = (T) => {
      us(T, {
        label: "Filters",
        get from() {
          return n(Q);
        },
        children: (U, de) => {
          var Te = gp(), Pe = Ue(Te), Be = m(h(Pe), 2);
          {
            var N = (ve) => {
              var _e = pp(), re = Ue(_e), fe = h(re), je = m(re, 2);
              j((Ve) => F(fe, Ve), [
                () => n(me) === null ? "" : ke(n(me), "photo")
              ]), V("click", je, () => M()()), x(ve, _e);
            };
            Z(Be, (ve) => {
              n(Se).length && ve(N);
            });
          }
          var B = m(Pe, 2), ee = h(B);
          mc(ee, {
            get dimensions() {
              return n(Ee);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), x(U, Te);
        },
        $$slots: { default: !0 }
      });
    }, lt = (T) => {
      us(T, {
        label: "Sort",
        get from() {
          return n(Q);
        },
        children: (U, de) => {
          var Te = wp(), Pe = m(Ue(Te), 2), Be = h(Pe);
          it(Be, 21, () => n(be), (_e) => _e.name, (_e, re) => {
            var fe = mp();
            let je;
            var Ve = h(fe), Qe = h(Ve);
            j(() => {
              je = qe(fe, 1, "item svelte-cmxzsd", null, je, { on: n(re) === n(xe) }), se(fe, "aria-checked", n(re) === n(xe)), F(Qe, n(re).name);
            }), V("click", fe, () => n(re) !== n(xe) && k()(n(re).ways[0].value)), x(_e, fe);
          });
          var N = m(Be, 2);
          {
            var B = (_e) => {
              var re = _p(), fe = h(re);
              Fl(fe, () => "Order", () => n(xe).ways, l, k), x(_e, re);
            };
            Z(N, (_e) => {
              n(xe) && _e(B);
            });
          }
          var ee = m(N, 2);
          {
            var ve = (_e) => {
              var re = bp(), fe = m(h(re), 2);
              Fl(fe, () => "Dates", () => Uo, c, S), ar(3, re, () => Vv, () => ({ duration: 200 })), x(_e, re);
            };
            Z(ee, (_e) => {
              c() !== null && _e(ve);
            });
          }
          x(U, Te);
        },
        $$slots: { default: !0 }
      });
    }, mt = (T) => {
      us(T, {
        label: "Stacks",
        get from() {
          return n(Q);
        },
        children: (U, de) => {
          var Te = yp(), Pe = h(Te);
          {
            let Be = /* @__PURE__ */ I(() => s()?.stacking), N = /* @__PURE__ */ I(() => !f() && u() !== null && u() === d());
            wc(Pe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(N);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(U, Te);
        },
        $$slots: { default: !0 }
      });
    }, D = (T) => {
      us(T, {
        label: "Zoom",
        get from() {
          return n(Q);
        },
        slim: !0,
        children: (U, de) => {
          ep(U, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Z(bt, (T) => {
      n(K) === "filters" ? T(ot) : n(K) === "sort" ? T(lt, 1) : n(K) === "stacks" ? T(mt, 2) : n(K) === "zoom" && T(D, 3);
    });
  }
  j(
    (T, U) => {
      se(et, "aria-busy", f()), Ze = qe(et, 1, "svelte-cmxzsd", null, Ze, { loading: f() }), F(Fe, T), F(we, U), Ge = qe(tt, 1, "glass pill svelte-cmxzsd", null, Ge, { picking: n(oe) });
    },
    [
      () => p() ? Sr(p().day, "short") : n(me) === null ? "…" : ke(n(me), "photo"),
      () => [
        p() ? n(me) !== null && ke(n(me), "photo") : n(Me),
        n(X) > 0 && ke(n(X), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(t, Oe), Et();
}
Pt(["click"]);
const Sp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Dl = "That photo is no longer in the library.", Bl = "The file for that photo is not where it should be.", Mp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Dl,
  "/api/reveal 404": Dl,
  "/api/reveal 403": Bl,
  "/api/reveal 409": Bl
};
function Ep(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Sp.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Mp[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Tp(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Ap(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = Tp } = a, c = getComputedStyle(t), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Rp(t), f = t.clientWidth / r.width / v, p = t.clientHeight / r.height / v, b = e.left + e.width * u, _ = e.top + e.height * d, g = r.left + r.width * u, k = r.top + r.height * d, S = (b - g) * f, R = (_ - k) * p, O = e.width / r.width, M = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (z, C) => {
      var G = C * S, H = C * R, P = z + C * O, Y = z + C * M;
      return `transform: ${i} translate(${G}px, ${H}px) scale(${P}, ${Y});`;
    }
  };
}
function Rp(t) {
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
function zp(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Pp(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Cp(t) {
  return { action: "remove", photos: [t.s] };
}
function Lp(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Op(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Np = 25;
function ql(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = la(o) * r;
    s + qt + l > e && (a.push([]), s = -qt), a.at(-1).push(l), s += qt + l;
  }
  return a;
}
function Hl(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(la)));
  const o = (d) => {
    const v = ql(t, e, d).length;
    return v * d + qt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Np && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ql(t, e, a), c = (d) => d.reduce((v, f) => v + f, 0) + qt * (d.length - 1), i = (e - Math.max(...l.map(c))) / 2, u = (r - l.length * a - qt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = i;
    return d.map((p) => {
      const b = {
        x: Math.round(f),
        y: Math.round(u + v * (a + qt)),
        w: Math.round(p),
        h: Math.round(a)
      };
      return f += p + qt, b;
    });
  });
}
function Yl(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Ip(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const Js = (t) => {
  var e = Fp();
  x(t, e);
};
var Fp = /* @__PURE__ */ _n('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), jp = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Dp = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Bp = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), qp = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Hp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Yp = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Kp = /* @__PURE__ */ A("<div><!> <!></div>"), Up = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Wp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Gp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Vp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Xp = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Zp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Jp(t, e) {
  Mt(e, !0);
  const r = (le, De = St) => {
    var Xe = jp(), ft = Ue(Xe), Yt = m(ft, 2);
    let Vt;
    j(
      (Gn) => {
        se(ft, "src", `/t/${De().s ?? ""}.webp`), se(Yt, "src", `/d/${De().s ?? ""}.webp`), se(Yt, "decoding", n(X) >= 0 ? "sync" : "async"), Vt = qe(Yt, 1, "svelte-5g1i2z", null, Vt, Gn);
      },
      [() => ({ loaded: n(Q).has(De().id) })]
    ), Lt("load", Yt, () => w(Q, new Set(n(Q)).add(De().id), !0)), x(le, Xe);
  };
  let a = J(e, "frames", 19, () => []), s = J(e, "cover", 3, null), o = J(e, "origin", 3, null), l = J(e, "prints", 19, () => /* @__PURE__ */ new Map()), c = J(e, "caption", 3, async () => null), i = J(e, "onsameday", 3, null), u = J(e, "name", 3, null), d = J(e, "onfix", 3, () => {
  }), v = J(e, "fixing", 3, !1), f = J(e, "still", 3, !1), p = J(e, "back", 3, !1), b = J(e, "forward", 3, !1), _ = J(e, "onstep", 3, () => {
  }), g = J(e, "onreveal", 3, () => {
  }), k = J(e, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(Rt(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(Rt(document.documentElement.clientHeight));
  const O = 84, M = 44, z = /* @__PURE__ */ I(() => n(S) < 640), C = /* @__PURE__ */ I(() => n(z) ? 64 : 28), G = /* @__PURE__ */ I(() => n(z) ? 12 : 72), H = /* @__PURE__ */ I(() => a().length > 1), P = /* @__PURE__ */ I(() => n(H) ? `${a().length} photos in this stack` : "One photo"), Y = /* @__PURE__ */ I(() => a().findIndex((le) => le.id === s()));
  let K = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Set()));
  const he = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(G) * 2)), Re = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(C) - O)), ie = /* @__PURE__ */ I(() => Hl(a(), n(he), n(Re)));
  let me = /* @__PURE__ */ $(null);
  const X = /* @__PURE__ */ I(() => Ip(a(), n(me))), Ee = /* @__PURE__ */ I(() => n(ie).map((le, De) => De === n(X) ? Hl([a()[De]], n(he), n(Re))[0] : le)), Se = /* @__PURE__ */ I(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), oe = /* @__PURE__ */ I(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(Y))]);
  function ke(le, De, Xe) {
    const ft = le.id === s() || Xe === n(X) ? o() : l().get(le.id);
    return ft ? Yl(
      {
        x: ft.left - n(G),
        y: ft.top - n(ge) - n(C),
        w: ft.width,
        h: ft.height
      },
      De
    ) : null;
  }
  let ne = window.scrollY, ge = /* @__PURE__ */ $(0);
  zt(() => {
    o(), ne = window.scrollY;
  });
  let be = /* @__PURE__ */ $(null);
  const xe = /* @__PURE__ */ I(() => n(oe)?.id);
  zt(() => {
    const le = n(xe);
    let De = !0;
    const Xe = setTimeout(
      async () => {
        const ft = await c()(le);
        De && w(be, ft, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(Xe);
    };
  });
  const Me = 220, ye = 110, Je = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ae = /* @__PURE__ */ $(null), ze = null, te = 0;
  const Oe = (le) => n(K)?.querySelectorAll(".frame")[le];
  function Ke() {
    ze?.cancel(), ze = null, w(Ae, null);
  }
  async function et(le, De) {
    const Xe = n(K).querySelector(".frames").getBoundingClientRect(), ft = Oe(le).getBoundingClientRect();
    if (Ke(), w(me, De, !0), Je() || (w(Ae, a()[le].id, !0), await Br(), !n(
      K
      // closed meanwhile
    ))) return;
    const Yt = {
      x: ft.left - Xe.left,
      y: ft.top - Xe.top,
      w: ft.width,
      h: ft.height
    }, Vt = Oe(le)?.animate({ transform: [Yl(Yt, n(Ee)[le]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ke();
    ze = Vt, Vt.onfinish = () => ze === Vt && Ke();
  }
  let Ze = !1;
  function Fe(le, De) {
    n(at) || (Ze = De, et(le, { id: a()[le].id, at: le }), n(K).focus({ preventScroll: !0 }));
  }
  async function We() {
    const le = n(X);
    await et(le, null), Ze && n(K) && Oe(le)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function we(le) {
    const De = n(X) + le;
    De < 0 || De >= a().length || (Ke(), w(me, { id: a()[De].id, at: De }, !0));
  }
  zt(() => {
    n(X), a().length < 2 && w(me, null), Br().then(() => {
      document.activeElement === document.body && n(K)?.focus({ preventScroll: !0 });
    });
  });
  const Ie = 1600;
  let Ne = /* @__PURE__ */ $(!1), tt = 0;
  function Ge() {
    w(Ne, !1), clearTimeout(tt), tt = setTimeout(() => w(Ne, !0), Ie);
  }
  const Ye = 220;
  let at = /* @__PURE__ */ $(!1), gt = 0;
  function dt() {
    n(at) || (Ke(), w(ge, window.scrollY - ne), w(at, !0), gt = setTimeout(k(), Ye));
  }
  function bt(le, De = !1) {
    if (n(at)) return;
    if (n(X) < 0) {
      _()(le, De);
      return;
    }
    const Xe = performance.now();
    De && Xe - te < ye || (te = Xe, we(le));
  }
  function ot(le) {
    const De = [...n(K).querySelectorAll("button:not(:disabled)")].filter((Yt) => Yt.checkVisibility({ visibilityProperty: !0 })), Xe = De.indexOf(document.activeElement), ft = Xe >= 0 || document.activeElement === n(K);
    (le.shiftKey ? Xe > 0 : ft && Xe < De.length - 1) || (le.preventDefault(), De.at(le.shiftKey ? -1 : 0)?.focus());
  }
  function lt(le) {
    if (!(le.altKey || le.ctrlKey || le.metaKey)) {
      if (le.key === "Tab") {
        ot(le);
        return;
      }
      if (le.key === "Escape") {
        n(X) >= 0 && !n(at) ? We() : dt();
        return;
      }
      if ((le.key === "Enter" || le.key === " ") && le.target === n(K)) {
        if (le.preventDefault(), le.repeat || !n(H)) return;
        n(X) >= 0 ? We() : Fe(Math.max(0, n(Y)), !1);
        return;
      }
      le.key !== "ArrowLeft" && le.key !== "ArrowRight" || (le.preventDefault(), bt(le.key === "ArrowLeft" ? -1 : 1, le.repeat));
    }
  }
  function mt(le) {
    le.button !== 0 || !n(K).contains(le.target) || le.target.closest(".frame, .lane, .actions") || dt();
  }
  mn(() => (n(K)?.focus(), Ge(), () => {
    ze?.cancel(), clearTimeout(tt), clearTimeout(gt);
  }));
  var D = Zp();
  Lt("keydown", sn, lt), Lt("pointerdown", sn, mt), Lt("pointermove", sn, Ge);
  let T;
  Ct(D, "", {}, { "--leave": "220ms" });
  var U = h(D);
  let de, Te;
  it(U, 31, a, (le) => le.id, (le, De, Xe) => {
    var ft = Kp();
    let Yt, Vt;
    var Gn = h(ft);
    {
      var zr = (Nt) => {
        var Xt = Dp(), Cn = h(Xt);
        r(Cn, () => n(De)), j(() => se(Xt, "aria-label", n(Xe) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Xe) + 1} of ${a().length}${n(Xe) === n(Y) ? ", the cover" : ""}`)), V("click", Xt, (In) => n(Xe) === n(X) ? We() : Fe(n(Xe), In.detail === 0)), x(Nt, Xt);
      }, ca = (Nt) => {
        var Xt = Bp(), Cn = h(Xt);
        r(Cn, () => n(De)), x(Nt, Xt);
      };
      Z(Gn, (Nt) => {
        n(H) ? Nt(zr) : Nt(ca, -1);
      });
    }
    var At = m(Gn, 2);
    {
      var Vn = (Nt) => {
        var Xt = Yp();
        let Cn;
        var In = h(Xt);
        {
          var Pr = (wn) => {
            var Fn = qp(), Cr = h(Fn);
            Js(Cr), x(wn, Fn);
          }, ua = (wn) => {
            var Fn = Hp(), Cr = h(Fn);
            Js(Cr), V("click", Fn, () => d()("cover", n(De))), x(wn, Fn);
          };
          Z(In, (wn) => {
            n(Xe) === n(Y) ? wn(Pr) : wn(ua, -1);
          });
        }
        var Hr = m(In, 2);
        j(() => Cn = qe(Xt, 1, "tools svelte-5g1i2z", null, Cn, {
          small: n(Ee)[n(Xe)].w < 264,
          tiny: n(Ee)[n(Xe)].w < 130
        })), V("click", Hr, () => d()("remove", n(De))), x(Nt, Xt);
      };
      Z(At, (Nt) => {
        n(H) && u() && Nt(Vn);
      });
    }
    j(
      (Nt, Xt) => {
        Yt = qe(ft, 1, "frame svelte-5g1i2z", null, Yt, Nt), Vt = Ct(ft, "", Vt, Xt);
      },
      [
        () => ({
          cover: n(Xe) === n(Y),
          large: n(Xe) === n(X),
          top: n(De).id === n(Ae),
          flies: n(Xe) === n(Y) || l().has(n(De).id) || n(at) && n(Xe) === n(X)
        }),
        () => ({
          left: `${n(Ee)[n(Xe)].x ?? ""}px`,
          top: `${n(Ee)[n(Xe)].y ?? ""}px`,
          width: `${n(Ee)[n(Xe)].w ?? ""}px`,
          height: `${n(Ee)[n(Xe)].h ?? ""}px`,
          "--flight": ke(n(De), n(Ee)[n(Xe)], n(Xe))
        })
      ]
    ), Sd(ft, () => Ap, () => ({ duration: n(X) >= 0 || Je() ? 0 : 220 })), x(le, ft);
  });
  var Pe = m(U, 2);
  let Be;
  var N = h(Pe);
  {
    var B = (le) => {
      var De = Up(), Xe = h(De);
      j(() => F(Xe, n(Se))), x(le, De);
    };
    Z(N, (le) => {
      n(H) && le(B);
    });
  }
  var ee = m(N, 2), ve = h(ee), _e = m(ee, 2);
  {
    var re = (le) => {
      var De = Wp(), Xe = Ue(De);
      let ft;
      var Yt = h(Xe);
      Js(Yt);
      var Vt = m(Yt, 1, !0), Gn = m(Xe, 2), zr = h(Gn);
      j(() => {
        ft = qe(Xe, 1, "crown svelte-5g1i2z", null, ft, { on: n(X) === n(Y) }), se(Xe, "aria-disabled", n(X) === n(Y)), F(Vt, n(X) === n(Y) ? "Cover" : "Make cover"), F(zr, n(z) ? "Take out" : "Take out of stack");
      }), V("click", Xe, () => n(X) !== n(Y) && d()("cover", n(oe))), V("click", Gn, () => d()("remove", n(oe))), x(le, De);
    }, fe = (le) => {
      var De = Gp(), Xe = m(h(De)), ft = h(Xe);
      j(
        (Yt) => {
          De.disabled = !n(be)?.day, F(ft, Yt);
        },
        [() => n(be)?.day ? ut(n(be).count) : ""]
      ), V("click", De, () => i()(s())), x(le, De);
    };
    Z(_e, (le) => {
      n(X) >= 0 && u() ? le(re) : i() && le(fe, 1);
    });
  }
  var je = m(_e, 2);
  {
    var Ve = (le) => {
      var De = Vp();
      j(() => se(De, "title", n(H) && n(X) < 0 ? "Show the cover in its folder" : null)), V("click", De, () => g()(n(oe))), x(le, De);
    };
    Z(je, (le) => {
      n(z) && n(X) >= 0 || le(Ve);
    });
  }
  var Qe = m(je, 2);
  {
    var nt = (le) => {
      var De = Xp(), Xe = h(De);
      j(() => F(Xe, n(H) ? "Reset stack" : "Put back in stack")), V("click", De, () => d()("reset")), x(le, De);
    }, He = /* @__PURE__ */ I(() => n(X) < 0 && u() && (n(H) || Op(u())));
    Z(Qe, (le) => {
      n(He) && le(nt);
    });
  }
  Qt(Pe, (le) => $t?.(le));
  var $e = m(Pe, 2);
  let _t, ue;
  var xt = h($e);
  Qt(xt, (le) => $t?.(le));
  var Dt = m($e, 2);
  let Wt, bn;
  var Ot = h(Dt);
  Qt(Ot, (le) => $t?.(le));
  var Ht = m(Dt, 2);
  let Gt;
  var Ft = h(Ht);
  Qt(Ft, (le) => $t?.(le)), vn(D, (le) => w(K, le), () => n(K)), j(
    (le) => {
      T = qe(D, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(Ne),
        leaving: n(at),
        still: f(),
        fixing: v()
      }), se(D, "aria-label", n(P)), de = qe(U, 1, "frames svelte-5g1i2z", null, de, { one: n(X) >= 0, moving: n(Ae) !== null }), Te = Ct(U, "", Te, { inset: `${n(C) ?? ""}px ${n(G) ?? ""}px 84px` }), Be = qe(Pe, 1, "glass actions svelte-5g1i2z", null, Be, { narrow: n(z) }), F(ve, le), _t = qe($e, 1, "lane svelte-5g1i2z", null, _t, { narrow: n(z) }), ue = Ct($e, "", ue, {
        width: "44px",
        left: `${(n(z) ? n(G) : (n(G) - M) / 2) ?? ""}px`
      }), se(xt, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), se(xt, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), xt.disabled = n(X) >= 0 ? n(X) === 0 : !p(), Wt = qe(Dt, 1, "lane svelte-5g1i2z", null, Wt, { narrow: n(z) }), bn = Ct(Dt, "", bn, {
        width: "44px",
        right: `${(n(z) ? n(G) : (n(G) - M) / 2) ?? ""}px`
      }), se(Ot, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), se(Ot, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), Ot.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !b(), Gt = Ct(Ht, "", Gt, {
        width: "44px",
        right: `${(n(z) ? n(G) : (n(G) - M) / 2) ?? ""}px`
      }), se(Ft, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(be)?.day ? Sr(n(be).day, n(z) ? "short" : "long") : ""
    ]
  ), V("click", xt, () => bt(-1)), V("click", Ot, () => bt(1)), V("click", Ft, dt), qr(D, "clientWidth", (le) => w(S, le)), qr(D, "clientHeight", (le) => w(R, le)), x(t, D), Et();
}
Pt(["click"]);
var Qp = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), $p = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), eg = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), tg = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function ng(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await Bt.probe(), !0);
    } catch (f) {
      w(s, String(f), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = tg(), c = h(l), i = h(c), u = m(c, 2);
  {
    var d = (f) => {
      var p = Qp(), b = h(p);
      j(() => F(b, n(s))), x(f, p);
    }, v = (f) => {
      var p = zn(), b = Ue(p);
      {
        var _ = (k) => {
          var S = $p(), R = h(S);
          j(
            (O) => F(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, g = (k) => {
          var S = eg(), R = h(S), O = h(R), M = m(R, 2), z = h(M);
          j(
            (C) => {
              F(O, C), F(z, n(r).command);
            },
            [() => ut(n(r).worklist)]
          ), x(k, S);
        };
        Z(b, (k) => {
          n(r).worklist === 0 ? k(_) : k(g, -1);
        });
      }
      x(f, p);
    };
    Z(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  j(() => {
    c.disabled = n(a), F(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", c, o), x(t, l), Et();
}
Pt(["click"]);
var rg = /* @__PURE__ */ A("<button> </button>"), ag = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), sg = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), og = /* @__PURE__ */ _n('<path d="m3 8.5 3.2 3L13 4.5"></path>'), lg = /* @__PURE__ */ _n('<path d="m4 4 8 8M12 4l-8 8"></path>'), ig = /* @__PURE__ */ _n('<circle cx="8" cy="8"></circle>'), cg = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), ug = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), dg = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), fg = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function hg(t, e) {
  Mt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((ne) => ne.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const ne = await Bt.rebuildStatus();
      w(a, ne, !0), w(o, null), ne.state === "done" && ne.started_at !== n(c) && (w(c, ne.started_at, !0), e.oncomplete?.());
    } catch (ne) {
      w(o, String(ne), !0);
    }
  }
  mn(() => {
    v();
  }), zt(() => {
    if (!n(i)) return;
    const ne = setInterval(v, 700);
    return () => clearInterval(ne);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await Bt.rebuild(), !0);
    } catch (ne) {
      w(o, String(ne), !0);
    }
  }
  var p = fg(), b = Ue(p), _ = h(b), g = h(_), k = m(_, 2);
  {
    var S = (ne) => {
      var ge = rg();
      let be;
      var xe = h(ge);
      j(() => {
        be = qe(ge, 1, "link svelte-1xjbga", null, be, { bad: n(a).state === "failed" }), F(xe, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", ge, () => w(s, !0)), x(ne, ge);
    };
    Z(k, (ne) => {
      n(a) && n(a).state !== "idle" && ne(S);
    });
  }
  var R = m(b, 2), O = h(R), M = h(O), z = h(M), C = m(M, 2);
  {
    var G = (ne) => {
      var ge = ag(), be = h(ge);
      j(() => F(be, n(o))), x(ne, ge);
    };
    Z(C, (ne) => {
      n(o) && ne(G);
    });
  }
  var H = m(C, 2), P = h(H);
  {
    var Y = (ne) => {
      var ge = un();
      j(() => F(ge, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(ne, ge);
    }, K = (ne) => {
      var ge = un("The grid now matches your rules.");
      x(ne, ge);
    }, Q = (ne) => {
      var ge = un("This can take a few minutes. You can close this and it carries on.");
      x(ne, ge);
    };
    Z(P, (ne) => {
      n(a)?.state === "failed" ? ne(Y) : n(a)?.state === "done" ? ne(K, 1) : n(i) && ne(Q, 2);
    });
  }
  var he = m(H, 2);
  {
    var Re = (ne) => {
      var ge = sg(), be = h(ge);
      j(() => F(be, n(a).error)), x(ne, ge);
    };
    Z(he, (ne) => {
      n(a)?.state === "failed" && ne(Re);
    });
  }
  var ie = m(he, 2);
  it(ie, 21, () => n(a)?.steps ?? [], Sn, (ne, ge) => {
    var be = ug(), xe = h(be), Me = h(xe), ye = h(Me);
    {
      var Je = (Ie) => {
        var Ne = og();
        x(Ie, Ne);
      }, Ae = (Ie) => {
        var Ne = lg();
        x(Ie, Ne);
      }, ze = (Ie) => {
        var Ne = ig();
        j(() => se(Ne, "r", n(ge).state === "running" ? 4 : 2)), x(Ie, Ne);
      };
      Z(ye, (Ie) => {
        n(ge).state === "done" ? Ie(Je) : n(ge).state === "failed" ? Ie(Ae, 1) : Ie(ze, -1);
      });
    }
    var te = m(xe, 2), Oe = h(te), Ke = m(Oe), et = h(Ke), Ze = m(te, 2), Fe = h(Ze), We = m(Ze, 2);
    {
      var we = (Ie) => {
        var Ne = cg(), tt = m(h(Ne), 2), Ge = h(tt);
        j(
          (Ye) => {
            Ne.open = n(ge).state === "failed", F(Ge, Ye);
          },
          [() => n(ge).log.join(`
`)]
        ), x(Ie, Ne);
      };
      Z(We, (Ie) => {
        n(ge).log.length && Ie(we);
      });
    }
    j(() => {
      qe(be, 1, qo(n(ge).state), "svelte-1xjbga"), F(Oe, r[n(ge).name] ?? n(ge).name), F(et, `, ${n(ge).state ?? ""}`), F(Fe, n(ge).seconds === null ? "" : n(ge).seconds + " s");
    }), x(ne, be);
  });
  var me = m(ie, 2);
  {
    var X = (ne) => {
      var ge = dg(), be = m(h(ge), 6), xe = h(be);
      j(() => F(xe, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(ne, ge);
    };
    Z(me, (ne) => {
      n(u) && ne(X);
    });
  }
  var Ee = m(me, 2), Se = h(Ee), oe = h(Se), ke = m(Se, 2);
  Si(ke), vn(R, (ne) => w(l, ne), () => n(l)), j(() => {
    _.disabled = n(i), F(g, n(i) ? "Applying…" : "Apply to grid"), F(z, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), F(oe, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", _, f), Lt("close", R, () => w(s, !1)), V("click", R, (ne) => ne.target === n(l) && w(s, !1)), V("click", ke, () => w(s, !1)), x(t, p), Et();
}
Pt(["click"]);
var vg = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Kl = /* @__PURE__ */ A("<option> </option>"), pg = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), gg = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function mg(t, e) {
  Mt(e, !0);
  let r = J(e, "candidate", 3, null), a = J(e, "saving", 3, !1), s = J(e, "counts", 3, null), o = J(e, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ I(() => r() ? c[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), p = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : n(p) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, M = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const z = `${ut(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${M})`;
    return O > 0 ? `Excludes ${z} more.` : `Brings back ${z}.`;
  });
  function _(O, M) {
    const z = { ...r(), [O]: M };
    if (O === "column") {
      const C = c[M] ?? ["="];
      C.includes(z.op) || (z.op = C[0]), z.value = d.has(M) ? 0 : "";
    }
    O === "op" && M === "is null" && (z.value = null), O === "value" && d.has(z.column) && (z.value = Number(M) || 0), e.onedit(z);
  }
  var g = zn(), k = Ue(g);
  {
    var S = (O) => {
      var M = vg(), z = h(M), C = h(z), G = m(z, 2);
      j((H) => F(C, `Showing ${H ?? ""}.`), [() => Ts(r()).toLowerCase()]), V("click", G, function(...H) {
        e.onclear?.apply(this, H);
      }), x(O, M);
    }, R = (O) => {
      var M = gg(), z = h(M), C = h(z), G = h(C);
      G.value = G.__value = "exclude";
      var H = m(G);
      H.value = H.__value = "include";
      var P;
      ls(C);
      var Y = m(C, 2);
      it(Y, 21, () => l, Sn, (Ae, ze) => {
        var te = Kl(), Oe = h(te), Ke = {};
        j(() => {
          F(Oe, i[n(ze)]), Ke !== (Ke = n(ze)) && (te.value = (te.__value = n(ze)) ?? "");
        }), x(Ae, te);
      });
      var K;
      ls(Y);
      var Q = m(Y, 2);
      it(Q, 21, () => n(v), Sn, (Ae, ze) => {
        var te = Kl(), Oe = h(te), Ke = {};
        j(() => {
          F(Oe, u[n(ze)]), Ke !== (Ke = n(ze)) && (te.value = (te.__value = n(ze)) ?? "");
        }), x(Ae, te);
      });
      var he;
      ls(Q);
      var Re = m(Q, 2);
      {
        var ie = (Ae) => {
          var ze = pg();
          j(() => Ir(ze, r().value ?? "")), V("input", ze, (te) => _("value", te.currentTarget.value)), x(Ae, ze);
        };
        Z(Re, (Ae) => {
          n(f) && Ae(ie);
        });
      }
      var me = m(Re, 2), X = h(me);
      X.value = X.__value = "end";
      var Ee = m(X);
      Ee.value = Ee.__value = "0";
      var Se;
      ls(me);
      var oe = m(z, 2), ke = h(oe), ne = h(ke), ge = h(ne), be = m(ne, 2), xe = h(be), Me = m(ke, 2), ye = h(Me), Je = m(Me, 2);
      j(
        (Ae, ze, te) => {
          P !== (P = r().decision ?? "exclude") && (C.value = (C.__value = r().decision ?? "exclude") ?? "", Ha(C, r().decision ?? "exclude")), K !== (K = r().column) && (Y.value = (Y.__value = r().column) ?? "", Ha(Y, r().column)), he !== (he = r().op) && (Q.value = (Q.__value = r().op) ?? "", Ha(Q, r().op)), Se !== (Se = Ae) && (me.value = (me.__value = Ae) ?? "", Ha(me, Ae)), F(ge, n(b)), se(be, "title", ze), F(xe, te), Me.disabled = a(), F(ye, a() ? "Saving…" : n(p) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Kh(r()),
          () => Ts(r())
        ]
      ), V("change", C, (Ae) => _("decision", Ae.currentTarget.value)), V("change", Y, (Ae) => _("column", Ae.currentTarget.value)), V("change", Q, (Ae) => _("op", Ae.currentTarget.value)), V("change", me, (Ae) => _("at", Ae.currentTarget.value)), V("click", Me, function(...Ae) {
        e.onconfirm?.apply(this, Ae);
      }), V("click", Je, function(...Ae) {
        e.onclear?.apply(this, Ae);
      }), x(O, M);
    };
    Z(k, (O) => {
      r() && e.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(t, g), Et();
}
Pt(["click", "change", "input"]);
var _g = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), bg = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), wg = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), yg = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function xg(t, e) {
  Mt(e, !0);
  let r = J(e, "rules", 19, () => []), a = J(e, "unmatched", 3, null), s = J(e, "busy", 3, !1);
  var o = yg(), l = h(o), c = m(h(l));
  {
    var i = (_) => {
      var g = _g(), k = h(g);
      j(() => F(k, r().length)), x(_, g);
    };
    Z(c, (_) => {
      r().length && _(i);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  it(f, 19, r, (_) => _.id, (_, g, k) => {
    var S = bg(), R = h(S), O = h(R), M = m(R, 2), z = h(M), C = m(M, 2);
    let G;
    var H = h(C), P = m(C, 2), Y = h(P), K = m(P, 2), Q = h(K), he = m(Q, 2), Re = m(he, 2);
    j(
      (ie, me, X) => {
        F(O, n(k) + 1), se(M, "title", n(g).predicate), F(z, ie), G = qe(C, 1, "dec svelte-aof9c2", null, G, { exclude: n(g).decision === "exclude" }), F(H, n(g).decision === "exclude" ? "Exclude" : "Keep"), F(Y, `${me ?? ""} files · ${X ?? ""}`), Q.disabled = s() || n(k) === 0, se(Q, "aria-label", `Move rule ${n(k) + 1} up`), he.disabled = s() || n(k) === r().length - 1, se(he, "aria-label", `Move rule ${n(k) + 1} down`), Re.disabled = s(), se(Re, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Ts(n(g).term),
        () => ut(n(g).paths),
        () => Nn(n(g).bytes)
      ]
    ), V("click", Q, () => e.onmove(n(g), n(k) - 1)), V("click", he, () => e.onmove(n(g), n(k) + 1)), V("click", Re, () => e.ondelete(n(g))), x(_, S);
  });
  var p = m(f, 2);
  {
    var b = (_) => {
      var g = wg(), k = m(h(g), 6), S = h(k);
      j((R, O) => F(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => ut(a().paths),
        () => Nn(a().bytes)
      ]), x(_, g);
    };
    Z(p, (_) => {
      a() && _(b);
    });
  }
  j(() => F(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), Et();
}
Pt(["click"]);
function zs(t) {
  return t.k ?? t.s;
}
function ma(t) {
  const e = t.m ?? [t];
  return {
    key: zs(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function kg(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Sg(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function Sg(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function Ul(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function Qs(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function Mg(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Eg(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Ac(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function Ac(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Tg(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Eg(t) + `
` + r;
}
function Ag() {
  let t = [], e = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, f = null, p = !1, b = sr) {
      (!(u === a && d === s && f === o && p === l && b === c) || i[0] !== t[0] || i.length < r) && (e = [], r = 0, a = u, s = d, o = f, l = p, c = b), t = i, !(a <= 0) && (r = To(e, t, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = Rn(e, i, i);
      return u ? nr(t, e[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => e.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => e[Rc(e, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = Rn(e, i, i);
      if (!u) return -1;
      const d = e[u[0]];
      return (d.top < i ? e[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => Rg({ rows: e, items: t, width: a, look: s }, i, u, d, v)
  };
}
function Rc(t, e) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= e ? r = s + 1 : a = s;
  }
  return r;
}
function Rg({ rows: t, items: e, width: r, look: a }, s, o, l, c = null) {
  const i = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Rc(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, g(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, g(t[d].top + l));
  else return null;
  const f = Mr(t[d], e, r, a)[s - t[d].from], p = c ?? f.x + f.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: p };
  const b = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: Mr(t[v], e, r, a).reduce(
    (k, S) => b(S) < b(k) ? S : k
  ).index, goal: p };
  function g(k) {
    return Rn(t, k, k)[0];
  }
}
function zg(t, e, r, a = null) {
  const s = [];
  if (t.forEach(({ day: _, top: g }, k) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: g, end: Math.max(g, Math.min(e, t[k + 1]?.top ?? e)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, f = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let p = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((_) => {
    const g = { year: _.year, y: p, tall: u + (_ === v ? 12 * i : 0), slots: Array(12).fill(null) }, k = _ === v ? i : Math.max(0, u - i) / 12;
    for (const S of _.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      g.slots[O] = { ...S, y: p + i + O * k, tall: k };
    }
    return p += g.tall, g;
  }), pitch: i, named: d, newest: l };
}
function $s({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Pg = /* @__PURE__ */ A("<b> </b>"), Cg = /* @__PURE__ */ A("<div><span> </span> <!></div>"), Lg = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function Og(t, e) {
  Mt(e, !0);
  let r = J(e, "months", 19, () => []), a = J(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => zg(r(), n(v), n(l), n(d))), p = /* @__PURE__ */ I(() => n(f).rungs), b = /* @__PURE__ */ I(() => n(c) === null || !n(p).length ? null : $s(n(f), n(c))), _ = /* @__PURE__ */ I(() => {
    const Y = Array.from({ length: 12 }, (K, Q) => Yd(`2001-${String(Q + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? Y.reverse() : Y;
  });
  zt(() => {
    const Y = n(o)?.slice(0, 4);
    if (n(i) || !Y) return;
    const K = setTimeout(() => w(d, Y, !0), s);
    return () => clearTimeout(K);
  });
  let g = null;
  zt(() => {
    a() || !r().length || (g = null, nn(S));
  });
  function k({ day: Y, top: K }) {
    window.scrollTo(0, K), g = { day: Y, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const Y = g ? g.day : e.dayAt(window.scrollY);
    Y !== void 0 && Y?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, Y, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (Y) => Math.max(0, Math.min(n(l), Y.clientY - Y.currentTarget.getBoundingClientRect().top));
  function O(Y) {
    Y.button !== 0 || !n(p).length || (Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), w(i, !0), w(c, R(Y), !0), k($s(n(f), n(c))));
  }
  function M(Y) {
    const K = n(c);
    w(c, R(Y), !0), n(i) && n(c) !== K && k($s(n(f), n(c)));
  }
  function z(Y) {
    w(i, !1), w(c, null), Y.pointerType !== "mouse" && w(u, !1);
  }
  function C() {
    n(i) || (w(u, !1), w(c, null));
  }
  var G = Lg();
  let H, P;
  it(G, 21, () => r().length > 1 ? n(p) : [], (Y) => Y.year, (Y, K) => {
    const Q = /* @__PURE__ */ I(() => n(o)?.startsWith(n(K).year));
    var he = Cg();
    let Re, ie;
    var me = h(he);
    let X;
    var Ee = h(me), Se = m(me, 2);
    it(Se, 17, () => n(K).slots, Sn, (oe, ke, ne) => {
      var ge = Pg();
      let be;
      Ct(ge, "", {}, { "--slot": ne + 1 });
      var xe = h(ge);
      j(
        (Me) => {
          be = qe(ge, 1, "svelte-13u5rpl", null, be, Me), F(xe, n(ke) ? n(_)[ne] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(Q) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(b)?.day
          })
        ]
      ), x(oe, ge);
    }), j(
      (oe, ke) => {
        Re = qe(he, 1, "rung svelte-13u5rpl", null, Re, { open: n(f).named && n(K).year === n(d) }), ie = Ct(he, "", ie, { "--y": `${n(K).y ?? ""}px` }), X = qe(me, 1, "svelte-13u5rpl", null, X, oe), F(Ee, ke);
      },
      [
        () => ({
          here: n(Q),
          aim: n(b)?.day.startsWith(n(K).year)
        }),
        () => n(K).year.slice(2)
      ]
    ), x(Y, he);
  }), j(() => {
    H = qe(G, 1, "edge svelte-13u5rpl", null, H, { using: n(u) }), se(G, "hidden", a()), P = Ct(G, "", P, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Lt("pointerenter", G, () => w(u, !0)), V("pointerdown", G, O), V("pointermove", G, M), V("pointerup", G, z), Lt("pointercancel", G, z), Lt("pointerleave", G, C), qr(G, "clientHeight", (Y) => w(l, Y)), x(t, G), Et();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const Ng = 1.25, Ig = 0.985, Fg = 1.18, jg = 1.12, zo = 260, eo = 26;
function Dg({ size: t, speed: e }, r, a) {
  const s = a / 1e3, o = Math.log(t / r), l = (e + eo * o) * s, c = Math.exp(-eo * s), i = (o + l) * c, u = (e - eo * l) * c;
  return Math.abs(i) < 4e-4 && Math.abs(u) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(i), speed: u };
}
function Bg({ size: t, speed: e, target: r, drawn: a, still: s, jumped: o }) {
  if (a === r) return null;
  if (s || o) return r;
  const l = t * Math.exp(e * zo / 2e3), c = t * Math.exp(e * zo / 1e3);
  return t > a * Ng ? Math.max(t, Math.min(r, c)) : l < a * Ig ? Math.min(t / Fg, c / 1.08) : null;
}
const qg = (t, e) => Math.max(t / e, e / t) > jg;
function Hg(t) {
  const e = Math.min(1, Math.max(0, t / zo));
  return e * e * (3 - 2 * e);
}
function Yg({ middle: t, y: e, scale: r, whole: a, head: s, foot: o, vh: l }) {
  return Math.min(s, Math.max(l - o - a * r, e - t * r));
}
function Kg(t, e, r, a) {
  const s = (b, _) => {
    const g = b.rows[_];
    return Mr(g, b.items, b.width, b.look).map(({ index: k, x: S, w: R, dy: O }) => ({
      index: k,
      x: S,
      y: g.top + O,
      w: R,
      h: g.height - O,
      top: g.top
    }));
  }, o = Rn(t.rows, ...r), l = Rn(e.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), i = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: u, ofB: d } = Ug(t.rows, e.rows, c, i), v = [], f = (b, [_, g]) => b.top + b.height >= _ && b.top <= g;
  for (const [b, _] of u) {
    if (!f(t.rows[b], r) && !f(e.rows[_], a)) continue;
    const g = s(t, b), k = s(e, _), S = Math.max(g[0].index, k[0].index), R = Math.min(g[g.length - 1].index, k[k.length - 1].index), O = (M, z) => M[z - M[0].index];
    for (const M of g) {
      const { index: z } = M, C = z >= S && z <= R, G = z < S ? S : R, H = C ? O(k, z) : Wl(M, O(g, G), O(k, G));
      v.push({ index: z, a: M, b: H, fade: C ? 0 : -1 });
    }
    for (const M of k) {
      const { index: z } = M;
      if (z >= S && z <= R) continue;
      const C = z < S ? S : R;
      v.push({ index: z, a: Wl(M, O(k, C), O(g, C)), b: M, fade: 1 });
    }
  }
  const p = (b, _, g, k, S) => {
    const [R, O] = Po(b.rows, c, i);
    for (let M = R; M <= O; M++) {
      if (k.has(M) || !f(b.rows[M], g)) continue;
      const z = Wg(b, _, k, M);
      for (const C of s(b, M)) {
        const G = z(C);
        v.push({ index: C.index, a: S < 0 ? C : G, b: S < 0 ? G : C, fade: S });
      }
    }
  };
  return p(t, e, r, u, -1), p(e, t, a, d, 1), v;
}
function Po(t, e, r) {
  const a = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const c = o + l >> 1;
      t[c].to <= s ? o = c + 1 : l = c;
    }
    return o;
  };
  return [a(e), a(r - 1)];
}
function Ug(t, e, r, a) {
  const [s, o] = Po(t, r, a), [l, c] = Po(e, r, a), i = [];
  for (let v = s, f = l; v <= o && f <= c; ) {
    const p = Math.min(t[v].to, e[f].to) - Math.max(t[v].from, e[f].from);
    p > 0 && i.push({ i: v, j: f, both: p }), t[v].to < e[f].to ? v++ : f++;
  }
  i.sort((v, f) => f.both - v.both);
  const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const { i: v, j: f } of i)
    u.has(v) || d.has(f) || (u.set(v, f), d.set(f, v));
  return { ofA: u, ofB: d };
}
function Wl(t, e, r) {
  const a = r.h / e.h, o = t.x > e.x ? r.x + r.w + (t.x - e.x - e.w) * a : r.x + (t.x - e.x) * a, l = r.top;
  return { x: o, y: l + (t.y - t.top) * a, w: t.w * a, h: t.h * a, top: l };
}
function Wg(t, e, r, a) {
  const s = e.size / t.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let p = a + f; t.rows[p] && Math.abs(p - a) < 12; p += f)
      if (r.has(p)) return { here: o(t.rows[p]), there: o(e.rows[r.get(p)]) };
    return null;
  }, c = o(t.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: t.middle, there: e.middle }, v = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (f) => ({
    x: e.centre + (f.x - t.centre) * s,
    y: v + (f.y - c) * s,
    w: f.w * s,
    h: f.h * s,
    top: v + (f.top - c) * s
  });
}
const $r = 256, Gl = $r * $r / 2, _a = 256, Gg = 128, Vg = 64, Vl = 2, Xg = 2, Zg = 5e3, Jg = 8, Qg = 16, $g = 4, e1 = 5, Xl = 1, Zl = [4, 4, 4, 4, 3, 2], to = 21, t1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, n1 = 12, r1 = `#version 300 es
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
}`, a1 = `#version 300 es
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
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Jl(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Ql(t, e, { x: r, y: a, w: s, h: o }) {
  return Sc(t, e, s, o).map(({ rest: l }) => {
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
function s1(t, e, r, a, s) {
  const o = s ? r - e * (1 + Xl) : e * Xl;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function o1(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, r1], [t.FRAGMENT_SHADER, a1]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function l1(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? o1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let p = 0, b = !1, _ = !1;
  a.useProgram(o);
  const g = (we) => a.getUniformLocation(o, we), k = g("size"), S = g("from"), R = g("to"), O = g("turn"), M = g("spread");
  a.uniform3f(S, 1, 0, 0);
  const z = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, z);
  for (const we of Zl.keys())
    a.enableVertexAttribArray(we), a.vertexAttribDivisor(we, 1);
  a.enable(a.BLEND);
  const C = [];
  let G = 0, H = !1, P = 0, Y = 0;
  function K() {
    for (; !_ && !b && !H && G < Vl && G + C.length < Vl + Xg; ) {
      const we = e.next(Vg);
      if (!we.length) break;
      for (const Ie of we) d.add(Ie);
      he(we);
    }
    _ || G || C.length || (v.size && !b && !Y && P < Jg && (Y = setTimeout(Q, Zg * 2 ** Math.min(P++, 4))), e.idle());
  }
  function Q() {
    clearTimeout(Y), Y = 0, H = !1;
    for (const we of v) d.delete(we);
    v.clear(), K();
  }
  async function he(we) {
    G++;
    try {
      const Ie = await fetch("/g?s=" + we.join("."));
      if (!Ie.ok) throw new Error(String(Ie.status));
      const Ne = new Uint8Array(await Ie.arrayBuffer()), tt = we.filter((Ge, Ye) => Ne[Ye] === 1);
      tt.length && (C.push({ hashes: tt, data: Ne.subarray(we.length) }), P = 0), we.forEach((Ge, Ye) => Ne[Ye] === 1 || v.add(Ge));
    } catch {
      for (const Ie of we) v.add(Ie);
      H = !0;
    }
    G--, !_ && (C.length && me(), K());
  }
  const Re = [];
  let ie = 0;
  function me() {
    !ie && !_ && (ie = requestAnimationFrame(X));
  }
  function X() {
    if (ie = 0, _) return;
    for (; Re.length && a.getSyncParameter(Re[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Re.shift());
    const we = performance.now() + 2;
    let Ie = !1;
    for (; C.length && !b && Re.length < $g && performance.now() < we; ) {
      const Ne = C[0], tt = p % _a;
      if (tt === 0 && !Ee()) break;
      const Ge = Math.min(Qg, Ne.hashes.length, _a - tt);
      a.bindTexture(c, f[Math.floor(p / _a)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        tt,
        $r,
        $r,
        Ge,
        l,
        Ne.data.subarray(0, Ge * Gl)
      );
      for (const Ye of Ne.hashes.splice(0, Ge))
        u.set(Ye, p++), be.has(Ye) && (xe = !0);
      Ne.data = Ne.data.subarray(Ge * Gl), Ne.hashes.length || C.shift(), Re.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ie = !0;
    }
    b && (C.length = 0), Ie && e.arrived(), C.length && me(), K();
  }
  function Ee() {
    if (f.length >= Gg)
      return b = !0, !1;
    const we = a.createTexture();
    return a.bindTexture(c, we), a.texStorage3D(c, 1, l, $r, $r, _a), a.getError() !== a.NO_ERROR ? (a.deleteTexture(we), b = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(we), !0);
  }
  let Se = 0, oe = 0, ke = 0, ne = 0, ge = !0;
  const be = /* @__PURE__ */ new Set();
  let xe = !1, Me = "";
  function ye() {
    const we = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (we === Me && !ge) return !1;
    Me = we;
    const { rim: Ie, ink: Ne, drops: tt, shine: Ge, dim: Ye } = t1[Me];
    return a.uniform1f(g("px"), ne), a.uniform4fv(g("rim"), Ie), a.uniform3fv(g("shadow"), Ne), a.uniform3fv(g("drops"), tt), a.uniform1f(g("shine"), Ge), a.uniform1f(g("dim"), Ye), !0;
  }
  function Je(we, Ie, Ne) {
    Ie === oe && we === ke && Ne === ne || (oe = Ie, ke = we, ne = Ne, r.width = Math.round(we * Ne), r.height = Math.round(Ie * Ne), r.style.width = we + "px", r.style.height = Ie + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), ge = !0);
  }
  function Ae({ rows: we, items: Ie, width: Ne, look: tt, top: Ge, upward: Ye, vh: at, whole: gt, between: dt }) {
    if (_ || Ne <= 0) return;
    const bt = window.devicePixelRatio || 1, ot = Math.min(at * e1, Math.ceil(gt), Math.floor(i / bt));
    if (r.hidden = ot <= 0, r.hidden) return;
    Je(Ne, ot, bt), ye() && (ge = !0);
    const lt = s1(Ge, at, oe, gt, Ye), mt = Ge - Se < at * (Ye ? 2 : 0.25) && Se > 0 || Se + oe - Ge - at < at * (Ye ? 0.25 : 2) && Se + oe < gt;
    if (!ge && (!mt || lt === Se)) return;
    ge = !1, Se = lt, r.style.transform = "translateY(" + Se + "px)", be.clear(), xe = !1;
    const D = [], T = dt(Se, Se + oe);
    for (let de = T ? T[0] : 0; T && de <= T[1]; de++) {
      const { top: Te, height: Pe } = we[de];
      for (const { index: Be, x: N, w: B, dy: ee } of Mr(we[de], Ie, Ne, tt)) {
        const ve = { x: N, y: Te + ee, w: B, h: Pe - ee };
        D.push({ index: Be, a: ve, b: ve, fade: 0 });
      }
    }
    const U = ze(D, Ie, tt, Se, Se);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, z), a.bufferData(a.ARRAY_BUFFER, U.data, a.STREAM_DRAW), te(U);
  }
  function ze(we, Ie, Ne, tt, Ge) {
    const Ye = ne, at = [[], []];
    let gt = 0;
    const dt = (mt, D, T, U, de, Te, Pe) => {
      let Be = u.get(mt.s);
      Be === void 0 && (be.add(mt.s), Be = u.get(D.s), mt = D);
      const N = Be === void 0 ? 0 : Math.floor(Be / _a), [B, ee] = Jl(mt, U.w, U.h), [ve, _e] = U === de ? [B, ee] : Jl(mt, de.w, de.h), re = at[Pe ? 0 : 1][Math.max(0, Te)] ??= /* @__PURE__ */ new Map();
      let fe = re.get(N);
      fe || re.set(N, fe = []), fe.push(
        U.x * Ye,
        (U.y - tt) * Ye,
        U.w * Ye,
        U.h * Ye,
        de.x * Ye,
        (de.y - Ge) * Ye,
        de.w * Ye,
        de.h * Ye,
        B,
        ee,
        ve,
        _e,
        Be === void 0 ? -1 : Be % _a,
        (Te < 0 ? 3 : 5) * Ye,
        Te,
        Pe,
        T[0],
        T[1],
        T[2],
        Math.min(U.shown ?? U.h, U.h) * Ye,
        Math.min(de.shown ?? de.h, de.h) * Ye
      ), gt++;
    };
    for (const { index: mt, a: D, b: T, fade: U } of we) {
      const de = Ie[mt], Te = u.has(de.s) ? [0, 0, 0] : e.colour(de);
      if (!Te) {
        be.add(de.s);
        continue;
      }
      const Pe = Ao(Ne, de);
      if (dt(de, de, Te, D, T, Pe.length ? 0 : -1, U), !Pe.length) continue;
      const Be = Ql(Ne, Pe.length, D), N = D === T ? Be : Ql(Ne, Pe.length, T);
      Pe.forEach((B, ee) => dt(B, de, Te, Be[ee], N[ee], ee + 1, U));
    }
    for (const mt of at) mt.reverse();
    const bt = new Float32Array(gt * to);
    let ot = 0;
    for (const mt of at.flat())
      for (const D of mt?.values() ?? [])
        bt.set(D, ot), ot += D.length;
    const lt = at.map(
      (mt) => mt.filter(Boolean).map(
        (D) => [...D].map(([T, U]) => ({ texture: T, floats: U.length }))
      )
    );
    return { data: bt, passes: lt };
  }
  function te({ passes: we }) {
    let Ie = 0;
    for (const Ne of we)
      for (const tt of Ne) {
        Ne.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(M, n1 * ne), Oe(Ie, tt.reduce((Ge, { floats: Ye }) => Ge + Ye, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(M, 0);
        for (const { texture: Ge, floats: Ye } of tt)
          a.bindTexture(c, f[Ge] ?? null), Oe(Ie, Ye), Ie += Ye;
      }
  }
  function Oe(we, Ie) {
    let Ne = we * 4;
    Zl.forEach((tt, Ge) => {
      a.vertexAttribPointer(Ge, tt, a.FLOAT, !1, to * 4, Ne), Ne += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ie / to);
  }
  const Ke = a.createBuffer();
  let et = null;
  function Ze(we, Ie, Ne, { width: tt, top: Ge, vh: Ye }) {
    if (_) return;
    const at = window.devicePixelRatio || 1;
    r.hidden = !1, Je(tt, Math.max(oe, Ye), at), (Ge < Se || Ge + Ye > Se + oe) && (Se = Ge < Se ? Ge : Ge + Ye - oe, r.style.transform = "translateY(" + Se + "px)"), ye(), ge = !0, a.bindBuffer(a.ARRAY_BUFFER, Ke), (et?.near !== we.near || xe) && (be.clear(), xe = !1, et = { near: we.near, set: ze(we.near, we.items, we.look, ...we.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), [S, R].forEach((gt, dt) => {
      const { scale: bt, across: ot, pan: lt } = Ie[dt];
      a.uniform3f(gt, bt, ot * at, (lt + Ge - Se) * at);
    }), a.uniform1f(O, Ne), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((Se + oe - Ge - Ye) * at), r.width, Math.ceil(Ye * at) + 1), te(et.set), a.disable(a.SCISSOR_TEST);
  }
  function Fe() {
    et = null, a.uniform3f(S, 1, 0, 0), a.uniform1f(O, 0), ge = !0;
  }
  function We() {
    _ = !0, clearTimeout(Y), cancelAnimationFrame(ie), C.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (We(), e.lost());
  }), t.prepend(r), {
    paint: Ae,
    glide: Ze,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Fe,
    /** Whether a photograph's picture is here to draw. */
    has: (we) => u.has(we),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (we) => d.has(we),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, H ? Q() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ge = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return xe && (ge = !0), xe;
    },
    destroy() {
      We(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $l = 2500, i1 = 6e4, ei = 2, c1 = 200, ti = 0.5, u1 = 2, d1 = 2, f1 = 3e3, h1 = 4, ni = 1, no = 2, ri = 4, v1 = 3e7, ai = 1.2, ro = 110, p1 = 40, g1 = 2200, si = 120, m1 = 450, Qn = /* @__PURE__ */ new WeakMap();
function _1(t) {
  return Qn.get(t).photo.getBoundingClientRect();
}
function b1(t) {
  const { cards: e } = Qn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function w1(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", p = r.order ?? null, b = r.beside ?? !1, _ = r.tall ?? sr, g = 0, k = null, S = null, R = null, O = null, M = !1, z = !1, C = 0, G = 0, H = 0, P = r.onState || (() => {
  }), Y = !0, K = 0, Q = !1, he = !1, Re = !1;
  function ie(y) {
    if (C <= 0) return;
    const L = s.length, q = ue ? ue.began : _;
    if (v = To(s, a, v, C, y, f, p, b, q), s.length > L) {
      const W = s[s.length - 1];
      g = W.top + W.height + qt;
      for (const ce of s.slice(L)) o.push(...Nl(ce, a, C, f));
    }
    X();
  }
  function me() {
    if (S === null || M || C <= 0 || v >= S) return 0;
    const y = s.length ? v / s.length : Math.max(1, C / _), L = s.length ? g / s.length : _ + qt, q = Math.round((S - v) / y * L);
    return Math.max(0, Math.min(q, v1 - g));
  }
  function X() {
    t.style.height = g + me() + "px", e.style.top = Math.max(0, g - 1) + "px";
  }
  function Ee() {
    return window.scrollY - t.offsetTop;
  }
  function Se(y) {
    for (const ce of [i, c])
      for (let pe = ce.length - 1; pe >= 0; pe--)
        if (ce[pe].classList.contains("stacked") === y) return ce.splice(pe, 1)[0];
    const L = document.createElement("div");
    L.className = y ? "tile stacked" : "tile", L.tabIndex = -1;
    const q = document.createElement("div");
    q.className = "tile-photo";
    const W = document.createElement("img");
    return W.decoding = "async", W.draggable = !1, W.addEventListener("load", () => L.classList.add("loaded")), W.addEventListener("error", () => L.classList.add("missing")), q.appendChild(W), L.appendChild(q), Qn.set(L, { img: W, photo: q, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(L), L;
  }
  function oe(y, L, q = !1) {
    const W = Qn.get(L);
    for (const ce of [W.img, ...W.cards.map((pe) => pe.firstChild)])
      ce.complete || ce.removeAttribute("src");
    if (W.asked = !1, L.classList.remove("loaded", "missing", "error", "found"), W.photo.style.backgroundImage = "", l.delete(y), W.kept = q && !L.contains(document.activeElement), W.kept) {
      i.push(L);
      return;
    }
    L.remove(), c.push(L);
  }
  function ke(y) {
    const L = Qn.get(y);
    if (!L.asked) return;
    L.cards.slice(0, L.frames.length).every((W) => W.firstChild.complete) && y.classList.add("dealt");
  }
  function ne(y, L) {
    const q = Qn.get(y);
    for (; q.cards.length < L; ) {
      const W = document.createElement("div");
      W.className = "print", W.hidden = !0;
      const ce = document.createElement("img");
      ce.decoding = "async", ce.draggable = !1, ce.fetchPriority = "low", ce.addEventListener("load", () => {
        W.classList.add("in"), ke(y);
      }), ce.addEventListener("error", () => ke(y)), W.appendChild(ce), y.insertBefore(W, y.firstChild), W.style.setProperty("--deep", String(q.cards.length + 1)), q.cards.push(W);
    }
    q.tally || (q.tally = document.createElement("span"), q.tally.className = "tally-chip", q.tally.textContent = "0", q.photo.appendChild(q.tally));
  }
  function ge(y, L, q, W, ce) {
    const pe = Qn.get(y);
    q.length && ne(y, q.length), y.classList.remove("dealt"), pe.frames = q, pe.w = W, pe.h = ce;
    for (const Ce of pe.cards)
      Ce.hidden || (Ce.hidden = !0, Ce.className = "print");
    pe.tally && (pe.tally.firstChild.data = String(L.n));
  }
  function be(y, L) {
    const q = Sc(f, y.frames.length, y.w, y.h);
    y.frames.forEach((W, ce) => {
      const pe = y.cards[ce];
      pe.dataset.id = String(W.id), pe.className = L ? "print" : "print prompt", pe.style.setProperty("--rest", xe(q[ce].rest)), pe.style.setProperty("--open", xe(q[ce].open)), pe.hidden = !1, pe.firstChild.src = "/t/" + W.s + ".webp";
    });
  }
  const xe = ({ y, s: L }) => `translateY(${y.toFixed(2)}px) scale(${L.toFixed(4)})`;
  let Me = 0;
  function ye(y = Ee()) {
    if (clearTimeout(Me), Me = 0, f === "plain" || !Y) return;
    const L = window.innerHeight, q = y - L / 2, W = Rn(s, q, q + L * 2);
    if (W)
      for (let ce = s[W[0]].from; ce < s[W[1]].to; ce++) {
        const pe = Qn.get(l.get(ce));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const Ce = l.get(ce).classList.contains("backed");
        be(pe, ze === 0 && !pe.kept && !Ce && at.has(ce));
      }
  }
  let Je = 0, Ae = 0, ze = 0;
  function te(y) {
    ze < ai ? ye(y) : (clearTimeout(Me), Me = setTimeout(() => {
      ze = 0, ye();
    }, ro));
  }
  function Oe(y, L, q, W, ce, pe) {
    let Ce = l.get(y);
    const rt = a[y];
    if (!Ce) {
      const st = Ao(f, rt);
      Ce = Se(st.length > 0), Ce.dataset.index = String(y);
      const Tt = Qn.get(Ce).img;
      ge(Ce, rt, st, W, ce), Tt.fetchPriority = pe ? "high" : "low", Ce.classList.remove("loaded", "missing"), Tt.src = "/t/" + rt.s + ".webp";
      const Zt = d?.has(rt.s) ?? !1;
      Ce.classList.toggle("backed", Zt), Zt || u.push(y), r.fill && r.fill(Ce, rt), Ce.isConnected || t.appendChild(Ce), l.set(y, Ce);
    }
    Ce.style.width = W + "px", Ce.style.height = ce + "px", Ce.style.transform = "translate(" + L + "px," + q + "px)";
  }
  function Ke(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function et(y, L) {
    L.th && (L.url === void 0 && (L.url = r.thumbHash(L.th)), L.url && (Qn.get(y).photo.style.backgroundImage = "url(" + L.url + ")"));
  }
  function Ze() {
    H = 0;
    const y = performance.now() + h1, L = [];
    for (const W of u) {
      const ce = l.get(W);
      ce && !ce.classList.contains("loaded") && L.push(W);
    }
    L.sort((W, ce) => Number(at.has(ce)) - Number(at.has(W)));
    let q = 0;
    for (; q < L.length && performance.now() < y; ) {
      const W = L[q++];
      et(l.get(W), a[W]);
    }
    u.length = 0;
    for (const W of L.slice(q)) u.push(W);
    u.length && (H = requestAnimationFrame(Ze));
  }
  const Fe = /* @__PURE__ */ new Map(), We = [];
  let we = "";
  function Ie(y, L) {
    const q = o.length ? Rn(o, y - L, y + L * 2) : null, W = q ? q.join() : "";
    if (W !== we) {
      we = W;
      for (const [ce, pe] of Fe)
        q && ce >= q[0] && ce <= q[1] || (Fe.delete(ce), pe.remove(), We.push(pe));
      for (let ce = q?.[0] ?? 0; q && ce <= q[1]; ce++) {
        if (Fe.has(ce)) continue;
        const pe = o[ce], Ce = We.pop() ?? r.makeHead();
        Ce.dataset.head = String(ce), Ne(Ce, pe), t.appendChild(Ce), Fe.set(ce, Ce);
      }
    }
  }
  function Ne(y, L) {
    y.style.width = L.w + "px", y.style.height = L.height + "px", y.style.transform = "translate(" + L.x + "px," + L.top + "px)", r.fillHead(y, L, Ge(L.at));
  }
  function tt() {
    for (const y of Fe.values())
      y.remove(), We.push(y);
    Fe.clear(), o.length = 0, we = "";
  }
  function Ge(y) {
    const L = nr(a, y, p);
    let q = y + 1;
    for (; q < a.length && nr(a, q, p) === L; ) q++;
    return a.slice(y, q);
  }
  let Ye = 0;
  const at = /* @__PURE__ */ new Set();
  let gt = 0, dt = 0;
  function bt(y, L, q) {
    cancelAnimationFrame(gt), gt = 0;
    const W = q || !d ? 1 / 0 : performance.now() + d1, ce = s[y[0]].from, pe = s[y[1]].to, Ce = [];
    for (const ht of l.keys()) (ht < ce || ht >= pe) && Ce.push(ht);
    const rt = [];
    for (let ht = y[0]; ht <= y[1]; ht++) rt.push(ht);
    const st = window.innerHeight, Tt = (ht) => ht.top < L + st && ht.top + ht.height > L, Zt = (ht) => Tt(ht) ? 0 : ht.top < L === Q ? 1 : 2;
    rt.sort((ht, Jt) => Zt(s[ht]) - Zt(s[Jt]) || (Q ? Jt - ht : ht - Jt)), at.clear();
    for (const ht of rt) {
      if (!Tt(s[ht])) break;
      for (let Jt = s[ht].from; Jt < s[ht].to; Jt++) at.add(Jt);
    }
    let Xn = !1, Ur = 0;
    const hn = !mt(L, st);
    for (const ht of rt) {
      const Jt = s[ht];
      if (!(l.has(Jt.from) && l.has(Jt.to - 1))) {
        if (!(hn && Tt(Jt)) && W < 1 / 0 && (Xn = Ur++ >= u1 || performance.now() > W))
          break;
        for (let Wr = Jt.from; Wr < Jt.to && Ce.length; Wr++) {
          const Lr = Ce.pop();
          oe(Lr, l.get(Lr), !0);
        }
        ot(Jt, Tt(Jt));
      }
    }
    for (const ht of i) ht.remove();
    for (c.push(...i.splice(0)); Ce.length && !(Xn ||= performance.now() > W); ) {
      const ht = Ce.pop();
      oe(ht, l.get(ht));
    }
    Xn && (gt = requestAnimationFrame(() => lt())), u.length && !H && (H = requestAnimationFrame(Ze));
  }
  function ot(y, L) {
    for (const q of Mr(y, a, C, f))
      Oe(q.index, q.x, y.top + q.dy, q.w, y.height - q.dy, L);
  }
  function lt(y = !1) {
    if (!Y || ue) return;
    const L = window.innerHeight, q = window.scrollY, W = q - t.offsetTop, ce = performance.now();
    if (q !== Je) {
      Q = q > 0 && q < Je;
      const Tt = Math.max(1, ce - Ae);
      ze += (Math.abs(q - Je) / Tt - ze) * (1 - Math.exp(-Tt / p1)), Je = K = q, Ae = ce;
    } else ce - Ae >= ro && (ze = 0);
    d?.paint({
      rows: s,
      items: a,
      width: C,
      look: f,
      top: W,
      upward: Q,
      vh: L,
      whole: g,
      between: (Tt, Zt) => Rn(s, Tt, Zt)
    }), Ie(W, L);
    const pe = mt(W, L), Ce = pe ? ti : Q ? no : ni, rt = pe ? ti : Q ? ni : no, st = Rn(s, W - L * Ce, W + L * (1 + rt));
    if (st) {
      if (q !== Ye && (Ye = q, ve = Q ? Math.max(0, s[st[0]].from - c1) : s[st[0]].from), clearTimeout(dt), !y && ze >= ai && pe) {
        clearTimeout(Me), dt = setTimeout(lt, ro);
        return;
      }
      bt(st, W, y), te(W);
    }
  }
  function mt(y, L) {
    const q = d && Rn(s, y, y + L);
    if (!q) return !1;
    const W = s[q[0]].from, ce = s[q[1]].to;
    let pe = 0;
    for (let Ce = W; Ce < ce; Ce++) d.has(a[Ce].s) || pe++;
    return pe <= (ce - W) * 0.1;
  }
  function D(y = Ee()) {
    return C <= 0 || !Y ? !1 : g - (y + window.innerHeight) < $l;
  }
  function T() {
    return r.readAhead && Y && C > 0 && !M && a.length < i1;
  }
  function U() {
    T() ? Pe(!0) : d ? d.load() : de();
  }
  function de() {
    for (let y = 0; y < ei; y++) je();
  }
  let Te = Promise.resolve();
  function Pe(y = !1) {
    return z || M || Re || (z = !0, Te = N(y)), Te;
  }
  function Be(y) {
    typeof y.stacks == "number" ? (S = y.stacks, R = typeof y.total == "number" ? y.total : null, O = y.stacked ?? null) : typeof y.total == "number" && (S = y.total);
  }
  async function N(y) {
    const L = G;
    let q = !1;
    P({ loading: !y, count: a.length, exhausted: M, total: S, tiles: R, stacked: O });
    try {
      do {
        const W = await r.fetchPage(k);
        if (L !== G) return;
        for (const ce of W.photos) a.push(ce);
        k = W.next, M = k === null, Be(W), ie(M), d?.spoil(), lt(), d?.load(), P({ loading: !y, count: a.length, exhausted: M, total: S, tiles: R, stacked: O });
      } while (!M && D());
    } catch (W) {
      q = !0, L === G && P({ error: String(W) });
    } finally {
      L === G && (z = !1, P({ loading: !1, count: a.length, exhausted: M, total: S, tiles: R, stacked: O }), q || U());
    }
  }
  const B = /* @__PURE__ */ new Set();
  let ee = 0, ve = 0;
  function _e(y) {
    for (let L = 0; L < a.length; L++) {
      ve >= a.length && (ve = 0);
      const q = y(a[ve]);
      if (q) return q;
      ve++;
    }
    return null;
  }
  const re = () => _e(({ s: y }) => B.has(y) || d?.has(y) ? null : y);
  function fe(y) {
    const L = /* @__PURE__ */ new Set(), q = ({ s: pe }) => !L.has(pe) && !d.asked(pe), W = (pe) => q(pe) ? pe.s : null, ce = (pe) => Ao(f, pe).find(q)?.s;
    for (const pe of [W, ce])
      for (let Ce; L.size < y && (Ce = _e(pe)); ) L.add(Ce);
    return [...L];
  }
  async function je() {
    if (!r.readAhead || ee >= ei) return;
    ee++;
    let y = 0;
    for (let L; Y && !z && y < 3 && (L = re()) !== null; ) {
      B.add(L);
      try {
        await (await fetch("/t/" + L + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, B.delete(L), await new Promise((q) => setTimeout(q, 1e3));
      }
    }
    ee--;
  }
  let Ve = 0;
  function Qe() {
    Y && (K = window.scrollY, !Ve && (Ve = requestAnimationFrame(() => {
      Ve = 0;
      const y = Ee();
      lt(), At && Pr(), D(y) && Pe();
    })));
  }
  let nt = null;
  function He() {
    const y = Rn(s, Ee(), Ee() + window.innerHeight), L = [];
    if (y)
      for (const q of s.slice(y[0], y[1] + 1))
        for (let W = q.from; W < q.to; W++)
          L.push({ id: a[W].id, at: W, offset: q.top - Ee() });
    return L;
  }
  function $e() {
    if (nt?.y === window.scrollY) return [nt.anchor];
    const y = He(), L = y.filter((q) => q.offset >= t.offsetTop);
    return L.length ? L : y;
  }
  function _t(y, L = null) {
    ft(), xt = null;
    const q = L ?? He();
    for (const [Ce, rt] of Array.from(l)) oe(Ce, rt);
    s.length = 0, tt(), u.length = 0, v = 0, g = 0, d?.spoil();
    const W = q.find((Ce) => Ce.offset >= t.offsetTop) ?? q[0];
    let ce = nt && nt.y === window.scrollY ? nt.anchor : W;
    if (y) {
      y();
      const Ce = new Map(a.flatMap((st, Tt) => (st.m ?? [st]).map((Zt) => [Zt.id, Tt]))), rt = q.filter((st) => Ce.has(st.id)).map((st) => ({ ...st, at: Ce.get(st.id), by: Math.abs(Ce.get(st.id) - st.at) }));
      ce = rt.reduce((st, Tt) => Tt.by < st.by ? Tt : st, rt[0]);
    }
    ie(M);
    const pe = ce && s.find((Ce) => Ce.to > ce.at);
    pe && window.scrollY > 0 ? (window.scrollTo(0, pe.top + t.offsetTop - ce.offset), nt = { anchor: ce, y: window.scrollY }) : nt = null, lt(!0), r.laid?.(), D() && Pe();
  }
  let ue = null, xt = null;
  const Dt = () => Y && d !== null && mt(Ee(), window.innerHeight);
  function Wt(y, L, q = null) {
    const W = q ?? { rows: [], packed: 0 };
    q || (W.packed = To(W.rows, a, 0, C, M, f, p, b, y));
    const ce = W.rows[W.rows.length - 1];
    W.heads ??= W.rows.flatMap((rt) => Nl(rt, a, C, f));
    const pe = W.rows.find((rt) => rt.to > L.at) ?? ce, Ce = Mr(pe, a, C, f).find((rt) => rt.index === Math.max(0, L.at));
    return Object.assign(W, {
      size: y,
      items: a,
      width: C,
      look: f,
      centre: !Ce || Ce.w >= C ? C / 2 : C * Ce.x / (C - Ce.w),
      middle: L.at < 0 ? 0 : pe.top + pe.height / 2,
      whole: ce.top + ce.height + qt
    });
  }
  function bn() {
    const y = window.scrollY;
    if (!ue && xt?.y === y) return xt.anchor;
    if (y <= 0) return { at: -1, y: t.offsetTop };
    const L = (t.offsetTop + window.innerHeight) / 2, [q] = Rn(s, Ee() + L, Ee() + L), W = (pe) => Math.abs(pe.x + pe.w / 2 - C / 2), { index: ce } = Mr(s[q], a, C, f).reduce((pe, Ce) => W(Ce) < W(pe) ? Ce : pe);
    return { at: ce, y: s[q].top + s[q].height / 2 - Ee() };
  }
  function Ot(y) {
    const L = performance.now();
    if (!ue) {
      const q = bn(), W = t.offsetTop;
      ue = {
        a: Wt(_, q, { rows: s, heads: o, packed: v }),
        b: null,
        next: null,
        set: 0,
        near: null,
        began: _,
        anchor: q,
        size: _,
        speed: 0,
        y: window.scrollY,
        since: 0,
        jumped: !1,
        then: L,
        head: W,
        foot: document.documentElement.scrollHeight - W - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Gt)
      }, clearTimeout(dt), clearTimeout(Me), cancelAnimationFrame(gt);
    }
    ue.jumped = L - ue.since > si && qg(_, y), ue.since = L, _ = y;
  }
  function Ht(y) {
    const L = ue.size / y.size;
    return {
      scale: L,
      across: y.centre * (1 - L),
      pan: Yg({
        middle: y.middle,
        y: ue.anchor.y,
        scale: L,
        whole: y.whole,
        head: ue.head,
        foot: M ? ue.foot : 1 / 0,
        vh: window.innerHeight
      })
    };
  }
  function Gt() {
    const y = performance.now(), L = window.innerHeight, q = window.scrollY, { size: W, speed: ce } = Dg(ue, _, Math.min(40, y - ue.then));
    if (Object.assign(ue, { size: W, speed: ce, then: y }), Math.abs(q - ue.y) > L) {
      ue.anchor = bn();
      for (const hn of [ue.a, ue.b, ue.next?.view]) hn && Wt(hn.size, ue.anchor, hn);
      ue.near = null, ue.next && (ue.next.near = null);
    } else q !== ue.y && (ue.anchor = { ...ue.anchor, y: ue.anchor.y - (q - ue.y) });
    ue.y = q;
    const pe = y - ue.since;
    let Ce = ue.b ? Hg(y - ue.set) : 0;
    if (Ce === 1 && (Object.assign(ue, { a: ue.b, b: null, near: null }), Ce = 0), ue.next)
      ue.next.near ? (Object.assign(ue, { b: ue.next.view, near: ue.next.near, next: null, set: y }), le()) : ue.next.near = Ft([ue.a, ue.next.view], L);
    else if (!ue.b) {
      const hn = pe > si, ht = Bg({ size: W, speed: ce, target: _, drawn: ue.a.size, still: hn, jumped: ue.jumped });
      ht !== null && (ue.next = { view: Wt(ht, ue.anchor), near: null });
    }
    const rt = [ue.a, ue.b ?? ue.a], st = rt.map(Ht), Tt = ue.near?.spans.some(([hn, ht], Jt) => {
      const { scale: Wr, pan: Lr } = st[Jt];
      return -Lr / Wr < hn || (L - Lr) / Wr > ht;
    });
    (!ue.near || Tt) && (ue.near = Ft(rt, L), le());
    const { near: Zt } = ue, Xn = q - ue.head;
    t.classList.add("zooming"), d.glide(
      Zt,
      st.map((hn, ht) => ({ ...hn, pan: hn.pan + Zt.down[ht] * hn.scale })),
      Ce,
      { width: C, top: Xn, vh: L }
    ), Xe(st, Ce, Xn), !ue.b && !ue.next && W === _ && ue.a.size === _ && pe > m1 ? Yt() : ue.frame = requestAnimationFrame(Gt);
  }
  function Ft(y, L) {
    const q = y.map(Ht).map(({ scale: pe, pan: Ce }) => {
      const rt = L / pe * 0.4;
      return [-Ce / pe - rt, (L - Ce) / pe + rt];
    }), W = Kg(y[0], y[1], q[0], q[1]), ce = De(y[1], 1, W);
    return y[0] !== y[1] && ce.push(...De(y[0], 0, W)), { near: W, items: a, look: f, down: q.map(([pe]) => pe), spans: q, signs: ce };
  }
  function le() {
    for (const { el: y } of ue.signs) y.remove();
    ue.signs = ue.near.signs, t.append(...ue.signs.map(({ el: y }) => y));
  }
  function De(y, L, q) {
    const W = /* @__PURE__ */ new Map();
    for (const pe of q)
      (L ? pe.fade >= 0 : pe.fade < 0) && W.set(pe.index, pe);
    const ce = [];
    for (const pe of y.heads) {
      const Ce = W.get(pe.at);
      if (!Ce) continue;
      const rt = r.makeHead();
      rt.classList.add("adrift"), Ne(rt, pe);
      const st = L ? Ce.b : Ce.a;
      ce.push({ el: rt, box: Ce, right: pe.x - st.x, down: pe.top - st.top });
    }
    return ce;
  }
  function Xe(y, L, q) {
    const W = (ce, { scale: pe, across: Ce, pan: rt }) => [ce.x * pe + Ce, ce.top * pe + rt];
    for (const { el: ce, box: pe, right: Ce, down: rt } of ue.signs) {
      const [st, Tt] = W(pe.a, y[0]), [Zt, Xn] = W(pe.b, y[1]), Ur = st + (Zt - st) * L + Ce, hn = Tt + (Xn - Tt) * L + rt + q;
      ce.style.transform = "translate(" + Ur.toFixed(2) + "px," + hn.toFixed(2) + "px)", pe.fade && (ce.style.opacity = (pe.fade < 0 ? 1 - L : L).toFixed(3));
    }
  }
  function ft() {
    if (ue) {
      cancelAnimationFrame(ue.frame);
      for (const { el: y } of ue.signs) y.remove();
      ue = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Yt() {
    const { a: y, anchor: L } = ue, q = Math.round(ue.head - Ht(y).pan);
    if (ft(), y.rows !== s) {
      for (const [W, ce] of Array.from(l)) oe(W, ce);
      tt(), u.length = 0, s.length = 0;
      for (const W of y.rows) s.push(W);
      for (const W of y.heads) o.push(W);
      v = y.packed, g = y.whole, ie(M);
    }
    if (nt = null, !Y) {
      K = q;
      return;
    }
    window.scrollY !== q && window.scrollTo(0, q), Je = K = window.scrollY, Ae = performance.now(), ze = 0, xt = { anchor: L, y: window.scrollY }, lt(), r.laid?.(), D() && Pe();
  }
  function Vt() {
    ue && (ue.a.size !== _ && (ue.a = ue.b?.size === _ ? ue.b : Wt(_, ue.anchor)), ue.size = _, Yt());
  }
  async function Gn() {
    const y = ++G;
    z = !0, P({ loading: !0 });
    const L = () => {
      if (!r.readAhead) return a.length;
      const rt = Rn(s, Ee(), Ee() + window.innerHeight * (1 + no));
      return rt ? s[rt[1]].to : 0;
    }, q = [], W = /* @__PURE__ */ new Map(), ce = () => {
      if (!Re || window.scrollY <= 0) return q.length >= L();
      const rt = $e(), st = rt.filter((Tt) => W.has(Tt.id)).map((Tt) => W.get(Tt.id));
      return st.length * 2 > rt.length && q.length >= Math.max(...st) + 2 * He().length;
    };
    let pe = null, Ce = !1;
    try {
      do {
        const st = await r.fetchPage(pe);
        if (y !== G) return;
        for (const Tt of st.photos) {
          if (Re) for (const Zt of Tt.m ?? [Tt]) W.set(Zt.id, q.length);
          q.push(Tt);
        }
        pe = st.next, Be(st);
      } while (pe !== null && !ce());
      const rt = Re ? $e() : null;
      Re = !1, z = !1, k = pe, M = pe === null, _t(() => {
        a.length = 0;
        for (const st of q) a.push(st);
      }, rt);
    } catch (rt) {
      Ce = !0, y === G && P({ error: String(rt) });
    } finally {
      y === G && (Ce && (z = !1), P({ loading: !1, count: a.length, exhausted: M, total: S, tiles: R, stacked: O }), Ce || U());
    }
  }
  function zr() {
    if (!Y) return;
    const y = t.clientWidth;
    y === C || y <= 0 || (C = y, _t());
  }
  let ca = !1, At = null, Vn = 0, Nt = null, Xt = !1;
  function Cn(y, L) {
    const q = t.getBoundingClientRect();
    return { x: y - q.left, y: L - q.top };
  }
  function In(y) {
    Nt || (Nt = document.createElement("div"), Nt.className = "marquee", t.appendChild(Nt)), Nt.hidden = !1, Nt.style.width = y.right - y.left + "px", Nt.style.height = y.bottom - y.top + "px", Nt.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Pr() {
    if (!At) return;
    const { x: y, y: L } = Cn(At.cx, At.cy);
    if (!At.live) {
      if (Math.abs(y - At.ax) < ri && Math.abs(L - At.ay) < ri) return;
      At.live = !0, r.sweepStart(At.index === null ? null : a[At.index], At.index);
    }
    const q = {
      left: Math.min(At.ax, y),
      right: Math.max(At.ax, y),
      top: Math.min(At.ay, L),
      bottom: Math.max(At.ay, L)
    };
    In(q), r.sweepMove(Zs(s, a, C, q, f).map((W) => a[W]));
  }
  function ua(y) {
    if (Vt(), Xt = !1, !ca || y.button !== 0 || y.shiftKey) return;
    const { x: L, y: q } = Cn(y.clientX, y.clientY), ce = Zs(s, a, C, { left: L, top: q, right: L, bottom: q }, f);
    At = {
      ax: L,
      ay: q,
      cx: y.clientX,
      cy: y.clientY,
      index: ce.length ? ce[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Hr), window.addEventListener("pointerup", wn), window.addEventListener("pointercancel", wn);
  }
  function Hr(y) {
    At && (At.cx = y.clientX, At.cy = y.clientY, !Vn && (Vn = requestAnimationFrame(() => {
      Vn = 0, Pr();
    })));
  }
  function wn(y) {
    if (!At) return;
    window.removeEventListener("pointermove", Hr), window.removeEventListener("pointerup", wn), window.removeEventListener("pointercancel", wn), cancelAnimationFrame(Vn), Vn = 0, At.cx = y.clientX, At.cy = y.clientY, Pr();
    const L = At.live;
    At = null, Nt && (Nt.hidden = !0), L && (Xt = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", ua);
  function Fn(y) {
    const L = y.target.closest(".tile");
    if (L || !d) return L;
    const { x: q, y: W } = Cn(y.clientX, y.clientY), [ce] = Zs(s, a, C, { left: q, top: W, right: q, bottom: W }, f);
    return ce === void 0 ? null : (lt(!0), l.get(ce) ?? null);
  }
  function Cr(y) {
    if (Xt) {
      Xt = !1;
      return;
    }
    const L = y.target.closest(".day");
    if (L) {
      r.head(o[Number(L.dataset.head)], y);
      return;
    }
    const q = Fn(y);
    if (!q || !t.contains(q)) return;
    const W = Number(q.dataset.index), ce = a[W];
    ce && r.activate && r.activate(ce, y, q, W);
  }
  t.addEventListener("click", Cr);
  function ns(y) {
    const L = Qn.get(y.target.closest(".tile"));
    for (const q of L?.cards ?? []) q.classList.remove("prompt");
  }
  t.addEventListener("pointerover", ns);
  function rs(y) {
    const L = r.menu && Fn(y);
    if (!L) return;
    const q = Number(L.dataset.index);
    a[q] && r.menu(a[q], y, L, q);
  }
  t.addEventListener("contextmenu", rs), window.addEventListener("scroll", Qe, { passive: !0 });
  let Yr = 0;
  const da = new ResizeObserver(() => {
    clearTimeout(Yr), Yr = setTimeout(zr, 100);
  });
  da.observe(t);
  const Kr = new IntersectionObserver(
    (y) => {
      Y && y.some((L) => L.isIntersecting) && Pe();
    },
    { rootMargin: "0px 0px " + $l + "px 0px" }
  );
  Kr.observe(e);
  let fa = 3, La = 0;
  function ha() {
    !r.readAhead || fa-- <= 0 || (d = l1(t, {
      next: (y) => Y ? fe(y) : [],
      colour: Ke,
      arrived: () => {
        d.freshen() && lt();
      },
      idle: de,
      lost: () => {
        d = null, ft(), _t(), U(), La = setTimeout(() => {
          ha(), U();
        }, f1);
      }
    }));
  }
  return C = t.clientWidth, Pe(), ha(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, L = !1) {
      G++, ft(), p = y, b = L, z = !1, Re = !1;
      for (const [q, W] of Array.from(l)) oe(q, W);
      a.length = 0, s.length = 0, tt(), u.length = 0, v = 0, g = 0, nt = xt = null, k = null, S = null, R = null, O = null, M = !1, t.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), lt(), Pe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const L = typeof y == "number" ? y : null;
      L !== S && (S = L, X(), P({ total: S }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, L] of Fe) r.fillHead(L, o[y], Ge(o[y].at));
      if (r.fill)
        for (const [y, L] of l) r.fill(L, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, L = _, q = p, W = b) {
      const ce = y === f && q === p && W === b;
      if (!(ce && L === _)) {
        if (ce && (ue || Dt())) {
          Ot(L);
          return;
        }
        f = y, _ = L, p = q, b = W, C = t.clientWidth, _t(), U();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== Y && (Y = y, Vt(), clearTimeout(Me), y && (window.scrollTo(0, K), zr(), lt(!0), he ? this.refresh() : D() ? Pe() : U()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return he = !Y, he ? Promise.resolve() : (Te = Gn(), Te);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return Re = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const L = (W) => W.id === y || W.m?.some((ce) => ce.id === y);
      let q = 0;
      for (; ; ) {
        for (; q < a.length; q++) if (L(a[q])) return q;
        if (M) return -1;
        const W = a.length;
        if (await Pe(), a.length === W) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      ue && (Vt(), lt(!0));
      const L = l.get(y);
      L && (L.classList.add("found"), setTimeout(() => L.classList.remove("found"), g1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (Vt(); y >= v && !M; ) {
        const ce = v;
        if (await Pe(), v === ce) break;
      }
      const L = s.find((ce) => ce.to > y);
      if (!L) return null;
      const q = Math.max(0, (window.innerHeight - L.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + L.top - q)), lt(!0);
      const W = l.get(y);
      return W ? { item: a[y], tile: W } : null;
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
      ca = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const L = G, q = nr(a, y, p);
      let W = y;
      for (; W > 0 && nr(a, W - 1, p) === q; ) W--;
      for (; ; ) {
        const ce = Ge(W), pe = a.length;
        if (M || W + ce.length < pe - js) return { from: W, day: q, items: ce };
        if (await Pe(), L !== G || a.length === pe) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, L) {
      return a.slice(Math.min(y, L), Math.max(y, L) + 1);
    },
    destroy() {
      G++, Y = !1, t.removeEventListener("click", Cr), t.removeEventListener("pointerover", ns), t.removeEventListener("contextmenu", rs), clearTimeout(Me), t.removeEventListener("pointerdown", ua), window.removeEventListener("pointermove", Hr), window.removeEventListener("pointerup", wn), window.removeEventListener("pointercancel", wn), window.removeEventListener("scroll", Qe), da.disconnect(), Kr.disconnect(), clearTimeout(Yr), clearTimeout(dt), clearTimeout(La), cancelAnimationFrame(gt), cancelAnimationFrame(H), ft(), d?.destroy(), cancelAnimationFrame(Vn), Nt?.remove();
    }
  };
}
var y1 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function oi(t, e) {
  Mt(e, !0);
  let r = J(e, "key", 3, ""), a = J(e, "grouped", 3, ""), s = J(e, "total", 3, null), o = J(e, "triage", 3, !1), l = J(e, "look", 3, "plain"), c = J(e, "tall", 3, sr), i = J(e, "active", 3, !0), u = J(e, "dated", 3, null), d = J(e, "dates", 3, "above"), v = J(e, "excludedDirs", 19, () => []), f = J(e, "selecting", 3, !1), p = J(e, "selectedKeys", 19, () => []), b = J(e, "onActivate", 3, () => {
  }), _ = J(e, "onMenu", 3, null), g = J(e, "onDay", 3, () => {
  }), k = J(e, "onOverride", 3, async () => null), S = J(e, "onExcludeFolder", 3, () => {
  }), R = J(e, "onState", 3, () => {
  }), O = J(e, "onSweepStart", 3, () => {
  }), M = J(e, "onSweepMove", 3, () => {
  }), z = J(e, "onSweepEnd", 3, () => {
  }), C = /* @__PURE__ */ $(null), G = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(null), P = null, Y = "", K = "";
  const Q = /* @__PURE__ */ I(() => new Set(p())), he = { null: "exclude", exclude: "include", include: "clear" };
  function Re(N) {
    const B = N.toLowerCase().startsWith(Ra.toLowerCase()) ? N.slice(Ra.length + 1) : N;
    return B.length > 64 ? "…" + B.slice(-64) : B;
  }
  function ie(N) {
    const B = document.createElement("div");
    B.className = "tile-path", N.appendChild(B);
    const ee = document.createElement("button");
    ee.className = "chip", ee.type = "button", N.appendChild(ee);
    const ve = document.createElement("button");
    ve.className = "dirchip", ve.type = "button", ve.textContent = "Exclude folder", N.appendChild(ve);
  }
  function me(N, B) {
    const ee = N.querySelector(".tile-path");
    ee && (ee.textContent = B.p ? Re(B.p) : "");
    const ve = N.querySelector(".dirchip");
    if (ve) {
      const re = pc(B.p ?? ""), fe = re !== "" && Jo(v(), re);
      ve.hidden = re === "", ve.disabled = fe, ve.dataset.state = fe ? "exclude" : "none", ve.title = fe ? `Already excluded: ${re}` : `Exclude everything in ${re}, subfolders too`;
    }
    const _e = N.querySelector(".chip");
    _e && (_e.dataset.state = B.o || "none", _e.textContent = B.o === "exclude" ? "Excluded" : B.o === "include" ? "Kept" : "Exclude this file", _e.title = B.o === "exclude" ? "You excluded this file. Click to keep it" : B.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ I(() => d() === "off" ? null : u()), Ee = /* @__PURE__ */ I(() => d() === "beside"), Se = Ag();
  let oe = !0, ke = !1;
  function ne() {
    return oe && n(C).clientWidth > 0 && (Se.update(P.itemsBetween(0, 1 / 0), n(C).clientWidth, l(), ke, n(X), n(Ee), c()), oe = !1), Se;
  }
  const ge = (N) => i() ? ne().dayAt(N) : void 0;
  let be = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function xe() {
    oe = !0, n(X) && requestIdleCallback(() => {
      n(C) && n(X) && w(be, ne() && ke ? Se.months() : []);
    });
  }
  let Me = null;
  function ye(N) {
    const B = N.target.closest(".tile");
    if (!B || N.ctrlKey || N.altKey || N.metaKey) return;
    const ee = Number(B.dataset.index);
    if (N.key === "Tab" && N.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (N.key === "Enter" || N.key === " " && f()) {
      N.preventDefault(), N.repeat || b()(P.at(ee).item, B, ee, N.shiftKey);
      return;
    }
    const ve = ne().step(ee, N.key, window.innerHeight - n(C).offsetTop, Me);
    ve && (N.preventDefault(), Me = ve.goal, ve.at !== ee && Je(ve.at));
  }
  async function Je(N) {
    Ae(N), P.at(N).tile || await P.walkTo(N), P.focus(N);
  }
  function Ae(N) {
    const { top: B, height: ee, lead: ve } = Se.rowOf(N), _e = B - ve, re = ee + ve, fe = f() ? 78 : 14, je = _e + re + n(C).offsetTop + fe - window.innerHeight;
    window.scrollY > _e ? window.scrollTo(0, _e) : window.scrollY < je && window.scrollTo(0, je);
  }
  function ze() {
    P.finishZoom();
    const N = ne().firstBelow(window.scrollY);
    N >= 0 && Je(N);
  }
  function te(N) {
    const B = N.target.closest(".tile"), ee = B && P.at(Number(B.dataset.index)).item;
    if (!ee) return;
    const ve = ee.d ? Sr(ee.d) : "No date";
    B.setAttribute("role", "button"), B.setAttribute("aria-label", ee.n > 1 ? `${ve}, stack of ${ee.n}` : ve);
  }
  function Oe() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", ze), n(C).addEventListener("keydown", ye), n(C).addEventListener("pointerdown", () => Me = null), n(C).addEventListener("focusin", te);
  }
  function Ke(N) {
    const B = document.createElement("span");
    B.className = "tick", N.appendChild(B);
  }
  function et(N, B) {
    N.dataset.selected = n(Q).has(zs(B)) ? "on" : "off";
  }
  function Ze() {
    const N = document.createElement("div");
    N.className = "day", N.setAttribute("role", "heading"), N.setAttribute("aria-level", "2");
    const B = document.createElement("button");
    B.type = "button", B.className = "day-name", B.tabIndex = -1;
    const ee = document.createElement("button");
    return ee.type = "button", ee.className = "day-all", ee.tabIndex = -1, N.append(B, ee), N;
  }
  function Fe(N, B, ee, ve) {
    const _e = Kd(B, ee);
    N.replaceChildren(...["date", "weekday", "month", "year"].map((re) => {
      const fe = document.createElement("span");
      return fe.className = re, fe.textContent = _e[re], fe;
    })), N.classList.toggle("first", ee), N.classList.toggle("leads", ve);
  }
  function We(N, { day: B, month: ee, w: ve, beside: _e, leads: re }, fe) {
    N.classList.toggle("beside", _e === !0);
    const [je, Ve] = N.children;
    _e ? Fe(je, B, ee, re) : je.replaceChildren(...Ud(B, ee, ve).flatMap(([$e, _t], ue) => {
      const xt = document.createElement("strong");
      return xt.textContent = $e, [ue ? " · " : "", xt, _t && " " + _t];
    }));
    const Qe = B ? Sr(B) : "No date";
    je.title = f() || !B ? "" : `See only ${Qe}`;
    const nt = f() ? fe.filter(($e) => n(Q).has(zs($e))).length : 0, He = nt ? nt === fe.length ? "all" : "some" : "none";
    Ve.dataset.state = He, Ve.title = He === "all" ? "Deselect the whole day" : "Select the whole day", Ve.setAttribute("aria-label", `Select the whole day, ${Qe}`), Ve.setAttribute("aria-pressed", He === "some" ? "mixed" : String(He === "all"));
  }
  mn(() => (P = w1(n(C), n(G), {
    fetchPage: (N) => e.fetchPage(N),
    thumbHash: dc,
    average: If,
    readAhead: !o(),
    extend: o() ? ie : Ke,
    fill: o() ? me : et,
    look: nn(() => l()),
    tall: nn(() => c()),
    order: nn(() => n(X)),
    beside: nn(() => n(Ee)),
    makeHead: Ze,
    fillHead: We,
    head: ({ day: N, at: B }, ee) => {
      ee.target.closest(".day-all, .day-name") && g()(N, B);
    },
    laid: xe,
    menu: _() ? (N, B, ee, ve) => {
      B.preventDefault(), _()(N, ee, ve, B.clientX, B.clientY);
    } : null,
    onState: (N) => {
      ke = N.exhausted ?? ke, xe(), R()(N);
    },
    sweepStart: (N, B) => O()(N, B),
    sweepMove: (N) => M()(N),
    sweepEnd: () => z()(),
    activate: async (N, B, ee, ve) => {
      if (B.target.closest(".dirchip")) {
        S()(N);
        return;
      }
      if (!B.target.closest(".chip")) {
        b()(N, ee, ve, B.shiftKey);
        return;
      }
      const _e = he[N.o ?? "null"];
      N.o = await k()(N, _e), me(ee, N);
    }
  }), Y = r(), K = a(), P.setSweeping(f()), P.setActive(i()), o() || Oe(), () => P?.destroy())), zt(() => {
    P?.setSweeping(f());
  }), zt(() => {
    const N = r(), B = a(), ee = s(), ve = i(), _e = l(), re = c(), fe = n(X), je = n(Ee);
    P && (P.setActive(ve), ve && (oe = !0, N !== Y ? (Y = N, w(be, []), P.setLook(_e, re), P.reset(fe, je)) : (P.setLook(_e, re, fe, je), B !== K && P.regroup()), K = B, ee !== null && P.setTotal(ee)));
  });
  function we() {
    P?.finishZoom();
  }
  function Ie(N) {
    return P?.walkTo(N);
  }
  function Ne() {
    return P?.refresh();
  }
  function tt(N) {
    return P?.at(N);
  }
  function Ge(N) {
    P?.focus(N);
  }
  async function Ye(N) {
    return await P?.indexOf(N) ?? -1;
  }
  function at(N) {
    P?.flash(N);
  }
  function gt(N, B) {
    return P?.itemsBetween(N, B) ?? [];
  }
  async function dt(N) {
    return await P?.dayAround(N) ?? { from: N, day: null, items: [] };
  }
  let bt = "";
  zt(() => {
    const N = v().join(`
`);
    !P || N === bt || (bt = N, P.refill());
  });
  let ot = null, lt = !1;
  zt(() => {
    const N = p(), B = f();
    !P || N === ot && B === lt || (ot = N, lt = B, P.refill());
  });
  var mt = {
    finishZoom: we,
    walkTo: Ie,
    refresh: Ne,
    tileAt: tt,
    focusTile: Ge,
    indexOf: Ye,
    flash: at,
    itemsBetween: gt,
    dayAround: dt
  }, D = y1();
  Lt("resize", sn, () => oe = !0);
  var T = Ue(D);
  {
    var U = (N) => {
      {
        let B = /* @__PURE__ */ I(() => !i());
        Og(N, {
          dayAt: ge,
          get months() {
            return n(be);
          },
          get hidden() {
            return n(B);
          }
        });
      }
    };
    Z(T, (N) => {
      n(X) && N(U);
    });
  }
  var de = m(T, 2);
  vn(de, (N) => w(H, N), () => n(H));
  var Te = m(de, 2);
  let Pe;
  var Be = h(Te);
  return vn(Be, (N) => w(G, N), () => n(G)), vn(Te, (N) => w(C, N), () => n(C)), j(() => {
    se(de, "hidden", !i()), Pe = qe(Te, 1, "canvas", null, Pe, { selecting: f() }), se(Te, "hidden", !i());
  }), x(t, D), Et(mt);
}
const zc = "photos.stack", li = { on: !0, level: null };
function x1(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...li };
  }
  return e === null || typeof e != "object" ? { ...li } : {
    on: e.on !== !1,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function k1() {
  return x1(localStorage.getItem(zc));
}
function ii({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(zc, JSON.stringify(r)), r;
}
function S1(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function ci(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var M1 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), E1 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), T1 = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), A1 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), R1 = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), z1 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), P1 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), C1 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), L1 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function O1(t, e) {
  Mt(e, !0);
  let r = J(e, "rows", 19, () => []), a = J(e, "rules", 19, () => []), s = J(e, "root", 3, null), o = J(e, "picked", 3, null), l = J(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ I(() => e.screen.rule !== !1);
  function i(b) {
    const _ = e.screen.id === 0 && a().find((g) => g.predicate === b.key)?.term;
    return _ ? Ts(_) : e.screen.label ? e.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((b) => [
    b.key,
    e.screen.rule === !1 ? null : gc(a(), e.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = zn(), f = Ue(v);
  {
    var p = (b) => {
      var _ = L1(), g = h(_), k = h(g), S = h(k);
      {
        var R = (H) => {
          var P = M1();
          x(H, P);
        };
        Z(S, (H) => {
          n(c) && H(R);
        });
      }
      var O = m(S), M = h(O), z = m(O, 3);
      {
        var C = (H) => {
          var P = E1(), Y = h(P);
          j(() => F(Y, e.screen.heading[1])), x(H, P);
        };
        Z(z, (H) => {
          e.screen.heading[1] && H(C);
        });
      }
      var G = m(g);
      it(G, 21, r, Sn, (H, P, Y) => {
        const K = /* @__PURE__ */ I(() => n(u).get(n(P).key));
        var Q = C1();
        let he;
        var Re = h(Q);
        {
          var ie = (Ae) => {
            const ze = /* @__PURE__ */ I(() => l().has(n(P).key));
            var te = A1(), Oe = h(te);
            let Ke;
            var et = h(Oe);
            {
              var Ze = (Fe) => {
                var We = T1();
                x(Fe, We);
              };
              Z(et, (Fe) => {
                n(ze) && Fe(Ze);
              });
            }
            j(
              (Fe) => {
                Ke = qe(Oe, 1, "check svelte-1v3p82v", null, Ke, { on: n(ze) }), se(Oe, "aria-checked", n(ze)), se(Oe, "aria-label", `Tick ${Fe ?? ""}`);
              },
              [() => i(n(P))]
            ), V("click", Oe, (Fe) => {
              Fe.stopPropagation(), e.oncheck(n(P), Y, Fe.shiftKey);
            }), x(Ae, te);
          };
          Z(Re, (Ae) => {
            n(c) && Ae(ie);
          });
        }
        var me = m(Re), X = h(me), Ee = h(X);
        {
          var Se = (Ae) => {
            var ze = R1(), te = h(ze);
            j(() => {
              se(ze, "aria-label", d[n(K)]), se(te, "d", n(K) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Ae, ze);
          };
          Z(Ee, (Ae) => {
            n(K) && Ae(Se);
          });
        }
        var oe = m(X, 2);
        {
          var ke = (Ae) => {
            var ze = z1(), te = h(ze);
            j(
              (Oe) => {
                se(ze, "aria-pressed", o() === n(P).key), F(te, Oe);
              },
              [() => i(n(P))]
            ), x(Ae, ze);
          }, ne = (Ae) => {
            var ze = un();
            j((te) => F(ze, te), [() => i(n(P))]), x(Ae, ze);
          };
          Z(oe, (Ae) => {
            e.screen.sheet !== !1 ? Ae(ke) : Ae(ne, -1);
          });
        }
        var ge = m(me), be = h(ge), xe = m(ge), Me = h(xe), ye = m(xe);
        {
          var Je = (Ae) => {
            var ze = P1(), te = h(ze);
            j(() => F(te, n(P).detail ?? "")), x(Ae, ze);
          };
          Z(ye, (Ae) => {
            e.screen.heading[1] && Ae(Je);
          });
        }
        j(
          (Ae, ze) => {
            he = qe(Q, 1, "svelte-1v3p82v", null, he, {
              picked: o() === n(P).key,
              clickable: e.screen.sheet !== !1
            }), qe(X, 1, `mark ${n(K) ?? "" ?? ""}`, "svelte-1v3p82v"), se(X, "title", d[n(K)] ?? ""), F(be, Ae), F(Me, ze);
          },
          [() => ut(n(P).paths), () => Nn(n(P).bytes)]
        ), V("click", Q, () => e.onpick(n(P))), x(H, Q);
      }), j(() => F(M, e.screen.heading[0] ?? "")), x(b, _);
    };
    Z(f, (b) => {
      r().length && b(p);
    });
  }
  x(t, v), Et();
}
Pt(["click"]);
var N1 = /* @__PURE__ */ _n('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), I1 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), F1 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), j1 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ui(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, !1), a = J(e, "action", 3, null), s = J(e, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  mn(() => (i(), c));
  var u = j1();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var O = N1();
      x(R, O);
    };
    Z(v, (R) => {
      r() && R(f);
    });
  }
  var p = m(v, 2), b = h(p), _ = m(p, 2);
  {
    var g = (R) => {
      var O = I1(), M = h(O);
      j(() => F(M, a().label)), V("click", O, () => {
        a().run(), s()();
      }), x(R, O);
    };
    Z(_, (R) => {
      a() && R(g);
    });
  }
  var k = m(_, 2);
  {
    var S = (R) => {
      var O = F1();
      V("click", O, () => s()()), x(R, O);
    };
    Z(k, (R) => {
      r() && R(S);
    });
  }
  Qt(u, (R) => $t?.(R)), j(() => {
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), F(b, e.text);
  }), Lt("pointerenter", u, c), Lt("pointerleave", u, i), V("focusin", u, c), V("focusout", u, i), ar(1, u, () => Es, () => ({ duration: 180 })), ar(2, u, () => Es, () => ({ duration: 120 })), x(t, u), Et();
}
Pt(["focusin", "focusout", "click"]);
var D1 = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), B1 = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), q1 = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), H1 = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Y1 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), K1 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), U1 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), W1 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), G1 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), V1 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), X1 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Z1(t, e) {
  Mt(e, !0);
  let r = J(e, "version", 3, 0), a = J(e, "excludedDirs", 19, () => []), s = J(e, "picked", 3, null), o = J(e, "busy", 3, !1), l = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(i, new Set(n(i)).add(k), !0);
    const S = await e.onload(k), R = new Map(n(l)), O = new Set(n(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), w(l, R, !0), w(u, O, !0), w(i, new Set([...n(i)].filter((M) => M !== k)), !0);
  }
  function v(k) {
    if (n(c).has(k)) {
      w(c, new Set([...n(c)].filter((S) => S !== k)), !0);
      return;
    }
    w(c, new Set(n(c)).add(k), !0), n(l).has(k) || d(k);
  }
  let f = -1;
  zt(() => {
    const k = r();
    if (k !== f) {
      f = k, n(c).has(e.root) || w(c, new Set(n(c)).add(e.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const p = /* @__PURE__ */ I(() => {
    const k = [], S = (z, C, G, H, P, Y) => {
      const K = n(l).get(z), Q = n(c).has(z);
      if (k.push({
        key: z,
        name: C,
        depth: G,
        paths: H,
        bytes: P,
        deeper: Y,
        expanded: Q,
        here: K?.here ?? null,
        truncated: !!K?.truncated,
        loading: n(i).has(z),
        failed: n(u).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Jo(a(), z)
      }), !(!Q || !K))
        for (const he of K.children)
          S(he.path, he.name, G + 1, he.paths, he.bytes, he.deeper);
    }, R = n(l).get(e.root), O = R ? R.children.reduce((z, C) => z + C.paths, 0) + R.here.paths : 0, M = R ? R.children.reduce((z, C) => z + C.bytes, 0) + R.here.bytes : 0;
    return S(e.root, e.root, 0, O, M, !0), k;
  }), b = 8;
  var _ = X1(), g = m(h(_), 2);
  it(g, 17, () => n(p), (k) => k.key, (k, S) => {
    var R = V1(), O = Ue(R);
    let M;
    var z = h(O);
    let C;
    var G = m(z, 2);
    {
      var H = (xe) => {
        var Me = B1(), ye = h(Me);
        {
          var Je = (ze) => {
            var te = un("…");
            x(ze, te);
          }, Ae = (ze) => {
            var te = D1(), Oe = h(te);
            j(() => se(Oe, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(ze, te);
          };
          Z(ye, (ze) => {
            n(S).loading ? ze(Je) : ze(Ae, -1);
          });
        }
        j(() => {
          se(Me, "aria-expanded", n(S).expanded), se(Me, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), se(Me, "title", n(S).expanded ? "Close" : "Open");
        }), V("click", Me, () => v(n(S).key)), x(xe, Me);
      }, P = (xe) => {
        var Me = q1();
        x(xe, Me);
      };
      Z(G, (xe) => {
        n(S).deeper ? xe(H) : xe(P, -1);
      });
    }
    var Y = m(G, 2);
    {
      var K = (xe) => {
        var Me = H1(), ye = h(Me);
        j(() => F(ye, n(S).key)), x(xe, Me);
      }, Q = (xe) => {
        var Me = Y1(), ye = h(Me);
        j(() => {
          se(Me, "title", `Show the kept files in ${n(S).key ?? ""}`), F(ye, n(S).name);
        }), V("click", Me, () => e.onpick(n(S))), x(xe, Me);
      };
      Z(Y, (xe) => {
        n(S).depth === 0 ? xe(K) : xe(Q, -1);
      });
    }
    var he = m(Y, 2), Re = h(he), ie = m(he, 2), me = h(ie), X = m(ie, 2), Ee = h(X);
    {
      var Se = (xe) => {
        var Me = K1();
        j(() => {
          Me.disabled = o() || n(S).excluded, se(Me, "aria-label", `Exclude ${n(S).name ?? ""}`), se(Me, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), V("click", Me, () => e.onexclude(n(S))), x(xe, Me);
      };
      Z(Ee, (xe) => {
        n(S).depth > 0 && xe(Se);
      });
    }
    var oe = m(O, 2);
    {
      var ke = (xe) => {
        var Me = U1();
        let ye;
        j((Je) => ye = Ct(Me, "", ye, Je), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
          })
        ]), x(xe, Me);
      }, ne = (xe) => {
        var Me = W1();
        let ye;
        var Je = h(Me);
        j(
          (Ae, ze, te) => {
            ye = Ct(Me, "", ye, Ae), F(Je, `${ze ?? ""} files directly inside · ${te ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
            }),
            () => ut(n(S).here.paths),
            () => Nn(n(S).here.bytes)
          ]
        ), x(xe, Me);
      };
      Z(oe, (xe) => {
        n(S).expanded && n(S).failed ? xe(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && xe(ne, 1);
      });
    }
    var ge = m(oe, 2);
    {
      var be = (xe) => {
        var Me = G1();
        let ye;
        j((Je) => ye = Ct(Me, "", ye, Je), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
          })
        ]), x(xe, Me);
      };
      Z(ge, (xe) => {
        n(S).truncated && xe(be);
      });
    }
    j(
      (xe, Me, ye) => {
        M = qe(O, 1, "row svelte-pucy57", null, M, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), C = Ct(z, "", C, xe), F(Re, Me), F(me, ye);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, b) * 11}px` }),
        () => ut(n(S).paths),
        () => Nn(n(S).bytes)
      ]
    ), x(k, R);
  }), x(t, _), Et();
}
Pt(["click"]);
var J1 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Q1 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), $1 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), em = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), tm = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), nm = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), rm = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), am = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function sm(t, e) {
  Mt(e, !0);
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
        ["headerSide", "Sides", 0, (K) => Math.floor(K / 2), 1],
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
  let c = /* @__PURE__ */ $(Rt(Qd())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Rt(Xo())), v = /* @__PURE__ */ $(Rt(window.innerWidth));
  const f = (K) => n(d) === "light" ? K.light : K.dark, p = (K) => K in Zr ? Zr : xr, b = (K) => `rgba(${K.r}, ${K.g}, ${K.b}, ${K.a})`, _ = /* @__PURE__ */ I(() => JSON.stringify(n(c), null, 2));
  mn(() => {
    const K = localStorage.getItem(r);
    if (K)
      try {
        w(c, Us(JSON.parse(K)), !0);
        return;
      } catch {
      }
    Wo();
  });
  function g(K) {
    w(c, Us({ ...n(c), ...K }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(K) {
    w(c, Us(K), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function S(K) {
    g({ [K]: p(K)[K] });
  }
  function R() {
    w(d, Zo(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var M = am();
  let z;
  var C = h(M), G = m(h(C), 4), H = h(G), P = m(C, 2);
  {
    var Y = (K) => {
      var Q = rm();
      {
        const Ke = (Ze, Fe = St, We = St, we = St) => {
          var Ie = J1();
          let Ne;
          j(() => {
            Ne = qe(Ie, 1, "undo svelte-1hh0fwb", null, Ne, { idle: !We() }), se(Ie, "aria-label", `Reset ${Fe() ?? ""}`);
          }), V("click", Ie, function(...tt) {
            we()?.apply(this, tt);
          }), x(Ze, Ie);
        };
        var he = m(h(Q), 2);
        it(he, 17, () => a, Sn, (Ze, Fe) => {
          var We = $1(), we = h(We), Ie = h(we), Ne = m(we, 2), tt = h(Ne), Ge = m(Ne, 2);
          it(Ge, 17, () => n(Fe).rows, Sn, (Ye, at) => {
            var gt = /* @__PURE__ */ I(() => ea(n(at), 5));
            let dt = () => n(gt)[0], bt = () => n(gt)[1], ot = () => n(gt)[2], lt = () => n(gt)[3], mt = () => n(gt)[4];
            const D = /* @__PURE__ */ I(() => n(c)[dt()] !== p(dt())[dt()]), T = /* @__PURE__ */ I(() => typeof lt() == "function" ? lt()(n(v)) : lt());
            var U = Q1();
            let de;
            var Te = h(U), Pe = h(Te), Be = m(Te, 2), N = m(Be, 2), B = m(N, 2);
            Ke(B, bt, () => n(D), () => () => S(dt())), j(() => {
              de = qe(U, 1, "row svelte-1hh0fwb", null, de, { moved: n(D) }), F(Pe, bt()), se(Be, "min", ot()), se(Be, "max", n(T)), se(Be, "step", mt()), se(Be, "aria-label", bt()), Ir(Be, n(c)[dt()]), se(N, "min", ot()), se(N, "max", n(T)), se(N, "step", mt()), se(N, "aria-label", `${bt() ?? ""} value`), Ir(N, n(c)[dt()]);
            }), V("input", Be, (ee) => g({ [dt()]: Number(ee.currentTarget.value) })), V("input", N, (ee) => g({ [dt()]: Number(ee.currentTarget.value) })), x(Ye, U);
          }), j(() => {
            F(Ie, n(Fe).title), F(tt, n(Fe).note);
          }), x(Ze, We);
        });
        var Re = m(he, 2), ie = h(Re), me = m(Re, 2), X = h(me), Ee = m(me, 2);
        it(Ee, 17, () => Jd, Sn, (Ze, Fe) => {
          const We = /* @__PURE__ */ I(() => f(n(Fe))), we = /* @__PURE__ */ I(() => n(c)[n(We)]), Ie = /* @__PURE__ */ I(() => n(Fe).base[n(We)]);
          var Ne = tm(), tt = h(Ne), Ge = h(tt), Ye = m(Ge), at = h(Ye), gt = m(tt, 2), dt = h(gt), bt = m(gt, 2);
          it(bt, 17, () => o, Sn, (D, T) => {
            var U = /* @__PURE__ */ I(() => ea(n(T), 3));
            let de = () => n(U)[0], Te = () => n(U)[1], Pe = () => n(U)[2];
            const Be = /* @__PURE__ */ I(() => n(we)[de()] !== n(Ie)[de()]);
            var N = em();
            let B;
            var ee = h(N), ve = h(ee), _e = m(ee, 2), re = m(_e, 2), fe = m(re, 2);
            Ke(fe, Te, () => n(Be), () => () => g({
              [n(We)]: { ...n(we), [de()]: n(Ie)[de()] }
            })), j(() => {
              B = qe(N, 1, "row svelte-1hh0fwb", null, B, { moved: n(Be) }), F(ve, Te()), se(_e, "max", Pe()), se(_e, "step", Pe() === 1 ? 0.01 : 1), se(_e, "aria-label", `${n(d) ?? ""} ${s[n(Fe).dark].title ?? ""} ${Te() ?? ""}`), Ir(_e, n(we)[de()]), se(re, "max", Pe()), se(re, "step", Pe() === 1 ? 0.01 : 1), se(re, "aria-label", `${n(d) ?? ""} ${s[n(Fe).dark].title ?? ""} ${Te() ?? ""} value`), Ir(re, n(we)[de()]);
            }), V("input", _e, (je) => g({
              [n(We)]: {
                ...n(we),
                [de()]: Number(je.currentTarget.value)
              }
            })), V("input", re, (je) => g({
              [n(We)]: {
                ...n(we),
                [de()]: Number(je.currentTarget.value)
              }
            })), x(D, N);
          });
          var ot = m(bt, 2);
          let lt;
          var mt = h(ot);
          j(
            (D, T) => {
              F(Ge, `${s[n(Fe).dark].title ?? ""} `), F(at, n(d)), F(dt, s[n(Fe).dark].note), lt = Ct(ot, "", lt, D), F(mt, T);
            },
            [
              () => ({ background: b(n(we)) }),
              () => b(n(we))
            ]
          ), x(Ze, Ne);
        });
        var Se = m(Ee, 2), oe = m(h(Se), 4);
        let et;
        var ke = h(oe), ne = h(ke), ge = m(ke, 2);
        Ke(ge, () => "Blur at the edge", () => n(c).blurEdge !== Zr.blurEdge, () => () => S("blurEdge"));
        var be = m(Se, 2), xe = m(h(be), 4);
        it(xe, 21, () => l, Sn, (Ze, Fe) => {
          var We = /* @__PURE__ */ I(() => ea(n(Fe), 2));
          let we = () => n(We)[0], Ie = () => n(We)[1];
          var Ne = nm(), tt = h(Ne), Ge = h(tt), Ye = m(tt);
          j(() => {
            F(Ge, we()), F(Ye, ` — ${Ie() ?? ""}`);
          }), x(Ze, Ne);
        });
        var Me = m(be, 2), ye = m(h(Me), 4), Je = h(ye), Ae = m(Je, 2), ze = m(Ae, 2), te = h(ze), Oe = m(ye, 2);
        j(() => {
          F(ie, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), F(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = qe(oe, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Zr.blurEdge }), Pd(ne, n(c).blurEdge), F(te, n(u) ? "Copied" : "Copy"), Ir(Oe, n(_));
        }), V("click", me, R), V("change", ne, (Ze) => g({ blurEdge: Ze.currentTarget.checked })), V("click", Je, () => k(xr)), V("click", Ae, () => k(Zr)), V("click", ze, O);
      }
      x(K, Q);
    };
    Z(P, (K) => {
      n(i) && K(Y);
    });
  }
  j(() => {
    z = qe(M, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(i) }), se(G, "title", n(i) ? "Fold away" : "Open"), F(H, n(i) ? "–" : "+");
  }), nc("innerWidth", (K) => w(v, K, !0)), V("click", G, () => w(i, !n(i))), x(t, M), Et();
}
Pt(["click", "input", "change"]);
function ao(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var om = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), lm = /* @__PURE__ */ A("<h2> </h2>"), im = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), cm = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), um = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), dm = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), fm = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), hm = /* @__PURE__ */ A("<!> <!> <!>", 1), vm = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), pm = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), gm = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), mm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), _m = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), bm = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), wm = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ym = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), xm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), km = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Sm = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), Mm = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Em(t, e) {
  Mt(e, !0);
  const r = location.pathname === "/tune", a = new Yh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? kp : Wv);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ $(Rt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(Rt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), M = /* @__PURE__ */ $(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), z = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(null), G = /* @__PURE__ */ $(0), H = /* @__PURE__ */ $(null), P = /* @__PURE__ */ $(Rt({})), Y = /* @__PURE__ */ $("newest");
  const K = /* @__PURE__ */ I(() => n(Y) === "newest" || n(Y) === "oldest");
  let Q = /* @__PURE__ */ $(Rt(
    Wd()
    // "above" their days, "beside" them, or "off"
  )), he = /* @__PURE__ */ $(Rt(k1())), Re = /* @__PURE__ */ $(Rt(
    xv()
    // how large the photographs are drawn, remembered too
  )), ie = /* @__PURE__ */ $(null), me = /* @__PURE__ */ $(null), X = /* @__PURE__ */ $(null), Ee = /* @__PURE__ */ $(null), Se = /* @__PURE__ */ $(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const oe = /* @__PURE__ */ I(() => n(X) ? n(Ee) : n(me)), ke = /* @__PURE__ */ I(() => n(X) ? n(Se) : n(M));
  let ne = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(!1), be = /* @__PURE__ */ $(Rt([])), xe = /* @__PURE__ */ $(null), Me = null;
  const ye = /* @__PURE__ */ I(() => Rl[n(l)]), Je = /* @__PURE__ */ I(() => n(ye).table !== !1), Ae = /* @__PURE__ */ I(() => n(Je) || n(ye).tree === !0), ze = /* @__PURE__ */ I(() => n(ye).sheet !== !1 && (n(d) !== null || !n(Ae))), te = /* @__PURE__ */ I(() => ({
    sort: n(Y),
    ...Object.fromEntries(Object.entries(n(P)).filter(([, E]) => E.length > 0))
  })), Oe = /* @__PURE__ */ I(() => ({ ...n(te), ...ci(n(he)) })), Ke = /* @__PURE__ */ I(() => n(P).kind?.length ? { kind: n(P).kind } : {}), et = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(X)?.day, ...n(Ke) })), Ze = /* @__PURE__ */ I(() => ({ ...n(et), ...ci(n(he)) })), Fe = /* @__PURE__ */ I(() => n(he).on ? "deck" : "plain"), We = /* @__PURE__ */ I(() => n(be).map((E) => E.key)), we = /* @__PURE__ */ I(() => Mg(n(be))), Ie = /* @__PURE__ */ I(() => Ac(n(he)));
  zt(() => {
    n(Ie), nn(() => {
      w(be, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && w(C, null);
    });
  }), zt(() => {
    n(Oe), nn(() => {
      w(xe, null);
    });
  });
  const Ne = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, tt = /* @__PURE__ */ I(() => Ne(n(te))), Ge = /* @__PURE__ */ I(() => Ne(n(Oe))), Ye = /* @__PURE__ */ I(() => n(ye).rule === !1 || n(v).size === 0 ? [] : n(i).filter((E) => n(v).has(E.key)).map((E) => n(ye).toRule(E, n(c))).filter((E) => E && gc(n(p)?.rules ?? [], E) !== "exclude")), at = /* @__PURE__ */ I(() => (n(p)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), gt = Fd();
  function dt(E, ae = null) {
    const { text: Le, again: ct } = Ep(E), yt = new Set(n(z)?.retries);
    ae && ct && yt.add(ae), w(z, { text: Le, retries: yt }, !0);
  }
  function bt() {
    const { retries: E } = n(z);
    w(z, null);
    for (const ae of E) ae();
  }
  async function ot(E, ae = null) {
    try {
      return n(z)?.retries.size || w(z, null), await E();
    } catch (Le) {
      return dt(Le, ae), null;
    }
  }
  function lt(E, { undo: ae = null } = {}) {
    w(C, { text: E, undo: ae }, !0);
  }
  const mt = () => n(oe)?.refresh();
  async function D(E) {
    const ae = await E;
    return n(z)?.retries.has(mt) && w(z, null), ae;
  }
  function T({ error: E, ...ae }) {
    return E && dt(E, mt), ae;
  }
  const U = jd(
    () => {
      w(S, !0), ot(async () => {
        const E = n(d), ae = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Le, value: ct } = await gt(() => Bt.counts(E, ae));
        Le || (w(p, ct, !0), w(b, E, !0));
      }).finally(() => {
        w(S, !1);
      });
    },
    220
  );
  async function de() {
    w(_, "loading");
    const E = await ot(() => Bt.files());
    w(_, E, !0), w(k, !1), w(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Te(E = !1) {
    if (n(o) !== "triage" || !n(Je)) {
      w(i, [], !0);
      return;
    }
    w(O, !0);
    const ae = n(ye).name === "source_folder" && n(c) ? { root: n(c) } : {};
    E && (ae.live = "1");
    const Le = await ot(() => Bt.screen(n(ye).name, ae));
    w(i, Le?.rows ?? [], !0), w(O, !1);
  }
  let Pe = !1;
  zt(() => {
    n(l), n(o), nn(() => {
      w(u, null), w(d, null), w(c, null), ve(), n(o) === "triage" && (Te(), U.now(), Pe || (Pe = !0, de()));
    });
  }), zt(() => {
    n(c), nn(() => {
      n(o) === "triage" && (ve(), Te());
    });
  });
  async function Be() {
    await ot(
      async () => {
        w(H, await Bt.facets(), !0);
      },
      Be
    );
  }
  mn(Be), zt(() => {
    if (!n(H)) return;
    const E = n(H).stacking?.levels ?? [];
    nn(() => {
      const ae = S1(n(he), E);
      ae !== n(he) && w(he, ii(ae), !0);
    });
  });
  function N(E, ae) {
    w(P, { ...n(P), [E]: ae }, !0);
  }
  function B(E) {
    if (n(ye).sheet !== !1) {
      if (n(ye).drill && !n(c)) {
        w(u, E.key, !0), w(
          d,
          {
            ...n(ye).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(c, E.key, !0), U();
        return;
      }
      w(u, E.key, !0), w(
        d,
        {
          ...n(ye).toRule(E, n(c)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), U();
    }
  }
  function ee(E, ae, Le) {
    const ct = new Set(n(v)), yt = !ct.has(E.key), on = Le && n(f) !== null ? n(i).findIndex((It) => It.key === n(f)) : -1, [pn, kt] = on < 0 ? [ae, ae] : on < ae ? [on, ae] : [ae, on];
    for (let It = pn; It <= kt; It++)
      yt ? ct.add(n(i)[It].key) : ct.delete(n(i)[It].key);
    w(v, ct, !0), w(f, E.key, !0);
  }
  function ve() {
    w(v, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function _e(E) {
    w(d, E, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), U();
  }
  function re(E = !1) {
    w(d, null), w(u, null), E && w(c, null), U.now();
  }
  async function fe() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Gu(G), await Te(), U.now();
  }
  async function je() {
    if (!n(d)) return;
    w(R, !0);
    const E = n(d).at === "end" ? void 0 : 0, ae = await ot(() => Bt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(ye).id} ${n(ye).title}`
      },
      E
    ));
    w(R, !1), ae && (w(d, null), w(u, null), await fe());
  }
  async function Ve() {
    const E = n(Ye);
    if (!E.length) {
      ve();
      return;
    }
    w(R, !0);
    for (const ae of E)
      if (!await ot(() => Bt.addRule({
        column: ae.column,
        op: ae.op,
        value: ae.value,
        decision: "exclude",
        note: `screen ${n(ye).id} ${n(ye).title}`
      }))) break;
    w(R, !1), ve(), w(d, null), w(u, null), await fe();
  }
  async function Qe(E) {
    if (!E || Jo(n(at), E)) return;
    w(R, !0);
    const ae = await ot(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(ye).id} ${n(ye).title}`
    }));
    w(R, !1), ae && await fe();
  }
  const nt = (E) => Qe(pc(E.p ?? "")), He = (E) => Qe(E.key);
  async function $e(E) {
    w(R, !0), await ot(() => Bt.deleteRule(E.id)), w(R, !1), await fe();
  }
  async function _t(E, ae) {
    w(R, !0), await ot(() => Bt.moveRule(E.id, ae)), w(R, !1), await fe();
  }
  async function ue() {
    await ot(async () => {
      w(H, await Bt.facets(), !0);
    });
  }
  async function xt(E, ae) {
    const Le = await ot(() => Bt.override(E.s, ae));
    return Le ? (w(k, !0), U(), Le.decision) : E.o ?? null;
  }
  async function Dt(E) {
    if (n(o) !== "grid") return Bt.page(n(d), E);
    const ae = n(Ge), Le = E ? 1e3 : 200, ct = await D(Bt.photos({ limit: Le, ...n(Oe), ...E || {} }));
    return n(be).length && ae === n(Ge) && w(be, kg(n(be), ct.photos.map(ma)), !0), ct;
  }
  const Wt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function bn(E, ae, Le, ct = !1) {
    if (n(o) === "grid") {
      if (n(ge) && !n(X)) {
        if (ct && n(xe) !== null) {
          const yt = n(me)?.itemsBetween(n(xe), Le) ?? [];
          w(be, Qs(n(be), yt.map(ma), !Ht(E)), !0);
        } else
          w(be, Ul(n(be), ma(E)), !0);
        w(xe, Le, !0);
        return;
      }
      Ot(E, ae, Le);
      return;
    }
    ot(() => Bt.revealOrigin(E.id));
  }
  function Ot(E, ae, Le) {
    w(
      ie,
      {
        name: E.k ?? null,
        frames: Wt(E),
        cover: E.id,
        origin: ae && _1(ae),
        prints: ae ? b1(ae) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ht = (E) => n(be).some((ae) => ae.key === zs(E));
  function Gt(E, ae) {
    Me = {
      from: n(be),
      adding: E === null || !Ht(E)
    }, ae !== null && w(xe, ae, !0);
  }
  function Ft(E) {
    w(be, Qs(Me.from, E.map(ma), Me.adding), !0);
  }
  function le() {
    Me = null;
  }
  function De() {
    w(be, [], !0), w(xe, null);
  }
  function Xe() {
    const E = n(be);
    De(), !(E.length < 2) && lt("Selection cleared", {
      undo: () => {
        w(ge, !0), w(be, E, !0);
      }
    });
  }
  function ft(E, ae) {
    w(ge, !0), w(be, Ul(n(be), ma(E)), !0), w(xe, ae, !0);
  }
  async function Yt(E, ae = !1) {
    const Le = n(Ge), { from: ct, items: yt } = await n(me)?.dayAround(E) ?? { from: E, items: [] };
    !yt.length || Le !== n(Ge) || (w(ge, !0), w(be, Qs(n(be), yt.map(ma), ae || !yt.every(Ht)), !0), w(xe, ct, !0));
  }
  function Vt(E, ae) {
    n(ge) ? Yt(ae) : E && fa({ day: E }, ae);
  }
  const Gn = /* @__PURE__ */ I(() => n(ie) !== null && ao(n(ie).at, -1, n(ke).count, n(ke).exhausted) !== null), zr = /* @__PURE__ */ I(() => n(ie) !== null && ao(n(ie).at, 1, n(ke).count, n(ke).exhausted) !== null), ca = 120;
  let At = !1, Vn = 0;
  async function Nt(E, ae = !1) {
    const Le = performance.now();
    if (!n(ie) || At || ae && Le - Vn < ca) return;
    const ct = ao(n(ie).at, E, n(ke).count, n(ke).exhausted);
    if (ct !== null) {
      Vn = Le, At = !0;
      try {
        const yt = await n(oe)?.walkTo(ct);
        if (!yt || !n(ie)) return;
        Ot(yt.item, yt.tile, ct), n(ie).still = !0;
      } finally {
        At = !1;
      }
    }
  }
  zt(() => {
    const E = n(ie)?.at;
    if (E === void 0) return;
    const ae = setTimeout(
      () => {
        for (const Le of [E + 1, E - 1]) {
          const ct = Le >= 0 && Le < n(ke).count ? n(oe)?.tileAt(Le)?.item : null;
          ct && (new Image().src = `/d/${ct.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ae);
  });
  async function Xt() {
    const E = n(ie)?.at ?? null;
    w(ie, null), await Br(), E !== null && n(oe)?.focusTile(E);
  }
  function Cn(E) {
    ot(() => Bt.revealPhoto(E.id));
  }
  let In = /* @__PURE__ */ $(!1);
  async function Pr(E) {
    if (n(In)) return !1;
    w(In, !0);
    try {
      return await ot(async () => (await Bt.fixStack(E), !0)) ? (n(
        X
        // hidden, so it waits until it is shown
      ) && n(me)?.refresh(), await n(oe)?.refresh(), !0) : !1;
    } finally {
      w(In, !1);
    }
  }
  async function ua(E, ae) {
    const { frames: Le, cover: ct, taken: yt } = n(ie), on = E === "cover" ? Pp(Le, ae) : E === "remove" ? Cp(ae) : Lp(Le, yt);
    if (!await Pr(on) || (lt(E === "reset" && Le.length === 1 ? "Put back in its stack" : Hr[E]), !n(ie))) return;
    const pn = E === "remove" ? Le.filter((or) => or.id !== ae.id) : Le, kt = E === "cover" ? ae : pn.find((or) => or.id === ct) ?? pn[0], It = await n(oe)?.indexOf(kt.id) ?? -1;
    if (!n(ie)) return;
    if (It < 0) {
      w(ie, null);
      return;
    }
    const { item: En, tile: Or } = n(oe).tileAt(It);
    Ot(En, Or, It), n(ie).still = !0, n(ie).taken = E === "remove" ? [...yt, ae.s] : E === "reset" ? [] : yt;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function wn() {
    const [E] = n(be)[0].ids, { photos: ae } = n(we);
    if (!await Pr(zp(n(be)))) return;
    De(), lt(`Stacked ${ut(ae)} photos`);
    const Le = await n(me)?.indexOf(E) ?? -1;
    Le >= 0 && n(me).flash(Le);
  }
  function Fn(E, ae, Le, ct, yt) {
    w(ne, { item: E, tile: ae, at: Le, x: ct, y: yt }, !0);
  }
  function Cr() {
    const E = n(ne)?.at ?? null;
    w(ne, null), E !== null && n(oe)?.focusTile(E);
  }
  function ns({ item: E, tile: ae, at: Le }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ot(E, ae, Le)
      },
      ...n(X) ? [] : [
        {
          label: "Same day",
          run: () => fa({ photo: E.id }, Le)
        }
      ],
      { label: "Show in folder", run: () => Cn(E) },
      ...n(X) ? [] : [
        {
          label: Ht(E) ? "Deselect" : "Select",
          run: () => ft(E, Le)
        }
      ],
      ...n(ge) && !n(X) && n(K) && n(Q) !== "off" ? [{ label: "Select whole day", run: () => Yt(Le, !0) }] : []
    ];
  }
  const rs = (E) => Bt.day({ photo: E, ...n(Ke) }).catch(() => null), Yr = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function da(E, ae) {
    const Le = await ot(() => Bt.day({ ...E, ...n(Ke) }), ae);
    return Le && !Le.day && lt("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let Kr = null;
  async function fa(E, ae) {
    const Le = await da(E, () => fa(E, ae));
    if (!Le || n(X)) return;
    const ct = E.photo ?? null;
    w(ie, null), Kr = ae, n(
      me
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ct, entered: !0 }, "", Yr(Le.day)), w(X, { ...Le, photo: ct }, !0);
  }
  async function La(E) {
    const ae = await da({ day: E }, () => La(E));
    !ae || !n(X) || (history.replaceState({ ...history.state, photo: null }, "", Yr(ae.day)), w(X, { ...ae, photo: null }, !0));
  }
  function ha() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), y();
  }
  async function y() {
    w(ie, null), w(ne, null), n(X) && (w(X, null), await Br(), Kr !== null && n(me)?.flash(Kr), Kr = null);
  }
  async function L() {
    const E = new URLSearchParams(location.search).get("day"), ae = E ? await da({ day: E }, L) : null;
    if (!ae) {
      y();
      return;
    }
    w(ie, null), w(ne, null), w(X, { ...ae, photo: history.state?.photo ?? null }, !0);
  }
  mn(L), zt(() => {
    const E = n(X)?.photo, ae = n(Ee);
    !E || !ae || nn(async () => {
      const Le = await ae.indexOf(E);
      Le < 0 || n(X)?.photo !== E || (await ae.walkTo(Le), ae.flash(Le));
    });
  });
  const q = (E) => D(Bt.photos({ limit: 500, ...n(Ze), ...E || {} }));
  async function W() {
    const { photos: E } = n(we);
    try {
      await navigator.clipboard.writeText(Tg(
        {
          stacking: n(he),
          sort: n(Y),
          filters: n(P)
        },
        n(be)
      )), lt(`Copied the ${E === 1 ? "id" : "ids"} of ${ut(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        z,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ce(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(ie) || n(ne) || document.querySelector(".popover") || (n(X) ? ha() : n(be).length ? Xe() : w(ge, !1));
  }
  zt(() => {
    document.title = n(X) ? `${Sr(n(X).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var pe = Mm();
  Lt("popstate", sn, L), Lt("keydown", sn, ce, !0);
  var Ce = Ue(pe);
  {
    var rt = (E) => {
      var ae = zn(), Le = Ue(ae);
      {
        let ct = /* @__PURE__ */ I(() => n(K) ? n(Q) : null), yt = /* @__PURE__ */ I(() => n(he).on && n(be).length > 1 ? wn : null);
        bd(Le, () => n(s), (on, pn) => {
          pn(on, {
            get facets() {
              return n(H);
            },
            get filters() {
              return n(P);
            },
            get sort() {
              return n(Y);
            },
            get dates() {
              return n(ct);
            },
            get stacking() {
              return n(he);
            },
            get total() {
              return n(ke).total;
            },
            get tiles() {
              return n(ke).tiles;
            },
            get stacked() {
              return n(ke).stacked;
            },
            get loading() {
              return n(ke).loading;
            },
            get day() {
              return n(X);
            },
            onday: La,
            onleaveday: ha,
            get selecting() {
              return n(ge);
            },
            get selectedTally() {
              return n(we);
            },
            onfilter: N,
            onsort: (kt) => w(Y, kt, !0),
            ondates: (kt) => w(Q, Gd(kt), !0),
            onstack: (kt) => w(he, ii(kt), !0),
            get size() {
              return n(Re);
            },
            onzoom: (kt) => w(Re, kv(kt), !0),
            onclear: () => w(P, {}, !0),
            onselecting: (kt) => {
              w(ge, kt, !0), kt || Xe();
            },
            oncopy: W,
            get onstackthese() {
              return n(yt);
            },
            get fixing() {
              return n(In);
            },
            ondeselect: Xe,
            ontriage: () => w(o, "triage")
          });
        });
      }
      x(E, ae);
    };
    Z(Ce, (E) => {
      n(o) === "grid" && E(rt);
    });
  }
  var st = m(Ce, 2);
  {
    var Tt = (E) => {
      sm(E, {});
    };
    Z(st, (E) => {
      r && E(Tt);
    });
  }
  var Zt = m(st, 2);
  let Xn;
  var Ur = h(Zt);
  {
    var hn = (E) => {
      var ae = vm(), Le = h(ae), ct = m(Le, 4);
      it(ct, 21, () => Rl, Sn, (en, ln, lr) => {
        var jt = om();
        let Tn;
        var Zn = h(jt), mr = h(Zn), cn = m(Zn, 1, !0);
        j(() => {
          Tn = qe(jt, 1, "nav svelte-1n46o8q", null, Tn, { on: lr === n(l) }), se(jt, "aria-current", lr === n(l) ? "page" : void 0), F(mr, n(ln).id), F(cn, n(ln).title);
        }), V("click", jt, () => w(l, lr, !0)), x(en, jt);
      });
      var yt = m(ct, 2);
      {
        var on = (en) => {
          var ln = lm(), lr = h(ln);
          j(() => F(lr, n(ye).picker)), x(en, ln);
        };
        Z(yt, (en) => {
          n(ye).picker && en(on);
        });
      }
      var pn = m(yt, 2);
      {
        var kt = (en) => {
          var ln = hm(), lr = Ue(ln);
          {
            var jt = (cn) => {
              var yn = dm(), xn = h(yn);
              {
                var Jn = (cr) => {
                  var ur = im(), kn = Ue(ur), dr = /* @__PURE__ */ I(() => re.bind(null, !0)), Oa = m(kn, 2), Na = h(Oa);
                  j(() => F(Na, `in ${n(c) ?? ""}`)), V("click", kn, function(...Ia) {
                    n(dr)?.apply(this, Ia);
                  }), x(cr, ur);
                }, ir = (cr) => {
                  var ur = um(), kn = Ue(ur), dr = h(kn), Oa = m(kn, 2);
                  {
                    var Na = (Ia) => {
                      var Bc = cm();
                      x(Ia, Bc);
                    };
                    Z(Oa, (Ia) => {
                      n(i)[0]?.scope === "whole inventory" && Ia(Na);
                    });
                  }
                  j(() => F(dr, n(ye).relive)), V("click", kn, () => Te(!0)), x(cr, ur);
                };
                Z(xn, (cr) => {
                  n(ye).drill && n(c) ? cr(Jn) : cr(ir, -1);
                });
              }
              x(cn, yn);
            };
            Z(lr, (cn) => {
              (n(ye).drill && n(c) || n(ye).relive) && cn(jt);
            });
          }
          var Tn = m(lr, 2);
          {
            var Zn = (cn) => {
              var yn = fm();
              x(cn, yn);
            };
            Z(Tn, (cn) => {
              n(O) && cn(Zn);
            });
          }
          var mr = m(Tn, 2);
          {
            let cn = /* @__PURE__ */ I(() => n(p)?.rules ?? []);
            O1(mr, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(ye);
              },
              get root() {
                return n(c);
              },
              get checked() {
                return n(v);
              },
              get rules() {
                return n(cn);
              },
              get picked() {
                return n(u);
              },
              onpick: B,
              oncheck: ee
            });
          }
          x(en, ln);
        };
        Z(pn, (en) => {
          n(Je) && en(kt);
        });
      }
      var It = m(pn, 2);
      {
        var En = (en) => {
          Z1(en, {
            get root() {
              return Ra;
            },
            get version() {
              return n(G);
            },
            get excludedDirs() {
              return n(at);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (ln) => ot(() => Bt.tree(ln)),
            onpick: B,
            onexclude: He
          });
        };
        Z(It, (en) => {
          n(ye).tree && en(En);
        });
      }
      var Or = m(It, 2);
      {
        let en = /* @__PURE__ */ I(() => n(p)?.rules ?? []), ln = /* @__PURE__ */ I(() => n(p)?.unmatched ?? null);
        xg(Or, {
          get rules() {
            return n(en);
          },
          get unmatched() {
            return n(ln);
          },
          get busy() {
            return n(R);
          },
          ondelete: $e,
          onmove: _t
        });
      }
      var or = m(Or, 2);
      hg(or, { oncomplete: ue }), V("click", Le, () => w(o, "grid")), x(E, ae);
    };
    Z(Ur, (E) => {
      n(o) === "triage" && E(hn);
    });
  }
  var ht = m(Ur, 2), Jt = h(ht);
  {
    var Wr = (E) => {
      var ae = wm(), Le = Ue(ae), ct = h(Le), yt = m(Le, 2), on = h(yt), pn = m(yt, 2);
      Vh(pn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(_);
        },
        get filesAt() {
          return n(g);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: de
      });
      var kt = m(pn, 2);
      {
        var It = (jt) => {
          ng(jt, {});
        };
        Z(kt, (jt) => {
          n(ye).name === "dimensions" && jt(It);
        });
      }
      var En = m(kt, 2);
      {
        var Or = (jt) => {
          var Tn = pm(), Zn = h(Tn), mr = h(Zn), cn = m(Zn, 2), yn = h(cn);
          {
            var xn = (kn) => {
              var dr = un("Already excluded.");
              x(kn, dr);
            }, Jn = (kn) => {
              var dr = un();
              j(
                (Oa, Na) => F(dr, `Saves ${Oa ?? ""} exclude ${n(Ye).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Na ?? ""}`),
                [
                  () => ut(n(Ye).length),
                  () => n(Ye).length < n(v).size ? ` ${ut(n(v).size - n(Ye).length)} already excluded.` : ""
                ]
              ), x(kn, dr);
            };
            Z(yn, (kn) => {
              n(Ye).length ? kn(Jn, -1) : kn(xn);
            });
          }
          var ir = m(cn, 2), cr = h(ir), ur = m(ir, 2);
          j(
            (kn, dr) => {
              F(mr, `${kn ?? ""} ticked`), ir.disabled = n(R) || !n(Ye).length, F(cr, dr), ur.disabled = n(R);
            },
            [
              () => ut(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${ut(n(Ye).length)}`
            ]
          ), V("click", ir, Ve), V("click", ur, ve), x(jt, Tn);
        };
        Z(En, (jt) => {
          n(v).size && jt(Or);
        });
      }
      var or = m(En, 2);
      {
        let jt = /* @__PURE__ */ I(() => n(b) === n(d) ? n(p) : null);
        mg(or, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(ye);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(jt);
          },
          get busy() {
            return n(S);
          },
          onedit: _e,
          onconfirm: je,
          onclear: re
        });
      }
      var en = m(or, 2);
      {
        var ln = (jt) => {
          var Tn = gm(), Zn = h(Tn), mr = h(Zn);
          {
            var cn = (xn) => {
              var Jn = un("No kept files match.");
              x(xn, Jn);
            }, yn = (xn) => {
              var Jn = un();
              j((ir) => F(Jn, `${ir ?? ""} files${n(M).loading ? " · loading…" : ""}`), [() => ut(n(M).total ?? n(M).count)]), x(xn, Jn);
            };
            Z(mr, (xn) => {
              n(M).exhausted && !n(M).count ? xn(cn) : xn(yn, -1);
            });
          }
          x(jt, Tn);
        }, lr = (jt) => {
          var Tn = bm(), Zn = h(Tn);
          {
            var mr = (yn) => {
              var xn = mm();
              x(yn, xn);
            }, cn = (yn) => {
              var xn = _m(), Jn = Ue(xn), ir = h(Jn), cr = m(Jn, 2), ur = h(cr);
              j(() => {
                F(ir, `${n(ye).prompt ?? ""} on the left`), F(ur, `Its files appear here${n(ye).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(yn, xn);
            };
            Z(Zn, (yn) => {
              n(ye).sheet === !1 ? yn(mr) : yn(cn, -1);
            });
          }
          x(jt, Tn);
        };
        Z(en, (jt) => {
          n(ze) ? jt(ln) : jt(lr, -1);
        });
      }
      j(() => {
        F(ct, n(ye).title), F(on, n(ye).blurb);
      }), x(E, ae);
    };
    Z(Jt, (E) => {
      n(o) === "triage" && E(Wr);
    });
  }
  var Lr = m(Jt, 2);
  {
    var Pc = (E) => {
      var ae = zn(), Le = Ue(ae);
      go(Le, () => n(o), (ct) => {
        {
          let yt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Ie) : ""), on = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(p)?.page_paths ?? null), pn = /* @__PURE__ */ I(() => n(o) === "triage"), kt = /* @__PURE__ */ I(() => n(o) === "grid" && n(ge)), It = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Fe) : "plain"), En = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Re) : void 0), Or = /* @__PURE__ */ I(() => !n(X)), or = /* @__PURE__ */ I(() => n(o) === "grid" && n(K) ? n(Y) : null), en = /* @__PURE__ */ I(() => n(o) === "grid" ? Fn : null);
          vn(
            oi(ct, {
              get key() {
                return n(tt);
              },
              get grouped() {
                return n(yt);
              },
              fetchPage: Dt,
              get total() {
                return n(on);
              },
              get triage() {
                return n(pn);
              },
              get excludedDirs() {
                return n(at);
              },
              get selecting() {
                return n(kt);
              },
              get selectedKeys() {
                return n(We);
              },
              get look() {
                return n(It);
              },
              get tall() {
                return n(En);
              },
              get active() {
                return n(Or);
              },
              get dated() {
                return n(or);
              },
              get dates() {
                return n(Q);
              },
              onDay: Vt,
              get onMenu() {
                return n(en);
              },
              onActivate: bn,
              onOverride: xt,
              onExcludeFolder: nt,
              onSweepStart: Gt,
              onSweepMove: Ft,
              onSweepEnd: le,
              onState: (ln) => w(M, { ...n(M), ...T(ln) }, !0)
            }),
            (ln) => w(me, ln, !0),
            () => n(me)
          );
        }
      }), x(E, ae);
    };
    Z(Lr, (E) => {
      (n(ze) || n(o) === "grid") && E(Pc);
    });
  }
  var el = m(Lr, 2);
  {
    var Cc = (E) => {
      var ae = Sm(), Le = h(ae);
      {
        var ct = (kt) => {
          var It = ym(), En = m(Ue(It), 2);
          V("click", En, ha), x(kt, It);
        }, yt = (kt) => {
          var It = xm(), En = m(Ue(It), 2);
          V("click", En, () => w(P, {}, !0)), x(kt, It);
        }, on = /* @__PURE__ */ I(() => Object.values(n(P)).some((kt) => kt.length)), pn = (kt) => {
          var It = km(), En = m(Ue(It), 2);
          V("click", En, () => location.assign("/add")), x(kt, It);
        };
        Z(Le, (kt) => {
          n(X) ? kt(ct) : n(on) ? kt(yt, 1) : kt(pn, -1);
        });
      }
      x(E, ae);
    };
    Z(el, (E) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && E(Cc);
    });
  }
  var Lc = m(el, 2);
  {
    var Oc = (E) => {
      {
        let ae = /* @__PURE__ */ I(() => JSON.stringify(n(et)));
        vn(
          oi(E, {
            get key() {
              return n(ae);
            },
            get grouped() {
              return n(Ie);
            },
            fetchPage: q,
            get look() {
              return n(Fe);
            },
            get tall() {
              return n(Re);
            },
            onMenu: Fn,
            onActivate: bn,
            onState: (Le) => w(Se, { ...n(Se), ...T(Le) }, !0)
          }),
          (Le) => w(Ee, Le, !0),
          () => n(Ee)
        );
      }
    };
    Z(Lc, (E) => {
      n(X) && E(Oc);
    });
  }
  var tl = m(Zt, 2);
  {
    var Nc = (E) => {
      {
        let ae = /* @__PURE__ */ I(() => n(X) ? null : (Le) => fa({ photo: Le }, n(ie).at));
        Jp(E, {
          get frames() {
            return n(ie).frames;
          },
          get cover() {
            return n(ie).cover;
          },
          get origin() {
            return n(ie).origin;
          },
          get prints() {
            return n(ie).prints;
          },
          get name() {
            return n(ie).name;
          },
          get still() {
            return n(ie).still;
          },
          get fixing() {
            return n(In);
          },
          onfix: ua,
          caption: rs,
          get onsameday() {
            return n(ae);
          },
          get back() {
            return n(Gn);
          },
          get forward() {
            return n(zr);
          },
          onstep: Nt,
          onreveal: Cn,
          onclose: Xt
        });
      }
    };
    Z(tl, (E) => {
      n(ie) && E(Nc);
    });
  }
  var nl = m(tl, 2);
  {
    var Ic = (E) => {
      {
        let ae = /* @__PURE__ */ I(() => ns(n(ne)));
        oc(E, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(ae);
          },
          onclose: Cr
        });
      }
    };
    Z(nl, (E) => {
      n(ne) && E(Ic);
    });
  }
  var rl = m(nl, 2);
  let al;
  var sl = h(rl);
  {
    var Fc = (E) => {
      {
        let ae = /* @__PURE__ */ I(() => n(z)?.text), Le = /* @__PURE__ */ I(() => n(z)?.retries.size ? { label: "Try again", run: bt } : null);
        ui(E, {
          error: !0,
          get text() {
            return n(ae);
          },
          get action() {
            return n(Le);
          },
          onclose: () => w(z, null)
        });
      }
    };
    Z(sl, (E) => {
      n(z) && E(Fc);
    });
  }
  var jc = m(sl, 2);
  {
    var Dc = (E) => {
      var ae = zn(), Le = Ue(ae);
      go(Le, () => n(C), (ct) => {
        {
          let yt = /* @__PURE__ */ I(() => n(C)?.text), on = /* @__PURE__ */ I(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          ui(ct, {
            get text() {
              return n(yt);
            },
            get action() {
              return n(on);
            },
            onclose: () => w(C, null)
          });
        }
      }), x(E, ae);
    };
    Z(jc, (E) => {
      n(C) && E(Dc);
    });
  }
  j(() => {
    Xn = qe(Zt, 1, "shell", null, Xn, { bare: n(o) === "grid" }), al = qe(rl, 1, "status", null, al, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ie) || n(ge) && !n(X))
    });
  }), x(t, pe), Et();
}
Pt(["click"]);
qf();
Wo();
fd(location.pathname === "/add" ? Dh : Em, { target: document.getElementById("app") });
