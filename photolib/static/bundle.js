var as = Array.isArray, Yo = Array.prototype.indexOf, or = Array.prototype.includes, br = Array.from, Uo = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, Go = Object.getOwnPropertyDescriptors, Vo = Object.prototype, Xo = Array.prototype, pl = Object.getPrototypeOf, Os = Object.isExtensible;
function Jo(e) {
  return typeof e == "function";
}
const hn = () => {
};
function Qo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function gl() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function Zo(e, t, a = !1) {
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
const Pt = 2, ka = 4, mr = 8, _l = 1 << 24, Qt = 16, $t = 32, Pn = 64, Dr = 128, Zt = 512, xt = 1024, St = 2048, un = 4096, qt = 8192, Yt = 16384, sa = 32768, qr = 1 << 25, Kn = 65536, ir = 1 << 17, $o = 1 << 18, Aa = 1 << 19, ei = 1 << 20, pn = 1 << 25, aa = 65536, cr = 1 << 21, ya = 1 << 22, Hn = 1 << 23, $n = Symbol("$state"), ti = Symbol("legacy props"), ni = Symbol(""), bl = Symbol("attributes"), Br = Symbol("class"), Hr = Symbol("style"), Kr = Symbol("text"), ar = Symbol("form reset"), Ga = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ai = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function ri(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function si() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function li(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function oi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ii() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ci(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ui() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function di(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function fi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function vi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function hi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function pi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const gi = 1, _i = 2, ml = 4, bi = 8, mi = 16, wi = 1, yi = 4, ki = 8, xi = 16, Si = 1, Ei = 2, Mi = 4, wl = 1, Ti = 2, yt = Symbol("uninitialized"), Ai = "http://www.w3.org/1999/xhtml";
function Ri() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Pi() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ci() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function yl(e) {
  return e === this.v;
}
function Oi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function kl(e) {
  return !Oi(e, this.v);
}
let Nt = null;
function xa(e) {
  Nt = e;
}
function Qe(e, t = !1, a) {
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
function Ze(e) {
  var t = (
    /** @type {ComponentContext} */
    Nt
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      ql(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Nt = t.p, e ?? /** @type {T} */
  {};
}
function xl() {
  return !0;
}
let Jn = [];
function Sl() {
  var e = Jn;
  Jn = [], Qo(e);
}
function ln(e) {
  if (Jn.length === 0 && !Da) {
    var t = Jn;
    queueMicrotask(() => {
      t === Jn && Sl();
    });
  }
  Jn.push(e);
}
function ji() {
  for (; Jn.length > 0; )
    Sl();
}
function El(e) {
  var t = Be;
  if (t === null)
    return Ke.f |= Hn, e;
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
const Ni = -7169;
function ft(e, t) {
  e.f = e.f & Ni | t;
}
function rs(e) {
  (e.f & Zt) !== 0 || e.deps === null ? ft(e, xt) : ft(e, un);
}
function Ml(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Pt) === 0 || (t.f & aa) === 0 || (t.f ^= aa, Ml(
        /** @type {Derived} */
        t.deps
      ));
}
function Tl(e, t, a) {
  (e.f & St) !== 0 ? t.add(e) : (e.f & un) !== 0 && a.add(e), Ml(e.deps), ft(e, xt);
}
let Za = !1;
function Li(e) {
  var t = Za;
  try {
    return Za = !1, [e(), Za];
  } finally {
    Za = t;
  }
}
function Ii(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, ln(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let js = !1;
function zi() {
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
function Fi(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  Xa(() => {
    for (var l of t)
      e.removeEventListener(l, a);
  });
}
function wn(e) {
  var t = Ke, a = Be;
  en(null), bn(null);
  try {
    return e();
  } finally {
    en(t), bn(a);
  }
}
function Di(e, t, a, r = a) {
  e.addEventListener(t, () => wn(a));
  const s = (
    /** @type {any} */
    e[ar]
  );
  s ? e[ar] = () => {
    s(), r(!0);
  } : e[ar] = () => r(!0), zi();
}
function qi(e) {
  let t = 0, a = ra(0), r;
  return () => {
    cs() && (n(a), wr(() => (t === 0 && (r = Ft(() => e(() => qa(a)))), t += 1, () => {
      ln(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, qa(a));
      });
    })));
  };
}
var Bi = Kn | Aa;
function Hi(e, t, a, r) {
  new Ki(e, t, a, r);
}
class Ki {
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
  #b = qi(() => (this.#d = ra(this.#p), () => {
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
    }, Bi);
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
        Ci();
        return;
      }
      a = !0, r && pi(), this.#i !== null && ta(this.#i, () => {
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
        Fe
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
          Fe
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
    Tl(t, this.#f, this.#g);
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
    var a = Be, r = Ke, s = Nt;
    bn(this.#r), en(this.#r), xa(this.#r.ctx);
    try {
      return Wn.ensure(), t();
    } catch (l) {
      return El(l), null;
    } finally {
      bn(a), en(r), xa(s);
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
    Fe?.is_fork ? (this.#l && Fe.skip_effect(this.#l), this.#n && Fe.skip_effect(this.#n), this.#i && Fe.skip_effect(this.#i), Fe.oncommit(() => {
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
function Wi(e, t, a, r) {
  const s = Ka;
  var l = e.filter((h) => !h.settled), o = t.map(s);
  if (a.length === 0 && l.length === 0) {
    r(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    Be
  ), i = Yi(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function v(h) {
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
  var b = Al();
  if (a.length === 0) {
    d.then(() => v([])).finally(b);
    return;
  }
  function g() {
    Promise.all(a.map((h) => /* @__PURE__ */ Ui(h))).then(v).catch((h) => Bn(h, c)).finally(b);
  }
  d ? d.then(() => {
    i(), g(), ur();
  }) : g();
}
function Yi() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = Ke, a = Nt, r = (
    /** @type {Batch} */
    Fe
  );
  return function(l = !0) {
    bn(e), en(t), xa(a), l && (e.f & Yt) === 0 && (r?.activate(), r?.apply());
  };
}
function ur(e = !0) {
  bn(null), en(null), xa(null), e && Fe?.deactivate();
}
function Al() {
  var e = (
    /** @type {Effect} */
    Be
  ), t = e.b, a = (
    /** @type {Batch} */
    Fe
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, e), () => {
    t?.update_pending_count(-1, a), a.decrement(r, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ka(e) {
  var t = Pt | St;
  return Be !== null && (Be.f |= Aa), {
    ctx: Nt,
    deps: null,
    effects: null,
    equals: yl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      yt
    ),
    wv: 0,
    parent: Be,
    ac: null
  };
}
const Na = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ui(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    Be
  );
  r === null && si();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ra(
    /** @type {V} */
    yt
  ), o = !Ke, c = /* @__PURE__ */ new Set();
  return ic(() => {
    var i = (
      /** @type {Effect} */
      Be
    ), d = gl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (h) => {
        h !== Ga && d.reject(h);
      }).finally(ur);
    } catch (h) {
      d.reject(h), ur();
    }
    var v = (
      /** @type {Batch} */
      Fe
    );
    if (o) {
      if ((i.f & sa) !== 0)
        var b = Al();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        v.async_deriveds.get(i)?.reject(Na);
      else
        for (const h of c.values())
          h.reject(Na);
      c.add(d), v.async_deriveds.set(i, d);
    }
    const g = (h, k = void 0) => {
      b?.(), c.delete(d), k !== Na && (v.activate(), k ? (l.f |= Hn, Sa(l, k)) : ((l.f & Hn) !== 0 && (l.f ^= Hn), Sa(l, h)), v.deactivate());
    };
    d.promise.then(g, (h) => g(null, h || "unknown"));
  }), Xa(() => {
    for (const i of c)
      i.reject(Na);
  }), new Promise((i) => {
    function d(v) {
      function b() {
        v === s ? i(l) : d(s);
      }
      v.then(b, b);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function K(e) {
  const t = /* @__PURE__ */ Ka(e);
  return Yl(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Ka(e);
  return t.equals = kl, t;
}
function Gi(e) {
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
  if (!Cn && r !== null && e.v !== yt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Yt | qt)) !== 0)
    return Ri(), e.v;
  bn(r);
  try {
    e.f &= ~aa, Gi(e), t = Xl(e);
  } finally {
    bn(a);
  }
  return t;
}
function Rl(e) {
  var t = ls(e);
  if (!e.equals(t) && (e.wv = Gl(), (!Fe?.is_fork || e.deps === null) && (Fe !== null ? (Fe.capture(e, t, !0), Wr?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ft(e, xt);
    return;
  }
  Cn || (on !== null ? (cs() || Fe?.is_fork) && on.set(e, t) : rs(e));
}
function Vi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && wn(() => {
        t.ac.abort(Ga), t.ac = null;
      }), t.fn !== null && (t.teardown = hn), Wa(t, 0), us(t));
}
function Pl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ea(t);
}
let Mr = null, va = null, Fe = null, Wr = null, on = null, Yr = null, Da = !1, Tr = !1, ba = null, rr = null;
var Ns = 0;
let Xi = 1;
class Wn {
  id = Xi++;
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
        ft(s, St), a(s);
      for (s of r.m)
        ft(s, un), a(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Qi());
    for (const i of this.#c)
      this.#u.delete(i), ft(i, St), this.schedule(i);
    for (const i of this.#u)
      ft(i, un), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ba = [], r = [], s = rr = [];
    for (const i of t)
      try {
        this.#y(i, a, r);
      } catch (d) {
        throw jl(i), this.#b() || this.discard(), d;
      }
    if (Fe = null, s.length > 0) {
      var l = Wn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (ba = null, rr = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [i, d] of this.#f)
        Ol(i, d);
      s.length > 0 && /** @type {unknown} */
      Fe.#_();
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
      Fe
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
    t.f ^= xt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, o = (l & ($t | Pn)) !== 0, c = o && (l & xt) !== 0, i = c || (l & qt) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        o ? s.f ^= xt : (l & ka) !== 0 ? a.push(s) : Qa(s) && ((l & Qt) !== 0 && this.#u.add(s), Ea(s));
        var d = s.first;
        if (d !== null) {
          s = d;
          continue;
        }
      }
      for (; s !== null; ) {
        var v = s.next;
        if (v !== null) {
          s = v;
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
      if (s !== null && !((r.f & Pt) !== 0 && (r.f & (St | un)) === 0))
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
            l & (ya | Qt) && !this.async_deriveds.has(o) && (this.#u.delete(o), ft(o, St), this.schedule(o));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Fe = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Tl(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== yt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Hn) === 0 && (this.current.set(t, [a, r]), on?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Fe = this;
  }
  deactivate() {
    Fe = null, on = null;
  }
  flush() {
    try {
      Tr = !0, Fe = this, this.#_();
    } finally {
      Ns = 0, Yr = null, ba = null, rr = null, Tr = !1, Fe = null, on = null, ea.clear();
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
            Cl(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [...b.current].filter(([g, h]) => {
            const k = this.current.get(g);
            return k ? k[0] !== h[0] || k[1] !== h[1] : !0;
          }).map(([g]) => g);
          if (d.length > 0)
            for (const g of this.#p)
              (g.f & (Yt | qt | ir)) === 0 && os(g, d, c) && ((g.f & (ya | Qt)) !== 0 ? (ft(g, St), b.schedule(g)) : b.#c.add(g));
          if (b.#s.length > 0 && !b.#d) {
            b.apply();
            for (var v of b.#s)
              b.#y(v, [], []);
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
    return (this.#i ??= gl()).promise;
  }
  static ensure() {
    if (Fe === null) {
      const t = Fe = new Wn();
      !Tr && !Da && ln(() => {
        t.#e || t.flush();
      });
    }
    return Fe;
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
    if (Yr = t, t.b?.is_pending && (t.f & (ka | mr | _l)) !== 0 && (t.f & sa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ba !== null && a === Be && (Ke === null || (Ke.f & Pt) === 0))
        return;
      if ((r & (Pn | $t)) !== 0) {
        if ((r & xt) === 0)
          return;
        a.f ^= xt;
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
function Ji(e) {
  var t = Da;
  Da = !0;
  try {
    for (var a; ; ) {
      if (ji(), Fe === null)
        return (
          /** @type {T} */
          a
        );
      Fe.flush();
    }
  } finally {
    Da = t;
  }
}
function Qi() {
  try {
    ui();
  } catch (e) {
    Bn(e, Yr);
  }
}
let kn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (Yt | qt)) === 0 && Qa(r) && (kn = /* @__PURE__ */ new Set(), Ea(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Hl(r), kn?.size > 0)) {
        ea.clear();
        for (const s of kn) {
          if ((s.f & (Yt | qt)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            kn.has(o) && (kn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Yt | qt)) === 0 && Ea(i);
          }
        }
        kn.clear();
      }
    }
    kn = null;
  }
}
function Cl(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & Pt) !== 0 ? Cl(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (l & (ya | Qt)) !== 0 && (l & St) === 0 && os(s, t, r) && (ft(s, St), is(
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
  Fe.schedule(e);
}
function Ol(e, t) {
  if (!((e.f & $t) !== 0 && (e.f & xt) !== 0)) {
    (e.f & St) !== 0 ? t.d.push(e) : (e.f & un) !== 0 && t.m.push(e), ft(e, xt);
    for (var a = e.first; a !== null; )
      Ol(a, t), a = a.next;
  }
}
function jl(e) {
  ft(e, xt);
  for (var t = e.first; t !== null; )
    jl(t), t = t.next;
}
let dr = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let Nl = !1;
function ra(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: yl,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const a = ra(e);
  return Yl(a), a;
}
// @__NO_SIDE_EFFECTS__
function Zi(e, t = !1, a = !0) {
  const r = ra(e);
  return t || (r.equals = kl), r;
}
function m(e, t, a = !1) {
  Ke !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!cn || (Ke.f & ir) !== 0) && xl() && (Ke.f & (Pt | Qt | ya | ir)) !== 0 && (_n === null || !_n.has(e)) && hi();
  let r = a ? Ge(t) : t;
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
      (e.f & St) !== 0 && ls(s), on === null && rs(s);
    }
    e.wv = Gl(), Ll(e, St, a), Be !== null && (Be.f & xt) !== 0 && (Be.f & ($t | Pn)) === 0 && (Vt === null ? dc([e]) : Vt.push(e)), !r.is_fork && dr.size > 0 && !Nl && $i();
  }
  return t;
}
function $i() {
  Nl = !1;
  for (const e of dr) {
    (e.f & xt) !== 0 && ft(e, un);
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
function ec(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return m(e, a), r;
}
function qa(e) {
  m(e, e.v + 1);
}
function Ll(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, l = 0; l < s; l++) {
      var o = r[l], c = o.f, i = (c & St) === 0;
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
        on?.delete(d), (c & aa) === 0 && (c & Zt && (Be === null || (Be.f & cr) === 0) && (o.f |= aa), Ll(d, un, a));
      } else if (i) {
        var v = (
          /** @type {Effect} */
          o
        );
        (c & Qt) !== 0 && kn !== null && kn.add(v), a !== null ? a.push(v) : is(v);
      }
    }
}
function Ge(e) {
  if (typeof e != "object" || e === null || $n in e)
    return e;
  const t = pl(e);
  if (t !== Vo && t !== Xo)
    return e;
  var a = /* @__PURE__ */ new Map(), r = as(e), s = /* @__PURE__ */ J(0), l = na, o = (c) => {
    if (na === l)
      return c();
    var i = Ke, d = na;
    en(null), Fs(l);
    var v = c();
    return en(i), Fs(d), v;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && fi();
        var v = a.get(i);
        return v === void 0 ? o(() => {
          var b = /* @__PURE__ */ J(d.value);
          return a.set(i, b), b;
        }) : m(v, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = a.get(i);
        if (d === void 0) {
          if (i in c) {
            const v = o(() => /* @__PURE__ */ J(yt));
            a.set(i, v), qa(s);
          }
        } else
          m(d, yt), qa(s);
        return !0;
      },
      get(c, i, d) {
        if (i === $n)
          return e;
        var v = a.get(i), b = i in c;
        if (v === void 0 && (!b || ma(c, i)?.writable) && (v = o(() => {
          var h = Ge(b ? c[i] : yt), k = /* @__PURE__ */ J(h);
          return k;
        }), a.set(i, v)), v !== void 0) {
          var g = n(v);
          return g === yt ? void 0 : g;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var v = a.get(i);
          v && (d.value = n(v));
        } else if (d === void 0) {
          var b = a.get(i), g = b?.v;
          if (b !== void 0 && g !== yt)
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
        var d = a.get(i), v = d !== void 0 && d.v !== yt || Reflect.has(c, i);
        if (d !== void 0 || Be !== null && (!v || ma(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var g = v ? Ge(c[i]) : yt, h = /* @__PURE__ */ J(g);
            return h;
          }), a.set(i, d));
          var b = n(d);
          if (b === yt)
            return !1;
        }
        return v;
      },
      set(c, i, d, v) {
        var b = a.get(i), g = i in c;
        if (r && i === "length")
          for (var h = d; h < /** @type {Source<number>} */
          b.v; h += 1) {
            var k = a.get(h + "");
            k !== void 0 ? m(k, yt) : h in c && (k = o(() => /* @__PURE__ */ J(yt)), a.set(h + "", k));
          }
        if (b === void 0)
          (!g || ma(c, i)?.writable) && (b = o(() => /* @__PURE__ */ J(void 0)), m(b, Ge(d)), a.set(i, b));
        else {
          g = b.v !== yt;
          var x = o(() => Ge(d));
          m(b, x);
        }
        var _ = Reflect.getOwnPropertyDescriptor(c, i);
        if (_?.set && _.set.call(v, d), !g) {
          if (r && typeof i == "string") {
            var w = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(i);
            Number.isInteger(E) && E >= w.v && m(w, E + 1);
          }
          qa(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((b) => {
          var g = a.get(b);
          return g === void 0 || g.v !== yt;
        });
        for (var [d, v] of a)
          v.v !== yt && !(d in c) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        vi();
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
function tc(e, t) {
  return Object.is(Is(e), Is(t));
}
var Dt, Il, zl, Fl;
function nc() {
  if (Dt === void 0) {
    Dt = window, Il = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    zl = ma(t, "firstChild").get, Fl = ma(t, "nextSibling").get, Os(e) && (e[Br] = void 0, e[bl] = null, e[Hr] = void 0, e.__e = void 0), Os(a) && (a[Kr] = void 0);
  }
}
function Rn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Sn(e) {
  return (
    /** @type {TemplateNode | null} */
    zl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Va(e) {
  return (
    /** @type {TemplateNode | null} */
    Fl.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ Sn(e);
}
function Ie(e, t = !1) {
  {
    var a = /* @__PURE__ */ Sn(e);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Va(a) : a;
  }
}
function f(e, t = 1, a = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Va(r);
  return r;
}
function ac(e) {
  e.textContent = "";
}
function Dl() {
  return !1;
}
function rc(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function sc(e) {
  Be === null && (Ke === null && ci(), ii()), Cn && oi();
}
function lc(e, t) {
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
    f: e | St | Zt,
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
  Fe?.register_created_effect(r);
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
  if (s !== null && (s.parent = a, a !== null && lc(s, a), Ke !== null && (Ke.f & Pt) !== 0 && (e & Pn) === 0)) {
    var l = (
      /** @type {Derived} */
      Ke
    );
    (l.effects ??= []).push(s);
  }
  return r;
}
function cs() {
  return Ke !== null && !cn;
}
function Xa(e) {
  const t = On(mr, null);
  return ft(t, xt), t.teardown = e, t;
}
function kt(e) {
  sc();
  var t = (
    /** @type {Effect} */
    Be.f
  ), a = !Ke && (t & $t) !== 0 && Nt !== null && !Nt.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Nt
    );
    (r.e ??= []).push(e);
  } else
    return ql(e);
}
function ql(e) {
  return On(ka | ei, e);
}
function oc(e) {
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
function ic(e) {
  return On(ya | Aa, e);
}
function wr(e, t = 0) {
  return On(mr | t, e);
}
function N(e, t = [], a = [], r = []) {
  Wi(r, t, a, (s) => {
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
function Bl(e) {
  var t = e.teardown;
  if (t !== null) {
    const a = Cn, r = Ke;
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
    s !== null && wn(() => {
      s.abort(Ga);
    });
    var r = a.next;
    (a.f & Pn) !== 0 ? a.parent = null : Kt(a, t), a = r;
  }
}
function cc(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & $t) === 0 && Kt(t), t = a;
  }
}
function Kt(e, t = !0) {
  var a = !1;
  (t || (e.f & $o) !== 0) && e.nodes !== null && e.nodes.end !== null && (uc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qr, us(e, t && !a), Wa(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Bl(e), e.f ^= qr, e.f |= Yt;
  var s = e.parent;
  s !== null && s.first !== null && Hl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function uc(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ Va(e);
    e.remove(), e = a;
  }
}
function Hl(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function ta(e, t, a = !0) {
  var r = [];
  Kl(e, r, !0);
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
function Kl(e, t, a) {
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
        Kl(s, t, o ? a : !1);
      }
      s = l;
    }
  }
}
function fr(e) {
  Wl(e, !0);
}
function Wl(e, t) {
  if ((e.f & qt) !== 0) {
    e.f ^= qt, (e.f & xt) === 0 && (ft(e, St), Wn.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Kn) !== 0 || (a.f & $t) !== 0;
      Wl(a, s ? t : !1), a = r;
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
let Ke = null, cn = !1;
function en(e) {
  Ke = e;
}
let Be = null;
function bn(e) {
  Be = e;
}
let _n = null;
function Yl(e) {
  Ke !== null && (_n ??= /* @__PURE__ */ new Set()).add(e);
}
let Ht = null, Wt = 0, Vt = null;
function dc(e) {
  Vt = e;
}
let Ul = 1, Qn = 0, na = Qn;
function Fs(e) {
  na = e;
}
function Gl() {
  return ++Ul;
}
function Qa(e) {
  var t = e.f;
  if ((t & St) !== 0)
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
      ) && Rl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Zt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    on === null && ft(e, xt);
  }
  return !1;
}
function Vl(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(_n !== null && _n.has(e)))
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      (l.f & Pt) !== 0 ? Vl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (a ? ft(l, St) : (l.f & xt) !== 0 && ft(l, un), is(
        /** @type {Effect} */
        l
      ));
    }
}
function Xl(e) {
  var t = Ht, a = Wt, r = Vt, s = Ke, l = _n, o = Nt, c = cn, i = na, d = e.f;
  Ht = /** @type {null | Value[]} */
  null, Wt = 0, Vt = null, Ke = (d & ($t | Pn)) === 0 ? e : null, _n = null, xa(e.ctx), cn = !1, na = ++Qn, e.ac !== null && (wn(() => {
    e.ac.abort(Ga);
  }), e.ac = null);
  try {
    e.f |= cr;
    var v = (
      /** @type {Function} */
      e.fn
    ), b = v();
    e.f |= sa;
    var g = e.deps, h = Fe?.is_fork;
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
    if (xl() && Vt !== null && !cn && g !== null && (e.f & (Pt | un | St)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Vt.length; k++)
        Vl(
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
    return El(x);
  } finally {
    e.f ^= cr, Ht = t, Wt = a, Vt = r, Ke = s, _n = l, xa(o), cn = c, na = i;
  }
}
function fc(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Yo.call(a, e);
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
    (l.f & Zt) !== 0 && (l.f ^= Zt, l.f &= ~aa), l.v !== yt && rs(l), l.ac !== null && wn(() => {
      l.ac.abort(Ga), l.ac = null, ft(l, St);
    }), Vi(l), Wa(l, 0);
  }
}
function Wa(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      fc(e, a[r]);
}
function Ea(e) {
  var t = e.f;
  if ((t & Yt) === 0) {
    ft(e, xt);
    var a = Be, r = sr;
    Be = e, sr = (t & ($t | Pn)) === 0;
    try {
      (t & (Qt | _l)) !== 0 ? cc(e) : us(e), Bl(e);
      var s = Xl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ul;
      var l;
    } finally {
      sr = r, Be = a;
    }
  }
}
async function vr() {
  await Promise.resolve(), Ji();
}
function n(e) {
  var t = e.f, a = (t & Pt) !== 0;
  if (Ke !== null && !cn) {
    var r = Be !== null && (Be.f & Yt) !== 0;
    if (!r && (_n === null || !_n.has(e))) {
      var s = Ke.deps;
      if ((Ke.f & cr) !== 0)
        e.rv < Qn && (e.rv = Qn, Ht === null && s !== null && s[Wt] === e ? Wt++ : Ht === null ? Ht = [e] : Ht.push(e));
      else {
        Ke.deps ??= [], or.call(Ke.deps, e) || Ke.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [Ke] : or.call(l, Ke) || l.push(Ke);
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
      return ((o.f & xt) === 0 && o.reactions !== null || Ql(o)) && (c = ls(o)), ea.set(o, c), c;
    }
    var i = (o.f & Zt) === 0 && !cn && Ke !== null && (sr || (Ke.f & Zt) !== 0), d = (o.f & sa) === 0;
    Qa(o) && (i && (o.f |= Zt), Rl(o)), i && !d && (Pl(o), Jl(o));
  }
  if (on?.has(e))
    return on.get(e);
  if ((e.f & Hn) !== 0)
    throw e.v;
  return e.v;
}
function Jl(e) {
  if (e.f |= Zt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Pt) !== 0 && (t.f & Zt) === 0 && (Pl(
        /** @type {Derived} */
        t
      ), Jl(
        /** @type {Derived} */
        t
      ));
}
function Ql(e) {
  if (e.v === yt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & Pt) !== 0 && Ql(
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
const vc = ["touchstart", "touchmove"];
function hc(e) {
  return vc.includes(e);
}
const La = Symbol("events"), Zl = /* @__PURE__ */ new Set(), Ur = /* @__PURE__ */ new Set();
function pc(e, t, a, r = {}) {
  function s(l) {
    if (r.capture || Gr.call(t, l), !l.cancelBubble)
      return wn(() => a?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ln(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function jt(e, t, a, r, s) {
  var l = { capture: r, passive: s }, o = pc(e, t, a, l);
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
function at(e) {
  for (var t = 0; t < e.length; t++)
    Zl.add(e[t]);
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
    Uo(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || a;
      }
    });
    var v = Ke, b = Be;
    en(null), bn(null);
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
      e[La] = t, delete e.currentTarget, en(v), bn(b);
    }
  }
}
const gc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function _c(e) {
  return (
    /** @type {string} */
    gc?.createHTML(e) ?? e
  );
}
function $l(e) {
  var t = rc("template");
  return t.innerHTML = _c(e.replaceAll("<!>", "<!---->")), t.content;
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
  var a = (t & wl) !== 0, r = (t & Ti) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = $l(l ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Sn(s)));
    var o = (
      /** @type {TemplateNode} */
      r || Il ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Sn(o)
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
function bc(e, t, a = "svg") {
  var r = !e.startsWith("<!>"), s = (t & wl) !== 0, l = `<${a}>${r ? e : "<!>" + e}</${a}>`, o;
  return () => {
    if (!o) {
      var c = (
        /** @type {DocumentFragment} */
        $l(l)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ Sn(c)
      );
      if (s)
        for (o = document.createDocumentFragment(); /* @__PURE__ */ Sn(i); )
          o.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Sn(i)
          );
      else
        o = /** @type {Element} */
        /* @__PURE__ */ Sn(i);
    }
    var d = (
      /** @type {TemplateNode} */
      o.cloneNode(!0)
    );
    if (s) {
      var v = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Sn(d)
      ), b = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ma(v, b);
    } else
      Ma(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function eo(e, t) {
  return /* @__PURE__ */ bc(e, t, "svg");
}
function gn(e = "") {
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
function M(e, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (e[Kr] ??= e.nodeValue) && (e[Kr] = a, e.nodeValue = `${a}`);
}
function mc(e, t) {
  return wc(e, t);
}
const $a = /* @__PURE__ */ new Map();
function wc(e, { target: t, anchor: a, props: r = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  nc();
  var i = void 0, d = oc(() => {
    var v = a ?? t.appendChild(Rn());
    Hi(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        Qe({});
        var k = (
          /** @type {ComponentContext} */
          Nt
        );
        l && (k.c = l), s && (r.$$events = s), Vr = o, i = e(h, r) || {}, Vr = !0, Ze();
      },
      c
    );
    var b = /* @__PURE__ */ new Set(), g = (h) => {
      for (var k = 0; k < h.length; k++) {
        var x = h[k];
        if (!b.has(x)) {
          b.add(x);
          var _ = hc(x);
          for (const I of [t, document]) {
            var w = $a.get(I);
            w === void 0 && (w = /* @__PURE__ */ new Map(), $a.set(I, w));
            var E = w.get(x);
            E === void 0 ? (I.addEventListener(x, Gr, { passive: _ }), w.set(x, 1)) : w.set(x, E + 1);
          }
        }
      }
    };
    return g(br(Zl)), Ur.add(g), () => {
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
      Ur.delete(g), v !== a && v.parentNode?.removeChild(v);
    };
  });
  return yc.set(i, d), i;
}
let yc = /* @__PURE__ */ new WeakMap();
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
      Fe
    ), s = Dl();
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
const kc = Symbol("NaN");
function xc(e, t, a) {
  var r = new fs(e);
  Ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    kc), r.ensure(s, a);
  });
}
function En(e, t) {
  return t;
}
function Sc(e, t, a) {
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
      ), v = (
        /** @type {Element} */
        d.parentNode
      );
      ac(v), v.append(d), e.items.clear();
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
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & ml) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Rn());
  }
  var v = null, b = /* @__PURE__ */ ss(() => {
    var I = a();
    return (
      /** @type {V[]} */
      as(I) ? I : I == null ? [] : br(I)
    );
  }), g, h = /* @__PURE__ */ new Map(), k = !0;
  function x(I) {
    (E.effect.f & Yt) === 0 && (E.pending.delete(I), E.fallback = v, Ec(E, g, o, t, r), v !== null && (g.length === 0 ? (v.f & pn) === 0 ? fr(v) : (v.f ^= pn, Ia(v, null, o)) : ta(v, () => {
      v = null;
    })));
  }
  function _(I) {
    E.pending.delete(I);
  }
  var w = Ja(() => {
    g = /** @type {V[]} */
    n(b);
    for (var I = g.length, R = /* @__PURE__ */ new Set(), j = (
      /** @type {Batch} */
      Fe
    ), X = Dl(), te = 0; te < I; te += 1) {
      var ae = g[te], D = r(ae, te), P = k ? null : c.get(D);
      P ? (P.v && Sa(P.v, ae), P.i && Sa(P.i, te), X && j.unskip_effect(P.e)) : (P = Mc(
        c,
        k ? o : qs ??= Rn(),
        ae,
        D,
        te,
        s,
        t,
        a
      ), k || (P.e.f |= pn), c.set(D, P)), R.add(D);
    }
    if (I === 0 && l && !v && (k ? v = Jt(() => l(o)) : (v = Jt(() => l(qs ??= Rn())), v.f |= pn)), I > R.size && li(), !k)
      if (h.set(j, R), X) {
        for (const [H, q] of c)
          R.has(H) || j.skip_effect(q.e);
        j.oncommit(x), j.ondiscard(_);
      } else
        x(j);
    n(b);
  }), E = { effect: w, items: c, pending: h, outrogroups: null, fallback: v };
  k = !1;
}
function Ca(e) {
  for (; e !== null && (e.f & $t) === 0; )
    e = e.next;
  return e;
}
function Ec(e, t, a, r, s) {
  var l = (r & bi) !== 0, o = t.length, c = e.items, i = Ca(e.effect.first), d, v = null, b, g = [], h = [], k, x, _, w;
  if (l)
    for (w = 0; w < o; w += 1)
      k = t[w], x = s(k, w), _ = /** @type {EachItem} */
      c.get(x).e, (_.f & pn) === 0 && (_.nodes?.a?.measure(), (b ??= /* @__PURE__ */ new Set()).add(_));
  for (w = 0; w < o; w += 1) {
    if (k = t[w], x = s(k, w), _ = /** @type {EachItem} */
    c.get(x).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(_), P.done.delete(_);
    if ((_.f & qt) !== 0 && (fr(_), l && (_.nodes?.a?.unfix(), (b ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & pn) !== 0)
      if (_.f ^= pn, _ === i)
        Ia(_, null, a);
      else {
        var E = v ? v.next : i;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), qn(e, v, _), qn(e, _, E), Ia(_, E, a), v = _, g = [], h = [], i = Ca(v.next);
        continue;
      }
    if (_ !== i) {
      if (d !== void 0 && d.has(_)) {
        if (g.length < h.length) {
          var I = h[0], R;
          v = I.prev;
          var j = g[0], X = g[g.length - 1];
          for (R = 0; R < g.length; R += 1)
            Ia(g[R], I, a);
          for (R = 0; R < h.length; R += 1)
            d.delete(h[R]);
          qn(e, j.prev, X.next), qn(e, v, j), qn(e, X, I), i = I, v = X, w -= 1, g = [], h = [];
        } else
          d.delete(_), Ia(_, i, a), qn(e, _.prev, _.next), qn(e, _, v === null ? e.effect.first : v.next), qn(e, v, _), v = _;
        continue;
      }
      for (g = [], h = []; i !== null && i !== _; )
        (d ??= /* @__PURE__ */ new Set()).add(i), h.push(i), i = Ca(i.next);
      if (i === null)
        continue;
    }
    (_.f & pn) === 0 && g.push(_), v = _, i = Ca(_.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Xr(e, br(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var te = [];
    if (d !== void 0)
      for (_ of d)
        (_.f & qt) === 0 && te.push(_);
    for (; i !== null; )
      (i.f & qt) === 0 && i !== e.fallback && te.push(i), i = Ca(i.next);
    var ae = te.length;
    if (ae > 0) {
      var D = (r & ml) !== 0 && o === 0 ? a : null;
      if (l) {
        for (w = 0; w < ae; w += 1)
          te[w].nodes?.a?.measure();
        for (w = 0; w < ae; w += 1)
          te[w].nodes?.a?.fix();
      }
      Sc(e, te, D);
    }
  }
  l && ln(() => {
    if (b !== void 0)
      for (_ of b)
        _.nodes?.a?.apply();
  });
}
function Mc(e, t, a, r, s, l, o, c) {
  var i = (o & gi) !== 0 ? (o & mi) === 0 ? /* @__PURE__ */ Zi(a, !1, !1) : ra(a) : null, d = (o & _i) !== 0 ? ra(s) : null;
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
const Tc = () => performance.now(), Mn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Tc(),
  tasks: /* @__PURE__ */ new Set()
};
function to() {
  const e = Mn.now();
  Mn.tasks.forEach((t) => {
    t.c(e) || (Mn.tasks.delete(t), t.f());
  }), Mn.tasks.size !== 0 && Mn.tick(to);
}
function Ac(e) {
  let t;
  return Mn.tasks.size === 0 && Mn.tick(to), {
    promise: new Promise((a) => {
      Mn.tasks.add(t = { c: e, f: a });
    }),
    abort() {
      Mn.tasks.delete(t);
    }
  };
}
function er(e, t) {
  wn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Rc(e) {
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
    const o = Rc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Pc = (e) => e;
function hr(e, t, a, r) {
  var s = (e & Si) !== 0, l = (e & Ei) !== 0, o = s && l, c = (e & Mi) !== 0, i = o ? "both" : s ? "in" : "out", d, v = t.inert, b = t.style.overflow, g, h;
  function k() {
    return wn(() => d ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var x = {
    is_global: c,
    in() {
      if (t.inert = v, !s) {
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
    var w = c;
    if (!w) {
      for (var E = (
        /** @type {Effect | null} */
        _.parent
      ); E && (E.f & Kn) !== 0; )
        for (; (E = E.parent) && (E.f & Qt) === 0; )
          ;
      w = !E || (E.f & sa) !== 0;
    }
    w && Ra(() => {
      Ft(() => x.in());
    });
  }
}
function Jr(e, t, a, r, s, l) {
  var o = r === 1;
  if (Jo(t)) {
    var c, i = !1;
    return ln(() => {
      if (!i) {
        var w = t({ direction: o ? "in" : "out" });
        c = Jr(e, w, a, r, s, l);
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
  const { delay: d = 0, css: v, tick: b, easing: g = Pc } = t;
  var h = [];
  if (o && a === void 0 && (b && b(0, 1), v)) {
    var k = Bs(v(0, 1));
    h.push(k, k);
  }
  var x = () => 1 - r, _ = e.animate(h, { duration: d, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var w = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - w, I = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), R = [];
    if (I > 0) {
      var j = !1;
      if (v)
        for (var X = Math.ceil(I / 16.666666666666668), te = 0; te <= X; te += 1) {
          var ae = w + E * g(te / X), D = Bs(v(ae, 1 - ae));
          R.push(D), j ||= D.overflow === "hidden";
        }
      j && (e.style.overflow = "hidden"), x = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return w + E * g(P / I);
      }, b && Ac(() => {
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
function no(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = no(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function Cc() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = no(e)) && (r && (r += " "), r += t);
  return r;
}
function Oc(e) {
  return typeof e == "object" ? Cc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function jc(e, t, a) {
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
function Nc(e, t) {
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
    var c = jc(a, r, l);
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
function ht(e, t, a, r) {
  var s = (
    /** @type {any} */
    e[Hr]
  );
  if (s !== t) {
    var l = Nc(t, r);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Hr] = t;
  } else r && (Array.isArray(r) ? (Ar(e, a?.[0], r[0]), Ar(e, a?.[1], r[1], "important")) : Ar(e, a, r));
  return r;
}
function za(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!as(t))
      return Pi();
    for (var r of e.options)
      r.selected = t.includes(Ws(r));
    return;
  }
  for (r of e.options) {
    var s = Ws(r);
    if (tc(s, t)) {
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
const Lc = Symbol("is custom element"), Ic = Symbol("is html"), zc = ai ? "progress" : "PROGRESS";
function pa(e, t) {
  var a = hs(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== zc) || (e.value = t ?? "");
}
function Fc(e, t) {
  var a = hs(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function xe(e, t, a, r) {
  var s = hs(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[ni] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && Dc(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function hs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[bl] ??= {
      [Lc]: e.nodeName.includes("-"),
      [Ic]: e.namespaceURI === Ai
    }
  );
}
var Ys = /* @__PURE__ */ new Map();
function Dc(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Ys.get(t);
  if (a) return a;
  Ys.set(t, a = []);
  for (var r, s = e, l = Element.prototype; l !== s; ) {
    r = Go(s);
    for (var o in r)
      r[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && a.push(o);
    s = pl(s);
  }
  return a;
}
function ao(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Di(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Rr(e) ? Pr(l) : l, a(l), Fe !== null && r.add(Fe), await vr(), l !== (l = t())) {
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
  Ft(t) == null && e.value && (a(Rr(e) ? Pr(e.value) : e.value), Fe !== null && r.add(Fe)), wr(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Fe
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
var qc = /* @__PURE__ */ new ps({
  box: "border-box"
});
function Ya(e, t, a) {
  var r = qc.observe(e, () => a(e[t]));
  Ra(() => (Ft(() => a(e[t])), r));
}
function Cr(e, t) {
  return e === t || e?.[$n] === t;
}
function mn(e = {}, t, a, r) {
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
      }, v = i.teardown;
      i.teardown = () => {
        d(), v?.();
      };
    };
  }), e;
}
function Bc(e, t, a = t) {
  var r = e === "x", s = () => wn(() => {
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
function ro(e, t) {
  Fi(window, ["resize"], () => wn(() => t(window[e])));
}
function re(e, t, a, r) {
  var s = !0, l = (a & ki) !== 0, o = (a & xi) !== 0, c = (
    /** @type {V} */
    r
  ), i = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), v = () => o && s ? (d ??= /* @__PURE__ */ Ka(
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
    var g = $n in e || ti in e;
    b = ma(e, t)?.set ?? (g && t in e ? (R) => e[t] = R : void 0);
  }
  var h, k = !1;
  l ? [h, k] = Li(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && r !== void 0 && (h = v(), b && (di(), b(h)));
  var x;
  if (x = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? v() : (i = !0, R);
  }, (a & yi) === 0)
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
  var w = !1, E = ((a & wi) !== 0 ? Ka : ss)(() => (w = !1, x()));
  l && n(E);
  var I = (
    /** @type {Effect} */
    Be
  );
  return (
    /** @type {() => V} */
    (function(R, j) {
      if (arguments.length > 0) {
        const X = j ? n(E) : l ? Ge(R) : R;
        return m(E, X), w = !0, c !== void 0 && (c = X), R;
      }
      return Cn && w || (I.f & Yt) !== 0 ? E.v : n(E);
    })
  );
}
function tn(e) {
  Nt === null && ri(), kt(() => {
    const t = Ft(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Hc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Hc);
function Kc(e) {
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
  const a = await fetch(e + Kc(t));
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
const lt = {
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
function Wc() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, l = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Yc(e, t) {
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
function He(e) {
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
async function yn(e, t) {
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
  status: () => yn(""),
  drives: () => yn("/drives"),
  shots: () => yn("/shots"),
  pick: () => yn("/pick", {}),
  scan: (e) => yn("/scan", e === void 0 ? {} : { source: e }),
  add: () => yn("/add", {}),
  stop: () => yn("/stop", {}),
  drop: () => yn("/drop", {}),
  choose: async (e, t) => {
    for (let a = 0; a < t.length; a += Vs)
      await yn("/choose", { [e]: t.slice(a, a + Vs) });
  }
}, so = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Uc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, pr = (e) => Uc[e.hint], lo = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qr = (e) => e ? Ba(e) : "No reliable date";
function Gc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Vn = (e, t, a = t + "s") => `${He(e)} ${e === 1 ? t : a}`, Zr = (e, t) => [e && Vn(e, "photo"), t && Vn(t, "video")].filter(Boolean).join(" and ");
var ha = /* @__PURE__ */ A('<li class="svelte-7wjaef"> </li>'), Vc = /* @__PURE__ */ A(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Xc = /* @__PURE__ */ A(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Jc = /* @__PURE__ */ A('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Qc = /* @__PURE__ */ A('<p class="why svelte-7wjaef"> </p>'), Zc = /* @__PURE__ */ A('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), $c = /* @__PURE__ */ A('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function eu(e, t) {
  Qe(t, !0);
  const a = /* @__PURE__ */ K(() => t.batch.summary), r = /* @__PURE__ */ K(() => Zr(n(a).photos, n(a).videos)), s = /* @__PURE__ */ K(() => Object.values(n(a).other).reduce((z, U) => z + U, 0)), l = /* @__PURE__ */ K(() => Object.keys(n(a).other).slice(0, 6).join(" "));
  var o = $c(), c = u(o), i = u(c), d = f(c, 2), v = u(d);
  {
    var b = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} copied into the library and checked`), [() => Ct(n(a).bytes)]), S(z, U);
    };
    W(v, (z) => {
      n(a).bytes && z(b);
    });
  }
  var g = f(v, 2);
  {
    var h = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} turned down, and remembered for next time`), [() => He(n(a).discarded)]), S(z, U);
    };
    W(g, (z) => {
      n(a).discarded && z(h);
    });
  }
  var k = f(g, 2);
  {
    var x = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} already in the library`), [() => Vn(n(a).library, "file was", "files were")]), S(z, U);
    };
    W(k, (z) => {
      n(a).library && z(x);
    });
  }
  var _ = f(k, 2);
  {
    var w = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} you turned down before`), [() => Vn(n(a).turned_down, "file", "files")]), S(z, U);
    };
    W(_, (z) => {
      n(a).turned_down && z(w);
    });
  }
  var E = f(_, 2);
  {
    var I = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} of another here`), [
        () => Vn(n(a).repeats, "file was a repeat", "files were repeats")
      ]), S(z, U);
    };
    W(E, (z) => {
      n(a).repeats && z(I);
    });
  }
  var R = f(E, 2);
  {
    var j = (z) => {
      var U = ha(), V = u(U);
      N((ne) => M(V, `${ne ?? ""} (${n(l) ?? ""})`), [
        () => Vn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), S(z, U);
    };
    W(R, (z) => {
      n(s) && z(j);
    });
  }
  var X = f(d, 2);
  {
    var te = (z) => {
      var U = Vc(), V = f(u(U), 2), ne = u(V);
      N(() => M(ne, t.batch.source)), S(z, U);
    }, ae = (z) => {
      var U = Xc(), V = f(u(U), 2), ne = u(V);
      N(() => M(ne, t.batch.source)), S(z, U);
    }, D = (z) => {
      var U = Zc(), V = Ie(U), ne = f(u(V)), ge = f(ne), he = u(ge), fe = f(ge), oe = f(V, 2), L = u(oe);
      Ue(L, 17, () => n(a).problems, (se) => se.name + se.why, (se, _e) => {
        var Y = Jc(), ue = u(Y), Ee = u(ue), ke = f(ue, 2), ce = u(ke);
        N(() => {
          M(Ee, n(_e).name), M(ce, n(_e).why);
        }), S(se, Y);
      });
      var ie = f(L, 2);
      {
        var ee = (se) => {
          var _e = Qc(), Y = u(_e);
          N((ue) => M(Y, `and ${ue ?? ""} more`), [
            () => He(n(a).problem_count - n(a).problems.length)
          ]), S(se, _e);
        };
        W(ie, (se) => {
          n(a).problem_count > n(a).problems.length && se(ee);
        });
      }
      N(
        (se) => {
          M(ne, ` ${se ?? ""} in `), M(he, t.batch.source), M(fe, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Vn(n(a).problem_count, "file")]
      ), S(z, U);
    };
    W(X, (z) => {
      n(a).complete ? z(te) : n(a).checked ? z(D, -1) : z(ae, 1);
    });
  }
  var P = f(X, 2), H = u(P), q = f(H, 2);
  N(() => M(i, n(r) ? `${n(r)} added` : "Nothing new was added")), Q("click", H, function(...z) {
    t.onread?.apply(this, z);
  }), Q("click", q, function(...z) {
    t.onread?.apply(this, z);
  }), S(e, o), Ze();
}
at(["click"]);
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
}, Tn = {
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
}, tu = [
  { dark: "tint", light: "tintLight", base: Xn },
  { dark: "sheet", light: "sheetLight", base: Tn },
  { dark: "control", light: "controlLight", base: Tn },
  { dark: "ink", light: "inkLight", base: Tn },
  { dark: "tally", light: "tallyLight", base: Tn },
  { dark: "tallyInk", light: "tallyInkLight", base: Tn }
], es = /* @__PURE__ */ new Set();
let sn = { ...Tn };
function nu() {
  return sn;
}
function Or(e) {
  sn = su(e), gs();
  for (const t of es) t(sn);
  return sn;
}
function au(e) {
  return es.add(e), () => es.delete(e);
}
function Fa(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function ru(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Rt(Fa(e.r, t.r), 0, 255),
    g: Rt(Fa(e.g, t.g), 0, 255),
    b: Rt(Fa(e.b, t.b), 0, 255),
    a: Rt(Fa(e.a, t.a), 0, 1)
  };
}
function su(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(Tn))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = ru(t[r], s) : a[r] = Fa(t[r], s);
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
const lu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ou(e, t, a) {
  const r = Rt(a.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(a.shapeRadius, s, l), c = s - o, i = l - o, d = 8, v = [];
  for (let h = 0; h <= d; h++) {
    const k = h / d * (Math.PI / 2);
    v.push([o * Math.cos(k) ** (2 / r), o * Math.sin(k) ** (2 / r)]);
  }
  const b = [], g = (h, k, x, _) => {
    let w = Math.atan2(h, -k);
    w < 0 && (w += Math.PI * 2);
    let E = Math.atan2(_, x);
    E < 0 && (E += Math.PI * 2);
    const I = dt(Qs(E, a), 3);
    b.push(`rgba(255, 255, 255, ${I}) ${dt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -l, 0, 1);
  for (const [h, k, x] of lu)
    for (let _ = 0; _ <= d; _++) {
      const [w, E] = v[x ? d - _ : _];
      g(h * (c + w), k * (i + E), h * w ** (r - 1), -k * E ** (r - 1));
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
function iu(e, t, a, r, s, l) {
  const o = Math.abs(e) - a + s, c = Math.abs(t) - r + s, i = Math.max(o, 0), d = Math.max(c, 0), v = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + v - s;
}
function cu(e, t, a) {
  const r = e / 2, s = t / 2, l = Rt(a.shapeRoundness, 2, 7), o = Math.min(a.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, a.refFactor), d = (g, h) => iu(g - r, h - s, r, s, o, l), v = 256, b = new Float32Array(v + 1);
  for (let g = 0; g <= v; g++) {
    const h = 1 - g / v, k = Math.asin(Rt(h * h, 0, 1)), x = Math.asin(Rt(Math.sin(k) / i, 0, 1));
    b[g] = Math.tan(k - x) * c;
  }
  return (g, h) => {
    const k = -d(g, h);
    if (k < 0 || k >= c) return null;
    const x = b[Math.round(k / c * v)];
    if (x === 0) return null;
    const _ = 0.75, w = d(g + _, h) - d(g - _, h), E = d(g, h + _) - d(g, h - _), I = Math.hypot(w, E);
    if (I === 0) return null;
    const R = -x / I;
    return { dx: w * R, dy: E * R };
  };
}
function uu(e, t, a) {
  const r = document.createElement("canvas");
  r.width = e, r.height = t;
  const s = r.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let v = 0;
  for (let g = 0; g < t; g++)
    for (let h = 0; h < e; h++) {
      const k = a(h + 0.5, g + 0.5);
      if (!k) continue;
      const x = g * e + h;
      i[x] = k.dx, d[x] = k.dy;
      const _ = Math.hypot(k.dx, k.dy);
      _ > v && (v = _);
    }
  const b = v > 0 ? 127 / v : 0;
  for (let g = 0; g < c; g++) {
    const h = g * 4;
    o[h] = 128 + Rt(Math.round(i[g] * b), -127, 127), o[h + 1] = 128 + Rt(Math.round(d[g] * b), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: r.toDataURL(), scale: v * 2 };
}
const jr = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Nr(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
let Oa = null, du = 0;
function fu() {
  if (Oa) return Oa;
  const e = document.createElementNS($r, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Oa = document.createElementNS($r, "defs"), e.appendChild(Oa), document.body.appendChild(e), Oa;
}
function fn(e) {
  const t = `glass-refract-${++du}`, a = document.createElementNS($r, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), fu().appendChild(a);
  let r = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", sn.blurEdge ? "" : d), e.style.setProperty("--glass-post", sn.blurEdge ? d : "");
  }
  function b() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...sn, shapeRadius: Number.parseFloat(w) } : sn;
  }
  function g() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", ou(r, s, b()));
  }
  function h() {
    if (r < 2 || s < 2) return;
    const w = b(), E = uu(r, s, cu(r, s, w)), I = w.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Nr(E.scale * (1 + I), jr[0], "r") + Nr(E.scale, jr[1], "g") + Nr(E.scale * (1 - I), jr[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", v()), i = c.map((R) => sn[R]).join(" ");
  }
  function k() {
    o || (o = requestAnimationFrame(() => {
      o = 0, h();
    }));
  }
  const x = new ResizeObserver(([w]) => {
    const E = w.borderBoxSize?.[0], I = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    I.w === r && I.h === s || (r = I.w, s = I.h, g(), k());
  });
  x.observe(e);
  const _ = au(() => {
    g(), c.map((w) => sn[w]).join(" ") !== i ? k() : v();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), _(), x.disconnect(), a.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const vu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function oo(e) {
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
    const [i, d] = vu[e.key] ?? [];
    if (!i) return;
    const v = t.closest("[data-row]");
    if (v && i === "x") c = ja(v)[ja(v).indexOf(t) + d];
    else if (v) {
      const b = ja(v);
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
var hu = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), pu = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function io(e, t) {
  Qe(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(0);
  kt(() => {
    m(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), m(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), tn(() => {
    const v = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && v?.focus({ preventScroll: !0 });
    };
  });
  function c(v) {
    r()(), v.run();
  }
  var i = pu();
  jt("pointerdown", Dt, (v) => n(s) && !n(s).contains(v.target) && r()()), jt("scroll", Dt, () => r()()), jt("blur", Dt, () => r()()), jt("keydown", Dt, (v) => (v.key === "Escape" || v.key === "Tab") && r()());
  let d;
  Ue(i, 21, a, (v) => v.label, (v, b) => {
    var g = hu(), h = u(g), k = u(h);
    N(() => M(k, n(b).label)), Q("click", g, () => c(n(b))), S(v, g);
  }), mn(i, (v) => m(s, v), () => n(s)), dn(i, (v) => fn?.(v)), N(() => d = ht(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...v) {
    oo?.apply(this, v);
  }), Q("contextmenu", i, (v) => v.preventDefault()), hr(1, i, () => gr, () => ({ duration: 140 })), hr(2, i, () => gr, () => ({ duration: 90 })), S(e, i), Ze();
}
at(["keydown", "contextmenu", "click"]);
var gu = /* @__PURE__ */ A('<button class="menu">Back</button>'), _u = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Lr(e, t) {
  Qe(t, !0);
  let a = re(t, "back", 3, !0), r = /* @__PURE__ */ J(void 0);
  kt(() => n(r).showModal());
  var s = _u(), l = u(s), o = u(l), c = f(l, 2);
  vs(c, () => t.children);
  var i = f(c, 2), d = u(i);
  {
    var v = (h) => {
      var k = gu();
      Q("click", k, function(...x) {
        t.onno?.apply(this, x);
      }), S(h, k);
    };
    W(d, (h) => {
      a() && h(v);
    });
  }
  var b = f(d, 2), g = u(b);
  dn(s, (h) => fn?.(h)), mn(s, (h) => m(r, h), () => n(r)), N(() => {
    M(o, t.title), M(g, t.yes);
  }), jt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", b, function(...h) {
    t.onyes?.apply(this, h);
  }), S(e, s), Ze();
}
at(["keydown", "click"]);
const Gn = 236, bu = 300, _r = 6, ga = 8, co = 12, mu = 38, Zs = 58, uo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function wu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: lo(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((l) => l.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function yu(e, t) {
  const a = [];
  let r = 0, s = [];
  const l = () => {
    s.length && (r = $s(a, s, r, t)), s = [];
  }, o = wu(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((v) => v.day === c), d = i.flatMap((v) => v.items.flatMap((b) => b.index ?? []));
    a.push({ day: c, top: r, height: Zs, indices: d }), r += Zs;
    for (const v of i) {
      const b = { unit: v, items: v.items, first: !0 };
      if (_a([b], t) < Gn * 0.8) {
        l();
        let k = [], x = !0;
        for (const _ of v.items)
          k.push(_), _a([{ unit: v, items: k }], t) <= Gn && (r = $s(a, [{ unit: v, items: k, first: x }], r, t), k = [], x = !1);
        k.length && (s = [{ unit: v, items: k, first: x }]), l();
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
function fo(e, t) {
  return Zn(e) || Zn(t) ? co : _r;
}
function _a(e, t) {
  let a = t, r = 0;
  return e.forEach((s, l) => {
    a -= _r * (s.items.length - 1) + (Zn(s) ? ga * 2 : 0), l && (a -= fo(e[l - 1], s));
    for (const o of s.items) r += uo(o);
  }), r ? a / r : 1 / 0;
}
function $s(e, t, a, r) {
  const s = _a(t, r), l = s <= bu ? s : Gn, o = Math.round(l), c = t.some(Zn), i = c ? t.some((h) => Zn(h) && h.first) ? mu : ga : 0, d = [], v = [];
  let b = 0;
  t.forEach((h, k) => {
    k && (b += fo(t[k - 1], h));
    const x = Math.round(b);
    if (Zn(h) && (b += ga), h.items.forEach((_, w) => {
      w && (b += _r);
      const E = Math.round(b);
      b += uo(_) * l, d.push({ index: _.index, twin: _.twin, x: E, y: i, w: Math.round(b) - E, h: o });
    }), Zn(h)) {
      b += ga;
      const { g: _, size: w } = h.unit;
      v.push({ g: _, size: w, x, w: Math.round(b) - x, h: i + o + ga, label: h.first });
    }
  });
  const g = i + o + (c ? ga : 0);
  return e.push({ top: a, height: g, tiles: d, panels: v }), a + g + (c ? co : _r);
}
function ku(e, t, a) {
  const r = e.filter((i) => i.tiles).map((i) => i.tiles.filter((d) => d.index !== void 0)).filter((i) => i.length), s = r.findIndex((i) => i.some((d) => d.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const i = r.flat(), d = i.findIndex((v) => v.index === t) + (a === "ArrowRight" ? 1 : -1);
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
function vo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) t.set(a.g, [...t.get(a.g) ?? [], a]);
  return t;
}
const tl = (e, t, a) => {
  const r = vo(t);
  return t.filter((s) => ts[e].has(s, r, a));
};
function ho(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, l = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, c = (a >> 18 & 31) / 31, i = a >> 23, d = (r >> 3 & 63) / 63, v = (r >> 9 & 63) / 63, b = r >> 15, g = Math.max(3, b ? i ? 5 : 7 : r & 7), h = Math.max(3, b ? r & 7 : i ? 5 : 7);
    let k = i ? 6 : 5, x = 0;
    const _ = (q, z, U) => {
      const V = [];
      for (let ne = 0; ne < z; ne++)
        for (let ge = ne ? 0 : 1; ge * z < q * (z - ne); ge++) {
          const he = t[k + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          V.push((he / 7.5 - 1) * U);
        }
      return V;
    }, w = _(g, h, c), E = _(3, 3, d * 1.25), I = _(3, 3, v * 1.25), R = g / h, j = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), X = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), te = document.createElement("canvas");
    te.width = j, te.height = X;
    const ae = te.getContext("2d", { willReadFrequently: !0 }), D = ae.createImageData(j, X), P = [], H = [];
    for (let q = 0, z = 0; q < X; q++)
      for (let U = 0; U < j; U++, z += 4) {
        let V = s, ne = l, ge = o;
        for (let L = 0; L < g; L++) P[L] = Math.cos(Math.PI / j * (U + 0.5) * L);
        for (let L = 0; L < h; L++) H[L] = Math.cos(Math.PI / X * (q + 0.5) * L);
        for (let L = 0, ie = 0; L < h; L++)
          for (let ee = L ? 0 : 1; ee * h < g * (h - L); ee++, ie++)
            V += w[ie] * P[ee] * H[L] * 2;
        for (let L = 0, ie = 0; L < 3; L++)
          for (let ee = L ? 0 : 1; ee < 3 - L; ee++, ie++) {
            const se = P[ee] * H[L] * 2;
            ne += E[ie] * se, ge += I[ie] * se;
          }
        const he = V - 2 / 3 * ne, fe = (3 * V - he + ge) / 2, oe = fe - ge;
        D.data[z] = Math.max(0, Math.min(255, Math.round(255 * fe))), D.data[z + 1] = Math.max(0, Math.min(255, Math.round(255 * oe))), D.data[z + 2] = Math.max(0, Math.min(255, Math.round(255 * he))), D.data[z + 3] = 255;
      }
    return ae.putImageData(D, 0, 0), te.toDataURL();
  } catch {
    return null;
  }
}
var xu = /* @__PURE__ */ A("<span> </span>"), Su = /* @__PURE__ */ A('<span class="gone svelte-1q5l86f"> </span>'), Eu = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Mu(e, t) {
  Qe(t, !0);
  const a = /* @__PURE__ */ K(() => [
    t.best && "Best",
    pr(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Eu();
  let s, l;
  var o = u(r), c = u(o), i = f(o, 2);
  Ue(i, 20, () => n(a), (h) => h, (h, k) => {
    var x = xu();
    let _;
    var w = u(x);
    N(
      (E) => {
        _ = Re(x, 1, "svelte-1q5l86f", null, _, E), M(w, k);
      },
      [
        () => ({ best: k === "Best", hint: k === pr(t.shot) })
      ]
    ), S(h, x);
  });
  var d = f(i, 2);
  {
    var v = (h) => {
      var k = Su(), x = u(k);
      N(() => M(x, t.shot.old ? "Turned down before" : "Discarded")), S(h, k);
    };
    W(d, (h) => {
      t.kept || h(v);
    });
  }
  var b = f(d, 2), g = u(b);
  N(
    (h, k) => {
      s = Re(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), xe(r, "data-shot", t.shot.s), l = ht(r, "", l, h), xe(o, "aria-label", t.shot.files[0]), xe(c, "src", k), xe(b, "title", t.kept ? "Discard (X)" : "Keep (K)"), M(g, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ho(t.shot.th)})` : null
      }),
      () => so(t.shot)
    ]
  ), Q("contextmenu", r, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", o, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", b, function(...h) {
    t.onflip?.apply(this, h);
  }), S(e, r), Ze();
}
at(["contextmenu", "click"]);
const po = "photos.theme", go = "dark";
function _o() {
  return document.documentElement.dataset.theme === "light" ? "light" : go;
}
function Tu() {
  const e = localStorage.getItem(po), t = e === "dark" || e === "light" ? e : go;
  return document.documentElement.dataset.theme = t, t;
}
function bo(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(po, e), e;
}
var Au = /* @__PURE__ */ eo('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ru = /* @__PURE__ */ eo('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Pu = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ns(e, t) {
  Qe(t, !0);
  let a = /* @__PURE__ */ J(Ge(_o()));
  const r = /* @__PURE__ */ K(() => n(a) === "dark" ? "White background" : "Black background");
  var s = Pu(), l = u(s), o = u(l);
  {
    var c = (d) => {
      var v = Au();
      S(d, v);
    }, i = (d) => {
      var v = Ru();
      S(d, v);
    };
    W(o, (d) => {
      n(a) === "dark" ? d(c) : d(i, -1);
    });
  }
  N(() => {
    xe(s, "title", n(r)), xe(s, "aria-label", n(r));
  }), Q("click", s, () => m(a, bo(n(a) === "dark" ? "light" : "dark"), !0)), S(e, s), Ze();
}
at(["click"]);
var Cu = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), Ou = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function mo(e, t) {
  Qe(t, !0);
  let a = re(t, "children", 3, void 0), r = re(t, "wide", 3, !1), s = re(t, "height", 15, 0);
  var l = Ou();
  let o;
  var c = u(l), i = u(c), d = u(i), v = f(i, 2), b = u(v);
  {
    var g = (_) => {
      var w = An(), E = Ie(w);
      vs(E, a), S(_, w);
    }, h = (_) => {
      var w = Cu();
      S(_, w);
    };
    W(b, (_) => {
      a() ? _(g) : _(h, -1);
    });
  }
  var k = f(v, 2), x = u(k);
  ns(x, {}), dn(c, (_) => fn?.(_)), Ra(() => Ya(c, "clientHeight", s)), N(() => o = Re(l, 1, "topbar svelte-1i8pk67", null, o, { wide: r() })), Q("click", d, () => location.assign("/")), S(e, l), Ze();
}
at(["click"]);
var ju = /* @__PURE__ */ A("<span> </span>"), Nu = /* @__PURE__ */ A('<span class="tag hint svelte-nogjv9"> </span>'), Lu = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Iu = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), zu = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Fu = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Du = /* @__PURE__ */ A('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), qu = /* @__PURE__ */ A('<link rel="preload" as="image"/>'), Bu = /* @__PURE__ */ A('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Hu(e, t) {
  Qe(t, !0);
  const a = /* @__PURE__ */ K(() => t.members[t.index]), r = /* @__PURE__ */ K(() => t.members.map((ce, ve) => ({ item: ce, at: ve })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ K(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  kt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var o = Bu(), c = u(o), i = u(c), d = u(i), v = u(d), b = f(d, 2), g = u(b), h = f(i, 2);
  {
    var k = (ce) => {
      var ve = ju();
      let ye;
      var Se = u(ve);
      N(() => {
        ye = Re(ve, 1, "tag svelte-nogjv9", null, ye, { best: t.best }), M(Se, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), S(ce, ve);
    };
    W(h, (ce) => {
      t.groupSize > 1 && ce(k);
    });
  }
  var x = f(h, 2);
  {
    var _ = (ce) => {
      var ve = Nu(), ye = u(ve);
      N((Se) => M(ye, Se), [() => pr(n(a))]), S(ce, ve);
    }, w = /* @__PURE__ */ K(() => pr(n(a)));
    W(x, (ce) => {
      n(w) && ce(_);
    });
  }
  var E = f(x, 4), I = u(E), R = f(E, 2), j = f(c, 2);
  let X;
  var te = u(j), ae = f(te, 2);
  let D;
  var P = u(ae);
  xc(P, () => n(a).s, (ce) => {
    var ve = Lu();
    N((ye) => xe(ve, "src", ye), [() => Xs(n(a))]), S(ce, ve);
  });
  var H = f(P, 2);
  {
    var q = (ce) => {
      var ve = Iu();
      S(ce, ve);
    };
    W(H, (ce) => {
      n(a).twin && ce(q);
    });
  }
  var z = f(ae, 2);
  {
    var U = (ce) => {
      var ve = zu(), ye = u(ve), Se = f(ye, 2), Ae = u(Se);
      N(
        ($e) => {
          xe(ye, "src", `/d/${n(a).twin.s ?? ""}.webp`), M(Ae, `Already in your library${$e ?? ""}`);
        },
        [
          () => n(a).twin.t ? `, ${Qr(n(a).twin.t.slice(0, 10))}` : ""
        ]
      ), S(ce, ve);
    };
    W(z, (ce) => {
      n(a).twin && ce(U);
    });
  }
  var V = f(z, 2), ne = f(j, 2), ge = u(ne);
  Ue(ge, 21, () => n(r), ({ item: ce, at: ve }) => ce.s, (ce, ve) => {
    let ye = () => n(ve).item, Se = () => n(ve).at;
    var Ae = Fu();
    let $e;
    var Oe = u(Ae);
    N(
      (me) => {
        $e = Re(Ae, 1, "small svelte-nogjv9", null, $e, {
          now: Se() === t.index,
          out: !t.kept[ye().s],
          linked: Se() > 0 && t.members[Se() - 1].g === ye().g
        }), xe(Ae, "aria-label", ye().files[0]), xe(Oe, "src", me);
      },
      [() => so(ye())]
    ), Q("click", Ae, () => t.ongo(Se() - t.index)), S(ce, Ae);
  }), mn(ge, (ce) => m(l, ce), () => n(l));
  var he = f(ge, 2), fe = u(he);
  let oe;
  var L = u(fe), ie = f(fe, 2), ee = u(ie), se = f(ee), _e = u(se), Y = f(ie, 2);
  {
    var ue = (ce) => {
      var ve = Du();
      Q("click", ve, function(...ye) {
        t.onbest?.apply(this, ye);
      }), S(ce, ve);
    };
    W(Y, (ce) => {
      t.groupSize > 1 && ce(ue);
    });
  }
  var Ee = f(ne, 2);
  {
    var ke = (ce) => {
      var ve = qu();
      N((ye) => xe(ve, "href", ye), [() => Xs(n(s))]), S(ce, ve);
    };
    W(Ee, (ce) => {
      n(s) && ce(ke);
    });
  }
  N(
    (ce, ve, ye, Se) => {
      xe(o, "aria-label", n(a).files[0]), M(v, ce), M(g, `${ve ?? ""}${ye ?? ""} · ${Se ?? ""}`), M(I, `${t.index + 1} of ${t.members.length ?? ""}`), X = Re(j, 1, "stage svelte-nogjv9", null, X, { pair: n(a).twin }), te.disabled = t.index === 0, D = Re(ae, 1, "svelte-nogjv9", null, D, { out: !t.kept[n(a).s] }), V.disabled = !n(s), oe = Re(fe, 1, "state svelte-nogjv9", null, oe, { gone: !t.kept[n(a).s] }), M(L, t.kept[n(a).s] ? "Keeping" : "Discarded"), M(ee, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), M(_e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Qr(lo(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Ct(n(a).bytes)
    ]
  ), Q("click", R, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", te, () => t.ongo(-1)), Q("click", V, () => t.ongo(1)), Q("click", ie, function(...ce) {
    t.onflip?.apply(this, ce);
  }), S(e, o), Ze();
}
at(["click"]);
var Ku = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Wu = /* @__PURE__ */ A('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Yu = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Uu = /* @__PURE__ */ A('<div class="panel svelte-1bn1j5r"><!></div>'), Gu = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Vu = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Xu = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Ju = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Qu = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Zu = /* @__PURE__ */ A('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), $u = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), ed = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), td = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), nd = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl>'), ad = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function rd(e, t) {
  Qe(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Ge({})), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), v = /* @__PURE__ */ J(0), b = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), g = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), k = /* @__PURE__ */ J([]), x = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), _ = /* @__PURE__ */ J(0), w = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), I = /* @__PURE__ */ J(56);
  const R = /* @__PURE__ */ K(() => vo(n(s))), j = /* @__PURE__ */ K(() => new Set([...n(R).values()].filter((C) => C.length > 1).map((C) => el(C).s))), X = /* @__PURE__ */ K(() => yu(n(d), n(_))), te = /* @__PURE__ */ K(() => n(X).rows.filter((C) => C.top + C.height > n(w) - r && C.top < n(w) + n(E) + r)), ae = /* @__PURE__ */ K(() => {
    const C = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const B of n(s))
      n(l)[B.s] ? (C.keeping += 1, C.bytes += B.bytes, B.k === "video" && (C.videos += 1)) : B.old || (C.discarding += 1);
    return C;
  }), D = /* @__PURE__ */ K(() => Zr(n(ae).keeping - n(ae).videos, n(ae).videos)), P = /* @__PURE__ */ K(() => Object.keys(ts).map((C) => [C, tl(C, n(s), n(l)).length]));
  async function H() {
    try {
      m(s, (await Xt.shots()).shots), m(l, Object.fromEntries(n(s).map((C) => [C.s, C.keep])), !0), q(n(i)), m(o, !0);
    } catch (C) {
      m(c, C.message, !0);
    }
  }
  tn(H);
  function q(C) {
    m(i, C, !0), m(d, tl(C, n(s), n(l))), m(v, 0), m(b, !1), scrollTo(0, 0);
  }
  let z = Promise.resolve();
  function U(C) {
    for (const [B, le] of C) n(l)[B] = le;
    z = z.then(async () => {
      try {
        for (const B of [!0, !1]) {
          const le = C.filter((be) => be[1] === B).map((be) => be[0]);
          le.length && await Xt.choose(B ? "keep" : "discard", le);
        }
        m(c, "");
      } catch (B) {
        await H(), m(c, `That was not saved. ${B.message}`);
      }
    });
  }
  function V(C) {
    const B = C.filter(([le, be]) => n(l)[le.s] !== be).map(([le, be]) => [le.s, be]);
    return B.length ? (m(k, [
      ...n(k),
      B.map(([le, be]) => [le, !be])
    ]), U(B), !0) : !1;
  }
  function ne() {
    const C = n(k).at(-1);
    if (!C) return;
    m(k, n(k).slice(0, -1)), U(C);
    const B = n(d).findIndex((le) => le.s === C[0][0]);
    B >= 0 && oe(B);
  }
  const ge = (C, B) => V(n(R).get(C).map((le) => [le, B]));
  function he(C) {
    const B = el(n(R).get(C));
    V(n(R).get(C).map((le) => [le, le === B]));
  }
  function fe(C) {
    const B = [
      { label: "Open", run: () => m(g, !0) },
      {
        label: n(l)[C.s] ? "Discard" : "Keep",
        run: () => V([[C, !n(l)[C.s]]])
      }
    ];
    return n(R).get(C.g).length < 2 ? B : [
      ...B,
      {
        label: "Keep only the best alike",
        run: () => he(C.g)
      },
      { label: "Keep all alike", run: () => ge(C.g, !0) },
      { label: "Discard all alike", run: () => ge(C.g, !1) }
    ];
  }
  async function oe(C) {
    m(v, Math.min(Math.max(C, 0), n(d).length - 1), !0), m(b, !0), await vr();
    const B = n(X).rows.find((be) => be.tiles?.some((ze) => ze.index === n(v)));
    if (!B) return;
    const le = n(I) + 30;
    B.top < scrollY ? scrollTo({ top: B.top - 12 }) : B.top + B.height + le > scrollY + innerHeight - 90 && scrollTo({ top: B.top + B.height + le - innerHeight + 90 });
  }
  function L(C) {
    if (n(h) || n(x) || !n(d).length || C.altKey || C.metaKey) return;
    const B = C.key.length === 1 ? C.key.toLowerCase() : C.key, le = n(d)[n(v)];
    if (C.ctrlKey) {
      if (B !== "z") return;
      ne();
    } else if (B.startsWith("Arrow")) {
      if (n(g) && (B === "ArrowUp" || B === "ArrowDown")) return;
      !n(b) && !n(g) ? oe(ee()) : oe(ku(n(X).rows, n(v), B));
    } else if (B === "Enter" || B === " ") {
      if (C.target.closest?.("button, a") && !n(g)) return;
      m(g, !n(g)), m(b, !0);
    } else if (B === "Escape") m(g, !1);
    else if (B === "?") m(h, "keys");
    else if (B === "u") ne();
    else if (B === "a") ge(le.g, !0);
    else if (B === "b") he(le.g);
    else if (B === "k") V([[le, !0]]);
    else if ((B === "x" || B === "Delete") && C.shiftKey) ge(le.g, !1);
    else if (B === "x" || B === "Delete") {
      const be = n(l)[le.s];
      V([[le, !be]]), be && n(g) && oe(n(v) + 1);
    } else return;
    C.preventDefault();
  }
  function ie(C) {
    const B = C.filter((le) => n(d)[le].k === "video").length;
    return Zr(C.length - B, B);
  }
  function ee() {
    return n(X).rows.find((B) => B.tiles?.some((le) => le.index !== void 0) && B.top >= scrollY)?.tiles.find((B) => B.index !== void 0).index ?? 0;
  }
  const se = (C) => {
    const B = n(R).get(C.g).some((le) => le.twin);
    return C.size === 1 ? "Like one you have" : `${C.size} alike${B ? ", and like one you have" : ""}`;
  };
  var _e = ad();
  jt("keydown", Dt, L);
  var Y = Ie(_e);
  mo(Y, {
    wide: !0,
    get height() {
      return n(I);
    },
    set height(C) {
      m(I, C, !0);
    },
    children: (C, B) => {
      var le = An(), be = Ie(le);
      Ue(be, 17, () => n(P), ([ze, Le]) => ze, (ze, Le) => {
        var De = /* @__PURE__ */ K(() => wa(n(Le), 2));
        let p = () => n(De)[0], y = () => n(De)[1];
        var O = An(), F = Ie(O);
        {
          var Z = (G) => {
            var pe = Ku();
            let Te;
            var Ce = u(pe), qe = f(Ce), We = u(qe);
            N(
              (Je) => {
                Te = Re(pe, 1, "menu", null, Te, { on: n(i) === p() }), M(Ce, `${ts[p()].label ?? ""} `), M(We, Je);
              },
              [() => He(y())]
            ), Q("click", pe, () => q(p())), S(G, pe);
          };
          W(F, (G) => {
            (y() || p() === "all" || p() === n(i)) && G(Z);
          });
        }
        S(ze, O);
      }), S(C, le);
    },
    $$slots: { default: !0 }
  });
  var ue = f(Y, 2);
  let Ee;
  var ke = u(ue);
  let ce;
  Ue(ke, 21, () => n(te), (C) => C.top, (C, B) => {
    var le = An(), be = Ie(le);
    {
      var ze = (De) => {
        var p = Vu();
        let y;
        var O = u(p);
        Ue(O, 17, () => n(B).panels, (Z) => Z.x, (Z, G) => {
          var pe = Uu();
          let Te;
          var Ce = u(pe);
          {
            var qe = (We) => {
              var Je = Yu(), ut = Ie(Je), Ut = u(ut), _t = f(ut, 2);
              {
                var vt = (Lt) => {
                  var Yn = Wu(), la = Ie(Yn), jn = f(la, 2), Nn = f(jn, 2);
                  Q("click", la, () => he(n(G).g)), Q("click", jn, () => ge(n(G).g, !0)), Q("click", Nn, () => ge(n(G).g, !1)), S(Lt, Yn);
                };
                W(_t, (Lt) => {
                  n(G).size > 1 && Lt(vt);
                });
              }
              N((Lt) => M(Ut, Lt), [() => se(n(G))]), S(We, Je);
            };
            W(Ce, (We) => {
              n(G).label && We(qe);
            });
          }
          N(() => Te = ht(pe, "", Te, {
            left: `${n(G).x ?? ""}px`,
            width: `${n(G).w ?? ""}px`,
            height: `${n(G).h ?? ""}px`
          })), S(Z, pe);
        });
        var F = f(O, 2);
        Ue(F, 17, () => n(B).tiles, (Z) => Z.twin ? `twin ${Z.x}` : n(d)[Z.index].s, (Z, G) => {
          var pe = An(), Te = Ie(pe);
          {
            var Ce = (We) => {
              var Je = Gu();
              let ut;
              var Ut = u(Je);
              N(() => {
                ut = ht(Je, "", ut, {
                  left: `${n(G).x ?? ""}px`,
                  top: `${n(G).y ?? ""}px`,
                  width: `${n(G).w ?? ""}px`,
                  height: `${n(G).h ?? ""}px`
                }), xe(Ut, "src", `/t/${n(G).twin.s ?? ""}.webp`);
              }), S(We, Je);
            }, qe = (We) => {
              const Je = /* @__PURE__ */ K(() => n(d)[n(G).index]);
              {
                let ut = /* @__PURE__ */ K(() => n(j).has(n(Je).s)), Ut = /* @__PURE__ */ K(() => n(b) && n(v) === n(G).index);
                Mu(We, {
                  get shot() {
                    return n(Je);
                  },
                  get box() {
                    return n(G);
                  },
                  get kept() {
                    return n(l)[n(Je).s];
                  },
                  get best() {
                    return n(ut);
                  },
                  get focused() {
                    return n(Ut);
                  },
                  onopen: () => {
                    m(v, n(G).index, !0), m(g, !0);
                  },
                  onflip: () => V([[n(Je), !n(l)[n(Je).s]]]),
                  onmenu: (_t) => {
                    _t.preventDefault(), m(v, n(G).index, !0), m(x, { x: _t.clientX, y: _t.clientY, shot: n(Je) });
                  }
                });
              }
            };
            W(Te, (We) => {
              n(G).twin ? We(Ce) : We(qe, -1);
            });
          }
          S(Z, pe);
        }), N(() => y = ht(p, "", y, {
          top: `${n(B).top ?? ""}px`,
          height: `${n(B).height ?? ""}px`
        })), S(De, p);
      }, Le = (De) => {
        var p = Xu();
        let y;
        var O = u(p), F = f(O), Z = u(F);
        N(
          (G, pe) => {
            y = ht(p, "", y, { top: `${n(B).top ?? ""}px` }), M(O, `${G ?? ""} `), M(Z, pe);
          },
          [
            () => Qr(n(B).day),
            () => ie(n(B).indices)
          ]
        ), S(De, p);
      };
      W(be, (De) => {
        n(B).tiles ? De(ze) : De(Le, -1);
      });
    }
    S(C, le);
  });
  var ve = f(ke, 2);
  {
    var ye = (C) => {
      var B = Ju(), le = u(B);
      N(() => M(le, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(C, B);
    };
    W(ve, (C) => {
      n(o) && !n(d).length && C(ye);
    });
  }
  var Se = f(ue, 2), Ae = u(Se);
  {
    var $e = (C) => {
      var B = Qu(), le = u(B);
      N(() => M(le, n(c) || a())), S(C, B);
    };
    W(Ae, (C) => {
      (n(c) || a()) && C($e);
    });
  }
  var Oe = f(Ae, 2), me = u(Oe), Ne = f(u(me)), Ye = u(Ne), Ve = f(Ne, 4);
  let tt;
  var et = u(Ve), ot = f(me, 2), mt = f(ot, 2), Et = f(mt, 2), it = f(Et, 2), ct = u(it);
  dn(Oe, (C) => fn?.(C));
  var Pe = f(Se, 2);
  {
    var pt = (C) => {
      {
        let B = /* @__PURE__ */ K(() => fe(n(x).shot));
        io(C, {
          get x() {
            return n(x).x;
          },
          get y() {
            return n(x).y;
          },
          get items() {
            return n(B);
          },
          onclose: () => m(x, null)
        });
      }
    };
    W(Pe, (C) => {
      n(x) && C(pt);
    });
  }
  var Xe = f(Pe, 2);
  {
    var Mt = (C) => {
      {
        let B = /* @__PURE__ */ K(() => n(j).has(n(d)[n(v)].s)), le = /* @__PURE__ */ K(() => n(R).get(n(d)[n(v)].g).length);
        Hu(C, {
          get members() {
            return n(d);
          },
          get index() {
            return n(v);
          },
          get kept() {
            return n(l);
          },
          get best() {
            return n(B);
          },
          get groupSize() {
            return n(le);
          },
          ongo: (be) => oe(n(v) + be),
          onflip: () => V([
            [
              n(d)[n(v)],
              !n(l)[n(d)[n(v)].s]
            ]
          ]),
          onbest: () => he(n(d)[n(v)].g),
          onclose: () => m(g, !1)
        });
      }
    };
    W(Xe, (C) => {
      n(g) && n(d)[n(v)] && C(Mt);
    });
  }
  var gt = f(Xe, 2);
  {
    var de = (C) => {
      {
        let B = /* @__PURE__ */ K(() => n(D) ? `Add ${n(D)}?` : "Finish without adding any?"), le = /* @__PURE__ */ K(() => n(D) ? "Add to library" : "Finish");
        Lr(C, {
          get title() {
            return n(B);
          },
          get yes() {
            return n(le);
          },
          onno: () => m(h, ""),
          onyes: async () => {
            m(h, ""), await z, t.onadd();
          },
          children: (be, ze) => {
            var Le = Zu(), De = u(Le);
            {
              var p = (G) => {
                var pe = gn();
                N((Te) => M(pe, `${Te ?? ""} will be copied into the library.`), [() => Ct(n(ae).bytes)]), S(G, pe);
              };
              W(De, (G) => {
                n(D) && G(p);
              });
            }
            var y = f(De, 2);
            {
              var O = (G) => {
                var pe = gn();
                N((Te) => M(pe, `The ${Te ?? ""} discarded will be remembered as turned down.`), [() => He(n(ae).discarding)]), S(G, pe);
              };
              W(y, (G) => {
                n(ae).discarding && G(O);
              });
            }
            var F = f(y, 2), Z = u(F);
            N(() => M(Z, t.batch.source)), S(be, Le);
          },
          $$slots: { default: !0 }
        });
      }
    }, Me = (C) => {
      Lr(C, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => m(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (B, le) => {
          var be = $u();
          S(B, be);
        },
        $$slots: { default: !0 }
      });
    }, je = (C) => {
      Lr(C, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => m(h, ""),
        onyes: () => m(h, ""),
        children: (B, le) => {
          var be = nd();
          Ue(
            be,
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
            ([ze, Le]) => ze,
            (ze, Le) => {
              var De = /* @__PURE__ */ K(() => wa(Le, 2));
              let p = () => n(De)[0], y = () => n(De)[1];
              var O = td(), F = Ie(O);
              Ue(F, 20, () => p().split(" "), (pe) => pe, (pe, Te) => {
                var Ce = ed(), qe = u(Ce);
                N(() => M(qe, Te)), S(pe, Ce);
              });
              var Z = f(F, 2), G = u(Z);
              N(() => M(G, y())), S(ze, O);
            }
          ), S(B, be);
        },
        $$slots: { default: !0 }
      });
    };
    W(gt, (C) => {
      n(h) === "add" ? C(de) : n(h) === "cancel" ? C(Me, 1) : n(h) === "keys" && C(je, 2);
    });
  }
  N(
    (C, B) => {
      Ee = ht(ue, "", Ee, { "padding-top": `${n(I) + 30}px` }), ce = ht(ke, "", ce, { height: `${n(X).height ?? ""}px` }), M(Ye, C), tt = Re(Ve, 1, "svelte-1bn1j5r", null, tt, { some: n(ae).discarding }), M(et, B), ot.disabled = !n(k).length, it.disabled = !n(o), M(ct, n(D) ? `Add ${n(D)}` : "Finish");
    },
    [
      () => He(n(ae).keeping),
      () => He(n(ae).discarding)
    ]
  ), Bc("y", () => n(w), (C) => m(w, C, !0)), ro("innerHeight", (C) => m(E, C, !0)), Ya(ke, "clientWidth", (C) => m(_, C)), Q("click", ot, ne), Q("click", mt, () => m(h, "keys")), Q("click", Et, () => m(h, "cancel")), Q("click", it, () => m(h, "add")), S(e, _e), Ze();
}
at(["click"]);
var sd = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), ld = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), od = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), id = /* @__PURE__ */ A(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function cd(e, t) {
  Qe(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Ge([])), l = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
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
  async function v(j) {
    m(o, !0), await t.onscan(j), m(o, !1);
  }
  var b = id(), g = f(u(b), 4);
  Ue(
    g,
    17,
    () => n(s),
    (j) => j.path,
    (j, X) => {
      var te = sd(), ae = f(u(te), 2), D = u(ae), P = f(D), H = u(P), q = f(ae, 2), z = u(q);
      N(
        (U) => {
          te.disabled = n(o), M(D, `${(n(X).label || "Card") ?? ""} `), M(H, n(X).path), M(z, `${U ?? ""} on it`);
        },
        [() => Ct(n(X).used)]
      ), Q("click", te, () => v(n(X).path)), S(j, te);
    },
    (j) => {
      var X = ld();
      S(j, X);
    }
  );
  var h = f(g, 2), k = u(h);
  Ii(k);
  var x = f(k, 2), _ = u(x), w = f(x, 2), E = u(w), I = f(h, 2);
  {
    var R = (j) => {
      var X = od(), te = u(X);
      N(() => M(te, n(c) || a())), S(j, X);
    };
    W(I, (j) => {
      (n(c) || a()) && j(R);
    });
  }
  N(
    (j) => {
      x.disabled = n(l), M(_, n(l) ? "Choosing…" : "Browse…"), w.disabled = j, M(E, n(o) ? "Starting…" : "Look");
    },
    [() => !n(r).trim() || n(o)]
  ), jt("submit", h, (j) => {
    j.preventDefault(), v(n(r));
  }), ao(k, () => n(r), (j) => m(r, j)), Q("click", x, d), S(e, b), Ze();
}
at(["click"]);
var ud = /* @__PURE__ */ A('<p class="source mono svelte-1p70u5a"> </p>'), dd = /* @__PURE__ */ A("<p>Cancelling…</p>"), fd = /* @__PURE__ */ A('<span class="figures svelte-1p70u5a"> </span>'), vd = /* @__PURE__ */ A('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), hd = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), pd = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), gd = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), _d = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), bd = /* @__PURE__ */ A('<button class="svelte-1p70u5a">Cancel this import</button>'), md = /* @__PURE__ */ A('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), wd = /* @__PURE__ */ A('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), yd = /* @__PURE__ */ A('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function kd(e, t) {
  Qe(t, !0);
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
  ], s = /* @__PURE__ */ K(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ K(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ K(() => t.batch?.progress ?? null), c = /* @__PURE__ */ K(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ K(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (R) => n(i) ? Ct(R) : He(R), v = /* @__PURE__ */ K(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var b = yd(), g = u(b), h = u(g), k = u(h), x = f(h, 2);
  {
    var _ = (R) => {
      var j = ud(), X = u(j);
      N(() => M(X, t.batch.source)), S(R, j);
    };
    W(x, (R) => {
      t.batch && R(_);
    });
  }
  var w = f(g, 2);
  {
    var E = (R) => {
      var j = dd();
      S(R, j);
    }, I = (R) => {
      var j = wd(), X = Ie(j);
      Ue(X, 22, () => n(l), (q) => q, (q, z, U) => {
        var V = hd(), ne = Ie(V);
        let ge;
        var he = u(ne), fe = u(he), oe = f(he, 2), L = u(oe), ie = f(oe, 2);
        {
          var ee = (Y) => {
            var ue = fd(), Ee = u(ue);
            N((ke, ce) => M(Ee, `${ke ?? ""} of ${ce ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), S(Y, ue);
          };
          W(ie, (Y) => {
            n(U) === n(c) && n(o).total && Y(ee);
          });
        }
        var se = f(ne, 2);
        {
          var _e = (Y) => {
            var ue = vd(), Ee = Ie(ue);
            let ke;
            var ce = u(Ee);
            let ve;
            var ye = f(Ee, 2), Se = u(ye);
            N(
              (Ae) => {
                ke = Re(Ee, 1, "track svelte-1p70u5a", null, ke, { unknown: n(v) === null }), ve = ht(ce, "", ve, { width: `${(n(v) ?? 0.3) * 100}%` }), M(Se, `${Ae ?? ""} `);
              },
              [() => Gc(n(o).left)]
            ), S(Y, ue);
          };
          W(se, (Y) => {
            n(U) === n(c) && t.running && Y(_e);
          });
        }
        N(() => {
          ge = Re(ne, 1, "svelte-1p70u5a", null, ge, { done: n(U) < n(c), now: n(U) === n(c) }), M(fe, n(U) < n(c) ? "✓" : ""), M(L, a[z]);
        }), S(q, V);
      });
      var te = f(X, 2);
      {
        var ae = (q) => {
          var z = gd(), U = u(z), V = u(U), ne = u(V), ge = f(V), he = u(ge), fe = f(U, 2);
          Ue(fe, 17, () => r, ([oe, L]) => oe, (oe, L) => {
            var ie = /* @__PURE__ */ K(() => wa(n(L), 2));
            let ee = () => n(ie)[0], se = () => n(ie)[1];
            var _e = An(), Y = Ie(_e);
            {
              var ue = (Ee) => {
                var ke = pd(), ce = u(ke), ve = u(ce), ye = f(ce), Se = u(ye);
                N(
                  (Ae) => {
                    Re(ke, 1, Oc(ee()), "svelte-1p70u5a"), M(ve, Ae), M(Se, se());
                  },
                  [() => He(t.batch.counts[ee()] ?? 0)]
                ), S(Ee, ke);
              };
              W(Y, (Ee) => {
                (t.batch.counts[ee()] || ee() === "new") && Ee(ue);
              });
            }
            S(oe, _e);
          }), N(
            (oe, L) => {
              M(ne, oe), M(he, `found, ${L ?? ""}`);
            },
            [
              () => He(t.batch.files),
              () => Ct(t.batch.bytes)
            ]
          ), S(q, z);
        };
        W(te, (q) => {
          t.batch && !n(s) && t.batch.files && q(ae);
        });
      }
      var D = f(te, 2);
      {
        var P = (q) => {
          var z = _d(), U = f(u(z), 2);
          Q("click", U, function(...V) {
            t.onstop?.apply(this, V);
          }), S(q, z);
        }, H = (q) => {
          var z = md(), U = Ie(z), V = u(U), ne = f(U, 2), ge = u(ne), he = f(ge, 2);
          {
            var fe = (oe) => {
              var L = bd();
              Q("click", L, function(...ie) {
                t.oncancel?.apply(this, ie);
              }), S(oe, L);
            };
            W(he, (oe) => {
              n(s) || oe(fe);
            });
          }
          N(() => M(V, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", ge, function(...oe) {
            t.oncontinue?.apply(this, oe);
          }), S(q, z);
        };
        W(D, (q) => {
          t.running ? q(P) : q(H, -1);
        });
      }
      S(R, j);
    };
    W(w, (R) => {
      t.running === "drop" ? R(E) : R(I, -1);
    });
  }
  N(() => M(k, n(s) ? "Adding your photos" : "Looking for new photos")), S(e, b), Ze();
}
at(["click"]);
var xd = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Sd = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ed = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Md(e, t) {
  Qe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Ge(localStorage.getItem(s)));
  const o = /* @__PURE__ */ K(() => n(a)?.batch ?? null), c = /* @__PURE__ */ K(() => !n(o) || n(o).phase === "done" && n(l) === n(o).created_at ? "start" : n(o).phase);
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
  function v() {
    m(l, n(o).created_at, !0), localStorage.setItem(s, n(l));
  }
  var b = An(), g = Ie(b);
  {
    var h = (x) => {
      {
        let _ = /* @__PURE__ */ K(() => n(a).error || n(r));
        rd(x, {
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
      var _ = Ed(), w = Ie(_);
      mo(w, {});
      var E = f(w, 2), I = u(E);
      {
        var R = (D) => {
          var P = xd(), H = u(P);
          N(() => M(H, n(r) || "Loading…")), S(D, P);
        }, j = (D) => {
          var P = Sd();
          S(D, P);
        }, X = (D) => {
          {
            let P = /* @__PURE__ */ K(() => n(r) || n(a).error);
            cd(D, {
              onscan: (H) => d(() => Xt.scan(H)),
              get error() {
                return n(P);
              }
            });
          }
        }, te = (D) => {
          eu(D, {
            get batch() {
              return n(o);
            },
            onread: v
          });
        }, ae = (D) => {
          {
            let P = /* @__PURE__ */ K(() => n(c) === "start" ? null : n(o)), H = /* @__PURE__ */ K(() => n(r) || n(a).error);
            kd(D, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(H);
              },
              onstop: () => d(Xt.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Xt.add() : Xt.scan()),
              oncancel: () => d(Xt.drop)
            });
          }
        };
        W(I, (D) => {
          n(a) === null ? D(R) : n(a).ready ? n(c) === "start" && n(a).running !== "scan" ? D(X, 2) : n(c) === "done" && !n(a).running ? D(te, 3) : D(ae, -1) : D(j, 1);
        });
      }
      S(x, _);
    };
    W(g, (x) => {
      n(c) === "review" && !n(a).running ? x(h) : x(k, -1);
    });
  }
  S(e, b), Ze();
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
function wo(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = Ta.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function _s(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function Td(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Ad(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function yo(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Ad(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
var Rd = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Pd = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Cd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), Od = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), jd = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Nd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), Ld = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Id(e, t) {
  Qe(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), l = re(t, "stale", 3, !1), o = re(t, "candidate", 3, null), c = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ K(() => a() && o() ? a().candidate_excluded_paths - a().excluded_paths : 0);
  var d = Ld(), v = u(d);
  let b;
  var g = f(u(v), 2);
  {
    var h = (D) => {
      var P = Pd(), H = Ie(P), q = u(H), z = u(q), U = f(q, 2), V = u(U), ne = f(U, 4), ge = u(ne), he = f(ne, 2), fe = u(he), oe = f(H, 2);
      {
        var L = (ie) => {
          var ee = Rd(), se = f(u(ee), 2), _e = u(se), Y = f(se, 2), ue = u(Y), Ee = f(Y, 4), ke = u(Ee), ce = f(Ee, 2), ve = u(ce), ye = f(ce, 2), Se = u(ye);
          N(
            (Ae, $e, Oe, me, Ne) => {
              M(_e, `kept ${Ae ?? ""}`), M(ue, $e), M(ke, `excluded ${Oe ?? ""}`), M(ve, me), M(Se, `${n(i) >= 0 ? "+" : ""}${Ne ?? ""} excluded`);
            },
            [
              () => He(a().candidate_kept_paths),
              () => Ct(a().candidate_kept_bytes),
              () => He(a().candidate_excluded_paths),
              () => Ct(a().candidate_excluded_bytes),
              () => He(n(i))
            ]
          ), S(ie, ee);
        };
        W(oe, (ie) => {
          o() && ie(L);
        });
      }
      N(
        (ie, ee, se, _e) => {
          M(z, `kept ${ie ?? ""}`), M(V, ee), M(ge, `excluded ${se ?? ""}`), M(fe, _e);
        },
        [
          () => He(a().kept_paths),
          () => Ct(a().kept_bytes),
          () => He(a().excluded_paths),
          () => Ct(a().excluded_bytes)
        ]
      ), S(D, P);
    }, k = (D) => {
      var P = Cd();
      S(D, P);
    };
    W(g, (D) => {
      a() ? D(h) : D(k, -1);
    });
  }
  var x = f(v, 2);
  let _;
  var w = u(x), E = f(u(w), 3), I = u(E), R = f(E, 2);
  {
    var j = (D) => {
      var P = Od();
      S(D, P);
    };
    W(R, (D) => {
      l() && r() && r() !== "loading" && D(j);
    });
  }
  var X = f(w, 2);
  {
    var te = (D) => {
      var P = jd(), H = Ie(P);
      let q;
      var z = u(H), U = u(z), V = f(z, 2), ne = u(V), ge = f(V, 4), he = u(ge), fe = f(ge, 2), oe = u(fe), L = f(H, 2), ie = u(L);
      N(
        (ee, se, _e, Y) => {
          q = Re(H, 1, "line svelte-1vgp6n7", null, q, { outdated: l() }), M(U, `kept ${ee ?? ""}`), M(ne, se), M(he, `excluded ${_e ?? ""}`), M(oe, Y), M(ie, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => He(r().kept_files),
          () => Ct(r().kept_bytes),
          () => He(r().excluded_files),
          () => Ct(r().excluded_bytes)
        ]
      ), S(D, P);
    }, ae = (D) => {
      var P = Nd(), H = u(P);
      N(() => M(H, r() === "loading" ? "counting…" : "not counted yet")), S(D, P);
    };
    W(X, (D) => {
      r() && r() !== "loading" ? D(te) : D(ae, -1);
    });
  }
  N(() => {
    b = Re(v, 1, "block svelte-1vgp6n7", null, b, { busy: c() }), _ = Re(x, 1, "block svelte-1vgp6n7", null, _, { busy: r() === "loading" }), E.disabled = r() === "loading", M(I, r() === "loading" ? "counting…" : "recount");
  }), Q("click", E, function(...D) {
    t.onfiles?.apply(this, D);
  }), S(e, d), Ze();
}
at(["click"]);
let al = "";
var zd = /* @__PURE__ */ A('<span class="badge"> </span>'), Fd = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Dd = /* @__PURE__ */ A('<button class="link">Clear</button>'), qd = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Bd = /* @__PURE__ */ A('<span class="n"> </span>'), Hd = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Kd = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Wd = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Yd = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Ud(e, t) {
  Qe(t, !0);
  let a = re(t, "dimensions", 19, () => []), r = re(t, "filters", 19, () => ({})), s = re(t, "photos", 3, null), l = re(t, "onfilter", 3, () => {
  }), o = re(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ J(Ge(al)), d = /* @__PURE__ */ J("");
  const v = (P) => r()[P] ?? [], b = /* @__PURE__ */ K(() => a().some((P) => v(P.name).length > 0)), g = /* @__PURE__ */ K(() => a().find((P) => P.name === n(i)) ?? a().find((P) => v(P.name).length > 0) ?? a()[0]), h = /* @__PURE__ */ K(() => n(d).trim().toLowerCase().split(/\s+/)), k = /* @__PURE__ */ K(() => (n(g)?.options ?? []).filter((P) => n(h).every((H) => P.label.toLowerCase().includes(H))));
  function x(P) {
    m(i, al = P, !0), m(d, "");
  }
  function _(P) {
    const H = v(n(g).name);
    l()(n(g).name, H.includes(P) ? H.filter((q) => q !== P) : [...H, P]);
  }
  var w = Yd(), E = Ie(w), I = u(E);
  Ue(I, 21, a, (P) => P.name, (P, H) => {
    const q = /* @__PURE__ */ K(() => v(n(H).name).length);
    var z = Fd();
    let U;
    var V = u(z), ne = u(V), ge = f(V, 2);
    {
      var he = (fe) => {
        var oe = zd(), L = u(oe);
        N(() => M(L, n(q))), S(fe, oe);
      };
      W(ge, (fe) => {
        n(q) && fe(he);
      });
    }
    N(() => {
      U = Re(z, 1, "item kind svelte-19tg5h7", null, U, { here: n(H) === n(g) }), xe(z, "aria-selected", n(H) === n(g)), xe(z, "data-current", n(H) === n(g)), M(ne, n(H).title);
    }), Q("click", z, () => x(n(H).name)), S(P, z);
  });
  var R = f(I, 2);
  {
    var j = (P) => {
      var H = Wd(), q = u(H), z = u(q), U = u(z), V = f(z, 2);
      {
        var ne = (L) => {
          var ie = Dd();
          Q("click", ie, () => l()(n(g).name, [])), S(L, ie);
        }, ge = /* @__PURE__ */ K(() => v(n(g).name).length);
        W(V, (L) => {
          n(ge) && L(ne);
        });
      }
      var he = f(q, 2);
      {
        var fe = (L) => {
          var ie = qd();
          N(() => xe(ie, "aria-label", `Search ${n(g).title ?? ""}`)), ao(ie, () => n(d), (ee) => m(d, ee)), S(L, ie);
        };
        W(he, (L) => {
          n(g).options.length > c && L(fe);
        });
      }
      var oe = f(he, 2);
      Ue(
        oe,
        21,
        () => n(k),
        (L) => L.value,
        (L, ie) => {
          const ee = /* @__PURE__ */ K(() => v(n(g).name).includes(n(ie).value));
          var se = Hd();
          let _e;
          var Y = f(u(se), 2), ue = u(Y), Ee = f(Y, 2);
          {
            var ke = (ce) => {
              var ve = Bd(), ye = u(ve);
              N((Se) => M(ye, Se), [() => He(n(ie).count)]), S(ce, ve);
            };
            W(Ee, (ce) => {
              n(ie).count !== null && ce(ke);
            });
          }
          N(() => {
            _e = Re(se, 1, "item", null, _e, { on: n(ee) }), xe(se, "aria-checked", n(ee)), xe(se, "title", n(ie).label), M(ue, n(ie).label);
          }), Q("click", se, () => _(n(ie).value)), S(L, se);
        },
        (L) => {
          var ie = Kd(), ee = u(ie);
          N(() => M(ee, n(d) ? "No match" : "Nothing here")), S(L, ie);
        }
      ), N(() => {
        xe(H, "aria-label", n(g).title), M(U, n(g).title);
      }), S(P, H);
    };
    W(R, (P) => {
      n(g) && P(j);
    });
  }
  var X = f(E, 2), te = u(X), ae = u(te), D = f(te, 2);
  N(
    (P) => {
      M(ae, P), D.disabled = !n(b);
    },
    [
      () => s() === null ? "" : `${He(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", D, () => o()()), S(e, w), Ze();
}
at(["click"]);
var Gd = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ir(e, t) {
  Qe(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  tn(() => {
    const c = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Gd();
  let l;
  var o = u(s);
  vs(o, () => t.children), mn(s, (c) => m(r, c), () => n(r)), dn(s, (c) => fn?.(c)), N(() => {
    xe(s, "aria-label", t.label), l = ht(s, "", l, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    oo?.apply(this, c);
  }), hr(1, s, () => gr, () => ({ duration: 180 })), hr(2, s, () => gr, () => ({ duration: 110 })), S(e, s), Ze();
}
at(["keydown"]);
const ko = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], zr = { on: !0, look: bs[0].value, level: null };
function Vd(e) {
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
function Xd() {
  return Vd(localStorage.getItem(ko));
}
function rl({ on: e, look: t, level: a }) {
  const r = { on: e, look: t, level: a };
  return localStorage.setItem(ko, JSON.stringify(r)), r;
}
function Jd(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Qd = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Zd = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), $d = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), ef = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), tf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), nf = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), af = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function rf(e, t) {
  Qe(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), l = re(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ K(() => a()?.levels ?? []), c = /* @__PURE__ */ K(() => t.stacking.level ?? a()?.default);
  let i = /* @__PURE__ */ J(null);
  function d(I) {
    const R = { ...t.stacking, ...I };
    r().photos > 0 ? m(i, R, !0) : l()(R);
  }
  function v(I) {
    I !== n(c) && d({ level: I === a().default ? null : I });
  }
  var b = af(), g = u(b), h = f(u(g), 2);
  let k;
  var x = f(g, 2);
  {
    var _ = (I) => {
      var R = tf(), j = Ie(R), X = f(u(j), 2);
      Ue(X, 21, () => bs, (H) => H.value, (H, q) => {
        var z = Qd();
        let U;
        var V = u(z), ne = f(V);
        N(() => {
          U = Re(z, 1, "look svelte-qfl0n1", null, U, { on: t.stacking.look === n(q).value }), xe(z, "aria-checked", t.stacking.look === n(q).value), Re(V, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), M(ne, ` ${n(q).label ?? ""}`);
        }), Q("click", z, () => l()({ ...t.stacking, look: n(q).value })), S(H, z);
      });
      var te = f(j, 2);
      {
        var ae = (H) => {
          var q = $d(), z = f(u(q), 2);
          Ue(z, 21, () => n(o), (U) => U.value, (U, V) => {
            var ne = Zd();
            let ge;
            var he = u(ne);
            N(() => {
              ge = Re(ne, 1, "segment svelte-qfl0n1", null, ge, { on: n(V).value === n(c) }), xe(ne, "aria-checked", n(V).value === n(c)), M(he, n(V).label);
            }), Q("click", ne, () => v(n(V).value)), S(U, ne);
          }), S(H, q);
        };
        W(te, (H) => {
          n(o).length && H(ae);
        });
      }
      var D = f(te, 2);
      {
        var P = (H) => {
          var q = ef();
          S(H, q);
        };
        W(D, (H) => {
          s() && H(P);
        });
      }
      S(I, R);
    };
    W(x, (I) => {
      t.stacking.on && I(_);
    });
  }
  var w = f(x, 2);
  {
    var E = (I) => {
      var R = nf(), j = u(R), X = u(j), te = f(j, 2), ae = u(te), D = f(ae, 2);
      N(
        (P) => M(X, `This clears your selection of ${P ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => He(r().photos)]
      ), Q("click", ae, () => m(i, null)), Q("click", D, () => {
        const P = n(i);
        m(i, null), l()(P);
      }), S(I, R);
    };
    W(w, (I) => {
      n(i) && I(E);
    });
  }
  N(() => {
    xe(g, "aria-checked", t.stacking.on), k = Re(h, 1, "switch svelte-qfl0n1", null, k, { on: t.stacking.on });
  }), Q("click", g, () => d({ on: !t.stacking.on })), S(e, b), Ze();
}
at(["click"]);
var sf = /* @__PURE__ */ A('<span class="badge"> </span>'), lf = /* @__PURE__ */ A("Filters<!>", 1), of = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), cf = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), uf = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), df = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ff = /* @__PURE__ */ A('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), vf = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), hf = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), pf = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), gf = /* @__PURE__ */ A('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), _f = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), bf = /* @__PURE__ */ A('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), mf = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function wf(e, t) {
  Qe(t, !0);
  const a = (de, Me = hn, je) => {
    let C = /* @__PURE__ */ ss(() => Zo(je?.(), !1));
    var B = of();
    let le;
    var be = u(B);
    {
      var ze = (p) => {
        var y = gn();
        N(() => M(y, n(he))), S(p, y);
      }, Le = (p) => {
        var y = lf(), O = f(Ie(y));
        {
          var F = (Z) => {
            var G = sf(), pe = u(G);
            N(() => M(pe, n(fe))), S(Z, G);
          };
          W(O, (Z) => {
            n(fe) && Z(F);
          });
        }
        S(p, y);
      }, De = (p) => {
        var y = gn("Stacks");
        S(p, y);
      };
      W(be, (p) => {
        Me() === "sort" ? p(ze) : Me() === "filters" ? p(Le, 1) : p(De, -1);
      });
    }
    N(() => {
      le = Re(B, 1, "menu svelte-zne36e", null, le, { open: n(P) === Me(), on: n(C) }), xe(B, "aria-expanded", n(P) === Me());
    }), Q("click", B, (p) => _e(Me(), p)), S(de, B);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), o = re(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = re(t, "total", 3, null), i = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), v = re(t, "loading", 3, !1), b = re(t, "day", 3, null), g = re(t, "selecting", 3, !1), h = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), k = re(t, "onfilter", 3, () => {
  }), x = re(t, "onsort", 3, () => {
  }), _ = re(t, "onstack", 3, () => {
  }), w = re(t, "onclear", 3, () => {
  }), E = re(t, "onday", 3, () => {
  }), I = re(t, "onleaveday", 3, () => {
  }), R = re(t, "onselecting", 3, () => {
  }), j = re(t, "onshare", 3, () => {
  }), X = re(t, "ondeselect", 3, () => {
  }), te = re(t, "onstackthese", 3, null), ae = re(t, "fixing", 3, !1), D = re(t, "ontriage", 3, () => {
  }), P = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), H = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(0), z = /* @__PURE__ */ J(null);
  const U = /* @__PURE__ */ K(() => i() ?? c()), V = /* @__PURE__ */ K(() => o().on ? d() ?? 0 : 0), ne = /* @__PURE__ */ K(() => (r()?.dimensions ?? []).filter((de) => de.options.length > 0 || s()[de.name]?.length)), ge = /* @__PURE__ */ K(() => r()?.sorts ?? []), he = /* @__PURE__ */ K(() => n(ge).find((de) => de.value === l())?.label ?? l()), fe = /* @__PURE__ */ K(() => Object.values(s()).reduce((de, Me) => de + Me.length, 0)), oe = /* @__PURE__ */ K(() => n(ne).flatMap((de) => (s()[de.name] ?? []).map((Me) => ({
    dimension: de.name,
    value: Me,
    title: de.title,
    label: de.options.find((je) => je.value === Me)?.label ?? String(Me)
  }))));
  function L(de) {
    k()(de.dimension, s()[de.dimension].filter((Me) => Me !== de.value));
  }
  const ie = { sort: 216, filters: 540, stacks: 304 }, ee = /* @__PURE__ */ K(() => Math.min(ie[n(P)] ?? 0, n(q))), se = /* @__PURE__ */ K(() => Math.max(0, Math.min((n(z)?.offsetLeft ?? 0) - 12, n(q) - n(ee))));
  function _e(de, Me) {
    m(z, Me.currentTarget, !0), m(P, n(P) === de ? "" : de, !0);
  }
  function Y() {
    m(P, ""), n(z)?.focus({ preventScroll: !0 });
  }
  function ue(de) {
    de.key === "Escape" && n(P) && Y();
  }
  function Ee(de) {
    n(P) && !de.target.closest(".popover, [aria-haspopup]") && m(P, "");
  }
  function ke(de) {
    n(P) && !de.target.closest(".popover, [aria-haspopup]") && m(P, "");
  }
  kt(() => {
    b()?.day, m(P, "");
  }), tn(() => {
    const de = new ResizeObserver(([Me]) => {
      const je = Math.round(Me.borderBoxSize?.[0]?.blockSize ?? Me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", je + "px");
    });
    return de.observe(n(H)), () => {
      de.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ce = mf();
  jt("keydown", Dt, ue), jt("pointerdown", Dt, Ee), jt("focusin", Dt, ke);
  var ve = Ie(ce), ye = u(ve), Se = u(ye);
  let Ae;
  var $e = u(Se), Oe = u($e), me = f($e, 2), Ne = u(me), Ye = f(me, 2);
  {
    var Ve = (de) => {
      var Me = cf(), je = f(Ie(Me), 2), C = u(je), B = f(je, 2), le = u(B);
      N(
        (be) => {
          M(C, be), M(le, n(V) === 1 ? "stack" : "stacks");
        },
        [() => He(n(V))]
      ), S(de, Me);
    };
    W(Ye, (de) => {
      n(V) && de(Ve);
    });
  }
  dn(Se, (de) => fn?.(de));
  var tt = f(ye, 2), et = u(tt);
  let ot;
  var mt = u(et);
  {
    var Et = (de) => {
      var Me = uf(), je = Ie(Me), C = u(je), B = f(je, 2), le = u(B), be = f(le, 2), ze = u(be), Le = f(be, 2), De = f(B, 2), p = u(De);
      a(p, () => "stacks", () => o().on);
      var y = f(p, 2);
      ns(y, {}), N(
        (O, F, Z) => {
          xe(le, "title", O), le.disabled = !b().previous, M(ze, F), xe(Le, "title", Z), Le.disabled = !b().next;
        },
        [
          () => b().previous ? Ba(b().previous) : "No earlier photos",
          () => Ba(b().day),
          () => b().next ? Ba(b().next) : "No later photos"
        ]
      ), Q("click", C, () => I()()), Q("click", le, () => E()(b().previous)), Q("click", Le, () => E()(b().next)), S(de, Me);
    }, it = (de) => {
      var Me = vf(), je = Ie(Me), C = u(je);
      a(C, () => "sort");
      var B = f(C, 2);
      a(B, () => "filters", () => n(fe) > 0);
      var le = f(B, 2);
      a(le, () => "stacks", () => o().on);
      var be = f(le, 2);
      let ze;
      var Le = f(be, 2);
      {
        var De = (Z) => {
          var G = ff(), pe = u(G);
          Ue(pe, 17, () => n(oe), (Ce) => Ce.dimension + " " + Ce.value, (Ce, qe) => {
            var We = df(), Je = u(We), ut = u(Je);
            N(() => {
              xe(We, "title", `${n(qe).title ?? ""}: ${n(qe).label ?? ""}`), xe(We, "aria-label", `Remove ${n(qe).title ?? ""}: ${n(qe).label ?? ""}`), M(ut, n(qe).label);
            }), Q("click", We, () => L(n(qe))), S(Ce, We);
          });
          var Te = f(pe, 2);
          Q("click", Te, () => w()()), S(Z, G);
        };
        W(Le, (Z) => {
          n(oe).length && Z(De);
        });
      }
      var p = f(je, 2), y = u(p);
      ns(y, {});
      var O = f(y, 2), F = f(O, 2);
      N(() => {
        ze = Re(be, 1, "menu svelte-zne36e", null, ze, { on: g() }), xe(be, "aria-checked", g());
      }), Q("click", be, () => R()(!g())), Q("click", O, () => location.assign("/add")), Q("click", F, () => D()()), S(de, Me);
    };
    W(mt, (de) => {
      b() ? de(Et) : de(it, -1);
    });
  }
  dn(et, (de) => fn?.(de));
  var ct = f(et, 2);
  {
    var Pe = (de) => {
      Ir(de, {
        label: "Sort",
        get left() {
          return n(se);
        },
        get width() {
          return n(ee);
        },
        children: (Me, je) => {
          var C = pf();
          Ue(C, 21, () => n(ge), (B) => B.value, (B, le) => {
            var be = hf();
            let ze;
            var Le = u(be), De = u(Le);
            N(() => {
              ze = Re(be, 1, "item", null, ze, { on: n(le).value === l() }), xe(be, "aria-checked", n(le).value === l()), xe(be, "data-current", n(le).value === l()), M(De, n(le).label);
            }), Q("click", be, () => {
              x()(n(le).value), Y();
            }), S(B, be);
          }), S(Me, C);
        },
        $$slots: { default: !0 }
      });
    }, pt = (de) => {
      Ir(de, {
        label: "Filters",
        get left() {
          return n(se);
        },
        get width() {
          return n(ee);
        },
        children: (Me, je) => {
          Ud(Me, {
            get dimensions() {
              return n(ne);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(U);
            },
            get onfilter() {
              return k();
            },
            get onclear() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Xe = (de) => {
      Ir(de, {
        label: "Stacks",
        get left() {
          return n(se);
        },
        get width() {
          return n(ee);
        },
        children: (Me, je) => {
          {
            let C = /* @__PURE__ */ K(() => r()?.stacking), B = /* @__PURE__ */ K(() => !v() && c() !== null && c() === i());
            rf(Me, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(C);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(B);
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
    W(ct, (de) => {
      n(P) === "sort" ? de(Pe) : n(P) === "filters" ? de(pt, 1) : n(P) === "stacks" && de(Xe, 2);
    });
  }
  mn(ve, (de) => m(H, de), () => n(H));
  var Mt = f(ve, 2);
  {
    var gt = (de) => {
      var Me = bf(), je = u(Me), C = u(je);
      {
        var B = (F) => {
          var Z = gf(), G = Ie(Z), pe = u(G), Te = f(G, 2), Ce = u(Te);
          N(
            (qe) => {
              M(pe, qe), M(Ce, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => He(h().stacks)]
          ), S(F, Z);
        };
        W(C, (F) => {
          h().stacks && F(B);
        });
      }
      var le = f(C, 2), be = u(le), ze = f(le, 2), Le = u(ze), De = f(je, 2);
      {
        var p = (F) => {
          var Z = _f();
          N(() => Z.disabled = ae()), Q("click", Z, () => te()()), S(F, Z);
        };
        W(De, (F) => {
          te() && F(p);
        });
      }
      var y = f(De, 2), O = f(y, 2);
      dn(Me, (F) => fn?.(F)), N(
        (F) => {
          M(be, F), M(Le, h().photos === 1 ? "photo" : "photos");
        },
        [() => He(h().photos)]
      ), Q("click", y, () => j()()), Q("click", O, () => X()()), S(de, Me);
    };
    W(Mt, (de) => {
      h().photos && !b() && de(gt);
    });
  }
  N(
    (de) => {
      Ae = Re(Se, 1, "glass lifts tally svelte-zne36e", null, Ae, { paired: n(V) > 0, loading: v() }), xe(Se, "aria-busy", v()), M(Oe, de), M(Ne, n(U) === 1 ? "photo" : "photos"), ot = Re(et, 1, "glass lifts bar svelte-zne36e", null, ot, { chipped: n(oe).length > 0 });
    },
    [() => n(U) === null ? "…" : He(n(U))]
  ), Ya(tt, "clientWidth", (de) => m(q, de)), S(e, ce), Ze();
}
at(["click"]);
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
function xo(e, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yr[e]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, l) => s + l, 0);
}
function Ua(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Af(e, t, a, r, s, l) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 0, v = 1 / 0;
    for (; c < e.length && (i += Ua(e[c]), d += Ua(e[c]) * xo(l, e[c]), c++, v = (a - rn * (c - o - 1) + d) / i, !(v <= Ha)); )
      ;
    if (v > Ha && !r) break;
    s(o, c, Math.round(v > Mf ? Ha : v)), o = c;
  }
  return o;
}
function So(e, t, a, r) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const c = xo(r, t[o]), i = Math.round(Ua(t[o]) * (e.height - c)), d = o === e.to - 1 && l + i > a * 0.8 ? a - l : i;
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
    const v = 1 - 2 * c * o / a, b = (g) => ({ y: -g - r * (1 - v) / 2, s: v });
    return { rest: b(c), open: b(c + Tf * (d + 1) / t) };
  });
}
function ll(e, t, a, r, s) {
  const l = lr(e, r.top, r.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > r.bottom || i.top + i.height < r.top))
      for (const d of So(i, t, a, s))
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
  Qe(t, !0);
  let a = re(t, "frames", 19, () => []), r = re(t, "cover", 3, null), s = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), i = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), v = re(t, "fixing", 3, !1), b = re(t, "still", 3, !1), g = re(t, "back", 3, !1), h = re(t, "forward", 3, !1), k = re(t, "onstep", 3, () => {
  }), x = re(t, "onreveal", 3, () => {
  }), _ = re(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ J(Ge(document.documentElement.clientWidth)), E = /* @__PURE__ */ J(Ge(document.documentElement.clientHeight));
  const I = 84, R = 44, j = /* @__PURE__ */ K(() => n(w) < 640), X = /* @__PURE__ */ K(() => n(j) ? 64 : 28), te = /* @__PURE__ */ K(() => n(j) ? 12 : 72), ae = /* @__PURE__ */ K(() => a().length === 1 ? "one photograph" : `${a().length} frames in this stack`), D = /* @__PURE__ */ K(() => a().findIndex((p) => p.id === r()));
  let P = /* @__PURE__ */ J(null), H = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  const q = 4, z = 25, U = { x: 0, y: 0, w: 0, h: 0 }, V = /* @__PURE__ */ K(() => Math.max(0, n(w) - n(te) * 2)), ne = /* @__PURE__ */ K(() => Math.max(0, n(E) - n(X) - I)), ge = /* @__PURE__ */ K(() => n(V) > 0 && n(ne) > 0 ? L(a(), n(V), n(ne)) : a().map(() => U));
  function he(p, y, O) {
    const F = [];
    let Z = 0, G = 0;
    for (let pe = 0; pe < p.length; pe++)
      G += Ua(p[pe]), G * O + rn * (pe - Z) >= y && (F.push({ from: Z, to: pe + 1, sum: G }), Z = pe + 1, G = 0);
    return Z < p.length && F.push({ from: Z, to: p.length, sum: G }), F;
  }
  function fe(p, y, O) {
    return p.map((F, Z) => {
      const G = (y - rn * (F.to - F.from - 1)) / F.sum;
      return Z === p.length - 1 && G > O ? O : G;
    });
  }
  function oe(p, y, O) {
    return fe(p, y, O).reduce((F, Z) => F + Z, 0) + rn * (p.length - 1);
  }
  function L(p, y, O) {
    let F = q, Z = Math.max(q, O);
    for (let qe = 0; qe < z; qe++) {
      const We = (F + Z) / 2;
      oe(he(p, y, We), y, We) <= O ? F = We : Z = We;
    }
    const G = he(p, y, F), pe = fe(G, y, F), Te = [];
    let Ce = (O - (pe.reduce((qe, We) => qe + We, 0) + rn * (G.length - 1))) / 2;
    return G.forEach((qe, We) => {
      const Je = pe[We], ut = [];
      for (let vt = qe.from; vt < qe.to; vt++) ut.push(Ua(p[vt]) * Je);
      const Ut = ut.reduce((vt, Lt) => vt + Lt, 0) + rn * (ut.length - 1);
      let _t = (y - Ut) / 2;
      for (const vt of ut)
        Te.push({
          x: Math.round(_t),
          y: Math.round(Ce),
          w: Math.round(vt),
          h: Math.round(Je)
        }), _t += vt + rn;
      Ce += Je + rn;
    }), Te;
  }
  function ie(p, y) {
    const O = p.id === r() ? s() : l().get(p.id);
    if (!O || !y.w || !y.h) return null;
    const F = O.left + O.width / 2 - (n(te) + y.x + y.w / 2), Z = O.top - n(se) + O.height / 2 - (n(X) + y.y + y.h / 2);
    return `translate(${F}px, ${Z}px) scale(${O.width / y.w}, ${O.height / y.h})`;
  }
  let ee = window.scrollY, se = /* @__PURE__ */ J(0);
  kt(() => {
    s(), ee = window.scrollY;
  });
  let _e = /* @__PURE__ */ J(null);
  kt(() => {
    const p = r();
    m(_e, null);
    const y = setTimeout(
      async () => {
        const O = await o()(p);
        p === r() && m(_e, O, !0);
      },
      90
    );
    return () => clearTimeout(y);
  });
  const Y = 1600;
  let ue = /* @__PURE__ */ J(!1), Ee = 0;
  function ke() {
    m(ue, !1), clearTimeout(Ee), Ee = setTimeout(() => m(ue, !0), Y);
  }
  const ce = 220;
  let ve = /* @__PURE__ */ J(!1), ye = 0;
  function Se() {
    n(ve) || (m(se, window.scrollY - ee), m(ve, !0), ye = setTimeout(_(), ce));
  }
  function Ae(p, y = !1) {
    n(ve) || k()(p, y);
  }
  function $e(p) {
    if (p.key === "Escape") {
      Se();
      return;
    }
    p.key !== "ArrowLeft" && p.key !== "ArrowRight" || (p.preventDefault(), Ae(p.key === "ArrowLeft" ? -1 : 1, p.repeat));
  }
  function Oe(p) {
    p.target.closest(".frame, .lane, .actions") || Se();
  }
  function me(p) {
    n(ve) || (x()(p), Se());
  }
  tn(() => (n(P)?.focus(), ke(), () => {
    clearTimeout(Ee), clearTimeout(ye);
  }));
  var Ne = Ff();
  jt("keydown", Dt, $e), jt("pointerdown", Dt, Oe), jt("pointermove", Dt, ke);
  let Ye;
  ht(Ne, "", {}, { "--leave": "220ms" });
  var Ve = u(Ne);
  let tt;
  Ue(Ve, 23, a, (p) => p.id, (p, y, O) => {
    var F = Lf();
    let Z, G;
    var pe = u(F), Te = u(pe);
    {
      var Ce = (_t) => {
        var vt = Cf();
        N(() => xe(vt, "src", `/t/${n(y).s ?? ""}.webp`)), S(_t, vt);
      }, qe = /* @__PURE__ */ K(() => n(O) === n(D) || l().has(n(y).id));
      W(Te, (_t) => {
        n(qe) && _t(Ce);
      });
    }
    var We = f(Te, 2);
    let Je;
    var ut = f(pe, 2);
    {
      var Ut = (_t) => {
        var vt = Nf();
        let Lt;
        var Yn = u(vt);
        {
          var la = (nn) => {
            var Ln = Of();
            S(nn, Ln);
          }, jn = (nn) => {
            var Ln = jf();
            N(() => Ln.disabled = v()), Q("click", Ln, () => d()("cover", n(y))), S(nn, Ln);
          };
          W(Yn, (nn) => {
            n(O) === n(D) ? nn(la) : nn(jn, -1);
          });
        }
        var Nn = f(Yn, 2);
        N(() => {
          Lt = Re(vt, 1, "tools svelte-5g1i2z", null, Lt, { small: n(ge)[n(O)].w < 236 }), Nn.disabled = v();
        }), Q("click", Nn, () => d()("remove", n(y))), S(_t, vt);
      };
      W(ut, (_t) => {
        a().length > 1 && i() && _t(Ut);
      });
    }
    N(
      (_t, vt, Lt) => {
        Z = Re(F, 1, "frame svelte-5g1i2z", null, Z, _t), G = ht(F, "", G, vt), xe(We, "src", `/d/${n(y).s ?? ""}.webp`), Je = Re(We, 1, "svelte-5g1i2z", null, Je, Lt);
      },
      [
        () => ({
          cover: n(O) === n(D),
          flies: n(O) === n(D) || l().has(n(y).id)
        }),
        () => ({
          left: `${n(ge)[n(O)].x ?? ""}px`,
          top: `${n(ge)[n(O)].y ?? ""}px`,
          width: `${n(ge)[n(O)].w ?? ""}px`,
          height: `${n(ge)[n(O)].h ?? ""}px`,
          "--flight": ie(n(y), n(ge)[n(O)])
        }),
        () => ({ loaded: n(H).has(n(y).id) })
      ]
    ), Q("click", pe, () => me(n(y))), jt("load", We, () => m(H, new Set(n(H)).add(n(y).id), !0)), S(p, F);
  });
  var et = f(Ve, 2);
  let ot;
  var mt = u(et), Et = u(mt), it = f(mt, 2);
  {
    var ct = (p) => {
      var y = If(), O = f(u(y)), F = u(O);
      N(
        (Z) => {
          y.disabled = !n(_e)?.day, M(F, Z);
        },
        [() => n(_e)?.day ? He(n(_e).count) : ""]
      ), Q("click", y, () => c()(r())), S(p, y);
    };
    W(it, (p) => {
      c() && p(ct);
    });
  }
  var Pe = f(it, 2), pt = f(Pe, 2);
  {
    var Xe = (p) => {
      var y = zf(), O = u(y);
      N(() => {
        y.disabled = v(), M(O, a().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", y, () => d()("reset")), S(p, y);
    }, Mt = /* @__PURE__ */ K(() => i() && (a().length > 1 || Ef(i())));
    W(pt, (p) => {
      n(Mt) && p(Xe);
    });
  }
  var gt = f(et, 2);
  let de, Me;
  var je = u(gt);
  dn(je, (p) => fn?.(p));
  var C = f(gt, 2);
  let B, le;
  var be = u(C);
  dn(be, (p) => fn?.(p));
  var ze = f(C, 2);
  let Le;
  var De = u(ze);
  dn(De, (p) => fn?.(p)), mn(Ne, (p) => m(P, p), () => n(P)), N(
    (p) => {
      Ye = Re(Ne, 1, "glass pane svelte-5g1i2z", null, Ye, {
        resting: n(ue),
        leaving: n(ve),
        still: b()
      }), xe(Ne, "aria-label", n(ae)), tt = ht(Ve, "", tt, { inset: `${n(X) ?? ""}px ${n(te) ?? ""}px 84px` }), ot = Re(et, 1, "glass actions svelte-5g1i2z", null, ot, { narrow: n(j) }), M(Et, p), de = Re(gt, 1, "lane svelte-5g1i2z", null, de, { narrow: n(j) }), Me = ht(gt, "", Me, {
        width: "44px",
        left: `${(n(j) ? n(te) : (n(te) - R) / 2) ?? ""}px`
      }), je.disabled = !g(), B = Re(C, 1, "lane svelte-5g1i2z", null, B, { narrow: n(j) }), le = ht(C, "", le, {
        width: "44px",
        right: `${(n(j) ? n(te) : (n(te) - R) / 2) ?? ""}px`
      }), be.disabled = !h(), Le = ht(ze, "", Le, {
        width: "44px",
        right: `${(n(j) ? n(te) : (n(te) - R) / 2) ?? ""}px`
      });
    },
    [
      () => n(_e)?.day ? Ba(n(_e).day, n(j) ? "short" : "long") : ""
    ]
  ), Q("click", Pe, () => me(a()[Math.max(0, n(D))])), Q("click", je, () => Ae(-1)), Q("click", be, () => Ae(1)), Q("click", De, Se), Ya(Ne, "clientWidth", (p) => m(w, p)), Ya(Ne, "clientHeight", (p) => m(E, p)), S(e, Ne), Ze();
}
at(["click"]);
var qf = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Hf = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Kf = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Wf = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Yf(e, t) {
  Qe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    m(r, !0), m(s, null);
    try {
      m(a, await lt.probe(), !0);
    } catch (h) {
      m(s, String(h), !0);
    } finally {
      m(r, !1);
    }
  }
  var o = Wf(), c = u(o), i = u(c), d = f(c, 2);
  {
    var v = (h) => {
      var k = qf(), x = u(k);
      N(() => M(x, n(s))), S(h, k);
    }, b = (h) => {
      var k = An(), x = Ie(k);
      {
        var _ = (E) => {
          var I = Bf(), R = f(u(I), 2);
          N(
            (j) => M(R, ` above are formats the header
        reader cannot measure (${j ?? ""}) or files with no
        extension.`),
            [() => n(a).formats.join(" ")]
          ), S(E, I);
        }, w = (E) => {
          var I = Hf(), R = u(I), j = u(R), X = f(R, 2), te = u(X);
          N(
            (ae) => {
              M(j, ae), M(te, n(a).command);
            },
            [() => He(n(a).worklist)]
          ), S(E, I);
        };
        W(x, (E) => {
          n(a).worklist === 0 ? E(_) : E(w, -1);
        });
      }
      S(h, k);
    }, g = (h) => {
      var k = Kf(), x = u(k);
      N(() => M(x, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), S(h, k);
    };
    W(d, (h) => {
      n(s) ? h(v) : n(a) ? h(b, 1) : h(g, -1);
    });
  }
  N(() => {
    c.disabled = n(r), M(i, n(r) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), S(e, o), Ze();
}
at(["click"]);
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
  Qe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ K(() => n(a)?.state === "running"), c = /* @__PURE__ */ K(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const E = await lt.rebuildStatus();
      m(a, E, !0), m(s, null), E.state === "done" && E.started_at !== n(l) && (m(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      m(s, String(E), !0);
    }
  }
  tn(() => {
    i();
  }), kt(() => {
    if (!n(o)) return;
    const E = setInterval(i, 700);
    return () => clearInterval(E);
  });
  async function d() {
    m(r, !0), m(s, null);
    try {
      m(a, await lt.rebuild(), !0);
    } catch (E) {
      m(s, String(E), !0);
    }
  }
  function v(E) {
    E.key === "Escape" && m(r, !1);
  }
  var b = ev();
  jt("keydown", Dt, v);
  var g = Ie(b), h = u(g), k = u(h), x = f(h, 2), _ = f(g, 2);
  {
    var w = (E) => {
      var I = $f(), R = Ie(I), j = f(R, 2), X = u(j), te = f(u(X), 4), ae = u(te), D = f(te, 2), P = f(X, 2);
      {
        var H = (fe) => {
          var oe = Uf(), L = u(oe);
          N(() => M(L, n(s))), S(fe, oe);
        };
        W(P, (fe) => {
          n(s) && fe(H);
        });
      }
      var q = f(P, 2);
      Ue(q, 17, () => n(a)?.steps ?? [], En, (fe, oe) => {
        var L = Vf();
        let ie;
        var ee = u(L), se = u(ee), _e = u(se);
        {
          var Y = (Oe) => {
            var me = gn("✓");
            S(Oe, me);
          }, ue = (Oe) => {
            var me = gn("✕");
            S(Oe, me);
          }, Ee = (Oe) => {
            var me = gn("·");
            S(Oe, me);
          }, ke = (Oe) => {
            var me = gn(" ");
            S(Oe, me);
          };
          W(_e, (Oe) => {
            n(oe).state === "done" ? Oe(Y) : n(oe).state === "failed" ? Oe(ue, 1) : n(oe).state === "running" ? Oe(Ee, 2) : Oe(ke, -1);
          });
        }
        var ce = f(se, 2), ve = u(ce), ye = f(ce, 4), Se = u(ye), Ae = f(ee, 2);
        {
          var $e = (Oe) => {
            var me = Gf(), Ne = u(me);
            N((Ye) => M(Ne, Ye), [() => n(oe).log.join(`
`)]), S(Oe, me);
          };
          W(Ae, (Oe) => {
            n(oe).log.length && Oe($e);
          });
        }
        N(() => {
          ie = Re(L, 1, "step svelte-1xjbga", null, ie, {
            on: n(oe).state === "running",
            bad: n(oe).state === "failed"
          }), M(ve, n(oe).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), M(Se, n(oe).seconds === null ? "" : n(oe).seconds + "s");
        }), S(fe, L);
      });
      var z = f(q, 2);
      {
        var U = (fe) => {
          var oe = Xf(), L = Ie(oe), ie = u(L);
          N(() => M(ie, n(a).error)), S(fe, oe);
        }, V = (fe) => {
          var oe = Jf();
          S(fe, oe);
        }, ne = (fe) => {
          var oe = Qf();
          S(fe, oe);
        };
        W(z, (fe) => {
          n(a)?.state === "failed" ? fe(U) : n(a)?.state === "done" ? fe(V, 1) : n(o) && fe(ne, 2);
        });
      }
      var ge = f(z, 2);
      {
        var he = (fe) => {
          var oe = Zf(), L = f(u(oe), 6), ie = u(L);
          N(() => M(ie, `python -m photolib.restore_state ${n(c) ?? ""}`)), S(fe, oe);
        };
        W(ge, (fe) => {
          n(c) && fe(he);
        });
      }
      N(() => M(ae, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", R, () => m(r, !1)), Q("click", D, () => m(r, !1)), S(E, I);
    };
    W(_, (E) => {
      n(r) && E(w);
    });
  }
  N(() => {
    h.disabled = n(o), M(k, n(o) ? "applying…" : "Apply to grid"), x.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", h, d), Q("click", x, () => m(r, !0)), S(e, b), Ze();
}
at(["click"]);
var nv = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), ol = /* @__PURE__ */ A("<option> </option>"), av = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), rv = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), sv = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), lv = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function ov(e, t) {
  Qe(t, !0);
  let a = re(t, "candidate", 3, null), r = re(t, "saving", 3, !1);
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ K(() => a() ? l[a().column] ?? ["="] : ["="]), i = /* @__PURE__ */ K(() => !!a() && a().op !== "is null");
  function d(x, _) {
    const w = { ...a(), [x]: _ };
    if (x === "column") {
      const E = l[_] ?? ["="];
      E.includes(w.op) || (w.op = E[0]), w.value = o.has(_) ? 0 : "";
    }
    x === "op" && _ === "is null" && (w.value = null), x === "value" && o.has(w.column) && (w.value = Number(_) || 0), t.onedit(w);
  }
  var v = lv(), b = u(v);
  {
    var g = (x) => {
      var _ = nv(), w = u(_), E = u(w), I = f(w, 2), R = u(I);
      N(() => {
        M(E, `${t.screen.title ?? ""} does not save a rule.`), M(R, t.screen.blurb);
      }), S(x, _);
    }, h = (x) => {
      var _ = rv(), w = Ie(_), E = u(w);
      Ue(E, 21, () => s, En, (L, ie) => {
        var ee = ol(), se = u(ee), _e = {};
        N(() => {
          M(se, n(ie)), _e !== (_e = n(ie)) && (ee.value = (ee.__value = n(ie)) ?? "");
        }), S(L, ee);
      });
      var I;
      tr(E);
      var R = f(E, 2);
      Ue(R, 21, () => n(c), En, (L, ie) => {
        var ee = ol(), se = u(ee), _e = {};
        N(() => {
          M(se, n(ie)), _e !== (_e = n(ie)) && (ee.value = (ee.__value = n(ie)) ?? "");
        }), S(L, ee);
      });
      var j;
      tr(R);
      var X = f(R, 2);
      {
        var te = (L) => {
          var ie = av();
          N(() => pa(ie, a().value ?? "")), Q("input", ie, (ee) => d("value", ee.currentTarget.value)), S(L, ie);
        };
        W(X, (L) => {
          n(i) && L(te);
        });
      }
      var ae = f(X, 2), D = u(ae);
      D.value = D.__value = "exclude";
      var P = f(D);
      P.value = P.__value = "include";
      var H;
      tr(ae);
      var q = f(ae, 2), z = u(q);
      z.value = z.__value = "end";
      var U = f(z);
      U.value = U.__value = "0";
      var V;
      tr(q);
      var ne = f(q, 2), ge = u(ne), he = f(ne, 2), fe = f(w, 2), oe = u(fe);
      N(
        (L, ie) => {
          I !== (I = a().column) && (E.value = (E.__value = a().column) ?? "", za(E, a().column)), j !== (j = a().op) && (R.value = (R.__value = a().op) ?? "", za(R, a().op)), H !== (H = a().decision ?? "exclude") && (ae.value = (ae.__value = a().decision ?? "exclude") ?? "", za(ae, a().decision ?? "exclude")), V !== (V = L) && (q.value = (q.__value = L) ?? "", za(q, L)), ne.disabled = r(), M(ge, r() ? "saving…" : "Confirm"), M(oe, `${ie ?? ""} → ${a().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(a().at ?? "end"),
          () => Td(a())
        ]
      ), Q("change", E, (L) => d("column", L.currentTarget.value)), Q("change", R, (L) => d("op", L.currentTarget.value)), Q("change", ae, (L) => d("decision", L.currentTarget.value)), Q("change", q, (L) => d("at", L.currentTarget.value)), Q("click", ne, function(...L) {
        t.onconfirm?.apply(this, L);
      }), Q("click", he, function(...L) {
        t.onclear?.apply(this, L);
      }), S(x, _);
    }, k = (x) => {
      var _ = sv(), w = u(_);
      N(() => M(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), S(x, _);
    };
    W(b, (x) => {
      t.screen.rule === !1 ? x(g) : a() ? x(h, 1) : x(k, -1);
    });
  }
  S(e, v), Ze();
}
at(["change", "input", "click"]);
var iv = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), cv = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), uv = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), dv = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function fv(e, t) {
  Qe(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var l = dv(), o = u(l), c = f(u(o)), i = u(c), d = f(o, 2);
  {
    var v = (k) => {
      var x = iv();
      S(k, x);
    };
    W(d, (k) => {
      a().length === 0 && k(v);
    });
  }
  var b = f(d, 2);
  Ue(b, 19, a, (k) => k.id, (k, x, _) => {
    var w = cv();
    let E;
    var I = u(w), R = u(I), j = u(R), X = f(R, 2), te = u(X), ae = f(X, 2), D = u(ae), P = f(I, 2), H = u(P), q = u(H), z = f(H, 2), U = u(z), V = f(z, 4), ne = f(V, 2), ge = f(ne, 2);
    N(
      (he, fe) => {
        E = Re(w, 1, "rule svelte-aof9c2", null, E, { exclude: n(x).decision === "exclude" }), M(j, n(_)), M(te, n(x).predicate), M(D, n(x).decision), M(q, `${he ?? ""} paths`), M(U, fe), V.disabled = s() || n(_) === 0, ne.disabled = s() || n(_) === a().length - 1, ge.disabled = s();
      },
      [
        () => He(n(x).paths),
        () => Ct(n(x).bytes)
      ]
    ), Q("click", V, () => t.onmove(n(x), n(_) - 1)), Q("click", ne, () => t.onmove(n(x), n(_) + 1)), Q("click", ge, () => t.ondelete(n(x))), S(k, w);
  });
  var g = f(b, 2);
  {
    var h = (k) => {
      var x = uv(), _ = f(u(x), 2), w = u(_), E = u(w), I = f(w, 2), R = u(I);
      N(
        (j, X) => {
          M(E, `${j ?? ""} paths`), M(R, X);
        },
        [
          () => He(r().paths),
          () => Ct(r().bytes)
        ]
      ), S(k, x);
    };
    W(g, (k) => {
      r() && k(h);
    });
  }
  N(() => M(i, `${a().length ?? ""} rules · top-down, first match wins`)), S(e, l), Ze();
}
at(["click"]);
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
function il(e, t, a) {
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
  return `stack=${Eo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Eo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function bv(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return _v(e) + `
` + a;
}
const cl = 2500, mv = 6e4, ul = 2, wv = 200, yv = 4, dl = 1, fl = 2, vl = 4, kv = 3e7, xv = 1.2, Sv = 110, Ev = 2200, Mv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Tv = Math.max(...Object.values(yr).map((e) => e.steps.length)), xn = /* @__PURE__ */ new WeakMap();
function Av(e) {
  return xn.get(e).photo.getBoundingClientRect();
}
function Rv(e) {
  const { cards: t } = xn.get(e), a = /* @__PURE__ */ new Map();
  for (const r of t)
    r.hidden || a.set(Number(r.dataset.id), r.getBoundingClientRect());
  return a;
}
function Pv(e, t, a) {
  const r = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = a.look ?? "plain", v = 0, b = null, g = null, h = null, k = null, x = !1, _ = !1, w = 0, E = 0, I = 0, R = a.onState || (() => {
  }), j = !0, X = 0, te = !1, ae = !1;
  function D(p) {
    w <= 0 || (i = Af(r, i, w, p, (y, O, F) => {
      s.push({ top: v, height: F, from: y, to: O }), v += F + rn;
    }, d), H());
  }
  function P() {
    if (g === null || x || w <= 0 || i >= g) return 0;
    const p = s.length ? i / s.length : Math.max(1, w / Ha), y = s.length ? v / s.length : Ha + rn, O = Math.round((g - i) / p * y);
    return Math.max(0, Math.min(O, kv - v));
  }
  function H() {
    e.style.height = v + P() + "px", t.style.top = Math.max(0, v - 1) + "px";
  }
  function q() {
    return window.scrollY - e.offsetTop;
  }
  function z() {
    const p = o.pop();
    if (p) return p;
    const y = document.createElement("div");
    y.className = "tile", y.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => y.classList.add("loaded")), F.addEventListener("error", () => y.classList.add("missing")), O.appendChild(F), y.appendChild(O), xn.set(y, { img: F, photo: O, cards: [], behind: 0, tally: null, asked: !1 }), a.extend && a.extend(y), y;
  }
  function U(p, y) {
    const O = xn.get(y);
    O.img.removeAttribute("src");
    for (const F of O.cards) F.firstChild.removeAttribute("src");
    O.asked = !1, y.classList.remove("loaded", "missing", "error", "found"), O.photo.style.backgroundImage = "", y.remove(), l.delete(p), o.push(y);
  }
  function V(p) {
    const y = xn.get(p);
    for (let O = 0; O < Tv; O++) {
      const F = document.createElement("div");
      F.className = "print";
      const Z = document.createElement("img");
      Z.decoding = "async", Z.draggable = !1, Z.fetchPriority = "low", Z.addEventListener("load", () => F.classList.add("in")), F.appendChild(Z), p.insertBefore(F, p.firstChild), F.style.setProperty("--deep", String(y.cards.length + 1)), y.cards.push(F);
    }
    y.tally = document.createElement("span"), y.tally.className = "tally-chip", y.tally.innerHTML = Mv + "<span></span>", y.photo.appendChild(y.tally);
  }
  function ne(p, y, O, F) {
    const Z = xn.get(p), G = d === "plain" ? [] : Rf(y, yr[d].steps.length);
    p.classList.toggle("stacked", G.length > 0), G.length && !Z.cards.length && V(p), Z.behind = G.length;
    const pe = G.length ? Pf(d, G.length, O, F) : [];
    Z.cards.forEach((Te, Ce) => {
      Te.classList.remove("in"), Te.hidden = !0, !(Ce >= G.length) && (Te.dataset.id = String(G[Ce].id), Te.dataset.src = "/t/" + G[Ce].s + ".webp", Te.style.setProperty("--rest", ge(pe[Ce].rest)), Te.style.setProperty("--open", ge(pe[Ce].open)));
    }), Z.tally && (Z.tally.hidden = !G.length, Z.tally.lastChild.textContent = String(y.n));
  }
  const ge = ({ y: p, s: y }) => `translateY(${p.toFixed(2)}px) scale(${y.toFixed(4)})`;
  let he = 0;
  function fe(p = q()) {
    if (clearTimeout(he), he = 0, d === "plain" || !j) return;
    const y = window.innerHeight, O = p - y / 2, F = lr(s, O, O + y * 2);
    if (F)
      for (let Z = s[F[0]].from; Z < s[F[1]].to; Z++) {
        const G = xn.get(l.get(Z));
        if (!(!G || G.asked)) {
          G.asked = !0;
          for (const pe of G.cards.slice(0, G.behind))
            pe.hidden = !1, pe.firstChild.src = pe.dataset.src;
        }
      }
  }
  let oe = 0, L = 0;
  function ie(p, y) {
    const O = performance.now(), F = Math.abs(p - oe) / Math.max(1, O - L);
    oe = X = p, L = O, F < xv ? fe(y) : (clearTimeout(he), he = setTimeout(() => fe(), Sv));
  }
  function ee(p, y, O, F, Z, G) {
    let pe = l.get(p);
    const Te = r[p];
    if (!pe) {
      pe = z(), pe.dataset.index = String(p);
      const Ce = xn.get(pe).img;
      ne(pe, Te, F, Z), Ce.fetchPriority = G ? "high" : "low", Ce.src = "/t/" + Te.s + ".webp", c.push(p), a.fill && a.fill(pe, Te), e.appendChild(pe), l.set(p, pe);
    }
    pe.style.width = F + "px", pe.style.height = Z + "px", pe.style.transform = "translate(" + y + "px," + O + "px)";
  }
  function se(p, y) {
    y.th && (y.url === void 0 && (y.url = a.thumbHash(y.th)), y.url && (xn.get(p).photo.style.backgroundImage = "url(" + y.url + ")"));
  }
  function _e() {
    I = 0;
    const p = performance.now() + yv, y = [];
    for (const F of c) {
      const Z = l.get(F);
      Z && !Z.classList.contains("loaded") && y.push(F);
    }
    y.sort((F, Z) => Number(ue.has(Z)) - Number(ue.has(F)));
    let O = 0;
    for (; O < y.length && performance.now() < p; ) {
      const F = y[O++];
      se(l.get(F), r[F]);
    }
    c.length = 0;
    for (const F of y.slice(O)) c.push(F);
    c.length && (I = requestAnimationFrame(_e));
  }
  let Y = 0;
  const ue = /* @__PURE__ */ new Set();
  function Ee(p, y) {
    for (const O of So(p, r, w, d))
      y && ue.add(O.index), ee(O.index, O.x, p.top + O.dy, O.w, p.height - O.dy, y);
  }
  function ke() {
    if (!j) return;
    const p = window.innerHeight, y = window.scrollY, O = y - e.offsetTop;
    y !== oe && (te = y > 0 && y < oe);
    const F = te ? fl : dl, Z = te ? dl : fl, G = lr(s, O - p * F, O + p * (1 + Z));
    if (!G) return;
    const pe = s[G[0]].from, Te = s[G[1]].to;
    for (const [Ce, qe] of Array.from(l))
      (Ce < pe || Ce >= Te) && U(Ce, qe);
    ue.clear();
    for (let Ce = G[0]; Ce <= G[1]; Ce++) {
      const qe = s[Ce];
      Ee(qe, qe.top < O + p && qe.top + qe.height > O);
    }
    c.length && !I && (I = requestAnimationFrame(_e)), y !== Y && (Y = y, Ye = te ? Math.max(0, pe - wv) : Te), ie(y, O);
  }
  function ce(p = q()) {
    return w <= 0 || !j ? !1 : v - (p + window.innerHeight) < cl;
  }
  function ve() {
    return a.readAhead && j && w > 0 && !x && r.length < mv;
  }
  function ye() {
    if (ve()) Ae(!0);
    else for (let p = 0; p < ul; p++) tt();
  }
  let Se = Promise.resolve();
  function Ae(p = !1) {
    return _ || x || (_ = !0, Se = Oe(p)), Se;
  }
  function $e(p) {
    typeof p.stacks == "number" ? (g = p.stacks, h = typeof p.total == "number" ? p.total : null, k = p.stacked ?? null) : typeof p.total == "number" && (g = p.total);
  }
  async function Oe(p) {
    const y = E;
    let O = !1;
    R({ loading: !p, count: r.length, exhausted: x, total: g, tiles: h, stacked: k });
    try {
      do {
        const F = await a.fetchPage(b);
        if (y !== E) return;
        for (const Z of F.photos) r.push(Z);
        b = F.next, x = b === null, $e(F), D(x), ke(), R({ loading: !p, count: r.length, exhausted: x, total: g, tiles: h, stacked: k });
      } while (!x && ce());
    } catch (F) {
      O = !0, y === E && R({ error: String(F) });
    } finally {
      y === E && (_ = !1, R({ loading: !1, count: r.length, exhausted: x, total: g, tiles: h, stacked: k }), O || ye());
    }
  }
  const me = /* @__PURE__ */ new Set();
  let Ne = 0, Ye = 0;
  function Ve() {
    for (let p = 0; p < r.length; p++) {
      Ye >= r.length && (Ye = 0);
      const { s: y } = r[Ye++];
      if (!me.has(y)) return y;
    }
    return null;
  }
  async function tt() {
    if (!a.readAhead || Ne >= ul) return;
    Ne++;
    let p = 0;
    for (let y; j && !_ && p < 3 && (y = Ve()) !== null; ) {
      me.add(y);
      try {
        await (await fetch("/t/" + y + ".webp", { priority: "low" })).arrayBuffer(), p = 0;
      } catch {
        p++, me.delete(y), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    Ne--;
  }
  let et = 0;
  function ot() {
    j && (X = window.scrollY, !et && (et = requestAnimationFrame(() => {
      et = 0;
      const p = q();
      ke(), Pe && Me(), ce(p) && Ae();
    })));
  }
  function mt(p) {
    const y = lr(s, q(), q() + window.innerHeight), O = [];
    if (y)
      for (const G of s.slice(y[0], y[1] + 1))
        for (let pe = G.from; pe < G.to; pe++)
          O.push({ id: r[pe].id, at: pe, offset: G.top - q() });
    for (const [G, pe] of Array.from(l)) U(G, pe);
    s.length = 0, c.length = 0, i = 0, v = 0;
    let F = O[0];
    if (p) {
      p();
      const G = new Map(r.flatMap((Te, Ce) => (Te.m ?? [Te]).map((qe) => [qe.id, Ce]))), pe = O.filter((Te) => G.has(Te.id)).map((Te) => ({ ...Te, at: G.get(Te.id), by: Math.abs(G.get(Te.id) - Te.at) }));
      F = pe.reduce((Te, Ce) => Ce.by < Te.by ? Ce : Te, pe[0]);
    }
    D(x);
    const Z = F && s.find((G) => G.to > F.at);
    Z && window.scrollY > 0 && window.scrollTo(0, Z.top + e.offsetTop - F.offset), ke(), ce() && Ae();
  }
  async function Et() {
    const p = ++E;
    _ = !0, R({ loading: !0 });
    const y = a.readAhead ? Math.max(0, ...l.keys()) + 1 : r.length, O = [];
    let F = null, Z = !1;
    try {
      do {
        const G = await a.fetchPage(F);
        if (p !== E) return;
        O.push(...G.photos), F = G.next, $e(G);
      } while (F !== null && O.length < y);
      _ = !1, b = F, x = F === null, mt(() => {
        r.length = 0;
        for (const G of O) r.push(G);
      });
    } catch (G) {
      Z = !0, p === E && R({ error: String(G) });
    } finally {
      p === E && (Z && (_ = !1), R({ loading: !1, count: r.length, exhausted: x, total: g, tiles: h, stacked: k }), Z || ye());
    }
  }
  function it() {
    if (!j) return;
    const p = e.clientWidth;
    p === w || p <= 0 || (w = p, mt());
  }
  let ct = !1, Pe = null, pt = 0, Xe = null, Mt = !1;
  function gt(p, y) {
    const O = e.getBoundingClientRect();
    return { x: p - O.left, y: y - O.top };
  }
  function de(p) {
    Xe || (Xe = document.createElement("div"), Xe.className = "marquee", e.appendChild(Xe)), Xe.hidden = !1, Xe.style.width = p.right - p.left + "px", Xe.style.height = p.bottom - p.top + "px", Xe.style.transform = "translate(" + p.left + "px," + p.top + "px)";
  }
  function Me() {
    if (!Pe) return;
    const { x: p, y } = gt(Pe.cx, Pe.cy);
    if (!Pe.live) {
      if (Math.abs(p - Pe.ax) < vl && Math.abs(y - Pe.ay) < vl) return;
      Pe.live = !0, a.sweepStart(Pe.index === null ? null : r[Pe.index], Pe.index);
    }
    const O = {
      left: Math.min(Pe.ax, p),
      right: Math.max(Pe.ax, p),
      top: Math.min(Pe.ay, y),
      bottom: Math.max(Pe.ay, y)
    };
    de(O), a.sweepMove(ll(s, r, w, O, d).map((F) => r[F]));
  }
  function je(p) {
    if (Mt = !1, !ct || p.button !== 0 || p.shiftKey) return;
    const { x: y, y: O } = gt(p.clientX, p.clientY), Z = ll(s, r, w, { left: y, top: O, right: y, bottom: O }, d);
    Pe = {
      ax: y,
      ay: O,
      cx: p.clientX,
      cy: p.clientY,
      index: Z.length ? Z[0] : null,
      live: !1
    }, window.addEventListener("pointermove", C), window.addEventListener("pointerup", B), window.addEventListener("pointercancel", B);
  }
  function C(p) {
    Pe && (Pe.cx = p.clientX, Pe.cy = p.clientY, !pt && (pt = requestAnimationFrame(() => {
      pt = 0, Me();
    })));
  }
  function B(p) {
    if (!Pe) return;
    window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", B), window.removeEventListener("pointercancel", B), cancelAnimationFrame(pt), pt = 0, Pe.cx = p.clientX, Pe.cy = p.clientY, Me();
    const y = Pe.live;
    Pe = null, Xe && (Xe.hidden = !0), y && (Mt = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", je);
  function le(p) {
    if (Mt) {
      Mt = !1;
      return;
    }
    const y = p.target.closest(".tile");
    if (!y || !e.contains(y)) return;
    const O = Number(y.dataset.index), F = r[O];
    F && a.activate && a.activate(F, p, y, O);
  }
  e.addEventListener("click", le);
  function be(p) {
    const y = p.target.closest(".tile");
    if (!y || !a.menu) return;
    const O = Number(y.dataset.index);
    r[O] && a.menu(r[O], p, y, O);
  }
  e.addEventListener("contextmenu", be), window.addEventListener("scroll", ot, { passive: !0 });
  let ze = 0;
  const Le = new ResizeObserver(() => {
    clearTimeout(ze), ze = setTimeout(it, 100);
  });
  Le.observe(e);
  const De = new IntersectionObserver(
    (p) => {
      j && p.some((y) => y.isIntersecting) && Ae();
    },
    { rootMargin: "0px 0px " + cl + "px 0px" }
  );
  return De.observe(t), w = e.clientWidth, Ae(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      E++, _ = !1;
      for (const [p, y] of Array.from(l)) U(p, y);
      r.length = 0, s.length = 0, c.length = 0, i = 0, v = 0, b = null, g = null, h = null, k = null, x = !1, e.style.height = "0px", window.scrollTo(0, 0), Ae();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(p) {
      const y = typeof p == "number" ? p : null;
      y !== g && (g = y, H(), R({ total: g }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (a.fill)
        for (const [p, y] of l) a.fill(y, r[p]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(p) {
      p !== d && (d = p, w = e.clientWidth, mt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(p) {
      p !== j && (j = p, clearTimeout(he), p && (window.scrollTo(0, X), it(), ke(), ae ? this.refresh() : ce() ? Ae() : ye()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ae = !j, ae ? Promise.resolve() : (Se = Et(), Se);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(p) {
      return { item: r[p], tile: l.get(p) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(p) {
      const y = (F) => F.id === p || F.m?.some((Z) => Z.id === p);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (y(r[O])) return O;
        if (x) return -1;
        const F = r.length;
        if (await Ae(), r.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(p) {
      const y = l.get(p);
      y && (y.classList.add("found"), setTimeout(() => y.classList.remove("found"), Ev));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(p) {
      for (; p >= i && !x; ) {
        const Z = i;
        if (await Ae(), i === Z) break;
      }
      const y = s.find((Z) => Z.to > p);
      if (!y) return null;
      const O = Math.max(0, (window.innerHeight - y.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + y.top - O)), ke();
      const F = l.get(p);
      return F ? { item: r[p], tile: F } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(p) {
      l.get(p)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(p) {
      ct = p;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(p, y) {
      return r.slice(Math.min(p, y), Math.max(p, y) + 1);
    },
    destroy() {
      E++, j = !1, e.removeEventListener("click", le), e.removeEventListener("contextmenu", be), clearTimeout(he), e.removeEventListener("pointerdown", je), window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", B), window.removeEventListener("pointercancel", B), window.removeEventListener("scroll", ot), Le.disconnect(), De.disconnect(), clearTimeout(ze), cancelAnimationFrame(I), cancelAnimationFrame(pt), Xe?.remove();
    }
  };
}
var Cv = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function hl(e, t) {
  Qe(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "total", 3, null), s = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), o = re(t, "active", 3, !0), c = re(t, "excludedDirs", 19, () => []), i = re(t, "selecting", 3, !1), d = re(t, "selectedKeys", 19, () => []), v = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), g = re(t, "onOverride", 3, async () => null), h = re(t, "onExcludeFolder", 3, () => {
  }), k = re(t, "onState", 3, () => {
  }), x = re(t, "onSweepStart", 3, () => {
  }), _ = re(t, "onSweepMove", 3, () => {
  }), w = re(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), R = null, j = "";
  const X = /* @__PURE__ */ K(() => new Set(d())), te = { null: "exclude", exclude: "include", include: "clear" };
  function ae(Y) {
    const ue = Y.toLowerCase().startsWith(Ta.toLowerCase()) ? Y.slice(Ta.length + 1) : Y;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function D(Y) {
    const ue = document.createElement("div");
    ue.className = "tile-path", Y.appendChild(ue);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", Y.appendChild(Ee);
    const ke = document.createElement("button");
    ke.className = "dirchip", ke.type = "button", ke.textContent = "dir", Y.appendChild(ke);
  }
  function P(Y, ue) {
    const Ee = Y.querySelector(".tile-path");
    Ee && (Ee.textContent = ue.p ? ae(ue.p) : "");
    const ke = Y.querySelector(".dirchip");
    if (ke) {
      const ve = wo(ue.p ?? ""), ye = ve !== "" && _s(c(), ve);
      ke.hidden = ve === "", ke.disabled = ye, ke.dataset.state = ye ? "exclude" : "none", ke.title = ye ? `already excluded: ${ve}` : `exclude everything under ${ve}, subfolders included — one exclude rule at the end of the order`;
    }
    const ce = Y.querySelector(".chip");
    ce && (ce.dataset.state = ue.o || "none", ce.textContent = ue.o === "exclude" ? "drop" : ue.o === "include" ? "keep" : "·", ce.title = ue.o === "exclude" ? "overridden: excluded — click to keep" : ue.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function H(Y) {
    const ue = document.createElement("span");
    ue.className = "tick", Y.appendChild(ue);
  }
  function q(Y, ue) {
    Y.dataset.selected = n(X).has(ms(ue)) ? "on" : "off";
  }
  tn(() => (R = Pv(n(E), n(I), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: ho,
    readAhead: !s(),
    extend: s() ? D : H,
    fill: s() ? P : q,
    look: Ft(() => l()),
    menu: b() ? (Y, ue, Ee, ke) => {
      ue.preventDefault(), b()(Y, Ee, ke, ue.clientX, ue.clientY);
    } : null,
    onState: (Y) => k()(Y),
    sweepStart: (Y, ue) => x()(Y, ue),
    sweepMove: (Y) => _()(Y),
    sweepEnd: () => w()(),
    activate: async (Y, ue, Ee, ke) => {
      if (ue.target.closest(".dirchip")) {
        h()(Y);
        return;
      }
      if (!ue.target.closest(".chip")) {
        v()(Y, Ee, ke, ue.shiftKey);
        return;
      }
      const ce = te[Y.o ?? "null"];
      Y.o = await g()(Y, ce), P(Ee, Y);
    }
  }), j = a(), R.setSweeping(i()), R.setActive(o()), () => R?.destroy())), kt(() => {
    R?.setSweeping(i());
  }), kt(() => {
    const Y = a(), ue = r(), Ee = o(), ke = l();
    R && (R.setActive(Ee), Ee && (R.setLook(ke), Y !== j && (j = Y, R.reset()), ue !== null && R.setTotal(ue)));
  });
  function z(Y) {
    return R?.walkTo(Y);
  }
  function U() {
    return R?.refresh();
  }
  function V(Y) {
    return R?.at(Y);
  }
  function ne(Y) {
    R?.focus(Y);
  }
  async function ge(Y) {
    return await R?.indexOf(Y) ?? -1;
  }
  function he(Y) {
    R?.flash(Y);
  }
  function fe(Y, ue) {
    return R?.itemsBetween(Y, ue) ?? [];
  }
  let oe = "";
  kt(() => {
    const Y = c().join(`
`);
    !R || Y === oe || (oe = Y, R.refill());
  });
  let L = null;
  kt(() => {
    const Y = d();
    !R || Y === L || (L = Y, R.refill());
  });
  var ie = {
    walkTo: z,
    refresh: U,
    tileAt: V,
    focusTile: ne,
    indexOf: ge,
    flash: he,
    itemsBetween: fe
  }, ee = Cv();
  let se;
  var _e = u(ee);
  return mn(_e, (Y) => m(I, Y), () => n(I)), mn(ee, (Y) => m(E, Y), () => n(E)), N(() => {
    se = Re(ee, 1, "canvas", null, se, { selecting: i(), framed: l() === "framed" }), xe(ee, "hidden", !o());
  }), S(e, ee), Ze(ie);
}
var Ov = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), jv = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Nv = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Lv = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Iv = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), zv = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Fv = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Dv(e, t) {
  Qe(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), l = re(t, "picked", 3, null), o = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ K(() => t.screen.rule !== !1);
  function i(x) {
    return t.screen.label ? t.screen.label(x) : x.key;
  }
  const d = /* @__PURE__ */ K(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : yo(r(), t.screen.toRule(x, s()))
  ]))), v = { exclude: "✕", include: "✓" }, b = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = An(), h = Ie(g);
  {
    var k = (x) => {
      var _ = Fv(), w = u(_), E = u(w), I = u(E);
      {
        var R = (P) => {
          var H = Ov();
          S(P, H);
        };
        W(I, (P) => {
          n(c) && P(R);
        });
      }
      var j = f(I), X = u(j), te = f(j, 3);
      {
        var ae = (P) => {
          var H = jv(), q = u(H);
          N(() => M(q, t.screen.heading[1])), S(P, H);
        };
        W(te, (P) => {
          t.screen.heading[1] && P(ae);
        });
      }
      var D = f(w);
      Ue(D, 23, a, (P) => P.key, (P, H, q) => {
        const z = /* @__PURE__ */ K(() => n(d).get(n(H).key));
        var U = zv();
        let V;
        var ne = u(U);
        {
          var ge = (ve) => {
            const ye = /* @__PURE__ */ K(() => o().has(n(H).key));
            var Se = Nv(), Ae = u(Se);
            let $e;
            var Oe = u(Ae);
            N(
              (me) => {
                $e = Re(Ae, 1, "tick svelte-1v3p82v", null, $e, { on: n(ye) }), xe(Ae, "aria-checked", n(ye)), xe(Ae, "aria-label", `select ${me ?? ""}`), M(Oe, n(ye) ? "✓" : "");
              },
              [() => i(n(H))]
            ), Q("click", Ae, (me) => {
              me.stopPropagation(), t.oncheck(n(H), n(q), me.shiftKey);
            }), S(ve, Se);
          };
          W(ne, (ve) => {
            n(c) && ve(ge);
          });
        }
        var he = f(ne), fe = u(he);
        let oe;
        var L = u(fe), ie = f(fe), ee = f(ie);
        {
          var se = (ve) => {
            var ye = Lv();
            S(ve, ye);
          };
          W(ee, (ve) => {
            n(H).scope === "whole inventory" && ve(se);
          });
        }
        var _e = f(he), Y = u(_e), ue = f(_e), Ee = u(ue), ke = f(ue);
        {
          var ce = (ve) => {
            var ye = Iv(), Se = u(ye);
            N(() => M(Se, n(H).detail ?? "")), S(ve, ye);
          };
          W(ke, (ve) => {
            t.screen.heading[1] && ve(ce);
          });
        }
        N(
          (ve, ye, Se) => {
            V = Re(U, 1, "svelte-1v3p82v", null, V, {
              picked: l() === n(H).key,
              clickable: t.screen.sheet !== !1
            }), oe = Re(fe, 1, "mark svelte-1v3p82v", null, oe, {
              exclude: n(z) === "exclude",
              include: n(z) === "include"
            }), xe(fe, "title", b[n(z)] ?? ""), M(L, v[n(z)] ?? ""), M(ie, `${ve ?? ""} `), M(Y, ye), M(Ee, Se);
          },
          [
            () => i(n(H)),
            () => He(n(H).paths),
            () => Ct(n(H).bytes)
          ]
        ), Q("click", U, () => t.onpick(n(H))), S(P, U);
      }), N(() => M(X, t.screen.heading[0] ?? "")), S(x, _);
    };
    W(h, (x) => {
      a().length && x(k);
    });
  }
  S(e, g), Ze();
}
at(["click"]);
var qv = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), Bv = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), Hv = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Kv = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Wv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Yv = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Uv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Gv = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Vv = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function Xv(e, t) {
  Qe(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), l = re(t, "busy", 3, !1), o = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  async function v(_) {
    m(i, new Set(n(i)).add(_), !0);
    const w = await t.onload(_), E = new Map(n(o)), I = new Set(n(d));
    w ? (E.set(_, w), I.delete(_)) : I.add(_), m(o, E, !0), m(d, I, !0), m(i, new Set([...n(i)].filter((R) => R !== _)), !0);
  }
  function b(_) {
    if (n(c).has(_)) {
      m(c, new Set([...n(c)].filter((w) => w !== _)), !0);
      return;
    }
    m(c, new Set(n(c)).add(_), !0), n(o).has(_) || v(_);
  }
  let g = -1;
  kt(() => {
    const _ = a();
    if (_ !== g) {
      g = _, n(c).has(t.root) || m(c, new Set(n(c)).add(t.root), !0);
      for (const w of n(c)) v(w);
    }
  });
  const h = /* @__PURE__ */ K(() => {
    const _ = [], w = (j, X, te, ae, D, P) => {
      const H = n(o).get(j), q = n(c).has(j);
      if (_.push({
        key: j,
        name: X,
        depth: te,
        paths: ae,
        bytes: D,
        deeper: P,
        expanded: q,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: n(i).has(j),
        failed: n(d).has(j),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _s(r(), j)
      }), !(!q || !H))
        for (const z of H.children)
          w(z.path, z.name, te + 1, z.paths, z.bytes, z.deeper);
    }, E = n(o).get(t.root), I = E ? E.children.reduce((j, X) => j + X.paths, 0) + E.here.paths : 0, R = E ? E.children.reduce((j, X) => j + X.bytes, 0) + E.here.bytes : 0;
    return w(t.root, t.root, 0, I, R, !0), _;
  }), k = 8;
  var x = Vv();
  Ue(x, 21, () => n(h), (_) => _.key, (_, w) => {
    var E = Gv(), I = Ie(E);
    let R;
    var j = u(I);
    let X;
    var te = f(j, 2);
    {
      var ae = (ee) => {
        var se = qv(), _e = u(se);
        N(() => {
          xe(se, "aria-expanded", n(w).expanded), xe(se, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), xe(se, "title", n(w).expanded ? "collapse" : "expand"), M(_e, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), Q("click", se, () => b(n(w).key)), S(ee, se);
      }, D = (ee) => {
        var se = Bv();
        S(ee, se);
      };
      W(te, (ee) => {
        n(w).deeper ? ee(ae) : ee(D, -1);
      });
    }
    var P = f(te, 2);
    {
      var H = (ee) => {
        var se = Hv(), _e = u(se);
        N(() => M(_e, n(w).key)), S(ee, se);
      }, q = (ee) => {
        var se = Kv(), _e = u(se);
        N(() => {
          xe(se, "title", `Show every kept file under ${n(w).key ?? ""}`), M(_e, n(w).name);
        }), Q("click", se, () => t.onpick(n(w))), S(ee, se);
      };
      W(P, (ee) => {
        n(w).depth === 0 ? ee(H) : ee(q, -1);
      });
    }
    var z = f(P, 2), U = u(z), V = f(z, 2), ne = u(V), ge = f(V, 2), he = f(I, 2);
    {
      var fe = (ee) => {
        var se = Wv();
        let _e;
        N((Y) => _e = ht(se, "", _e, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, k) * 11 + 18}px`
          })
        ]), S(ee, se);
      }, oe = (ee) => {
        var se = Yv();
        let _e;
        var Y = u(se);
        N(
          (ue, Ee, ke) => {
            _e = ht(se, "", _e, ue), M(Y, `${Ee ?? ""} directly here · ${ke ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, k) * 11 + 18}px`
            }),
            () => He(n(w).here.paths),
            () => Ct(n(w).here.bytes)
          ]
        ), S(ee, se);
      };
      W(he, (ee) => {
        n(w).expanded && n(w).failed ? ee(fe) : n(w).expanded && n(w).here && n(w).here.paths > 0 && ee(oe, 1);
      });
    }
    var L = f(he, 2);
    {
      var ie = (ee) => {
        var se = Uv();
        let _e;
        N((Y) => _e = ht(se, "", _e, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, k) * 11 + 18}px`
          })
        ]), S(ee, se);
      };
      W(L, (ee) => {
        n(w).truncated && ee(ie);
      });
    }
    N(
      (ee, se, _e) => {
        R = Re(I, 1, "row svelte-pucy57", null, R, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), X = ht(j, "", X, ee), M(U, se), M(ne, _e), ge.disabled = l() || n(w).excluded || n(w).depth === 0, xe(ge, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, k) * 11}px` }),
        () => He(n(w).paths),
        () => Ct(n(w).bytes)
      ]
    ), Q("click", ge, () => t.onexclude(n(w))), S(_, E);
  }), S(e, x), Ze();
}
at(["click"]);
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
  Qe(t, !0);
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
  let c = /* @__PURE__ */ J(Ge(nu())), i = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), v = /* @__PURE__ */ J(Ge(_o())), b = /* @__PURE__ */ J(Ge(window.innerWidth));
  const g = (q) => n(v) === "light" ? q.light : q.dark, h = (q) => q in Xn ? Xn : Tn, k = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, x = /* @__PURE__ */ K(() => JSON.stringify(n(c), null, 2));
  tn(() => {
    const q = localStorage.getItem(a);
    if (q)
      try {
        m(c, Or(JSON.parse(q)), !0);
        return;
      } catch {
      }
    gs();
  });
  function _(q) {
    m(c, Or({ ...n(c), ...q }), !0), localStorage.setItem(a, JSON.stringify(n(c))), m(d, !1);
  }
  function w(q) {
    m(c, Or(q), !0), localStorage.setItem(a, JSON.stringify(n(c))), m(d, !1);
  }
  function E(q) {
    _({ [q]: h(q)[q] });
  }
  function I() {
    m(v, bo(n(v) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(x)), m(d, !0);
  }
  var j = ah();
  let X;
  var te = u(j), ae = f(u(te), 4), D = u(ae), P = f(te, 2);
  {
    var H = (q) => {
      var z = nh();
      {
        const Ae = (Oe, me = hn, Ne = hn, Ye = hn) => {
          var Ve = Jv();
          let tt;
          N(() => {
            tt = Re(Ve, 1, "undo svelte-1hh0fwb", null, tt, { idle: !Ne() }), xe(Ve, "aria-label", `Reset ${me() ?? ""}`);
          }), Q("click", Ve, function(...et) {
            Ye()?.apply(this, et);
          }), S(Oe, Ve);
        };
        var U = f(u(z), 2);
        Ue(U, 17, () => r, En, (Oe, me) => {
          var Ne = Zv(), Ye = u(Ne), Ve = u(Ye), tt = f(Ye, 2), et = u(tt), ot = f(tt, 2);
          Ue(ot, 17, () => n(me).rows, En, (mt, Et) => {
            var it = /* @__PURE__ */ K(() => wa(n(Et), 5));
            let ct = () => n(it)[0], Pe = () => n(it)[1], pt = () => n(it)[2], Xe = () => n(it)[3], Mt = () => n(it)[4];
            const gt = /* @__PURE__ */ K(() => n(c)[ct()] !== h(ct())[ct()]), de = /* @__PURE__ */ K(() => typeof Xe() == "function" ? Xe()(n(b)) : Xe());
            var Me = Qv();
            let je;
            var C = u(Me), B = u(C), le = f(C, 2), be = f(le, 2), ze = f(be, 2);
            Ae(ze, Pe, () => n(gt), () => () => E(ct())), N(() => {
              je = Re(Me, 1, "row svelte-1hh0fwb", null, je, { moved: n(gt) }), M(B, Pe()), xe(le, "min", pt()), xe(le, "max", n(de)), xe(le, "step", Mt()), xe(le, "aria-label", Pe()), pa(le, n(c)[ct()]), xe(be, "min", pt()), xe(be, "max", n(de)), xe(be, "step", Mt()), xe(be, "aria-label", `${Pe() ?? ""} value`), pa(be, n(c)[ct()]);
            }), Q("input", le, (Le) => _({ [ct()]: Number(Le.currentTarget.value) })), Q("input", be, (Le) => _({ [ct()]: Number(Le.currentTarget.value) })), S(mt, Me);
          }), N(() => {
            M(Ve, n(me).title), M(et, n(me).note);
          }), S(Oe, Ne);
        });
        var V = f(U, 2), ne = u(V), ge = f(V, 2), he = u(ge), fe = f(ge, 2);
        Ue(fe, 17, () => tu, En, (Oe, me) => {
          const Ne = /* @__PURE__ */ K(() => g(n(me))), Ye = /* @__PURE__ */ K(() => n(c)[n(Ne)]), Ve = /* @__PURE__ */ K(() => n(me).base[n(Ne)]);
          var tt = eh(), et = u(tt), ot = u(et), mt = f(ot), Et = u(mt), it = f(et, 2), ct = u(it), Pe = f(it, 2);
          Ue(Pe, 17, () => l, En, (gt, de) => {
            var Me = /* @__PURE__ */ K(() => wa(n(de), 3));
            let je = () => n(Me)[0], C = () => n(Me)[1], B = () => n(Me)[2];
            const le = /* @__PURE__ */ K(() => n(Ye)[je()] !== n(Ve)[je()]);
            var be = $v();
            let ze;
            var Le = u(be), De = u(Le), p = f(Le, 2), y = f(p, 2), O = f(y, 2);
            Ae(O, C, () => n(le), () => () => _({
              [n(Ne)]: { ...n(Ye), [je()]: n(Ve)[je()] }
            })), N(() => {
              ze = Re(be, 1, "row svelte-1hh0fwb", null, ze, { moved: n(le) }), M(De, C()), xe(p, "max", B()), xe(p, "step", B() === 1 ? 0.01 : 1), xe(p, "aria-label", `${n(v) ?? ""} ${s[n(me).dark].title ?? ""} ${C() ?? ""}`), pa(p, n(Ye)[je()]), xe(y, "max", B()), xe(y, "step", B() === 1 ? 0.01 : 1), xe(y, "aria-label", `${n(v) ?? ""} ${s[n(me).dark].title ?? ""} ${C() ?? ""} value`), pa(y, n(Ye)[je()]);
            }), Q("input", p, (F) => _({
              [n(Ne)]: {
                ...n(Ye),
                [je()]: Number(F.currentTarget.value)
              }
            })), Q("input", y, (F) => _({
              [n(Ne)]: {
                ...n(Ye),
                [je()]: Number(F.currentTarget.value)
              }
            })), S(gt, be);
          });
          var pt = f(Pe, 2);
          let Xe;
          var Mt = u(pt);
          N(
            (gt, de) => {
              M(ot, `${s[n(me).dark].title ?? ""} `), M(Et, n(v)), M(ct, s[n(me).dark].note), Xe = ht(pt, "", Xe, gt), M(Mt, de);
            },
            [
              () => ({ background: k(n(Ye)) }),
              () => k(n(Ye))
            ]
          ), S(Oe, tt);
        });
        var oe = f(fe, 2), L = f(u(oe), 4);
        let $e;
        var ie = u(L), ee = u(ie), se = f(ie, 2);
        Ae(se, () => "Blur at the edge", () => n(c).blurEdge !== Xn.blurEdge, () => () => E("blurEdge"));
        var _e = f(oe, 2), Y = f(u(_e), 4);
        Ue(Y, 21, () => o, En, (Oe, me) => {
          var Ne = /* @__PURE__ */ K(() => wa(n(me), 2));
          let Ye = () => n(Ne)[0], Ve = () => n(Ne)[1];
          var tt = th(), et = u(tt), ot = u(et), mt = f(et);
          N(() => {
            M(ot, Ye()), M(mt, ` — ${Ve() ?? ""}`);
          }), S(Oe, tt);
        });
        var ue = f(_e, 2), Ee = f(u(ue), 4), ke = u(Ee), ce = f(ke, 2), ve = f(ce, 2), ye = u(ve), Se = f(Ee, 2);
        N(() => {
          M(ne, `The five colours below are per theme, and you are editing the ${n(v) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), M(he, `Edit the ${n(v) === "dark" ? "light" : "dark"} colours`), $e = Re(L, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: n(c).blurEdge !== Xn.blurEdge }), Fc(ee, n(c).blurEdge), M(ye, n(d) ? "Copied" : "Copy"), pa(Se, n(x));
        }), Q("click", ge, I), Q("change", ee, (Oe) => _({ blurEdge: Oe.currentTarget.checked })), Q("click", ke, () => w(Tn)), Q("click", ce, () => w(Xn)), Q("click", ve, R);
      }
      S(q, z);
    };
    W(P, (q) => {
      n(i) && q(H);
    });
  }
  N(() => {
    X = Re(j, 1, "tuner svelte-1hh0fwb", null, X, { folded: !n(i) }), xe(ae, "title", n(i) ? "Fold away" : "Open"), M(D, n(i) ? "–" : "+");
  }), ro("innerWidth", (q) => m(b, q, !0)), Q("click", ae, () => m(i, !n(i))), S(e, j), Ze();
}
at(["click", "input", "change"]);
function Fr(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var sh = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), lh = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), oh = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), ih = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), ch = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), uh = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), dh = /* @__PURE__ */ A('<p class="blurb"> </p>'), fh = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), vh = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), hh = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), ph = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), gh = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), _h = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), bh = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), mh = /* @__PURE__ */ A("<div> </div>"), wh = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function yh(e, t) {
  Qe(t, !0);
  const a = location.pathname === "/tune";
  let r = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ J(Ge([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(!1), x = /* @__PURE__ */ J(!1), _ = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), I = /* @__PURE__ */ J(null), R = /* @__PURE__ */ J(0), j = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(Ge({})), te = /* @__PURE__ */ J("newest"), ae = /* @__PURE__ */ J(Ge(Xd())), D = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), H = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const U = /* @__PURE__ */ K(() => n(H) ? n(q) : n(P)), V = /* @__PURE__ */ K(() => n(H) ? n(z) : n(E));
  let ne = /* @__PURE__ */ J(null), ge = /* @__PURE__ */ J(!1), he = /* @__PURE__ */ J(Ge([])), fe = /* @__PURE__ */ J(null), oe = null;
  const L = /* @__PURE__ */ K(() => nl[n(s)]), ie = /* @__PURE__ */ K(() => n(L).table !== !1), ee = /* @__PURE__ */ K(() => n(ie) || n(L).tree === !0), se = /* @__PURE__ */ K(() => n(L).sheet !== !1 && (n(i) !== null || !n(ee))), _e = /* @__PURE__ */ K(() => ({
    sort: n(te),
    ...sl(n(ae)),
    ...Object.fromEntries(Object.entries(n(X)).filter(([, T]) => T.length > 0))
  })), Y = /* @__PURE__ */ K(() => n(X).kind?.length ? { kind: n(X).kind } : {}), ue = /* @__PURE__ */ K(() => ({
    sort: "oldest",
    day: n(H)?.day,
    ...sl(n(ae)),
    ...n(Y)
  })), Ee = /* @__PURE__ */ K(() => n(ae).on ? n(ae).look : "plain"), ke = /* @__PURE__ */ K(() => n(he).map((T) => T.key)), ce = /* @__PURE__ */ K(() => gv(n(he))), ve = /* @__PURE__ */ K(() => Eo(n(ae)));
  kt(() => {
    n(ve), Ft(() => {
      m(he, [], !0);
    });
  }), kt(() => {
    n(_e), Ft(() => {
      m(fe, null);
    });
  });
  const ye = /* @__PURE__ */ K(() => n(r) === "grid" ? `grid:${JSON.stringify(n(_e))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Se = /* @__PURE__ */ K(() => n(L).rule === !1 || n(d).size === 0 ? [] : n(o).filter((T) => n(d).has(T.key)).map((T) => n(L).toRule(T, n(l))).filter((T) => T && yo(n(b)?.rules ?? [], T) !== "exclude")), Ae = /* @__PURE__ */ K(() => (n(b)?.rules ?? []).filter((T) => T.decision === "exclude" && T.term?.column === "dir_under").map((T) => String(T.term.value).replace(/[\\/]+$/, "").toLowerCase())), $e = Wc();
  function Oe(T) {
    m(I, String(T), !0);
  }
  async function me(T) {
    try {
      return m(I, null), await T();
    } catch ($) {
      return Oe($), null;
    }
  }
  const Ne = Yc(
    () => {
      m(x, !0), me(async () => {
        const T = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: $, value: we } = await $e(() => lt.counts(n(i), T));
        $ || m(b, we, !0);
      }).finally(() => {
        m(x, !1);
      });
    },
    220
  );
  async function Ye() {
    m(g, "loading");
    const T = await me(() => lt.files());
    m(g, T, !0), m(k, !1), m(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ve(T = !1) {
    if (n(r) !== "triage" || !n(ie)) {
      m(o, [], !0);
      return;
    }
    m(w, !0);
    const $ = n(L).name === "source_folder" && n(l) ? { root: n(l) } : {};
    T && ($.live = "1");
    const we = await me(() => lt.screen(n(L).name, $));
    m(o, we?.rows ?? [], !0), m(w, !1);
  }
  let tt = !1;
  kt(() => {
    n(s), n(r), Ft(() => {
      m(c, null), m(i, null), m(l, null), Et(), n(r) === "triage" && (Ve(), Ne.now(), tt || (tt = !0, Ye()));
    });
  }), kt(() => {
    n(l), Ft(() => {
      n(r) === "triage" && (Et(), Ve());
    });
  }), tn(() => {
    me(async () => {
      m(j, await lt.facets(), !0);
    });
  }), kt(() => {
    if (!n(j)) return;
    const T = n(j).stacking?.levels ?? [];
    Ft(() => {
      const $ = Jd(n(ae), T);
      $ !== n(ae) && m(ae, rl($), !0);
    });
  });
  function et(T, $) {
    m(X, { ...n(X), [T]: $ }, !0);
  }
  function ot(T) {
    if (n(L).sheet !== !1) {
      if (n(L).drill && !n(l)) {
        m(c, T.key, !0), m(
          i,
          {
            ...n(L).toRule(T, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(l, T.key, !0);
        return;
      }
      m(c, T.key, !0), m(
        i,
        {
          ...n(L).toRule(T, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ne();
    }
  }
  function mt(T, $, we) {
    const nt = new Set(n(d)), rt = !nt.has(T.key), It = we && n(v) !== null ? n(o).findIndex((wt) => wt.key === n(v)) : -1, [bt, Tt] = It < 0 ? [$, $] : It < $ ? [It, $] : [$, It];
    for (let wt = bt; wt <= Tt; wt++)
      rt ? nt.add(n(o)[wt].key) : nt.delete(n(o)[wt].key);
    m(d, nt, !0), m(v, T.key, !0);
  }
  function Et() {
    m(d, /* @__PURE__ */ new Set(), !0), m(v, null);
  }
  function it(T) {
    m(i, T, !0), m(
      c,
      null
      // it no longer corresponds to a row
    ), Ne();
  }
  function ct(T = !1) {
    m(i, null), m(c, null), T && m(l, null), Ne.now();
  }
  async function Pe() {
    m(
      k,
      !0
      // the distinct-content number now says so on its face
    ), ec(R), await Ve(), Ne.now();
  }
  async function pt() {
    if (!n(i)) return;
    m(_, !0);
    const T = n(i).at === "end" ? void 0 : 0, $ = await me(() => lt.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(L).id} ${n(L).title}`
      },
      T
    ));
    m(_, !1), $ && (m(i, null), m(c, null), await Pe());
  }
  async function Xe() {
    const T = n(Se);
    if (!T.length) {
      Et();
      return;
    }
    m(_, !0);
    for (const $ of T)
      if (!await me(() => lt.addRule({
        column: $.column,
        op: $.op,
        value: $.value,
        decision: "exclude",
        note: `screen ${n(L).id} ${n(L).title}`
      }))) break;
    m(_, !1), Et(), m(i, null), m(c, null), await Pe();
  }
  async function Mt(T) {
    if (!T || _s(n(Ae), T)) return;
    m(_, !0);
    const $ = await me(() => lt.addRule({
      column: "dir_under",
      op: "=",
      value: T,
      decision: "exclude",
      note: `screen ${n(L).id} ${n(L).title}`
    }));
    m(_, !1), $ && await Pe();
  }
  const gt = (T) => Mt(wo(T.p ?? "")), de = (T) => Mt(T.key);
  async function Me(T) {
    m(_, !0), await me(() => lt.deleteRule(T.id)), m(_, !1), await Pe();
  }
  async function je(T, $) {
    m(_, !0), await me(() => lt.moveRule(T.id, $)), m(_, !1), await Pe();
  }
  async function C() {
    await me(async () => {
      m(j, await lt.facets(), !0);
    });
  }
  async function B(T, $) {
    const we = await me(() => lt.override(T.s, $));
    return we ? (m(k, !0), Ne(), we.decision) : T.o ?? null;
  }
  async function le(T) {
    if (n(r) !== "grid") return lt.page(n(i), T);
    const $ = n(ye), we = await lt.photos({ limit: 500, ...n(_e), ...T || {} });
    return n(he).length && $ === n(ye) && m(he, vv(n(he), we.photos.map(nr)), !0), we;
  }
  const be = (T) => T.m ?? [{ id: T.id, s: T.s, w: T.w, h: T.h }];
  function ze(T, $, we, nt = !1) {
    if (n(r) === "grid") {
      if (n(ge) && !n(H)) {
        if (nt && n(fe) !== null) {
          const rt = n(P)?.itemsBetween(n(fe), we) ?? [];
          m(he, il(n(he), rt.map(nr), !De(T)), !0);
        } else
          m(he, pv(n(he), nr(T)), !0);
        m(fe, we, !0);
        return;
      }
      Le(T, $, we);
      return;
    }
    me(() => lt.revealOrigin(T.id));
  }
  function Le(T, $, we) {
    m(
      D,
      {
        name: T.k ?? null,
        frames: be(T),
        cover: T.id,
        origin: $ && Av($),
        prints: $ ? Rv($) : /* @__PURE__ */ new Map(),
        at: we,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const De = (T) => n(he).some(($) => $.key === ms(T));
  function p(T, $) {
    oe = {
      from: n(he),
      adding: T === null || !De(T)
    }, $ !== null && m(fe, $, !0);
  }
  function y(T) {
    m(he, il(oe.from, T.map(nr), oe.adding), !0);
  }
  function O() {
    oe = null;
  }
  function F() {
    m(he, [], !0), m(fe, null);
  }
  const Z = /* @__PURE__ */ K(() => n(D) !== null && Fr(n(D).at, -1, n(V).count, n(V).exhausted) !== null), G = /* @__PURE__ */ K(() => n(D) !== null && Fr(n(D).at, 1, n(V).count, n(V).exhausted) !== null), pe = 120;
  let Te = !1, Ce = 0;
  async function qe(T, $ = !1) {
    const we = performance.now();
    if (!n(D) || Te || $ && we - Ce < pe) return;
    const nt = Fr(n(D).at, T, n(V).count, n(V).exhausted);
    if (nt !== null) {
      Ce = we, Te = !0;
      try {
        const rt = await n(U)?.walkTo(nt);
        if (!rt || !n(D)) return;
        Le(rt.item, rt.tile, nt);
      } finally {
        Te = !1;
      }
    }
  }
  async function We() {
    const T = n(D)?.at ?? null;
    m(D, null), await vr(), T !== null && n(U)?.focusTile(T);
  }
  function Je(T) {
    me(() => lt.revealPhoto(T.id));
  }
  let ut = /* @__PURE__ */ J(!1);
  async function Ut(T) {
    if (n(ut)) return !1;
    m(ut, !0);
    try {
      return await me(async () => (await lt.fixStack(T), !0)) ? (n(
        H
        // hidden, so it waits until it is shown
      ) && n(P)?.refresh(), await n(U)?.refresh(), !0) : !1;
    } finally {
      m(ut, !1);
    }
  }
  async function _t(T, $) {
    const { frames: we, cover: nt, taken: rt } = n(D), It = T === "cover" ? kf(we, $) : T === "remove" ? xf($) : Sf(we, rt);
    if (!await Ut(It) || !n(D)) return;
    const bt = T === "remove" ? we.filter((At) => At.id !== $.id) : we, Tt = T === "cover" ? $ : bt.find((At) => At.id === nt) ?? bt[0], wt = await n(U)?.indexOf(Tt.id) ?? -1;
    if (!n(D)) return;
    if (wt < 0) {
      m(D, null);
      return;
    }
    const { item: oa, tile: ia } = n(U).tileAt(wt);
    Le(oa, ia, wt), n(D).still = !0, n(D).taken = T === "remove" ? [...rt, $.s] : T === "reset" ? [] : rt;
  }
  async function vt() {
    const [T] = n(he)[0].ids;
    if (!await Ut(yf(n(he)))) return;
    F();
    const $ = await n(P)?.indexOf(T) ?? -1;
    $ >= 0 && n(P).flash($);
  }
  function Lt(T, $, we, nt, rt) {
    m(ne, { item: T, tile: $, at: we, x: nt, y: rt }, !0);
  }
  function Yn({ item: T, tile: $, at: we }) {
    return [
      { label: "Open", run: () => Le(T, $, we) },
      ...n(H) ? [] : [{ label: "Same day", run: () => Ln(T.id, we) }],
      { label: "Show in folder", run: () => Je(T) }
    ];
  }
  const la = (T) => lt.day({ photo: T, ...n(Y) }).catch(() => null), jn = (T) => location.pathname + (T ? `?day=${T}` : "");
  async function Nn(T) {
    const $ = await me(() => lt.day({ ...T, ...n(Y) }));
    return $ && !$.day && Oe("That photo has no date, so it is not in any day."), $?.day ? $ : null;
  }
  let nn = null;
  async function Ln(T, $) {
    const we = await Nn({ photo: T });
    !we || n(H) || (m(D, null), nn = $, history.pushState({ photo: T, entered: !0 }, "", jn(we.day)), m(H, { ...we, photo: T }, !0));
  }
  async function Mo(T) {
    const $ = await Nn({ day: T });
    !$ || !n(H) || (history.replaceState({ ...history.state, photo: null }, "", jn($.day)), m(H, { ...$, photo: null }, !0));
  }
  function To() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", jn(null)), ws();
  }
  async function ws() {
    m(D, null), m(ne, null), n(H) && (m(H, null), await vr(), nn !== null && n(P)?.flash(nn), nn = null);
  }
  async function ys() {
    const T = new URLSearchParams(location.search).get("day"), $ = T ? await Nn({ day: T }) : null;
    if (!$) {
      ws();
      return;
    }
    m(D, null), m(ne, null), m(H, { ...$, photo: history.state?.photo ?? null }, !0);
  }
  tn(ys), kt(() => {
    const T = n(H)?.photo, $ = n(q);
    !T || !$ || Ft(async () => {
      const we = await $.indexOf(T);
      we < 0 || n(H)?.photo !== T || (await $.walkTo(we), $.flash(we));
    });
  });
  const Ao = (T) => lt.photos({ limit: 500, ...n(ue), ...T || {} });
  function Ro() {
    me(() => navigator.clipboard.writeText(bv(
      {
        stacking: n(ae),
        sort: n(te),
        filters: n(X)
      },
      n(he)
    )));
  }
  var ks = wh();
  jt("popstate", Dt, ys);
  var xs = Ie(ks);
  {
    var Po = (T) => {
      {
        let $ = /* @__PURE__ */ K(() => n(ae).on && n(he).length > 1 ? vt : null);
        wf(T, {
          get facets() {
            return n(j);
          },
          get filters() {
            return n(X);
          },
          get sort() {
            return n(te);
          },
          get stacking() {
            return n(ae);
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
            return n(H);
          },
          onday: Mo,
          onleaveday: To,
          get selecting() {
            return n(ge);
          },
          get selectedTally() {
            return n(ce);
          },
          onfilter: et,
          onsort: (we) => m(te, we, !0),
          onstack: (we) => m(ae, rl(we), !0),
          onclear: () => m(X, {}, !0),
          onselecting: (we) => {
            m(ge, we, !0), we || F();
          },
          onshare: Ro,
          get onstackthese() {
            return n($);
          },
          get fixing() {
            return n(ut);
          },
          ondeselect: F,
          ontriage: () => m(r, "triage")
        });
      }
    };
    W(xs, (T) => {
      n(r) === "grid" && T(Po);
    });
  }
  var Ss = f(xs, 2);
  {
    var Co = (T) => {
      rh(T, {});
    };
    W(Ss, (T) => {
      a && T(Co);
    });
  }
  var kr = f(Ss, 2);
  let Es;
  var Ms = u(kr);
  {
    var Oo = (T) => {
      var $ = uh(), we = u($), nt = u(we), rt = f(we, 2);
      Ue(rt, 21, () => nl, En, (At, an, In) => {
        var zn = sh();
        let ca;
        var ua = u(zn), st = u(ua), Bt = f(ua, 1, !0);
        N(() => {
          ca = Re(zn, 1, "nav svelte-1n46o8q", null, ca, { on: In === n(s) }), M(st, n(an).id), M(Bt, n(an).title);
        }), Q("click", zn, () => m(s, In, !0)), S(At, zn);
      });
      var It = f(rt, 2);
      {
        var bt = (At) => {
          var an = ch(), In = Ie(an), zn = u(In);
          {
            var ca = (Ot) => {
              var zt = lh(), da = Ie(zt), Pa = /* @__PURE__ */ K(() => ct.bind(null, !0)), xr = f(da, 2), Sr = u(xr);
              N(() => M(Sr, `inside ${n(l) ?? ""}`)), Q("click", da, function(...Er) {
                n(Pa)?.apply(this, Er);
              }), S(Ot, zt);
            }, ua = (Ot) => {
              var zt = oh(), da = u(zt);
              N(() => M(da, n(L).relive)), Q("click", zt, () => Ve(!0)), S(Ot, zt);
            };
            W(zn, (Ot) => {
              n(L).drill && n(l) ? Ot(ca) : n(L).relive && Ot(ua, 1);
            });
          }
          var st = f(In, 2);
          {
            var Bt = (Ot) => {
              var zt = ih();
              S(Ot, zt);
            };
            W(st, (Ot) => {
              n(w) && Ot(Bt);
            });
          }
          var Fn = f(st, 2);
          {
            let Ot = /* @__PURE__ */ K(() => n(b)?.rules ?? []);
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
              onpick: ot,
              oncheck: mt
            });
          }
          S(At, an);
        };
        W(It, (At) => {
          n(ie) && At(bt);
        });
      }
      var Tt = f(It, 2);
      {
        var wt = (At) => {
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
            onload: (an) => me(() => lt.tree(an)),
            onpick: ot,
            onexclude: de
          });
        };
        W(Tt, (At) => {
          n(L).tree && At(wt);
        });
      }
      var oa = f(Tt, 2);
      {
        let At = /* @__PURE__ */ K(() => n(b)?.rules ?? []), an = /* @__PURE__ */ K(() => n(b)?.unmatched ?? null);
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
          ondelete: Me,
          onmove: je
        });
      }
      var ia = f(oa, 2);
      tv(ia, { oncomplete: C }), Q("click", nt, () => m(r, "grid")), S(T, $);
    };
    W(Ms, (T) => {
      n(r) === "triage" && T(Oo);
    });
  }
  var jo = f(Ms, 2), Ts = u(jo);
  {
    var No = (T) => {
      var $ = ph(), we = Ie($), nt = u(we), rt = f(we, 2), It = u(rt), bt = f(rt, 2);
      {
        var Tt = (st) => {
          var Bt = dh(), Fn = u(Bt);
          N(() => M(Fn, n(L).note)), S(st, Bt);
        };
        W(bt, (st) => {
          n(L).note && st(Tt);
        });
      }
      var wt = f(bt, 2);
      {
        var oa = (st) => {
          Yf(st, {
            get screen() {
              return n(L);
            }
          });
        };
        W(wt, (st) => {
          n(L).name === "dimensions" && st(oa);
        });
      }
      var ia = f(wt, 2);
      Id(ia, {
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
        onfiles: Ye
      });
      var At = f(ia, 2);
      {
        var an = (st) => {
          var Bt = fh(), Fn = u(Bt), Ot = u(Fn), zt = f(Fn, 2), da = u(zt), Pa = f(zt, 2), xr = f(Pa, 2), Sr = u(xr);
          {
            var Er = (Dn) => {
              var fa = gn("already excluded — nothing left to write");
              S(Dn, fa);
            }, Ko = (Dn) => {
              var fa = gn();
              N((Wo) => M(fa, `one exclude rule each, at the end of the order${Wo ?? ""}`), [
                () => n(Se).length < n(d).size ? ` · ${He(n(d).size - n(Se).length)} already excluded, skipped` : ""
              ]), S(Dn, fa);
            };
            W(Sr, (Dn) => {
              n(Se).length ? Dn(Ko, -1) : Dn(Er);
            });
          }
          N(
            (Dn, fa) => {
              M(Ot, `${Dn ?? ""} ticked`), zt.disabled = n(_) || !n(Se).length, M(da, fa), Pa.disabled = n(_);
            },
            [
              () => He(n(d).size),
              () => n(_) ? "saving…" : `Exclude ${He(n(Se).length)}`
            ]
          ), Q("click", zt, Xe), Q("click", Pa, Et), S(st, Bt);
        };
        W(At, (st) => {
          n(d).size && st(an);
        });
      }
      var In = f(At, 2);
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
        onedit: it,
        onconfirm: pt,
        onclear: ct
      });
      var zn = f(In, 2);
      {
        var ca = (st) => {
          var Bt = vh(), Fn = u(Bt);
          N((Ot, zt) => M(Fn, `${Ot ?? ""}${zt ?? ""} loaded${n(E).exhausted ? " · all of them" : ""}${n(E).loading ? " · loading…" : ""} `), [
            () => He(n(E).count),
            () => n(E).total ? " of " + He(n(E).total) : ""
          ]), S(st, Bt);
        }, ua = (st) => {
          var Bt = hh();
          S(st, Bt);
        };
        W(zn, (st) => {
          n(se) ? st(ca) : n(L).sheet === !1 && st(ua, 1);
        });
      }
      N(() => {
        M(nt, `${n(L).id ?? ""} · ${n(L).title ?? ""}`), M(It, n(L).blurb);
      }), S(T, $);
    };
    W(Ts, (T) => {
      n(r) === "triage" && T(No);
    });
  }
  var As = f(Ts, 2);
  {
    var Lo = (T) => {
      {
        let $ = /* @__PURE__ */ K(() => n(r) === "grid" ? null : n(b)?.page_paths ?? null), we = /* @__PURE__ */ K(() => n(r) === "triage"), nt = /* @__PURE__ */ K(() => n(r) === "grid" && n(ge)), rt = /* @__PURE__ */ K(() => n(r) === "grid" ? n(Ee) : "plain"), It = /* @__PURE__ */ K(() => !n(H)), bt = /* @__PURE__ */ K(() => n(r) === "grid" ? Lt : null);
        mn(
          hl(T, {
            get key() {
              return n(ye);
            },
            fetchPage: le,
            get total() {
              return n($);
            },
            get triage() {
              return n(we);
            },
            get excludedDirs() {
              return n(Ae);
            },
            get selecting() {
              return n(nt);
            },
            get selectedKeys() {
              return n(ke);
            },
            get look() {
              return n(rt);
            },
            get active() {
              return n(It);
            },
            get onMenu() {
              return n(bt);
            },
            onActivate: ze,
            onOverride: B,
            onExcludeFolder: gt,
            onSweepStart: p,
            onSweepMove: y,
            onSweepEnd: O,
            onState: (Tt) => m(E, { ...n(E), ...Tt }, !0)
          }),
          (Tt) => m(P, Tt, !0),
          () => n(P)
        );
      }
    };
    W(As, (T) => {
      (n(se) || n(r) === "grid") && T(Lo);
    });
  }
  var Rs = f(As, 2);
  {
    var Io = (T) => {
      var $ = bh(), we = u($);
      {
        var nt = (bt) => {
          var Tt = gh(), wt = f(Ie(Tt), 2);
          Q("click", wt, () => m(X, {}, !0)), S(bt, Tt);
        }, rt = /* @__PURE__ */ K(() => Object.values(n(X)).some((bt) => bt.length) && !n(H)), It = (bt) => {
          var Tt = _h(), wt = f(Ie(Tt), 2);
          Q("click", wt, () => location.assign("/add")), S(bt, Tt);
        };
        W(we, (bt) => {
          n(rt) ? bt(nt) : bt(It, -1);
        });
      }
      S(T, $);
    };
    W(Rs, (T) => {
      n(r) === "grid" && n(V).total === 0 && !n(V).loading && T(Io);
    });
  }
  var zo = f(Rs, 2);
  {
    var Fo = (T) => {
      {
        let $ = /* @__PURE__ */ K(() => JSON.stringify(n(ue)));
        mn(
          hl(T, {
            get key() {
              return n($);
            },
            fetchPage: Ao,
            get look() {
              return n(Ee);
            },
            onMenu: Lt,
            onActivate: ze,
            onState: (we) => m(z, { ...n(z), ...we }, !0)
          }),
          (we) => m(q, we, !0),
          () => n(q)
        );
      }
    };
    W(zo, (T) => {
      n(H) && T(Fo);
    });
  }
  var Ps = f(kr, 2);
  {
    var Do = (T) => {
      {
        let $ = /* @__PURE__ */ K(() => n(H) ? null : (we) => Ln(we, n(D).at));
        Df(T, {
          get frames() {
            return n(D).frames;
          },
          get cover() {
            return n(D).cover;
          },
          get origin() {
            return n(D).origin;
          },
          get prints() {
            return n(D).prints;
          },
          get name() {
            return n(D).name;
          },
          get still() {
            return n(D).still;
          },
          get fixing() {
            return n(ut);
          },
          onfix: _t,
          caption: la,
          get onsameday() {
            return n($);
          },
          get back() {
            return n(Z);
          },
          get forward() {
            return n(G);
          },
          onstep: qe,
          onreveal: Je,
          onclose: We
        });
      }
    };
    W(Ps, (T) => {
      n(D) && T(Do);
    });
  }
  var Cs = f(Ps, 2);
  {
    var qo = (T) => {
      {
        let $ = /* @__PURE__ */ K(() => Yn(n(ne)));
        io(T, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n($);
          },
          onclose: () => m(ne, null)
        });
      }
    };
    W(Cs, (T) => {
      n(ne) && T(qo);
    });
  }
  var Bo = f(Cs, 2);
  {
    var Ho = (T) => {
      var $ = mh();
      let we;
      var nt = u($);
      N(() => {
        we = Re($, 1, "status", null, we, { bare: n(r) === "grid" }), M(nt, n(I));
      }), S(T, $);
    };
    W(Bo, (T) => {
      n(I) && T(Ho);
    });
  }
  N(() => Es = Re(kr, 1, "shell", null, Es, { bare: n(r) === "grid" })), S(e, ks), Ze();
}
at(["click"]);
Tu();
gs();
mc(location.pathname === "/add" ? Md : yh, { target: document.getElementById("app") });
