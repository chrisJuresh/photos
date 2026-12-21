var Pa = Array.isArray, ei = Array.prototype.indexOf, Ar = Array.prototype.includes, jr = Array.from, ti = Object.defineProperty, Yn = Object.getOwnPropertyDescriptor, ni = Object.getOwnPropertyDescriptors, ri = Object.prototype, ai = Array.prototype, Fs = Object.getPrototypeOf, is = Object.isExtensible;
function si(e) {
  return typeof e == "function";
}
const Xt = () => {
};
function li(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function zs() {
  var e, t, n = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: n, resolve: e, reject: t };
}
function ii(e, t, n = !1) {
  return e === void 0 ? n ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Zr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const n = [];
  for (const a of e)
    if (n.push(a), n.length === t) break;
  return n;
}
const lt = 2, Gn = 4, Br = 8, Ds = 1 << 24, It = 16, zt = 32, ln = 64, va = 128, Ft = 512, tt = 1024, nt = 2048, Gt = 4096, wt = 8192, Rt = 16384, In = 32768, ha = 1 << 25, wn = 65536, Rr = 1 << 17, oi = 1 << 18, $n = 1 << 19, ci = 1 << 20, Jt = 1 << 25, Ln = 65536, Pr = 1 << 21, Wn = 1 << 22, mn = 1 << 23, Mn = Symbol("$state"), ui = Symbol("legacy props"), di = Symbol(""), qs = Symbol("attributes"), pa = Symbol("class"), ga = Symbol("style"), _a = Symbol("text"), Sr = Symbol("form reset"), vr = new class extends Error {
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
function pi(e, t, n) {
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
const Ei = 1, Ti = 2, js = 4, Mi = 8, Ai = 16, Ri = 1, Pi = 4, Ci = 8, Oi = 16, Li = 1, Ni = 2, Ii = 4, Fi = 1, zi = 2, et = Symbol("uninitialized"), Di = "http://www.w3.org/1999/xhtml";
function qi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ji() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Bi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Bs(e) {
  return e === this.v;
}
function Hi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Hs(e) {
  return !Hi(e, this.v);
}
let gt = null;
function Kn(e) {
  gt = e;
}
function ut(e, t = !1, n) {
  gt = {
    p: gt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ye
    ),
    l: null
  };
}
function dt(e) {
  var t = (
    /** @type {ComponentContext} */
    gt
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var a of n)
      ll(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, gt = t.p, e ?? /** @type {T} */
  {};
}
function Us() {
  return !0;
}
let Sn = [];
function Ys() {
  var e = Sn;
  Sn = [], li(e);
}
function $t(e) {
  if (Sn.length === 0 && !or) {
    var t = Sn;
    queueMicrotask(() => {
      t === Sn && Ys();
    });
  }
  Sn.push(e);
}
function Ui() {
  for (; Sn.length > 0; )
    Ys();
}
function Ws(e) {
  var t = ye;
  if (t === null)
    return ke.f |= mn, e;
  if ((t.f & In) === 0 && (t.f & Gn) === 0)
    throw e;
  bn(e, t);
}
function bn(e, t) {
  if (!(t !== null && (t.f & Rt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & va) !== 0) {
        if ((t.f & In) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (n) {
          e = n;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const Yi = -7169;
function Ge(e, t) {
  e.f = e.f & Yi | t;
}
function Ca(e) {
  (e.f & Ft) !== 0 || e.deps === null ? Ge(e, tt) : Ge(e, Gt);
}
function Gs(e) {
  if (e !== null)
    for (const t of e)
      (t.f & lt) === 0 || (t.f & Ln) === 0 || (t.f ^= Ln, Gs(
        /** @type {Derived} */
        t.deps
      ));
}
function Ks(e, t, n) {
  (e.f & nt) !== 0 ? t.add(e) : (e.f & Gt) !== 0 && n.add(e), Gs(e.deps), Ge(e, tt);
}
let mr = !1;
function Wi(e) {
  var t = mr;
  try {
    return mr = !1, [e(), mr];
  } finally {
    mr = t;
  }
}
let os = !1;
function Gi() {
  os || (os = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Sr]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ki(e, t, n, a = !0) {
  a && n();
  for (var s of t)
    e.addEventListener(s, n);
  Hr(() => {
    for (var l of t)
      e.removeEventListener(l, n);
  });
}
function un(e) {
  var t = ke, n = ye;
  Dt(null), Zt(null);
  try {
    return e();
  } finally {
    Dt(t), Zt(n);
  }
}
function Vi(e, t, n, a = n) {
  e.addEventListener(t, () => un(n));
  const s = (
    /** @type {any} */
    e[Sr]
  );
  s ? e[Sr] = () => {
    s(), a(!0);
  } : e[Sr] = () => a(!0), Gi();
}
function Xi(e) {
  let t = 0, n = Nn(0), a;
  return () => {
    Fa() && (r(n), za(() => (t === 0 && (a = mt(() => e(() => cr(n)))), t += 1, () => {
      $t(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, cr(n));
      });
    })));
  };
}
var Ji = wn | $n;
function $i(e, t, n, a) {
  new Qi(e, t, n, a);
}
class Qi {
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
  #i;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #l = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #o = null;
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
  #b = Xi(() => (this.#d = Nn(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, a, s) {
    this.#e = t, this.#t = n, this.#i = (l) => {
      var i = (
        /** @type {Effect} */
        ye
      );
      i.b = this, i.f |= va, a(l);
    }, this.parent = /** @type {Effect} */
    ye.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Yr(() => {
      this.#v();
    }, Ji);
  }
  #_() {
    try {
      this.#l = Ot(() => this.#i(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const n = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    $t(s), n && (this.#o = Ot(() => {
      n(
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
    var n = !1, a = !1;
    const s = () => {
      if (n) {
        Bi();
        return;
      }
      n = !0, a && Si(), this.#o !== null && Rn(this.#o, () => {
        this.#o = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (i) {
        bn(i, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Ot(() => t(this.#e)), $t(() => {
      var n = this.#s = document.createDocumentFragment(), a = sn();
      n.append(a), this.#l = this.#h(() => Ot(() => this.#i(a))), this.#c === 0 && (this.#e.before(n), this.#s = null, Rn(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        we
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = Ot(() => {
        this.#i(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        qa(this.#l, t);
        const n = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Ot(() => n(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          we
        );
    } catch (n) {
      this.error(n);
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
    Ks(t, this.#f, this.#g);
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
    var n = ye, a = ke, s = gt;
    Zt(this.#a), Dt(this.#a), Kn(this.#a.ctx);
    try {
      return yn.ensure(), t();
    } catch (l) {
      return Ws(l), null;
    } finally {
      Zt(n), Dt(a), Kn(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, n) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, n);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(n), this.#n && Rn(this.#n, () => {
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
  update_pending_count(t, n) {
    this.#k(t, n), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, $t(() => {
      this.#u = !1, this.#d && Vn(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#b(), r(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    we?.is_fork ? (this.#l && we.skip_effect(this.#l), this.#n && we.skip_effect(this.#n), this.#o && we.skip_effect(this.#o), we.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Tt(this.#l), this.#l = null), this.#n && (Tt(this.#n), this.#n = null), this.#o && (Tt(this.#o), this.#o = null);
    let n = this.#t.failed;
    const a = (s) => {
      const { reset: l, invoke_onerror: i } = this.#m(s);
      i(), n && (this.#o = this.#h(() => {
        try {
          return Ot(() => {
            var c = (
              /** @type {Effect} */
              ye
            );
            c.b = this, c.f |= va, n(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return bn(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    $t(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        bn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => bn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Zi(e, t, n, a) {
  const s = dr;
  var l = e.filter((g) => !g.settled), i = t.map(s);
  if (n.length === 0 && l.length === 0) {
    a(i);
    return;
  }
  var c = (
    /** @type {Effect} */
    ye
  ), o = eo(), u = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & Rt) === 0) {
      o();
      try {
        a([...i, ...g]);
      } catch (y) {
        bn(y, c);
      }
      Cr();
    }
  }
  var m = Vs();
  if (n.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function v() {
    Promise.all(n.map((g) => /* @__PURE__ */ to(g))).then(d).catch((g) => bn(g, c)).finally(m);
  }
  u ? u.then(() => {
    o(), v(), Cr();
  }) : v();
}
function eo() {
  var e = (
    /** @type {Effect} */
    ye
  ), t = ke, n = gt, a = (
    /** @type {Batch} */
    we
  );
  return function(l = !0) {
    Zt(e), Dt(t), Kn(n), l && (e.f & Rt) === 0 && (a?.activate(), a?.apply());
  };
}
function Cr(e = !0) {
  Zt(null), Dt(null), Kn(null), e && we?.deactivate();
}
function Vs() {
  var e = (
    /** @type {Effect} */
    ye
  ), t = e.b, n = (
    /** @type {Batch} */
    we
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, n), n.increment(a, e), () => {
    t?.update_pending_count(-1, n), n.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  var t = lt | nt;
  return ye !== null && (ye.f |= $n), {
    ctx: gt,
    deps: null,
    effects: null,
    equals: Bs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      et
    ),
    wv: 0,
    parent: ye,
    ac: null
  };
}
const nr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function to(e, t, n) {
  let a = (
    /** @type {Effect | null} */
    ye
  );
  a === null && hi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = Nn(
    /** @type {V} */
    et
  ), i = !ke, c = /* @__PURE__ */ new Set();
  return bo(() => {
    var o = (
      /** @type {Effect} */
      ye
    ), u = zs();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== vr && u.reject(g);
      }).finally(Cr);
    } catch (g) {
      u.reject(g), Cr();
    }
    var d = (
      /** @type {Batch} */
      we
    );
    if (i) {
      if ((o.f & In) !== 0)
        var m = Vs();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(o)?.reject(nr);
      else
        for (const g of c.values())
          g.reject(nr);
      c.add(u), d.async_deriveds.set(o, u);
    }
    const v = (g, y = void 0) => {
      m?.(), c.delete(u), y !== nr && (d.activate(), y ? (l.f |= mn, Vn(l, y)) : ((l.f & mn) !== 0 && (l.f ^= mn), Vn(l, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Hr(() => {
    for (const o of c)
      o.reject(nr);
  }), new Promise((o) => {
    function u(d) {
      function m() {
        d === s ? o(l) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function K(e) {
  const t = /* @__PURE__ */ dr(e);
  return dl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Oa(e) {
  const t = /* @__PURE__ */ dr(e);
  return t.equals = Hs, t;
}
function no(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      Tt(
        /** @type {Effect} */
        t[n]
      );
  }
}
function La(e) {
  var t, n = ye, a = e.parent;
  if (!on && a !== null && e.v !== et && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Rt | wt)) !== 0)
    return qi(), e.v;
  Zt(a);
  try {
    e.f &= ~Ln, no(e), t = pl(e);
  } finally {
    Zt(n);
  }
  return t;
}
function Xs(e) {
  var t = La(e);
  if (!e.equals(t) && (e.wv = vl(), (!we?.is_fork || e.deps === null) && (we !== null ? (we.capture(e, t, !0), ba?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Ge(e, tt);
    return;
  }
  on || (Yt !== null ? (Fa() || we?.is_fork) && Yt.set(e, t) : Ca(e));
}
function ro(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && un(() => {
        t.ac.abort(vr), t.ac = null;
      }), t.fn !== null && (t.teardown = Xt), fr(t, 0), Da(t));
}
function Js(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Xn(t);
}
let ea = null, jn = null, we = null, ba = null, Yt = null, ma = null, or = !1, ta = !1, Un = null, Er = null;
var cs = 0;
let ao = 1;
class yn {
  id = ao++;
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
  #i = /* @__PURE__ */ new Set();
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
  #o = null;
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
    jn === null ? ea = jn = this : (jn.#t = this, this.#r = jn), jn = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var t = a, n = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          n = !0;
          break;
        }
        t = t.parent;
      }
      if (!n)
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
  unskip_effect(t, n = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        Ge(s, nt), n(s);
      for (s of a.m)
        Ge(s, Gt), n(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, cs++ > 1e3 && (this.#h(), lo());
    for (const o of this.#c)
      this.#u.delete(o), Ge(o, nt), this.schedule(o);
    for (const o of this.#u)
      Ge(o, Gt), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var n = Un = [], a = [], s = Er = [];
    for (const o of t)
      try {
        this.#y(o, n, a);
      } catch (u) {
        throw Zs(o), this.#b() || this.discard(), u;
      }
    if (we = null, s.length > 0) {
      var l = yn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (Un = null, Er = null, this.#b()) {
      this.#v(a), this.#v(n);
      for (const [o, u] of this.#f)
        Qs(o, u);
      s.length > 0 && /** @type {unknown} */
      we.#_();
      return;
    }
    const i = this.#m();
    if (i) {
      this.#v(a), this.#v(n), i.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#i) o(this);
    this.#i.clear(), ba = this, us(a), us(n), ba = null, this.#o?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      we
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const o = c;
        o.#s.push(...this.#s.filter((u) => !o.#s.includes(u)));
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
  #y(t, n, a) {
    t.f ^= tt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, i = (l & (zt | ln)) !== 0, c = i && (l & tt) !== 0, o = c || (l & wt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        i ? s.f ^= tt : (l & Gn) !== 0 ? n.push(s) : pr(s) && ((l & It) !== 0 && this.#u.add(s), Xn(s));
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
  #m() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [n, [, a]] of this.current)
          if (t.current.has(n) && !a)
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
    const n = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & lt) !== 0 && (a.f & (nt | Gt)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & lt) !== 0)
            n(
              /** @type {Derived} */
              c
            );
          else {
            var i = (
              /** @type {Effect} */
              c
            );
            l & (Wn | It) && !this.async_deriveds.has(i) && (this.#u.delete(i), Ge(i, nt), this.schedule(i));
          }
        }
    };
    for (const a of this.current.keys())
      n(a);
    this.oncommit(() => t.discard()), t.#h(), we = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var n = 0; n < t.length; n += 1)
      Ks(t[n], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, n, a = !1) {
    t.v !== et && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & mn) === 0 && (this.current.set(t, [n, a]), Yt?.set(t, n)), this.is_fork || (t.v = n);
  }
  activate() {
    we = this;
  }
  deactivate() {
    we = null, Yt = null;
  }
  flush() {
    try {
      ta = !0, we = this, this.#_();
    } finally {
      cs = 0, ma = null, Un = null, Er = null, ta = !1, we = null, Yt = null, An.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(nr);
    this.#h(), this.#o?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let m = ea; m !== null; m = m.#t) {
      var t = m.id < this.id, n = [];
      for (const [v, [g, y]] of this.current) {
        if (m.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            m.current.get(v)[0]
          );
          if (t && g !== a)
            m.current.set(v, [g, y]);
          else
            continue;
        }
        n.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const y = m.async_deriveds.get(v);
          y && g.promise.then(y.resolve).catch(y.reject);
        }
      var s = [...m.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        m.current.get(v)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var l = s.filter((v) => !this.current.has(v));
        if (l.length === 0)
          t && m.discard();
        else if (n.length > 0) {
          if (t)
            for (const v of this.#g)
              m.unskip_effect(v, (g) => {
                (g.f & (It | Wn)) !== 0 ? m.schedule(g) : m.#v([g]);
              });
          m.activate();
          var i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var o of n)
            $s(o, l, i, c);
          c = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([v, g]) => {
            const y = this.current.get(v);
            return y ? y[0] !== g[0] || y[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Rt | wt | Rr)) === 0 && Na(v, u, c) && ((v.f & (Wn | It)) !== 0 ? (Ge(v, nt), m.schedule(v)) : m.#c.add(v));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var d of m.#s)
              m.#y(d, [], []);
            m.#s = [];
          }
          m.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, n) {
    if (this.#l += 1, t) {
      let a = this.#n.get(n) ?? 0;
      this.#n.set(n, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, n) {
    if (this.#l -= 1, t) {
      let a = this.#n.get(n) ?? 0;
      a === 1 ? this.#n.delete(n) : this.#n.set(n, a - 1);
    }
    this.#d || (this.#d = !0, $t(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, n) {
    for (const a of t)
      this.#c.add(a);
    for (const a of n)
      this.#u.add(a);
    t.clear(), n.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#i.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#o ??= zs()).promise;
  }
  static ensure() {
    if (we === null) {
      const t = we = new yn();
      !ta && !or && $t(() => {
        t.#e || t.flush();
      });
    }
    return we;
  }
  apply() {
    {
      Yt = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ma = t, t.b?.is_pending && (t.f & (Gn | Br | Ds)) !== 0 && (t.f & In) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var n = t; n.parent !== null; ) {
      n = n.parent;
      var a = n.f;
      if (Un !== null && n === ye && (ke === null || (ke.f & lt) === 0))
        return;
      if ((a & (ln | zt)) !== 0) {
        if ((a & tt) === 0)
          return;
        n.f ^= tt;
      }
    }
    this.#s.push(n);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, n = this.#t;
      t === null ? ea = n : t.#t = n, n === null ? jn = t : n.#r = t, this.linked = !1;
    }
  }
}
function so(e) {
  var t = or;
  or = !0;
  try {
    for (var n; ; ) {
      if (Ui(), we === null)
        return (
          /** @type {T} */
          n
        );
      we.flush();
    }
  } finally {
    or = t;
  }
}
function lo() {
  try {
    mi();
  } catch (e) {
    bn(e, ma);
  }
}
let en = null;
function us(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var a = e[n++];
      if ((a.f & (Rt | wt)) === 0 && pr(a) && (en = /* @__PURE__ */ new Set(), Xn(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ol(a), en?.size > 0)) {
        An.clear();
        for (const s of en) {
          if ((s.f & (Rt | wt)) !== 0) continue;
          const l = [s];
          let i = s.parent;
          for (; i !== null; )
            en.has(i) && (en.delete(i), l.push(i)), i = i.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const o = l[c];
            (o.f & (Rt | wt)) === 0 && Xn(o);
          }
        }
        en.clear();
      }
    }
    en = null;
  }
}
function $s(e, t, n, a) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & lt) !== 0 ? $s(
        /** @type {Derived} */
        s,
        t,
        n,
        a
      ) : (l & (Wn | It)) !== 0 && (l & nt) === 0 && Na(s, t, a) && (Ge(s, nt), Ia(
        /** @type {Effect} */
        s
      ));
    }
}
function Na(e, t, n) {
  const a = n.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ar.call(t, s))
        return !0;
      if ((s.f & lt) !== 0 && Na(
        /** @type {Derived} */
        s,
        t,
        n
      ))
        return n.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return n.set(e, !1), !1;
}
function Ia(e) {
  we.schedule(e);
}
function Qs(e, t) {
  if (!((e.f & zt) !== 0 && (e.f & tt) !== 0)) {
    (e.f & nt) !== 0 ? t.d.push(e) : (e.f & Gt) !== 0 && t.m.push(e), Ge(e, tt);
    for (var n = e.first; n !== null; )
      Qs(n, t), n = n.next;
  }
}
function Zs(e) {
  Ge(e, tt);
  for (var t = e.first; t !== null; )
    Zs(t), t = t.next;
}
let Or = /* @__PURE__ */ new Set();
const An = /* @__PURE__ */ new Map();
let el = !1;
function Nn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Bs,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const n = Nn(e);
  return dl(n), n;
}
// @__NO_SIDE_EFFECTS__
function io(e, t = !1, n = !0) {
  const a = Nn(e);
  return t || (a.equals = Hs), a;
}
function k(e, t, n = !1) {
  ke !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Wt || (ke.f & Rr) !== 0) && Us() && (ke.f & (lt | It | Wn | Rr)) !== 0 && (Qt === null || !Qt.has(e)) && ki();
  let a = n ? qe(t) : t;
  return Vn(e, a, Er);
}
function Vn(e, t, n = null) {
  if (!e.equals(t)) {
    An.set(e, on ? t : e.v);
    var a = yn.ensure();
    if (a.capture(e, t), (e.f & lt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & nt) !== 0 && La(s), Yt === null && Ca(s);
    }
    e.wv = vl(), tl(e, nt, n), ye !== null && (ye.f & tt) !== 0 && (ye.f & (zt | ln)) === 0 && (Ct === null ? yo([e]) : Ct.push(e)), !a.is_fork && Or.size > 0 && !el && oo();
  }
  return t;
}
function oo() {
  el = !1;
  for (const e of Or) {
    (e.f & tt) !== 0 && Ge(e, Gt);
    let t;
    try {
      t = pr(e);
    } catch {
      t = !0;
    }
    t && Xn(e);
  }
  Or.clear();
}
function co(e, t = 1) {
  var n = r(e), a = t === 1 ? n++ : n--;
  return k(e, n), a;
}
function cr(e) {
  k(e, e.v + 1);
}
function tl(e, t, n) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var i = a[l], c = i.f, o = (c & nt) === 0;
      if (o && Ge(i, t), (c & Rr) !== 0)
        Or.add(
          /** @type {Effect} */
          i
        );
      else if ((c & lt) !== 0) {
        var u = (
          /** @type {Derived} */
          i
        );
        Yt?.delete(u), (c & Ln) === 0 && (c & Ft && (ye === null || (ye.f & Pr) === 0) && (i.f |= Ln), tl(u, Gt, n));
      } else if (o) {
        var d = (
          /** @type {Effect} */
          i
        );
        (c & It) !== 0 && en !== null && en.add(d), n !== null ? n.push(d) : Ia(d);
      }
    }
}
function qe(e) {
  if (typeof e != "object" || e === null || Mn in e)
    return e;
  const t = Fs(e);
  if (t !== ri && t !== ai)
    return e;
  var n = /* @__PURE__ */ new Map(), a = Pa(e), s = /* @__PURE__ */ J(0), l = Pn, i = (c) => {
    if (Pn === l)
      return c();
    var o = ke, u = Pn;
    Dt(null), vs(l);
    var d = c();
    return Dt(o), vs(u), d;
  };
  return a && n.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, o, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && yi();
        var d = n.get(o);
        return d === void 0 ? i(() => {
          var m = /* @__PURE__ */ J(u.value);
          return n.set(o, m), m;
        }) : k(d, u.value, !0), !0;
      },
      deleteProperty(c, o) {
        var u = n.get(o);
        if (u === void 0) {
          if (o in c) {
            const d = i(() => /* @__PURE__ */ J(et));
            n.set(o, d), cr(s);
          }
        } else
          k(u, et), cr(s);
        return !0;
      },
      get(c, o, u) {
        if (o === Mn)
          return e;
        var d = n.get(o), m = o in c;
        if (d === void 0 && (!m || Yn(c, o)?.writable) && (d = i(() => {
          var g = qe(m ? c[o] : et), y = /* @__PURE__ */ J(g);
          return y;
        }), n.set(o, d)), d !== void 0) {
          var v = r(d);
          return v === et ? void 0 : v;
        }
        return Reflect.get(c, o, u);
      },
      getOwnPropertyDescriptor(c, o) {
        var u = Reflect.getOwnPropertyDescriptor(c, o);
        if (u && "value" in u) {
          var d = n.get(o);
          d && (u.value = r(d));
        } else if (u === void 0) {
          var m = n.get(o), v = m?.v;
          if (m !== void 0 && v !== et)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(c, o) {
        if (o === Mn)
          return !0;
        var u = n.get(o), d = u !== void 0 && u.v !== et || Reflect.has(c, o);
        if (u !== void 0 || ye !== null && (!d || Yn(c, o)?.writable)) {
          u === void 0 && (u = i(() => {
            var v = d ? qe(c[o]) : et, g = /* @__PURE__ */ J(v);
            return g;
          }), n.set(o, u));
          var m = r(u);
          if (m === et)
            return !1;
        }
        return d;
      },
      set(c, o, u, d) {
        var m = n.get(o), v = o in c;
        if (a && o === "length")
          for (var g = u; g < /** @type {Source<number>} */
          m.v; g += 1) {
            var y = n.get(g + "");
            y !== void 0 ? k(y, et) : g in c && (y = i(() => /* @__PURE__ */ J(et)), n.set(g + "", y));
          }
        if (m === void 0)
          (!v || Yn(c, o)?.writable) && (m = i(() => /* @__PURE__ */ J(void 0)), k(m, qe(u)), n.set(o, m));
        else {
          v = m.v !== et;
          var E = i(() => qe(u));
          k(m, E);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, o);
        if (p?.set && p.set.call(d, u), !v) {
          if (a && typeof o == "string") {
            var _ = (
              /** @type {Source<number>} */
              n.get("length")
            ), S = Number(o);
            Number.isInteger(S) && S >= _.v && k(_, S + 1);
          }
          cr(s);
        }
        return !0;
      },
      ownKeys(c) {
        r(s);
        var o = Reflect.ownKeys(c).filter((m) => {
          var v = n.get(m);
          return v === void 0 || v.v !== et;
        });
        for (var [u, d] of n)
          d.v !== et && !(u in c) && o.push(u);
        return o;
      },
      setPrototypeOf() {
        xi();
      }
    }
  );
}
function ds(e) {
  try {
    if (e !== null && typeof e == "object" && Mn in e)
      return e[Mn];
  } catch {
  }
  return e;
}
function uo(e, t) {
  return Object.is(ds(e), ds(t));
}
var Et, nl, rl, al;
function fo() {
  if (Et === void 0) {
    Et = window, nl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    rl = Yn(t, "firstChild").get, al = Yn(t, "nextSibling").get, is(e) && (e[pa] = void 0, e[qs] = null, e[ga] = void 0, e.__e = void 0), is(n) && (n[_a] = void 0);
  }
}
function sn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Lr(e) {
  return (
    /** @type {TemplateNode | null} */
    rl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
  return (
    /** @type {TemplateNode | null} */
    al.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Lr(e);
}
function at(e, t = !1) {
  {
    var n = /* @__PURE__ */ Lr(e);
    return n instanceof Comment && n.data === "" ? /* @__PURE__ */ hr(n) : n;
  }
}
function b(e, t = 1, n = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ hr(a);
  return a;
}
function vo(e) {
  e.textContent = "";
}
function sl() {
  return !1;
}
function ho(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function po(e) {
  ye === null && (ke === null && bi(), _i()), on && gi();
}
function go(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function dn(e, t) {
  var n = ye;
  n !== null && (n.f & wt) !== 0 && (e |= wt);
  var a = {
    ctx: gt,
    deps: null,
    nodes: null,
    f: e | nt | Ft,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  we?.register_created_effect(a);
  var s = a;
  if ((e & Gn) !== 0)
    Un !== null ? Un.push(a) : yn.ensure().schedule(a);
  else if (t !== null) {
    try {
      Xn(a);
    } catch (i) {
      throw Tt(a), i;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & $n) === 0 && (s = s.first, (e & It) !== 0 && (e & wn) !== 0 && s !== null && (s.f |= wn));
  }
  if (s !== null && (s.parent = n, n !== null && go(s, n), ke !== null && (ke.f & lt) !== 0 && (e & ln) === 0)) {
    var l = (
      /** @type {Derived} */
      ke
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function Fa() {
  return ke !== null && !Wt;
}
function Hr(e) {
  const t = dn(Br, null);
  return Ge(t, tt), t.teardown = e, t;
}
function ct(e) {
  po();
  var t = (
    /** @type {Effect} */
    ye.f
  ), n = !ke && (t & zt) !== 0 && gt !== null && !gt.i;
  if (n) {
    var a = (
      /** @type {ComponentContext} */
      gt
    );
    (a.e ??= []).push(e);
  } else
    return ll(e);
}
function ll(e) {
  return dn(Gn | ci, e);
}
function _o(e) {
  yn.ensure();
  const t = dn(ln | $n, e);
  return (n = {}) => new Promise((a) => {
    n.outro ? Rn(t, () => {
      Tt(t), a(void 0);
    }) : (Tt(t), a(void 0));
  });
}
function Ur(e) {
  return dn(Gn, e);
}
function bo(e) {
  return dn(Wn | $n, e);
}
function za(e, t = 0) {
  return dn(Br | t, e);
}
function U(e, t = [], n = [], a = []) {
  Zi(a, t, n, (s) => {
    dn(Br, () => {
      e(...s.map(r));
    });
  });
}
function Yr(e, t = 0) {
  var n = dn(It | t, e);
  return n;
}
function Ot(e) {
  return dn(zt | $n, e);
}
function il(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = on, a = ke;
    fs(!0), Dt(null);
    try {
      t.call(null);
    } finally {
      fs(n), Dt(a);
    }
  }
}
function Da(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const s = n.ac;
    s !== null && un(() => {
      s.abort(vr);
    });
    var a = n.next;
    (n.f & ln) !== 0 ? n.parent = null : Tt(n, t), n = a;
  }
}
function mo(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & zt) === 0 && Tt(t), t = n;
  }
}
function Tt(e, t = !0) {
  var n = !1;
  (t || (e.f & oi) !== 0) && e.nodes !== null && e.nodes.end !== null && (wo(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= ha, Da(e, t && !n), fr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  il(e), e.f ^= ha, e.f |= Rt;
  var s = e.parent;
  s !== null && s.first !== null && ol(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function wo(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ hr(e);
    e.remove(), e = n;
  }
}
function ol(e) {
  var t = e.parent, n = e.prev, a = e.next;
  n !== null && (n.next = a), a !== null && (a.prev = n), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = n));
}
function Rn(e, t, n = !0) {
  var a = [];
  cl(e, a, !0);
  var s = () => {
    n && Tt(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var i = () => --l || s();
    for (var c of a)
      c.out(i);
  } else
    s();
}
function cl(e, t, n) {
  if ((e.f & wt) === 0) {
    e.f ^= wt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || n) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & ln) === 0) {
        var i = (s.f & wn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & zt) !== 0 && (e.f & It) !== 0;
        cl(s, t, i ? n : !1);
      }
      s = l;
    }
  }
}
function Nr(e) {
  ul(e, !0);
}
function ul(e, t) {
  if ((e.f & wt) !== 0) {
    e.f ^= wt, (e.f & tt) === 0 && (Ge(e, nt), yn.ensure().schedule(e));
    for (var n = e.first; n !== null; ) {
      var a = n.next, s = (n.f & wn) !== 0 || (n.f & zt) !== 0;
      ul(n, s ? t : !1), n = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const i of l)
        (i.is_global || t) && i.in();
  }
}
function qa(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, a = e.nodes.end; n !== null; ) {
      var s = n === a ? null : /* @__PURE__ */ hr(n);
      t.append(n), n = s;
    }
}
let Tr = !1, on = !1;
function fs(e) {
  on = e;
}
let ke = null, Wt = !1;
function Dt(e) {
  ke = e;
}
let ye = null;
function Zt(e) {
  ye = e;
}
let Qt = null;
function dl(e) {
  ke !== null && (Qt ??= /* @__PURE__ */ new Set()).add(e);
}
let St = null, Mt = 0, Ct = null;
function yo(e) {
  Ct = e;
}
let fl = 1, En = 0, Pn = En;
function vs(e) {
  Pn = e;
}
function vl() {
  return ++fl;
}
function pr(e) {
  var t = e.f;
  if ((t & nt) !== 0)
    return !0;
  if (t & lt && (e.f &= ~Ln), (t & Gt) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), a = n.length, s = 0; s < a; s++) {
      var l = n[s];
      if (pr(
        /** @type {Derived} */
        l
      ) && Xs(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Ft) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Yt === null && Ge(e, tt);
  }
  return !1;
}
function hl(e, t, n = !0) {
  var a = e.reactions;
  if (a !== null && !(Qt !== null && Qt.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & lt) !== 0 ? hl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (n ? Ge(l, nt) : (l.f & tt) !== 0 && Ge(l, Gt), Ia(
        /** @type {Effect} */
        l
      ));
    }
}
function pl(e) {
  var t = St, n = Mt, a = Ct, s = ke, l = Qt, i = gt, c = Wt, o = Pn, u = e.f;
  St = /** @type {null | Value[]} */
  null, Mt = 0, Ct = null, ke = (u & (zt | ln)) === 0 ? e : null, Qt = null, Kn(e.ctx), Wt = !1, Pn = ++En, e.ac !== null && (un(() => {
    e.ac.abort(vr);
  }), e.ac = null);
  try {
    e.f |= Pr;
    var d = (
      /** @type {Function} */
      e.fn
    ), m = d();
    e.f |= In;
    var v = e.deps, g = we?.is_fork;
    if (St !== null) {
      var y;
      if (g || fr(e, Mt), v !== null && Mt > 0)
        for (v.length = Mt + St.length, y = 0; y < St.length; y++)
          v[Mt + y] = St[y];
      else
        e.deps = v = St;
      if (Fa() && (e.f & Ft) !== 0)
        for (y = Mt; y < v.length; y++)
          (v[y].reactions ??= []).push(e);
    } else !g && v !== null && Mt < v.length && (fr(e, Mt), v.length = Mt);
    if (Us() && Ct !== null && !Wt && v !== null && (e.f & (lt | Gt | nt)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      Ct.length; y++)
        hl(
          Ct[y],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (En++, s.deps !== null)
        for (let E = 0; E < n; E += 1)
          s.deps[E].rv = En;
      if (t !== null)
        for (const E of t)
          E.rv = En;
      Ct !== null && (a === null ? a = Ct : a.push(.../** @type {Source[]} */
      Ct));
    }
    return (e.f & mn) !== 0 && (e.f ^= mn), m;
  } catch (E) {
    return Ws(E);
  } finally {
    e.f ^= Pr, St = t, Mt = n, Ct = a, ke = s, Qt = l, Kn(i), Wt = c, Pn = o;
  }
}
function xo(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var a = ei.call(n, e);
    if (a !== -1) {
      var s = n.length - 1;
      s === 0 ? n = t.reactions = null : (n[a] = n[s], n.pop());
    }
  }
  if (n === null && (t.f & lt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (St === null || !Ar.call(St, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Ft) !== 0 && (l.f ^= Ft, l.f &= ~Ln), l.v !== et && Ca(l), l.ac !== null && un(() => {
      l.ac.abort(vr), l.ac = null, Ge(l, nt);
    }), ro(l), fr(l, 0);
  }
}
function fr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var a = t; a < n.length; a++)
      xo(e, n[a]);
}
function Xn(e) {
  var t = e.f;
  if ((t & Rt) === 0) {
    Ge(e, tt);
    var n = ye, a = Tr;
    ye = e, Tr = (t & (zt | ln)) === 0;
    try {
      (t & (It | Ds)) !== 0 ? mo(e) : Da(e), il(e);
      var s = pl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = fl;
      var l;
    } finally {
      Tr = a, ye = n;
    }
  }
}
async function wa() {
  await Promise.resolve(), so();
}
function r(e) {
  var t = e.f, n = (t & lt) !== 0;
  if (ke !== null && !Wt) {
    var a = ye !== null && (ye.f & Rt) !== 0;
    if (!a && (Qt === null || !Qt.has(e))) {
      var s = ke.deps;
      if ((ke.f & Pr) !== 0)
        e.rv < En && (e.rv = En, St === null && s !== null && s[Mt] === e ? Mt++ : St === null ? St = [e] : St.push(e));
      else {
        ke.deps ??= [], Ar.call(ke.deps, e) || ke.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [ke] : Ar.call(l, ke) || l.push(ke);
      }
    }
  }
  if (on && An.has(e))
    return An.get(e);
  if (n) {
    var i = (
      /** @type {Derived} */
      e
    );
    if (on) {
      var c = i.v;
      return ((i.f & tt) === 0 && i.reactions !== null || _l(i)) && (c = La(i)), An.set(i, c), c;
    }
    var o = (i.f & Ft) === 0 && !Wt && ke !== null && (Tr || (ke.f & Ft) !== 0), u = (i.f & In) === 0;
    pr(i) && (o && (i.f |= Ft), Xs(i)), o && !u && (Js(i), gl(i));
  }
  if (Yt?.has(e))
    return Yt.get(e);
  if ((e.f & mn) !== 0)
    throw e.v;
  return e.v;
}
function gl(e) {
  if (e.f |= Ft, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & lt) !== 0 && (t.f & Ft) === 0 && (Js(
        /** @type {Derived} */
        t
      ), gl(
        /** @type {Derived} */
        t
      ));
}
function _l(e) {
  if (e.v === et) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (An.has(t) || (t.f & lt) !== 0 && _l(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function mt(e) {
  var t = Wt;
  try {
    return Wt = !0, e();
  } finally {
    Wt = t;
  }
}
const ko = ["touchstart", "touchmove"];
function So(e) {
  return ko.includes(e);
}
const rr = Symbol("events"), bl = /* @__PURE__ */ new Set(), ya = /* @__PURE__ */ new Set();
function Eo(e, t, n, a = {}) {
  function s(l) {
    if (a.capture || xa.call(t, l), !l.cancelBubble)
      return un(() => n?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? $t(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function At(e, t, n, a, s) {
  var l = { capture: a, passive: s }, i = Eo(e, t, n, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Hr(() => {
    t.removeEventListener(e, i, l);
  });
}
function ee(e, t, n) {
  (t[rr] ??= {})[e] = n;
}
function yt(e) {
  for (var t = 0; t < e.length; t++)
    bl.add(e[t]);
  for (var n of ya)
    n(e);
}
let hs = null;
function xa(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  hs = e;
  var i = 0, c = hs === e && e[rr];
  if (c) {
    var o = s.indexOf(c);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[rr] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    o <= u && (i = o);
  }
  if (l = /** @type {Element} */
  s[i] || e.target, l !== t) {
    ti(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || n;
      }
    });
    var d = ke, m = ye;
    Dt(null), Zt(null);
    try {
      for (var v, g = []; l !== null && l !== t; ) {
        try {
          var y = l[rr]?.[a];
          y != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && y.call(l, e);
        } catch (E) {
          v ? g.push(E) : v = E;
        }
        if (e.cancelBubble) break;
        i++, l = i < s.length ? (
          /** @type {Element} */
          s[i]
        ) : null;
      }
      if (v) {
        for (let E of g)
          queueMicrotask(() => {
            throw E;
          });
        throw v;
      }
    } finally {
      e[rr] = t, delete e.currentTarget, Dt(d), Zt(m);
    }
  }
}
const To = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Mo(e) {
  return (
    /** @type {string} */
    To?.createHTML(e) ?? e
  );
}
function Ao(e) {
  var t = ho("template");
  return t.innerHTML = Mo(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ir(e, t) {
  var n = (
    /** @type {Effect} */
    ye
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function F(e, t) {
  var n = (t & Fi) !== 0, a = (t & zi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ao(l ? e : "<!>" + e), n || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Lr(s)));
    var i = (
      /** @type {TemplateNode} */
      a || nl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (n) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Lr(i)
      ), o = (
        /** @type {TemplateNode} */
        i.lastChild
      );
      Ir(c, o);
    } else
      Ir(i, i);
    return i;
  };
}
function Tn(e = "") {
  {
    var t = sn(e + "");
    return Ir(t, t), t;
  }
}
function ml() {
  var e = document.createDocumentFragment(), t = document.createComment(""), n = sn();
  return e.append(t, n), Ir(t, n), e;
}
function O(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let ka = !0;
function N(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[_a] ??= e.nodeValue) && (e[_a] = n, e.nodeValue = `${n}`);
}
function Ro(e, t) {
  return Po(e, t);
}
const wr = /* @__PURE__ */ new Map();
function Po(e, { target: t, anchor: n, props: a = {}, events: s, context: l, intro: i = !0, transformError: c }) {
  fo();
  var o = void 0, u = _o(() => {
    var d = n ?? t.appendChild(sn());
    $i(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        ut({});
        var y = (
          /** @type {ComponentContext} */
          gt
        );
        l && (y.c = l), s && (a.$$events = s), ka = i, o = e(g, a) || {}, ka = !0, dt();
      },
      c
    );
    var m = /* @__PURE__ */ new Set(), v = (g) => {
      for (var y = 0; y < g.length; y++) {
        var E = g[y];
        if (!m.has(E)) {
          m.add(E);
          var p = So(E);
          for (const A of [t, document]) {
            var _ = wr.get(A);
            _ === void 0 && (_ = /* @__PURE__ */ new Map(), wr.set(A, _));
            var S = _.get(E);
            S === void 0 ? (A.addEventListener(E, xa, { passive: p }), _.set(E, 1)) : _.set(E, S + 1);
          }
        }
      }
    };
    return v(jr(bl)), ya.add(v), () => {
      for (var g of m)
        for (const p of [t, document]) {
          var y = (
            /** @type {Map<string, number>} */
            wr.get(p)
          ), E = (
            /** @type {number} */
            y.get(g)
          );
          --E == 0 ? (p.removeEventListener(g, xa), y.delete(g), y.size === 0 && wr.delete(p)) : y.set(g, E);
        }
      ya.delete(v), d !== n && d.parentNode?.removeChild(d);
    };
  });
  return Co.set(o, u), o;
}
let Co = /* @__PURE__ */ new WeakMap();
class wl {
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
  #i = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    this.anchor = t, this.#a = n;
  }
  /**
   * @param {Batch} batch
   */
  #l = (t) => {
    if (this.#e.has(t)) {
      var n = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(n);
      if (a)
        Nr(a), this.#i.delete(n);
      else {
        var s = this.#t.get(n);
        s && (Nr(s.effect), this.#r.set(n, s.effect), this.#t.delete(n), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, i] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(i);
        c && (Tt(c.effect), this.#t.delete(i));
      }
      for (const [l, i] of this.#r) {
        if (l === n || this.#i.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var u = document.createDocumentFragment();
            qa(i, u), u.append(sn()), this.#t.set(l, { effect: i, fragment: u });
          } else
            Tt(i);
          this.#i.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#i.add(l), Rn(i, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const n = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      n.includes(a) || (Tt(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var a = (
      /** @type {Batch} */
      we
    ), s = sl();
    if (n && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), i = sn();
        l.append(i), this.#t.set(t, {
          effect: Ot(() => n(i)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          Ot(() => n(this.anchor))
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
function re(e, t, n = !1) {
  var a = new wl(e), s = n ? wn : 0;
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
function nn(e, t) {
  return t;
}
function Oo(e, t, n) {
  for (var a = [], s = t.length, l, i = t.length, c = 0; c < s; c++) {
    let m = t[c];
    Rn(
      m,
      () => {
        if (l) {
          if (l.pending.delete(m), l.done.add(m), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Sa(e, jr(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
          }
        } else
          i -= 1;
      },
      !1
    );
  }
  if (i === 0) {
    var o = a.length === 0 && n !== null;
    if (o) {
      var u = (
        /** @type {Element} */
        n
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      vo(d), d.append(u), e.items.clear();
    }
    Sa(e, t, !o);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Sa(e, t, n = !0) {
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
      l.f |= Jt;
      const i = document.createDocumentFragment();
      qa(l, i);
    } else
      Tt(t[s], n);
  }
}
var ps;
function Qe(e, t, n, a, s, l = null) {
  var i = e, c = /* @__PURE__ */ new Map(), o = (t & js) !== 0;
  if (o) {
    var u = (
      /** @type {Element} */
      e
    );
    i = u.appendChild(sn());
  }
  var d = null, m = /* @__PURE__ */ Oa(() => {
    var A = n();
    return (
      /** @type {V[]} */
      Pa(A) ? A : A == null ? [] : jr(A)
    );
  }), v, g = /* @__PURE__ */ new Map(), y = !0;
  function E(A) {
    (S.effect.f & Rt) === 0 && (S.pending.delete(A), S.fallback = d, Lo(S, v, i, t, a), d !== null && (v.length === 0 ? (d.f & Jt) === 0 ? Nr(d) : (d.f ^= Jt, ar(d, null, i)) : Rn(d, () => {
      d = null;
    })));
  }
  function p(A) {
    S.pending.delete(A);
  }
  var _ = Yr(() => {
    v = /** @type {V[]} */
    r(m);
    for (var A = v.length, C = /* @__PURE__ */ new Set(), q = (
      /** @type {Batch} */
      we
    ), $ = sl(), Y = 0; Y < A; Y += 1) {
      var Z = v[Y], H = a(Z, Y), P = y ? null : c.get(H);
      P ? (P.v && Vn(P.v, Z), P.i && Vn(P.i, Y), $ && q.unskip_effect(P.e)) : (P = No(
        c,
        y ? i : ps ??= sn(),
        Z,
        H,
        Y,
        s,
        t,
        n
      ), y || (P.e.f |= Jt), c.set(H, P)), C.add(H);
    }
    if (A === 0 && l && !d && (y ? d = Ot(() => l(i)) : (d = Ot(() => l(ps ??= sn())), d.f |= Jt)), A > C.size && pi(), !y)
      if (g.set(q, C), $) {
        for (const [I, z] of c)
          C.has(I) || q.skip_effect(z.e);
        q.oncommit(E), q.ondiscard(p);
      } else
        E(q);
    r(m);
  }), S = { effect: _, items: c, pending: g, outrogroups: null, fallback: d };
  y = !1;
}
function Zn(e) {
  for (; e !== null && (e.f & zt) === 0; )
    e = e.next;
  return e;
}
function Lo(e, t, n, a, s) {
  var l = (a & Mi) !== 0, i = t.length, c = e.items, o = Zn(e.effect.first), u, d = null, m, v = [], g = [], y, E, p, _;
  if (l)
    for (_ = 0; _ < i; _ += 1)
      y = t[_], E = s(y, _), p = /** @type {EachItem} */
      c.get(E).e, (p.f & Jt) === 0 && (p.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(p));
  for (_ = 0; _ < i; _ += 1) {
    if (y = t[_], E = s(y, _), p = /** @type {EachItem} */
    c.get(E).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(p), P.done.delete(p);
    if ((p.f & wt) !== 0 && (Nr(p), l && (p.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Jt) !== 0)
      if (p.f ^= Jt, p === o)
        ar(p, null, n);
      else {
        var S = d ? d.next : o;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), _n(e, d, p), _n(e, p, S), ar(p, S, n), d = p, v = [], g = [], o = Zn(d.next);
        continue;
      }
    if (p !== o) {
      if (u !== void 0 && u.has(p)) {
        if (v.length < g.length) {
          var A = g[0], C;
          d = A.prev;
          var q = v[0], $ = v[v.length - 1];
          for (C = 0; C < v.length; C += 1)
            ar(v[C], A, n);
          for (C = 0; C < g.length; C += 1)
            u.delete(g[C]);
          _n(e, q.prev, $.next), _n(e, d, q), _n(e, $, A), o = A, d = $, _ -= 1, v = [], g = [];
        } else
          u.delete(p), ar(p, o, n), _n(e, p.prev, p.next), _n(e, p, d === null ? e.effect.first : d.next), _n(e, d, p), d = p;
        continue;
      }
      for (v = [], g = []; o !== null && o !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(o), g.push(o), o = Zn(o.next);
      if (o === null)
        continue;
    }
    (p.f & Jt) === 0 && v.push(p), d = p, o = Zn(p.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Sa(e, jr(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (p of u)
        (p.f & wt) === 0 && Y.push(p);
    for (; o !== null; )
      (o.f & wt) === 0 && o !== e.fallback && Y.push(o), o = Zn(o.next);
    var Z = Y.length;
    if (Z > 0) {
      var H = (a & js) !== 0 && i === 0 ? n : null;
      if (l) {
        for (_ = 0; _ < Z; _ += 1)
          Y[_].nodes?.a?.measure();
        for (_ = 0; _ < Z; _ += 1)
          Y[_].nodes?.a?.fix();
      }
      Oo(e, Y, H);
    }
  }
  l && $t(() => {
    if (m !== void 0)
      for (p of m)
        p.nodes?.a?.apply();
  });
}
function No(e, t, n, a, s, l, i, c) {
  var o = (i & Ei) !== 0 ? (i & Ai) === 0 ? /* @__PURE__ */ io(n, !1, !1) : Nn(n) : null, u = (i & Ti) !== 0 ? Nn(s) : null;
  return {
    v: o,
    i: u,
    e: Ot(() => (l(t, o ?? n, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function ar(e, t, n) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & Jt) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; a !== null; ) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hr(a)
      );
      if (l.before(a), a === s)
        return;
      a = i;
    }
}
function _n(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Io(e, t, ...n) {
  var a = new wl(e);
  Yr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...n)));
  }, wn);
}
const Fo = () => performance.now(), rn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Fo(),
  tasks: /* @__PURE__ */ new Set()
};
function yl() {
  const e = rn.now();
  rn.tasks.forEach((t) => {
    t.c(e) || (rn.tasks.delete(t), t.f());
  }), rn.tasks.size !== 0 && rn.tick(yl);
}
function zo(e) {
  let t;
  return rn.tasks.size === 0 && rn.tick(yl), {
    promise: new Promise((n) => {
      rn.tasks.add(t = { c: e, f: n });
    }),
    abort() {
      rn.tasks.delete(t);
    }
  };
}
function yr(e, t) {
  un(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Do(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (n) => n[0].toUpperCase() + n.slice(1)
  ).join("");
}
function gs(e) {
  const t = {}, n = e.split(";");
  for (const a of n) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const i = Do(s.trim());
    t[i] = l.trim();
  }
  return t;
}
const qo = (e) => e;
function Fr(e, t, n, a) {
  var s = (e & Li) !== 0, l = (e & Ni) !== 0, i = s && l, c = (e & Ii) !== 0, o = i ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, v, g;
  function y() {
    return un(() => u ??= n()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var E = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      l || v?.abort(), v = Ea(
        t,
        y(),
        g,
        1,
        () => {
          yr(t, "introstart");
        },
        () => {
          yr(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(A) {
      if (!l) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ea(
        t,
        y(),
        v,
        0,
        () => {
          yr(t, "outrostart");
        },
        () => {
          yr(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ye
  );
  if ((p.nodes.t ??= []).push(E), s && ka) {
    var _ = c;
    if (!_) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & wn) !== 0; )
        for (; (S = S.parent) && (S.f & It) === 0; )
          ;
      _ = !S || (S.f & In) !== 0;
    }
    _ && Ur(() => {
      mt(() => E.in());
    });
  }
}
function Ea(e, t, n, a, s, l) {
  var i = a === 1;
  if (si(t)) {
    var c, o = !1;
    return $t(() => {
      if (!o) {
        var _ = t({ direction: i ? "in" : "out" });
        c = Ea(e, _, n, a, s, l);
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
  if (n?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: Xt,
      deactivate: Xt,
      reset: Xt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: m, easing: v = qo } = t;
  var g = [];
  if (i && n === void 0 && (m && m(0, 1), d)) {
    var y = gs(d(0, 1));
    g.push(y, y);
  }
  var E = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var _ = n?.t() ?? 1 - a;
    n?.abort();
    var S = a - _, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), C = [];
    if (A > 0) {
      var q = !1;
      if (d)
        for (var $ = Math.ceil(A / 16.666666666666668), Y = 0; Y <= $; Y += 1) {
          var Z = _ + S * v(Y / $), H = gs(d(Z, 1 - Z));
          C.push(H), q ||= H.overflow === "hidden";
        }
      q && (e.style.overflow = "hidden"), E = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return _ + S * v(P / A);
      }, m && zo(() => {
        if (p.playState !== "running") return !1;
        var P = E();
        return m(P, 1 - P), !0;
      });
    }
    p = e.animate(C, { duration: A, fill: "forwards" }), p.onfinish = () => {
      E = () => a, m?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Xt);
    },
    deactivate: () => {
      l = Xt;
    },
    reset: () => {
      a === 0 && m?.(1, 0);
    },
    t: () => E()
  };
}
function Cn(e, t, n) {
  Ur(() => {
    var a = mt(() => t(e, n?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
const _s = [...` 	
\r\f \v\uFEFF`];
function jo(e, t, n) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), n) {
    for (var s of Object.keys(n))
      if (n[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, i = 0; (i = a.indexOf(s, i)) >= 0; ) {
          var c = i + l;
          (i === 0 || _s.includes(a[i - 1])) && (c === a.length || _s.includes(a[c])) ? a = (i === 0 ? "" : a.substring(0, i)) + a.substring(c + 1) : i = c;
        }
  }
  return a === "" ? null : a;
}
function bs(e, t = !1) {
  var n = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + n);
  }
  return a;
}
function Bo(e, t) {
  if (t) {
    var n = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (n += bs(a)), s && (n += bs(s, !0)), n = n.trim(), n === "" ? null : n;
  }
  return String(e);
}
function Te(e, t, n, a, s, l) {
  var i = (
    /** @type {any} */
    e[pa]
  );
  if (i !== n || i === void 0) {
    var c = jo(n, a, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[pa] = n;
  } else if (l && s !== l)
    for (var o in l) {
      var u = !!l[o];
      (s == null || u !== !!s[o]) && e.classList.toggle(o, u);
    }
  return l;
}
function na(e, t = {}, n, a) {
  for (var s in n) {
    var l = n[s];
    t[s] !== l && (n[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function Nt(e, t, n, a) {
  var s = (
    /** @type {any} */
    e[ga]
  );
  if (s !== t) {
    var l = Bo(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[ga] = t;
  } else a && (Array.isArray(a) ? (na(e, n?.[0], a[0]), na(e, n?.[1], a[1], "important")) : na(e, n, a));
  return a;
}
function sr(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Pa(t))
      return ji();
    for (var a of e.options)
      a.selected = t.includes(ms(a));
    return;
  }
  for (a of e.options) {
    var s = ms(a);
    if (uo(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function xr(e) {
  var t = new MutationObserver(() => {
    "__value" in e && sr(e, e.__value);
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
  }), Hr(() => {
    t.disconnect();
  });
}
function ms(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ho = Symbol("is custom element"), Uo = Symbol("is html"), Yo = fi ? "progress" : "PROGRESS";
function Hn(e, t) {
  var n = ja(e);
  n.value === (n.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Yo) || (e.value = t ?? "");
}
function Wo(e, t) {
  var n = ja(e);
  n.checked !== (n.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function he(e, t, n, a) {
  var s = ja(e);
  s[t] !== (s[t] = n) && (t === "loading" && (e[di] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && Go(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function ja(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[qs] ??= {
      [Ho]: e.nodeName.includes("-"),
      [Uo]: e.namespaceURI === Di
    }
  );
}
var ws = /* @__PURE__ */ new Map();
function Go(e) {
  var t = e.getAttribute("is") || e.nodeName, n = ws.get(t);
  if (n) return n;
  ws.set(t, n = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = ni(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && n.push(i);
    s = Fs(s);
  }
  return n;
}
function Ko(e, t, n = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Vi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = ra(e) ? aa(l) : l, n(l), we !== null && a.add(we), await wa(), l !== (l = t())) {
      var i = e.selectionStart, c = e.selectionEnd, o = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var u = e.value.length;
        i === c && c === o && u > o ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = i, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  mt(t) == null && e.value && (n(ra(e) ? aa(e.value) : e.value), we !== null && a.add(we)), za(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        we
      );
      if (a.has(l))
        return;
    }
    ra(e) && s === aa(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ra(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function aa(e) {
  return e === "" ? null : +e;
}
class Ba {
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
  observe(t, n) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(n), this.#e.set(t, a), this.#i().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(n), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #i() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var n of t) {
          Ba.entries.set(n.target, n);
          for (var a of this.#e.get(n.target) || [])
            a(n);
        }
      }
    ));
  }
}
var Vo = /* @__PURE__ */ new Ba({
  box: "border-box"
});
function Ta(e, t, n) {
  var a = Vo.observe(e, () => n(e[t]));
  Ur(() => (mt(() => n(e[t])), a));
}
function sa(e, t) {
  return e === t || e?.[Mn] === t;
}
function xn(e = {}, t, n, a) {
  var s = (
    /** @type {ComponentContext} */
    gt.r
  ), l = (
    /** @type {Effect} */
    ye
  );
  return Ur(() => {
    var i, c;
    return za(() => {
      i = c, c = [], mt(() => {
        sa(n(...c), e) || (t(e, ...c), i && sa(n(...i), e) && t(null, ...i));
      });
    }), () => {
      let o = l;
      for (; o !== s && o.parent !== null && o.parent.f & ha; )
        o = o.parent;
      const u = () => {
        c && sa(n(...c), e) && t(null, ...c);
      }, d = o.teardown;
      o.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Xo(e, t) {
  Ki(window, ["resize"], () => un(() => t(window[e])));
}
function V(e, t, n, a) {
  var s = !0, l = (n & Ci) !== 0, i = (n & Oi) !== 0, c = (
    /** @type {V} */
    a
  ), o = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => i && s ? (u ??= /* @__PURE__ */ dr(
    /** @type {() => V} */
    a
  ), r(u)) : (o && (o = !1, c = i ? mt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let m;
  if (l) {
    var v = Mn in e || ui in e;
    m = Yn(e, t)?.set ?? (v && t in e ? (C) => e[t] = C : void 0);
  }
  var g, y = !1;
  l ? [g, y] = Wi(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), m && (wi(), m(g)));
  var E;
  if (E = () => {
    var C = (
      /** @type {V} */
      e[t]
    );
    return C === void 0 ? d() : (o = !0, C);
  }, (n & Pi) === 0)
    return E;
  if (m) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, q) {
        return arguments.length > 0 ? ((!q || p || y) && m(q ? E() : C), C) : E();
      })
    );
  }
  var _ = !1, S = ((n & Ri) !== 0 ? dr : Oa)(() => (_ = !1, E()));
  l && r(S);
  var A = (
    /** @type {Effect} */
    ye
  );
  return (
    /** @type {() => V} */
    (function(C, q) {
      if (arguments.length > 0) {
        const $ = q ? r(S) : l ? qe(C) : C;
        return k(S, $), _ = !0, c !== void 0 && (c = $), C;
      }
      return on && _ || (A.f & Rt) !== 0 ? S.v : r(S);
    })
  );
}
function cn(e) {
  gt === null && vi(), ct(() => {
    const t = mt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Jo = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Jo);
function $o(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const l of s) t.append(a, String(l));
      else
        t.set(a, String(s));
  const n = t.toString();
  return n ? "?" + n : "";
}
async function Vt(e, t = {}) {
  const n = await fetch(e + $o(t));
  if (!n.ok) {
    const a = await n.json().catch(() => ({}));
    throw new Error(`${e} ${n.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return n.json();
}
async function Bn(e, t) {
  const n = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (n.status === 204) return null;
  const a = await n.json().catch(() => ({}));
  if (!n.ok)
    throw new Error(`${e} ${n.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function ys(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ye = {
  // --- reads
  photos: (e) => Vt("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Vt("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => Vt("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => Vt("/api/triage/counts", { ...ys(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Vt("/api/triage/files"),
  screen: (e, t = {}) => Vt("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => Vt("/api/triage/tree", { path: e }),
  page: (e, t, n = 500) => Vt("/api/triage/page", { ...ys(e), limit: n, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Vt("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Bn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Bn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Bn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Bn("/api/triage/override", { sha256: e, decision: t }),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Bn("/api/reveal", { id: e }),
  revealOrigin: (e) => Bn("/api/reveal", { origin: e }),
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
  rebuildStatus: () => Vt("/api/triage/rebuild")
};
function Qo() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Zo(e, t) {
  let n = 0;
  const a = (...s) => {
    clearTimeout(n), n = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(n), a.now = (...s) => {
    clearTimeout(n), e(...s);
  }, a;
}
const xs = ["B", "KB", "MB", "GB", "TB"];
function Ht(e) {
  let t = Number(e) || 0, n = 0;
  for (; t >= 1e3 && n < xs.length - 1; )
    t /= 1e3, n++;
  return `${t < 10 && n > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${xs[n]}`;
}
function ze(e) {
  return (Number(e) || 0).toLocaleString();
}
const Jn = "G:\\photos", ks = [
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
      value: t ? `${Jn}\\${t}\\${e.key}` : `${Jn}\\${e.key}`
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
function xl(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const n = e.slice(0, t), a = Jn.toLowerCase();
  return n.toLowerCase().startsWith(a + "\\") ? n : "";
}
function Ha(e, t) {
  const n = t.toLowerCase();
  return e.some((a) => n === a || n.startsWith(a + "\\"));
}
function ec(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function tc(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function kl(e, t) {
  if (!t) return null;
  const n = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && tc(a.term.value, t.value)
  );
  return n ? n.decision : null;
}
var nc = /* @__PURE__ */ F('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), rc = /* @__PURE__ */ F('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), ac = /* @__PURE__ */ F('<div class="line muted svelte-1vgp6n7">…</div>'), sc = /* @__PURE__ */ F('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), lc = /* @__PURE__ */ F('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), ic = /* @__PURE__ */ F('<div class="line muted svelte-1vgp6n7"> </div>'), oc = /* @__PURE__ */ F('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function cc(e, t) {
  ut(t, !0);
  let n = V(t, "counts", 3, null), a = V(t, "files", 3, null), s = V(t, "filesAt", 3, null), l = V(t, "stale", 3, !1), i = V(t, "candidate", 3, null), c = V(t, "busy", 3, !1);
  const o = /* @__PURE__ */ K(() => n() && i() ? n().candidate_excluded_paths - n().excluded_paths : 0);
  var u = oc(), d = h(u);
  let m;
  var v = b(h(d), 2);
  {
    var g = (H) => {
      var P = rc(), I = at(P), z = h(I), X = h(z), ue = b(z, 2), le = h(ue), ne = b(ue, 4), ve = h(ne), ce = b(ne, 2), ae = h(ce), ie = b(I, 2);
      {
        var M = (Q) => {
          var W = nc(), R = b(h(W), 2), j = h(R), pe = b(R, 2), ge = h(pe), me = b(pe, 4), Ne = h(me), Pe = b(me, 2), Ee = h(Pe), Ce = b(Pe, 2), Oe = h(Ce);
          U(
            (Me, Ze, se, oe, be) => {
              N(j, `kept ${Me ?? ""}`), N(ge, Ze), N(Ne, `excluded ${se ?? ""}`), N(Ee, oe), N(Oe, `${r(o) >= 0 ? "+" : ""}${be ?? ""} excluded`);
            },
            [
              () => ze(n().candidate_kept_paths),
              () => Ht(n().candidate_kept_bytes),
              () => ze(n().candidate_excluded_paths),
              () => Ht(n().candidate_excluded_bytes),
              () => ze(r(o))
            ]
          ), O(Q, W);
        };
        re(ie, (Q) => {
          i() && Q(M);
        });
      }
      U(
        (Q, W, R, j) => {
          N(X, `kept ${Q ?? ""}`), N(le, W), N(ve, `excluded ${R ?? ""}`), N(ae, j);
        },
        [
          () => ze(n().kept_paths),
          () => Ht(n().kept_bytes),
          () => ze(n().excluded_paths),
          () => Ht(n().excluded_bytes)
        ]
      ), O(H, P);
    }, y = (H) => {
      var P = ac();
      O(H, P);
    };
    re(v, (H) => {
      n() ? H(g) : H(y, -1);
    });
  }
  var E = b(d, 2);
  let p;
  var _ = h(E), S = b(h(_), 3), A = h(S), C = b(S, 2);
  {
    var q = (H) => {
      var P = sc();
      O(H, P);
    };
    re(C, (H) => {
      l() && a() && a() !== "loading" && H(q);
    });
  }
  var $ = b(_, 2);
  {
    var Y = (H) => {
      var P = lc(), I = at(P);
      let z;
      var X = h(I), ue = h(X), le = b(X, 2), ne = h(le), ve = b(le, 4), ce = h(ve), ae = b(ve, 2), ie = h(ae), M = b(I, 2), Q = h(M);
      U(
        (W, R, j, pe) => {
          z = Te(I, 1, "line svelte-1vgp6n7", null, z, { outdated: l() }), N(ue, `kept ${W ?? ""}`), N(ne, R), N(ce, `excluded ${j ?? ""}`), N(ie, pe), N(Q, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => ze(a().kept_files),
          () => Ht(a().kept_bytes),
          () => ze(a().excluded_files),
          () => Ht(a().excluded_bytes)
        ]
      ), O(H, P);
    }, Z = (H) => {
      var P = ic(), I = h(P);
      U(() => N(I, a() === "loading" ? "counting…" : "not counted yet")), O(H, P);
    };
    re($, (H) => {
      a() && a() !== "loading" ? H(Y) : H(Z, -1);
    });
  }
  U(() => {
    m = Te(d, 1, "block svelte-1vgp6n7", null, m, { busy: c() }), p = Te(E, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), S.disabled = a() === "loading", N(A, a() === "loading" ? "counting…" : "recount");
  }), ee("click", S, function(...H) {
    t.onfiles?.apply(this, H);
  }), O(e, u), dt();
}
yt(["click"]);
const Ma = "http://www.w3.org/2000/svg", kn = {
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
}, an = {
  ...kn,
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
}, uc = [
  { dark: "tint", light: "tintLight", base: kn },
  { dark: "sheet", light: "sheetLight", base: an },
  { dark: "control", light: "controlLight", base: an },
  { dark: "ink", light: "inkLight", base: an },
  { dark: "tally", light: "tallyLight", base: an },
  { dark: "tallyInk", light: "tallyInkLight", base: an }
], Aa = /* @__PURE__ */ new Set();
let Ut = { ...an };
function dc() {
  return Ut;
}
function la(e) {
  Ut = hc(e), Ua();
  for (const t of Aa) t(Ut);
  return Ut;
}
function fc(e) {
  return Aa.add(e), () => Aa.delete(e);
}
function lr(e, t) {
  const n = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(n) ? n : t;
}
function vc(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: st(lr(e.r, t.r), 0, 255),
    g: st(lr(e.g, t.g), 0, 255),
    b: st(lr(e.b, t.b), 0, 255),
    a: st(lr(e.a, t.a), 0, 1)
  };
}
function hc(e) {
  const t = e && typeof e == "object" ? e : {}, n = {};
  for (const [a, s] of Object.entries(an))
    typeof s == "boolean" ? n[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? n[a] = vc(t[a], s) : n[a] = lr(t[a], s);
  return n;
}
function Pt({ r: e, g: t, b: n, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(n)}, ${We(a, 3)})`;
}
function We(e, t = 2) {
  const n = 10 ** t;
  return Math.round(e * n) / n;
}
function Ss(e, t) {
  const n = 0.4 + st(e, 0, 100) / 100 * 5;
  return { width: n, blur: n * (1 - st(t, 0, 100) / 100) };
}
function Es(e, t) {
  const n = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (n > Math.PI * 1.5 && n < Math.PI * 3.5 || n < Math.PI * -0.5 ? st(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(n) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return st(l ** (0.1 + st(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const pc = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function gc(e, t, n) {
  const a = st(n.shapeRoundness, 2, 7), s = e / 2, l = t / 2, i = Math.min(n.shapeRadius, s, l), c = s - i, o = l - i, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const y = g / u * (Math.PI / 2);
    d.push([i * Math.cos(y) ** (2 / a), i * Math.sin(y) ** (2 / a)]);
  }
  const m = [], v = (g, y, E, p) => {
    let _ = Math.atan2(g, -y);
    _ < 0 && (_ += Math.PI * 2);
    let S = Math.atan2(p, E);
    S < 0 && (S += Math.PI * 2);
    const A = We(Es(S, n), 3);
    m.push(`rgba(255, 255, 255, ${A}) ${We(_ / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -l, 0, 1);
  for (const [g, y, E] of pc)
    for (let p = 0; p <= u; p++) {
      const [_, S] = d[E ? u - p : p];
      v(g * (c + _), y * (o + S), g * _ ** (a - 1), -y * S ** (a - 1));
    }
  return m.push(`rgba(255, 255, 255, ${We(Es(Math.PI / 2, n), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Ua() {
  const e = Ut, t = document.documentElement.style, n = Ss(e.refFresnelRange, e.refFresnelHardness), a = Ss(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${We(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${We(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Pt(e.tint)), t.setProperty("--glass-tint-light", Pt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Pt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Pt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Pt(e.control)), t.setProperty("--glass-ctl-light", Pt(e.controlLight)), t.setProperty("--glass-text-dark", Pt(e.ink)), t.setProperty("--glass-text-light", Pt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Pt(e.tally)), t.setProperty("--glass-tint-tally-light", Pt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Pt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Pt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${We(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${We(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${We(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${We(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${We(e.shadowX)}px ${We(-e.shadowY)}px ${We(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(We(st(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${We(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(We(Math.log2(st(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${We(n.width)}px`), t.setProperty("--glass-fresnel-blur", `${We(n.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${We(st(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${We(a.width)}px`), t.setProperty("--glass-glare-blur", `${We(a.blur)}px`);
}
function st(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
function _c(e, t, n, a, s, l) {
  const i = Math.abs(e) - n + s, c = Math.abs(t) - a + s, o = Math.max(i, 0), u = Math.max(c, 0), d = l === 2 ? Math.hypot(o, u) : (o ** l + u ** l) ** (1 / l);
  return Math.min(Math.max(i, c), 0) + d - s;
}
function bc(e, t, n) {
  const a = e / 2, s = t / 2, l = st(n.shapeRoundness, 2, 7), i = Math.min(n.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(n.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, n.refFactor), u = (v, g) => _c(v - a, g - s, a, s, i, l), d = 256, m = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, y = Math.asin(st(g * g, 0, 1)), E = Math.asin(st(Math.sin(y) / o, 0, 1));
    m[v] = Math.tan(y - E) * c;
  }
  return (v, g) => {
    const y = -u(v, g);
    if (y < 0 || y >= c) return null;
    const E = m[Math.round(y / c * d)];
    if (E === 0) return null;
    const p = 0.75, _ = u(v + p, g) - u(v - p, g), S = u(v, g + p) - u(v, g - p), A = Math.hypot(_, S);
    if (A === 0) return null;
    const C = -E / A;
    return { dx: _ * C, dy: S * C };
  };
}
function mc(e, t, n) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), i = l.data, c = e * t, o = new Float32Array(c), u = new Float32Array(c);
  let d = 0;
  for (let v = 0; v < t; v++)
    for (let g = 0; g < e; g++) {
      const y = n(g + 0.5, v + 0.5);
      if (!y) continue;
      const E = v * e + g;
      o[E] = y.dx, u[E] = y.dy;
      const p = Math.hypot(y.dx, y.dy);
      p > d && (d = p);
    }
  const m = d > 0 ? 127 / d : 0;
  for (let v = 0; v < c; v++) {
    const g = v * 4;
    i[g] = 128 + st(Math.round(o[v] * m), -127, 127), i[g + 1] = 128 + st(Math.round(u[v] * m), -127, 127), i[g + 2] = 128, i[g + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: d * 2 };
}
const ia = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function oa(e, t, n) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${We(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${n}"/>`;
}
let er = null, wc = 0;
function yc() {
  if (er) return er;
  const e = document.createElementNS(Ma, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), er = document.createElementNS(Ma, "defs"), e.appendChild(er), document.body.appendChild(e), er;
}
function On(e) {
  const t = `glass-refract-${++wc}`, n = document.createElementNS(Ma, "filter");
  n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("filterUnits", "userSpaceOnUse"), yc().appendChild(n);
  let a = 0, s = 0, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, u = "";
  function d() {
    e.style.setProperty("--glass-pre", Ut.blurEdge ? "" : u), e.style.setProperty("--glass-post", Ut.blurEdge ? u : "");
  }
  function m() {
    const _ = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return _.endsWith("px") ? { ...Ut, shapeRadius: Number.parseFloat(_) } : Ut;
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", gc(a, s, m()));
  }
  function g() {
    if (a < 2 || s < 2) return;
    const _ = m(), S = mc(a, s, bc(a, s, _)), A = _.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(a)), n.setAttribute("height", String(s)), n.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${S.url}" result="map"/>` + oa(S.scale * (1 + A), ia[0], "r") + oa(S.scale, ia[1], "g") + oa(S.scale * (1 - A), ia[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${t}-${++l}`, u = `url(#${n.id})`, d(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", d()), o = c.map((C) => Ut[C]).join(" ");
  }
  function y() {
    i || (i = requestAnimationFrame(() => {
      i = 0, g();
    }));
  }
  const E = new ResizeObserver(([_]) => {
    const S = _.borderBoxSize?.[0], A = S ? { w: Math.round(S.inlineSize), h: Math.round(S.blockSize) } : { w: Math.round(_.contentRect.width), h: Math.round(_.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, v(), y());
  });
  E.observe(e);
  const p = fc(() => {
    v(), c.map((_) => Ut[_]).join(" ") !== o ? y() : d();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), p(), E.disconnect(), n.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const xc = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Sl(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), n = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? n.querySelector("[data-col]");
  if (!s) return;
  const l = tr(s), i = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [o, u] = xc[e.key] ?? [];
    if (!o) return;
    const d = t.closest("[data-row]");
    if (d && o === "x") c = tr(d)[tr(d).indexOf(t) + u];
    else if (d) {
      const m = tr(d);
      c = l[l.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[i + u];
    else {
      const m = [...n.querySelectorAll("[data-col]")], v = m[m.indexOf(s) + u], g = v ? tr(v) : [];
      c = g.find((y) => y.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function tr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function zr(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var kc = /* @__PURE__ */ F('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Sc = /* @__PURE__ */ F('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ec(e, t) {
  ut(t, !0);
  let n = V(t, "items", 19, () => []), a = V(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(0);
  ct(() => {
    k(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - r(s).offsetWidth - 8)), !0), k(i, Math.max(8, Math.min(t.y, window.innerHeight - r(s).offsetHeight - 8)), !0);
  }), cn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return r(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      r(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function c(d) {
    a()(), d.run();
  }
  var o = Sc();
  At("pointerdown", Et, (d) => r(s) && !r(s).contains(d.target) && a()()), At("scroll", Et, () => a()()), At("blur", Et, () => a()()), At("keydown", Et, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  Qe(o, 21, n, (d) => d.label, (d, m) => {
    var v = kc(), g = h(v), y = h(g);
    U(() => N(y, r(m).label)), ee("click", v, () => c(r(m))), O(d, v);
  }), xn(o, (d) => k(s, d), () => r(s)), Cn(o, (d) => On?.(d)), U(() => u = Nt(o, "", u, { left: `${r(l) ?? ""}px`, top: `${r(i) ?? ""}px` })), ee("keydown", o, function(...d) {
    Sl?.apply(this, d);
  }), ee("contextmenu", o, (d) => d.preventDefault()), Fr(1, o, () => zr, () => ({ duration: 140 })), Fr(2, o, () => zr, () => ({ duration: 90 })), O(e, o), dt();
}
yt(["keydown", "contextmenu", "click"]);
function ir(e, t = "long") {
  const [n, a, s] = e.split("-").map(Number);
  return new Date(n, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
let Ts = "";
var Tc = /* @__PURE__ */ F('<span class="badge"> </span>'), Mc = /* @__PURE__ */ F('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ac = /* @__PURE__ */ F('<button class="link">Clear</button>'), Rc = /* @__PURE__ */ F('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Pc = /* @__PURE__ */ F('<span class="n"> </span>'), Cc = /* @__PURE__ */ F('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Oc = /* @__PURE__ */ F('<p class="quiet svelte-19tg5h7"> </p>'), Lc = /* @__PURE__ */ F('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Nc = /* @__PURE__ */ F('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Ic(e, t) {
  ut(t, !0);
  let n = V(t, "dimensions", 19, () => []), a = V(t, "filters", 19, () => ({})), s = V(t, "photos", 3, null), l = V(t, "onfilter", 3, () => {
  }), i = V(t, "onclear", 3, () => {
  });
  const c = 12;
  let o = /* @__PURE__ */ J(qe(Ts)), u = /* @__PURE__ */ J("");
  const d = (P) => a()[P] ?? [], m = /* @__PURE__ */ K(() => n().some((P) => d(P.name).length > 0)), v = /* @__PURE__ */ K(() => n().find((P) => P.name === r(o)) ?? n().find((P) => d(P.name).length > 0) ?? n()[0]), g = /* @__PURE__ */ K(() => r(u).trim().toLowerCase().split(/\s+/)), y = /* @__PURE__ */ K(() => (r(v)?.options ?? []).filter((P) => r(g).every((I) => P.label.toLowerCase().includes(I))));
  function E(P) {
    k(o, Ts = P, !0), k(u, "");
  }
  function p(P) {
    const I = d(r(v).name);
    l()(r(v).name, I.includes(P) ? I.filter((z) => z !== P) : [...I, P]);
  }
  var _ = Nc(), S = at(_), A = h(S);
  Qe(A, 21, n, (P) => P.name, (P, I) => {
    const z = /* @__PURE__ */ K(() => d(r(I).name).length);
    var X = Mc();
    let ue;
    var le = h(X), ne = h(le), ve = b(le, 2);
    {
      var ce = (ae) => {
        var ie = Tc(), M = h(ie);
        U(() => N(M, r(z))), O(ae, ie);
      };
      re(ve, (ae) => {
        r(z) && ae(ce);
      });
    }
    U(() => {
      ue = Te(X, 1, "item kind svelte-19tg5h7", null, ue, { here: r(I) === r(v) }), he(X, "aria-selected", r(I) === r(v)), he(X, "data-current", r(I) === r(v)), N(ne, r(I).title);
    }), ee("click", X, () => E(r(I).name)), O(P, X);
  });
  var C = b(A, 2);
  {
    var q = (P) => {
      var I = Lc(), z = h(I), X = h(z), ue = h(X), le = b(X, 2);
      {
        var ne = (M) => {
          var Q = Ac();
          ee("click", Q, () => l()(r(v).name, [])), O(M, Q);
        }, ve = /* @__PURE__ */ K(() => d(r(v).name).length);
        re(le, (M) => {
          r(ve) && M(ne);
        });
      }
      var ce = b(z, 2);
      {
        var ae = (M) => {
          var Q = Rc();
          U(() => he(Q, "aria-label", `Search ${r(v).title ?? ""}`)), Ko(Q, () => r(u), (W) => k(u, W)), O(M, Q);
        };
        re(ce, (M) => {
          r(v).options.length > c && M(ae);
        });
      }
      var ie = b(ce, 2);
      Qe(
        ie,
        21,
        () => r(y),
        (M) => M.value,
        (M, Q) => {
          const W = /* @__PURE__ */ K(() => d(r(v).name).includes(r(Q).value));
          var R = Cc();
          let j;
          var pe = b(h(R), 2), ge = h(pe), me = b(pe, 2);
          {
            var Ne = (Pe) => {
              var Ee = Pc(), Ce = h(Ee);
              U((Oe) => N(Ce, Oe), [() => ze(r(Q).count)]), O(Pe, Ee);
            };
            re(me, (Pe) => {
              r(Q).count !== null && Pe(Ne);
            });
          }
          U(() => {
            j = Te(R, 1, "item", null, j, { on: r(W) }), he(R, "aria-checked", r(W)), he(R, "title", r(Q).label), N(ge, r(Q).label);
          }), ee("click", R, () => p(r(Q).value)), O(M, R);
        },
        (M) => {
          var Q = Oc(), W = h(Q);
          U(() => N(W, r(u) ? "No match" : "Nothing here")), O(M, Q);
        }
      ), U(() => {
        he(I, "aria-label", r(v).title), N(ue, r(v).title);
      }), O(P, I);
    };
    re(C, (P) => {
      r(v) && P(q);
    });
  }
  var $ = b(S, 2), Y = h($), Z = h(Y), H = b(Y, 2);
  U(
    (P) => {
      N(Z, P), H.disabled = !r(m);
    },
    [
      () => s() === null ? "" : `${ze(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), ee("click", H, () => i()()), O(e, _), dt();
}
yt(["click"]);
var Fc = /* @__PURE__ */ F('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ca(e, t) {
  ut(t, !0);
  let n = V(t, "left", 3, 0), a = /* @__PURE__ */ J(null);
  cn(() => {
    const c = r(a).querySelector('[data-item][data-current="true"]') ?? r(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Fc();
  let l;
  var i = h(s);
  Io(i, () => t.children), xn(s, (c) => k(a, c), () => r(a)), Cn(s, (c) => On?.(c)), U(() => {
    he(s, "aria-label", t.label), l = Nt(s, "", l, { left: `${n() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...c) {
    Sl?.apply(this, c);
  }), Fr(1, s, () => zr, () => ({ duration: 180 })), Fr(2, s, () => zr, () => ({ duration: 110 })), O(e, s), dt();
}
yt(["keydown"]);
const El = "photos.stack", Ya = [
  { value: "pile", label: "Pile" },
  { value: "fan", label: "Fan" },
  { value: "sheaf", label: "Sheaf" }
], ua = { on: !1, look: Ya[0].value, level: null };
function zc(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ua };
  }
  return t === null || typeof t != "object" ? { ...ua } : {
    on: t.on === !0,
    look: Ya.some((n) => n.value === t.look) ? t.look : ua.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Dc() {
  return zc(localStorage.getItem(El));
}
function Ms({ on: e, look: t, level: n }) {
  const a = { on: e, look: t, level: n };
  return localStorage.setItem(El, JSON.stringify(a)), a;
}
function qc(e, t) {
  return e.level === null || t.some((n) => n.value === e.level) ? e : { ...e, level: null };
}
function As(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var jc = /* @__PURE__ */ F('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Bc = /* @__PURE__ */ F('<button role="radio" data-item=""> </button>'), Hc = /* @__PURE__ */ F('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Uc = /* @__PURE__ */ F('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Yc = /* @__PURE__ */ F('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Wc = /* @__PURE__ */ F('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Gc = /* @__PURE__ */ F('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Kc(e, t) {
  ut(t, !0);
  let n = V(t, "offered", 3, null), a = V(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = V(t, "none", 3, !1), l = V(t, "onstack", 3, () => {
  });
  const i = /* @__PURE__ */ K(() => n()?.levels ?? []), c = /* @__PURE__ */ K(() => t.stacking.level ?? n()?.default);
  let o = /* @__PURE__ */ J(null);
  function u(A) {
    const C = { ...t.stacking, ...A };
    a().stacks > 0 ? k(o, C, !0) : l()(C);
  }
  function d(A) {
    A !== r(c) && u({ level: A === n().default ? null : A });
  }
  var m = Gc(), v = h(m), g = b(h(v), 2);
  let y;
  var E = b(v, 2);
  {
    var p = (A) => {
      var C = Yc(), q = at(C), $ = b(h(q), 2);
      Qe($, 21, () => Ya, (I) => I.value, (I, z) => {
        var X = jc();
        let ue;
        var le = h(X), ne = b(le);
        U(() => {
          ue = Te(X, 1, "look svelte-qfl0n1", null, ue, { on: t.stacking.look === r(z).value }), he(X, "aria-checked", t.stacking.look === r(z).value), Te(le, 1, `mini ${r(z).value ?? ""}`, "svelte-qfl0n1"), N(ne, ` ${r(z).label ?? ""}`);
        }), ee("click", X, () => l()({ ...t.stacking, look: r(z).value })), O(I, X);
      });
      var Y = b(q, 2);
      {
        var Z = (I) => {
          var z = Hc(), X = b(h(z), 2);
          Qe(X, 21, () => r(i), (ue) => ue.value, (ue, le) => {
            var ne = Bc();
            let ve;
            var ce = h(ne);
            U(() => {
              ve = Te(ne, 1, "segment svelte-qfl0n1", null, ve, { on: r(le).value === r(c) }), he(ne, "aria-checked", r(le).value === r(c)), N(ce, r(le).label);
            }), ee("click", ne, () => d(r(le).value)), O(ue, ne);
          }), O(I, z);
        };
        re(Y, (I) => {
          r(i).length && I(Z);
        });
      }
      var H = b(Y, 2);
      {
        var P = (I) => {
          var z = Uc();
          O(I, z);
        };
        re(H, (I) => {
          s() && I(P);
        });
      }
      O(A, C);
    };
    re(E, (A) => {
      t.stacking.on && A(p);
    });
  }
  var _ = b(E, 2);
  {
    var S = (A) => {
      var C = Wc(), q = h(C), $ = h(q), Y = b(q, 2), Z = h(Y), H = b(Z, 2);
      U(
        (P) => N($, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ze(a().photos)]
      ), ee("click", Z, () => k(o, null)), ee("click", H, () => {
        const P = r(o);
        k(o, null), l()(P);
      }), O(A, C);
    };
    re(_, (A) => {
      r(o) && A(S);
    });
  }
  U(() => {
    he(v, "aria-checked", t.stacking.on), y = Te(g, 1, "switch svelte-qfl0n1", null, y, { on: t.stacking.on });
  }), ee("click", v, () => u({ on: !t.stacking.on })), O(e, m), dt();
}
yt(["click"]);
const Tl = "photos.theme", Ml = "dark";
function Al() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ml;
}
function Vc() {
  const e = localStorage.getItem(Tl), t = e === "dark" || e === "light" ? e : Ml;
  return document.documentElement.dataset.theme = t, t;
}
function Rl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Tl, e), e;
}
var Rs = /* @__PURE__ */ F('<span class="badge"> </span>'), Xc = /* @__PURE__ */ F("Filters<!>", 1), Jc = /* @__PURE__ */ F("Stacks<!>", 1), $c = /* @__PURE__ */ F('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Qc = /* @__PURE__ */ F('<div class="glass selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <button class="menu small svelte-zne36e" title="Copy the selected ids">Share</button> <button class="menu small svelte-zne36e">Clear</button></div>'), Zc = /* @__PURE__ */ F('<span class="spin svelte-zne36e" aria-label="loading"></span>'), eu = /* @__PURE__ */ F('<button class="menu svelte-zne36e"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), tu = /* @__PURE__ */ F('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), nu = /* @__PURE__ */ F('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), ru = /* @__PURE__ */ F('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), au = /* @__PURE__ */ F('<button class="menu svelte-zne36e">Triage</button>'), su = /* @__PURE__ */ F('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), lu = /* @__PURE__ */ F('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), iu = /* @__PURE__ */ F('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><!> <div class="glass tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div>');
function ou(e, t) {
  ut(t, !0);
  const n = (f, w = Xt, T) => {
    let L = /* @__PURE__ */ Oa(() => ii(T?.(), !1));
    var D = $c();
    let G;
    var te = h(D);
    {
      var de = (xe) => {
        var Se = Tn();
        U(() => N(Se, r(le))), O(xe, Se);
      }, _e = (xe) => {
        var Se = Xc(), Le = b(at(Se));
        {
          var Ie = (Fe) => {
            var Re = Rs(), it = h(Re);
            U(() => N(it, r(ne))), O(Fe, Re);
          };
          re(Le, (Fe) => {
            r(ne) && Fe(Ie);
          });
        }
        O(xe, Se);
      }, je = (xe) => {
        var Se = Jc(), Le = b(at(Se));
        {
          var Ie = (Fe) => {
            var Re = Rs(), it = h(Re);
            U((ht) => N(it, ht), [() => ze(c())]), O(Fe, Re);
          };
          re(Le, (Fe) => {
            i().on && c() !== null && Fe(Ie);
          });
        }
        O(xe, Se);
      };
      re(te, (xe) => {
        w() === "sort" ? xe(de) : w() === "filters" ? xe(_e, 1) : xe(je, -1);
      });
    }
    U(() => {
      G = Te(D, 1, "menu svelte-zne36e", null, G, { open: r(Y) === w(), on: r(L) }), he(D, "aria-expanded", r(Y) === w());
    }), ee("click", D, (xe) => Q(w(), xe)), O(f, D);
  };
  let a = V(t, "facets", 3, null), s = V(t, "filters", 19, () => ({})), l = V(t, "sort", 3, "newest"), i = V(t, "stacking", 19, () => ({ on: !1, look: "pile", level: null })), c = V(t, "total", 3, null), o = V(t, "tiles", 3, null), u = V(t, "loading", 3, !1), d = V(t, "day", 3, null), m = V(t, "selecting", 3, !1), v = V(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = V(t, "onfilter", 3, () => {
  }), y = V(t, "onsort", 3, () => {
  }), E = V(t, "onstack", 3, () => {
  }), p = V(t, "onclear", 3, () => {
  }), _ = V(t, "onday", 3, () => {
  }), S = V(t, "onleaveday", 3, () => {
  }), A = V(t, "onselecting", 3, () => {
  }), C = V(t, "onshare", 3, () => {
  }), q = V(t, "ondeselect", 3, () => {
  }), $ = V(t, "ontriage", 3, () => {
  }), Y = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), Z = /* @__PURE__ */ J(qe(Al())), H = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(0), I = /* @__PURE__ */ J(null);
  const z = /* @__PURE__ */ K(() => o() ?? c()), X = /* @__PURE__ */ K(() => (a()?.dimensions ?? []).filter((f) => f.options.length > 0 || s()[f.name]?.length)), ue = /* @__PURE__ */ K(() => a()?.sorts ?? []), le = /* @__PURE__ */ K(() => r(ue).find((f) => f.value === l())?.label ?? l()), ne = /* @__PURE__ */ K(() => Object.values(s()).reduce((f, w) => f + w.length, 0)), ve = /* @__PURE__ */ K(() => r(X).flatMap((f) => (s()[f.name] ?? []).map((w) => ({
    dimension: f.name,
    value: w,
    title: f.title,
    label: f.options.find((T) => T.value === w)?.label ?? String(w)
  }))));
  function ce(f) {
    g()(f.dimension, s()[f.dimension].filter((w) => w !== f.value));
  }
  const ae = { sort: 216, filters: 540, stacks: 304 }, ie = /* @__PURE__ */ K(() => Math.min(ae[r(Y)] ?? 0, r(P))), M = /* @__PURE__ */ K(() => Math.max(0, Math.min((r(I)?.offsetLeft ?? 0) - 12, r(P) - r(ie))));
  function Q(f, w) {
    k(I, w.currentTarget, !0), k(Y, r(Y) === f ? "" : f, !0);
  }
  function W() {
    k(Y, ""), r(I)?.focus({ preventScroll: !0 });
  }
  function R(f) {
    f.key === "Escape" && r(Y) && W();
  }
  function j(f) {
    r(Y) && !f.target.closest(".popover, [aria-haspopup]") && k(Y, "");
  }
  function pe(f) {
    r(Y) && !f.target.closest(".popover, [aria-haspopup]") && k(Y, "");
  }
  ct(() => {
    d()?.day, k(Y, "");
  }), cn(() => {
    const f = new ResizeObserver(([w]) => {
      const T = Math.round(w.borderBoxSize?.[0]?.blockSize ?? w.contentRect.height);
      document.documentElement.style.setProperty("--header-h", T + "px");
    });
    return f.observe(r(H)), () => {
      f.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ge = iu();
  At("keydown", Et, R), At("pointerdown", Et, j), At("focusin", Et, pe);
  var me = h(ge), Ne = h(me);
  {
    var Pe = (f) => {
      var w = Qc(), T = h(w), L = h(T), D = h(L), G = b(L, 2), te = h(G), de = b(G, 2), _e = h(de), je = b(de, 2), xe = h(je), Se = b(T, 2), Le = b(Se, 2);
      Cn(w, (Ie) => On?.(Ie)), U(
        (Ie, Fe) => {
          N(D, Ie), N(te, v().stacks === 1 ? "stack" : "stacks"), N(_e, Fe), N(xe, v().photos === 1 ? "photo" : "photos");
        },
        [
          () => ze(v().stacks),
          () => ze(v().photos)
        ]
      ), ee("click", Se, () => C()()), ee("click", Le, () => q()()), O(f, w);
    };
    re(Ne, (f) => {
      v().stacks && !d() && f(Pe);
    });
  }
  var Ee = b(Ne, 2), Ce = h(Ee), Oe = h(Ce), Me = b(Ce, 2), Ze = h(Me), se = b(Me, 2);
  {
    var oe = (f) => {
      var w = Zc();
      O(f, w);
    };
    re(se, (f) => {
      u() && f(oe);
    });
  }
  Cn(Ee, (f) => On?.(f));
  var be = b(me, 2), Ae = h(be), De = h(Ae);
  {
    var Ve = (f) => {
      var w = eu(), T = at(w), L = b(T, 2), D = h(L), G = b(D, 2), te = h(G), de = h(te), _e = b(te, 2), je = h(_e), xe = b(G, 2), Se = b(L, 2);
      n(Se, () => "stacks", () => i().on), U(
        (Le, Ie, Fe, Re) => {
          he(D, "title", Le), D.disabled = !d().previous, N(de, Ie), N(je, Fe), he(xe, "title", Re), xe.disabled = !d().next;
        },
        [
          () => d().previous ? ir(d().previous) : "No earlier photos",
          () => ir(d().day),
          () => ir(d().day, "short"),
          () => d().next ? ir(d().next) : "No later photos"
        ]
      ), ee("click", T, () => S()()), ee("click", D, () => _()(d().previous)), ee("click", xe, () => _()(d().next)), O(f, w);
    }, Xe = (f) => {
      var w = ru(), T = h(w);
      n(T, () => "sort");
      var L = b(T, 2);
      n(L, () => "filters", () => r(ne) > 0);
      var D = b(L, 2);
      n(D, () => "stacks", () => i().on);
      var G = b(D, 2);
      let te;
      var de = b(G, 2);
      {
        var _e = (je) => {
          var xe = nu(), Se = h(xe);
          Qe(Se, 17, () => r(ve), (Ie) => Ie.dimension + " " + Ie.value, (Ie, Fe) => {
            var Re = tu(), it = h(Re), ht = h(it);
            U(() => {
              he(Re, "title", `${r(Fe).title ?? ""}: ${r(Fe).label ?? ""}`), he(Re, "aria-label", `Remove ${r(Fe).title ?? ""}: ${r(Fe).label ?? ""}`), N(ht, r(Fe).label);
            }), ee("click", Re, () => ce(r(Fe))), O(Ie, Re);
          });
          var Le = b(Se, 2);
          ee("click", Le, () => p()()), O(je, xe);
        };
        re(de, (je) => {
          r(ve).length && je(_e);
        });
      }
      U(() => {
        te = Te(G, 1, "menu svelte-zne36e", null, te, { on: m() }), he(G, "aria-checked", m());
      }), ee("click", G, () => A()(!m())), O(f, w);
    };
    re(De, (f) => {
      d() ? f(Ve) : f(Xe, -1);
    });
  }
  var Je = b(De, 2), _t = h(Je), Be = b(Je, 2);
  {
    var rt = (f) => {
      var w = au();
      ee("click", w, () => $()()), O(f, w);
    };
    re(Be, (f) => {
      d() || f(rt);
    });
  }
  Cn(Ae, (f) => On?.(f));
  var Ke = b(Ae, 2);
  {
    var He = (f) => {
      ca(f, {
        label: "Sort",
        get left() {
          return r(M);
        },
        get width() {
          return r(ie);
        },
        children: (w, T) => {
          var L = lu();
          Qe(L, 21, () => r(ue), (D) => D.value, (D, G) => {
            var te = su();
            let de;
            var _e = h(te), je = h(_e);
            U(() => {
              de = Te(te, 1, "item", null, de, { on: r(G).value === l() }), he(te, "aria-checked", r(G).value === l()), he(te, "data-current", r(G).value === l()), N(je, r(G).label);
            }), ee("click", te, () => {
              y()(r(G).value), W();
            }), O(D, te);
          }), O(w, L);
        },
        $$slots: { default: !0 }
      });
    }, ft = (f) => {
      ca(f, {
        label: "Filters",
        get left() {
          return r(M);
        },
        get width() {
          return r(ie);
        },
        children: (w, T) => {
          Ic(w, {
            get dimensions() {
              return r(X);
            },
            get filters() {
              return s();
            },
            get photos() {
              return r(z);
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
    }, vt = (f) => {
      ca(f, {
        label: "Stacks",
        get left() {
          return r(M);
        },
        get width() {
          return r(ie);
        },
        children: (w, T) => {
          {
            let L = /* @__PURE__ */ K(() => a()?.stacking), D = /* @__PURE__ */ K(() => !u() && c() !== null && c() === o());
            Kc(w, {
              get stacking() {
                return i();
              },
              get offered() {
                return r(L);
              },
              get selected() {
                return v();
              },
              get none() {
                return r(D);
              },
              get onstack() {
                return E();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    re(Ke, (f) => {
      r(Y) === "sort" ? f(He) : r(Y) === "filters" ? f(ft, 1) : r(Y) === "stacks" && f(vt, 2);
    });
  }
  xn(ge, (f) => k(H, f), () => r(H)), U(
    (f) => {
      N(Oe, f), N(Ze, r(z) === 1 ? "photo" : "photos"), he(Je, "title", r(Z) === "dark" ? "White background" : "Black background"), he(Je, "aria-label", r(Z) === "dark" ? "White background" : "Black background"), N(_t, r(Z) === "dark" ? "☀" : "☾");
    },
    [() => r(z) === null ? "…" : ze(r(z))]
  ), ee("click", Je, () => k(Z, Rl(r(Z) === "dark" ? "light" : "dark"), !0)), Ta(be, "clientWidth", (f) => k(P, f)), O(e, ge), dt();
}
yt(["click"]);
const Lt = 4, Dr = 220, cu = 340, Ra = {
  plain: { gap: Lt, row: Lt, lead: 0, trail: 0 },
  pile: { gap: 22, row: 34, lead: 14, trail: 0 },
  fan: { gap: 28, row: 30, lead: 14, trail: 12 },
  sheaf: { gap: 10, row: 36, lead: 26, trail: 0 }
}, ur = 3;
function qr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function uu(e, t, n, a, s, l = Lt) {
  let i = t;
  for (; i < e.length; ) {
    let c = i, o = 0, u = 1 / 0;
    for (; c < e.length && (o += qr(e[c]), c++, u = (n - l * (c - i - 1)) / o, !(u <= Dr)); )
      ;
    if (u > Dr && !a) break;
    s(i, c, Math.round(Math.min(u, cu))), i = c;
  }
  return i;
}
function Pl(e, t, n, a = Lt) {
  const s = [];
  let l = 0;
  for (let i = e.from; i < e.to; i++) {
    const o = i === e.to - 1 ? n - l : Math.round(qr(t[i]) * e.height);
    s.push({ index: i, x: l, w: o }), l += o + a;
  }
  return s;
}
function du(e) {
  const t = (e.m ?? []).filter((n) => n.id !== e.id);
  return t.length <= ur ? t : Array.from({ length: ur }, (n, a) => t[Math.floor((a + 0.5) * t.length / ur)]);
}
const da = Math.PI / 180, fu = [
  { turn: 1, x: 0.5, y: -0.55 },
  { turn: -0.8, x: -0.75, y: 0.35 },
  { turn: 0.45, x: -0.35, y: -1 }
];
function vu(e, t, n, a, s = 0) {
  const l = Ra[e], i = [];
  for (let c = 0; c < Math.min(t, ur); c++) {
    const o = c + 1;
    if (e === "sheaf") {
      const u = (d) => {
        const m = 1 - Math.min(0.04, 14 / n) * o;
        return { x: 0, y: -d * o - a * (1 - m) / 2, r: 0, s: m };
      };
      i.push({ rest: u(t === 1 ? 11 : 8), open: u(t === 1 ? 20 : 15) });
    } else if (e === "fan") {
      const u = (d, m) => {
        const v = Math.asin(Math.min(0.2, d / (1.6 * a), d / n)) * (o / t);
        return { x: 1.1 * a * Math.sin(v), y: 1.1 * a * (1 - Math.cos(v)) - m * o, r: v / da, s: 1 };
      };
      i.push({ rest: u(l.gap - 6, 2.5), open: u(l.gap + 14, 5) });
    } else {
      const u = fu[c], d = s % 2 ? -1 : 1, m = (v, g) => {
        const y = v * 0.42, E = u.x * d * y, p = u.y * y, _ = v - Math.max(Math.abs(E), Math.abs(p)), S = Math.min(g * da, Math.asin(Math.min(1, 2 * _ / Math.max(n, a))));
        return { x: E, y: p, r: u.turn * d * S / da, s: 1 };
      };
      i.push({ rest: m(l.gap - 6, 5), open: m(l.gap + 12, 8) });
    }
  }
  return i;
}
function Ps(e, t, n, a, s = Lt) {
  const l = Mr(e, a.top, a.bottom);
  if (!l) return [];
  const i = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const o = e[c];
    if (!(o.top > a.bottom || o.top + o.height < a.top))
      for (const u of Pl(o, t, n, s))
        u.x <= a.right && u.x + u.w >= a.left && i.push(u.index);
  }
  return i;
}
function Mr(e, t, n) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const i = a + s >> 1;
    e[i].top + e[i].height < t ? a = i + 1 : s = i;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const i = a + s + 1 >> 1;
    e[i].top <= n ? a = i : s = i - 1;
  }
  return [l, Math.max(l, a)];
}
var hu = /* @__PURE__ */ F('<img class="thumb svelte-5g1i2z" alt=""/>'), pu = /* @__PURE__ */ F('<span class="hint svelte-5g1i2z">Show in folder</span>'), gu = /* @__PURE__ */ F('<button type="button" title="Show in folder"><!> <img alt="" decoding="async"/> <!></button>'), _u = /* @__PURE__ */ F('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), bu = /* @__PURE__ */ F('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function mu(e, t) {
  ut(t, !0);
  let n = V(t, "frames", 19, () => []), a = V(t, "cover", 3, null), s = V(t, "origin", 3, null), l = V(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = V(t, "caption", 3, async () => null), c = V(t, "onsameday", 3, null), o = V(t, "back", 3, !1), u = V(t, "forward", 3, !1), d = V(t, "onstep", 3, () => {
  }), m = V(t, "onreveal", 3, () => {
  }), v = V(t, "onclose", 3, () => {
  }), g = /* @__PURE__ */ J(qe(document.documentElement.clientWidth)), y = /* @__PURE__ */ J(qe(document.documentElement.clientHeight));
  const E = 28, p = 84, _ = 44, S = /* @__PURE__ */ K(() => r(g) < 640), A = /* @__PURE__ */ K(() => r(S) ? 12 : 72), C = /* @__PURE__ */ K(() => n().length === 1 ? "one photograph" : `${n().length} frames in this stack`), q = /* @__PURE__ */ K(() => n().findIndex((T) => T.id === a()));
  let $ = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Set()));
  const Z = 4, H = 25, P = { x: 0, y: 0, w: 0, h: 0 }, I = /* @__PURE__ */ K(() => Math.max(0, r(g) - r(A) * 2)), z = /* @__PURE__ */ K(() => Math.max(0, r(y) - E - p)), X = /* @__PURE__ */ K(() => r(I) > 0 && r(z) > 0 ? ve(n(), r(I), r(z)) : n().map(() => P));
  function ue(T, L, D) {
    const G = [];
    let te = 0, de = 0;
    for (let _e = 0; _e < T.length; _e++)
      de += qr(T[_e]), de * D + Lt * (_e - te) >= L && (G.push({ from: te, to: _e + 1, sum: de }), te = _e + 1, de = 0);
    return te < T.length && G.push({ from: te, to: T.length, sum: de }), G;
  }
  function le(T, L, D) {
    return T.map((G, te) => {
      const de = (L - Lt * (G.to - G.from - 1)) / G.sum;
      return te === T.length - 1 && de > D ? D : de;
    });
  }
  function ne(T, L, D) {
    return le(T, L, D).reduce((G, te) => G + te, 0) + Lt * (T.length - 1);
  }
  function ve(T, L, D) {
    let G = Z, te = Math.max(Z, D);
    for (let Se = 0; Se < H; Se++) {
      const Le = (G + te) / 2;
      ne(ue(T, L, Le), L, Le) <= D ? G = Le : te = Le;
    }
    const de = ue(T, L, G), _e = le(de, L, G), je = [];
    let xe = (D - (_e.reduce((Se, Le) => Se + Le, 0) + Lt * (de.length - 1))) / 2;
    return de.forEach((Se, Le) => {
      const Ie = _e[Le], Fe = [];
      for (let ht = Se.from; ht < Se.to; ht++) Fe.push(qr(T[ht]) * Ie);
      const Re = Fe.reduce((ht, Wr) => ht + Wr, 0) + Lt * (Fe.length - 1);
      let it = (L - Re) / 2;
      for (const ht of Fe)
        je.push({
          x: Math.round(it),
          y: Math.round(xe),
          w: Math.round(ht),
          h: Math.round(Ie)
        }), it += ht + Lt;
      xe += Ie + Lt;
    }), je;
  }
  function ce(T, L) {
    const D = T.id === a() ? s() : l().get(T.id);
    if (!D || !L.w || !L.h) return null;
    const G = D.left + D.width / 2 - (r(A) + L.x + L.w / 2), te = D.top - r(ie) + D.height / 2 - (E + L.y + L.h / 2);
    return `translate(${G}px, ${te}px) rotate(${D.turn ?? 0}deg) scale(${D.width / L.w}, ${D.height / L.h})`;
  }
  let ae = window.scrollY, ie = /* @__PURE__ */ J(0);
  ct(() => {
    s(), ae = window.scrollY;
  });
  let M = /* @__PURE__ */ J(null);
  ct(() => {
    const T = a();
    k(M, null);
    const L = setTimeout(
      async () => {
        const D = await i()(T);
        T === a() && k(M, D, !0);
      },
      90
    );
    return () => clearTimeout(L);
  });
  const Q = 1600;
  let W = /* @__PURE__ */ J(!1), R = 0;
  function j() {
    k(W, !1), clearTimeout(R), R = setTimeout(() => k(W, !0), Q);
  }
  const pe = 220;
  let ge = /* @__PURE__ */ J(!1), me = 0;
  function Ne() {
    r(ge) || (k(ie, window.scrollY - ae), k(ge, !0), me = setTimeout(v(), pe));
  }
  function Pe(T, L = !1) {
    r(ge) || d()(T, L);
  }
  function Ee(T) {
    if (T.key === "Escape") {
      Ne();
      return;
    }
    T.key !== "ArrowLeft" && T.key !== "ArrowRight" || (T.preventDefault(), Pe(T.key === "ArrowLeft" ? -1 : 1, T.repeat));
  }
  function Ce(T) {
    T.target.closest(".frame, .lane, .actions") || Ne();
  }
  function Oe(T) {
    r(ge) || (m()(T), Ne());
  }
  cn(() => (r($)?.focus(), j(), () => {
    clearTimeout(R), clearTimeout(me);
  }));
  var Me = bu();
  At("keydown", Et, Ee), At("pointerdown", Et, Ce), At("pointermove", Et, j);
  let Ze;
  Nt(Me, "", {}, { "--leave": "220ms" });
  var se = h(Me);
  let oe;
  Qe(se, 23, n, (T) => T.id, (T, L, D) => {
    var G = gu();
    let te, de;
    var _e = h(G);
    {
      var je = (Re) => {
        var it = hu();
        U(() => he(it, "src", `/t/${r(L).s ?? ""}.webp`)), O(Re, it);
      }, xe = /* @__PURE__ */ K(() => r(D) === r(q) || l().has(r(L).id));
      re(_e, (Re) => {
        r(xe) && Re(je);
      });
    }
    var Se = b(_e, 2);
    let Le;
    var Ie = b(Se, 2);
    {
      var Fe = (Re) => {
        var it = pu();
        O(Re, it);
      };
      re(Ie, (Re) => {
        n().length > 1 && r(X)[r(D)].w > 150 && Re(Fe);
      });
    }
    U(
      (Re, it, ht) => {
        te = Te(G, 1, "frame svelte-5g1i2z", null, te, Re), de = Nt(G, "", de, it), he(Se, "src", `/d/${r(L).s ?? ""}.webp`), Le = Te(Se, 1, "svelte-5g1i2z", null, Le, ht);
      },
      [
        () => ({
          cover: r(D) === r(q),
          flies: r(D) === r(q) || l().has(r(L).id)
        }),
        () => ({
          left: `${r(X)[r(D)].x ?? ""}px`,
          top: `${r(X)[r(D)].y ?? ""}px`,
          width: `${r(X)[r(D)].w ?? ""}px`,
          height: `${r(X)[r(D)].h ?? ""}px`,
          "--flight": ce(r(L), r(X)[r(D)])
        }),
        () => ({ loaded: r(Y).has(r(L).id) })
      ]
    ), ee("click", G, () => Oe(r(L))), At("load", Se, () => k(Y, new Set(r(Y)).add(r(L).id), !0)), O(T, G);
  });
  var be = b(se, 2);
  let Ae;
  var De = h(be), Ve = h(De), Xe = b(De, 2);
  {
    var Je = (T) => {
      var L = _u(), D = b(h(L)), G = h(D);
      U(
        (te) => {
          L.disabled = !r(M)?.day, N(G, te);
        },
        [() => r(M)?.day ? ze(r(M).count) : ""]
      ), ee("click", L, () => c()(a())), O(T, L);
    };
    re(Xe, (T) => {
      c() && T(Je);
    });
  }
  var _t = b(Xe, 2), Be = b(be, 2);
  let rt, Ke;
  var He = h(Be);
  Cn(He, (T) => On?.(T));
  var ft = b(Be, 2);
  let vt, f;
  var w = h(ft);
  Cn(w, (T) => On?.(T)), xn(Me, (T) => k($, T), () => r($)), U(
    (T) => {
      Ze = Te(Me, 1, "glass pane svelte-5g1i2z", null, Ze, { resting: r(W), leaving: r(ge) }), he(Me, "aria-label", r(C)), oe = Nt(se, "", oe, { inset: `28px ${r(A) ?? ""}px 84px` }), Ae = Te(be, 1, "glass actions svelte-5g1i2z", null, Ae, { narrow: r(S) }), N(Ve, T), rt = Te(Be, 1, "lane svelte-5g1i2z", null, rt, { narrow: r(S) }), Ke = Nt(Be, "", Ke, {
        width: "44px",
        left: `${(r(S) ? r(A) : (r(A) - _) / 2) ?? ""}px`
      }), He.disabled = !o(), vt = Te(ft, 1, "lane svelte-5g1i2z", null, vt, { narrow: r(S) }), f = Nt(ft, "", f, {
        width: "44px",
        right: `${(r(S) ? r(A) : (r(A) - _) / 2) ?? ""}px`
      }), w.disabled = !u();
    },
    [
      () => r(M)?.day ? ir(r(M).day, r(S) ? "short" : "long") : ""
    ]
  ), ee("click", _t, () => Oe(n()[Math.max(0, r(q))])), ee("click", He, () => Pe(-1)), ee("click", w, () => Pe(1)), Ta(Me, "clientWidth", (T) => k(g, T)), Ta(Me, "clientHeight", (T) => k(y, T)), O(e, Me), dt();
}
yt(["click"]);
var wu = /* @__PURE__ */ F('<span class="err svelte-uzy12d"> </span>'), yu = /* @__PURE__ */ F(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), xu = /* @__PURE__ */ F(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m archive.pipeline.triage_survey</code>, then reload.</span>`), ku = /* @__PURE__ */ F('<span class="muted svelte-uzy12d"> </span>'), Su = /* @__PURE__ */ F('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Eu(e, t) {
  ut(t, !0);
  let n = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    k(a, !0), k(s, null);
    try {
      k(n, await Ye.probe(), !0);
    } catch (g) {
      k(s, String(g), !0);
    } finally {
      k(a, !1);
    }
  }
  var i = Su(), c = h(i), o = h(c), u = b(c, 2);
  {
    var d = (g) => {
      var y = wu(), E = h(y);
      U(() => N(E, r(s))), O(g, y);
    }, m = (g) => {
      var y = ml(), E = at(y);
      {
        var p = (S) => {
          var A = yu(), C = b(h(A), 2);
          U(
            (q) => N(C, ` above are formats the header
        reader cannot measure (${q ?? ""}) or files with no
        extension.`),
            [() => r(n).formats.join(" ")]
          ), O(S, A);
        }, _ = (S) => {
          var A = xu(), C = h(A), q = h(C), $ = b(C, 2), Y = h($);
          U(
            (Z) => {
              N(q, Z), N(Y, r(n).command);
            },
            [() => ze(r(n).worklist)]
          ), O(S, A);
        };
        re(E, (S) => {
          r(n).worklist === 0 ? S(p) : S(_, -1);
        });
      }
      O(g, y);
    }, v = (g) => {
      var y = ku(), E = h(y);
      U(() => N(E, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), O(g, y);
    };
    re(u, (g) => {
      r(s) ? g(d) : r(n) ? g(m, 1) : g(v, -1);
    });
  }
  U(() => {
    c.disabled = r(a), N(o, r(a) ? "counting…" : "Check the dimension probe's worklist");
  }), ee("click", c, l), O(e, i), dt();
}
yt(["click"]);
var Tu = /* @__PURE__ */ F('<p class="bad svelte-1xjbga"> </p>'), Mu = /* @__PURE__ */ F('<pre class="svelte-1xjbga"> </pre>'), Au = /* @__PURE__ */ F('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Ru = /* @__PURE__ */ F(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Pu = /* @__PURE__ */ F('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Cu = /* @__PURE__ */ F('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Ou = /* @__PURE__ */ F(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Lu = /* @__PURE__ */ F('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Nu = /* @__PURE__ */ F(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Iu(e, t) {
  ut(t, !0);
  let n = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const i = /* @__PURE__ */ K(() => r(n)?.state === "running"), c = /* @__PURE__ */ K(() => r(n)?.snapshot ? r(n).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const S = await Ye.rebuildStatus();
      k(n, S, !0), k(s, null), S.state === "done" && S.started_at !== r(l) && (k(l, S.started_at, !0), t.oncomplete?.());
    } catch (S) {
      k(s, String(S), !0);
    }
  }
  cn(() => {
    o();
  }), ct(() => {
    if (!r(i)) return;
    const S = setInterval(o, 700);
    return () => clearInterval(S);
  });
  async function u() {
    k(a, !0), k(s, null);
    try {
      k(n, await Ye.rebuild(), !0);
    } catch (S) {
      k(s, String(S), !0);
    }
  }
  function d(S) {
    S.key === "Escape" && k(a, !1);
  }
  var m = Nu();
  At("keydown", Et, d);
  var v = at(m), g = h(v), y = h(g), E = b(g, 2), p = b(v, 2);
  {
    var _ = (S) => {
      var A = Lu(), C = at(A), q = b(C, 2), $ = h(q), Y = b(h($), 4), Z = h(Y), H = b(Y, 2), P = b($, 2);
      {
        var I = (ae) => {
          var ie = Tu(), M = h(ie);
          U(() => N(M, r(s))), O(ae, ie);
        };
        re(P, (ae) => {
          r(s) && ae(I);
        });
      }
      var z = b(P, 2);
      Qe(z, 17, () => r(n)?.steps ?? [], nn, (ae, ie) => {
        var M = Au();
        let Q;
        var W = h(M), R = h(W), j = h(R);
        {
          var pe = (se) => {
            var oe = Tn("✓");
            O(se, oe);
          }, ge = (se) => {
            var oe = Tn("✕");
            O(se, oe);
          }, me = (se) => {
            var oe = Tn("·");
            O(se, oe);
          }, Ne = (se) => {
            var oe = Tn(" ");
            O(se, oe);
          };
          re(j, (se) => {
            r(ie).state === "done" ? se(pe) : r(ie).state === "failed" ? se(ge, 1) : r(ie).state === "running" ? se(me, 2) : se(Ne, -1);
          });
        }
        var Pe = b(R, 2), Ee = h(Pe), Ce = b(Pe, 4), Oe = h(Ce), Me = b(W, 2);
        {
          var Ze = (se) => {
            var oe = Mu(), be = h(oe);
            U((Ae) => N(be, Ae), [() => r(ie).log.join(`
`)]), O(se, oe);
          };
          re(Me, (se) => {
            r(ie).log.length && se(Ze);
          });
        }
        U(() => {
          Q = Te(M, 1, "step svelte-1xjbga", null, Q, {
            on: r(ie).state === "running",
            bad: r(ie).state === "failed"
          }), N(Ee, r(ie).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), N(Oe, r(ie).seconds === null ? "" : r(ie).seconds + "s");
        }), O(ae, M);
      });
      var X = b(z, 2);
      {
        var ue = (ae) => {
          var ie = Ru(), M = at(ie), Q = h(M);
          U(() => N(Q, r(n).error)), O(ae, ie);
        }, le = (ae) => {
          var ie = Pu();
          O(ae, ie);
        }, ne = (ae) => {
          var ie = Cu();
          O(ae, ie);
        };
        re(X, (ae) => {
          r(n)?.state === "failed" ? ae(ue) : r(n)?.state === "done" ? ae(le, 1) : r(i) && ae(ne, 2);
        });
      }
      var ve = b(X, 2);
      {
        var ce = (ae) => {
          var ie = Ou(), M = b(h(ie), 6), Q = h(M);
          U(() => N(Q, `python -m photolib.restore_state ${r(c) ?? ""}`)), O(ae, ie);
        };
        re(ve, (ae) => {
          r(c) && ae(ce);
        });
      }
      U(() => N(Z, `${r(n)?.seconds ?? 0 ?? ""}s`)), ee("click", C, () => k(a, !1)), ee("click", H, () => k(a, !1)), O(S, A);
    };
    re(p, (S) => {
      r(a) && S(_);
    });
  }
  U(() => {
    g.disabled = r(i), N(y, r(i) ? "applying…" : "Apply to grid"), E.disabled = !r(n) || r(n).state === "idle";
  }), ee("click", g, u), ee("click", E, () => k(a, !0)), O(e, m), dt();
}
yt(["click"]);
var Fu = /* @__PURE__ */ F('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Cs = /* @__PURE__ */ F("<option> </option>"), zu = /* @__PURE__ */ F('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Du = /* @__PURE__ */ F('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), qu = /* @__PURE__ */ F('<div class="none muted svelte-bqi9ky"> </div>'), ju = /* @__PURE__ */ F('<div class="bar svelte-bqi9ky"><!></div>');
function Bu(e, t) {
  ut(t, !0);
  let n = V(t, "candidate", 3, null), a = V(t, "saving", 3, !1);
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
  }, i = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ K(() => n() ? l[n().column] ?? ["="] : ["="]), o = /* @__PURE__ */ K(() => !!n() && n().op !== "is null");
  function u(E, p) {
    const _ = { ...n(), [E]: p };
    if (E === "column") {
      const S = l[p] ?? ["="];
      S.includes(_.op) || (_.op = S[0]), _.value = i.has(p) ? 0 : "";
    }
    E === "op" && p === "is null" && (_.value = null), E === "value" && i.has(_.column) && (_.value = Number(p) || 0), t.onedit(_);
  }
  var d = ju(), m = h(d);
  {
    var v = (E) => {
      var p = Fu(), _ = h(p), S = h(_), A = b(_, 2), C = h(A);
      U(() => {
        N(S, `${t.screen.title ?? ""} does not save a rule.`), N(C, t.screen.blurb);
      }), O(E, p);
    }, g = (E) => {
      var p = Du(), _ = at(p), S = h(_);
      Qe(S, 21, () => s, nn, (M, Q) => {
        var W = Cs(), R = h(W), j = {};
        U(() => {
          N(R, r(Q)), j !== (j = r(Q)) && (W.value = (W.__value = r(Q)) ?? "");
        }), O(M, W);
      });
      var A;
      xr(S);
      var C = b(S, 2);
      Qe(C, 21, () => r(c), nn, (M, Q) => {
        var W = Cs(), R = h(W), j = {};
        U(() => {
          N(R, r(Q)), j !== (j = r(Q)) && (W.value = (W.__value = r(Q)) ?? "");
        }), O(M, W);
      });
      var q;
      xr(C);
      var $ = b(C, 2);
      {
        var Y = (M) => {
          var Q = zu();
          U(() => Hn(Q, n().value ?? "")), ee("input", Q, (W) => u("value", W.currentTarget.value)), O(M, Q);
        };
        re($, (M) => {
          r(o) && M(Y);
        });
      }
      var Z = b($, 2), H = h(Z);
      H.value = H.__value = "exclude";
      var P = b(H);
      P.value = P.__value = "include";
      var I;
      xr(Z);
      var z = b(Z, 2), X = h(z);
      X.value = X.__value = "end";
      var ue = b(X);
      ue.value = ue.__value = "0";
      var le;
      xr(z);
      var ne = b(z, 2), ve = h(ne), ce = b(ne, 2), ae = b(_, 2), ie = h(ae);
      U(
        (M, Q) => {
          A !== (A = n().column) && (S.value = (S.__value = n().column) ?? "", sr(S, n().column)), q !== (q = n().op) && (C.value = (C.__value = n().op) ?? "", sr(C, n().op)), I !== (I = n().decision ?? "exclude") && (Z.value = (Z.__value = n().decision ?? "exclude") ?? "", sr(Z, n().decision ?? "exclude")), le !== (le = M) && (z.value = (z.__value = M) ?? "", sr(z, M)), ne.disabled = a(), N(ve, a() ? "saving…" : "Confirm"), N(ie, `${Q ?? ""} → ${n().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(n().at ?? "end"),
          () => ec(n())
        ]
      ), ee("change", S, (M) => u("column", M.currentTarget.value)), ee("change", C, (M) => u("op", M.currentTarget.value)), ee("change", Z, (M) => u("decision", M.currentTarget.value)), ee("change", z, (M) => u("at", M.currentTarget.value)), ee("click", ne, function(...M) {
        t.onconfirm?.apply(this, M);
      }), ee("click", ce, function(...M) {
        t.onclear?.apply(this, M);
      }), O(E, p);
    }, y = (E) => {
      var p = qu(), _ = h(p);
      U(() => N(_, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), O(E, p);
    };
    re(m, (E) => {
      t.screen.rule === !1 ? E(v) : n() ? E(g, 1) : E(y, -1);
    });
  }
  O(e, d), dt();
}
yt(["change", "input", "click"]);
var Hu = /* @__PURE__ */ F('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Uu = /* @__PURE__ */ F('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Yu = /* @__PURE__ */ F('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), Wu = /* @__PURE__ */ F('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function Gu(e, t) {
  ut(t, !0);
  let n = V(t, "rules", 19, () => []), a = V(t, "unmatched", 3, null), s = V(t, "busy", 3, !1);
  var l = Wu(), i = h(l), c = b(h(i)), o = h(c), u = b(i, 2);
  {
    var d = (y) => {
      var E = Hu();
      O(y, E);
    };
    re(u, (y) => {
      n().length === 0 && y(d);
    });
  }
  var m = b(u, 2);
  Qe(m, 19, n, (y) => y.id, (y, E, p) => {
    var _ = Uu();
    let S;
    var A = h(_), C = h(A), q = h(C), $ = b(C, 2), Y = h($), Z = b($, 2), H = h(Z), P = b(A, 2), I = h(P), z = h(I), X = b(I, 2), ue = h(X), le = b(X, 4), ne = b(le, 2), ve = b(ne, 2);
    U(
      (ce, ae) => {
        S = Te(_, 1, "rule svelte-aof9c2", null, S, { exclude: r(E).decision === "exclude" }), N(q, r(p)), N(Y, r(E).predicate), N(H, r(E).decision), N(z, `${ce ?? ""} paths`), N(ue, ae), le.disabled = s() || r(p) === 0, ne.disabled = s() || r(p) === n().length - 1, ve.disabled = s();
      },
      [
        () => ze(r(E).paths),
        () => Ht(r(E).bytes)
      ]
    ), ee("click", le, () => t.onmove(r(E), r(p) - 1)), ee("click", ne, () => t.onmove(r(E), r(p) + 1)), ee("click", ve, () => t.ondelete(r(E))), O(y, _);
  });
  var v = b(m, 2);
  {
    var g = (y) => {
      var E = Yu(), p = b(h(E), 2), _ = h(p), S = h(_), A = b(_, 2), C = h(A);
      U(
        (q, $) => {
          N(S, `${q ?? ""} paths`), N(C, $);
        },
        [
          () => ze(a().paths),
          () => Ht(a().bytes)
        ]
      ), O(y, E);
    };
    re(v, (y) => {
      a() && y(g);
    });
  }
  U(() => N(o, `${n().length ?? ""} rules · top-down, first match wins`)), O(e, l), dt();
}
yt(["click"]);
function Wa(e) {
  return e.k ?? e.s;
}
function kr(e) {
  return { key: Wa(e), ids: (e.m ?? [e]).map((t) => t.id) };
}
function Ku(e, t) {
  const n = new Map(t.map((l) => [l.key, l.ids]));
  let a = !1;
  const s = e.map((l) => {
    const i = n.get(l.key);
    return i === void 0 || Vu(l.ids, i) ? l : (a = !0, { key: l.key, ids: i });
  });
  return a ? s : e;
}
function Vu(e, t) {
  return e.length === t.length && e.every((n, a) => n === t[a]);
}
function Xu(e, t) {
  const n = e.filter((a) => a.key !== t.key);
  return n.length === e.length ? [...e, t] : n;
}
function Os(e, t, n) {
  if (!n) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Ju(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, n) => t + n.ids.length, 0)
  };
}
function $u(e) {
  const t = Object.entries(e.filters).filter(([, n]) => n.length > 0).sort(([n], [a]) => n < a ? -1 : n > a ? 1 : 0).map(([n, a]) => n + ":" + a.join("|"));
  return `stack=${Cl(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Cl(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Qu(e, t) {
  const n = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return $u(e) + `
` + n;
}
const Ls = 2500, Zu = 1, ed = 2, Ns = 4, td = 3e7, nd = 1.2, rd = 110, ad = 2200, tn = /* @__PURE__ */ new WeakMap();
function sd(e) {
  return tn.get(e).photo.getBoundingClientRect();
}
function ld(e) {
  const { photo: t, cards: n } = tn.get(e), a = t.getBoundingClientRect(), s = /* @__PURE__ */ new Map();
  for (const l of n) {
    if (l.hidden) continue;
    const i = new DOMMatrixReadOnly(getComputedStyle(l).transform), c = Math.hypot(i.a, i.b), o = a.width * c, u = a.height * c;
    s.set(Number(l.dataset.id), {
      left: a.left + (a.width - o) / 2 + i.e,
      top: a.top + (a.height - u) / 2 + i.f,
      width: o,
      height: u,
      turn: Math.atan2(i.b, i.a) * 180 / Math.PI
    });
  }
  return s;
}
function id(e, t, n) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), i = [], c = [];
  let o = 0, u = n.look ?? "plain", d = Ra[u], m = d.lead, v = null, g = null, y = null, E = !1, p = !1, _ = 0, S = 0, A = 0, C = n.onState || (() => {
  }), q = !0, $ = 0;
  function Y(f) {
    _ <= 0 || (o = uu(a, o, _, f, (w, T, L) => {
      s.push({ top: m, height: L, from: w, to: T }), m += L + d.row;
    }, d.gap), H());
  }
  function Z() {
    if (g === null || E || _ <= 0 || o >= g) return 0;
    const f = s.length ? o / s.length : Math.max(1, _ / Dr), w = s.length ? (m - d.lead) / s.length : Dr + d.row, T = Math.round((g - o) / f * w);
    return Math.max(0, Math.min(T, td - m));
  }
  function H() {
    e.style.height = m + Z() + "px", t.style.top = Math.max(0, m - 1) + "px";
  }
  function P() {
    return window.scrollY - e.offsetTop;
  }
  function I() {
    const f = i.pop();
    if (f) return f;
    const w = document.createElement("div");
    w.className = "tile", w.tabIndex = -1;
    const T = document.createElement("div");
    T.className = "tile-photo";
    const L = document.createElement("img");
    return L.decoding = "async", L.draggable = !1, L.addEventListener("load", () => w.classList.add("loaded")), L.addEventListener("error", () => w.classList.add("missing")), T.appendChild(L), w.appendChild(T), tn.set(w, { img: L, photo: T, cards: [], tally: null, asked: !1 }), n.extend && n.extend(w), w;
  }
  function z(f, w) {
    const T = tn.get(w);
    T.img.removeAttribute("src");
    for (const L of T.cards) L.firstChild.removeAttribute("src");
    T.asked = !1, w.classList.remove("loaded", "missing", "error", "found"), T.photo.style.backgroundImage = "", w.remove(), l.delete(f), i.push(w);
  }
  function X(f) {
    const w = tn.get(f);
    for (let T = 0; T < ur; T++) {
      const L = document.createElement("div");
      L.className = "print";
      const D = document.createElement("img");
      D.decoding = "async", D.draggable = !1, D.fetchPriority = "low", D.addEventListener("load", () => L.classList.add("in")), L.appendChild(D), f.insertBefore(L, f.firstChild), w.cards.push(L);
    }
    w.tally = document.createElement("span"), w.tally.className = "tally-chip", w.photo.appendChild(w.tally);
  }
  function ue(f, w, T, L) {
    const D = tn.get(f), G = u === "plain" ? [] : du(w);
    f.classList.toggle("stacked", G.length > 0), G.length && !D.cards.length && X(f);
    const te = G.length ? vu(u, G.length, T, L, w.id) : [];
    D.cards.forEach((de, _e) => {
      de.classList.remove("in"), de.hidden = _e >= G.length, !de.hidden && (de.dataset.id = String(G[_e].id), de.dataset.src = "/t/" + G[_e].s + ".webp", de.style.setProperty("--rest", le(te[_e].rest)), de.style.setProperty("--open", le(te[_e].open)));
    }), D.tally && (D.tally.textContent = G.length ? String(w.n) : "");
  }
  const le = ({ x: f, y: w, r: T, s: L }) => `translate(${f.toFixed(2)}px, ${w.toFixed(2)}px) rotate(${T.toFixed(3)}deg) scale(${L.toFixed(4)})`;
  let ne = 0;
  function ve() {
    if (clearTimeout(ne), ne = 0, u === "plain" || !q) return;
    const f = window.innerHeight, w = P() - f / 2, T = Mr(s, w, w + f * 2);
    if (T)
      for (let L = s[T[0]].from; L < s[T[1]].to; L++) {
        const D = tn.get(l.get(L));
        if (!(!D || D.asked)) {
          D.asked = !0;
          for (const G of D.cards) G.hidden || (G.firstChild.src = G.dataset.src);
        }
      }
  }
  let ce = 0, ae = 0;
  function ie() {
    const f = performance.now(), w = Math.abs(window.scrollY - ce) / Math.max(1, f - ae);
    ce = $ = window.scrollY, ae = f, w < nd ? ve() : (clearTimeout(ne), ne = setTimeout(ve, rd));
  }
  function M(f, w, T, L, D, G) {
    let te = l.get(f);
    const de = a[f];
    if (!te) {
      te = I(), te.dataset.index = String(f);
      const _e = tn.get(te).img;
      ue(te, de, L, D), _e.fetchPriority = G ? "high" : "low", _e.src = "/t/" + de.s + ".webp", c.push(f), n.fill && n.fill(te, de), e.appendChild(te), l.set(f, te);
    }
    te.style.width = L + "px", te.style.height = D + "px", te.style.transform = "translate(" + w + "px," + T + "px)";
  }
  function Q(f, w) {
    w.th && (w.url === void 0 && (w.url = n.thumbHash(w.th)), w.url && (tn.get(f).photo.style.backgroundImage = "url(" + w.url + ")"));
  }
  function W() {
    A = 0;
    for (const f of c) {
      const w = l.get(f);
      w && !w.classList.contains("loaded") && Q(w, a[f]);
    }
    c.length = 0;
  }
  function R(f, w) {
    for (const T of Pl(f, a, _, d.gap))
      M(T.index, T.x, f.top, T.w, f.height, w);
  }
  function j() {
    if (!q) return;
    const f = window.innerHeight, w = P(), T = Mr(s, w - f * Zu, w + f * (1 + ed));
    if (!T) return;
    const L = s[T[0]].from, D = s[T[1]].to;
    for (const [G, te] of Array.from(l))
      (G < L || G >= D) && z(G, te);
    for (let G = T[0]; G <= T[1]; G++) {
      const te = s[G];
      R(te, te.top < w + f && te.top + te.height > w);
    }
    c.length && !A && (A = requestAnimationFrame(W)), ie();
  }
  function pe() {
    return _ <= 0 || !q ? !1 : m - (P() + window.innerHeight) < Ls;
  }
  let ge = Promise.resolve();
  function me() {
    return p || E || (p = !0, ge = Ne()), ge;
  }
  async function Ne() {
    const f = S;
    C({ loading: !0, count: a.length, exhausted: E, total: g, tiles: y });
    try {
      do {
        const w = await n.fetchPage(v);
        if (f !== S) return;
        for (const T of w.photos) a.push(T);
        v = w.next, E = v === null, typeof w.stacks == "number" ? (g = w.stacks, y = typeof w.total == "number" ? w.total : null) : typeof w.total == "number" && (g = w.total), Y(E), j(), C({ loading: !0, count: a.length, exhausted: E, total: g, tiles: y });
      } while (!E && pe());
    } catch (w) {
      f === S && C({ error: String(w) });
    } finally {
      f === S && (p = !1, C({ loading: !1, count: a.length, exhausted: E, total: g, tiles: y }));
    }
  }
  let Pe = 0;
  function Ee() {
    q && ($ = window.scrollY, !Pe && (Pe = requestAnimationFrame(() => {
      Pe = 0, j(), se && Xe(), pe() && me();
    })));
  }
  function Ce() {
    const f = Mr(s, P(), P()), w = f ? s[f[0]].from : 0, T = f ? s[f[0]].top - P() : 0;
    for (const [D, G] of Array.from(l)) z(D, G);
    s.length = 0, c.length = 0, o = 0, m = d.lead, Y(E);
    const L = s.find((D) => D.to > w);
    L && window.scrollY > 0 && window.scrollTo(0, L.top + e.offsetTop - T), j(), pe() && me();
  }
  const Oe = () => e.clientWidth - d.trail;
  function Me() {
    if (!q) return;
    const f = Oe();
    f === _ || f <= 0 || (_ = f, Ce());
  }
  let Ze = !1, se = null, oe = 0, be = null, Ae = !1;
  function De(f, w) {
    const T = e.getBoundingClientRect();
    return { x: f - T.left, y: w - T.top };
  }
  function Ve(f) {
    be || (be = document.createElement("div"), be.className = "marquee", e.appendChild(be)), be.hidden = !1, be.style.width = f.right - f.left + "px", be.style.height = f.bottom - f.top + "px", be.style.transform = "translate(" + f.left + "px," + f.top + "px)";
  }
  function Xe() {
    if (!se) return;
    const { x: f, y: w } = De(se.cx, se.cy);
    if (!se.live) {
      if (Math.abs(f - se.ax) < Ns && Math.abs(w - se.ay) < Ns) return;
      se.live = !0, n.sweepStart(se.index === null ? null : a[se.index], se.index);
    }
    const T = {
      left: Math.min(se.ax, f),
      right: Math.max(se.ax, f),
      top: Math.min(se.ay, w),
      bottom: Math.max(se.ay, w)
    };
    Ve(T), n.sweepMove(Ps(s, a, _, T, d.gap).map((L) => a[L]));
  }
  function Je(f) {
    if (Ae = !1, !Ze || f.button !== 0 || f.shiftKey) return;
    const { x: w, y: T } = De(f.clientX, f.clientY), D = Ps(s, a, _, { left: w, top: T, right: w, bottom: T }, d.gap);
    se = {
      ax: w,
      ay: T,
      cx: f.clientX,
      cy: f.clientY,
      index: D.length ? D[0] : null,
      live: !1
    }, window.addEventListener("pointermove", _t), window.addEventListener("pointerup", Be), window.addEventListener("pointercancel", Be);
  }
  function _t(f) {
    se && (se.cx = f.clientX, se.cy = f.clientY, !oe && (oe = requestAnimationFrame(() => {
      oe = 0, Xe();
    })));
  }
  function Be(f) {
    if (!se) return;
    window.removeEventListener("pointermove", _t), window.removeEventListener("pointerup", Be), window.removeEventListener("pointercancel", Be), cancelAnimationFrame(oe), oe = 0, se.cx = f.clientX, se.cy = f.clientY, Xe();
    const w = se.live;
    se = null, be && (be.hidden = !0), w && (Ae = !0, n.sweepEnd());
  }
  e.addEventListener("pointerdown", Je);
  function rt(f) {
    if (Ae) {
      Ae = !1;
      return;
    }
    const w = f.target.closest(".tile");
    if (!w || !e.contains(w)) return;
    const T = Number(w.dataset.index), L = a[T];
    L && n.activate && n.activate(L, f, w, T);
  }
  e.addEventListener("click", rt);
  function Ke(f) {
    const w = f.target.closest(".tile");
    if (!w || !n.menu) return;
    const T = Number(w.dataset.index);
    a[T] && n.menu(a[T], f, w, T);
  }
  e.addEventListener("contextmenu", Ke), window.addEventListener("scroll", Ee, { passive: !0 });
  let He = 0;
  const ft = new ResizeObserver(() => {
    clearTimeout(He), He = setTimeout(Me, 100);
  });
  ft.observe(e);
  const vt = new IntersectionObserver(
    (f) => {
      q && f.some((w) => w.isIntersecting) && me();
    },
    { rootMargin: "0px 0px " + Ls + "px 0px" }
  );
  return vt.observe(t), _ = Oe(), me(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      S++, p = !1;
      for (const [f, w] of Array.from(l)) z(f, w);
      a.length = 0, s.length = 0, c.length = 0, o = 0, m = d.lead, v = null, g = null, y = null, E = !1, e.style.height = "0px", window.scrollTo(0, 0), me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(f) {
      const w = typeof f == "number" ? f : null;
      w !== g && (g = w, H(), C({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (n.fill)
        for (const [f, w] of l) n.fill(w, a[f]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(f) {
      f !== u && (u = f, d = Ra[f], _ = Oe(), Ce());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(f) {
      f !== q && (q = f, clearTimeout(ne), f && (window.scrollTo(0, $), Me(), j(), pe() && me()));
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(f) {
      const w = (L) => L.id === f || L.m?.some((D) => D.id === f);
      let T = 0;
      for (; ; ) {
        for (; T < a.length; T++) if (w(a[T])) return T;
        if (E) return -1;
        const L = a.length;
        if (await me(), a.length === L) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(f) {
      const w = l.get(f);
      w && (w.classList.add("found"), setTimeout(() => w.classList.remove("found"), ad));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(f) {
      for (; f >= o && !E; ) {
        const D = o;
        if (await me(), o === D) break;
      }
      const w = s.find((D) => D.to > f);
      if (!w) return null;
      const T = Math.max(0, (window.innerHeight - w.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + w.top - T)), j();
      const L = l.get(f);
      return L ? { item: a[f], tile: L } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(f) {
      l.get(f)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(f) {
      Ze = f;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(f, w) {
      return a.slice(Math.min(f, w), Math.max(f, w) + 1);
    },
    // Re-bind one already-mounted item, for an override toggle that changed it.
    refresh(f) {
      for (const [w, T] of l)
        a[w] === f && n.fill && n.fill(T, f);
    },
    destroy() {
      S++, e.removeEventListener("click", rt), e.removeEventListener("contextmenu", Ke), clearTimeout(ne), e.removeEventListener("pointerdown", Je), window.removeEventListener("pointermove", _t), window.removeEventListener("pointerup", Be), window.removeEventListener("pointercancel", Be), window.removeEventListener("scroll", Ee), ft.disconnect(), vt.disconnect(), clearTimeout(He), cancelAnimationFrame(A), cancelAnimationFrame(oe), be?.remove();
    }
  };
}
function od(e) {
  try {
    const t = Uint8Array.from(atob(e), (z) => z.charCodeAt(0)), n = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (n & 63) / 63, l = (n >> 6 & 63) / 31.5 - 1, i = (n >> 12 & 63) / 31.5 - 1, c = (n >> 18 & 31) / 31, o = n >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, m = a >> 15, v = Math.max(3, m ? o ? 5 : 7 : a & 7), g = Math.max(3, m ? a & 7 : o ? 5 : 7);
    let y = o ? 6 : 5, E = 0;
    const p = (z, X, ue) => {
      const le = [];
      for (let ne = 0; ne < X; ne++)
        for (let ve = ne ? 0 : 1; ve * X < z * (X - ne); ve++) {
          const ce = t[y + (E >> 1)] >> ((E++ & 1) << 2) & 15;
          le.push((ce / 7.5 - 1) * ue);
        }
      return le;
    }, _ = p(v, g, c), S = p(3, 3, u * 1.25), A = p(3, 3, d * 1.25), C = v / g, q = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), $ = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), Y = document.createElement("canvas");
    Y.width = q, Y.height = $;
    const Z = Y.getContext("2d"), H = Z.createImageData(q, $), P = [], I = [];
    for (let z = 0, X = 0; z < $; z++)
      for (let ue = 0; ue < q; ue++, X += 4) {
        let le = s, ne = l, ve = i;
        for (let M = 0; M < v; M++) P[M] = Math.cos(Math.PI / q * (ue + 0.5) * M);
        for (let M = 0; M < g; M++) I[M] = Math.cos(Math.PI / $ * (z + 0.5) * M);
        for (let M = 0, Q = 0; M < g; M++)
          for (let W = M ? 0 : 1; W * g < v * (g - M); W++, Q++)
            le += _[Q] * P[W] * I[M] * 2;
        for (let M = 0, Q = 0; M < 3; M++)
          for (let W = M ? 0 : 1; W < 3 - M; W++, Q++) {
            const R = P[W] * I[M] * 2;
            ne += S[Q] * R, ve += A[Q] * R;
          }
        const ce = le - 2 / 3 * ne, ae = (3 * le - ce + ve) / 2, ie = ae - ve;
        H.data[X] = Math.max(0, Math.min(255, Math.round(255 * ae))), H.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * ie))), H.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * ce))), H.data[X + 3] = 255;
      }
    return Z.putImageData(H, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var cd = /* @__PURE__ */ F('<main><div class="sentinel"></div></main>');
function Is(e, t) {
  ut(t, !0);
  let n = V(t, "key", 3, ""), a = V(t, "total", 3, null), s = V(t, "triage", 3, !1), l = V(t, "look", 3, "plain"), i = V(t, "active", 3, !0), c = V(t, "excludedDirs", 19, () => []), o = V(t, "selecting", 3, !1), u = V(t, "selectedKeys", 19, () => []), d = V(t, "onActivate", 3, () => {
  }), m = V(t, "onMenu", 3, null), v = V(t, "onOverride", 3, async () => null), g = V(t, "onExcludeFolder", 3, () => {
  }), y = V(t, "onState", 3, () => {
  }), E = V(t, "onSweepStart", 3, () => {
  }), p = V(t, "onSweepMove", 3, () => {
  }), _ = V(t, "onSweepEnd", 3, () => {
  }), S = /* @__PURE__ */ J(null), A = /* @__PURE__ */ J(null), C = null, q = "";
  const $ = /* @__PURE__ */ K(() => new Set(u())), Y = { null: "exclude", exclude: "include", include: "clear" };
  function Z(R) {
    const j = R.toLowerCase().startsWith(Jn.toLowerCase()) ? R.slice(Jn.length + 1) : R;
    return j.length > 64 ? "…" + j.slice(-64) : j;
  }
  function H(R) {
    const j = document.createElement("div");
    j.className = "tile-path", R.appendChild(j);
    const pe = document.createElement("button");
    pe.className = "chip", pe.type = "button", R.appendChild(pe);
    const ge = document.createElement("button");
    ge.className = "dirchip", ge.type = "button", ge.textContent = "dir", R.appendChild(ge);
  }
  function P(R, j) {
    const pe = R.querySelector(".tile-path");
    pe && (pe.textContent = j.p ? Z(j.p) : "");
    const ge = R.querySelector(".dirchip");
    if (ge) {
      const Ne = xl(j.p ?? ""), Pe = Ne !== "" && Ha(c(), Ne);
      ge.hidden = Ne === "", ge.disabled = Pe, ge.dataset.state = Pe ? "exclude" : "none", ge.title = Pe ? `already excluded: ${Ne}` : `exclude everything under ${Ne}, subfolders included — one exclude rule at the end of the order`;
    }
    const me = R.querySelector(".chip");
    me && (me.dataset.state = j.o || "none", me.textContent = j.o === "exclude" ? "drop" : j.o === "include" ? "keep" : "·", me.title = j.o === "exclude" ? "overridden: excluded — click to keep" : j.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function I(R) {
    const j = document.createElement("span");
    j.className = "tick", R.appendChild(j);
  }
  function z(R, j) {
    R.dataset.selected = r($).has(Wa(j)) ? "on" : "off";
  }
  cn(() => (C = id(r(S), r(A), {
    fetchPage: (R) => t.fetchPage(R),
    thumbHash: od,
    extend: s() ? H : I,
    fill: s() ? P : z,
    look: mt(() => l()),
    menu: m() ? (R, j, pe, ge) => {
      j.preventDefault(), m()(R, pe, ge, j.clientX, j.clientY);
    } : null,
    onState: (R) => y()(R),
    sweepStart: (R, j) => E()(R, j),
    sweepMove: (R) => p()(R),
    sweepEnd: () => _()(),
    activate: async (R, j, pe, ge) => {
      if (j.target.closest(".dirchip")) {
        g()(R);
        return;
      }
      if (!j.target.closest(".chip")) {
        d()(R, pe, ge, j.shiftKey);
        return;
      }
      const me = Y[R.o ?? "null"];
      R.o = await v()(R, me), P(pe, R);
    }
  }), q = n(), C.setSweeping(o()), C.setActive(i()), () => C?.destroy())), ct(() => {
    C?.setSweeping(o());
  }), ct(() => {
    const R = n(), j = a(), pe = i(), ge = l();
    C && (C.setActive(pe), pe && (C.setLook(ge), R !== q && (q = R, C.reset()), j !== null && C.setTotal(j)));
  });
  function X(R) {
    return C?.walkTo(R);
  }
  function ue(R) {
    C?.focus(R);
  }
  async function le(R) {
    return await C?.indexOf(R) ?? -1;
  }
  function ne(R) {
    C?.flash(R);
  }
  function ve(R, j) {
    return C?.itemsBetween(R, j) ?? [];
  }
  let ce = "";
  ct(() => {
    const R = c().join(`
`);
    !C || R === ce || (ce = R, C.refill());
  });
  let ae = null;
  ct(() => {
    const R = u();
    !C || R === ae || (ae = R, C.refill());
  });
  var ie = { walkTo: X, focusTile: ue, indexOf: le, flash: ne, itemsBetween: ve }, M = cd();
  let Q;
  var W = h(M);
  return xn(W, (R) => k(A, R), () => r(A)), xn(M, (R) => k(S, R), () => r(S)), U(() => {
    Q = Te(M, 1, "canvas", null, Q, { selecting: o() }), he(M, "hidden", !i());
  }), O(e, M), dt(ie);
}
var ud = /* @__PURE__ */ F('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), dd = /* @__PURE__ */ F('<th class="num svelte-1v3p82v"> </th>'), fd = /* @__PURE__ */ F('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), vd = /* @__PURE__ */ F('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), hd = /* @__PURE__ */ F('<td class="num svelte-1v3p82v"> </td>'), pd = /* @__PURE__ */ F('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), gd = /* @__PURE__ */ F('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function _d(e, t) {
  ut(t, !0);
  let n = V(t, "rows", 19, () => []), a = V(t, "rules", 19, () => []), s = V(t, "root", 3, null), l = V(t, "picked", 3, null), i = V(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ K(() => t.screen.rule !== !1);
  function o(E) {
    return t.screen.label ? t.screen.label(E) : E.key;
  }
  const u = /* @__PURE__ */ K(() => new Map(n().map((E) => [
    E.key,
    t.screen.rule === !1 ? null : kl(a(), t.screen.toRule(E, s()))
  ]))), d = { exclude: "✕", include: "✓" }, m = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var v = ml(), g = at(v);
  {
    var y = (E) => {
      var p = gd(), _ = h(p), S = h(_), A = h(S);
      {
        var C = (P) => {
          var I = ud();
          O(P, I);
        };
        re(A, (P) => {
          r(c) && P(C);
        });
      }
      var q = b(A), $ = h(q), Y = b(q, 3);
      {
        var Z = (P) => {
          var I = dd(), z = h(I);
          U(() => N(z, t.screen.heading[1])), O(P, I);
        };
        re(Y, (P) => {
          t.screen.heading[1] && P(Z);
        });
      }
      var H = b(_);
      Qe(H, 23, n, (P) => P.key, (P, I, z) => {
        const X = /* @__PURE__ */ K(() => r(u).get(r(I).key));
        var ue = pd();
        let le;
        var ne = h(ue);
        {
          var ve = (Ee) => {
            const Ce = /* @__PURE__ */ K(() => i().has(r(I).key));
            var Oe = fd(), Me = h(Oe);
            let Ze;
            var se = h(Me);
            U(
              (oe) => {
                Ze = Te(Me, 1, "tick svelte-1v3p82v", null, Ze, { on: r(Ce) }), he(Me, "aria-checked", r(Ce)), he(Me, "aria-label", `select ${oe ?? ""}`), N(se, r(Ce) ? "✓" : "");
              },
              [() => o(r(I))]
            ), ee("click", Me, (oe) => {
              oe.stopPropagation(), t.oncheck(r(I), r(z), oe.shiftKey);
            }), O(Ee, Oe);
          };
          re(ne, (Ee) => {
            r(c) && Ee(ve);
          });
        }
        var ce = b(ne), ae = h(ce);
        let ie;
        var M = h(ae), Q = b(ae), W = b(Q);
        {
          var R = (Ee) => {
            var Ce = vd();
            O(Ee, Ce);
          };
          re(W, (Ee) => {
            r(I).scope === "whole inventory" && Ee(R);
          });
        }
        var j = b(ce), pe = h(j), ge = b(j), me = h(ge), Ne = b(ge);
        {
          var Pe = (Ee) => {
            var Ce = hd(), Oe = h(Ce);
            U(() => N(Oe, r(I).detail ?? "")), O(Ee, Ce);
          };
          re(Ne, (Ee) => {
            t.screen.heading[1] && Ee(Pe);
          });
        }
        U(
          (Ee, Ce, Oe) => {
            le = Te(ue, 1, "svelte-1v3p82v", null, le, {
              picked: l() === r(I).key,
              clickable: t.screen.sheet !== !1
            }), ie = Te(ae, 1, "mark svelte-1v3p82v", null, ie, {
              exclude: r(X) === "exclude",
              include: r(X) === "include"
            }), he(ae, "title", m[r(X)] ?? ""), N(M, d[r(X)] ?? ""), N(Q, `${Ee ?? ""} `), N(pe, Ce), N(me, Oe);
          },
          [
            () => o(r(I)),
            () => ze(r(I).paths),
            () => Ht(r(I).bytes)
          ]
        ), ee("click", ue, () => t.onpick(r(I))), O(P, ue);
      }), U(() => N($, t.screen.heading[0] ?? "")), O(E, p);
    };
    re(g, (E) => {
      n().length && E(y);
    });
  }
  O(e, v), dt();
}
yt(["click"]);
var bd = /* @__PURE__ */ F('<button class="twisty svelte-pucy57"> </button>'), md = /* @__PURE__ */ F('<span class="twisty leaf svelte-pucy57">·</span>'), wd = /* @__PURE__ */ F('<span class="name root svelte-pucy57"> </span>'), yd = /* @__PURE__ */ F('<button class="name svelte-pucy57"> </button>'), xd = /* @__PURE__ */ F('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), kd = /* @__PURE__ */ F('<div class="note svelte-pucy57"> </div>'), Sd = /* @__PURE__ */ F('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Ed = /* @__PURE__ */ F('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Td = /* @__PURE__ */ F('<div class="tree svelte-pucy57"></div>');
function Md(e, t) {
  ut(t, !0);
  let n = V(t, "version", 3, 0), a = V(t, "excludedDirs", 19, () => []), s = V(t, "picked", 3, null), l = V(t, "busy", 3, !1), i = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Set()));
  async function d(p) {
    k(o, new Set(r(o)).add(p), !0);
    const _ = await t.onload(p), S = new Map(r(i)), A = new Set(r(u));
    _ ? (S.set(p, _), A.delete(p)) : A.add(p), k(i, S, !0), k(u, A, !0), k(o, new Set([...r(o)].filter((C) => C !== p)), !0);
  }
  function m(p) {
    if (r(c).has(p)) {
      k(c, new Set([...r(c)].filter((_) => _ !== p)), !0);
      return;
    }
    k(c, new Set(r(c)).add(p), !0), r(i).has(p) || d(p);
  }
  let v = -1;
  ct(() => {
    const p = n();
    if (p !== v) {
      v = p, r(c).has(t.root) || k(c, new Set(r(c)).add(t.root), !0);
      for (const _ of r(c)) d(_);
    }
  });
  const g = /* @__PURE__ */ K(() => {
    const p = [], _ = (q, $, Y, Z, H, P) => {
      const I = r(i).get(q), z = r(c).has(q);
      if (p.push({
        key: q,
        name: $,
        depth: Y,
        paths: Z,
        bytes: H,
        deeper: P,
        expanded: z,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: r(o).has(q),
        failed: r(u).has(q),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ha(a(), q)
      }), !(!z || !I))
        for (const X of I.children)
          _(X.path, X.name, Y + 1, X.paths, X.bytes, X.deeper);
    }, S = r(i).get(t.root), A = S ? S.children.reduce((q, $) => q + $.paths, 0) + S.here.paths : 0, C = S ? S.children.reduce((q, $) => q + $.bytes, 0) + S.here.bytes : 0;
    return _(t.root, t.root, 0, A, C, !0), p;
  }), y = 8;
  var E = Td();
  Qe(E, 21, () => r(g), (p) => p.key, (p, _) => {
    var S = Ed(), A = at(S);
    let C;
    var q = h(A);
    let $;
    var Y = b(q, 2);
    {
      var Z = (W) => {
        var R = bd(), j = h(R);
        U(() => {
          he(R, "aria-expanded", r(_).expanded), he(R, "aria-label", `${r(_).expanded ? "collapse" : "expand"} ${r(_).name ?? ""}`), he(R, "title", r(_).expanded ? "collapse" : "expand"), N(j, r(_).loading ? "·" : r(_).expanded ? "▾" : "▸");
        }), ee("click", R, () => m(r(_).key)), O(W, R);
      }, H = (W) => {
        var R = md();
        O(W, R);
      };
      re(Y, (W) => {
        r(_).deeper ? W(Z) : W(H, -1);
      });
    }
    var P = b(Y, 2);
    {
      var I = (W) => {
        var R = wd(), j = h(R);
        U(() => N(j, r(_).key)), O(W, R);
      }, z = (W) => {
        var R = yd(), j = h(R);
        U(() => {
          he(R, "title", `Show every kept file under ${r(_).key ?? ""}`), N(j, r(_).name);
        }), ee("click", R, () => t.onpick(r(_))), O(W, R);
      };
      re(P, (W) => {
        r(_).depth === 0 ? W(I) : W(z, -1);
      });
    }
    var X = b(P, 2), ue = h(X), le = b(X, 2), ne = h(le), ve = b(le, 2), ce = b(A, 2);
    {
      var ae = (W) => {
        var R = xd();
        let j;
        U((pe) => j = Nt(R, "", j, pe), [
          () => ({
            "padding-left": `${Math.min(r(_).depth, y) * 11 + 18}px`
          })
        ]), O(W, R);
      }, ie = (W) => {
        var R = kd();
        let j;
        var pe = h(R);
        U(
          (ge, me, Ne) => {
            j = Nt(R, "", j, ge), N(pe, `${me ?? ""} directly here · ${Ne ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(r(_).depth, y) * 11 + 18}px`
            }),
            () => ze(r(_).here.paths),
            () => Ht(r(_).here.bytes)
          ]
        ), O(W, R);
      };
      re(ce, (W) => {
        r(_).expanded && r(_).failed ? W(ae) : r(_).expanded && r(_).here && r(_).here.paths > 0 && W(ie, 1);
      });
    }
    var M = b(ce, 2);
    {
      var Q = (W) => {
        var R = Sd();
        let j;
        U((pe) => j = Nt(R, "", j, pe), [
          () => ({
            "padding-left": `${Math.min(r(_).depth, y) * 11 + 18}px`
          })
        ]), O(W, R);
      };
      re(M, (W) => {
        r(_).truncated && W(Q);
      });
    }
    U(
      (W, R, j) => {
        C = Te(A, 1, "row svelte-pucy57", null, C, {
          picked: s() === r(_).key,
          gone: r(_).excluded
        }), $ = Nt(q, "", $, W), N(ue, R), N(ne, j), ve.disabled = l() || r(_).excluded || r(_).depth === 0, he(ve, "title", r(_).depth === 0 ? "The library root is not excludable from here." : r(_).excluded ? "already excluded" : `Exclude everything under ${r(_).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(r(_).depth, y) * 11}px` }),
        () => ze(r(_).paths),
        () => Ht(r(_).bytes)
      ]
    ), ee("click", ve, () => t.onexclude(r(_))), O(p, S);
  }), O(e, E), dt();
}
yt(["click"]);
var Ad = /* @__PURE__ */ F('<button title="Back to its default">↺</button>'), Rd = /* @__PURE__ */ F('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Pd = /* @__PURE__ */ F('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Cd = /* @__PURE__ */ F('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Od = /* @__PURE__ */ F('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Ld = /* @__PURE__ */ F('<li><code class="svelte-1hh0fwb"> </code> </li>'), Nd = /* @__PURE__ */ F(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Id = /* @__PURE__ */ F('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Fd(e, t) {
  ut(t, !0);
  const n = "photos.glass", a = [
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
        ["headerSide", "Sides", 0, (z) => Math.floor(z / 2), 1],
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
  let c = /* @__PURE__ */ J(qe(dc())), o = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(qe(Al())), m = /* @__PURE__ */ J(qe(window.innerWidth));
  const v = (z) => r(d) === "light" ? z.light : z.dark, g = (z) => z in kn ? kn : an, y = (z) => `rgba(${z.r}, ${z.g}, ${z.b}, ${z.a})`, E = /* @__PURE__ */ K(() => JSON.stringify(r(c), null, 2));
  cn(() => {
    const z = localStorage.getItem(n);
    if (z)
      try {
        k(c, la(JSON.parse(z)), !0);
        return;
      } catch {
      }
    Ua();
  });
  function p(z) {
    k(c, la({ ...r(c), ...z }), !0), localStorage.setItem(n, JSON.stringify(r(c))), k(u, !1);
  }
  function _(z) {
    k(c, la(z), !0), localStorage.setItem(n, JSON.stringify(r(c))), k(u, !1);
  }
  function S(z) {
    p({ [z]: g(z)[z] });
  }
  function A() {
    k(d, Rl(r(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(r(E)), k(u, !0);
  }
  var q = Id();
  let $;
  var Y = h(q), Z = b(h(Y), 4), H = h(Z), P = b(Y, 2);
  {
    var I = (z) => {
      var X = Nd();
      {
        const Me = (se, oe = Xt, be = Xt, Ae = Xt) => {
          var De = Ad();
          let Ve;
          U(() => {
            Ve = Te(De, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !be() }), he(De, "aria-label", `Reset ${oe() ?? ""}`);
          }), ee("click", De, function(...Xe) {
            Ae()?.apply(this, Xe);
          }), O(se, De);
        };
        var ue = b(h(X), 2);
        Qe(ue, 17, () => a, nn, (se, oe) => {
          var be = Pd(), Ae = h(be), De = h(Ae), Ve = b(Ae, 2), Xe = h(Ve), Je = b(Ve, 2);
          Qe(Je, 17, () => r(oe).rows, nn, (_t, Be) => {
            var rt = /* @__PURE__ */ K(() => Zr(r(Be), 5));
            let Ke = () => r(rt)[0], He = () => r(rt)[1], ft = () => r(rt)[2], vt = () => r(rt)[3], f = () => r(rt)[4];
            const w = /* @__PURE__ */ K(() => r(c)[Ke()] !== g(Ke())[Ke()]), T = /* @__PURE__ */ K(() => typeof vt() == "function" ? vt()(r(m)) : vt());
            var L = Rd();
            let D;
            var G = h(L), te = h(G), de = b(G, 2), _e = b(de, 2), je = b(_e, 2);
            Me(je, He, () => r(w), () => () => S(Ke())), U(() => {
              D = Te(L, 1, "row svelte-1hh0fwb", null, D, { moved: r(w) }), N(te, He()), he(de, "min", ft()), he(de, "max", r(T)), he(de, "step", f()), he(de, "aria-label", He()), Hn(de, r(c)[Ke()]), he(_e, "min", ft()), he(_e, "max", r(T)), he(_e, "step", f()), he(_e, "aria-label", `${He() ?? ""} value`), Hn(_e, r(c)[Ke()]);
            }), ee("input", de, (xe) => p({ [Ke()]: Number(xe.currentTarget.value) })), ee("input", _e, (xe) => p({ [Ke()]: Number(xe.currentTarget.value) })), O(_t, L);
          }), U(() => {
            N(De, r(oe).title), N(Xe, r(oe).note);
          }), O(se, be);
        });
        var le = b(ue, 2), ne = h(le), ve = b(le, 2), ce = h(ve), ae = b(ve, 2);
        Qe(ae, 17, () => uc, nn, (se, oe) => {
          const be = /* @__PURE__ */ K(() => v(r(oe))), Ae = /* @__PURE__ */ K(() => r(c)[r(be)]), De = /* @__PURE__ */ K(() => r(oe).base[r(be)]);
          var Ve = Od(), Xe = h(Ve), Je = h(Xe), _t = b(Je), Be = h(_t), rt = b(Xe, 2), Ke = h(rt), He = b(rt, 2);
          Qe(He, 17, () => l, nn, (w, T) => {
            var L = /* @__PURE__ */ K(() => Zr(r(T), 3));
            let D = () => r(L)[0], G = () => r(L)[1], te = () => r(L)[2];
            const de = /* @__PURE__ */ K(() => r(Ae)[D()] !== r(De)[D()]);
            var _e = Cd();
            let je;
            var xe = h(_e), Se = h(xe), Le = b(xe, 2), Ie = b(Le, 2), Fe = b(Ie, 2);
            Me(Fe, G, () => r(de), () => () => p({
              [r(be)]: { ...r(Ae), [D()]: r(De)[D()] }
            })), U(() => {
              je = Te(_e, 1, "row svelte-1hh0fwb", null, je, { moved: r(de) }), N(Se, G()), he(Le, "max", te()), he(Le, "step", te() === 1 ? 0.01 : 1), he(Le, "aria-label", `${r(d) ?? ""} ${s[r(oe).dark].title ?? ""} ${G() ?? ""}`), Hn(Le, r(Ae)[D()]), he(Ie, "max", te()), he(Ie, "step", te() === 1 ? 0.01 : 1), he(Ie, "aria-label", `${r(d) ?? ""} ${s[r(oe).dark].title ?? ""} ${G() ?? ""} value`), Hn(Ie, r(Ae)[D()]);
            }), ee("input", Le, (Re) => p({
              [r(be)]: {
                ...r(Ae),
                [D()]: Number(Re.currentTarget.value)
              }
            })), ee("input", Ie, (Re) => p({
              [r(be)]: {
                ...r(Ae),
                [D()]: Number(Re.currentTarget.value)
              }
            })), O(w, _e);
          });
          var ft = b(He, 2);
          let vt;
          var f = h(ft);
          U(
            (w, T) => {
              N(Je, `${s[r(oe).dark].title ?? ""} `), N(Be, r(d)), N(Ke, s[r(oe).dark].note), vt = Nt(ft, "", vt, w), N(f, T);
            },
            [
              () => ({ background: y(r(Ae)) }),
              () => y(r(Ae))
            ]
          ), O(se, Ve);
        });
        var ie = b(ae, 2), M = b(h(ie), 4);
        let Ze;
        var Q = h(M), W = h(Q), R = b(Q, 2);
        Me(R, () => "Blur at the edge", () => r(c).blurEdge !== kn.blurEdge, () => () => S("blurEdge"));
        var j = b(ie, 2), pe = b(h(j), 4);
        Qe(pe, 21, () => i, nn, (se, oe) => {
          var be = /* @__PURE__ */ K(() => Zr(r(oe), 2));
          let Ae = () => r(be)[0], De = () => r(be)[1];
          var Ve = Ld(), Xe = h(Ve), Je = h(Xe), _t = b(Xe);
          U(() => {
            N(Je, Ae()), N(_t, ` — ${De() ?? ""}`);
          }), O(se, Ve);
        });
        var ge = b(j, 2), me = b(h(ge), 4), Ne = h(me), Pe = b(Ne, 2), Ee = b(Pe, 2), Ce = h(Ee), Oe = b(me, 2);
        U(() => {
          N(ne, `The five colours below are per theme, and you are editing the ${r(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ce, `Edit the ${r(d) === "dark" ? "light" : "dark"} colours`), Ze = Te(M, 1, "row toggle svelte-1hh0fwb", null, Ze, { moved: r(c).blurEdge !== kn.blurEdge }), Wo(W, r(c).blurEdge), N(Ce, r(u) ? "Copied" : "Copy"), Hn(Oe, r(E));
        }), ee("click", ve, A), ee("change", W, (se) => p({ blurEdge: se.currentTarget.checked })), ee("click", Ne, () => _(an)), ee("click", Pe, () => _(kn)), ee("click", Ee, C);
      }
      O(z, X);
    };
    re(P, (z) => {
      r(o) && z(I);
    });
  }
  U(() => {
    $ = Te(q, 1, "tuner svelte-1hh0fwb", null, $, { folded: !r(o) }), he(Z, "title", r(o) ? "Fold away" : "Open"), N(H, r(o) ? "–" : "+");
  }), Xo("innerWidth", (z) => k(m, z, !0)), ee("click", Z, () => k(o, !r(o))), O(e, q), dt();
}
yt(["click", "input", "change"]);
function fa(e, t, n, a) {
  const s = e + t;
  return s < 0 || s >= n && a ? null : s;
}
var zd = /* @__PURE__ */ F('<button><span class="n svelte-1n46o8q"> </span> </button>'), Dd = /* @__PURE__ */ F('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), qd = /* @__PURE__ */ F('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), jd = /* @__PURE__ */ F('<div class="muted pad svelte-1n46o8q">loading…</div>'), Bd = /* @__PURE__ */ F('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Hd = /* @__PURE__ */ F('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Ud = /* @__PURE__ */ F('<p class="blurb"> </p>'), Yd = /* @__PURE__ */ F('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), Wd = /* @__PURE__ */ F('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), Gd = /* @__PURE__ */ F('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), Kd = /* @__PURE__ */ F('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Vd = /* @__PURE__ */ F("<div> </div>"), Xd = /* @__PURE__ */ F('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function Jd(e, t) {
  ut(t, !0);
  const n = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ J(qe([])), c = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(qe(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), v = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), _ = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(qe({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), A = /* @__PURE__ */ J(null), C = /* @__PURE__ */ J(0), q = /* @__PURE__ */ J(null), $ = /* @__PURE__ */ J(qe({})), Y = /* @__PURE__ */ J("newest"), Z = /* @__PURE__ */ J(qe(Dc())), H = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(qe({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const ue = /* @__PURE__ */ K(() => r(I) ? r(z) : r(P)), le = /* @__PURE__ */ K(() => r(I) ? r(X) : r(S));
  let ne = /* @__PURE__ */ J(null), ve = /* @__PURE__ */ J(!1), ce = /* @__PURE__ */ J(qe([])), ae = /* @__PURE__ */ J(null), ie = null;
  const M = /* @__PURE__ */ K(() => ks[r(s)]), Q = /* @__PURE__ */ K(() => r(M).table !== !1), W = /* @__PURE__ */ K(() => r(Q) || r(M).tree === !0), R = /* @__PURE__ */ K(() => r(M).sheet !== !1 && (r(o) !== null || !r(W))), j = /* @__PURE__ */ K(() => ({
    sort: r(Y),
    ...As(r(Z)),
    ...Object.fromEntries(Object.entries(r($)).filter(([, x]) => x.length > 0))
  })), pe = /* @__PURE__ */ K(() => r($).kind?.length ? { kind: r($).kind } : {}), ge = /* @__PURE__ */ K(() => ({
    sort: "oldest",
    day: r(I)?.day,
    ...As(r(Z)),
    ...r(pe)
  })), me = /* @__PURE__ */ K(() => r(Z).on ? r(Z).look : "plain"), Ne = /* @__PURE__ */ K(() => r(ce).map((x) => x.key)), Pe = /* @__PURE__ */ K(() => Ju(r(ce))), Ee = /* @__PURE__ */ K(() => Cl(r(Z)));
  ct(() => {
    r(Ee), mt(() => {
      k(ce, [], !0);
    });
  }), ct(() => {
    r(j), mt(() => {
      k(ae, null);
    });
  });
  const Ce = /* @__PURE__ */ K(() => r(a) === "grid" ? `grid:${JSON.stringify(r(j))}` : `triage:${r(s)}:${JSON.stringify(r(o))}`), Oe = /* @__PURE__ */ K(() => r(M).rule === !1 || r(u).size === 0 ? [] : r(i).filter((x) => r(u).has(x.key)).map((x) => r(M).toRule(x, r(l))).filter((x) => x && kl(r(m)?.rules ?? [], x) !== "exclude")), Me = /* @__PURE__ */ K(() => (r(m)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ze = Qo();
  function se(x) {
    k(A, String(x), !0);
  }
  async function oe(x) {
    try {
      return k(A, null), await x();
    } catch (B) {
      return se(B), null;
    }
  }
  const be = Zo(
    () => {
      k(E, !0), oe(async () => {
        const x = r(o)?.at === "end" || r(o)?.at === void 0 ? void 0 : 0, { stale: B, value: fe } = await Ze(() => Ye.counts(r(o), x));
        B || k(m, fe, !0);
      }).finally(() => {
        k(E, !1);
      });
    },
    220
  );
  async function Ae() {
    k(v, "loading");
    const x = await oe(() => Ye.files());
    k(v, x, !0), k(y, !1), k(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function De(x = !1) {
    if (r(a) !== "triage" || !r(Q)) {
      k(i, [], !0);
      return;
    }
    k(_, !0);
    const B = r(M).name === "source_folder" && r(l) ? { root: r(l) } : {};
    x && (B.live = "1");
    const fe = await oe(() => Ye.screen(r(M).name, B));
    k(i, fe?.rows ?? [], !0), k(_, !1);
  }
  let Ve = !1;
  ct(() => {
    r(s), r(a), mt(() => {
      k(c, null), k(o, null), k(l, null), Be(), r(a) === "triage" && (De(), be.now(), Ve || (Ve = !0, Ae()));
    });
  }), ct(() => {
    r(l), mt(() => {
      r(a) === "triage" && (Be(), De());
    });
  }), cn(() => {
    oe(async () => {
      k(q, await Ye.facets(), !0);
    });
  }), ct(() => {
    if (!r(q)) return;
    const x = r(q).stacking?.levels ?? [];
    mt(() => {
      const B = qc(r(Z), x);
      B !== r(Z) && k(Z, Ms(B), !0);
    });
  });
  function Xe(x, B) {
    k($, { ...r($), [x]: B }, !0);
  }
  function Je(x) {
    if (r(M).sheet !== !1) {
      if (r(M).drill && !r(l)) {
        k(c, x.key, !0), k(
          o,
          {
            ...r(M).toRule(x, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), k(l, x.key, !0);
        return;
      }
      k(c, x.key, !0), k(
        o,
        {
          ...r(M).toRule(x, r(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function _t(x, B, fe) {
    const $e = new Set(r(u)), ot = !$e.has(x.key), qt = fe && r(d) !== null ? r(i).findIndex((jt) => jt.key === r(d)) : -1, [fn, Kt] = qt < 0 ? [B, B] : qt < B ? [qt, B] : [B, qt];
    for (let jt = fn; jt <= Kt; jt++)
      ot ? $e.add(r(i)[jt].key) : $e.delete(r(i)[jt].key);
    k(u, $e, !0), k(d, x.key, !0);
  }
  function Be() {
    k(u, /* @__PURE__ */ new Set(), !0), k(d, null);
  }
  function rt(x) {
    k(o, x, !0), k(
      c,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ke(x = !1) {
    k(o, null), k(c, null), x && k(l, null), be.now();
  }
  async function He() {
    k(
      y,
      !0
      // the distinct-content number now says so on its face
    ), co(C), await De(), be.now();
  }
  async function ft() {
    if (!r(o)) return;
    k(p, !0);
    const x = r(o).at === "end" ? void 0 : 0, B = await oe(() => Ye.addRule(
      {
        column: r(o).column,
        op: r(o).op,
        value: r(o).value,
        decision: r(o).decision ?? "exclude",
        note: `screen ${r(M).id} ${r(M).title}`
      },
      x
    ));
    k(p, !1), B && (k(o, null), k(c, null), await He());
  }
  async function vt() {
    const x = r(Oe);
    if (!x.length) {
      Be();
      return;
    }
    k(p, !0);
    for (const B of x)
      if (!await oe(() => Ye.addRule({
        column: B.column,
        op: B.op,
        value: B.value,
        decision: "exclude",
        note: `screen ${r(M).id} ${r(M).title}`
      }))) break;
    k(p, !1), Be(), k(o, null), k(c, null), await He();
  }
  async function f(x) {
    if (!x || Ha(r(Me), x)) return;
    k(p, !0);
    const B = await oe(() => Ye.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${r(M).id} ${r(M).title}`
    }));
    k(p, !1), B && await He();
  }
  const w = (x) => f(xl(x.p ?? "")), T = (x) => f(x.key);
  async function L(x) {
    k(p, !0), await oe(() => Ye.deleteRule(x.id)), k(p, !1), await He();
  }
  async function D(x, B) {
    k(p, !0), await oe(() => Ye.moveRule(x.id, B)), k(p, !1), await He();
  }
  async function G() {
    await oe(async () => {
      k(q, await Ye.facets(), !0);
    });
  }
  async function te(x, B) {
    const fe = await oe(() => Ye.override(x.s, B));
    return fe ? (k(y, !0), be(), fe.decision) : x.o ?? null;
  }
  async function de(x) {
    if (r(a) !== "grid") return Ye.page(r(o), x);
    const B = r(Ce), fe = await Ye.photos({ limit: 500, ...r(j), ...x || {} });
    return r(ce).length && B === r(Ce) && k(ce, Ku(r(ce), fe.photos.map(kr)), !0), fe;
  }
  const _e = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function je(x, B, fe, $e = !1) {
    if (r(a) === "grid") {
      if (r(ve) && !r(I)) {
        if ($e && r(ae) !== null) {
          const ot = r(P)?.itemsBetween(r(ae), fe) ?? [];
          k(ce, Os(r(ce), ot.map(kr), !Se(x)), !0);
        } else
          k(ce, Xu(r(ce), kr(x)), !0);
        k(ae, fe, !0);
        return;
      }
      xe(x, B, fe);
      return;
    }
    oe(() => Ye.revealOrigin(x.id));
  }
  function xe(x, B, fe) {
    k(
      H,
      {
        frames: _e(x),
        cover: x.id,
        origin: sd(B),
        prints: ld(B),
        at: fe
      },
      !0
    );
  }
  const Se = (x) => r(ce).some((B) => B.key === Wa(x));
  function Le(x, B) {
    ie = {
      from: r(ce),
      adding: x === null || !Se(x)
    }, B !== null && k(ae, B, !0);
  }
  function Ie(x) {
    k(ce, Os(ie.from, x.map(kr), ie.adding), !0);
  }
  function Fe() {
    ie = null;
  }
  function Re() {
    k(ce, [], !0), k(ae, null);
  }
  const it = /* @__PURE__ */ K(() => r(H) !== null && fa(r(H).at, -1, r(le).count, r(le).exhausted) !== null), ht = /* @__PURE__ */ K(() => r(H) !== null && fa(r(H).at, 1, r(le).count, r(le).exhausted) !== null), Wr = 120;
  let Gr = !1, Ga = 0;
  async function Ol(x, B = !1) {
    const fe = performance.now();
    if (!r(H) || Gr || B && fe - Ga < Wr) return;
    const $e = fa(r(H).at, x, r(le).count, r(le).exhausted);
    if ($e !== null) {
      Ga = fe, Gr = !0;
      try {
        const ot = await r(ue)?.walkTo($e);
        if (!ot || !r(H)) return;
        xe(ot.item, ot.tile, $e);
      } finally {
        Gr = !1;
      }
    }
  }
  async function Ll() {
    const x = r(H)?.at ?? null;
    k(H, null), await wa(), x !== null && r(ue)?.focusTile(x);
  }
  function Ka(x) {
    oe(() => Ye.revealPhoto(x.id));
  }
  function Va(x, B, fe, $e, ot) {
    k(ne, { item: x, tile: B, at: fe, x: $e, y: ot }, !0);
  }
  function Nl({ item: x, tile: B, at: fe }) {
    return [
      { label: "Open", run: () => xe(x, B, fe) },
      ...r(I) ? [] : [{ label: "Same day", run: () => Xa(x.id, fe) }],
      { label: "Show in folder", run: () => Ka(x) }
    ];
  }
  const Il = (x) => Ye.day({ photo: x, ...r(pe) }).catch(() => null), Kr = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function Vr(x) {
    const B = await oe(() => Ye.day({ ...x, ...r(pe) }));
    return B && !B.day && se("That photo has no date, so it is not in any day."), B?.day ? B : null;
  }
  let gr = null;
  async function Xa(x, B) {
    const fe = await Vr({ photo: x });
    !fe || r(I) || (k(H, null), gr = B, history.pushState({ photo: x, entered: !0 }, "", Kr(fe.day)), k(I, { ...fe, photo: x }, !0));
  }
  async function Fl(x) {
    const B = await Vr({ day: x });
    !B || !r(I) || (history.replaceState({ ...history.state, photo: null }, "", Kr(B.day)), k(I, { ...B, photo: null }, !0));
  }
  function zl() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Kr(null)), Ja();
  }
  async function Ja() {
    k(H, null), k(ne, null), r(I) && (k(I, null), await wa(), gr !== null && r(P)?.flash(gr), gr = null);
  }
  async function $a() {
    const x = new URLSearchParams(location.search).get("day"), B = x ? await Vr({ day: x }) : null;
    if (!B) {
      Ja();
      return;
    }
    k(H, null), k(ne, null), k(I, { ...B, photo: history.state?.photo ?? null }, !0);
  }
  cn($a), ct(() => {
    const x = r(I)?.photo, B = r(z);
    !x || !B || mt(async () => {
      const fe = await B.indexOf(x);
      fe < 0 || r(I)?.photo !== x || (await B.walkTo(fe), B.flash(fe));
    });
  });
  const Dl = (x) => Ye.photos({ limit: 500, ...r(ge), ...x || {} });
  function ql() {
    oe(() => navigator.clipboard.writeText(Qu(
      {
        stacking: r(Z),
        sort: r(Y),
        filters: r($)
      },
      r(ce)
    )));
  }
  var Qa = Xd();
  At("popstate", Et, $a);
  var Za = at(Qa);
  {
    var jl = (x) => {
      ou(x, {
        get facets() {
          return r(q);
        },
        get filters() {
          return r($);
        },
        get sort() {
          return r(Y);
        },
        get stacking() {
          return r(Z);
        },
        get total() {
          return r(le).total;
        },
        get tiles() {
          return r(le).tiles;
        },
        get loading() {
          return r(le).loading;
        },
        get day() {
          return r(I);
        },
        onday: Fl,
        onleaveday: zl,
        get selecting() {
          return r(ve);
        },
        get selectedTally() {
          return r(Pe);
        },
        onfilter: Xe,
        onsort: (B) => k(Y, B, !0),
        onstack: (B) => k(Z, Ms(B), !0),
        onclear: () => k($, {}, !0),
        onselecting: (B) => k(ve, B, !0),
        onshare: ql,
        ondeselect: Re,
        ontriage: () => k(a, "triage")
      });
    };
    re(Za, (x) => {
      r(a) === "grid" && x(jl);
    });
  }
  var es = b(Za, 2);
  {
    var Bl = (x) => {
      Fd(x, {});
    };
    re(es, (x) => {
      n && x(Bl);
    });
  }
  var Xr = b(es, 2);
  let ts;
  var ns = h(Xr);
  {
    var Hl = (x) => {
      var B = Hd(), fe = h(B), $e = h(fe), ot = b(fe, 2);
      Qe(ot, 21, () => ks, nn, (xt, Bt, vn) => {
        var hn = zd();
        let Fn;
        var zn = h(hn), Ue = h(zn), kt = b(zn, 1, !0);
        U(() => {
          Fn = Te(hn, 1, "nav svelte-1n46o8q", null, Fn, { on: vn === r(s) }), N(Ue, r(Bt).id), N(kt, r(Bt).title);
        }), ee("click", hn, () => k(s, vn, !0)), O(xt, hn);
      });
      var qt = b(ot, 2);
      {
        var fn = (xt) => {
          var Bt = Bd(), vn = at(Bt), hn = h(vn);
          {
            var Fn = (pt) => {
              var bt = Dd(), Dn = at(bt), Qn = /* @__PURE__ */ K(() => Ke.bind(null, !0)), Jr = b(Dn, 2), $r = h(Jr);
              U(() => N($r, `inside ${r(l) ?? ""}`)), ee("click", Dn, function(...Qr) {
                r(Qn)?.apply(this, Qr);
              }), O(pt, bt);
            }, zn = (pt) => {
              var bt = qd(), Dn = h(bt);
              U(() => N(Dn, r(M).relive)), ee("click", bt, () => De(!0)), O(pt, bt);
            };
            re(hn, (pt) => {
              r(M).drill && r(l) ? pt(Fn) : r(M).relive && pt(zn, 1);
            });
          }
          var Ue = b(vn, 2);
          {
            var kt = (pt) => {
              var bt = jd();
              O(pt, bt);
            };
            re(Ue, (pt) => {
              r(_) && pt(kt);
            });
          }
          var pn = b(Ue, 2);
          {
            let pt = /* @__PURE__ */ K(() => r(m)?.rules ?? []);
            _d(pn, {
              get rows() {
                return r(i);
              },
              get screen() {
                return r(M);
              },
              get root() {
                return r(l);
              },
              get checked() {
                return r(u);
              },
              get rules() {
                return r(pt);
              },
              get picked() {
                return r(c);
              },
              onpick: Je,
              oncheck: _t
            });
          }
          O(xt, Bt);
        };
        re(qt, (xt) => {
          r(Q) && xt(fn);
        });
      }
      var Kt = b(qt, 2);
      {
        var jt = (xt) => {
          Md(xt, {
            get root() {
              return Jn;
            },
            get version() {
              return r(C);
            },
            get excludedDirs() {
              return r(Me);
            },
            get picked() {
              return r(c);
            },
            get busy() {
              return r(p);
            },
            onload: (Bt) => oe(() => Ye.tree(Bt)),
            onpick: Je,
            onexclude: T
          });
        };
        re(Kt, (xt) => {
          r(M).tree && xt(jt);
        });
      }
      var _r = b(Kt, 2);
      {
        let xt = /* @__PURE__ */ K(() => r(m)?.rules ?? []), Bt = /* @__PURE__ */ K(() => r(m)?.unmatched ?? null);
        Gu(_r, {
          get rules() {
            return r(xt);
          },
          get unmatched() {
            return r(Bt);
          },
          get busy() {
            return r(p);
          },
          ondelete: L,
          onmove: D
        });
      }
      var br = b(_r, 2);
      Iu(br, { oncomplete: G }), ee("click", $e, () => k(a, "grid")), O(x, B);
    };
    re(ns, (x) => {
      r(a) === "triage" && x(Hl);
    });
  }
  var Ul = b(ns, 2), rs = h(Ul);
  {
    var Yl = (x) => {
      var B = Kd(), fe = at(B), $e = h(fe), ot = b(fe, 2), qt = h(ot), fn = b(ot, 2);
      {
        var Kt = (Ue) => {
          var kt = Ud(), pn = h(kt);
          U(() => N(pn, r(M).note)), O(Ue, kt);
        };
        re(fn, (Ue) => {
          r(M).note && Ue(Kt);
        });
      }
      var jt = b(fn, 2);
      {
        var _r = (Ue) => {
          Eu(Ue, {
            get screen() {
              return r(M);
            }
          });
        };
        re(jt, (Ue) => {
          r(M).name === "dimensions" && Ue(_r);
        });
      }
      var br = b(jt, 2);
      cc(br, {
        get counts() {
          return r(m);
        },
        get files() {
          return r(v);
        },
        get filesAt() {
          return r(g);
        },
        get stale() {
          return r(y);
        },
        get candidate() {
          return r(o);
        },
        get busy() {
          return r(E);
        },
        onfiles: Ae
      });
      var xt = b(br, 2);
      {
        var Bt = (Ue) => {
          var kt = Yd(), pn = h(kt), pt = h(pn), bt = b(pn, 2), Dn = h(bt), Qn = b(bt, 2), Jr = b(Qn, 2), $r = h(Jr);
          {
            var Qr = (gn) => {
              var qn = Tn("already excluded — nothing left to write");
              O(gn, qn);
            }, Ql = (gn) => {
              var qn = Tn();
              U((Zl) => N(qn, `one exclude rule each, at the end of the order${Zl ?? ""}`), [
                () => r(Oe).length < r(u).size ? ` · ${ze(r(u).size - r(Oe).length)} already excluded, skipped` : ""
              ]), O(gn, qn);
            };
            re($r, (gn) => {
              r(Oe).length ? gn(Ql, -1) : gn(Qr);
            });
          }
          U(
            (gn, qn) => {
              N(pt, `${gn ?? ""} ticked`), bt.disabled = r(p) || !r(Oe).length, N(Dn, qn), Qn.disabled = r(p);
            },
            [
              () => ze(r(u).size),
              () => r(p) ? "saving…" : `Exclude ${ze(r(Oe).length)}`
            ]
          ), ee("click", bt, vt), ee("click", Qn, Be), O(Ue, kt);
        };
        re(xt, (Ue) => {
          r(u).size && Ue(Bt);
        });
      }
      var vn = b(xt, 2);
      Bu(vn, {
        get candidate() {
          return r(o);
        },
        get screen() {
          return r(M);
        },
        get saving() {
          return r(p);
        },
        onedit: rt,
        onconfirm: ft,
        onclear: Ke
      });
      var hn = b(vn, 2);
      {
        var Fn = (Ue) => {
          var kt = Wd(), pn = h(kt);
          U((pt, bt) => N(pn, `${pt ?? ""}${bt ?? ""} loaded${r(S).exhausted ? " · all of them" : ""}${r(S).loading ? " · loading…" : ""} `), [
            () => ze(r(S).count),
            () => r(S).total ? " of " + ze(r(S).total) : ""
          ]), O(Ue, kt);
        }, zn = (Ue) => {
          var kt = Gd();
          O(Ue, kt);
        };
        re(hn, (Ue) => {
          r(R) ? Ue(Fn) : r(M).sheet === !1 && Ue(zn, 1);
        });
      }
      U(() => {
        N($e, `${r(M).id ?? ""} · ${r(M).title ?? ""}`), N(qt, r(M).blurb);
      }), O(x, B);
    };
    re(rs, (x) => {
      r(a) === "triage" && x(Yl);
    });
  }
  var as = b(rs, 2);
  {
    var Wl = (x) => {
      {
        let B = /* @__PURE__ */ K(() => r(a) === "grid" ? null : r(m)?.page_paths ?? null), fe = /* @__PURE__ */ K(() => r(a) === "triage"), $e = /* @__PURE__ */ K(() => r(a) === "grid" && r(ve)), ot = /* @__PURE__ */ K(() => r(a) === "grid" ? r(me) : "plain"), qt = /* @__PURE__ */ K(() => !r(I)), fn = /* @__PURE__ */ K(() => r(a) === "grid" ? Va : null);
        xn(
          Is(x, {
            get key() {
              return r(Ce);
            },
            fetchPage: de,
            get total() {
              return r(B);
            },
            get triage() {
              return r(fe);
            },
            get excludedDirs() {
              return r(Me);
            },
            get selecting() {
              return r($e);
            },
            get selectedKeys() {
              return r(Ne);
            },
            get look() {
              return r(ot);
            },
            get active() {
              return r(qt);
            },
            get onMenu() {
              return r(fn);
            },
            onActivate: je,
            onOverride: te,
            onExcludeFolder: w,
            onSweepStart: Le,
            onSweepMove: Ie,
            onSweepEnd: Fe,
            onState: (Kt) => k(S, { ...r(S), ...Kt }, !0)
          }),
          (Kt) => k(P, Kt, !0),
          () => r(P)
        );
      }
    };
    re(as, (x) => {
      (r(R) || r(a) === "grid") && x(Wl);
    });
  }
  var Gl = b(as, 2);
  {
    var Kl = (x) => {
      {
        let B = /* @__PURE__ */ K(() => JSON.stringify(r(ge)));
        xn(
          Is(x, {
            get key() {
              return r(B);
            },
            fetchPage: Dl,
            get look() {
              return r(me);
            },
            onMenu: Va,
            onActivate: je,
            onState: (fe) => k(X, { ...r(X), ...fe }, !0)
          }),
          (fe) => k(z, fe, !0),
          () => r(z)
        );
      }
    };
    re(Gl, (x) => {
      r(I) && x(Kl);
    });
  }
  var ss = b(Xr, 2);
  {
    var Vl = (x) => {
      {
        let B = /* @__PURE__ */ K(() => r(I) ? null : (fe) => Xa(fe, r(H).at));
        mu(x, {
          get frames() {
            return r(H).frames;
          },
          get cover() {
            return r(H).cover;
          },
          get origin() {
            return r(H).origin;
          },
          get prints() {
            return r(H).prints;
          },
          caption: Il,
          get onsameday() {
            return r(B);
          },
          get back() {
            return r(it);
          },
          get forward() {
            return r(ht);
          },
          onstep: Ol,
          onreveal: Ka,
          onclose: Ll
        });
      }
    };
    re(ss, (x) => {
      r(H) && x(Vl);
    });
  }
  var ls = b(ss, 2);
  {
    var Xl = (x) => {
      {
        let B = /* @__PURE__ */ K(() => Nl(r(ne)));
        Ec(x, {
          get x() {
            return r(ne).x;
          },
          get y() {
            return r(ne).y;
          },
          get items() {
            return r(B);
          },
          onclose: () => k(ne, null)
        });
      }
    };
    re(ls, (x) => {
      r(ne) && x(Xl);
    });
  }
  var Jl = b(ls, 2);
  {
    var $l = (x) => {
      var B = Vd();
      let fe;
      var $e = h(B);
      U(() => {
        fe = Te(B, 1, "status", null, fe, { bare: r(a) === "grid" }), N($e, r(A));
      }), O(x, B);
    };
    re(Jl, (x) => {
      r(A) && x($l);
    });
  }
  U(() => ts = Te(Xr, 1, "shell", null, ts, { bare: r(a) === "grid" })), O(e, Qa), dt();
}
yt(["click"]);
Vc();
Ua();
Ro(Jd, { target: document.getElementById("app") });
