var qa = Array.isArray, ri = Array.prototype.indexOf, jr = Array.prototype.includes, Zr = Array.from, ai = Object.defineProperty, tr = Object.getOwnPropertyDescriptor, si = Object.getOwnPropertyDescriptors, li = Object.prototype, ii = Array.prototype, Us = Object.getPrototypeOf, vs = Object.isExtensible;
function oi(e) {
  return typeof e == "function";
}
const tn = () => {
};
function ci(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ys() {
  var e, t, n = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: n, resolve: e, reject: t };
}
function ui(e, t, n = !1) {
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
const dt = 2, rr = 4, $r = 8, Ws = 1 << 24, Ht = 16, Yt = 32, pn = 64, xa = 128, Ut = 512, at = 1024, st = 2048, Zt = 4096, St = 8192, Ft = 16384, Wn = 32768, Sa = 1 << 25, Rn = 65536, Br = 1 << 17, di = 1 << 18, or = 1 << 19, fi = 1 << 20, nn = 1 << 25, Un = 65536, Hr = 1 << 21, nr = 1 << 22, An = 1 << 23, zn = Symbol("$state"), vi = Symbol("legacy props"), hi = Symbol(""), Gs = Symbol("attributes"), Ea = Symbol("class"), Ta = Symbol("style"), Ma = Symbol("text"), Fr = Symbol("form reset"), Sr = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), pi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function gi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function _i() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function bi(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function mi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function wi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function yi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ki() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function xi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Si() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ei() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ti() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Mi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ai = 1, Ri = 2, Ks = 4, Pi = 8, Ci = 16, Oi = 1, Li = 4, Ni = 8, Ii = 16, Fi = 1, zi = 2, Di = 4, qi = 1, ji = 2, rt = Symbol("uninitialized"), Bi = "http://www.w3.org/1999/xhtml";
function Hi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ui() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Yi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Vs(e) {
  return e === this.v;
}
function Wi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Xs(e) {
  return !Wi(e, this.v);
}
let mt = null;
function ar(e) {
  mt = e;
}
function vt(e, t = !1, n) {
  mt = {
    p: mt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Te
    ),
    l: null
  };
}
function ht(e) {
  var t = (
    /** @type {ComponentContext} */
    mt
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var a of n)
      vl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, mt = t.p, e ?? /** @type {T} */
  {};
}
function Js() {
  return !0;
}
let Nn = [];
function Qs() {
  var e = Nn;
  Nn = [], ci(e);
}
function rn(e) {
  if (Nn.length === 0 && !wr) {
    var t = Nn;
    queueMicrotask(() => {
      t === Nn && Qs();
    });
  }
  Nn.push(e);
}
function Gi() {
  for (; Nn.length > 0; )
    Qs();
}
function Zs(e) {
  var t = Te;
  if (t === null)
    return Pe.f |= An, e;
  if ((t.f & Wn) === 0 && (t.f & rr) === 0)
    throw e;
  Mn(e, t);
}
function Mn(e, t) {
  if (!(t !== null && (t.f & Ft) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & xa) !== 0) {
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
const Ki = -7169;
function Xe(e, t) {
  e.f = e.f & Ki | t;
}
function ja(e) {
  (e.f & Ut) !== 0 || e.deps === null ? Xe(e, at) : Xe(e, Zt);
}
function $s(e) {
  if (e !== null)
    for (const t of e)
      (t.f & dt) === 0 || (t.f & Un) === 0 || (t.f ^= Un, $s(
        /** @type {Derived} */
        t.deps
      ));
}
function el(e, t, n) {
  (e.f & st) !== 0 ? t.add(e) : (e.f & Zt) !== 0 && n.add(e), $s(e.deps), Xe(e, at);
}
let Cr = !1;
function Vi(e) {
  var t = Cr;
  try {
    return Cr = !1, [e(), Cr];
  } finally {
    Cr = t;
  }
}
let hs = !1;
function Xi() {
  hs || (hs = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Fr]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ji(e, t, n, a = !0) {
  a && n();
  for (var s of t)
    e.addEventListener(s, n);
  ea(() => {
    for (var l of t)
      e.removeEventListener(l, n);
  });
}
function bn(e) {
  var t = Pe, n = Te;
  Wt(null), sn(null);
  try {
    return e();
  } finally {
    Wt(t), sn(n);
  }
}
function Qi(e, t, n, a = n) {
  e.addEventListener(t, () => bn(n));
  const s = (
    /** @type {any} */
    e[Fr]
  );
  s ? e[Fr] = () => {
    s(), a(!0);
  } : e[Fr] = () => a(!0), Xi();
}
function Zi(e) {
  let t = 0, n = Yn(0), a;
  return () => {
    Wa() && (r(n), Ga(() => (t === 0 && (a = xt(() => e(() => yr(n)))), t += 1, () => {
      rn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, yr(n));
      });
    })));
  };
}
var $i = Rn | or;
function eo(e, t, n, a) {
  new to(e, t, n, a);
}
class to {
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
  #b = Zi(() => (this.#d = Yn(this.#p), () => {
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
      var c = (
        /** @type {Effect} */
        Te
      );
      c.b = this, c.f |= xa, a(l);
    }, this.parent = /** @type {Effect} */
    Te.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = na(() => {
      this.#v();
    }, $i);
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
        Yi();
        return;
      }
      n = !0, a && Mi(), this.#o !== null && qn(this.#o, () => {
        this.#o = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (c) {
        Mn(c, this.#a && this.#a.parent);
      }
    } };
  }
  #k() {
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
        Va(this.#l, t);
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
    el(t, this.#f, this.#g);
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
    var n = Te, a = Pe, s = mt;
    sn(this.#a), Wt(this.#a), ar(this.#a.ctx);
    try {
      return Pn.ensure(), t();
    } catch (l) {
      return Zs(l), null;
    } finally {
      sn(n), Wt(a), ar(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, n) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, n);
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
    this.#x(t, n), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, rn(() => {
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
      const { reset: l, invoke_onerror: c } = this.#m(s);
      c(), n && (this.#o = this.#h(() => {
        try {
          return jt(() => {
            var o = (
              /** @type {Effect} */
              Te
            );
            o.b = this, o.f |= xa, n(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (o) {
          return Mn(
            o,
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
        Mn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => Mn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function no(e, t, n, a) {
  const s = kr;
  var l = e.filter((g) => !g.settled), c = t.map(s);
  if (n.length === 0 && l.length === 0) {
    a(c);
    return;
  }
  var o = (
    /** @type {Effect} */
    Te
  ), i = ro(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((g) => g.promise)) : null;
  function u(g) {
    if ((o.f & Ft) === 0) {
      i();
      try {
        a([...c, ...g]);
      } catch (y) {
        Mn(y, o);
      }
      Ur();
    }
  }
  var m = tl();
  if (n.length === 0) {
    d.then(() => u([])).finally(m);
    return;
  }
  function v() {
    Promise.all(n.map((g) => /* @__PURE__ */ ao(g))).then(u).catch((g) => Mn(g, o)).finally(m);
  }
  d ? d.then(() => {
    i(), v(), Ur();
  }) : v();
}
function ro() {
  var e = (
    /** @type {Effect} */
    Te
  ), t = Pe, n = mt, a = (
    /** @type {Batch} */
    Ee
  );
  return function(l = !0) {
    sn(e), Wt(t), ar(n), l && (e.f & Ft) === 0 && (a?.activate(), a?.apply());
  };
}
function Ur(e = !0) {
  sn(null), Wt(null), ar(null), e && Ee?.deactivate();
}
function tl() {
  var e = (
    /** @type {Effect} */
    Te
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
  var t = dt | st;
  return Te !== null && (Te.f |= or), {
    ctx: mt,
    deps: null,
    effects: null,
    equals: Vs,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      rt
    ),
    wv: 0,
    parent: Te,
    ac: null
  };
}
const hr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ao(e, t, n) {
  let a = (
    /** @type {Effect | null} */
    Te
  );
  a === null && _i();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = Yn(
    /** @type {V} */
    rt
  ), c = !Pe, o = /* @__PURE__ */ new Set();
  return yo(() => {
    var i = (
      /** @type {Effect} */
      Te
    ), d = Ys();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (g) => {
        g !== Sr && d.reject(g);
      }).finally(Ur);
    } catch (g) {
      d.reject(g), Ur();
    }
    var u = (
      /** @type {Batch} */
      Ee
    );
    if (c) {
      if ((i.f & Wn) !== 0)
        var m = tl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        u.async_deriveds.get(i)?.reject(hr);
      else
        for (const g of o.values())
          g.reject(hr);
      o.add(d), u.async_deriveds.set(i, d);
    }
    const v = (g, y = void 0) => {
      m?.(), o.delete(d), y !== hr && (u.activate(), y ? (l.f |= An, sr(l, y)) : ((l.f & An) !== 0 && (l.f ^= An), sr(l, g)), u.deactivate());
    };
    d.promise.then(v, (g) => v(null, g || "unknown"));
  }), ea(() => {
    for (const i of o)
      i.reject(hr);
  }), new Promise((i) => {
    function d(u) {
      function m() {
        u === s ? i(l) : d(s);
      }
      u.then(m, m);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function G(e) {
  const t = /* @__PURE__ */ kr(e);
  return bl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ba(e) {
  const t = /* @__PURE__ */ kr(e);
  return t.equals = Xs, t;
}
function so(e) {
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
function Ha(e) {
  var t, n = Te, a = e.parent;
  if (!gn && a !== null && e.v !== rt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ft | St)) !== 0)
    return Hi(), e.v;
  sn(a);
  try {
    e.f &= ~Un, so(e), t = kl(e);
  } finally {
    sn(n);
  }
  return t;
}
function nl(e) {
  var t = Ha(e);
  if (!e.equals(t) && (e.wv = wl(), (!Ee?.is_fork || e.deps === null) && (Ee !== null ? (Ee.capture(e, t, !0), Aa?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Xe(e, at);
    return;
  }
  gn || (Jt !== null ? (Wa() || Ee?.is_fork) && Jt.set(e, t) : ja(e));
}
function lo(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && bn(() => {
        t.ac.abort(Sr), t.ac = null;
      }), t.fn !== null && (t.teardown = tn), xr(t, 0), Ka(t));
}
function rl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && lr(t);
}
let da = null, Zn = null, Ee = null, Aa = null, Jt = null, Ra = null, wr = !1, fa = !1, er = null, zr = null;
var ps = 0;
let io = 1;
class Pn {
  id = io++;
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
        Xe(s, st), n(s);
      for (s of a.m)
        Xe(s, Zt), n(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, ps++ > 1e3 && (this.#h(), co());
    for (const i of this.#c)
      this.#u.delete(i), Xe(i, st), this.schedule(i);
    for (const i of this.#u)
      Xe(i, Zt), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var n = er = [], a = [], s = zr = [];
    for (const i of t)
      try {
        this.#y(i, n, a);
      } catch (d) {
        throw ll(i), this.#b() || this.discard(), d;
      }
    if (Ee = null, s.length > 0) {
      var l = Pn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (er = null, zr = null, this.#b()) {
      this.#v(a), this.#v(n);
      for (const [i, d] of this.#f)
        sl(i, d);
      s.length > 0 && /** @type {unknown} */
      Ee.#_();
      return;
    }
    const c = this.#m();
    if (c) {
      this.#v(a), this.#v(n), c.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#i) i(this);
    this.#i.clear(), Aa = this, gs(a), gs(n), Aa = null, this.#o?.resolve();
    var o = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ee
    );
    if (this.#l === 0 && (this.#s.length === 0 || o !== null) && this.#h(), this.#s.length > 0)
      if (o !== null) {
        const i = o;
        i.#s.push(...this.#s.filter((d) => !i.#s.includes(d)));
      } else
        o = this;
    o !== null && o.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, n, a) {
    t.f ^= at;
    for (var s = t.first; s !== null; ) {
      var l = s.f, c = (l & (Yt | pn)) !== 0, o = c && (l & at) !== 0, i = o || (l & St) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        c ? s.f ^= at : (l & rr) !== 0 ? n.push(s) : Tr(s) && ((l & Ht) !== 0 && this.#u.add(s), lr(s));
        var d = s.first;
        if (d !== null) {
          s = d;
          continue;
        }
      }
      for (; s !== null; ) {
        var u = s.next;
        if (u !== null) {
          s = u;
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
  #k(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(a);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const n = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & dt) !== 0 && (a.f & (st | Zt)) === 0))
        for (const o of s) {
          var l = o.f;
          if ((l & dt) !== 0)
            n(
              /** @type {Derived} */
              o
            );
          else {
            var c = (
              /** @type {Effect} */
              o
            );
            l & (nr | Ht) && !this.async_deriveds.has(c) && (this.#u.delete(c), Xe(c, st), this.schedule(c));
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
      el(t[n], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, n, a = !1) {
    t.v !== rt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & An) === 0 && (this.current.set(t, [n, a]), Jt?.set(t, n)), this.is_fork || (t.v = n);
  }
  activate() {
    Ee = this;
  }
  deactivate() {
    Ee = null, Jt = null;
  }
  flush() {
    try {
      fa = !0, Ee = this, this.#_();
    } finally {
      ps = 0, Ra = null, er = null, zr = null, fa = !1, Ee = null, Jt = null, Dn.clear();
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
                (g.f & (Ht | nr)) !== 0 ? m.schedule(g) : m.#v([g]);
              });
          m.activate();
          var c = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
          for (var i of n)
            al(i, l, c, o);
          o = /* @__PURE__ */ new Map();
          var d = [...m.current].filter(([v, g]) => {
            const y = this.current.get(v);
            return y ? y[0] !== g[0] || y[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (d.length > 0)
            for (const v of this.#p)
              (v.f & (Ft | St | Br)) === 0 && Ua(v, d, o) && ((v.f & (nr | Ht)) !== 0 ? (Xe(v, st), m.schedule(v)) : m.#c.add(v));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var u of m.#s)
              m.#y(u, [], []);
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
    return (this.#o ??= Ys()).promise;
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
      Jt = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ra = t, t.b?.is_pending && (t.f & (rr | $r | Ws)) !== 0 && (t.f & Wn) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var n = t; n.parent !== null; ) {
      n = n.parent;
      var a = n.f;
      if (er !== null && n === Te && (Pe === null || (Pe.f & dt) === 0))
        return;
      if ((a & (pn | Yt)) !== 0) {
        if ((a & at) === 0)
          return;
        n.f ^= at;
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
function oo(e) {
  var t = wr;
  wr = !0;
  try {
    for (var n; ; ) {
      if (Gi(), Ee === null)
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
function co() {
  try {
    ki();
  } catch (e) {
    Mn(e, Ra);
  }
}
let cn = null;
function gs(e) {
  var t = e.length;
  if (t !== 0) {
    for (var n = 0; n < t; ) {
      var a = e[n++];
      if ((a.f & (Ft | St)) === 0 && Tr(a) && (cn = /* @__PURE__ */ new Set(), lr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && pl(a), cn?.size > 0)) {
        Dn.clear();
        for (const s of cn) {
          if ((s.f & (Ft | St)) !== 0) continue;
          const l = [s];
          let c = s.parent;
          for (; c !== null; )
            cn.has(c) && (cn.delete(c), l.push(c)), c = c.parent;
          for (let o = l.length - 1; o >= 0; o--) {
            const i = l[o];
            (i.f & (Ft | St)) === 0 && lr(i);
          }
        }
        cn.clear();
      }
    }
    cn = null;
  }
}
function al(e, t, n, a) {
  if (!n.has(e) && (n.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & dt) !== 0 ? al(
        /** @type {Derived} */
        s,
        t,
        n,
        a
      ) : (l & (nr | Ht)) !== 0 && (l & st) === 0 && Ua(s, t, a) && (Xe(s, st), Ya(
        /** @type {Effect} */
        s
      ));
    }
}
function Ua(e, t, n) {
  const a = n.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (jr.call(t, s))
        return !0;
      if ((s.f & dt) !== 0 && Ua(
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
function Ya(e) {
  Ee.schedule(e);
}
function sl(e, t) {
  if (!((e.f & Yt) !== 0 && (e.f & at) !== 0)) {
    (e.f & st) !== 0 ? t.d.push(e) : (e.f & Zt) !== 0 && t.m.push(e), Xe(e, at);
    for (var n = e.first; n !== null; )
      sl(n, t), n = n.next;
  }
}
function ll(e) {
  Xe(e, at);
  for (var t = e.first; t !== null; )
    ll(t), t = t.next;
}
let Yr = /* @__PURE__ */ new Set();
const Dn = /* @__PURE__ */ new Map();
let il = !1;
function Yn(e, t) {
  var n = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Vs,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
  const n = Yn(e);
  return bl(n), n;
}
// @__NO_SIDE_EFFECTS__
function uo(e, t = !1, n = !0) {
  const a = Yn(e);
  return t || (a.equals = Xs), a;
}
function k(e, t, n = !1) {
  Pe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Qt || (Pe.f & Br) !== 0) && Js() && (Pe.f & (dt | Ht | nr | Br)) !== 0 && (an === null || !an.has(e)) && Ti();
  let a = n ? He(t) : t;
  return sr(e, a, zr);
}
function sr(e, t, n = null) {
  if (!e.equals(t)) {
    Dn.set(e, gn ? t : e.v);
    var a = Pn.ensure();
    if (a.capture(e, t), (e.f & dt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & st) !== 0 && Ha(s), Jt === null && ja(s);
    }
    e.wv = wl(), ol(e, st, n), Te !== null && (Te.f & at) !== 0 && (Te.f & (Yt | pn)) === 0 && (qt === null ? So([e]) : qt.push(e)), !a.is_fork && Yr.size > 0 && !il && fo();
  }
  return t;
}
function fo() {
  il = !1;
  for (const e of Yr) {
    (e.f & at) !== 0 && Xe(e, Zt);
    let t;
    try {
      t = Tr(e);
    } catch {
      t = !0;
    }
    t && lr(e);
  }
  Yr.clear();
}
function vo(e, t = 1) {
  var n = r(e), a = t === 1 ? n++ : n--;
  return k(e, n), a;
}
function yr(e) {
  k(e, e.v + 1);
}
function ol(e, t, n) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var c = a[l], o = c.f, i = (o & st) === 0;
      if (i && Xe(c, t), (o & Br) !== 0)
        Yr.add(
          /** @type {Effect} */
          c
        );
      else if ((o & dt) !== 0) {
        var d = (
          /** @type {Derived} */
          c
        );
        Jt?.delete(d), (o & Un) === 0 && (o & Ut && (Te === null || (Te.f & Hr) === 0) && (c.f |= Un), ol(d, Zt, n));
      } else if (i) {
        var u = (
          /** @type {Effect} */
          c
        );
        (o & Ht) !== 0 && cn !== null && cn.add(u), n !== null ? n.push(u) : Ya(u);
      }
    }
}
function He(e) {
  if (typeof e != "object" || e === null || zn in e)
    return e;
  const t = Us(e);
  if (t !== li && t !== ii)
    return e;
  var n = /* @__PURE__ */ new Map(), a = qa(e), s = /* @__PURE__ */ V(0), l = jn, c = (o) => {
    if (jn === l)
      return o();
    var i = Pe, d = jn;
    Wt(null), ms(l);
    var u = o();
    return Wt(i), ms(d), u;
  };
  return a && n.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(o, i, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Si();
        var u = n.get(i);
        return u === void 0 ? c(() => {
          var m = /* @__PURE__ */ V(d.value);
          return n.set(i, m), m;
        }) : k(u, d.value, !0), !0;
      },
      deleteProperty(o, i) {
        var d = n.get(i);
        if (d === void 0) {
          if (i in o) {
            const u = c(() => /* @__PURE__ */ V(rt));
            n.set(i, u), yr(s);
          }
        } else
          k(d, rt), yr(s);
        return !0;
      },
      get(o, i, d) {
        if (i === zn)
          return e;
        var u = n.get(i), m = i in o;
        if (u === void 0 && (!m || tr(o, i)?.writable) && (u = c(() => {
          var g = He(m ? o[i] : rt), y = /* @__PURE__ */ V(g);
          return y;
        }), n.set(i, u)), u !== void 0) {
          var v = r(u);
          return v === rt ? void 0 : v;
        }
        return Reflect.get(o, i, d);
      },
      getOwnPropertyDescriptor(o, i) {
        var d = Reflect.getOwnPropertyDescriptor(o, i);
        if (d && "value" in d) {
          var u = n.get(i);
          u && (d.value = r(u));
        } else if (d === void 0) {
          var m = n.get(i), v = m?.v;
          if (m !== void 0 && v !== rt)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return d;
      },
      has(o, i) {
        if (i === zn)
          return !0;
        var d = n.get(i), u = d !== void 0 && d.v !== rt || Reflect.has(o, i);
        if (d !== void 0 || Te !== null && (!u || tr(o, i)?.writable)) {
          d === void 0 && (d = c(() => {
            var v = u ? He(o[i]) : rt, g = /* @__PURE__ */ V(v);
            return g;
          }), n.set(i, d));
          var m = r(d);
          if (m === rt)
            return !1;
        }
        return u;
      },
      set(o, i, d, u) {
        var m = n.get(i), v = i in o;
        if (a && i === "length")
          for (var g = d; g < /** @type {Source<number>} */
          m.v; g += 1) {
            var y = n.get(g + "");
            y !== void 0 ? k(y, rt) : g in o && (y = c(() => /* @__PURE__ */ V(rt)), n.set(g + "", y));
          }
        if (m === void 0)
          (!v || tr(o, i)?.writable) && (m = c(() => /* @__PURE__ */ V(void 0)), k(m, He(d)), n.set(i, m));
        else {
          v = m.v !== rt;
          var S = c(() => He(d));
          k(m, S);
        }
        var h = Reflect.getOwnPropertyDescriptor(o, i);
        if (h?.set && h.set.call(u, d), !v) {
          if (a && typeof i == "string") {
            var b = (
              /** @type {Source<number>} */
              n.get("length")
            ), x = Number(i);
            Number.isInteger(x) && x >= b.v && k(b, x + 1);
          }
          yr(s);
        }
        return !0;
      },
      ownKeys(o) {
        r(s);
        var i = Reflect.ownKeys(o).filter((m) => {
          var v = n.get(m);
          return v === void 0 || v.v !== rt;
        });
        for (var [d, u] of n)
          u.v !== rt && !(d in o) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        Ei();
      }
    }
  );
}
function _s(e) {
  try {
    if (e !== null && typeof e == "object" && zn in e)
      return e[zn];
  } catch {
  }
  return e;
}
function ho(e, t) {
  return Object.is(_s(e), _s(t));
}
var Pt, cl, ul, dl;
function po() {
  if (Pt === void 0) {
    Pt = window, cl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    ul = tr(t, "firstChild").get, dl = tr(t, "nextSibling").get, vs(e) && (e[Ea] = void 0, e[Gs] = null, e[Ta] = void 0, e.__e = void 0), vs(n) && (n[Ma] = void 0);
  }
}
function hn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Wr(e) {
  return (
    /** @type {TemplateNode | null} */
    ul.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
  return (
    /** @type {TemplateNode | null} */
    dl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ Wr(e);
}
function lt(e, t = !1) {
  {
    var n = /* @__PURE__ */ Wr(e);
    return n instanceof Comment && n.data === "" ? /* @__PURE__ */ Er(n) : n;
  }
}
function _(e, t = 1, n = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Er(a);
  return a;
}
function go(e) {
  e.textContent = "";
}
function fl() {
  return !1;
}
function _o(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function bo(e) {
  Te === null && (Pe === null && yi(), wi()), gn && mi();
}
function mo(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function mn(e, t) {
  var n = Te;
  n !== null && (n.f & St) !== 0 && (e |= St);
  var a = {
    ctx: mt,
    deps: null,
    nodes: null,
    f: e | st | Ut,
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
    } catch (c) {
      throw Ct(a), c;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & or) === 0 && (s = s.first, (e & Ht) !== 0 && (e & Rn) !== 0 && s !== null && (s.f |= Rn));
  }
  if (s !== null && (s.parent = n, n !== null && mo(s, n), Pe !== null && (Pe.f & dt) !== 0 && (e & pn) === 0)) {
    var l = (
      /** @type {Derived} */
      Pe
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function Wa() {
  return Pe !== null && !Qt;
}
function ea(e) {
  const t = mn($r, null);
  return Xe(t, at), t.teardown = e, t;
}
function ft(e) {
  bo();
  var t = (
    /** @type {Effect} */
    Te.f
  ), n = !Pe && (t & Yt) !== 0 && mt !== null && !mt.i;
  if (n) {
    var a = (
      /** @type {ComponentContext} */
      mt
    );
    (a.e ??= []).push(e);
  } else
    return vl(e);
}
function vl(e) {
  return mn(rr | fi, e);
}
function wo(e) {
  Pn.ensure();
  const t = mn(pn | or, e);
  return (n = {}) => new Promise((a) => {
    n.outro ? qn(t, () => {
      Ct(t), a(void 0);
    }) : (Ct(t), a(void 0));
  });
}
function ta(e) {
  return mn(rr, e);
}
function yo(e) {
  return mn(nr | or, e);
}
function Ga(e, t = 0) {
  return mn($r | t, e);
}
function B(e, t = [], n = [], a = []) {
  no(a, t, n, (s) => {
    mn($r, () => {
      e(...s.map(r));
    });
  });
}
function na(e, t = 0) {
  var n = mn(Ht | t, e);
  return n;
}
function jt(e) {
  return mn(Yt | or, e);
}
function hl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = gn, a = Pe;
    bs(!0), Wt(null);
    try {
      t.call(null);
    } finally {
      bs(n), Wt(a);
    }
  }
}
function Ka(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    const s = n.ac;
    s !== null && bn(() => {
      s.abort(Sr);
    });
    var a = n.next;
    (n.f & pn) !== 0 ? n.parent = null : Ct(n, t), n = a;
  }
}
function ko(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & Yt) === 0 && Ct(t), t = n;
  }
}
function Ct(e, t = !0) {
  var n = !1;
  (t || (e.f & di) !== 0) && e.nodes !== null && e.nodes.end !== null && (xo(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= Sa, Ka(e, t && !n), xr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  hl(e), e.f ^= Sa, e.f |= Ft;
  var s = e.parent;
  s !== null && s.first !== null && pl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function xo(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Er(e);
    e.remove(), e = n;
  }
}
function pl(e) {
  var t = e.parent, n = e.prev, a = e.next;
  n !== null && (n.next = a), a !== null && (a.prev = n), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = n));
}
function qn(e, t, n = !0) {
  var a = [];
  gl(e, a, !0);
  var s = () => {
    n && Ct(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var c = () => --l || s();
    for (var o of a)
      o.out(c);
  } else
    s();
}
function gl(e, t, n) {
  if ((e.f & St) === 0) {
    e.f ^= St;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const o of a)
        (o.is_global || n) && t.push(o);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & pn) === 0) {
        var c = (s.f & Rn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Yt) !== 0 && (e.f & Ht) !== 0;
        gl(s, t, c ? n : !1);
      }
      s = l;
    }
  }
}
function Gr(e) {
  _l(e, !0);
}
function _l(e, t) {
  if ((e.f & St) !== 0) {
    e.f ^= St, (e.f & at) === 0 && (Xe(e, st), Pn.ensure().schedule(e));
    for (var n = e.first; n !== null; ) {
      var a = n.next, s = (n.f & Rn) !== 0 || (n.f & Yt) !== 0;
      _l(n, s ? t : !1), n = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const c of l)
        (c.is_global || t) && c.in();
  }
}
function Va(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, a = e.nodes.end; n !== null; ) {
      var s = n === a ? null : /* @__PURE__ */ Er(n);
      t.append(n), n = s;
    }
}
let Dr = !1, gn = !1;
function bs(e) {
  gn = e;
}
let Pe = null, Qt = !1;
function Wt(e) {
  Pe = e;
}
let Te = null;
function sn(e) {
  Te = e;
}
let an = null;
function bl(e) {
  Pe !== null && (an ??= /* @__PURE__ */ new Set()).add(e);
}
let Rt = null, Nt = 0, qt = null;
function So(e) {
  qt = e;
}
let ml = 1, In = 0, jn = In;
function ms(e) {
  jn = e;
}
function wl() {
  return ++ml;
}
function Tr(e) {
  var t = e.f;
  if ((t & st) !== 0)
    return !0;
  if (t & dt && (e.f &= ~Un), (t & Zt) !== 0) {
    for (var n = (
      /** @type {Value[]} */
      e.deps
    ), a = n.length, s = 0; s < a; s++) {
      var l = n[s];
      if (Tr(
        /** @type {Derived} */
        l
      ) && nl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Ut) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Jt === null && Xe(e, at);
  }
  return !1;
}
function yl(e, t, n = !0) {
  var a = e.reactions;
  if (a !== null && !(an !== null && an.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & dt) !== 0 ? yl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (n ? Xe(l, st) : (l.f & at) !== 0 && Xe(l, Zt), Ya(
        /** @type {Effect} */
        l
      ));
    }
}
function kl(e) {
  var t = Rt, n = Nt, a = qt, s = Pe, l = an, c = mt, o = Qt, i = jn, d = e.f;
  Rt = /** @type {null | Value[]} */
  null, Nt = 0, qt = null, Pe = (d & (Yt | pn)) === 0 ? e : null, an = null, ar(e.ctx), Qt = !1, jn = ++In, e.ac !== null && (bn(() => {
    e.ac.abort(Sr);
  }), e.ac = null);
  try {
    e.f |= Hr;
    var u = (
      /** @type {Function} */
      e.fn
    ), m = u();
    e.f |= Wn;
    var v = e.deps, g = Ee?.is_fork;
    if (Rt !== null) {
      var y;
      if (g || xr(e, Nt), v !== null && Nt > 0)
        for (v.length = Nt + Rt.length, y = 0; y < Rt.length; y++)
          v[Nt + y] = Rt[y];
      else
        e.deps = v = Rt;
      if (Wa() && (e.f & Ut) !== 0)
        for (y = Nt; y < v.length; y++)
          (v[y].reactions ??= []).push(e);
    } else !g && v !== null && Nt < v.length && (xr(e, Nt), v.length = Nt);
    if (Js() && qt !== null && !Qt && v !== null && (e.f & (dt | Zt | st)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      qt.length; y++)
        yl(
          qt[y],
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
    return Zs(S);
  } finally {
    e.f ^= Hr, Rt = t, Nt = n, qt = a, Pe = s, an = l, ar(c), Qt = o, jn = i;
  }
}
function Eo(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var a = ri.call(n, e);
    if (a !== -1) {
      var s = n.length - 1;
      s === 0 ? n = t.reactions = null : (n[a] = n[s], n.pop());
    }
  }
  if (n === null && (t.f & dt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Rt === null || !jr.call(Rt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Ut) !== 0 && (l.f ^= Ut, l.f &= ~Un), l.v !== rt && ja(l), l.ac !== null && bn(() => {
      l.ac.abort(Sr), l.ac = null, Xe(l, st);
    }), lo(l), xr(l, 0);
  }
}
function xr(e, t) {
  var n = e.deps;
  if (n !== null)
    for (var a = t; a < n.length; a++)
      Eo(e, n[a]);
}
function lr(e) {
  var t = e.f;
  if ((t & Ft) === 0) {
    Xe(e, at);
    var n = Te, a = Dr;
    Te = e, Dr = (t & (Yt | pn)) === 0;
    try {
      (t & (Ht | Ws)) !== 0 ? ko(e) : Ka(e), hl(e);
      var s = kl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ml;
      var l;
    } finally {
      Dr = a, Te = n;
    }
  }
}
async function Pa() {
  await Promise.resolve(), oo();
}
function r(e) {
  var t = e.f, n = (t & dt) !== 0;
  if (Pe !== null && !Qt) {
    var a = Te !== null && (Te.f & Ft) !== 0;
    if (!a && (an === null || !an.has(e))) {
      var s = Pe.deps;
      if ((Pe.f & Hr) !== 0)
        e.rv < In && (e.rv = In, Rt === null && s !== null && s[Nt] === e ? Nt++ : Rt === null ? Rt = [e] : Rt.push(e));
      else {
        Pe.deps ??= [], jr.call(Pe.deps, e) || Pe.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Pe] : jr.call(l, Pe) || l.push(Pe);
      }
    }
  }
  if (gn && Dn.has(e))
    return Dn.get(e);
  if (n) {
    var c = (
      /** @type {Derived} */
      e
    );
    if (gn) {
      var o = c.v;
      return ((c.f & at) === 0 && c.reactions !== null || Sl(c)) && (o = Ha(c)), Dn.set(c, o), o;
    }
    var i = (c.f & Ut) === 0 && !Qt && Pe !== null && (Dr || (Pe.f & Ut) !== 0), d = (c.f & Wn) === 0;
    Tr(c) && (i && (c.f |= Ut), nl(c)), i && !d && (rl(c), xl(c));
  }
  if (Jt?.has(e))
    return Jt.get(e);
  if ((e.f & An) !== 0)
    throw e.v;
  return e.v;
}
function xl(e) {
  if (e.f |= Ut, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & dt) !== 0 && (t.f & Ut) === 0 && (rl(
        /** @type {Derived} */
        t
      ), xl(
        /** @type {Derived} */
        t
      ));
}
function Sl(e) {
  if (e.v === rt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Dn.has(t) || (t.f & dt) !== 0 && Sl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function xt(e) {
  var t = Qt;
  try {
    return Qt = !0, e();
  } finally {
    Qt = t;
  }
}
const To = ["touchstart", "touchmove"];
function Mo(e) {
  return To.includes(e);
}
const pr = Symbol("events"), El = /* @__PURE__ */ new Set(), Ca = /* @__PURE__ */ new Set();
function Ao(e, t, n, a = {}) {
  function s(l) {
    if (a.capture || Oa.call(t, l), !l.cancelBubble)
      return bn(() => n?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? rn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function It(e, t, n, a, s) {
  var l = { capture: a, passive: s }, c = Ao(e, t, n, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ea(() => {
    t.removeEventListener(e, c, l);
  });
}
function $(e, t, n) {
  (t[pr] ??= {})[e] = n;
}
function Et(e) {
  for (var t = 0; t < e.length; t++)
    El.add(e[t]);
  for (var n of Ca)
    n(e);
}
let ws = null;
function Oa(e) {
  var t = this, n = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ws = e;
  var c = 0, o = ws === e && e[pr];
  if (o) {
    var i = s.indexOf(o);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[pr] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    i <= d && (c = i);
  }
  if (l = /** @type {Element} */
  s[c] || e.target, l !== t) {
    ai(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || n;
      }
    });
    var u = Pe, m = Te;
    Wt(null), sn(null);
    try {
      for (var v, g = []; l !== null && l !== t; ) {
        try {
          var y = l[pr]?.[a];
          y != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && y.call(l, e);
        } catch (S) {
          v ? g.push(S) : v = S;
        }
        if (e.cancelBubble) break;
        c++, l = c < s.length ? (
          /** @type {Element} */
          s[c]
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
      e[pr] = t, delete e.currentTarget, Wt(u), sn(m);
    }
  }
}
const Ro = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Po(e) {
  return (
    /** @type {string} */
    Ro?.createHTML(e) ?? e
  );
}
function Co(e) {
  var t = _o("template");
  return t.innerHTML = Po(e.replaceAll("<!>", "<!---->")), t.content;
}
function Kr(e, t) {
  var n = (
    /** @type {Effect} */
    Te
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function I(e, t) {
  var n = (t & qi) !== 0, a = (t & ji) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Co(l ? e : "<!>" + e), n || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Wr(s)));
    var c = (
      /** @type {TemplateNode} */
      a || cl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (n) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Wr(c)
      ), i = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      Kr(o, i);
    } else
      Kr(c, c);
    return c;
  };
}
function Fn(e = "") {
  {
    var t = hn(e + "");
    return Kr(t, t), t;
  }
}
function Tl() {
  var e = document.createDocumentFragment(), t = document.createComment(""), n = hn();
  return e.append(t, n), Kr(t, n), e;
}
function P(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let La = !0;
function L(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[Ma] ??= e.nodeValue) && (e[Ma] = n, e.nodeValue = `${n}`);
}
function Oo(e, t) {
  return Lo(e, t);
}
const Or = /* @__PURE__ */ new Map();
function Lo(e, { target: t, anchor: n, props: a = {}, events: s, context: l, intro: c = !0, transformError: o }) {
  po();
  var i = void 0, d = wo(() => {
    var u = n ?? t.appendChild(hn());
    eo(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (g) => {
        vt({});
        var y = (
          /** @type {ComponentContext} */
          mt
        );
        l && (y.c = l), s && (a.$$events = s), La = c, i = e(g, a) || {}, La = !0, ht();
      },
      o
    );
    var m = /* @__PURE__ */ new Set(), v = (g) => {
      for (var y = 0; y < g.length; y++) {
        var S = g[y];
        if (!m.has(S)) {
          m.add(S);
          var h = Mo(S);
          for (const C of [t, document]) {
            var b = Or.get(C);
            b === void 0 && (b = /* @__PURE__ */ new Map(), Or.set(C, b));
            var x = b.get(S);
            x === void 0 ? (C.addEventListener(S, Oa, { passive: h }), b.set(S, 1)) : b.set(S, x + 1);
          }
        }
      }
    };
    return v(Zr(El)), Ca.add(v), () => {
      for (var g of m)
        for (const h of [t, document]) {
          var y = (
            /** @type {Map<string, number>} */
            Or.get(h)
          ), S = (
            /** @type {number} */
            y.get(g)
          );
          --S == 0 ? (h.removeEventListener(g, Oa), y.delete(g), y.size === 0 && Or.delete(h)) : y.set(g, S);
        }
      Ca.delete(v), u !== n && u.parentNode?.removeChild(u);
    };
  });
  return No.set(i, d), i;
}
let No = /* @__PURE__ */ new WeakMap();
class Ml {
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
        Gr(a), this.#i.delete(n);
      else {
        var s = this.#t.get(n);
        s && (Gr(s.effect), this.#r.set(n, s.effect), this.#t.delete(n), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, c] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const o = this.#t.get(c);
        o && (Ct(o.effect), this.#t.delete(c));
      }
      for (const [l, c] of this.#r) {
        if (l === n || this.#i.has(l)) continue;
        const o = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            Va(c, d), d.append(hn()), this.#t.set(l, { effect: c, fragment: d });
          } else
            Ct(c);
          this.#i.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#i.add(l), qn(c, o, !1)) : o();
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
    ), s = fl();
    if (n && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), c = hn();
        l.append(c), this.#t.set(t, {
          effect: jt(() => n(c)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          jt(() => n(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [o, i] of this.#r)
        o === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [o, i] of this.#t)
        o === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#l), a.ondiscard(this.#n);
    } else
      this.#l(a);
  }
}
function ne(e, t, n = !1) {
  var a = new Ml(e), s = n ? Rn : 0;
  function l(c, o) {
    a.ensure(c, o);
  }
  na(() => {
    var c = !1;
    t((o, i = 0) => {
      c = !0, l(i, o);
    }), c || l(-1, null);
  }, s);
}
function dn(e, t) {
  return t;
}
function Io(e, t, n) {
  for (var a = [], s = t.length, l, c = t.length, o = 0; o < s; o++) {
    let m = t[o];
    qn(
      m,
      () => {
        if (l) {
          if (l.pending.delete(m), l.done.add(m), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Na(e, Zr(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
          }
        } else
          c -= 1;
      },
      !1
    );
  }
  if (c === 0) {
    var i = a.length === 0 && n !== null;
    if (i) {
      var d = (
        /** @type {Element} */
        n
      ), u = (
        /** @type {Element} */
        d.parentNode
      );
      go(u), u.append(d), e.items.clear();
    }
    Na(e, t, !i);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Na(e, t, n = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const c of e.pending.values())
      for (const o of c)
        a.add(
          /** @type {EachItem} */
          e.items.get(o).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (a?.has(l)) {
      l.f |= nn;
      const c = document.createDocumentFragment();
      Va(l, c);
    } else
      Ct(t[s], n);
  }
}
var ys;
function tt(e, t, n, a, s, l = null) {
  var c = e, o = /* @__PURE__ */ new Map(), i = (t & Ks) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    c = d.appendChild(hn());
  }
  var u = null, m = /* @__PURE__ */ Ba(() => {
    var C = n();
    return (
      /** @type {V[]} */
      qa(C) ? C : C == null ? [] : Zr(C)
    );
  }), v, g = /* @__PURE__ */ new Map(), y = !0;
  function S(C) {
    (x.effect.f & Ft) === 0 && (x.pending.delete(C), x.fallback = u, Fo(x, v, c, t, a), u !== null && (v.length === 0 ? (u.f & nn) === 0 ? Gr(u) : (u.f ^= nn, gr(u, null, c)) : qn(u, () => {
      u = null;
    })));
  }
  function h(C) {
    x.pending.delete(C);
  }
  var b = na(() => {
    v = /** @type {V[]} */
    r(m);
    for (var C = v.length, M = /* @__PURE__ */ new Set(), q = (
      /** @type {Batch} */
      Ee
    ), K = fl(), Q = 0; Q < C; Q += 1) {
      var re = v[Q], N = a(re, Q), R = y ? null : o.get(N);
      R ? (R.v && sr(R.v, re), R.i && sr(R.i, Q), K && q.unskip_effect(R.e)) : (R = zo(
        o,
        y ? c : ys ??= hn(),
        re,
        N,
        Q,
        s,
        t,
        n
      ), y || (R.e.f |= nn), o.set(N, R)), M.add(N);
    }
    if (C === 0 && l && !u && (y ? u = jt(() => l(c)) : (u = jt(() => l(ys ??= hn())), u.f |= nn)), C > M.size && bi(), !y)
      if (g.set(q, M), K) {
        for (const [O, z] of o)
          M.has(O) || q.skip_effect(z.e);
        q.oncommit(S), q.ondiscard(h);
      } else
        S(q);
    r(m);
  }), x = { effect: b, items: o, pending: g, outrogroups: null, fallback: u };
  y = !1;
}
function dr(e) {
  for (; e !== null && (e.f & Yt) === 0; )
    e = e.next;
  return e;
}
function Fo(e, t, n, a, s) {
  var l = (a & Pi) !== 0, c = t.length, o = e.items, i = dr(e.effect.first), d, u = null, m, v = [], g = [], y, S, h, b;
  if (l)
    for (b = 0; b < c; b += 1)
      y = t[b], S = s(y, b), h = /** @type {EachItem} */
      o.get(S).e, (h.f & nn) === 0 && (h.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(h));
  for (b = 0; b < c; b += 1) {
    if (y = t[b], S = s(y, b), h = /** @type {EachItem} */
    o.get(S).e, e.outrogroups !== null)
      for (const R of e.outrogroups)
        R.pending.delete(h), R.done.delete(h);
    if ((h.f & St) !== 0 && (Gr(h), l && (h.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(h))), (h.f & nn) !== 0)
      if (h.f ^= nn, h === i)
        gr(h, null, n);
      else {
        var x = u ? u.next : i;
        h === e.effect.last && (e.effect.last = h.prev), h.prev && (h.prev.next = h.next), h.next && (h.next.prev = h.prev), Tn(e, u, h), Tn(e, h, x), gr(h, x, n), u = h, v = [], g = [], i = dr(u.next);
        continue;
      }
    if (h !== i) {
      if (d !== void 0 && d.has(h)) {
        if (v.length < g.length) {
          var C = g[0], M;
          u = C.prev;
          var q = v[0], K = v[v.length - 1];
          for (M = 0; M < v.length; M += 1)
            gr(v[M], C, n);
          for (M = 0; M < g.length; M += 1)
            d.delete(g[M]);
          Tn(e, q.prev, K.next), Tn(e, u, q), Tn(e, K, C), i = C, u = K, b -= 1, v = [], g = [];
        } else
          d.delete(h), gr(h, i, n), Tn(e, h.prev, h.next), Tn(e, h, u === null ? e.effect.first : u.next), Tn(e, u, h), u = h;
        continue;
      }
      for (v = [], g = []; i !== null && i !== h; )
        (d ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = dr(i.next);
      if (i === null)
        continue;
    }
    (h.f & nn) === 0 && v.push(h), u = h, i = dr(h.next);
  }
  if (e.outrogroups !== null) {
    for (const R of e.outrogroups)
      R.pending.size === 0 && (Na(e, Zr(R.done)), e.outrogroups?.delete(R));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var Q = [];
    if (d !== void 0)
      for (h of d)
        (h.f & St) === 0 && Q.push(h);
    for (; i !== null; )
      (i.f & St) === 0 && i !== e.fallback && Q.push(i), i = dr(i.next);
    var re = Q.length;
    if (re > 0) {
      var N = (a & Ks) !== 0 && c === 0 ? n : null;
      if (l) {
        for (b = 0; b < re; b += 1)
          Q[b].nodes?.a?.measure();
        for (b = 0; b < re; b += 1)
          Q[b].nodes?.a?.fix();
      }
      Io(e, Q, N);
    }
  }
  l && rn(() => {
    if (m !== void 0)
      for (h of m)
        h.nodes?.a?.apply();
  });
}
function zo(e, t, n, a, s, l, c, o) {
  var i = (c & Ai) !== 0 ? (c & Ci) === 0 ? /* @__PURE__ */ uo(n, !1, !1) : Yn(n) : null, d = (c & Ri) !== 0 ? Yn(s) : null;
  return {
    v: i,
    i: d,
    e: jt(() => (l(t, i ?? n, d ?? s, o), () => {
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
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Er(a)
      );
      if (l.before(a), a === s)
        return;
      a = c;
    }
}
function Tn(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Do(e, t, ...n) {
  var a = new Ml(e);
  na(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...n)));
  }, Rn);
}
const qo = () => performance.now(), fn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => qo(),
  tasks: /* @__PURE__ */ new Set()
};
function Al() {
  const e = fn.now();
  fn.tasks.forEach((t) => {
    t.c(e) || (fn.tasks.delete(t), t.f());
  }), fn.tasks.size !== 0 && fn.tick(Al);
}
function jo(e) {
  let t;
  return fn.tasks.size === 0 && fn.tick(Al), {
    promise: new Promise((n) => {
      fn.tasks.add(t = { c: e, f: n });
    }),
    abort() {
      fn.tasks.delete(t);
    }
  };
}
function Lr(e, t) {
  bn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Bo(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (n) => n[0].toUpperCase() + n.slice(1)
  ).join("");
}
function ks(e) {
  const t = {}, n = e.split(";");
  for (const a of n) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const c = Bo(s.trim());
    t[c] = l.trim();
  }
  return t;
}
const Ho = (e) => e;
function Vr(e, t, n, a) {
  var s = (e & Fi) !== 0, l = (e & zi) !== 0, c = s && l, o = (e & Di) !== 0, i = c ? "both" : s ? "in" : "out", d, u = t.inert, m = t.style.overflow, v, g;
  function y() {
    return bn(() => d ??= n()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var S = {
    is_global: o,
    in() {
      if (t.inert = u, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      l || v?.abort(), v = Ia(
        t,
        y(),
        g,
        1,
        () => {
          Lr(t, "introstart");
        },
        () => {
          Lr(t, "introend"), v?.abort(), v = d = void 0, t.style.overflow = m;
        }
      );
    },
    out(C) {
      if (!l) {
        C?.(), d = void 0;
        return;
      }
      t.inert = !0, g = Ia(
        t,
        y(),
        v,
        0,
        () => {
          Lr(t, "outrostart");
        },
        () => {
          Lr(t, "outroend"), C?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, h = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Te
  );
  if ((h.nodes.t ??= []).push(S), s && La) {
    var b = o;
    if (!b) {
      for (var x = (
        /** @type {Effect | null} */
        h.parent
      ); x && (x.f & Rn) !== 0; )
        for (; (x = x.parent) && (x.f & Ht) === 0; )
          ;
      b = !x || (x.f & Wn) !== 0;
    }
    b && ta(() => {
      xt(() => S.in());
    });
  }
}
function Ia(e, t, n, a, s, l) {
  var c = a === 1;
  if (oi(t)) {
    var o, i = !1;
    return rn(() => {
      if (!i) {
        var b = t({ direction: c ? "in" : "out" });
        o = Ia(e, b, n, a, s, l);
      }
    }), {
      abort: () => {
        i = !0, o?.abort();
      },
      deactivate: () => o.deactivate(),
      reset: () => o.reset(),
      t: () => o.t()
    };
  }
  if (n?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: tn,
      deactivate: tn,
      reset: tn,
      t: () => a
    };
  const { delay: d = 0, css: u, tick: m, easing: v = Ho } = t;
  var g = [];
  if (c && n === void 0 && (m && m(0, 1), u)) {
    var y = ks(u(0, 1));
    g.push(y, y);
  }
  var S = () => 1 - a, h = e.animate(g, { duration: d, fill: "forwards" });
  return h.onfinish = () => {
    h.cancel(), s();
    var b = n?.t() ?? 1 - a;
    n?.abort();
    var x = a - b, C = (
      /** @type {number} */
      t.duration * Math.abs(x)
    ), M = [];
    if (C > 0) {
      var q = !1;
      if (u)
        for (var K = Math.ceil(C / 16.666666666666668), Q = 0; Q <= K; Q += 1) {
          var re = b + x * v(Q / K), N = ks(u(re, 1 - re));
          M.push(N), q ||= N.overflow === "hidden";
        }
      q && (e.style.overflow = "hidden"), S = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          h.currentTime
        );
        return b + x * v(R / C);
      }, m && jo(() => {
        if (h.playState !== "running") return !1;
        var R = S();
        return m(R, 1 - R), !0;
      });
    }
    h = e.animate(M, { duration: C, fill: "forwards" }), h.onfinish = () => {
      S = () => a, m?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      h && (h.cancel(), h.effect = null, h.onfinish = tn);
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
  ta(() => {
    var a = xt(() => t(e, n?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
const xs = [...` 	
\r\f \v\uFEFF`];
function Uo(e, t, n) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), n) {
    for (var s of Object.keys(n))
      if (n[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, c = 0; (c = a.indexOf(s, c)) >= 0; ) {
          var o = c + l;
          (c === 0 || xs.includes(a[c - 1])) && (o === a.length || xs.includes(a[o])) ? a = (c === 0 ? "" : a.substring(0, c)) + a.substring(o + 1) : c = o;
        }
  }
  return a === "" ? null : a;
}
function Ss(e, t = !1) {
  var n = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + n);
  }
  return a;
}
function Yo(e, t) {
  if (t) {
    var n = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (n += Ss(a)), s && (n += Ss(s, !0)), n = n.trim(), n === "" ? null : n;
  }
  return String(e);
}
function Ce(e, t, n, a, s, l) {
  var c = (
    /** @type {any} */
    e[Ea]
  );
  if (c !== n || c === void 0) {
    var o = Uo(n, a, l);
    o == null ? e.removeAttribute("class") : e.className = o, e[Ea] = n;
  } else if (l && s !== l)
    for (var i in l) {
      var d = !!l[i];
      (s == null || d !== !!s[i]) && e.classList.toggle(i, d);
    }
  return l;
}
function va(e, t = {}, n, a) {
  for (var s in n) {
    var l = n[s];
    t[s] !== l && (n[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function Bt(e, t, n, a) {
  var s = (
    /** @type {any} */
    e[Ta]
  );
  if (s !== t) {
    var l = Yo(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ta] = t;
  } else a && (Array.isArray(a) ? (va(e, n?.[0], a[0]), va(e, n?.[1], a[1], "important")) : va(e, n, a));
  return a;
}
function _r(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!qa(t))
      return Ui();
    for (var a of e.options)
      a.selected = t.includes(Es(a));
    return;
  }
  for (a of e.options) {
    var s = Es(a);
    if (ho(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function Nr(e) {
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
  }), ea(() => {
    t.disconnect();
  });
}
function Es(e) {
  return "__value" in e ? e.__value : e.value;
}
const Wo = Symbol("is custom element"), Go = Symbol("is html"), Ko = pi ? "progress" : "PROGRESS";
function $n(e, t) {
  var n = Xa(e);
  n.value === (n.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ko) || (e.value = t ?? "");
}
function Vo(e, t) {
  var n = Xa(e);
  n.checked !== (n.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function me(e, t, n, a) {
  var s = Xa(e);
  s[t] !== (s[t] = n) && (t === "loading" && (e[hi] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && Xo(e).includes(t) ? e[t] = n : e.setAttribute(t, n));
}
function Xa(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Gs] ??= {
      [Wo]: e.nodeName.includes("-"),
      [Go]: e.namespaceURI === Bi
    }
  );
}
var Ts = /* @__PURE__ */ new Map();
function Xo(e) {
  var t = e.getAttribute("is") || e.nodeName, n = Ts.get(t);
  if (n) return n;
  Ts.set(t, n = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = si(s);
    for (var c in a)
      a[c].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      c !== "innerHTML" && c !== "textContent" && c !== "innerText" && n.push(c);
    s = Us(s);
  }
  return n;
}
function Jo(e, t, n = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Qi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = ha(e) ? pa(l) : l, n(l), Ee !== null && a.add(Ee), await Pa(), l !== (l = t())) {
      var c = e.selectionStart, o = e.selectionEnd, i = e.value.length;
      if (e.value = l ?? "", o !== null) {
        var d = e.value.length;
        c === o && o === i && d > i ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = c, e.selectionEnd = Math.min(o, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  xt(t) == null && e.value && (n(ha(e) ? pa(e.value) : e.value), Ee !== null && a.add(Ee)), Ga(() => {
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
class Ja {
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
          Ja.entries.set(n.target, n);
          for (var a of this.#e.get(n.target) || [])
            a(n);
        }
      }
    ));
  }
}
var Qo = /* @__PURE__ */ new Ja({
  box: "border-box"
});
function Fa(e, t, n) {
  var a = Qo.observe(e, () => n(e[t]));
  ta(() => (xt(() => n(e[t])), a));
}
function ga(e, t) {
  return e === t || e?.[zn] === t;
}
function Cn(e = {}, t, n, a) {
  var s = (
    /** @type {ComponentContext} */
    mt.r
  ), l = (
    /** @type {Effect} */
    Te
  );
  return ta(() => {
    var c, o;
    return Ga(() => {
      c = o, o = [], xt(() => {
        ga(n(...o), e) || (t(e, ...o), c && ga(n(...c), e) && t(null, ...c));
      });
    }), () => {
      let i = l;
      for (; i !== s && i.parent !== null && i.parent.f & Sa; )
        i = i.parent;
      const d = () => {
        o && ga(n(...o), e) && t(null, ...o);
      }, u = i.teardown;
      i.teardown = () => {
        d(), u?.();
      };
    };
  }), e;
}
function Zo(e, t) {
  Ji(window, ["resize"], () => bn(() => t(window[e])));
}
function Y(e, t, n, a) {
  var s = !0, l = (n & Ni) !== 0, c = (n & Ii) !== 0, o = (
    /** @type {V} */
    a
  ), i = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), u = () => c && s ? (d ??= /* @__PURE__ */ kr(
    /** @type {() => V} */
    a
  ), r(d)) : (i && (i = !1, o = c ? xt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), o);
  let m;
  if (l) {
    var v = zn in e || vi in e;
    m = tr(e, t)?.set ?? (v && t in e ? (M) => e[t] = M : void 0);
  }
  var g, y = !1;
  l ? [g, y] = Vi(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = u(), m && (xi(), m(g)));
  var S;
  if (S = () => {
    var M = (
      /** @type {V} */
      e[t]
    );
    return M === void 0 ? u() : (i = !0, M);
  }, (n & Li) === 0)
    return S;
  if (m) {
    var h = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, q) {
        return arguments.length > 0 ? ((!q || h || y) && m(q ? S() : M), M) : S();
      })
    );
  }
  var b = !1, x = ((n & Oi) !== 0 ? kr : Ba)(() => (b = !1, S()));
  l && r(x);
  var C = (
    /** @type {Effect} */
    Te
  );
  return (
    /** @type {() => V} */
    (function(M, q) {
      if (arguments.length > 0) {
        const K = q ? r(x) : l ? He(M) : M;
        return k(x, K), b = !0, o !== void 0 && (o = K), M;
      }
      return gn && b || (C.f & Ft) !== 0 ? x.v : r(x);
    })
  );
}
function _n(e) {
  mt === null && gi(), ft(() => {
    const t = xt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const $o = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add($o);
function ec(e) {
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
async function $t(e, t = {}) {
  const n = await fetch(e + ec(t));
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
function Ms(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ge = {
  // --- reads
  photos: (e) => $t("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => $t("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => $t("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => $t("/api/triage/counts", { ...Ms(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => $t("/api/triage/files"),
  screen: (e, t = {}) => $t("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => $t("/api/triage/tree", { path: e }),
  page: (e, t, n = 500) => $t("/api/triage/page", { ...Ms(e), limit: n, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => $t("/api/triage/probe"),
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
  rebuildStatus: () => $t("/api/triage/rebuild")
};
function tc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function nc(e, t) {
  let n = 0;
  const a = (...s) => {
    clearTimeout(n), n = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(n), a.now = (...s) => {
    clearTimeout(n), e(...s);
  }, a;
}
const As = ["B", "KB", "MB", "GB", "TB"];
function Vt(e) {
  let t = Number(e) || 0, n = 0;
  for (; t >= 1e3 && n < As.length - 1; )
    t /= 1e3, n++;
  return `${t < 10 && n > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${As[n]}`;
}
function qe(e) {
  return (Number(e) || 0).toLocaleString();
}
const ir = "G:\\photos", Rs = [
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
function Rl(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const n = e.slice(0, t), a = ir.toLowerCase();
  return n.toLowerCase().startsWith(a + "\\") ? n : "";
}
function Qa(e, t) {
  const n = t.toLowerCase();
  return e.some((a) => n === a || n.startsWith(a + "\\"));
}
function rc(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function ac(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Pl(e, t) {
  if (!t) return null;
  const n = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && ac(a.term.value, t.value)
  );
  return n ? n.decision : null;
}
var sc = /* @__PURE__ */ I('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), lc = /* @__PURE__ */ I('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), ic = /* @__PURE__ */ I('<div class="line muted svelte-1vgp6n7">…</div>'), oc = /* @__PURE__ */ I('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), cc = /* @__PURE__ */ I('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), uc = /* @__PURE__ */ I('<div class="line muted svelte-1vgp6n7"> </div>'), dc = /* @__PURE__ */ I('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function fc(e, t) {
  vt(t, !0);
  let n = Y(t, "counts", 3, null), a = Y(t, "files", 3, null), s = Y(t, "filesAt", 3, null), l = Y(t, "stale", 3, !1), c = Y(t, "candidate", 3, null), o = Y(t, "busy", 3, !1);
  const i = /* @__PURE__ */ G(() => n() && c() ? n().candidate_excluded_paths - n().excluded_paths : 0);
  var d = dc(), u = f(d);
  let m;
  var v = _(f(u), 2);
  {
    var g = (N) => {
      var R = lc(), O = lt(R), z = f(O), X = f(z), ge = _(z, 2), le = f(ge), ie = _(ge, 4), ve = f(ie), ue = _(ie, 2), se = f(ue), fe = _(O, 2);
      {
        var A = (J) => {
          var H = sc(), ee = _(f(H), 2), he = f(ee), j = _(ee, 2), oe = f(j), ke = _(j, 4), we = f(ke), Ne = _(ke, 2), xe = f(Ne), Me = _(Ne, 2), Ie = f(Me);
          B(
            (De, it, Se, pe, de) => {
              L(he, `kept ${De ?? ""}`), L(oe, it), L(we, `excluded ${Se ?? ""}`), L(xe, pe), L(Ie, `${r(i) >= 0 ? "+" : ""}${de ?? ""} excluded`);
            },
            [
              () => qe(n().candidate_kept_paths),
              () => Vt(n().candidate_kept_bytes),
              () => qe(n().candidate_excluded_paths),
              () => Vt(n().candidate_excluded_bytes),
              () => qe(r(i))
            ]
          ), P(J, H);
        };
        ne(fe, (J) => {
          c() && J(A);
        });
      }
      B(
        (J, H, ee, he) => {
          L(X, `kept ${J ?? ""}`), L(le, H), L(ve, `excluded ${ee ?? ""}`), L(se, he);
        },
        [
          () => qe(n().kept_paths),
          () => Vt(n().kept_bytes),
          () => qe(n().excluded_paths),
          () => Vt(n().excluded_bytes)
        ]
      ), P(N, R);
    }, y = (N) => {
      var R = ic();
      P(N, R);
    };
    ne(v, (N) => {
      n() ? N(g) : N(y, -1);
    });
  }
  var S = _(u, 2);
  let h;
  var b = f(S), x = _(f(b), 3), C = f(x), M = _(x, 2);
  {
    var q = (N) => {
      var R = oc();
      P(N, R);
    };
    ne(M, (N) => {
      l() && a() && a() !== "loading" && N(q);
    });
  }
  var K = _(b, 2);
  {
    var Q = (N) => {
      var R = cc(), O = lt(R);
      let z;
      var X = f(O), ge = f(X), le = _(X, 2), ie = f(le), ve = _(le, 4), ue = f(ve), se = _(ve, 2), fe = f(se), A = _(O, 2), J = f(A);
      B(
        (H, ee, he, j) => {
          z = Ce(O, 1, "line svelte-1vgp6n7", null, z, { outdated: l() }), L(ge, `kept ${H ?? ""}`), L(ie, ee), L(ue, `excluded ${he ?? ""}`), L(fe, j), L(J, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => qe(a().kept_files),
          () => Vt(a().kept_bytes),
          () => qe(a().excluded_files),
          () => Vt(a().excluded_bytes)
        ]
      ), P(N, R);
    }, re = (N) => {
      var R = uc(), O = f(R);
      B(() => L(O, a() === "loading" ? "counting…" : "not counted yet")), P(N, R);
    };
    ne(K, (N) => {
      a() && a() !== "loading" ? N(Q) : N(re, -1);
    });
  }
  B(() => {
    m = Ce(u, 1, "block svelte-1vgp6n7", null, m, { busy: o() }), h = Ce(S, 1, "block svelte-1vgp6n7", null, h, { busy: a() === "loading" }), x.disabled = a() === "loading", L(C, a() === "loading" ? "counting…" : "recount");
  }), $("click", x, function(...N) {
    t.onfiles?.apply(this, N);
  }), P(e, d), ht();
}
Et(["click"]);
const za = "http://www.w3.org/2000/svg", Ln = {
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
}, vc = [
  { dark: "tint", light: "tintLight", base: Ln },
  { dark: "sheet", light: "sheetLight", base: vn },
  { dark: "control", light: "controlLight", base: vn },
  { dark: "ink", light: "inkLight", base: vn },
  { dark: "tally", light: "tallyLight", base: vn },
  { dark: "tallyInk", light: "tallyInkLight", base: vn }
], Da = /* @__PURE__ */ new Set();
let Xt = { ...vn };
function hc() {
  return Xt;
}
function _a(e) {
  Xt = _c(e), Za();
  for (const t of Da) t(Xt);
  return Xt;
}
function pc(e) {
  return Da.add(e), () => Da.delete(e);
}
function br(e, t) {
  const n = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(n) ? n : t;
}
function gc(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: ut(br(e.r, t.r), 0, 255),
    g: ut(br(e.g, t.g), 0, 255),
    b: ut(br(e.b, t.b), 0, 255),
    a: ut(br(e.a, t.a), 0, 1)
  };
}
function _c(e) {
  const t = e && typeof e == "object" ? e : {}, n = {};
  for (const [a, s] of Object.entries(vn))
    typeof s == "boolean" ? n[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? n[a] = gc(t[a], s) : n[a] = br(t[a], s);
  return n;
}
function Dt({ r: e, g: t, b: n, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(n)}, ${Ve(a, 3)})`;
}
function Ve(e, t = 2) {
  const n = 10 ** t;
  return Math.round(e * n) / n;
}
function Ps(e, t) {
  const n = 0.4 + ut(e, 0, 100) / 100 * 5;
  return { width: n, blur: n * (1 - ut(t, 0, 100) / 100) };
}
function Cs(e, t) {
  const n = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (n > Math.PI * 1.5 && n < Math.PI * 3.5 || n < Math.PI * -0.5 ? ut(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(n) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return ut(l ** (0.1 + ut(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const bc = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mc(e, t, n) {
  const a = ut(n.shapeRoundness, 2, 7), s = e / 2, l = t / 2, c = Math.min(n.shapeRadius, s, l), o = s - c, i = l - c, d = 8, u = [];
  for (let g = 0; g <= d; g++) {
    const y = g / d * (Math.PI / 2);
    u.push([c * Math.cos(y) ** (2 / a), c * Math.sin(y) ** (2 / a)]);
  }
  const m = [], v = (g, y, S, h) => {
    let b = Math.atan2(g, -y);
    b < 0 && (b += Math.PI * 2);
    let x = Math.atan2(h, S);
    x < 0 && (x += Math.PI * 2);
    const C = Ve(Cs(x, n), 3);
    m.push(`rgba(255, 255, 255, ${C}) ${Ve(b / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -l, 0, 1);
  for (const [g, y, S] of bc)
    for (let h = 0; h <= d; h++) {
      const [b, x] = u[S ? d - h : h];
      v(g * (o + b), y * (i + x), g * b ** (a - 1), -y * x ** (a - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Ve(Cs(Math.PI / 2, n), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Za() {
  const e = Xt, t = document.documentElement.style, n = Ps(e.refFresnelRange, e.refFresnelHardness), a = Ps(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ve(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ve(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dt(e.tint)), t.setProperty("--glass-tint-light", Dt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dt(e.control)), t.setProperty("--glass-ctl-light", Dt(e.controlLight)), t.setProperty("--glass-text-dark", Dt(e.ink)), t.setProperty("--glass-text-light", Dt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dt(e.tally)), t.setProperty("--glass-tint-tally-light", Dt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ve(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ve(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ve(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ve(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ve(e.shadowX)}px ${Ve(-e.shadowY)}px ${Ve(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ve(ut(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ve(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ve(Math.log2(ut(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ve(n.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ve(n.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ve(ut(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ve(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ve(a.blur)}px`);
}
function ut(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
function wc(e, t, n, a, s, l) {
  const c = Math.abs(e) - n + s, o = Math.abs(t) - a + s, i = Math.max(c, 0), d = Math.max(o, 0), u = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(c, o), 0) + u - s;
}
function yc(e, t, n) {
  const a = e / 2, s = t / 2, l = ut(n.shapeRoundness, 2, 7), c = Math.min(n.shapeRadius, Math.min(e, t) / 2), o = Math.max(1, Math.min(n.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, n.refFactor), d = (v, g) => wc(v - a, g - s, a, s, c, l), u = 256, m = new Float32Array(u + 1);
  for (let v = 0; v <= u; v++) {
    const g = 1 - v / u, y = Math.asin(ut(g * g, 0, 1)), S = Math.asin(ut(Math.sin(y) / i, 0, 1));
    m[v] = Math.tan(y - S) * o;
  }
  return (v, g) => {
    const y = -d(v, g);
    if (y < 0 || y >= o) return null;
    const S = m[Math.round(y / o * u)];
    if (S === 0) return null;
    const h = 0.75, b = d(v + h, g) - d(v - h, g), x = d(v, g + h) - d(v, g - h), C = Math.hypot(b, x);
    if (C === 0) return null;
    const M = -S / C;
    return { dx: b * M, dy: x * M };
  };
}
function kc(e, t, n) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), c = l.data, o = e * t, i = new Float32Array(o), d = new Float32Array(o);
  let u = 0;
  for (let v = 0; v < t; v++)
    for (let g = 0; g < e; g++) {
      const y = n(g + 0.5, v + 0.5);
      if (!y) continue;
      const S = v * e + g;
      i[S] = y.dx, d[S] = y.dy;
      const h = Math.hypot(y.dx, y.dy);
      h > u && (u = h);
    }
  const m = u > 0 ? 127 / u : 0;
  for (let v = 0; v < o; v++) {
    const g = v * 4;
    c[g] = 128 + ut(Math.round(i[v] * m), -127, 127), c[g + 1] = 128 + ut(Math.round(d[v] * m), -127, 127), c[g + 2] = 128, c[g + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: u * 2 };
}
const ba = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ma(e, t, n) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ve(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${n}"/>`;
}
let fr = null, xc = 0;
function Sc() {
  if (fr) return fr;
  const e = document.createElementNS(za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), fr = document.createElementNS(za, "defs"), e.appendChild(fr), document.body.appendChild(e), fr;
}
function Hn(e) {
  const t = `glass-refract-${++xc}`, n = document.createElementNS(za, "filter");
  n.setAttribute("color-interpolation-filters", "sRGB"), n.setAttribute("filterUnits", "userSpaceOnUse"), Sc().appendChild(n);
  let a = 0, s = 0, l = 0, c = 0;
  const o = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function u() {
    e.style.setProperty("--glass-pre", Xt.blurEdge ? "" : d), e.style.setProperty("--glass-post", Xt.blurEdge ? d : "");
  }
  function m() {
    const b = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return b.endsWith("px") ? { ...Xt, shapeRadius: Number.parseFloat(b) } : Xt;
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", mc(a, s, m()));
  }
  function g() {
    if (a < 2 || s < 2) return;
    const b = m(), x = kc(a, s, yc(a, s, b)), C = b.refDispersion * 2 / 100;
    n.setAttribute("x", "0"), n.setAttribute("y", "0"), n.setAttribute("width", String(a)), n.setAttribute("height", String(s)), n.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${x.url}" result="map"/>` + ma(x.scale * (1 + C), ba[0], "r") + ma(x.scale, ba[1], "g") + ma(x.scale * (1 - C), ba[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', n.id = `${t}-${++l}`, d = `url(#${n.id})`, u(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", u()), i = o.map((M) => Xt[M]).join(" ");
  }
  function y() {
    c || (c = requestAnimationFrame(() => {
      c = 0, g();
    }));
  }
  const S = new ResizeObserver(([b]) => {
    const x = b.borderBoxSize?.[0], C = x ? { w: Math.round(x.inlineSize), h: Math.round(x.blockSize) } : { w: Math.round(b.contentRect.width), h: Math.round(b.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, v(), y());
  });
  S.observe(e);
  const h = pc(() => {
    v(), o.map((b) => Xt[b]).join(" ") !== i ? y() : u();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), h(), S.disconnect(), n.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const Ec = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Cl(e) {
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
  const l = vr(s), c = l.indexOf(t);
  let o;
  if (e.key === "Home") o = l[0];
  else if (e.key === "End") o = l[l.length - 1];
  else {
    const [i, d] = Ec[e.key] ?? [];
    if (!i) return;
    const u = t.closest("[data-row]");
    if (u && i === "x") o = vr(u)[vr(u).indexOf(t) + d];
    else if (u) {
      const m = vr(u);
      o = l[l.indexOf(d > 0 ? m[m.length - 1] : m[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      o = l[c + d];
    else {
      const m = [...n.querySelectorAll("[data-col]")], v = m[m.indexOf(s) + d], g = v ? vr(v) : [];
      o = g.find((y) => y.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), o?.focus();
}
function vr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Xr(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var Tc = /* @__PURE__ */ I('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Mc = /* @__PURE__ */ I('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ac(e, t) {
  vt(t, !0);
  let n = Y(t, "items", 19, () => []), a = Y(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  ft(() => {
    k(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - r(s).offsetWidth - 8)), !0), k(c, Math.max(8, Math.min(t.y, window.innerHeight - r(s).offsetHeight - 8)), !0);
  }), _n(() => {
    const u = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return r(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      r(s)?.contains(document.activeElement) && u?.focus({ preventScroll: !0 });
    };
  });
  function o(u) {
    a()(), u.run();
  }
  var i = Mc();
  It("pointerdown", Pt, (u) => r(s) && !r(s).contains(u.target) && a()()), It("scroll", Pt, () => a()()), It("blur", Pt, () => a()()), It("keydown", Pt, (u) => (u.key === "Escape" || u.key === "Tab") && a()());
  let d;
  tt(i, 21, n, (u) => u.label, (u, m) => {
    var v = Tc(), g = f(v), y = f(g);
    B(() => L(y, r(m).label)), $("click", v, () => o(r(m))), P(u, v);
  }), Cn(i, (u) => k(s, u), () => r(s)), Bn(i, (u) => Hn?.(u)), B(() => d = Bt(i, "", d, { left: `${r(l) ?? ""}px`, top: `${r(c) ?? ""}px` })), $("keydown", i, function(...u) {
    Cl?.apply(this, u);
  }), $("contextmenu", i, (u) => u.preventDefault()), Vr(1, i, () => Xr, () => ({ duration: 140 })), Vr(2, i, () => Xr, () => ({ duration: 90 })), P(e, i), ht();
}
Et(["keydown", "contextmenu", "click"]);
function mr(e, t = "long") {
  const [n, a, s] = e.split("-").map(Number);
  return new Date(n, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
let Os = "";
var Rc = /* @__PURE__ */ I('<span class="badge"> </span>'), Pc = /* @__PURE__ */ I('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Cc = /* @__PURE__ */ I('<button class="link">Clear</button>'), Oc = /* @__PURE__ */ I('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Lc = /* @__PURE__ */ I('<span class="n"> </span>'), Nc = /* @__PURE__ */ I('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Ic = /* @__PURE__ */ I('<p class="quiet svelte-19tg5h7"> </p>'), Fc = /* @__PURE__ */ I('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), zc = /* @__PURE__ */ I('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Dc(e, t) {
  vt(t, !0);
  let n = Y(t, "dimensions", 19, () => []), a = Y(t, "filters", 19, () => ({})), s = Y(t, "photos", 3, null), l = Y(t, "onfilter", 3, () => {
  }), c = Y(t, "onclear", 3, () => {
  });
  const o = 12;
  let i = /* @__PURE__ */ V(He(Os)), d = /* @__PURE__ */ V("");
  const u = (R) => a()[R] ?? [], m = /* @__PURE__ */ G(() => n().some((R) => u(R.name).length > 0)), v = /* @__PURE__ */ G(() => n().find((R) => R.name === r(i)) ?? n().find((R) => u(R.name).length > 0) ?? n()[0]), g = /* @__PURE__ */ G(() => r(d).trim().toLowerCase().split(/\s+/)), y = /* @__PURE__ */ G(() => (r(v)?.options ?? []).filter((R) => r(g).every((O) => R.label.toLowerCase().includes(O))));
  function S(R) {
    k(i, Os = R, !0), k(d, "");
  }
  function h(R) {
    const O = u(r(v).name);
    l()(r(v).name, O.includes(R) ? O.filter((z) => z !== R) : [...O, R]);
  }
  var b = zc(), x = lt(b), C = f(x);
  tt(C, 21, n, (R) => R.name, (R, O) => {
    const z = /* @__PURE__ */ G(() => u(r(O).name).length);
    var X = Pc();
    let ge;
    var le = f(X), ie = f(le), ve = _(le, 2);
    {
      var ue = (se) => {
        var fe = Rc(), A = f(fe);
        B(() => L(A, r(z))), P(se, fe);
      };
      ne(ve, (se) => {
        r(z) && se(ue);
      });
    }
    B(() => {
      ge = Ce(X, 1, "item kind svelte-19tg5h7", null, ge, { here: r(O) === r(v) }), me(X, "aria-selected", r(O) === r(v)), me(X, "data-current", r(O) === r(v)), L(ie, r(O).title);
    }), $("click", X, () => S(r(O).name)), P(R, X);
  });
  var M = _(C, 2);
  {
    var q = (R) => {
      var O = Fc(), z = f(O), X = f(z), ge = f(X), le = _(X, 2);
      {
        var ie = (A) => {
          var J = Cc();
          $("click", J, () => l()(r(v).name, [])), P(A, J);
        }, ve = /* @__PURE__ */ G(() => u(r(v).name).length);
        ne(le, (A) => {
          r(ve) && A(ie);
        });
      }
      var ue = _(z, 2);
      {
        var se = (A) => {
          var J = Oc();
          B(() => me(J, "aria-label", `Search ${r(v).title ?? ""}`)), Jo(J, () => r(d), (H) => k(d, H)), P(A, J);
        };
        ne(ue, (A) => {
          r(v).options.length > o && A(se);
        });
      }
      var fe = _(ue, 2);
      tt(
        fe,
        21,
        () => r(y),
        (A) => A.value,
        (A, J) => {
          const H = /* @__PURE__ */ G(() => u(r(v).name).includes(r(J).value));
          var ee = Nc();
          let he;
          var j = _(f(ee), 2), oe = f(j), ke = _(j, 2);
          {
            var we = (Ne) => {
              var xe = Lc(), Me = f(xe);
              B((Ie) => L(Me, Ie), [() => qe(r(J).count)]), P(Ne, xe);
            };
            ne(ke, (Ne) => {
              r(J).count !== null && Ne(we);
            });
          }
          B(() => {
            he = Ce(ee, 1, "item", null, he, { on: r(H) }), me(ee, "aria-checked", r(H)), me(ee, "title", r(J).label), L(oe, r(J).label);
          }), $("click", ee, () => h(r(J).value)), P(A, ee);
        },
        (A) => {
          var J = Ic(), H = f(J);
          B(() => L(H, r(d) ? "No match" : "Nothing here")), P(A, J);
        }
      ), B(() => {
        me(O, "aria-label", r(v).title), L(ge, r(v).title);
      }), P(R, O);
    };
    ne(M, (R) => {
      r(v) && R(q);
    });
  }
  var K = _(x, 2), Q = f(K), re = f(Q), N = _(Q, 2);
  B(
    (R) => {
      L(re, R), N.disabled = !r(m);
    },
    [
      () => s() === null ? "" : `${qe(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), $("click", N, () => c()()), P(e, b), ht();
}
Et(["click"]);
var qc = /* @__PURE__ */ I('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function wa(e, t) {
  vt(t, !0);
  let n = Y(t, "left", 3, 0), a = /* @__PURE__ */ V(null);
  _n(() => {
    const o = r(a).querySelector('[data-item][data-current="true"]') ?? r(a).querySelector("[data-item]");
    o?.focus({ preventScroll: !0 }), o?.scrollIntoView({ block: "nearest" });
  });
  var s = qc();
  let l;
  var c = f(s);
  Do(c, () => t.children), Cn(s, (o) => k(a, o), () => r(a)), Bn(s, (o) => Hn?.(o)), B(() => {
    me(s, "aria-label", t.label), l = Bt(s, "", l, { left: `${n() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), $("keydown", s, function(...o) {
    Cl?.apply(this, o);
  }), Vr(1, s, () => Xr, () => ({ duration: 180 })), Vr(2, s, () => Xr, () => ({ duration: 110 })), P(e, s), ht();
}
Et(["keydown"]);
const Ol = "photos.stack", $a = [
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" },
  { value: "deck", label: "Deck" }
], ya = { on: !0, look: $a[0].value, level: null };
function jc(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ya };
  }
  return t === null || typeof t != "object" ? { ...ya } : {
    on: t.on !== !1,
    look: $a.some((n) => n.value === t.look) ? t.look : ya.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Bc() {
  return jc(localStorage.getItem(Ol));
}
function Ls({ on: e, look: t, level: n }) {
  const a = { on: e, look: t, level: n };
  return localStorage.setItem(Ol, JSON.stringify(a)), a;
}
function Hc(e, t) {
  return e.level === null || t.some((n) => n.value === e.level) ? e : { ...e, level: null };
}
function Ns(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Uc = /* @__PURE__ */ I('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Yc = /* @__PURE__ */ I('<button role="radio" data-item=""> </button>'), Wc = /* @__PURE__ */ I('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Gc = /* @__PURE__ */ I('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Kc = /* @__PURE__ */ I('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Vc = /* @__PURE__ */ I('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Xc = /* @__PURE__ */ I('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Jc(e, t) {
  vt(t, !0);
  let n = Y(t, "offered", 3, null), a = Y(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = Y(t, "none", 3, !1), l = Y(t, "onstack", 3, () => {
  });
  const c = /* @__PURE__ */ G(() => n()?.levels ?? []), o = /* @__PURE__ */ G(() => t.stacking.level ?? n()?.default);
  let i = /* @__PURE__ */ V(null);
  function d(C) {
    const M = { ...t.stacking, ...C };
    a().stacks > 0 ? k(i, M, !0) : l()(M);
  }
  function u(C) {
    C !== r(o) && d({ level: C === n().default ? null : C });
  }
  var m = Xc(), v = f(m), g = _(f(v), 2);
  let y;
  var S = _(v, 2);
  {
    var h = (C) => {
      var M = Kc(), q = lt(M), K = _(f(q), 2);
      tt(K, 21, () => $a, (O) => O.value, (O, z) => {
        var X = Uc();
        let ge;
        var le = f(X), ie = _(le);
        B(() => {
          ge = Ce(X, 1, "look svelte-qfl0n1", null, ge, { on: t.stacking.look === r(z).value }), me(X, "aria-checked", t.stacking.look === r(z).value), Ce(le, 1, `mini ${r(z).value ?? ""}`, "svelte-qfl0n1"), L(ie, ` ${r(z).label ?? ""}`);
        }), $("click", X, () => l()({ ...t.stacking, look: r(z).value })), P(O, X);
      });
      var Q = _(q, 2);
      {
        var re = (O) => {
          var z = Wc(), X = _(f(z), 2);
          tt(X, 21, () => r(c), (ge) => ge.value, (ge, le) => {
            var ie = Yc();
            let ve;
            var ue = f(ie);
            B(() => {
              ve = Ce(ie, 1, "segment svelte-qfl0n1", null, ve, { on: r(le).value === r(o) }), me(ie, "aria-checked", r(le).value === r(o)), L(ue, r(le).label);
            }), $("click", ie, () => u(r(le).value)), P(ge, ie);
          }), P(O, z);
        };
        ne(Q, (O) => {
          r(c).length && O(re);
        });
      }
      var N = _(Q, 2);
      {
        var R = (O) => {
          var z = Gc();
          P(O, z);
        };
        ne(N, (O) => {
          s() && O(R);
        });
      }
      P(C, M);
    };
    ne(S, (C) => {
      t.stacking.on && C(h);
    });
  }
  var b = _(S, 2);
  {
    var x = (C) => {
      var M = Vc(), q = f(M), K = f(q), Q = _(q, 2), re = f(Q), N = _(re, 2);
      B(
        (R) => L(K, `This clears your selection of ${R ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => qe(a().photos)]
      ), $("click", re, () => k(i, null)), $("click", N, () => {
        const R = r(i);
        k(i, null), l()(R);
      }), P(C, M);
    };
    ne(b, (C) => {
      r(i) && C(x);
    });
  }
  B(() => {
    me(v, "aria-checked", t.stacking.on), y = Ce(g, 1, "switch svelte-qfl0n1", null, y, { on: t.stacking.on });
  }), $("click", v, () => d({ on: !t.stacking.on })), P(e, m), ht();
}
Et(["click"]);
const Ll = "photos.theme", Nl = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : Nl;
}
function Qc() {
  const e = localStorage.getItem(Ll), t = e === "dark" || e === "light" ? e : Nl;
  return document.documentElement.dataset.theme = t, t;
}
function Fl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ll, e), e;
}
var Is = /* @__PURE__ */ I('<span class="badge"> </span>'), Zc = /* @__PURE__ */ I("Filters<!>", 1), $c = /* @__PURE__ */ I("Stacks<!>", 1), eu = /* @__PURE__ */ I('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), tu = /* @__PURE__ */ I('<span class="spin svelte-zne36e" aria-label="loading"></span>'), nu = /* @__PURE__ */ I('<button class="menu svelte-zne36e"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"><span class="long svelte-zne36e"> </span> <span class="short svelte-zne36e"> </span></h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow svelte-zne36e" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <!>', 1), ru = /* @__PURE__ */ I('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><span class="x svelte-zne36e">×</span></button>'), au = /* @__PURE__ */ I('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), su = /* @__PURE__ */ I('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div>'), lu = /* @__PURE__ */ I('<button class="menu svelte-zne36e">Triage</button>'), iu = /* @__PURE__ */ I('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ou = /* @__PURE__ */ I('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), cu = /* @__PURE__ */ I('<button class="menu go svelte-zne36e">Stack these</button>'), uu = /* @__PURE__ */ I('<div class="glass selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu svelte-zne36e" title="Copy the selected ids">Share</button> <button class="menu svelte-zne36e">Clear</button></div>'), du = /* @__PURE__ */ I('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div class="glass tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><!> <button class="menu round svelte-zne36e"> </button> <!></div> <!></div></div> <!>', 1);
function fu(e, t) {
  vt(t, !0);
  const n = (p, T = tn, U) => {
    let ae = /* @__PURE__ */ Ba(() => ui(U?.(), !1));
    var Z = eu();
    let te;
    var F = f(Z);
    {
      var W = (be) => {
        var Re = Fn();
        B(() => L(Re, r(ve))), P(be, Re);
      }, _e = (be) => {
        var Re = Zc(), Fe = _(lt(Re));
        {
          var Qe = (Be) => {
            var Le = Is(), ze = f(Le);
            B(() => L(ze, r(ue))), P(Be, Le);
          };
          ne(Fe, (Be) => {
            r(ue) && Be(Qe);
          });
        }
        P(be, Re);
      }, ye = (be) => {
        var Re = $c(), Fe = _(lt(Re));
        {
          var Qe = (Be) => {
            var Le = Is(), ze = f(Le);
            B((Ot) => L(ze, Ot), [() => qe(o())]), P(Be, Le);
          };
          ne(Fe, (Be) => {
            c().on && o() !== null && Be(Qe);
          });
        }
        P(be, Re);
      };
      ne(F, (be) => {
        T() === "sort" ? be(W) : T() === "filters" ? be(_e, 1) : be(ye, -1);
      });
    }
    B(() => {
      te = Ce(Z, 1, "menu svelte-zne36e", null, te, { open: r(N) === T(), on: r(ae) }), me(Z, "aria-expanded", r(N) === T());
    }), $("click", Z, (be) => ee(T(), be)), P(p, Z);
  };
  let a = Y(t, "facets", 3, null), s = Y(t, "filters", 19, () => ({})), l = Y(t, "sort", 3, "newest"), c = Y(t, "stacking", 19, () => ({ on: !1, look: "solitaire", level: null })), o = Y(t, "total", 3, null), i = Y(t, "tiles", 3, null), d = Y(t, "loading", 3, !1), u = Y(t, "day", 3, null), m = Y(t, "selecting", 3, !1), v = Y(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = Y(t, "onfilter", 3, () => {
  }), y = Y(t, "onsort", 3, () => {
  }), S = Y(t, "onstack", 3, () => {
  }), h = Y(t, "onclear", 3, () => {
  }), b = Y(t, "onday", 3, () => {
  }), x = Y(t, "onleaveday", 3, () => {
  }), C = Y(t, "onselecting", 3, () => {
  }), M = Y(t, "onshare", 3, () => {
  }), q = Y(t, "ondeselect", 3, () => {
  }), K = Y(t, "onstackthese", 3, null), Q = Y(t, "fixing", 3, !1), re = Y(t, "ontriage", 3, () => {
  }), N = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), R = /* @__PURE__ */ V(He(Il())), O = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(0), X = /* @__PURE__ */ V(null);
  const ge = /* @__PURE__ */ G(() => i() ?? o()), le = /* @__PURE__ */ G(() => (a()?.dimensions ?? []).filter((p) => p.options.length > 0 || s()[p.name]?.length)), ie = /* @__PURE__ */ G(() => a()?.sorts ?? []), ve = /* @__PURE__ */ G(() => r(ie).find((p) => p.value === l())?.label ?? l()), ue = /* @__PURE__ */ G(() => Object.values(s()).reduce((p, T) => p + T.length, 0)), se = /* @__PURE__ */ G(() => r(le).flatMap((p) => (s()[p.name] ?? []).map((T) => ({
    dimension: p.name,
    value: T,
    title: p.title,
    label: p.options.find((U) => U.value === T)?.label ?? String(T)
  }))));
  function fe(p) {
    g()(p.dimension, s()[p.dimension].filter((T) => T !== p.value));
  }
  const A = { sort: 216, filters: 540, stacks: 304 }, J = /* @__PURE__ */ G(() => Math.min(A[r(N)] ?? 0, r(z))), H = /* @__PURE__ */ G(() => Math.max(0, Math.min((r(X)?.offsetLeft ?? 0) - 12, r(z) - r(J))));
  function ee(p, T) {
    k(X, T.currentTarget, !0), k(N, r(N) === p ? "" : p, !0);
  }
  function he() {
    k(N, ""), r(X)?.focus({ preventScroll: !0 });
  }
  function j(p) {
    p.key === "Escape" && r(N) && he();
  }
  function oe(p) {
    r(N) && !p.target.closest(".popover, [aria-haspopup]") && k(N, "");
  }
  function ke(p) {
    r(N) && !p.target.closest(".popover, [aria-haspopup]") && k(N, "");
  }
  ft(() => {
    u()?.day, k(N, "");
  }), _n(() => {
    const p = new ResizeObserver(([T]) => {
      const U = Math.round(T.borderBoxSize?.[0]?.blockSize ?? T.contentRect.height);
      document.documentElement.style.setProperty("--header-h", U + "px");
    });
    return p.observe(r(O)), () => {
      p.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var we = du();
  It("keydown", Pt, j), It("pointerdown", Pt, oe), It("focusin", Pt, ke);
  var Ne = lt(we), xe = f(Ne), Me = f(xe), Ie = f(Me), De = f(Ie), it = _(Ie, 2), Se = f(it), pe = _(it, 2);
  {
    var de = (p) => {
      var T = tu();
      P(p, T);
    };
    ne(pe, (p) => {
      d() && p(de);
    });
  }
  Bn(Me, (p) => Hn?.(p));
  var Oe = _(xe, 2), Ae = f(Oe), je = f(Ae);
  {
    var $e = (p) => {
      var T = nu(), U = lt(T), ae = _(U, 2), Z = f(ae), te = _(Z, 2), F = f(te), W = f(F), _e = _(F, 2), ye = f(_e), be = _(te, 2), Re = _(ae, 2);
      n(Re, () => "stacks", () => c().on), B(
        (Fe, Qe, Be, Le) => {
          me(Z, "title", Fe), Z.disabled = !u().previous, L(W, Qe), L(ye, Be), me(be, "title", Le), be.disabled = !u().next;
        },
        [
          () => u().previous ? mr(u().previous) : "No earlier photos",
          () => mr(u().day),
          () => mr(u().day, "short"),
          () => u().next ? mr(u().next) : "No later photos"
        ]
      ), $("click", U, () => x()()), $("click", Z, () => b()(u().previous)), $("click", be, () => b()(u().next)), P(p, T);
    }, pt = (p) => {
      var T = su(), U = f(T);
      n(U, () => "sort");
      var ae = _(U, 2);
      n(ae, () => "filters", () => r(ue) > 0);
      var Z = _(ae, 2);
      n(Z, () => "stacks", () => c().on);
      var te = _(Z, 2);
      let F;
      var W = _(te, 2);
      {
        var _e = (ye) => {
          var be = au(), Re = f(be);
          tt(Re, 17, () => r(se), (Qe) => Qe.dimension + " " + Qe.value, (Qe, Be) => {
            var Le = ru(), ze = f(Le), Ot = f(ze);
            B(() => {
              me(Le, "title", `${r(Be).title ?? ""}: ${r(Be).label ?? ""}`), me(Le, "aria-label", `Remove ${r(Be).title ?? ""}: ${r(Be).label ?? ""}`), L(Ot, r(Be).label);
            }), $("click", Le, () => fe(r(Be))), P(Qe, Le);
          });
          var Fe = _(Re, 2);
          $("click", Fe, () => h()()), P(ye, be);
        };
        ne(W, (ye) => {
          r(se).length && ye(_e);
        });
      }
      B(() => {
        F = Ce(te, 1, "menu svelte-zne36e", null, F, { on: m() }), me(te, "aria-checked", m());
      }), $("click", te, () => C()(!m())), P(p, T);
    };
    ne(je, (p) => {
      u() ? p($e) : p(pt, -1);
    });
  }
  var et = _(je, 2), gt = f(et), nt = _(et, 2);
  {
    var Ue = (p) => {
      var T = lu();
      $("click", T, () => re()()), P(p, T);
    };
    ne(nt, (p) => {
      u() || p(Ue);
    });
  }
  Bn(Ae, (p) => Hn?.(p));
  var Je = _(Ae, 2);
  {
    var Tt = (p) => {
      wa(p, {
        label: "Sort",
        get left() {
          return r(H);
        },
        get width() {
          return r(J);
        },
        children: (T, U) => {
          var ae = ou();
          tt(ae, 21, () => r(ie), (Z) => Z.value, (Z, te) => {
            var F = iu();
            let W;
            var _e = f(F), ye = f(_e);
            B(() => {
              W = Ce(F, 1, "item", null, W, { on: r(te).value === l() }), me(F, "aria-checked", r(te).value === l()), me(F, "data-current", r(te).value === l()), L(ye, r(te).label);
            }), $("click", F, () => {
              y()(r(te).value), he();
            }), P(Z, F);
          }), P(T, ae);
        },
        $$slots: { default: !0 }
      });
    }, _t = (p) => {
      wa(p, {
        label: "Filters",
        get left() {
          return r(H);
        },
        get width() {
          return r(J);
        },
        children: (T, U) => {
          Dc(T, {
            get dimensions() {
              return r(le);
            },
            get filters() {
              return s();
            },
            get photos() {
              return r(ge);
            },
            get onfilter() {
              return g();
            },
            get onclear() {
              return h();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Mt = (p) => {
      wa(p, {
        label: "Stacks",
        get left() {
          return r(H);
        },
        get width() {
          return r(J);
        },
        children: (T, U) => {
          {
            let ae = /* @__PURE__ */ G(() => a()?.stacking), Z = /* @__PURE__ */ G(() => !d() && o() !== null && o() === i());
            Jc(T, {
              get stacking() {
                return c();
              },
              get offered() {
                return r(ae);
              },
              get selected() {
                return v();
              },
              get none() {
                return r(Z);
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
    ne(Je, (p) => {
      r(N) === "sort" ? p(Tt) : r(N) === "filters" ? p(_t, 1) : r(N) === "stacks" && p(Mt, 2);
    });
  }
  Cn(Ne, (p) => k(O, p), () => r(O));
  var ot = _(Ne, 2);
  {
    var E = (p) => {
      var T = uu(), U = f(T), ae = f(U), Z = f(ae), te = _(ae, 2), F = f(te), W = _(te, 2), _e = f(W), ye = _(W, 2), be = f(ye), Re = _(U, 2);
      {
        var Fe = (Le) => {
          var ze = cu();
          B(() => ze.disabled = Q()), $("click", ze, () => K()()), P(Le, ze);
        };
        ne(Re, (Le) => {
          K() && Le(Fe);
        });
      }
      var Qe = _(Re, 2), Be = _(Qe, 2);
      Bn(T, (Le) => Hn?.(Le)), B(
        (Le, ze) => {
          L(Z, Le), L(F, v().stacks === 1 ? "stack" : "stacks"), L(_e, ze), L(be, v().photos === 1 ? "photo" : "photos");
        },
        [
          () => qe(v().stacks),
          () => qe(v().photos)
        ]
      ), $("click", Qe, () => M()()), $("click", Be, () => q()()), P(p, T);
    };
    ne(ot, (p) => {
      v().stacks && !u() && p(E);
    });
  }
  B(
    (p) => {
      L(De, p), L(Se, r(ge) === 1 ? "photo" : "photos"), me(et, "title", r(R) === "dark" ? "White background" : "Black background"), me(et, "aria-label", r(R) === "dark" ? "White background" : "Black background"), L(gt, r(R) === "dark" ? "☀" : "☾");
    },
    [() => r(ge) === null ? "…" : qe(r(ge))]
  ), $("click", et, () => k(R, Fl(r(R) === "dark" ? "light" : "dark"), !0)), Fa(Oe, "clientWidth", (p) => k(z, p)), P(e, we), ht();
}
Et(["click"]);
function vu(e) {
  const t = e.reduce((n, a) => a.shas.length > n.shas.length ? a : n);
  return { action: "join", photos: e.flatMap((n) => n.shas), stack: t.key };
}
function hu(e, t) {
  const n = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: n };
}
function pu(e) {
  return { action: "remove", photos: [e.s] };
}
function gu(e, t = []) {
  return { action: "reset", photos: [...e.map((n) => n.s), ...t] };
}
function _u(e) {
  return e?.endsWith("-alone") ?? !1;
}
const en = 4, Jr = 220, bu = 340, ra = {
  solitaire: { steps: [15, 15, 15], inset: 0 },
  framed: { steps: [17, 17, 17], inset: 0 },
  deck: { steps: [6, 6, 6, 6, 6], inset: 5 }
};
function Fs(e) {
  const t = ra[e];
  if (!t) return { row: en, lead: 0 };
  const n = t.steps.reduce((a, s) => a + s, 0);
  return { row: n + 6, lead: n };
}
function Qr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function mu(e, t, n, a, s) {
  let l = t;
  for (; l < e.length; ) {
    let c = l, o = 0, i = 1 / 0;
    for (; c < e.length && (o += Qr(e[c]), c++, i = (n - en * (c - l - 1)) / o, !(i <= Jr)); )
      ;
    if (i > Jr && !a) break;
    s(l, c, Math.round(Math.min(i, bu))), l = c;
  }
  return l;
}
function zl(e, t, n) {
  const a = [];
  let s = 0;
  for (let l = e.from; l < e.to; l++) {
    const o = l === e.to - 1 ? n - s : Math.round(Qr(t[l]) * e.height);
    a.push({ index: l, x: s, w: o }), s += o + en;
  }
  return a;
}
function wu(e, t) {
  const n = (e.m ?? []).filter((a) => a.id !== e.id);
  return n.length <= t ? n : Array.from({ length: t }, (a, s) => n[Math.floor((s + 0.5) * n.length / t)]);
}
function yu(e, t, n, a) {
  const { steps: s, inset: l } = ra[e];
  let c = 0;
  return s.slice(0, t).map((o, i) => {
    c += o;
    const d = 1 - 2 * (i + 1) * Math.min(l, n * 0.025) / n, u = (m) => ({ y: -m - a * (1 - d) / 2, s: d });
    return { rest: u(c), open: u(c * 1.45) };
  });
}
function zs(e, t, n, a) {
  const s = qr(e, a.top, a.bottom);
  if (!s) return [];
  const l = [];
  for (let c = s[0]; c <= s[1]; c++) {
    const o = e[c];
    if (!(o.top > a.bottom || o.top + o.height < a.top))
      for (const i of zl(o, t, n))
        i.x <= a.right && i.x + i.w >= a.left && l.push(i.index);
  }
  return l;
}
function qr(e, t, n) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const c = a + s >> 1;
    e[c].top + e[c].height < t ? a = c + 1 : s = c;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const c = a + s + 1 >> 1;
    e[c].top <= n ? a = c : s = c - 1;
  }
  return [l, Math.max(l, a)];
}
var ku = /* @__PURE__ */ I('<img class="thumb svelte-5g1i2z" alt=""/>'), xu = /* @__PURE__ */ I('<span class="is svelte-5g1i2z">Cover</span>'), Su = /* @__PURE__ */ I('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Eu = /* @__PURE__ */ I('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Tu = /* @__PURE__ */ I('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Mu = /* @__PURE__ */ I('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Au = /* @__PURE__ */ I('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ru = /* @__PURE__ */ I('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function Pu(e, t) {
  vt(t, !0);
  let n = Y(t, "frames", 19, () => []), a = Y(t, "cover", 3, null), s = Y(t, "origin", 3, null), l = Y(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = Y(t, "caption", 3, async () => null), o = Y(t, "onsameday", 3, null), i = Y(t, "name", 3, null), d = Y(t, "onfix", 3, () => {
  }), u = Y(t, "fixing", 3, !1), m = Y(t, "still", 3, !1), v = Y(t, "back", 3, !1), g = Y(t, "forward", 3, !1), y = Y(t, "onstep", 3, () => {
  }), S = Y(t, "onreveal", 3, () => {
  }), h = Y(t, "onclose", 3, () => {
  }), b = /* @__PURE__ */ V(He(document.documentElement.clientWidth)), x = /* @__PURE__ */ V(He(document.documentElement.clientHeight));
  const C = 28, M = 84, q = 44, K = /* @__PURE__ */ G(() => r(b) < 640), Q = /* @__PURE__ */ G(() => r(K) ? 12 : 72), re = /* @__PURE__ */ G(() => n().length === 1 ? "one photograph" : `${n().length} frames in this stack`), N = /* @__PURE__ */ G(() => n().findIndex((F) => F.id === a()));
  let R = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(He(/* @__PURE__ */ new Set()));
  const z = 4, X = 25, ge = { x: 0, y: 0, w: 0, h: 0 }, le = /* @__PURE__ */ G(() => Math.max(0, r(b) - r(Q) * 2)), ie = /* @__PURE__ */ G(() => Math.max(0, r(x) - C - M)), ve = /* @__PURE__ */ G(() => r(le) > 0 && r(ie) > 0 ? A(n(), r(le), r(ie)) : n().map(() => ge));
  function ue(F, W, _e) {
    const ye = [];
    let be = 0, Re = 0;
    for (let Fe = 0; Fe < F.length; Fe++)
      Re += Qr(F[Fe]), Re * _e + en * (Fe - be) >= W && (ye.push({ from: be, to: Fe + 1, sum: Re }), be = Fe + 1, Re = 0);
    return be < F.length && ye.push({ from: be, to: F.length, sum: Re }), ye;
  }
  function se(F, W, _e) {
    return F.map((ye, be) => {
      const Re = (W - en * (ye.to - ye.from - 1)) / ye.sum;
      return be === F.length - 1 && Re > _e ? _e : Re;
    });
  }
  function fe(F, W, _e) {
    return se(F, W, _e).reduce((ye, be) => ye + be, 0) + en * (F.length - 1);
  }
  function A(F, W, _e) {
    let ye = z, be = Math.max(z, _e);
    for (let Le = 0; Le < X; Le++) {
      const ze = (ye + be) / 2;
      fe(ue(F, W, ze), W, ze) <= _e ? ye = ze : be = ze;
    }
    const Re = ue(F, W, ye), Fe = se(Re, W, ye), Qe = [];
    let Be = (_e - (Fe.reduce((Le, ze) => Le + ze, 0) + en * (Re.length - 1))) / 2;
    return Re.forEach((Le, ze) => {
      const Ot = Fe[ze], wn = [];
      for (let Ye = Le.from; Ye < Le.to; Ye++) wn.push(Qr(F[Ye]) * Ot);
      const cr = wn.reduce((Ye, ln) => Ye + ln, 0) + en * (wn.length - 1);
      let wt = (W - cr) / 2;
      for (const Ye of wn)
        Qe.push({
          x: Math.round(wt),
          y: Math.round(Be),
          w: Math.round(Ye),
          h: Math.round(Ot)
        }), wt += Ye + en;
      Be += Ot + en;
    }), Qe;
  }
  function J(F, W) {
    const _e = F.id === a() ? s() : l().get(F.id);
    if (!_e || !W.w || !W.h) return null;
    const ye = _e.left + _e.width / 2 - (r(Q) + W.x + W.w / 2), be = _e.top - r(ee) + _e.height / 2 - (C + W.y + W.h / 2);
    return `translate(${ye}px, ${be}px) scale(${_e.width / W.w}, ${_e.height / W.h})`;
  }
  let H = window.scrollY, ee = /* @__PURE__ */ V(0);
  ft(() => {
    s(), H = window.scrollY;
  });
  let he = /* @__PURE__ */ V(null);
  ft(() => {
    const F = a();
    k(he, null);
    const W = setTimeout(
      async () => {
        const _e = await c()(F);
        F === a() && k(he, _e, !0);
      },
      90
    );
    return () => clearTimeout(W);
  });
  const j = 1600;
  let oe = /* @__PURE__ */ V(!1), ke = 0;
  function we() {
    k(oe, !1), clearTimeout(ke), ke = setTimeout(() => k(oe, !0), j);
  }
  const Ne = 220;
  let xe = /* @__PURE__ */ V(!1), Me = 0;
  function Ie() {
    r(xe) || (k(ee, window.scrollY - H), k(xe, !0), Me = setTimeout(h(), Ne));
  }
  function De(F, W = !1) {
    r(xe) || y()(F, W);
  }
  function it(F) {
    if (F.key === "Escape") {
      Ie();
      return;
    }
    F.key !== "ArrowLeft" && F.key !== "ArrowRight" || (F.preventDefault(), De(F.key === "ArrowLeft" ? -1 : 1, F.repeat));
  }
  function Se(F) {
    F.target.closest(".frame, .lane, .actions") || Ie();
  }
  function pe(F) {
    r(xe) || (S()(F), Ie());
  }
  _n(() => (r(R)?.focus(), we(), () => {
    clearTimeout(ke), clearTimeout(Me);
  }));
  var de = Ru();
  It("keydown", Pt, it), It("pointerdown", Pt, Se), It("pointermove", Pt, we);
  let Oe;
  Bt(de, "", {}, { "--leave": "220ms" });
  var Ae = f(de);
  let je;
  tt(Ae, 23, n, (F) => F.id, (F, W, _e) => {
    var ye = Tu();
    let be, Re;
    var Fe = f(ye), Qe = f(Fe);
    {
      var Be = (wt) => {
        var Ye = ku();
        B(() => me(Ye, "src", `/t/${r(W).s ?? ""}.webp`)), P(wt, Ye);
      }, Le = /* @__PURE__ */ G(() => r(_e) === r(N) || l().has(r(W).id));
      ne(Qe, (wt) => {
        r(Le) && wt(Be);
      });
    }
    var ze = _(Qe, 2);
    let Ot;
    var wn = _(Fe, 2);
    {
      var cr = (wt) => {
        var Ye = Eu();
        let ln;
        var Mr = f(Ye);
        {
          var aa = (yn) => {
            var on = xu();
            P(yn, on);
          }, Ar = (yn) => {
            var on = Su();
            B(() => on.disabled = u()), $("click", on, () => d()("cover", r(W))), P(yn, on);
          };
          ne(Mr, (yn) => {
            r(_e) === r(N) ? yn(aa) : yn(Ar, -1);
          });
        }
        var Rr = _(Mr, 2);
        B(() => {
          ln = Ce(Ye, 1, "tools svelte-5g1i2z", null, ln, { small: r(ve)[r(_e)].w < 236 }), Rr.disabled = u();
        }), $("click", Rr, () => d()("remove", r(W))), P(wt, Ye);
      };
      ne(wn, (wt) => {
        n().length > 1 && i() && wt(cr);
      });
    }
    B(
      (wt, Ye, ln) => {
        be = Ce(ye, 1, "frame svelte-5g1i2z", null, be, wt), Re = Bt(ye, "", Re, Ye), me(ze, "src", `/d/${r(W).s ?? ""}.webp`), Ot = Ce(ze, 1, "svelte-5g1i2z", null, Ot, ln);
      },
      [
        () => ({
          cover: r(_e) === r(N),
          flies: r(_e) === r(N) || l().has(r(W).id)
        }),
        () => ({
          left: `${r(ve)[r(_e)].x ?? ""}px`,
          top: `${r(ve)[r(_e)].y ?? ""}px`,
          width: `${r(ve)[r(_e)].w ?? ""}px`,
          height: `${r(ve)[r(_e)].h ?? ""}px`,
          "--flight": J(r(W), r(ve)[r(_e)])
        }),
        () => ({ loaded: r(O).has(r(W).id) })
      ]
    ), $("click", Fe, () => pe(r(W))), It("load", ze, () => k(O, new Set(r(O)).add(r(W).id), !0)), P(F, ye);
  });
  var $e = _(Ae, 2);
  let pt;
  var et = f($e), gt = f(et), nt = _(et, 2);
  {
    var Ue = (F) => {
      var W = Mu(), _e = _(f(W)), ye = f(_e);
      B(
        (be) => {
          W.disabled = !r(he)?.day, L(ye, be);
        },
        [() => r(he)?.day ? qe(r(he).count) : ""]
      ), $("click", W, () => o()(a())), P(F, W);
    };
    ne(nt, (F) => {
      o() && F(Ue);
    });
  }
  var Je = _(nt, 2), Tt = _(Je, 2);
  {
    var _t = (F) => {
      var W = Au(), _e = f(W);
      B(() => {
        W.disabled = u(), L(_e, n().length > 1 ? "Reset stack" : "Put back in stack");
      }), $("click", W, () => d()("reset")), P(F, W);
    }, Mt = /* @__PURE__ */ G(() => i() && (n().length > 1 || _u(i())));
    ne(Tt, (F) => {
      r(Mt) && F(_t);
    });
  }
  var ot = _($e, 2);
  let E, p;
  var T = f(ot);
  Bn(T, (F) => Hn?.(F));
  var U = _(ot, 2);
  let ae, Z;
  var te = f(U);
  Bn(te, (F) => Hn?.(F)), Cn(de, (F) => k(R, F), () => r(R)), B(
    (F) => {
      Oe = Ce(de, 1, "glass pane svelte-5g1i2z", null, Oe, {
        resting: r(oe),
        leaving: r(xe),
        still: m()
      }), me(de, "aria-label", r(re)), je = Bt(Ae, "", je, { inset: `28px ${r(Q) ?? ""}px 84px` }), pt = Ce($e, 1, "glass actions svelte-5g1i2z", null, pt, { narrow: r(K) }), L(gt, F), E = Ce(ot, 1, "lane svelte-5g1i2z", null, E, { narrow: r(K) }), p = Bt(ot, "", p, {
        width: "44px",
        left: `${(r(K) ? r(Q) : (r(Q) - q) / 2) ?? ""}px`
      }), T.disabled = !v(), ae = Ce(U, 1, "lane svelte-5g1i2z", null, ae, { narrow: r(K) }), Z = Bt(U, "", Z, {
        width: "44px",
        right: `${(r(K) ? r(Q) : (r(Q) - q) / 2) ?? ""}px`
      }), te.disabled = !g();
    },
    [
      () => r(he)?.day ? mr(r(he).day, r(K) ? "short" : "long") : ""
    ]
  ), $("click", Je, () => pe(n()[Math.max(0, r(N))])), $("click", T, () => De(-1)), $("click", te, () => De(1)), Fa(de, "clientWidth", (F) => k(b, F)), Fa(de, "clientHeight", (F) => k(x, F)), P(e, de), ht();
}
Et(["click"]);
var Cu = /* @__PURE__ */ I('<span class="err svelte-uzy12d"> </span>'), Ou = /* @__PURE__ */ I(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Lu = /* @__PURE__ */ I(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m archive.pipeline.triage_survey</code>, then reload.</span>`), Nu = /* @__PURE__ */ I('<span class="muted svelte-uzy12d"> </span>'), Iu = /* @__PURE__ */ I('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Fu(e, t) {
  vt(t, !0);
  let n = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function l() {
    k(a, !0), k(s, null);
    try {
      k(n, await Ge.probe(), !0);
    } catch (g) {
      k(s, String(g), !0);
    } finally {
      k(a, !1);
    }
  }
  var c = Iu(), o = f(c), i = f(o), d = _(o, 2);
  {
    var u = (g) => {
      var y = Cu(), S = f(y);
      B(() => L(S, r(s))), P(g, y);
    }, m = (g) => {
      var y = Tl(), S = lt(y);
      {
        var h = (x) => {
          var C = Ou(), M = _(f(C), 2);
          B(
            (q) => L(M, ` above are formats the header
        reader cannot measure (${q ?? ""}) or files with no
        extension.`),
            [() => r(n).formats.join(" ")]
          ), P(x, C);
        }, b = (x) => {
          var C = Lu(), M = f(C), q = f(M), K = _(M, 2), Q = f(K);
          B(
            (re) => {
              L(q, re), L(Q, r(n).command);
            },
            [() => qe(r(n).worklist)]
          ), P(x, C);
        };
        ne(S, (x) => {
          r(n).worklist === 0 ? x(h) : x(b, -1);
        });
      }
      P(g, y);
    }, v = (g) => {
      var y = Nu(), S = f(y);
      B(() => L(S, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), P(g, y);
    };
    ne(d, (g) => {
      r(s) ? g(u) : r(n) ? g(m, 1) : g(v, -1);
    });
  }
  B(() => {
    o.disabled = r(a), L(i, r(a) ? "counting…" : "Check the dimension probe's worklist");
  }), $("click", o, l), P(e, c), ht();
}
Et(["click"]);
var zu = /* @__PURE__ */ I('<p class="bad svelte-1xjbga"> </p>'), Du = /* @__PURE__ */ I('<pre class="svelte-1xjbga"> </pre>'), qu = /* @__PURE__ */ I('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), ju = /* @__PURE__ */ I(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Bu = /* @__PURE__ */ I('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Hu = /* @__PURE__ */ I('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Uu = /* @__PURE__ */ I(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Yu = /* @__PURE__ */ I('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Wu = /* @__PURE__ */ I(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Gu(e, t) {
  vt(t, !0);
  let n = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ G(() => r(n)?.state === "running"), o = /* @__PURE__ */ G(() => r(n)?.snapshot ? r(n).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const x = await Ge.rebuildStatus();
      k(n, x, !0), k(s, null), x.state === "done" && x.started_at !== r(l) && (k(l, x.started_at, !0), t.oncomplete?.());
    } catch (x) {
      k(s, String(x), !0);
    }
  }
  _n(() => {
    i();
  }), ft(() => {
    if (!r(c)) return;
    const x = setInterval(i, 700);
    return () => clearInterval(x);
  });
  async function d() {
    k(a, !0), k(s, null);
    try {
      k(n, await Ge.rebuild(), !0);
    } catch (x) {
      k(s, String(x), !0);
    }
  }
  function u(x) {
    x.key === "Escape" && k(a, !1);
  }
  var m = Wu();
  It("keydown", Pt, u);
  var v = lt(m), g = f(v), y = f(g), S = _(g, 2), h = _(v, 2);
  {
    var b = (x) => {
      var C = Yu(), M = lt(C), q = _(M, 2), K = f(q), Q = _(f(K), 4), re = f(Q), N = _(Q, 2), R = _(K, 2);
      {
        var O = (se) => {
          var fe = zu(), A = f(fe);
          B(() => L(A, r(s))), P(se, fe);
        };
        ne(R, (se) => {
          r(s) && se(O);
        });
      }
      var z = _(R, 2);
      tt(z, 17, () => r(n)?.steps ?? [], dn, (se, fe) => {
        var A = qu();
        let J;
        var H = f(A), ee = f(H), he = f(ee);
        {
          var j = (Se) => {
            var pe = Fn("✓");
            P(Se, pe);
          }, oe = (Se) => {
            var pe = Fn("✕");
            P(Se, pe);
          }, ke = (Se) => {
            var pe = Fn("·");
            P(Se, pe);
          }, we = (Se) => {
            var pe = Fn(" ");
            P(Se, pe);
          };
          ne(he, (Se) => {
            r(fe).state === "done" ? Se(j) : r(fe).state === "failed" ? Se(oe, 1) : r(fe).state === "running" ? Se(ke, 2) : Se(we, -1);
          });
        }
        var Ne = _(ee, 2), xe = f(Ne), Me = _(Ne, 4), Ie = f(Me), De = _(H, 2);
        {
          var it = (Se) => {
            var pe = Du(), de = f(pe);
            B((Oe) => L(de, Oe), [() => r(fe).log.join(`
`)]), P(Se, pe);
          };
          ne(De, (Se) => {
            r(fe).log.length && Se(it);
          });
        }
        B(() => {
          J = Ce(A, 1, "step svelte-1xjbga", null, J, {
            on: r(fe).state === "running",
            bad: r(fe).state === "failed"
          }), L(xe, r(fe).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), L(Ie, r(fe).seconds === null ? "" : r(fe).seconds + "s");
        }), P(se, A);
      });
      var X = _(z, 2);
      {
        var ge = (se) => {
          var fe = ju(), A = lt(fe), J = f(A);
          B(() => L(J, r(n).error)), P(se, fe);
        }, le = (se) => {
          var fe = Bu();
          P(se, fe);
        }, ie = (se) => {
          var fe = Hu();
          P(se, fe);
        };
        ne(X, (se) => {
          r(n)?.state === "failed" ? se(ge) : r(n)?.state === "done" ? se(le, 1) : r(c) && se(ie, 2);
        });
      }
      var ve = _(X, 2);
      {
        var ue = (se) => {
          var fe = Uu(), A = _(f(fe), 6), J = f(A);
          B(() => L(J, `python -m photolib.restore_state ${r(o) ?? ""}`)), P(se, fe);
        };
        ne(ve, (se) => {
          r(o) && se(ue);
        });
      }
      B(() => L(re, `${r(n)?.seconds ?? 0 ?? ""}s`)), $("click", M, () => k(a, !1)), $("click", N, () => k(a, !1)), P(x, C);
    };
    ne(h, (x) => {
      r(a) && x(b);
    });
  }
  B(() => {
    g.disabled = r(c), L(y, r(c) ? "applying…" : "Apply to grid"), S.disabled = !r(n) || r(n).state === "idle";
  }), $("click", g, d), $("click", S, () => k(a, !0)), P(e, m), ht();
}
Et(["click"]);
var Ku = /* @__PURE__ */ I('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Ds = /* @__PURE__ */ I("<option> </option>"), Vu = /* @__PURE__ */ I('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Xu = /* @__PURE__ */ I('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Ju = /* @__PURE__ */ I('<div class="none muted svelte-bqi9ky"> </div>'), Qu = /* @__PURE__ */ I('<div class="bar svelte-bqi9ky"><!></div>');
function Zu(e, t) {
  vt(t, !0);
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
  }, c = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), o = /* @__PURE__ */ G(() => n() ? l[n().column] ?? ["="] : ["="]), i = /* @__PURE__ */ G(() => !!n() && n().op !== "is null");
  function d(S, h) {
    const b = { ...n(), [S]: h };
    if (S === "column") {
      const x = l[h] ?? ["="];
      x.includes(b.op) || (b.op = x[0]), b.value = c.has(h) ? 0 : "";
    }
    S === "op" && h === "is null" && (b.value = null), S === "value" && c.has(b.column) && (b.value = Number(h) || 0), t.onedit(b);
  }
  var u = Qu(), m = f(u);
  {
    var v = (S) => {
      var h = Ku(), b = f(h), x = f(b), C = _(b, 2), M = f(C);
      B(() => {
        L(x, `${t.screen.title ?? ""} does not save a rule.`), L(M, t.screen.blurb);
      }), P(S, h);
    }, g = (S) => {
      var h = Xu(), b = lt(h), x = f(b);
      tt(x, 21, () => s, dn, (A, J) => {
        var H = Ds(), ee = f(H), he = {};
        B(() => {
          L(ee, r(J)), he !== (he = r(J)) && (H.value = (H.__value = r(J)) ?? "");
        }), P(A, H);
      });
      var C;
      Nr(x);
      var M = _(x, 2);
      tt(M, 21, () => r(o), dn, (A, J) => {
        var H = Ds(), ee = f(H), he = {};
        B(() => {
          L(ee, r(J)), he !== (he = r(J)) && (H.value = (H.__value = r(J)) ?? "");
        }), P(A, H);
      });
      var q;
      Nr(M);
      var K = _(M, 2);
      {
        var Q = (A) => {
          var J = Vu();
          B(() => $n(J, n().value ?? "")), $("input", J, (H) => d("value", H.currentTarget.value)), P(A, J);
        };
        ne(K, (A) => {
          r(i) && A(Q);
        });
      }
      var re = _(K, 2), N = f(re);
      N.value = N.__value = "exclude";
      var R = _(N);
      R.value = R.__value = "include";
      var O;
      Nr(re);
      var z = _(re, 2), X = f(z);
      X.value = X.__value = "end";
      var ge = _(X);
      ge.value = ge.__value = "0";
      var le;
      Nr(z);
      var ie = _(z, 2), ve = f(ie), ue = _(ie, 2), se = _(b, 2), fe = f(se);
      B(
        (A, J) => {
          C !== (C = n().column) && (x.value = (x.__value = n().column) ?? "", _r(x, n().column)), q !== (q = n().op) && (M.value = (M.__value = n().op) ?? "", _r(M, n().op)), O !== (O = n().decision ?? "exclude") && (re.value = (re.__value = n().decision ?? "exclude") ?? "", _r(re, n().decision ?? "exclude")), le !== (le = A) && (z.value = (z.__value = A) ?? "", _r(z, A)), ie.disabled = a(), L(ve, a() ? "saving…" : "Confirm"), L(fe, `${J ?? ""} → ${n().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(n().at ?? "end"),
          () => rc(n())
        ]
      ), $("change", x, (A) => d("column", A.currentTarget.value)), $("change", M, (A) => d("op", A.currentTarget.value)), $("change", re, (A) => d("decision", A.currentTarget.value)), $("change", z, (A) => d("at", A.currentTarget.value)), $("click", ie, function(...A) {
        t.onconfirm?.apply(this, A);
      }), $("click", ue, function(...A) {
        t.onclear?.apply(this, A);
      }), P(S, h);
    }, y = (S) => {
      var h = Ju(), b = f(h);
      B(() => L(b, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), P(S, h);
    };
    ne(m, (S) => {
      t.screen.rule === !1 ? S(v) : n() ? S(g, 1) : S(y, -1);
    });
  }
  P(e, u), ht();
}
Et(["change", "input", "click"]);
var $u = /* @__PURE__ */ I('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), ed = /* @__PURE__ */ I('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), td = /* @__PURE__ */ I('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), nd = /* @__PURE__ */ I('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function rd(e, t) {
  vt(t, !0);
  let n = Y(t, "rules", 19, () => []), a = Y(t, "unmatched", 3, null), s = Y(t, "busy", 3, !1);
  var l = nd(), c = f(l), o = _(f(c)), i = f(o), d = _(c, 2);
  {
    var u = (y) => {
      var S = $u();
      P(y, S);
    };
    ne(d, (y) => {
      n().length === 0 && y(u);
    });
  }
  var m = _(d, 2);
  tt(m, 19, n, (y) => y.id, (y, S, h) => {
    var b = ed();
    let x;
    var C = f(b), M = f(C), q = f(M), K = _(M, 2), Q = f(K), re = _(K, 2), N = f(re), R = _(C, 2), O = f(R), z = f(O), X = _(O, 2), ge = f(X), le = _(X, 4), ie = _(le, 2), ve = _(ie, 2);
    B(
      (ue, se) => {
        x = Ce(b, 1, "rule svelte-aof9c2", null, x, { exclude: r(S).decision === "exclude" }), L(q, r(h)), L(Q, r(S).predicate), L(N, r(S).decision), L(z, `${ue ?? ""} paths`), L(ge, se), le.disabled = s() || r(h) === 0, ie.disabled = s() || r(h) === n().length - 1, ve.disabled = s();
      },
      [
        () => qe(r(S).paths),
        () => Vt(r(S).bytes)
      ]
    ), $("click", le, () => t.onmove(r(S), r(h) - 1)), $("click", ie, () => t.onmove(r(S), r(h) + 1)), $("click", ve, () => t.ondelete(r(S))), P(y, b);
  });
  var v = _(m, 2);
  {
    var g = (y) => {
      var S = td(), h = _(f(S), 2), b = f(h), x = f(b), C = _(b, 2), M = f(C);
      B(
        (q, K) => {
          L(x, `${q ?? ""} paths`), L(M, K);
        },
        [
          () => qe(a().paths),
          () => Vt(a().bytes)
        ]
      ), P(y, S);
    };
    ne(v, (y) => {
      a() && y(g);
    });
  }
  B(() => L(i, `${n().length ?? ""} rules · top-down, first match wins`)), P(e, l), ht();
}
Et(["click"]);
function es(e) {
  return e.k ?? e.s;
}
function Ir(e) {
  const t = e.m ?? [e];
  return {
    key: es(e),
    ids: t.map((n) => n.id),
    shas: t.map((n) => n.s)
  };
}
function ad(e, t) {
  const n = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const c = n.get(l.key);
    return c === void 0 || sd(l.ids, c.ids) ? l : (a = !0, c);
  });
  return a ? s : e;
}
function sd(e, t) {
  return e.length === t.length && e.every((n, a) => n === t[a]);
}
function ld(e, t) {
  const n = e.filter((a) => a.key !== t.key);
  return n.length === e.length ? [...e, t] : n;
}
function qs(e, t, n) {
  if (!n) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function id(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, n) => t + n.ids.length, 0)
  };
}
function od(e) {
  const t = Object.entries(e.filters).filter(([, n]) => n.length > 0).sort(([n], [a]) => n < a ? -1 : n > a ? 1 : 0).map(([n, a]) => n + ":" + a.join("|"));
  return `stack=${Dl(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Dl(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function cd(e, t) {
  const n = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return od(e) + `
` + n;
}
const js = 2500, ud = 1, dd = 2, Bs = 4, fd = 3e7, vd = 1.2, hd = 110, pd = 2200, gd = Math.max(...Object.values(ra).map((e) => e.steps.length)), un = /* @__PURE__ */ new WeakMap();
function _d(e) {
  return un.get(e).photo.getBoundingClientRect();
}
function bd(e) {
  const { cards: t } = un.get(e), n = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || n.set(Number(a.dataset.id), a.getBoundingClientRect());
  return n;
}
function md(e, t, n) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), c = [], o = [];
  let i = 0, d = n.look ?? "plain", u = Fs(d), m = u.lead, v = null, g = null, y = null, S = !1, h = !1, b = 0, x = 0, C = 0, M = n.onState || (() => {
  }), q = !0, K = 0, Q = !1;
  function re(E) {
    b <= 0 || (i = mu(a, i, b, E, (p, T, U) => {
      s.push({ top: m, height: U, from: p, to: T }), m += U + u.row;
    }), R());
  }
  function N() {
    if (g === null || S || b <= 0 || i >= g) return 0;
    const E = s.length ? i / s.length : Math.max(1, b / Jr), p = s.length ? (m - u.lead) / s.length : Jr + u.row, T = Math.round((g - i) / E * p);
    return Math.max(0, Math.min(T, fd - m));
  }
  function R() {
    e.style.height = m + N() + "px", t.style.top = Math.max(0, m - 1) + "px";
  }
  function O() {
    return window.scrollY - e.offsetTop;
  }
  function z() {
    const E = c.pop();
    if (E) return E;
    const p = document.createElement("div");
    p.className = "tile", p.tabIndex = -1;
    const T = document.createElement("div");
    T.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => p.classList.add("loaded")), U.addEventListener("error", () => p.classList.add("missing")), T.appendChild(U), p.appendChild(T), un.set(p, { img: U, photo: T, cards: [], tally: null, asked: !1 }), n.extend && n.extend(p), p;
  }
  function X(E, p) {
    const T = un.get(p);
    T.img.removeAttribute("src");
    for (const U of T.cards) U.firstChild.removeAttribute("src");
    T.asked = !1, p.classList.remove("loaded", "missing", "error", "found"), T.photo.style.backgroundImage = "", p.remove(), l.delete(E), c.push(p);
  }
  function ge(E) {
    const p = un.get(E);
    for (let T = 0; T < gd; T++) {
      const U = document.createElement("div");
      U.className = "print";
      const ae = document.createElement("img");
      ae.decoding = "async", ae.draggable = !1, ae.fetchPriority = "low", ae.addEventListener("load", () => U.classList.add("in")), U.appendChild(ae), E.insertBefore(U, E.firstChild), p.cards.push(U);
    }
    p.tally = document.createElement("span"), p.tally.className = "tally-chip", p.photo.appendChild(p.tally);
  }
  function le(E, p, T, U) {
    const ae = un.get(E), Z = d === "plain" ? [] : wu(p, ra[d].steps.length);
    E.classList.toggle("stacked", Z.length > 0), Z.length && !ae.cards.length && ge(E);
    const te = Z.length ? yu(d, Z.length, T, U) : [];
    ae.cards.forEach((F, W) => {
      F.classList.remove("in"), F.hidden = W >= Z.length, !F.hidden && (F.dataset.id = String(Z[W].id), F.dataset.src = "/t/" + Z[W].s + ".webp", F.style.setProperty("--rest", ie(te[W].rest)), F.style.setProperty("--open", ie(te[W].open)));
    }), ae.tally && (ae.tally.textContent = Z.length ? String(p.n) : "");
  }
  const ie = ({ y: E, s: p }) => `translateY(${E.toFixed(2)}px) scale(${p.toFixed(4)})`;
  let ve = 0;
  function ue() {
    if (clearTimeout(ve), ve = 0, d === "plain" || !q) return;
    const E = window.innerHeight, p = O() - E / 2, T = qr(s, p, p + E * 2);
    if (T)
      for (let U = s[T[0]].from; U < s[T[1]].to; U++) {
        const ae = un.get(l.get(U));
        if (!(!ae || ae.asked)) {
          ae.asked = !0;
          for (const Z of ae.cards) Z.hidden || (Z.firstChild.src = Z.dataset.src);
        }
      }
  }
  let se = 0, fe = 0;
  function A() {
    const E = performance.now(), p = Math.abs(window.scrollY - se) / Math.max(1, E - fe);
    se = K = window.scrollY, fe = E, p < vd ? ue() : (clearTimeout(ve), ve = setTimeout(ue, hd));
  }
  function J(E, p, T, U, ae, Z) {
    let te = l.get(E);
    const F = a[E];
    if (!te) {
      te = z(), te.dataset.index = String(E);
      const W = un.get(te).img;
      le(te, F, U, ae), W.fetchPriority = Z ? "high" : "low", W.src = "/t/" + F.s + ".webp", o.push(E), n.fill && n.fill(te, F), e.appendChild(te), l.set(E, te);
    }
    te.style.width = U + "px", te.style.height = ae + "px", te.style.transform = "translate(" + p + "px," + T + "px)";
  }
  function H(E, p) {
    p.th && (p.url === void 0 && (p.url = n.thumbHash(p.th)), p.url && (un.get(E).photo.style.backgroundImage = "url(" + p.url + ")"));
  }
  function ee() {
    C = 0;
    for (const E of o) {
      const p = l.get(E);
      p && !p.classList.contains("loaded") && H(p, a[E]);
    }
    o.length = 0;
  }
  function he(E, p) {
    for (const T of zl(E, a, b))
      J(T.index, T.x, E.top, T.w, E.height, p);
  }
  function j() {
    if (!q) return;
    const E = window.innerHeight, p = O(), T = qr(s, p - E * ud, p + E * (1 + dd));
    if (!T) return;
    const U = s[T[0]].from, ae = s[T[1]].to;
    for (const [Z, te] of Array.from(l))
      (Z < U || Z >= ae) && X(Z, te);
    for (let Z = T[0]; Z <= T[1]; Z++) {
      const te = s[Z];
      he(te, te.top < p + E && te.top + te.height > p);
    }
    o.length && !C && (C = requestAnimationFrame(ee)), A();
  }
  function oe() {
    return b <= 0 || !q ? !1 : m - (O() + window.innerHeight) < js;
  }
  let ke = Promise.resolve();
  function we() {
    return h || S || (h = !0, ke = xe()), ke;
  }
  function Ne(E) {
    typeof E.stacks == "number" ? (g = E.stacks, y = typeof E.total == "number" ? E.total : null) : typeof E.total == "number" && (g = E.total);
  }
  async function xe() {
    const E = x;
    M({ loading: !0, count: a.length, exhausted: S, total: g, tiles: y });
    try {
      do {
        const p = await n.fetchPage(v);
        if (E !== x) return;
        for (const T of p.photos) a.push(T);
        v = p.next, S = v === null, Ne(p), re(S), j(), M({ loading: !0, count: a.length, exhausted: S, total: g, tiles: y });
      } while (!S && oe());
    } catch (p) {
      E === x && M({ error: String(p) });
    } finally {
      E === x && (h = !1, M({ loading: !1, count: a.length, exhausted: S, total: g, tiles: y }));
    }
  }
  let Me = 0;
  function Ie() {
    q && (K = window.scrollY, !Me && (Me = requestAnimationFrame(() => {
      Me = 0, j(), de && et(), oe() && we();
    })));
  }
  function De(E) {
    const p = qr(s, O(), O() + window.innerHeight), T = [];
    if (p)
      for (const Z of s.slice(p[0], p[1] + 1))
        for (let te = Z.from; te < Z.to; te++)
          T.push({ id: a[te].id, at: te, offset: Z.top - O() });
    for (const [Z, te] of Array.from(l)) X(Z, te);
    s.length = 0, o.length = 0, i = 0, m = u.lead;
    let U = T[0];
    if (E) {
      E();
      const Z = new Map(a.flatMap((F, W) => (F.m ?? [F]).map((_e) => [_e.id, W]))), te = T.filter((F) => Z.has(F.id)).map((F) => ({ ...F, at: Z.get(F.id), by: Math.abs(Z.get(F.id) - F.at) }));
      U = te.reduce((F, W) => W.by < F.by ? W : F, te[0]);
    }
    re(S);
    const ae = U && s.find((Z) => Z.to > U.at);
    ae && window.scrollY > 0 && window.scrollTo(0, ae.top + e.offsetTop - U.offset), j(), oe() && we();
  }
  async function it() {
    const E = ++x;
    h = !0, M({ loading: !0 });
    const p = a.length, T = [];
    let U = null;
    try {
      do {
        const ae = await n.fetchPage(U);
        if (E !== x) return;
        T.push(...ae.photos), U = ae.next, Ne(ae);
      } while (U !== null && T.length < p);
      h = !1, v = U, S = U === null, De(() => {
        a.length = 0;
        for (const ae of T) a.push(ae);
      });
    } catch (ae) {
      E === x && M({ error: String(ae) });
    } finally {
      E === x && (h = !1, M({ loading: !1, count: a.length, exhausted: S, total: g, tiles: y }));
    }
  }
  function Se() {
    if (!q) return;
    const E = e.clientWidth;
    E === b || E <= 0 || (b = E, De());
  }
  let pe = !1, de = null, Oe = 0, Ae = null, je = !1;
  function $e(E, p) {
    const T = e.getBoundingClientRect();
    return { x: E - T.left, y: p - T.top };
  }
  function pt(E) {
    Ae || (Ae = document.createElement("div"), Ae.className = "marquee", e.appendChild(Ae)), Ae.hidden = !1, Ae.style.width = E.right - E.left + "px", Ae.style.height = E.bottom - E.top + "px", Ae.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function et() {
    if (!de) return;
    const { x: E, y: p } = $e(de.cx, de.cy);
    if (!de.live) {
      if (Math.abs(E - de.ax) < Bs && Math.abs(p - de.ay) < Bs) return;
      de.live = !0, n.sweepStart(de.index === null ? null : a[de.index], de.index);
    }
    const T = {
      left: Math.min(de.ax, E),
      right: Math.max(de.ax, E),
      top: Math.min(de.ay, p),
      bottom: Math.max(de.ay, p)
    };
    pt(T), n.sweepMove(zs(s, a, b, T).map((U) => a[U]));
  }
  function gt(E) {
    if (je = !1, !pe || E.button !== 0 || E.shiftKey) return;
    const { x: p, y: T } = $e(E.clientX, E.clientY), ae = zs(s, a, b, { left: p, top: T, right: p, bottom: T });
    de = {
      ax: p,
      ay: T,
      cx: E.clientX,
      cy: E.clientY,
      index: ae.length ? ae[0] : null,
      live: !1
    }, window.addEventListener("pointermove", nt), window.addEventListener("pointerup", Ue), window.addEventListener("pointercancel", Ue);
  }
  function nt(E) {
    de && (de.cx = E.clientX, de.cy = E.clientY, !Oe && (Oe = requestAnimationFrame(() => {
      Oe = 0, et();
    })));
  }
  function Ue(E) {
    if (!de) return;
    window.removeEventListener("pointermove", nt), window.removeEventListener("pointerup", Ue), window.removeEventListener("pointercancel", Ue), cancelAnimationFrame(Oe), Oe = 0, de.cx = E.clientX, de.cy = E.clientY, et();
    const p = de.live;
    de = null, Ae && (Ae.hidden = !0), p && (je = !0, n.sweepEnd());
  }
  e.addEventListener("pointerdown", gt);
  function Je(E) {
    if (je) {
      je = !1;
      return;
    }
    const p = E.target.closest(".tile");
    if (!p || !e.contains(p)) return;
    const T = Number(p.dataset.index), U = a[T];
    U && n.activate && n.activate(U, E, p, T);
  }
  e.addEventListener("click", Je);
  function Tt(E) {
    const p = E.target.closest(".tile");
    if (!p || !n.menu) return;
    const T = Number(p.dataset.index);
    a[T] && n.menu(a[T], E, p, T);
  }
  e.addEventListener("contextmenu", Tt), window.addEventListener("scroll", Ie, { passive: !0 });
  let _t = 0;
  const Mt = new ResizeObserver(() => {
    clearTimeout(_t), _t = setTimeout(Se, 100);
  });
  Mt.observe(e);
  const ot = new IntersectionObserver(
    (E) => {
      q && E.some((p) => p.isIntersecting) && we();
    },
    { rootMargin: "0px 0px " + js + "px 0px" }
  );
  return ot.observe(t), b = e.clientWidth, we(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      x++, h = !1;
      for (const [E, p] of Array.from(l)) X(E, p);
      a.length = 0, s.length = 0, o.length = 0, i = 0, m = u.lead, v = null, g = null, y = null, S = !1, e.style.height = "0px", window.scrollTo(0, 0), we();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const p = typeof E == "number" ? E : null;
      p !== g && (g = p, R(), M({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (n.fill)
        for (const [E, p] of l) n.fill(p, a[E]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(E) {
      E !== d && (d = E, u = Fs(E), b = e.clientWidth, De());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== q && (q = E, clearTimeout(ve), E && (window.scrollTo(0, K), Se(), j(), Q ? this.refresh() : oe() && we()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Q = !q, Q ? Promise.resolve() : (ke = it(), ke);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const p = (U) => U.id === E || U.m?.some((ae) => ae.id === E);
      let T = 0;
      for (; ; ) {
        for (; T < a.length; T++) if (p(a[T])) return T;
        if (S) return -1;
        const U = a.length;
        if (await we(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const p = l.get(E);
      p && (p.classList.add("found"), setTimeout(() => p.classList.remove("found"), pd));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= i && !S; ) {
        const ae = i;
        if (await we(), i === ae) break;
      }
      const p = s.find((ae) => ae.to > E);
      if (!p) return null;
      const T = Math.max(0, (window.innerHeight - p.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + p.top - T)), j();
      const U = l.get(E);
      return U ? { item: a[E], tile: U } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      pe = E;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, p) {
      return a.slice(Math.min(E, p), Math.max(E, p) + 1);
    },
    destroy() {
      x++, e.removeEventListener("click", Je), e.removeEventListener("contextmenu", Tt), clearTimeout(ve), e.removeEventListener("pointerdown", gt), window.removeEventListener("pointermove", nt), window.removeEventListener("pointerup", Ue), window.removeEventListener("pointercancel", Ue), window.removeEventListener("scroll", Ie), Mt.disconnect(), ot.disconnect(), clearTimeout(_t), cancelAnimationFrame(C), cancelAnimationFrame(Oe), Ae?.remove();
    }
  };
}
function wd(e) {
  try {
    const t = Uint8Array.from(atob(e), (z) => z.charCodeAt(0)), n = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (n & 63) / 63, l = (n >> 6 & 63) / 31.5 - 1, c = (n >> 12 & 63) / 31.5 - 1, o = (n >> 18 & 31) / 31, i = n >> 23, d = (a >> 3 & 63) / 63, u = (a >> 9 & 63) / 63, m = a >> 15, v = Math.max(3, m ? i ? 5 : 7 : a & 7), g = Math.max(3, m ? a & 7 : i ? 5 : 7);
    let y = i ? 6 : 5, S = 0;
    const h = (z, X, ge) => {
      const le = [];
      for (let ie = 0; ie < X; ie++)
        for (let ve = ie ? 0 : 1; ve * X < z * (X - ie); ve++) {
          const ue = t[y + (S >> 1)] >> ((S++ & 1) << 2) & 15;
          le.push((ue / 7.5 - 1) * ge);
        }
      return le;
    }, b = h(v, g, o), x = h(3, 3, d * 1.25), C = h(3, 3, u * 1.25), M = v / g, q = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), K = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), Q = document.createElement("canvas");
    Q.width = q, Q.height = K;
    const re = Q.getContext("2d"), N = re.createImageData(q, K), R = [], O = [];
    for (let z = 0, X = 0; z < K; z++)
      for (let ge = 0; ge < q; ge++, X += 4) {
        let le = s, ie = l, ve = c;
        for (let A = 0; A < v; A++) R[A] = Math.cos(Math.PI / q * (ge + 0.5) * A);
        for (let A = 0; A < g; A++) O[A] = Math.cos(Math.PI / K * (z + 0.5) * A);
        for (let A = 0, J = 0; A < g; A++)
          for (let H = A ? 0 : 1; H * g < v * (g - A); H++, J++)
            le += b[J] * R[H] * O[A] * 2;
        for (let A = 0, J = 0; A < 3; A++)
          for (let H = A ? 0 : 1; H < 3 - A; H++, J++) {
            const ee = R[H] * O[A] * 2;
            ie += x[J] * ee, ve += C[J] * ee;
          }
        const ue = le - 2 / 3 * ie, se = (3 * le - ue + ve) / 2, fe = se - ve;
        N.data[X] = Math.max(0, Math.min(255, Math.round(255 * se))), N.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), N.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * ue))), N.data[X + 3] = 255;
      }
    return re.putImageData(N, 0, 0), Q.toDataURL();
  } catch {
    return null;
  }
}
var yd = /* @__PURE__ */ I('<main><div class="sentinel"></div></main>');
function Hs(e, t) {
  vt(t, !0);
  let n = Y(t, "key", 3, ""), a = Y(t, "total", 3, null), s = Y(t, "triage", 3, !1), l = Y(t, "look", 3, "plain"), c = Y(t, "active", 3, !0), o = Y(t, "excludedDirs", 19, () => []), i = Y(t, "selecting", 3, !1), d = Y(t, "selectedKeys", 19, () => []), u = Y(t, "onActivate", 3, () => {
  }), m = Y(t, "onMenu", 3, null), v = Y(t, "onOverride", 3, async () => null), g = Y(t, "onExcludeFolder", 3, () => {
  }), y = Y(t, "onState", 3, () => {
  }), S = Y(t, "onSweepStart", 3, () => {
  }), h = Y(t, "onSweepMove", 3, () => {
  }), b = Y(t, "onSweepEnd", 3, () => {
  }), x = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), M = null, q = "";
  const K = /* @__PURE__ */ G(() => new Set(d())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function re(j) {
    const oe = j.toLowerCase().startsWith(ir.toLowerCase()) ? j.slice(ir.length + 1) : j;
    return oe.length > 64 ? "…" + oe.slice(-64) : oe;
  }
  function N(j) {
    const oe = document.createElement("div");
    oe.className = "tile-path", j.appendChild(oe);
    const ke = document.createElement("button");
    ke.className = "chip", ke.type = "button", j.appendChild(ke);
    const we = document.createElement("button");
    we.className = "dirchip", we.type = "button", we.textContent = "dir", j.appendChild(we);
  }
  function R(j, oe) {
    const ke = j.querySelector(".tile-path");
    ke && (ke.textContent = oe.p ? re(oe.p) : "");
    const we = j.querySelector(".dirchip");
    if (we) {
      const xe = Rl(oe.p ?? ""), Me = xe !== "" && Qa(o(), xe);
      we.hidden = xe === "", we.disabled = Me, we.dataset.state = Me ? "exclude" : "none", we.title = Me ? `already excluded: ${xe}` : `exclude everything under ${xe}, subfolders included — one exclude rule at the end of the order`;
    }
    const Ne = j.querySelector(".chip");
    Ne && (Ne.dataset.state = oe.o || "none", Ne.textContent = oe.o === "exclude" ? "drop" : oe.o === "include" ? "keep" : "·", Ne.title = oe.o === "exclude" ? "overridden: excluded — click to keep" : oe.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function O(j) {
    const oe = document.createElement("span");
    oe.className = "tick", j.appendChild(oe);
  }
  function z(j, oe) {
    j.dataset.selected = r(K).has(es(oe)) ? "on" : "off";
  }
  _n(() => (M = md(r(x), r(C), {
    fetchPage: (j) => t.fetchPage(j),
    thumbHash: wd,
    extend: s() ? N : O,
    fill: s() ? R : z,
    look: xt(() => l()),
    menu: m() ? (j, oe, ke, we) => {
      oe.preventDefault(), m()(j, ke, we, oe.clientX, oe.clientY);
    } : null,
    onState: (j) => y()(j),
    sweepStart: (j, oe) => S()(j, oe),
    sweepMove: (j) => h()(j),
    sweepEnd: () => b()(),
    activate: async (j, oe, ke, we) => {
      if (oe.target.closest(".dirchip")) {
        g()(j);
        return;
      }
      if (!oe.target.closest(".chip")) {
        u()(j, ke, we, oe.shiftKey);
        return;
      }
      const Ne = Q[j.o ?? "null"];
      j.o = await v()(j, Ne), R(ke, j);
    }
  }), q = n(), M.setSweeping(i()), M.setActive(c()), () => M?.destroy())), ft(() => {
    M?.setSweeping(i());
  }), ft(() => {
    const j = n(), oe = a(), ke = c(), we = l();
    M && (M.setActive(ke), ke && (M.setLook(we), j !== q && (q = j, M.reset()), oe !== null && M.setTotal(oe)));
  });
  function X(j) {
    return M?.walkTo(j);
  }
  function ge() {
    return M?.refresh();
  }
  function le(j) {
    return M?.at(j);
  }
  function ie(j) {
    M?.focus(j);
  }
  async function ve(j) {
    return await M?.indexOf(j) ?? -1;
  }
  function ue(j) {
    M?.flash(j);
  }
  function se(j, oe) {
    return M?.itemsBetween(j, oe) ?? [];
  }
  let fe = "";
  ft(() => {
    const j = o().join(`
`);
    !M || j === fe || (fe = j, M.refill());
  });
  let A = null;
  ft(() => {
    const j = d();
    !M || j === A || (A = j, M.refill());
  });
  var J = {
    walkTo: X,
    refresh: ge,
    tileAt: le,
    focusTile: ie,
    indexOf: ve,
    flash: ue,
    itemsBetween: se
  }, H = yd();
  let ee;
  var he = f(H);
  return Cn(he, (j) => k(C, j), () => r(C)), Cn(H, (j) => k(x, j), () => r(x)), B(() => {
    ee = Ce(H, 1, "canvas", null, ee, { selecting: i(), framed: l() === "framed" }), me(H, "hidden", !c());
  }), P(e, H), ht(J);
}
var kd = /* @__PURE__ */ I('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), xd = /* @__PURE__ */ I('<th class="num svelte-1v3p82v"> </th>'), Sd = /* @__PURE__ */ I('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Ed = /* @__PURE__ */ I('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Td = /* @__PURE__ */ I('<td class="num svelte-1v3p82v"> </td>'), Md = /* @__PURE__ */ I('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Ad = /* @__PURE__ */ I('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Rd(e, t) {
  vt(t, !0);
  let n = Y(t, "rows", 19, () => []), a = Y(t, "rules", 19, () => []), s = Y(t, "root", 3, null), l = Y(t, "picked", 3, null), c = Y(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const o = /* @__PURE__ */ G(() => t.screen.rule !== !1);
  function i(S) {
    return t.screen.label ? t.screen.label(S) : S.key;
  }
  const d = /* @__PURE__ */ G(() => new Map(n().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : Pl(a(), t.screen.toRule(S, s()))
  ]))), u = { exclude: "✕", include: "✓" }, m = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var v = Tl(), g = lt(v);
  {
    var y = (S) => {
      var h = Ad(), b = f(h), x = f(b), C = f(x);
      {
        var M = (R) => {
          var O = kd();
          P(R, O);
        };
        ne(C, (R) => {
          r(o) && R(M);
        });
      }
      var q = _(C), K = f(q), Q = _(q, 3);
      {
        var re = (R) => {
          var O = xd(), z = f(O);
          B(() => L(z, t.screen.heading[1])), P(R, O);
        };
        ne(Q, (R) => {
          t.screen.heading[1] && R(re);
        });
      }
      var N = _(b);
      tt(N, 23, n, (R) => R.key, (R, O, z) => {
        const X = /* @__PURE__ */ G(() => r(d).get(r(O).key));
        var ge = Md();
        let le;
        var ie = f(ge);
        {
          var ve = (xe) => {
            const Me = /* @__PURE__ */ G(() => c().has(r(O).key));
            var Ie = Sd(), De = f(Ie);
            let it;
            var Se = f(De);
            B(
              (pe) => {
                it = Ce(De, 1, "tick svelte-1v3p82v", null, it, { on: r(Me) }), me(De, "aria-checked", r(Me)), me(De, "aria-label", `select ${pe ?? ""}`), L(Se, r(Me) ? "✓" : "");
              },
              [() => i(r(O))]
            ), $("click", De, (pe) => {
              pe.stopPropagation(), t.oncheck(r(O), r(z), pe.shiftKey);
            }), P(xe, Ie);
          };
          ne(ie, (xe) => {
            r(o) && xe(ve);
          });
        }
        var ue = _(ie), se = f(ue);
        let fe;
        var A = f(se), J = _(se), H = _(J);
        {
          var ee = (xe) => {
            var Me = Ed();
            P(xe, Me);
          };
          ne(H, (xe) => {
            r(O).scope === "whole inventory" && xe(ee);
          });
        }
        var he = _(ue), j = f(he), oe = _(he), ke = f(oe), we = _(oe);
        {
          var Ne = (xe) => {
            var Me = Td(), Ie = f(Me);
            B(() => L(Ie, r(O).detail ?? "")), P(xe, Me);
          };
          ne(we, (xe) => {
            t.screen.heading[1] && xe(Ne);
          });
        }
        B(
          (xe, Me, Ie) => {
            le = Ce(ge, 1, "svelte-1v3p82v", null, le, {
              picked: l() === r(O).key,
              clickable: t.screen.sheet !== !1
            }), fe = Ce(se, 1, "mark svelte-1v3p82v", null, fe, {
              exclude: r(X) === "exclude",
              include: r(X) === "include"
            }), me(se, "title", m[r(X)] ?? ""), L(A, u[r(X)] ?? ""), L(J, `${xe ?? ""} `), L(j, Me), L(ke, Ie);
          },
          [
            () => i(r(O)),
            () => qe(r(O).paths),
            () => Vt(r(O).bytes)
          ]
        ), $("click", ge, () => t.onpick(r(O))), P(R, ge);
      }), B(() => L(K, t.screen.heading[0] ?? "")), P(S, h);
    };
    ne(g, (S) => {
      n().length && S(y);
    });
  }
  P(e, v), ht();
}
Et(["click"]);
var Pd = /* @__PURE__ */ I('<button class="twisty svelte-pucy57"> </button>'), Cd = /* @__PURE__ */ I('<span class="twisty leaf svelte-pucy57">·</span>'), Od = /* @__PURE__ */ I('<span class="name root svelte-pucy57"> </span>'), Ld = /* @__PURE__ */ I('<button class="name svelte-pucy57"> </button>'), Nd = /* @__PURE__ */ I('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Id = /* @__PURE__ */ I('<div class="note svelte-pucy57"> </div>'), Fd = /* @__PURE__ */ I('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), zd = /* @__PURE__ */ I('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Dd = /* @__PURE__ */ I('<div class="tree svelte-pucy57"></div>');
function qd(e, t) {
  vt(t, !0);
  let n = Y(t, "version", 3, 0), a = Y(t, "excludedDirs", 19, () => []), s = Y(t, "picked", 3, null), l = Y(t, "busy", 3, !1), c = /* @__PURE__ */ V(He(/* @__PURE__ */ new Map())), o = /* @__PURE__ */ V(He(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ V(He(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ V(He(/* @__PURE__ */ new Set()));
  async function u(h) {
    k(i, new Set(r(i)).add(h), !0);
    const b = await t.onload(h), x = new Map(r(c)), C = new Set(r(d));
    b ? (x.set(h, b), C.delete(h)) : C.add(h), k(c, x, !0), k(d, C, !0), k(i, new Set([...r(i)].filter((M) => M !== h)), !0);
  }
  function m(h) {
    if (r(o).has(h)) {
      k(o, new Set([...r(o)].filter((b) => b !== h)), !0);
      return;
    }
    k(o, new Set(r(o)).add(h), !0), r(c).has(h) || u(h);
  }
  let v = -1;
  ft(() => {
    const h = n();
    if (h !== v) {
      v = h, r(o).has(t.root) || k(o, new Set(r(o)).add(t.root), !0);
      for (const b of r(o)) u(b);
    }
  });
  const g = /* @__PURE__ */ G(() => {
    const h = [], b = (q, K, Q, re, N, R) => {
      const O = r(c).get(q), z = r(o).has(q);
      if (h.push({
        key: q,
        name: K,
        depth: Q,
        paths: re,
        bytes: N,
        deeper: R,
        expanded: z,
        here: O?.here ?? null,
        truncated: !!O?.truncated,
        loading: r(i).has(q),
        failed: r(d).has(q),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Qa(a(), q)
      }), !(!z || !O))
        for (const X of O.children)
          b(X.path, X.name, Q + 1, X.paths, X.bytes, X.deeper);
    }, x = r(c).get(t.root), C = x ? x.children.reduce((q, K) => q + K.paths, 0) + x.here.paths : 0, M = x ? x.children.reduce((q, K) => q + K.bytes, 0) + x.here.bytes : 0;
    return b(t.root, t.root, 0, C, M, !0), h;
  }), y = 8;
  var S = Dd();
  tt(S, 21, () => r(g), (h) => h.key, (h, b) => {
    var x = zd(), C = lt(x);
    let M;
    var q = f(C);
    let K;
    var Q = _(q, 2);
    {
      var re = (H) => {
        var ee = Pd(), he = f(ee);
        B(() => {
          me(ee, "aria-expanded", r(b).expanded), me(ee, "aria-label", `${r(b).expanded ? "collapse" : "expand"} ${r(b).name ?? ""}`), me(ee, "title", r(b).expanded ? "collapse" : "expand"), L(he, r(b).loading ? "·" : r(b).expanded ? "▾" : "▸");
        }), $("click", ee, () => m(r(b).key)), P(H, ee);
      }, N = (H) => {
        var ee = Cd();
        P(H, ee);
      };
      ne(Q, (H) => {
        r(b).deeper ? H(re) : H(N, -1);
      });
    }
    var R = _(Q, 2);
    {
      var O = (H) => {
        var ee = Od(), he = f(ee);
        B(() => L(he, r(b).key)), P(H, ee);
      }, z = (H) => {
        var ee = Ld(), he = f(ee);
        B(() => {
          me(ee, "title", `Show every kept file under ${r(b).key ?? ""}`), L(he, r(b).name);
        }), $("click", ee, () => t.onpick(r(b))), P(H, ee);
      };
      ne(R, (H) => {
        r(b).depth === 0 ? H(O) : H(z, -1);
      });
    }
    var X = _(R, 2), ge = f(X), le = _(X, 2), ie = f(le), ve = _(le, 2), ue = _(C, 2);
    {
      var se = (H) => {
        var ee = Nd();
        let he;
        B((j) => he = Bt(ee, "", he, j), [
          () => ({
            "padding-left": `${Math.min(r(b).depth, y) * 11 + 18}px`
          })
        ]), P(H, ee);
      }, fe = (H) => {
        var ee = Id();
        let he;
        var j = f(ee);
        B(
          (oe, ke, we) => {
            he = Bt(ee, "", he, oe), L(j, `${ke ?? ""} directly here · ${we ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(r(b).depth, y) * 11 + 18}px`
            }),
            () => qe(r(b).here.paths),
            () => Vt(r(b).here.bytes)
          ]
        ), P(H, ee);
      };
      ne(ue, (H) => {
        r(b).expanded && r(b).failed ? H(se) : r(b).expanded && r(b).here && r(b).here.paths > 0 && H(fe, 1);
      });
    }
    var A = _(ue, 2);
    {
      var J = (H) => {
        var ee = Fd();
        let he;
        B((j) => he = Bt(ee, "", he, j), [
          () => ({
            "padding-left": `${Math.min(r(b).depth, y) * 11 + 18}px`
          })
        ]), P(H, ee);
      };
      ne(A, (H) => {
        r(b).truncated && H(J);
      });
    }
    B(
      (H, ee, he) => {
        M = Ce(C, 1, "row svelte-pucy57", null, M, {
          picked: s() === r(b).key,
          gone: r(b).excluded
        }), K = Bt(q, "", K, H), L(ge, ee), L(ie, he), ve.disabled = l() || r(b).excluded || r(b).depth === 0, me(ve, "title", r(b).depth === 0 ? "The library root is not excludable from here." : r(b).excluded ? "already excluded" : `Exclude everything under ${r(b).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(r(b).depth, y) * 11}px` }),
        () => qe(r(b).paths),
        () => Vt(r(b).bytes)
      ]
    ), $("click", ve, () => t.onexclude(r(b))), P(h, x);
  }), P(e, S), ht();
}
Et(["click"]);
var jd = /* @__PURE__ */ I('<button title="Back to its default">↺</button>'), Bd = /* @__PURE__ */ I('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Hd = /* @__PURE__ */ I('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ud = /* @__PURE__ */ I('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Yd = /* @__PURE__ */ I('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Wd = /* @__PURE__ */ I('<li><code class="svelte-1hh0fwb"> </code> </li>'), Gd = /* @__PURE__ */ I(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Kd = /* @__PURE__ */ I('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Vd(e, t) {
  vt(t, !0);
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
  let o = /* @__PURE__ */ V(He(hc())), i = /* @__PURE__ */ V(!0), d = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(He(Il())), m = /* @__PURE__ */ V(He(window.innerWidth));
  const v = (z) => r(u) === "light" ? z.light : z.dark, g = (z) => z in Ln ? Ln : vn, y = (z) => `rgba(${z.r}, ${z.g}, ${z.b}, ${z.a})`, S = /* @__PURE__ */ G(() => JSON.stringify(r(o), null, 2));
  _n(() => {
    const z = localStorage.getItem(n);
    if (z)
      try {
        k(o, _a(JSON.parse(z)), !0);
        return;
      } catch {
      }
    Za();
  });
  function h(z) {
    k(o, _a({ ...r(o), ...z }), !0), localStorage.setItem(n, JSON.stringify(r(o))), k(d, !1);
  }
  function b(z) {
    k(o, _a(z), !0), localStorage.setItem(n, JSON.stringify(r(o))), k(d, !1);
  }
  function x(z) {
    h({ [z]: g(z)[z] });
  }
  function C() {
    k(u, Fl(r(u) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(r(S)), k(d, !0);
  }
  var q = Kd();
  let K;
  var Q = f(q), re = _(f(Q), 4), N = f(re), R = _(Q, 2);
  {
    var O = (z) => {
      var X = Gd();
      {
        const De = (Se, pe = tn, de = tn, Oe = tn) => {
          var Ae = jd();
          let je;
          B(() => {
            je = Ce(Ae, 1, "undo svelte-1hh0fwb", null, je, { idle: !de() }), me(Ae, "aria-label", `Reset ${pe() ?? ""}`);
          }), $("click", Ae, function(...$e) {
            Oe()?.apply(this, $e);
          }), P(Se, Ae);
        };
        var ge = _(f(X), 2);
        tt(ge, 17, () => a, dn, (Se, pe) => {
          var de = Hd(), Oe = f(de), Ae = f(Oe), je = _(Oe, 2), $e = f(je), pt = _(je, 2);
          tt(pt, 17, () => r(pe).rows, dn, (et, gt) => {
            var nt = /* @__PURE__ */ G(() => ua(r(gt), 5));
            let Ue = () => r(nt)[0], Je = () => r(nt)[1], Tt = () => r(nt)[2], _t = () => r(nt)[3], Mt = () => r(nt)[4];
            const ot = /* @__PURE__ */ G(() => r(o)[Ue()] !== g(Ue())[Ue()]), E = /* @__PURE__ */ G(() => typeof _t() == "function" ? _t()(r(m)) : _t());
            var p = Bd();
            let T;
            var U = f(p), ae = f(U), Z = _(U, 2), te = _(Z, 2), F = _(te, 2);
            De(F, Je, () => r(ot), () => () => x(Ue())), B(() => {
              T = Ce(p, 1, "row svelte-1hh0fwb", null, T, { moved: r(ot) }), L(ae, Je()), me(Z, "min", Tt()), me(Z, "max", r(E)), me(Z, "step", Mt()), me(Z, "aria-label", Je()), $n(Z, r(o)[Ue()]), me(te, "min", Tt()), me(te, "max", r(E)), me(te, "step", Mt()), me(te, "aria-label", `${Je() ?? ""} value`), $n(te, r(o)[Ue()]);
            }), $("input", Z, (W) => h({ [Ue()]: Number(W.currentTarget.value) })), $("input", te, (W) => h({ [Ue()]: Number(W.currentTarget.value) })), P(et, p);
          }), B(() => {
            L(Ae, r(pe).title), L($e, r(pe).note);
          }), P(Se, de);
        });
        var le = _(ge, 2), ie = f(le), ve = _(le, 2), ue = f(ve), se = _(ve, 2);
        tt(se, 17, () => vc, dn, (Se, pe) => {
          const de = /* @__PURE__ */ G(() => v(r(pe))), Oe = /* @__PURE__ */ G(() => r(o)[r(de)]), Ae = /* @__PURE__ */ G(() => r(pe).base[r(de)]);
          var je = Yd(), $e = f(je), pt = f($e), et = _(pt), gt = f(et), nt = _($e, 2), Ue = f(nt), Je = _(nt, 2);
          tt(Je, 17, () => l, dn, (ot, E) => {
            var p = /* @__PURE__ */ G(() => ua(r(E), 3));
            let T = () => r(p)[0], U = () => r(p)[1], ae = () => r(p)[2];
            const Z = /* @__PURE__ */ G(() => r(Oe)[T()] !== r(Ae)[T()]);
            var te = Ud();
            let F;
            var W = f(te), _e = f(W), ye = _(W, 2), be = _(ye, 2), Re = _(be, 2);
            De(Re, U, () => r(Z), () => () => h({
              [r(de)]: { ...r(Oe), [T()]: r(Ae)[T()] }
            })), B(() => {
              F = Ce(te, 1, "row svelte-1hh0fwb", null, F, { moved: r(Z) }), L(_e, U()), me(ye, "max", ae()), me(ye, "step", ae() === 1 ? 0.01 : 1), me(ye, "aria-label", `${r(u) ?? ""} ${s[r(pe).dark].title ?? ""} ${U() ?? ""}`), $n(ye, r(Oe)[T()]), me(be, "max", ae()), me(be, "step", ae() === 1 ? 0.01 : 1), me(be, "aria-label", `${r(u) ?? ""} ${s[r(pe).dark].title ?? ""} ${U() ?? ""} value`), $n(be, r(Oe)[T()]);
            }), $("input", ye, (Fe) => h({
              [r(de)]: {
                ...r(Oe),
                [T()]: Number(Fe.currentTarget.value)
              }
            })), $("input", be, (Fe) => h({
              [r(de)]: {
                ...r(Oe),
                [T()]: Number(Fe.currentTarget.value)
              }
            })), P(ot, te);
          });
          var Tt = _(Je, 2);
          let _t;
          var Mt = f(Tt);
          B(
            (ot, E) => {
              L(pt, `${s[r(pe).dark].title ?? ""} `), L(gt, r(u)), L(Ue, s[r(pe).dark].note), _t = Bt(Tt, "", _t, ot), L(Mt, E);
            },
            [
              () => ({ background: y(r(Oe)) }),
              () => y(r(Oe))
            ]
          ), P(Se, je);
        });
        var fe = _(se, 2), A = _(f(fe), 4);
        let it;
        var J = f(A), H = f(J), ee = _(J, 2);
        De(ee, () => "Blur at the edge", () => r(o).blurEdge !== Ln.blurEdge, () => () => x("blurEdge"));
        var he = _(fe, 2), j = _(f(he), 4);
        tt(j, 21, () => c, dn, (Se, pe) => {
          var de = /* @__PURE__ */ G(() => ua(r(pe), 2));
          let Oe = () => r(de)[0], Ae = () => r(de)[1];
          var je = Wd(), $e = f(je), pt = f($e), et = _($e);
          B(() => {
            L(pt, Oe()), L(et, ` — ${Ae() ?? ""}`);
          }), P(Se, je);
        });
        var oe = _(he, 2), ke = _(f(oe), 4), we = f(ke), Ne = _(we, 2), xe = _(Ne, 2), Me = f(xe), Ie = _(ke, 2);
        B(() => {
          L(ie, `The five colours below are per theme, and you are editing the ${r(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ue, `Edit the ${r(u) === "dark" ? "light" : "dark"} colours`), it = Ce(A, 1, "row toggle svelte-1hh0fwb", null, it, { moved: r(o).blurEdge !== Ln.blurEdge }), Vo(H, r(o).blurEdge), L(Me, r(d) ? "Copied" : "Copy"), $n(Ie, r(S));
        }), $("click", ve, C), $("change", H, (Se) => h({ blurEdge: Se.currentTarget.checked })), $("click", we, () => b(vn)), $("click", Ne, () => b(Ln)), $("click", xe, M);
      }
      P(z, X);
    };
    ne(R, (z) => {
      r(i) && z(O);
    });
  }
  B(() => {
    K = Ce(q, 1, "tuner svelte-1hh0fwb", null, K, { folded: !r(i) }), me(re, "title", r(i) ? "Fold away" : "Open"), L(N, r(i) ? "–" : "+");
  }), Zo("innerWidth", (z) => k(m, z, !0)), $("click", re, () => k(i, !r(i))), P(e, q), ht();
}
Et(["click", "input", "change"]);
function ka(e, t, n, a) {
  const s = e + t;
  return s < 0 || s >= n && a ? null : s;
}
var Xd = /* @__PURE__ */ I('<button><span class="n svelte-1n46o8q"> </span> </button>'), Jd = /* @__PURE__ */ I('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Qd = /* @__PURE__ */ I('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Zd = /* @__PURE__ */ I('<div class="muted pad svelte-1n46o8q">loading…</div>'), $d = /* @__PURE__ */ I('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), ef = /* @__PURE__ */ I('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), tf = /* @__PURE__ */ I('<p class="blurb"> </p>'), nf = /* @__PURE__ */ I('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), rf = /* @__PURE__ */ I('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), af = /* @__PURE__ */ I('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), sf = /* @__PURE__ */ I('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), lf = /* @__PURE__ */ I("<div> </div>"), of = /* @__PURE__ */ I('<!> <!> <div><!> <div class="main"><!> <!> <!></div></div> <!> <!> <!>', 1);
function cf(e, t) {
  vt(t, !0);
  const n = location.pathname === "/tune";
  let a = /* @__PURE__ */ V("grid"), s = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(He([])), o = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(He(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), y = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), h = /* @__PURE__ */ V(!1), b = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(He({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), C = /* @__PURE__ */ V(null), M = /* @__PURE__ */ V(0), q = /* @__PURE__ */ V(null), K = /* @__PURE__ */ V(He({})), Q = /* @__PURE__ */ V("newest"), re = /* @__PURE__ */ V(He(Bc())), N = /* @__PURE__ */ V(null), R = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), X = /* @__PURE__ */ V(He({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const ge = /* @__PURE__ */ G(() => r(O) ? r(z) : r(R)), le = /* @__PURE__ */ G(() => r(O) ? r(X) : r(x));
  let ie = /* @__PURE__ */ V(null), ve = /* @__PURE__ */ V(!1), ue = /* @__PURE__ */ V(He([])), se = /* @__PURE__ */ V(null), fe = null;
  const A = /* @__PURE__ */ G(() => Rs[r(s)]), J = /* @__PURE__ */ G(() => r(A).table !== !1), H = /* @__PURE__ */ G(() => r(J) || r(A).tree === !0), ee = /* @__PURE__ */ G(() => r(A).sheet !== !1 && (r(i) !== null || !r(H))), he = /* @__PURE__ */ G(() => ({
    sort: r(Q),
    ...Ns(r(re)),
    ...Object.fromEntries(Object.entries(r(K)).filter(([, w]) => w.length > 0))
  })), j = /* @__PURE__ */ G(() => r(K).kind?.length ? { kind: r(K).kind } : {}), oe = /* @__PURE__ */ G(() => ({
    sort: "oldest",
    day: r(O)?.day,
    ...Ns(r(re)),
    ...r(j)
  })), ke = /* @__PURE__ */ G(() => r(re).on ? r(re).look : "plain"), we = /* @__PURE__ */ G(() => r(ue).map((w) => w.key)), Ne = /* @__PURE__ */ G(() => id(r(ue))), xe = /* @__PURE__ */ G(() => Dl(r(re)));
  ft(() => {
    r(xe), xt(() => {
      k(ue, [], !0);
    });
  }), ft(() => {
    r(he), xt(() => {
      k(se, null);
    });
  });
  const Me = /* @__PURE__ */ G(() => r(a) === "grid" ? `grid:${JSON.stringify(r(he))}` : `triage:${r(s)}:${JSON.stringify(r(i))}`), Ie = /* @__PURE__ */ G(() => r(A).rule === !1 || r(d).size === 0 ? [] : r(c).filter((w) => r(d).has(w.key)).map((w) => r(A).toRule(w, r(l))).filter((w) => w && Pl(r(m)?.rules ?? [], w) !== "exclude")), De = /* @__PURE__ */ G(() => (r(m)?.rules ?? []).filter((w) => w.decision === "exclude" && w.term?.column === "dir_under").map((w) => String(w.term.value).replace(/[\\/]+$/, "").toLowerCase())), it = tc();
  function Se(w) {
    k(C, String(w), !0);
  }
  async function pe(w) {
    try {
      return k(C, null), await w();
    } catch (D) {
      return Se(D), null;
    }
  }
  const de = nc(
    () => {
      k(S, !0), pe(async () => {
        const w = r(i)?.at === "end" || r(i)?.at === void 0 ? void 0 : 0, { stale: D, value: ce } = await it(() => Ge.counts(r(i), w));
        D || k(m, ce, !0);
      }).finally(() => {
        k(S, !1);
      });
    },
    220
  );
  async function Oe() {
    k(v, "loading");
    const w = await pe(() => Ge.files());
    k(v, w, !0), k(y, !1), k(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ae(w = !1) {
    if (r(a) !== "triage" || !r(J)) {
      k(c, [], !0);
      return;
    }
    k(b, !0);
    const D = r(A).name === "source_folder" && r(l) ? { root: r(l) } : {};
    w && (D.live = "1");
    const ce = await pe(() => Ge.screen(r(A).name, D));
    k(c, ce?.rows ?? [], !0), k(b, !1);
  }
  let je = !1;
  ft(() => {
    r(s), r(a), xt(() => {
      k(o, null), k(i, null), k(l, null), gt(), r(a) === "triage" && (Ae(), de.now(), je || (je = !0, Oe()));
    });
  }), ft(() => {
    r(l), xt(() => {
      r(a) === "triage" && (gt(), Ae());
    });
  }), _n(() => {
    pe(async () => {
      k(q, await Ge.facets(), !0);
    });
  }), ft(() => {
    if (!r(q)) return;
    const w = r(q).stacking?.levels ?? [];
    xt(() => {
      const D = Hc(r(re), w);
      D !== r(re) && k(re, Ls(D), !0);
    });
  });
  function $e(w, D) {
    k(K, { ...r(K), [w]: D }, !0);
  }
  function pt(w) {
    if (r(A).sheet !== !1) {
      if (r(A).drill && !r(l)) {
        k(o, w.key, !0), k(
          i,
          {
            ...r(A).toRule(w, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), k(l, w.key, !0);
        return;
      }
      k(o, w.key, !0), k(
        i,
        {
          ...r(A).toRule(w, r(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), de();
    }
  }
  function et(w, D, ce) {
    const Ke = new Set(r(d)), Ze = !Ke.has(w.key), Lt = ce && r(u) !== null ? r(c).findIndex((yt) => yt.key === r(u)) : -1, [Gt, zt] = Lt < 0 ? [D, D] : Lt < D ? [Lt, D] : [D, Lt];
    for (let yt = Gt; yt <= zt; yt++)
      Ze ? Ke.add(r(c)[yt].key) : Ke.delete(r(c)[yt].key);
    k(d, Ke, !0), k(u, w.key, !0);
  }
  function gt() {
    k(d, /* @__PURE__ */ new Set(), !0), k(u, null);
  }
  function nt(w) {
    k(i, w, !0), k(
      o,
      null
      // it no longer corresponds to a row
    ), de();
  }
  function Ue(w = !1) {
    k(i, null), k(o, null), w && k(l, null), de.now();
  }
  async function Je() {
    k(
      y,
      !0
      // the distinct-content number now says so on its face
    ), vo(M), await Ae(), de.now();
  }
  async function Tt() {
    if (!r(i)) return;
    k(h, !0);
    const w = r(i).at === "end" ? void 0 : 0, D = await pe(() => Ge.addRule(
      {
        column: r(i).column,
        op: r(i).op,
        value: r(i).value,
        decision: r(i).decision ?? "exclude",
        note: `screen ${r(A).id} ${r(A).title}`
      },
      w
    ));
    k(h, !1), D && (k(i, null), k(o, null), await Je());
  }
  async function _t() {
    const w = r(Ie);
    if (!w.length) {
      gt();
      return;
    }
    k(h, !0);
    for (const D of w)
      if (!await pe(() => Ge.addRule({
        column: D.column,
        op: D.op,
        value: D.value,
        decision: "exclude",
        note: `screen ${r(A).id} ${r(A).title}`
      }))) break;
    k(h, !1), gt(), k(i, null), k(o, null), await Je();
  }
  async function Mt(w) {
    if (!w || Qa(r(De), w)) return;
    k(h, !0);
    const D = await pe(() => Ge.addRule({
      column: "dir_under",
      op: "=",
      value: w,
      decision: "exclude",
      note: `screen ${r(A).id} ${r(A).title}`
    }));
    k(h, !1), D && await Je();
  }
  const ot = (w) => Mt(Rl(w.p ?? "")), E = (w) => Mt(w.key);
  async function p(w) {
    k(h, !0), await pe(() => Ge.deleteRule(w.id)), k(h, !1), await Je();
  }
  async function T(w, D) {
    k(h, !0), await pe(() => Ge.moveRule(w.id, D)), k(h, !1), await Je();
  }
  async function U() {
    await pe(async () => {
      k(q, await Ge.facets(), !0);
    });
  }
  async function ae(w, D) {
    const ce = await pe(() => Ge.override(w.s, D));
    return ce ? (k(y, !0), de(), ce.decision) : w.o ?? null;
  }
  async function Z(w) {
    if (r(a) !== "grid") return Ge.page(r(i), w);
    const D = r(Me), ce = await Ge.photos({ limit: 500, ...r(he), ...w || {} });
    return r(ue).length && D === r(Me) && k(ue, ad(r(ue), ce.photos.map(Ir)), !0), ce;
  }
  const te = (w) => w.m ?? [{ id: w.id, s: w.s, w: w.w, h: w.h }];
  function F(w, D, ce, Ke = !1) {
    if (r(a) === "grid") {
      if (r(ve) && !r(O)) {
        if (Ke && r(se) !== null) {
          const Ze = r(R)?.itemsBetween(r(se), ce) ?? [];
          k(ue, qs(r(ue), Ze.map(Ir), !_e(w)), !0);
        } else
          k(ue, ld(r(ue), Ir(w)), !0);
        k(se, ce, !0);
        return;
      }
      W(w, D, ce);
      return;
    }
    pe(() => Ge.revealOrigin(w.id));
  }
  function W(w, D, ce) {
    k(
      N,
      {
        name: w.k ?? null,
        frames: te(w),
        cover: w.id,
        origin: D && _d(D),
        prints: D ? bd(D) : /* @__PURE__ */ new Map(),
        at: ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const _e = (w) => r(ue).some((D) => D.key === es(w));
  function ye(w, D) {
    fe = {
      from: r(ue),
      adding: w === null || !_e(w)
    }, D !== null && k(se, D, !0);
  }
  function be(w) {
    k(ue, qs(fe.from, w.map(Ir), fe.adding), !0);
  }
  function Re() {
    fe = null;
  }
  function Fe() {
    k(ue, [], !0), k(se, null);
  }
  const Qe = /* @__PURE__ */ G(() => r(N) !== null && ka(r(N).at, -1, r(le).count, r(le).exhausted) !== null), Be = /* @__PURE__ */ G(() => r(N) !== null && ka(r(N).at, 1, r(le).count, r(le).exhausted) !== null), Le = 120;
  let ze = !1, Ot = 0;
  async function wn(w, D = !1) {
    const ce = performance.now();
    if (!r(N) || ze || D && ce - Ot < Le) return;
    const Ke = ka(r(N).at, w, r(le).count, r(le).exhausted);
    if (Ke !== null) {
      Ot = ce, ze = !0;
      try {
        const Ze = await r(ge)?.walkTo(Ke);
        if (!Ze || !r(N)) return;
        W(Ze.item, Ze.tile, Ke);
      } finally {
        ze = !1;
      }
    }
  }
  async function cr() {
    const w = r(N)?.at ?? null;
    k(N, null), await Pa(), w !== null && r(ge)?.focusTile(w);
  }
  function wt(w) {
    pe(() => Ge.revealPhoto(w.id));
  }
  let Ye = /* @__PURE__ */ V(!1);
  async function ln(w) {
    if (r(Ye)) return !1;
    k(Ye, !0);
    try {
      return await pe(async () => (await Ge.fixStack(w), !0)) ? (r(
        O
        // hidden, so it waits until it is shown
      ) && r(R)?.refresh(), await r(ge)?.refresh(), !0) : !1;
    } finally {
      k(Ye, !1);
    }
  }
  async function Mr(w, D) {
    const { frames: ce, cover: Ke, taken: Ze } = r(N), Lt = w === "cover" ? hu(ce, D) : w === "remove" ? pu(D) : gu(ce, Ze);
    if (!await ln(Lt) || !r(N)) return;
    const Gt = w === "remove" ? ce.filter((ct) => ct.id !== D.id) : ce, zt = w === "cover" ? D : Gt.find((ct) => ct.id === Ke) ?? Gt[0], yt = await r(ge)?.indexOf(zt.id) ?? -1;
    if (!r(N)) return;
    if (yt < 0) {
      k(N, null);
      return;
    }
    const { item: Gn, tile: Kn } = r(ge).tileAt(yt);
    W(Gn, Kn, yt), r(N).still = !0, r(N).taken = w === "remove" ? [...Ze, D.s] : w === "reset" ? [] : Ze;
  }
  async function aa() {
    const [w] = r(ue)[0].ids;
    if (!await ln(vu(r(ue)))) return;
    Fe();
    const D = await r(R)?.indexOf(w) ?? -1;
    D >= 0 && r(R).flash(D);
  }
  function Ar(w, D, ce, Ke, Ze) {
    k(ie, { item: w, tile: D, at: ce, x: Ke, y: Ze }, !0);
  }
  function Rr({ item: w, tile: D, at: ce }) {
    return [
      { label: "Open", run: () => W(w, D, ce) },
      ...r(O) ? [] : [{ label: "Same day", run: () => ts(w.id, ce) }],
      { label: "Show in folder", run: () => wt(w) }
    ];
  }
  const yn = (w) => Ge.day({ photo: w, ...r(j) }).catch(() => null), on = (w) => location.pathname + (w ? `?day=${w}` : "");
  async function sa(w) {
    const D = await pe(() => Ge.day({ ...w, ...r(j) }));
    return D && !D.day && Se("That photo has no date, so it is not in any day."), D?.day ? D : null;
  }
  let Pr = null;
  async function ts(w, D) {
    const ce = await sa({ photo: w });
    !ce || r(O) || (k(N, null), Pr = D, history.pushState({ photo: w, entered: !0 }, "", on(ce.day)), k(O, { ...ce, photo: w }, !0));
  }
  async function ql(w) {
    const D = await sa({ day: w });
    !D || !r(O) || (history.replaceState({ ...history.state, photo: null }, "", on(D.day)), k(O, { ...D, photo: null }, !0));
  }
  function jl() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", on(null)), ns();
  }
  async function ns() {
    k(N, null), k(ie, null), r(O) && (k(O, null), await Pa(), Pr !== null && r(R)?.flash(Pr), Pr = null);
  }
  async function rs() {
    const w = new URLSearchParams(location.search).get("day"), D = w ? await sa({ day: w }) : null;
    if (!D) {
      ns();
      return;
    }
    k(N, null), k(ie, null), k(O, { ...D, photo: history.state?.photo ?? null }, !0);
  }
  _n(rs), ft(() => {
    const w = r(O)?.photo, D = r(z);
    !w || !D || xt(async () => {
      const ce = await D.indexOf(w);
      ce < 0 || r(O)?.photo !== w || (await D.walkTo(ce), D.flash(ce));
    });
  });
  const Bl = (w) => Ge.photos({ limit: 500, ...r(oe), ...w || {} });
  function Hl() {
    pe(() => navigator.clipboard.writeText(cd(
      {
        stacking: r(re),
        sort: r(Q),
        filters: r(K)
      },
      r(ue)
    )));
  }
  var as = of();
  It("popstate", Pt, rs);
  var ss = lt(as);
  {
    var Ul = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(re).on && r(ue).length > 1 ? aa : null);
        fu(w, {
          get facets() {
            return r(q);
          },
          get filters() {
            return r(K);
          },
          get sort() {
            return r(Q);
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
          onday: ql,
          onleaveday: jl,
          get selecting() {
            return r(ve);
          },
          get selectedTally() {
            return r(Ne);
          },
          onfilter: $e,
          onsort: (ce) => k(Q, ce, !0),
          onstack: (ce) => k(re, Ls(ce), !0),
          onclear: () => k(K, {}, !0),
          onselecting: (ce) => k(ve, ce, !0),
          onshare: Hl,
          get onstackthese() {
            return r(D);
          },
          get fixing() {
            return r(Ye);
          },
          ondeselect: Fe,
          ontriage: () => k(a, "triage")
        });
      }
    };
    ne(ss, (w) => {
      r(a) === "grid" && w(Ul);
    });
  }
  var ls = _(ss, 2);
  {
    var Yl = (w) => {
      Vd(w, {});
    };
    ne(ls, (w) => {
      n && w(Yl);
    });
  }
  var la = _(ls, 2);
  let is;
  var os = f(la);
  {
    var Wl = (w) => {
      var D = ef(), ce = f(D), Ke = f(ce), Ze = _(ce, 2);
      tt(Ze, 21, () => Rs, dn, (ct, Kt, kn) => {
        var xn = Xd();
        let Vn;
        var Xn = f(xn), We = f(Xn), At = _(Xn, 1, !0);
        B(() => {
          Vn = Ce(xn, 1, "nav svelte-1n46o8q", null, Vn, { on: kn === r(s) }), L(We, r(Kt).id), L(At, r(Kt).title);
        }), $("click", xn, () => k(s, kn, !0)), P(ct, xn);
      });
      var Lt = _(Ze, 2);
      {
        var Gt = (ct) => {
          var Kt = $d(), kn = lt(Kt), xn = f(kn);
          {
            var Vn = (bt) => {
              var kt = Jd(), Jn = lt(kt), ur = /* @__PURE__ */ G(() => Ue.bind(null, !0)), ia = _(Jn, 2), oa = f(ia);
              B(() => L(oa, `inside ${r(l) ?? ""}`)), $("click", Jn, function(...ca) {
                r(ur)?.apply(this, ca);
              }), P(bt, kt);
            }, Xn = (bt) => {
              var kt = Qd(), Jn = f(kt);
              B(() => L(Jn, r(A).relive)), $("click", kt, () => Ae(!0)), P(bt, kt);
            };
            ne(xn, (bt) => {
              r(A).drill && r(l) ? bt(Vn) : r(A).relive && bt(Xn, 1);
            });
          }
          var We = _(kn, 2);
          {
            var At = (bt) => {
              var kt = Zd();
              P(bt, kt);
            };
            ne(We, (bt) => {
              r(b) && bt(At);
            });
          }
          var Sn = _(We, 2);
          {
            let bt = /* @__PURE__ */ G(() => r(m)?.rules ?? []);
            Rd(Sn, {
              get rows() {
                return r(c);
              },
              get screen() {
                return r(A);
              },
              get root() {
                return r(l);
              },
              get checked() {
                return r(d);
              },
              get rules() {
                return r(bt);
              },
              get picked() {
                return r(o);
              },
              onpick: pt,
              oncheck: et
            });
          }
          P(ct, Kt);
        };
        ne(Lt, (ct) => {
          r(J) && ct(Gt);
        });
      }
      var zt = _(Lt, 2);
      {
        var yt = (ct) => {
          qd(ct, {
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
              return r(o);
            },
            get busy() {
              return r(h);
            },
            onload: (Kt) => pe(() => Ge.tree(Kt)),
            onpick: pt,
            onexclude: E
          });
        };
        ne(zt, (ct) => {
          r(A).tree && ct(yt);
        });
      }
      var Gn = _(zt, 2);
      {
        let ct = /* @__PURE__ */ G(() => r(m)?.rules ?? []), Kt = /* @__PURE__ */ G(() => r(m)?.unmatched ?? null);
        rd(Gn, {
          get rules() {
            return r(ct);
          },
          get unmatched() {
            return r(Kt);
          },
          get busy() {
            return r(h);
          },
          ondelete: p,
          onmove: T
        });
      }
      var Kn = _(Gn, 2);
      Gu(Kn, { oncomplete: U }), $("click", Ke, () => k(a, "grid")), P(w, D);
    };
    ne(os, (w) => {
      r(a) === "triage" && w(Wl);
    });
  }
  var Gl = _(os, 2), cs = f(Gl);
  {
    var Kl = (w) => {
      var D = sf(), ce = lt(D), Ke = f(ce), Ze = _(ce, 2), Lt = f(Ze), Gt = _(Ze, 2);
      {
        var zt = (We) => {
          var At = tf(), Sn = f(At);
          B(() => L(Sn, r(A).note)), P(We, At);
        };
        ne(Gt, (We) => {
          r(A).note && We(zt);
        });
      }
      var yt = _(Gt, 2);
      {
        var Gn = (We) => {
          Fu(We, {
            get screen() {
              return r(A);
            }
          });
        };
        ne(yt, (We) => {
          r(A).name === "dimensions" && We(Gn);
        });
      }
      var Kn = _(yt, 2);
      fc(Kn, {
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
          return r(i);
        },
        get busy() {
          return r(S);
        },
        onfiles: Oe
      });
      var ct = _(Kn, 2);
      {
        var Kt = (We) => {
          var At = nf(), Sn = f(At), bt = f(Sn), kt = _(Sn, 2), Jn = f(kt), ur = _(kt, 2), ia = _(ur, 2), oa = f(ia);
          {
            var ca = (En) => {
              var Qn = Fn("already excluded — nothing left to write");
              P(En, Qn);
            }, ti = (En) => {
              var Qn = Fn();
              B((ni) => L(Qn, `one exclude rule each, at the end of the order${ni ?? ""}`), [
                () => r(Ie).length < r(d).size ? ` · ${qe(r(d).size - r(Ie).length)} already excluded, skipped` : ""
              ]), P(En, Qn);
            };
            ne(oa, (En) => {
              r(Ie).length ? En(ti, -1) : En(ca);
            });
          }
          B(
            (En, Qn) => {
              L(bt, `${En ?? ""} ticked`), kt.disabled = r(h) || !r(Ie).length, L(Jn, Qn), ur.disabled = r(h);
            },
            [
              () => qe(r(d).size),
              () => r(h) ? "saving…" : `Exclude ${qe(r(Ie).length)}`
            ]
          ), $("click", kt, _t), $("click", ur, gt), P(We, At);
        };
        ne(ct, (We) => {
          r(d).size && We(Kt);
        });
      }
      var kn = _(ct, 2);
      Zu(kn, {
        get candidate() {
          return r(i);
        },
        get screen() {
          return r(A);
        },
        get saving() {
          return r(h);
        },
        onedit: nt,
        onconfirm: Tt,
        onclear: Ue
      });
      var xn = _(kn, 2);
      {
        var Vn = (We) => {
          var At = rf(), Sn = f(At);
          B((bt, kt) => L(Sn, `${bt ?? ""}${kt ?? ""} loaded${r(x).exhausted ? " · all of them" : ""}${r(x).loading ? " · loading…" : ""} `), [
            () => qe(r(x).count),
            () => r(x).total ? " of " + qe(r(x).total) : ""
          ]), P(We, At);
        }, Xn = (We) => {
          var At = af();
          P(We, At);
        };
        ne(xn, (We) => {
          r(ee) ? We(Vn) : r(A).sheet === !1 && We(Xn, 1);
        });
      }
      B(() => {
        L(Ke, `${r(A).id ?? ""} · ${r(A).title ?? ""}`), L(Lt, r(A).blurb);
      }), P(w, D);
    };
    ne(cs, (w) => {
      r(a) === "triage" && w(Kl);
    });
  }
  var us = _(cs, 2);
  {
    var Vl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(a) === "grid" ? null : r(m)?.page_paths ?? null), ce = /* @__PURE__ */ G(() => r(a) === "triage"), Ke = /* @__PURE__ */ G(() => r(a) === "grid" && r(ve)), Ze = /* @__PURE__ */ G(() => r(a) === "grid" ? r(ke) : "plain"), Lt = /* @__PURE__ */ G(() => !r(O)), Gt = /* @__PURE__ */ G(() => r(a) === "grid" ? Ar : null);
        Cn(
          Hs(w, {
            get key() {
              return r(Me);
            },
            fetchPage: Z,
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
              return r(we);
            },
            get look() {
              return r(Ze);
            },
            get active() {
              return r(Lt);
            },
            get onMenu() {
              return r(Gt);
            },
            onActivate: F,
            onOverride: ae,
            onExcludeFolder: ot,
            onSweepStart: ye,
            onSweepMove: be,
            onSweepEnd: Re,
            onState: (zt) => k(x, { ...r(x), ...zt }, !0)
          }),
          (zt) => k(R, zt, !0),
          () => r(R)
        );
      }
    };
    ne(us, (w) => {
      (r(ee) || r(a) === "grid") && w(Vl);
    });
  }
  var Xl = _(us, 2);
  {
    var Jl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => JSON.stringify(r(oe)));
        Cn(
          Hs(w, {
            get key() {
              return r(D);
            },
            fetchPage: Bl,
            get look() {
              return r(ke);
            },
            onMenu: Ar,
            onActivate: F,
            onState: (ce) => k(X, { ...r(X), ...ce }, !0)
          }),
          (ce) => k(z, ce, !0),
          () => r(z)
        );
      }
    };
    ne(Xl, (w) => {
      r(O) && w(Jl);
    });
  }
  var ds = _(la, 2);
  {
    var Ql = (w) => {
      {
        let D = /* @__PURE__ */ G(() => r(O) ? null : (ce) => ts(ce, r(N).at));
        Pu(w, {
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
            return r(Ye);
          },
          onfix: Mr,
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
          onreveal: wt,
          onclose: cr
        });
      }
    };
    ne(ds, (w) => {
      r(N) && w(Ql);
    });
  }
  var fs = _(ds, 2);
  {
    var Zl = (w) => {
      {
        let D = /* @__PURE__ */ G(() => Rr(r(ie)));
        Ac(w, {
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
    ne(fs, (w) => {
      r(ie) && w(Zl);
    });
  }
  var $l = _(fs, 2);
  {
    var ei = (w) => {
      var D = lf();
      let ce;
      var Ke = f(D);
      B(() => {
        ce = Ce(D, 1, "status", null, ce, { bare: r(a) === "grid" }), L(Ke, r(C));
      }), P(w, D);
    };
    ne($l, (w) => {
      r(C) && w(ei);
    });
  }
  B(() => is = Ce(la, 1, "shell", null, is, { bare: r(a) === "grid" })), P(e, as), ht();
}
Et(["click"]);
Qc();
Za();
Oo(cf, { target: document.getElementById("app") });
