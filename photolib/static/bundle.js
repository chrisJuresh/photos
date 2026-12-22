var as = Array.isArray, Uo = Array.prototype.indexOf, or = Array.prototype.includes, br = Array.from, Go = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, Vo = Object.getOwnPropertyDescriptors, Xo = Object.prototype, Jo = Array.prototype, gl = Object.getPrototypeOf, Os = Object.isExtensible;
function Qo(e) {
  return typeof e == "function";
}
const hn = () => {
};
function Zo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function _l() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function $o(e, t, a = !1) {
  return e === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function wa(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const a = [];
  for (const r of e)
    if (a.push(r), a.length === t) break;
  return a;
}
const Pt = 2, ka = 4, mr = 8, bl = 1 << 24, Qt = 16, $t = 32, Pn = 64, Dr = 128, Zt = 512, St = 1024, Et = 2048, un = 4096, qt = 8192, Yt = 16384, sa = 32768, qr = 1 << 25, Kn = 65536, ir = 1 << 17, ei = 1 << 18, Aa = 1 << 19, ti = 1 << 20, pn = 1 << 25, aa = 65536, cr = 1 << 21, ya = 1 << 22, Hn = 1 << 23, $n = Symbol("$state"), ni = Symbol("legacy props"), ai = Symbol(""), ml = Symbol("attributes"), Br = Symbol("class"), Hr = Symbol("style"), Kr = Symbol("text"), ar = Symbol("form reset"), Ga = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ri = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function si(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function li() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function oi(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ii(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ci() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ui(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function di() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function vi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function hi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function pi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function gi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const _i = 1, bi = 2, wl = 4, mi = 8, wi = 16, yi = 1, ki = 4, xi = 8, Si = 16, Ei = 1, Mi = 2, Ti = 4, yl = 1, Ai = 2, kt = Symbol("uninitialized"), Ri = "http://www.w3.org/1999/xhtml";
function Pi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ci() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Oi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function kl(e) {
  return e === this.v;
}
function ji(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function xl(e) {
  return !ji(e, this.v);
}
let Nt = null;
function xa(e) {
  Nt = e;
}
function Ze(e, t = !1, a) {
  Nt = {
    p: Nt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Be
    ),
    l: null
  };
}
function $e(e) {
  var t = (
    /** @type {ComponentContext} */
    Nt
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Bl(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Nt = t.p, e ?? /** @type {T} */
  {};
}
function Sl() {
  return !0;
}
let Jn = [];
function El() {
  var e = Jn;
  Jn = [], Zo(e);
}
function ln(e) {
  if (Jn.length === 0 && !Da) {
    var t = Jn;
    queueMicrotask(() => {
      t === Jn && El();
    });
  }
  Jn.push(e);
}
function Ni() {
  for (; Jn.length > 0; )
    El();
}
function Ml(e) {
  var t = Be;
  if (t === null)
    return Ye.f |= Hn, e;
  if ((t.f & sa) === 0 && (t.f & ka) === 0)
    throw e;
  Bn(e, t);
}
function Bn(e, t) {
  if (!(t !== null && (t.f & Yt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Dr) !== 0) {
        if ((t.f & sa) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (a) {
          e = a;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const Li = -7169;
function ft(e, t) {
  e.f = e.f & Li | t;
}
function rs(e) {
  (e.f & Zt) !== 0 || e.deps === null ? ft(e, St) : ft(e, un);
}
function Tl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Pt) === 0 || (t.f & aa) === 0 || (t.f ^= aa, Tl(
        /** @type {Derived} */
        t.deps
      ));
}
function Al(e, t, a) {
  (e.f & Et) !== 0 ? t.add(e) : (e.f & un) !== 0 && a.add(e), Tl(e.deps), ft(e, St);
}
let Za = !1;
function Ii(e) {
  var t = Za;
  try {
    return Za = !1, [e(), Za];
  } finally {
    Za = t;
  }
}
function zi(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, ln(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let js = !1;
function Fi() {
  js || (js = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ar]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Di(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  Xa(() => {
    for (var l of t)
      e.removeEventListener(l, a);
  });
}
function mn(e) {
  var t = Ye, a = Be;
  en(null), _n(null);
  try {
    return e();
  } finally {
    en(t), _n(a);
  }
}
function qi(e, t, a, r = a) {
  e.addEventListener(t, () => mn(a));
  const s = (
    /** @type {any} */
    e[ar]
  );
  s ? e[ar] = () => {
    s(), r(!0);
  } : e[ar] = () => r(!0), Fi();
}
function Bi(e) {
  let t = 0, a = ra(0), r;
  return () => {
    cs() && (n(a), wr(() => (t === 0 && (r = Ft(() => e(() => qa(a)))), t += 1, () => {
      ln(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, qa(a));
      });
    })));
  };
}
var Hi = Kn | Aa;
function Ki(e, t, a, r) {
  new Wi(e, t, a, r);
}
class Wi {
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
  #a = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #o;
  /** @type {Effect} */
  #r;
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
  #b = Bi(() => (this.#d = ra(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#o = (l) => {
      var o = (
        /** @type {Effect} */
        Be
      );
      o.b = this, o.f |= Dr, r(l);
    }, this.parent = /** @type {Effect} */
    Be.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#r = Ja(() => {
      this.#v();
    }, Hi);
  }
  #_() {
    try {
      this.#l = Jt(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#m(t);
    ln(s), a && (this.#i = Jt(() => {
      a(
        this.#e,
        () => t,
        () => r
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
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Oi();
        return;
      }
      a = !0, r && gi(), this.#i !== null && ta(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (o) {
        Bn(o, this.#r && this.#r.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Jt(() => t(this.#e)), ln(() => {
      var a = this.#s = document.createDocumentFragment(), r = Rn();
      a.append(r), this.#l = this.#h(() => Jt(() => this.#o(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ta(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        De
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = Jt(() => {
        this.#o(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        ds(this.#l, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Jt(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          De
        );
    } catch (a) {
      this.error(a);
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
    Al(t, this.#f, this.#g);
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
    var a = Be, r = Ye, s = Nt;
    _n(this.#r), en(this.#r), xa(this.#r.ctx);
    try {
      return Wn.ensure(), t();
    } catch (l) {
      return Ml(l), null;
    } finally {
      _n(a), en(r), xa(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#n && ta(this.#n, () => {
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
  update_pending_count(t, a) {
    this.#x(t, a), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, ln(() => {
      this.#u = !1, this.#d && Sa(this.#d, this.#p);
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
    De?.is_fork ? (this.#l && De.skip_effect(this.#l), this.#n && De.skip_effect(this.#n), this.#i && De.skip_effect(this.#i), De.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#l && (Kt(this.#l), this.#l = null), this.#n && (Kt(this.#n), this.#n = null), this.#i && (Kt(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: l, invoke_onerror: o } = this.#m(s);
      o(), a && (this.#i = this.#h(() => {
        try {
          return Jt(() => {
            var c = (
              /** @type {Effect} */
              Be
            );
            c.b = this, c.f |= Dr, a(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return Bn(
            c,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    ln(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        Bn(l, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (l) => Bn(l, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Yi(e, t, a, r) {
  const s = Ka;
  var l = e.filter((h) => !h.settled), o = t.map(s);
  if (a.length === 0 && l.length === 0) {
    r(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    Be
  ), i = Ui(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function f(h) {
    if ((c.f & Yt) === 0) {
      i();
      try {
        r([...o, ...h]);
      } catch (k) {
        Bn(k, c);
      }
      ur();
    }
  }
  var b = Rl();
  if (a.length === 0) {
    d.then(() => f([])).finally(b);
    return;
  }
  function g() {
    Promise.all(a.map((h) => /* @__PURE__ */ Gi(h))).then(f).catch((h) => Bn(h, c)).finally(b);
  }
  d ? d.then(() => {
    i(), g(), ur();
  }) : g();
}
function Ui() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = Ye, a = Nt, r = (
    /** @type {Batch} */
    De
  );
  return function(l = !0) {
    _n(e), en(t), xa(a), l && (e.f & Yt) === 0 && (r?.activate(), r?.apply());
  };
}
function ur(e = !0) {
  _n(null), en(null), xa(null), e && De?.deactivate();
}
function Rl() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = e.b, a = (
    /** @type {Batch} */
    De
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, e), () => {
    t?.update_pending_count(-1, a), a.decrement(r, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ka(e) {
  var t = Pt | Et;
  return Be !== null && (Be.f |= Aa), {
    ctx: Nt,
    deps: null,
    effects: null,
    equals: kl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      kt
    ),
    wv: 0,
    parent: Be,
    ac: null
  };
}
const Na = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Gi(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    Be
  );
  r === null && li();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ra(
    /** @type {V} */
    kt
  ), o = !Ye, c = /* @__PURE__ */ new Set();
  return cc(() => {
    var i = (
      /** @type {Effect} */
      Be
    ), d = _l();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (h) => {
        h !== Ga && d.reject(h);
      }).finally(ur);
    } catch (h) {
      d.reject(h), ur();
    }
    var f = (
      /** @type {Batch} */
      De
    );
    if (o) {
      if ((i.f & sa) !== 0)
        var b = Rl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        f.async_deriveds.get(i)?.reject(Na);
      else
        for (const h of c.values())
          h.reject(Na);
      c.add(d), f.async_deriveds.set(i, d);
    }
    const g = (h, k = void 0) => {
      b?.(), c.delete(d), k !== Na && (f.activate(), k ? (l.f |= Hn, Sa(l, k)) : ((l.f & Hn) !== 0 && (l.f ^= Hn), Sa(l, h)), f.deactivate());
    };
    d.promise.then(g, (h) => g(null, h || "unknown"));
  }), Xa(() => {
    for (const i of c)
      i.reject(Na);
  }), new Promise((i) => {
    function d(f) {
      function b() {
        f === s ? i(l) : d(s);
      }
      f.then(b, b);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function H(e) {
  const t = /* @__PURE__ */ Ka(e);
  return Ul(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Ka(e);
  return t.equals = xl, t;
}
function Vi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var a = 0; a < t.length; a += 1)
      Kt(
        /** @type {Effect} */
        t[a]
      );
  }
}
function ls(e) {
  var t, a = Be, r = e.parent;
  if (!Cn && r !== null && e.v !== kt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Yt | qt)) !== 0)
    return Pi(), e.v;
  _n(r);
  try {
    e.f &= ~aa, Vi(e), t = Jl(e);
  } finally {
    _n(a);
  }
  return t;
}
function Pl(e) {
  var t = ls(e);
  if (!e.equals(t) && (e.wv = Vl(), (!De?.is_fork || e.deps === null) && (De !== null ? (De.capture(e, t, !0), Wr?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ft(e, St);
    return;
  }
  Cn || (on !== null ? (cs() || De?.is_fork) && on.set(e, t) : rs(e));
}
function Xi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mn(() => {
        t.ac.abort(Ga), t.ac = null;
      }), t.fn !== null && (t.teardown = hn), Wa(t, 0), us(t));
}
function Cl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ea(t);
}
let Mr = null, va = null, De = null, Wr = null, on = null, Yr = null, Da = !1, Tr = !1, ba = null, rr = null;
var Ns = 0;
let Ji = 1;
class Wn {
  id = Ji++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #a = null;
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
  #r = /* @__PURE__ */ new Set();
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
    va === null ? Mr = va = this : (va.#t = this, this.#a = va), va = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const r of this.#n.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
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
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        ft(s, Et), a(s);
      for (s of r.m)
        ft(s, un), a(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Zi());
    for (const i of this.#c)
      this.#u.delete(i), ft(i, Et), this.schedule(i);
    for (const i of this.#u)
      ft(i, un), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ba = [], r = [], s = rr = [];
    for (const i of t)
      try {
        this.#y(i, a, r);
      } catch (d) {
        throw Nl(i), this.#b() || this.discard(), d;
      }
    if (De = null, s.length > 0) {
      var l = Wn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (ba = null, rr = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [i, d] of this.#f)
        jl(i, d);
      s.length > 0 && /** @type {unknown} */
      De.#_();
      return;
    }
    const o = this.#m();
    if (o) {
      this.#v(r), this.#v(a), o.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#o) i(this);
    this.#o.clear(), Wr = this, Ls(r), Ls(a), Wr = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      De
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((d) => !i.#s.includes(d)));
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
  #y(t, a, r) {
    t.f ^= St;
    for (var s = t.first; s !== null; ) {
      var l = s.f, o = (l & ($t | Pn)) !== 0, c = o && (l & St) !== 0, i = c || (l & qt) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        o ? s.f ^= St : (l & ka) !== 0 ? a.push(s) : Qa(s) && ((l & Qt) !== 0 && this.#u.add(s), Ea(s));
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
    for (var t = this.#a; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#a;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #k(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(r);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Pt) !== 0 && (r.f & (Et | un)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & Pt) !== 0)
            a(
              /** @type {Derived} */
              c
            );
          else {
            var o = (
              /** @type {Effect} */
              c
            );
            l & (ya | Qt) && !this.async_deriveds.has(o) && (this.#u.delete(o), ft(o, Et), this.schedule(o));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), De = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Al(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== kt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Hn) === 0 && (this.current.set(t, [a, r]), on?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    De = this;
  }
  deactivate() {
    De = null, on = null;
  }
  flush() {
    try {
      Tr = !0, De = this, this.#_();
    } finally {
      Ns = 0, Yr = null, ba = null, rr = null, Tr = !1, De = null, on = null, ea.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Na);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let b = Mr; b !== null; b = b.#t) {
      var t = b.id < this.id, a = [];
      for (const [g, [h, k]] of this.current) {
        if (b.current.has(g)) {
          var r = (
            /** @type {[any, boolean]} */
            b.current.get(g)[0]
          );
          if (t && h !== r)
            b.current.set(g, [h, k]);
          else
            continue;
        }
        a.push(g);
      }
      if (t)
        for (const [g, h] of this.async_deriveds) {
          const k = b.async_deriveds.get(g);
          k && h.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...b.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        b.current.get(g)[1]
      );
      if (!(!b.#e || s.length === 0)) {
        var l = s.filter((g) => !this.current.has(g));
        if (l.length === 0)
          t && b.discard();
        else if (a.length > 0) {
          if (t)
            for (const g of this.#g)
              b.unskip_effect(g, (h) => {
                (h.f & (Qt | ya)) !== 0 ? b.schedule(h) : b.#v([h]);
              });
          b.activate();
          var o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of a)
            Ol(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [...b.current].filter(([g, h]) => {
            const k = this.current.get(g);
            return k ? k[0] !== h[0] || k[1] !== h[1] : !0;
          }).map(([g]) => g);
          if (d.length > 0)
            for (const g of this.#p)
              (g.f & (Yt | qt | ir)) === 0 && os(g, d, c) && ((g.f & (ya | Qt)) !== 0 ? (ft(g, Et), b.schedule(g)) : b.#c.add(g));
          if (b.#s.length > 0 && !b.#d) {
            b.apply();
            for (var f of b.#s)
              b.#y(f, [], []);
            b.#s = [];
          }
          b.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#l += 1, t) {
      let r = this.#n.get(a) ?? 0;
      this.#n.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#l -= 1, t) {
      let r = this.#n.get(a) ?? 0;
      r === 1 ? this.#n.delete(a) : this.#n.set(a, r - 1);
    }
    this.#d || (this.#d = !0, ln(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#o.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= _l()).promise;
  }
  static ensure() {
    if (De === null) {
      const t = De = new Wn();
      !Tr && !Da && ln(() => {
        t.#e || t.flush();
      });
    }
    return De;
  }
  apply() {
    {
      on = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Yr = t, t.b?.is_pending && (t.f & (ka | mr | bl)) !== 0 && (t.f & sa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ba !== null && a === Be && (Ye === null || (Ye.f & Pt) === 0))
        return;
      if ((r & (Pn | $t)) !== 0) {
        if ((r & St) === 0)
          return;
        a.f ^= St;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#a, a = this.#t;
      t === null ? Mr = a : t.#t = a, a === null ? va = t : a.#a = t, this.linked = !1;
    }
  }
}
function Qi(e) {
  var t = Da;
  Da = !0;
  try {
    for (var a; ; ) {
      if (Ni(), De === null)
        return (
          /** @type {T} */
          a
        );
      De.flush();
    }
  } finally {
    Da = t;
  }
}
function Zi() {
  try {
    di();
  } catch (e) {
    Bn(e, Yr);
  }
}
let yn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (Yt | qt)) === 0 && Qa(r) && (yn = /* @__PURE__ */ new Set(), Ea(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Kl(r), yn?.size > 0)) {
        ea.clear();
        for (const s of yn) {
          if ((s.f & (Yt | qt)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            yn.has(o) && (yn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Yt | qt)) === 0 && Ea(i);
          }
        }
        yn.clear();
      }
    }
    yn = null;
  }
}
function Ol(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & Pt) !== 0 ? Ol(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (l & (ya | Qt)) !== 0 && (l & Et) === 0 && os(s, t, r) && (ft(s, Et), is(
        /** @type {Effect} */
        s
      ));
    }
}
function os(e, t, a) {
  const r = a.get(e);
  if (r !== void 0) return r;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (or.call(t, s))
        return !0;
      if ((s.f & Pt) !== 0 && os(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(e, !1), !1;
}
function is(e) {
  De.schedule(e);
}
function jl(e, t) {
  if (!((e.f & $t) !== 0 && (e.f & St) !== 0)) {
    (e.f & Et) !== 0 ? t.d.push(e) : (e.f & un) !== 0 && t.m.push(e), ft(e, St);
    for (var a = e.first; a !== null; )
      jl(a, t), a = a.next;
  }
}
function Nl(e) {
  ft(e, St);
  for (var t = e.first; t !== null; )
    Nl(t), t = t.next;
}
let dr = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let Ll = !1;
function ra(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: kl,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const a = ra(e);
  return Ul(a), a;
}
// @__NO_SIDE_EFFECTS__
function $i(e, t = !1, a = !0) {
  const r = ra(e);
  return t || (r.equals = xl), r;
}
function m(e, t, a = !1) {
  Ye !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!cn || (Ye.f & ir) !== 0) && Sl() && (Ye.f & (Pt | Qt | ya | ir)) !== 0 && (gn === null || !gn.has(e)) && pi();
  let r = a ? Je(t) : t;
  return Sa(e, r, rr);
}
function Sa(e, t, a = null) {
  if (!e.equals(t)) {
    ea.set(e, Cn ? t : e.v);
    var r = Wn.ensure();
    if (r.capture(e, t), (e.f & Pt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Et) !== 0 && ls(s), on === null && rs(s);
    }
    e.wv = Vl(), Il(e, Et, a), Be !== null && (Be.f & St) !== 0 && (Be.f & ($t | Pn)) === 0 && (Vt === null ? fc([e]) : Vt.push(e)), !r.is_fork && dr.size > 0 && !Ll && ec();
  }
  return t;
}
function ec() {
  Ll = !1;
  for (const e of dr) {
    (e.f & St) !== 0 && ft(e, un);
    let t;
    try {
      t = Qa(e);
    } catch {
      t = !0;
    }
    t && Ea(e);
  }
  dr.clear();
}
function tc(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return m(e, a), r;
}
function qa(e) {
  m(e, e.v + 1);
}
function Il(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, l = 0; l < s; l++) {
      var o = r[l], c = o.f, i = (c & Et) === 0;
      if (i && ft(o, t), (c & ir) !== 0)
        dr.add(
          /** @type {Effect} */
          o
        );
      else if ((c & Pt) !== 0) {
        var d = (
          /** @type {Derived} */
          o
        );
        on?.delete(d), (c & aa) === 0 && (c & Zt && (Be === null || (Be.f & cr) === 0) && (o.f |= aa), Il(d, un, a));
      } else if (i) {
        var f = (
          /** @type {Effect} */
          o
        );
        (c & Qt) !== 0 && yn !== null && yn.add(f), a !== null ? a.push(f) : is(f);
      }
    }
}
function Je(e) {
  if (typeof e != "object" || e === null || $n in e)
    return e;
  const t = gl(e);
  if (t !== Xo && t !== Jo)
    return e;
  var a = /* @__PURE__ */ new Map(), r = as(e), s = /* @__PURE__ */ J(0), l = na, o = (c) => {
    if (na === l)
      return c();
    var i = Ye, d = na;
    en(null), Fs(l);
    var f = c();
    return en(i), Fs(d), f;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && vi();
        var f = a.get(i);
        return f === void 0 ? o(() => {
          var b = /* @__PURE__ */ J(d.value);
          return a.set(i, b), b;
        }) : m(f, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = a.get(i);
        if (d === void 0) {
          if (i in c) {
            const f = o(() => /* @__PURE__ */ J(kt));
            a.set(i, f), qa(s);
          }
        } else
          m(d, kt), qa(s);
        return !0;
      },
      get(c, i, d) {
        if (i === $n)
          return e;
        var f = a.get(i), b = i in c;
        if (f === void 0 && (!b || ma(c, i)?.writable) && (f = o(() => {
          var h = Je(b ? c[i] : kt), k = /* @__PURE__ */ J(h);
          return k;
        }), a.set(i, f)), f !== void 0) {
          var g = n(f);
          return g === kt ? void 0 : g;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var f = a.get(i);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var b = a.get(i), g = b?.v;
          if (b !== void 0 && g !== kt)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return d;
      },
      has(c, i) {
        if (i === $n)
          return !0;
        var d = a.get(i), f = d !== void 0 && d.v !== kt || Reflect.has(c, i);
        if (d !== void 0 || Be !== null && (!f || ma(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var g = f ? Je(c[i]) : kt, h = /* @__PURE__ */ J(g);
            return h;
          }), a.set(i, d));
          var b = n(d);
          if (b === kt)
            return !1;
        }
        return f;
      },
      set(c, i, d, f) {
        var b = a.get(i), g = i in c;
        if (r && i === "length")
          for (var h = d; h < /** @type {Source<number>} */
          b.v; h += 1) {
            var k = a.get(h + "");
            k !== void 0 ? m(k, kt) : h in c && (k = o(() => /* @__PURE__ */ J(kt)), a.set(h + "", k));
          }
        if (b === void 0)
          (!g || ma(c, i)?.writable) && (b = o(() => /* @__PURE__ */ J(void 0)), m(b, Je(d)), a.set(i, b));
        else {
          g = b.v !== kt;
          var x = o(() => Je(d));
          m(b, x);
        }
        var _ = Reflect.getOwnPropertyDescriptor(c, i);
        if (_?.set && _.set.call(f, d), !g) {
          if (r && typeof i == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(i);
            Number.isInteger(E) && E >= y.v && m(y, E + 1);
          }
          qa(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((b) => {
          var g = a.get(b);
          return g === void 0 || g.v !== kt;
        });
        for (var [d, f] of a)
          f.v !== kt && !(d in c) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        hi();
      }
    }
  );
}
function Is(e) {
  try {
    if (e !== null && typeof e == "object" && $n in e)
      return e[$n];
  } catch {
  }
  return e;
}
function nc(e, t) {
  return Object.is(Is(e), Is(t));
}
var Dt, zl, Fl, Dl;
function ac() {
  if (Dt === void 0) {
    Dt = window, zl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    Fl = ma(t, "firstChild").get, Dl = ma(t, "nextSibling").get, Os(e) && (e[Br] = void 0, e[ml] = null, e[Hr] = void 0, e.__e = void 0), Os(a) && (a[Kr] = void 0);
  }
}
function Rn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function xn(e) {
  return (
    /** @type {TemplateNode | null} */
    Fl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Va(e) {
  return (
    /** @type {TemplateNode | null} */
    Dl.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ xn(e);
}
function ze(e, t = !1) {
  {
    var a = /* @__PURE__ */ xn(e);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Va(a) : a;
  }
}
function v(e, t = 1, a = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Va(r);
  return r;
}
function rc(e) {
  e.textContent = "";
}
function ql() {
  return !1;
}
function sc(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function lc(e) {
  Be === null && (Ye === null && ui(), ci()), Cn && ii();
}
function oc(e, t) {
  var a = t.last;
  a === null ? t.last = t.first = e : (a.next = e, e.prev = a, t.last = e);
}
function On(e, t) {
  var a = Be;
  a !== null && (a.f & qt) !== 0 && (e |= qt);
  var r = {
    ctx: Nt,
    deps: null,
    nodes: null,
    f: e | Et | Zt,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  De?.register_created_effect(r);
  var s = r;
  if ((e & ka) !== 0)
    ba !== null ? ba.push(r) : Wn.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ea(r);
    } catch (o) {
      throw Kt(r), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Aa) === 0 && (s = s.first, (e & Qt) !== 0 && (e & Kn) !== 0 && s !== null && (s.f |= Kn));
  }
  if (s !== null && (s.parent = a, a !== null && oc(s, a), Ye !== null && (Ye.f & Pt) !== 0 && (e & Pn) === 0)) {
    var l = (
      /** @type {Derived} */
      Ye
    );
    (l.effects ??= []).push(s);
  }
  return r;
}
function cs() {
  return Ye !== null && !cn;
}
function Xa(e) {
  const t = On(mr, null);
  return ft(t, St), t.teardown = e, t;
}
function xt(e) {
  lc();
  var t = (
    /** @type {Effect} */
    Be.f
  ), a = !Ye && (t & $t) !== 0 && Nt !== null && !Nt.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Nt
    );
    (r.e ??= []).push(e);
  } else
    return Bl(e);
}
function Bl(e) {
  return On(ka | ti, e);
}
function ic(e) {
  Wn.ensure();
  const t = On(Pn | Aa, e);
  return (a = {}) => new Promise((r) => {
    a.outro ? ta(t, () => {
      Kt(t), r(void 0);
    }) : (Kt(t), r(void 0));
  });
}
function Ra(e) {
  return On(ka, e);
}
function cc(e) {
  return On(ya | Aa, e);
}
function wr(e, t = 0) {
  return On(mr | t, e);
}
function N(e, t = [], a = [], r = []) {
  Yi(r, t, a, (s) => {
    On(mr, () => {
      e(...s.map(n));
    });
  });
}
function Ja(e, t = 0) {
  var a = On(Qt | t, e);
  return a;
}
function Jt(e) {
  return On($t | Aa, e);
}
function Hl(e) {
  var t = e.teardown;
  if (t !== null) {
    const a = Cn, r = Ye;
    zs(!0), en(null);
    try {
      t.call(null);
    } finally {
      zs(a), en(r);
    }
  }
}
function us(e, t = !1) {
  var a = e.first;
  for (e.first = e.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && mn(() => {
      s.abort(Ga);
    });
    var r = a.next;
    (a.f & Pn) !== 0 ? a.parent = null : Kt(a, t), a = r;
  }
}
function uc(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & $t) === 0 && Kt(t), t = a;
  }
}
function Kt(e, t = !0) {
  var a = !1;
  (t || (e.f & ei) !== 0) && e.nodes !== null && e.nodes.end !== null && (dc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qr, us(e, t && !a), Wa(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Hl(e), e.f ^= qr, e.f |= Yt;
  var s = e.parent;
  s !== null && s.first !== null && Kl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function dc(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ Va(e);
    e.remove(), e = a;
  }
}
function Kl(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function ta(e, t, a = !0) {
  var r = [];
  Wl(e, r, !0);
  var s = () => {
    a && Kt(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var o = () => --l || s();
    for (var c of r)
      c.out(o);
  } else
    s();
}
function Wl(e, t, a) {
  if ((e.f & qt) === 0) {
    e.f ^= qt;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const c of r)
        (c.is_global || a) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & Pn) === 0) {
        var o = (s.f & Kn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & $t) !== 0 && (e.f & Qt) !== 0;
        Wl(s, t, o ? a : !1);
      }
      s = l;
    }
  }
}
function fr(e) {
  Yl(e, !0);
}
function Yl(e, t) {
  if ((e.f & qt) !== 0) {
    e.f ^= qt, (e.f & St) === 0 && (ft(e, Et), Wn.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Kn) !== 0 || (a.f & $t) !== 0;
      Yl(a, s ? t : !1), a = r;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l)
        (o.is_global || t) && o.in();
  }
}
function ds(e, t) {
  if (e.nodes)
    for (var a = e.nodes.start, r = e.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Va(a);
      t.append(a), a = s;
    }
}
let sr = !1, Cn = !1;
function zs(e) {
  Cn = e;
}
let Ye = null, cn = !1;
function en(e) {
  Ye = e;
}
let Be = null;
function _n(e) {
  Be = e;
}
let gn = null;
function Ul(e) {
  Ye !== null && (gn ??= /* @__PURE__ */ new Set()).add(e);
}
let Ht = null, Wt = 0, Vt = null;
function fc(e) {
  Vt = e;
}
let Gl = 1, Qn = 0, na = Qn;
function Fs(e) {
  na = e;
}
function Vl() {
  return ++Gl;
}
function Qa(e) {
  var t = e.f;
  if ((t & Et) !== 0)
    return !0;
  if (t & Pt && (e.f &= ~aa), (t & un) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      e.deps
    ), r = a.length, s = 0; s < r; s++) {
      var l = a[s];
      if (Qa(
        /** @type {Derived} */
        l
      ) && Pl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Zt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    on === null && ft(e, St);
  }
  return !1;
}
function Xl(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(gn !== null && gn.has(e)))
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      (l.f & Pt) !== 0 ? Xl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (a ? ft(l, Et) : (l.f & St) !== 0 && ft(l, un), is(
        /** @type {Effect} */
        l
      ));
    }
}
function Jl(e) {
  var t = Ht, a = Wt, r = Vt, s = Ye, l = gn, o = Nt, c = cn, i = na, d = e.f;
  Ht = /** @type {null | Value[]} */
  null, Wt = 0, Vt = null, Ye = (d & ($t | Pn)) === 0 ? e : null, gn = null, xa(e.ctx), cn = !1, na = ++Qn, e.ac !== null && (mn(() => {
    e.ac.abort(Ga);
  }), e.ac = null);
  try {
    e.f |= cr;
    var f = (
      /** @type {Function} */
      e.fn
    ), b = f();
    e.f |= sa;
    var g = e.deps, h = De?.is_fork;
    if (Ht !== null) {
      var k;
      if (h || Wa(e, Wt), g !== null && Wt > 0)
        for (g.length = Wt + Ht.length, k = 0; k < Ht.length; k++)
          g[Wt + k] = Ht[k];
      else
        e.deps = g = Ht;
      if (cs() && (e.f & Zt) !== 0)
        for (k = Wt; k < g.length; k++)
          (g[k].reactions ??= []).push(e);
    } else !h && g !== null && Wt < g.length && (Wa(e, Wt), g.length = Wt);
    if (Sl() && Vt !== null && !cn && g !== null && (e.f & (Pt | un | Et)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Vt.length; k++)
        Xl(
          Vt[k],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qn++, s.deps !== null)
        for (let x = 0; x < a; x += 1)
          s.deps[x].rv = Qn;
      if (t !== null)
        for (const x of t)
          x.rv = Qn;
      Vt !== null && (r === null ? r = Vt : r.push(.../** @type {Source[]} */
      Vt));
    }
    return (e.f & Hn) !== 0 && (e.f ^= Hn), b;
  } catch (x) {
    return Ml(x);
  } finally {
    e.f ^= cr, Ht = t, Wt = a, Vt = r, Ye = s, gn = l, xa(o), cn = c, na = i;
  }
}
function vc(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Uo.call(a, e);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Pt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ht === null || !or.call(Ht, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Zt) !== 0 && (l.f ^= Zt, l.f &= ~aa), l.v !== kt && rs(l), l.ac !== null && mn(() => {
      l.ac.abort(Ga), l.ac = null, ft(l, Et);
    }), Xi(l), Wa(l, 0);
  }
}
function Wa(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      vc(e, a[r]);
}
function Ea(e) {
  var t = e.f;
  if ((t & Yt) === 0) {
    ft(e, St);
    var a = Be, r = sr;
    Be = e, sr = (t & ($t | Pn)) === 0;
    try {
      (t & (Qt | bl)) !== 0 ? uc(e) : us(e), Hl(e);
      var s = Jl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Gl;
      var l;
    } finally {
      sr = r, Be = a;
    }
  }
}
async function vr() {
  await Promise.resolve(), Qi();
}
function n(e) {
  var t = e.f, a = (t & Pt) !== 0;
  if (Ye !== null && !cn) {
    var r = Be !== null && (Be.f & Yt) !== 0;
    if (!r && (gn === null || !gn.has(e))) {
      var s = Ye.deps;
      if ((Ye.f & cr) !== 0)
        e.rv < Qn && (e.rv = Qn, Ht === null && s !== null && s[Wt] === e ? Wt++ : Ht === null ? Ht = [e] : Ht.push(e));
      else {
        Ye.deps ??= [], or.call(Ye.deps, e) || Ye.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Ye] : or.call(l, Ye) || l.push(Ye);
      }
    }
  }
  if (Cn && ea.has(e))
    return ea.get(e);
  if (a) {
    var o = (
      /** @type {Derived} */
      e
    );
    if (Cn) {
      var c = o.v;
      return ((o.f & St) === 0 && o.reactions !== null || Zl(o)) && (c = ls(o)), ea.set(o, c), c;
    }
    var i = (o.f & Zt) === 0 && !cn && Ye !== null && (sr || (Ye.f & Zt) !== 0), d = (o.f & sa) === 0;
    Qa(o) && (i && (o.f |= Zt), Pl(o)), i && !d && (Cl(o), Ql(o));
  }
  if (on?.has(e))
    return on.get(e);
  if ((e.f & Hn) !== 0)
    throw e.v;
  return e.v;
}
function Ql(e) {
  if (e.f |= Zt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Pt) !== 0 && (t.f & Zt) === 0 && (Cl(
        /** @type {Derived} */
        t
      ), Ql(
        /** @type {Derived} */
        t
      ));
}
function Zl(e) {
  if (e.v === kt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & Pt) !== 0 && Zl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Ft(e) {
  var t = cn;
  try {
    return cn = !0, e();
  } finally {
    cn = t;
  }
}
const hc = ["touchstart", "touchmove"];
function pc(e) {
  return hc.includes(e);
}
const La = Symbol("events"), $l = /* @__PURE__ */ new Set(), Ur = /* @__PURE__ */ new Set();
function gc(e, t, a, r = {}) {
  function s(l) {
    if (r.capture || Gr.call(t, l), !l.cancelBubble)
      return mn(() => a?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ln(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function jt(e, t, a, r, s) {
  var l = { capture: r, passive: s }, o = gc(e, t, a, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Xa(() => {
    t.removeEventListener(e, o, l);
  });
}
function Q(e, t, a) {
  (t[La] ??= {})[e] = a;
}
function rt(e) {
  for (var t = 0; t < e.length; t++)
    $l.add(e[t]);
  for (var a of Ur)
    a(e);
}
let Ds = null;
function Gr(e) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ds = e;
  var o = 0, c = Ds === e && e[La];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[La] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    i <= d && (o = i);
  }
  if (l = /** @type {Element} */
  s[o] || e.target, l !== t) {
    Go(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || a;
      }
    });
    var f = Ye, b = Be;
    en(null), _n(null);
    try {
      for (var g, h = []; l !== null && l !== t; ) {
        try {
          var k = l[La]?.[r];
          k != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && k.call(l, e);
        } catch (x) {
          g ? h.push(x) : g = x;
        }
        if (e.cancelBubble) break;
        o++, l = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (g) {
        for (let x of h)
          queueMicrotask(() => {
            throw x;
          });
        throw g;
      }
    } finally {
      e[La] = t, delete e.currentTarget, en(f), _n(b);
    }
  }
}
const _c = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function bc(e) {
  return (
    /** @type {string} */
    _c?.createHTML(e) ?? e
  );
}
function eo(e) {
  var t = sc("template");
  return t.innerHTML = bc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ma(e, t) {
  var a = (
    /** @type {Effect} */
    Be
  );
  a.nodes === null && (a.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var a = (t & yl) !== 0, r = (t & Ai) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = eo(l ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ xn(s)));
    var o = (
      /** @type {TemplateNode} */
      r || zl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xn(o)
      ), i = (
        /** @type {TemplateNode} */
        o.lastChild
      );
      Ma(c, i);
    } else
      Ma(o, o);
    return o;
  };
}
// @__NO_SIDE_EFFECTS__
function mc(e, t, a = "svg") {
  var r = !e.startsWith("<!>"), s = (t & yl) !== 0, l = `<${a}>${r ? e : "<!>" + e}</${a}>`, o;
  return () => {
    if (!o) {
      var c = (
        /** @type {DocumentFragment} */
        eo(l)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ xn(c)
      );
      if (s)
        for (o = document.createDocumentFragment(); /* @__PURE__ */ xn(i); )
          o.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ xn(i)
          );
      else
        o = /** @type {Element} */
        /* @__PURE__ */ xn(i);
    }
    var d = (
      /** @type {TemplateNode} */
      o.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xn(d)
      ), b = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ma(f, b);
    } else
      Ma(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function to(e, t) {
  return /* @__PURE__ */ mc(e, t, "svg");
}
function Tn(e = "") {
  {
    var t = Rn(e + "");
    return Ma(t, t), t;
  }
}
function An() {
  var e = document.createDocumentFragment(), t = document.createComment(""), a = Rn();
  return e.append(t, a), Ma(t, a), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Vr = !0;
function T(e, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (e[Kr] ??= e.nodeValue) && (e[Kr] = a, e.nodeValue = `${a}`);
}
function wc(e, t) {
  return yc(e, t);
}
const $a = /* @__PURE__ */ new Map();
function yc(e, { target: t, anchor: a, props: r = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  ac();
  var i = void 0, d = ic(() => {
    var f = a ?? t.appendChild(Rn());
    Ki(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        Ze({});
        var k = (
          /** @type {ComponentContext} */
          Nt
        );
        l && (k.c = l), s && (r.$$events = s), Vr = o, i = e(h, r) || {}, Vr = !0, $e();
      },
      c
    );
    var b = /* @__PURE__ */ new Set(), g = (h) => {
      for (var k = 0; k < h.length; k++) {
        var x = h[k];
        if (!b.has(x)) {
          b.add(x);
          var _ = pc(x);
          for (const I of [t, document]) {
            var y = $a.get(I);
            y === void 0 && (y = /* @__PURE__ */ new Map(), $a.set(I, y));
            var E = y.get(x);
            E === void 0 ? (I.addEventListener(x, Gr, { passive: _ }), y.set(x, 1)) : y.set(x, E + 1);
          }
        }
      }
    };
    return g(br($l)), Ur.add(g), () => {
      for (var h of b)
        for (const _ of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            $a.get(_)
          ), x = (
            /** @type {number} */
            k.get(h)
          );
          --x == 0 ? (_.removeEventListener(h, Gr), k.delete(h), k.size === 0 && $a.delete(_)) : k.set(h, x);
        }
      Ur.delete(g), f !== a && f.parentNode?.removeChild(f);
    };
  });
  return kc.set(i, d), i;
}
let kc = /* @__PURE__ */ new WeakMap();
class fs {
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
  #a = /* @__PURE__ */ new Map();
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
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #l = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#a.get(a);
      if (r)
        fr(r), this.#o.delete(a);
      else {
        var s = this.#t.get(a);
        s && (fr(s.effect), this.#a.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [l, o] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(o);
        c && (Kt(c.effect), this.#t.delete(o));
      }
      for (const [l, o] of this.#a) {
        if (l === a || this.#o.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            ds(o, d), d.append(Rn()), this.#t.set(l, { effect: o, fragment: d });
          } else
            Kt(o);
          this.#o.delete(l), this.#a.delete(l);
        };
        this.#r || !r ? (this.#o.add(l), ta(o, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Kt(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      De
    ), s = ql();
    if (a && !this.#a.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), o = Rn();
        l.append(o), this.#t.set(t, {
          effect: Jt(() => a(o)),
          fragment: l
        });
      } else
        this.#a.set(
          t,
          Jt(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [c, i] of this.#a)
        c === t ? r.unskip_effect(i) : r.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? r.unskip_effect(i.effect) : r.skip_effect(i.effect);
      r.oncommit(this.#l), r.ondiscard(this.#n);
    } else
      this.#l(r);
  }
}
function W(e, t, a = !1) {
  var r = new fs(e), s = a ? Kn : 0;
  function l(o, c) {
    r.ensure(o, c);
  }
  Ja(() => {
    var o = !1;
    t((c, i = 0) => {
      o = !0, l(i, c);
    }), o || l(-1, null);
  }, s);
}
const xc = Symbol("NaN");
function Sc(e, t, a) {
  var r = new fs(e);
  Ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    xc), r.ensure(s, a);
  });
}
function Sn(e, t) {
  return t;
}
function Ec(e, t, a) {
  for (var r = [], s = t.length, l, o = t.length, c = 0; c < s; c++) {
    let b = t[c];
    ta(
      b,
      () => {
        if (l) {
          if (l.pending.delete(b), l.done.add(b), l.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Xr(e, br(l.done)), g.delete(l), g.size === 0 && (e.outrogroups = null);
          }
        } else
          o -= 1;
      },
      !1
    );
  }
  if (o === 0) {
    var i = r.length === 0 && a !== null;
    if (i) {
      var d = (
        /** @type {Element} */
        a
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      rc(f), f.append(d), e.items.clear();
    }
    Xr(e, t, !i);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Xr(e, t, a = !0) {
  var r;
  if (e.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const o of e.pending.values())
      for (const c of o)
        r.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var l = t[s];
    if (r?.has(l)) {
      l.f |= pn;
      const o = document.createDocumentFragment();
      ds(l, o);
    } else
      Kt(t[s], a);
  }
}
var qs;
function Ue(e, t, a, r, s, l = null) {
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & wl) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Rn());
  }
  var f = null, b = /* @__PURE__ */ ss(() => {
    var I = a();
    return (
      /** @type {V[]} */
      as(I) ? I : I == null ? [] : br(I)
    );
  }), g, h = /* @__PURE__ */ new Map(), k = !0;
  function x(I) {
    (E.effect.f & Yt) === 0 && (E.pending.delete(I), E.fallback = f, Mc(E, g, o, t, r), f !== null && (g.length === 0 ? (f.f & pn) === 0 ? fr(f) : (f.f ^= pn, Ia(f, null, o)) : ta(f, () => {
      f = null;
    })));
  }
  function _(I) {
    E.pending.delete(I);
  }
  var y = Ja(() => {
    g = /** @type {V[]} */
    n(b);
    for (var I = g.length, R = /* @__PURE__ */ new Set(), j = (
      /** @type {Batch} */
      De
    ), X = ql(), ee = 0; ee < I; ee += 1) {
      var ne = g[ee], F = r(ne, ee), P = k ? null : c.get(F);
      P ? (P.v && Sa(P.v, ne), P.i && Sa(P.i, ee), X && j.unskip_effect(P.e)) : (P = Tc(
        c,
        k ? o : qs ??= Rn(),
        ne,
        F,
        ee,
        s,
        t,
        a
      ), k || (P.e.f |= pn), c.set(F, P)), R.add(F);
    }
    if (I === 0 && l && !f && (k ? f = Jt(() => l(o)) : (f = Jt(() => l(qs ??= Rn())), f.f |= pn)), I > R.size && oi(), !k)
      if (h.set(j, R), X) {
        for (const [q, D] of c)
          R.has(q) || j.skip_effect(D.e);
        j.oncommit(x), j.ondiscard(_);
      } else
        x(j);
    n(b);
  }), E = { effect: y, items: c, pending: h, outrogroups: null, fallback: f };
  k = !1;
}
function Ca(e) {
  for (; e !== null && (e.f & $t) === 0; )
    e = e.next;
  return e;
}
function Mc(e, t, a, r, s) {
  var l = (r & mi) !== 0, o = t.length, c = e.items, i = Ca(e.effect.first), d, f = null, b, g = [], h = [], k, x, _, y;
  if (l)
    for (y = 0; y < o; y += 1)
      k = t[y], x = s(k, y), _ = /** @type {EachItem} */
      c.get(x).e, (_.f & pn) === 0 && (_.nodes?.a?.measure(), (b ??= /* @__PURE__ */ new Set()).add(_));
  for (y = 0; y < o; y += 1) {
    if (k = t[y], x = s(k, y), _ = /** @type {EachItem} */
    c.get(x).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(_), P.done.delete(_);
    if ((_.f & qt) !== 0 && (fr(_), l && (_.nodes?.a?.unfix(), (b ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & pn) !== 0)
      if (_.f ^= pn, _ === i)
        Ia(_, null, a);
      else {
        var E = f ? f.next : i;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), qn(e, f, _), qn(e, _, E), Ia(_, E, a), f = _, g = [], h = [], i = Ca(f.next);
        continue;
      }
    if (_ !== i) {
      if (d !== void 0 && d.has(_)) {
        if (g.length < h.length) {
          var I = h[0], R;
          f = I.prev;
          var j = g[0], X = g[g.length - 1];
          for (R = 0; R < g.length; R += 1)
            Ia(g[R], I, a);
          for (R = 0; R < h.length; R += 1)
            d.delete(h[R]);
          qn(e, j.prev, X.next), qn(e, f, j), qn(e, X, I), i = I, f = X, y -= 1, g = [], h = [];
        } else
          d.delete(_), Ia(_, i, a), qn(e, _.prev, _.next), qn(e, _, f === null ? e.effect.first : f.next), qn(e, f, _), f = _;
        continue;
      }
      for (g = [], h = []; i !== null && i !== _; )
        (d ??= /* @__PURE__ */ new Set()).add(i), h.push(i), i = Ca(i.next);
      if (i === null)
        continue;
    }
    (_.f & pn) === 0 && g.push(_), f = _, i = Ca(_.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Xr(e, br(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var ee = [];
    if (d !== void 0)
      for (_ of d)
        (_.f & qt) === 0 && ee.push(_);
    for (; i !== null; )
      (i.f & qt) === 0 && i !== e.fallback && ee.push(i), i = Ca(i.next);
    var ne = ee.length;
    if (ne > 0) {
      var F = (r & wl) !== 0 && o === 0 ? a : null;
      if (l) {
        for (y = 0; y < ne; y += 1)
          ee[y].nodes?.a?.measure();
        for (y = 0; y < ne; y += 1)
          ee[y].nodes?.a?.fix();
      }
      Ec(e, ee, F);
    }
  }
  l && ln(() => {
    if (b !== void 0)
      for (_ of b)
        _.nodes?.a?.apply();
  });
}
function Tc(e, t, a, r, s, l, o, c) {
  var i = (o & _i) !== 0 ? (o & wi) === 0 ? /* @__PURE__ */ $i(a, !1, !1) : ra(a) : null, d = (o & bi) !== 0 ? ra(s) : null;
  return {
    v: i,
    i: d,
    e: Jt(() => (l(t, i ?? a, d ?? s, c), () => {
      e.delete(r);
    }))
  };
}
function Ia(e, t, a) {
  if (e.nodes)
    for (var r = e.nodes.start, s = e.nodes.end, l = t && (t.f & pn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Va(r)
      );
      if (l.before(r), r === s)
        return;
      r = o;
    }
}
function qn(e, t, a) {
  t === null ? e.effect.first = a : t.next = a, a === null ? e.effect.last = t : a.prev = t;
}
function vs(e, t, ...a) {
  var r = new fs(e);
  Ja(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((l) => s(l, ...a)));
  }, Kn);
}
const Ac = () => performance.now(), En = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ac(),
  tasks: /* @__PURE__ */ new Set()
};
function no() {
  const e = En.now();
  En.tasks.forEach((t) => {
    t.c(e) || (En.tasks.delete(t), t.f());
  }), En.tasks.size !== 0 && En.tick(no);
}
function Rc(e) {
  let t;
  return En.tasks.size === 0 && En.tick(no), {
    promise: new Promise((a) => {
      En.tasks.add(t = { c: e, f: a });
    }),
    abort() {
      En.tasks.delete(t);
    }
  };
}
function er(e, t) {
  mn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Pc(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Bs(e) {
  const t = {}, a = e.split(";");
  for (const r of a) {
    const [s, l] = r.split(":");
    if (!s || l === void 0) break;
    const o = Pc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Cc = (e) => e;
function hr(e, t, a, r) {
  var s = (e & Ei) !== 0, l = (e & Mi) !== 0, o = s && l, c = (e & Ti) !== 0, i = o ? "both" : s ? "in" : "out", d, f = t.inert, b = t.style.overflow, g, h;
  function k() {
    return mn(() => d ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var x = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || g?.abort(), g = Jr(
        t,
        k(),
        h,
        1,
        () => {
          er(t, "introstart");
        },
        () => {
          er(t, "introend"), g?.abort(), g = d = void 0, t.style.overflow = b;
        }
      );
    },
    out(I) {
      if (!l) {
        I?.(), d = void 0;
        return;
      }
      t.inert = !0, h = Jr(
        t,
        k(),
        g,
        0,
        () => {
          er(t, "outrostart");
        },
        () => {
          er(t, "outroend"), I?.();
        }
      );
    },
    stop: () => {
      g?.abort(), h?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Be
  );
  if ((_.nodes.t ??= []).push(x), s && Vr) {
    var y = c;
    if (!y) {
      for (var E = (
        /** @type {Effect | null} */
        _.parent
      ); E && (E.f & Kn) !== 0; )
        for (; (E = E.parent) && (E.f & Qt) === 0; )
          ;
      y = !E || (E.f & sa) !== 0;
    }
    y && Ra(() => {
      Ft(() => x.in());
    });
  }
}
function Jr(e, t, a, r, s, l) {
  var o = r === 1;
  if (Qo(t)) {
    var c, i = !1;
    return ln(() => {
      if (!i) {
        var y = t({ direction: o ? "in" : "out" });
        c = Jr(e, y, a, r, s, l);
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
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: hn,
      deactivate: hn,
      reset: hn,
      t: () => r
    };
  const { delay: d = 0, css: f, tick: b, easing: g = Cc } = t;
  var h = [];
  if (o && a === void 0 && (b && b(0, 1), f)) {
    var k = Bs(f(0, 1));
    h.push(k, k);
  }
  var x = () => 1 - r, _ = e.animate(h, { duration: d, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - y, I = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), R = [];
    if (I > 0) {
      var j = !1;
      if (f)
        for (var X = Math.ceil(I / 16.666666666666668), ee = 0; ee <= X; ee += 1) {
          var ne = y + E * g(ee / X), F = Bs(f(ne, 1 - ne));
          R.push(F), j ||= F.overflow === "hidden";
        }
      j && (e.style.overflow = "hidden"), x = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return y + E * g(P / I);
      }, b && Rc(() => {
        if (_.playState !== "running") return !1;
        var P = x();
        return b(P, 1 - P), !0;
      });
    }
    _ = e.animate(R, { duration: I, fill: "forwards" }), _.onfinish = () => {
      x = () => r, b?.(r, 1 - r), l();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = hn);
    },
    deactivate: () => {
      l = hn;
    },
    reset: () => {
      r === 0 && b?.(1, 0);
    },
    t: () => x()
  };
}
function dn(e, t, a) {
  Ra(() => {
    var r = Ft(() => t(e, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function ao(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = ao(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function Oc() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = ao(e)) && (r && (r += " "), r += t);
  return r;
}
function jc(e) {
  return typeof e == "object" ? Oc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Nc(e, t, a) {
  var r = e == null ? "" : "" + e;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var l = s.length, o = 0; (o = r.indexOf(s, o)) >= 0; ) {
          var c = o + l;
          (o === 0 || Hs.includes(r[o - 1])) && (c === r.length || Hs.includes(r[c])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(c + 1) : o = c;
        }
  }
  return r === "" ? null : r;
}
function Ks(e, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (r += " " + s + ": " + l + a);
  }
  return r;
}
function Lc(e, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Ks(r)), s && (a += Ks(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(e);
}
function Re(e, t, a, r, s, l) {
  var o = (
    /** @type {any} */
    e[Br]
  );
  if (o !== a || o === void 0) {
    var c = Nc(a, r, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[Br] = a;
  } else if (l && s !== l)
    for (var i in l) {
      var d = !!l[i];
      (s == null || d !== !!s[i]) && e.classList.toggle(i, d);
    }
  return l;
}
function Ar(e, t = {}, a, r) {
  for (var s in a) {
    var l = a[s];
    t[s] !== l && (a[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, r));
  }
}
function pt(e, t, a, r) {
  var s = (
    /** @type {any} */
    e[Hr]
  );
  if (s !== t) {
    var l = Lc(t, r);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Hr] = t;
  } else r && (Array.isArray(r) ? (Ar(e, a?.[0], r[0]), Ar(e, a?.[1], r[1], "important")) : Ar(e, a, r));
  return r;
}
function za(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!as(t))
      return Ci();
    for (var r of e.options)
      r.selected = t.includes(Ws(r));
    return;
  }
  for (r of e.options) {
    var s = Ws(r);
    if (nc(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (e.selectedIndex = -1);
}
function tr(e) {
  var t = new MutationObserver(() => {
    "__value" in e && za(e, e.__value);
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
  }), Xa(() => {
    t.disconnect();
  });
}
function Ws(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ic = Symbol("is custom element"), zc = Symbol("is html"), Fc = ri ? "progress" : "PROGRESS";
function pa(e, t) {
  var a = hs(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Fc) || (e.value = t ?? "");
}
function Dc(e, t) {
  var a = hs(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ke(e, t, a, r) {
  var s = hs(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[ai] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && qc(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function hs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ml] ??= {
      [Ic]: e.nodeName.includes("-"),
      [zc]: e.namespaceURI === Ri
    }
  );
}
var Ys = /* @__PURE__ */ new Map();
function qc(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Ys.get(t);
  if (a) return a;
  Ys.set(t, a = []);
  for (var r, s = e, l = Element.prototype; l !== s; ) {
    r = Vo(s);
    for (var o in r)
      r[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && a.push(o);
    s = gl(s);
  }
  return a;
}
function ro(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  qi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Rr(e) ? Pr(l) : l, a(l), De !== null && r.add(De), await vr(), l !== (l = t())) {
      var o = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var d = e.value.length;
        o === c && c === i && d > i ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = o, e.selectionEnd = Math.min(c, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Ft(t) == null && e.value && (a(Rr(e) ? Pr(e.value) : e.value), De !== null && r.add(De)), wr(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        De
      );
      if (r.has(l))
        return;
    }
    Rr(e) && s === Pr(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Rr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pr(e) {
  return e === "" ? null : +e;
}
class ps {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #a;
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
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#o().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#a.unobserve(t));
    };
  }
  #o() {
    return this.#a ?? (this.#a = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          ps.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Bc = /* @__PURE__ */ new ps({
  box: "border-box"
});
function Ya(e, t, a) {
  var r = Bc.observe(e, () => a(e[t]));
  Ra(() => (Ft(() => a(e[t])), r));
}
function Cr(e, t) {
  return e === t || e?.[$n] === t;
}
function bn(e = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Nt.r
  ), l = (
    /** @type {Effect} */
    Be
  );
  return Ra(() => {
    var o, c;
    return wr(() => {
      o = c, c = [], Ft(() => {
        Cr(a(...c), e) || (t(e, ...c), o && Cr(a(...o), e) && t(null, ...o));
      });
    }), () => {
      let i = l;
      for (; i !== s && i.parent !== null && i.parent.f & qr; )
        i = i.parent;
      const d = () => {
        c && Cr(a(...c), e) && t(null, ...c);
      }, f = i.teardown;
      i.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Hc(e, t, a = t) {
  var r = e === "x", s = () => mn(() => {
    l = !0, clearTimeout(o), o = setTimeout(c, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, o, c = () => {
    l = !1;
  }, i = !0;
  wr(() => {
    var d = t();
    i ? i = !1 : !l && d != null && (l = !0, clearTimeout(o), scrollTo(window.scrollX, d), o = setTimeout(c, 100));
  }), Ra(s), Xa(() => {
    removeEventListener("scroll", s);
  });
}
function so(e, t) {
  Di(window, ["resize"], () => mn(() => t(window[e])));
}
function ae(e, t, a, r) {
  var s = !0, l = (a & xi) !== 0, o = (a & Si) !== 0, c = (
    /** @type {V} */
    r
  ), i = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => o && s ? (d ??= /* @__PURE__ */ Ka(
    /** @type {() => V} */
    r
  ), n(d)) : (i && (i = !1, c = o ? Ft(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), c);
  let b;
  if (l) {
    var g = $n in e || ni in e;
    b = ma(e, t)?.set ?? (g && t in e ? (R) => e[t] = R : void 0);
  }
  var h, k = !1;
  l ? [h, k] = Ii(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && r !== void 0 && (h = f(), b && (fi(), b(h)));
  var x;
  if (x = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? f() : (i = !0, R);
  }, (a & ki) === 0)
    return x;
  if (b) {
    var _ = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, j) {
        return arguments.length > 0 ? ((!j || _ || k) && b(j ? x() : R), R) : x();
      })
    );
  }
  var y = !1, E = ((a & yi) !== 0 ? Ka : ss)(() => (y = !1, x()));
  l && n(E);
  var I = (
    /** @type {Effect} */
    Be
  );
  return (
    /** @type {() => V} */
    (function(R, j) {
      if (arguments.length > 0) {
        const X = j ? n(E) : l ? Je(R) : R;
        return m(E, X), y = !0, c !== void 0 && (c = X), R;
      }
      return Cn && y || (I.f & Yt) !== 0 ? E.v : n(E);
    })
  );
}
function tn(e) {
  Nt === null && si(), xt(() => {
    const t = Ft(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Kc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Kc);
function Wc(e) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const l of s) t.append(r, String(l));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
async function vn(e, t = {}) {
  const a = await fetch(e + Wc(t));
  if (!a.ok) {
    const r = await a.json().catch(() => ({}));
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  }
  return a.json();
}
async function Un(e, t) {
  const a = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Us(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const it = {
  // --- reads
  photos: (e) => vn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => vn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => vn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => vn("/api/triage/counts", { ...Us(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => vn("/api/triage/files"),
  screen: (e, t = {}) => vn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => vn("/api/triage/tree", { path: e }),
  page: (e, t, a = 500) => vn("/api/triage/page", { ...Us(e), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => vn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Un("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Un("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Un("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Un("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Un("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Un("/api/reveal", { id: e }),
  revealOrigin: (e) => Un("/api/reveal", { origin: e }),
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
  rebuildStatus: () => vn("/api/triage/rebuild")
};
function Yc() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, l = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Uc(e, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => e(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), e(...s);
  }, r;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function Ct(e) {
  let t = Number(e) || 0, a = 0;
  for (; t >= 1e3 && a < Gs.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gs[a]}`;
}
function Ke(e) {
  return (Number(e) || 0).toLocaleString();
}
function Ba(e, t = "long") {
  const [a, r, s] = e.split("-").map(Number);
  return new Date(a, r - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function wn(e, t) {
  let a;
  try {
    a = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Vs = 2e3, Xt = {
  status: () => wn(""),
  drives: () => wn("/drives"),
  shots: () => wn("/shots"),
  pick: () => wn("/pick", {}),
  scan: (e) => wn("/scan", e === void 0 ? {} : { source: e }),
  add: () => wn("/add", {}),
  stop: () => wn("/stop", {}),
  drop: () => wn("/drop", {}),
  choose: async (e, t) => {
    for (let a = 0; a < t.length; a += Vs)
      await wn("/choose", { [e]: t.slice(a, a + Vs) });
  }
}, lo = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Gc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, pr = (e) => Gc[e.hint], oo = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qr = (e) => e ? Ba(e) : "No reliable date";
function Vc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Vn = (e, t, a = t + "s") => `${Ke(e)} ${e === 1 ? t : a}`, Zr = (e, t) => [e && Vn(e, "photo"), t && Vn(t, "video")].filter(Boolean).join(" and ");
var ha = /* @__PURE__ */ A('<li class="svelte-7wjaef"> </li>'), Xc = /* @__PURE__ */ A(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Jc = /* @__PURE__ */ A(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Qc = /* @__PURE__ */ A('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Zc = /* @__PURE__ */ A('<p class="why svelte-7wjaef"> </p>'), $c = /* @__PURE__ */ A('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), eu = /* @__PURE__ */ A('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function tu(e, t) {
  Ze(t, !0);
  const a = /* @__PURE__ */ H(() => t.batch.summary), r = /* @__PURE__ */ H(() => Zr(n(a).photos, n(a).videos)), s = /* @__PURE__ */ H(() => Object.values(n(a).other).reduce((z, Y) => z + Y, 0)), l = /* @__PURE__ */ H(() => Object.keys(n(a).other).slice(0, 6).join(" "));
  var o = eu(), c = u(o), i = u(c), d = v(c, 2), f = u(d);
  {
    var b = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} copied into the library and checked`), [() => Ct(n(a).bytes)]), S(z, Y);
    };
    W(f, (z) => {
      n(a).bytes && z(b);
    });
  }
  var g = v(f, 2);
  {
    var h = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} turned down, and remembered for next time`), [() => Ke(n(a).discarded)]), S(z, Y);
    };
    W(g, (z) => {
      n(a).discarded && z(h);
    });
  }
  var k = v(g, 2);
  {
    var x = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} already in the library`), [() => Vn(n(a).library, "file was", "files were")]), S(z, Y);
    };
    W(k, (z) => {
      n(a).library && z(x);
    });
  }
  var _ = v(k, 2);
  {
    var y = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} you turned down before`), [() => Vn(n(a).turned_down, "file", "files")]), S(z, Y);
    };
    W(_, (z) => {
      n(a).turned_down && z(y);
    });
  }
  var E = v(_, 2);
  {
    var I = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} of another here`), [
        () => Vn(n(a).repeats, "file was a repeat", "files were repeats")
      ]), S(z, Y);
    };
    W(E, (z) => {
      n(a).repeats && z(I);
    });
  }
  var R = v(E, 2);
  {
    var j = (z) => {
      var Y = ha(), V = u(Y);
      N((te) => T(V, `${te ?? ""} (${n(l) ?? ""})`), [
        () => Vn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), S(z, Y);
    };
    W(R, (z) => {
      n(s) && z(j);
    });
  }
  var X = v(d, 2);
  {
    var ee = (z) => {
      var Y = Xc(), V = v(u(Y), 2), te = u(V);
      N(() => T(te, t.batch.source)), S(z, Y);
    }, ne = (z) => {
      var Y = Jc(), V = v(u(Y), 2), te = u(V);
      N(() => T(te, t.batch.source)), S(z, Y);
    }, F = (z) => {
      var Y = $c(), V = ze(Y), te = v(u(V)), ge = v(te), de = u(ge), he = v(ge), oe = v(V, 2), L = u(oe);
      Ue(L, 17, () => n(a).problems, (le) => le.name + le.why, (le, _e) => {
        var U = Qc(), ue = u(U), Se = u(ue), ye = v(ue, 2), ie = u(ye);
        N(() => {
          T(Se, n(_e).name), T(ie, n(_e).why);
        }), S(le, U);
      });
      var re = v(L, 2);
      {
        var $ = (le) => {
          var _e = Zc(), U = u(_e);
          N((ue) => T(U, `and ${ue ?? ""} more`), [
            () => Ke(n(a).problem_count - n(a).problems.length)
          ]), S(le, _e);
        };
        W(re, (le) => {
          n(a).problem_count > n(a).problems.length && le($);
        });
      }
      N(
        (le) => {
          T(te, ` ${le ?? ""} in `), T(de, t.batch.source), T(he, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Vn(n(a).problem_count, "file")]
      ), S(z, Y);
    };
    W(X, (z) => {
      n(a).complete ? z(ee) : n(a).checked ? z(F, -1) : z(ne, 1);
    });
  }
  var P = v(X, 2), q = u(P), D = v(q, 2);
  N(() => T(i, n(r) ? `${n(r)} added` : "Nothing new was added")), Q("click", q, function(...z) {
    t.onread?.apply(this, z);
  }), Q("click", D, function(...z) {
    t.onread?.apply(this, z);
  }), S(e, o), $e();
}
rt(["click"]);
const $r = "http://www.w3.org/2000/svg", Xn = {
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
}, Mn = {
  ...Xn,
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
}, nu = [
  { dark: "tint", light: "tintLight", base: Xn },
  { dark: "sheet", light: "sheetLight", base: Mn },
  { dark: "control", light: "controlLight", base: Mn },
  { dark: "ink", light: "inkLight", base: Mn },
  { dark: "tally", light: "tallyLight", base: Mn },
  { dark: "tallyInk", light: "tallyInkLight", base: Mn }
], es = /* @__PURE__ */ new Set();
let sn = { ...Mn };
function au() {
  return sn;
}
function Or(e) {
  sn = lu(e), gs();
  for (const t of es) t(sn);
  return sn;
}
function ru(e) {
  return es.add(e), () => es.delete(e);
}
function Fa(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function su(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Rt(Fa(e.r, t.r), 0, 255),
    g: Rt(Fa(e.g, t.g), 0, 255),
    b: Rt(Fa(e.b, t.b), 0, 255),
    a: Rt(Fa(e.a, t.a), 0, 1)
  };
}
function lu(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(Mn))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = su(t[r], s) : a[r] = Fa(t[r], s);
  return a;
}
function Gt({ r: e, g: t, b: a, a: r }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(a)}, ${dt(r, 3)})`;
}
function dt(e, t = 2) {
  const a = 10 ** t;
  return Math.round(e * a) / a;
}
function Js(e, t) {
  const a = 0.4 + Rt(e, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Rt(t, 0, 100) / 100) };
}
function Qs(e, t) {
  const a = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Rt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Rt(l ** (0.1 + Rt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ou = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function iu(e, t, a) {
  const r = Rt(a.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(a.shapeRadius, s, l), c = s - o, i = l - o, d = 8, f = [];
  for (let h = 0; h <= d; h++) {
    const k = h / d * (Math.PI / 2);
    f.push([o * Math.cos(k) ** (2 / r), o * Math.sin(k) ** (2 / r)]);
  }
  const b = [], g = (h, k, x, _) => {
    let y = Math.atan2(h, -k);
    y < 0 && (y += Math.PI * 2);
    let E = Math.atan2(_, x);
    E < 0 && (E += Math.PI * 2);
    const I = dt(Qs(E, a), 3);
    b.push(`rgba(255, 255, 255, ${I}) ${dt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -l, 0, 1);
  for (const [h, k, x] of ou)
    for (let _ = 0; _ <= d; _++) {
      const [y, E] = f[x ? d - _ : _];
      g(h * (c + y), k * (i + E), h * y ** (r - 1), -k * E ** (r - 1));
    }
  return b.push(`rgba(255, 255, 255, ${dt(Qs(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${b.join(", ")})`;
}
function gs() {
  const e = sn, t = document.documentElement.style, a = Js(e.refFresnelRange, e.refFresnelHardness), r = Js(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${dt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${dt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Gt(e.tint)), t.setProperty("--glass-tint-light", Gt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Gt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Gt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Gt(e.control)), t.setProperty("--glass-ctl-light", Gt(e.controlLight)), t.setProperty("--glass-text-dark", Gt(e.ink)), t.setProperty("--glass-text-light", Gt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Gt(e.tally)), t.setProperty("--glass-tint-tally-light", Gt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Gt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Gt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${dt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${dt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${dt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${dt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${dt(e.shadowX)}px ${dt(-e.shadowY)}px ${dt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(dt(Rt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${dt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(dt(Math.log2(Rt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${dt(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${dt(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${dt(Rt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${dt(r.width)}px`), t.setProperty("--glass-glare-blur", `${dt(r.blur)}px`);
}
function Rt(e, t, a) {
  return e < t ? t : e > a ? a : e;
}
function cu(e, t, a, r, s, l) {
  const o = Math.abs(e) - a + s, c = Math.abs(t) - r + s, i = Math.max(o, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + f - s;
}
function uu(e, t, a) {
  const r = e / 2, s = t / 2, l = Rt(a.shapeRoundness, 2, 7), o = Math.min(a.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, a.refFactor), d = (g, h) => cu(g - r, h - s, r, s, o, l), f = 256, b = new Float32Array(f + 1);
  for (let g = 0; g <= f; g++) {
    const h = 1 - g / f, k = Math.asin(Rt(h * h, 0, 1)), x = Math.asin(Rt(Math.sin(k) / i, 0, 1));
    b[g] = Math.tan(k - x) * c;
  }
  return (g, h) => {
    const k = -d(g, h);
    if (k < 0 || k >= c) return null;
    const x = b[Math.round(k / c * f)];
    if (x === 0) return null;
    const _ = 0.75, y = d(g + _, h) - d(g - _, h), E = d(g, h + _) - d(g, h - _), I = Math.hypot(y, E);
    if (I === 0) return null;
    const R = -x / I;
    return { dx: y * R, dy: E * R };
  };
}
function du(e, t, a) {
  const r = document.createElement("canvas");
  r.width = e, r.height = t;
  const s = r.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let g = 0; g < t; g++)
    for (let h = 0; h < e; h++) {
      const k = a(h + 0.5, g + 0.5);
      if (!k) continue;
      const x = g * e + h;
      i[x] = k.dx, d[x] = k.dy;
      const _ = Math.hypot(k.dx, k.dy);
      _ > f && (f = _);
    }
  const b = f > 0 ? 127 / f : 0;
  for (let g = 0; g < c; g++) {
    const h = g * 4;
    o[h] = 128 + Rt(Math.round(i[g] * b), -127, 127), o[h + 1] = 128 + Rt(Math.round(d[g] * b), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: r.toDataURL(), scale: f * 2 };
}
const jr = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Nr(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
let Oa = null, fu = 0;
function vu() {
  if (Oa) return Oa;
  const e = document.createElementNS($r, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Oa = document.createElementNS($r, "defs"), e.appendChild(Oa), document.body.appendChild(e), Oa;
}
function fn(e) {
  const t = `glass-refract-${++fu}`, a = document.createElementNS($r, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), vu().appendChild(a);
  let r = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", sn.blurEdge ? "" : d), e.style.setProperty("--glass-post", sn.blurEdge ? d : "");
  }
  function b() {
    const y = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return y.endsWith("px") ? { ...sn, shapeRadius: Number.parseFloat(y) } : sn;
  }
  function g() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", iu(r, s, b()));
  }
  function h() {
    if (r < 2 || s < 2) return;
    const y = b(), E = du(r, s, uu(r, s, y)), I = y.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Nr(E.scale * (1 + I), jr[0], "r") + Nr(E.scale, jr[1], "g") + Nr(E.scale * (1 - I), jr[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), i = c.map((R) => sn[R]).join(" ");
  }
  function k() {
    o || (o = requestAnimationFrame(() => {
      o = 0, h();
    }));
  }
  const x = new ResizeObserver(([y]) => {
    const E = y.borderBoxSize?.[0], I = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(y.contentRect.width), h: Math.round(y.contentRect.height) };
    I.w === r && I.h === s || (r = I.w, s = I.h, g(), k());
  });
  x.observe(e);
  const _ = ru(() => {
    g(), c.map((y) => sn[y]).join(" ") !== i ? k() : f();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), _(), x.disconnect(), a.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const hu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function io(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), a = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const l = ja(s), o = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [i, d] = hu[e.key] ?? [];
    if (!i) return;
    const f = t.closest("[data-row]");
    if (f && i === "x") c = ja(f)[ja(f).indexOf(t) + d];
    else if (f) {
      const b = ja(f);
      c = l[l.indexOf(d > 0 ? b[b.length - 1] : b[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + d];
    else {
      const b = [...a.querySelectorAll("[data-col]")], g = b[b.indexOf(s) + d], h = g ? ja(g) : [];
      c = h.find((k) => k.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function ja(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function gr(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var pu = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), gu = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function co(e, t) {
  Ze(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(0);
  xt(() => {
    m(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), m(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), tn(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function c(f) {
    r()(), f.run();
  }
  var i = gu();
  jt("pointerdown", Dt, (f) => n(s) && !n(s).contains(f.target) && r()()), jt("scroll", Dt, () => r()()), jt("blur", Dt, () => r()()), jt("keydown", Dt, (f) => (f.key === "Escape" || f.key === "Tab") && r()());
  let d;
  Ue(i, 21, a, (f) => f.label, (f, b) => {
    var g = pu(), h = u(g), k = u(h);
    N(() => T(k, n(b).label)), Q("click", g, () => c(n(b))), S(f, g);
  }), bn(i, (f) => m(s, f), () => n(s)), dn(i, (f) => fn?.(f)), N(() => d = pt(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...f) {
    io?.apply(this, f);
  }), Q("contextmenu", i, (f) => f.preventDefault()), hr(1, i, () => gr, () => ({ duration: 140 })), hr(2, i, () => gr, () => ({ duration: 90 })), S(e, i), $e();
}
rt(["keydown", "contextmenu", "click"]);
var _u = /* @__PURE__ */ A('<button class="menu">Back</button>'), bu = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Lr(e, t) {
  Ze(t, !0);
  let a = ae(t, "back", 3, !0), r = /* @__PURE__ */ J(void 0);
  xt(() => n(r).showModal());
  var s = bu(), l = u(s), o = u(l), c = v(l, 2);
  vs(c, () => t.children);
  var i = v(c, 2), d = u(i);
  {
    var f = (h) => {
      var k = _u();
      Q("click", k, function(...x) {
        t.onno?.apply(this, x);
      }), S(h, k);
    };
    W(d, (h) => {
      a() && h(f);
    });
  }
  var b = v(d, 2), g = u(b);
  dn(s, (h) => fn?.(h)), bn(s, (h) => m(r, h), () => n(r)), N(() => {
    T(o, t.title), T(g, t.yes);
  }), jt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", b, function(...h) {
    t.onyes?.apply(this, h);
  }), S(e, s), $e();
}
rt(["keydown", "click"]);
const Gn = 236, mu = 300, _r = 6, ga = 8, uo = 12, wu = 38, Zs = 58, fo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function yu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: oo(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((l) => l.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function ku(e, t) {
  const a = [];
  let r = 0, s = [];
  const l = () => {
    s.length && (r = $s(a, s, r, t)), s = [];
  }, o = yu(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((f) => f.day === c), d = i.flatMap((f) => f.items.flatMap((b) => b.index ?? []));
    a.push({ day: c, top: r, height: Zs, indices: d }), r += Zs;
    for (const f of i) {
      const b = { unit: f, items: f.items, first: !0 };
      if (_a([b], t) < Gn * 0.8) {
        l();
        let k = [], x = !0;
        for (const _ of f.items)
          k.push(_), _a([{ unit: f, items: k }], t) <= Gn && (r = $s(a, [{ unit: f, items: k, first: x }], r, t), k = [], x = !1);
        k.length && (s = [{ unit: f, items: k, first: x }]), l();
        continue;
      }
      const g = _a(s, t), h = _a([...s, b], t);
      s.length && h < Gn && Gn / h > g / Gn && l(), s.push(b), _a(s, t) <= Gn && l();
    }
    l();
  }
  return { rows: a, height: r };
}
const Zn = (e) => e.unit.items.length > 1;
function vo(e, t) {
  return Zn(e) || Zn(t) ? uo : _r;
}
function _a(e, t) {
  let a = t, r = 0;
  return e.forEach((s, l) => {
    a -= _r * (s.items.length - 1) + (Zn(s) ? ga * 2 : 0), l && (a -= vo(e[l - 1], s));
    for (const o of s.items) r += fo(o);
  }), r ? a / r : 1 / 0;
}
function $s(e, t, a, r) {
  const s = _a(t, r), l = s <= mu ? s : Gn, o = Math.round(l), c = t.some(Zn), i = c ? t.some((h) => Zn(h) && h.first) ? wu : ga : 0, d = [], f = [];
  let b = 0;
  t.forEach((h, k) => {
    k && (b += vo(t[k - 1], h));
    const x = Math.round(b);
    if (Zn(h) && (b += ga), h.items.forEach((_, y) => {
      y && (b += _r);
      const E = Math.round(b);
      b += fo(_) * l, d.push({ index: _.index, twin: _.twin, x: E, y: i, w: Math.round(b) - E, h: o });
    }), Zn(h)) {
      b += ga;
      const { g: _, size: y } = h.unit;
      f.push({ g: _, size: y, x, w: Math.round(b) - x, h: i + o + ga, label: h.first });
    }
  });
  const g = i + o + (c ? ga : 0);
  return e.push({ top: a, height: g, tiles: d, panels: f }), a + g + (c ? uo : _r);
}
function xu(e, t, a) {
  const r = e.filter((i) => i.tiles).map((i) => i.tiles.filter((d) => d.index !== void 0)).filter((i) => i.length), s = r.findIndex((i) => i.some((d) => d.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const i = r.flat(), d = i.findIndex((f) => f.index === t) + (a === "ArrowRight" ? 1 : -1);
    return i[d]?.index ?? t;
  }
  const l = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const o = r[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return l.reduce(
    (i, d) => Math.abs(c(d) - c(o)) < Math.abs(c(i) - c(o)) ? d : i
  ).index;
}
function el(e) {
  return e.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const ts = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, a) => !e.old && !a[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function ho(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) t.set(a.g, [...t.get(a.g) ?? [], a]);
  return t;
}
const tl = (e, t, a) => {
  const r = ho(t);
  return t.filter((s) => ts[e].has(s, r, a));
};
function po(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, l = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, c = (a >> 18 & 31) / 31, i = a >> 23, d = (r >> 3 & 63) / 63, f = (r >> 9 & 63) / 63, b = r >> 15, g = Math.max(3, b ? i ? 5 : 7 : r & 7), h = Math.max(3, b ? r & 7 : i ? 5 : 7);
    let k = i ? 6 : 5, x = 0;
    const _ = (D, z, Y) => {
      const V = [];
      for (let te = 0; te < z; te++)
        for (let ge = te ? 0 : 1; ge * z < D * (z - te); ge++) {
          const de = t[k + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          V.push((de / 7.5 - 1) * Y);
        }
      return V;
    }, y = _(g, h, c), E = _(3, 3, d * 1.25), I = _(3, 3, f * 1.25), R = g / h, j = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), X = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), ee = document.createElement("canvas");
    ee.width = j, ee.height = X;
    const ne = ee.getContext("2d", { willReadFrequently: !0 }), F = ne.createImageData(j, X), P = [], q = [];
    for (let D = 0, z = 0; D < X; D++)
      for (let Y = 0; Y < j; Y++, z += 4) {
        let V = s, te = l, ge = o;
        for (let L = 0; L < g; L++) P[L] = Math.cos(Math.PI / j * (Y + 0.5) * L);
        for (let L = 0; L < h; L++) q[L] = Math.cos(Math.PI / X * (D + 0.5) * L);
        for (let L = 0, re = 0; L < h; L++)
          for (let $ = L ? 0 : 1; $ * h < g * (h - L); $++, re++)
            V += y[re] * P[$] * q[L] * 2;
        for (let L = 0, re = 0; L < 3; L++)
          for (let $ = L ? 0 : 1; $ < 3 - L; $++, re++) {
            const le = P[$] * q[L] * 2;
            te += E[re] * le, ge += I[re] * le;
          }
        const de = V - 2 / 3 * te, he = (3 * V - de + ge) / 2, oe = he - ge;
        F.data[z] = Math.max(0, Math.min(255, Math.round(255 * he))), F.data[z + 1] = Math.max(0, Math.min(255, Math.round(255 * oe))), F.data[z + 2] = Math.max(0, Math.min(255, Math.round(255 * de))), F.data[z + 3] = 255;
      }
    return ne.putImageData(F, 0, 0), ee.toDataURL();
  } catch {
    return null;
  }
}
var Su = /* @__PURE__ */ A("<span> </span>"), Eu = /* @__PURE__ */ A('<span class="gone svelte-1q5l86f"> </span>'), Mu = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Tu(e, t) {
  Ze(t, !0);
  const a = /* @__PURE__ */ H(() => [
    t.best && "Best",
    pr(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Mu();
  let s, l;
  var o = u(r), c = u(o), i = v(o, 2);
  Ue(i, 20, () => n(a), (h) => h, (h, k) => {
    var x = Su();
    let _;
    var y = u(x);
    N(
      (E) => {
        _ = Re(x, 1, "svelte-1q5l86f", null, _, E), T(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === pr(t.shot) })
      ]
    ), S(h, x);
  });
  var d = v(i, 2);
  {
    var f = (h) => {
      var k = Eu(), x = u(k);
      N(() => T(x, t.shot.old ? "Turned down before" : "Discarded")), S(h, k);
    };
    W(d, (h) => {
      t.kept || h(f);
    });
  }
  var b = v(d, 2), g = u(b);
  N(
    (h, k) => {
      s = Re(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ke(r, "data-shot", t.shot.s), l = pt(r, "", l, h), ke(o, "aria-label", t.shot.files[0]), ke(c, "src", k), ke(b, "title", t.kept ? "Discard (X)" : "Keep (K)"), T(g, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${po(t.shot.th)})` : null
      }),
      () => lo(t.shot)
    ]
  ), Q("contextmenu", r, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", o, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", b, function(...h) {
    t.onflip?.apply(this, h);
  }), S(e, r), $e();
}
rt(["contextmenu", "click"]);
const go = "photos.theme", _o = "dark";
function bo() {
  return document.documentElement.dataset.theme === "light" ? "light" : _o;
}
function Au() {
  const e = localStorage.getItem(go), t = e === "dark" || e === "light" ? e : _o;
  return document.documentElement.dataset.theme = t, t;
}
function mo(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(go, e), e;
}
var Ru = /* @__PURE__ */ to('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Pu = /* @__PURE__ */ to('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Cu = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ns(e, t) {
  Ze(t, !0);
  let a = /* @__PURE__ */ J(Je(bo()));
  const r = /* @__PURE__ */ H(() => n(a) === "dark" ? "White background" : "Black background");
  var s = Cu(), l = u(s), o = u(l);
  {
    var c = (d) => {
      var f = Ru();
      S(d, f);
    }, i = (d) => {
      var f = Pu();
      S(d, f);
    };
    W(o, (d) => {
      n(a) === "dark" ? d(c) : d(i, -1);
    });
  }
  N(() => {
    ke(s, "title", n(r)), ke(s, "aria-label", n(r));
  }), Q("click", s, () => m(a, mo(n(a) === "dark" ? "light" : "dark"), !0)), S(e, s), $e();
}
rt(["click"]);
var Ou = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), ju = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function wo(e, t) {
  Ze(t, !0);
  let a = ae(t, "children", 3, void 0), r = ae(t, "wide", 3, !1), s = ae(t, "height", 15, 0);
  var l = ju();
  let o;
  var c = u(l), i = u(c), d = u(i), f = v(i, 2), b = u(f);
  {
    var g = (_) => {
      var y = An(), E = ze(y);
      vs(E, a), S(_, y);
    }, h = (_) => {
      var y = Ou();
      S(_, y);
    };
    W(b, (_) => {
      a() ? _(g) : _(h, -1);
    });
  }
  var k = v(f, 2), x = u(k);
  ns(x, {}), dn(c, (_) => fn?.(_)), Ra(() => Ya(c, "clientHeight", s)), N(() => o = Re(l, 1, "topbar svelte-1i8pk67", null, o, { wide: r() })), Q("click", d, () => location.assign("/")), S(e, l), $e();
}
rt(["click"]);
var Nu = /* @__PURE__ */ A("<span> </span>"), Lu = /* @__PURE__ */ A('<span class="tag hint svelte-nogjv9"> </span>'), Iu = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-nogjv9"/>'), zu = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Fu = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Du = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), qu = /* @__PURE__ */ A('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Bu = /* @__PURE__ */ A('<link rel="preload" as="image"/>'), Hu = /* @__PURE__ */ A('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Ku(e, t) {
  Ze(t, !0);
  const a = /* @__PURE__ */ H(() => t.members[t.index]), r = /* @__PURE__ */ H(() => t.members.map((ie, pe) => ({ item: ie, at: pe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ H(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  xt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var o = Hu(), c = u(o), i = u(c), d = u(i), f = u(d), b = v(d, 2), g = u(b), h = v(i, 2);
  {
    var k = (ie) => {
      var pe = Nu();
      let be;
      var Me = u(pe);
      N(() => {
        be = Re(pe, 1, "tag svelte-nogjv9", null, be, { best: t.best }), T(Me, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), S(ie, pe);
    };
    W(h, (ie) => {
      t.groupSize > 1 && ie(k);
    });
  }
  var x = v(h, 2);
  {
    var _ = (ie) => {
      var pe = Lu(), be = u(pe);
      N((Me) => T(be, Me), [() => pr(n(a))]), S(ie, pe);
    }, y = /* @__PURE__ */ H(() => pr(n(a)));
    W(x, (ie) => {
      n(y) && ie(_);
    });
  }
  var E = v(x, 4), I = u(E), R = v(E, 2), j = v(c, 2);
  let X;
  var ee = u(j), ne = v(ee, 2);
  let F;
  var P = u(ne);
  Sc(P, () => n(a).s, (ie) => {
    var pe = Iu();
    N((be) => ke(pe, "src", be), [() => Xs(n(a))]), S(ie, pe);
  });
  var q = v(P, 2);
  {
    var D = (ie) => {
      var pe = zu();
      S(ie, pe);
    };
    W(q, (ie) => {
      n(a).twin && ie(D);
    });
  }
  var z = v(ne, 2);
  {
    var Y = (ie) => {
      var pe = Fu(), be = u(pe), Me = v(be, 2), Ae = u(Me);
      N(
        (et) => {
          ke(be, "src", `/d/${n(a).twin.s ?? ""}.webp`), T(Ae, `Already in your library${et ?? ""}`);
        },
        [
          () => n(a).twin.t ? `, ${Qr(n(a).twin.t.slice(0, 10))}` : ""
        ]
      ), S(ie, pe);
    };
    W(z, (ie) => {
      n(a).twin && ie(Y);
    });
  }
  var V = v(z, 2), te = v(j, 2), ge = u(te);
  Ue(ge, 21, () => n(r), ({ item: ie, at: pe }) => ie.s, (ie, pe) => {
    let be = () => n(pe).item, Me = () => n(pe).at;
    var Ae = Du();
    let et;
    var je = u(Ae);
    N(
      (we) => {
        et = Re(Ae, 1, "small svelte-nogjv9", null, et, {
          now: Me() === t.index,
          out: !t.kept[be().s],
          linked: Me() > 0 && t.members[Me() - 1].g === be().g
        }), ke(Ae, "aria-label", be().files[0]), ke(je, "src", we);
      },
      [() => lo(be())]
    ), Q("click", Ae, () => t.ongo(Me() - t.index)), S(ie, Ae);
  }), bn(ge, (ie) => m(l, ie), () => n(l));
  var de = v(ge, 2), he = u(de);
  let oe;
  var L = u(he), re = v(he, 2), $ = u(re), le = v($), _e = u(le), U = v(re, 2);
  {
    var ue = (ie) => {
      var pe = qu();
      Q("click", pe, function(...be) {
        t.onbest?.apply(this, be);
      }), S(ie, pe);
    };
    W(U, (ie) => {
      t.groupSize > 1 && ie(ue);
    });
  }
  var Se = v(te, 2);
  {
    var ye = (ie) => {
      var pe = Bu();
      N((be) => ke(pe, "href", be), [() => Xs(n(s))]), S(ie, pe);
    };
    W(Se, (ie) => {
      n(s) && ie(ye);
    });
  }
  N(
    (ie, pe, be, Me) => {
      ke(o, "aria-label", n(a).files[0]), T(f, ie), T(g, `${pe ?? ""}${be ?? ""} · ${Me ?? ""}`), T(I, `${t.index + 1} of ${t.members.length ?? ""}`), X = Re(j, 1, "stage svelte-nogjv9", null, X, { pair: n(a).twin }), ee.disabled = t.index === 0, F = Re(ne, 1, "svelte-nogjv9", null, F, { out: !t.kept[n(a).s] }), V.disabled = !n(s), oe = Re(he, 1, "state svelte-nogjv9", null, oe, { gone: !t.kept[n(a).s] }), T(L, t.kept[n(a).s] ? "Keeping" : "Discarded"), T($, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), T(_e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Qr(oo(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Ct(n(a).bytes)
    ]
  ), Q("click", R, function(...ie) {
    t.onclose?.apply(this, ie);
  }), Q("click", ee, () => t.ongo(-1)), Q("click", V, () => t.ongo(1)), Q("click", re, function(...ie) {
    t.onflip?.apply(this, ie);
  }), S(e, o), $e();
}
rt(["click"]);
var Wu = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Yu = /* @__PURE__ */ A('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Uu = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Gu = /* @__PURE__ */ A('<div class="panel svelte-1bn1j5r"><!></div>'), Vu = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Xu = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ju = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qu = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Zu = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), $u = /* @__PURE__ */ A('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), ed = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), td = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), nd = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ad = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl>'), rd = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function sd(e, t) {
  Ze(t, !0);
  let a = ae(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Je({})), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), f = /* @__PURE__ */ J(0), b = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), g = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), k = /* @__PURE__ */ J([]), x = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), _ = /* @__PURE__ */ J(0), y = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), I = /* @__PURE__ */ J(56);
  const R = /* @__PURE__ */ H(() => ho(n(s))), j = /* @__PURE__ */ H(() => new Set([...n(R).values()].filter((C) => C.length > 1).map((C) => el(C).s))), X = /* @__PURE__ */ H(() => ku(n(d), n(_))), ee = /* @__PURE__ */ H(() => n(X).rows.filter((C) => C.top + C.height > n(y) - r && C.top < n(y) + n(E) + r)), ne = /* @__PURE__ */ H(() => {
    const C = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const K of n(s))
      n(l)[K.s] ? (C.keeping += 1, C.bytes += K.bytes, K.k === "video" && (C.videos += 1)) : K.old || (C.discarding += 1);
    return C;
  }), F = /* @__PURE__ */ H(() => Zr(n(ne).keeping - n(ne).videos, n(ne).videos)), P = /* @__PURE__ */ H(() => Object.keys(ts).map((C) => [C, tl(C, n(s), n(l)).length]));
  async function q() {
    try {
      m(s, (await Xt.shots()).shots), m(l, Object.fromEntries(n(s).map((C) => [C.s, C.keep])), !0), D(n(i)), m(o, !0);
    } catch (C) {
      m(c, C.message, !0);
    }
  }
  tn(q);
  function D(C) {
    m(i, C, !0), m(d, tl(C, n(s), n(l))), m(f, 0), m(b, !1), scrollTo(0, 0);
  }
  let z = Promise.resolve();
  function Y(C) {
    for (const [K, fe] of C) n(l)[K] = fe;
    z = z.then(async () => {
      try {
        for (const K of [!0, !1]) {
          const fe = C.filter((xe) => xe[1] === K).map((xe) => xe[0]);
          fe.length && await Xt.choose(K ? "keep" : "discard", fe);
        }
        m(c, "");
      } catch (K) {
        await q(), m(c, `That was not saved. ${K.message}`);
      }
    });
  }
  function V(C) {
    const K = C.filter(([fe, xe]) => n(l)[fe.s] !== xe).map(([fe, xe]) => [fe.s, xe]);
    return K.length ? (m(k, [
      ...n(k),
      K.map(([fe, xe]) => [fe, !xe])
    ]), Y(K), !0) : !1;
  }
  function te() {
    const C = n(k).at(-1);
    if (!C) return;
    m(k, n(k).slice(0, -1)), Y(C);
    const K = n(d).findIndex((fe) => fe.s === C[0][0]);
    K >= 0 && oe(K);
  }
  const ge = (C, K) => V(n(R).get(C).map((fe) => [fe, K]));
  function de(C) {
    const K = el(n(R).get(C));
    V(n(R).get(C).map((fe) => [fe, fe === K]));
  }
  function he(C) {
    const K = [
      { label: "Open", run: () => m(g, !0) },
      {
        label: n(l)[C.s] ? "Discard" : "Keep",
        run: () => V([[C, !n(l)[C.s]]])
      }
    ];
    return n(R).get(C.g).length < 2 ? K : [
      ...K,
      {
        label: "Keep only the best alike",
        run: () => de(C.g)
      },
      { label: "Keep all alike", run: () => ge(C.g, !0) },
      { label: "Discard all alike", run: () => ge(C.g, !1) }
    ];
  }
  async function oe(C) {
    m(f, Math.min(Math.max(C, 0), n(d).length - 1), !0), m(b, !0), await vr();
    const K = n(X).rows.find((xe) => xe.tiles?.some((Ce) => Ce.index === n(f)));
    if (!K) return;
    const fe = n(I) + 30;
    K.top < scrollY ? scrollTo({ top: K.top - 12 }) : K.top + K.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: K.top + K.height + fe - innerHeight + 90 });
  }
  function L(C) {
    if (n(h) || n(x) || !n(d).length || C.altKey || C.metaKey) return;
    const K = C.key.length === 1 ? C.key.toLowerCase() : C.key, fe = n(d)[n(f)];
    if (C.ctrlKey) {
      if (K !== "z") return;
      te();
    } else if (K.startsWith("Arrow")) {
      if (n(g) && (K === "ArrowUp" || K === "ArrowDown")) return;
      !n(b) && !n(g) ? oe($()) : oe(xu(n(X).rows, n(f), K));
    } else if (K === "Enter" || K === " ") {
      if (C.target.closest?.("button, a") && !n(g)) return;
      m(g, !n(g)), m(b, !0);
    } else if (K === "Escape") m(g, !1);
    else if (K === "?") m(h, "keys");
    else if (K === "u") te();
    else if (K === "a") ge(fe.g, !0);
    else if (K === "b") de(fe.g);
    else if (K === "k") V([[fe, !0]]);
    else if ((K === "x" || K === "Delete") && C.shiftKey) ge(fe.g, !1);
    else if (K === "x" || K === "Delete") {
      const xe = n(l)[fe.s];
      V([[fe, !xe]]), xe && n(g) && oe(n(f) + 1);
    } else return;
    C.preventDefault();
  }
  function re(C) {
    const K = C.filter((fe) => n(d)[fe].k === "video").length;
    return Zr(C.length - K, K);
  }
  function $() {
    return n(X).rows.find((K) => K.tiles?.some((fe) => fe.index !== void 0) && K.top >= scrollY)?.tiles.find((K) => K.index !== void 0).index ?? 0;
  }
  const le = (C) => {
    const K = n(R).get(C.g).some((fe) => fe.twin);
    return C.size === 1 ? "Like one you have" : `${C.size} alike${K ? ", and like one you have" : ""}`;
  };
  var _e = rd();
  jt("keydown", Dt, L);
  var U = ze(_e);
  wo(U, {
    wide: !0,
    get height() {
      return n(I);
    },
    set height(C) {
      m(I, C, !0);
    },
    children: (C, K) => {
      var fe = An(), xe = ze(fe);
      Ue(xe, 17, () => n(P), ([Ce, Oe]) => Ce, (Ce, Oe) => {
        var qe = /* @__PURE__ */ H(() => wa(n(Oe), 2));
        let p = () => n(qe)[0], w = () => n(qe)[1];
        var O = An(), B = ze(O);
        {
          var se = (G) => {
            var ve = Wu();
            let Ee;
            var Ie = u(ve), Ve = v(Ie), Qe = u(Ve);
            N(
              (tt) => {
                Ee = Re(ve, 1, "menu", null, Ee, { on: n(i) === p() }), T(Ie, `${ts[p()].label ?? ""} `), T(Qe, tt);
              },
              [() => Ke(w())]
            ), Q("click", ve, () => D(p())), S(G, ve);
          };
          W(B, (G) => {
            (w() || p() === "all" || p() === n(i)) && G(se);
          });
        }
        S(Ce, O);
      }), S(C, fe);
    },
    $$slots: { default: !0 }
  });
  var ue = v(U, 2);
  let Se;
  var ye = u(ue);
  let ie;
  Ue(ye, 21, () => n(ee), (C) => C.top, (C, K) => {
    var fe = An(), xe = ze(fe);
    {
      var Ce = (qe) => {
        var p = Xu();
        let w;
        var O = u(p);
        Ue(O, 17, () => n(K).panels, (se) => se.x, (se, G) => {
          var ve = Gu();
          let Ee;
          var Ie = u(ve);
          {
            var Ve = (Qe) => {
              var tt = Uu(), _t = ze(tt), Ut = u(_t), bt = v(_t, 2);
              {
                var ht = (Lt) => {
                  var Yn = Yu(), la = ze(Yn), jn = v(la, 2), Nn = v(jn, 2);
                  Q("click", la, () => de(n(G).g)), Q("click", jn, () => ge(n(G).g, !0)), Q("click", Nn, () => ge(n(G).g, !1)), S(Lt, Yn);
                };
                W(bt, (Lt) => {
                  n(G).size > 1 && Lt(ht);
                });
              }
              N((Lt) => T(Ut, Lt), [() => le(n(G))]), S(Qe, tt);
            };
            W(Ie, (Qe) => {
              n(G).label && Qe(Ve);
            });
          }
          N(() => Ee = pt(ve, "", Ee, {
            left: `${n(G).x ?? ""}px`,
            width: `${n(G).w ?? ""}px`,
            height: `${n(G).h ?? ""}px`
          })), S(se, ve);
        });
        var B = v(O, 2);
        Ue(B, 17, () => n(K).tiles, (se) => se.twin ? `twin ${se.x}` : n(d)[se.index].s, (se, G) => {
          var ve = An(), Ee = ze(ve);
          {
            var Ie = (Qe) => {
              var tt = Vu();
              let _t;
              var Ut = u(tt);
              N(() => {
                _t = pt(tt, "", _t, {
                  left: `${n(G).x ?? ""}px`,
                  top: `${n(G).y ?? ""}px`,
                  width: `${n(G).w ?? ""}px`,
                  height: `${n(G).h ?? ""}px`
                }), ke(Ut, "src", `/t/${n(G).twin.s ?? ""}.webp`);
              }), S(Qe, tt);
            }, Ve = (Qe) => {
              const tt = /* @__PURE__ */ H(() => n(d)[n(G).index]);
              {
                let _t = /* @__PURE__ */ H(() => n(j).has(n(tt).s)), Ut = /* @__PURE__ */ H(() => n(b) && n(f) === n(G).index);
                Tu(Qe, {
                  get shot() {
                    return n(tt);
                  },
                  get box() {
                    return n(G);
                  },
                  get kept() {
                    return n(l)[n(tt).s];
                  },
                  get best() {
                    return n(_t);
                  },
                  get focused() {
                    return n(Ut);
                  },
                  onopen: () => {
                    m(f, n(G).index, !0), m(g, !0);
                  },
                  onflip: () => V([[n(tt), !n(l)[n(tt).s]]]),
                  onmenu: (bt) => {
                    bt.preventDefault(), m(f, n(G).index, !0), m(x, { x: bt.clientX, y: bt.clientY, shot: n(tt) });
                  }
                });
              }
            };
            W(Ee, (Qe) => {
              n(G).twin ? Qe(Ie) : Qe(Ve, -1);
            });
          }
          S(se, ve);
        }), N(() => w = pt(p, "", w, {
          top: `${n(K).top ?? ""}px`,
          height: `${n(K).height ?? ""}px`
        })), S(qe, p);
      }, Oe = (qe) => {
        var p = Ju();
        let w;
        var O = u(p), B = v(O), se = u(B);
        N(
          (G, ve) => {
            w = pt(p, "", w, { top: `${n(K).top ?? ""}px` }), T(O, `${G ?? ""} `), T(se, ve);
          },
          [
            () => Qr(n(K).day),
            () => re(n(K).indices)
          ]
        ), S(qe, p);
      };
      W(xe, (qe) => {
        n(K).tiles ? qe(Ce) : qe(Oe, -1);
      });
    }
    S(C, fe);
  });
  var pe = v(ye, 2);
  {
    var be = (C) => {
      var K = Qu(), fe = u(K);
      N(() => T(fe, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(C, K);
    };
    W(pe, (C) => {
      n(o) && !n(d).length && C(be);
    });
  }
  var Me = v(ue, 2), Ae = u(Me);
  {
    var et = (C) => {
      var K = Zu(), fe = u(K);
      N(() => T(fe, n(c) || a())), S(C, K);
    };
    W(Ae, (C) => {
      (n(c) || a()) && C(et);
    });
  }
  var je = v(Ae, 2), we = u(je), Ne = v(u(we)), We = u(Ne), Xe = v(Ne, 4);
  let nt;
  var st = u(Xe), vt = v(we, 2), wt = v(vt, 2), Mt = v(wt, 2), ct = v(Mt, 2), ut = u(ct);
  dn(je, (C) => fn?.(C));
  var Pe = v(Me, 2);
  {
    var gt = (C) => {
      {
        let K = /* @__PURE__ */ H(() => he(n(x).shot));
        co(C, {
          get x() {
            return n(x).x;
          },
          get y() {
            return n(x).y;
          },
          get items() {
            return n(K);
          },
          onclose: () => m(x, null)
        });
      }
    };
    W(Pe, (C) => {
      n(x) && C(gt);
    });
  }
  var ce = v(Pe, 2);
  {
    var Te = (C) => {
      {
        let K = /* @__PURE__ */ H(() => n(j).has(n(d)[n(f)].s)), fe = /* @__PURE__ */ H(() => n(R).get(n(d)[n(f)].g).length);
        Ku(C, {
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
            return n(K);
          },
          get groupSize() {
            return n(fe);
          },
          ongo: (xe) => oe(n(f) + xe),
          onflip: () => V([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => de(n(d)[n(f)].g),
          onclose: () => m(g, !1)
        });
      }
    };
    W(ce, (C) => {
      n(g) && n(d)[n(f)] && C(Te);
    });
  }
  var He = v(ce, 2);
  {
    var Ge = (C) => {
      {
        let K = /* @__PURE__ */ H(() => n(F) ? `Add ${n(F)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ H(() => n(F) ? "Add to library" : "Finish");
        Lr(C, {
          get title() {
            return n(K);
          },
          get yes() {
            return n(fe);
          },
          onno: () => m(h, ""),
          onyes: async () => {
            m(h, ""), await z, t.onadd();
          },
          children: (xe, Ce) => {
            var Oe = $u(), qe = u(Oe);
            {
              var p = (G) => {
                var ve = Tn();
                N((Ee) => T(ve, `${Ee ?? ""} will be copied into the library.`), [() => Ct(n(ne).bytes)]), S(G, ve);
              };
              W(qe, (G) => {
                n(F) && G(p);
              });
            }
            var w = v(qe, 2);
            {
              var O = (G) => {
                var ve = Tn();
                N((Ee) => T(ve, `The ${Ee ?? ""} discarded will be remembered as turned down.`), [() => Ke(n(ne).discarding)]), S(G, ve);
              };
              W(w, (G) => {
                n(ne).discarding && G(O);
              });
            }
            var B = v(w, 2), se = u(B);
            N(() => T(se, t.batch.source)), S(xe, Oe);
          },
          $$slots: { default: !0 }
        });
      }
    }, Fe = (C) => {
      Lr(C, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => m(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (K, fe) => {
          var xe = ed();
          S(K, xe);
        },
        $$slots: { default: !0 }
      });
    }, Le = (C) => {
      Lr(C, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => m(h, ""),
        onyes: () => m(h, ""),
        children: (K, fe) => {
          var xe = ad();
          Ue(
            xe,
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
            ([Ce, Oe]) => Ce,
            (Ce, Oe) => {
              var qe = /* @__PURE__ */ H(() => wa(Oe, 2));
              let p = () => n(qe)[0], w = () => n(qe)[1];
              var O = nd(), B = ze(O);
              Ue(B, 20, () => p().split(" "), (ve) => ve, (ve, Ee) => {
                var Ie = td(), Ve = u(Ie);
                N(() => T(Ve, Ee)), S(ve, Ie);
              });
              var se = v(B, 2), G = u(se);
              N(() => T(G, w())), S(Ce, O);
            }
          ), S(K, xe);
        },
        $$slots: { default: !0 }
      });
    };
    W(He, (C) => {
      n(h) === "add" ? C(Ge) : n(h) === "cancel" ? C(Fe, 1) : n(h) === "keys" && C(Le, 2);
    });
  }
  N(
    (C, K) => {
      Se = pt(ue, "", Se, { "padding-top": `${n(I) + 30}px` }), ie = pt(ye, "", ie, { height: `${n(X).height ?? ""}px` }), T(We, C), nt = Re(Xe, 1, "svelte-1bn1j5r", null, nt, { some: n(ne).discarding }), T(st, K), vt.disabled = !n(k).length, ct.disabled = !n(o), T(ut, n(F) ? `Add ${n(F)}` : "Finish");
    },
    [
      () => Ke(n(ne).keeping),
      () => Ke(n(ne).discarding)
    ]
  ), Hc("y", () => n(y), (C) => m(y, C, !0)), so("innerHeight", (C) => m(E, C, !0)), Ya(ye, "clientWidth", (C) => m(_, C)), Q("click", vt, te), Q("click", wt, () => m(h, "keys")), Q("click", Mt, () => m(h, "cancel")), Q("click", ct, () => m(h, "add")), S(e, _e), $e();
}
rt(["click"]);
var ld = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), od = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), id = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), cd = /* @__PURE__ */ A(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function ud(e, t) {
  Ze(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Je([])), l = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
  async function i() {
    m(s, (await Xt.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  tn(() => {
    i();
    const j = setInterval(i, 4e3);
    return () => clearInterval(j);
  });
  async function d() {
    m(l, !0), m(c, "");
    try {
      m(r, (await Xt.pick()).path ?? n(r), !0);
    } catch (j) {
      m(c, j.message, !0);
    } finally {
      m(l, !1);
    }
  }
  async function f(j) {
    m(o, !0), await t.onscan(j), m(o, !1);
  }
  var b = cd(), g = v(u(b), 4);
  Ue(
    g,
    17,
    () => n(s),
    (j) => j.path,
    (j, X) => {
      var ee = ld(), ne = v(u(ee), 2), F = u(ne), P = v(F), q = u(P), D = v(ne, 2), z = u(D);
      N(
        (Y) => {
          ee.disabled = n(o), T(F, `${(n(X).label || "Card") ?? ""} `), T(q, n(X).path), T(z, `${Y ?? ""} on it`);
        },
        [() => Ct(n(X).used)]
      ), Q("click", ee, () => f(n(X).path)), S(j, ee);
    },
    (j) => {
      var X = od();
      S(j, X);
    }
  );
  var h = v(g, 2), k = u(h);
  zi(k);
  var x = v(k, 2), _ = u(x), y = v(x, 2), E = u(y), I = v(h, 2);
  {
    var R = (j) => {
      var X = id(), ee = u(X);
      N(() => T(ee, n(c) || a())), S(j, X);
    };
    W(I, (j) => {
      (n(c) || a()) && j(R);
    });
  }
  N(
    (j) => {
      x.disabled = n(l), T(_, n(l) ? "Choosing…" : "Browse…"), y.disabled = j, T(E, n(o) ? "Starting…" : "Look");
    },
    [() => !n(r).trim() || n(o)]
  ), jt("submit", h, (j) => {
    j.preventDefault(), f(n(r));
  }), ro(k, () => n(r), (j) => m(r, j)), Q("click", x, d), S(e, b), $e();
}
rt(["click"]);
var dd = /* @__PURE__ */ A('<p class="source mono svelte-1p70u5a"> </p>'), fd = /* @__PURE__ */ A("<p>Cancelling…</p>"), vd = /* @__PURE__ */ A('<span class="figures svelte-1p70u5a"> </span>'), hd = /* @__PURE__ */ A('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), pd = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), gd = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), _d = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), bd = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), md = /* @__PURE__ */ A('<button class="svelte-1p70u5a">Cancel this import</button>'), wd = /* @__PURE__ */ A('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), yd = /* @__PURE__ */ A('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), kd = /* @__PURE__ */ A('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function xd(e, t) {
  Ze(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ H(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ H(() => t.batch?.progress ?? null), c = /* @__PURE__ */ H(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ H(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (R) => n(i) ? Ct(R) : Ke(R), f = /* @__PURE__ */ H(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var b = kd(), g = u(b), h = u(g), k = u(h), x = v(h, 2);
  {
    var _ = (R) => {
      var j = dd(), X = u(j);
      N(() => T(X, t.batch.source)), S(R, j);
    };
    W(x, (R) => {
      t.batch && R(_);
    });
  }
  var y = v(g, 2);
  {
    var E = (R) => {
      var j = fd();
      S(R, j);
    }, I = (R) => {
      var j = yd(), X = ze(j);
      Ue(X, 22, () => n(l), (D) => D, (D, z, Y) => {
        var V = pd(), te = ze(V);
        let ge;
        var de = u(te), he = u(de), oe = v(de, 2), L = u(oe), re = v(oe, 2);
        {
          var $ = (U) => {
            var ue = vd(), Se = u(ue);
            N((ye, ie) => T(Se, `${ye ?? ""} of ${ie ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), S(U, ue);
          };
          W(re, (U) => {
            n(Y) === n(c) && n(o).total && U($);
          });
        }
        var le = v(te, 2);
        {
          var _e = (U) => {
            var ue = hd(), Se = ze(ue);
            let ye;
            var ie = u(Se);
            let pe;
            var be = v(Se, 2), Me = u(be);
            N(
              (Ae) => {
                ye = Re(Se, 1, "track svelte-1p70u5a", null, ye, { unknown: n(f) === null }), pe = pt(ie, "", pe, { width: `${(n(f) ?? 0.3) * 100}%` }), T(Me, `${Ae ?? ""} `);
              },
              [() => Vc(n(o).left)]
            ), S(U, ue);
          };
          W(le, (U) => {
            n(Y) === n(c) && t.running && U(_e);
          });
        }
        N(() => {
          ge = Re(te, 1, "svelte-1p70u5a", null, ge, { done: n(Y) < n(c), now: n(Y) === n(c) }), T(he, n(Y) < n(c) ? "✓" : ""), T(L, a[z]);
        }), S(D, V);
      });
      var ee = v(X, 2);
      {
        var ne = (D) => {
          var z = _d(), Y = u(z), V = u(Y), te = u(V), ge = v(V), de = u(ge), he = v(Y, 2);
          Ue(he, 17, () => r, ([oe, L]) => oe, (oe, L) => {
            var re = /* @__PURE__ */ H(() => wa(n(L), 2));
            let $ = () => n(re)[0], le = () => n(re)[1];
            var _e = An(), U = ze(_e);
            {
              var ue = (Se) => {
                var ye = gd(), ie = u(ye), pe = u(ie), be = v(ie), Me = u(be);
                N(
                  (Ae) => {
                    Re(ye, 1, jc($()), "svelte-1p70u5a"), T(pe, Ae), T(Me, le());
                  },
                  [() => Ke(t.batch.counts[$()] ?? 0)]
                ), S(Se, ye);
              };
              W(U, (Se) => {
                (t.batch.counts[$()] || $() === "new") && Se(ue);
              });
            }
            S(oe, _e);
          }), N(
            (oe, L) => {
              T(te, oe), T(de, `found, ${L ?? ""}`);
            },
            [
              () => Ke(t.batch.files),
              () => Ct(t.batch.bytes)
            ]
          ), S(D, z);
        };
        W(ee, (D) => {
          t.batch && !n(s) && t.batch.files && D(ne);
        });
      }
      var F = v(ee, 2);
      {
        var P = (D) => {
          var z = bd(), Y = v(u(z), 2);
          Q("click", Y, function(...V) {
            t.onstop?.apply(this, V);
          }), S(D, z);
        }, q = (D) => {
          var z = wd(), Y = ze(z), V = u(Y), te = v(Y, 2), ge = u(te), de = v(ge, 2);
          {
            var he = (oe) => {
              var L = md();
              Q("click", L, function(...re) {
                t.oncancel?.apply(this, re);
              }), S(oe, L);
            };
            W(de, (oe) => {
              n(s) || oe(he);
            });
          }
          N(() => T(V, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", ge, function(...oe) {
            t.oncontinue?.apply(this, oe);
          }), S(D, z);
        };
        W(F, (D) => {
          t.running ? D(P) : D(q, -1);
        });
      }
      S(R, j);
    };
    W(y, (R) => {
      t.running === "drop" ? R(E) : R(I, -1);
    });
  }
  N(() => T(k, n(s) ? "Adding your photos" : "Looking for new photos")), S(e, b), $e();
}
rt(["click"]);
var Sd = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Ed = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Md = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Td(e, t) {
  Ze(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Je(localStorage.getItem(s)));
  const o = /* @__PURE__ */ H(() => n(a)?.batch ?? null), c = /* @__PURE__ */ H(() => !n(o) || n(o).phase === "done" && n(l) === n(o).created_at ? "start" : n(o).phase);
  async function i() {
    try {
      m(a, await Xt.status(), !0), m(r, "");
    } catch (x) {
      m(r, x.message, !0);
    }
  }
  async function d(x) {
    try {
      await x(), await i();
    } catch (_) {
      await i(), m(r, _.message, !0);
    }
  }
  tn(() => {
    document.title = "Add photos";
    let x = 0;
    const _ = async () => {
      (n(a) === null || n(a).running || !n(r)) && await i(), x = setTimeout(_, n(a)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(x);
  });
  function f() {
    m(l, n(o).created_at, !0), localStorage.setItem(s, n(l));
  }
  var b = An(), g = ze(b);
  {
    var h = (x) => {
      {
        let _ = /* @__PURE__ */ H(() => n(a).error || n(r));
        sd(x, {
          get batch() {
            return n(o);
          },
          onadd: () => d(Xt.add),
          oncancel: () => d(Xt.drop),
          get error() {
            return n(_);
          }
        });
      }
    }, k = (x) => {
      var _ = Md(), y = ze(_);
      wo(y, {});
      var E = v(y, 2), I = u(E);
      {
        var R = (F) => {
          var P = Sd(), q = u(P);
          N(() => T(q, n(r) || "Loading…")), S(F, P);
        }, j = (F) => {
          var P = Ed();
          S(F, P);
        }, X = (F) => {
          {
            let P = /* @__PURE__ */ H(() => n(r) || n(a).error);
            ud(F, {
              onscan: (q) => d(() => Xt.scan(q)),
              get error() {
                return n(P);
              }
            });
          }
        }, ee = (F) => {
          tu(F, {
            get batch() {
              return n(o);
            },
            onread: f
          });
        }, ne = (F) => {
          {
            let P = /* @__PURE__ */ H(() => n(c) === "start" ? null : n(o)), q = /* @__PURE__ */ H(() => n(r) || n(a).error);
            xd(F, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(q);
              },
              onstop: () => d(Xt.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Xt.add() : Xt.scan()),
              oncancel: () => d(Xt.drop)
            });
          }
        };
        W(I, (F) => {
          n(a) === null ? F(R) : n(a).ready ? n(c) === "start" && n(a).running !== "scan" ? F(X, 2) : n(c) === "done" && !n(a).running ? F(ee, 3) : F(ne, -1) : F(j, 1);
        });
      }
      S(x, _);
    };
    W(g, (x) => {
      n(c) === "review" && !n(a).running ? x(h) : x(k, -1);
    });
  }
  S(e, b), $e();
}
const Ta = "G:\\photos", nl = [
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
      value: t ? `${Ta}\\${t}\\${e.key}` : `${Ta}\\${e.key}`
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
function yo(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = Ta.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function _s(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function Ad(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Rd(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function ko(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Rd(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
var Pd = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Cd = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Od = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), jd = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Nd = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Ld = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), Id = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function zd(e, t) {
  Ze(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), l = ae(t, "stale", 3, !1), o = ae(t, "candidate", 3, null), c = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ H(() => a() && o() ? a().candidate_excluded_paths - a().excluded_paths : 0);
  var d = Id(), f = u(d);
  let b;
  var g = v(u(f), 2);
  {
    var h = (F) => {
      var P = Cd(), q = ze(P), D = u(q), z = u(D), Y = v(D, 2), V = u(Y), te = v(Y, 4), ge = u(te), de = v(te, 2), he = u(de), oe = v(q, 2);
      {
        var L = (re) => {
          var $ = Pd(), le = v(u($), 2), _e = u(le), U = v(le, 2), ue = u(U), Se = v(U, 4), ye = u(Se), ie = v(Se, 2), pe = u(ie), be = v(ie, 2), Me = u(be);
          N(
            (Ae, et, je, we, Ne) => {
              T(_e, `kept ${Ae ?? ""}`), T(ue, et), T(ye, `excluded ${je ?? ""}`), T(pe, we), T(Me, `${n(i) >= 0 ? "+" : ""}${Ne ?? ""} excluded`);
            },
            [
              () => Ke(a().candidate_kept_paths),
              () => Ct(a().candidate_kept_bytes),
              () => Ke(a().candidate_excluded_paths),
              () => Ct(a().candidate_excluded_bytes),
              () => Ke(n(i))
            ]
          ), S(re, $);
        };
        W(oe, (re) => {
          o() && re(L);
        });
      }
      N(
        (re, $, le, _e) => {
          T(z, `kept ${re ?? ""}`), T(V, $), T(ge, `excluded ${le ?? ""}`), T(he, _e);
        },
        [
          () => Ke(a().kept_paths),
          () => Ct(a().kept_bytes),
          () => Ke(a().excluded_paths),
          () => Ct(a().excluded_bytes)
        ]
      ), S(F, P);
    }, k = (F) => {
      var P = Od();
      S(F, P);
    };
    W(g, (F) => {
      a() ? F(h) : F(k, -1);
    });
  }
  var x = v(f, 2);
  let _;
  var y = u(x), E = v(u(y), 3), I = u(E), R = v(E, 2);
  {
    var j = (F) => {
      var P = jd();
      S(F, P);
    };
    W(R, (F) => {
      l() && r() && r() !== "loading" && F(j);
    });
  }
  var X = v(y, 2);
  {
    var ee = (F) => {
      var P = Nd(), q = ze(P);
      let D;
      var z = u(q), Y = u(z), V = v(z, 2), te = u(V), ge = v(V, 4), de = u(ge), he = v(ge, 2), oe = u(he), L = v(q, 2), re = u(L);
      N(
        ($, le, _e, U) => {
          D = Re(q, 1, "line svelte-1vgp6n7", null, D, { outdated: l() }), T(Y, `kept ${$ ?? ""}`), T(te, le), T(de, `excluded ${_e ?? ""}`), T(oe, U), T(re, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ke(r().kept_files),
          () => Ct(r().kept_bytes),
          () => Ke(r().excluded_files),
          () => Ct(r().excluded_bytes)
        ]
      ), S(F, P);
    }, ne = (F) => {
      var P = Ld(), q = u(P);
      N(() => T(q, r() === "loading" ? "counting…" : "not counted yet")), S(F, P);
    };
    W(X, (F) => {
      r() && r() !== "loading" ? F(ee) : F(ne, -1);
    });
  }
  N(() => {
    b = Re(f, 1, "block svelte-1vgp6n7", null, b, { busy: c() }), _ = Re(x, 1, "block svelte-1vgp6n7", null, _, { busy: r() === "loading" }), E.disabled = r() === "loading", T(I, r() === "loading" ? "counting…" : "recount");
  }), Q("click", E, function(...F) {
    t.onfiles?.apply(this, F);
  }), S(e, d), $e();
}
rt(["click"]);
let al = "";
var Fd = /* @__PURE__ */ A('<span class="badge"> </span>'), Dd = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), qd = /* @__PURE__ */ A('<button class="link">Clear</button>'), Bd = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Hd = /* @__PURE__ */ A('<span class="n"> </span>'), Kd = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Wd = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Yd = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Ud = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Gd(e, t) {
  Ze(t, !0);
  let a = ae(t, "dimensions", 19, () => []), r = ae(t, "filters", 19, () => ({})), s = ae(t, "photos", 3, null), l = ae(t, "onfilter", 3, () => {
  }), o = ae(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ J(Je(al)), d = /* @__PURE__ */ J("");
  const f = (P) => r()[P] ?? [], b = /* @__PURE__ */ H(() => a().some((P) => f(P.name).length > 0)), g = /* @__PURE__ */ H(() => a().find((P) => P.name === n(i)) ?? a().find((P) => f(P.name).length > 0) ?? a()[0]), h = /* @__PURE__ */ H(() => n(d).trim().toLowerCase().split(/\s+/)), k = /* @__PURE__ */ H(() => (n(g)?.options ?? []).filter((P) => n(h).every((q) => P.label.toLowerCase().includes(q))));
  function x(P) {
    m(i, al = P, !0), m(d, "");
  }
  function _(P) {
    const q = f(n(g).name);
    l()(n(g).name, q.includes(P) ? q.filter((D) => D !== P) : [...q, P]);
  }
  var y = Ud(), E = ze(y), I = u(E);
  Ue(I, 21, a, (P) => P.name, (P, q) => {
    const D = /* @__PURE__ */ H(() => f(n(q).name).length);
    var z = Dd();
    let Y;
    var V = u(z), te = u(V), ge = v(V, 2);
    {
      var de = (he) => {
        var oe = Fd(), L = u(oe);
        N(() => T(L, n(D))), S(he, oe);
      };
      W(ge, (he) => {
        n(D) && he(de);
      });
    }
    N(() => {
      Y = Re(z, 1, "item kind svelte-19tg5h7", null, Y, { here: n(q) === n(g) }), ke(z, "aria-selected", n(q) === n(g)), ke(z, "data-current", n(q) === n(g)), T(te, n(q).title);
    }), Q("click", z, () => x(n(q).name)), S(P, z);
  });
  var R = v(I, 2);
  {
    var j = (P) => {
      var q = Yd(), D = u(q), z = u(D), Y = u(z), V = v(z, 2);
      {
        var te = (L) => {
          var re = qd();
          Q("click", re, () => l()(n(g).name, [])), S(L, re);
        }, ge = /* @__PURE__ */ H(() => f(n(g).name).length);
        W(V, (L) => {
          n(ge) && L(te);
        });
      }
      var de = v(D, 2);
      {
        var he = (L) => {
          var re = Bd();
          N(() => ke(re, "aria-label", `Search ${n(g).title ?? ""}`)), ro(re, () => n(d), ($) => m(d, $)), S(L, re);
        };
        W(de, (L) => {
          n(g).options.length > c && L(he);
        });
      }
      var oe = v(de, 2);
      Ue(
        oe,
        21,
        () => n(k),
        (L) => L.value,
        (L, re) => {
          const $ = /* @__PURE__ */ H(() => f(n(g).name).includes(n(re).value));
          var le = Kd();
          let _e;
          var U = v(u(le), 2), ue = u(U), Se = v(U, 2);
          {
            var ye = (ie) => {
              var pe = Hd(), be = u(pe);
              N((Me) => T(be, Me), [() => Ke(n(re).count)]), S(ie, pe);
            };
            W(Se, (ie) => {
              n(re).count !== null && ie(ye);
            });
          }
          N(() => {
            _e = Re(le, 1, "item", null, _e, { on: n($) }), ke(le, "aria-checked", n($)), ke(le, "title", n(re).label), T(ue, n(re).label);
          }), Q("click", le, () => _(n(re).value)), S(L, le);
        },
        (L) => {
          var re = Wd(), $ = u(re);
          N(() => T($, n(d) ? "No match" : "Nothing here")), S(L, re);
        }
      ), N(() => {
        ke(q, "aria-label", n(g).title), T(Y, n(g).title);
      }), S(P, q);
    };
    W(R, (P) => {
      n(g) && P(j);
    });
  }
  var X = v(E, 2), ee = u(X), ne = u(ee), F = v(ee, 2);
  N(
    (P) => {
      T(ne, P), F.disabled = !n(b);
    },
    [
      () => s() === null ? "" : `${Ke(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", F, () => o()()), S(e, y), $e();
}
rt(["click"]);
var Vd = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ir(e, t) {
  Ze(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  tn(() => {
    const c = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Vd();
  let l;
  var o = u(s);
  vs(o, () => t.children), bn(s, (c) => m(r, c), () => n(r)), dn(s, (c) => fn?.(c)), N(() => {
    ke(s, "aria-label", t.label), l = pt(s, "", l, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    io?.apply(this, c);
  }), hr(1, s, () => gr, () => ({ duration: 180 })), hr(2, s, () => gr, () => ({ duration: 110 })), S(e, s), $e();
}
rt(["keydown"]);
const xo = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], zr = { on: !0, look: bs[0].value, level: null };
function Xd(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...zr };
  }
  return t === null || typeof t != "object" ? { ...zr } : {
    on: t.on !== !1,
    look: bs.some((a) => a.value === t.look) ? t.look : zr.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Jd() {
  return Xd(localStorage.getItem(xo));
}
function rl({ on: e, look: t, level: a }) {
  const r = { on: e, look: t, level: a };
  return localStorage.setItem(xo, JSON.stringify(r)), r;
}
function Qd(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Zd = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), $d = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), ef = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), tf = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), nf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), af = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), rf = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function sf(e, t) {
  Ze(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), l = ae(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ H(() => a()?.levels ?? []), c = /* @__PURE__ */ H(() => t.stacking.level ?? a()?.default);
  let i = /* @__PURE__ */ J(null);
  function d(I) {
    const R = { ...t.stacking, ...I };
    r().photos > 0 ? m(i, R, !0) : l()(R);
  }
  function f(I) {
    I !== n(c) && d({ level: I === a().default ? null : I });
  }
  var b = rf(), g = u(b), h = v(u(g), 2);
  let k;
  var x = v(g, 2);
  {
    var _ = (I) => {
      var R = nf(), j = ze(R), X = v(u(j), 2);
      Ue(X, 21, () => bs, (q) => q.value, (q, D) => {
        var z = Zd();
        let Y;
        var V = u(z), te = v(V);
        N(() => {
          Y = Re(z, 1, "look svelte-qfl0n1", null, Y, { on: t.stacking.look === n(D).value }), ke(z, "aria-checked", t.stacking.look === n(D).value), Re(V, 1, `mini ${n(D).value ?? ""}`, "svelte-qfl0n1"), T(te, ` ${n(D).label ?? ""}`);
        }), Q("click", z, () => l()({ ...t.stacking, look: n(D).value })), S(q, z);
      });
      var ee = v(j, 2);
      {
        var ne = (q) => {
          var D = ef(), z = v(u(D), 2);
          Ue(z, 21, () => n(o), (Y) => Y.value, (Y, V) => {
            var te = $d();
            let ge;
            var de = u(te);
            N(() => {
              ge = Re(te, 1, "segment svelte-qfl0n1", null, ge, { on: n(V).value === n(c) }), ke(te, "aria-checked", n(V).value === n(c)), T(de, n(V).label);
            }), Q("click", te, () => f(n(V).value)), S(Y, te);
          }), S(q, D);
        };
        W(ee, (q) => {
          n(o).length && q(ne);
        });
      }
      var F = v(ee, 2);
      {
        var P = (q) => {
          var D = tf();
          S(q, D);
        };
        W(F, (q) => {
          s() && q(P);
        });
      }
      S(I, R);
    };
    W(x, (I) => {
      t.stacking.on && I(_);
    });
  }
  var y = v(x, 2);
  {
    var E = (I) => {
      var R = af(), j = u(R), X = u(j), ee = v(j, 2), ne = u(ee), F = v(ne, 2);
      N(
        (P) => T(X, `This clears your selection of ${P ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => Ke(r().photos)]
      ), Q("click", ne, () => m(i, null)), Q("click", F, () => {
        const P = n(i);
        m(i, null), l()(P);
      }), S(I, R);
    };
    W(y, (I) => {
      n(i) && I(E);
    });
  }
  N(() => {
    ke(g, "aria-checked", t.stacking.on), k = Re(h, 1, "switch svelte-qfl0n1", null, k, { on: t.stacking.on });
  }), Q("click", g, () => d({ on: !t.stacking.on })), S(e, b), $e();
}
rt(["click"]);
var ll = /* @__PURE__ */ A('<span class="badge"> </span>'), lf = /* @__PURE__ */ A("Filters<!>", 1), of = /* @__PURE__ */ A("Stacks<!>", 1), cf = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), uf = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), df = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ff = /* @__PURE__ */ A('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), vf = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), hf = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), pf = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), gf = /* @__PURE__ */ A('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), _f = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), bf = /* @__PURE__ */ A('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), mf = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function wf(e, t) {
  Ze(t, !0);
  const a = (ce, Te = hn, He) => {
    let Ge = /* @__PURE__ */ ss(() => $o(He?.(), !1));
    var Fe = cf();
    let Le;
    var C = u(Fe);
    {
      var K = (Ce) => {
        var Oe = Tn();
        N(() => T(Oe, n(ge))), S(Ce, Oe);
      }, fe = (Ce) => {
        var Oe = lf(), qe = v(ze(Oe));
        {
          var p = (w) => {
            var O = ll(), B = u(O);
            N(() => T(B, n(de))), S(w, O);
          };
          W(qe, (w) => {
            n(de) && w(p);
          });
        }
        S(Ce, Oe);
      }, xe = (Ce) => {
        var Oe = of(), qe = v(ze(Oe));
        {
          var p = (w) => {
            var O = ll(), B = u(O);
            N((se) => T(B, se), [() => Ke(d())]), S(w, O);
          };
          W(qe, (w) => {
            o().on && d() && w(p);
          });
        }
        S(Ce, Oe);
      };
      W(C, (Ce) => {
        Te() === "sort" ? Ce(K) : Te() === "filters" ? Ce(fe, 1) : Ce(xe, -1);
      });
    }
    N(() => {
      Le = Re(Fe, 1, "menu svelte-zne36e", null, Le, { open: n(P) === Te(), on: n(Ge) }), ke(Fe, "aria-expanded", n(P) === Te());
    }), Q("click", Fe, (Ce) => le(Te(), Ce)), S(ce, Fe);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), o = ae(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ae(t, "total", 3, null), i = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), f = ae(t, "loading", 3, !1), b = ae(t, "day", 3, null), g = ae(t, "selecting", 3, !1), h = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), k = ae(t, "onfilter", 3, () => {
  }), x = ae(t, "onsort", 3, () => {
  }), _ = ae(t, "onstack", 3, () => {
  }), y = ae(t, "onclear", 3, () => {
  }), E = ae(t, "onday", 3, () => {
  }), I = ae(t, "onleaveday", 3, () => {
  }), R = ae(t, "onselecting", 3, () => {
  }), j = ae(t, "onshare", 3, () => {
  }), X = ae(t, "ondeselect", 3, () => {
  }), ee = ae(t, "onstackthese", 3, null), ne = ae(t, "fixing", 3, !1), F = ae(t, "ontriage", 3, () => {
  }), P = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), q = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(0), z = /* @__PURE__ */ J(null);
  const Y = /* @__PURE__ */ H(() => i() ?? c()), V = /* @__PURE__ */ H(() => (r()?.dimensions ?? []).filter((ce) => ce.options.length > 0 || s()[ce.name]?.length)), te = /* @__PURE__ */ H(() => r()?.sorts ?? []), ge = /* @__PURE__ */ H(() => n(te).find((ce) => ce.value === l())?.label ?? l()), de = /* @__PURE__ */ H(() => Object.values(s()).reduce((ce, Te) => ce + Te.length, 0)), he = /* @__PURE__ */ H(() => n(V).flatMap((ce) => (s()[ce.name] ?? []).map((Te) => ({
    dimension: ce.name,
    value: Te,
    title: ce.title,
    label: ce.options.find((He) => He.value === Te)?.label ?? String(Te)
  }))));
  function oe(ce) {
    k()(ce.dimension, s()[ce.dimension].filter((Te) => Te !== ce.value));
  }
  const L = { sort: 216, filters: 540, stacks: 304 }, re = /* @__PURE__ */ H(() => Math.min(L[n(P)] ?? 0, n(D))), $ = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(z)?.offsetLeft ?? 0) - 12, n(D) - n(re))));
  function le(ce, Te) {
    m(z, Te.currentTarget, !0), m(P, n(P) === ce ? "" : ce, !0);
  }
  function _e() {
    m(P, ""), n(z)?.focus({ preventScroll: !0 });
  }
  function U(ce) {
    ce.key === "Escape" && n(P) && _e();
  }
  function ue(ce) {
    n(P) && !ce.target.closest(".popover, [aria-haspopup]") && m(P, "");
  }
  function Se(ce) {
    n(P) && !ce.target.closest(".popover, [aria-haspopup]") && m(P, "");
  }
  xt(() => {
    b()?.day, m(P, "");
  }), tn(() => {
    const ce = new ResizeObserver(([Te]) => {
      const He = Math.round(Te.borderBoxSize?.[0]?.blockSize ?? Te.contentRect.height);
      document.documentElement.style.setProperty("--header-h", He + "px");
    });
    return ce.observe(n(q)), () => {
      ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ye = mf();
  jt("keydown", Dt, U), jt("pointerdown", Dt, ue), jt("focusin", Dt, Se);
  var ie = ze(ye), pe = u(ie), be = u(pe);
  let Me;
  var Ae = u(be), et = u(Ae), je = v(Ae, 2), we = u(je);
  dn(be, (ce) => fn?.(ce));
  var Ne = v(pe, 2), We = u(Ne);
  let Xe;
  var nt = u(We);
  {
    var st = (ce) => {
      var Te = uf(), He = ze(Te), Ge = u(He), Fe = v(He, 2), Le = u(Fe), C = v(Le, 2), K = u(C), fe = v(C, 2), xe = v(Fe, 2), Ce = u(xe);
      a(Ce, () => "stacks", () => o().on);
      var Oe = v(Ce, 2);
      ns(Oe, {}), N(
        (qe, p, w) => {
          ke(Le, "title", qe), Le.disabled = !b().previous, T(K, p), ke(fe, "title", w), fe.disabled = !b().next;
        },
        [
          () => b().previous ? Ba(b().previous) : "No earlier photos",
          () => Ba(b().day),
          () => b().next ? Ba(b().next) : "No later photos"
        ]
      ), Q("click", Ge, () => I()()), Q("click", Le, () => E()(b().previous)), Q("click", fe, () => E()(b().next)), S(ce, Te);
    }, vt = (ce) => {
      var Te = vf(), He = ze(Te), Ge = u(He);
      a(Ge, () => "sort");
      var Fe = v(Ge, 2);
      a(Fe, () => "filters", () => n(de) > 0);
      var Le = v(Fe, 2);
      a(Le, () => "stacks", () => o().on);
      var C = v(Le, 2);
      let K;
      var fe = v(C, 2);
      {
        var xe = (w) => {
          var O = ff(), B = u(O);
          Ue(B, 17, () => n(he), (G) => G.dimension + " " + G.value, (G, ve) => {
            var Ee = df(), Ie = u(Ee), Ve = u(Ie);
            N(() => {
              ke(Ee, "title", `${n(ve).title ?? ""}: ${n(ve).label ?? ""}`), ke(Ee, "aria-label", `Remove ${n(ve).title ?? ""}: ${n(ve).label ?? ""}`), T(Ve, n(ve).label);
            }), Q("click", Ee, () => oe(n(ve))), S(G, Ee);
          });
          var se = v(B, 2);
          Q("click", se, () => y()()), S(w, O);
        };
        W(fe, (w) => {
          n(he).length && w(xe);
        });
      }
      var Ce = v(He, 2), Oe = u(Ce);
      ns(Oe, {});
      var qe = v(Oe, 2), p = v(qe, 2);
      N(() => {
        K = Re(C, 1, "menu svelte-zne36e", null, K, { on: g() }), ke(C, "aria-checked", g());
      }), Q("click", C, () => R()(!g())), Q("click", qe, () => location.assign("/add")), Q("click", p, () => F()()), S(ce, Te);
    };
    W(nt, (ce) => {
      b() ? ce(st) : ce(vt, -1);
    });
  }
  dn(We, (ce) => fn?.(ce));
  var wt = v(We, 2);
  {
    var Mt = (ce) => {
      Ir(ce, {
        label: "Sort",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Te, He) => {
          var Ge = pf();
          Ue(Ge, 21, () => n(te), (Fe) => Fe.value, (Fe, Le) => {
            var C = hf();
            let K;
            var fe = u(C), xe = u(fe);
            N(() => {
              K = Re(C, 1, "item", null, K, { on: n(Le).value === l() }), ke(C, "aria-checked", n(Le).value === l()), ke(C, "data-current", n(Le).value === l()), T(xe, n(Le).label);
            }), Q("click", C, () => {
              x()(n(Le).value), _e();
            }), S(Fe, C);
          }), S(Te, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ct = (ce) => {
      Ir(ce, {
        label: "Filters",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Te, He) => {
          Gd(Te, {
            get dimensions() {
              return n(V);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(Y);
            },
            get onfilter() {
              return k();
            },
            get onclear() {
              return y();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ut = (ce) => {
      Ir(ce, {
        label: "Stacks",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Te, He) => {
          {
            let Ge = /* @__PURE__ */ H(() => r()?.stacking), Fe = /* @__PURE__ */ H(() => !f() && c() !== null && c() === i());
            sf(Te, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(Ge);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(Fe);
              },
              get onstack() {
                return _();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    W(wt, (ce) => {
      n(P) === "sort" ? ce(Mt) : n(P) === "filters" ? ce(ct, 1) : n(P) === "stacks" && ce(ut, 2);
    });
  }
  bn(ie, (ce) => m(q, ce), () => n(q));
  var Pe = v(ie, 2);
  {
    var gt = (ce) => {
      var Te = bf(), He = u(Te), Ge = u(He);
      {
        var Fe = (p) => {
          var w = gf(), O = ze(w), B = u(O), se = v(O, 2), G = u(se);
          N(
            (ve) => {
              T(B, ve), T(G, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => Ke(h().stacks)]
          ), S(p, w);
        };
        W(Ge, (p) => {
          h().stacks && p(Fe);
        });
      }
      var Le = v(Ge, 2), C = u(Le), K = v(Le, 2), fe = u(K), xe = v(He, 2);
      {
        var Ce = (p) => {
          var w = _f();
          N(() => w.disabled = ne()), Q("click", w, () => ee()()), S(p, w);
        };
        W(xe, (p) => {
          ee() && p(Ce);
        });
      }
      var Oe = v(xe, 2), qe = v(Oe, 2);
      dn(Te, (p) => fn?.(p)), N(
        (p) => {
          T(C, p), T(fe, h().photos === 1 ? "photo" : "photos");
        },
        [() => Ke(h().photos)]
      ), Q("click", Oe, () => j()()), Q("click", qe, () => X()()), S(ce, Te);
    };
    W(Pe, (ce) => {
      h().photos && !b() && ce(gt);
    });
  }
  N(
    (ce) => {
      Me = Re(be, 1, "glass lifts tally svelte-zne36e", null, Me, { loading: f() }), ke(be, "aria-busy", f()), T(et, ce), T(we, n(Y) === 1 ? "photo" : "photos"), Xe = Re(We, 1, "glass lifts bar svelte-zne36e", null, Xe, { chipped: n(he).length > 0 });
    },
    [() => n(Y) === null ? "…" : Ke(n(Y))]
  ), Ya(Ne, "clientWidth", (ce) => m(D, ce)), S(e, ye), $e();
}
rt(["click"]);
function yf(e) {
  const t = e.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: e.flatMap((a) => a.shas), stack: t.key };
}
function kf(e, t) {
  const a = e.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function xf(e) {
  return { action: "remove", photos: [e.s] };
}
function Sf(e, t = []) {
  return { action: "reset", photos: [...e.map((a) => a.s), ...t] };
}
function Ef(e) {
  return e?.endsWith("-alone") ?? !1;
}
const rn = 4, Ha = 220, Mf = 340, yr = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Tf = 3;
function So(e, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yr[e]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, l) => s + l, 0);
}
function Ua(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Af(e, t, a, r, s, l) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 0, f = 1 / 0;
    for (; c < e.length && (i += Ua(e[c]), d += Ua(e[c]) * So(l, e[c]), c++, f = (a - rn * (c - o - 1) + d) / i, !(f <= Ha)); )
      ;
    if (f > Ha && !r) break;
    s(o, c, Math.round(f > Mf ? Ha : f)), o = c;
  }
  return o;
}
function Eo(e, t, a, r) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const c = So(r, t[o]), i = Math.round(Ua(t[o]) * (e.height - c)), d = o === e.to - 1 && l + i > a * 0.8 ? a - l : i;
    s.push({ index: o, x: l, w: d, dy: c }), l += d + rn;
  }
  return s;
}
function Rf(e, t) {
  const a = (e.m ?? []).filter((r) => r.id !== e.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function Pf(e, t, a, r) {
  const { steps: s, lean: l } = yr[e], o = Math.min(l, a * 0.1 / s.reduce((i, d) => i + d, 0));
  let c = 0;
  return s.slice(0, t).map((i, d) => {
    c += i;
    const f = 1 - 2 * c * o / a, b = (g) => ({ y: -g - r * (1 - f) / 2, s: f });
    return { rest: b(c), open: b(c + Tf * (d + 1) / t) };
  });
}
function ol(e, t, a, r, s) {
  const l = lr(e, r.top, r.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > r.bottom || i.top + i.height < r.top))
      for (const d of Eo(i, t, a, s))
        i.top + d.dy > r.bottom || d.x <= r.right && d.x + d.w >= r.left && o.push(d.index);
  }
  return o;
}
function lr(e, t, a) {
  if (!e.length) return null;
  let r = 0, s = e.length - 1;
  for (; r < s; ) {
    const o = r + s >> 1;
    e[o].top + e[o].height < t ? r = o + 1 : s = o;
  }
  const l = r;
  for (s = e.length - 1; r < s; ) {
    const o = r + s + 1 >> 1;
    e[o].top <= a ? r = o : s = o - 1;
  }
  return [l, Math.max(l, r)];
}
var Cf = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt=""/>'), Of = /* @__PURE__ */ A('<span class="is svelte-5g1i2z">Cover</span>'), jf = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Nf = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Lf = /* @__PURE__ */ A('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), If = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), zf = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ff = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Df(e, t) {
  Ze(t, !0);
  let a = ae(t, "frames", 19, () => []), r = ae(t, "cover", 3, null), s = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), i = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), f = ae(t, "fixing", 3, !1), b = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), h = ae(t, "forward", 3, !1), k = ae(t, "onstep", 3, () => {
  }), x = ae(t, "onreveal", 3, () => {
  }), _ = ae(t, "onclose", 3, () => {
  }), y = /* @__PURE__ */ J(Je(document.documentElement.clientWidth)), E = /* @__PURE__ */ J(Je(document.documentElement.clientHeight));
  const I = 84, R = 44, j = /* @__PURE__ */ H(() => n(y) < 640), X = /* @__PURE__ */ H(() => n(j) ? 64 : 28), ee = /* @__PURE__ */ H(() => n(j) ? 12 : 72), ne = /* @__PURE__ */ H(() => a().length === 1 ? "one photograph" : `${a().length} frames in this stack`), F = /* @__PURE__ */ H(() => a().findIndex((p) => p.id === r()));
  let P = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  const D = 4, z = 25, Y = { x: 0, y: 0, w: 0, h: 0 }, V = /* @__PURE__ */ H(() => Math.max(0, n(y) - n(ee) * 2)), te = /* @__PURE__ */ H(() => Math.max(0, n(E) - n(X) - I)), ge = /* @__PURE__ */ H(() => n(V) > 0 && n(te) > 0 ? L(a(), n(V), n(te)) : a().map(() => Y));
  function de(p, w, O) {
    const B = [];
    let se = 0, G = 0;
    for (let ve = 0; ve < p.length; ve++)
      G += Ua(p[ve]), G * O + rn * (ve - se) >= w && (B.push({ from: se, to: ve + 1, sum: G }), se = ve + 1, G = 0);
    return se < p.length && B.push({ from: se, to: p.length, sum: G }), B;
  }
  function he(p, w, O) {
    return p.map((B, se) => {
      const G = (w - rn * (B.to - B.from - 1)) / B.sum;
      return se === p.length - 1 && G > O ? O : G;
    });
  }
  function oe(p, w, O) {
    return he(p, w, O).reduce((B, se) => B + se, 0) + rn * (p.length - 1);
  }
  function L(p, w, O) {
    let B = D, se = Math.max(D, O);
    for (let Ve = 0; Ve < z; Ve++) {
      const Qe = (B + se) / 2;
      oe(de(p, w, Qe), w, Qe) <= O ? B = Qe : se = Qe;
    }
    const G = de(p, w, B), ve = he(G, w, B), Ee = [];
    let Ie = (O - (ve.reduce((Ve, Qe) => Ve + Qe, 0) + rn * (G.length - 1))) / 2;
    return G.forEach((Ve, Qe) => {
      const tt = ve[Qe], _t = [];
      for (let ht = Ve.from; ht < Ve.to; ht++) _t.push(Ua(p[ht]) * tt);
      const Ut = _t.reduce((ht, Lt) => ht + Lt, 0) + rn * (_t.length - 1);
      let bt = (w - Ut) / 2;
      for (const ht of _t)
        Ee.push({
          x: Math.round(bt),
          y: Math.round(Ie),
          w: Math.round(ht),
          h: Math.round(tt)
        }), bt += ht + rn;
      Ie += tt + rn;
    }), Ee;
  }
  function re(p, w) {
    const O = p.id === r() ? s() : l().get(p.id);
    if (!O || !w.w || !w.h) return null;
    const B = O.left + O.width / 2 - (n(ee) + w.x + w.w / 2), se = O.top - n(le) + O.height / 2 - (n(X) + w.y + w.h / 2);
    return `translate(${B}px, ${se}px) scale(${O.width / w.w}, ${O.height / w.h})`;
  }
  let $ = window.scrollY, le = /* @__PURE__ */ J(0);
  xt(() => {
    s(), $ = window.scrollY;
  });
  let _e = /* @__PURE__ */ J(null);
  xt(() => {
    const p = r();
    m(_e, null);
    const w = setTimeout(
      async () => {
        const O = await o()(p);
        p === r() && m(_e, O, !0);
      },
      90
    );
    return () => clearTimeout(w);
  });
  const U = 1600;
  let ue = /* @__PURE__ */ J(!1), Se = 0;
  function ye() {
    m(ue, !1), clearTimeout(Se), Se = setTimeout(() => m(ue, !0), U);
  }
  const ie = 220;
  let pe = /* @__PURE__ */ J(!1), be = 0;
  function Me() {
    n(pe) || (m(le, window.scrollY - $), m(pe, !0), be = setTimeout(_(), ie));
  }
  function Ae(p, w = !1) {
    n(pe) || k()(p, w);
  }
  function et(p) {
    if (p.key === "Escape") {
      Me();
      return;
    }
    p.key !== "ArrowLeft" && p.key !== "ArrowRight" || (p.preventDefault(), Ae(p.key === "ArrowLeft" ? -1 : 1, p.repeat));
  }
  function je(p) {
    p.target.closest(".frame, .lane, .actions") || Me();
  }
  function we(p) {
    n(pe) || (x()(p), Me());
  }
  tn(() => (n(P)?.focus(), ye(), () => {
    clearTimeout(Se), clearTimeout(be);
  }));
  var Ne = Ff();
  jt("keydown", Dt, et), jt("pointerdown", Dt, je), jt("pointermove", Dt, ye);
  let We;
  pt(Ne, "", {}, { "--leave": "220ms" });
  var Xe = u(Ne);
  let nt;
  Ue(Xe, 23, a, (p) => p.id, (p, w, O) => {
    var B = Lf();
    let se, G;
    var ve = u(B), Ee = u(ve);
    {
      var Ie = (bt) => {
        var ht = Cf();
        N(() => ke(ht, "src", `/t/${n(w).s ?? ""}.webp`)), S(bt, ht);
      }, Ve = /* @__PURE__ */ H(() => n(O) === n(F) || l().has(n(w).id));
      W(Ee, (bt) => {
        n(Ve) && bt(Ie);
      });
    }
    var Qe = v(Ee, 2);
    let tt;
    var _t = v(ve, 2);
    {
      var Ut = (bt) => {
        var ht = Nf();
        let Lt;
        var Yn = u(ht);
        {
          var la = (nn) => {
            var Ln = Of();
            S(nn, Ln);
          }, jn = (nn) => {
            var Ln = jf();
            N(() => Ln.disabled = f()), Q("click", Ln, () => d()("cover", n(w))), S(nn, Ln);
          };
          W(Yn, (nn) => {
            n(O) === n(F) ? nn(la) : nn(jn, -1);
          });
        }
        var Nn = v(Yn, 2);
        N(() => {
          Lt = Re(ht, 1, "tools svelte-5g1i2z", null, Lt, { small: n(ge)[n(O)].w < 236 }), Nn.disabled = f();
        }), Q("click", Nn, () => d()("remove", n(w))), S(bt, ht);
      };
      W(_t, (bt) => {
        a().length > 1 && i() && bt(Ut);
      });
    }
    N(
      (bt, ht, Lt) => {
        se = Re(B, 1, "frame svelte-5g1i2z", null, se, bt), G = pt(B, "", G, ht), ke(Qe, "src", `/d/${n(w).s ?? ""}.webp`), tt = Re(Qe, 1, "svelte-5g1i2z", null, tt, Lt);
      },
      [
        () => ({
          cover: n(O) === n(F),
          flies: n(O) === n(F) || l().has(n(w).id)
        }),
        () => ({
          left: `${n(ge)[n(O)].x ?? ""}px`,
          top: `${n(ge)[n(O)].y ?? ""}px`,
          width: `${n(ge)[n(O)].w ?? ""}px`,
          height: `${n(ge)[n(O)].h ?? ""}px`,
          "--flight": re(n(w), n(ge)[n(O)])
        }),
        () => ({ loaded: n(q).has(n(w).id) })
      ]
    ), Q("click", ve, () => we(n(w))), jt("load", Qe, () => m(q, new Set(n(q)).add(n(w).id), !0)), S(p, B);
  });
  var st = v(Xe, 2);
  let vt;
  var wt = u(st), Mt = u(wt), ct = v(wt, 2);
  {
    var ut = (p) => {
      var w = If(), O = v(u(w)), B = u(O);
      N(
        (se) => {
          w.disabled = !n(_e)?.day, T(B, se);
        },
        [() => n(_e)?.day ? Ke(n(_e).count) : ""]
      ), Q("click", w, () => c()(r())), S(p, w);
    };
    W(ct, (p) => {
      c() && p(ut);
    });
  }
  var Pe = v(ct, 2), gt = v(Pe, 2);
  {
    var ce = (p) => {
      var w = zf(), O = u(w);
      N(() => {
        w.disabled = f(), T(O, a().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", w, () => d()("reset")), S(p, w);
    }, Te = /* @__PURE__ */ H(() => i() && (a().length > 1 || Ef(i())));
    W(gt, (p) => {
      n(Te) && p(ce);
    });
  }
  var He = v(st, 2);
  let Ge, Fe;
  var Le = u(He);
  dn(Le, (p) => fn?.(p));
  var C = v(He, 2);
  let K, fe;
  var xe = u(C);
  dn(xe, (p) => fn?.(p));
  var Ce = v(C, 2);
  let Oe;
  var qe = u(Ce);
  dn(qe, (p) => fn?.(p)), bn(Ne, (p) => m(P, p), () => n(P)), N(
    (p) => {
      We = Re(Ne, 1, "glass pane svelte-5g1i2z", null, We, {
        resting: n(ue),
        leaving: n(pe),
        still: b()
      }), ke(Ne, "aria-label", n(ne)), nt = pt(Xe, "", nt, { inset: `${n(X) ?? ""}px ${n(ee) ?? ""}px 84px` }), vt = Re(st, 1, "glass actions svelte-5g1i2z", null, vt, { narrow: n(j) }), T(Mt, p), Ge = Re(He, 1, "lane svelte-5g1i2z", null, Ge, { narrow: n(j) }), Fe = pt(He, "", Fe, {
        width: "44px",
        left: `${(n(j) ? n(ee) : (n(ee) - R) / 2) ?? ""}px`
      }), Le.disabled = !g(), K = Re(C, 1, "lane svelte-5g1i2z", null, K, { narrow: n(j) }), fe = pt(C, "", fe, {
        width: "44px",
        right: `${(n(j) ? n(ee) : (n(ee) - R) / 2) ?? ""}px`
      }), xe.disabled = !h(), Oe = pt(Ce, "", Oe, {
        width: "44px",
        right: `${(n(j) ? n(ee) : (n(ee) - R) / 2) ?? ""}px`
      });
    },
    [
      () => n(_e)?.day ? Ba(n(_e).day, n(j) ? "short" : "long") : ""
    ]
  ), Q("click", Pe, () => we(a()[Math.max(0, n(F))])), Q("click", Le, () => Ae(-1)), Q("click", xe, () => Ae(1)), Q("click", qe, Me), Ya(Ne, "clientWidth", (p) => m(y, p)), Ya(Ne, "clientHeight", (p) => m(E, p)), S(e, Ne), $e();
}
rt(["click"]);
var qf = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Hf = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Kf = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Wf = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Yf(e, t) {
  Ze(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    m(r, !0), m(s, null);
    try {
      m(a, await it.probe(), !0);
    } catch (h) {
      m(s, String(h), !0);
    } finally {
      m(r, !1);
    }
  }
  var o = Wf(), c = u(o), i = u(c), d = v(c, 2);
  {
    var f = (h) => {
      var k = qf(), x = u(k);
      N(() => T(x, n(s))), S(h, k);
    }, b = (h) => {
      var k = An(), x = ze(k);
      {
        var _ = (E) => {
          var I = Bf(), R = v(u(I), 2);
          N(
            (j) => T(R, ` above are formats the header
        reader cannot measure (${j ?? ""}) or files with no
        extension.`),
            [() => n(a).formats.join(" ")]
          ), S(E, I);
        }, y = (E) => {
          var I = Hf(), R = u(I), j = u(R), X = v(R, 2), ee = u(X);
          N(
            (ne) => {
              T(j, ne), T(ee, n(a).command);
            },
            [() => Ke(n(a).worklist)]
          ), S(E, I);
        };
        W(x, (E) => {
          n(a).worklist === 0 ? E(_) : E(y, -1);
        });
      }
      S(h, k);
    }, g = (h) => {
      var k = Kf(), x = u(k);
      N(() => T(x, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), S(h, k);
    };
    W(d, (h) => {
      n(s) ? h(f) : n(a) ? h(b, 1) : h(g, -1);
    });
  }
  N(() => {
    c.disabled = n(r), T(i, n(r) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), S(e, o), $e();
}
rt(["click"]);
var Uf = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Gf = /* @__PURE__ */ A('<pre class="svelte-1xjbga"> </pre>'), Vf = /* @__PURE__ */ A('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Xf = /* @__PURE__ */ A(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Jf = /* @__PURE__ */ A('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Qf = /* @__PURE__ */ A('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Zf = /* @__PURE__ */ A(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), $f = /* @__PURE__ */ A('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), ev = /* @__PURE__ */ A(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function tv(e, t) {
  Ze(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ H(() => n(a)?.state === "running"), c = /* @__PURE__ */ H(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const E = await it.rebuildStatus();
      m(a, E, !0), m(s, null), E.state === "done" && E.started_at !== n(l) && (m(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      m(s, String(E), !0);
    }
  }
  tn(() => {
    i();
  }), xt(() => {
    if (!n(o)) return;
    const E = setInterval(i, 700);
    return () => clearInterval(E);
  });
  async function d() {
    m(r, !0), m(s, null);
    try {
      m(a, await it.rebuild(), !0);
    } catch (E) {
      m(s, String(E), !0);
    }
  }
  function f(E) {
    E.key === "Escape" && m(r, !1);
  }
  var b = ev();
  jt("keydown", Dt, f);
  var g = ze(b), h = u(g), k = u(h), x = v(h, 2), _ = v(g, 2);
  {
    var y = (E) => {
      var I = $f(), R = ze(I), j = v(R, 2), X = u(j), ee = v(u(X), 4), ne = u(ee), F = v(ee, 2), P = v(X, 2);
      {
        var q = (he) => {
          var oe = Uf(), L = u(oe);
          N(() => T(L, n(s))), S(he, oe);
        };
        W(P, (he) => {
          n(s) && he(q);
        });
      }
      var D = v(P, 2);
      Ue(D, 17, () => n(a)?.steps ?? [], Sn, (he, oe) => {
        var L = Vf();
        let re;
        var $ = u(L), le = u($), _e = u(le);
        {
          var U = (je) => {
            var we = Tn("✓");
            S(je, we);
          }, ue = (je) => {
            var we = Tn("✕");
            S(je, we);
          }, Se = (je) => {
            var we = Tn("·");
            S(je, we);
          }, ye = (je) => {
            var we = Tn(" ");
            S(je, we);
          };
          W(_e, (je) => {
            n(oe).state === "done" ? je(U) : n(oe).state === "failed" ? je(ue, 1) : n(oe).state === "running" ? je(Se, 2) : je(ye, -1);
          });
        }
        var ie = v(le, 2), pe = u(ie), be = v(ie, 4), Me = u(be), Ae = v($, 2);
        {
          var et = (je) => {
            var we = Gf(), Ne = u(we);
            N((We) => T(Ne, We), [() => n(oe).log.join(`
`)]), S(je, we);
          };
          W(Ae, (je) => {
            n(oe).log.length && je(et);
          });
        }
        N(() => {
          re = Re(L, 1, "step svelte-1xjbga", null, re, {
            on: n(oe).state === "running",
            bad: n(oe).state === "failed"
          }), T(pe, n(oe).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), T(Me, n(oe).seconds === null ? "" : n(oe).seconds + "s");
        }), S(he, L);
      });
      var z = v(D, 2);
      {
        var Y = (he) => {
          var oe = Xf(), L = ze(oe), re = u(L);
          N(() => T(re, n(a).error)), S(he, oe);
        }, V = (he) => {
          var oe = Jf();
          S(he, oe);
        }, te = (he) => {
          var oe = Qf();
          S(he, oe);
        };
        W(z, (he) => {
          n(a)?.state === "failed" ? he(Y) : n(a)?.state === "done" ? he(V, 1) : n(o) && he(te, 2);
        });
      }
      var ge = v(z, 2);
      {
        var de = (he) => {
          var oe = Zf(), L = v(u(oe), 6), re = u(L);
          N(() => T(re, `python -m photolib.restore_state ${n(c) ?? ""}`)), S(he, oe);
        };
        W(ge, (he) => {
          n(c) && he(de);
        });
      }
      N(() => T(ne, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", R, () => m(r, !1)), Q("click", F, () => m(r, !1)), S(E, I);
    };
    W(_, (E) => {
      n(r) && E(y);
    });
  }
  N(() => {
    h.disabled = n(o), T(k, n(o) ? "applying…" : "Apply to grid"), x.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", h, d), Q("click", x, () => m(r, !0)), S(e, b), $e();
}
rt(["click"]);
var nv = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), il = /* @__PURE__ */ A("<option> </option>"), av = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), rv = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), sv = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), lv = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function ov(e, t) {
  Ze(t, !0);
  let a = ae(t, "candidate", 3, null), r = ae(t, "saving", 3, !1);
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ H(() => a() ? l[a().column] ?? ["="] : ["="]), i = /* @__PURE__ */ H(() => !!a() && a().op !== "is null");
  function d(x, _) {
    const y = { ...a(), [x]: _ };
    if (x === "column") {
      const E = l[_] ?? ["="];
      E.includes(y.op) || (y.op = E[0]), y.value = o.has(_) ? 0 : "";
    }
    x === "op" && _ === "is null" && (y.value = null), x === "value" && o.has(y.column) && (y.value = Number(_) || 0), t.onedit(y);
  }
  var f = lv(), b = u(f);
  {
    var g = (x) => {
      var _ = nv(), y = u(_), E = u(y), I = v(y, 2), R = u(I);
      N(() => {
        T(E, `${t.screen.title ?? ""} does not save a rule.`), T(R, t.screen.blurb);
      }), S(x, _);
    }, h = (x) => {
      var _ = rv(), y = ze(_), E = u(y);
      Ue(E, 21, () => s, Sn, (L, re) => {
        var $ = il(), le = u($), _e = {};
        N(() => {
          T(le, n(re)), _e !== (_e = n(re)) && ($.value = ($.__value = n(re)) ?? "");
        }), S(L, $);
      });
      var I;
      tr(E);
      var R = v(E, 2);
      Ue(R, 21, () => n(c), Sn, (L, re) => {
        var $ = il(), le = u($), _e = {};
        N(() => {
          T(le, n(re)), _e !== (_e = n(re)) && ($.value = ($.__value = n(re)) ?? "");
        }), S(L, $);
      });
      var j;
      tr(R);
      var X = v(R, 2);
      {
        var ee = (L) => {
          var re = av();
          N(() => pa(re, a().value ?? "")), Q("input", re, ($) => d("value", $.currentTarget.value)), S(L, re);
        };
        W(X, (L) => {
          n(i) && L(ee);
        });
      }
      var ne = v(X, 2), F = u(ne);
      F.value = F.__value = "exclude";
      var P = v(F);
      P.value = P.__value = "include";
      var q;
      tr(ne);
      var D = v(ne, 2), z = u(D);
      z.value = z.__value = "end";
      var Y = v(z);
      Y.value = Y.__value = "0";
      var V;
      tr(D);
      var te = v(D, 2), ge = u(te), de = v(te, 2), he = v(y, 2), oe = u(he);
      N(
        (L, re) => {
          I !== (I = a().column) && (E.value = (E.__value = a().column) ?? "", za(E, a().column)), j !== (j = a().op) && (R.value = (R.__value = a().op) ?? "", za(R, a().op)), q !== (q = a().decision ?? "exclude") && (ne.value = (ne.__value = a().decision ?? "exclude") ?? "", za(ne, a().decision ?? "exclude")), V !== (V = L) && (D.value = (D.__value = L) ?? "", za(D, L)), te.disabled = r(), T(ge, r() ? "saving…" : "Confirm"), T(oe, `${re ?? ""} → ${a().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(a().at ?? "end"),
          () => Ad(a())
        ]
      ), Q("change", E, (L) => d("column", L.currentTarget.value)), Q("change", R, (L) => d("op", L.currentTarget.value)), Q("change", ne, (L) => d("decision", L.currentTarget.value)), Q("change", D, (L) => d("at", L.currentTarget.value)), Q("click", te, function(...L) {
        t.onconfirm?.apply(this, L);
      }), Q("click", de, function(...L) {
        t.onclear?.apply(this, L);
      }), S(x, _);
    }, k = (x) => {
      var _ = sv(), y = u(_);
      N(() => T(y, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), S(x, _);
    };
    W(b, (x) => {
      t.screen.rule === !1 ? x(g) : a() ? x(h, 1) : x(k, -1);
    });
  }
  S(e, f), $e();
}
rt(["change", "input", "click"]);
var iv = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), cv = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), uv = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), dv = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function fv(e, t) {
  Ze(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var l = dv(), o = u(l), c = v(u(o)), i = u(c), d = v(o, 2);
  {
    var f = (k) => {
      var x = iv();
      S(k, x);
    };
    W(d, (k) => {
      a().length === 0 && k(f);
    });
  }
  var b = v(d, 2);
  Ue(b, 19, a, (k) => k.id, (k, x, _) => {
    var y = cv();
    let E;
    var I = u(y), R = u(I), j = u(R), X = v(R, 2), ee = u(X), ne = v(X, 2), F = u(ne), P = v(I, 2), q = u(P), D = u(q), z = v(q, 2), Y = u(z), V = v(z, 4), te = v(V, 2), ge = v(te, 2);
    N(
      (de, he) => {
        E = Re(y, 1, "rule svelte-aof9c2", null, E, { exclude: n(x).decision === "exclude" }), T(j, n(_)), T(ee, n(x).predicate), T(F, n(x).decision), T(D, `${de ?? ""} paths`), T(Y, he), V.disabled = s() || n(_) === 0, te.disabled = s() || n(_) === a().length - 1, ge.disabled = s();
      },
      [
        () => Ke(n(x).paths),
        () => Ct(n(x).bytes)
      ]
    ), Q("click", V, () => t.onmove(n(x), n(_) - 1)), Q("click", te, () => t.onmove(n(x), n(_) + 1)), Q("click", ge, () => t.ondelete(n(x))), S(k, y);
  });
  var g = v(b, 2);
  {
    var h = (k) => {
      var x = uv(), _ = v(u(x), 2), y = u(_), E = u(y), I = v(y, 2), R = u(I);
      N(
        (j, X) => {
          T(E, `${j ?? ""} paths`), T(R, X);
        },
        [
          () => Ke(r().paths),
          () => Ct(r().bytes)
        ]
      ), S(k, x);
    };
    W(g, (k) => {
      r() && k(h);
    });
  }
  N(() => T(i, `${a().length ?? ""} rules · top-down, first match wins`)), S(e, l), $e();
}
rt(["click"]);
function ms(e) {
  return e.k ?? e.s;
}
function nr(e) {
  const t = e.m ?? [e];
  return {
    key: ms(e),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function vv(e, t) {
  const a = new Map(t.map((l) => [l.key, l]));
  let r = !1;
  const s = e.map((l) => {
    const o = a.get(l.key);
    return o === void 0 || hv(l.ids, o.ids) ? l : (r = !0, o);
  });
  return r ? s : e;
}
function hv(e, t) {
  return e.length === t.length && e.every((a, r) => a === t[r]);
}
function pv(e, t) {
  const a = e.filter((r) => r.key !== t.key);
  return a.length === e.length ? [...e, t] : a;
}
function cl(e, t, a) {
  if (!a) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const r = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !r.has(s.key))];
}
function gv(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, a) => t + a.ids.length, 0)
  };
}
function _v(e) {
  const t = Object.entries(e.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Mo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Mo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function bv(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return _v(e) + `
` + a;
}
const ul = 2500, mv = 6e4, dl = 2, wv = 200, yv = 4, fl = 1, vl = 2, hl = 4, kv = 3e7, xv = 1.2, Sv = 110, Ev = 2200, Mv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Tv = Math.max(...Object.values(yr).map((e) => e.steps.length)), kn = /* @__PURE__ */ new WeakMap();
function Av(e) {
  return kn.get(e).photo.getBoundingClientRect();
}
function Rv(e) {
  const { cards: t } = kn.get(e), a = /* @__PURE__ */ new Map();
  for (const r of t)
    r.hidden || a.set(Number(r.dataset.id), r.getBoundingClientRect());
  return a;
}
function Pv(e, t, a) {
  const r = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = a.look ?? "plain", f = 0, b = null, g = null, h = null, k = null, x = !1, _ = !1, y = 0, E = 0, I = 0, R = a.onState || (() => {
  }), j = !0, X = 0, ee = !1, ne = !1;
  function F(p) {
    y <= 0 || (i = Af(r, i, y, p, (w, O, B) => {
      s.push({ top: f, height: B, from: w, to: O }), f += B + rn;
    }, d), q());
  }
  function P() {
    if (g === null || x || y <= 0 || i >= g) return 0;
    const p = s.length ? i / s.length : Math.max(1, y / Ha), w = s.length ? f / s.length : Ha + rn, O = Math.round((g - i) / p * w);
    return Math.max(0, Math.min(O, kv - f));
  }
  function q() {
    e.style.height = f + P() + "px", t.style.top = Math.max(0, f - 1) + "px";
  }
  function D() {
    return window.scrollY - e.offsetTop;
  }
  function z() {
    const p = o.pop();
    if (p) return p;
    const w = document.createElement("div");
    w.className = "tile", w.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const B = document.createElement("img");
    return B.decoding = "async", B.draggable = !1, B.addEventListener("load", () => w.classList.add("loaded")), B.addEventListener("error", () => w.classList.add("missing")), O.appendChild(B), w.appendChild(O), kn.set(w, { img: B, photo: O, cards: [], behind: 0, tally: null, asked: !1 }), a.extend && a.extend(w), w;
  }
  function Y(p, w) {
    const O = kn.get(w);
    O.img.removeAttribute("src");
    for (const B of O.cards) B.firstChild.removeAttribute("src");
    O.asked = !1, w.classList.remove("loaded", "missing", "error", "found"), O.photo.style.backgroundImage = "", w.remove(), l.delete(p), o.push(w);
  }
  function V(p) {
    const w = kn.get(p);
    for (let O = 0; O < Tv; O++) {
      const B = document.createElement("div");
      B.className = "print";
      const se = document.createElement("img");
      se.decoding = "async", se.draggable = !1, se.fetchPriority = "low", se.addEventListener("load", () => B.classList.add("in")), B.appendChild(se), p.insertBefore(B, p.firstChild), B.style.setProperty("--deep", String(w.cards.length + 1)), w.cards.push(B);
    }
    w.tally = document.createElement("span"), w.tally.className = "tally-chip", w.tally.innerHTML = Mv + "<span></span>", w.photo.appendChild(w.tally);
  }
  function te(p, w, O, B) {
    const se = kn.get(p), G = d === "plain" ? [] : Rf(w, yr[d].steps.length);
    p.classList.toggle("stacked", G.length > 0), G.length && !se.cards.length && V(p), se.behind = G.length;
    const ve = G.length ? Pf(d, G.length, O, B) : [];
    se.cards.forEach((Ee, Ie) => {
      Ee.classList.remove("in"), Ee.hidden = !0, !(Ie >= G.length) && (Ee.dataset.id = String(G[Ie].id), Ee.dataset.src = "/t/" + G[Ie].s + ".webp", Ee.style.setProperty("--rest", ge(ve[Ie].rest)), Ee.style.setProperty("--open", ge(ve[Ie].open)));
    }), se.tally && (se.tally.hidden = !G.length, se.tally.lastChild.textContent = String(w.n));
  }
  const ge = ({ y: p, s: w }) => `translateY(${p.toFixed(2)}px) scale(${w.toFixed(4)})`;
  let de = 0;
  function he(p = D()) {
    if (clearTimeout(de), de = 0, d === "plain" || !j) return;
    const w = window.innerHeight, O = p - w / 2, B = lr(s, O, O + w * 2);
    if (B)
      for (let se = s[B[0]].from; se < s[B[1]].to; se++) {
        const G = kn.get(l.get(se));
        if (!(!G || G.asked)) {
          G.asked = !0;
          for (const ve of G.cards.slice(0, G.behind))
            ve.hidden = !1, ve.firstChild.src = ve.dataset.src;
        }
      }
  }
  let oe = 0, L = 0;
  function re(p, w) {
    const O = performance.now(), B = Math.abs(p - oe) / Math.max(1, O - L);
    oe = X = p, L = O, B < xv ? he(w) : (clearTimeout(de), de = setTimeout(() => he(), Sv));
  }
  function $(p, w, O, B, se, G) {
    let ve = l.get(p);
    const Ee = r[p];
    if (!ve) {
      ve = z(), ve.dataset.index = String(p);
      const Ie = kn.get(ve).img;
      te(ve, Ee, B, se), Ie.fetchPriority = G ? "high" : "low", Ie.src = "/t/" + Ee.s + ".webp", c.push(p), a.fill && a.fill(ve, Ee), e.appendChild(ve), l.set(p, ve);
    }
    ve.style.width = B + "px", ve.style.height = se + "px", ve.style.transform = "translate(" + w + "px," + O + "px)";
  }
  function le(p, w) {
    w.th && (w.url === void 0 && (w.url = a.thumbHash(w.th)), w.url && (kn.get(p).photo.style.backgroundImage = "url(" + w.url + ")"));
  }
  function _e() {
    I = 0;
    const p = performance.now() + yv, w = [];
    for (const B of c) {
      const se = l.get(B);
      se && !se.classList.contains("loaded") && w.push(B);
    }
    w.sort((B, se) => Number(ue.has(se)) - Number(ue.has(B)));
    let O = 0;
    for (; O < w.length && performance.now() < p; ) {
      const B = w[O++];
      le(l.get(B), r[B]);
    }
    c.length = 0;
    for (const B of w.slice(O)) c.push(B);
    c.length && (I = requestAnimationFrame(_e));
  }
  let U = 0;
  const ue = /* @__PURE__ */ new Set();
  function Se(p, w) {
    for (const O of Eo(p, r, y, d))
      w && ue.add(O.index), $(O.index, O.x, p.top + O.dy, O.w, p.height - O.dy, w);
  }
  function ye() {
    if (!j) return;
    const p = window.innerHeight, w = window.scrollY, O = w - e.offsetTop;
    w !== oe && (ee = w > 0 && w < oe);
    const B = ee ? vl : fl, se = ee ? fl : vl, G = lr(s, O - p * B, O + p * (1 + se));
    if (!G) return;
    const ve = s[G[0]].from, Ee = s[G[1]].to;
    for (const [Ie, Ve] of Array.from(l))
      (Ie < ve || Ie >= Ee) && Y(Ie, Ve);
    ue.clear();
    for (let Ie = G[0]; Ie <= G[1]; Ie++) {
      const Ve = s[Ie];
      Se(Ve, Ve.top < O + p && Ve.top + Ve.height > O);
    }
    c.length && !I && (I = requestAnimationFrame(_e)), w !== U && (U = w, We = ee ? Math.max(0, ve - wv) : Ee), re(w, O);
  }
  function ie(p = D()) {
    return y <= 0 || !j ? !1 : f - (p + window.innerHeight) < ul;
  }
  function pe() {
    return a.readAhead && j && y > 0 && !x && r.length < mv;
  }
  function be() {
    if (pe()) Ae(!0);
    else for (let p = 0; p < dl; p++) nt();
  }
  let Me = Promise.resolve();
  function Ae(p = !1) {
    return _ || x || (_ = !0, Me = je(p)), Me;
  }
  function et(p) {
    typeof p.stacks == "number" ? (g = p.stacks, h = typeof p.total == "number" ? p.total : null, k = p.stacked ?? null) : typeof p.total == "number" && (g = p.total);
  }
  async function je(p) {
    const w = E;
    let O = !1;
    R({ loading: !p, count: r.length, exhausted: x, total: g, tiles: h, stacked: k });
    try {
      do {
        const B = await a.fetchPage(b);
        if (w !== E) return;
        for (const se of B.photos) r.push(se);
        b = B.next, x = b === null, et(B), F(x), ye(), R({ loading: !p, count: r.length, exhausted: x, total: g, tiles: h, stacked: k });
      } while (!x && ie());
    } catch (B) {
      O = !0, w === E && R({ error: String(B) });
    } finally {
      w === E && (_ = !1, R({ loading: !1, count: r.length, exhausted: x, total: g, tiles: h, stacked: k }), O || be());
    }
  }
  const we = /* @__PURE__ */ new Set();
  let Ne = 0, We = 0;
  function Xe() {
    for (let p = 0; p < r.length; p++) {
      We >= r.length && (We = 0);
      const { s: w } = r[We++];
      if (!we.has(w)) return w;
    }
    return null;
  }
  async function nt() {
    if (!a.readAhead || Ne >= dl) return;
    Ne++;
    let p = 0;
    for (let w; j && !_ && p < 3 && (w = Xe()) !== null; ) {
      we.add(w);
      try {
        await (await fetch("/t/" + w + ".webp", { priority: "low" })).arrayBuffer(), p = 0;
      } catch {
        p++, we.delete(w), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    Ne--;
  }
  let st = 0;
  function vt() {
    j && (X = window.scrollY, !st && (st = requestAnimationFrame(() => {
      st = 0;
      const p = D();
      ye(), Pe && Fe(), ie(p) && Ae();
    })));
  }
  function wt(p) {
    const w = lr(s, D(), D() + window.innerHeight), O = [];
    if (w)
      for (const G of s.slice(w[0], w[1] + 1))
        for (let ve = G.from; ve < G.to; ve++)
          O.push({ id: r[ve].id, at: ve, offset: G.top - D() });
    for (const [G, ve] of Array.from(l)) Y(G, ve);
    s.length = 0, c.length = 0, i = 0, f = 0;
    let B = O[0];
    if (p) {
      p();
      const G = new Map(r.flatMap((Ee, Ie) => (Ee.m ?? [Ee]).map((Ve) => [Ve.id, Ie]))), ve = O.filter((Ee) => G.has(Ee.id)).map((Ee) => ({ ...Ee, at: G.get(Ee.id), by: Math.abs(G.get(Ee.id) - Ee.at) }));
      B = ve.reduce((Ee, Ie) => Ie.by < Ee.by ? Ie : Ee, ve[0]);
    }
    F(x);
    const se = B && s.find((G) => G.to > B.at);
    se && window.scrollY > 0 && window.scrollTo(0, se.top + e.offsetTop - B.offset), ye(), ie() && Ae();
  }
  async function Mt() {
    const p = ++E;
    _ = !0, R({ loading: !0 });
    const w = a.readAhead ? Math.max(0, ...l.keys()) + 1 : r.length, O = [];
    let B = null, se = !1;
    try {
      do {
        const G = await a.fetchPage(B);
        if (p !== E) return;
        O.push(...G.photos), B = G.next, et(G);
      } while (B !== null && O.length < w);
      _ = !1, b = B, x = B === null, wt(() => {
        r.length = 0;
        for (const G of O) r.push(G);
      });
    } catch (G) {
      se = !0, p === E && R({ error: String(G) });
    } finally {
      p === E && (se && (_ = !1), R({ loading: !1, count: r.length, exhausted: x, total: g, tiles: h, stacked: k }), se || be());
    }
  }
  function ct() {
    if (!j) return;
    const p = e.clientWidth;
    p === y || p <= 0 || (y = p, wt());
  }
  let ut = !1, Pe = null, gt = 0, ce = null, Te = !1;
  function He(p, w) {
    const O = e.getBoundingClientRect();
    return { x: p - O.left, y: w - O.top };
  }
  function Ge(p) {
    ce || (ce = document.createElement("div"), ce.className = "marquee", e.appendChild(ce)), ce.hidden = !1, ce.style.width = p.right - p.left + "px", ce.style.height = p.bottom - p.top + "px", ce.style.transform = "translate(" + p.left + "px," + p.top + "px)";
  }
  function Fe() {
    if (!Pe) return;
    const { x: p, y: w } = He(Pe.cx, Pe.cy);
    if (!Pe.live) {
      if (Math.abs(p - Pe.ax) < hl && Math.abs(w - Pe.ay) < hl) return;
      Pe.live = !0, a.sweepStart(Pe.index === null ? null : r[Pe.index], Pe.index);
    }
    const O = {
      left: Math.min(Pe.ax, p),
      right: Math.max(Pe.ax, p),
      top: Math.min(Pe.ay, w),
      bottom: Math.max(Pe.ay, w)
    };
    Ge(O), a.sweepMove(ol(s, r, y, O, d).map((B) => r[B]));
  }
  function Le(p) {
    if (Te = !1, !ut || p.button !== 0 || p.shiftKey) return;
    const { x: w, y: O } = He(p.clientX, p.clientY), se = ol(s, r, y, { left: w, top: O, right: w, bottom: O }, d);
    Pe = {
      ax: w,
      ay: O,
      cx: p.clientX,
      cy: p.clientY,
      index: se.length ? se[0] : null,
      live: !1
    }, window.addEventListener("pointermove", C), window.addEventListener("pointerup", K), window.addEventListener("pointercancel", K);
  }
  function C(p) {
    Pe && (Pe.cx = p.clientX, Pe.cy = p.clientY, !gt && (gt = requestAnimationFrame(() => {
      gt = 0, Fe();
    })));
  }
  function K(p) {
    if (!Pe) return;
    window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", K), window.removeEventListener("pointercancel", K), cancelAnimationFrame(gt), gt = 0, Pe.cx = p.clientX, Pe.cy = p.clientY, Fe();
    const w = Pe.live;
    Pe = null, ce && (ce.hidden = !0), w && (Te = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", Le);
  function fe(p) {
    if (Te) {
      Te = !1;
      return;
    }
    const w = p.target.closest(".tile");
    if (!w || !e.contains(w)) return;
    const O = Number(w.dataset.index), B = r[O];
    B && a.activate && a.activate(B, p, w, O);
  }
  e.addEventListener("click", fe);
  function xe(p) {
    const w = p.target.closest(".tile");
    if (!w || !a.menu) return;
    const O = Number(w.dataset.index);
    r[O] && a.menu(r[O], p, w, O);
  }
  e.addEventListener("contextmenu", xe), window.addEventListener("scroll", vt, { passive: !0 });
  let Ce = 0;
  const Oe = new ResizeObserver(() => {
    clearTimeout(Ce), Ce = setTimeout(ct, 100);
  });
  Oe.observe(e);
  const qe = new IntersectionObserver(
    (p) => {
      j && p.some((w) => w.isIntersecting) && Ae();
    },
    { rootMargin: "0px 0px " + ul + "px 0px" }
  );
  return qe.observe(t), y = e.clientWidth, Ae(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      E++, _ = !1;
      for (const [p, w] of Array.from(l)) Y(p, w);
      r.length = 0, s.length = 0, c.length = 0, i = 0, f = 0, b = null, g = null, h = null, k = null, x = !1, e.style.height = "0px", window.scrollTo(0, 0), Ae();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(p) {
      const w = typeof p == "number" ? p : null;
      w !== g && (g = w, q(), R({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (a.fill)
        for (const [p, w] of l) a.fill(w, r[p]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(p) {
      p !== d && (d = p, y = e.clientWidth, wt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(p) {
      p !== j && (j = p, clearTimeout(de), p && (window.scrollTo(0, X), ct(), ye(), ne ? this.refresh() : ie() ? Ae() : be()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ne = !j, ne ? Promise.resolve() : (Me = Mt(), Me);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(p) {
      return { item: r[p], tile: l.get(p) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(p) {
      const w = (B) => B.id === p || B.m?.some((se) => se.id === p);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (w(r[O])) return O;
        if (x) return -1;
        const B = r.length;
        if (await Ae(), r.length === B) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(p) {
      const w = l.get(p);
      w && (w.classList.add("found"), setTimeout(() => w.classList.remove("found"), Ev));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(p) {
      for (; p >= i && !x; ) {
        const se = i;
        if (await Ae(), i === se) break;
      }
      const w = s.find((se) => se.to > p);
      if (!w) return null;
      const O = Math.max(0, (window.innerHeight - w.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + w.top - O)), ye();
      const B = l.get(p);
      return B ? { item: r[p], tile: B } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(p) {
      l.get(p)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(p) {
      ut = p;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(p, w) {
      return r.slice(Math.min(p, w), Math.max(p, w) + 1);
    },
    destroy() {
      E++, j = !1, e.removeEventListener("click", fe), e.removeEventListener("contextmenu", xe), clearTimeout(de), e.removeEventListener("pointerdown", Le), window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", K), window.removeEventListener("pointercancel", K), window.removeEventListener("scroll", vt), Oe.disconnect(), qe.disconnect(), clearTimeout(Ce), cancelAnimationFrame(I), cancelAnimationFrame(gt), ce?.remove();
    }
  };
}
var Cv = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function pl(e, t) {
  Ze(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "total", 3, null), s = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), o = ae(t, "active", 3, !0), c = ae(t, "excludedDirs", 19, () => []), i = ae(t, "selecting", 3, !1), d = ae(t, "selectedKeys", 19, () => []), f = ae(t, "onActivate", 3, () => {
  }), b = ae(t, "onMenu", 3, null), g = ae(t, "onOverride", 3, async () => null), h = ae(t, "onExcludeFolder", 3, () => {
  }), k = ae(t, "onState", 3, () => {
  }), x = ae(t, "onSweepStart", 3, () => {
  }), _ = ae(t, "onSweepMove", 3, () => {
  }), y = ae(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), R = null, j = "";
  const X = /* @__PURE__ */ H(() => new Set(d())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function ne(U) {
    const ue = U.toLowerCase().startsWith(Ta.toLowerCase()) ? U.slice(Ta.length + 1) : U;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function F(U) {
    const ue = document.createElement("div");
    ue.className = "tile-path", U.appendChild(ue);
    const Se = document.createElement("button");
    Se.className = "chip", Se.type = "button", U.appendChild(Se);
    const ye = document.createElement("button");
    ye.className = "dirchip", ye.type = "button", ye.textContent = "dir", U.appendChild(ye);
  }
  function P(U, ue) {
    const Se = U.querySelector(".tile-path");
    Se && (Se.textContent = ue.p ? ne(ue.p) : "");
    const ye = U.querySelector(".dirchip");
    if (ye) {
      const pe = yo(ue.p ?? ""), be = pe !== "" && _s(c(), pe);
      ye.hidden = pe === "", ye.disabled = be, ye.dataset.state = be ? "exclude" : "none", ye.title = be ? `already excluded: ${pe}` : `exclude everything under ${pe}, subfolders included — one exclude rule at the end of the order`;
    }
    const ie = U.querySelector(".chip");
    ie && (ie.dataset.state = ue.o || "none", ie.textContent = ue.o === "exclude" ? "drop" : ue.o === "include" ? "keep" : "·", ie.title = ue.o === "exclude" ? "overridden: excluded — click to keep" : ue.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function q(U) {
    const ue = document.createElement("span");
    ue.className = "tick", U.appendChild(ue);
  }
  function D(U, ue) {
    U.dataset.selected = n(X).has(ms(ue)) ? "on" : "off";
  }
  tn(() => (R = Pv(n(E), n(I), {
    fetchPage: (U) => t.fetchPage(U),
    thumbHash: po,
    readAhead: !s(),
    extend: s() ? F : q,
    fill: s() ? P : D,
    look: Ft(() => l()),
    menu: b() ? (U, ue, Se, ye) => {
      ue.preventDefault(), b()(U, Se, ye, ue.clientX, ue.clientY);
    } : null,
    onState: (U) => k()(U),
    sweepStart: (U, ue) => x()(U, ue),
    sweepMove: (U) => _()(U),
    sweepEnd: () => y()(),
    activate: async (U, ue, Se, ye) => {
      if (ue.target.closest(".dirchip")) {
        h()(U);
        return;
      }
      if (!ue.target.closest(".chip")) {
        f()(U, Se, ye, ue.shiftKey);
        return;
      }
      const ie = ee[U.o ?? "null"];
      U.o = await g()(U, ie), P(Se, U);
    }
  }), j = a(), R.setSweeping(i()), R.setActive(o()), () => R?.destroy())), xt(() => {
    R?.setSweeping(i());
  }), xt(() => {
    const U = a(), ue = r(), Se = o(), ye = l();
    R && (R.setActive(Se), Se && (R.setLook(ye), U !== j && (j = U, R.reset()), ue !== null && R.setTotal(ue)));
  });
  function z(U) {
    return R?.walkTo(U);
  }
  function Y() {
    return R?.refresh();
  }
  function V(U) {
    return R?.at(U);
  }
  function te(U) {
    R?.focus(U);
  }
  async function ge(U) {
    return await R?.indexOf(U) ?? -1;
  }
  function de(U) {
    R?.flash(U);
  }
  function he(U, ue) {
    return R?.itemsBetween(U, ue) ?? [];
  }
  let oe = "";
  xt(() => {
    const U = c().join(`
`);
    !R || U === oe || (oe = U, R.refill());
  });
  let L = null;
  xt(() => {
    const U = d();
    !R || U === L || (L = U, R.refill());
  });
  var re = {
    walkTo: z,
    refresh: Y,
    tileAt: V,
    focusTile: te,
    indexOf: ge,
    flash: de,
    itemsBetween: he
  }, $ = Cv();
  let le;
  var _e = u($);
  return bn(_e, (U) => m(I, U), () => n(I)), bn($, (U) => m(E, U), () => n(E)), N(() => {
    le = Re($, 1, "canvas", null, le, { selecting: i(), framed: l() === "framed" }), ke($, "hidden", !o());
  }), S(e, $), $e(re);
}
var Ov = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), jv = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Nv = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Lv = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Iv = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), zv = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Fv = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Dv(e, t) {
  Ze(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), l = ae(t, "picked", 3, null), o = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ H(() => t.screen.rule !== !1);
  function i(x) {
    return t.screen.label ? t.screen.label(x) : x.key;
  }
  const d = /* @__PURE__ */ H(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : ko(r(), t.screen.toRule(x, s()))
  ]))), f = { exclude: "✕", include: "✓" }, b = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = An(), h = ze(g);
  {
    var k = (x) => {
      var _ = Fv(), y = u(_), E = u(y), I = u(E);
      {
        var R = (P) => {
          var q = Ov();
          S(P, q);
        };
        W(I, (P) => {
          n(c) && P(R);
        });
      }
      var j = v(I), X = u(j), ee = v(j, 3);
      {
        var ne = (P) => {
          var q = jv(), D = u(q);
          N(() => T(D, t.screen.heading[1])), S(P, q);
        };
        W(ee, (P) => {
          t.screen.heading[1] && P(ne);
        });
      }
      var F = v(y);
      Ue(F, 23, a, (P) => P.key, (P, q, D) => {
        const z = /* @__PURE__ */ H(() => n(d).get(n(q).key));
        var Y = zv();
        let V;
        var te = u(Y);
        {
          var ge = (pe) => {
            const be = /* @__PURE__ */ H(() => o().has(n(q).key));
            var Me = Nv(), Ae = u(Me);
            let et;
            var je = u(Ae);
            N(
              (we) => {
                et = Re(Ae, 1, "tick svelte-1v3p82v", null, et, { on: n(be) }), ke(Ae, "aria-checked", n(be)), ke(Ae, "aria-label", `select ${we ?? ""}`), T(je, n(be) ? "✓" : "");
              },
              [() => i(n(q))]
            ), Q("click", Ae, (we) => {
              we.stopPropagation(), t.oncheck(n(q), n(D), we.shiftKey);
            }), S(pe, Me);
          };
          W(te, (pe) => {
            n(c) && pe(ge);
          });
        }
        var de = v(te), he = u(de);
        let oe;
        var L = u(he), re = v(he), $ = v(re);
        {
          var le = (pe) => {
            var be = Lv();
            S(pe, be);
          };
          W($, (pe) => {
            n(q).scope === "whole inventory" && pe(le);
          });
        }
        var _e = v(de), U = u(_e), ue = v(_e), Se = u(ue), ye = v(ue);
        {
          var ie = (pe) => {
            var be = Iv(), Me = u(be);
            N(() => T(Me, n(q).detail ?? "")), S(pe, be);
          };
          W(ye, (pe) => {
            t.screen.heading[1] && pe(ie);
          });
        }
        N(
          (pe, be, Me) => {
            V = Re(Y, 1, "svelte-1v3p82v", null, V, {
              picked: l() === n(q).key,
              clickable: t.screen.sheet !== !1
            }), oe = Re(he, 1, "mark svelte-1v3p82v", null, oe, {
              exclude: n(z) === "exclude",
              include: n(z) === "include"
            }), ke(he, "title", b[n(z)] ?? ""), T(L, f[n(z)] ?? ""), T(re, `${pe ?? ""} `), T(U, be), T(Se, Me);
          },
          [
            () => i(n(q)),
            () => Ke(n(q).paths),
            () => Ct(n(q).bytes)
          ]
        ), Q("click", Y, () => t.onpick(n(q))), S(P, Y);
      }), N(() => T(X, t.screen.heading[0] ?? "")), S(x, _);
    };
    W(h, (x) => {
      a().length && x(k);
    });
  }
  S(e, g), $e();
}
rt(["click"]);
var qv = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), Bv = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), Hv = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Kv = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Wv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Yv = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Uv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Gv = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Vv = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function Xv(e, t) {
  Ze(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), l = ae(t, "busy", 3, !1), o = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  async function f(_) {
    m(i, new Set(n(i)).add(_), !0);
    const y = await t.onload(_), E = new Map(n(o)), I = new Set(n(d));
    y ? (E.set(_, y), I.delete(_)) : I.add(_), m(o, E, !0), m(d, I, !0), m(i, new Set([...n(i)].filter((R) => R !== _)), !0);
  }
  function b(_) {
    if (n(c).has(_)) {
      m(c, new Set([...n(c)].filter((y) => y !== _)), !0);
      return;
    }
    m(c, new Set(n(c)).add(_), !0), n(o).has(_) || f(_);
  }
  let g = -1;
  xt(() => {
    const _ = a();
    if (_ !== g) {
      g = _, n(c).has(t.root) || m(c, new Set(n(c)).add(t.root), !0);
      for (const y of n(c)) f(y);
    }
  });
  const h = /* @__PURE__ */ H(() => {
    const _ = [], y = (j, X, ee, ne, F, P) => {
      const q = n(o).get(j), D = n(c).has(j);
      if (_.push({
        key: j,
        name: X,
        depth: ee,
        paths: ne,
        bytes: F,
        deeper: P,
        expanded: D,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: n(i).has(j),
        failed: n(d).has(j),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _s(r(), j)
      }), !(!D || !q))
        for (const z of q.children)
          y(z.path, z.name, ee + 1, z.paths, z.bytes, z.deeper);
    }, E = n(o).get(t.root), I = E ? E.children.reduce((j, X) => j + X.paths, 0) + E.here.paths : 0, R = E ? E.children.reduce((j, X) => j + X.bytes, 0) + E.here.bytes : 0;
    return y(t.root, t.root, 0, I, R, !0), _;
  }), k = 8;
  var x = Vv();
  Ue(x, 21, () => n(h), (_) => _.key, (_, y) => {
    var E = Gv(), I = ze(E);
    let R;
    var j = u(I);
    let X;
    var ee = v(j, 2);
    {
      var ne = ($) => {
        var le = qv(), _e = u(le);
        N(() => {
          ke(le, "aria-expanded", n(y).expanded), ke(le, "aria-label", `${n(y).expanded ? "collapse" : "expand"} ${n(y).name ?? ""}`), ke(le, "title", n(y).expanded ? "collapse" : "expand"), T(_e, n(y).loading ? "·" : n(y).expanded ? "▾" : "▸");
        }), Q("click", le, () => b(n(y).key)), S($, le);
      }, F = ($) => {
        var le = Bv();
        S($, le);
      };
      W(ee, ($) => {
        n(y).deeper ? $(ne) : $(F, -1);
      });
    }
    var P = v(ee, 2);
    {
      var q = ($) => {
        var le = Hv(), _e = u(le);
        N(() => T(_e, n(y).key)), S($, le);
      }, D = ($) => {
        var le = Kv(), _e = u(le);
        N(() => {
          ke(le, "title", `Show every kept file under ${n(y).key ?? ""}`), T(_e, n(y).name);
        }), Q("click", le, () => t.onpick(n(y))), S($, le);
      };
      W(P, ($) => {
        n(y).depth === 0 ? $(q) : $(D, -1);
      });
    }
    var z = v(P, 2), Y = u(z), V = v(z, 2), te = u(V), ge = v(V, 2), de = v(I, 2);
    {
      var he = ($) => {
        var le = Wv();
        let _e;
        N((U) => _e = pt(le, "", _e, U), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
          })
        ]), S($, le);
      }, oe = ($) => {
        var le = Yv();
        let _e;
        var U = u(le);
        N(
          (ue, Se, ye) => {
            _e = pt(le, "", _e, ue), T(U, `${Se ?? ""} directly here · ${ye ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
            }),
            () => Ke(n(y).here.paths),
            () => Ct(n(y).here.bytes)
          ]
        ), S($, le);
      };
      W(de, ($) => {
        n(y).expanded && n(y).failed ? $(he) : n(y).expanded && n(y).here && n(y).here.paths > 0 && $(oe, 1);
      });
    }
    var L = v(de, 2);
    {
      var re = ($) => {
        var le = Uv();
        let _e;
        N((U) => _e = pt(le, "", _e, U), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, k) * 11 + 18}px`
          })
        ]), S($, le);
      };
      W(L, ($) => {
        n(y).truncated && $(re);
      });
    }
    N(
      ($, le, _e) => {
        R = Re(I, 1, "row svelte-pucy57", null, R, {
          picked: s() === n(y).key,
          gone: n(y).excluded
        }), X = pt(j, "", X, $), T(Y, le), T(te, _e), ge.disabled = l() || n(y).excluded || n(y).depth === 0, ke(ge, "title", n(y).depth === 0 ? "The library root is not excludable from here." : n(y).excluded ? "already excluded" : `Exclude everything under ${n(y).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(y).depth, k) * 11}px` }),
        () => Ke(n(y).paths),
        () => Ct(n(y).bytes)
      ]
    ), Q("click", ge, () => t.onexclude(n(y))), S(_, E);
  }), S(e, x), $e();
}
rt(["click"]);
var Jv = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Qv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Zv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), $v = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), eh = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), th = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), nh = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ah = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function rh(e, t) {
  Ze(t, !0);
  const a = "photos.glass", r = [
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
  let c = /* @__PURE__ */ J(Je(au())), i = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), f = /* @__PURE__ */ J(Je(bo())), b = /* @__PURE__ */ J(Je(window.innerWidth));
  const g = (D) => n(f) === "light" ? D.light : D.dark, h = (D) => D in Xn ? Xn : Mn, k = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, x = /* @__PURE__ */ H(() => JSON.stringify(n(c), null, 2));
  tn(() => {
    const D = localStorage.getItem(a);
    if (D)
      try {
        m(c, Or(JSON.parse(D)), !0);
        return;
      } catch {
      }
    gs();
  });
  function _(D) {
    m(c, Or({ ...n(c), ...D }), !0), localStorage.setItem(a, JSON.stringify(n(c))), m(d, !1);
  }
  function y(D) {
    m(c, Or(D), !0), localStorage.setItem(a, JSON.stringify(n(c))), m(d, !1);
  }
  function E(D) {
    _({ [D]: h(D)[D] });
  }
  function I() {
    m(f, mo(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(x)), m(d, !0);
  }
  var j = ah();
  let X;
  var ee = u(j), ne = v(u(ee), 4), F = u(ne), P = v(ee, 2);
  {
    var q = (D) => {
      var z = nh();
      {
        const Ae = (je, we = hn, Ne = hn, We = hn) => {
          var Xe = Jv();
          let nt;
          N(() => {
            nt = Re(Xe, 1, "undo svelte-1hh0fwb", null, nt, { idle: !Ne() }), ke(Xe, "aria-label", `Reset ${we() ?? ""}`);
          }), Q("click", Xe, function(...st) {
            We()?.apply(this, st);
          }), S(je, Xe);
        };
        var Y = v(u(z), 2);
        Ue(Y, 17, () => r, Sn, (je, we) => {
          var Ne = Zv(), We = u(Ne), Xe = u(We), nt = v(We, 2), st = u(nt), vt = v(nt, 2);
          Ue(vt, 17, () => n(we).rows, Sn, (wt, Mt) => {
            var ct = /* @__PURE__ */ H(() => wa(n(Mt), 5));
            let ut = () => n(ct)[0], Pe = () => n(ct)[1], gt = () => n(ct)[2], ce = () => n(ct)[3], Te = () => n(ct)[4];
            const He = /* @__PURE__ */ H(() => n(c)[ut()] !== h(ut())[ut()]), Ge = /* @__PURE__ */ H(() => typeof ce() == "function" ? ce()(n(b)) : ce());
            var Fe = Qv();
            let Le;
            var C = u(Fe), K = u(C), fe = v(C, 2), xe = v(fe, 2), Ce = v(xe, 2);
            Ae(Ce, Pe, () => n(He), () => () => E(ut())), N(() => {
              Le = Re(Fe, 1, "row svelte-1hh0fwb", null, Le, { moved: n(He) }), T(K, Pe()), ke(fe, "min", gt()), ke(fe, "max", n(Ge)), ke(fe, "step", Te()), ke(fe, "aria-label", Pe()), pa(fe, n(c)[ut()]), ke(xe, "min", gt()), ke(xe, "max", n(Ge)), ke(xe, "step", Te()), ke(xe, "aria-label", `${Pe() ?? ""} value`), pa(xe, n(c)[ut()]);
            }), Q("input", fe, (Oe) => _({ [ut()]: Number(Oe.currentTarget.value) })), Q("input", xe, (Oe) => _({ [ut()]: Number(Oe.currentTarget.value) })), S(wt, Fe);
          }), N(() => {
            T(Xe, n(we).title), T(st, n(we).note);
          }), S(je, Ne);
        });
        var V = v(Y, 2), te = u(V), ge = v(V, 2), de = u(ge), he = v(ge, 2);
        Ue(he, 17, () => nu, Sn, (je, we) => {
          const Ne = /* @__PURE__ */ H(() => g(n(we))), We = /* @__PURE__ */ H(() => n(c)[n(Ne)]), Xe = /* @__PURE__ */ H(() => n(we).base[n(Ne)]);
          var nt = eh(), st = u(nt), vt = u(st), wt = v(vt), Mt = u(wt), ct = v(st, 2), ut = u(ct), Pe = v(ct, 2);
          Ue(Pe, 17, () => l, Sn, (He, Ge) => {
            var Fe = /* @__PURE__ */ H(() => wa(n(Ge), 3));
            let Le = () => n(Fe)[0], C = () => n(Fe)[1], K = () => n(Fe)[2];
            const fe = /* @__PURE__ */ H(() => n(We)[Le()] !== n(Xe)[Le()]);
            var xe = $v();
            let Ce;
            var Oe = u(xe), qe = u(Oe), p = v(Oe, 2), w = v(p, 2), O = v(w, 2);
            Ae(O, C, () => n(fe), () => () => _({
              [n(Ne)]: { ...n(We), [Le()]: n(Xe)[Le()] }
            })), N(() => {
              Ce = Re(xe, 1, "row svelte-1hh0fwb", null, Ce, { moved: n(fe) }), T(qe, C()), ke(p, "max", K()), ke(p, "step", K() === 1 ? 0.01 : 1), ke(p, "aria-label", `${n(f) ?? ""} ${s[n(we).dark].title ?? ""} ${C() ?? ""}`), pa(p, n(We)[Le()]), ke(w, "max", K()), ke(w, "step", K() === 1 ? 0.01 : 1), ke(w, "aria-label", `${n(f) ?? ""} ${s[n(we).dark].title ?? ""} ${C() ?? ""} value`), pa(w, n(We)[Le()]);
            }), Q("input", p, (B) => _({
              [n(Ne)]: {
                ...n(We),
                [Le()]: Number(B.currentTarget.value)
              }
            })), Q("input", w, (B) => _({
              [n(Ne)]: {
                ...n(We),
                [Le()]: Number(B.currentTarget.value)
              }
            })), S(He, xe);
          });
          var gt = v(Pe, 2);
          let ce;
          var Te = u(gt);
          N(
            (He, Ge) => {
              T(vt, `${s[n(we).dark].title ?? ""} `), T(Mt, n(f)), T(ut, s[n(we).dark].note), ce = pt(gt, "", ce, He), T(Te, Ge);
            },
            [
              () => ({ background: k(n(We)) }),
              () => k(n(We))
            ]
          ), S(je, nt);
        });
        var oe = v(he, 2), L = v(u(oe), 4);
        let et;
        var re = u(L), $ = u(re), le = v(re, 2);
        Ae(le, () => "Blur at the edge", () => n(c).blurEdge !== Xn.blurEdge, () => () => E("blurEdge"));
        var _e = v(oe, 2), U = v(u(_e), 4);
        Ue(U, 21, () => o, Sn, (je, we) => {
          var Ne = /* @__PURE__ */ H(() => wa(n(we), 2));
          let We = () => n(Ne)[0], Xe = () => n(Ne)[1];
          var nt = th(), st = u(nt), vt = u(st), wt = v(st);
          N(() => {
            T(vt, We()), T(wt, ` — ${Xe() ?? ""}`);
          }), S(je, nt);
        });
        var ue = v(_e, 2), Se = v(u(ue), 4), ye = u(Se), ie = v(ye, 2), pe = v(ie, 2), be = u(pe), Me = v(Se, 2);
        N(() => {
          T(te, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), T(de, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), et = Re(L, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Xn.blurEdge }), Dc($, n(c).blurEdge), T(be, n(d) ? "Copied" : "Copy"), pa(Me, n(x));
        }), Q("click", ge, I), Q("change", $, (je) => _({ blurEdge: je.currentTarget.checked })), Q("click", ye, () => y(Mn)), Q("click", ie, () => y(Xn)), Q("click", pe, R);
      }
      S(D, z);
    };
    W(P, (D) => {
      n(i) && D(q);
    });
  }
  N(() => {
    X = Re(j, 1, "tuner svelte-1hh0fwb", null, X, { folded: !n(i) }), ke(ne, "title", n(i) ? "Fold away" : "Open"), T(F, n(i) ? "–" : "+");
  }), so("innerWidth", (D) => m(b, D, !0)), Q("click", ne, () => m(i, !n(i))), S(e, j), $e();
}
rt(["click", "input", "change"]);
function Fr(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var sh = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), lh = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), oh = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), ih = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), ch = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), uh = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), dh = /* @__PURE__ */ A('<p class="blurb"> </p>'), fh = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), vh = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), hh = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), ph = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), gh = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), _h = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), bh = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), mh = /* @__PURE__ */ A("<div> </div>"), wh = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function yh(e, t) {
  Ze(t, !0);
  const a = location.pathname === "/tune";
  let r = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ J(Je([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(!1), x = /* @__PURE__ */ J(!1), _ = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), I = /* @__PURE__ */ J(null), R = /* @__PURE__ */ J(0), j = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(Je({})), ee = /* @__PURE__ */ J("newest"), ne = /* @__PURE__ */ J(Je(Jd())), F = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Y = /* @__PURE__ */ H(() => n(q) ? n(D) : n(P)), V = /* @__PURE__ */ H(() => n(q) ? n(z) : n(E));
  let te = /* @__PURE__ */ J(null), ge = /* @__PURE__ */ J(!1), de = /* @__PURE__ */ J(Je([])), he = /* @__PURE__ */ J(null), oe = null;
  const L = /* @__PURE__ */ H(() => nl[n(s)]), re = /* @__PURE__ */ H(() => n(L).table !== !1), $ = /* @__PURE__ */ H(() => n(re) || n(L).tree === !0), le = /* @__PURE__ */ H(() => n(L).sheet !== !1 && (n(i) !== null || !n($))), _e = /* @__PURE__ */ H(() => ({
    sort: n(ee),
    ...sl(n(ne)),
    ...Object.fromEntries(Object.entries(n(X)).filter(([, M]) => M.length > 0))
  })), U = /* @__PURE__ */ H(() => n(X).kind?.length ? { kind: n(X).kind } : {}), ue = /* @__PURE__ */ H(() => ({
    sort: "oldest",
    day: n(q)?.day,
    ...sl(n(ne)),
    ...n(U)
  })), Se = /* @__PURE__ */ H(() => n(ne).on ? n(ne).look : "plain"), ye = /* @__PURE__ */ H(() => n(de).map((M) => M.key)), ie = /* @__PURE__ */ H(() => gv(n(de))), pe = /* @__PURE__ */ H(() => Mo(n(ne)));
  xt(() => {
    n(pe), Ft(() => {
      m(de, [], !0);
    });
  }), xt(() => {
    n(_e), Ft(() => {
      m(he, null);
    });
  });
  const be = /* @__PURE__ */ H(() => n(r) === "grid" ? `grid:${JSON.stringify(n(_e))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Me = /* @__PURE__ */ H(() => n(L).rule === !1 || n(d).size === 0 ? [] : n(o).filter((M) => n(d).has(M.key)).map((M) => n(L).toRule(M, n(l))).filter((M) => M && ko(n(b)?.rules ?? [], M) !== "exclude")), Ae = /* @__PURE__ */ H(() => (n(b)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), et = Yc();
  function je(M) {
    m(I, String(M), !0);
  }
  async function we(M) {
    try {
      return m(I, null), await M();
    } catch (Z) {
      return je(Z), null;
    }
  }
  const Ne = Uc(
    () => {
      m(x, !0), we(async () => {
        const M = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: Z, value: me } = await et(() => it.counts(n(i), M));
        Z || m(b, me, !0);
      }).finally(() => {
        m(x, !1);
      });
    },
    220
  );
  async function We() {
    m(g, "loading");
    const M = await we(() => it.files());
    m(g, M, !0), m(k, !1), m(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Xe(M = !1) {
    if (n(r) !== "triage" || !n(re)) {
      m(o, [], !0);
      return;
    }
    m(y, !0);
    const Z = n(L).name === "source_folder" && n(l) ? { root: n(l) } : {};
    M && (Z.live = "1");
    const me = await we(() => it.screen(n(L).name, Z));
    m(o, me?.rows ?? [], !0), m(y, !1);
  }
  let nt = !1;
  xt(() => {
    n(s), n(r), Ft(() => {
      m(c, null), m(i, null), m(l, null), Mt(), n(r) === "triage" && (Xe(), Ne.now(), nt || (nt = !0, We()));
    });
  }), xt(() => {
    n(l), Ft(() => {
      n(r) === "triage" && (Mt(), Xe());
    });
  }), tn(() => {
    we(async () => {
      m(j, await it.facets(), !0);
    });
  }), xt(() => {
    if (!n(j)) return;
    const M = n(j).stacking?.levels ?? [];
    Ft(() => {
      const Z = Qd(n(ne), M);
      Z !== n(ne) && m(ne, rl(Z), !0);
    });
  });
  function st(M, Z) {
    m(X, { ...n(X), [M]: Z }, !0);
  }
  function vt(M) {
    if (n(L).sheet !== !1) {
      if (n(L).drill && !n(l)) {
        m(c, M.key, !0), m(
          i,
          {
            ...n(L).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(l, M.key, !0);
        return;
      }
      m(c, M.key, !0), m(
        i,
        {
          ...n(L).toRule(M, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ne();
    }
  }
  function wt(M, Z, me) {
    const at = new Set(n(d)), lt = !at.has(M.key), It = me && n(f) !== null ? n(o).findIndex((yt) => yt.key === n(f)) : -1, [mt, Tt] = It < 0 ? [Z, Z] : It < Z ? [It, Z] : [Z, It];
    for (let yt = mt; yt <= Tt; yt++)
      lt ? at.add(n(o)[yt].key) : at.delete(n(o)[yt].key);
    m(d, at, !0), m(f, M.key, !0);
  }
  function Mt() {
    m(d, /* @__PURE__ */ new Set(), !0), m(f, null);
  }
  function ct(M) {
    m(i, M, !0), m(
      c,
      null
      // it no longer corresponds to a row
    ), Ne();
  }
  function ut(M = !1) {
    m(i, null), m(c, null), M && m(l, null), Ne.now();
  }
  async function Pe() {
    m(
      k,
      !0
      // the distinct-content number now says so on its face
    ), tc(R), await Xe(), Ne.now();
  }
  async function gt() {
    if (!n(i)) return;
    m(_, !0);
    const M = n(i).at === "end" ? void 0 : 0, Z = await we(() => it.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(L).id} ${n(L).title}`
      },
      M
    ));
    m(_, !1), Z && (m(i, null), m(c, null), await Pe());
  }
  async function ce() {
    const M = n(Me);
    if (!M.length) {
      Mt();
      return;
    }
    m(_, !0);
    for (const Z of M)
      if (!await we(() => it.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(L).id} ${n(L).title}`
      }))) break;
    m(_, !1), Mt(), m(i, null), m(c, null), await Pe();
  }
  async function Te(M) {
    if (!M || _s(n(Ae), M)) return;
    m(_, !0);
    const Z = await we(() => it.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(L).id} ${n(L).title}`
    }));
    m(_, !1), Z && await Pe();
  }
  const He = (M) => Te(yo(M.p ?? "")), Ge = (M) => Te(M.key);
  async function Fe(M) {
    m(_, !0), await we(() => it.deleteRule(M.id)), m(_, !1), await Pe();
  }
  async function Le(M, Z) {
    m(_, !0), await we(() => it.moveRule(M.id, Z)), m(_, !1), await Pe();
  }
  async function C() {
    await we(async () => {
      m(j, await it.facets(), !0);
    });
  }
  async function K(M, Z) {
    const me = await we(() => it.override(M.s, Z));
    return me ? (m(k, !0), Ne(), me.decision) : M.o ?? null;
  }
  async function fe(M) {
    if (n(r) !== "grid") return it.page(n(i), M);
    const Z = n(be), me = await it.photos({ limit: 500, ...n(_e), ...M || {} });
    return n(de).length && Z === n(be) && m(de, vv(n(de), me.photos.map(nr)), !0), me;
  }
  const xe = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Ce(M, Z, me, at = !1) {
    if (n(r) === "grid") {
      if (n(ge) && !n(q)) {
        if (at && n(he) !== null) {
          const lt = n(P)?.itemsBetween(n(he), me) ?? [];
          m(de, cl(n(de), lt.map(nr), !qe(M)), !0);
        } else
          m(de, pv(n(de), nr(M)), !0);
        m(he, me, !0);
        return;
      }
      Oe(M, Z, me);
      return;
    }
    we(() => it.revealOrigin(M.id));
  }
  function Oe(M, Z, me) {
    m(
      F,
      {
        name: M.k ?? null,
        frames: xe(M),
        cover: M.id,
        origin: Z && Av(Z),
        prints: Z ? Rv(Z) : /* @__PURE__ */ new Map(),
        at: me,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const qe = (M) => n(de).some((Z) => Z.key === ms(M));
  function p(M, Z) {
    oe = {
      from: n(de),
      adding: M === null || !qe(M)
    }, Z !== null && m(he, Z, !0);
  }
  function w(M) {
    m(de, cl(oe.from, M.map(nr), oe.adding), !0);
  }
  function O() {
    oe = null;
  }
  function B() {
    m(de, [], !0), m(he, null);
  }
  const se = /* @__PURE__ */ H(() => n(F) !== null && Fr(n(F).at, -1, n(V).count, n(V).exhausted) !== null), G = /* @__PURE__ */ H(() => n(F) !== null && Fr(n(F).at, 1, n(V).count, n(V).exhausted) !== null), ve = 120;
  let Ee = !1, Ie = 0;
  async function Ve(M, Z = !1) {
    const me = performance.now();
    if (!n(F) || Ee || Z && me - Ie < ve) return;
    const at = Fr(n(F).at, M, n(V).count, n(V).exhausted);
    if (at !== null) {
      Ie = me, Ee = !0;
      try {
        const lt = await n(Y)?.walkTo(at);
        if (!lt || !n(F)) return;
        Oe(lt.item, lt.tile, at);
      } finally {
        Ee = !1;
      }
    }
  }
  async function Qe() {
    const M = n(F)?.at ?? null;
    m(F, null), await vr(), M !== null && n(Y)?.focusTile(M);
  }
  function tt(M) {
    we(() => it.revealPhoto(M.id));
  }
  let _t = /* @__PURE__ */ J(!1);
  async function Ut(M) {
    if (n(_t)) return !1;
    m(_t, !0);
    try {
      return await we(async () => (await it.fixStack(M), !0)) ? (n(
        q
        // hidden, so it waits until it is shown
      ) && n(P)?.refresh(), await n(Y)?.refresh(), !0) : !1;
    } finally {
      m(_t, !1);
    }
  }
  async function bt(M, Z) {
    const { frames: me, cover: at, taken: lt } = n(F), It = M === "cover" ? kf(me, Z) : M === "remove" ? xf(Z) : Sf(me, lt);
    if (!await Ut(It) || !n(F)) return;
    const mt = M === "remove" ? me.filter((At) => At.id !== Z.id) : me, Tt = M === "cover" ? Z : mt.find((At) => At.id === at) ?? mt[0], yt = await n(Y)?.indexOf(Tt.id) ?? -1;
    if (!n(F)) return;
    if (yt < 0) {
      m(F, null);
      return;
    }
    const { item: oa, tile: ia } = n(Y).tileAt(yt);
    Oe(oa, ia, yt), n(F).still = !0, n(F).taken = M === "remove" ? [...lt, Z.s] : M === "reset" ? [] : lt;
  }
  async function ht() {
    const [M] = n(de)[0].ids;
    if (!await Ut(yf(n(de)))) return;
    B();
    const Z = await n(P)?.indexOf(M) ?? -1;
    Z >= 0 && n(P).flash(Z);
  }
  function Lt(M, Z, me, at, lt) {
    m(te, { item: M, tile: Z, at: me, x: at, y: lt }, !0);
  }
  function Yn({ item: M, tile: Z, at: me }) {
    return [
      { label: "Open", run: () => Oe(M, Z, me) },
      ...n(q) ? [] : [{ label: "Same day", run: () => Ln(M.id, me) }],
      { label: "Show in folder", run: () => tt(M) }
    ];
  }
  const la = (M) => it.day({ photo: M, ...n(U) }).catch(() => null), jn = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Nn(M) {
    const Z = await we(() => it.day({ ...M, ...n(U) }));
    return Z && !Z.day && je("That photo has no date, so it is not in any day."), Z?.day ? Z : null;
  }
  let nn = null;
  async function Ln(M, Z) {
    const me = await Nn({ photo: M });
    !me || n(q) || (m(F, null), nn = Z, history.pushState({ photo: M, entered: !0 }, "", jn(me.day)), m(q, { ...me, photo: M }, !0));
  }
  async function To(M) {
    const Z = await Nn({ day: M });
    !Z || !n(q) || (history.replaceState({ ...history.state, photo: null }, "", jn(Z.day)), m(q, { ...Z, photo: null }, !0));
  }
  function Ao() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", jn(null)), ws();
  }
  async function ws() {
    m(F, null), m(te, null), n(q) && (m(q, null), await vr(), nn !== null && n(P)?.flash(nn), nn = null);
  }
  async function ys() {
    const M = new URLSearchParams(location.search).get("day"), Z = M ? await Nn({ day: M }) : null;
    if (!Z) {
      ws();
      return;
    }
    m(F, null), m(te, null), m(q, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  tn(ys), xt(() => {
    const M = n(q)?.photo, Z = n(D);
    !M || !Z || Ft(async () => {
      const me = await Z.indexOf(M);
      me < 0 || n(q)?.photo !== M || (await Z.walkTo(me), Z.flash(me));
    });
  });
  const Ro = (M) => it.photos({ limit: 500, ...n(ue), ...M || {} });
  function Po() {
    we(() => navigator.clipboard.writeText(bv(
      {
        stacking: n(ne),
        sort: n(ee),
        filters: n(X)
      },
      n(de)
    )));
  }
  var ks = wh();
  jt("popstate", Dt, ys);
  var xs = ze(ks);
  {
    var Co = (M) => {
      {
        let Z = /* @__PURE__ */ H(() => n(ne).on && n(de).length > 1 ? ht : null);
        wf(M, {
          get facets() {
            return n(j);
          },
          get filters() {
            return n(X);
          },
          get sort() {
            return n(ee);
          },
          get stacking() {
            return n(ne);
          },
          get total() {
            return n(V).total;
          },
          get tiles() {
            return n(V).tiles;
          },
          get stacked() {
            return n(V).stacked;
          },
          get loading() {
            return n(V).loading;
          },
          get day() {
            return n(q);
          },
          onday: To,
          onleaveday: Ao,
          get selecting() {
            return n(ge);
          },
          get selectedTally() {
            return n(ie);
          },
          onfilter: st,
          onsort: (me) => m(ee, me, !0),
          onstack: (me) => m(ne, rl(me), !0),
          onclear: () => m(X, {}, !0),
          onselecting: (me) => {
            m(ge, me, !0), me || B();
          },
          onshare: Po,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(_t);
          },
          ondeselect: B,
          ontriage: () => m(r, "triage")
        });
      }
    };
    W(xs, (M) => {
      n(r) === "grid" && M(Co);
    });
  }
  var Ss = v(xs, 2);
  {
    var Oo = (M) => {
      rh(M, {});
    };
    W(Ss, (M) => {
      a && M(Oo);
    });
  }
  var kr = v(Ss, 2);
  let Es;
  var Ms = u(kr);
  {
    var jo = (M) => {
      var Z = uh(), me = u(Z), at = u(me), lt = v(me, 2);
      Ue(lt, 21, () => nl, Sn, (At, an, In) => {
        var zn = sh();
        let ca;
        var ua = u(zn), ot = u(ua), Bt = v(ua, 1, !0);
        N(() => {
          ca = Re(zn, 1, "nav svelte-1n46o8q", null, ca, { on: In === n(s) }), T(ot, n(an).id), T(Bt, n(an).title);
        }), Q("click", zn, () => m(s, In, !0)), S(At, zn);
      });
      var It = v(lt, 2);
      {
        var mt = (At) => {
          var an = ch(), In = ze(an), zn = u(In);
          {
            var ca = (Ot) => {
              var zt = lh(), da = ze(zt), Pa = /* @__PURE__ */ H(() => ut.bind(null, !0)), xr = v(da, 2), Sr = u(xr);
              N(() => T(Sr, `inside ${n(l) ?? ""}`)), Q("click", da, function(...Er) {
                n(Pa)?.apply(this, Er);
              }), S(Ot, zt);
            }, ua = (Ot) => {
              var zt = oh(), da = u(zt);
              N(() => T(da, n(L).relive)), Q("click", zt, () => Xe(!0)), S(Ot, zt);
            };
            W(zn, (Ot) => {
              n(L).drill && n(l) ? Ot(ca) : n(L).relive && Ot(ua, 1);
            });
          }
          var ot = v(In, 2);
          {
            var Bt = (Ot) => {
              var zt = ih();
              S(Ot, zt);
            };
            W(ot, (Ot) => {
              n(y) && Ot(Bt);
            });
          }
          var Fn = v(ot, 2);
          {
            let Ot = /* @__PURE__ */ H(() => n(b)?.rules ?? []);
            Dv(Fn, {
              get rows() {
                return n(o);
              },
              get screen() {
                return n(L);
              },
              get root() {
                return n(l);
              },
              get checked() {
                return n(d);
              },
              get rules() {
                return n(Ot);
              },
              get picked() {
                return n(c);
              },
              onpick: vt,
              oncheck: wt
            });
          }
          S(At, an);
        };
        W(It, (At) => {
          n(re) && At(mt);
        });
      }
      var Tt = v(It, 2);
      {
        var yt = (At) => {
          Xv(At, {
            get root() {
              return Ta;
            },
            get version() {
              return n(R);
            },
            get excludedDirs() {
              return n(Ae);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(_);
            },
            onload: (an) => we(() => it.tree(an)),
            onpick: vt,
            onexclude: Ge
          });
        };
        W(Tt, (At) => {
          n(L).tree && At(yt);
        });
      }
      var oa = v(Tt, 2);
      {
        let At = /* @__PURE__ */ H(() => n(b)?.rules ?? []), an = /* @__PURE__ */ H(() => n(b)?.unmatched ?? null);
        fv(oa, {
          get rules() {
            return n(At);
          },
          get unmatched() {
            return n(an);
          },
          get busy() {
            return n(_);
          },
          ondelete: Fe,
          onmove: Le
        });
      }
      var ia = v(oa, 2);
      tv(ia, { oncomplete: C }), Q("click", at, () => m(r, "grid")), S(M, Z);
    };
    W(Ms, (M) => {
      n(r) === "triage" && M(jo);
    });
  }
  var No = v(Ms, 2), Ts = u(No);
  {
    var Lo = (M) => {
      var Z = ph(), me = ze(Z), at = u(me), lt = v(me, 2), It = u(lt), mt = v(lt, 2);
      {
        var Tt = (ot) => {
          var Bt = dh(), Fn = u(Bt);
          N(() => T(Fn, n(L).note)), S(ot, Bt);
        };
        W(mt, (ot) => {
          n(L).note && ot(Tt);
        });
      }
      var yt = v(mt, 2);
      {
        var oa = (ot) => {
          Yf(ot, {
            get screen() {
              return n(L);
            }
          });
        };
        W(yt, (ot) => {
          n(L).name === "dimensions" && ot(oa);
        });
      }
      var ia = v(yt, 2);
      zd(ia, {
        get counts() {
          return n(b);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(k);
        },
        get candidate() {
          return n(i);
        },
        get busy() {
          return n(x);
        },
        onfiles: We
      });
      var At = v(ia, 2);
      {
        var an = (ot) => {
          var Bt = fh(), Fn = u(Bt), Ot = u(Fn), zt = v(Fn, 2), da = u(zt), Pa = v(zt, 2), xr = v(Pa, 2), Sr = u(xr);
          {
            var Er = (Dn) => {
              var fa = Tn("already excluded — nothing left to write");
              S(Dn, fa);
            }, Wo = (Dn) => {
              var fa = Tn();
              N((Yo) => T(fa, `one exclude rule each, at the end of the order${Yo ?? ""}`), [
                () => n(Me).length < n(d).size ? ` · ${Ke(n(d).size - n(Me).length)} already excluded, skipped` : ""
              ]), S(Dn, fa);
            };
            W(Sr, (Dn) => {
              n(Me).length ? Dn(Wo, -1) : Dn(Er);
            });
          }
          N(
            (Dn, fa) => {
              T(Ot, `${Dn ?? ""} ticked`), zt.disabled = n(_) || !n(Me).length, T(da, fa), Pa.disabled = n(_);
            },
            [
              () => Ke(n(d).size),
              () => n(_) ? "saving…" : `Exclude ${Ke(n(Me).length)}`
            ]
          ), Q("click", zt, ce), Q("click", Pa, Mt), S(ot, Bt);
        };
        W(At, (ot) => {
          n(d).size && ot(an);
        });
      }
      var In = v(At, 2);
      ov(In, {
        get candidate() {
          return n(i);
        },
        get screen() {
          return n(L);
        },
        get saving() {
          return n(_);
        },
        onedit: ct,
        onconfirm: gt,
        onclear: ut
      });
      var zn = v(In, 2);
      {
        var ca = (ot) => {
          var Bt = vh(), Fn = u(Bt);
          N((Ot, zt) => T(Fn, `${Ot ?? ""}${zt ?? ""} loaded${n(E).exhausted ? " · all of them" : ""}${n(E).loading ? " · loading…" : ""} `), [
            () => Ke(n(E).count),
            () => n(E).total ? " of " + Ke(n(E).total) : ""
          ]), S(ot, Bt);
        }, ua = (ot) => {
          var Bt = hh();
          S(ot, Bt);
        };
        W(zn, (ot) => {
          n(le) ? ot(ca) : n(L).sheet === !1 && ot(ua, 1);
        });
      }
      N(() => {
        T(at, `${n(L).id ?? ""} · ${n(L).title ?? ""}`), T(It, n(L).blurb);
      }), S(M, Z);
    };
    W(Ts, (M) => {
      n(r) === "triage" && M(Lo);
    });
  }
  var As = v(Ts, 2);
  {
    var Io = (M) => {
      {
        let Z = /* @__PURE__ */ H(() => n(r) === "grid" ? null : n(b)?.page_paths ?? null), me = /* @__PURE__ */ H(() => n(r) === "triage"), at = /* @__PURE__ */ H(() => n(r) === "grid" && n(ge)), lt = /* @__PURE__ */ H(() => n(r) === "grid" ? n(Se) : "plain"), It = /* @__PURE__ */ H(() => !n(q)), mt = /* @__PURE__ */ H(() => n(r) === "grid" ? Lt : null);
        bn(
          pl(M, {
            get key() {
              return n(be);
            },
            fetchPage: fe,
            get total() {
              return n(Z);
            },
            get triage() {
              return n(me);
            },
            get excludedDirs() {
              return n(Ae);
            },
            get selecting() {
              return n(at);
            },
            get selectedKeys() {
              return n(ye);
            },
            get look() {
              return n(lt);
            },
            get active() {
              return n(It);
            },
            get onMenu() {
              return n(mt);
            },
            onActivate: Ce,
            onOverride: K,
            onExcludeFolder: He,
            onSweepStart: p,
            onSweepMove: w,
            onSweepEnd: O,
            onState: (Tt) => m(E, { ...n(E), ...Tt }, !0)
          }),
          (Tt) => m(P, Tt, !0),
          () => n(P)
        );
      }
    };
    W(As, (M) => {
      (n(le) || n(r) === "grid") && M(Io);
    });
  }
  var Rs = v(As, 2);
  {
    var zo = (M) => {
      var Z = bh(), me = u(Z);
      {
        var at = (mt) => {
          var Tt = gh(), yt = v(ze(Tt), 2);
          Q("click", yt, () => m(X, {}, !0)), S(mt, Tt);
        }, lt = /* @__PURE__ */ H(() => Object.values(n(X)).some((mt) => mt.length) && !n(q)), It = (mt) => {
          var Tt = _h(), yt = v(ze(Tt), 2);
          Q("click", yt, () => location.assign("/add")), S(mt, Tt);
        };
        W(me, (mt) => {
          n(lt) ? mt(at) : mt(It, -1);
        });
      }
      S(M, Z);
    };
    W(Rs, (M) => {
      n(r) === "grid" && n(V).total === 0 && !n(V).loading && M(zo);
    });
  }
  var Fo = v(Rs, 2);
  {
    var Do = (M) => {
      {
        let Z = /* @__PURE__ */ H(() => JSON.stringify(n(ue)));
        bn(
          pl(M, {
            get key() {
              return n(Z);
            },
            fetchPage: Ro,
            get look() {
              return n(Se);
            },
            onMenu: Lt,
            onActivate: Ce,
            onState: (me) => m(z, { ...n(z), ...me }, !0)
          }),
          (me) => m(D, me, !0),
          () => n(D)
        );
      }
    };
    W(Fo, (M) => {
      n(q) && M(Do);
    });
  }
  var Ps = v(kr, 2);
  {
    var qo = (M) => {
      {
        let Z = /* @__PURE__ */ H(() => n(q) ? null : (me) => Ln(me, n(F).at));
        Df(M, {
          get frames() {
            return n(F).frames;
          },
          get cover() {
            return n(F).cover;
          },
          get origin() {
            return n(F).origin;
          },
          get prints() {
            return n(F).prints;
          },
          get name() {
            return n(F).name;
          },
          get still() {
            return n(F).still;
          },
          get fixing() {
            return n(_t);
          },
          onfix: bt,
          caption: la,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(se);
          },
          get forward() {
            return n(G);
          },
          onstep: Ve,
          onreveal: tt,
          onclose: Qe
        });
      }
    };
    W(Ps, (M) => {
      n(F) && M(qo);
    });
  }
  var Cs = v(Ps, 2);
  {
    var Bo = (M) => {
      {
        let Z = /* @__PURE__ */ H(() => Yn(n(te)));
        co(M, {
          get x() {
            return n(te).x;
          },
          get y() {
            return n(te).y;
          },
          get items() {
            return n(Z);
          },
          onclose: () => m(te, null)
        });
      }
    };
    W(Cs, (M) => {
      n(te) && M(Bo);
    });
  }
  var Ho = v(Cs, 2);
  {
    var Ko = (M) => {
      var Z = mh();
      let me;
      var at = u(Z);
      N(() => {
        me = Re(Z, 1, "status", null, me, { bare: n(r) === "grid" }), T(at, n(I));
      }), S(M, Z);
    };
    W(Ho, (M) => {
      n(I) && M(Ko);
    });
  }
  N(() => Es = Re(kr, 1, "shell", null, Es, { bare: n(r) === "grid" })), S(e, ks), $e();
}
rt(["click"]);
Au();
gs();
wc(location.pathname === "/add" ? Td : yh, { target: document.getElementById("app") });
