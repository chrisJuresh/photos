var as = Array.isArray, Ho = Array.prototype.indexOf, or = Array.prototype.includes, br = Array.from, Ko = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, Yo = Object.getOwnPropertyDescriptors, Uo = Object.prototype, Wo = Array.prototype, fl = Object.getPrototypeOf, js = Object.isExtensible;
function Go(e) {
  return typeof e == "function";
}
const hn = () => {
};
function Vo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function vl() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function Xo(e, t, a = !1) {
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
const At = 2, ka = 4, mr = 8, hl = 1 << 24, Qt = 16, $t = 32, Rn = 64, Dr = 128, Zt = 512, xt = 1024, St = 2048, un = 4096, qt = 8192, Ut = 16384, sa = 32768, qr = 1 << 25, Kn = 65536, ir = 1 << 17, Jo = 1 << 18, Aa = 1 << 19, Qo = 1 << 20, pn = 1 << 25, aa = 65536, cr = 1 << 21, ya = 1 << 22, Hn = 1 << 23, $n = Symbol("$state"), Zo = Symbol("legacy props"), $o = Symbol(""), pl = Symbol("attributes"), Br = Symbol("class"), Hr = Symbol("style"), Kr = Symbol("text"), ar = Symbol("form reset"), Ga = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ei = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function ti(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ni() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ai(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ri(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function si() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function li(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function oi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ii(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ci() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ui() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function di() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function fi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const vi = 1, hi = 2, gl = 4, pi = 8, gi = 16, _i = 1, bi = 4, mi = 8, wi = 16, yi = 1, ki = 2, xi = 4, _l = 1, Si = 2, yt = Symbol("uninitialized"), Ei = "http://www.w3.org/1999/xhtml";
function Mi() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ti() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ai() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function bl(e) {
  return e === this.v;
}
function Pi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ml(e) {
  return !Pi(e, this.v);
}
let Nt = null;
function xa(e) {
  Nt = e;
}
function Xe(e, t = !1, a) {
  Nt = {
    p: Nt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ze
    ),
    l: null
  };
}
function Je(e) {
  var t = (
    /** @type {ComponentContext} */
    Nt
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      zl(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Nt = t.p, e ?? /** @type {T} */
  {};
}
function wl() {
  return !0;
}
let Jn = [];
function yl() {
  var e = Jn;
  Jn = [], Vo(e);
}
function ln(e) {
  if (Jn.length === 0 && !Da) {
    var t = Jn;
    queueMicrotask(() => {
      t === Jn && yl();
    });
  }
  Jn.push(e);
}
function Ri() {
  for (; Jn.length > 0; )
    yl();
}
function kl(e) {
  var t = ze;
  if (t === null)
    return qe.f |= Hn, e;
  if ((t.f & sa) === 0 && (t.f & ka) === 0)
    throw e;
  Bn(e, t);
}
function Bn(e, t) {
  if (!(t !== null && (t.f & Ut) !== 0)) {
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
const Ci = -7169;
function ut(e, t) {
  e.f = e.f & Ci | t;
}
function rs(e) {
  (e.f & Zt) !== 0 || e.deps === null ? ut(e, xt) : ut(e, un);
}
function xl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & At) === 0 || (t.f & aa) === 0 || (t.f ^= aa, xl(
        /** @type {Derived} */
        t.deps
      ));
}
function Sl(e, t, a) {
  (e.f & St) !== 0 ? t.add(e) : (e.f & un) !== 0 && a.add(e), xl(e.deps), ut(e, xt);
}
let Za = !1;
function ji(e) {
  var t = Za;
  try {
    return Za = !1, [e(), Za];
  } finally {
    Za = t;
  }
}
function Oi(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, ln(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let Os = !1;
function Ni() {
  Os || (Os = !0, document.addEventListener(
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
function Li(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  Xa(() => {
    for (var l of t)
      e.removeEventListener(l, a);
  });
}
function wn(e) {
  var t = qe, a = ze;
  en(null), bn(null);
  try {
    return e();
  } finally {
    en(t), bn(a);
  }
}
function Ii(e, t, a, r = a) {
  e.addEventListener(t, () => wn(a));
  const s = (
    /** @type {any} */
    e[ar]
  );
  s ? e[ar] = () => {
    s(), r(!0);
  } : e[ar] = () => r(!0), Ni();
}
function zi(e) {
  let t = 0, a = ra(0), r;
  return () => {
    cs() && (n(a), wr(() => (t === 0 && (r = Ft(() => e(() => qa(a)))), t += 1, () => {
      ln(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, qa(a));
      });
    })));
  };
}
var Fi = Kn | Aa;
function Di(e, t, a, r) {
  new qi(e, t, a, r);
}
class qi {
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
  #b = zi(() => (this.#d = ra(this.#p), () => {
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
        ze
      );
      o.b = this, o.f |= Dr, r(l);
    }, this.parent = /** @type {Effect} */
    ze.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#r = Ja(() => {
      this.#v();
    }, Fi);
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
        Ai();
        return;
      }
      a = !0, r && fi(), this.#i !== null && ta(this.#i, () => {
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
      var a = this.#s = document.createDocumentFragment(), r = Pn();
      a.append(r), this.#l = this.#h(() => Jt(() => this.#o(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ta(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Le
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
          Le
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
    Sl(t, this.#f, this.#g);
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
    var a = ze, r = qe, s = Nt;
    bn(this.#r), en(this.#r), xa(this.#r.ctx);
    try {
      return Yn.ensure(), t();
    } catch (l) {
      return kl(l), null;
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
    Le?.is_fork ? (this.#l && Le.skip_effect(this.#l), this.#n && Le.skip_effect(this.#n), this.#i && Le.skip_effect(this.#i), Le.oncommit(() => {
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
              ze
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
function Bi(e, t, a, r) {
  const s = Ka;
  var l = e.filter((h) => !h.settled), o = t.map(s);
  if (a.length === 0 && l.length === 0) {
    r(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    ze
  ), i = Hi(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function v(h) {
    if ((c.f & Ut) === 0) {
      i();
      try {
        r([...o, ...h]);
      } catch (y) {
        Bn(y, c);
      }
      ur();
    }
  }
  var _ = El();
  if (a.length === 0) {
    d.then(() => v([])).finally(_);
    return;
  }
  function p() {
    Promise.all(a.map((h) => /* @__PURE__ */ Ki(h))).then(v).catch((h) => Bn(h, c)).finally(_);
  }
  d ? d.then(() => {
    i(), p(), ur();
  }) : p();
}
function Hi() {
  var e = (
    /** @type {Effect} */
    ze
  ), t = qe, a = Nt, r = (
    /** @type {Batch} */
    Le
  );
  return function(l = !0) {
    bn(e), en(t), xa(a), l && (e.f & Ut) === 0 && (r?.activate(), r?.apply());
  };
}
function ur(e = !0) {
  bn(null), en(null), xa(null), e && Le?.deactivate();
}
function El() {
  var e = (
    /** @type {Effect} */
    ze
  ), t = e.b, a = (
    /** @type {Batch} */
    Le
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, e), () => {
    t?.update_pending_count(-1, a), a.decrement(r, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ka(e) {
  var t = At | St;
  return ze !== null && (ze.f |= Aa), {
    ctx: Nt,
    deps: null,
    effects: null,
    equals: bl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      yt
    ),
    wv: 0,
    parent: ze,
    ac: null
  };
}
const Na = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ki(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    ze
  );
  r === null && ni();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ra(
    /** @type {V} */
    yt
  ), o = !qe, c = /* @__PURE__ */ new Set();
  return sc(() => {
    var i = (
      /** @type {Effect} */
      ze
    ), d = vl();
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
      Le
    );
    if (o) {
      if ((i.f & sa) !== 0)
        var _ = El();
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
    const p = (h, y = void 0) => {
      _?.(), c.delete(d), y !== Na && (v.activate(), y ? (l.f |= Hn, Sa(l, y)) : ((l.f & Hn) !== 0 && (l.f ^= Hn), Sa(l, h)), v.deactivate());
    };
    d.promise.then(p, (h) => p(null, h || "unknown"));
  }), Xa(() => {
    for (const i of c)
      i.reject(Na);
  }), new Promise((i) => {
    function d(v) {
      function _() {
        v === s ? i(l) : d(s);
      }
      v.then(_, _);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(e) {
  const t = /* @__PURE__ */ Ka(e);
  return Hl(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Ka(e);
  return t.equals = ml, t;
}
function Yi(e) {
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
  var t, a = ze, r = e.parent;
  if (!Cn && r !== null && e.v !== yt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Ut | qt)) !== 0)
    return Mi(), e.v;
  bn(r);
  try {
    e.f &= ~aa, Yi(e), t = Wl(e);
  } finally {
    bn(a);
  }
  return t;
}
function Ml(e) {
  var t = ls(e);
  if (!e.equals(t) && (e.wv = Yl(), (!Le?.is_fork || e.deps === null) && (Le !== null ? (Le.capture(e, t, !0), Yr?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ut(e, xt);
    return;
  }
  Cn || (on !== null ? (cs() || Le?.is_fork) && on.set(e, t) : rs(e));
}
function Ui(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && wn(() => {
        t.ac.abort(Ga), t.ac = null;
      }), t.fn !== null && (t.teardown = hn), Ya(t, 0), us(t));
}
function Tl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ea(t);
}
let Mr = null, va = null, Le = null, Yr = null, on = null, Ur = null, Da = !1, Tr = !1, ba = null, rr = null;
var Ns = 0;
let Wi = 1;
class Yn {
  id = Wi++;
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
        ut(s, St), a(s);
      for (s of r.m)
        ut(s, un), a(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Vi());
    for (const i of this.#c)
      this.#u.delete(i), ut(i, St), this.schedule(i);
    for (const i of this.#u)
      ut(i, un), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ba = [], r = [], s = rr = [];
    for (const i of t)
      try {
        this.#y(i, a, r);
      } catch (d) {
        throw Rl(i), this.#b() || this.discard(), d;
      }
    if (Le = null, s.length > 0) {
      var l = Yn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (ba = null, rr = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [i, d] of this.#f)
        Pl(i, d);
      s.length > 0 && /** @type {unknown} */
      Le.#_();
      return;
    }
    const o = this.#m();
    if (o) {
      this.#v(r), this.#v(a), o.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#o) i(this);
    this.#o.clear(), Yr = this, Ls(r), Ls(a), Yr = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Le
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
      var l = s.f, o = (l & ($t | Rn)) !== 0, c = o && (l & xt) !== 0, i = c || (l & qt) !== 0 || this.#f.has(s);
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
      if (s !== null && !((r.f & At) !== 0 && (r.f & (St | un)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & At) !== 0)
            a(
              /** @type {Derived} */
              c
            );
          else {
            var o = (
              /** @type {Effect} */
              c
            );
            l & (ya | Qt) && !this.async_deriveds.has(o) && (this.#u.delete(o), ut(o, St), this.schedule(o));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Le = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Sl(t[a], this.#c, this.#u);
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
    Le = this;
  }
  deactivate() {
    Le = null, on = null;
  }
  flush() {
    try {
      Tr = !0, Le = this, this.#_();
    } finally {
      Ns = 0, Ur = null, ba = null, rr = null, Tr = !1, Le = null, on = null, ea.clear();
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
    for (let _ = Mr; _ !== null; _ = _.#t) {
      var t = _.id < this.id, a = [];
      for (const [p, [h, y]] of this.current) {
        if (_.current.has(p)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(p)[0]
          );
          if (t && h !== r)
            _.current.set(p, [h, y]);
          else
            continue;
        }
        a.push(p);
      }
      if (t)
        for (const [p, h] of this.async_deriveds) {
          const y = _.async_deriveds.get(p);
          y && h.promise.then(y.resolve).catch(y.reject);
        }
      var s = [..._.current.keys()].filter(
        (p) => !/** @type {[any, boolean]} */
        _.current.get(p)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var l = s.filter((p) => !this.current.has(p));
        if (l.length === 0)
          t && _.discard();
        else if (a.length > 0) {
          if (t)
            for (const p of this.#g)
              _.unskip_effect(p, (h) => {
                (h.f & (Qt | ya)) !== 0 ? _.schedule(h) : _.#v([h]);
              });
          _.activate();
          var o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of a)
            Al(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([p, h]) => {
            const y = this.current.get(p);
            return y ? y[0] !== h[0] || y[1] !== h[1] : !0;
          }).map(([p]) => p);
          if (d.length > 0)
            for (const p of this.#p)
              (p.f & (Ut | qt | ir)) === 0 && os(p, d, c) && ((p.f & (ya | Qt)) !== 0 ? (ut(p, St), _.schedule(p)) : _.#c.add(p));
          if (_.#s.length > 0 && !_.#d) {
            _.apply();
            for (var v of _.#s)
              _.#y(v, [], []);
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
    return (this.#i ??= vl()).promise;
  }
  static ensure() {
    if (Le === null) {
      const t = Le = new Yn();
      !Tr && !Da && ln(() => {
        t.#e || t.flush();
      });
    }
    return Le;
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
    if (Ur = t, t.b?.is_pending && (t.f & (ka | mr | hl)) !== 0 && (t.f & sa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ba !== null && a === ze && (qe === null || (qe.f & At) === 0))
        return;
      if ((r & (Rn | $t)) !== 0) {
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
function Gi(e) {
  var t = Da;
  Da = !0;
  try {
    for (var a; ; ) {
      if (Ri(), Le === null)
        return (
          /** @type {T} */
          a
        );
      Le.flush();
    }
  } finally {
    Da = t;
  }
}
function Vi() {
  try {
    oi();
  } catch (e) {
    Bn(e, Ur);
  }
}
let kn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (Ut | qt)) === 0 && Qa(r) && (kn = /* @__PURE__ */ new Set(), Ea(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Dl(r), kn?.size > 0)) {
        ea.clear();
        for (const s of kn) {
          if ((s.f & (Ut | qt)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            kn.has(o) && (kn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Ut | qt)) === 0 && Ea(i);
          }
        }
        kn.clear();
      }
    }
    kn = null;
  }
}
function Al(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & At) !== 0 ? Al(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (l & (ya | Qt)) !== 0 && (l & St) === 0 && os(s, t, r) && (ut(s, St), is(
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
      if ((s.f & At) !== 0 && os(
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
  Le.schedule(e);
}
function Pl(e, t) {
  if (!((e.f & $t) !== 0 && (e.f & xt) !== 0)) {
    (e.f & St) !== 0 ? t.d.push(e) : (e.f & un) !== 0 && t.m.push(e), ut(e, xt);
    for (var a = e.first; a !== null; )
      Pl(a, t), a = a.next;
  }
}
function Rl(e) {
  ut(e, xt);
  for (var t = e.first; t !== null; )
    Rl(t), t = t.next;
}
let dr = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let Cl = !1;
function ra(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: bl,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const a = ra(e);
  return Hl(a), a;
}
// @__NO_SIDE_EFFECTS__
function Xi(e, t = !1, a = !0) {
  const r = ra(e);
  return t || (r.equals = ml), r;
}
function b(e, t, a = !1) {
  qe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!cn || (qe.f & ir) !== 0) && wl() && (qe.f & (At | Qt | ya | ir)) !== 0 && (_n === null || !_n.has(e)) && di();
  let r = a ? We(t) : t;
  return Sa(e, r, rr);
}
function Sa(e, t, a = null) {
  if (!e.equals(t)) {
    ea.set(e, Cn ? t : e.v);
    var r = Yn.ensure();
    if (r.capture(e, t), (e.f & At) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & St) !== 0 && ls(s), on === null && rs(s);
    }
    e.wv = Yl(), jl(e, St, a), ze !== null && (ze.f & xt) !== 0 && (ze.f & ($t | Rn)) === 0 && (Vt === null ? ic([e]) : Vt.push(e)), !r.is_fork && dr.size > 0 && !Cl && Ji();
  }
  return t;
}
function Ji() {
  Cl = !1;
  for (const e of dr) {
    (e.f & xt) !== 0 && ut(e, un);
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
function Qi(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return b(e, a), r;
}
function qa(e) {
  b(e, e.v + 1);
}
function jl(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, l = 0; l < s; l++) {
      var o = r[l], c = o.f, i = (c & St) === 0;
      if (i && ut(o, t), (c & ir) !== 0)
        dr.add(
          /** @type {Effect} */
          o
        );
      else if ((c & At) !== 0) {
        var d = (
          /** @type {Derived} */
          o
        );
        on?.delete(d), (c & aa) === 0 && (c & Zt && (ze === null || (ze.f & cr) === 0) && (o.f |= aa), jl(d, un, a));
      } else if (i) {
        var v = (
          /** @type {Effect} */
          o
        );
        (c & Qt) !== 0 && kn !== null && kn.add(v), a !== null ? a.push(v) : is(v);
      }
    }
}
function We(e) {
  if (typeof e != "object" || e === null || $n in e)
    return e;
  const t = fl(e);
  if (t !== Uo && t !== Wo)
    return e;
  var a = /* @__PURE__ */ new Map(), r = as(e), s = /* @__PURE__ */ J(0), l = na, o = (c) => {
    if (na === l)
      return c();
    var i = qe, d = na;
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
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && ci();
        var v = a.get(i);
        return v === void 0 ? o(() => {
          var _ = /* @__PURE__ */ J(d.value);
          return a.set(i, _), _;
        }) : b(v, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = a.get(i);
        if (d === void 0) {
          if (i in c) {
            const v = o(() => /* @__PURE__ */ J(yt));
            a.set(i, v), qa(s);
          }
        } else
          b(d, yt), qa(s);
        return !0;
      },
      get(c, i, d) {
        if (i === $n)
          return e;
        var v = a.get(i), _ = i in c;
        if (v === void 0 && (!_ || ma(c, i)?.writable) && (v = o(() => {
          var h = We(_ ? c[i] : yt), y = /* @__PURE__ */ J(h);
          return y;
        }), a.set(i, v)), v !== void 0) {
          var p = n(v);
          return p === yt ? void 0 : p;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var v = a.get(i);
          v && (d.value = n(v));
        } else if (d === void 0) {
          var _ = a.get(i), p = _?.v;
          if (_ !== void 0 && p !== yt)
            return {
              enumerable: !0,
              configurable: !0,
              value: p,
              writable: !0
            };
        }
        return d;
      },
      has(c, i) {
        if (i === $n)
          return !0;
        var d = a.get(i), v = d !== void 0 && d.v !== yt || Reflect.has(c, i);
        if (d !== void 0 || ze !== null && (!v || ma(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var p = v ? We(c[i]) : yt, h = /* @__PURE__ */ J(p);
            return h;
          }), a.set(i, d));
          var _ = n(d);
          if (_ === yt)
            return !1;
        }
        return v;
      },
      set(c, i, d, v) {
        var _ = a.get(i), p = i in c;
        if (r && i === "length")
          for (var h = d; h < /** @type {Source<number>} */
          _.v; h += 1) {
            var y = a.get(h + "");
            y !== void 0 ? b(y, yt) : h in c && (y = o(() => /* @__PURE__ */ J(yt)), a.set(h + "", y));
          }
        if (_ === void 0)
          (!p || ma(c, i)?.writable) && (_ = o(() => /* @__PURE__ */ J(void 0)), b(_, We(d)), a.set(i, _));
        else {
          p = _.v !== yt;
          var k = o(() => We(d));
          b(_, k);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(v, d), !p) {
          if (r && typeof i == "string") {
            var w = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(i);
            Number.isInteger(E) && E >= w.v && b(w, E + 1);
          }
          qa(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((_) => {
          var p = a.get(_);
          return p === void 0 || p.v !== yt;
        });
        for (var [d, v] of a)
          v.v !== yt && !(d in c) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        ui();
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
function Zi(e, t) {
  return Object.is(Is(e), Is(t));
}
var Dt, Ol, Nl, Ll;
function $i() {
  if (Dt === void 0) {
    Dt = window, Ol = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    Nl = ma(t, "firstChild").get, Ll = ma(t, "nextSibling").get, js(e) && (e[Br] = void 0, e[pl] = null, e[Hr] = void 0, e.__e = void 0), js(a) && (a[Kr] = void 0);
  }
}
function Pn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Sn(e) {
  return (
    /** @type {TemplateNode | null} */
    Nl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Va(e) {
  return (
    /** @type {TemplateNode | null} */
    Ll.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ Sn(e);
}
function Ne(e, t = !1) {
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
function ec(e) {
  e.textContent = "";
}
function Il() {
  return !1;
}
function tc(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function nc(e) {
  ze === null && (qe === null && li(), si()), Cn && ri();
}
function ac(e, t) {
  var a = t.last;
  a === null ? t.last = t.first = e : (a.next = e, e.prev = a, t.last = e);
}
function jn(e, t) {
  var a = ze;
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
  Le?.register_created_effect(r);
  var s = r;
  if ((e & ka) !== 0)
    ba !== null ? ba.push(r) : Yn.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ea(r);
    } catch (o) {
      throw Kt(r), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Aa) === 0 && (s = s.first, (e & Qt) !== 0 && (e & Kn) !== 0 && s !== null && (s.f |= Kn));
  }
  if (s !== null && (s.parent = a, a !== null && ac(s, a), qe !== null && (qe.f & At) !== 0 && (e & Rn) === 0)) {
    var l = (
      /** @type {Derived} */
      qe
    );
    (l.effects ??= []).push(s);
  }
  return r;
}
function cs() {
  return qe !== null && !cn;
}
function Xa(e) {
  const t = jn(mr, null);
  return ut(t, xt), t.teardown = e, t;
}
function kt(e) {
  nc();
  var t = (
    /** @type {Effect} */
    ze.f
  ), a = !qe && (t & $t) !== 0 && Nt !== null && !Nt.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Nt
    );
    (r.e ??= []).push(e);
  } else
    return zl(e);
}
function zl(e) {
  return jn(ka | Qo, e);
}
function rc(e) {
  Yn.ensure();
  const t = jn(Rn | Aa, e);
  return (a = {}) => new Promise((r) => {
    a.outro ? ta(t, () => {
      Kt(t), r(void 0);
    }) : (Kt(t), r(void 0));
  });
}
function Pa(e) {
  return jn(ka, e);
}
function sc(e) {
  return jn(ya | Aa, e);
}
function wr(e, t = 0) {
  return jn(mr | t, e);
}
function O(e, t = [], a = [], r = []) {
  Bi(r, t, a, (s) => {
    jn(mr, () => {
      e(...s.map(n));
    });
  });
}
function Ja(e, t = 0) {
  var a = jn(Qt | t, e);
  return a;
}
function Jt(e) {
  return jn($t | Aa, e);
}
function Fl(e) {
  var t = e.teardown;
  if (t !== null) {
    const a = Cn, r = qe;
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
    (a.f & Rn) !== 0 ? a.parent = null : Kt(a, t), a = r;
  }
}
function lc(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & $t) === 0 && Kt(t), t = a;
  }
}
function Kt(e, t = !0) {
  var a = !1;
  (t || (e.f & Jo) !== 0) && e.nodes !== null && e.nodes.end !== null && (oc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qr, us(e, t && !a), Ya(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Fl(e), e.f ^= qr, e.f |= Ut;
  var s = e.parent;
  s !== null && s.first !== null && Dl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function oc(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ Va(e);
    e.remove(), e = a;
  }
}
function Dl(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function ta(e, t, a = !0) {
  var r = [];
  ql(e, r, !0);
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
function ql(e, t, a) {
  if ((e.f & qt) === 0) {
    e.f ^= qt;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const c of r)
        (c.is_global || a) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & Rn) === 0) {
        var o = (s.f & Kn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & $t) !== 0 && (e.f & Qt) !== 0;
        ql(s, t, o ? a : !1);
      }
      s = l;
    }
  }
}
function fr(e) {
  Bl(e, !0);
}
function Bl(e, t) {
  if ((e.f & qt) !== 0) {
    e.f ^= qt, (e.f & xt) === 0 && (ut(e, St), Yn.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Kn) !== 0 || (a.f & $t) !== 0;
      Bl(a, s ? t : !1), a = r;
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
let qe = null, cn = !1;
function en(e) {
  qe = e;
}
let ze = null;
function bn(e) {
  ze = e;
}
let _n = null;
function Hl(e) {
  qe !== null && (_n ??= /* @__PURE__ */ new Set()).add(e);
}
let Ht = null, Yt = 0, Vt = null;
function ic(e) {
  Vt = e;
}
let Kl = 1, Qn = 0, na = Qn;
function Fs(e) {
  na = e;
}
function Yl() {
  return ++Kl;
}
function Qa(e) {
  var t = e.f;
  if ((t & St) !== 0)
    return !0;
  if (t & At && (e.f &= ~aa), (t & un) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      e.deps
    ), r = a.length, s = 0; s < r; s++) {
      var l = a[s];
      if (Qa(
        /** @type {Derived} */
        l
      ) && Ml(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Zt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    on === null && ut(e, xt);
  }
  return !1;
}
function Ul(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(_n !== null && _n.has(e)))
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      (l.f & At) !== 0 ? Ul(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (a ? ut(l, St) : (l.f & xt) !== 0 && ut(l, un), is(
        /** @type {Effect} */
        l
      ));
    }
}
function Wl(e) {
  var t = Ht, a = Yt, r = Vt, s = qe, l = _n, o = Nt, c = cn, i = na, d = e.f;
  Ht = /** @type {null | Value[]} */
  null, Yt = 0, Vt = null, qe = (d & ($t | Rn)) === 0 ? e : null, _n = null, xa(e.ctx), cn = !1, na = ++Qn, e.ac !== null && (wn(() => {
    e.ac.abort(Ga);
  }), e.ac = null);
  try {
    e.f |= cr;
    var v = (
      /** @type {Function} */
      e.fn
    ), _ = v();
    e.f |= sa;
    var p = e.deps, h = Le?.is_fork;
    if (Ht !== null) {
      var y;
      if (h || Ya(e, Yt), p !== null && Yt > 0)
        for (p.length = Yt + Ht.length, y = 0; y < Ht.length; y++)
          p[Yt + y] = Ht[y];
      else
        e.deps = p = Ht;
      if (cs() && (e.f & Zt) !== 0)
        for (y = Yt; y < p.length; y++)
          (p[y].reactions ??= []).push(e);
    } else !h && p !== null && Yt < p.length && (Ya(e, Yt), p.length = Yt);
    if (wl() && Vt !== null && !cn && p !== null && (e.f & (At | un | St)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      Vt.length; y++)
        Ul(
          Vt[y],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qn++, s.deps !== null)
        for (let k = 0; k < a; k += 1)
          s.deps[k].rv = Qn;
      if (t !== null)
        for (const k of t)
          k.rv = Qn;
      Vt !== null && (r === null ? r = Vt : r.push(.../** @type {Source[]} */
      Vt));
    }
    return (e.f & Hn) !== 0 && (e.f ^= Hn), _;
  } catch (k) {
    return kl(k);
  } finally {
    e.f ^= cr, Ht = t, Yt = a, Vt = r, qe = s, _n = l, xa(o), cn = c, na = i;
  }
}
function cc(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Ho.call(a, e);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & At) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Ht === null || !or.call(Ht, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Zt) !== 0 && (l.f ^= Zt, l.f &= ~aa), l.v !== yt && rs(l), l.ac !== null && wn(() => {
      l.ac.abort(Ga), l.ac = null, ut(l, St);
    }), Ui(l), Ya(l, 0);
  }
}
function Ya(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      cc(e, a[r]);
}
function Ea(e) {
  var t = e.f;
  if ((t & Ut) === 0) {
    ut(e, xt);
    var a = ze, r = sr;
    ze = e, sr = (t & ($t | Rn)) === 0;
    try {
      (t & (Qt | hl)) !== 0 ? lc(e) : us(e), Fl(e);
      var s = Wl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Kl;
      var l;
    } finally {
      sr = r, ze = a;
    }
  }
}
async function vr() {
  await Promise.resolve(), Gi();
}
function n(e) {
  var t = e.f, a = (t & At) !== 0;
  if (qe !== null && !cn) {
    var r = ze !== null && (ze.f & Ut) !== 0;
    if (!r && (_n === null || !_n.has(e))) {
      var s = qe.deps;
      if ((qe.f & cr) !== 0)
        e.rv < Qn && (e.rv = Qn, Ht === null && s !== null && s[Yt] === e ? Yt++ : Ht === null ? Ht = [e] : Ht.push(e));
      else {
        qe.deps ??= [], or.call(qe.deps, e) || qe.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [qe] : or.call(l, qe) || l.push(qe);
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
      return ((o.f & xt) === 0 && o.reactions !== null || Vl(o)) && (c = ls(o)), ea.set(o, c), c;
    }
    var i = (o.f & Zt) === 0 && !cn && qe !== null && (sr || (qe.f & Zt) !== 0), d = (o.f & sa) === 0;
    Qa(o) && (i && (o.f |= Zt), Ml(o)), i && !d && (Tl(o), Gl(o));
  }
  if (on?.has(e))
    return on.get(e);
  if ((e.f & Hn) !== 0)
    throw e.v;
  return e.v;
}
function Gl(e) {
  if (e.f |= Zt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & At) !== 0 && (t.f & Zt) === 0 && (Tl(
        /** @type {Derived} */
        t
      ), Gl(
        /** @type {Derived} */
        t
      ));
}
function Vl(e) {
  if (e.v === yt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & At) !== 0 && Vl(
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
const uc = ["touchstart", "touchmove"];
function dc(e) {
  return uc.includes(e);
}
const La = Symbol("events"), Xl = /* @__PURE__ */ new Set(), Wr = /* @__PURE__ */ new Set();
function fc(e, t, a, r = {}) {
  function s(l) {
    if (r.capture || Gr.call(t, l), !l.cancelBubble)
      return wn(() => a?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ln(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function Ot(e, t, a, r, s) {
  var l = { capture: r, passive: s }, o = fc(e, t, a, l);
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
    Xl.add(e[t]);
  for (var a of Wr)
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
    Ko(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || a;
      }
    });
    var v = qe, _ = ze;
    en(null), bn(null);
    try {
      for (var p, h = []; l !== null && l !== t; ) {
        try {
          var y = l[La]?.[r];
          y != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && y.call(l, e);
        } catch (k) {
          p ? h.push(k) : p = k;
        }
        if (e.cancelBubble) break;
        o++, l = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (p) {
        for (let k of h)
          queueMicrotask(() => {
            throw k;
          });
        throw p;
      }
    } finally {
      e[La] = t, delete e.currentTarget, en(v), bn(_);
    }
  }
}
const vc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function hc(e) {
  return (
    /** @type {string} */
    vc?.createHTML(e) ?? e
  );
}
function Jl(e) {
  var t = tc("template");
  return t.innerHTML = hc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ma(e, t) {
  var a = (
    /** @type {Effect} */
    ze
  );
  a.nodes === null && (a.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var a = (t & _l) !== 0, r = (t & Si) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Jl(l ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Sn(s)));
    var o = (
      /** @type {TemplateNode} */
      r || Ol ? document.importNode(s, !0) : s.cloneNode(!0)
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
function pc(e, t, a = "svg") {
  var r = !e.startsWith("<!>"), s = (t & _l) !== 0, l = `<${a}>${r ? e : "<!>" + e}</${a}>`, o;
  return () => {
    if (!o) {
      var c = (
        /** @type {DocumentFragment} */
        Jl(l)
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
      ), _ = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ma(v, _);
    } else
      Ma(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Ql(e, t) {
  return /* @__PURE__ */ pc(e, t, "svg");
}
function gn(e = "") {
  {
    var t = Pn(e + "");
    return Ma(t, t), t;
  }
}
function An() {
  var e = document.createDocumentFragment(), t = document.createComment(""), a = Pn();
  return e.append(t, a), Ma(t, a), e;
}
function x(e, t) {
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
function gc(e, t) {
  return _c(e, t);
}
const $a = /* @__PURE__ */ new Map();
function _c(e, { target: t, anchor: a, props: r = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  $i();
  var i = void 0, d = rc(() => {
    var v = a ?? t.appendChild(Pn());
    Di(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        Xe({});
        var y = (
          /** @type {ComponentContext} */
          Nt
        );
        l && (y.c = l), s && (r.$$events = s), Vr = o, i = e(h, r) || {}, Vr = !0, Je();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), p = (h) => {
      for (var y = 0; y < h.length; y++) {
        var k = h[y];
        if (!_.has(k)) {
          _.add(k);
          var g = dc(k);
          for (const F of [t, document]) {
            var w = $a.get(F);
            w === void 0 && (w = /* @__PURE__ */ new Map(), $a.set(F, w));
            var E = w.get(k);
            E === void 0 ? (F.addEventListener(k, Gr, { passive: g }), w.set(k, 1)) : w.set(k, E + 1);
          }
        }
      }
    };
    return p(br(Xl)), Wr.add(p), () => {
      for (var h of _)
        for (const g of [t, document]) {
          var y = (
            /** @type {Map<string, number>} */
            $a.get(g)
          ), k = (
            /** @type {number} */
            y.get(h)
          );
          --k == 0 ? (g.removeEventListener(h, Gr), y.delete(h), y.size === 0 && $a.delete(g)) : y.set(h, k);
        }
      Wr.delete(p), v !== a && v.parentNode?.removeChild(v);
    };
  });
  return bc.set(i, d), i;
}
let bc = /* @__PURE__ */ new WeakMap();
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
            ds(o, d), d.append(Pn()), this.#t.set(l, { effect: o, fragment: d });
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
      Le
    ), s = Il();
    if (a && !this.#a.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), o = Pn();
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
function U(e, t, a = !1) {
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
const mc = Symbol("NaN");
function wc(e, t, a) {
  var r = new fs(e);
  Ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    mc), r.ensure(s, a);
  });
}
function En(e, t) {
  return t;
}
function yc(e, t, a) {
  for (var r = [], s = t.length, l, o = t.length, c = 0; c < s; c++) {
    let _ = t[c];
    ta(
      _,
      () => {
        if (l) {
          if (l.pending.delete(_), l.done.add(_), l.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Xr(e, br(l.done)), p.delete(l), p.size === 0 && (e.outrogroups = null);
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
      ec(v), v.append(d), e.items.clear();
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
function Ke(e, t, a, r, s, l = null) {
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & gl) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Pn());
  }
  var v = null, _ = /* @__PURE__ */ ss(() => {
    var F = a();
    return (
      /** @type {V[]} */
      as(F) ? F : F == null ? [] : br(F)
    );
  }), p, h = /* @__PURE__ */ new Map(), y = !0;
  function k(F) {
    (E.effect.f & Ut) === 0 && (E.pending.delete(F), E.fallback = v, kc(E, p, o, t, r), v !== null && (p.length === 0 ? (v.f & pn) === 0 ? fr(v) : (v.f ^= pn, Ia(v, null, o)) : ta(v, () => {
      v = null;
    })));
  }
  function g(F) {
    E.pending.delete(F);
  }
  var w = Ja(() => {
    p = /** @type {V[]} */
    n(_);
    for (var F = p.length, C = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      Le
    ), X = Il(), te = 0; te < F; te += 1) {
      var re = p[te], D = r(re, te), j = y ? null : c.get(D);
      j ? (j.v && Sa(j.v, re), j.i && Sa(j.i, te), X && L.unskip_effect(j.e)) : (j = xc(
        c,
        y ? o : qs ??= Pn(),
        re,
        D,
        te,
        s,
        t,
        a
      ), y || (j.e.f |= pn), c.set(D, j)), C.add(D);
    }
    if (F === 0 && l && !v && (y ? v = Jt(() => l(o)) : (v = Jt(() => l(qs ??= Pn())), v.f |= pn)), F > C.size && ai(), !y)
      if (h.set(L, C), X) {
        for (const [z, q] of c)
          C.has(z) || L.skip_effect(q.e);
        L.oncommit(k), L.ondiscard(g);
      } else
        k(L);
    n(_);
  }), E = { effect: w, items: c, pending: h, outrogroups: null, fallback: v };
  y = !1;
}
function Ca(e) {
  for (; e !== null && (e.f & $t) === 0; )
    e = e.next;
  return e;
}
function kc(e, t, a, r, s) {
  var l = (r & pi) !== 0, o = t.length, c = e.items, i = Ca(e.effect.first), d, v = null, _, p = [], h = [], y, k, g, w;
  if (l)
    for (w = 0; w < o; w += 1)
      y = t[w], k = s(y, w), g = /** @type {EachItem} */
      c.get(k).e, (g.f & pn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < o; w += 1) {
    if (y = t[w], k = s(y, w), g = /** @type {EachItem} */
    c.get(k).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(g), j.done.delete(g);
    if ((g.f & qt) !== 0 && (fr(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & pn) !== 0)
      if (g.f ^= pn, g === i)
        Ia(g, null, a);
      else {
        var E = v ? v.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), qn(e, v, g), qn(e, g, E), Ia(g, E, a), v = g, p = [], h = [], i = Ca(v.next);
        continue;
      }
    if (g !== i) {
      if (d !== void 0 && d.has(g)) {
        if (p.length < h.length) {
          var F = h[0], C;
          v = F.prev;
          var L = p[0], X = p[p.length - 1];
          for (C = 0; C < p.length; C += 1)
            Ia(p[C], F, a);
          for (C = 0; C < h.length; C += 1)
            d.delete(h[C]);
          qn(e, L.prev, X.next), qn(e, v, L), qn(e, X, F), i = F, v = X, w -= 1, p = [], h = [];
        } else
          d.delete(g), Ia(g, i, a), qn(e, g.prev, g.next), qn(e, g, v === null ? e.effect.first : v.next), qn(e, v, g), v = g;
        continue;
      }
      for (p = [], h = []; i !== null && i !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(i), h.push(i), i = Ca(i.next);
      if (i === null)
        continue;
    }
    (g.f & pn) === 0 && p.push(g), v = g, i = Ca(g.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Xr(e, br(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var te = [];
    if (d !== void 0)
      for (g of d)
        (g.f & qt) === 0 && te.push(g);
    for (; i !== null; )
      (i.f & qt) === 0 && i !== e.fallback && te.push(i), i = Ca(i.next);
    var re = te.length;
    if (re > 0) {
      var D = (r & gl) !== 0 && o === 0 ? a : null;
      if (l) {
        for (w = 0; w < re; w += 1)
          te[w].nodes?.a?.measure();
        for (w = 0; w < re; w += 1)
          te[w].nodes?.a?.fix();
      }
      yc(e, te, D);
    }
  }
  l && ln(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function xc(e, t, a, r, s, l, o, c) {
  var i = (o & vi) !== 0 ? (o & gi) === 0 ? /* @__PURE__ */ Xi(a, !1, !1) : ra(a) : null, d = (o & hi) !== 0 ? ra(s) : null;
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
const Sc = () => performance.now(), Mn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Sc(),
  tasks: /* @__PURE__ */ new Set()
};
function Zl() {
  const e = Mn.now();
  Mn.tasks.forEach((t) => {
    t.c(e) || (Mn.tasks.delete(t), t.f());
  }), Mn.tasks.size !== 0 && Mn.tick(Zl);
}
function Ec(e) {
  let t;
  return Mn.tasks.size === 0 && Mn.tick(Zl), {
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
function Mc(e) {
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
    const o = Mc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Tc = (e) => e;
function hr(e, t, a, r) {
  var s = (e & yi) !== 0, l = (e & ki) !== 0, o = s && l, c = (e & xi) !== 0, i = o ? "both" : s ? "in" : "out", d, v = t.inert, _ = t.style.overflow, p, h;
  function y() {
    return wn(() => d ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var k = {
    is_global: c,
    in() {
      if (t.inert = v, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || p?.abort(), p = Jr(
        t,
        y(),
        h,
        1,
        () => {
          er(t, "introstart");
        },
        () => {
          er(t, "introend"), p?.abort(), p = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(F) {
      if (!l) {
        F?.(), d = void 0;
        return;
      }
      t.inert = !0, h = Jr(
        t,
        y(),
        p,
        0,
        () => {
          er(t, "outrostart");
        },
        () => {
          er(t, "outroend"), F?.();
        }
      );
    },
    stop: () => {
      p?.abort(), h?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ze
  );
  if ((g.nodes.t ??= []).push(k), s && Vr) {
    var w = c;
    if (!w) {
      for (var E = (
        /** @type {Effect | null} */
        g.parent
      ); E && (E.f & Kn) !== 0; )
        for (; (E = E.parent) && (E.f & Qt) === 0; )
          ;
      w = !E || (E.f & sa) !== 0;
    }
    w && Pa(() => {
      Ft(() => k.in());
    });
  }
}
function Jr(e, t, a, r, s, l) {
  var o = r === 1;
  if (Go(t)) {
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
  const { delay: d = 0, css: v, tick: _, easing: p = Tc } = t;
  var h = [];
  if (o && a === void 0 && (_ && _(0, 1), v)) {
    var y = Bs(v(0, 1));
    h.push(y, y);
  }
  var k = () => 1 - r, g = e.animate(h, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var w = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - w, F = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), C = [];
    if (F > 0) {
      var L = !1;
      if (v)
        for (var X = Math.ceil(F / 16.666666666666668), te = 0; te <= X; te += 1) {
          var re = w + E * p(te / X), D = Bs(v(re, 1 - re));
          C.push(D), L ||= D.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), k = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return w + E * p(j / F);
      }, _ && Ec(() => {
        if (g.playState !== "running") return !1;
        var j = k();
        return _(j, 1 - j), !0;
      });
    }
    g = e.animate(C, { duration: F, fill: "forwards" }), g.onfinish = () => {
      k = () => r, _?.(r, 1 - r), l();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = hn);
    },
    deactivate: () => {
      l = hn;
    },
    reset: () => {
      r === 0 && _?.(1, 0);
    },
    t: () => k()
  };
}
function dn(e, t, a) {
  Pa(() => {
    var r = Ft(() => t(e, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function $l(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = $l(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function Ac() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = $l(e)) && (r && (r += " "), r += t);
  return r;
}
function Pc(e) {
  return typeof e == "object" ? Ac(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Rc(e, t, a) {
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
function Cc(e, t) {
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
    var c = Rc(a, r, l);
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
function vt(e, t, a, r) {
  var s = (
    /** @type {any} */
    e[Hr]
  );
  if (s !== t) {
    var l = Cc(t, r);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Hr] = t;
  } else r && (Array.isArray(r) ? (Ar(e, a?.[0], r[0]), Ar(e, a?.[1], r[1], "important")) : Ar(e, a, r));
  return r;
}
function za(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!as(t))
      return Ti();
    for (var r of e.options)
      r.selected = t.includes(Ys(r));
    return;
  }
  for (r of e.options) {
    var s = Ys(r);
    if (Zi(s, t)) {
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
function Ys(e) {
  return "__value" in e ? e.__value : e.value;
}
const jc = Symbol("is custom element"), Oc = Symbol("is html"), Nc = ei ? "progress" : "PROGRESS";
function pa(e, t) {
  var a = hs(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Nc) || (e.value = t ?? "");
}
function Lc(e, t) {
  var a = hs(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Me(e, t, a, r) {
  var s = hs(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[$o] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && Ic(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function hs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[pl] ??= {
      [jc]: e.nodeName.includes("-"),
      [Oc]: e.namespaceURI === Ei
    }
  );
}
var Us = /* @__PURE__ */ new Map();
function Ic(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Us.get(t);
  if (a) return a;
  Us.set(t, a = []);
  for (var r, s = e, l = Element.prototype; l !== s; ) {
    r = Yo(s);
    for (var o in r)
      r[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && a.push(o);
    s = fl(s);
  }
  return a;
}
function eo(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Ii(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Pr(e) ? Rr(l) : l, a(l), Le !== null && r.add(Le), await vr(), l !== (l = t())) {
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
  Ft(t) == null && e.value && (a(Pr(e) ? Rr(e.value) : e.value), Le !== null && r.add(Le)), wr(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Le
      );
      if (r.has(l))
        return;
    }
    Pr(e) && s === Rr(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Pr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Rr(e) {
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
var zc = /* @__PURE__ */ new ps({
  box: "border-box"
});
function Ua(e, t, a) {
  var r = zc.observe(e, () => a(e[t]));
  Pa(() => (Ft(() => a(e[t])), r));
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
    ze
  );
  return Pa(() => {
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
function Fc(e, t, a = t) {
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
  }), Pa(s), Xa(() => {
    removeEventListener("scroll", s);
  });
}
function to(e, t) {
  Li(window, ["resize"], () => wn(() => t(window[e])));
}
function ae(e, t, a, r) {
  var s = !0, l = (a & mi) !== 0, o = (a & wi) !== 0, c = (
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
  let _;
  if (l) {
    var p = $n in e || Zo in e;
    _ = ma(e, t)?.set ?? (p && t in e ? (C) => e[t] = C : void 0);
  }
  var h, y = !1;
  l ? [h, y] = ji(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && r !== void 0 && (h = v(), _ && (ii(), _(h)));
  var k;
  if (k = () => {
    var C = (
      /** @type {V} */
      e[t]
    );
    return C === void 0 ? v() : (i = !0, C);
  }, (a & bi) === 0)
    return k;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, L) {
        return arguments.length > 0 ? ((!L || g || y) && _(L ? k() : C), C) : k();
      })
    );
  }
  var w = !1, E = ((a & _i) !== 0 ? Ka : ss)(() => (w = !1, k()));
  l && n(E);
  var F = (
    /** @type {Effect} */
    ze
  );
  return (
    /** @type {() => V} */
    (function(C, L) {
      if (arguments.length > 0) {
        const X = L ? n(E) : l ? We(C) : C;
        return b(E, X), w = !0, c !== void 0 && (c = X), C;
      }
      return Cn && w || (F.f & Ut) !== 0 ? E.v : n(E);
    })
  );
}
function tn(e) {
  Nt === null && ti(), kt(() => {
    const t = Ft(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Dc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Dc);
function qc(e) {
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
  const a = await fetch(e + qc(t));
  if (!a.ok) {
    const r = await a.json().catch(() => ({}));
    throw new Error(`${e} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  }
  return a.json();
}
async function Wn(e, t) {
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
function Ws(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const ot = {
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
  counts: (e, t) => vn("/api/triage/counts", { ...Ws(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => vn("/api/triage/files"),
  screen: (e, t = {}) => vn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => vn("/api/triage/tree", { path: e }),
  page: (e, t, a = 500) => vn("/api/triage/page", { ...Ws(e), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => vn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Wn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Wn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Wn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Wn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Wn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Wn("/api/reveal", { id: e }),
  revealOrigin: (e) => Wn("/api/reveal", { origin: e }),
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
function Bc() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, l = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Hc(e, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => e(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), e(...s);
  }, r;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function Pt(e) {
  let t = Number(e) || 0, a = 0;
  for (; t >= 1e3 && a < Gs.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gs[a]}`;
}
function De(e) {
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
}, no = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Kc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, pr = (e) => Kc[e.hint], ao = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qr = (e) => e ? Ba(e) : "No reliable date";
function Yc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Vn = (e, t, a = t + "s") => `${De(e)} ${e === 1 ? t : a}`, Zr = (e, t) => [e && Vn(e, "photo"), t && Vn(t, "video")].filter(Boolean).join(" and ");
var ha = /* @__PURE__ */ A('<li class="svelte-7wjaef"> </li>'), Uc = /* @__PURE__ */ A(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Wc = /* @__PURE__ */ A(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Gc = /* @__PURE__ */ A('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Vc = /* @__PURE__ */ A('<p class="why svelte-7wjaef"> </p>'), Xc = /* @__PURE__ */ A('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Jc = /* @__PURE__ */ A('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Qc(e, t) {
  Xe(t, !0);
  const a = /* @__PURE__ */ B(() => t.batch.summary), r = /* @__PURE__ */ B(() => Zr(n(a).photos, n(a).videos)), s = /* @__PURE__ */ B(() => Object.values(n(a).other).reduce((I, V) => I + V, 0)), l = /* @__PURE__ */ B(() => Object.keys(n(a).other).slice(0, 6).join(" "));
  var o = Jc(), c = u(o), i = u(c), d = f(c, 2), v = u(d);
  {
    var _ = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} copied into the library and checked`), [() => Pt(n(a).bytes)]), x(I, V);
    };
    U(v, (I) => {
      n(a).bytes && I(_);
    });
  }
  var p = f(v, 2);
  {
    var h = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} turned down, and remembered for next time`), [() => De(n(a).discarded)]), x(I, V);
    };
    U(p, (I) => {
      n(a).discarded && I(h);
    });
  }
  var y = f(p, 2);
  {
    var k = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} already in the library`), [() => Vn(n(a).library, "file was", "files were")]), x(I, V);
    };
    U(y, (I) => {
      n(a).library && I(k);
    });
  }
  var g = f(y, 2);
  {
    var w = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} you turned down before`), [() => Vn(n(a).turned_down, "file", "files")]), x(I, V);
    };
    U(g, (I) => {
      n(a).turned_down && I(w);
    });
  }
  var E = f(g, 2);
  {
    var F = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} of another here`), [
        () => Vn(n(a).repeats, "file was a repeat", "files were repeats")
      ]), x(I, V);
    };
    U(E, (I) => {
      n(a).repeats && I(F);
    });
  }
  var C = f(E, 2);
  {
    var L = (I) => {
      var V = ha(), W = u(V);
      O((ne) => M(W, `${ne ?? ""} (${n(l) ?? ""})`), [
        () => Vn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), x(I, V);
    };
    U(C, (I) => {
      n(s) && I(L);
    });
  }
  var X = f(d, 2);
  {
    var te = (I) => {
      var V = Uc(), W = f(u(V), 2), ne = u(W);
      O(() => M(ne, t.batch.source)), x(I, V);
    }, re = (I) => {
      var V = Wc(), W = f(u(V), 2), ne = u(W);
      O(() => M(ne, t.batch.source)), x(I, V);
    }, D = (I) => {
      var V = Xc(), W = Ne(V), ne = f(u(W)), ue = f(ne), he = u(ue), fe = f(ue), le = f(W, 2), N = u(le);
      Ke(N, 17, () => n(a).problems, (se) => se.name + se.why, (se, pe) => {
        var K = Gc(), de = u(K), xe = u(de), me = f(de, 2), ce = u(me);
        O(() => {
          M(xe, n(pe).name), M(ce, n(pe).why);
        }), x(se, K);
      });
      var oe = f(N, 2);
      {
        var $ = (se) => {
          var pe = Vc(), K = u(pe);
          O((de) => M(K, `and ${de ?? ""} more`), [
            () => De(n(a).problem_count - n(a).problems.length)
          ]), x(se, pe);
        };
        U(oe, (se) => {
          n(a).problem_count > n(a).problems.length && se($);
        });
      }
      O(
        (se) => {
          M(ne, ` ${se ?? ""} in `), M(he, t.batch.source), M(fe, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Vn(n(a).problem_count, "file")]
      ), x(I, V);
    };
    U(X, (I) => {
      n(a).complete ? I(te) : n(a).checked ? I(D, -1) : I(re, 1);
    });
  }
  var j = f(X, 2), z = u(j), q = f(z, 2);
  O(() => M(i, n(r) ? `${n(r)} added` : "Nothing new was added")), Q("click", z, function(...I) {
    t.onread?.apply(this, I);
  }), Q("click", q, function(...I) {
    t.onread?.apply(this, I);
  }), x(e, o), Je();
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
}, Zc = [
  { dark: "tint", light: "tintLight", base: Xn },
  { dark: "sheet", light: "sheetLight", base: Tn },
  { dark: "control", light: "controlLight", base: Tn },
  { dark: "ink", light: "inkLight", base: Tn },
  { dark: "tally", light: "tallyLight", base: Tn },
  { dark: "tallyInk", light: "tallyInkLight", base: Tn }
], es = /* @__PURE__ */ new Set();
let sn = { ...Tn };
function $c() {
  return sn;
}
function jr(e) {
  sn = nu(e), gs();
  for (const t of es) t(sn);
  return sn;
}
function eu(e) {
  return es.add(e), () => es.delete(e);
}
function Fa(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function tu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Tt(Fa(e.r, t.r), 0, 255),
    g: Tt(Fa(e.g, t.g), 0, 255),
    b: Tt(Fa(e.b, t.b), 0, 255),
    a: Tt(Fa(e.a, t.a), 0, 1)
  };
}
function nu(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(Tn))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = tu(t[r], s) : a[r] = Fa(t[r], s);
  return a;
}
function Gt({ r: e, g: t, b: a, a: r }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(a)}, ${ct(r, 3)})`;
}
function ct(e, t = 2) {
  const a = 10 ** t;
  return Math.round(e * a) / a;
}
function Js(e, t) {
  const a = 0.4 + Tt(e, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Tt(t, 0, 100) / 100) };
}
function Qs(e, t) {
  const a = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Tt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Tt(l ** (0.1 + Tt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const au = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ru(e, t, a) {
  const r = Tt(a.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(a.shapeRadius, s, l), c = s - o, i = l - o, d = 8, v = [];
  for (let h = 0; h <= d; h++) {
    const y = h / d * (Math.PI / 2);
    v.push([o * Math.cos(y) ** (2 / r), o * Math.sin(y) ** (2 / r)]);
  }
  const _ = [], p = (h, y, k, g) => {
    let w = Math.atan2(h, -y);
    w < 0 && (w += Math.PI * 2);
    let E = Math.atan2(g, k);
    E < 0 && (E += Math.PI * 2);
    const F = ct(Qs(E, a), 3);
    _.push(`rgba(255, 255, 255, ${F}) ${ct(w / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -l, 0, 1);
  for (const [h, y, k] of au)
    for (let g = 0; g <= d; g++) {
      const [w, E] = v[k ? d - g : g];
      p(h * (c + w), y * (i + E), h * w ** (r - 1), -y * E ** (r - 1));
    }
  return _.push(`rgba(255, 255, 255, ${ct(Qs(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function gs() {
  const e = sn, t = document.documentElement.style, a = Js(e.refFresnelRange, e.refFresnelHardness), r = Js(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${ct(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${ct(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Gt(e.tint)), t.setProperty("--glass-tint-light", Gt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Gt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Gt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Gt(e.control)), t.setProperty("--glass-ctl-light", Gt(e.controlLight)), t.setProperty("--glass-text-dark", Gt(e.ink)), t.setProperty("--glass-text-light", Gt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Gt(e.tally)), t.setProperty("--glass-tint-tally-light", Gt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Gt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Gt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${ct(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${ct(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${ct(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${ct(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${ct(e.shadowX)}px ${ct(-e.shadowY)}px ${ct(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(ct(Tt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${ct(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(ct(Math.log2(Tt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${ct(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${ct(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${ct(Tt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${ct(r.width)}px`), t.setProperty("--glass-glare-blur", `${ct(r.blur)}px`);
}
function Tt(e, t, a) {
  return e < t ? t : e > a ? a : e;
}
function su(e, t, a, r, s, l) {
  const o = Math.abs(e) - a + s, c = Math.abs(t) - r + s, i = Math.max(o, 0), d = Math.max(c, 0), v = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + v - s;
}
function lu(e, t, a) {
  const r = e / 2, s = t / 2, l = Tt(a.shapeRoundness, 2, 7), o = Math.min(a.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, a.refFactor), d = (p, h) => su(p - r, h - s, r, s, o, l), v = 256, _ = new Float32Array(v + 1);
  for (let p = 0; p <= v; p++) {
    const h = 1 - p / v, y = Math.asin(Tt(h * h, 0, 1)), k = Math.asin(Tt(Math.sin(y) / i, 0, 1));
    _[p] = Math.tan(y - k) * c;
  }
  return (p, h) => {
    const y = -d(p, h);
    if (y < 0 || y >= c) return null;
    const k = _[Math.round(y / c * v)];
    if (k === 0) return null;
    const g = 0.75, w = d(p + g, h) - d(p - g, h), E = d(p, h + g) - d(p, h - g), F = Math.hypot(w, E);
    if (F === 0) return null;
    const C = -k / F;
    return { dx: w * C, dy: E * C };
  };
}
function ou(e, t, a) {
  const r = document.createElement("canvas");
  r.width = e, r.height = t;
  const s = r.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let v = 0;
  for (let p = 0; p < t; p++)
    for (let h = 0; h < e; h++) {
      const y = a(h + 0.5, p + 0.5);
      if (!y) continue;
      const k = p * e + h;
      i[k] = y.dx, d[k] = y.dy;
      const g = Math.hypot(y.dx, y.dy);
      g > v && (v = g);
    }
  const _ = v > 0 ? 127 / v : 0;
  for (let p = 0; p < c; p++) {
    const h = p * 4;
    o[h] = 128 + Tt(Math.round(i[p] * _), -127, 127), o[h + 1] = 128 + Tt(Math.round(d[p] * _), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: r.toDataURL(), scale: v * 2 };
}
const Or = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Nr(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${ct(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
let ja = null, iu = 0;
function cu() {
  if (ja) return ja;
  const e = document.createElementNS($r, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ja = document.createElementNS($r, "defs"), e.appendChild(ja), document.body.appendChild(e), ja;
}
function fn(e) {
  const t = `glass-refract-${++iu}`, a = document.createElementNS($r, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), cu().appendChild(a);
  let r = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", sn.blurEdge ? "" : d), e.style.setProperty("--glass-post", sn.blurEdge ? d : "");
  }
  function _() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...sn, shapeRadius: Number.parseFloat(w) } : sn;
  }
  function p() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", ru(r, s, _()));
  }
  function h() {
    if (r < 2 || s < 2) return;
    const w = _(), E = ou(r, s, lu(r, s, w)), F = w.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Nr(E.scale * (1 + F), Or[0], "r") + Nr(E.scale, Or[1], "g") + Nr(E.scale * (1 - F), Or[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", v()), i = c.map((C) => sn[C]).join(" ");
  }
  function y() {
    o || (o = requestAnimationFrame(() => {
      o = 0, h();
    }));
  }
  const k = new ResizeObserver(([w]) => {
    const E = w.borderBoxSize?.[0], F = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    F.w === r && F.h === s || (r = F.w, s = F.h, p(), y());
  });
  k.observe(e);
  const g = eu(() => {
    p(), c.map((w) => sn[w]).join(" ") !== i ? y() : v();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), g(), k.disconnect(), a.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const uu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ro(e) {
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
  const l = Oa(s), o = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [i, d] = uu[e.key] ?? [];
    if (!i) return;
    const v = t.closest("[data-row]");
    if (v && i === "x") c = Oa(v)[Oa(v).indexOf(t) + d];
    else if (v) {
      const _ = Oa(v);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + d];
    else {
      const _ = [...a.querySelectorAll("[data-col]")], p = _[_.indexOf(s) + d], h = p ? Oa(p) : [];
      c = h.find((y) => y.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Oa(e) {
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
var du = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), fu = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function so(e, t) {
  Xe(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(0);
  kt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var i = fu();
  Ot("pointerdown", Dt, (v) => n(s) && !n(s).contains(v.target) && r()()), Ot("scroll", Dt, () => r()()), Ot("blur", Dt, () => r()()), Ot("keydown", Dt, (v) => (v.key === "Escape" || v.key === "Tab") && r()());
  let d;
  Ke(i, 21, a, (v) => v.label, (v, _) => {
    var p = du(), h = u(p), y = u(h);
    O(() => M(y, n(_).label)), Q("click", p, () => c(n(_))), x(v, p);
  }), mn(i, (v) => b(s, v), () => n(s)), dn(i, (v) => fn?.(v)), O(() => d = vt(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...v) {
    ro?.apply(this, v);
  }), Q("contextmenu", i, (v) => v.preventDefault()), hr(1, i, () => gr, () => ({ duration: 140 })), hr(2, i, () => gr, () => ({ duration: 90 })), x(e, i), Je();
}
at(["keydown", "contextmenu", "click"]);
var vu = /* @__PURE__ */ A('<button class="menu">Back</button>'), hu = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Lr(e, t) {
  Xe(t, !0);
  let a = ae(t, "back", 3, !0), r = /* @__PURE__ */ J(void 0);
  kt(() => n(r).showModal());
  var s = hu(), l = u(s), o = u(l), c = f(l, 2);
  vs(c, () => t.children);
  var i = f(c, 2), d = u(i);
  {
    var v = (h) => {
      var y = vu();
      Q("click", y, function(...k) {
        t.onno?.apply(this, k);
      }), x(h, y);
    };
    U(d, (h) => {
      a() && h(v);
    });
  }
  var _ = f(d, 2), p = u(_);
  dn(s, (h) => fn?.(h)), mn(s, (h) => b(r, h), () => n(r)), O(() => {
    M(o, t.title), M(p, t.yes);
  }), Ot("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", _, function(...h) {
    t.onyes?.apply(this, h);
  }), x(e, s), Je();
}
at(["keydown", "click"]);
const Gn = 236, pu = 300, _r = 6, ga = 8, lo = 12, gu = 38, Zs = 58, oo = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function _u(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: ao(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((l) => l.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function bu(e, t) {
  const a = [];
  let r = 0, s = [];
  const l = () => {
    s.length && (r = $s(a, s, r, t)), s = [];
  }, o = _u(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((v) => v.day === c), d = i.flatMap((v) => v.items.flatMap((_) => _.index ?? []));
    a.push({ day: c, top: r, height: Zs, indices: d }), r += Zs;
    for (const v of i) {
      const _ = { unit: v, items: v.items, first: !0 };
      if (_a([_], t) < Gn * 0.8) {
        l();
        let y = [], k = !0;
        for (const g of v.items)
          y.push(g), _a([{ unit: v, items: y }], t) <= Gn && (r = $s(a, [{ unit: v, items: y, first: k }], r, t), y = [], k = !1);
        y.length && (s = [{ unit: v, items: y, first: k }]), l();
        continue;
      }
      const p = _a(s, t), h = _a([...s, _], t);
      s.length && h < Gn && Gn / h > p / Gn && l(), s.push(_), _a(s, t) <= Gn && l();
    }
    l();
  }
  return { rows: a, height: r };
}
const Zn = (e) => e.unit.items.length > 1;
function io(e, t) {
  return Zn(e) || Zn(t) ? lo : _r;
}
function _a(e, t) {
  let a = t, r = 0;
  return e.forEach((s, l) => {
    a -= _r * (s.items.length - 1) + (Zn(s) ? ga * 2 : 0), l && (a -= io(e[l - 1], s));
    for (const o of s.items) r += oo(o);
  }), r ? a / r : 1 / 0;
}
function $s(e, t, a, r) {
  const s = _a(t, r), l = s <= pu ? s : Gn, o = Math.round(l), c = t.some(Zn), i = c ? t.some((h) => Zn(h) && h.first) ? gu : ga : 0, d = [], v = [];
  let _ = 0;
  t.forEach((h, y) => {
    y && (_ += io(t[y - 1], h));
    const k = Math.round(_);
    if (Zn(h) && (_ += ga), h.items.forEach((g, w) => {
      w && (_ += _r);
      const E = Math.round(_);
      _ += oo(g) * l, d.push({ index: g.index, twin: g.twin, x: E, y: i, w: Math.round(_) - E, h: o });
    }), Zn(h)) {
      _ += ga;
      const { g, size: w } = h.unit;
      v.push({ g, size: w, x: k, w: Math.round(_) - k, h: i + o + ga, label: h.first });
    }
  });
  const p = i + o + (c ? ga : 0);
  return e.push({ top: a, height: p, tiles: d, panels: v }), a + p + (c ? lo : _r);
}
function mu(e, t, a) {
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
function co(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) t.set(a.g, [...t.get(a.g) ?? [], a]);
  return t;
}
const tl = (e, t, a) => {
  const r = co(t);
  return t.filter((s) => ts[e].has(s, r, a));
};
function uo(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, l = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, c = (a >> 18 & 31) / 31, i = a >> 23, d = (r >> 3 & 63) / 63, v = (r >> 9 & 63) / 63, _ = r >> 15, p = Math.max(3, _ ? i ? 5 : 7 : r & 7), h = Math.max(3, _ ? r & 7 : i ? 5 : 7);
    let y = i ? 6 : 5, k = 0;
    const g = (q, I, V) => {
      const W = [];
      for (let ne = 0; ne < I; ne++)
        for (let ue = ne ? 0 : 1; ue * I < q * (I - ne); ue++) {
          const he = t[y + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          W.push((he / 7.5 - 1) * V);
        }
      return W;
    }, w = g(p, h, c), E = g(3, 3, d * 1.25), F = g(3, 3, v * 1.25), C = p / h, L = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), X = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), te = document.createElement("canvas");
    te.width = L, te.height = X;
    const re = te.getContext("2d"), D = re.createImageData(L, X), j = [], z = [];
    for (let q = 0, I = 0; q < X; q++)
      for (let V = 0; V < L; V++, I += 4) {
        let W = s, ne = l, ue = o;
        for (let N = 0; N < p; N++) j[N] = Math.cos(Math.PI / L * (V + 0.5) * N);
        for (let N = 0; N < h; N++) z[N] = Math.cos(Math.PI / X * (q + 0.5) * N);
        for (let N = 0, oe = 0; N < h; N++)
          for (let $ = N ? 0 : 1; $ * h < p * (h - N); $++, oe++)
            W += w[oe] * j[$] * z[N] * 2;
        for (let N = 0, oe = 0; N < 3; N++)
          for (let $ = N ? 0 : 1; $ < 3 - N; $++, oe++) {
            const se = j[$] * z[N] * 2;
            ne += E[oe] * se, ue += F[oe] * se;
          }
        const he = W - 2 / 3 * ne, fe = (3 * W - he + ue) / 2, le = fe - ue;
        D.data[I] = Math.max(0, Math.min(255, Math.round(255 * fe))), D.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * le))), D.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * he))), D.data[I + 3] = 255;
      }
    return re.putImageData(D, 0, 0), te.toDataURL();
  } catch {
    return null;
  }
}
var wu = /* @__PURE__ */ A("<span> </span>"), yu = /* @__PURE__ */ A('<span class="gone svelte-1q5l86f"> </span>'), ku = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function xu(e, t) {
  Xe(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    pr(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = ku();
  let s, l;
  var o = u(r), c = u(o), i = f(o, 2);
  Ke(i, 20, () => n(a), (h) => h, (h, y) => {
    var k = wu();
    let g;
    var w = u(k);
    O(
      (E) => {
        g = Re(k, 1, "svelte-1q5l86f", null, g, E), M(w, y);
      },
      [
        () => ({ best: y === "Best", hint: y === pr(t.shot) })
      ]
    ), x(h, k);
  });
  var d = f(i, 2);
  {
    var v = (h) => {
      var y = yu(), k = u(y);
      O(() => M(k, t.shot.old ? "Turned down before" : "Discarded")), x(h, y);
    };
    U(d, (h) => {
      t.kept || h(v);
    });
  }
  var _ = f(d, 2), p = u(_);
  O(
    (h, y) => {
      s = Re(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Me(r, "data-shot", t.shot.s), l = vt(r, "", l, h), Me(o, "aria-label", t.shot.files[0]), Me(c, "src", y), Me(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), M(p, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${uo(t.shot.th)})` : null
      }),
      () => no(t.shot)
    ]
  ), Q("contextmenu", r, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", o, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", _, function(...h) {
    t.onflip?.apply(this, h);
  }), x(e, r), Je();
}
at(["contextmenu", "click"]);
const fo = "photos.theme", vo = "dark";
function ho() {
  return document.documentElement.dataset.theme === "light" ? "light" : vo;
}
function Su() {
  const e = localStorage.getItem(fo), t = e === "dark" || e === "light" ? e : vo;
  return document.documentElement.dataset.theme = t, t;
}
function po(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(fo, e), e;
}
var Eu = /* @__PURE__ */ Ql('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Mu = /* @__PURE__ */ Ql('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Tu = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ns(e, t) {
  Xe(t, !0);
  let a = /* @__PURE__ */ J(We(ho()));
  const r = /* @__PURE__ */ B(() => n(a) === "dark" ? "White background" : "Black background");
  var s = Tu(), l = u(s), o = u(l);
  {
    var c = (d) => {
      var v = Eu();
      x(d, v);
    }, i = (d) => {
      var v = Mu();
      x(d, v);
    };
    U(o, (d) => {
      n(a) === "dark" ? d(c) : d(i, -1);
    });
  }
  O(() => {
    Me(s, "title", n(r)), Me(s, "aria-label", n(r));
  }), Q("click", s, () => b(a, po(n(a) === "dark" ? "light" : "dark"), !0)), x(e, s), Je();
}
at(["click"]);
var Au = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), Pu = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function go(e, t) {
  Xe(t, !0);
  let a = ae(t, "children", 3, void 0), r = ae(t, "wide", 3, !1), s = ae(t, "height", 15, 0);
  var l = Pu();
  let o;
  var c = u(l), i = u(c), d = u(i), v = f(i, 2), _ = u(v);
  {
    var p = (g) => {
      var w = An(), E = Ne(w);
      vs(E, a), x(g, w);
    }, h = (g) => {
      var w = Au();
      x(g, w);
    };
    U(_, (g) => {
      a() ? g(p) : g(h, -1);
    });
  }
  var y = f(v, 2), k = u(y);
  ns(k, {}), dn(c, (g) => fn?.(g)), Pa(() => Ua(c, "clientHeight", s)), O(() => o = Re(l, 1, "topbar svelte-1i8pk67", null, o, { wide: r() })), Q("click", d, () => location.assign("/")), x(e, l), Je();
}
at(["click"]);
var Ru = /* @__PURE__ */ A("<span> </span>"), Cu = /* @__PURE__ */ A('<span class="tag hint svelte-nogjv9"> </span>'), ju = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Ou = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Nu = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Lu = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Iu = /* @__PURE__ */ A('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), zu = /* @__PURE__ */ A('<link rel="preload" as="image"/>'), Fu = /* @__PURE__ */ A('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Du(e, t) {
  Xe(t, !0);
  const a = /* @__PURE__ */ B(() => t.members[t.index]), r = /* @__PURE__ */ B(() => t.members.map((ce, ve) => ({ item: ce, at: ve })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ B(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  kt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var o = Fu(), c = u(o), i = u(c), d = u(i), v = u(d), _ = f(d, 2), p = u(_), h = f(i, 2);
  {
    var y = (ce) => {
      var ve = Ru();
      let we;
      var Ae = u(ve);
      O(() => {
        we = Re(ve, 1, "tag svelte-nogjv9", null, we, { best: t.best }), M(Ae, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), x(ce, ve);
    };
    U(h, (ce) => {
      t.groupSize > 1 && ce(y);
    });
  }
  var k = f(h, 2);
  {
    var g = (ce) => {
      var ve = Cu(), we = u(ve);
      O((Ae) => M(we, Ae), [() => pr(n(a))]), x(ce, ve);
    }, w = /* @__PURE__ */ B(() => pr(n(a)));
    U(k, (ce) => {
      n(w) && ce(g);
    });
  }
  var E = f(k, 4), F = u(E), C = f(E, 2), L = f(c, 2);
  let X;
  var te = u(L), re = f(te, 2);
  let D;
  var j = u(re);
  wc(j, () => n(a).s, (ce) => {
    var ve = ju();
    O((we) => Me(ve, "src", we), [() => Xs(n(a))]), x(ce, ve);
  });
  var z = f(j, 2);
  {
    var q = (ce) => {
      var ve = Ou();
      x(ce, ve);
    };
    U(z, (ce) => {
      n(a).twin && ce(q);
    });
  }
  var I = f(re, 2);
  {
    var V = (ce) => {
      var ve = Nu(), we = u(ve), Ae = f(we, 2), Oe = u(Ae);
      O(
        (Ze) => {
          Me(we, "src", `/d/${n(a).twin.s ?? ""}.webp`), M(Oe, `Already in your library${Ze ?? ""}`);
        },
        [
          () => n(a).twin.t ? `, ${Qr(n(a).twin.t.slice(0, 10))}` : ""
        ]
      ), x(ce, ve);
    };
    U(I, (ce) => {
      n(a).twin && ce(V);
    });
  }
  var W = f(I, 2), ne = f(L, 2), ue = u(ne);
  Ke(ue, 21, () => n(r), ({ item: ce, at: ve }) => ce.s, (ce, ve) => {
    let we = () => n(ve).item, Ae = () => n(ve).at;
    var Oe = Lu();
    let Ze;
    var je = u(Oe);
    O(
      (_e) => {
        Ze = Re(Oe, 1, "small svelte-nogjv9", null, Ze, {
          now: Ae() === t.index,
          out: !t.kept[we().s],
          linked: Ae() > 0 && t.members[Ae() - 1].g === we().g
        }), Me(Oe, "aria-label", we().files[0]), Me(je, "src", _e);
      },
      [() => no(we())]
    ), Q("click", Oe, () => t.ongo(Ae() - t.index)), x(ce, Oe);
  }), mn(ue, (ce) => b(l, ce), () => n(l));
  var he = f(ue, 2), fe = u(he);
  let le;
  var N = u(fe), oe = f(fe, 2), $ = u(oe), se = f($), pe = u(se), K = f(oe, 2);
  {
    var de = (ce) => {
      var ve = Iu();
      Q("click", ve, function(...we) {
        t.onbest?.apply(this, we);
      }), x(ce, ve);
    };
    U(K, (ce) => {
      t.groupSize > 1 && ce(de);
    });
  }
  var xe = f(ne, 2);
  {
    var me = (ce) => {
      var ve = zu();
      O((we) => Me(ve, "href", we), [() => Xs(n(s))]), x(ce, ve);
    };
    U(xe, (ce) => {
      n(s) && ce(me);
    });
  }
  O(
    (ce, ve, we, Ae) => {
      Me(o, "aria-label", n(a).files[0]), M(v, ce), M(p, `${ve ?? ""}${we ?? ""} · ${Ae ?? ""}`), M(F, `${t.index + 1} of ${t.members.length ?? ""}`), X = Re(L, 1, "stage svelte-nogjv9", null, X, { pair: n(a).twin }), te.disabled = t.index === 0, D = Re(re, 1, "svelte-nogjv9", null, D, { out: !t.kept[n(a).s] }), W.disabled = !n(s), le = Re(fe, 1, "state svelte-nogjv9", null, le, { gone: !t.kept[n(a).s] }), M(N, t.kept[n(a).s] ? "Keeping" : "Discarded"), M($, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), M(pe, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Qr(ao(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Pt(n(a).bytes)
    ]
  ), Q("click", C, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", te, () => t.ongo(-1)), Q("click", W, () => t.ongo(1)), Q("click", oe, function(...ce) {
    t.onflip?.apply(this, ce);
  }), x(e, o), Je();
}
at(["click"]);
var qu = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Bu = /* @__PURE__ */ A('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Hu = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Ku = /* @__PURE__ */ A('<div class="panel svelte-1bn1j5r"><!></div>'), Yu = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Uu = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Wu = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gu = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Vu = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Xu = /* @__PURE__ */ A('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Ju = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qu = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Zu = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), $u = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl>'), ed = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function td(e, t) {
  Xe(t, !0);
  let a = ae(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(We({})), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), v = /* @__PURE__ */ J(0), _ = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), p = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), y = /* @__PURE__ */ J([]), k = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ J(0), w = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), F = /* @__PURE__ */ J(56);
  const C = /* @__PURE__ */ B(() => co(n(s))), L = /* @__PURE__ */ B(() => new Set([...n(C).values()].filter((S) => S.length > 1).map((S) => el(S).s))), X = /* @__PURE__ */ B(() => bu(n(d), n(g))), te = /* @__PURE__ */ B(() => n(X).rows.filter((S) => S.top + S.height > n(w) - r && S.top < n(w) + n(E) + r)), re = /* @__PURE__ */ B(() => {
    const S = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const P of n(s))
      n(l)[P.s] ? (S.keeping += 1, S.bytes += P.bytes, P.k === "video" && (S.videos += 1)) : P.old || (S.discarding += 1);
    return S;
  }), D = /* @__PURE__ */ B(() => Zr(n(re).keeping - n(re).videos, n(re).videos)), j = /* @__PURE__ */ B(() => Object.keys(ts).map((S) => [S, tl(S, n(s), n(l)).length]));
  async function z() {
    try {
      b(s, (await Xt.shots()).shots), b(l, Object.fromEntries(n(s).map((S) => [S.s, S.keep])), !0), q(n(i)), b(o, !0);
    } catch (S) {
      b(c, S.message, !0);
    }
  }
  tn(z);
  function q(S) {
    b(i, S, !0), b(d, tl(S, n(s), n(l))), b(v, 0), b(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function V(S) {
    for (const [P, H] of S) n(l)[P] = H;
    I = I.then(async () => {
      try {
        for (const P of [!0, !1]) {
          const H = S.filter((ee) => ee[1] === P).map((ee) => ee[0]);
          H.length && await Xt.choose(P ? "keep" : "discard", H);
        }
        b(c, "");
      } catch (P) {
        await z(), b(c, `That was not saved. ${P.message}`);
      }
    });
  }
  function W(S) {
    const P = S.filter(([H, ee]) => n(l)[H.s] !== ee).map(([H, ee]) => [H.s, ee]);
    return P.length ? (b(y, [
      ...n(y),
      P.map(([H, ee]) => [H, !ee])
    ]), V(P), !0) : !1;
  }
  function ne() {
    const S = n(y).at(-1);
    if (!S) return;
    b(y, n(y).slice(0, -1)), V(S);
    const P = n(d).findIndex((H) => H.s === S[0][0]);
    P >= 0 && le(P);
  }
  const ue = (S, P) => W(n(C).get(S).map((H) => [H, P]));
  function he(S) {
    const P = el(n(C).get(S));
    W(n(C).get(S).map((H) => [H, H === P]));
  }
  function fe(S) {
    const P = [
      { label: "Open", run: () => b(p, !0) },
      {
        label: n(l)[S.s] ? "Discard" : "Keep",
        run: () => W([[S, !n(l)[S.s]]])
      }
    ];
    return n(C).get(S.g).length < 2 ? P : [
      ...P,
      {
        label: "Keep only the best alike",
        run: () => he(S.g)
      },
      { label: "Keep all alike", run: () => ue(S.g, !0) },
      { label: "Discard all alike", run: () => ue(S.g, !1) }
    ];
  }
  async function le(S) {
    b(v, Math.min(Math.max(S, 0), n(d).length - 1), !0), b(_, !0), await vr();
    const P = n(X).rows.find((ee) => ee.tiles?.some((Se) => Se.index === n(v)));
    if (!P) return;
    const H = n(F) + 30;
    P.top < scrollY ? scrollTo({ top: P.top - 12 }) : P.top + P.height + H > scrollY + innerHeight - 90 && scrollTo({ top: P.top + P.height + H - innerHeight + 90 });
  }
  function N(S) {
    if (n(h) || n(k) || !n(d).length || S.altKey || S.metaKey) return;
    const P = S.key.length === 1 ? S.key.toLowerCase() : S.key, H = n(d)[n(v)];
    if (S.ctrlKey) {
      if (P !== "z") return;
      ne();
    } else if (P.startsWith("Arrow")) {
      if (n(p) && (P === "ArrowUp" || P === "ArrowDown")) return;
      !n(_) && !n(p) ? le($()) : le(mu(n(X).rows, n(v), P));
    } else if (P === "Enter" || P === " ") {
      if (S.target.closest?.("button, a") && !n(p)) return;
      b(p, !n(p)), b(_, !0);
    } else if (P === "Escape") b(p, !1);
    else if (P === "?") b(h, "keys");
    else if (P === "u") ne();
    else if (P === "a") ue(H.g, !0);
    else if (P === "b") he(H.g);
    else if (P === "k") W([[H, !0]]);
    else if ((P === "x" || P === "Delete") && S.shiftKey) ue(H.g, !1);
    else if (P === "x" || P === "Delete") {
      const ee = n(l)[H.s];
      W([[H, !ee]]), ee && n(p) && le(n(v) + 1);
    } else return;
    S.preventDefault();
  }
  function oe(S) {
    const P = S.filter((H) => n(d)[H].k === "video").length;
    return Zr(S.length - P, P);
  }
  function $() {
    return n(X).rows.find((P) => P.tiles?.some((H) => H.index !== void 0) && P.top >= scrollY)?.tiles.find((P) => P.index !== void 0).index ?? 0;
  }
  const se = (S) => {
    const P = n(C).get(S.g).some((H) => H.twin);
    return S.size === 1 ? "Like one you have" : `${S.size} alike${P ? ", and like one you have" : ""}`;
  };
  var pe = ed();
  Ot("keydown", Dt, N);
  var K = Ne(pe);
  go(K, {
    wide: !0,
    get height() {
      return n(F);
    },
    set height(S) {
      b(F, S, !0);
    },
    children: (S, P) => {
      var H = An(), ee = Ne(H);
      Ke(ee, 17, () => n(j), ([Se, Pe]) => Se, (Se, Pe) => {
        var Fe = /* @__PURE__ */ B(() => wa(n(Pe), 2));
        let G = () => n(Fe)[0], ie = () => n(Fe)[1];
        var ke = An(), Ee = Ne(ke);
        {
          var Te = (be) => {
            var Ce = qu();
            let Ge;
            var tt = u(Ce), Ue = f(tt), He = u(Ue);
            O(
              (Ve) => {
                Ge = Re(Ce, 1, "menu", null, Ge, { on: n(i) === G() }), M(tt, `${ts[G()].label ?? ""} `), M(He, Ve);
              },
              [() => De(ie())]
            ), Q("click", Ce, () => q(G())), x(be, Ce);
          };
          U(Ee, (be) => {
            (ie() || G() === "all" || G() === n(i)) && be(Te);
          });
        }
        x(Se, ke);
      }), x(S, H);
    },
    $$slots: { default: !0 }
  });
  var de = f(K, 2);
  let xe;
  var me = u(de);
  let ce;
  Ke(me, 21, () => n(te), (S) => S.top, (S, P) => {
    var H = An(), ee = Ne(H);
    {
      var Se = (Fe) => {
        var G = Uu();
        let ie;
        var ke = u(G);
        Ke(ke, 17, () => n(P).panels, (Te) => Te.x, (Te, be) => {
          var Ce = Ku();
          let Ge;
          var tt = u(Ce);
          {
            var Ue = (He) => {
              var Ve = Hu(), it = Ne(Ve), Wt = u(it), pt = f(it, 2);
              {
                var ft = (Lt) => {
                  var Un = Bu(), la = Ne(Un), On = f(la, 2), Nn = f(On, 2);
                  Q("click", la, () => he(n(be).g)), Q("click", On, () => ue(n(be).g, !0)), Q("click", Nn, () => ue(n(be).g, !1)), x(Lt, Un);
                };
                U(pt, (Lt) => {
                  n(be).size > 1 && Lt(ft);
                });
              }
              O((Lt) => M(Wt, Lt), [() => se(n(be))]), x(He, Ve);
            };
            U(tt, (He) => {
              n(be).label && He(Ue);
            });
          }
          O(() => Ge = vt(Ce, "", Ge, {
            left: `${n(be).x ?? ""}px`,
            width: `${n(be).w ?? ""}px`,
            height: `${n(be).h ?? ""}px`
          })), x(Te, Ce);
        });
        var Ee = f(ke, 2);
        Ke(Ee, 17, () => n(P).tiles, (Te) => Te.twin ? `twin ${Te.x}` : n(d)[Te.index].s, (Te, be) => {
          var Ce = An(), Ge = Ne(Ce);
          {
            var tt = (He) => {
              var Ve = Yu();
              let it;
              var Wt = u(Ve);
              O(() => {
                it = vt(Ve, "", it, {
                  left: `${n(be).x ?? ""}px`,
                  top: `${n(be).y ?? ""}px`,
                  width: `${n(be).w ?? ""}px`,
                  height: `${n(be).h ?? ""}px`
                }), Me(Wt, "src", `/t/${n(be).twin.s ?? ""}.webp`);
              }), x(He, Ve);
            }, Ue = (He) => {
              const Ve = /* @__PURE__ */ B(() => n(d)[n(be).index]);
              {
                let it = /* @__PURE__ */ B(() => n(L).has(n(Ve).s)), Wt = /* @__PURE__ */ B(() => n(_) && n(v) === n(be).index);
                xu(He, {
                  get shot() {
                    return n(Ve);
                  },
                  get box() {
                    return n(be);
                  },
                  get kept() {
                    return n(l)[n(Ve).s];
                  },
                  get best() {
                    return n(it);
                  },
                  get focused() {
                    return n(Wt);
                  },
                  onopen: () => {
                    b(v, n(be).index, !0), b(p, !0);
                  },
                  onflip: () => W([[n(Ve), !n(l)[n(Ve).s]]]),
                  onmenu: (pt) => {
                    pt.preventDefault(), b(v, n(be).index, !0), b(k, { x: pt.clientX, y: pt.clientY, shot: n(Ve) });
                  }
                });
              }
            };
            U(Ge, (He) => {
              n(be).twin ? He(tt) : He(Ue, -1);
            });
          }
          x(Te, Ce);
        }), O(() => ie = vt(G, "", ie, {
          top: `${n(P).top ?? ""}px`,
          height: `${n(P).height ?? ""}px`
        })), x(Fe, G);
      }, Pe = (Fe) => {
        var G = Wu();
        let ie;
        var ke = u(G), Ee = f(ke), Te = u(Ee);
        O(
          (be, Ce) => {
            ie = vt(G, "", ie, { top: `${n(P).top ?? ""}px` }), M(ke, `${be ?? ""} `), M(Te, Ce);
          },
          [
            () => Qr(n(P).day),
            () => oe(n(P).indices)
          ]
        ), x(Fe, G);
      };
      U(ee, (Fe) => {
        n(P).tiles ? Fe(Se) : Fe(Pe, -1);
      });
    }
    x(S, H);
  });
  var ve = f(me, 2);
  {
    var we = (S) => {
      var P = Gu(), H = u(P);
      O(() => M(H, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(S, P);
    };
    U(ve, (S) => {
      n(o) && !n(d).length && S(we);
    });
  }
  var Ae = f(de, 2), Oe = u(Ae);
  {
    var Ze = (S) => {
      var P = Vu(), H = u(P);
      O(() => M(H, n(c) || a())), x(S, P);
    };
    U(Oe, (S) => {
      (n(c) || a()) && S(Ze);
    });
  }
  var je = f(Oe, 2), _e = u(je), ye = f(u(_e)), Be = u(ye), Ie = f(ye, 4);
  let Ye;
  var $e = u(Ie), dt = f(_e, 2), _t = f(dt, 2), bt = f(_t, 2), rt = f(bt, 2), Qe = u(rt);
  dn(je, (S) => fn?.(S));
  var et = f(Ae, 2);
  {
    var Rt = (S) => {
      {
        let P = /* @__PURE__ */ B(() => fe(n(k).shot));
        so(S, {
          get x() {
            return n(k).x;
          },
          get y() {
            return n(k).y;
          },
          get items() {
            return n(P);
          },
          onclose: () => b(k, null)
        });
      }
    };
    U(et, (S) => {
      n(k) && S(Rt);
    });
  }
  var mt = f(et, 2);
  {
    var Ct = (S) => {
      {
        let P = /* @__PURE__ */ B(() => n(L).has(n(d)[n(v)].s)), H = /* @__PURE__ */ B(() => n(C).get(n(d)[n(v)].g).length);
        Du(S, {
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
            return n(P);
          },
          get groupSize() {
            return n(H);
          },
          ongo: (ee) => le(n(v) + ee),
          onflip: () => W([
            [
              n(d)[n(v)],
              !n(l)[n(d)[n(v)].s]
            ]
          ]),
          onbest: () => he(n(d)[n(v)].g),
          onclose: () => b(p, !1)
        });
      }
    };
    U(mt, (S) => {
      n(p) && n(d)[n(v)] && S(Ct);
    });
  }
  var ht = f(mt, 2);
  {
    var m = (S) => {
      {
        let P = /* @__PURE__ */ B(() => n(D) ? `Add ${n(D)}?` : "Finish without adding any?"), H = /* @__PURE__ */ B(() => n(D) ? "Add to library" : "Finish");
        Lr(S, {
          get title() {
            return n(P);
          },
          get yes() {
            return n(H);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await I, t.onadd();
          },
          children: (ee, Se) => {
            var Pe = Xu(), Fe = u(Pe);
            {
              var G = (be) => {
                var Ce = gn();
                O((Ge) => M(Ce, `${Ge ?? ""} will be copied into the library.`), [() => Pt(n(re).bytes)]), x(be, Ce);
              };
              U(Fe, (be) => {
                n(D) && be(G);
              });
            }
            var ie = f(Fe, 2);
            {
              var ke = (be) => {
                var Ce = gn();
                O((Ge) => M(Ce, `The ${Ge ?? ""} discarded will be remembered as turned down.`), [() => De(n(re).discarding)]), x(be, Ce);
              };
              U(ie, (be) => {
                n(re).discarding && be(ke);
              });
            }
            var Ee = f(ie, 2), Te = u(Ee);
            O(() => M(Te, t.batch.source)), x(ee, Pe);
          },
          $$slots: { default: !0 }
        });
      }
    }, R = (S) => {
      Lr(S, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (P, H) => {
          var ee = Ju();
          x(P, ee);
        },
        $$slots: { default: !0 }
      });
    }, Y = (S) => {
      Lr(S, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (P, H) => {
          var ee = $u();
          Ke(
            ee,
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
            ([Se, Pe]) => Se,
            (Se, Pe) => {
              var Fe = /* @__PURE__ */ B(() => wa(Pe, 2));
              let G = () => n(Fe)[0], ie = () => n(Fe)[1];
              var ke = Zu(), Ee = Ne(ke);
              Ke(Ee, 20, () => G().split(" "), (Ce) => Ce, (Ce, Ge) => {
                var tt = Qu(), Ue = u(tt);
                O(() => M(Ue, Ge)), x(Ce, tt);
              });
              var Te = f(Ee, 2), be = u(Te);
              O(() => M(be, ie())), x(Se, ke);
            }
          ), x(P, ee);
        },
        $$slots: { default: !0 }
      });
    };
    U(ht, (S) => {
      n(h) === "add" ? S(m) : n(h) === "cancel" ? S(R, 1) : n(h) === "keys" && S(Y, 2);
    });
  }
  O(
    (S, P) => {
      xe = vt(de, "", xe, { "padding-top": `${n(F) + 30}px` }), ce = vt(me, "", ce, { height: `${n(X).height ?? ""}px` }), M(Be, S), Ye = Re(Ie, 1, "svelte-1bn1j5r", null, Ye, { some: n(re).discarding }), M($e, P), dt.disabled = !n(y).length, rt.disabled = !n(o), M(Qe, n(D) ? `Add ${n(D)}` : "Finish");
    },
    [
      () => De(n(re).keeping),
      () => De(n(re).discarding)
    ]
  ), Fc("y", () => n(w), (S) => b(w, S, !0)), to("innerHeight", (S) => b(E, S, !0)), Ua(me, "clientWidth", (S) => b(g, S)), Q("click", dt, ne), Q("click", _t, () => b(h, "keys")), Q("click", bt, () => b(h, "cancel")), Q("click", rt, () => b(h, "add")), x(e, pe), Je();
}
at(["click"]);
var nd = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), ad = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), rd = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), sd = /* @__PURE__ */ A(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function ld(e, t) {
  Xe(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(We([])), l = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
  async function i() {
    b(s, (await Xt.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  tn(() => {
    i();
    const L = setInterval(i, 4e3);
    return () => clearInterval(L);
  });
  async function d() {
    b(l, !0), b(c, "");
    try {
      b(r, (await Xt.pick()).path ?? n(r), !0);
    } catch (L) {
      b(c, L.message, !0);
    } finally {
      b(l, !1);
    }
  }
  async function v(L) {
    b(o, !0), await t.onscan(L), b(o, !1);
  }
  var _ = sd(), p = f(u(_), 4);
  Ke(
    p,
    17,
    () => n(s),
    (L) => L.path,
    (L, X) => {
      var te = nd(), re = f(u(te), 2), D = u(re), j = f(D), z = u(j), q = f(re, 2), I = u(q);
      O(
        (V) => {
          te.disabled = n(o), M(D, `${(n(X).label || "Card") ?? ""} `), M(z, n(X).path), M(I, `${V ?? ""} on it`);
        },
        [() => Pt(n(X).used)]
      ), Q("click", te, () => v(n(X).path)), x(L, te);
    },
    (L) => {
      var X = ad();
      x(L, X);
    }
  );
  var h = f(p, 2), y = u(h);
  Oi(y);
  var k = f(y, 2), g = u(k), w = f(k, 2), E = u(w), F = f(h, 2);
  {
    var C = (L) => {
      var X = rd(), te = u(X);
      O(() => M(te, n(c) || a())), x(L, X);
    };
    U(F, (L) => {
      (n(c) || a()) && L(C);
    });
  }
  O(
    (L) => {
      k.disabled = n(l), M(g, n(l) ? "Choosing…" : "Browse…"), w.disabled = L, M(E, n(o) ? "Starting…" : "Look");
    },
    [() => !n(r).trim() || n(o)]
  ), Ot("submit", h, (L) => {
    L.preventDefault(), v(n(r));
  }), eo(y, () => n(r), (L) => b(r, L)), Q("click", k, d), x(e, _), Je();
}
at(["click"]);
var od = /* @__PURE__ */ A('<p class="source mono svelte-1p70u5a"> </p>'), id = /* @__PURE__ */ A("<p>Cancelling…</p>"), cd = /* @__PURE__ */ A('<span class="figures svelte-1p70u5a"> </span>'), ud = /* @__PURE__ */ A('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), dd = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), fd = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), vd = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), hd = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), pd = /* @__PURE__ */ A('<button class="svelte-1p70u5a">Cancel this import</button>'), gd = /* @__PURE__ */ A('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), _d = /* @__PURE__ */ A('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), bd = /* @__PURE__ */ A('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function md(e, t) {
  Xe(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ B(() => t.batch?.progress ?? null), c = /* @__PURE__ */ B(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ B(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (C) => n(i) ? Pt(C) : De(C), v = /* @__PURE__ */ B(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var _ = bd(), p = u(_), h = u(p), y = u(h), k = f(h, 2);
  {
    var g = (C) => {
      var L = od(), X = u(L);
      O(() => M(X, t.batch.source)), x(C, L);
    };
    U(k, (C) => {
      t.batch && C(g);
    });
  }
  var w = f(p, 2);
  {
    var E = (C) => {
      var L = id();
      x(C, L);
    }, F = (C) => {
      var L = _d(), X = Ne(L);
      Ke(X, 22, () => n(l), (q) => q, (q, I, V) => {
        var W = dd(), ne = Ne(W);
        let ue;
        var he = u(ne), fe = u(he), le = f(he, 2), N = u(le), oe = f(le, 2);
        {
          var $ = (K) => {
            var de = cd(), xe = u(de);
            O((me, ce) => M(xe, `${me ?? ""} of ${ce ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), x(K, de);
          };
          U(oe, (K) => {
            n(V) === n(c) && n(o).total && K($);
          });
        }
        var se = f(ne, 2);
        {
          var pe = (K) => {
            var de = ud(), xe = Ne(de);
            let me;
            var ce = u(xe);
            let ve;
            var we = f(xe, 2), Ae = u(we);
            O(
              (Oe) => {
                me = Re(xe, 1, "track svelte-1p70u5a", null, me, { unknown: n(v) === null }), ve = vt(ce, "", ve, { width: `${(n(v) ?? 0.3) * 100}%` }), M(Ae, `${Oe ?? ""} `);
              },
              [() => Yc(n(o).left)]
            ), x(K, de);
          };
          U(se, (K) => {
            n(V) === n(c) && t.running && K(pe);
          });
        }
        O(() => {
          ue = Re(ne, 1, "svelte-1p70u5a", null, ue, { done: n(V) < n(c), now: n(V) === n(c) }), M(fe, n(V) < n(c) ? "✓" : ""), M(N, a[I]);
        }), x(q, W);
      });
      var te = f(X, 2);
      {
        var re = (q) => {
          var I = vd(), V = u(I), W = u(V), ne = u(W), ue = f(W), he = u(ue), fe = f(V, 2);
          Ke(fe, 17, () => r, ([le, N]) => le, (le, N) => {
            var oe = /* @__PURE__ */ B(() => wa(n(N), 2));
            let $ = () => n(oe)[0], se = () => n(oe)[1];
            var pe = An(), K = Ne(pe);
            {
              var de = (xe) => {
                var me = fd(), ce = u(me), ve = u(ce), we = f(ce), Ae = u(we);
                O(
                  (Oe) => {
                    Re(me, 1, Pc($()), "svelte-1p70u5a"), M(ve, Oe), M(Ae, se());
                  },
                  [() => De(t.batch.counts[$()] ?? 0)]
                ), x(xe, me);
              };
              U(K, (xe) => {
                (t.batch.counts[$()] || $() === "new") && xe(de);
              });
            }
            x(le, pe);
          }), O(
            (le, N) => {
              M(ne, le), M(he, `found, ${N ?? ""}`);
            },
            [
              () => De(t.batch.files),
              () => Pt(t.batch.bytes)
            ]
          ), x(q, I);
        };
        U(te, (q) => {
          t.batch && !n(s) && t.batch.files && q(re);
        });
      }
      var D = f(te, 2);
      {
        var j = (q) => {
          var I = hd(), V = f(u(I), 2);
          Q("click", V, function(...W) {
            t.onstop?.apply(this, W);
          }), x(q, I);
        }, z = (q) => {
          var I = gd(), V = Ne(I), W = u(V), ne = f(V, 2), ue = u(ne), he = f(ue, 2);
          {
            var fe = (le) => {
              var N = pd();
              Q("click", N, function(...oe) {
                t.oncancel?.apply(this, oe);
              }), x(le, N);
            };
            U(he, (le) => {
              n(s) || le(fe);
            });
          }
          O(() => M(W, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", ue, function(...le) {
            t.oncontinue?.apply(this, le);
          }), x(q, I);
        };
        U(D, (q) => {
          t.running ? q(j) : q(z, -1);
        });
      }
      x(C, L);
    };
    U(w, (C) => {
      t.running === "drop" ? C(E) : C(F, -1);
    });
  }
  O(() => M(y, n(s) ? "Adding your photos" : "Looking for new photos")), x(e, _), Je();
}
at(["click"]);
var wd = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), yd = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), kd = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function xd(e, t) {
  Xe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(We(localStorage.getItem(s)));
  const o = /* @__PURE__ */ B(() => n(a)?.batch ?? null), c = /* @__PURE__ */ B(() => !n(o) || n(o).phase === "done" && n(l) === n(o).created_at ? "start" : n(o).phase);
  async function i() {
    try {
      b(a, await Xt.status(), !0), b(r, "");
    } catch (k) {
      b(r, k.message, !0);
    }
  }
  async function d(k) {
    try {
      await k(), await i();
    } catch (g) {
      await i(), b(r, g.message, !0);
    }
  }
  tn(() => {
    document.title = "Add photos";
    let k = 0;
    const g = async () => {
      (n(a) === null || n(a).running || !n(r)) && await i(), k = setTimeout(g, n(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(k);
  });
  function v() {
    b(l, n(o).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = An(), p = Ne(_);
  {
    var h = (k) => {
      {
        let g = /* @__PURE__ */ B(() => n(a).error || n(r));
        td(k, {
          get batch() {
            return n(o);
          },
          onadd: () => d(Xt.add),
          oncancel: () => d(Xt.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, y = (k) => {
      var g = kd(), w = Ne(g);
      go(w, {});
      var E = f(w, 2), F = u(E);
      {
        var C = (D) => {
          var j = wd(), z = u(j);
          O(() => M(z, n(r) || "Loading…")), x(D, j);
        }, L = (D) => {
          var j = yd();
          x(D, j);
        }, X = (D) => {
          {
            let j = /* @__PURE__ */ B(() => n(r) || n(a).error);
            ld(D, {
              onscan: (z) => d(() => Xt.scan(z)),
              get error() {
                return n(j);
              }
            });
          }
        }, te = (D) => {
          Qc(D, {
            get batch() {
              return n(o);
            },
            onread: v
          });
        }, re = (D) => {
          {
            let j = /* @__PURE__ */ B(() => n(c) === "start" ? null : n(o)), z = /* @__PURE__ */ B(() => n(r) || n(a).error);
            md(D, {
              get batch() {
                return n(j);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(z);
              },
              onstop: () => d(Xt.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Xt.add() : Xt.scan()),
              oncancel: () => d(Xt.drop)
            });
          }
        };
        U(F, (D) => {
          n(a) === null ? D(C) : n(a).ready ? n(c) === "start" && n(a).running !== "scan" ? D(X, 2) : n(c) === "done" && !n(a).running ? D(te, 3) : D(re, -1) : D(L, 1);
        });
      }
      x(k, g);
    };
    U(p, (k) => {
      n(c) === "review" && !n(a).running ? k(h) : k(y, -1);
    });
  }
  x(e, _), Je();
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
function _o(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = Ta.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function _s(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function Sd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Ed(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function bo(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Ed(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
var Md = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Td = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Ad = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), Pd = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Rd = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Cd = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), jd = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Od(e, t) {
  Xe(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), l = ae(t, "stale", 3, !1), o = ae(t, "candidate", 3, null), c = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => a() && o() ? a().candidate_excluded_paths - a().excluded_paths : 0);
  var d = jd(), v = u(d);
  let _;
  var p = f(u(v), 2);
  {
    var h = (D) => {
      var j = Td(), z = Ne(j), q = u(z), I = u(q), V = f(q, 2), W = u(V), ne = f(V, 4), ue = u(ne), he = f(ne, 2), fe = u(he), le = f(z, 2);
      {
        var N = (oe) => {
          var $ = Md(), se = f(u($), 2), pe = u(se), K = f(se, 2), de = u(K), xe = f(K, 4), me = u(xe), ce = f(xe, 2), ve = u(ce), we = f(ce, 2), Ae = u(we);
          O(
            (Oe, Ze, je, _e, ye) => {
              M(pe, `kept ${Oe ?? ""}`), M(de, Ze), M(me, `excluded ${je ?? ""}`), M(ve, _e), M(Ae, `${n(i) >= 0 ? "+" : ""}${ye ?? ""} excluded`);
            },
            [
              () => De(a().candidate_kept_paths),
              () => Pt(a().candidate_kept_bytes),
              () => De(a().candidate_excluded_paths),
              () => Pt(a().candidate_excluded_bytes),
              () => De(n(i))
            ]
          ), x(oe, $);
        };
        U(le, (oe) => {
          o() && oe(N);
        });
      }
      O(
        (oe, $, se, pe) => {
          M(I, `kept ${oe ?? ""}`), M(W, $), M(ue, `excluded ${se ?? ""}`), M(fe, pe);
        },
        [
          () => De(a().kept_paths),
          () => Pt(a().kept_bytes),
          () => De(a().excluded_paths),
          () => Pt(a().excluded_bytes)
        ]
      ), x(D, j);
    }, y = (D) => {
      var j = Ad();
      x(D, j);
    };
    U(p, (D) => {
      a() ? D(h) : D(y, -1);
    });
  }
  var k = f(v, 2);
  let g;
  var w = u(k), E = f(u(w), 3), F = u(E), C = f(E, 2);
  {
    var L = (D) => {
      var j = Pd();
      x(D, j);
    };
    U(C, (D) => {
      l() && r() && r() !== "loading" && D(L);
    });
  }
  var X = f(w, 2);
  {
    var te = (D) => {
      var j = Rd(), z = Ne(j);
      let q;
      var I = u(z), V = u(I), W = f(I, 2), ne = u(W), ue = f(W, 4), he = u(ue), fe = f(ue, 2), le = u(fe), N = f(z, 2), oe = u(N);
      O(
        ($, se, pe, K) => {
          q = Re(z, 1, "line svelte-1vgp6n7", null, q, { outdated: l() }), M(V, `kept ${$ ?? ""}`), M(ne, se), M(he, `excluded ${pe ?? ""}`), M(le, K), M(oe, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => De(r().kept_files),
          () => Pt(r().kept_bytes),
          () => De(r().excluded_files),
          () => Pt(r().excluded_bytes)
        ]
      ), x(D, j);
    }, re = (D) => {
      var j = Cd(), z = u(j);
      O(() => M(z, r() === "loading" ? "counting…" : "not counted yet")), x(D, j);
    };
    U(X, (D) => {
      r() && r() !== "loading" ? D(te) : D(re, -1);
    });
  }
  O(() => {
    _ = Re(v, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Re(k, 1, "block svelte-1vgp6n7", null, g, { busy: r() === "loading" }), E.disabled = r() === "loading", M(F, r() === "loading" ? "counting…" : "recount");
  }), Q("click", E, function(...D) {
    t.onfiles?.apply(this, D);
  }), x(e, d), Je();
}
at(["click"]);
let al = "";
var Nd = /* @__PURE__ */ A('<span class="badge"> </span>'), Ld = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Id = /* @__PURE__ */ A('<button class="link">Clear</button>'), zd = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Fd = /* @__PURE__ */ A('<span class="n"> </span>'), Dd = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), qd = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Bd = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Hd = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Kd(e, t) {
  Xe(t, !0);
  let a = ae(t, "dimensions", 19, () => []), r = ae(t, "filters", 19, () => ({})), s = ae(t, "photos", 3, null), l = ae(t, "onfilter", 3, () => {
  }), o = ae(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ J(We(al)), d = /* @__PURE__ */ J("");
  const v = (j) => r()[j] ?? [], _ = /* @__PURE__ */ B(() => a().some((j) => v(j.name).length > 0)), p = /* @__PURE__ */ B(() => a().find((j) => j.name === n(i)) ?? a().find((j) => v(j.name).length > 0) ?? a()[0]), h = /* @__PURE__ */ B(() => n(d).trim().toLowerCase().split(/\s+/)), y = /* @__PURE__ */ B(() => (n(p)?.options ?? []).filter((j) => n(h).every((z) => j.label.toLowerCase().includes(z))));
  function k(j) {
    b(i, al = j, !0), b(d, "");
  }
  function g(j) {
    const z = v(n(p).name);
    l()(n(p).name, z.includes(j) ? z.filter((q) => q !== j) : [...z, j]);
  }
  var w = Hd(), E = Ne(w), F = u(E);
  Ke(F, 21, a, (j) => j.name, (j, z) => {
    const q = /* @__PURE__ */ B(() => v(n(z).name).length);
    var I = Ld();
    let V;
    var W = u(I), ne = u(W), ue = f(W, 2);
    {
      var he = (fe) => {
        var le = Nd(), N = u(le);
        O(() => M(N, n(q))), x(fe, le);
      };
      U(ue, (fe) => {
        n(q) && fe(he);
      });
    }
    O(() => {
      V = Re(I, 1, "item kind svelte-19tg5h7", null, V, { here: n(z) === n(p) }), Me(I, "aria-selected", n(z) === n(p)), Me(I, "data-current", n(z) === n(p)), M(ne, n(z).title);
    }), Q("click", I, () => k(n(z).name)), x(j, I);
  });
  var C = f(F, 2);
  {
    var L = (j) => {
      var z = Bd(), q = u(z), I = u(q), V = u(I), W = f(I, 2);
      {
        var ne = (N) => {
          var oe = Id();
          Q("click", oe, () => l()(n(p).name, [])), x(N, oe);
        }, ue = /* @__PURE__ */ B(() => v(n(p).name).length);
        U(W, (N) => {
          n(ue) && N(ne);
        });
      }
      var he = f(q, 2);
      {
        var fe = (N) => {
          var oe = zd();
          O(() => Me(oe, "aria-label", `Search ${n(p).title ?? ""}`)), eo(oe, () => n(d), ($) => b(d, $)), x(N, oe);
        };
        U(he, (N) => {
          n(p).options.length > c && N(fe);
        });
      }
      var le = f(he, 2);
      Ke(
        le,
        21,
        () => n(y),
        (N) => N.value,
        (N, oe) => {
          const $ = /* @__PURE__ */ B(() => v(n(p).name).includes(n(oe).value));
          var se = Dd();
          let pe;
          var K = f(u(se), 2), de = u(K), xe = f(K, 2);
          {
            var me = (ce) => {
              var ve = Fd(), we = u(ve);
              O((Ae) => M(we, Ae), [() => De(n(oe).count)]), x(ce, ve);
            };
            U(xe, (ce) => {
              n(oe).count !== null && ce(me);
            });
          }
          O(() => {
            pe = Re(se, 1, "item", null, pe, { on: n($) }), Me(se, "aria-checked", n($)), Me(se, "title", n(oe).label), M(de, n(oe).label);
          }), Q("click", se, () => g(n(oe).value)), x(N, se);
        },
        (N) => {
          var oe = qd(), $ = u(oe);
          O(() => M($, n(d) ? "No match" : "Nothing here")), x(N, oe);
        }
      ), O(() => {
        Me(z, "aria-label", n(p).title), M(V, n(p).title);
      }), x(j, z);
    };
    U(C, (j) => {
      n(p) && j(L);
    });
  }
  var X = f(E, 2), te = u(X), re = u(te), D = f(te, 2);
  O(
    (j) => {
      M(re, j), D.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${De(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", D, () => o()()), x(e, w), Je();
}
at(["click"]);
var Yd = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ir(e, t) {
  Xe(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  tn(() => {
    const c = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Yd();
  let l;
  var o = u(s);
  vs(o, () => t.children), mn(s, (c) => b(r, c), () => n(r)), dn(s, (c) => fn?.(c)), O(() => {
    Me(s, "aria-label", t.label), l = vt(s, "", l, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    ro?.apply(this, c);
  }), hr(1, s, () => gr, () => ({ duration: 180 })), hr(2, s, () => gr, () => ({ duration: 110 })), x(e, s), Je();
}
at(["keydown"]);
const mo = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], zr = { on: !0, look: bs[0].value, level: null };
function Ud(e) {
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
function Wd() {
  return Ud(localStorage.getItem(mo));
}
function rl({ on: e, look: t, level: a }) {
  const r = { on: e, look: t, level: a };
  return localStorage.setItem(mo, JSON.stringify(r)), r;
}
function Gd(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Vd = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Xd = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Jd = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Qd = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Zd = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), $d = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), ef = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function tf(e, t) {
  Xe(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), l = ae(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ B(() => a()?.levels ?? []), c = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let i = /* @__PURE__ */ J(null);
  function d(F) {
    const C = { ...t.stacking, ...F };
    r().photos > 0 ? b(i, C, !0) : l()(C);
  }
  function v(F) {
    F !== n(c) && d({ level: F === a().default ? null : F });
  }
  var _ = ef(), p = u(_), h = f(u(p), 2);
  let y;
  var k = f(p, 2);
  {
    var g = (F) => {
      var C = Zd(), L = Ne(C), X = f(u(L), 2);
      Ke(X, 21, () => bs, (z) => z.value, (z, q) => {
        var I = Vd();
        let V;
        var W = u(I), ne = f(W);
        O(() => {
          V = Re(I, 1, "look svelte-qfl0n1", null, V, { on: t.stacking.look === n(q).value }), Me(I, "aria-checked", t.stacking.look === n(q).value), Re(W, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), M(ne, ` ${n(q).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(q).value })), x(z, I);
      });
      var te = f(L, 2);
      {
        var re = (z) => {
          var q = Jd(), I = f(u(q), 2);
          Ke(I, 21, () => n(o), (V) => V.value, (V, W) => {
            var ne = Xd();
            let ue;
            var he = u(ne);
            O(() => {
              ue = Re(ne, 1, "segment svelte-qfl0n1", null, ue, { on: n(W).value === n(c) }), Me(ne, "aria-checked", n(W).value === n(c)), M(he, n(W).label);
            }), Q("click", ne, () => v(n(W).value)), x(V, ne);
          }), x(z, q);
        };
        U(te, (z) => {
          n(o).length && z(re);
        });
      }
      var D = f(te, 2);
      {
        var j = (z) => {
          var q = Qd();
          x(z, q);
        };
        U(D, (z) => {
          s() && z(j);
        });
      }
      x(F, C);
    };
    U(k, (F) => {
      t.stacking.on && F(g);
    });
  }
  var w = f(k, 2);
  {
    var E = (F) => {
      var C = $d(), L = u(C), X = u(L), te = f(L, 2), re = u(te), D = f(re, 2);
      O(
        (j) => M(X, `This clears your selection of ${j ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => De(r().photos)]
      ), Q("click", re, () => b(i, null)), Q("click", D, () => {
        const j = n(i);
        b(i, null), l()(j);
      }), x(F, C);
    };
    U(w, (F) => {
      n(i) && F(E);
    });
  }
  O(() => {
    Me(p, "aria-checked", t.stacking.on), y = Re(h, 1, "switch svelte-qfl0n1", null, y, { on: t.stacking.on });
  }), Q("click", p, () => d({ on: !t.stacking.on })), x(e, _), Je();
}
at(["click"]);
var nf = /* @__PURE__ */ A('<span class="badge"> </span>'), af = /* @__PURE__ */ A("Filters<!>", 1), rf = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), sf = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), lf = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), of = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), cf = /* @__PURE__ */ A('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), uf = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), df = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ff = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), vf = /* @__PURE__ */ A('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), hf = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), pf = /* @__PURE__ */ A('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), gf = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function _f(e, t) {
  Xe(t, !0);
  const a = (m, R = hn, Y) => {
    let S = /* @__PURE__ */ ss(() => Xo(Y?.(), !1));
    var P = rf();
    let H;
    var ee = u(P);
    {
      var Se = (G) => {
        var ie = gn();
        O(() => M(ie, n(he))), x(G, ie);
      }, Pe = (G) => {
        var ie = af(), ke = f(Ne(ie));
        {
          var Ee = (Te) => {
            var be = nf(), Ce = u(be);
            O(() => M(Ce, n(fe))), x(Te, be);
          };
          U(ke, (Te) => {
            n(fe) && Te(Ee);
          });
        }
        x(G, ie);
      }, Fe = (G) => {
        var ie = gn("Stacks");
        x(G, ie);
      };
      U(ee, (G) => {
        R() === "sort" ? G(Se) : R() === "filters" ? G(Pe, 1) : G(Fe, -1);
      });
    }
    O(() => {
      H = Re(P, 1, "menu svelte-zne36e", null, H, { open: n(j) === R(), on: n(S) }), Me(P, "aria-expanded", n(j) === R());
    }), Q("click", P, (G) => pe(R(), G)), x(m, P);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), o = ae(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ae(t, "total", 3, null), i = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), v = ae(t, "loading", 3, !1), _ = ae(t, "day", 3, null), p = ae(t, "selecting", 3, !1), h = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), y = ae(t, "onfilter", 3, () => {
  }), k = ae(t, "onsort", 3, () => {
  }), g = ae(t, "onstack", 3, () => {
  }), w = ae(t, "onclear", 3, () => {
  }), E = ae(t, "onday", 3, () => {
  }), F = ae(t, "onleaveday", 3, () => {
  }), C = ae(t, "onselecting", 3, () => {
  }), L = ae(t, "onshare", 3, () => {
  }), X = ae(t, "ondeselect", 3, () => {
  }), te = ae(t, "onstackthese", 3, null), re = ae(t, "fixing", 3, !1), D = ae(t, "ontriage", 3, () => {
  }), j = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), z = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(0), I = /* @__PURE__ */ J(null);
  const V = /* @__PURE__ */ B(() => i() ?? c()), W = /* @__PURE__ */ B(() => o().on ? d() ?? 0 : 0), ne = /* @__PURE__ */ B(() => (r()?.dimensions ?? []).filter((m) => m.options.length > 0 || s()[m.name]?.length)), ue = /* @__PURE__ */ B(() => r()?.sorts ?? []), he = /* @__PURE__ */ B(() => n(ue).find((m) => m.value === l())?.label ?? l()), fe = /* @__PURE__ */ B(() => Object.values(s()).reduce((m, R) => m + R.length, 0)), le = /* @__PURE__ */ B(() => n(ne).flatMap((m) => (s()[m.name] ?? []).map((R) => ({
    dimension: m.name,
    value: R,
    title: m.title,
    label: m.options.find((Y) => Y.value === R)?.label ?? String(R)
  }))));
  function N(m) {
    y()(m.dimension, s()[m.dimension].filter((R) => R !== m.value));
  }
  const oe = { sort: 216, filters: 540, stacks: 304 }, $ = /* @__PURE__ */ B(() => Math.min(oe[n(j)] ?? 0, n(q))), se = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(q) - n($))));
  function pe(m, R) {
    b(I, R.currentTarget, !0), b(j, n(j) === m ? "" : m, !0);
  }
  function K() {
    b(j, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function de(m) {
    m.key === "Escape" && n(j) && K();
  }
  function xe(m) {
    n(j) && !m.target.closest(".popover, [aria-haspopup]") && b(j, "");
  }
  function me(m) {
    n(j) && !m.target.closest(".popover, [aria-haspopup]") && b(j, "");
  }
  kt(() => {
    _()?.day, b(j, "");
  }), tn(() => {
    const m = new ResizeObserver(([R]) => {
      const Y = Math.round(R.borderBoxSize?.[0]?.blockSize ?? R.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Y + "px");
    });
    return m.observe(n(z)), () => {
      m.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ce = gf();
  Ot("keydown", Dt, de), Ot("pointerdown", Dt, xe), Ot("focusin", Dt, me);
  var ve = Ne(ce), we = u(ve), Ae = u(we);
  let Oe;
  var Ze = u(Ae), je = u(Ze), _e = f(Ze, 2), ye = u(_e), Be = f(_e, 2);
  {
    var Ie = (m) => {
      var R = sf(), Y = f(Ne(R), 2), S = u(Y), P = f(Y, 2), H = u(P);
      O(
        (ee) => {
          M(S, ee), M(H, n(W) === 1 ? "stack" : "stacks");
        },
        [() => De(n(W))]
      ), x(m, R);
    };
    U(Be, (m) => {
      n(W) && m(Ie);
    });
  }
  dn(Ae, (m) => fn?.(m));
  var Ye = f(we, 2), $e = u(Ye);
  let dt;
  var _t = u($e);
  {
    var bt = (m) => {
      var R = lf(), Y = Ne(R), S = u(Y), P = f(Y, 2), H = u(P), ee = f(H, 2), Se = u(ee), Pe = f(ee, 2), Fe = f(P, 2), G = u(Fe);
      a(G, () => "stacks", () => o().on);
      var ie = f(G, 2);
      ns(ie, {}), O(
        (ke, Ee, Te) => {
          Me(H, "title", ke), H.disabled = !_().previous, M(Se, Ee), Me(Pe, "title", Te), Pe.disabled = !_().next;
        },
        [
          () => _().previous ? Ba(_().previous) : "No earlier photos",
          () => Ba(_().day),
          () => _().next ? Ba(_().next) : "No later photos"
        ]
      ), Q("click", S, () => F()()), Q("click", H, () => E()(_().previous)), Q("click", Pe, () => E()(_().next)), x(m, R);
    }, rt = (m) => {
      var R = uf(), Y = Ne(R), S = u(Y);
      a(S, () => "sort");
      var P = f(S, 2);
      a(P, () => "filters", () => n(fe) > 0);
      var H = f(P, 2);
      a(H, () => "stacks", () => o().on);
      var ee = f(H, 2);
      let Se;
      var Pe = f(ee, 2);
      {
        var Fe = (Te) => {
          var be = cf(), Ce = u(be);
          Ke(Ce, 17, () => n(le), (tt) => tt.dimension + " " + tt.value, (tt, Ue) => {
            var He = of(), Ve = u(He), it = u(Ve);
            O(() => {
              Me(He, "title", `${n(Ue).title ?? ""}: ${n(Ue).label ?? ""}`), Me(He, "aria-label", `Remove ${n(Ue).title ?? ""}: ${n(Ue).label ?? ""}`), M(it, n(Ue).label);
            }), Q("click", He, () => N(n(Ue))), x(tt, He);
          });
          var Ge = f(Ce, 2);
          Q("click", Ge, () => w()()), x(Te, be);
        };
        U(Pe, (Te) => {
          n(le).length && Te(Fe);
        });
      }
      var G = f(Y, 2), ie = u(G);
      ns(ie, {});
      var ke = f(ie, 2), Ee = f(ke, 2);
      O(() => {
        Se = Re(ee, 1, "menu svelte-zne36e", null, Se, { on: p() }), Me(ee, "aria-checked", p());
      }), Q("click", ee, () => C()(!p())), Q("click", ke, () => location.assign("/add")), Q("click", Ee, () => D()()), x(m, R);
    };
    U(_t, (m) => {
      _() ? m(bt) : m(rt, -1);
    });
  }
  dn($e, (m) => fn?.(m));
  var Qe = f($e, 2);
  {
    var et = (m) => {
      Ir(m, {
        label: "Sort",
        get left() {
          return n(se);
        },
        get width() {
          return n($);
        },
        children: (R, Y) => {
          var S = ff();
          Ke(S, 21, () => n(ue), (P) => P.value, (P, H) => {
            var ee = df();
            let Se;
            var Pe = u(ee), Fe = u(Pe);
            O(() => {
              Se = Re(ee, 1, "item", null, Se, { on: n(H).value === l() }), Me(ee, "aria-checked", n(H).value === l()), Me(ee, "data-current", n(H).value === l()), M(Fe, n(H).label);
            }), Q("click", ee, () => {
              k()(n(H).value), K();
            }), x(P, ee);
          }), x(R, S);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (m) => {
      Ir(m, {
        label: "Filters",
        get left() {
          return n(se);
        },
        get width() {
          return n($);
        },
        children: (R, Y) => {
          Kd(R, {
            get dimensions() {
              return n(ne);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(V);
            },
            get onfilter() {
              return y();
            },
            get onclear() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, mt = (m) => {
      Ir(m, {
        label: "Stacks",
        get left() {
          return n(se);
        },
        get width() {
          return n($);
        },
        children: (R, Y) => {
          {
            let S = /* @__PURE__ */ B(() => r()?.stacking), P = /* @__PURE__ */ B(() => !v() && c() !== null && c() === i());
            tf(R, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(S);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(P);
              },
              get onstack() {
                return g();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    U(Qe, (m) => {
      n(j) === "sort" ? m(et) : n(j) === "filters" ? m(Rt, 1) : n(j) === "stacks" && m(mt, 2);
    });
  }
  mn(ve, (m) => b(z, m), () => n(z));
  var Ct = f(ve, 2);
  {
    var ht = (m) => {
      var R = pf(), Y = u(R), S = u(Y);
      {
        var P = (Ee) => {
          var Te = vf(), be = Ne(Te), Ce = u(be), Ge = f(be, 2), tt = u(Ge);
          O(
            (Ue) => {
              M(Ce, Ue), M(tt, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => De(h().stacks)]
          ), x(Ee, Te);
        };
        U(S, (Ee) => {
          h().stacks && Ee(P);
        });
      }
      var H = f(S, 2), ee = u(H), Se = f(H, 2), Pe = u(Se), Fe = f(Y, 2);
      {
        var G = (Ee) => {
          var Te = hf();
          O(() => Te.disabled = re()), Q("click", Te, () => te()()), x(Ee, Te);
        };
        U(Fe, (Ee) => {
          te() && Ee(G);
        });
      }
      var ie = f(Fe, 2), ke = f(ie, 2);
      dn(R, (Ee) => fn?.(Ee)), O(
        (Ee) => {
          M(ee, Ee), M(Pe, h().photos === 1 ? "photo" : "photos");
        },
        [() => De(h().photos)]
      ), Q("click", ie, () => L()()), Q("click", ke, () => X()()), x(m, R);
    };
    U(Ct, (m) => {
      h().photos && !_() && m(ht);
    });
  }
  O(
    (m) => {
      Oe = Re(Ae, 1, "glass lifts tally svelte-zne36e", null, Oe, { paired: n(W) > 0, loading: v() }), Me(Ae, "aria-busy", v()), M(je, m), M(ye, n(V) === 1 ? "photo" : "photos"), dt = Re($e, 1, "glass lifts bar svelte-zne36e", null, dt, { chipped: n(le).length > 0 });
    },
    [() => n(V) === null ? "…" : De(n(V))]
  ), Ua(Ye, "clientWidth", (m) => b(q, m)), x(e, ce), Je();
}
at(["click"]);
function bf(e) {
  const t = e.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: e.flatMap((a) => a.shas), stack: t.key };
}
function mf(e, t) {
  const a = e.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function wf(e) {
  return { action: "remove", photos: [e.s] };
}
function yf(e, t = []) {
  return { action: "reset", photos: [...e.map((a) => a.s), ...t] };
}
function kf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const rn = 4, Ha = 220, xf = 340, yr = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Sf = 3;
function wo(e, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yr[e]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, l) => s + l, 0);
}
function Wa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Ef(e, t, a, r, s, l) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 0, v = 1 / 0;
    for (; c < e.length && (i += Wa(e[c]), d += Wa(e[c]) * wo(l, e[c]), c++, v = (a - rn * (c - o - 1) + d) / i, !(v <= Ha)); )
      ;
    if (v > Ha && !r) break;
    s(o, c, Math.round(v > xf ? Ha : v)), o = c;
  }
  return o;
}
function yo(e, t, a, r) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const c = wo(r, t[o]), i = Math.round(Wa(t[o]) * (e.height - c)), d = o === e.to - 1 && l + i > a * 0.8 ? a - l : i;
    s.push({ index: o, x: l, w: d, dy: c }), l += d + rn;
  }
  return s;
}
function Mf(e, t) {
  const a = (e.m ?? []).filter((r) => r.id !== e.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function Tf(e, t, a, r) {
  const { steps: s, lean: l } = yr[e], o = Math.min(l, a * 0.1 / s.reduce((i, d) => i + d, 0));
  let c = 0;
  return s.slice(0, t).map((i, d) => {
    c += i;
    const v = 1 - 2 * c * o / a, _ = (p) => ({ y: -p - r * (1 - v) / 2, s: v });
    return { rest: _(c), open: _(c + Sf * (d + 1) / t) };
  });
}
function ll(e, t, a, r, s) {
  const l = lr(e, r.top, r.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > r.bottom || i.top + i.height < r.top))
      for (const d of yo(i, t, a, s))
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
var Af = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt=""/>'), Pf = /* @__PURE__ */ A('<span class="is svelte-5g1i2z">Cover</span>'), Rf = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Cf = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), jf = /* @__PURE__ */ A('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Of = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nf = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Lf = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function If(e, t) {
  Xe(t, !0);
  let a = ae(t, "frames", 19, () => []), r = ae(t, "cover", 3, null), s = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), i = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), v = ae(t, "fixing", 3, !1), _ = ae(t, "still", 3, !1), p = ae(t, "back", 3, !1), h = ae(t, "forward", 3, !1), y = ae(t, "onstep", 3, () => {
  }), k = ae(t, "onreveal", 3, () => {
  }), g = ae(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ J(We(document.documentElement.clientWidth)), E = /* @__PURE__ */ J(We(document.documentElement.clientHeight));
  const F = 84, C = 44, L = /* @__PURE__ */ B(() => n(w) < 640), X = /* @__PURE__ */ B(() => n(L) ? 64 : 28), te = /* @__PURE__ */ B(() => n(L) ? 12 : 72), re = /* @__PURE__ */ B(() => a().length === 1 ? "one photograph" : `${a().length} frames in this stack`), D = /* @__PURE__ */ B(() => a().findIndex((G) => G.id === r()));
  let j = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(We(/* @__PURE__ */ new Set()));
  const q = 4, I = 25, V = { x: 0, y: 0, w: 0, h: 0 }, W = /* @__PURE__ */ B(() => Math.max(0, n(w) - n(te) * 2)), ne = /* @__PURE__ */ B(() => Math.max(0, n(E) - n(X) - F)), ue = /* @__PURE__ */ B(() => n(W) > 0 && n(ne) > 0 ? N(a(), n(W), n(ne)) : a().map(() => V));
  function he(G, ie, ke) {
    const Ee = [];
    let Te = 0, be = 0;
    for (let Ce = 0; Ce < G.length; Ce++)
      be += Wa(G[Ce]), be * ke + rn * (Ce - Te) >= ie && (Ee.push({ from: Te, to: Ce + 1, sum: be }), Te = Ce + 1, be = 0);
    return Te < G.length && Ee.push({ from: Te, to: G.length, sum: be }), Ee;
  }
  function fe(G, ie, ke) {
    return G.map((Ee, Te) => {
      const be = (ie - rn * (Ee.to - Ee.from - 1)) / Ee.sum;
      return Te === G.length - 1 && be > ke ? ke : be;
    });
  }
  function le(G, ie, ke) {
    return fe(G, ie, ke).reduce((Ee, Te) => Ee + Te, 0) + rn * (G.length - 1);
  }
  function N(G, ie, ke) {
    let Ee = q, Te = Math.max(q, ke);
    for (let Ue = 0; Ue < I; Ue++) {
      const He = (Ee + Te) / 2;
      le(he(G, ie, He), ie, He) <= ke ? Ee = He : Te = He;
    }
    const be = he(G, ie, Ee), Ce = fe(be, ie, Ee), Ge = [];
    let tt = (ke - (Ce.reduce((Ue, He) => Ue + He, 0) + rn * (be.length - 1))) / 2;
    return be.forEach((Ue, He) => {
      const Ve = Ce[He], it = [];
      for (let ft = Ue.from; ft < Ue.to; ft++) it.push(Wa(G[ft]) * Ve);
      const Wt = it.reduce((ft, Lt) => ft + Lt, 0) + rn * (it.length - 1);
      let pt = (ie - Wt) / 2;
      for (const ft of it)
        Ge.push({
          x: Math.round(pt),
          y: Math.round(tt),
          w: Math.round(ft),
          h: Math.round(Ve)
        }), pt += ft + rn;
      tt += Ve + rn;
    }), Ge;
  }
  function oe(G, ie) {
    const ke = G.id === r() ? s() : l().get(G.id);
    if (!ke || !ie.w || !ie.h) return null;
    const Ee = ke.left + ke.width / 2 - (n(te) + ie.x + ie.w / 2), Te = ke.top - n(se) + ke.height / 2 - (n(X) + ie.y + ie.h / 2);
    return `translate(${Ee}px, ${Te}px) scale(${ke.width / ie.w}, ${ke.height / ie.h})`;
  }
  let $ = window.scrollY, se = /* @__PURE__ */ J(0);
  kt(() => {
    s(), $ = window.scrollY;
  });
  let pe = /* @__PURE__ */ J(null);
  kt(() => {
    const G = r();
    b(pe, null);
    const ie = setTimeout(
      async () => {
        const ke = await o()(G);
        G === r() && b(pe, ke, !0);
      },
      90
    );
    return () => clearTimeout(ie);
  });
  const K = 1600;
  let de = /* @__PURE__ */ J(!1), xe = 0;
  function me() {
    b(de, !1), clearTimeout(xe), xe = setTimeout(() => b(de, !0), K);
  }
  const ce = 220;
  let ve = /* @__PURE__ */ J(!1), we = 0;
  function Ae() {
    n(ve) || (b(se, window.scrollY - $), b(ve, !0), we = setTimeout(g(), ce));
  }
  function Oe(G, ie = !1) {
    n(ve) || y()(G, ie);
  }
  function Ze(G) {
    if (G.key === "Escape") {
      Ae();
      return;
    }
    G.key !== "ArrowLeft" && G.key !== "ArrowRight" || (G.preventDefault(), Oe(G.key === "ArrowLeft" ? -1 : 1, G.repeat));
  }
  function je(G) {
    G.target.closest(".frame, .lane, .actions") || Ae();
  }
  function _e(G) {
    n(ve) || (k()(G), Ae());
  }
  tn(() => (n(j)?.focus(), me(), () => {
    clearTimeout(xe), clearTimeout(we);
  }));
  var ye = Lf();
  Ot("keydown", Dt, Ze), Ot("pointerdown", Dt, je), Ot("pointermove", Dt, me);
  let Be;
  vt(ye, "", {}, { "--leave": "220ms" });
  var Ie = u(ye);
  let Ye;
  Ke(Ie, 23, a, (G) => G.id, (G, ie, ke) => {
    var Ee = jf();
    let Te, be;
    var Ce = u(Ee), Ge = u(Ce);
    {
      var tt = (pt) => {
        var ft = Af();
        O(() => Me(ft, "src", `/t/${n(ie).s ?? ""}.webp`)), x(pt, ft);
      }, Ue = /* @__PURE__ */ B(() => n(ke) === n(D) || l().has(n(ie).id));
      U(Ge, (pt) => {
        n(Ue) && pt(tt);
      });
    }
    var He = f(Ge, 2);
    let Ve;
    var it = f(Ce, 2);
    {
      var Wt = (pt) => {
        var ft = Cf();
        let Lt;
        var Un = u(ft);
        {
          var la = (nn) => {
            var Ln = Pf();
            x(nn, Ln);
          }, On = (nn) => {
            var Ln = Rf();
            O(() => Ln.disabled = v()), Q("click", Ln, () => d()("cover", n(ie))), x(nn, Ln);
          };
          U(Un, (nn) => {
            n(ke) === n(D) ? nn(la) : nn(On, -1);
          });
        }
        var Nn = f(Un, 2);
        O(() => {
          Lt = Re(ft, 1, "tools svelte-5g1i2z", null, Lt, { small: n(ue)[n(ke)].w < 236 }), Nn.disabled = v();
        }), Q("click", Nn, () => d()("remove", n(ie))), x(pt, ft);
      };
      U(it, (pt) => {
        a().length > 1 && i() && pt(Wt);
      });
    }
    O(
      (pt, ft, Lt) => {
        Te = Re(Ee, 1, "frame svelte-5g1i2z", null, Te, pt), be = vt(Ee, "", be, ft), Me(He, "src", `/d/${n(ie).s ?? ""}.webp`), Ve = Re(He, 1, "svelte-5g1i2z", null, Ve, Lt);
      },
      [
        () => ({
          cover: n(ke) === n(D),
          flies: n(ke) === n(D) || l().has(n(ie).id)
        }),
        () => ({
          left: `${n(ue)[n(ke)].x ?? ""}px`,
          top: `${n(ue)[n(ke)].y ?? ""}px`,
          width: `${n(ue)[n(ke)].w ?? ""}px`,
          height: `${n(ue)[n(ke)].h ?? ""}px`,
          "--flight": oe(n(ie), n(ue)[n(ke)])
        }),
        () => ({ loaded: n(z).has(n(ie).id) })
      ]
    ), Q("click", Ce, () => _e(n(ie))), Ot("load", He, () => b(z, new Set(n(z)).add(n(ie).id), !0)), x(G, Ee);
  });
  var $e = f(Ie, 2);
  let dt;
  var _t = u($e), bt = u(_t), rt = f(_t, 2);
  {
    var Qe = (G) => {
      var ie = Of(), ke = f(u(ie)), Ee = u(ke);
      O(
        (Te) => {
          ie.disabled = !n(pe)?.day, M(Ee, Te);
        },
        [() => n(pe)?.day ? De(n(pe).count) : ""]
      ), Q("click", ie, () => c()(r())), x(G, ie);
    };
    U(rt, (G) => {
      c() && G(Qe);
    });
  }
  var et = f(rt, 2), Rt = f(et, 2);
  {
    var mt = (G) => {
      var ie = Nf(), ke = u(ie);
      O(() => {
        ie.disabled = v(), M(ke, a().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", ie, () => d()("reset")), x(G, ie);
    }, Ct = /* @__PURE__ */ B(() => i() && (a().length > 1 || kf(i())));
    U(Rt, (G) => {
      n(Ct) && G(mt);
    });
  }
  var ht = f($e, 2);
  let m, R;
  var Y = u(ht);
  dn(Y, (G) => fn?.(G));
  var S = f(ht, 2);
  let P, H;
  var ee = u(S);
  dn(ee, (G) => fn?.(G));
  var Se = f(S, 2);
  let Pe;
  var Fe = u(Se);
  dn(Fe, (G) => fn?.(G)), mn(ye, (G) => b(j, G), () => n(j)), O(
    (G) => {
      Be = Re(ye, 1, "glass pane svelte-5g1i2z", null, Be, {
        resting: n(de),
        leaving: n(ve),
        still: _()
      }), Me(ye, "aria-label", n(re)), Ye = vt(Ie, "", Ye, { inset: `${n(X) ?? ""}px ${n(te) ?? ""}px 84px` }), dt = Re($e, 1, "glass actions svelte-5g1i2z", null, dt, { narrow: n(L) }), M(bt, G), m = Re(ht, 1, "lane svelte-5g1i2z", null, m, { narrow: n(L) }), R = vt(ht, "", R, {
        width: "44px",
        left: `${(n(L) ? n(te) : (n(te) - C) / 2) ?? ""}px`
      }), Y.disabled = !p(), P = Re(S, 1, "lane svelte-5g1i2z", null, P, { narrow: n(L) }), H = vt(S, "", H, {
        width: "44px",
        right: `${(n(L) ? n(te) : (n(te) - C) / 2) ?? ""}px`
      }), ee.disabled = !h(), Pe = vt(Se, "", Pe, {
        width: "44px",
        right: `${(n(L) ? n(te) : (n(te) - C) / 2) ?? ""}px`
      });
    },
    [
      () => n(pe)?.day ? Ba(n(pe).day, n(L) ? "short" : "long") : ""
    ]
  ), Q("click", et, () => _e(a()[Math.max(0, n(D))])), Q("click", Y, () => Oe(-1)), Q("click", ee, () => Oe(1)), Q("click", Fe, Ae), Ua(ye, "clientWidth", (G) => b(w, G)), Ua(ye, "clientHeight", (G) => b(E, G)), x(e, ye), Je();
}
at(["click"]);
var zf = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Ff = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Df = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), qf = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Hf(e, t) {
  Xe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    b(r, !0), b(s, null);
    try {
      b(a, await ot.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(r, !1);
    }
  }
  var o = Bf(), c = u(o), i = u(c), d = f(c, 2);
  {
    var v = (h) => {
      var y = zf(), k = u(y);
      O(() => M(k, n(s))), x(h, y);
    }, _ = (h) => {
      var y = An(), k = Ne(y);
      {
        var g = (E) => {
          var F = Ff(), C = f(u(F), 2);
          O(
            (L) => M(C, ` above are formats the header
        reader cannot measure (${L ?? ""}) or files with no
        extension.`),
            [() => n(a).formats.join(" ")]
          ), x(E, F);
        }, w = (E) => {
          var F = Df(), C = u(F), L = u(C), X = f(C, 2), te = u(X);
          O(
            (re) => {
              M(L, re), M(te, n(a).command);
            },
            [() => De(n(a).worklist)]
          ), x(E, F);
        };
        U(k, (E) => {
          n(a).worklist === 0 ? E(g) : E(w, -1);
        });
      }
      x(h, y);
    }, p = (h) => {
      var y = qf(), k = u(y);
      O(() => M(k, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), x(h, y);
    };
    U(d, (h) => {
      n(s) ? h(v) : n(a) ? h(_, 1) : h(p, -1);
    });
  }
  O(() => {
    c.disabled = n(r), M(i, n(r) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), x(e, o), Je();
}
at(["click"]);
var Kf = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Yf = /* @__PURE__ */ A('<pre class="svelte-1xjbga"> </pre>'), Uf = /* @__PURE__ */ A('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Wf = /* @__PURE__ */ A(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Gf = /* @__PURE__ */ A('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Vf = /* @__PURE__ */ A('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Xf = /* @__PURE__ */ A(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Jf = /* @__PURE__ */ A('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Qf = /* @__PURE__ */ A(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Zf(e, t) {
  Xe(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ B(() => n(a)?.state === "running"), c = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const E = await ot.rebuildStatus();
      b(a, E, !0), b(s, null), E.state === "done" && E.started_at !== n(l) && (b(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      b(s, String(E), !0);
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
    b(r, !0), b(s, null);
    try {
      b(a, await ot.rebuild(), !0);
    } catch (E) {
      b(s, String(E), !0);
    }
  }
  function v(E) {
    E.key === "Escape" && b(r, !1);
  }
  var _ = Qf();
  Ot("keydown", Dt, v);
  var p = Ne(_), h = u(p), y = u(h), k = f(h, 2), g = f(p, 2);
  {
    var w = (E) => {
      var F = Jf(), C = Ne(F), L = f(C, 2), X = u(L), te = f(u(X), 4), re = u(te), D = f(te, 2), j = f(X, 2);
      {
        var z = (fe) => {
          var le = Kf(), N = u(le);
          O(() => M(N, n(s))), x(fe, le);
        };
        U(j, (fe) => {
          n(s) && fe(z);
        });
      }
      var q = f(j, 2);
      Ke(q, 17, () => n(a)?.steps ?? [], En, (fe, le) => {
        var N = Uf();
        let oe;
        var $ = u(N), se = u($), pe = u(se);
        {
          var K = (je) => {
            var _e = gn("✓");
            x(je, _e);
          }, de = (je) => {
            var _e = gn("✕");
            x(je, _e);
          }, xe = (je) => {
            var _e = gn("·");
            x(je, _e);
          }, me = (je) => {
            var _e = gn(" ");
            x(je, _e);
          };
          U(pe, (je) => {
            n(le).state === "done" ? je(K) : n(le).state === "failed" ? je(de, 1) : n(le).state === "running" ? je(xe, 2) : je(me, -1);
          });
        }
        var ce = f(se, 2), ve = u(ce), we = f(ce, 4), Ae = u(we), Oe = f($, 2);
        {
          var Ze = (je) => {
            var _e = Yf(), ye = u(_e);
            O((Be) => M(ye, Be), [() => n(le).log.join(`
`)]), x(je, _e);
          };
          U(Oe, (je) => {
            n(le).log.length && je(Ze);
          });
        }
        O(() => {
          oe = Re(N, 1, "step svelte-1xjbga", null, oe, {
            on: n(le).state === "running",
            bad: n(le).state === "failed"
          }), M(ve, n(le).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), M(Ae, n(le).seconds === null ? "" : n(le).seconds + "s");
        }), x(fe, N);
      });
      var I = f(q, 2);
      {
        var V = (fe) => {
          var le = Wf(), N = Ne(le), oe = u(N);
          O(() => M(oe, n(a).error)), x(fe, le);
        }, W = (fe) => {
          var le = Gf();
          x(fe, le);
        }, ne = (fe) => {
          var le = Vf();
          x(fe, le);
        };
        U(I, (fe) => {
          n(a)?.state === "failed" ? fe(V) : n(a)?.state === "done" ? fe(W, 1) : n(o) && fe(ne, 2);
        });
      }
      var ue = f(I, 2);
      {
        var he = (fe) => {
          var le = Xf(), N = f(u(le), 6), oe = u(N);
          O(() => M(oe, `python -m photolib.restore_state ${n(c) ?? ""}`)), x(fe, le);
        };
        U(ue, (fe) => {
          n(c) && fe(he);
        });
      }
      O(() => M(re, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", C, () => b(r, !1)), Q("click", D, () => b(r, !1)), x(E, F);
    };
    U(g, (E) => {
      n(r) && E(w);
    });
  }
  O(() => {
    h.disabled = n(o), M(y, n(o) ? "applying…" : "Apply to grid"), k.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", h, d), Q("click", k, () => b(r, !0)), x(e, _), Je();
}
at(["click"]);
var $f = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), ol = /* @__PURE__ */ A("<option> </option>"), ev = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), tv = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), nv = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), av = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function rv(e, t) {
  Xe(t, !0);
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ B(() => a() ? l[a().column] ?? ["="] : ["="]), i = /* @__PURE__ */ B(() => !!a() && a().op !== "is null");
  function d(k, g) {
    const w = { ...a(), [k]: g };
    if (k === "column") {
      const E = l[g] ?? ["="];
      E.includes(w.op) || (w.op = E[0]), w.value = o.has(g) ? 0 : "";
    }
    k === "op" && g === "is null" && (w.value = null), k === "value" && o.has(w.column) && (w.value = Number(g) || 0), t.onedit(w);
  }
  var v = av(), _ = u(v);
  {
    var p = (k) => {
      var g = $f(), w = u(g), E = u(w), F = f(w, 2), C = u(F);
      O(() => {
        M(E, `${t.screen.title ?? ""} does not save a rule.`), M(C, t.screen.blurb);
      }), x(k, g);
    }, h = (k) => {
      var g = tv(), w = Ne(g), E = u(w);
      Ke(E, 21, () => s, En, (N, oe) => {
        var $ = ol(), se = u($), pe = {};
        O(() => {
          M(se, n(oe)), pe !== (pe = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), x(N, $);
      });
      var F;
      tr(E);
      var C = f(E, 2);
      Ke(C, 21, () => n(c), En, (N, oe) => {
        var $ = ol(), se = u($), pe = {};
        O(() => {
          M(se, n(oe)), pe !== (pe = n(oe)) && ($.value = ($.__value = n(oe)) ?? "");
        }), x(N, $);
      });
      var L;
      tr(C);
      var X = f(C, 2);
      {
        var te = (N) => {
          var oe = ev();
          O(() => pa(oe, a().value ?? "")), Q("input", oe, ($) => d("value", $.currentTarget.value)), x(N, oe);
        };
        U(X, (N) => {
          n(i) && N(te);
        });
      }
      var re = f(X, 2), D = u(re);
      D.value = D.__value = "exclude";
      var j = f(D);
      j.value = j.__value = "include";
      var z;
      tr(re);
      var q = f(re, 2), I = u(q);
      I.value = I.__value = "end";
      var V = f(I);
      V.value = V.__value = "0";
      var W;
      tr(q);
      var ne = f(q, 2), ue = u(ne), he = f(ne, 2), fe = f(w, 2), le = u(fe);
      O(
        (N, oe) => {
          F !== (F = a().column) && (E.value = (E.__value = a().column) ?? "", za(E, a().column)), L !== (L = a().op) && (C.value = (C.__value = a().op) ?? "", za(C, a().op)), z !== (z = a().decision ?? "exclude") && (re.value = (re.__value = a().decision ?? "exclude") ?? "", za(re, a().decision ?? "exclude")), W !== (W = N) && (q.value = (q.__value = N) ?? "", za(q, N)), ne.disabled = r(), M(ue, r() ? "saving…" : "Confirm"), M(le, `${oe ?? ""} → ${a().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(a().at ?? "end"),
          () => Sd(a())
        ]
      ), Q("change", E, (N) => d("column", N.currentTarget.value)), Q("change", C, (N) => d("op", N.currentTarget.value)), Q("change", re, (N) => d("decision", N.currentTarget.value)), Q("change", q, (N) => d("at", N.currentTarget.value)), Q("click", ne, function(...N) {
        t.onconfirm?.apply(this, N);
      }), Q("click", he, function(...N) {
        t.onclear?.apply(this, N);
      }), x(k, g);
    }, y = (k) => {
      var g = nv(), w = u(g);
      O(() => M(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), x(k, g);
    };
    U(_, (k) => {
      t.screen.rule === !1 ? k(p) : a() ? k(h, 1) : k(y, -1);
    });
  }
  x(e, v), Je();
}
at(["change", "input", "click"]);
var sv = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), lv = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ov = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), iv = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function cv(e, t) {
  Xe(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var l = iv(), o = u(l), c = f(u(o)), i = u(c), d = f(o, 2);
  {
    var v = (y) => {
      var k = sv();
      x(y, k);
    };
    U(d, (y) => {
      a().length === 0 && y(v);
    });
  }
  var _ = f(d, 2);
  Ke(_, 19, a, (y) => y.id, (y, k, g) => {
    var w = lv();
    let E;
    var F = u(w), C = u(F), L = u(C), X = f(C, 2), te = u(X), re = f(X, 2), D = u(re), j = f(F, 2), z = u(j), q = u(z), I = f(z, 2), V = u(I), W = f(I, 4), ne = f(W, 2), ue = f(ne, 2);
    O(
      (he, fe) => {
        E = Re(w, 1, "rule svelte-aof9c2", null, E, { exclude: n(k).decision === "exclude" }), M(L, n(g)), M(te, n(k).predicate), M(D, n(k).decision), M(q, `${he ?? ""} paths`), M(V, fe), W.disabled = s() || n(g) === 0, ne.disabled = s() || n(g) === a().length - 1, ue.disabled = s();
      },
      [
        () => De(n(k).paths),
        () => Pt(n(k).bytes)
      ]
    ), Q("click", W, () => t.onmove(n(k), n(g) - 1)), Q("click", ne, () => t.onmove(n(k), n(g) + 1)), Q("click", ue, () => t.ondelete(n(k))), x(y, w);
  });
  var p = f(_, 2);
  {
    var h = (y) => {
      var k = ov(), g = f(u(k), 2), w = u(g), E = u(w), F = f(w, 2), C = u(F);
      O(
        (L, X) => {
          M(E, `${L ?? ""} paths`), M(C, X);
        },
        [
          () => De(r().paths),
          () => Pt(r().bytes)
        ]
      ), x(y, k);
    };
    U(p, (y) => {
      r() && y(h);
    });
  }
  O(() => M(i, `${a().length ?? ""} rules · top-down, first match wins`)), x(e, l), Je();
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
function uv(e, t) {
  const a = new Map(t.map((l) => [l.key, l]));
  let r = !1;
  const s = e.map((l) => {
    const o = a.get(l.key);
    return o === void 0 || dv(l.ids, o.ids) ? l : (r = !0, o);
  });
  return r ? s : e;
}
function dv(e, t) {
  return e.length === t.length && e.every((a, r) => a === t[r]);
}
function fv(e, t) {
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
function vv(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, a) => t + a.ids.length, 0)
  };
}
function hv(e) {
  const t = Object.entries(e.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${ko(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ko(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function pv(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return hv(e) + `
` + a;
}
const cl = 2500, gv = 1, _v = 2, ul = 4, bv = 3e7, mv = 1.2, wv = 110, yv = 2200, kv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', xv = Math.max(...Object.values(yr).map((e) => e.steps.length)), xn = /* @__PURE__ */ new WeakMap();
function Sv(e) {
  return xn.get(e).photo.getBoundingClientRect();
}
function Ev(e) {
  const { cards: t } = xn.get(e), a = /* @__PURE__ */ new Map();
  for (const r of t)
    r.hidden || a.set(Number(r.dataset.id), r.getBoundingClientRect());
  return a;
}
function Mv(e, t, a) {
  const r = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = a.look ?? "plain", v = 0, _ = null, p = null, h = null, y = null, k = !1, g = !1, w = 0, E = 0, F = 0, C = a.onState || (() => {
  }), L = !0, X = 0, te = !1;
  function re(m) {
    w <= 0 || (i = Ef(r, i, w, m, (R, Y, S) => {
      s.push({ top: v, height: S, from: R, to: Y }), v += S + rn;
    }, d), j());
  }
  function D() {
    if (p === null || k || w <= 0 || i >= p) return 0;
    const m = s.length ? i / s.length : Math.max(1, w / Ha), R = s.length ? v / s.length : Ha + rn, Y = Math.round((p - i) / m * R);
    return Math.max(0, Math.min(Y, bv - v));
  }
  function j() {
    e.style.height = v + D() + "px", t.style.top = Math.max(0, v - 1) + "px";
  }
  function z() {
    return window.scrollY - e.offsetTop;
  }
  function q() {
    const m = o.pop();
    if (m) return m;
    const R = document.createElement("div");
    R.className = "tile", R.tabIndex = -1;
    const Y = document.createElement("div");
    Y.className = "tile-photo";
    const S = document.createElement("img");
    return S.decoding = "async", S.draggable = !1, S.addEventListener("load", () => R.classList.add("loaded")), S.addEventListener("error", () => R.classList.add("missing")), Y.appendChild(S), R.appendChild(Y), xn.set(R, { img: S, photo: Y, cards: [], tally: null, asked: !1 }), a.extend && a.extend(R), R;
  }
  function I(m, R) {
    const Y = xn.get(R);
    Y.img.removeAttribute("src");
    for (const S of Y.cards) S.firstChild.removeAttribute("src");
    Y.asked = !1, R.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", R.remove(), l.delete(m), o.push(R);
  }
  function V(m) {
    const R = xn.get(m);
    for (let Y = 0; Y < xv; Y++) {
      const S = document.createElement("div");
      S.className = "print";
      const P = document.createElement("img");
      P.decoding = "async", P.draggable = !1, P.fetchPriority = "low", P.addEventListener("load", () => S.classList.add("in")), S.appendChild(P), m.insertBefore(S, m.firstChild), S.style.setProperty("--deep", String(R.cards.length + 1)), R.cards.push(S);
    }
    R.tally = document.createElement("span"), R.tally.className = "tally-chip", R.tally.innerHTML = kv + "<span></span>", R.photo.appendChild(R.tally);
  }
  function W(m, R, Y, S) {
    const P = xn.get(m), H = d === "plain" ? [] : Mf(R, yr[d].steps.length);
    m.classList.toggle("stacked", H.length > 0), H.length && !P.cards.length && V(m);
    const ee = H.length ? Tf(d, H.length, Y, S) : [];
    P.cards.forEach((Se, Pe) => {
      Se.classList.remove("in"), Se.hidden = Pe >= H.length, !Se.hidden && (Se.dataset.id = String(H[Pe].id), Se.dataset.src = "/t/" + H[Pe].s + ".webp", Se.style.setProperty("--rest", ne(ee[Pe].rest)), Se.style.setProperty("--open", ne(ee[Pe].open)));
    }), P.tally && (P.tally.hidden = !H.length, P.tally.lastChild.textContent = String(R.n));
  }
  const ne = ({ y: m, s: R }) => `translateY(${m.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let ue = 0;
  function he() {
    if (clearTimeout(ue), ue = 0, d === "plain" || !L) return;
    const m = window.innerHeight, R = z() - m / 2, Y = lr(s, R, R + m * 2);
    if (Y)
      for (let S = s[Y[0]].from; S < s[Y[1]].to; S++) {
        const P = xn.get(l.get(S));
        if (!(!P || P.asked)) {
          P.asked = !0;
          for (const H of P.cards) H.hidden || (H.firstChild.src = H.dataset.src);
        }
      }
  }
  let fe = 0, le = 0;
  function N() {
    const m = performance.now(), R = Math.abs(window.scrollY - fe) / Math.max(1, m - le);
    fe = X = window.scrollY, le = m, R < mv ? he() : (clearTimeout(ue), ue = setTimeout(he, wv));
  }
  function oe(m, R, Y, S, P, H) {
    let ee = l.get(m);
    const Se = r[m];
    if (!ee) {
      ee = q(), ee.dataset.index = String(m);
      const Pe = xn.get(ee).img;
      W(ee, Se, S, P), Pe.fetchPriority = H ? "high" : "low", Pe.src = "/t/" + Se.s + ".webp", c.push(m), a.fill && a.fill(ee, Se), e.appendChild(ee), l.set(m, ee);
    }
    ee.style.width = S + "px", ee.style.height = P + "px", ee.style.transform = "translate(" + R + "px," + Y + "px)";
  }
  function $(m, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (xn.get(m).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function se() {
    F = 0;
    for (const m of c) {
      const R = l.get(m);
      R && !R.classList.contains("loaded") && $(R, r[m]);
    }
    c.length = 0;
  }
  function pe(m, R) {
    for (const Y of yo(m, r, w, d))
      oe(Y.index, Y.x, m.top + Y.dy, Y.w, m.height - Y.dy, R);
  }
  function K() {
    if (!L) return;
    const m = window.innerHeight, R = z(), Y = lr(s, R - m * gv, R + m * (1 + _v));
    if (!Y) return;
    const S = s[Y[0]].from, P = s[Y[1]].to;
    for (const [H, ee] of Array.from(l))
      (H < S || H >= P) && I(H, ee);
    for (let H = Y[0]; H <= Y[1]; H++) {
      const ee = s[H];
      pe(ee, ee.top < R + m && ee.top + ee.height > R);
    }
    c.length && !F && (F = requestAnimationFrame(se)), N();
  }
  function de() {
    return w <= 0 || !L ? !1 : v - (z() + window.innerHeight) < cl;
  }
  let xe = Promise.resolve();
  function me() {
    return g || k || (g = !0, xe = ve()), xe;
  }
  function ce(m) {
    typeof m.stacks == "number" ? (p = m.stacks, h = typeof m.total == "number" ? m.total : null, y = m.stacked ?? null) : typeof m.total == "number" && (p = m.total);
  }
  async function ve() {
    const m = E;
    C({ loading: !0, count: r.length, exhausted: k, total: p, tiles: h, stacked: y });
    try {
      do {
        const R = await a.fetchPage(_);
        if (m !== E) return;
        for (const Y of R.photos) r.push(Y);
        _ = R.next, k = _ === null, ce(R), re(k), K(), C({ loading: !0, count: r.length, exhausted: k, total: p, tiles: h, stacked: y });
      } while (!k && de());
    } catch (R) {
      m === E && C({ error: String(R) });
    } finally {
      m === E && (g = !1, C({ loading: !1, count: r.length, exhausted: k, total: p, tiles: h, stacked: y }));
    }
  }
  let we = 0;
  function Ae() {
    L && (X = window.scrollY, !we && (we = requestAnimationFrame(() => {
      we = 0, K(), ye && _t(), de() && me();
    })));
  }
  function Oe(m) {
    const R = lr(s, z(), z() + window.innerHeight), Y = [];
    if (R)
      for (const H of s.slice(R[0], R[1] + 1))
        for (let ee = H.from; ee < H.to; ee++)
          Y.push({ id: r[ee].id, at: ee, offset: H.top - z() });
    for (const [H, ee] of Array.from(l)) I(H, ee);
    s.length = 0, c.length = 0, i = 0, v = 0;
    let S = Y[0];
    if (m) {
      m();
      const H = new Map(r.flatMap((Se, Pe) => (Se.m ?? [Se]).map((Fe) => [Fe.id, Pe]))), ee = Y.filter((Se) => H.has(Se.id)).map((Se) => ({ ...Se, at: H.get(Se.id), by: Math.abs(H.get(Se.id) - Se.at) }));
      S = ee.reduce((Se, Pe) => Pe.by < Se.by ? Pe : Se, ee[0]);
    }
    re(k);
    const P = S && s.find((H) => H.to > S.at);
    P && window.scrollY > 0 && window.scrollTo(0, P.top + e.offsetTop - S.offset), K(), de() && me();
  }
  async function Ze() {
    const m = ++E;
    g = !0, C({ loading: !0 });
    const R = r.length, Y = [];
    let S = null;
    try {
      do {
        const P = await a.fetchPage(S);
        if (m !== E) return;
        Y.push(...P.photos), S = P.next, ce(P);
      } while (S !== null && Y.length < R);
      g = !1, _ = S, k = S === null, Oe(() => {
        r.length = 0;
        for (const P of Y) r.push(P);
      });
    } catch (P) {
      m === E && C({ error: String(P) });
    } finally {
      m === E && (g = !1, C({ loading: !1, count: r.length, exhausted: k, total: p, tiles: h, stacked: y }));
    }
  }
  function je() {
    if (!L) return;
    const m = e.clientWidth;
    m === w || m <= 0 || (w = m, Oe());
  }
  let _e = !1, ye = null, Be = 0, Ie = null, Ye = !1;
  function $e(m, R) {
    const Y = e.getBoundingClientRect();
    return { x: m - Y.left, y: R - Y.top };
  }
  function dt(m) {
    Ie || (Ie = document.createElement("div"), Ie.className = "marquee", e.appendChild(Ie)), Ie.hidden = !1, Ie.style.width = m.right - m.left + "px", Ie.style.height = m.bottom - m.top + "px", Ie.style.transform = "translate(" + m.left + "px," + m.top + "px)";
  }
  function _t() {
    if (!ye) return;
    const { x: m, y: R } = $e(ye.cx, ye.cy);
    if (!ye.live) {
      if (Math.abs(m - ye.ax) < ul && Math.abs(R - ye.ay) < ul) return;
      ye.live = !0, a.sweepStart(ye.index === null ? null : r[ye.index], ye.index);
    }
    const Y = {
      left: Math.min(ye.ax, m),
      right: Math.max(ye.ax, m),
      top: Math.min(ye.ay, R),
      bottom: Math.max(ye.ay, R)
    };
    dt(Y), a.sweepMove(ll(s, r, w, Y, d).map((S) => r[S]));
  }
  function bt(m) {
    if (Ye = !1, !_e || m.button !== 0 || m.shiftKey) return;
    const { x: R, y: Y } = $e(m.clientX, m.clientY), P = ll(s, r, w, { left: R, top: Y, right: R, bottom: Y }, d);
    ye = {
      ax: R,
      ay: Y,
      cx: m.clientX,
      cy: m.clientY,
      index: P.length ? P[0] : null,
      live: !1
    }, window.addEventListener("pointermove", rt), window.addEventListener("pointerup", Qe), window.addEventListener("pointercancel", Qe);
  }
  function rt(m) {
    ye && (ye.cx = m.clientX, ye.cy = m.clientY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0, _t();
    })));
  }
  function Qe(m) {
    if (!ye) return;
    window.removeEventListener("pointermove", rt), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), cancelAnimationFrame(Be), Be = 0, ye.cx = m.clientX, ye.cy = m.clientY, _t();
    const R = ye.live;
    ye = null, Ie && (Ie.hidden = !0), R && (Ye = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", bt);
  function et(m) {
    if (Ye) {
      Ye = !1;
      return;
    }
    const R = m.target.closest(".tile");
    if (!R || !e.contains(R)) return;
    const Y = Number(R.dataset.index), S = r[Y];
    S && a.activate && a.activate(S, m, R, Y);
  }
  e.addEventListener("click", et);
  function Rt(m) {
    const R = m.target.closest(".tile");
    if (!R || !a.menu) return;
    const Y = Number(R.dataset.index);
    r[Y] && a.menu(r[Y], m, R, Y);
  }
  e.addEventListener("contextmenu", Rt), window.addEventListener("scroll", Ae, { passive: !0 });
  let mt = 0;
  const Ct = new ResizeObserver(() => {
    clearTimeout(mt), mt = setTimeout(je, 100);
  });
  Ct.observe(e);
  const ht = new IntersectionObserver(
    (m) => {
      L && m.some((R) => R.isIntersecting) && me();
    },
    { rootMargin: "0px 0px " + cl + "px 0px" }
  );
  return ht.observe(t), w = e.clientWidth, me(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      E++, g = !1;
      for (const [m, R] of Array.from(l)) I(m, R);
      r.length = 0, s.length = 0, c.length = 0, i = 0, v = 0, _ = null, p = null, h = null, y = null, k = !1, e.style.height = "0px", window.scrollTo(0, 0), me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(m) {
      const R = typeof m == "number" ? m : null;
      R !== p && (p = R, j(), C({ total: p }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (a.fill)
        for (const [m, R] of l) a.fill(R, r[m]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(m) {
      m !== d && (d = m, w = e.clientWidth, Oe());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(m) {
      m !== L && (L = m, clearTimeout(ue), m && (window.scrollTo(0, X), je(), K(), te ? this.refresh() : de() && me()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return te = !L, te ? Promise.resolve() : (xe = Ze(), xe);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(m) {
      return { item: r[m], tile: l.get(m) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(m) {
      const R = (S) => S.id === m || S.m?.some((P) => P.id === m);
      let Y = 0;
      for (; ; ) {
        for (; Y < r.length; Y++) if (R(r[Y])) return Y;
        if (k) return -1;
        const S = r.length;
        if (await me(), r.length === S) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(m) {
      const R = l.get(m);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), yv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(m) {
      for (; m >= i && !k; ) {
        const P = i;
        if (await me(), i === P) break;
      }
      const R = s.find((P) => P.to > m);
      if (!R) return null;
      const Y = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + R.top - Y)), K();
      const S = l.get(m);
      return S ? { item: r[m], tile: S } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(m) {
      l.get(m)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(m) {
      _e = m;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(m, R) {
      return r.slice(Math.min(m, R), Math.max(m, R) + 1);
    },
    destroy() {
      E++, e.removeEventListener("click", et), e.removeEventListener("contextmenu", Rt), clearTimeout(ue), e.removeEventListener("pointerdown", bt), window.removeEventListener("pointermove", rt), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), window.removeEventListener("scroll", Ae), Ct.disconnect(), ht.disconnect(), clearTimeout(mt), cancelAnimationFrame(F), cancelAnimationFrame(Be), Ie?.remove();
    }
  };
}
var Tv = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function dl(e, t) {
  Xe(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "total", 3, null), s = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), o = ae(t, "active", 3, !0), c = ae(t, "excludedDirs", 19, () => []), i = ae(t, "selecting", 3, !1), d = ae(t, "selectedKeys", 19, () => []), v = ae(t, "onActivate", 3, () => {
  }), _ = ae(t, "onMenu", 3, null), p = ae(t, "onOverride", 3, async () => null), h = ae(t, "onExcludeFolder", 3, () => {
  }), y = ae(t, "onState", 3, () => {
  }), k = ae(t, "onSweepStart", 3, () => {
  }), g = ae(t, "onSweepMove", 3, () => {
  }), w = ae(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), C = null, L = "";
  const X = /* @__PURE__ */ B(() => new Set(d())), te = { null: "exclude", exclude: "include", include: "clear" };
  function re(K) {
    const de = K.toLowerCase().startsWith(Ta.toLowerCase()) ? K.slice(Ta.length + 1) : K;
    return de.length > 64 ? "…" + de.slice(-64) : de;
  }
  function D(K) {
    const de = document.createElement("div");
    de.className = "tile-path", K.appendChild(de);
    const xe = document.createElement("button");
    xe.className = "chip", xe.type = "button", K.appendChild(xe);
    const me = document.createElement("button");
    me.className = "dirchip", me.type = "button", me.textContent = "dir", K.appendChild(me);
  }
  function j(K, de) {
    const xe = K.querySelector(".tile-path");
    xe && (xe.textContent = de.p ? re(de.p) : "");
    const me = K.querySelector(".dirchip");
    if (me) {
      const ve = _o(de.p ?? ""), we = ve !== "" && _s(c(), ve);
      me.hidden = ve === "", me.disabled = we, me.dataset.state = we ? "exclude" : "none", me.title = we ? `already excluded: ${ve}` : `exclude everything under ${ve}, subfolders included — one exclude rule at the end of the order`;
    }
    const ce = K.querySelector(".chip");
    ce && (ce.dataset.state = de.o || "none", ce.textContent = de.o === "exclude" ? "drop" : de.o === "include" ? "keep" : "·", ce.title = de.o === "exclude" ? "overridden: excluded — click to keep" : de.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function z(K) {
    const de = document.createElement("span");
    de.className = "tick", K.appendChild(de);
  }
  function q(K, de) {
    K.dataset.selected = n(X).has(ms(de)) ? "on" : "off";
  }
  tn(() => (C = Mv(n(E), n(F), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: uo,
    extend: s() ? D : z,
    fill: s() ? j : q,
    look: Ft(() => l()),
    menu: _() ? (K, de, xe, me) => {
      de.preventDefault(), _()(K, xe, me, de.clientX, de.clientY);
    } : null,
    onState: (K) => y()(K),
    sweepStart: (K, de) => k()(K, de),
    sweepMove: (K) => g()(K),
    sweepEnd: () => w()(),
    activate: async (K, de, xe, me) => {
      if (de.target.closest(".dirchip")) {
        h()(K);
        return;
      }
      if (!de.target.closest(".chip")) {
        v()(K, xe, me, de.shiftKey);
        return;
      }
      const ce = te[K.o ?? "null"];
      K.o = await p()(K, ce), j(xe, K);
    }
  }), L = a(), C.setSweeping(i()), C.setActive(o()), () => C?.destroy())), kt(() => {
    C?.setSweeping(i());
  }), kt(() => {
    const K = a(), de = r(), xe = o(), me = l();
    C && (C.setActive(xe), xe && (C.setLook(me), K !== L && (L = K, C.reset()), de !== null && C.setTotal(de)));
  });
  function I(K) {
    return C?.walkTo(K);
  }
  function V() {
    return C?.refresh();
  }
  function W(K) {
    return C?.at(K);
  }
  function ne(K) {
    C?.focus(K);
  }
  async function ue(K) {
    return await C?.indexOf(K) ?? -1;
  }
  function he(K) {
    C?.flash(K);
  }
  function fe(K, de) {
    return C?.itemsBetween(K, de) ?? [];
  }
  let le = "";
  kt(() => {
    const K = c().join(`
`);
    !C || K === le || (le = K, C.refill());
  });
  let N = null;
  kt(() => {
    const K = d();
    !C || K === N || (N = K, C.refill());
  });
  var oe = {
    walkTo: I,
    refresh: V,
    tileAt: W,
    focusTile: ne,
    indexOf: ue,
    flash: he,
    itemsBetween: fe
  }, $ = Tv();
  let se;
  var pe = u($);
  return mn(pe, (K) => b(F, K), () => n(F)), mn($, (K) => b(E, K), () => n(E)), O(() => {
    se = Re($, 1, "canvas", null, se, { selecting: i(), framed: l() === "framed" }), Me($, "hidden", !o());
  }), x(e, $), Je(oe);
}
var Av = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Pv = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Rv = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Cv = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), jv = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), Ov = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nv = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Lv(e, t) {
  Xe(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), l = ae(t, "picked", 3, null), o = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function i(k) {
    return t.screen.label ? t.screen.label(k) : k.key;
  }
  const d = /* @__PURE__ */ B(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : bo(r(), t.screen.toRule(k, s()))
  ]))), v = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var p = An(), h = Ne(p);
  {
    var y = (k) => {
      var g = Nv(), w = u(g), E = u(w), F = u(E);
      {
        var C = (j) => {
          var z = Av();
          x(j, z);
        };
        U(F, (j) => {
          n(c) && j(C);
        });
      }
      var L = f(F), X = u(L), te = f(L, 3);
      {
        var re = (j) => {
          var z = Pv(), q = u(z);
          O(() => M(q, t.screen.heading[1])), x(j, z);
        };
        U(te, (j) => {
          t.screen.heading[1] && j(re);
        });
      }
      var D = f(w);
      Ke(D, 23, a, (j) => j.key, (j, z, q) => {
        const I = /* @__PURE__ */ B(() => n(d).get(n(z).key));
        var V = Ov();
        let W;
        var ne = u(V);
        {
          var ue = (ve) => {
            const we = /* @__PURE__ */ B(() => o().has(n(z).key));
            var Ae = Rv(), Oe = u(Ae);
            let Ze;
            var je = u(Oe);
            O(
              (_e) => {
                Ze = Re(Oe, 1, "tick svelte-1v3p82v", null, Ze, { on: n(we) }), Me(Oe, "aria-checked", n(we)), Me(Oe, "aria-label", `select ${_e ?? ""}`), M(je, n(we) ? "✓" : "");
              },
              [() => i(n(z))]
            ), Q("click", Oe, (_e) => {
              _e.stopPropagation(), t.oncheck(n(z), n(q), _e.shiftKey);
            }), x(ve, Ae);
          };
          U(ne, (ve) => {
            n(c) && ve(ue);
          });
        }
        var he = f(ne), fe = u(he);
        let le;
        var N = u(fe), oe = f(fe), $ = f(oe);
        {
          var se = (ve) => {
            var we = Cv();
            x(ve, we);
          };
          U($, (ve) => {
            n(z).scope === "whole inventory" && ve(se);
          });
        }
        var pe = f(he), K = u(pe), de = f(pe), xe = u(de), me = f(de);
        {
          var ce = (ve) => {
            var we = jv(), Ae = u(we);
            O(() => M(Ae, n(z).detail ?? "")), x(ve, we);
          };
          U(me, (ve) => {
            t.screen.heading[1] && ve(ce);
          });
        }
        O(
          (ve, we, Ae) => {
            W = Re(V, 1, "svelte-1v3p82v", null, W, {
              picked: l() === n(z).key,
              clickable: t.screen.sheet !== !1
            }), le = Re(fe, 1, "mark svelte-1v3p82v", null, le, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Me(fe, "title", _[n(I)] ?? ""), M(N, v[n(I)] ?? ""), M(oe, `${ve ?? ""} `), M(K, we), M(xe, Ae);
          },
          [
            () => i(n(z)),
            () => De(n(z).paths),
            () => Pt(n(z).bytes)
          ]
        ), Q("click", V, () => t.onpick(n(z))), x(j, V);
      }), O(() => M(X, t.screen.heading[0] ?? "")), x(k, g);
    };
    U(h, (k) => {
      a().length && k(y);
    });
  }
  x(e, p), Je();
}
at(["click"]);
var Iv = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), zv = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), Fv = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Dv = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), qv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Bv = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Hv = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Kv = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Yv = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function Uv(e, t) {
  Xe(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), l = ae(t, "busy", 3, !1), o = /* @__PURE__ */ J(We(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(We(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(We(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(We(/* @__PURE__ */ new Set()));
  async function v(g) {
    b(i, new Set(n(i)).add(g), !0);
    const w = await t.onload(g), E = new Map(n(o)), F = new Set(n(d));
    w ? (E.set(g, w), F.delete(g)) : F.add(g), b(o, E, !0), b(d, F, !0), b(i, new Set([...n(i)].filter((C) => C !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      b(c, new Set([...n(c)].filter((w) => w !== g)), !0);
      return;
    }
    b(c, new Set(n(c)).add(g), !0), n(o).has(g) || v(g);
  }
  let p = -1;
  kt(() => {
    const g = a();
    if (g !== p) {
      p = g, n(c).has(t.root) || b(c, new Set(n(c)).add(t.root), !0);
      for (const w of n(c)) v(w);
    }
  });
  const h = /* @__PURE__ */ B(() => {
    const g = [], w = (L, X, te, re, D, j) => {
      const z = n(o).get(L), q = n(c).has(L);
      if (g.push({
        key: L,
        name: X,
        depth: te,
        paths: re,
        bytes: D,
        deeper: j,
        expanded: q,
        here: z?.here ?? null,
        truncated: !!z?.truncated,
        loading: n(i).has(L),
        failed: n(d).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _s(r(), L)
      }), !(!q || !z))
        for (const I of z.children)
          w(I.path, I.name, te + 1, I.paths, I.bytes, I.deeper);
    }, E = n(o).get(t.root), F = E ? E.children.reduce((L, X) => L + X.paths, 0) + E.here.paths : 0, C = E ? E.children.reduce((L, X) => L + X.bytes, 0) + E.here.bytes : 0;
    return w(t.root, t.root, 0, F, C, !0), g;
  }), y = 8;
  var k = Yv();
  Ke(k, 21, () => n(h), (g) => g.key, (g, w) => {
    var E = Kv(), F = Ne(E);
    let C;
    var L = u(F);
    let X;
    var te = f(L, 2);
    {
      var re = ($) => {
        var se = Iv(), pe = u(se);
        O(() => {
          Me(se, "aria-expanded", n(w).expanded), Me(se, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), Me(se, "title", n(w).expanded ? "collapse" : "expand"), M(pe, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), Q("click", se, () => _(n(w).key)), x($, se);
      }, D = ($) => {
        var se = zv();
        x($, se);
      };
      U(te, ($) => {
        n(w).deeper ? $(re) : $(D, -1);
      });
    }
    var j = f(te, 2);
    {
      var z = ($) => {
        var se = Fv(), pe = u(se);
        O(() => M(pe, n(w).key)), x($, se);
      }, q = ($) => {
        var se = Dv(), pe = u(se);
        O(() => {
          Me(se, "title", `Show every kept file under ${n(w).key ?? ""}`), M(pe, n(w).name);
        }), Q("click", se, () => t.onpick(n(w))), x($, se);
      };
      U(j, ($) => {
        n(w).depth === 0 ? $(z) : $(q, -1);
      });
    }
    var I = f(j, 2), V = u(I), W = f(I, 2), ne = u(W), ue = f(W, 2), he = f(F, 2);
    {
      var fe = ($) => {
        var se = qv();
        let pe;
        O((K) => pe = vt(se, "", pe, K), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, y) * 11 + 18}px`
          })
        ]), x($, se);
      }, le = ($) => {
        var se = Bv();
        let pe;
        var K = u(se);
        O(
          (de, xe, me) => {
            pe = vt(se, "", pe, de), M(K, `${xe ?? ""} directly here · ${me ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, y) * 11 + 18}px`
            }),
            () => De(n(w).here.paths),
            () => Pt(n(w).here.bytes)
          ]
        ), x($, se);
      };
      U(he, ($) => {
        n(w).expanded && n(w).failed ? $(fe) : n(w).expanded && n(w).here && n(w).here.paths > 0 && $(le, 1);
      });
    }
    var N = f(he, 2);
    {
      var oe = ($) => {
        var se = Hv();
        let pe;
        O((K) => pe = vt(se, "", pe, K), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, y) * 11 + 18}px`
          })
        ]), x($, se);
      };
      U(N, ($) => {
        n(w).truncated && $(oe);
      });
    }
    O(
      ($, se, pe) => {
        C = Re(F, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), X = vt(L, "", X, $), M(V, se), M(ne, pe), ue.disabled = l() || n(w).excluded || n(w).depth === 0, Me(ue, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, y) * 11}px` }),
        () => De(n(w).paths),
        () => Pt(n(w).bytes)
      ]
    ), Q("click", ue, () => t.onexclude(n(w))), x(g, E);
  }), x(e, k), Je();
}
at(["click"]);
var Wv = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Gv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Vv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Xv = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Jv = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Qv = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Zv = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), $v = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function eh(e, t) {
  Xe(t, !0);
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
  let c = /* @__PURE__ */ J(We($c())), i = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), v = /* @__PURE__ */ J(We(ho())), _ = /* @__PURE__ */ J(We(window.innerWidth));
  const p = (q) => n(v) === "light" ? q.light : q.dark, h = (q) => q in Xn ? Xn : Tn, y = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, k = /* @__PURE__ */ B(() => JSON.stringify(n(c), null, 2));
  tn(() => {
    const q = localStorage.getItem(a);
    if (q)
      try {
        b(c, jr(JSON.parse(q)), !0);
        return;
      } catch {
      }
    gs();
  });
  function g(q) {
    b(c, jr({ ...n(c), ...q }), !0), localStorage.setItem(a, JSON.stringify(n(c))), b(d, !1);
  }
  function w(q) {
    b(c, jr(q), !0), localStorage.setItem(a, JSON.stringify(n(c))), b(d, !1);
  }
  function E(q) {
    g({ [q]: h(q)[q] });
  }
  function F() {
    b(v, po(n(v) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(n(k)), b(d, !0);
  }
  var L = $v();
  let X;
  var te = u(L), re = f(u(te), 4), D = u(re), j = f(te, 2);
  {
    var z = (q) => {
      var I = Zv();
      {
        const Oe = (je, _e = hn, ye = hn, Be = hn) => {
          var Ie = Wv();
          let Ye;
          O(() => {
            Ye = Re(Ie, 1, "undo svelte-1hh0fwb", null, Ye, { idle: !ye() }), Me(Ie, "aria-label", `Reset ${_e() ?? ""}`);
          }), Q("click", Ie, function(...$e) {
            Be()?.apply(this, $e);
          }), x(je, Ie);
        };
        var V = f(u(I), 2);
        Ke(V, 17, () => r, En, (je, _e) => {
          var ye = Vv(), Be = u(ye), Ie = u(Be), Ye = f(Be, 2), $e = u(Ye), dt = f(Ye, 2);
          Ke(dt, 17, () => n(_e).rows, En, (_t, bt) => {
            var rt = /* @__PURE__ */ B(() => wa(n(bt), 5));
            let Qe = () => n(rt)[0], et = () => n(rt)[1], Rt = () => n(rt)[2], mt = () => n(rt)[3], Ct = () => n(rt)[4];
            const ht = /* @__PURE__ */ B(() => n(c)[Qe()] !== h(Qe())[Qe()]), m = /* @__PURE__ */ B(() => typeof mt() == "function" ? mt()(n(_)) : mt());
            var R = Gv();
            let Y;
            var S = u(R), P = u(S), H = f(S, 2), ee = f(H, 2), Se = f(ee, 2);
            Oe(Se, et, () => n(ht), () => () => E(Qe())), O(() => {
              Y = Re(R, 1, "row svelte-1hh0fwb", null, Y, { moved: n(ht) }), M(P, et()), Me(H, "min", Rt()), Me(H, "max", n(m)), Me(H, "step", Ct()), Me(H, "aria-label", et()), pa(H, n(c)[Qe()]), Me(ee, "min", Rt()), Me(ee, "max", n(m)), Me(ee, "step", Ct()), Me(ee, "aria-label", `${et() ?? ""} value`), pa(ee, n(c)[Qe()]);
            }), Q("input", H, (Pe) => g({ [Qe()]: Number(Pe.currentTarget.value) })), Q("input", ee, (Pe) => g({ [Qe()]: Number(Pe.currentTarget.value) })), x(_t, R);
          }), O(() => {
            M(Ie, n(_e).title), M($e, n(_e).note);
          }), x(je, ye);
        });
        var W = f(V, 2), ne = u(W), ue = f(W, 2), he = u(ue), fe = f(ue, 2);
        Ke(fe, 17, () => Zc, En, (je, _e) => {
          const ye = /* @__PURE__ */ B(() => p(n(_e))), Be = /* @__PURE__ */ B(() => n(c)[n(ye)]), Ie = /* @__PURE__ */ B(() => n(_e).base[n(ye)]);
          var Ye = Jv(), $e = u(Ye), dt = u($e), _t = f(dt), bt = u(_t), rt = f($e, 2), Qe = u(rt), et = f(rt, 2);
          Ke(et, 17, () => l, En, (ht, m) => {
            var R = /* @__PURE__ */ B(() => wa(n(m), 3));
            let Y = () => n(R)[0], S = () => n(R)[1], P = () => n(R)[2];
            const H = /* @__PURE__ */ B(() => n(Be)[Y()] !== n(Ie)[Y()]);
            var ee = Xv();
            let Se;
            var Pe = u(ee), Fe = u(Pe), G = f(Pe, 2), ie = f(G, 2), ke = f(ie, 2);
            Oe(ke, S, () => n(H), () => () => g({
              [n(ye)]: { ...n(Be), [Y()]: n(Ie)[Y()] }
            })), O(() => {
              Se = Re(ee, 1, "row svelte-1hh0fwb", null, Se, { moved: n(H) }), M(Fe, S()), Me(G, "max", P()), Me(G, "step", P() === 1 ? 0.01 : 1), Me(G, "aria-label", `${n(v) ?? ""} ${s[n(_e).dark].title ?? ""} ${S() ?? ""}`), pa(G, n(Be)[Y()]), Me(ie, "max", P()), Me(ie, "step", P() === 1 ? 0.01 : 1), Me(ie, "aria-label", `${n(v) ?? ""} ${s[n(_e).dark].title ?? ""} ${S() ?? ""} value`), pa(ie, n(Be)[Y()]);
            }), Q("input", G, (Ee) => g({
              [n(ye)]: {
                ...n(Be),
                [Y()]: Number(Ee.currentTarget.value)
              }
            })), Q("input", ie, (Ee) => g({
              [n(ye)]: {
                ...n(Be),
                [Y()]: Number(Ee.currentTarget.value)
              }
            })), x(ht, ee);
          });
          var Rt = f(et, 2);
          let mt;
          var Ct = u(Rt);
          O(
            (ht, m) => {
              M(dt, `${s[n(_e).dark].title ?? ""} `), M(bt, n(v)), M(Qe, s[n(_e).dark].note), mt = vt(Rt, "", mt, ht), M(Ct, m);
            },
            [
              () => ({ background: y(n(Be)) }),
              () => y(n(Be))
            ]
          ), x(je, Ye);
        });
        var le = f(fe, 2), N = f(u(le), 4);
        let Ze;
        var oe = u(N), $ = u(oe), se = f(oe, 2);
        Oe(se, () => "Blur at the edge", () => n(c).blurEdge !== Xn.blurEdge, () => () => E("blurEdge"));
        var pe = f(le, 2), K = f(u(pe), 4);
        Ke(K, 21, () => o, En, (je, _e) => {
          var ye = /* @__PURE__ */ B(() => wa(n(_e), 2));
          let Be = () => n(ye)[0], Ie = () => n(ye)[1];
          var Ye = Qv(), $e = u(Ye), dt = u($e), _t = f($e);
          O(() => {
            M(dt, Be()), M(_t, ` — ${Ie() ?? ""}`);
          }), x(je, Ye);
        });
        var de = f(pe, 2), xe = f(u(de), 4), me = u(xe), ce = f(me, 2), ve = f(ce, 2), we = u(ve), Ae = f(xe, 2);
        O(() => {
          M(ne, `The five colours below are per theme, and you are editing the ${n(v) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), M(he, `Edit the ${n(v) === "dark" ? "light" : "dark"} colours`), Ze = Re(N, 1, "row toggle svelte-1hh0fwb", null, Ze, { moved: n(c).blurEdge !== Xn.blurEdge }), Lc($, n(c).blurEdge), M(we, n(d) ? "Copied" : "Copy"), pa(Ae, n(k));
        }), Q("click", ue, F), Q("change", $, (je) => g({ blurEdge: je.currentTarget.checked })), Q("click", me, () => w(Tn)), Q("click", ce, () => w(Xn)), Q("click", ve, C);
      }
      x(q, I);
    };
    U(j, (q) => {
      n(i) && q(z);
    });
  }
  O(() => {
    X = Re(L, 1, "tuner svelte-1hh0fwb", null, X, { folded: !n(i) }), Me(re, "title", n(i) ? "Fold away" : "Open"), M(D, n(i) ? "–" : "+");
  }), to("innerWidth", (q) => b(_, q, !0)), Q("click", re, () => b(i, !n(i))), x(e, L), Je();
}
at(["click", "input", "change"]);
function Fr(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var th = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), nh = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), ah = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), rh = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), sh = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), lh = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), oh = /* @__PURE__ */ A('<p class="blurb"> </p>'), ih = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), ch = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), uh = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), dh = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), fh = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), vh = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), hh = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), ph = /* @__PURE__ */ A("<div> </div>"), gh = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function _h(e, t) {
  Xe(t, !0);
  const a = location.pathname === "/tune";
  let r = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ J(We([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(We(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(We({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), F = /* @__PURE__ */ J(null), C = /* @__PURE__ */ J(0), L = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(We({})), te = /* @__PURE__ */ J("newest"), re = /* @__PURE__ */ J(We(Wd())), D = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(We({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const V = /* @__PURE__ */ B(() => n(z) ? n(q) : n(j)), W = /* @__PURE__ */ B(() => n(z) ? n(I) : n(E));
  let ne = /* @__PURE__ */ J(null), ue = /* @__PURE__ */ J(!1), he = /* @__PURE__ */ J(We([])), fe = /* @__PURE__ */ J(null), le = null;
  const N = /* @__PURE__ */ B(() => nl[n(s)]), oe = /* @__PURE__ */ B(() => n(N).table !== !1), $ = /* @__PURE__ */ B(() => n(oe) || n(N).tree === !0), se = /* @__PURE__ */ B(() => n(N).sheet !== !1 && (n(i) !== null || !n($))), pe = /* @__PURE__ */ B(() => ({
    sort: n(te),
    ...sl(n(re)),
    ...Object.fromEntries(Object.entries(n(X)).filter(([, T]) => T.length > 0))
  })), K = /* @__PURE__ */ B(() => n(X).kind?.length ? { kind: n(X).kind } : {}), de = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(z)?.day,
    ...sl(n(re)),
    ...n(K)
  })), xe = /* @__PURE__ */ B(() => n(re).on ? n(re).look : "plain"), me = /* @__PURE__ */ B(() => n(he).map((T) => T.key)), ce = /* @__PURE__ */ B(() => vv(n(he))), ve = /* @__PURE__ */ B(() => ko(n(re)));
  kt(() => {
    n(ve), Ft(() => {
      b(he, [], !0);
    });
  }), kt(() => {
    n(pe), Ft(() => {
      b(fe, null);
    });
  });
  const we = /* @__PURE__ */ B(() => n(r) === "grid" ? `grid:${JSON.stringify(n(pe))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Ae = /* @__PURE__ */ B(() => n(N).rule === !1 || n(d).size === 0 ? [] : n(o).filter((T) => n(d).has(T.key)).map((T) => n(N).toRule(T, n(l))).filter((T) => T && bo(n(_)?.rules ?? [], T) !== "exclude")), Oe = /* @__PURE__ */ B(() => (n(_)?.rules ?? []).filter((T) => T.decision === "exclude" && T.term?.column === "dir_under").map((T) => String(T.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ze = Bc();
  function je(T) {
    b(F, String(T), !0);
  }
  async function _e(T) {
    try {
      return b(F, null), await T();
    } catch (Z) {
      return je(Z), null;
    }
  }
  const ye = Hc(
    () => {
      b(k, !0), _e(async () => {
        const T = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: Z, value: ge } = await Ze(() => ot.counts(n(i), T));
        Z || b(_, ge, !0);
      }).finally(() => {
        b(k, !1);
      });
    },
    220
  );
  async function Be() {
    b(p, "loading");
    const T = await _e(() => ot.files());
    b(p, T, !0), b(y, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ie(T = !1) {
    if (n(r) !== "triage" || !n(oe)) {
      b(o, [], !0);
      return;
    }
    b(w, !0);
    const Z = n(N).name === "source_folder" && n(l) ? { root: n(l) } : {};
    T && (Z.live = "1");
    const ge = await _e(() => ot.screen(n(N).name, Z));
    b(o, ge?.rows ?? [], !0), b(w, !1);
  }
  let Ye = !1;
  kt(() => {
    n(s), n(r), Ft(() => {
      b(c, null), b(i, null), b(l, null), bt(), n(r) === "triage" && (Ie(), ye.now(), Ye || (Ye = !0, Be()));
    });
  }), kt(() => {
    n(l), Ft(() => {
      n(r) === "triage" && (bt(), Ie());
    });
  }), tn(() => {
    _e(async () => {
      b(L, await ot.facets(), !0);
    });
  }), kt(() => {
    if (!n(L)) return;
    const T = n(L).stacking?.levels ?? [];
    Ft(() => {
      const Z = Gd(n(re), T);
      Z !== n(re) && b(re, rl(Z), !0);
    });
  });
  function $e(T, Z) {
    b(X, { ...n(X), [T]: Z }, !0);
  }
  function dt(T) {
    if (n(N).sheet !== !1) {
      if (n(N).drill && !n(l)) {
        b(c, T.key, !0), b(
          i,
          {
            ...n(N).toRule(T, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(l, T.key, !0);
        return;
      }
      b(c, T.key, !0), b(
        i,
        {
          ...n(N).toRule(T, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ye();
    }
  }
  function _t(T, Z, ge) {
    const nt = new Set(n(d)), st = !nt.has(T.key), It = ge && n(v) !== null ? n(o).findIndex((wt) => wt.key === n(v)) : -1, [gt, Et] = It < 0 ? [Z, Z] : It < Z ? [It, Z] : [Z, It];
    for (let wt = gt; wt <= Et; wt++)
      st ? nt.add(n(o)[wt].key) : nt.delete(n(o)[wt].key);
    b(d, nt, !0), b(v, T.key, !0);
  }
  function bt() {
    b(d, /* @__PURE__ */ new Set(), !0), b(v, null);
  }
  function rt(T) {
    b(i, T, !0), b(
      c,
      null
      // it no longer corresponds to a row
    ), ye();
  }
  function Qe(T = !1) {
    b(i, null), b(c, null), T && b(l, null), ye.now();
  }
  async function et() {
    b(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Qi(C), await Ie(), ye.now();
  }
  async function Rt() {
    if (!n(i)) return;
    b(g, !0);
    const T = n(i).at === "end" ? void 0 : 0, Z = await _e(() => ot.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      },
      T
    ));
    b(g, !1), Z && (b(i, null), b(c, null), await et());
  }
  async function mt() {
    const T = n(Ae);
    if (!T.length) {
      bt();
      return;
    }
    b(g, !0);
    for (const Z of T)
      if (!await _e(() => ot.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      }))) break;
    b(g, !1), bt(), b(i, null), b(c, null), await et();
  }
  async function Ct(T) {
    if (!T || _s(n(Oe), T)) return;
    b(g, !0);
    const Z = await _e(() => ot.addRule({
      column: "dir_under",
      op: "=",
      value: T,
      decision: "exclude",
      note: `screen ${n(N).id} ${n(N).title}`
    }));
    b(g, !1), Z && await et();
  }
  const ht = (T) => Ct(_o(T.p ?? "")), m = (T) => Ct(T.key);
  async function R(T) {
    b(g, !0), await _e(() => ot.deleteRule(T.id)), b(g, !1), await et();
  }
  async function Y(T, Z) {
    b(g, !0), await _e(() => ot.moveRule(T.id, Z)), b(g, !1), await et();
  }
  async function S() {
    await _e(async () => {
      b(L, await ot.facets(), !0);
    });
  }
  async function P(T, Z) {
    const ge = await _e(() => ot.override(T.s, Z));
    return ge ? (b(y, !0), ye(), ge.decision) : T.o ?? null;
  }
  async function H(T) {
    if (n(r) !== "grid") return ot.page(n(i), T);
    const Z = n(we), ge = await ot.photos({ limit: 500, ...n(pe), ...T || {} });
    return n(he).length && Z === n(we) && b(he, uv(n(he), ge.photos.map(nr)), !0), ge;
  }
  const ee = (T) => T.m ?? [{ id: T.id, s: T.s, w: T.w, h: T.h }];
  function Se(T, Z, ge, nt = !1) {
    if (n(r) === "grid") {
      if (n(ue) && !n(z)) {
        if (nt && n(fe) !== null) {
          const st = n(j)?.itemsBetween(n(fe), ge) ?? [];
          b(he, il(n(he), st.map(nr), !Fe(T)), !0);
        } else
          b(he, fv(n(he), nr(T)), !0);
        b(fe, ge, !0);
        return;
      }
      Pe(T, Z, ge);
      return;
    }
    _e(() => ot.revealOrigin(T.id));
  }
  function Pe(T, Z, ge) {
    b(
      D,
      {
        name: T.k ?? null,
        frames: ee(T),
        cover: T.id,
        origin: Z && Sv(Z),
        prints: Z ? Ev(Z) : /* @__PURE__ */ new Map(),
        at: ge,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const Fe = (T) => n(he).some((Z) => Z.key === ms(T));
  function G(T, Z) {
    le = {
      from: n(he),
      adding: T === null || !Fe(T)
    }, Z !== null && b(fe, Z, !0);
  }
  function ie(T) {
    b(he, il(le.from, T.map(nr), le.adding), !0);
  }
  function ke() {
    le = null;
  }
  function Ee() {
    b(he, [], !0), b(fe, null);
  }
  const Te = /* @__PURE__ */ B(() => n(D) !== null && Fr(n(D).at, -1, n(W).count, n(W).exhausted) !== null), be = /* @__PURE__ */ B(() => n(D) !== null && Fr(n(D).at, 1, n(W).count, n(W).exhausted) !== null), Ce = 120;
  let Ge = !1, tt = 0;
  async function Ue(T, Z = !1) {
    const ge = performance.now();
    if (!n(D) || Ge || Z && ge - tt < Ce) return;
    const nt = Fr(n(D).at, T, n(W).count, n(W).exhausted);
    if (nt !== null) {
      tt = ge, Ge = !0;
      try {
        const st = await n(V)?.walkTo(nt);
        if (!st || !n(D)) return;
        Pe(st.item, st.tile, nt);
      } finally {
        Ge = !1;
      }
    }
  }
  async function He() {
    const T = n(D)?.at ?? null;
    b(D, null), await vr(), T !== null && n(V)?.focusTile(T);
  }
  function Ve(T) {
    _e(() => ot.revealPhoto(T.id));
  }
  let it = /* @__PURE__ */ J(!1);
  async function Wt(T) {
    if (n(it)) return !1;
    b(it, !0);
    try {
      return await _e(async () => (await ot.fixStack(T), !0)) ? (n(
        z
        // hidden, so it waits until it is shown
      ) && n(j)?.refresh(), await n(V)?.refresh(), !0) : !1;
    } finally {
      b(it, !1);
    }
  }
  async function pt(T, Z) {
    const { frames: ge, cover: nt, taken: st } = n(D), It = T === "cover" ? mf(ge, Z) : T === "remove" ? wf(Z) : yf(ge, st);
    if (!await Wt(It) || !n(D)) return;
    const gt = T === "remove" ? ge.filter((Mt) => Mt.id !== Z.id) : ge, Et = T === "cover" ? Z : gt.find((Mt) => Mt.id === nt) ?? gt[0], wt = await n(V)?.indexOf(Et.id) ?? -1;
    if (!n(D)) return;
    if (wt < 0) {
      b(D, null);
      return;
    }
    const { item: oa, tile: ia } = n(V).tileAt(wt);
    Pe(oa, ia, wt), n(D).still = !0, n(D).taken = T === "remove" ? [...st, Z.s] : T === "reset" ? [] : st;
  }
  async function ft() {
    const [T] = n(he)[0].ids;
    if (!await Wt(bf(n(he)))) return;
    Ee();
    const Z = await n(j)?.indexOf(T) ?? -1;
    Z >= 0 && n(j).flash(Z);
  }
  function Lt(T, Z, ge, nt, st) {
    b(ne, { item: T, tile: Z, at: ge, x: nt, y: st }, !0);
  }
  function Un({ item: T, tile: Z, at: ge }) {
    return [
      { label: "Open", run: () => Pe(T, Z, ge) },
      ...n(z) ? [] : [{ label: "Same day", run: () => Ln(T.id, ge) }],
      { label: "Show in folder", run: () => Ve(T) }
    ];
  }
  const la = (T) => ot.day({ photo: T, ...n(K) }).catch(() => null), On = (T) => location.pathname + (T ? `?day=${T}` : "");
  async function Nn(T) {
    const Z = await _e(() => ot.day({ ...T, ...n(K) }));
    return Z && !Z.day && je("That photo has no date, so it is not in any day."), Z?.day ? Z : null;
  }
  let nn = null;
  async function Ln(T, Z) {
    const ge = await Nn({ photo: T });
    !ge || n(z) || (b(D, null), nn = Z, history.pushState({ photo: T, entered: !0 }, "", On(ge.day)), b(z, { ...ge, photo: T }, !0));
  }
  async function xo(T) {
    const Z = await Nn({ day: T });
    !Z || !n(z) || (history.replaceState({ ...history.state, photo: null }, "", On(Z.day)), b(z, { ...Z, photo: null }, !0));
  }
  function So() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", On(null)), ws();
  }
  async function ws() {
    b(D, null), b(ne, null), n(z) && (b(z, null), await vr(), nn !== null && n(j)?.flash(nn), nn = null);
  }
  async function ys() {
    const T = new URLSearchParams(location.search).get("day"), Z = T ? await Nn({ day: T }) : null;
    if (!Z) {
      ws();
      return;
    }
    b(D, null), b(ne, null), b(z, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  tn(ys), kt(() => {
    const T = n(z)?.photo, Z = n(q);
    !T || !Z || Ft(async () => {
      const ge = await Z.indexOf(T);
      ge < 0 || n(z)?.photo !== T || (await Z.walkTo(ge), Z.flash(ge));
    });
  });
  const Eo = (T) => ot.photos({ limit: 500, ...n(de), ...T || {} });
  function Mo() {
    _e(() => navigator.clipboard.writeText(pv(
      {
        stacking: n(re),
        sort: n(te),
        filters: n(X)
      },
      n(he)
    )));
  }
  var ks = gh();
  Ot("popstate", Dt, ys);
  var xs = Ne(ks);
  {
    var To = (T) => {
      {
        let Z = /* @__PURE__ */ B(() => n(re).on && n(he).length > 1 ? ft : null);
        _f(T, {
          get facets() {
            return n(L);
          },
          get filters() {
            return n(X);
          },
          get sort() {
            return n(te);
          },
          get stacking() {
            return n(re);
          },
          get total() {
            return n(W).total;
          },
          get tiles() {
            return n(W).tiles;
          },
          get stacked() {
            return n(W).stacked;
          },
          get loading() {
            return n(W).loading;
          },
          get day() {
            return n(z);
          },
          onday: xo,
          onleaveday: So,
          get selecting() {
            return n(ue);
          },
          get selectedTally() {
            return n(ce);
          },
          onfilter: $e,
          onsort: (ge) => b(te, ge, !0),
          onstack: (ge) => b(re, rl(ge), !0),
          onclear: () => b(X, {}, !0),
          onselecting: (ge) => {
            b(ue, ge, !0), ge || Ee();
          },
          onshare: Mo,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(it);
          },
          ondeselect: Ee,
          ontriage: () => b(r, "triage")
        });
      }
    };
    U(xs, (T) => {
      n(r) === "grid" && T(To);
    });
  }
  var Ss = f(xs, 2);
  {
    var Ao = (T) => {
      eh(T, {});
    };
    U(Ss, (T) => {
      a && T(Ao);
    });
  }
  var kr = f(Ss, 2);
  let Es;
  var Ms = u(kr);
  {
    var Po = (T) => {
      var Z = lh(), ge = u(Z), nt = u(ge), st = f(ge, 2);
      Ke(st, 21, () => nl, En, (Mt, an, In) => {
        var zn = th();
        let ca;
        var ua = u(zn), lt = u(ua), Bt = f(ua, 1, !0);
        O(() => {
          ca = Re(zn, 1, "nav svelte-1n46o8q", null, ca, { on: In === n(s) }), M(lt, n(an).id), M(Bt, n(an).title);
        }), Q("click", zn, () => b(s, In, !0)), x(Mt, zn);
      });
      var It = f(st, 2);
      {
        var gt = (Mt) => {
          var an = sh(), In = Ne(an), zn = u(In);
          {
            var ca = (jt) => {
              var zt = nh(), da = Ne(zt), Ra = /* @__PURE__ */ B(() => Qe.bind(null, !0)), xr = f(da, 2), Sr = u(xr);
              O(() => M(Sr, `inside ${n(l) ?? ""}`)), Q("click", da, function(...Er) {
                n(Ra)?.apply(this, Er);
              }), x(jt, zt);
            }, ua = (jt) => {
              var zt = ah(), da = u(zt);
              O(() => M(da, n(N).relive)), Q("click", zt, () => Ie(!0)), x(jt, zt);
            };
            U(zn, (jt) => {
              n(N).drill && n(l) ? jt(ca) : n(N).relive && jt(ua, 1);
            });
          }
          var lt = f(In, 2);
          {
            var Bt = (jt) => {
              var zt = rh();
              x(jt, zt);
            };
            U(lt, (jt) => {
              n(w) && jt(Bt);
            });
          }
          var Fn = f(lt, 2);
          {
            let jt = /* @__PURE__ */ B(() => n(_)?.rules ?? []);
            Lv(Fn, {
              get rows() {
                return n(o);
              },
              get screen() {
                return n(N);
              },
              get root() {
                return n(l);
              },
              get checked() {
                return n(d);
              },
              get rules() {
                return n(jt);
              },
              get picked() {
                return n(c);
              },
              onpick: dt,
              oncheck: _t
            });
          }
          x(Mt, an);
        };
        U(It, (Mt) => {
          n(oe) && Mt(gt);
        });
      }
      var Et = f(It, 2);
      {
        var wt = (Mt) => {
          Uv(Mt, {
            get root() {
              return Ta;
            },
            get version() {
              return n(C);
            },
            get excludedDirs() {
              return n(Oe);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(g);
            },
            onload: (an) => _e(() => ot.tree(an)),
            onpick: dt,
            onexclude: m
          });
        };
        U(Et, (Mt) => {
          n(N).tree && Mt(wt);
        });
      }
      var oa = f(Et, 2);
      {
        let Mt = /* @__PURE__ */ B(() => n(_)?.rules ?? []), an = /* @__PURE__ */ B(() => n(_)?.unmatched ?? null);
        cv(oa, {
          get rules() {
            return n(Mt);
          },
          get unmatched() {
            return n(an);
          },
          get busy() {
            return n(g);
          },
          ondelete: R,
          onmove: Y
        });
      }
      var ia = f(oa, 2);
      Zf(ia, { oncomplete: S }), Q("click", nt, () => b(r, "grid")), x(T, Z);
    };
    U(Ms, (T) => {
      n(r) === "triage" && T(Po);
    });
  }
  var Ro = f(Ms, 2), Ts = u(Ro);
  {
    var Co = (T) => {
      var Z = dh(), ge = Ne(Z), nt = u(ge), st = f(ge, 2), It = u(st), gt = f(st, 2);
      {
        var Et = (lt) => {
          var Bt = oh(), Fn = u(Bt);
          O(() => M(Fn, n(N).note)), x(lt, Bt);
        };
        U(gt, (lt) => {
          n(N).note && lt(Et);
        });
      }
      var wt = f(gt, 2);
      {
        var oa = (lt) => {
          Hf(lt, {
            get screen() {
              return n(N);
            }
          });
        };
        U(wt, (lt) => {
          n(N).name === "dimensions" && lt(oa);
        });
      }
      var ia = f(wt, 2);
      Od(ia, {
        get counts() {
          return n(_);
        },
        get files() {
          return n(p);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(y);
        },
        get candidate() {
          return n(i);
        },
        get busy() {
          return n(k);
        },
        onfiles: Be
      });
      var Mt = f(ia, 2);
      {
        var an = (lt) => {
          var Bt = ih(), Fn = u(Bt), jt = u(Fn), zt = f(Fn, 2), da = u(zt), Ra = f(zt, 2), xr = f(Ra, 2), Sr = u(xr);
          {
            var Er = (Dn) => {
              var fa = gn("already excluded — nothing left to write");
              x(Dn, fa);
            }, qo = (Dn) => {
              var fa = gn();
              O((Bo) => M(fa, `one exclude rule each, at the end of the order${Bo ?? ""}`), [
                () => n(Ae).length < n(d).size ? ` · ${De(n(d).size - n(Ae).length)} already excluded, skipped` : ""
              ]), x(Dn, fa);
            };
            U(Sr, (Dn) => {
              n(Ae).length ? Dn(qo, -1) : Dn(Er);
            });
          }
          O(
            (Dn, fa) => {
              M(jt, `${Dn ?? ""} ticked`), zt.disabled = n(g) || !n(Ae).length, M(da, fa), Ra.disabled = n(g);
            },
            [
              () => De(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${De(n(Ae).length)}`
            ]
          ), Q("click", zt, mt), Q("click", Ra, bt), x(lt, Bt);
        };
        U(Mt, (lt) => {
          n(d).size && lt(an);
        });
      }
      var In = f(Mt, 2);
      rv(In, {
        get candidate() {
          return n(i);
        },
        get screen() {
          return n(N);
        },
        get saving() {
          return n(g);
        },
        onedit: rt,
        onconfirm: Rt,
        onclear: Qe
      });
      var zn = f(In, 2);
      {
        var ca = (lt) => {
          var Bt = ch(), Fn = u(Bt);
          O((jt, zt) => M(Fn, `${jt ?? ""}${zt ?? ""} loaded${n(E).exhausted ? " · all of them" : ""}${n(E).loading ? " · loading…" : ""} `), [
            () => De(n(E).count),
            () => n(E).total ? " of " + De(n(E).total) : ""
          ]), x(lt, Bt);
        }, ua = (lt) => {
          var Bt = uh();
          x(lt, Bt);
        };
        U(zn, (lt) => {
          n(se) ? lt(ca) : n(N).sheet === !1 && lt(ua, 1);
        });
      }
      O(() => {
        M(nt, `${n(N).id ?? ""} · ${n(N).title ?? ""}`), M(It, n(N).blurb);
      }), x(T, Z);
    };
    U(Ts, (T) => {
      n(r) === "triage" && T(Co);
    });
  }
  var As = f(Ts, 2);
  {
    var jo = (T) => {
      {
        let Z = /* @__PURE__ */ B(() => n(r) === "grid" ? null : n(_)?.page_paths ?? null), ge = /* @__PURE__ */ B(() => n(r) === "triage"), nt = /* @__PURE__ */ B(() => n(r) === "grid" && n(ue)), st = /* @__PURE__ */ B(() => n(r) === "grid" ? n(xe) : "plain"), It = /* @__PURE__ */ B(() => !n(z)), gt = /* @__PURE__ */ B(() => n(r) === "grid" ? Lt : null);
        mn(
          dl(T, {
            get key() {
              return n(we);
            },
            fetchPage: H,
            get total() {
              return n(Z);
            },
            get triage() {
              return n(ge);
            },
            get excludedDirs() {
              return n(Oe);
            },
            get selecting() {
              return n(nt);
            },
            get selectedKeys() {
              return n(me);
            },
            get look() {
              return n(st);
            },
            get active() {
              return n(It);
            },
            get onMenu() {
              return n(gt);
            },
            onActivate: Se,
            onOverride: P,
            onExcludeFolder: ht,
            onSweepStart: G,
            onSweepMove: ie,
            onSweepEnd: ke,
            onState: (Et) => b(E, { ...n(E), ...Et }, !0)
          }),
          (Et) => b(j, Et, !0),
          () => n(j)
        );
      }
    };
    U(As, (T) => {
      (n(se) || n(r) === "grid") && T(jo);
    });
  }
  var Ps = f(As, 2);
  {
    var Oo = (T) => {
      var Z = hh(), ge = u(Z);
      {
        var nt = (gt) => {
          var Et = fh(), wt = f(Ne(Et), 2);
          Q("click", wt, () => b(X, {}, !0)), x(gt, Et);
        }, st = /* @__PURE__ */ B(() => Object.values(n(X)).some((gt) => gt.length) && !n(z)), It = (gt) => {
          var Et = vh(), wt = f(Ne(Et), 2);
          Q("click", wt, () => location.assign("/add")), x(gt, Et);
        };
        U(ge, (gt) => {
          n(st) ? gt(nt) : gt(It, -1);
        });
      }
      x(T, Z);
    };
    U(Ps, (T) => {
      n(r) === "grid" && n(W).total === 0 && !n(W).loading && T(Oo);
    });
  }
  var No = f(Ps, 2);
  {
    var Lo = (T) => {
      {
        let Z = /* @__PURE__ */ B(() => JSON.stringify(n(de)));
        mn(
          dl(T, {
            get key() {
              return n(Z);
            },
            fetchPage: Eo,
            get look() {
              return n(xe);
            },
            onMenu: Lt,
            onActivate: Se,
            onState: (ge) => b(I, { ...n(I), ...ge }, !0)
          }),
          (ge) => b(q, ge, !0),
          () => n(q)
        );
      }
    };
    U(No, (T) => {
      n(z) && T(Lo);
    });
  }
  var Rs = f(kr, 2);
  {
    var Io = (T) => {
      {
        let Z = /* @__PURE__ */ B(() => n(z) ? null : (ge) => Ln(ge, n(D).at));
        If(T, {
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
            return n(it);
          },
          onfix: pt,
          caption: la,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(Te);
          },
          get forward() {
            return n(be);
          },
          onstep: Ue,
          onreveal: Ve,
          onclose: He
        });
      }
    };
    U(Rs, (T) => {
      n(D) && T(Io);
    });
  }
  var Cs = f(Rs, 2);
  {
    var zo = (T) => {
      {
        let Z = /* @__PURE__ */ B(() => Un(n(ne)));
        so(T, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(Z);
          },
          onclose: () => b(ne, null)
        });
      }
    };
    U(Cs, (T) => {
      n(ne) && T(zo);
    });
  }
  var Fo = f(Cs, 2);
  {
    var Do = (T) => {
      var Z = ph();
      let ge;
      var nt = u(Z);
      O(() => {
        ge = Re(Z, 1, "status", null, ge, { bare: n(r) === "grid" }), M(nt, n(F));
      }), x(T, Z);
    };
    U(Fo, (T) => {
      n(F) && T(Do);
    });
  }
  O(() => Es = Re(kr, 1, "shell", null, Es, { bare: n(r) === "grid" })), x(e, ks), Je();
}
at(["click"]);
Su();
gs();
gc(location.pathname === "/add" ? xd : _h, { target: document.getElementById("app") });
