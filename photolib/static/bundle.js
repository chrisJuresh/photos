var Ba = Array.isArray, ai = Array.prototype.indexOf, Br = Array.prototype.includes, $r = Array.from, si = Object.defineProperty, tr = Object.getOwnPropertyDescriptor, li = Object.getOwnPropertyDescriptors, ii = Object.prototype, oi = Array.prototype, Ys = Object.getPrototypeOf, ps = Object.isExtensible;
function ci(e) {
  return typeof e == "function";
}
const tn = () => {
};
function ui(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ws() {
  var e, t, n = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: n, resolve: e, reject: t };
}
function di(e, t, n = !1) {
  return e === void 0 ? n ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ua(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const n = [];
  for (const a of e)
    if (n.push(a), n.length === t) break;
  return n;
}
const ut = 2, rr = 4, ea = 8, Gs = 1 << 24, Ut = 16, Wt = 32, pn = 64, Sa = 128, Yt = 512, tt = 1024, nt = 2048, $t = 4096, Et = 8192, Ft = 16384, Wn = 32768, Ea = 1 << 25, Rn = 65536, Hr = 1 << 17, fi = 1 << 18, or = 1 << 19, vi = 1 << 20, nn = 1 << 25, Un = 65536, Ur = 1 << 21, nr = 1 << 22, An = 1 << 23, zn = Symbol("$state"), hi = Symbol("legacy props"), pi = Symbol(""), Ks = Symbol("attributes"), Ma = Symbol("class"), Ta = Symbol("style"), Aa = Symbol("text"), zr = Symbol("form reset"), Er = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), gi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _i(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function bi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function mi(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function wi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function yi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function xi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ki() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Si(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ei() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Mi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ti() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ai() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ri = 1, Pi = 2, Vs = 4, Ci = 8, Oi = 16, Li = 1, Ni = 4, Ii = 8, Fi = 16, zi = 1, Di = 2, qi = 4, ji = 1, Bi = 2, et = Symbol("uninitialized"), Hi = "http://www.w3.org/1999/xhtml";
function Ui() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Yi() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Wi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Xs(e) {
  return e === this.v;
}
function Gi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Js(e) {
  return !Gi(e, this.v);
}
let bt = null;
function ar(e) {
  bt = e;
}
function ht(e, t = !1, n) {
  bt = {
    p: bt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Me
    ),
    l: null
  };
}
function pt(e) {
  var t = (
    /** @type {ComponentContext} */
    bt
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var a of n)
      hl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, bt = t.p, e ?? /** @type {T} */
  {};
}
function Qs() {
  return !0;
}
let Nn = [];
function Zs() {
  var e = Nn;
  Nn = [], ui(e);
}
function rn(e) {
  if (Nn.length === 0 && !wr) {
    var t = Nn;
    queueMicrotask(() => {
      t === Nn && Zs();
    });
  }
  Nn.push(e);
}
function Ki() {
  for (; Nn.length > 0; )
    Zs();
}
function $s(e) {
  var t = Me;
  if (t === null)
    return Re.f |= An, e;
  if ((t.f & Wn) === 0 && (t.f & rr) === 0)
    throw e;
  Tn(e, t);
}
function Tn(e, t) {
  if (!(t !== null && (t.f & Ft) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Sa) !== 0) {
        if ((t.f & Wn) === 0)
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
const Vi = -7169;
function Xe(e, t) {
  e.f = e.f & Vi | t;
}
function Ha(e) {
  (e.f & Yt) !== 0 || e.deps === null ? Xe(e, tt) : Xe(e, $t);
}
function el(e) {
  if (e !== null)
    for (const t of e)
      (t.f & ut) === 0 || (t.f & Un) === 0 || (t.f ^= Un, el(
        /** @type {Derived} */
        t.deps
      ));
}
function tl(e, t, n) {
  (e.f & nt) !== 0 ? t.add(e) : (e.f & $t) !== 0 && n.add(e), el(e.deps), Xe(e, tt);
}
let Or = !1;
function Xi(e) {
  var t = Or;
  try {
    return Or = !1, [e(), Or];
  } finally {
    Or = t;
  }
}
let gs = !1;
function Ji() {
  gs || (gs = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[zr]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Qi(e, t, n, a = !0) {
  a && n();
  for (var s of t)
    e.addEventListener(s, n);
  ta(() => {
    for (var l of t)
      e.removeEventListener(l, n);
  });
}
function bn(e) {
  var t = Re, n = Me;
  Gt(null), sn(null);
  try {
    return e();
  } finally {
    Gt(t), sn(n);
  }
}
function Zi(e, t, n, a = n) {
  e.addEventListener(t, () => bn(n));
  const s = (
    /** @type {any} */
    e[zr]
  );
  s ? e[zr] = () => {
    s(), a(!0);
  } : e[zr] = () => a(!0), Ji();
}
function $i(e) {
  let t = 0, n = Yn(0), a;
  return () => {
    Ka() && (r(n), Va(() => (t === 0 && (a = St(() => e(() => yr(n)))), t += 1, () => {
      rn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, yr(n));
      });
    })));
  };
}
var eo = Rn | or;
function to(e, t, n, a) {
  new no(e, t, n, a);
}
class no {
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
  #b = $i(() => (this.#d = Yn(this.#p), () => {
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
      var o = (
        /** @type {Effect} */
        Me
      );
      o.b = this, o.f |= Sa, a(l);
    }, this.parent = /** @type {Effect} */
    Me.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = ra(() => {
      this.#v();
    }, eo);
  }
  #_() {
    try {
      this.#l = jt(() => this.#i(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const n = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    rn(s), n && (this.#o = jt(() => {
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
        Wi();
        return;
      }
      n = !0, a && Ai(), this.#o !== null && qn(this.#o, () => {
        this.#o = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (o) {
        Tn(o, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = jt(() => t(this.#e)), rn(() => {
      var n = this.#s = document.createDocumentFragment(), a = hn();
      n.append(a), this.#l = this.#h(() => jt(() => this.#i(a))), this.#c === 0 && (this.#e.before(n), this.#s = null, qn(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ee
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = jt(() => {
        this.#i(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ja(this.#l, t);
        const n = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = jt(() => n(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ee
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
    tl(t, this.#f, this.#g);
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
    var n = Me, a = Re, s = bt;
    sn(this.#a), Gt(this.#a), ar(this.#a.ctx);
    try {
      return Pn.ensure(), t();
    } catch (l) {
      return $s(l), null;
    } finally {
      sn(n), Gt(a), ar(s);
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
    this.#c += t, this.#c === 0 && (this.#w(n), this.#n && qn(this.#n, () => {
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
    this.#k(t, n), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, rn(() => {
      this.#u = !1, this.#d && sr(this.#d, this.#p);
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
    Ee?.is_fork ? (this.#l && Ee.skip_effect(this.#l), this.#n && Ee.skip_effect(this.#n), this.#o && Ee.skip_effect(this.#o), Ee.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Ct(this.#l), this.#l = null), this.#n && (Ct(this.#n), this.#n = null), this.#o && (Ct(this.#o), this.#o = null);
    let n = this.#t.failed;
    const a = (s) => {
      const { reset: l, invoke_onerror: o } = this.#m(s);
      o(), n && (this.#o = this.#h(() => {
        try {
          return jt(() => {
            var c = (
              /** @type {Effect} */
              Me
            );
            c.b = this, c.f |= Sa, n(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return Tn(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    rn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        Tn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => Tn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function ro(e, t, n, a) {
  const s = kr;
  var l = e.filter((g) => !g.settled), o = t.map(s);
  if (n.length === 0 && l.length === 0) {
    a(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    Me
  ), i = ao(), u = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & Ft) === 0) {
      i();
      try {
        a([...o, ...g]);
      } catch (x) {
        Tn(x, c);
      }
      Yr();
    }
  }
  var m = nl();
  if (n.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function v() {
    Promise.all(n.map((g) => /* @__PURE__ */ so(g))).then(d).catch((g) => Tn(g, c)).finally(m);
  }
  u ? u.then(() => {
    i(), v(), Yr();
  }) : v();
}
function ao() {
  var e = (
    /** @type {Effect} */
    Me
  ), t = Re, n = bt, a = (
    /** @type {Batch} */
    Ee
  );
  return function(l = !0) {
    sn(e), Gt(t), ar(n), l && (e.f & Ft) === 0 && (a?.activate(), a?.apply());
  };
}
function Yr(e = !0) {
  sn(null), Gt(null), ar(null), e && Ee?.deactivate();
}
function nl() {
  var e = (
    /** @type {Effect} */
    Me
  ), t = e.b, n = (
    /** @type {Batch} */
    Ee
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, n), n.increment(a, e), () => {
    t?.update_pending_count(-1, n), n.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  var t = ut | nt;
  return Me !== null && (Me.f |= or), {
    ctx: bt,
    deps: null,
    effects: null,
    equals: Xs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      et
    ),
    wv: 0,
    parent: Me,
    ac: null
  };
}
const hr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function so(e, t, n) {
  let a = (
    /** @type {Effect | null} */
    Me
  );
  a === null && bi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = Yn(
    /** @type {V} */
    et
  ), o = !Re, c = /* @__PURE__ */ new Set();
  return xo(() => {
    var i = (
      /** @type {Effect} */
      Me
    ), u = Ws();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Er && u.reject(g);
      }).finally(Yr);
    } catch (g) {
      u.reject(g), Yr();
    }
    var d = (
      /** @type {Batch} */
      Ee
    );
    if (o) {
      if ((i.f & Wn) !== 0)
        var m = nl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(hr);
      else
        for (const g of c.values())
          g.reject(hr);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const v = (g, x = void 0) => {
      m?.(), c.delete(u), x !== hr && (d.activate(), x ? (l.f |= An, sr(l, x)) : ((l.f & An) !== 0 && (l.f ^= An), sr(l, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), ta(() => {
    for (const i of c)
      i.reject(hr);
  }), new Promise((i) => {
    function u(d) {
      function m() {
        d === s ? i(l) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function G(e) {
  const t = /* @__PURE__ */ kr(e);
  return ml(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ua(e) {
  const t = /* @__PURE__ */ kr(e);
  return t.equals = Js, t;
}
function lo(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      Ct(
        /** @type {Effect} */
        t[n]
      );
  }
}
function Ya(e) {
  var t, n = Me, a = e.parent;
  if (!gn && a !== null && e.v !== et && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ft | Et)) !== 0)
    return Ui(), e.v;
  sn(a);
  try {
    e.f &= ~Un, lo(e), t = kl(e);
  } finally {
    sn(n);
  }
  return t;
}
function rl(e) {
  var t = Ya(e);
  if (!e.equals(t) && (e.wv = yl(), (!Ee?.is_fork || e.deps === null) && (Ee !== null ? (Ee.capture(e, t, !0), Ra?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Xe(e, tt);
    return;
  }
  gn || (Qt !== null ? (Ka() || Ee?.is_fork) && Qt.set(e, t) : Ha(e));
}
function io(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Er), t.ac = null;
      }), t.fn !== null && (t.teardown = tn), Sr(t, 0), Xa(t));
}
function al(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && lr(t);
}
let da = null, Zn = null, Ee = null, Ra = null, Qt = null, Pa = null, wr = !1, fa = !1, er = null, Dr = null;
var _s = 0;
let oo = 1;
class Pn {
  id = oo++;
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
    Zn === null ? da = Zn = this : (Zn.#t = this, this.#r = Zn), Zn = this;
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
        Xe(s, nt), n(s);
      for (s of a.m)
        Xe(s, $t), n(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, _s++ > 1e3 && (this.#h(), uo());
    for (const i of this.#c)
      this.#u.delete(i), Xe(i, nt), this.schedule(i);
    for (const i of this.#u)
      Xe(i, $t), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var n = er = [], a = [], s = Dr = [];
    for (const i of t)
      try {
        this.#y(i, n, a);
      } catch (u) {
        throw il(i), this.#b() || this.discard(), u;
      }
    if (Ee = null, s.length > 0) {
      var l = Pn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (er = null, Dr = null, this.#b()) {
      this.#v(a), this.#v(n);
      for (const [i, u] of this.#f)
        ll(i, u);
      s.length > 0 && /** @type {unknown} */
      Ee.#_();
      return;
    }
    const o = this.#m();
    if (o) {
      this.#v(a), this.#v(n), o.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#i) i(this);
    this.#i.clear(), Ra = this, bs(a), bs(n), Ra = null, this.#o?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ee
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((u) => !i.#s.includes(u)));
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
      var l = s.f, o = (l & (Wt | pn)) !== 0, c = o && (l & tt) !== 0, i = c || (l & Et) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        o ? s.f ^= tt : (l & rr) !== 0 ? n.push(s) : Tr(s) && ((l & Ut) !== 0 && this.#u.add(s), lr(s));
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
      if (s !== null && !((a.f & ut) !== 0 && (a.f & (nt | $t)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & ut) !== 0)
            n(
              /** @type {Derived} */
              c
            );
          else {
            var o = (
              /** @type {Effect} */
              c
            );
            l & (nr | Ut) && !this.async_deriveds.has(o) && (this.#u.delete(o), Xe(o, nt), this.schedule(o));
          }
        }
    };
    for (const a of this.current.keys())
      n(a);
    this.oncommit(() => t.discard()), t.#h(), Ee = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var n = 0; n < t.length; n += 1)
      tl(t[n], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, n, a = !1) {
    t.v !== et && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & An) === 0 && (this.current.set(t, [n, a]), Qt?.set(t, n)), this.is_fork || (t.v = n);
  }
  activate() {
    Ee = this;
  }
  deactivate() {
    Ee = null, Qt = null;
  }
  flush() {
    try {
      fa = !0, Ee = this, this.#_();
    } finally {
      _s = 0, Pa = null, er = null, Dr = null, fa = !1, Ee = null, Qt = null, Dn.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(hr);
    this.#h(), this.#o?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let m = da; m !== null; m = m.#t) {
      var t = m.id < this.id, n = [];
      for (const [v, [g, x]] of this.current) {
        if (m.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            m.current.get(v)[0]
          );
          if (t && g !== a)
            m.current.set(v, [g, x]);
          else
            continue;
        }
        n.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const x = m.async_deriveds.get(v);
          x && g.promise.then(x.resolve).catch(x.reject);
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
                (g.f & (Ut | nr)) !== 0 ? m.schedule(g) : m.#v([g]);
              });
          m.activate();
          var o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of n)
            sl(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([v, g]) => {
            const x = this.current.get(v);
            return x ? x[0] !== g[0] || x[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Ft | Et | Hr)) === 0 && Wa(v, u, c) && ((v.f & (nr | Ut)) !== 0 ? (Xe(v, nt), m.schedule(v)) : m.#c.add(v));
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
    this.#d || (this.#d = !0, rn(() => {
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
    return (this.#o ??= Ws()).promise;
  }
  static ensure() {
    if (Ee === null) {
      const t = Ee = new Pn();
      !fa && !wr && rn(() => {
        t.#e || t.flush();
      });
    }
    return Ee;
  }
  apply() {
    {
      Qt = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Pa = t, t.b?.is_pending && (t.f & (rr | ea | Gs)) !== 0 && (t.f & Wn) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var n = t; n.parent !== null; ) {
      n = n.parent;
      var a = n.f;
      if (er !== null && n === Me && (Re === null || (Re.f & ut) === 0))
        return;
      if ((a & (pn | Wt)) !== 0) {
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
      t === null ? da = n : t.#t = n, n === null ? Zn = t : n.#r = t, this.linked = !1;
    }
  }
}
function co(e) {
  var t = wr;
  wr = !0;
  try {
    for (var n; ; ) {
      if (Ki(), Ee === null)
        return (
          /** @type {T} */
          n
        );
      Ee.flush();
    }
  } finally {
    wr = t;
  }
}
function uo() {
  try {
    ki();
  } catch (e) {
    Tn(e, Pa);
  }
}
let cn = null;
function bs(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var a = e[n++];
      if ((a.f & (Ft | Et)) === 0 && Tr(a) && (cn = /* @__PURE__ */ new Set(), lr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && gl(a), cn?.size > 0)) {
        Dn.clear();
        for (const s of cn) {
          if ((s.f & (Ft | Et)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            cn.has(o) && (cn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Ft | Et)) === 0 && lr(i);
          }
        }
        cn.clear();
      }
    }
    cn = null;
  }
}
function sl(e, t, n, a) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & ut) !== 0 ? sl(
        /** @type {Derived} */
        s,
        t,
        n,
        a
      ) : (l & (nr | Ut)) !== 0 && (l & nt) === 0 && Wa(s, t, a) && (Xe(s, nt), Ga(
        /** @type {Effect} */
        s
      ));
    }
}
function Wa(e, t, n) {
  const a = n.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Br.call(t, s))
        return !0;
      if ((s.f & ut) !== 0 && Wa(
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
function Ga(e) {
  Ee.schedule(e);
}
function ll(e, t) {
  if (!((e.f & Wt) !== 0 && (e.f & tt) !== 0)) {
    (e.f & nt) !== 0 ? t.d.push(e) : (e.f & $t) !== 0 && t.m.push(e), Xe(e, tt);
    for (var n = e.first; n !== null; )
      ll(n, t), n = n.next;
  }
}
function il(e) {
  Xe(e, tt);
  for (var t = e.first; t !== null; )
    il(t), t = t.next;
}
let Wr = /* @__PURE__ */ new Set();
const Dn = /* @__PURE__ */ new Map();
let ol = !1;
function Yn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Xs,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const n = Yn(e);
  return ml(n), n;
}
// @__NO_SIDE_EFFECTS__
function fo(e, t = !1, n = !0) {
  const a = Yn(e);
  return t || (a.equals = Js), a;
}
function k(e, t, n = !1) {
  Re !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Zt || (Re.f & Hr) !== 0) && Qs() && (Re.f & (ut | Ut | nr | Hr)) !== 0 && (an === null || !an.has(e)) && Ti();
  let a = n ? He(t) : t;
  return sr(e, a, Dr);
}
function sr(e, t, n = null) {
  if (!e.equals(t)) {
    Dn.set(e, gn ? t : e.v);
    var a = Pn.ensure();
    if (a.capture(e, t), (e.f & ut) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & nt) !== 0 && Ya(s), Qt === null && Ha(s);
    }
    e.wv = yl(), cl(e, nt, n), Me !== null && (Me.f & tt) !== 0 && (Me.f & (Wt | pn)) === 0 && (qt === null ? Eo([e]) : qt.push(e)), !a.is_fork && Wr.size > 0 && !ol && vo();
  }
  return t;
}
function vo() {
  ol = !1;
  for (const e of Wr) {
    (e.f & tt) !== 0 && Xe(e, $t);
    let t;
    try {
      t = Tr(e);
    } catch {
      t = !0;
    }
    t && lr(e);
  }
  Wr.clear();
}
function ho(e, t = 1) {
  var n = r(e), a = t === 1 ? n++ : n--;
  return k(e, n), a;
}
function yr(e) {
  k(e, e.v + 1);
}
function cl(e, t, n) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var o = a[l], c = o.f, i = (c & nt) === 0;
      if (i && Xe(o, t), (c & Hr) !== 0)
        Wr.add(
          /** @type {Effect} */
          o
        );
      else if ((c & ut) !== 0) {
        var u = (
          /** @type {Derived} */
          o
        );
        Qt?.delete(u), (c & Un) === 0 && (c & Yt && (Me === null || (Me.f & Ur) === 0) && (o.f |= Un), cl(u, $t, n));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          o
        );
        (c & Ut) !== 0 && cn !== null && cn.add(d), n !== null ? n.push(d) : Ga(d);
      }
    }
}
function He(e) {
  if (typeof e != "object" || e === null || zn in e)
    return e;
  const t = Ys(e);
  if (t !== ii && t !== oi)
    return e;
  var n = /* @__PURE__ */ new Map(), a = Ba(e), s = /* @__PURE__ */ X(0), l = jn, o = (c) => {
    if (jn === l)
      return c();
    var i = Re, u = jn;
    Gt(null), ys(l);
    var d = c();
    return Gt(i), ys(u), d;
  };
  return a && n.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Ei();
        var d = n.get(i);
        return d === void 0 ? o(() => {
          var m = /* @__PURE__ */ X(u.value);
          return n.set(i, m), m;
        }) : k(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = n.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = o(() => /* @__PURE__ */ X(et));
            n.set(i, d), yr(s);
          }
        } else
          k(u, et), yr(s);
        return !0;
      },
      get(c, i, u) {
        if (i === zn)
          return e;
        var d = n.get(i), m = i in c;
        if (d === void 0 && (!m || tr(c, i)?.writable) && (d = o(() => {
          var g = He(m ? c[i] : et), x = /* @__PURE__ */ X(g);
          return x;
        }), n.set(i, d)), d !== void 0) {
          var v = r(d);
          return v === et ? void 0 : v;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = n.get(i);
          d && (u.value = r(d));
        } else if (u === void 0) {
          var m = n.get(i), v = m?.v;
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
      has(c, i) {
        if (i === zn)
          return !0;
        var u = n.get(i), d = u !== void 0 && u.v !== et || Reflect.has(c, i);
        if (u !== void 0 || Me !== null && (!d || tr(c, i)?.writable)) {
          u === void 0 && (u = o(() => {
            var v = d ? He(c[i]) : et, g = /* @__PURE__ */ X(v);
            return g;
          }), n.set(i, u));
          var m = r(u);
          if (m === et)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var m = n.get(i), v = i in c;
        if (a && i === "length")
          for (var g = u; g < /** @type {Source<number>} */
          m.v; g += 1) {
            var x = n.get(g + "");
            x !== void 0 ? k(x, et) : g in c && (x = o(() => /* @__PURE__ */ X(et)), n.set(g + "", x));
          }
        if (m === void 0)
          (!v || tr(c, i)?.writable) && (m = o(() => /* @__PURE__ */ X(void 0)), k(m, He(u)), n.set(i, m));
        else {
          v = m.v !== et;
          var S = o(() => He(u));
          k(m, S);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !v) {
          if (a && typeof i == "string") {
            var _ = (
              /** @type {Source<number>} */
              n.get("length")
            ), E = Number(i);
            Number.isInteger(E) && E >= _.v && k(_, E + 1);
          }
          yr(s);
        }
        return !0;
      },
      ownKeys(c) {
        r(s);
        var i = Reflect.ownKeys(c).filter((m) => {
          var v = n.get(m);
          return v === void 0 || v.v !== et;
        });
        for (var [u, d] of n)
          d.v !== et && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Mi();
      }
    }
  );
}
function ms(e) {
  try {
    if (e !== null && typeof e == "object" && zn in e)
      return e[zn];
  } catch {
  }
  return e;
}
function po(e, t) {
  return Object.is(ms(e), ms(t));
}
var Pt, ul, dl, fl;
function go() {
  if (Pt === void 0) {
    Pt = window, ul = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    dl = tr(t, "firstChild").get, fl = tr(t, "nextSibling").get, ps(e) && (e[Ma] = void 0, e[Ks] = null, e[Ta] = void 0, e.__e = void 0), ps(n) && (n[Aa] = void 0);
  }
}
function hn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Gr(e) {
  return (
    /** @type {TemplateNode | null} */
    dl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Mr(e) {
  return (
    /** @type {TemplateNode | null} */
    fl.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Gr(e);
}
function rt(e, t = !1) {
  {
    var n = /* @__PURE__ */ Gr(e);
    return n instanceof Comment && n.data === "" ? /* @__PURE__ */ Mr(n) : n;
  }
}
function b(e, t = 1, n = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Mr(a);
  return a;
}
function _o(e) {
  e.textContent = "";
}
function vl() {
  return !1;
}
function bo(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function mo(e) {
  Me === null && (Re === null && xi(), yi()), gn && wi();
}
function wo(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function mn(e, t) {
  var n = Me;
  n !== null && (n.f & Et) !== 0 && (e |= Et);
  var a = {
    ctx: bt,
    deps: null,
    nodes: null,
    f: e | nt | Yt,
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
  Ee?.register_created_effect(a);
  var s = a;
  if ((e & rr) !== 0)
    er !== null ? er.push(a) : Pn.ensure().schedule(a);
  else if (t !== null) {
    try {
      lr(a);
    } catch (o) {
      throw Ct(a), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & or) === 0 && (s = s.first, (e & Ut) !== 0 && (e & Rn) !== 0 && s !== null && (s.f |= Rn));
  }
  if (s !== null && (s.parent = n, n !== null && wo(s, n), Re !== null && (Re.f & ut) !== 0 && (e & pn) === 0)) {
    var l = (
      /** @type {Derived} */
      Re
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function Ka() {
  return Re !== null && !Zt;
}
function ta(e) {
  const t = mn(ea, null);
  return Xe(t, tt), t.teardown = e, t;
}
function vt(e) {
  mo();
  var t = (
    /** @type {Effect} */
    Me.f
  ), n = !Re && (t & Wt) !== 0 && bt !== null && !bt.i;
  if (n) {
    var a = (
      /** @type {ComponentContext} */
      bt
    );
    (a.e ??= []).push(e);
  } else
    return hl(e);
}
function hl(e) {
  return mn(rr | vi, e);
}
function yo(e) {
  Pn.ensure();
  const t = mn(pn | or, e);
  return (n = {}) => new Promise((a) => {
    n.outro ? qn(t, () => {
      Ct(t), a(void 0);
    }) : (Ct(t), a(void 0));
  });
}
function na(e) {
  return mn(rr, e);
}
function xo(e) {
  return mn(nr | or, e);
}
function Va(e, t = 0) {
  return mn(ea | t, e);
}
function H(e, t = [], n = [], a = []) {
  ro(a, t, n, (s) => {
    mn(ea, () => {
      e(...s.map(r));
    });
  });
}
function ra(e, t = 0) {
  var n = mn(Ut | t, e);
  return n;
}
function jt(e) {
  return mn(Wt | or, e);
}
function pl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = gn, a = Re;
    ws(!0), Gt(null);
    try {
      t.call(null);
    } finally {
      ws(n), Gt(a);
    }
  }
}
function Xa(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const s = n.ac;
    s !== null && bn(() => {
      s.abort(Er);
    });
    var a = n.next;
    (n.f & pn) !== 0 ? n.parent = null : Ct(n, t), n = a;
  }
}
function ko(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & Wt) === 0 && Ct(t), t = n;
  }
}
function Ct(e, t = !0) {
  var n = !1;
  (t || (e.f & fi) !== 0) && e.nodes !== null && e.nodes.end !== null && (So(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= Ea, Xa(e, t && !n), Sr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  pl(e), e.f ^= Ea, e.f |= Ft;
  var s = e.parent;
  s !== null && s.first !== null && gl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function So(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Mr(e);
    e.remove(), e = n;
  }
}
function gl(e) {
  var t = e.parent, n = e.prev, a = e.next;
  n !== null && (n.next = a), a !== null && (a.prev = n), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = n));
}
function qn(e, t, n = !0) {
  var a = [];
  _l(e, a, !0);
  var s = () => {
    n && Ct(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var o = () => --l || s();
    for (var c of a)
      c.out(o);
  } else
    s();
}
function _l(e, t, n) {
  if ((e.f & Et) === 0) {
    e.f ^= Et;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || n) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & pn) === 0) {
        var o = (s.f & Rn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Wt) !== 0 && (e.f & Ut) !== 0;
        _l(s, t, o ? n : !1);
      }
      s = l;
    }
  }
}
function Kr(e) {
  bl(e, !0);
}
function bl(e, t) {
  if ((e.f & Et) !== 0) {
    e.f ^= Et, (e.f & tt) === 0 && (Xe(e, nt), Pn.ensure().schedule(e));
    for (var n = e.first; n !== null; ) {
      var a = n.next, s = (n.f & Rn) !== 0 || (n.f & Wt) !== 0;
      bl(n, s ? t : !1), n = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l)
        (o.is_global || t) && o.in();
  }
}
function Ja(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, a = e.nodes.end; n !== null; ) {
      var s = n === a ? null : /* @__PURE__ */ Mr(n);
      t.append(n), n = s;
    }
}
let qr = !1, gn = !1;
function ws(e) {
  gn = e;
}
let Re = null, Zt = !1;
function Gt(e) {
  Re = e;
}
let Me = null;
function sn(e) {
  Me = e;
}
let an = null;
function ml(e) {
  Re !== null && (an ??= /* @__PURE__ */ new Set()).add(e);
}
let Rt = null, Nt = 0, qt = null;
function Eo(e) {
  qt = e;
}
let wl = 1, In = 0, jn = In;
function ys(e) {
  jn = e;
}
function yl() {
  return ++wl;
}
function Tr(e) {
  var t = e.f;
  if ((t & nt) !== 0)
    return !0;
  if (t & ut && (e.f &= ~Un), (t & $t) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), a = n.length, s = 0; s < a; s++) {
      var l = n[s];
      if (Tr(
        /** @type {Derived} */
        l
      ) && rl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Yt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qt === null && Xe(e, tt);
  }
  return !1;
}
function xl(e, t, n = !0) {
  var a = e.reactions;
  if (a !== null && !(an !== null && an.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & ut) !== 0 ? xl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (n ? Xe(l, nt) : (l.f & tt) !== 0 && Xe(l, $t), Ga(
        /** @type {Effect} */
        l
      ));
    }
}
function kl(e) {
  var t = Rt, n = Nt, a = qt, s = Re, l = an, o = bt, c = Zt, i = jn, u = e.f;
  Rt = /** @type {null | Value[]} */
  null, Nt = 0, qt = null, Re = (u & (Wt | pn)) === 0 ? e : null, an = null, ar(e.ctx), Zt = !1, jn = ++In, e.ac !== null && (bn(() => {
    e.ac.abort(Er);
  }), e.ac = null);
  try {
    e.f |= Ur;
    var d = (
      /** @type {Function} */
      e.fn
    ), m = d();
    e.f |= Wn;
    var v = e.deps, g = Ee?.is_fork;
    if (Rt !== null) {
      var x;
      if (g || Sr(e, Nt), v !== null && Nt > 0)
        for (v.length = Nt + Rt.length, x = 0; x < Rt.length; x++)
          v[Nt + x] = Rt[x];
      else
        e.deps = v = Rt;
      if (Ka() && (e.f & Yt) !== 0)
        for (x = Nt; x < v.length; x++)
          (v[x].reactions ??= []).push(e);
    } else !g && v !== null && Nt < v.length && (Sr(e, Nt), v.length = Nt);
    if (Qs() && qt !== null && !Zt && v !== null && (e.f & (ut | $t | nt)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      qt.length; x++)
        xl(
          qt[x],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (In++, s.deps !== null)
        for (let S = 0; S < n; S += 1)
          s.deps[S].rv = In;
      if (t !== null)
        for (const S of t)
          S.rv = In;
      qt !== null && (a === null ? a = qt : a.push(.../** @type {Source[]} */
      qt));
    }
    return (e.f & An) !== 0 && (e.f ^= An), m;
  } catch (S) {
    return $s(S);
  } finally {
    e.f ^= Ur, Rt = t, Nt = n, qt = a, Re = s, an = l, ar(o), Zt = c, jn = i;
  }
}
function Mo(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var a = ai.call(n, e);
    if (a !== -1) {
      var s = n.length - 1;
      s === 0 ? n = t.reactions = null : (n[a] = n[s], n.pop());
    }
  }
  if (n === null && (t.f & ut) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Rt === null || !Br.call(Rt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Yt) !== 0 && (l.f ^= Yt, l.f &= ~Un), l.v !== et && Ha(l), l.ac !== null && bn(() => {
      l.ac.abort(Er), l.ac = null, Xe(l, nt);
    }), io(l), Sr(l, 0);
  }
}
function Sr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var a = t; a < n.length; a++)
      Mo(e, n[a]);
}
function lr(e) {
  var t = e.f;
  if ((t & Ft) === 0) {
    Xe(e, tt);
    var n = Me, a = qr;
    Me = e, qr = (t & (Wt | pn)) === 0;
    try {
      (t & (Ut | Gs)) !== 0 ? ko(e) : Xa(e), pl(e);
      var s = kl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = wl;
      var l;
    } finally {
      qr = a, Me = n;
    }
  }
}
async function Ca() {
  await Promise.resolve(), co();
}
function r(e) {
  var t = e.f, n = (t & ut) !== 0;
  if (Re !== null && !Zt) {
    var a = Me !== null && (Me.f & Ft) !== 0;
    if (!a && (an === null || !an.has(e))) {
      var s = Re.deps;
      if ((Re.f & Ur) !== 0)
        e.rv < In && (e.rv = In, Rt === null && s !== null && s[Nt] === e ? Nt++ : Rt === null ? Rt = [e] : Rt.push(e));
      else {
        Re.deps ??= [], Br.call(Re.deps, e) || Re.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Re] : Br.call(l, Re) || l.push(Re);
      }
    }
  }
  if (gn && Dn.has(e))
    return Dn.get(e);
  if (n) {
    var o = (
      /** @type {Derived} */
      e
    );
    if (gn) {
      var c = o.v;
      return ((o.f & tt) === 0 && o.reactions !== null || El(o)) && (c = Ya(o)), Dn.set(o, c), c;
    }
    var i = (o.f & Yt) === 0 && !Zt && Re !== null && (qr || (Re.f & Yt) !== 0), u = (o.f & Wn) === 0;
    Tr(o) && (i && (o.f |= Yt), rl(o)), i && !u && (al(o), Sl(o));
  }
  if (Qt?.has(e))
    return Qt.get(e);
  if ((e.f & An) !== 0)
    throw e.v;
  return e.v;
}
function Sl(e) {
  if (e.f |= Yt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & ut) !== 0 && (t.f & Yt) === 0 && (al(
        /** @type {Derived} */
        t
      ), Sl(
        /** @type {Derived} */
        t
      ));
}
function El(e) {
  if (e.v === et) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Dn.has(t) || (t.f & ut) !== 0 && El(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function St(e) {
  var t = Zt;
  try {
    return Zt = !0, e();
  } finally {
    Zt = t;
  }
}
const To = ["touchstart", "touchmove"];
function Ao(e) {
  return To.includes(e);
}
const pr = Symbol("events"), Ml = /* @__PURE__ */ new Set(), Oa = /* @__PURE__ */ new Set();
function Ro(e, t, n, a = {}) {
  function s(l) {
    if (a.capture || La.call(t, l), !l.cancelBubble)
      return bn(() => n?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? rn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function It(e, t, n, a, s) {
  var l = { capture: a, passive: s }, o = Ro(e, t, n, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ta(() => {
    t.removeEventListener(e, o, l);
  });
}
function ee(e, t, n) {
  (t[pr] ??= {})[e] = n;
}
function Mt(e) {
  for (var t = 0; t < e.length; t++)
    Ml.add(e[t]);
  for (var n of Oa)
    n(e);
}
let xs = null;
function La(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  xs = e;
  var o = 0, c = xs === e && e[pr];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[pr] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (o = i);
  }
  if (l = /** @type {Element} */
  s[o] || e.target, l !== t) {
    si(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || n;
      }
    });
    var d = Re, m = Me;
    Gt(null), sn(null);
    try {
      for (var v, g = []; l !== null && l !== t; ) {
        try {
          var x = l[pr]?.[a];
          x != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && x.call(l, e);
        } catch (S) {
          v ? g.push(S) : v = S;
        }
        if (e.cancelBubble) break;
        o++, l = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (v) {
        for (let S of g)
          queueMicrotask(() => {
            throw S;
          });
        throw v;
      }
    } finally {
      e[pr] = t, delete e.currentTarget, Gt(d), sn(m);
    }
  }
}
const Po = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Co(e) {
  return (
    /** @type {string} */
    Po?.createHTML(e) ?? e
  );
}
function Oo(e) {
  var t = bo("template");
  return t.innerHTML = Co(e.replaceAll("<!>", "<!---->")), t.content;
}
function Vr(e, t) {
  var n = (
    /** @type {Effect} */
    Me
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function I(e, t) {
  var n = (t & ji) !== 0, a = (t & Bi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Oo(l ? e : "<!>" + e), n || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Gr(s)));
    var o = (
      /** @type {TemplateNode} */
      a || ul ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (n) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Gr(o)
      ), i = (
        /** @type {TemplateNode} */
        o.lastChild
      );
      Vr(c, i);
    } else
      Vr(o, o);
    return o;
  };
}
function Fn(e = "") {
  {
    var t = hn(e + "");
    return Vr(t, t), t;
  }
}
function Tl() {
  var e = document.createDocumentFragment(), t = document.createComment(""), n = hn();
  return e.append(t, n), Vr(t, n), e;
}
function R(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Na = !0;
function L(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[Aa] ??= e.nodeValue) && (e[Aa] = n, e.nodeValue = `${n}`);
}
function Lo(e, t) {
  return No(e, t);
}
const Lr = /* @__PURE__ */ new Map();
function No(e, { target: t, anchor: n, props: a = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  go();
  var i = void 0, u = yo(() => {
    var d = n ?? t.appendChild(hn());
    to(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        ht({});
        var x = (
          /** @type {ComponentContext} */
          bt
        );
        l && (x.c = l), s && (a.$$events = s), Na = o, i = e(g, a) || {}, Na = !0, pt();
      },
      c
    );
    var m = /* @__PURE__ */ new Set(), v = (g) => {
      for (var x = 0; x < g.length; x++) {
        var S = g[x];
        if (!m.has(S)) {
          m.add(S);
          var p = Ao(S);
          for (const P of [t, document]) {
            var _ = Lr.get(P);
            _ === void 0 && (_ = /* @__PURE__ */ new Map(), Lr.set(P, _));
            var E = _.get(S);
            E === void 0 ? (P.addEventListener(S, La, { passive: p }), _.set(S, 1)) : _.set(S, E + 1);
          }
        }
      }
    };
    return v($r(Ml)), Oa.add(v), () => {
      for (var g of m)
        for (const p of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Lr.get(p)
          ), S = (
            /** @type {number} */
            x.get(g)
          );
          --S == 0 ? (p.removeEventListener(g, La), x.delete(g), x.size === 0 && Lr.delete(p)) : x.set(g, S);
        }
      Oa.delete(v), d !== n && d.parentNode?.removeChild(d);
    };
  });
  return Io.set(i, u), i;
}
let Io = /* @__PURE__ */ new WeakMap();
class Al {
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
        Kr(a), this.#i.delete(n);
      else {
        var s = this.#t.get(n);
        s && (Kr(s.effect), this.#r.set(n, s.effect), this.#t.delete(n), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, o] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(o);
        c && (Ct(c.effect), this.#t.delete(o));
      }
      for (const [l, o] of this.#r) {
        if (l === n || this.#i.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var u = document.createDocumentFragment();
            Ja(o, u), u.append(hn()), this.#t.set(l, { effect: o, fragment: u });
          } else
            Ct(o);
          this.#i.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#i.add(l), qn(o, c, !1)) : c();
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
      n.includes(a) || (Ct(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var a = (
      /** @type {Batch} */
      Ee
    ), s = vl();
    if (n && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), o = hn();
        l.append(o), this.#t.set(t, {
          effect: jt(() => n(o)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          jt(() => n(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, i] of this.#r)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#l), a.ondiscard(this.#n);
    } else
      this.#l(a);
  }
}
function ne(e, t, n = !1) {
  var a = new Al(e), s = n ? Rn : 0;
  function l(o, c) {
    a.ensure(o, c);
  }
  ra(() => {
    var o = !1;
    t((c, i = 0) => {
      o = !0, l(i, c);
    }), o || l(-1, null);
  }, s);
}
function dn(e, t) {
  return t;
}
function Fo(e, t, n) {
  for (var a = [], s = t.length, l, o = t.length, c = 0; c < s; c++) {
    let m = t[c];
    qn(
      m,
      () => {
        if (l) {
          if (l.pending.delete(m), l.done.add(m), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Ia(e, $r(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
          }
        } else
          o -= 1;
      },
      !1
    );
  }
  if (o === 0) {
    var i = a.length === 0 && n !== null;
    if (i) {
      var u = (
        /** @type {Element} */
        n
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      _o(d), d.append(u), e.items.clear();
    }
    Ia(e, t, !i);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Ia(e, t, n = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const o of e.pending.values())
      for (const c of o)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (a?.has(l)) {
      l.f |= nn;
      const o = document.createDocumentFragment();
      Ja(l, o);
    } else
      Ct(t[s], n);
  }
}
var ks;
function $e(e, t, n, a, s, l = null) {
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & Vs) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    o = u.appendChild(hn());
  }
  var d = null, m = /* @__PURE__ */ Ua(() => {
    var P = n();
    return (
      /** @type {V[]} */
      Ba(P) ? P : P == null ? [] : $r(P)
    );
  }), v, g = /* @__PURE__ */ new Map(), x = !0;
  function S(P) {
    (E.effect.f & Ft) === 0 && (E.pending.delete(P), E.fallback = d, zo(E, v, o, t, a), d !== null && (v.length === 0 ? (d.f & nn) === 0 ? Kr(d) : (d.f ^= nn, gr(d, null, o)) : qn(d, () => {
      d = null;
    })));
  }
  function p(P) {
    E.pending.delete(P);
  }
  var _ = ra(() => {
    v = /** @type {V[]} */
    r(m);
    for (var P = v.length, M = /* @__PURE__ */ new Set(), j = (
      /** @type {Batch} */
      Ee
    ), K = vl(), Z = 0; Z < P; Z += 1) {
      var re = v[Z], N = a(re, Z), A = x ? null : c.get(N);
      A ? (A.v && sr(A.v, re), A.i && sr(A.i, Z), K && j.unskip_effect(A.e)) : (A = Do(
        c,
        x ? o : ks ??= hn(),
        re,
        N,
        Z,
        s,
        t,
        n
      ), x || (A.e.f |= nn), c.set(N, A)), M.add(N);
    }
    if (P === 0 && l && !d && (x ? d = jt(() => l(o)) : (d = jt(() => l(ks ??= hn())), d.f |= nn)), P > M.size && mi(), !x)
      if (g.set(j, M), K) {
        for (const [O, z] of c)
          M.has(O) || j.skip_effect(z.e);
        j.oncommit(S), j.ondiscard(p);
      } else
        S(j);
    r(m);
  }), E = { effect: _, items: c, pending: g, outrogroups: null, fallback: d };
  x = !1;
}
function dr(e) {
  for (; e !== null && (e.f & Wt) === 0; )
    e = e.next;
  return e;
}
function zo(e, t, n, a, s) {
  var l = (a & Ci) !== 0, o = t.length, c = e.items, i = dr(e.effect.first), u, d = null, m, v = [], g = [], x, S, p, _;
  if (l)
    for (_ = 0; _ < o; _ += 1)
      x = t[_], S = s(x, _), p = /** @type {EachItem} */
      c.get(S).e, (p.f & nn) === 0 && (p.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(p));
  for (_ = 0; _ < o; _ += 1) {
    if (x = t[_], S = s(x, _), p = /** @type {EachItem} */
    c.get(S).e, e.outrogroups !== null)
      for (const A of e.outrogroups)
        A.pending.delete(p), A.done.delete(p);
    if ((p.f & Et) !== 0 && (Kr(p), l && (p.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & nn) !== 0)
      if (p.f ^= nn, p === i)
        gr(p, null, n);
      else {
        var E = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Mn(e, d, p), Mn(e, p, E), gr(p, E, n), d = p, v = [], g = [], i = dr(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (v.length < g.length) {
          var P = g[0], M;
          d = P.prev;
          var j = v[0], K = v[v.length - 1];
          for (M = 0; M < v.length; M += 1)
            gr(v[M], P, n);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          Mn(e, j.prev, K.next), Mn(e, d, j), Mn(e, K, P), i = P, d = K, _ -= 1, v = [], g = [];
        } else
          u.delete(p), gr(p, i, n), Mn(e, p.prev, p.next), Mn(e, p, d === null ? e.effect.first : d.next), Mn(e, d, p), d = p;
        continue;
      }
      for (v = [], g = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = dr(i.next);
      if (i === null)
        continue;
    }
    (p.f & nn) === 0 && v.push(p), d = p, i = dr(p.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups)
      A.pending.size === 0 && (Ia(e, $r(A.done)), e.outrogroups?.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var Z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Et) === 0 && Z.push(p);
    for (; i !== null; )
      (i.f & Et) === 0 && i !== e.fallback && Z.push(i), i = dr(i.next);
    var re = Z.length;
    if (re > 0) {
      var N = (a & Vs) !== 0 && o === 0 ? n : null;
      if (l) {
        for (_ = 0; _ < re; _ += 1)
          Z[_].nodes?.a?.measure();
        for (_ = 0; _ < re; _ += 1)
          Z[_].nodes?.a?.fix();
      }
      Fo(e, Z, N);
    }
  }
  l && rn(() => {
    if (m !== void 0)
      for (p of m)
        p.nodes?.a?.apply();
  });
}
function Do(e, t, n, a, s, l, o, c) {
  var i = (o & Ri) !== 0 ? (o & Oi) === 0 ? /* @__PURE__ */ fo(n, !1, !1) : Yn(n) : null, u = (o & Pi) !== 0 ? Yn(s) : null;
  return {
    v: i,
    i: u,
    e: jt(() => (l(t, i ?? n, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function gr(e, t, n) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & nn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; a !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Mr(a)
      );
      if (l.before(a), a === s)
        return;
      a = o;
    }
}
function Mn(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function qo(e, t, ...n) {
  var a = new Al(e);
  ra(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...n)));
  }, Rn);
}
const jo = () => performance.now(), fn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => jo(),
  tasks: /* @__PURE__ */ new Set()
};
function Rl() {
  const e = fn.now();
  fn.tasks.forEach((t) => {
    t.c(e) || (fn.tasks.delete(t), t.f());
  }), fn.tasks.size !== 0 && fn.tick(Rl);
}
function Bo(e) {
  let t;
  return fn.tasks.size === 0 && fn.tick(Rl), {
    promise: new Promise((n) => {
      fn.tasks.add(t = { c: e, f: n });
    }),
    abort() {
      fn.tasks.delete(t);
    }
  };
}
function Nr(e, t) {
  bn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Ho(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (n) => n[0].toUpperCase() + n.slice(1)
  ).join("");
}
function Ss(e) {
  const t = {}, n = e.split(";");
  for (const a of n) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const o = Ho(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Uo = (e) => e;
function Xr(e, t, n, a) {
  var s = (e & zi) !== 0, l = (e & Di) !== 0, o = s && l, c = (e & qi) !== 0, i = o ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, v, g;
  function x() {
    return bn(() => u ??= n()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var S = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      l || v?.abort(), v = Fa(
        t,
        x(),
        g,
        1,
        () => {
          Nr(t, "introstart");
        },
        () => {
          Nr(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(P) {
      if (!l) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Fa(
        t,
        x(),
        v,
        0,
        () => {
          Nr(t, "outrostart");
        },
        () => {
          Nr(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Me
  );
  if ((p.nodes.t ??= []).push(S), s && Na) {
    var _ = c;
    if (!_) {
      for (var E = (
        /** @type {Effect | null} */
        p.parent
      ); E && (E.f & Rn) !== 0; )
        for (; (E = E.parent) && (E.f & Ut) === 0; )
          ;
      _ = !E || (E.f & Wn) !== 0;
    }
    _ && na(() => {
      St(() => S.in());
    });
  }
}
function Fa(e, t, n, a, s, l) {
  var o = a === 1;
  if (ci(t)) {
    var c, i = !1;
    return rn(() => {
      if (!i) {
        var _ = t({ direction: o ? "in" : "out" });
        c = Fa(e, _, n, a, s, l);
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
  if (n?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: tn,
      deactivate: tn,
      reset: tn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: m, easing: v = Uo } = t;
  var g = [];
  if (o && n === void 0 && (m && m(0, 1), d)) {
    var x = Ss(d(0, 1));
    g.push(x, x);
  }
  var S = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var _ = n?.t() ?? 1 - a;
    n?.abort();
    var E = a - _, P = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), M = [];
    if (P > 0) {
      var j = !1;
      if (d)
        for (var K = Math.ceil(P / 16.666666666666668), Z = 0; Z <= K; Z += 1) {
          var re = _ + E * v(Z / K), N = Ss(d(re, 1 - re));
          M.push(N), j ||= N.overflow === "hidden";
        }
      j && (e.style.overflow = "hidden"), S = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return _ + E * v(A / P);
      }, m && Bo(() => {
        if (p.playState !== "running") return !1;
        var A = S();
        return m(A, 1 - A), !0;
      });
    }
    p = e.animate(M, { duration: P, fill: "forwards" }), p.onfinish = () => {
      S = () => a, m?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = tn);
    },
    deactivate: () => {
      l = tn;
    },
    reset: () => {
      a === 0 && m?.(1, 0);
    },
    t: () => S()
  };
}
function Bn(e, t, n) {
  na(() => {
    var a = St(() => t(e, n?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
const Es = [...` 	
\r\f \v\uFEFF`];
function Yo(e, t, n) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), n) {
    for (var s of Object.keys(n))
      if (n[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, o = 0; (o = a.indexOf(s, o)) >= 0; ) {
          var c = o + l;
          (o === 0 || Es.includes(a[o - 1])) && (c === a.length || Es.includes(a[c])) ? a = (o === 0 ? "" : a.substring(0, o)) + a.substring(c + 1) : o = c;
        }
  }
  return a === "" ? null : a;
}
function Ms(e, t = !1) {
  var n = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + n);
  }
  return a;
}
function Wo(e, t) {
  if (t) {
    var n = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (n += Ms(a)), s && (n += Ms(s, !0)), n = n.trim(), n === "" ? null : n;
  }
  return String(e);
}
function Pe(e, t, n, a, s, l) {
  var o = (
    /** @type {any} */
    e[Ma]
  );
  if (o !== n || o === void 0) {
    var c = Yo(n, a, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[Ma] = n;
  } else if (l && s !== l)
    for (var i in l) {
      var u = !!l[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return l;
}
function va(e, t = {}, n, a) {
  for (var s in n) {
    var l = n[s];
    t[s] !== l && (n[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function Ht(e, t, n, a) {
  var s = (
    /** @type {any} */
    e[Ta]
  );
  if (s !== t) {
    var l = Wo(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ta] = t;
  } else a && (Array.isArray(a) ? (va(e, n?.[0], a[0]), va(e, n?.[1], a[1], "important")) : va(e, n, a));
  return a;
}
function _r(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ba(t))
      return Yi();
    for (var a of e.options)
      a.selected = t.includes(Ts(a));
    return;
  }
  for (a of e.options) {
    var s = Ts(a);
    if (po(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Ir(e) {
  var t = new MutationObserver(() => {
    "__value" in e && _r(e, e.__value);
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
  }), ta(() => {
    t.disconnect();
  });
}
function Ts(e) {
  return "__value" in e ? e.__value : e.value;
}
const Go = Symbol("is custom element"), Ko = Symbol("is html"), Vo = gi ? "progress" : "PROGRESS";
function $n(e, t) {
  var n = Qa(e);
  n.value === (n.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Vo) || (e.value = t ?? "");
}
function Xo(e, t) {
  var n = Qa(e);
  n.checked !== (n.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function be(e, t, n, a) {
  var s = Qa(e);
  s[t] !== (s[t] = n) && (t === "loading" && (e[pi] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && Jo(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function Qa(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ks] ??= {
      [Go]: e.nodeName.includes("-"),
      [Ko]: e.namespaceURI === Hi
    }
  );
}
var As = /* @__PURE__ */ new Map();
function Jo(e) {
  var t = e.getAttribute("is") || e.nodeName, n = As.get(t);
  if (n) return n;
  As.set(t, n = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = li(s);
    for (var o in a)
      a[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && n.push(o);
    s = Ys(s);
  }
  return n;
}
function Qo(e, t, n = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Zi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = ha(e) ? pa(l) : l, n(l), Ee !== null && a.add(Ee), await Ca(), l !== (l = t())) {
      var o = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var u = e.value.length;
        o === c && c === i && u > i ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = o, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  St(t) == null && e.value && (n(ha(e) ? pa(e.value) : e.value), Ee !== null && a.add(Ee)), Va(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Ee
      );
      if (a.has(l))
        return;
    }
    ha(e) && s === pa(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ha(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function pa(e) {
  return e === "" ? null : +e;
}
class Za {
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
          Za.entries.set(n.target, n);
          for (var a of this.#e.get(n.target) || [])
            a(n);
        }
      }
    ));
  }
}
var Zo = /* @__PURE__ */ new Za({
  box: "border-box"
});
function za(e, t, n) {
  var a = Zo.observe(e, () => n(e[t]));
  na(() => (St(() => n(e[t])), a));
}
function ga(e, t) {
  return e === t || e?.[zn] === t;
}
function Cn(e = {}, t, n, a) {
  var s = (
    /** @type {ComponentContext} */
    bt.r
  ), l = (
    /** @type {Effect} */
    Me
  );
  return na(() => {
    var o, c;
    return Va(() => {
      o = c, c = [], St(() => {
        ga(n(...c), e) || (t(e, ...c), o && ga(n(...o), e) && t(null, ...o));
      });
    }), () => {
      let i = l;
      for (; i !== s && i.parent !== null && i.parent.f & Ea; )
        i = i.parent;
      const u = () => {
        c && ga(n(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function $o(e, t) {
  Qi(window, ["resize"], () => bn(() => t(window[e])));
}
function Y(e, t, n, a) {
  var s = !0, l = (n & Ii) !== 0, o = (n & Fi) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => o && s ? (u ??= /* @__PURE__ */ kr(
    /** @type {() => V} */
    a
  ), r(u)) : (i && (i = !1, c = o ? St(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let m;
  if (l) {
    var v = zn in e || hi in e;
    m = tr(e, t)?.set ?? (v && t in e ? (M) => e[t] = M : void 0);
  }
  var g, x = !1;
  l ? [g, x] = Xi(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), m && (Si(), m(g)));
  var S;
  if (S = () => {
    var M = (
      /** @type {V} */
      e[t]
    );
    return M === void 0 ? d() : (i = !0, M);
  }, (n & Ni) === 0)
    return S;
  if (m) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, j) {
        return arguments.length > 0 ? ((!j || p || x) && m(j ? S() : M), M) : S();
      })
    );
  }
  var _ = !1, E = ((n & Li) !== 0 ? kr : Ua)(() => (_ = !1, S()));
  l && r(E);
  var P = (
    /** @type {Effect} */
    Me
  );
  return (
    /** @type {() => V} */
    (function(M, j) {
      if (arguments.length > 0) {
        const K = j ? r(E) : l ? He(M) : M;
        return k(E, K), _ = !0, c !== void 0 && (c = K), M;
      }
      return gn && _ || (P.f & Ft) !== 0 ? E.v : r(E);
    })
  );
}
function _n(e) {
  bt === null && _i(), vt(() => {
    const t = St(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const ec = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(ec);
function tc(e) {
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
async function en(e, t = {}) {
  const n = await fetch(e + tc(t));
  if (!n.ok) {
    const a = await n.json().catch(() => ({}));
    throw new Error(`${e} ${n.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return n.json();
}
async function On(e, t) {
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
function Rs(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const We = {
  // --- reads
  photos: (e) => en("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => en("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => en("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => en("/api/triage/counts", { ...Rs(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => en("/api/triage/files"),
  screen: (e, t = {}) => en("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => en("/api/triage/tree", { path: e }),
  page: (e, t, n = 500) => en("/api/triage/page", { ...Rs(e), limit: n, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => en("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => On("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => On("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => On("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => On("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => On("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => On("/api/reveal", { id: e }),
  revealOrigin: (e) => On("/api/reveal", { origin: e }),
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
  rebuildStatus: () => en("/api/triage/rebuild")
};
function nc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function rc(e, t) {
  let n = 0;
  const a = (...s) => {
    clearTimeout(n), n = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(n), a.now = (...s) => {
    clearTimeout(n), e(...s);
  }, a;
}
const Ps = ["B", "KB", "MB", "GB", "TB"];
function Xt(e) {
  let t = Number(e) || 0, n = 0;
  for (; t >= 1e3 && n < Ps.length - 1; )
    t /= 1e3, n++;
  return `${t < 10 && n > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ps[n]}`;
}
function qe(e) {
  return (Number(e) || 0).toLocaleString();
}
const ir = "G:\\photos", Cs = [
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
      value: t ? `${ir}\\${t}\\${e.key}` : `${ir}\\${e.key}`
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
function Pl(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const n = e.slice(0, t), a = ir.toLowerCase();
  return n.toLowerCase().startsWith(a + "\\") ? n : "";
}
function $a(e, t) {
  const n = t.toLowerCase();
  return e.some((a) => n === a || n.startsWith(a + "\\"));
}
function ac(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function sc(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Cl(e, t) {
  if (!t) return null;
  const n = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && sc(a.term.value, t.value)
  );
  return n ? n.decision : null;
}
var lc = /* @__PURE__ */ I('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), ic = /* @__PURE__ */ I('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), oc = /* @__PURE__ */ I('<div class="line muted svelte-1vgp6n7">…</div>'), cc = /* @__PURE__ */ I('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), uc = /* @__PURE__ */ I('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), dc = /* @__PURE__ */ I('<div class="line muted svelte-1vgp6n7"> </div>'), fc = /* @__PURE__ */ I('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function vc(e, t) {
  ht(t, !0);
  let n = Y(t, "counts", 3, null), a = Y(t, "files", 3, null), s = Y(t, "filesAt", 3, null), l = Y(t, "stale", 3, !1), o = Y(t, "candidate", 3, null), c = Y(t, "busy", 3, !1);
  const i = /* @__PURE__ */ G(() => n() && o() ? n().candidate_excluded_paths - n().excluded_paths : 0);
  var u = fc(), d = h(u);
  let m;
  var v = b(h(d), 2);
  {
    var g = (N) => {
      var A = ic(), O = rt(A), z = h(O), J = h(z), pe = b(z, 2), le = h(pe), ie = b(pe, 4), fe = h(ie), ue = b(ie, 2), se = h(ue), de = b(O, 2);
      {
        var T = (Q) => {
          var U = lc(), te = b(h(U), 2), ve = h(te), B = b(te, 2), oe = h(B), ye = b(B, 4), me = h(ye), Oe = b(ye, 2), xe = h(Oe), Te = b(Oe, 2), Ne = h(Te);
          H(
            (De, at, ke, he, Se) => {
              L(ve, `kept ${De ?? ""}`), L(oe, at), L(me, `excluded ${ke ?? ""}`), L(xe, he), L(Ne, `${r(i) >= 0 ? "+" : ""}${Se ?? ""} excluded`);
            },
            [
              () => qe(n().candidate_kept_paths),
              () => Xt(n().candidate_kept_bytes),
              () => qe(n().candidate_excluded_paths),
              () => Xt(n().candidate_excluded_bytes),
              () => qe(r(i))
            ]
          ), R(Q, U);
        };
        ne(de, (Q) => {
          o() && Q(T);
        });
      }
      H(
        (Q, U, te, ve) => {
          L(J, `kept ${Q ?? ""}`), L(le, U), L(fe, `excluded ${te ?? ""}`), L(se, ve);
        },
        [
          () => qe(n().kept_paths),
          () => Xt(n().kept_bytes),
          () => qe(n().excluded_paths),
          () => Xt(n().excluded_bytes)
        ]
      ), R(N, A);
    }, x = (N) => {
      var A = oc();
      R(N, A);
    };
    ne(v, (N) => {
      n() ? N(g) : N(x, -1);
    });
  }
  var S = b(d, 2);
  let p;
  var _ = h(S), E = b(h(_), 3), P = h(E), M = b(E, 2);
  {
    var j = (N) => {
      var A = cc();
      R(N, A);
    };
    ne(M, (N) => {
      l() && a() && a() !== "loading" && N(j);
    });
  }
  var K = b(_, 2);
  {
    var Z = (N) => {
      var A = uc(), O = rt(A);
      let z;
      var J = h(O), pe = h(J), le = b(J, 2), ie = h(le), fe = b(le, 4), ue = h(fe), se = b(fe, 2), de = h(se), T = b(O, 2), Q = h(T);
      H(
        (U, te, ve, B) => {
          z = Pe(O, 1, "line svelte-1vgp6n7", null, z, { outdated: l() }), L(pe, `kept ${U ?? ""}`), L(ie, te), L(ue, `excluded ${ve ?? ""}`), L(de, B), L(Q, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => qe(a().kept_files),
          () => Xt(a().kept_bytes),
          () => qe(a().excluded_files),
          () => Xt(a().excluded_bytes)
        ]
      ), R(N, A);
    }, re = (N) => {
      var A = dc(), O = h(A);
      H(() => L(O, a() === "loading" ? "counting…" : "not counted yet")), R(N, A);
    };
    ne(K, (N) => {
      a() && a() !== "loading" ? N(Z) : N(re, -1);
    });
  }
  H(() => {
    m = Pe(d, 1, "block svelte-1vgp6n7", null, m, { busy: c() }), p = Pe(S, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), E.disabled = a() === "loading", L(P, a() === "loading" ? "counting…" : "recount");
  }), ee("click", E, function(...N) {
    t.onfiles?.apply(this, N);
  }), R(e, u), pt();
}
Mt(["click"]);
const Da = "http://www.w3.org/2000/svg", Ln = {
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
}, vn = {
  ...Ln,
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
}, hc = [
  { dark: "tint", light: "tintLight", base: Ln },
  { dark: "sheet", light: "sheetLight", base: vn },
  { dark: "control", light: "controlLight", base: vn },
  { dark: "ink", light: "inkLight", base: vn },
  { dark: "tally", light: "tallyLight", base: vn },
  { dark: "tallyInk", light: "tallyInkLight", base: vn }
], qa = /* @__PURE__ */ new Set();
let Jt = { ...vn };
function pc() {
  return Jt;
}
function _a(e) {
  Jt = bc(e), es();
  for (const t of qa) t(Jt);
  return Jt;
}
function gc(e) {
  return qa.add(e), () => qa.delete(e);
}
function br(e, t) {
  const n = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(n) ? n : t;
}
function _c(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: ct(br(e.r, t.r), 0, 255),
    g: ct(br(e.g, t.g), 0, 255),
    b: ct(br(e.b, t.b), 0, 255),
    a: ct(br(e.a, t.a), 0, 1)
  };
}
function bc(e) {
  const t = e && typeof e == "object" ? e : {}, n = {};
  for (const [a, s] of Object.entries(vn))
    typeof s == "boolean" ? n[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? n[a] = _c(t[a], s) : n[a] = br(t[a], s);
  return n;
}
function Dt({ r: e, g: t, b: n, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(n)}, ${Ve(a, 3)})`;
}
function Ve(e, t = 2) {
  const n = 10 ** t;
  return Math.round(e * n) / n;
}
function Os(e, t) {
  const n = 0.4 + ct(e, 0, 100) / 100 * 5;
  return { width: n, blur: n * (1 - ct(t, 0, 100) / 100) };
}
function Ls(e, t) {
  const n = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (n > Math.PI * 1.5 && n < Math.PI * 3.5 || n < Math.PI * -0.5 ? ct(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(n) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return ct(l ** (0.1 + ct(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const mc = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function wc(e, t, n) {
  const a = ct(n.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(n.shapeRadius, s, l), c = s - o, i = l - o, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const x = g / u * (Math.PI / 2);
    d.push([o * Math.cos(x) ** (2 / a), o * Math.sin(x) ** (2 / a)]);
  }
  const m = [], v = (g, x, S, p) => {
    let _ = Math.atan2(g, -x);
    _ < 0 && (_ += Math.PI * 2);
    let E = Math.atan2(p, S);
    E < 0 && (E += Math.PI * 2);
    const P = Ve(Ls(E, n), 3);
    m.push(`rgba(255, 255, 255, ${P}) ${Ve(_ / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -l, 0, 1);
  for (const [g, x, S] of mc)
    for (let p = 0; p <= u; p++) {
      const [_, E] = d[S ? u - p : p];
      v(g * (c + _), x * (i + E), g * _ ** (a - 1), -x * E ** (a - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Ve(Ls(Math.PI / 2, n), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function es() {
  const e = Jt, t = document.documentElement.style, n = Os(e.refFresnelRange, e.refFresnelHardness), a = Os(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ve(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ve(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dt(e.tint)), t.setProperty("--glass-tint-light", Dt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dt(e.control)), t.setProperty("--glass-ctl-light", Dt(e.controlLight)), t.setProperty("--glass-text-dark", Dt(e.ink)), t.setProperty("--glass-text-light", Dt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dt(e.tally)), t.setProperty("--glass-tint-tally-light", Dt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ve(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ve(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ve(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ve(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ve(e.shadowX)}px ${Ve(-e.shadowY)}px ${Ve(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ve(ct(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ve(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ve(Math.log2(ct(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ve(n.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ve(n.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ve(ct(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ve(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ve(a.blur)}px`);
}
function ct(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
function yc(e, t, n, a, s, l) {
  const o = Math.abs(e) - n + s, c = Math.abs(t) - a + s, i = Math.max(o, 0), u = Math.max(c, 0), d = l === 2 ? Math.hypot(i, u) : (i ** l + u ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + d - s;
}
function xc(e, t, n) {
  const a = e / 2, s = t / 2, l = ct(n.shapeRoundness, 2, 7), o = Math.min(n.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(n.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, n.refFactor), u = (v, g) => yc(v - a, g - s, a, s, o, l), d = 256, m = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, x = Math.asin(ct(g * g, 0, 1)), S = Math.asin(ct(Math.sin(x) / i, 0, 1));
    m[v] = Math.tan(x - S) * c;
  }
  return (v, g) => {
    const x = -u(v, g);
    if (x < 0 || x >= c) return null;
    const S = m[Math.round(x / c * d)];
    if (S === 0) return null;
    const p = 0.75, _ = u(v + p, g) - u(v - p, g), E = u(v, g + p) - u(v, g - p), P = Math.hypot(_, E);
    if (P === 0) return null;
    const M = -S / P;
    return { dx: _ * M, dy: E * M };
  };
}
function kc(e, t, n) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), u = new Float32Array(c);
  let d = 0;
  for (let v = 0; v < t; v++)
    for (let g = 0; g < e; g++) {
      const x = n(g + 0.5, v + 0.5);
      if (!x) continue;
      const S = v * e + g;
      i[S] = x.dx, u[S] = x.dy;
      const p = Math.hypot(x.dx, x.dy);
      p > d && (d = p);
    }
  const m = d > 0 ? 127 / d : 0;
  for (let v = 0; v < c; v++) {
    const g = v * 4;
    o[g] = 128 + ct(Math.round(i[v] * m), -127, 127), o[g + 1] = 128 + ct(Math.round(u[v] * m), -127, 127), o[g + 2] = 128, o[g + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: d * 2 };
}
const ba = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ma(e, t, n) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ve(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${n}"/>`;
}
let fr = null, Sc = 0;
function Ec() {
  if (fr) return fr;
  const e = document.createElementNS(Da, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), fr = document.createElementNS(Da, "defs"), e.appendChild(fr), document.body.appendChild(e), fr;
}
function Hn(e) {
  const t = `glass-refract-${++Sc}`, n = document.createElementNS(Da, "filter");
  n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("filterUnits", "userSpaceOnUse"), Ec().appendChild(n);
  let a = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, u = "";
  function d() {
    e.style.setProperty("--glass-pre", Jt.blurEdge ? "" : u), e.style.setProperty("--glass-post", Jt.blurEdge ? u : "");
  }
  function m() {
    const _ = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return _.endsWith("px") ? { ...Jt, shapeRadius: Number.parseFloat(_) } : Jt;
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", wc(a, s, m()));
  }
  function g() {
    if (a < 2 || s < 2) return;
    const _ = m(), E = kc(a, s, xc(a, s, _)), P = _.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(a)), n.setAttribute("height", String(s)), n.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + ma(E.scale * (1 + P), ba[0], "r") + ma(E.scale, ba[1], "g") + ma(E.scale * (1 - P), ba[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${t}-${++l}`, u = `url(#${n.id})`, d(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", d()), i = c.map((M) => Jt[M]).join(" ");
  }
  function x() {
    o || (o = requestAnimationFrame(() => {
      o = 0, g();
    }));
  }
  const S = new ResizeObserver(([_]) => {
    const E = _.borderBoxSize?.[0], P = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(_.contentRect.width), h: Math.round(_.contentRect.height) };
    P.w === a && P.h === s || (a = P.w, s = P.h, v(), x());
  });
  S.observe(e);
  const p = gc(() => {
    v(), c.map((_) => Jt[_]).join(" ") !== i ? x() : d();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), p(), S.disconnect(), n.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const Mc = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Ol(e) {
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
  const l = vr(s), o = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [i, u] = Mc[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = vr(d)[vr(d).indexOf(t) + u];
    else if (d) {
      const m = vr(d);
      c = l[l.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + u];
    else {
      const m = [...n.querySelectorAll("[data-col]")], v = m[m.indexOf(s) + u], g = v ? vr(v) : [];
      c = g.find((x) => x.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function vr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Jr(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var Tc = /* @__PURE__ */ I('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Ac = /* @__PURE__ */ I('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Rc(e, t) {
  ht(t, !0);
  let n = Y(t, "items", 19, () => []), a = Y(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(0);
  vt(() => {
    k(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - r(s).offsetWidth - 8)), !0), k(o, Math.max(8, Math.min(t.y, window.innerHeight - r(s).offsetHeight - 8)), !0);
  }), _n(() => {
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
  var i = Ac();
  It("pointerdown", Pt, (d) => r(s) && !r(s).contains(d.target) && a()()), It("scroll", Pt, () => a()()), It("blur", Pt, () => a()()), It("keydown", Pt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  $e(i, 21, n, (d) => d.label, (d, m) => {
    var v = Tc(), g = h(v), x = h(g);
    H(() => L(x, r(m).label)), ee("click", v, () => c(r(m))), R(d, v);
  }), Cn(i, (d) => k(s, d), () => r(s)), Bn(i, (d) => Hn?.(d)), H(() => u = Ht(i, "", u, { left: `${r(l) ?? ""}px`, top: `${r(o) ?? ""}px` })), ee("keydown", i, function(...d) {
    Ol?.apply(this, d);
  }), ee("contextmenu", i, (d) => d.preventDefault()), Xr(1, i, () => Jr, () => ({ duration: 140 })), Xr(2, i, () => Jr, () => ({ duration: 90 })), R(e, i), pt();
}
Mt(["keydown", "contextmenu", "click"]);
function mr(e, t = "long") {
  const [n, a, s] = e.split("-").map(Number);
  return new Date(n, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
let Ns = "";
var Pc = /* @__PURE__ */ I('<span class="badge"> </span>'), Cc = /* @__PURE__ */ I('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Oc = /* @__PURE__ */ I('<button class="link">Clear</button>'), Lc = /* @__PURE__ */ I('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Nc = /* @__PURE__ */ I('<span class="n"> </span>'), Ic = /* @__PURE__ */ I('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Fc = /* @__PURE__ */ I('<p class="quiet svelte-19tg5h7"> </p>'), zc = /* @__PURE__ */ I('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Dc = /* @__PURE__ */ I('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function qc(e, t) {
  ht(t, !0);
  let n = Y(t, "dimensions", 19, () => []), a = Y(t, "filters", 19, () => ({})), s = Y(t, "photos", 3, null), l = Y(t, "onfilter", 3, () => {
  }), o = Y(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ X(He(Ns)), u = /* @__PURE__ */ X("");
  const d = (A) => a()[A] ?? [], m = /* @__PURE__ */ G(() => n().some((A) => d(A.name).length > 0)), v = /* @__PURE__ */ G(() => n().find((A) => A.name === r(i)) ?? n().find((A) => d(A.name).length > 0) ?? n()[0]), g = /* @__PURE__ */ G(() => r(u).trim().toLowerCase().split(/\s+/)), x = /* @__PURE__ */ G(() => (r(v)?.options ?? []).filter((A) => r(g).every((O) => A.label.toLowerCase().includes(O))));
  function S(A) {
    k(i, Ns = A, !0), k(u, "");
  }
  function p(A) {
    const O = d(r(v).name);
    l()(r(v).name, O.includes(A) ? O.filter((z) => z !== A) : [...O, A]);
  }
  var _ = Dc(), E = rt(_), P = h(E);
  $e(P, 21, n, (A) => A.name, (A, O) => {
    const z = /* @__PURE__ */ G(() => d(r(O).name).length);
    var J = Cc();
    let pe;
    var le = h(J), ie = h(le), fe = b(le, 2);
    {
      var ue = (se) => {
        var de = Pc(), T = h(de);
        H(() => L(T, r(z))), R(se, de);
      };
      ne(fe, (se) => {
        r(z) && se(ue);
      });
    }
    H(() => {
      pe = Pe(J, 1, "item kind svelte-19tg5h7", null, pe, { here: r(O) === r(v) }), be(J, "aria-selected", r(O) === r(v)), be(J, "data-current", r(O) === r(v)), L(ie, r(O).title);
    }), ee("click", J, () => S(r(O).name)), R(A, J);
  });
  var M = b(P, 2);
  {
    var j = (A) => {
      var O = zc(), z = h(O), J = h(z), pe = h(J), le = b(J, 2);
      {
        var ie = (T) => {
          var Q = Oc();
          ee("click", Q, () => l()(r(v).name, [])), R(T, Q);
        }, fe = /* @__PURE__ */ G(() => d(r(v).name).length);
        ne(le, (T) => {
          r(fe) && T(ie);
        });
      }
      var ue = b(z, 2);
      {
        var se = (T) => {
          var Q = Lc();
          H(() => be(Q, "aria-label", `Search ${r(v).title ?? ""}`)), Qo(Q, () => r(u), (U) => k(u, U)), R(T, Q);
        };
        ne(ue, (T) => {
          r(v).options.length > c && T(se);
        });
      }
      var de = b(ue, 2);
      $e(
        de,
        21,
        () => r(x),
        (T) => T.value,
        (T, Q) => {
          const U = /* @__PURE__ */ G(() => d(r(v).name).includes(r(Q).value));
          var te = Ic();
          let ve;
          var B = b(h(te), 2), oe = h(B), ye = b(B, 2);
          {
            var me = (Oe) => {
              var xe = Nc(), Te = h(xe);
              H((Ne) => L(Te, Ne), [() => qe(r(Q).count)]), R(Oe, xe);
            };
            ne(ye, (Oe) => {
              r(Q).count !== null && Oe(me);
            });
          }
          H(() => {
            ve = Pe(te, 1, "item", null, ve, { on: r(U) }), be(te, "aria-checked", r(U)), be(te, "title", r(Q).label), L(oe, r(Q).label);
          }), ee("click", te, () => p(r(Q).value)), R(T, te);
        },
        (T) => {
          var Q = Fc(), U = h(Q);
          H(() => L(U, r(u) ? "No match" : "Nothing here")), R(T, Q);
        }
      ), H(() => {
        be(O, "aria-label", r(v).title), L(pe, r(v).title);
      }), R(A, O);
    };
    ne(M, (A) => {
      r(v) && A(j);
    });
  }
  var K = b(E, 2), Z = h(K), re = h(Z), N = b(Z, 2);
  H(
    (A) => {
      L(re, A), N.disabled = !r(m);
    },
    [
      () => s() === null ? "" : `${qe(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), ee("click", N, () => o()()), R(e, _), pt();
}
Mt(["click"]);
var jc = /* @__PURE__ */ I('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function wa(e, t) {
  ht(t, !0);
  let n = Y(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  _n(() => {
    const c = r(a).querySelector('[data-item][data-current="true"]') ?? r(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = jc();
  let l;
  var o = h(s);
  qo(o, () => t.children), Cn(s, (c) => k(a, c), () => r(a)), Bn(s, (c) => Hn?.(c)), H(() => {
    be(s, "aria-label", t.label), l = Ht(s, "", l, { left: `${n() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...c) {
    Ol?.apply(this, c);
  }), Xr(1, s, () => Jr, () => ({ duration: 180 })), Xr(2, s, () => Jr, () => ({ duration: 110 })), R(e, s), pt();
}
Mt(["keydown"]);
const Ll = "photos.stack", ts = [
  { value: "pile", label: "Pile" },
  { value: "fan", label: "Fan" },
  { value: "sheaf", label: "Sheaf" }
], ya = { on: !0, look: ts[0].value, level: null };
function Bc(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ya };
  }
  return t === null || typeof t != "object" ? { ...ya } : {
    on: t.on !== !1,
    look: ts.some((n) => n.value === t.look) ? t.look : ya.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Hc() {
  return Bc(localStorage.getItem(Ll));
}
function Is({ on: e, look: t, level: n }) {
  const a = { on: e, look: t, level: n };
  return localStorage.setItem(Ll, JSON.stringify(a)), a;
}
function Uc(e, t) {
  return e.level === null || t.some((n) => n.value === e.level) ? e : { ...e, level: null };
}
function Fs(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Yc = /* @__PURE__ */ I('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Wc = /* @__PURE__ */ I('<button role="radio" data-item=""> </button>'), Gc = /* @__PURE__ */ I('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Kc = /* @__PURE__ */ I('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Vc = /* @__PURE__ */ I('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Xc = /* @__PURE__ */ I('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Jc = /* @__PURE__ */ I('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Qc(e, t) {
  ht(t, !0);
  let n = Y(t, "offered", 3, null), a = Y(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = Y(t, "none", 3, !1), l = Y(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ G(() => n()?.levels ?? []), c = /* @__PURE__ */ G(() => t.stacking.level ?? n()?.default);
  let i = /* @__PURE__ */ X(null);
  function u(P) {
    const M = { ...t.stacking, ...P };
    a().stacks > 0 ? k(i, M, !0) : l()(M);
  }
  function d(P) {
    P !== r(c) && u({ level: P === n().default ? null : P });
  }
  var m = Jc(), v = h(m), g = b(h(v), 2);
  let x;
  var S = b(v, 2);
  {
    var p = (P) => {
      var M = Vc(), j = rt(M), K = b(h(j), 2);
      $e(K, 21, () => ts, (O) => O.value, (O, z) => {
        var J = Yc();
        let pe;
        var le = h(J), ie = b(le);
        H(() => {
          pe = Pe(J, 1, "look svelte-qfl0n1", null, pe, { on: t.stacking.look === r(z).value }), be(J, "aria-checked", t.stacking.look === r(z).value), Pe(le, 1, `mini ${r(z).value ?? ""}`, "svelte-qfl0n1"), L(ie, ` ${r(z).label ?? ""}`);
        }), ee("click", J, () => l()({ ...t.stacking, look: r(z).value })), R(O, J);
      });
      var Z = b(j, 2);
      {
        var re = (O) => {
          var z = Gc(), J = b(h(z), 2);
          $e(J, 21, () => r(o), (pe) => pe.value, (pe, le) => {
            var ie = Wc();
            let fe;
            var ue = h(ie);
            H(() => {
              fe = Pe(ie, 1, "segment svelte-qfl0n1", null, fe, { on: r(le).value === r(c) }), be(ie, "aria-checked", r(le).value === r(c)), L(ue, r(le).label);
            }), ee("click", ie, () => d(r(le).value)), R(pe, ie);
          }), R(O, z);
        };
        ne(Z, (O) => {
          r(o).length && O(re);
        });
      }
      var N = b(Z, 2);
      {
        var A = (O) => {
          var z = Kc();
          R(O, z);
        };
        ne(N, (O) => {
          s() && O(A);
        });
      }
      R(P, M);
    };
    ne(S, (P) => {
      t.stacking.on && P(p);
    });
  }
  var _ = b(S, 2);
  {
    var E = (P) => {
      var M = Xc(), j = h(M), K = h(j), Z = b(j, 2), re = h(Z), N = b(re, 2);
      H(
        (A) => L(K, `This clears your selection of ${A ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => qe(a().photos)]
      ), ee("click", re, () => k(i, null)), ee("click", N, () => {
        const A = r(i);
        k(i, null), l()(A);
      }), R(P, M);
    };
    ne(_, (P) => {
      r(i) && P(E);
    });
  }
  H(() => {
    be(v, "aria-checked", t.stacking.on), x = Pe(g, 1, "switch svelte-qfl0n1", null, x, { on: t.stacking.on });
  }), ee("click", v, () => u({ on: !t.stacking.on })), R(e, m), pt();
}
Mt(["click"]);
const Nl = "photos.theme", Il = "dark";
function Fl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Il;
}
function Zc() {
  const e = localStorage.getItem(Nl), t = e === "dark" || e === "light" ? e : Il;
  return document.documentElement.dataset.theme = t, t;
}
function zl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Nl, e), e;
}
var zs = /* @__PURE__ */ I('<span class="badge"> </span>'), $c = /* @__PURE__ */ I("Filters<!>", 1), eu = /* @__PURE__ */ I("Stacks<!>", 1), tu = /* @__PURE__ */ I('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), nu = /* @__PURE__ */ I('<span class="spin svelte-zne36e" aria-label="loading"></span>'), ru = /* @__PURE__ */ I('<button class="menu svelte-zne36e"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), au = /* @__PURE__ */ I('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), su = /* @__PURE__ */ I('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), lu = /* @__PURE__ */ I('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), iu = /* @__PURE__ */ I('<button class="menu svelte-zne36e">Triage</button>'), ou = /* @__PURE__ */ I('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), cu = /* @__PURE__ */ I('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), uu = /* @__PURE__ */ I('<button class="menu go svelte-zne36e">Stack these</button>'), du = /* @__PURE__ */ I('<div class="glass selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu svelte-zne36e" title="Copy the selected ids">Share</button> <button class="menu svelte-zne36e">Clear</button></div>'), fu = /* @__PURE__ */ I('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function vu(e, t) {
  ht(t, !0);
  const n = (f, y = tn, F) => {
    let W = /* @__PURE__ */ Ua(() => di(F?.(), !1));
    var V = tu();
    let $;
    var C = h(V);
    {
      var q = (_e) => {
        var Ae = Fn();
        H(() => L(Ae, r(fe))), R(_e, Ae);
      }, ae = (_e) => {
        var Ae = $c(), Fe = b(rt(Ae));
        {
          var Qe = (Be) => {
            var Ce = zs(), ze = h(Ce);
            H(() => L(ze, r(ue))), R(Be, Ce);
          };
          ne(Fe, (Be) => {
            r(ue) && Be(Qe);
          });
        }
        R(_e, Ae);
      }, we = (_e) => {
        var Ae = eu(), Fe = b(rt(Ae));
        {
          var Qe = (Be) => {
            var Ce = zs(), ze = h(Ce);
            H((Ot) => L(ze, Ot), [() => qe(c())]), R(Be, Ce);
          };
          ne(Fe, (Be) => {
            o().on && c() !== null && Be(Qe);
          });
        }
        R(_e, Ae);
      };
      ne(C, (_e) => {
        y() === "sort" ? _e(q) : y() === "filters" ? _e(ae, 1) : _e(we, -1);
      });
    }
    H(() => {
      $ = Pe(V, 1, "menu svelte-zne36e", null, $, { open: r(N) === y(), on: r(W) }), be(V, "aria-expanded", r(N) === y());
    }), ee("click", V, (_e) => te(y(), _e)), R(f, V);
  };
  let a = Y(t, "facets", 3, null), s = Y(t, "filters", 19, () => ({})), l = Y(t, "sort", 3, "newest"), o = Y(t, "stacking", 19, () => ({ on: !1, look: "pile", level: null })), c = Y(t, "total", 3, null), i = Y(t, "tiles", 3, null), u = Y(t, "loading", 3, !1), d = Y(t, "day", 3, null), m = Y(t, "selecting", 3, !1), v = Y(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = Y(t, "onfilter", 3, () => {
  }), x = Y(t, "onsort", 3, () => {
  }), S = Y(t, "onstack", 3, () => {
  }), p = Y(t, "onclear", 3, () => {
  }), _ = Y(t, "onday", 3, () => {
  }), E = Y(t, "onleaveday", 3, () => {
  }), P = Y(t, "onselecting", 3, () => {
  }), M = Y(t, "onshare", 3, () => {
  }), j = Y(t, "ondeselect", 3, () => {
  }), K = Y(t, "onstackthese", 3, null), Z = Y(t, "fixing", 3, !1), re = Y(t, "ontriage", 3, () => {
  }), N = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), A = /* @__PURE__ */ X(He(Fl())), O = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(0), J = /* @__PURE__ */ X(null);
  const pe = /* @__PURE__ */ G(() => i() ?? c()), le = /* @__PURE__ */ G(() => (a()?.dimensions ?? []).filter((f) => f.options.length > 0 || s()[f.name]?.length)), ie = /* @__PURE__ */ G(() => a()?.sorts ?? []), fe = /* @__PURE__ */ G(() => r(ie).find((f) => f.value === l())?.label ?? l()), ue = /* @__PURE__ */ G(() => Object.values(s()).reduce((f, y) => f + y.length, 0)), se = /* @__PURE__ */ G(() => r(le).flatMap((f) => (s()[f.name] ?? []).map((y) => ({
    dimension: f.name,
    value: y,
    title: f.title,
    label: f.options.find((F) => F.value === y)?.label ?? String(y)
  }))));
  function de(f) {
    g()(f.dimension, s()[f.dimension].filter((y) => y !== f.value));
  }
  const T = { sort: 216, filters: 540, stacks: 304 }, Q = /* @__PURE__ */ G(() => Math.min(T[r(N)] ?? 0, r(z))), U = /* @__PURE__ */ G(() => Math.max(0, Math.min((r(J)?.offsetLeft ?? 0) - 12, r(z) - r(Q))));
  function te(f, y) {
    k(J, y.currentTarget, !0), k(N, r(N) === f ? "" : f, !0);
  }
  function ve() {
    k(N, ""), r(J)?.focus({ preventScroll: !0 });
  }
  function B(f) {
    f.key === "Escape" && r(N) && ve();
  }
  function oe(f) {
    r(N) && !f.target.closest(".popover, [aria-haspopup]") && k(N, "");
  }
  function ye(f) {
    r(N) && !f.target.closest(".popover, [aria-haspopup]") && k(N, "");
  }
  vt(() => {
    d()?.day, k(N, "");
  }), _n(() => {
    const f = new ResizeObserver(([y]) => {
      const F = Math.round(y.borderBoxSize?.[0]?.blockSize ?? y.contentRect.height);
      document.documentElement.style.setProperty("--header-h", F + "px");
    });
    return f.observe(r(O)), () => {
      f.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var me = fu();
  It("keydown", Pt, B), It("pointerdown", Pt, oe), It("focusin", Pt, ye);
  var Oe = rt(me), xe = h(Oe), Te = h(xe), Ne = h(Te), De = h(Ne), at = b(Ne, 2), ke = h(at), he = b(at, 2);
  {
    var Se = (f) => {
      var y = nu();
      R(f, y);
    };
    ne(he, (f) => {
      u() && f(Se);
    });
  }
  Bn(Te, (f) => Hn?.(f));
  var ge = b(xe, 2), Ie = h(ge), Le = h(Ie);
  {
    var Ge = (f) => {
      var y = ru(), F = rt(y), W = b(F, 2), V = h(W), $ = b(V, 2), C = h($), q = h(C), ae = b(C, 2), we = h(ae), _e = b($, 2), Ae = b(W, 2);
      n(Ae, () => "stacks", () => o().on), H(
        (Fe, Qe, Be, Ce) => {
          be(V, "title", Fe), V.disabled = !d().previous, L(q, Qe), L(we, Be), be(_e, "title", Ce), _e.disabled = !d().next;
        },
        [
          () => d().previous ? mr(d().previous) : "No earlier photos",
          () => mr(d().day),
          () => mr(d().day, "short"),
          () => d().next ? mr(d().next) : "No later photos"
        ]
      ), ee("click", F, () => E()()), ee("click", V, () => _()(d().previous)), ee("click", _e, () => _()(d().next)), R(f, y);
    }, dt = (f) => {
      var y = lu(), F = h(y);
      n(F, () => "sort");
      var W = b(F, 2);
      n(W, () => "filters", () => r(ue) > 0);
      var V = b(W, 2);
      n(V, () => "stacks", () => o().on);
      var $ = b(V, 2);
      let C;
      var q = b($, 2);
      {
        var ae = (we) => {
          var _e = su(), Ae = h(_e);
          $e(Ae, 17, () => r(se), (Qe) => Qe.dimension + " " + Qe.value, (Qe, Be) => {
            var Ce = au(), ze = h(Ce), Ot = h(ze);
            H(() => {
              be(Ce, "title", `${r(Be).title ?? ""}: ${r(Be).label ?? ""}`), be(Ce, "aria-label", `Remove ${r(Be).title ?? ""}: ${r(Be).label ?? ""}`), L(Ot, r(Be).label);
            }), ee("click", Ce, () => de(r(Be))), R(Qe, Ce);
          });
          var Fe = b(Ae, 2);
          ee("click", Fe, () => p()()), R(we, _e);
        };
        ne(q, (we) => {
          r(se).length && we(ae);
        });
      }
      H(() => {
        C = Pe($, 1, "menu svelte-zne36e", null, C, { on: m() }), be($, "aria-checked", m());
      }), ee("click", $, () => P()(!m())), R(f, y);
    };
    ne(Le, (f) => {
      d() ? f(Ge) : f(dt, -1);
    });
  }
  var st = b(Le, 2), ft = h(st), lt = b(st, 2);
  {
    var Je = (f) => {
      var y = iu();
      ee("click", y, () => re()()), R(f, y);
    };
    ne(lt, (f) => {
      d() || f(Je);
    });
  }
  Bn(Ie, (f) => Hn?.(f));
  var je = b(Ie, 2);
  {
    var Tt = (f) => {
      wa(f, {
        label: "Sort",
        get left() {
          return r(U);
        },
        get width() {
          return r(Q);
        },
        children: (y, F) => {
          var W = cu();
          $e(W, 21, () => r(ie), (V) => V.value, (V, $) => {
            var C = ou();
            let q;
            var ae = h(C), we = h(ae);
            H(() => {
              q = Pe(C, 1, "item", null, q, { on: r($).value === l() }), be(C, "aria-checked", r($).value === l()), be(C, "data-current", r($).value === l()), L(we, r($).label);
            }), ee("click", C, () => {
              x()(r($).value), ve();
            }), R(V, C);
          }), R(y, W);
        },
        $$slots: { default: !0 }
      });
    }, mt = (f) => {
      wa(f, {
        label: "Filters",
        get left() {
          return r(U);
        },
        get width() {
          return r(Q);
        },
        children: (y, F) => {
          qc(y, {
            get dimensions() {
              return r(le);
            },
            get filters() {
              return s();
            },
            get photos() {
              return r(pe);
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
    }, wt = (f) => {
      wa(f, {
        label: "Stacks",
        get left() {
          return r(U);
        },
        get width() {
          return r(Q);
        },
        children: (y, F) => {
          {
            let W = /* @__PURE__ */ G(() => a()?.stacking), V = /* @__PURE__ */ G(() => !u() && c() !== null && c() === i());
            Qc(y, {
              get stacking() {
                return o();
              },
              get offered() {
                return r(W);
              },
              get selected() {
                return v();
              },
              get none() {
                return r(V);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    ne(je, (f) => {
      r(N) === "sort" ? f(Tt) : r(N) === "filters" ? f(mt, 1) : r(N) === "stacks" && f(wt, 2);
    });
  }
  Cn(Oe, (f) => k(O, f), () => r(O));
  var it = b(Oe, 2);
  {
    var gt = (f) => {
      var y = du(), F = h(y), W = h(F), V = h(W), $ = b(W, 2), C = h($), q = b($, 2), ae = h(q), we = b(q, 2), _e = h(we), Ae = b(F, 2);
      {
        var Fe = (Ce) => {
          var ze = uu();
          H(() => ze.disabled = Z()), ee("click", ze, () => K()()), R(Ce, ze);
        };
        ne(Ae, (Ce) => {
          K() && Ce(Fe);
        });
      }
      var Qe = b(Ae, 2), Be = b(Qe, 2);
      Bn(y, (Ce) => Hn?.(Ce)), H(
        (Ce, ze) => {
          L(V, Ce), L(C, v().stacks === 1 ? "stack" : "stacks"), L(ae, ze), L(_e, v().photos === 1 ? "photo" : "photos");
        },
        [
          () => qe(v().stacks),
          () => qe(v().photos)
        ]
      ), ee("click", Qe, () => M()()), ee("click", Be, () => j()()), R(f, y);
    };
    ne(it, (f) => {
      v().stacks && !d() && f(gt);
    });
  }
  H(
    (f) => {
      L(De, f), L(ke, r(pe) === 1 ? "photo" : "photos"), be(st, "title", r(A) === "dark" ? "White background" : "Black background"), be(st, "aria-label", r(A) === "dark" ? "White background" : "Black background"), L(ft, r(A) === "dark" ? "☀" : "☾");
    },
    [() => r(pe) === null ? "…" : qe(r(pe))]
  ), ee("click", st, () => k(A, zl(r(A) === "dark" ? "light" : "dark"), !0)), za(ge, "clientWidth", (f) => k(z, f)), R(e, me), pt();
}
Mt(["click"]);
function hu(e) {
  const t = e.reduce((n, a) => a.shas.length > n.shas.length ? a : n);
  return { action: "join", photos: e.flatMap((n) => n.shas), stack: t.key };
}
function pu(e, t) {
  const n = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: n };
}
function gu(e) {
  return { action: "remove", photos: [e.s] };
}
function _u(e, t = []) {
  return { action: "reset", photos: [...e.map((n) => n.s), ...t] };
}
function bu(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Bt = 4, Qr = 220, mu = 340, ja = {
  plain: { gap: Bt, row: Bt, lead: 0, trail: 0 },
  pile: { gap: 22, row: 34, lead: 14, trail: 0 },
  fan: { gap: 28, row: 30, lead: 14, trail: 12 },
  sheaf: { gap: 10, row: 36, lead: 26, trail: 0 }
}, xr = 3;
function Zr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function wu(e, t, n, a, s, l = Bt) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, u = 1 / 0;
    for (; c < e.length && (i += Zr(e[c]), c++, u = (n - l * (c - o - 1)) / i, !(u <= Qr)); )
      ;
    if (u > Qr && !a) break;
    s(o, c, Math.round(Math.min(u, mu))), o = c;
  }
  return o;
}
function Dl(e, t, n, a = Bt) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const i = o === e.to - 1 ? n - l : Math.round(Zr(t[o]) * e.height);
    s.push({ index: o, x: l, w: i }), l += i + a;
  }
  return s;
}
function yu(e) {
  const t = (e.m ?? []).filter((n) => n.id !== e.id);
  return t.length <= xr ? t : Array.from({ length: xr }, (n, a) => t[Math.floor((a + 0.5) * t.length / xr)]);
}
const xa = Math.PI / 180, xu = [
  { turn: 1, x: 0.5, y: -0.55 },
  { turn: -0.8, x: -0.75, y: 0.35 },
  { turn: 0.45, x: -0.35, y: -1 }
];
function ku(e, t, n, a, s = 0) {
  const l = ja[e], o = [];
  for (let c = 0; c < Math.min(t, xr); c++) {
    const i = c + 1;
    if (e === "sheaf") {
      const u = (d) => {
        const m = 1 - Math.min(0.04, 14 / n) * i;
        return { x: 0, y: -d * i - a * (1 - m) / 2, r: 0, s: m };
      };
      o.push({ rest: u(t === 1 ? 11 : 8), open: u(t === 1 ? 20 : 15) });
    } else if (e === "fan") {
      const u = (d, m) => {
        const v = Math.asin(Math.min(0.2, d / (1.6 * a), d / n)) * (i / t);
        return { x: 1.1 * a * Math.sin(v), y: 1.1 * a * (1 - Math.cos(v)) - m * i, r: v / xa, s: 1 };
      };
      o.push({ rest: u(l.gap - 6, 2.5), open: u(l.gap + 14, 5) });
    } else {
      const u = xu[c], d = s % 2 ? -1 : 1, m = (v, g) => {
        const x = v * 0.42, S = u.x * d * x, p = u.y * x, _ = v - Math.max(Math.abs(S), Math.abs(p)), E = Math.min(g * xa, Math.asin(Math.min(1, 2 * _ / Math.max(n, a))));
        return { x: S, y: p, r: u.turn * d * E / xa, s: 1 };
      };
      o.push({ rest: m(l.gap - 6, 5), open: m(l.gap + 12, 8) });
    }
  }
  return o;
}
function Ds(e, t, n, a, s = Bt) {
  const l = jr(e, a.top, a.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Dl(i, t, n, s))
        u.x <= a.right && u.x + u.w >= a.left && o.push(u.index);
  }
  return o;
}
function jr(e, t, n) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const o = a + s >> 1;
    e[o].top + e[o].height < t ? a = o + 1 : s = o;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const o = a + s + 1 >> 1;
    e[o].top <= n ? a = o : s = o - 1;
  }
  return [l, Math.max(l, a)];
}
var Su = /* @__PURE__ */ I('<img class="thumb svelte-5g1i2z" alt=""/>'), Eu = /* @__PURE__ */ I('<span class="is svelte-5g1i2z">Cover</span>'), Mu = /* @__PURE__ */ I('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Tu = /* @__PURE__ */ I('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Au = /* @__PURE__ */ I('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Ru = /* @__PURE__ */ I('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Pu = /* @__PURE__ */ I('<button class="reset svelte-5g1i2z" type="button"> </button>'), Cu = /* @__PURE__ */ I('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Ou(e, t) {
  ht(t, !0);
  let n = Y(t, "frames", 19, () => []), a = Y(t, "cover", 3, null), s = Y(t, "origin", 3, null), l = Y(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = Y(t, "caption", 3, async () => null), c = Y(t, "onsameday", 3, null), i = Y(t, "name", 3, null), u = Y(t, "onfix", 3, () => {
  }), d = Y(t, "fixing", 3, !1), m = Y(t, "still", 3, !1), v = Y(t, "back", 3, !1), g = Y(t, "forward", 3, !1), x = Y(t, "onstep", 3, () => {
  }), S = Y(t, "onreveal", 3, () => {
  }), p = Y(t, "onclose", 3, () => {
  }), _ = /* @__PURE__ */ X(He(document.documentElement.clientWidth)), E = /* @__PURE__ */ X(He(document.documentElement.clientHeight));
  const P = 28, M = 84, j = 44, K = /* @__PURE__ */ G(() => r(_) < 640), Z = /* @__PURE__ */ G(() => r(K) ? 12 : 72), re = /* @__PURE__ */ G(() => n().length === 1 ? "one photograph" : `${n().length} frames in this stack`), N = /* @__PURE__ */ G(() => n().findIndex((C) => C.id === a()));
  let A = /* @__PURE__ */ X(null), O = /* @__PURE__ */ X(He(/* @__PURE__ */ new Set()));
  const z = 4, J = 25, pe = { x: 0, y: 0, w: 0, h: 0 }, le = /* @__PURE__ */ G(() => Math.max(0, r(_) - r(Z) * 2)), ie = /* @__PURE__ */ G(() => Math.max(0, r(E) - P - M)), fe = /* @__PURE__ */ G(() => r(le) > 0 && r(ie) > 0 ? T(n(), r(le), r(ie)) : n().map(() => pe));
  function ue(C, q, ae) {
    const we = [];
    let _e = 0, Ae = 0;
    for (let Fe = 0; Fe < C.length; Fe++)
      Ae += Zr(C[Fe]), Ae * ae + Bt * (Fe - _e) >= q && (we.push({ from: _e, to: Fe + 1, sum: Ae }), _e = Fe + 1, Ae = 0);
    return _e < C.length && we.push({ from: _e, to: C.length, sum: Ae }), we;
  }
  function se(C, q, ae) {
    return C.map((we, _e) => {
      const Ae = (q - Bt * (we.to - we.from - 1)) / we.sum;
      return _e === C.length - 1 && Ae > ae ? ae : Ae;
    });
  }
  function de(C, q, ae) {
    return se(C, q, ae).reduce((we, _e) => we + _e, 0) + Bt * (C.length - 1);
  }
  function T(C, q, ae) {
    let we = z, _e = Math.max(z, ae);
    for (let Ce = 0; Ce < J; Ce++) {
      const ze = (we + _e) / 2;
      de(ue(C, q, ze), q, ze) <= ae ? we = ze : _e = ze;
    }
    const Ae = ue(C, q, we), Fe = se(Ae, q, we), Qe = [];
    let Be = (ae - (Fe.reduce((Ce, ze) => Ce + ze, 0) + Bt * (Ae.length - 1))) / 2;
    return Ae.forEach((Ce, ze) => {
      const Ot = Fe[ze], wn = [];
      for (let Ue = Ce.from; Ue < Ce.to; Ue++) wn.push(Zr(C[Ue]) * Ot);
      const cr = wn.reduce((Ue, ln) => Ue + ln, 0) + Bt * (wn.length - 1);
      let yt = (q - cr) / 2;
      for (const Ue of wn)
        Qe.push({
          x: Math.round(yt),
          y: Math.round(Be),
          w: Math.round(Ue),
          h: Math.round(Ot)
        }), yt += Ue + Bt;
      Be += Ot + Bt;
    }), Qe;
  }
  function Q(C, q) {
    const ae = C.id === a() ? s() : l().get(C.id);
    if (!ae || !q.w || !q.h) return null;
    const we = ae.left + ae.width / 2 - (r(Z) + q.x + q.w / 2), _e = ae.top - r(te) + ae.height / 2 - (P + q.y + q.h / 2);
    return `translate(${we}px, ${_e}px) rotate(${ae.turn ?? 0}deg) scale(${ae.width / q.w}, ${ae.height / q.h})`;
  }
  let U = window.scrollY, te = /* @__PURE__ */ X(0);
  vt(() => {
    s(), U = window.scrollY;
  });
  let ve = /* @__PURE__ */ X(null);
  vt(() => {
    const C = a();
    k(ve, null);
    const q = setTimeout(
      async () => {
        const ae = await o()(C);
        C === a() && k(ve, ae, !0);
      },
      90
    );
    return () => clearTimeout(q);
  });
  const B = 1600;
  let oe = /* @__PURE__ */ X(!1), ye = 0;
  function me() {
    k(oe, !1), clearTimeout(ye), ye = setTimeout(() => k(oe, !0), B);
  }
  const Oe = 220;
  let xe = /* @__PURE__ */ X(!1), Te = 0;
  function Ne() {
    r(xe) || (k(te, window.scrollY - U), k(xe, !0), Te = setTimeout(p(), Oe));
  }
  function De(C, q = !1) {
    r(xe) || x()(C, q);
  }
  function at(C) {
    if (C.key === "Escape") {
      Ne();
      return;
    }
    C.key !== "ArrowLeft" && C.key !== "ArrowRight" || (C.preventDefault(), De(C.key === "ArrowLeft" ? -1 : 1, C.repeat));
  }
  function ke(C) {
    C.target.closest(".frame, .lane, .actions") || Ne();
  }
  function he(C) {
    r(xe) || (S()(C), Ne());
  }
  _n(() => (r(A)?.focus(), me(), () => {
    clearTimeout(ye), clearTimeout(Te);
  }));
  var Se = Cu();
  It("keydown", Pt, at), It("pointerdown", Pt, ke), It("pointermove", Pt, me);
  let ge;
  Ht(Se, "", {}, { "--leave": "220ms" });
  var Ie = h(Se);
  let Le;
  $e(Ie, 23, n, (C) => C.id, (C, q, ae) => {
    var we = Au();
    let _e, Ae;
    var Fe = h(we), Qe = h(Fe);
    {
      var Be = (yt) => {
        var Ue = Su();
        H(() => be(Ue, "src", `/t/${r(q).s ?? ""}.webp`)), R(yt, Ue);
      }, Ce = /* @__PURE__ */ G(() => r(ae) === r(N) || l().has(r(q).id));
      ne(Qe, (yt) => {
        r(Ce) && yt(Be);
      });
    }
    var ze = b(Qe, 2);
    let Ot;
    var wn = b(Fe, 2);
    {
      var cr = (yt) => {
        var Ue = Tu();
        let ln;
        var Ar = h(Ue);
        {
          var aa = (yn) => {
            var on = Eu();
            R(yn, on);
          }, Rr = (yn) => {
            var on = Mu();
            H(() => on.disabled = d()), ee("click", on, () => u()("cover", r(q))), R(yn, on);
          };
          ne(Ar, (yn) => {
            r(ae) === r(N) ? yn(aa) : yn(Rr, -1);
          });
        }
        var Pr = b(Ar, 2);
        H(() => {
          ln = Pe(Ue, 1, "tools svelte-5g1i2z", null, ln, { small: r(fe)[r(ae)].w < 236 }), Pr.disabled = d();
        }), ee("click", Pr, () => u()("remove", r(q))), R(yt, Ue);
      };
      ne(wn, (yt) => {
        n().length > 1 && i() && yt(cr);
      });
    }
    H(
      (yt, Ue, ln) => {
        _e = Pe(we, 1, "frame svelte-5g1i2z", null, _e, yt), Ae = Ht(we, "", Ae, Ue), be(ze, "src", `/d/${r(q).s ?? ""}.webp`), Ot = Pe(ze, 1, "svelte-5g1i2z", null, Ot, ln);
      },
      [
        () => ({
          cover: r(ae) === r(N),
          flies: r(ae) === r(N) || l().has(r(q).id)
        }),
        () => ({
          left: `${r(fe)[r(ae)].x ?? ""}px`,
          top: `${r(fe)[r(ae)].y ?? ""}px`,
          width: `${r(fe)[r(ae)].w ?? ""}px`,
          height: `${r(fe)[r(ae)].h ?? ""}px`,
          "--flight": Q(r(q), r(fe)[r(ae)])
        }),
        () => ({ loaded: r(O).has(r(q).id) })
      ]
    ), ee("click", Fe, () => he(r(q))), It("load", ze, () => k(O, new Set(r(O)).add(r(q).id), !0)), R(C, we);
  });
  var Ge = b(Ie, 2);
  let dt;
  var st = h(Ge), ft = h(st), lt = b(st, 2);
  {
    var Je = (C) => {
      var q = Ru(), ae = b(h(q)), we = h(ae);
      H(
        (_e) => {
          q.disabled = !r(ve)?.day, L(we, _e);
        },
        [() => r(ve)?.day ? qe(r(ve).count) : ""]
      ), ee("click", q, () => c()(a())), R(C, q);
    };
    ne(lt, (C) => {
      c() && C(Je);
    });
  }
  var je = b(lt, 2), Tt = b(je, 2);
  {
    var mt = (C) => {
      var q = Pu(), ae = h(q);
      H(() => {
        q.disabled = d(), L(ae, n().length > 1 ? "Reset stack" : "Put back in stack");
      }), ee("click", q, () => u()("reset")), R(C, q);
    }, wt = /* @__PURE__ */ G(() => i() && (n().length > 1 || bu(i())));
    ne(Tt, (C) => {
      r(wt) && C(mt);
    });
  }
  var it = b(Ge, 2);
  let gt, f;
  var y = h(it);
  Bn(y, (C) => Hn?.(C));
  var F = b(it, 2);
  let W, V;
  var $ = h(F);
  Bn($, (C) => Hn?.(C)), Cn(Se, (C) => k(A, C), () => r(A)), H(
    (C) => {
      ge = Pe(Se, 1, "glass pane svelte-5g1i2z", null, ge, {
        resting: r(oe),
        leaving: r(xe),
        still: m()
      }), be(Se, "aria-label", r(re)), Le = Ht(Ie, "", Le, { inset: `28px ${r(Z) ?? ""}px 84px` }), dt = Pe(Ge, 1, "glass actions svelte-5g1i2z", null, dt, { narrow: r(K) }), L(ft, C), gt = Pe(it, 1, "lane svelte-5g1i2z", null, gt, { narrow: r(K) }), f = Ht(it, "", f, {
        width: "44px",
        left: `${(r(K) ? r(Z) : (r(Z) - j) / 2) ?? ""}px`
      }), y.disabled = !v(), W = Pe(F, 1, "lane svelte-5g1i2z", null, W, { narrow: r(K) }), V = Ht(F, "", V, {
        width: "44px",
        right: `${(r(K) ? r(Z) : (r(Z) - j) / 2) ?? ""}px`
      }), $.disabled = !g();
    },
    [
      () => r(ve)?.day ? mr(r(ve).day, r(K) ? "short" : "long") : ""
    ]
  ), ee("click", je, () => he(n()[Math.max(0, r(N))])), ee("click", y, () => De(-1)), ee("click", $, () => De(1)), za(Se, "clientWidth", (C) => k(_, C)), za(Se, "clientHeight", (C) => k(E, C)), R(e, Se), pt();
}
Mt(["click"]);
var Lu = /* @__PURE__ */ I('<span class="err svelte-uzy12d"> </span>'), Nu = /* @__PURE__ */ I(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Iu = /* @__PURE__ */ I(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m archive.pipeline.triage_survey</code>, then reload.</span>`), Fu = /* @__PURE__ */ I('<span class="muted svelte-uzy12d"> </span>'), zu = /* @__PURE__ */ I('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Du(e, t) {
  ht(t, !0);
  let n = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function l() {
    k(a, !0), k(s, null);
    try {
      k(n, await We.probe(), !0);
    } catch (g) {
      k(s, String(g), !0);
    } finally {
      k(a, !1);
    }
  }
  var o = zu(), c = h(o), i = h(c), u = b(c, 2);
  {
    var d = (g) => {
      var x = Lu(), S = h(x);
      H(() => L(S, r(s))), R(g, x);
    }, m = (g) => {
      var x = Tl(), S = rt(x);
      {
        var p = (E) => {
          var P = Nu(), M = b(h(P), 2);
          H(
            (j) => L(M, ` above are formats the header
        reader cannot measure (${j ?? ""}) or files with no
        extension.`),
            [() => r(n).formats.join(" ")]
          ), R(E, P);
        }, _ = (E) => {
          var P = Iu(), M = h(P), j = h(M), K = b(M, 2), Z = h(K);
          H(
            (re) => {
              L(j, re), L(Z, r(n).command);
            },
            [() => qe(r(n).worklist)]
          ), R(E, P);
        };
        ne(S, (E) => {
          r(n).worklist === 0 ? E(p) : E(_, -1);
        });
      }
      R(g, x);
    }, v = (g) => {
      var x = Fu(), S = h(x);
      H(() => L(S, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), R(g, x);
    };
    ne(u, (g) => {
      r(s) ? g(d) : r(n) ? g(m, 1) : g(v, -1);
    });
  }
  H(() => {
    c.disabled = r(a), L(i, r(a) ? "counting…" : "Check the dimension probe's worklist");
  }), ee("click", c, l), R(e, o), pt();
}
Mt(["click"]);
var qu = /* @__PURE__ */ I('<p class="bad svelte-1xjbga"> </p>'), ju = /* @__PURE__ */ I('<pre class="svelte-1xjbga"> </pre>'), Bu = /* @__PURE__ */ I('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Hu = /* @__PURE__ */ I(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Uu = /* @__PURE__ */ I('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Yu = /* @__PURE__ */ I('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Wu = /* @__PURE__ */ I(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Gu = /* @__PURE__ */ I('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Ku = /* @__PURE__ */ I(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Vu(e, t) {
  ht(t, !0);
  let n = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null);
  const o = /* @__PURE__ */ G(() => r(n)?.state === "running"), c = /* @__PURE__ */ G(() => r(n)?.snapshot ? r(n).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const E = await We.rebuildStatus();
      k(n, E, !0), k(s, null), E.state === "done" && E.started_at !== r(l) && (k(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      k(s, String(E), !0);
    }
  }
  _n(() => {
    i();
  }), vt(() => {
    if (!r(o)) return;
    const E = setInterval(i, 700);
    return () => clearInterval(E);
  });
  async function u() {
    k(a, !0), k(s, null);
    try {
      k(n, await We.rebuild(), !0);
    } catch (E) {
      k(s, String(E), !0);
    }
  }
  function d(E) {
    E.key === "Escape" && k(a, !1);
  }
  var m = Ku();
  It("keydown", Pt, d);
  var v = rt(m), g = h(v), x = h(g), S = b(g, 2), p = b(v, 2);
  {
    var _ = (E) => {
      var P = Gu(), M = rt(P), j = b(M, 2), K = h(j), Z = b(h(K), 4), re = h(Z), N = b(Z, 2), A = b(K, 2);
      {
        var O = (se) => {
          var de = qu(), T = h(de);
          H(() => L(T, r(s))), R(se, de);
        };
        ne(A, (se) => {
          r(s) && se(O);
        });
      }
      var z = b(A, 2);
      $e(z, 17, () => r(n)?.steps ?? [], dn, (se, de) => {
        var T = Bu();
        let Q;
        var U = h(T), te = h(U), ve = h(te);
        {
          var B = (ke) => {
            var he = Fn("✓");
            R(ke, he);
          }, oe = (ke) => {
            var he = Fn("✕");
            R(ke, he);
          }, ye = (ke) => {
            var he = Fn("·");
            R(ke, he);
          }, me = (ke) => {
            var he = Fn(" ");
            R(ke, he);
          };
          ne(ve, (ke) => {
            r(de).state === "done" ? ke(B) : r(de).state === "failed" ? ke(oe, 1) : r(de).state === "running" ? ke(ye, 2) : ke(me, -1);
          });
        }
        var Oe = b(te, 2), xe = h(Oe), Te = b(Oe, 4), Ne = h(Te), De = b(U, 2);
        {
          var at = (ke) => {
            var he = ju(), Se = h(he);
            H((ge) => L(Se, ge), [() => r(de).log.join(`
`)]), R(ke, he);
          };
          ne(De, (ke) => {
            r(de).log.length && ke(at);
          });
        }
        H(() => {
          Q = Pe(T, 1, "step svelte-1xjbga", null, Q, {
            on: r(de).state === "running",
            bad: r(de).state === "failed"
          }), L(xe, r(de).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), L(Ne, r(de).seconds === null ? "" : r(de).seconds + "s");
        }), R(se, T);
      });
      var J = b(z, 2);
      {
        var pe = (se) => {
          var de = Hu(), T = rt(de), Q = h(T);
          H(() => L(Q, r(n).error)), R(se, de);
        }, le = (se) => {
          var de = Uu();
          R(se, de);
        }, ie = (se) => {
          var de = Yu();
          R(se, de);
        };
        ne(J, (se) => {
          r(n)?.state === "failed" ? se(pe) : r(n)?.state === "done" ? se(le, 1) : r(o) && se(ie, 2);
        });
      }
      var fe = b(J, 2);
      {
        var ue = (se) => {
          var de = Wu(), T = b(h(de), 6), Q = h(T);
          H(() => L(Q, `python -m photolib.restore_state ${r(c) ?? ""}`)), R(se, de);
        };
        ne(fe, (se) => {
          r(c) && se(ue);
        });
      }
      H(() => L(re, `${r(n)?.seconds ?? 0 ?? ""}s`)), ee("click", M, () => k(a, !1)), ee("click", N, () => k(a, !1)), R(E, P);
    };
    ne(p, (E) => {
      r(a) && E(_);
    });
  }
  H(() => {
    g.disabled = r(o), L(x, r(o) ? "applying…" : "Apply to grid"), S.disabled = !r(n) || r(n).state === "idle";
  }), ee("click", g, u), ee("click", S, () => k(a, !0)), R(e, m), pt();
}
Mt(["click"]);
var Xu = /* @__PURE__ */ I('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), qs = /* @__PURE__ */ I("<option> </option>"), Ju = /* @__PURE__ */ I('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Qu = /* @__PURE__ */ I('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Zu = /* @__PURE__ */ I('<div class="none muted svelte-bqi9ky"> </div>'), $u = /* @__PURE__ */ I('<div class="bar svelte-bqi9ky"><!></div>');
function ed(e, t) {
  ht(t, !0);
  let n = Y(t, "candidate", 3, null), a = Y(t, "saving", 3, !1);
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ G(() => n() ? l[n().column] ?? ["="] : ["="]), i = /* @__PURE__ */ G(() => !!n() && n().op !== "is null");
  function u(S, p) {
    const _ = { ...n(), [S]: p };
    if (S === "column") {
      const E = l[p] ?? ["="];
      E.includes(_.op) || (_.op = E[0]), _.value = o.has(p) ? 0 : "";
    }
    S === "op" && p === "is null" && (_.value = null), S === "value" && o.has(_.column) && (_.value = Number(p) || 0), t.onedit(_);
  }
  var d = $u(), m = h(d);
  {
    var v = (S) => {
      var p = Xu(), _ = h(p), E = h(_), P = b(_, 2), M = h(P);
      H(() => {
        L(E, `${t.screen.title ?? ""} does not save a rule.`), L(M, t.screen.blurb);
      }), R(S, p);
    }, g = (S) => {
      var p = Qu(), _ = rt(p), E = h(_);
      $e(E, 21, () => s, dn, (T, Q) => {
        var U = qs(), te = h(U), ve = {};
        H(() => {
          L(te, r(Q)), ve !== (ve = r(Q)) && (U.value = (U.__value = r(Q)) ?? "");
        }), R(T, U);
      });
      var P;
      Ir(E);
      var M = b(E, 2);
      $e(M, 21, () => r(c), dn, (T, Q) => {
        var U = qs(), te = h(U), ve = {};
        H(() => {
          L(te, r(Q)), ve !== (ve = r(Q)) && (U.value = (U.__value = r(Q)) ?? "");
        }), R(T, U);
      });
      var j;
      Ir(M);
      var K = b(M, 2);
      {
        var Z = (T) => {
          var Q = Ju();
          H(() => $n(Q, n().value ?? "")), ee("input", Q, (U) => u("value", U.currentTarget.value)), R(T, Q);
        };
        ne(K, (T) => {
          r(i) && T(Z);
        });
      }
      var re = b(K, 2), N = h(re);
      N.value = N.__value = "exclude";
      var A = b(N);
      A.value = A.__value = "include";
      var O;
      Ir(re);
      var z = b(re, 2), J = h(z);
      J.value = J.__value = "end";
      var pe = b(J);
      pe.value = pe.__value = "0";
      var le;
      Ir(z);
      var ie = b(z, 2), fe = h(ie), ue = b(ie, 2), se = b(_, 2), de = h(se);
      H(
        (T, Q) => {
          P !== (P = n().column) && (E.value = (E.__value = n().column) ?? "", _r(E, n().column)), j !== (j = n().op) && (M.value = (M.__value = n().op) ?? "", _r(M, n().op)), O !== (O = n().decision ?? "exclude") && (re.value = (re.__value = n().decision ?? "exclude") ?? "", _r(re, n().decision ?? "exclude")), le !== (le = T) && (z.value = (z.__value = T) ?? "", _r(z, T)), ie.disabled = a(), L(fe, a() ? "saving…" : "Confirm"), L(de, `${Q ?? ""} → ${n().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(n().at ?? "end"),
          () => ac(n())
        ]
      ), ee("change", E, (T) => u("column", T.currentTarget.value)), ee("change", M, (T) => u("op", T.currentTarget.value)), ee("change", re, (T) => u("decision", T.currentTarget.value)), ee("change", z, (T) => u("at", T.currentTarget.value)), ee("click", ie, function(...T) {
        t.onconfirm?.apply(this, T);
      }), ee("click", ue, function(...T) {
        t.onclear?.apply(this, T);
      }), R(S, p);
    }, x = (S) => {
      var p = Zu(), _ = h(p);
      H(() => L(_, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), R(S, p);
    };
    ne(m, (S) => {
      t.screen.rule === !1 ? S(v) : n() ? S(g, 1) : S(x, -1);
    });
  }
  R(e, d), pt();
}
Mt(["change", "input", "click"]);
var td = /* @__PURE__ */ I('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), nd = /* @__PURE__ */ I('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), rd = /* @__PURE__ */ I('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), ad = /* @__PURE__ */ I('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function sd(e, t) {
  ht(t, !0);
  let n = Y(t, "rules", 19, () => []), a = Y(t, "unmatched", 3, null), s = Y(t, "busy", 3, !1);
  var l = ad(), o = h(l), c = b(h(o)), i = h(c), u = b(o, 2);
  {
    var d = (x) => {
      var S = td();
      R(x, S);
    };
    ne(u, (x) => {
      n().length === 0 && x(d);
    });
  }
  var m = b(u, 2);
  $e(m, 19, n, (x) => x.id, (x, S, p) => {
    var _ = nd();
    let E;
    var P = h(_), M = h(P), j = h(M), K = b(M, 2), Z = h(K), re = b(K, 2), N = h(re), A = b(P, 2), O = h(A), z = h(O), J = b(O, 2), pe = h(J), le = b(J, 4), ie = b(le, 2), fe = b(ie, 2);
    H(
      (ue, se) => {
        E = Pe(_, 1, "rule svelte-aof9c2", null, E, { exclude: r(S).decision === "exclude" }), L(j, r(p)), L(Z, r(S).predicate), L(N, r(S).decision), L(z, `${ue ?? ""} paths`), L(pe, se), le.disabled = s() || r(p) === 0, ie.disabled = s() || r(p) === n().length - 1, fe.disabled = s();
      },
      [
        () => qe(r(S).paths),
        () => Xt(r(S).bytes)
      ]
    ), ee("click", le, () => t.onmove(r(S), r(p) - 1)), ee("click", ie, () => t.onmove(r(S), r(p) + 1)), ee("click", fe, () => t.ondelete(r(S))), R(x, _);
  });
  var v = b(m, 2);
  {
    var g = (x) => {
      var S = rd(), p = b(h(S), 2), _ = h(p), E = h(_), P = b(_, 2), M = h(P);
      H(
        (j, K) => {
          L(E, `${j ?? ""} paths`), L(M, K);
        },
        [
          () => qe(a().paths),
          () => Xt(a().bytes)
        ]
      ), R(x, S);
    };
    ne(v, (x) => {
      a() && x(g);
    });
  }
  H(() => L(i, `${n().length ?? ""} rules · top-down, first match wins`)), R(e, l), pt();
}
Mt(["click"]);
function ns(e) {
  return e.k ?? e.s;
}
function Fr(e) {
  const t = e.m ?? [e];
  return {
    key: ns(e),
    ids: t.map((n) => n.id),
    shas: t.map((n) => n.s)
  };
}
function ld(e, t) {
  const n = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const o = n.get(l.key);
    return o === void 0 || id(l.ids, o.ids) ? l : (a = !0, o);
  });
  return a ? s : e;
}
function id(e, t) {
  return e.length === t.length && e.every((n, a) => n === t[a]);
}
function od(e, t) {
  const n = e.filter((a) => a.key !== t.key);
  return n.length === e.length ? [...e, t] : n;
}
function js(e, t, n) {
  if (!n) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function cd(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, n) => t + n.ids.length, 0)
  };
}
function ud(e) {
  const t = Object.entries(e.filters).filter(([, n]) => n.length > 0).sort(([n], [a]) => n < a ? -1 : n > a ? 1 : 0).map(([n, a]) => n + ":" + a.join("|"));
  return `stack=${ql(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ql(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function dd(e, t) {
  const n = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return ud(e) + `
` + n;
}
const Bs = 2500, fd = 1, vd = 2, Hs = 4, hd = 3e7, pd = 1.2, gd = 110, _d = 2200, un = /* @__PURE__ */ new WeakMap();
function bd(e) {
  return un.get(e).photo.getBoundingClientRect();
}
function md(e) {
  const { photo: t, cards: n } = un.get(e), a = t.getBoundingClientRect(), s = /* @__PURE__ */ new Map();
  for (const l of n) {
    if (l.hidden) continue;
    const o = new DOMMatrixReadOnly(getComputedStyle(l).transform), c = Math.hypot(o.a, o.b), i = a.width * c, u = a.height * c;
    s.set(Number(l.dataset.id), {
      left: a.left + (a.width - i) / 2 + o.e,
      top: a.top + (a.height - u) / 2 + o.f,
      width: i,
      height: u,
      turn: Math.atan2(o.b, o.a) * 180 / Math.PI
    });
  }
  return s;
}
function wd(e, t, n) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, u = n.look ?? "plain", d = ja[u], m = d.lead, v = null, g = null, x = null, S = !1, p = !1, _ = 0, E = 0, P = 0, M = n.onState || (() => {
  }), j = !0, K = 0, Z = !1;
  function re(f) {
    _ <= 0 || (i = wu(a, i, _, f, (y, F, W) => {
      s.push({ top: m, height: W, from: y, to: F }), m += W + d.row;
    }, d.gap), A());
  }
  function N() {
    if (g === null || S || _ <= 0 || i >= g) return 0;
    const f = s.length ? i / s.length : Math.max(1, _ / Qr), y = s.length ? (m - d.lead) / s.length : Qr + d.row, F = Math.round((g - i) / f * y);
    return Math.max(0, Math.min(F, hd - m));
  }
  function A() {
    e.style.height = m + N() + "px", t.style.top = Math.max(0, m - 1) + "px";
  }
  function O() {
    return window.scrollY - e.offsetTop;
  }
  function z() {
    const f = o.pop();
    if (f) return f;
    const y = document.createElement("div");
    y.className = "tile", y.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const W = document.createElement("img");
    return W.decoding = "async", W.draggable = !1, W.addEventListener("load", () => y.classList.add("loaded")), W.addEventListener("error", () => y.classList.add("missing")), F.appendChild(W), y.appendChild(F), un.set(y, { img: W, photo: F, cards: [], tally: null, asked: !1 }), n.extend && n.extend(y), y;
  }
  function J(f, y) {
    const F = un.get(y);
    F.img.removeAttribute("src");
    for (const W of F.cards) W.firstChild.removeAttribute("src");
    F.asked = !1, y.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", y.remove(), l.delete(f), o.push(y);
  }
  function pe(f) {
    const y = un.get(f);
    for (let F = 0; F < xr; F++) {
      const W = document.createElement("div");
      W.className = "print";
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => W.classList.add("in")), W.appendChild(V), f.insertBefore(W, f.firstChild), y.cards.push(W);
    }
    y.tally = document.createElement("span"), y.tally.className = "tally-chip", y.photo.appendChild(y.tally);
  }
  function le(f, y, F, W) {
    const V = un.get(f), $ = u === "plain" ? [] : yu(y);
    f.classList.toggle("stacked", $.length > 0), $.length && !V.cards.length && pe(f);
    const C = $.length ? ku(u, $.length, F, W, y.id) : [];
    V.cards.forEach((q, ae) => {
      q.classList.remove("in"), q.hidden = ae >= $.length, !q.hidden && (q.dataset.id = String($[ae].id), q.dataset.src = "/t/" + $[ae].s + ".webp", q.style.setProperty("--rest", ie(C[ae].rest)), q.style.setProperty("--open", ie(C[ae].open)));
    }), V.tally && (V.tally.textContent = $.length ? String(y.n) : "");
  }
  const ie = ({ x: f, y, r: F, s: W }) => `translate(${f.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${F.toFixed(3)}deg) scale(${W.toFixed(4)})`;
  let fe = 0;
  function ue() {
    if (clearTimeout(fe), fe = 0, u === "plain" || !j) return;
    const f = window.innerHeight, y = O() - f / 2, F = jr(s, y, y + f * 2);
    if (F)
      for (let W = s[F[0]].from; W < s[F[1]].to; W++) {
        const V = un.get(l.get(W));
        if (!(!V || V.asked)) {
          V.asked = !0;
          for (const $ of V.cards) $.hidden || ($.firstChild.src = $.dataset.src);
        }
      }
  }
  let se = 0, de = 0;
  function T() {
    const f = performance.now(), y = Math.abs(window.scrollY - se) / Math.max(1, f - de);
    se = K = window.scrollY, de = f, y < pd ? ue() : (clearTimeout(fe), fe = setTimeout(ue, gd));
  }
  function Q(f, y, F, W, V, $) {
    let C = l.get(f);
    const q = a[f];
    if (!C) {
      C = z(), C.dataset.index = String(f);
      const ae = un.get(C).img;
      le(C, q, W, V), ae.fetchPriority = $ ? "high" : "low", ae.src = "/t/" + q.s + ".webp", c.push(f), n.fill && n.fill(C, q), e.appendChild(C), l.set(f, C);
    }
    C.style.width = W + "px", C.style.height = V + "px", C.style.transform = "translate(" + y + "px," + F + "px)";
  }
  function U(f, y) {
    y.th && (y.url === void 0 && (y.url = n.thumbHash(y.th)), y.url && (un.get(f).photo.style.backgroundImage = "url(" + y.url + ")"));
  }
  function te() {
    P = 0;
    for (const f of c) {
      const y = l.get(f);
      y && !y.classList.contains("loaded") && U(y, a[f]);
    }
    c.length = 0;
  }
  function ve(f, y) {
    for (const F of Dl(f, a, _, d.gap))
      Q(F.index, F.x, f.top, F.w, f.height, y);
  }
  function B() {
    if (!j) return;
    const f = window.innerHeight, y = O(), F = jr(s, y - f * fd, y + f * (1 + vd));
    if (!F) return;
    const W = s[F[0]].from, V = s[F[1]].to;
    for (const [$, C] of Array.from(l))
      ($ < W || $ >= V) && J($, C);
    for (let $ = F[0]; $ <= F[1]; $++) {
      const C = s[$];
      ve(C, C.top < y + f && C.top + C.height > y);
    }
    c.length && !P && (P = requestAnimationFrame(te)), T();
  }
  function oe() {
    return _ <= 0 || !j ? !1 : m - (O() + window.innerHeight) < Bs;
  }
  let ye = Promise.resolve();
  function me() {
    return p || S || (p = !0, ye = xe()), ye;
  }
  function Oe(f) {
    typeof f.stacks == "number" ? (g = f.stacks, x = typeof f.total == "number" ? f.total : null) : typeof f.total == "number" && (g = f.total);
  }
  async function xe() {
    const f = E;
    M({ loading: !0, count: a.length, exhausted: S, total: g, tiles: x });
    try {
      do {
        const y = await n.fetchPage(v);
        if (f !== E) return;
        for (const F of y.photos) a.push(F);
        v = y.next, S = v === null, Oe(y), re(S), B(), M({ loading: !0, count: a.length, exhausted: S, total: g, tiles: x });
      } while (!S && oe());
    } catch (y) {
      f === E && M({ error: String(y) });
    } finally {
      f === E && (p = !1, M({ loading: !1, count: a.length, exhausted: S, total: g, tiles: x }));
    }
  }
  let Te = 0;
  function Ne() {
    j && (K = window.scrollY, !Te && (Te = requestAnimationFrame(() => {
      Te = 0, B(), ge && ft(), oe() && me();
    })));
  }
  function De(f) {
    const y = jr(s, O(), O() + window.innerHeight), F = [];
    if (y)
      for (const $ of s.slice(y[0], y[1] + 1))
        for (let C = $.from; C < $.to; C++)
          F.push({ id: a[C].id, at: C, offset: $.top - O() });
    for (const [$, C] of Array.from(l)) J($, C);
    s.length = 0, c.length = 0, i = 0, m = d.lead;
    let W = F[0];
    if (f) {
      f();
      const $ = new Map(a.flatMap((q, ae) => (q.m ?? [q]).map((we) => [we.id, ae]))), C = F.filter((q) => $.has(q.id)).map((q) => ({ ...q, at: $.get(q.id), by: Math.abs($.get(q.id) - q.at) }));
      W = C.reduce((q, ae) => ae.by < q.by ? ae : q, C[0]);
    }
    re(S);
    const V = W && s.find(($) => $.to > W.at);
    V && window.scrollY > 0 && window.scrollTo(0, V.top + e.offsetTop - W.offset), B(), oe() && me();
  }
  async function at() {
    const f = ++E;
    p = !0, M({ loading: !0 });
    const y = a.length, F = [];
    let W = null;
    try {
      do {
        const V = await n.fetchPage(W);
        if (f !== E) return;
        F.push(...V.photos), W = V.next, Oe(V);
      } while (W !== null && F.length < y);
      p = !1, v = W, S = W === null, De(() => {
        a.length = 0;
        for (const V of F) a.push(V);
      });
    } catch (V) {
      f === E && M({ error: String(V) });
    } finally {
      f === E && (p = !1, M({ loading: !1, count: a.length, exhausted: S, total: g, tiles: x }));
    }
  }
  const ke = () => e.clientWidth - d.trail;
  function he() {
    if (!j) return;
    const f = ke();
    f === _ || f <= 0 || (_ = f, De());
  }
  let Se = !1, ge = null, Ie = 0, Le = null, Ge = !1;
  function dt(f, y) {
    const F = e.getBoundingClientRect();
    return { x: f - F.left, y: y - F.top };
  }
  function st(f) {
    Le || (Le = document.createElement("div"), Le.className = "marquee", e.appendChild(Le)), Le.hidden = !1, Le.style.width = f.right - f.left + "px", Le.style.height = f.bottom - f.top + "px", Le.style.transform = "translate(" + f.left + "px," + f.top + "px)";
  }
  function ft() {
    if (!ge) return;
    const { x: f, y } = dt(ge.cx, ge.cy);
    if (!ge.live) {
      if (Math.abs(f - ge.ax) < Hs && Math.abs(y - ge.ay) < Hs) return;
      ge.live = !0, n.sweepStart(ge.index === null ? null : a[ge.index], ge.index);
    }
    const F = {
      left: Math.min(ge.ax, f),
      right: Math.max(ge.ax, f),
      top: Math.min(ge.ay, y),
      bottom: Math.max(ge.ay, y)
    };
    st(F), n.sweepMove(Ds(s, a, _, F, d.gap).map((W) => a[W]));
  }
  function lt(f) {
    if (Ge = !1, !Se || f.button !== 0 || f.shiftKey) return;
    const { x: y, y: F } = dt(f.clientX, f.clientY), V = Ds(s, a, _, { left: y, top: F, right: y, bottom: F }, d.gap);
    ge = {
      ax: y,
      ay: F,
      cx: f.clientX,
      cy: f.clientY,
      index: V.length ? V[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Je), window.addEventListener("pointerup", je), window.addEventListener("pointercancel", je);
  }
  function Je(f) {
    ge && (ge.cx = f.clientX, ge.cy = f.clientY, !Ie && (Ie = requestAnimationFrame(() => {
      Ie = 0, ft();
    })));
  }
  function je(f) {
    if (!ge) return;
    window.removeEventListener("pointermove", Je), window.removeEventListener("pointerup", je), window.removeEventListener("pointercancel", je), cancelAnimationFrame(Ie), Ie = 0, ge.cx = f.clientX, ge.cy = f.clientY, ft();
    const y = ge.live;
    ge = null, Le && (Le.hidden = !0), y && (Ge = !0, n.sweepEnd());
  }
  e.addEventListener("pointerdown", lt);
  function Tt(f) {
    if (Ge) {
      Ge = !1;
      return;
    }
    const y = f.target.closest(".tile");
    if (!y || !e.contains(y)) return;
    const F = Number(y.dataset.index), W = a[F];
    W && n.activate && n.activate(W, f, y, F);
  }
  e.addEventListener("click", Tt);
  function mt(f) {
    const y = f.target.closest(".tile");
    if (!y || !n.menu) return;
    const F = Number(y.dataset.index);
    a[F] && n.menu(a[F], f, y, F);
  }
  e.addEventListener("contextmenu", mt), window.addEventListener("scroll", Ne, { passive: !0 });
  let wt = 0;
  const it = new ResizeObserver(() => {
    clearTimeout(wt), wt = setTimeout(he, 100);
  });
  it.observe(e);
  const gt = new IntersectionObserver(
    (f) => {
      j && f.some((y) => y.isIntersecting) && me();
    },
    { rootMargin: "0px 0px " + Bs + "px 0px" }
  );
  return gt.observe(t), _ = ke(), me(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      E++, p = !1;
      for (const [f, y] of Array.from(l)) J(f, y);
      a.length = 0, s.length = 0, c.length = 0, i = 0, m = d.lead, v = null, g = null, x = null, S = !1, e.style.height = "0px", window.scrollTo(0, 0), me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(f) {
      const y = typeof f == "number" ? f : null;
      y !== g && (g = y, A(), M({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (n.fill)
        for (const [f, y] of l) n.fill(y, a[f]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(f) {
      f !== u && (u = f, d = ja[f], _ = ke(), De());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(f) {
      f !== j && (j = f, clearTimeout(fe), f && (window.scrollTo(0, K), he(), B(), Z ? this.refresh() : oe() && me()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Z = !j, Z ? Promise.resolve() : (ye = at(), ye);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(f) {
      return { item: a[f], tile: l.get(f) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(f) {
      const y = (W) => W.id === f || W.m?.some((V) => V.id === f);
      let F = 0;
      for (; ; ) {
        for (; F < a.length; F++) if (y(a[F])) return F;
        if (S) return -1;
        const W = a.length;
        if (await me(), a.length === W) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(f) {
      const y = l.get(f);
      y && (y.classList.add("found"), setTimeout(() => y.classList.remove("found"), _d));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(f) {
      for (; f >= i && !S; ) {
        const V = i;
        if (await me(), i === V) break;
      }
      const y = s.find((V) => V.to > f);
      if (!y) return null;
      const F = Math.max(0, (window.innerHeight - y.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + y.top - F)), B();
      const W = l.get(f);
      return W ? { item: a[f], tile: W } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(f) {
      l.get(f)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(f) {
      Se = f;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(f, y) {
      return a.slice(Math.min(f, y), Math.max(f, y) + 1);
    },
    destroy() {
      E++, e.removeEventListener("click", Tt), e.removeEventListener("contextmenu", mt), clearTimeout(fe), e.removeEventListener("pointerdown", lt), window.removeEventListener("pointermove", Je), window.removeEventListener("pointerup", je), window.removeEventListener("pointercancel", je), window.removeEventListener("scroll", Ne), it.disconnect(), gt.disconnect(), clearTimeout(wt), cancelAnimationFrame(P), cancelAnimationFrame(Ie), Le?.remove();
    }
  };
}
function yd(e) {
  try {
    const t = Uint8Array.from(atob(e), (z) => z.charCodeAt(0)), n = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (n & 63) / 63, l = (n >> 6 & 63) / 31.5 - 1, o = (n >> 12 & 63) / 31.5 - 1, c = (n >> 18 & 31) / 31, i = n >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, m = a >> 15, v = Math.max(3, m ? i ? 5 : 7 : a & 7), g = Math.max(3, m ? a & 7 : i ? 5 : 7);
    let x = i ? 6 : 5, S = 0;
    const p = (z, J, pe) => {
      const le = [];
      for (let ie = 0; ie < J; ie++)
        for (let fe = ie ? 0 : 1; fe * J < z * (J - ie); fe++) {
          const ue = t[x + (S >> 1)] >> ((S++ & 1) << 2) & 15;
          le.push((ue / 7.5 - 1) * pe);
        }
      return le;
    }, _ = p(v, g, c), E = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), M = v / g, j = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), K = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), Z = document.createElement("canvas");
    Z.width = j, Z.height = K;
    const re = Z.getContext("2d"), N = re.createImageData(j, K), A = [], O = [];
    for (let z = 0, J = 0; z < K; z++)
      for (let pe = 0; pe < j; pe++, J += 4) {
        let le = s, ie = l, fe = o;
        for (let T = 0; T < v; T++) A[T] = Math.cos(Math.PI / j * (pe + 0.5) * T);
        for (let T = 0; T < g; T++) O[T] = Math.cos(Math.PI / K * (z + 0.5) * T);
        for (let T = 0, Q = 0; T < g; T++)
          for (let U = T ? 0 : 1; U * g < v * (g - T); U++, Q++)
            le += _[Q] * A[U] * O[T] * 2;
        for (let T = 0, Q = 0; T < 3; T++)
          for (let U = T ? 0 : 1; U < 3 - T; U++, Q++) {
            const te = A[U] * O[T] * 2;
            ie += E[Q] * te, fe += P[Q] * te;
          }
        const ue = le - 2 / 3 * ie, se = (3 * le - ue + fe) / 2, de = se - fe;
        N.data[J] = Math.max(0, Math.min(255, Math.round(255 * se))), N.data[J + 1] = Math.max(0, Math.min(255, Math.round(255 * de))), N.data[J + 2] = Math.max(0, Math.min(255, Math.round(255 * ue))), N.data[J + 3] = 255;
      }
    return re.putImageData(N, 0, 0), Z.toDataURL();
  } catch {
    return null;
  }
}
var xd = /* @__PURE__ */ I('<main><div class="sentinel"></div></main>');
function Us(e, t) {
  ht(t, !0);
  let n = Y(t, "key", 3, ""), a = Y(t, "total", 3, null), s = Y(t, "triage", 3, !1), l = Y(t, "look", 3, "plain"), o = Y(t, "active", 3, !0), c = Y(t, "excludedDirs", 19, () => []), i = Y(t, "selecting", 3, !1), u = Y(t, "selectedKeys", 19, () => []), d = Y(t, "onActivate", 3, () => {
  }), m = Y(t, "onMenu", 3, null), v = Y(t, "onOverride", 3, async () => null), g = Y(t, "onExcludeFolder", 3, () => {
  }), x = Y(t, "onState", 3, () => {
  }), S = Y(t, "onSweepStart", 3, () => {
  }), p = Y(t, "onSweepMove", 3, () => {
  }), _ = Y(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ X(null), P = /* @__PURE__ */ X(null), M = null, j = "";
  const K = /* @__PURE__ */ G(() => new Set(u())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function re(B) {
    const oe = B.toLowerCase().startsWith(ir.toLowerCase()) ? B.slice(ir.length + 1) : B;
    return oe.length > 64 ? "…" + oe.slice(-64) : oe;
  }
  function N(B) {
    const oe = document.createElement("div");
    oe.className = "tile-path", B.appendChild(oe);
    const ye = document.createElement("button");
    ye.className = "chip", ye.type = "button", B.appendChild(ye);
    const me = document.createElement("button");
    me.className = "dirchip", me.type = "button", me.textContent = "dir", B.appendChild(me);
  }
  function A(B, oe) {
    const ye = B.querySelector(".tile-path");
    ye && (ye.textContent = oe.p ? re(oe.p) : "");
    const me = B.querySelector(".dirchip");
    if (me) {
      const xe = Pl(oe.p ?? ""), Te = xe !== "" && $a(c(), xe);
      me.hidden = xe === "", me.disabled = Te, me.dataset.state = Te ? "exclude" : "none", me.title = Te ? `already excluded: ${xe}` : `exclude everything under ${xe}, subfolders included — one exclude rule at the end of the order`;
    }
    const Oe = B.querySelector(".chip");
    Oe && (Oe.dataset.state = oe.o || "none", Oe.textContent = oe.o === "exclude" ? "drop" : oe.o === "include" ? "keep" : "·", Oe.title = oe.o === "exclude" ? "overridden: excluded — click to keep" : oe.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function O(B) {
    const oe = document.createElement("span");
    oe.className = "tick", B.appendChild(oe);
  }
  function z(B, oe) {
    B.dataset.selected = r(K).has(ns(oe)) ? "on" : "off";
  }
  _n(() => (M = wd(r(E), r(P), {
    fetchPage: (B) => t.fetchPage(B),
    thumbHash: yd,
    extend: s() ? N : O,
    fill: s() ? A : z,
    look: St(() => l()),
    menu: m() ? (B, oe, ye, me) => {
      oe.preventDefault(), m()(B, ye, me, oe.clientX, oe.clientY);
    } : null,
    onState: (B) => x()(B),
    sweepStart: (B, oe) => S()(B, oe),
    sweepMove: (B) => p()(B),
    sweepEnd: () => _()(),
    activate: async (B, oe, ye, me) => {
      if (oe.target.closest(".dirchip")) {
        g()(B);
        return;
      }
      if (!oe.target.closest(".chip")) {
        d()(B, ye, me, oe.shiftKey);
        return;
      }
      const Oe = Z[B.o ?? "null"];
      B.o = await v()(B, Oe), A(ye, B);
    }
  }), j = n(), M.setSweeping(i()), M.setActive(o()), () => M?.destroy())), vt(() => {
    M?.setSweeping(i());
  }), vt(() => {
    const B = n(), oe = a(), ye = o(), me = l();
    M && (M.setActive(ye), ye && (M.setLook(me), B !== j && (j = B, M.reset()), oe !== null && M.setTotal(oe)));
  });
  function J(B) {
    return M?.walkTo(B);
  }
  function pe() {
    return M?.refresh();
  }
  function le(B) {
    return M?.at(B);
  }
  function ie(B) {
    M?.focus(B);
  }
  async function fe(B) {
    return await M?.indexOf(B) ?? -1;
  }
  function ue(B) {
    M?.flash(B);
  }
  function se(B, oe) {
    return M?.itemsBetween(B, oe) ?? [];
  }
  let de = "";
  vt(() => {
    const B = c().join(`
`);
    !M || B === de || (de = B, M.refill());
  });
  let T = null;
  vt(() => {
    const B = u();
    !M || B === T || (T = B, M.refill());
  });
  var Q = {
    walkTo: J,
    refresh: pe,
    tileAt: le,
    focusTile: ie,
    indexOf: fe,
    flash: ue,
    itemsBetween: se
  }, U = xd();
  let te;
  var ve = h(U);
  return Cn(ve, (B) => k(P, B), () => r(P)), Cn(U, (B) => k(E, B), () => r(E)), H(() => {
    te = Pe(U, 1, "canvas", null, te, { selecting: i() }), be(U, "hidden", !o());
  }), R(e, U), pt(Q);
}
var kd = /* @__PURE__ */ I('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Sd = /* @__PURE__ */ I('<th class="num svelte-1v3p82v"> </th>'), Ed = /* @__PURE__ */ I('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Md = /* @__PURE__ */ I('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Td = /* @__PURE__ */ I('<td class="num svelte-1v3p82v"> </td>'), Ad = /* @__PURE__ */ I('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Rd = /* @__PURE__ */ I('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Pd(e, t) {
  ht(t, !0);
  let n = Y(t, "rows", 19, () => []), a = Y(t, "rules", 19, () => []), s = Y(t, "root", 3, null), l = Y(t, "picked", 3, null), o = Y(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ G(() => t.screen.rule !== !1);
  function i(S) {
    return t.screen.label ? t.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ G(() => new Map(n().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : Cl(a(), t.screen.toRule(S, s()))
  ]))), d = { exclude: "✕", include: "✓" }, m = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var v = Tl(), g = rt(v);
  {
    var x = (S) => {
      var p = Rd(), _ = h(p), E = h(_), P = h(E);
      {
        var M = (A) => {
          var O = kd();
          R(A, O);
        };
        ne(P, (A) => {
          r(c) && A(M);
        });
      }
      var j = b(P), K = h(j), Z = b(j, 3);
      {
        var re = (A) => {
          var O = Sd(), z = h(O);
          H(() => L(z, t.screen.heading[1])), R(A, O);
        };
        ne(Z, (A) => {
          t.screen.heading[1] && A(re);
        });
      }
      var N = b(_);
      $e(N, 23, n, (A) => A.key, (A, O, z) => {
        const J = /* @__PURE__ */ G(() => r(u).get(r(O).key));
        var pe = Ad();
        let le;
        var ie = h(pe);
        {
          var fe = (xe) => {
            const Te = /* @__PURE__ */ G(() => o().has(r(O).key));
            var Ne = Ed(), De = h(Ne);
            let at;
            var ke = h(De);
            H(
              (he) => {
                at = Pe(De, 1, "tick svelte-1v3p82v", null, at, { on: r(Te) }), be(De, "aria-checked", r(Te)), be(De, "aria-label", `select ${he ?? ""}`), L(ke, r(Te) ? "✓" : "");
              },
              [() => i(r(O))]
            ), ee("click", De, (he) => {
              he.stopPropagation(), t.oncheck(r(O), r(z), he.shiftKey);
            }), R(xe, Ne);
          };
          ne(ie, (xe) => {
            r(c) && xe(fe);
          });
        }
        var ue = b(ie), se = h(ue);
        let de;
        var T = h(se), Q = b(se), U = b(Q);
        {
          var te = (xe) => {
            var Te = Md();
            R(xe, Te);
          };
          ne(U, (xe) => {
            r(O).scope === "whole inventory" && xe(te);
          });
        }
        var ve = b(ue), B = h(ve), oe = b(ve), ye = h(oe), me = b(oe);
        {
          var Oe = (xe) => {
            var Te = Td(), Ne = h(Te);
            H(() => L(Ne, r(O).detail ?? "")), R(xe, Te);
          };
          ne(me, (xe) => {
            t.screen.heading[1] && xe(Oe);
          });
        }
        H(
          (xe, Te, Ne) => {
            le = Pe(pe, 1, "svelte-1v3p82v", null, le, {
              picked: l() === r(O).key,
              clickable: t.screen.sheet !== !1
            }), de = Pe(se, 1, "mark svelte-1v3p82v", null, de, {
              exclude: r(J) === "exclude",
              include: r(J) === "include"
            }), be(se, "title", m[r(J)] ?? ""), L(T, d[r(J)] ?? ""), L(Q, `${xe ?? ""} `), L(B, Te), L(ye, Ne);
          },
          [
            () => i(r(O)),
            () => qe(r(O).paths),
            () => Xt(r(O).bytes)
          ]
        ), ee("click", pe, () => t.onpick(r(O))), R(A, pe);
      }), H(() => L(K, t.screen.heading[0] ?? "")), R(S, p);
    };
    ne(g, (S) => {
      n().length && S(x);
    });
  }
  R(e, v), pt();
}
Mt(["click"]);
var Cd = /* @__PURE__ */ I('<button class="twisty svelte-pucy57"> </button>'), Od = /* @__PURE__ */ I('<span class="twisty leaf svelte-pucy57">·</span>'), Ld = /* @__PURE__ */ I('<span class="name root svelte-pucy57"> </span>'), Nd = /* @__PURE__ */ I('<button class="name svelte-pucy57"> </button>'), Id = /* @__PURE__ */ I('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Fd = /* @__PURE__ */ I('<div class="note svelte-pucy57"> </div>'), zd = /* @__PURE__ */ I('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Dd = /* @__PURE__ */ I('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), qd = /* @__PURE__ */ I('<div class="tree svelte-pucy57"></div>');
function jd(e, t) {
  ht(t, !0);
  let n = Y(t, "version", 3, 0), a = Y(t, "excludedDirs", 19, () => []), s = Y(t, "picked", 3, null), l = Y(t, "busy", 3, !1), o = /* @__PURE__ */ X(He(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ X(He(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ X(He(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(He(/* @__PURE__ */ new Set()));
  async function d(p) {
    k(i, new Set(r(i)).add(p), !0);
    const _ = await t.onload(p), E = new Map(r(o)), P = new Set(r(u));
    _ ? (E.set(p, _), P.delete(p)) : P.add(p), k(o, E, !0), k(u, P, !0), k(i, new Set([...r(i)].filter((M) => M !== p)), !0);
  }
  function m(p) {
    if (r(c).has(p)) {
      k(c, new Set([...r(c)].filter((_) => _ !== p)), !0);
      return;
    }
    k(c, new Set(r(c)).add(p), !0), r(o).has(p) || d(p);
  }
  let v = -1;
  vt(() => {
    const p = n();
    if (p !== v) {
      v = p, r(c).has(t.root) || k(c, new Set(r(c)).add(t.root), !0);
      for (const _ of r(c)) d(_);
    }
  });
  const g = /* @__PURE__ */ G(() => {
    const p = [], _ = (j, K, Z, re, N, A) => {
      const O = r(o).get(j), z = r(c).has(j);
      if (p.push({
        key: j,
        name: K,
        depth: Z,
        paths: re,
        bytes: N,
        deeper: A,
        expanded: z,
        here: O?.here ?? null,
        truncated: !!O?.truncated,
        loading: r(i).has(j),
        failed: r(u).has(j),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: $a(a(), j)
      }), !(!z || !O))
        for (const J of O.children)
          _(J.path, J.name, Z + 1, J.paths, J.bytes, J.deeper);
    }, E = r(o).get(t.root), P = E ? E.children.reduce((j, K) => j + K.paths, 0) + E.here.paths : 0, M = E ? E.children.reduce((j, K) => j + K.bytes, 0) + E.here.bytes : 0;
    return _(t.root, t.root, 0, P, M, !0), p;
  }), x = 8;
  var S = qd();
  $e(S, 21, () => r(g), (p) => p.key, (p, _) => {
    var E = Dd(), P = rt(E);
    let M;
    var j = h(P);
    let K;
    var Z = b(j, 2);
    {
      var re = (U) => {
        var te = Cd(), ve = h(te);
        H(() => {
          be(te, "aria-expanded", r(_).expanded), be(te, "aria-label", `${r(_).expanded ? "collapse" : "expand"} ${r(_).name ?? ""}`), be(te, "title", r(_).expanded ? "collapse" : "expand"), L(ve, r(_).loading ? "·" : r(_).expanded ? "▾" : "▸");
        }), ee("click", te, () => m(r(_).key)), R(U, te);
      }, N = (U) => {
        var te = Od();
        R(U, te);
      };
      ne(Z, (U) => {
        r(_).deeper ? U(re) : U(N, -1);
      });
    }
    var A = b(Z, 2);
    {
      var O = (U) => {
        var te = Ld(), ve = h(te);
        H(() => L(ve, r(_).key)), R(U, te);
      }, z = (U) => {
        var te = Nd(), ve = h(te);
        H(() => {
          be(te, "title", `Show every kept file under ${r(_).key ?? ""}`), L(ve, r(_).name);
        }), ee("click", te, () => t.onpick(r(_))), R(U, te);
      };
      ne(A, (U) => {
        r(_).depth === 0 ? U(O) : U(z, -1);
      });
    }
    var J = b(A, 2), pe = h(J), le = b(J, 2), ie = h(le), fe = b(le, 2), ue = b(P, 2);
    {
      var se = (U) => {
        var te = Id();
        let ve;
        H((B) => ve = Ht(te, "", ve, B), [
          () => ({
            "padding-left": `${Math.min(r(_).depth, x) * 11 + 18}px`
          })
        ]), R(U, te);
      }, de = (U) => {
        var te = Fd();
        let ve;
        var B = h(te);
        H(
          (oe, ye, me) => {
            ve = Ht(te, "", ve, oe), L(B, `${ye ?? ""} directly here · ${me ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(r(_).depth, x) * 11 + 18}px`
            }),
            () => qe(r(_).here.paths),
            () => Xt(r(_).here.bytes)
          ]
        ), R(U, te);
      };
      ne(ue, (U) => {
        r(_).expanded && r(_).failed ? U(se) : r(_).expanded && r(_).here && r(_).here.paths > 0 && U(de, 1);
      });
    }
    var T = b(ue, 2);
    {
      var Q = (U) => {
        var te = zd();
        let ve;
        H((B) => ve = Ht(te, "", ve, B), [
          () => ({
            "padding-left": `${Math.min(r(_).depth, x) * 11 + 18}px`
          })
        ]), R(U, te);
      };
      ne(T, (U) => {
        r(_).truncated && U(Q);
      });
    }
    H(
      (U, te, ve) => {
        M = Pe(P, 1, "row svelte-pucy57", null, M, {
          picked: s() === r(_).key,
          gone: r(_).excluded
        }), K = Ht(j, "", K, U), L(pe, te), L(ie, ve), fe.disabled = l() || r(_).excluded || r(_).depth === 0, be(fe, "title", r(_).depth === 0 ? "The library root is not excludable from here." : r(_).excluded ? "already excluded" : `Exclude everything under ${r(_).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(r(_).depth, x) * 11}px` }),
        () => qe(r(_).paths),
        () => Xt(r(_).bytes)
      ]
    ), ee("click", fe, () => t.onexclude(r(_))), R(p, E);
  }), R(e, S), pt();
}
Mt(["click"]);
var Bd = /* @__PURE__ */ I('<button title="Back to its default">↺</button>'), Hd = /* @__PURE__ */ I('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Ud = /* @__PURE__ */ I('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Yd = /* @__PURE__ */ I('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Wd = /* @__PURE__ */ I('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Gd = /* @__PURE__ */ I('<li><code class="svelte-1hh0fwb"> </code> </li>'), Kd = /* @__PURE__ */ I(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Vd = /* @__PURE__ */ I('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Xd(e, t) {
  ht(t, !0);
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
  ], o = [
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
  let c = /* @__PURE__ */ X(He(pc())), i = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(He(Fl())), m = /* @__PURE__ */ X(He(window.innerWidth));
  const v = (z) => r(d) === "light" ? z.light : z.dark, g = (z) => z in Ln ? Ln : vn, x = (z) => `rgba(${z.r}, ${z.g}, ${z.b}, ${z.a})`, S = /* @__PURE__ */ G(() => JSON.stringify(r(c), null, 2));
  _n(() => {
    const z = localStorage.getItem(n);
    if (z)
      try {
        k(c, _a(JSON.parse(z)), !0);
        return;
      } catch {
      }
    es();
  });
  function p(z) {
    k(c, _a({ ...r(c), ...z }), !0), localStorage.setItem(n, JSON.stringify(r(c))), k(u, !1);
  }
  function _(z) {
    k(c, _a(z), !0), localStorage.setItem(n, JSON.stringify(r(c))), k(u, !1);
  }
  function E(z) {
    p({ [z]: g(z)[z] });
  }
  function P() {
    k(d, zl(r(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(r(S)), k(u, !0);
  }
  var j = Vd();
  let K;
  var Z = h(j), re = b(h(Z), 4), N = h(re), A = b(Z, 2);
  {
    var O = (z) => {
      var J = Kd();
      {
        const De = (ke, he = tn, Se = tn, ge = tn) => {
          var Ie = Bd();
          let Le;
          H(() => {
            Le = Pe(Ie, 1, "undo svelte-1hh0fwb", null, Le, { idle: !Se() }), be(Ie, "aria-label", `Reset ${he() ?? ""}`);
          }), ee("click", Ie, function(...Ge) {
            ge()?.apply(this, Ge);
          }), R(ke, Ie);
        };
        var pe = b(h(J), 2);
        $e(pe, 17, () => a, dn, (ke, he) => {
          var Se = Ud(), ge = h(Se), Ie = h(ge), Le = b(ge, 2), Ge = h(Le), dt = b(Le, 2);
          $e(dt, 17, () => r(he).rows, dn, (st, ft) => {
            var lt = /* @__PURE__ */ G(() => ua(r(ft), 5));
            let Je = () => r(lt)[0], je = () => r(lt)[1], Tt = () => r(lt)[2], mt = () => r(lt)[3], wt = () => r(lt)[4];
            const it = /* @__PURE__ */ G(() => r(c)[Je()] !== g(Je())[Je()]), gt = /* @__PURE__ */ G(() => typeof mt() == "function" ? mt()(r(m)) : mt());
            var f = Hd();
            let y;
            var F = h(f), W = h(F), V = b(F, 2), $ = b(V, 2), C = b($, 2);
            De(C, je, () => r(it), () => () => E(Je())), H(() => {
              y = Pe(f, 1, "row svelte-1hh0fwb", null, y, { moved: r(it) }), L(W, je()), be(V, "min", Tt()), be(V, "max", r(gt)), be(V, "step", wt()), be(V, "aria-label", je()), $n(V, r(c)[Je()]), be($, "min", Tt()), be($, "max", r(gt)), be($, "step", wt()), be($, "aria-label", `${je() ?? ""} value`), $n($, r(c)[Je()]);
            }), ee("input", V, (q) => p({ [Je()]: Number(q.currentTarget.value) })), ee("input", $, (q) => p({ [Je()]: Number(q.currentTarget.value) })), R(st, f);
          }), H(() => {
            L(Ie, r(he).title), L(Ge, r(he).note);
          }), R(ke, Se);
        });
        var le = b(pe, 2), ie = h(le), fe = b(le, 2), ue = h(fe), se = b(fe, 2);
        $e(se, 17, () => hc, dn, (ke, he) => {
          const Se = /* @__PURE__ */ G(() => v(r(he))), ge = /* @__PURE__ */ G(() => r(c)[r(Se)]), Ie = /* @__PURE__ */ G(() => r(he).base[r(Se)]);
          var Le = Wd(), Ge = h(Le), dt = h(Ge), st = b(dt), ft = h(st), lt = b(Ge, 2), Je = h(lt), je = b(lt, 2);
          $e(je, 17, () => l, dn, (it, gt) => {
            var f = /* @__PURE__ */ G(() => ua(r(gt), 3));
            let y = () => r(f)[0], F = () => r(f)[1], W = () => r(f)[2];
            const V = /* @__PURE__ */ G(() => r(ge)[y()] !== r(Ie)[y()]);
            var $ = Yd();
            let C;
            var q = h($), ae = h(q), we = b(q, 2), _e = b(we, 2), Ae = b(_e, 2);
            De(Ae, F, () => r(V), () => () => p({
              [r(Se)]: { ...r(ge), [y()]: r(Ie)[y()] }
            })), H(() => {
              C = Pe($, 1, "row svelte-1hh0fwb", null, C, { moved: r(V) }), L(ae, F()), be(we, "max", W()), be(we, "step", W() === 1 ? 0.01 : 1), be(we, "aria-label", `${r(d) ?? ""} ${s[r(he).dark].title ?? ""} ${F() ?? ""}`), $n(we, r(ge)[y()]), be(_e, "max", W()), be(_e, "step", W() === 1 ? 0.01 : 1), be(_e, "aria-label", `${r(d) ?? ""} ${s[r(he).dark].title ?? ""} ${F() ?? ""} value`), $n(_e, r(ge)[y()]);
            }), ee("input", we, (Fe) => p({
              [r(Se)]: {
                ...r(ge),
                [y()]: Number(Fe.currentTarget.value)
              }
            })), ee("input", _e, (Fe) => p({
              [r(Se)]: {
                ...r(ge),
                [y()]: Number(Fe.currentTarget.value)
              }
            })), R(it, $);
          });
          var Tt = b(je, 2);
          let mt;
          var wt = h(Tt);
          H(
            (it, gt) => {
              L(dt, `${s[r(he).dark].title ?? ""} `), L(ft, r(d)), L(Je, s[r(he).dark].note), mt = Ht(Tt, "", mt, it), L(wt, gt);
            },
            [
              () => ({ background: x(r(ge)) }),
              () => x(r(ge))
            ]
          ), R(ke, Le);
        });
        var de = b(se, 2), T = b(h(de), 4);
        let at;
        var Q = h(T), U = h(Q), te = b(Q, 2);
        De(te, () => "Blur at the edge", () => r(c).blurEdge !== Ln.blurEdge, () => () => E("blurEdge"));
        var ve = b(de, 2), B = b(h(ve), 4);
        $e(B, 21, () => o, dn, (ke, he) => {
          var Se = /* @__PURE__ */ G(() => ua(r(he), 2));
          let ge = () => r(Se)[0], Ie = () => r(Se)[1];
          var Le = Gd(), Ge = h(Le), dt = h(Ge), st = b(Ge);
          H(() => {
            L(dt, ge()), L(st, ` — ${Ie() ?? ""}`);
          }), R(ke, Le);
        });
        var oe = b(ve, 2), ye = b(h(oe), 4), me = h(ye), Oe = b(me, 2), xe = b(Oe, 2), Te = h(xe), Ne = b(ye, 2);
        H(() => {
          L(ie, `The five colours below are per theme, and you are editing the ${r(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ue, `Edit the ${r(d) === "dark" ? "light" : "dark"} colours`), at = Pe(T, 1, "row toggle svelte-1hh0fwb", null, at, { moved: r(c).blurEdge !== Ln.blurEdge }), Xo(U, r(c).blurEdge), L(Te, r(u) ? "Copied" : "Copy"), $n(Ne, r(S));
        }), ee("click", fe, P), ee("change", U, (ke) => p({ blurEdge: ke.currentTarget.checked })), ee("click", me, () => _(vn)), ee("click", Oe, () => _(Ln)), ee("click", xe, M);
      }
      R(z, J);
    };
    ne(A, (z) => {
      r(i) && z(O);
    });
  }
  H(() => {
    K = Pe(j, 1, "tuner svelte-1hh0fwb", null, K, { folded: !r(i) }), be(re, "title", r(i) ? "Fold away" : "Open"), L(N, r(i) ? "–" : "+");
  }), $o("innerWidth", (z) => k(m, z, !0)), ee("click", re, () => k(i, !r(i))), R(e, j), pt();
}
Mt(["click", "input", "change"]);
function ka(e, t, n, a) {
  const s = e + t;
  return s < 0 || s >= n && a ? null : s;
}
var Jd = /* @__PURE__ */ I('<button><span class="n svelte-1n46o8q"> </span> </button>'), Qd = /* @__PURE__ */ I('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Zd = /* @__PURE__ */ I('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), $d = /* @__PURE__ */ I('<div class="muted pad svelte-1n46o8q">loading…</div>'), ef = /* @__PURE__ */ I('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), tf = /* @__PURE__ */ I('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), nf = /* @__PURE__ */ I('<p class="blurb"> </p>'), rf = /* @__PURE__ */ I('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), af = /* @__PURE__ */ I('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), sf = /* @__PURE__ */ I('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), lf = /* @__PURE__ */ I('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), of = /* @__PURE__ */ I("<div> </div>"), cf = /* @__PURE__ */ I('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function uf(e, t) {
  ht(t, !0);
  const n = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ X(He([])), c = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(He(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), m = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), x = /* @__PURE__ */ X(!1), S = /* @__PURE__ */ X(!1), p = /* @__PURE__ */ X(!1), _ = /* @__PURE__ */ X(!1), E = /* @__PURE__ */ X(He({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), P = /* @__PURE__ */ X(null), M = /* @__PURE__ */ X(0), j = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(He({})), Z = /* @__PURE__ */ X("newest"), re = /* @__PURE__ */ X(He(Hc())), N = /* @__PURE__ */ X(null), A = /* @__PURE__ */ X(null), O = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(null), J = /* @__PURE__ */ X(He({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const pe = /* @__PURE__ */ G(() => r(O) ? r(z) : r(A)), le = /* @__PURE__ */ G(() => r(O) ? r(J) : r(E));
  let ie = /* @__PURE__ */ X(null), fe = /* @__PURE__ */ X(!1), ue = /* @__PURE__ */ X(He([])), se = /* @__PURE__ */ X(null), de = null;
  const T = /* @__PURE__ */ G(() => Cs[r(s)]), Q = /* @__PURE__ */ G(() => r(T).table !== !1), U = /* @__PURE__ */ G(() => r(Q) || r(T).tree === !0), te = /* @__PURE__ */ G(() => r(T).sheet !== !1 && (r(i) !== null || !r(U))), ve = /* @__PURE__ */ G(() => ({
    sort: r(Z),
    ...Fs(r(re)),
    ...Object.fromEntries(Object.entries(r(K)).filter(([, w]) => w.length > 0))
  })), B = /* @__PURE__ */ G(() => r(K).kind?.length ? { kind: r(K).kind } : {}), oe = /* @__PURE__ */ G(() => ({
    sort: "oldest",
    day: r(O)?.day,
    ...Fs(r(re)),
    ...r(B)
  })), ye = /* @__PURE__ */ G(() => r(re).on ? r(re).look : "plain"), me = /* @__PURE__ */ G(() => r(ue).map((w) => w.key)), Oe = /* @__PURE__ */ G(() => cd(r(ue))), xe = /* @__PURE__ */ G(() => ql(r(re)));
  vt(() => {
    r(xe), St(() => {
      k(ue, [], !0);
    });
  }), vt(() => {
    r(ve), St(() => {
      k(se, null);
    });
  });
  const Te = /* @__PURE__ */ G(() => r(a) === "grid" ? `grid:${JSON.stringify(r(ve))}` : `triage:${r(s)}:${JSON.stringify(r(i))}`), Ne = /* @__PURE__ */ G(() => r(T).rule === !1 || r(u).size === 0 ? [] : r(o).filter((w) => r(u).has(w.key)).map((w) => r(T).toRule(w, r(l))).filter((w) => w && Cl(r(m)?.rules ?? [], w) !== "exclude")), De = /* @__PURE__ */ G(() => (r(m)?.rules ?? []).filter((w) => w.decision === "exclude" && w.term?.column === "dir_under").map((w) => String(w.term.value).replace(/[\\/]+$/, "").toLowerCase())), at = nc();
  function ke(w) {
    k(P, String(w), !0);
  }
  async function he(w) {
    try {
      return k(P, null), await w();
    } catch (D) {
      return ke(D), null;
    }
  }
  const Se = rc(
    () => {
      k(S, !0), he(async () => {
        const w = r(i)?.at === "end" || r(i)?.at === void 0 ? void 0 : 0, { stale: D, value: ce } = await at(() => We.counts(r(i), w));
        D || k(m, ce, !0);
      }).finally(() => {
        k(S, !1);
      });
    },
    220
  );
  async function ge() {
    k(v, "loading");
    const w = await he(() => We.files());
    k(v, w, !0), k(x, !1), k(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ie(w = !1) {
    if (r(a) !== "triage" || !r(Q)) {
      k(o, [], !0);
      return;
    }
    k(_, !0);
    const D = r(T).name === "source_folder" && r(l) ? { root: r(l) } : {};
    w && (D.live = "1");
    const ce = await he(() => We.screen(r(T).name, D));
    k(o, ce?.rows ?? [], !0), k(_, !1);
  }
  let Le = !1;
  vt(() => {
    r(s), r(a), St(() => {
      k(c, null), k(i, null), k(l, null), ft(), r(a) === "triage" && (Ie(), Se.now(), Le || (Le = !0, ge()));
    });
  }), vt(() => {
    r(l), St(() => {
      r(a) === "triage" && (ft(), Ie());
    });
  }), _n(() => {
    he(async () => {
      k(j, await We.facets(), !0);
    });
  }), vt(() => {
    if (!r(j)) return;
    const w = r(j).stacking?.levels ?? [];
    St(() => {
      const D = Uc(r(re), w);
      D !== r(re) && k(re, Is(D), !0);
    });
  });
  function Ge(w, D) {
    k(K, { ...r(K), [w]: D }, !0);
  }
  function dt(w) {
    if (r(T).sheet !== !1) {
      if (r(T).drill && !r(l)) {
        k(c, w.key, !0), k(
          i,
          {
            ...r(T).toRule(w, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), k(l, w.key, !0);
        return;
      }
      k(c, w.key, !0), k(
        i,
        {
          ...r(T).toRule(w, r(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Se();
    }
  }
  function st(w, D, ce) {
    const Ke = new Set(r(u)), Ze = !Ke.has(w.key), Lt = ce && r(d) !== null ? r(o).findIndex((xt) => xt.key === r(d)) : -1, [Kt, zt] = Lt < 0 ? [D, D] : Lt < D ? [Lt, D] : [D, Lt];
    for (let xt = Kt; xt <= zt; xt++)
      Ze ? Ke.add(r(o)[xt].key) : Ke.delete(r(o)[xt].key);
    k(u, Ke, !0), k(d, w.key, !0);
  }
  function ft() {
    k(u, /* @__PURE__ */ new Set(), !0), k(d, null);
  }
  function lt(w) {
    k(i, w, !0), k(
      c,
      null
      // it no longer corresponds to a row
    ), Se();
  }
  function Je(w = !1) {
    k(i, null), k(c, null), w && k(l, null), Se.now();
  }
  async function je() {
    k(
      x,
      !0
      // the distinct-content number now says so on its face
    ), ho(M), await Ie(), Se.now();
  }
  async function Tt() {
    if (!r(i)) return;
    k(p, !0);
    const w = r(i).at === "end" ? void 0 : 0, D = await he(() => We.addRule(
      {
        column: r(i).column,
        op: r(i).op,
        value: r(i).value,
        decision: r(i).decision ?? "exclude",
        note: `screen ${r(T).id} ${r(T).title}`
      },
      w
    ));
    k(p, !1), D && (k(i, null), k(c, null), await je());
  }
  async function mt() {
    const w = r(Ne);
    if (!w.length) {
      ft();
      return;
    }
    k(p, !0);
    for (const D of w)
      if (!await he(() => We.addRule({
        column: D.column,
        op: D.op,
        value: D.value,
        decision: "exclude",
        note: `screen ${r(T).id} ${r(T).title}`
      }))) break;
    k(p, !1), ft(), k(i, null), k(c, null), await je();
  }
  async function wt(w) {
    if (!w || $a(r(De), w)) return;
    k(p, !0);
    const D = await he(() => We.addRule({
      column: "dir_under",
      op: "=",
      value: w,
      decision: "exclude",
      note: `screen ${r(T).id} ${r(T).title}`
    }));
    k(p, !1), D && await je();
  }
  const it = (w) => wt(Pl(w.p ?? "")), gt = (w) => wt(w.key);
  async function f(w) {
    k(p, !0), await he(() => We.deleteRule(w.id)), k(p, !1), await je();
  }
  async function y(w, D) {
    k(p, !0), await he(() => We.moveRule(w.id, D)), k(p, !1), await je();
  }
  async function F() {
    await he(async () => {
      k(j, await We.facets(), !0);
    });
  }
  async function W(w, D) {
    const ce = await he(() => We.override(w.s, D));
    return ce ? (k(x, !0), Se(), ce.decision) : w.o ?? null;
  }
  async function V(w) {
    if (r(a) !== "grid") return We.page(r(i), w);
    const D = r(Te), ce = await We.photos({ limit: 500, ...r(ve), ...w || {} });
    return r(ue).length && D === r(Te) && k(ue, ld(r(ue), ce.photos.map(Fr)), !0), ce;
  }
  const $ = (w) => w.m ?? [{ id: w.id, s: w.s, w: w.w, h: w.h }];
  function C(w, D, ce, Ke = !1) {
    if (r(a) === "grid") {
      if (r(fe) && !r(O)) {
        if (Ke && r(se) !== null) {
          const Ze = r(A)?.itemsBetween(r(se), ce) ?? [];
          k(ue, js(r(ue), Ze.map(Fr), !ae(w)), !0);
        } else
          k(ue, od(r(ue), Fr(w)), !0);
        k(se, ce, !0);
        return;
      }
      q(w, D, ce);
      return;
    }
    he(() => We.revealOrigin(w.id));
  }
  function q(w, D, ce) {
    k(
      N,
      {
        name: w.k ?? null,
        frames: $(w),
        cover: w.id,
        origin: D && bd(D),
        prints: D ? md(D) : /* @__PURE__ */ new Map(),
        at: ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const ae = (w) => r(ue).some((D) => D.key === ns(w));
  function we(w, D) {
    de = {
      from: r(ue),
      adding: w === null || !ae(w)
    }, D !== null && k(se, D, !0);
  }
  function _e(w) {
    k(ue, js(de.from, w.map(Fr), de.adding), !0);
  }
  function Ae() {
    de = null;
  }
  function Fe() {
    k(ue, [], !0), k(se, null);
  }
  const Qe = /* @__PURE__ */ G(() => r(N) !== null && ka(r(N).at, -1, r(le).count, r(le).exhausted) !== null), Be = /* @__PURE__ */ G(() => r(N) !== null && ka(r(N).at, 1, r(le).count, r(le).exhausted) !== null), Ce = 120;
  let ze = !1, Ot = 0;
  async function wn(w, D = !1) {
    const ce = performance.now();
    if (!r(N) || ze || D && ce - Ot < Ce) return;
    const Ke = ka(r(N).at, w, r(le).count, r(le).exhausted);
    if (Ke !== null) {
      Ot = ce, ze = !0;
      try {
        const Ze = await r(pe)?.walkTo(Ke);
        if (!Ze || !r(N)) return;
        q(Ze.item, Ze.tile, Ke);
      } finally {
        ze = !1;
      }
    }
  }
  async function cr() {
    const w = r(N)?.at ?? null;
    k(N, null), await Ca(), w !== null && r(pe)?.focusTile(w);
  }
  function yt(w) {
    he(() => We.revealPhoto(w.id));
  }
  let Ue = /* @__PURE__ */ X(!1);
  async function ln(w) {
    if (r(Ue)) return !1;
    k(Ue, !0);
    try {
      return await he(async () => (await We.fixStack(w), !0)) ? (r(
        O
        // hidden, so it waits until it is shown
      ) && r(A)?.refresh(), await r(pe)?.refresh(), !0) : !1;
    } finally {
      k(Ue, !1);
    }
  }
  async function Ar(w, D) {
    const { frames: ce, cover: Ke, taken: Ze } = r(N), Lt = w === "cover" ? pu(ce, D) : w === "remove" ? gu(D) : _u(ce, Ze);
    if (!await ln(Lt) || !r(N)) return;
    const Kt = w === "remove" ? ce.filter((ot) => ot.id !== D.id) : ce, zt = w === "cover" ? D : Kt.find((ot) => ot.id === Ke) ?? Kt[0], xt = await r(pe)?.indexOf(zt.id) ?? -1;
    if (!r(N)) return;
    if (xt < 0) {
      k(N, null);
      return;
    }
    const { item: Gn, tile: Kn } = r(pe).tileAt(xt);
    q(Gn, Kn, xt), r(N).still = !0, r(N).taken = w === "remove" ? [...Ze, D.s] : w === "reset" ? [] : Ze;
  }
  async function aa() {
    const [w] = r(ue)[0].ids;
    if (!await ln(hu(r(ue)))) return;
    Fe();
    const D = await r(A)?.indexOf(w) ?? -1;
    D >= 0 && r(A).flash(D);
  }
  function Rr(w, D, ce, Ke, Ze) {
    k(ie, { item: w, tile: D, at: ce, x: Ke, y: Ze }, !0);
  }
  function Pr({ item: w, tile: D, at: ce }) {
    return [
      { label: "Open", run: () => q(w, D, ce) },
      ...r(O) ? [] : [{ label: "Same day", run: () => rs(w.id, ce) }],
      { label: "Show in folder", run: () => yt(w) }
    ];
  }
  const yn = (w) => We.day({ photo: w, ...r(B) }).catch(() => null), on = (w) => location.pathname + (w ? `?day=${w}` : "");
  async function sa(w) {
    const D = await he(() => We.day({ ...w, ...r(B) }));
    return D && !D.day && ke("That photo has no date, so it is not in any day."), D?.day ? D : null;
  }
  let Cr = null;
  async function rs(w, D) {
    const ce = await sa({ photo: w });
    !ce || r(O) || (k(N, null), Cr = D, history.pushState({ photo: w, entered: !0 }, "", on(ce.day)), k(O, { ...ce, photo: w }, !0));
  }
  async function jl(w) {
    const D = await sa({ day: w });
    !D || !r(O) || (history.replaceState({ ...history.state, photo: null }, "", on(D.day)), k(O, { ...D, photo: null }, !0));
  }
  function Bl() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", on(null)), as();
  }
  async function as() {
    k(N, null), k(ie, null), r(O) && (k(O, null), await Ca(), Cr !== null && r(A)?.flash(Cr), Cr = null);
  }
  async function ss() {
    const w = new URLSearchParams(location.search).get("day"), D = w ? await sa({ day: w }) : null;
    if (!D) {
      as();
      return;
    }
    k(N, null), k(ie, null), k(O, { ...D, photo: history.state?.photo ?? null }, !0);
  }
  _n(ss), vt(() => {
    const w = r(O)?.photo, D = r(z);
    !w || !D || St(async () => {
      const ce = await D.indexOf(w);
      ce < 0 || r(O)?.photo !== w || (await D.walkTo(ce), D.flash(ce));
    });
  });
  const Hl = (w) => We.photos({ limit: 500, ...r(oe), ...w || {} });
  function Ul() {
    he(() => navigator.clipboard.writeText(dd(
      {
        stacking: r(re),
        sort: r(Z),
        filters: r(K)
      },
      r(ue)
    )));
  }
  var ls = cf();
  It("popstate", Pt, ss);
  var is = rt(ls);
  {
    var Yl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(re).on && r(ue).length > 1 ? aa : null);
        vu(w, {
          get facets() {
            return r(j);
          },
          get filters() {
            return r(K);
          },
          get sort() {
            return r(Z);
          },
          get stacking() {
            return r(re);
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
            return r(O);
          },
          onday: jl,
          onleaveday: Bl,
          get selecting() {
            return r(fe);
          },
          get selectedTally() {
            return r(Oe);
          },
          onfilter: Ge,
          onsort: (ce) => k(Z, ce, !0),
          onstack: (ce) => k(re, Is(ce), !0),
          onclear: () => k(K, {}, !0),
          onselecting: (ce) => k(fe, ce, !0),
          onshare: Ul,
          get onstackthese() {
            return r(D);
          },
          get fixing() {
            return r(Ue);
          },
          ondeselect: Fe,
          ontriage: () => k(a, "triage")
        });
      }
    };
    ne(is, (w) => {
      r(a) === "grid" && w(Yl);
    });
  }
  var os = b(is, 2);
  {
    var Wl = (w) => {
      Xd(w, {});
    };
    ne(os, (w) => {
      n && w(Wl);
    });
  }
  var la = b(os, 2);
  let cs;
  var us = h(la);
  {
    var Gl = (w) => {
      var D = tf(), ce = h(D), Ke = h(ce), Ze = b(ce, 2);
      $e(Ze, 21, () => Cs, dn, (ot, Vt, xn) => {
        var kn = Jd();
        let Vn;
        var Xn = h(kn), Ye = h(Xn), At = b(Xn, 1, !0);
        H(() => {
          Vn = Pe(kn, 1, "nav svelte-1n46o8q", null, Vn, { on: xn === r(s) }), L(Ye, r(Vt).id), L(At, r(Vt).title);
        }), ee("click", kn, () => k(s, xn, !0)), R(ot, kn);
      });
      var Lt = b(Ze, 2);
      {
        var Kt = (ot) => {
          var Vt = ef(), xn = rt(Vt), kn = h(xn);
          {
            var Vn = (_t) => {
              var kt = Qd(), Jn = rt(kt), ur = /* @__PURE__ */ G(() => Je.bind(null, !0)), ia = b(Jn, 2), oa = h(ia);
              H(() => L(oa, `inside ${r(l) ?? ""}`)), ee("click", Jn, function(...ca) {
                r(ur)?.apply(this, ca);
              }), R(_t, kt);
            }, Xn = (_t) => {
              var kt = Zd(), Jn = h(kt);
              H(() => L(Jn, r(T).relive)), ee("click", kt, () => Ie(!0)), R(_t, kt);
            };
            ne(kn, (_t) => {
              r(T).drill && r(l) ? _t(Vn) : r(T).relive && _t(Xn, 1);
            });
          }
          var Ye = b(xn, 2);
          {
            var At = (_t) => {
              var kt = $d();
              R(_t, kt);
            };
            ne(Ye, (_t) => {
              r(_) && _t(At);
            });
          }
          var Sn = b(Ye, 2);
          {
            let _t = /* @__PURE__ */ G(() => r(m)?.rules ?? []);
            Pd(Sn, {
              get rows() {
                return r(o);
              },
              get screen() {
                return r(T);
              },
              get root() {
                return r(l);
              },
              get checked() {
                return r(u);
              },
              get rules() {
                return r(_t);
              },
              get picked() {
                return r(c);
              },
              onpick: dt,
              oncheck: st
            });
          }
          R(ot, Vt);
        };
        ne(Lt, (ot) => {
          r(Q) && ot(Kt);
        });
      }
      var zt = b(Lt, 2);
      {
        var xt = (ot) => {
          jd(ot, {
            get root() {
              return ir;
            },
            get version() {
              return r(M);
            },
            get excludedDirs() {
              return r(De);
            },
            get picked() {
              return r(c);
            },
            get busy() {
              return r(p);
            },
            onload: (Vt) => he(() => We.tree(Vt)),
            onpick: dt,
            onexclude: gt
          });
        };
        ne(zt, (ot) => {
          r(T).tree && ot(xt);
        });
      }
      var Gn = b(zt, 2);
      {
        let ot = /* @__PURE__ */ G(() => r(m)?.rules ?? []), Vt = /* @__PURE__ */ G(() => r(m)?.unmatched ?? null);
        sd(Gn, {
          get rules() {
            return r(ot);
          },
          get unmatched() {
            return r(Vt);
          },
          get busy() {
            return r(p);
          },
          ondelete: f,
          onmove: y
        });
      }
      var Kn = b(Gn, 2);
      Vu(Kn, { oncomplete: F }), ee("click", Ke, () => k(a, "grid")), R(w, D);
    };
    ne(us, (w) => {
      r(a) === "triage" && w(Gl);
    });
  }
  var Kl = b(us, 2), ds = h(Kl);
  {
    var Vl = (w) => {
      var D = lf(), ce = rt(D), Ke = h(ce), Ze = b(ce, 2), Lt = h(Ze), Kt = b(Ze, 2);
      {
        var zt = (Ye) => {
          var At = nf(), Sn = h(At);
          H(() => L(Sn, r(T).note)), R(Ye, At);
        };
        ne(Kt, (Ye) => {
          r(T).note && Ye(zt);
        });
      }
      var xt = b(Kt, 2);
      {
        var Gn = (Ye) => {
          Du(Ye, {
            get screen() {
              return r(T);
            }
          });
        };
        ne(xt, (Ye) => {
          r(T).name === "dimensions" && Ye(Gn);
        });
      }
      var Kn = b(xt, 2);
      vc(Kn, {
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
          return r(x);
        },
        get candidate() {
          return r(i);
        },
        get busy() {
          return r(S);
        },
        onfiles: ge
      });
      var ot = b(Kn, 2);
      {
        var Vt = (Ye) => {
          var At = rf(), Sn = h(At), _t = h(Sn), kt = b(Sn, 2), Jn = h(kt), ur = b(kt, 2), ia = b(ur, 2), oa = h(ia);
          {
            var ca = (En) => {
              var Qn = Fn("already excluded — nothing left to write");
              R(En, Qn);
            }, ni = (En) => {
              var Qn = Fn();
              H((ri) => L(Qn, `one exclude rule each, at the end of the order${ri ?? ""}`), [
                () => r(Ne).length < r(u).size ? ` · ${qe(r(u).size - r(Ne).length)} already excluded, skipped` : ""
              ]), R(En, Qn);
            };
            ne(oa, (En) => {
              r(Ne).length ? En(ni, -1) : En(ca);
            });
          }
          H(
            (En, Qn) => {
              L(_t, `${En ?? ""} ticked`), kt.disabled = r(p) || !r(Ne).length, L(Jn, Qn), ur.disabled = r(p);
            },
            [
              () => qe(r(u).size),
              () => r(p) ? "saving…" : `Exclude ${qe(r(Ne).length)}`
            ]
          ), ee("click", kt, mt), ee("click", ur, ft), R(Ye, At);
        };
        ne(ot, (Ye) => {
          r(u).size && Ye(Vt);
        });
      }
      var xn = b(ot, 2);
      ed(xn, {
        get candidate() {
          return r(i);
        },
        get screen() {
          return r(T);
        },
        get saving() {
          return r(p);
        },
        onedit: lt,
        onconfirm: Tt,
        onclear: Je
      });
      var kn = b(xn, 2);
      {
        var Vn = (Ye) => {
          var At = af(), Sn = h(At);
          H((_t, kt) => L(Sn, `${_t ?? ""}${kt ?? ""} loaded${r(E).exhausted ? " · all of them" : ""}${r(E).loading ? " · loading…" : ""} `), [
            () => qe(r(E).count),
            () => r(E).total ? " of " + qe(r(E).total) : ""
          ]), R(Ye, At);
        }, Xn = (Ye) => {
          var At = sf();
          R(Ye, At);
        };
        ne(kn, (Ye) => {
          r(te) ? Ye(Vn) : r(T).sheet === !1 && Ye(Xn, 1);
        });
      }
      H(() => {
        L(Ke, `${r(T).id ?? ""} · ${r(T).title ?? ""}`), L(Lt, r(T).blurb);
      }), R(w, D);
    };
    ne(ds, (w) => {
      r(a) === "triage" && w(Vl);
    });
  }
  var fs = b(ds, 2);
  {
    var Xl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(a) === "grid" ? null : r(m)?.page_paths ?? null), ce = /* @__PURE__ */ G(() => r(a) === "triage"), Ke = /* @__PURE__ */ G(() => r(a) === "grid" && r(fe)), Ze = /* @__PURE__ */ G(() => r(a) === "grid" ? r(ye) : "plain"), Lt = /* @__PURE__ */ G(() => !r(O)), Kt = /* @__PURE__ */ G(() => r(a) === "grid" ? Rr : null);
        Cn(
          Us(w, {
            get key() {
              return r(Te);
            },
            fetchPage: V,
            get total() {
              return r(D);
            },
            get triage() {
              return r(ce);
            },
            get excludedDirs() {
              return r(De);
            },
            get selecting() {
              return r(Ke);
            },
            get selectedKeys() {
              return r(me);
            },
            get look() {
              return r(Ze);
            },
            get active() {
              return r(Lt);
            },
            get onMenu() {
              return r(Kt);
            },
            onActivate: C,
            onOverride: W,
            onExcludeFolder: it,
            onSweepStart: we,
            onSweepMove: _e,
            onSweepEnd: Ae,
            onState: (zt) => k(E, { ...r(E), ...zt }, !0)
          }),
          (zt) => k(A, zt, !0),
          () => r(A)
        );
      }
    };
    ne(fs, (w) => {
      (r(te) || r(a) === "grid") && w(Xl);
    });
  }
  var Jl = b(fs, 2);
  {
    var Ql = (w) => {
      {
        let D = /* @__PURE__ */ G(() => JSON.stringify(r(oe)));
        Cn(
          Us(w, {
            get key() {
              return r(D);
            },
            fetchPage: Hl,
            get look() {
              return r(ye);
            },
            onMenu: Rr,
            onActivate: C,
            onState: (ce) => k(J, { ...r(J), ...ce }, !0)
          }),
          (ce) => k(z, ce, !0),
          () => r(z)
        );
      }
    };
    ne(Jl, (w) => {
      r(O) && w(Ql);
    });
  }
  var vs = b(la, 2);
  {
    var Zl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(O) ? null : (ce) => rs(ce, r(N).at));
        Ou(w, {
          get frames() {
            return r(N).frames;
          },
          get cover() {
            return r(N).cover;
          },
          get origin() {
            return r(N).origin;
          },
          get prints() {
            return r(N).prints;
          },
          get name() {
            return r(N).name;
          },
          get still() {
            return r(N).still;
          },
          get fixing() {
            return r(Ue);
          },
          onfix: Ar,
          caption: yn,
          get onsameday() {
            return r(D);
          },
          get back() {
            return r(Qe);
          },
          get forward() {
            return r(Be);
          },
          onstep: wn,
          onreveal: yt,
          onclose: cr
        });
      }
    };
    ne(vs, (w) => {
      r(N) && w(Zl);
    });
  }
  var hs = b(vs, 2);
  {
    var $l = (w) => {
      {
        let D = /* @__PURE__ */ G(() => Pr(r(ie)));
        Rc(w, {
          get x() {
            return r(ie).x;
          },
          get y() {
            return r(ie).y;
          },
          get items() {
            return r(D);
          },
          onclose: () => k(ie, null)
        });
      }
    };
    ne(hs, (w) => {
      r(ie) && w($l);
    });
  }
  var ei = b(hs, 2);
  {
    var ti = (w) => {
      var D = of();
      let ce;
      var Ke = h(D);
      H(() => {
        ce = Pe(D, 1, "status", null, ce, { bare: r(a) === "grid" }), L(Ke, r(P));
      }), R(w, D);
    };
    ne(ei, (w) => {
      r(P) && w(ti);
    });
  }
  H(() => cs = Pe(la, 1, "shell", null, cs, { bare: r(a) === "grid" })), R(e, ls), pt();
}
Mt(["click"]);
Zc();
es();
Lo(uf, { target: document.getElementById("app") });
