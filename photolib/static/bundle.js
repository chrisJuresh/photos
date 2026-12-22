var as = Array.isArray, Ko = Array.prototype.indexOf, or = Array.prototype.includes, br = Array.from, Yo = Object.defineProperty, ma = Object.getOwnPropertyDescriptor, Uo = Object.getOwnPropertyDescriptors, Wo = Object.prototype, Go = Array.prototype, vl = Object.getPrototypeOf, js = Object.isExtensible;
function Vo(e) {
  return typeof e == "function";
}
const hn = () => {
};
function Xo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function hl() {
  var e, t, a = new Promise((r, s) => {
    e = r, t = s;
  });
  return { promise: a, resolve: e, reject: t };
}
function Jo(e, t, a = !1) {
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
const Pt = 2, ka = 4, mr = 8, pl = 1 << 24, Qt = 16, $t = 32, Rn = 64, Dr = 128, Zt = 512, St = 1024, Et = 2048, un = 4096, qt = 8192, Ut = 16384, sa = 32768, qr = 1 << 25, Kn = 65536, ir = 1 << 17, Qo = 1 << 18, Aa = 1 << 19, Zo = 1 << 20, pn = 1 << 25, aa = 65536, cr = 1 << 21, ya = 1 << 22, Hn = 1 << 23, $n = Symbol("$state"), $o = Symbol("legacy props"), ei = Symbol(""), gl = Symbol("attributes"), Br = Symbol("class"), Hr = Symbol("style"), Kr = Symbol("text"), ar = Symbol("form reset"), Ga = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ti = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function ni(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ai() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ri(e, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function si(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function li() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function oi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ii() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ci(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ui() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function di() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function fi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function vi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const hi = 1, pi = 2, _l = 4, gi = 8, _i = 16, bi = 1, mi = 4, wi = 8, yi = 16, ki = 1, xi = 2, Si = 4, bl = 1, Ei = 2, kt = Symbol("uninitialized"), Mi = "http://www.w3.org/1999/xhtml";
function Ti() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ai() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ml(e) {
  return e === this.v;
}
function Ri(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function wl(e) {
  return !Ri(e, this.v);
}
let Nt = null;
function xa(e) {
  Nt = e;
}
function Je(e, t = !1, a) {
  Nt = {
    p: Nt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      qe
    ),
    l: null
  };
}
function Qe(e) {
  var t = (
    /** @type {ComponentContext} */
    Nt
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Fl(r);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Nt = t.p, e ?? /** @type {T} */
  {};
}
function yl() {
  return !0;
}
let Jn = [];
function kl() {
  var e = Jn;
  Jn = [], Xo(e);
}
function ln(e) {
  if (Jn.length === 0 && !Da) {
    var t = Jn;
    queueMicrotask(() => {
      t === Jn && kl();
    });
  }
  Jn.push(e);
}
function Ci() {
  for (; Jn.length > 0; )
    kl();
}
function xl(e) {
  var t = qe;
  if (t === null)
    return Ye.f |= Hn, e;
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
const ji = -7169;
function ut(e, t) {
  e.f = e.f & ji | t;
}
function rs(e) {
  (e.f & Zt) !== 0 || e.deps === null ? ut(e, St) : ut(e, un);
}
function Sl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Pt) === 0 || (t.f & aa) === 0 || (t.f ^= aa, Sl(
        /** @type {Derived} */
        t.deps
      ));
}
function El(e, t, a) {
  (e.f & Et) !== 0 ? t.add(e) : (e.f & un) !== 0 && a.add(e), Sl(e.deps), ut(e, St);
}
let Za = !1;
function Oi(e) {
  var t = Za;
  try {
    return Za = !1, [e(), Za];
  } finally {
    Za = t;
  }
}
function Ni(e, t) {
  {
    const a = document.body;
    e.autofocus = !0, ln(() => {
      document.activeElement === a && e.focus();
    });
  }
}
let Os = !1;
function Li() {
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
function Ii(e, t, a, r = !0) {
  r && a();
  for (var s of t)
    e.addEventListener(s, a);
  Xa(() => {
    for (var l of t)
      e.removeEventListener(l, a);
  });
}
function mn(e) {
  var t = Ye, a = qe;
  en(null), _n(null);
  try {
    return e();
  } finally {
    en(t), _n(a);
  }
}
function zi(e, t, a, r = a) {
  e.addEventListener(t, () => mn(a));
  const s = (
    /** @type {any} */
    e[ar]
  );
  s ? e[ar] = () => {
    s(), r(!0);
  } : e[ar] = () => r(!0), Li();
}
function Fi(e) {
  let t = 0, a = ra(0), r;
  return () => {
    cs() && (n(a), wr(() => (t === 0 && (r = Ft(() => e(() => qa(a)))), t += 1, () => {
      ln(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, qa(a));
      });
    })));
  };
}
var Di = Kn | Aa;
function qi(e, t, a, r) {
  new Bi(e, t, a, r);
}
class Bi {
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
  #b = Fi(() => (this.#d = ra(this.#p), () => {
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
        qe
      );
      o.b = this, o.f |= Dr, r(l);
    }, this.parent = /** @type {Effect} */
    qe.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#r = Ja(() => {
      this.#v();
    }, Di);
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
        Pi();
        return;
      }
      a = !0, r && vi(), this.#i !== null && ta(this.#i, () => {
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
    El(t, this.#f, this.#g);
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
    var a = qe, r = Ye, s = Nt;
    _n(this.#r), en(this.#r), xa(this.#r.ctx);
    try {
      return Yn.ensure(), t();
    } catch (l) {
      return xl(l), null;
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
              qe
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
function Hi(e, t, a, r) {
  const s = Ka;
  var l = e.filter((h) => !h.settled), o = t.map(s);
  if (a.length === 0 && l.length === 0) {
    r(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    qe
  ), i = Ki(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function f(h) {
    if ((c.f & Ut) === 0) {
      i();
      try {
        r([...o, ...h]);
      } catch (w) {
        Bn(w, c);
      }
      ur();
    }
  }
  var _ = Ml();
  if (a.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function p() {
    Promise.all(a.map((h) => /* @__PURE__ */ Yi(h))).then(f).catch((h) => Bn(h, c)).finally(_);
  }
  d ? d.then(() => {
    i(), p(), ur();
  }) : p();
}
function Ki() {
  var e = (
    /** @type {Effect} */
    qe
  ), t = Ye, a = Nt, r = (
    /** @type {Batch} */
    Fe
  );
  return function(l = !0) {
    _n(e), en(t), xa(a), l && (e.f & Ut) === 0 && (r?.activate(), r?.apply());
  };
}
function ur(e = !0) {
  _n(null), en(null), xa(null), e && Fe?.deactivate();
}
function Ml() {
  var e = (
    /** @type {Effect} */
    qe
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
  var t = Pt | Et;
  return qe !== null && (qe.f |= Aa), {
    ctx: Nt,
    deps: null,
    effects: null,
    equals: ml,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      kt
    ),
    wv: 0,
    parent: qe,
    ac: null
  };
}
const Na = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yi(e, t, a) {
  let r = (
    /** @type {Effect | null} */
    qe
  );
  r === null && ai();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = ra(
    /** @type {V} */
    kt
  ), o = !Ye, c = /* @__PURE__ */ new Set();
  return lc(() => {
    var i = (
      /** @type {Effect} */
      qe
    ), d = hl();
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
      Fe
    );
    if (o) {
      if ((i.f & sa) !== 0)
        var _ = Ml();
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
    const p = (h, w = void 0) => {
      _?.(), c.delete(d), w !== Na && (f.activate(), w ? (l.f |= Hn, Sa(l, w)) : ((l.f & Hn) !== 0 && (l.f ^= Hn), Sa(l, h)), f.deactivate());
    };
    d.promise.then(p, (h) => p(null, h || "unknown"));
  }), Xa(() => {
    for (const i of c)
      i.reject(Na);
  }), new Promise((i) => {
    function d(f) {
      function _() {
        f === s ? i(l) : d(s);
      }
      f.then(_, _);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(e) {
  const t = /* @__PURE__ */ Ka(e);
  return Kl(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Ka(e);
  return t.equals = wl, t;
}
function Ui(e) {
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
  var t, a = qe, r = e.parent;
  if (!Cn && r !== null && e.v !== kt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Ut | qt)) !== 0)
    return Ti(), e.v;
  _n(r);
  try {
    e.f &= ~aa, Ui(e), t = Gl(e);
  } finally {
    _n(a);
  }
  return t;
}
function Tl(e) {
  var t = ls(e);
  if (!e.equals(t) && (e.wv = Ul(), (!Fe?.is_fork || e.deps === null) && (Fe !== null ? (Fe.capture(e, t, !0), Yr?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    ut(e, St);
    return;
  }
  Cn || (on !== null ? (cs() || Fe?.is_fork) && on.set(e, t) : rs(e));
}
function Wi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mn(() => {
        t.ac.abort(Ga), t.ac = null;
      }), t.fn !== null && (t.teardown = hn), Ya(t, 0), us(t));
}
function Al(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ea(t);
}
let Mr = null, va = null, Fe = null, Yr = null, on = null, Ur = null, Da = !1, Tr = !1, ba = null, rr = null;
var Ns = 0;
let Gi = 1;
class Yn {
  id = Gi++;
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
        ut(s, Et), a(s);
      for (s of r.m)
        ut(s, un), a(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Xi());
    for (const i of this.#c)
      this.#u.delete(i), ut(i, Et), this.schedule(i);
    for (const i of this.#u)
      ut(i, un), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ba = [], r = [], s = rr = [];
    for (const i of t)
      try {
        this.#y(i, a, r);
      } catch (d) {
        throw Cl(i), this.#b() || this.discard(), d;
      }
    if (Fe = null, s.length > 0) {
      var l = Yn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (ba = null, rr = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [i, d] of this.#f)
        Rl(i, d);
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
    this.#o.clear(), Yr = this, Ls(r), Ls(a), Yr = null, this.#i?.resolve();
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
    t.f ^= St;
    for (var s = t.first; s !== null; ) {
      var l = s.f, o = (l & ($t | Rn)) !== 0, c = o && (l & St) !== 0, i = c || (l & qt) !== 0 || this.#f.has(s);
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
            l & (ya | Qt) && !this.async_deriveds.has(o) && (this.#u.delete(o), ut(o, Et), this.schedule(o));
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
      El(t[a], this.#c, this.#u);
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
    Fe = this;
  }
  deactivate() {
    Fe = null, on = null;
  }
  flush() {
    try {
      Tr = !0, Fe = this, this.#_();
    } finally {
      Ns = 0, Ur = null, ba = null, rr = null, Tr = !1, Fe = null, on = null, ea.clear();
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
      for (const [p, [h, w]] of this.current) {
        if (_.current.has(p)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(p)[0]
          );
          if (t && h !== r)
            _.current.set(p, [h, w]);
          else
            continue;
        }
        a.push(p);
      }
      if (t)
        for (const [p, h] of this.async_deriveds) {
          const w = _.async_deriveds.get(p);
          w && h.promise.then(w.resolve).catch(w.reject);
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
            Pl(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([p, h]) => {
            const w = this.current.get(p);
            return w ? w[0] !== h[0] || w[1] !== h[1] : !0;
          }).map(([p]) => p);
          if (d.length > 0)
            for (const p of this.#p)
              (p.f & (Ut | qt | ir)) === 0 && os(p, d, c) && ((p.f & (ya | Qt)) !== 0 ? (ut(p, Et), _.schedule(p)) : _.#c.add(p));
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
    return (this.#i ??= hl()).promise;
  }
  static ensure() {
    if (Fe === null) {
      const t = Fe = new Yn();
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
    if (Ur = t, t.b?.is_pending && (t.f & (ka | mr | pl)) !== 0 && (t.f & sa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ba !== null && a === qe && (Ye === null || (Ye.f & Pt) === 0))
        return;
      if ((r & (Rn | $t)) !== 0) {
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
function Vi(e) {
  var t = Da;
  Da = !0;
  try {
    for (var a; ; ) {
      if (Ci(), Fe === null)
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
function Xi() {
  try {
    ii();
  } catch (e) {
    Bn(e, Ur);
  }
}
let yn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = e[a++];
      if ((r.f & (Ut | qt)) === 0 && Qa(r) && (yn = /* @__PURE__ */ new Set(), Ea(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ql(r), yn?.size > 0)) {
        ea.clear();
        for (const s of yn) {
          if ((s.f & (Ut | qt)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            yn.has(o) && (yn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Ut | qt)) === 0 && Ea(i);
          }
        }
        yn.clear();
      }
    }
    yn = null;
  }
}
function Pl(e, t, a, r) {
  if (!a.has(e) && (a.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & Pt) !== 0 ? Pl(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (l & (ya | Qt)) !== 0 && (l & Et) === 0 && os(s, t, r) && (ut(s, Et), is(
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
function Rl(e, t) {
  if (!((e.f & $t) !== 0 && (e.f & St) !== 0)) {
    (e.f & Et) !== 0 ? t.d.push(e) : (e.f & un) !== 0 && t.m.push(e), ut(e, St);
    for (var a = e.first; a !== null; )
      Rl(a, t), a = a.next;
  }
}
function Cl(e) {
  ut(e, St);
  for (var t = e.first; t !== null; )
    Cl(t), t = t.next;
}
let dr = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let jl = !1;
function ra(e, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ml,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const a = ra(e);
  return Kl(a), a;
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t = !1, a = !0) {
  const r = ra(e);
  return t || (r.equals = wl), r;
}
function b(e, t, a = !1) {
  Ye !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!cn || (Ye.f & ir) !== 0) && yl() && (Ye.f & (Pt | Qt | ya | ir)) !== 0 && (gn === null || !gn.has(e)) && fi();
  let r = a ? Ge(t) : t;
  return Sa(e, r, rr);
}
function Sa(e, t, a = null) {
  if (!e.equals(t)) {
    ea.set(e, Cn ? t : e.v);
    var r = Yn.ensure();
    if (r.capture(e, t), (e.f & Pt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Et) !== 0 && ls(s), on === null && rs(s);
    }
    e.wv = Ul(), Ol(e, Et, a), qe !== null && (qe.f & St) !== 0 && (qe.f & ($t | Rn)) === 0 && (Vt === null ? cc([e]) : Vt.push(e)), !r.is_fork && dr.size > 0 && !jl && Qi();
  }
  return t;
}
function Qi() {
  jl = !1;
  for (const e of dr) {
    (e.f & St) !== 0 && ut(e, un);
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
function Zi(e, t = 1) {
  var a = n(e), r = t === 1 ? a++ : a--;
  return b(e, a), r;
}
function qa(e) {
  b(e, e.v + 1);
}
function Ol(e, t, a) {
  var r = e.reactions;
  if (r !== null)
    for (var s = r.length, l = 0; l < s; l++) {
      var o = r[l], c = o.f, i = (c & Et) === 0;
      if (i && ut(o, t), (c & ir) !== 0)
        dr.add(
          /** @type {Effect} */
          o
        );
      else if ((c & Pt) !== 0) {
        var d = (
          /** @type {Derived} */
          o
        );
        on?.delete(d), (c & aa) === 0 && (c & Zt && (qe === null || (qe.f & cr) === 0) && (o.f |= aa), Ol(d, un, a));
      } else if (i) {
        var f = (
          /** @type {Effect} */
          o
        );
        (c & Qt) !== 0 && yn !== null && yn.add(f), a !== null ? a.push(f) : is(f);
      }
    }
}
function Ge(e) {
  if (typeof e != "object" || e === null || $n in e)
    return e;
  const t = vl(e);
  if (t !== Wo && t !== Go)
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
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && ui();
        var f = a.get(i);
        return f === void 0 ? o(() => {
          var _ = /* @__PURE__ */ J(d.value);
          return a.set(i, _), _;
        }) : b(f, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = a.get(i);
        if (d === void 0) {
          if (i in c) {
            const f = o(() => /* @__PURE__ */ J(kt));
            a.set(i, f), qa(s);
          }
        } else
          b(d, kt), qa(s);
        return !0;
      },
      get(c, i, d) {
        if (i === $n)
          return e;
        var f = a.get(i), _ = i in c;
        if (f === void 0 && (!_ || ma(c, i)?.writable) && (f = o(() => {
          var h = Ge(_ ? c[i] : kt), w = /* @__PURE__ */ J(h);
          return w;
        }), a.set(i, f)), f !== void 0) {
          var p = n(f);
          return p === kt ? void 0 : p;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var f = a.get(i);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = a.get(i), p = _?.v;
          if (_ !== void 0 && p !== kt)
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
        var d = a.get(i), f = d !== void 0 && d.v !== kt || Reflect.has(c, i);
        if (d !== void 0 || qe !== null && (!f || ma(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var p = f ? Ge(c[i]) : kt, h = /* @__PURE__ */ J(p);
            return h;
          }), a.set(i, d));
          var _ = n(d);
          if (_ === kt)
            return !1;
        }
        return f;
      },
      set(c, i, d, f) {
        var _ = a.get(i), p = i in c;
        if (r && i === "length")
          for (var h = d; h < /** @type {Source<number>} */
          _.v; h += 1) {
            var w = a.get(h + "");
            w !== void 0 ? b(w, kt) : h in c && (w = o(() => /* @__PURE__ */ J(kt)), a.set(h + "", w));
          }
        if (_ === void 0)
          (!p || ma(c, i)?.writable) && (_ = o(() => /* @__PURE__ */ J(void 0)), b(_, Ge(d)), a.set(i, _));
        else {
          p = _.v !== kt;
          var y = o(() => Ge(d));
          b(_, y);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(f, d), !p) {
          if (r && typeof i == "string") {
            var m = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= m.v && b(m, S + 1);
          }
          qa(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((_) => {
          var p = a.get(_);
          return p === void 0 || p.v !== kt;
        });
        for (var [d, f] of a)
          f.v !== kt && !(d in c) && i.push(d);
        return i;
      },
      setPrototypeOf() {
        di();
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
function $i(e, t) {
  return Object.is(Is(e), Is(t));
}
var Dt, Nl, Ll, Il;
function ec() {
  if (Dt === void 0) {
    Dt = window, Nl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, a = Text.prototype;
    Ll = ma(t, "firstChild").get, Il = ma(t, "nextSibling").get, js(e) && (e[Br] = void 0, e[gl] = null, e[Hr] = void 0, e.__e = void 0), js(a) && (a[Kr] = void 0);
  }
}
function Pn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function xn(e) {
  return (
    /** @type {TemplateNode | null} */
    Ll.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Va(e) {
  return (
    /** @type {TemplateNode | null} */
    Il.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ xn(e);
}
function Ie(e, t = !1) {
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
function tc(e) {
  e.textContent = "";
}
function zl() {
  return !1;
}
function nc(e, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(e, { is: a }) : document.createElement(e)
  );
}
function ac(e) {
  qe === null && (Ye === null && oi(), li()), Cn && si();
}
function rc(e, t) {
  var a = t.last;
  a === null ? t.last = t.first = e : (a.next = e, e.prev = a, t.last = e);
}
function jn(e, t) {
  var a = qe;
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
  Fe?.register_created_effect(r);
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
  if (s !== null && (s.parent = a, a !== null && rc(s, a), Ye !== null && (Ye.f & Pt) !== 0 && (e & Rn) === 0)) {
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
  const t = jn(mr, null);
  return ut(t, St), t.teardown = e, t;
}
function xt(e) {
  ac();
  var t = (
    /** @type {Effect} */
    qe.f
  ), a = !Ye && (t & $t) !== 0 && Nt !== null && !Nt.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Nt
    );
    (r.e ??= []).push(e);
  } else
    return Fl(e);
}
function Fl(e) {
  return jn(ka | Zo, e);
}
function sc(e) {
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
function lc(e) {
  return jn(ya | Aa, e);
}
function wr(e, t = 0) {
  return jn(mr | t, e);
}
function O(e, t = [], a = [], r = []) {
  Hi(r, t, a, (s) => {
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
function Dl(e) {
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
    (a.f & Rn) !== 0 ? a.parent = null : Kt(a, t), a = r;
  }
}
function oc(e) {
  for (var t = e.first; t !== null; ) {
    var a = t.next;
    (t.f & $t) === 0 && Kt(t), t = a;
  }
}
function Kt(e, t = !0) {
  var a = !1;
  (t || (e.f & Qo) !== 0) && e.nodes !== null && e.nodes.end !== null && (ic(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), a = !0), e.f |= qr, us(e, t && !a), Ya(e, 0);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Dl(e), e.f ^= qr, e.f |= Ut;
  var s = e.parent;
  s !== null && s.first !== null && ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function ic(e, t) {
  for (; e !== null; ) {
    var a = e === t ? null : /* @__PURE__ */ Va(e);
    e.remove(), e = a;
  }
}
function ql(e) {
  var t = e.parent, a = e.prev, r = e.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = a));
}
function ta(e, t, a = !0) {
  var r = [];
  Bl(e, r, !0);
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
function Bl(e, t, a) {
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
        Bl(s, t, o ? a : !1);
      }
      s = l;
    }
  }
}
function fr(e) {
  Hl(e, !0);
}
function Hl(e, t) {
  if ((e.f & qt) !== 0) {
    e.f ^= qt, (e.f & St) === 0 && (ut(e, Et), Yn.ensure().schedule(e));
    for (var a = e.first; a !== null; ) {
      var r = a.next, s = (a.f & Kn) !== 0 || (a.f & $t) !== 0;
      Hl(a, s ? t : !1), a = r;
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
let qe = null;
function _n(e) {
  qe = e;
}
let gn = null;
function Kl(e) {
  Ye !== null && (gn ??= /* @__PURE__ */ new Set()).add(e);
}
let Ht = null, Yt = 0, Vt = null;
function cc(e) {
  Vt = e;
}
let Yl = 1, Qn = 0, na = Qn;
function Fs(e) {
  na = e;
}
function Ul() {
  return ++Yl;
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
      ) && Tl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Zt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    on === null && ut(e, St);
  }
  return !1;
}
function Wl(e, t, a = !0) {
  var r = e.reactions;
  if (r !== null && !(gn !== null && gn.has(e)))
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      (l.f & Pt) !== 0 ? Wl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (a ? ut(l, Et) : (l.f & St) !== 0 && ut(l, un), is(
        /** @type {Effect} */
        l
      ));
    }
}
function Gl(e) {
  var t = Ht, a = Yt, r = Vt, s = Ye, l = gn, o = Nt, c = cn, i = na, d = e.f;
  Ht = /** @type {null | Value[]} */
  null, Yt = 0, Vt = null, Ye = (d & ($t | Rn)) === 0 ? e : null, gn = null, xa(e.ctx), cn = !1, na = ++Qn, e.ac !== null && (mn(() => {
    e.ac.abort(Ga);
  }), e.ac = null);
  try {
    e.f |= cr;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= sa;
    var p = e.deps, h = Fe?.is_fork;
    if (Ht !== null) {
      var w;
      if (h || Ya(e, Yt), p !== null && Yt > 0)
        for (p.length = Yt + Ht.length, w = 0; w < Ht.length; w++)
          p[Yt + w] = Ht[w];
      else
        e.deps = p = Ht;
      if (cs() && (e.f & Zt) !== 0)
        for (w = Yt; w < p.length; w++)
          (p[w].reactions ??= []).push(e);
    } else !h && p !== null && Yt < p.length && (Ya(e, Yt), p.length = Yt);
    if (yl() && Vt !== null && !cn && p !== null && (e.f & (Pt | un | Et)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Vt.length; w++)
        Wl(
          Vt[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qn++, s.deps !== null)
        for (let y = 0; y < a; y += 1)
          s.deps[y].rv = Qn;
      if (t !== null)
        for (const y of t)
          y.rv = Qn;
      Vt !== null && (r === null ? r = Vt : r.push(.../** @type {Source[]} */
      Vt));
    }
    return (e.f & Hn) !== 0 && (e.f ^= Hn), _;
  } catch (y) {
    return xl(y);
  } finally {
    e.f ^= cr, Ht = t, Yt = a, Vt = r, Ye = s, gn = l, xa(o), cn = c, na = i;
  }
}
function uc(e, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Ko.call(a, e);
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
      l.ac.abort(Ga), l.ac = null, ut(l, Et);
    }), Wi(l), Ya(l, 0);
  }
}
function Ya(e, t) {
  var a = e.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      uc(e, a[r]);
}
function Ea(e) {
  var t = e.f;
  if ((t & Ut) === 0) {
    ut(e, St);
    var a = qe, r = sr;
    qe = e, sr = (t & ($t | Rn)) === 0;
    try {
      (t & (Qt | pl)) !== 0 ? oc(e) : us(e), Dl(e);
      var s = Gl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Yl;
      var l;
    } finally {
      sr = r, qe = a;
    }
  }
}
async function vr() {
  await Promise.resolve(), Vi();
}
function n(e) {
  var t = e.f, a = (t & Pt) !== 0;
  if (Ye !== null && !cn) {
    var r = qe !== null && (qe.f & Ut) !== 0;
    if (!r && (gn === null || !gn.has(e))) {
      var s = Ye.deps;
      if ((Ye.f & cr) !== 0)
        e.rv < Qn && (e.rv = Qn, Ht === null && s !== null && s[Yt] === e ? Yt++ : Ht === null ? Ht = [e] : Ht.push(e));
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
      return ((o.f & St) === 0 && o.reactions !== null || Xl(o)) && (c = ls(o)), ea.set(o, c), c;
    }
    var i = (o.f & Zt) === 0 && !cn && Ye !== null && (sr || (Ye.f & Zt) !== 0), d = (o.f & sa) === 0;
    Qa(o) && (i && (o.f |= Zt), Tl(o)), i && !d && (Al(o), Vl(o));
  }
  if (on?.has(e))
    return on.get(e);
  if ((e.f & Hn) !== 0)
    throw e.v;
  return e.v;
}
function Vl(e) {
  if (e.f |= Zt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Pt) !== 0 && (t.f & Zt) === 0 && (Al(
        /** @type {Derived} */
        t
      ), Vl(
        /** @type {Derived} */
        t
      ));
}
function Xl(e) {
  if (e.v === kt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & Pt) !== 0 && Xl(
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
const dc = ["touchstart", "touchmove"];
function fc(e) {
  return dc.includes(e);
}
const La = Symbol("events"), Jl = /* @__PURE__ */ new Set(), Wr = /* @__PURE__ */ new Set();
function vc(e, t, a, r = {}) {
  function s(l) {
    if (r.capture || Gr.call(t, l), !l.cancelBubble)
      return mn(() => a?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ln(() => {
    t.addEventListener(e, s, r);
  }) : t.addEventListener(e, s, r), s;
}
function Ot(e, t, a, r, s) {
  var l = { capture: r, passive: s }, o = vc(e, t, a, l);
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
    Jl.add(e[t]);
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
    Yo(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || a;
      }
    });
    var f = Ye, _ = qe;
    en(null), _n(null);
    try {
      for (var p, h = []; l !== null && l !== t; ) {
        try {
          var w = l[La]?.[r];
          w != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && w.call(l, e);
        } catch (y) {
          p ? h.push(y) : p = y;
        }
        if (e.cancelBubble) break;
        o++, l = o < s.length ? (
          /** @type {Element} */
          s[o]
        ) : null;
      }
      if (p) {
        for (let y of h)
          queueMicrotask(() => {
            throw y;
          });
        throw p;
      }
    } finally {
      e[La] = t, delete e.currentTarget, en(f), _n(_);
    }
  }
}
const hc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function pc(e) {
  return (
    /** @type {string} */
    hc?.createHTML(e) ?? e
  );
}
function Ql(e) {
  var t = nc("template");
  return t.innerHTML = pc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ma(e, t) {
  var a = (
    /** @type {Effect} */
    qe
  );
  a.nodes === null && (a.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var a = (t & bl) !== 0, r = (t & Ei) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ql(l ? e : "<!>" + e), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ xn(s)));
    var o = (
      /** @type {TemplateNode} */
      r || Nl ? document.importNode(s, !0) : s.cloneNode(!0)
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
function gc(e, t, a = "svg") {
  var r = !e.startsWith("<!>"), s = (t & bl) !== 0, l = `<${a}>${r ? e : "<!>" + e}</${a}>`, o;
  return () => {
    if (!o) {
      var c = (
        /** @type {DocumentFragment} */
        Ql(l)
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
      ), _ = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ma(f, _);
    } else
      Ma(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Zl(e, t) {
  return /* @__PURE__ */ gc(e, t, "svg");
}
function Tn(e = "") {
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
function _c(e, t) {
  return bc(e, t);
}
const $a = /* @__PURE__ */ new Map();
function bc(e, { target: t, anchor: a, props: r = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  ec();
  var i = void 0, d = sc(() => {
    var f = a ?? t.appendChild(Pn());
    qi(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        Je({});
        var w = (
          /** @type {ComponentContext} */
          Nt
        );
        l && (w.c = l), s && (r.$$events = s), Vr = o, i = e(h, r) || {}, Vr = !0, Qe();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), p = (h) => {
      for (var w = 0; w < h.length; w++) {
        var y = h[w];
        if (!_.has(y)) {
          _.add(y);
          var g = fc(y);
          for (const F of [t, document]) {
            var m = $a.get(F);
            m === void 0 && (m = /* @__PURE__ */ new Map(), $a.set(F, m));
            var S = m.get(y);
            S === void 0 ? (F.addEventListener(y, Gr, { passive: g }), m.set(y, 1)) : m.set(y, S + 1);
          }
        }
      }
    };
    return p(br(Jl)), Wr.add(p), () => {
      for (var h of _)
        for (const g of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            $a.get(g)
          ), y = (
            /** @type {number} */
            w.get(h)
          );
          --y == 0 ? (g.removeEventListener(h, Gr), w.delete(h), w.size === 0 && $a.delete(g)) : w.set(h, y);
        }
      Wr.delete(p), f !== a && f.parentNode?.removeChild(f);
    };
  });
  return mc.set(i, d), i;
}
let mc = /* @__PURE__ */ new WeakMap();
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
      Fe
    ), s = zl();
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
function Y(e, t, a = !1) {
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
const wc = Symbol("NaN");
function yc(e, t, a) {
  var r = new fs(e);
  Ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    wc), r.ensure(s, a);
  });
}
function Sn(e, t) {
  return t;
}
function kc(e, t, a) {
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
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      tc(f), f.append(d), e.items.clear();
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
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & _l) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Pn());
  }
  var f = null, _ = /* @__PURE__ */ ss(() => {
    var F = a();
    return (
      /** @type {V[]} */
      as(F) ? F : F == null ? [] : br(F)
    );
  }), p, h = /* @__PURE__ */ new Map(), w = !0;
  function y(F) {
    (S.effect.f & Ut) === 0 && (S.pending.delete(F), S.fallback = f, xc(S, p, o, t, r), f !== null && (p.length === 0 ? (f.f & pn) === 0 ? fr(f) : (f.f ^= pn, Ia(f, null, o)) : ta(f, () => {
      f = null;
    })));
  }
  function g(F) {
    S.pending.delete(F);
  }
  var m = Ja(() => {
    p = /** @type {V[]} */
    n(_);
    for (var F = p.length, P = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      Fe
    ), X = zl(), ee = 0; ee < F; ee += 1) {
      var ae = p[ee], D = r(ae, ee), C = w ? null : c.get(D);
      C ? (C.v && Sa(C.v, ae), C.i && Sa(C.i, ee), X && L.unskip_effect(C.e)) : (C = Sc(
        c,
        w ? o : qs ??= Pn(),
        ae,
        D,
        ee,
        s,
        t,
        a
      ), w || (C.e.f |= pn), c.set(D, C)), P.add(D);
    }
    if (F === 0 && l && !f && (w ? f = Jt(() => l(o)) : (f = Jt(() => l(qs ??= Pn())), f.f |= pn)), F > P.size && ri(), !w)
      if (h.set(L, P), X) {
        for (const [z, q] of c)
          P.has(z) || L.skip_effect(q.e);
        L.oncommit(y), L.ondiscard(g);
      } else
        y(L);
    n(_);
  }), S = { effect: m, items: c, pending: h, outrogroups: null, fallback: f };
  w = !1;
}
function Ca(e) {
  for (; e !== null && (e.f & $t) === 0; )
    e = e.next;
  return e;
}
function xc(e, t, a, r, s) {
  var l = (r & gi) !== 0, o = t.length, c = e.items, i = Ca(e.effect.first), d, f = null, _, p = [], h = [], w, y, g, m;
  if (l)
    for (m = 0; m < o; m += 1)
      w = t[m], y = s(w, m), g = /** @type {EachItem} */
      c.get(y).e, (g.f & pn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (m = 0; m < o; m += 1) {
    if (w = t[m], y = s(w, m), g = /** @type {EachItem} */
    c.get(y).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(g), C.done.delete(g);
    if ((g.f & qt) !== 0 && (fr(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & pn) !== 0)
      if (g.f ^= pn, g === i)
        Ia(g, null, a);
      else {
        var S = f ? f.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), qn(e, f, g), qn(e, g, S), Ia(g, S, a), f = g, p = [], h = [], i = Ca(f.next);
        continue;
      }
    if (g !== i) {
      if (d !== void 0 && d.has(g)) {
        if (p.length < h.length) {
          var F = h[0], P;
          f = F.prev;
          var L = p[0], X = p[p.length - 1];
          for (P = 0; P < p.length; P += 1)
            Ia(p[P], F, a);
          for (P = 0; P < h.length; P += 1)
            d.delete(h[P]);
          qn(e, L.prev, X.next), qn(e, f, L), qn(e, X, F), i = F, f = X, m -= 1, p = [], h = [];
        } else
          d.delete(g), Ia(g, i, a), qn(e, g.prev, g.next), qn(e, g, f === null ? e.effect.first : f.next), qn(e, f, g), f = g;
        continue;
      }
      for (p = [], h = []; i !== null && i !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(i), h.push(i), i = Ca(i.next);
      if (i === null)
        continue;
    }
    (g.f & pn) === 0 && p.push(g), f = g, i = Ca(g.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (Xr(e, br(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var ee = [];
    if (d !== void 0)
      for (g of d)
        (g.f & qt) === 0 && ee.push(g);
    for (; i !== null; )
      (i.f & qt) === 0 && i !== e.fallback && ee.push(i), i = Ca(i.next);
    var ae = ee.length;
    if (ae > 0) {
      var D = (r & _l) !== 0 && o === 0 ? a : null;
      if (l) {
        for (m = 0; m < ae; m += 1)
          ee[m].nodes?.a?.measure();
        for (m = 0; m < ae; m += 1)
          ee[m].nodes?.a?.fix();
      }
      kc(e, ee, D);
    }
  }
  l && ln(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function Sc(e, t, a, r, s, l, o, c) {
  var i = (o & hi) !== 0 ? (o & _i) === 0 ? /* @__PURE__ */ Ji(a, !1, !1) : ra(a) : null, d = (o & pi) !== 0 ? ra(s) : null;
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
const Ec = () => performance.now(), En = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ec(),
  tasks: /* @__PURE__ */ new Set()
};
function $l() {
  const e = En.now();
  En.tasks.forEach((t) => {
    t.c(e) || (En.tasks.delete(t), t.f());
  }), En.tasks.size !== 0 && En.tick($l);
}
function Mc(e) {
  let t;
  return En.tasks.size === 0 && En.tick($l), {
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
function Tc(e) {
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
    const o = Tc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Ac = (e) => e;
function hr(e, t, a, r) {
  var s = (e & ki) !== 0, l = (e & xi) !== 0, o = s && l, c = (e & Si) !== 0, i = o ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, p, h;
  function w() {
    return mn(() => d ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var y = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || p?.abort(), p = Jr(
        t,
        w(),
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
        w(),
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
    qe
  );
  if ((g.nodes.t ??= []).push(y), s && Vr) {
    var m = c;
    if (!m) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & Kn) !== 0; )
        for (; (S = S.parent) && (S.f & Qt) === 0; )
          ;
      m = !S || (S.f & sa) !== 0;
    }
    m && Pa(() => {
      Ft(() => y.in());
    });
  }
}
function Jr(e, t, a, r, s, l) {
  var o = r === 1;
  if (Vo(t)) {
    var c, i = !1;
    return ln(() => {
      if (!i) {
        var m = t({ direction: o ? "in" : "out" });
        c = Jr(e, m, a, r, s, l);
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
  const { delay: d = 0, css: f, tick: _, easing: p = Ac } = t;
  var h = [];
  if (o && a === void 0 && (_ && _(0, 1), f)) {
    var w = Bs(f(0, 1));
    h.push(w, w);
  }
  var y = () => 1 - r, g = e.animate(h, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var m = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - m, F = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), P = [];
    if (F > 0) {
      var L = !1;
      if (f)
        for (var X = Math.ceil(F / 16.666666666666668), ee = 0; ee <= X; ee += 1) {
          var ae = m + S * p(ee / X), D = Bs(f(ae, 1 - ae));
          P.push(D), L ||= D.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), y = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return m + S * p(C / F);
      }, _ && Mc(() => {
        if (g.playState !== "running") return !1;
        var C = y();
        return _(C, 1 - C), !0;
      });
    }
    g = e.animate(P, { duration: F, fill: "forwards" }), g.onfinish = () => {
      y = () => r, _?.(r, 1 - r), l();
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
    t: () => y()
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
function eo(e) {
  var t, a, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (a = eo(e[t])) && (r && (r += " "), r += a);
  } else for (a in e) e[a] && (r && (r += " "), r += a);
  return r;
}
function Pc() {
  for (var e, t, a = 0, r = "", s = arguments.length; a < s; a++) (e = arguments[a]) && (t = eo(e)) && (r && (r += " "), r += t);
  return r;
}
function Rc(e) {
  return typeof e == "object" ? Pc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Cc(e, t, a) {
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
function jc(e, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Ks(r)), s && (a += Ks(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(e);
}
function Ce(e, t, a, r, s, l) {
  var o = (
    /** @type {any} */
    e[Br]
  );
  if (o !== a || o === void 0) {
    var c = Cc(a, r, l);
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
    var l = jc(t, r);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Hr] = t;
  } else r && (Array.isArray(r) ? (Ar(e, a?.[0], r[0]), Ar(e, a?.[1], r[1], "important")) : Ar(e, a, r));
  return r;
}
function za(e, t, a = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!as(t))
      return Ai();
    for (var r of e.options)
      r.selected = t.includes(Ys(r));
    return;
  }
  for (r of e.options) {
    var s = Ys(r);
    if ($i(s, t)) {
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
const Oc = Symbol("is custom element"), Nc = Symbol("is html"), Lc = ti ? "progress" : "PROGRESS";
function pa(e, t) {
  var a = hs(e);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Lc) || (e.value = t ?? "");
}
function Ic(e, t) {
  var a = hs(e);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Me(e, t, a, r) {
  var s = hs(e);
  s[t] !== (s[t] = a) && (t === "loading" && (e[ei] = a), a == null ? e.removeAttribute(t) : typeof a != "string" && zc(e).includes(t) ? e[t] = a : e.setAttribute(t, a));
}
function hs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[gl] ??= {
      [Oc]: e.nodeName.includes("-"),
      [Nc]: e.namespaceURI === Mi
    }
  );
}
var Us = /* @__PURE__ */ new Map();
function zc(e) {
  var t = e.getAttribute("is") || e.nodeName, a = Us.get(t);
  if (a) return a;
  Us.set(t, a = []);
  for (var r, s = e, l = Element.prototype; l !== s; ) {
    r = Uo(s);
    for (var o in r)
      r[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && a.push(o);
    s = vl(s);
  }
  return a;
}
function to(e, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  zi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Pr(e) ? Rr(l) : l, a(l), Fe !== null && r.add(Fe), await vr(), l !== (l = t())) {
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
  Ft(t) == null && e.value && (a(Pr(e) ? Rr(e.value) : e.value), Fe !== null && r.add(Fe)), wr(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Fe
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
var Fc = /* @__PURE__ */ new ps({
  box: "border-box"
});
function Ua(e, t, a) {
  var r = Fc.observe(e, () => a(e[t]));
  Pa(() => (Ft(() => a(e[t])), r));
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
    qe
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
      }, f = i.teardown;
      i.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Dc(e, t, a = t) {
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
  }), Pa(s), Xa(() => {
    removeEventListener("scroll", s);
  });
}
function no(e, t) {
  Ii(window, ["resize"], () => mn(() => t(window[e])));
}
function ne(e, t, a, r) {
  var s = !0, l = (a & wi) !== 0, o = (a & yi) !== 0, c = (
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
  let _;
  if (l) {
    var p = $n in e || $o in e;
    _ = ma(e, t)?.set ?? (p && t in e ? (P) => e[t] = P : void 0);
  }
  var h, w = !1;
  l ? [h, w] = Oi(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && r !== void 0 && (h = f(), _ && (ci(), _(h)));
  var y;
  if (y = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? f() : (i = !0, P);
  }, (a & mi) === 0)
    return y;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, L) {
        return arguments.length > 0 ? ((!L || g || w) && _(L ? y() : P), P) : y();
      })
    );
  }
  var m = !1, S = ((a & bi) !== 0 ? Ka : ss)(() => (m = !1, y()));
  l && n(S);
  var F = (
    /** @type {Effect} */
    qe
  );
  return (
    /** @type {() => V} */
    (function(P, L) {
      if (arguments.length > 0) {
        const X = L ? n(S) : l ? Ge(P) : P;
        return b(S, X), m = !0, c !== void 0 && (c = X), P;
      }
      return Cn && m || (F.f & Ut) !== 0 ? S.v : n(S);
    })
  );
}
function tn(e) {
  Nt === null && ni(), xt(() => {
    const t = Ft(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const qc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(qc);
function Bc(e) {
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
  const a = await fetch(e + Bc(t));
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
function Hc() {
  let e = 0, t = 0;
  return async function(r) {
    const s = ++e, l = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Kc(e, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => e(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), e(...s);
  }, r;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function Rt(e) {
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
}, ao = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Yc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, pr = (e) => Yc[e.hint], ro = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Qr = (e) => e ? Ba(e) : "No reliable date";
function Uc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Vn = (e, t, a = t + "s") => `${Ke(e)} ${e === 1 ? t : a}`, Zr = (e, t) => [e && Vn(e, "photo"), t && Vn(t, "video")].filter(Boolean).join(" and ");
var ha = /* @__PURE__ */ T('<li class="svelte-7wjaef"> </li>'), Wc = /* @__PURE__ */ T(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Gc = /* @__PURE__ */ T(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Vc = /* @__PURE__ */ T('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Xc = /* @__PURE__ */ T('<p class="why svelte-7wjaef"> </p>'), Jc = /* @__PURE__ */ T('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Qc = /* @__PURE__ */ T('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Zc(e, t) {
  Je(t, !0);
  const a = /* @__PURE__ */ B(() => t.batch.summary), r = /* @__PURE__ */ B(() => Zr(n(a).photos, n(a).videos)), s = /* @__PURE__ */ B(() => Object.values(n(a).other).reduce((I, G) => I + G, 0)), l = /* @__PURE__ */ B(() => Object.keys(n(a).other).slice(0, 6).join(" "));
  var o = Qc(), c = u(o), i = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} copied into the library and checked`), [() => Rt(n(a).bytes)]), x(I, G);
    };
    Y(f, (I) => {
      n(a).bytes && I(_);
    });
  }
  var p = v(f, 2);
  {
    var h = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} turned down, and remembered for next time`), [() => Ke(n(a).discarded)]), x(I, G);
    };
    Y(p, (I) => {
      n(a).discarded && I(h);
    });
  }
  var w = v(p, 2);
  {
    var y = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} already in the library`), [() => Vn(n(a).library, "file was", "files were")]), x(I, G);
    };
    Y(w, (I) => {
      n(a).library && I(y);
    });
  }
  var g = v(w, 2);
  {
    var m = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} you turned down before`), [() => Vn(n(a).turned_down, "file", "files")]), x(I, G);
    };
    Y(g, (I) => {
      n(a).turned_down && I(m);
    });
  }
  var S = v(g, 2);
  {
    var F = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} of another here`), [
        () => Vn(n(a).repeats, "file was a repeat", "files were repeats")
      ]), x(I, G);
    };
    Y(S, (I) => {
      n(a).repeats && I(F);
    });
  }
  var P = v(S, 2);
  {
    var L = (I) => {
      var G = ha(), V = u(G);
      O((te) => M(V, `${te ?? ""} (${n(l) ?? ""})`), [
        () => Vn(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), x(I, G);
    };
    Y(P, (I) => {
      n(s) && I(L);
    });
  }
  var X = v(d, 2);
  {
    var ee = (I) => {
      var G = Wc(), V = v(u(G), 2), te = u(V);
      O(() => M(te, t.batch.source)), x(I, G);
    }, ae = (I) => {
      var G = Gc(), V = v(u(G), 2), te = u(V);
      O(() => M(te, t.batch.source)), x(I, G);
    }, D = (I) => {
      var G = Jc(), V = Ie(G), te = v(u(V)), de = v(te), pe = u(de), fe = v(de), ie = v(V, 2), N = u(ie);
      Ue(N, 17, () => n(a).problems, (le) => le.name + le.why, (le, ge) => {
        var K = Vc(), ue = u(K), Ee = u(ue), ye = v(ue, 2), ce = u(ye);
        O(() => {
          M(Ee, n(ge).name), M(ce, n(ge).why);
        }), x(le, K);
      });
      var re = v(N, 2);
      {
        var $ = (le) => {
          var ge = Xc(), K = u(ge);
          O((ue) => M(K, `and ${ue ?? ""} more`), [
            () => Ke(n(a).problem_count - n(a).problems.length)
          ]), x(le, ge);
        };
        Y(re, (le) => {
          n(a).problem_count > n(a).problems.length && le($);
        });
      }
      O(
        (le) => {
          M(te, ` ${le ?? ""} in `), M(pe, t.batch.source), M(fe, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Vn(n(a).problem_count, "file")]
      ), x(I, G);
    };
    Y(X, (I) => {
      n(a).complete ? I(ee) : n(a).checked ? I(D, -1) : I(ae, 1);
    });
  }
  var C = v(X, 2), z = u(C), q = v(z, 2);
  O(() => M(i, n(r) ? `${n(r)} added` : "Nothing new was added")), Q("click", z, function(...I) {
    t.onread?.apply(this, I);
  }), Q("click", q, function(...I) {
    t.onread?.apply(this, I);
  }), x(e, o), Qe();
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
}, $c = [
  { dark: "tint", light: "tintLight", base: Xn },
  { dark: "sheet", light: "sheetLight", base: Mn },
  { dark: "control", light: "controlLight", base: Mn },
  { dark: "ink", light: "inkLight", base: Mn },
  { dark: "tally", light: "tallyLight", base: Mn },
  { dark: "tallyInk", light: "tallyInkLight", base: Mn }
], es = /* @__PURE__ */ new Set();
let sn = { ...Mn };
function eu() {
  return sn;
}
function jr(e) {
  sn = au(e), gs();
  for (const t of es) t(sn);
  return sn;
}
function tu(e) {
  return es.add(e), () => es.delete(e);
}
function Fa(e, t) {
  const a = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(a) ? a : t;
}
function nu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: At(Fa(e.r, t.r), 0, 255),
    g: At(Fa(e.g, t.g), 0, 255),
    b: At(Fa(e.b, t.b), 0, 255),
    a: At(Fa(e.a, t.a), 0, 1)
  };
}
function au(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const [r, s] of Object.entries(Mn))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = nu(t[r], s) : a[r] = Fa(t[r], s);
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
  const a = 0.4 + At(e, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - At(t, 0, 100) / 100) };
}
function Qs(e, t) {
  const a = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? At(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return At(l ** (0.1 + At(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ru = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function su(e, t, a) {
  const r = At(a.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(a.shapeRadius, s, l), c = s - o, i = l - o, d = 8, f = [];
  for (let h = 0; h <= d; h++) {
    const w = h / d * (Math.PI / 2);
    f.push([o * Math.cos(w) ** (2 / r), o * Math.sin(w) ** (2 / r)]);
  }
  const _ = [], p = (h, w, y, g) => {
    let m = Math.atan2(h, -w);
    m < 0 && (m += Math.PI * 2);
    let S = Math.atan2(g, y);
    S < 0 && (S += Math.PI * 2);
    const F = ct(Qs(S, a), 3);
    _.push(`rgba(255, 255, 255, ${F}) ${ct(m / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -l, 0, 1);
  for (const [h, w, y] of ru)
    for (let g = 0; g <= d; g++) {
      const [m, S] = f[y ? d - g : g];
      p(h * (c + m), w * (i + S), h * m ** (r - 1), -w * S ** (r - 1));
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
    String(ct(At(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${ct(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(ct(Math.log2(At(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${ct(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${ct(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${ct(At(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${ct(r.width)}px`), t.setProperty("--glass-glare-blur", `${ct(r.blur)}px`);
}
function At(e, t, a) {
  return e < t ? t : e > a ? a : e;
}
function lu(e, t, a, r, s, l) {
  const o = Math.abs(e) - a + s, c = Math.abs(t) - r + s, i = Math.max(o, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + f - s;
}
function ou(e, t, a) {
  const r = e / 2, s = t / 2, l = At(a.shapeRoundness, 2, 7), o = Math.min(a.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(a.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, a.refFactor), d = (p, h) => lu(p - r, h - s, r, s, o, l), f = 256, _ = new Float32Array(f + 1);
  for (let p = 0; p <= f; p++) {
    const h = 1 - p / f, w = Math.asin(At(h * h, 0, 1)), y = Math.asin(At(Math.sin(w) / i, 0, 1));
    _[p] = Math.tan(w - y) * c;
  }
  return (p, h) => {
    const w = -d(p, h);
    if (w < 0 || w >= c) return null;
    const y = _[Math.round(w / c * f)];
    if (y === 0) return null;
    const g = 0.75, m = d(p + g, h) - d(p - g, h), S = d(p, h + g) - d(p, h - g), F = Math.hypot(m, S);
    if (F === 0) return null;
    const P = -y / F;
    return { dx: m * P, dy: S * P };
  };
}
function iu(e, t, a) {
  const r = document.createElement("canvas");
  r.width = e, r.height = t;
  const s = r.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let p = 0; p < t; p++)
    for (let h = 0; h < e; h++) {
      const w = a(h + 0.5, p + 0.5);
      if (!w) continue;
      const y = p * e + h;
      i[y] = w.dx, d[y] = w.dy;
      const g = Math.hypot(w.dx, w.dy);
      g > f && (f = g);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let p = 0; p < c; p++) {
    const h = p * 4;
    o[h] = 128 + At(Math.round(i[p] * _), -127, 127), o[h + 1] = 128 + At(Math.round(d[p] * _), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: r.toDataURL(), scale: f * 2 };
}
const Or = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Nr(e, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${ct(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
let ja = null, cu = 0;
function uu() {
  if (ja) return ja;
  const e = document.createElementNS($r, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ja = document.createElementNS($r, "defs"), e.appendChild(ja), document.body.appendChild(e), ja;
}
function fn(e) {
  const t = `glass-refract-${++cu}`, a = document.createElementNS($r, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), uu().appendChild(a);
  let r = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", sn.blurEdge ? "" : d), e.style.setProperty("--glass-post", sn.blurEdge ? d : "");
  }
  function _() {
    const m = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return m.endsWith("px") ? { ...sn, shapeRadius: Number.parseFloat(m) } : sn;
  }
  function p() {
    r < 2 || s < 2 || e.style.setProperty("--glass-glare", su(r, s, _()));
  }
  function h() {
    if (r < 2 || s < 2) return;
    const m = _(), S = iu(r, s, ou(r, s, m)), F = m.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${S.url}" result="map"/>` + Nr(S.scale * (1 + F), Or[0], "r") + Nr(S.scale, Or[1], "g") + Nr(S.scale * (1 - F), Or[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), i = c.map((P) => sn[P]).join(" ");
  }
  function w() {
    o || (o = requestAnimationFrame(() => {
      o = 0, h();
    }));
  }
  const y = new ResizeObserver(([m]) => {
    const S = m.borderBoxSize?.[0], F = S ? { w: Math.round(S.inlineSize), h: Math.round(S.blockSize) } : { w: Math.round(m.contentRect.width), h: Math.round(m.contentRect.height) };
    F.w === r && F.h === s || (r = F.w, s = F.h, p(), w());
  });
  y.observe(e);
  const g = tu(() => {
    p(), c.map((m) => sn[m]).join(" ") !== i ? w() : f();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), g(), y.disconnect(), a.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const du = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function so(e) {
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
    const [i, d] = du[e.key] ?? [];
    if (!i) return;
    const f = t.closest("[data-row]");
    if (f && i === "x") c = Oa(f)[Oa(f).indexOf(t) + d];
    else if (f) {
      const _ = Oa(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + d];
    else {
      const _ = [...a.querySelectorAll("[data-col]")], p = _[_.indexOf(s) + d], h = p ? Oa(p) : [];
      c = h.find((w) => w.dataset.current === "true") ?? h[0];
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
var fu = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), vu = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function lo(e, t) {
  Je(t, !0);
  let a = ne(t, "items", 19, () => []), r = ne(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(0);
  xt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var i = vu();
  Ot("pointerdown", Dt, (f) => n(s) && !n(s).contains(f.target) && r()()), Ot("scroll", Dt, () => r()()), Ot("blur", Dt, () => r()()), Ot("keydown", Dt, (f) => (f.key === "Escape" || f.key === "Tab") && r()());
  let d;
  Ue(i, 21, a, (f) => f.label, (f, _) => {
    var p = fu(), h = u(p), w = u(h);
    O(() => M(w, n(_).label)), Q("click", p, () => c(n(_))), x(f, p);
  }), bn(i, (f) => b(s, f), () => n(s)), dn(i, (f) => fn?.(f)), O(() => d = vt(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...f) {
    so?.apply(this, f);
  }), Q("contextmenu", i, (f) => f.preventDefault()), hr(1, i, () => gr, () => ({ duration: 140 })), hr(2, i, () => gr, () => ({ duration: 90 })), x(e, i), Qe();
}
at(["keydown", "contextmenu", "click"]);
var hu = /* @__PURE__ */ T('<button class="menu">Back</button>'), pu = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Lr(e, t) {
  Je(t, !0);
  let a = ne(t, "back", 3, !0), r = /* @__PURE__ */ J(void 0);
  xt(() => n(r).showModal());
  var s = pu(), l = u(s), o = u(l), c = v(l, 2);
  vs(c, () => t.children);
  var i = v(c, 2), d = u(i);
  {
    var f = (h) => {
      var w = hu();
      Q("click", w, function(...y) {
        t.onno?.apply(this, y);
      }), x(h, w);
    };
    Y(d, (h) => {
      a() && h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  dn(s, (h) => fn?.(h)), bn(s, (h) => b(r, h), () => n(r)), O(() => {
    M(o, t.title), M(p, t.yes);
  }), Ot("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", _, function(...h) {
    t.onyes?.apply(this, h);
  }), x(e, s), Qe();
}
at(["keydown", "click"]);
const Gn = 236, gu = 300, _r = 6, ga = 8, oo = 12, _u = 38, Zs = 58, io = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function bu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: ro(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((l) => l.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function mu(e, t) {
  const a = [];
  let r = 0, s = [];
  const l = () => {
    s.length && (r = $s(a, s, r, t)), s = [];
  }, o = bu(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((f) => f.day === c), d = i.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    a.push({ day: c, top: r, height: Zs, indices: d }), r += Zs;
    for (const f of i) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (_a([_], t) < Gn * 0.8) {
        l();
        let w = [], y = !0;
        for (const g of f.items)
          w.push(g), _a([{ unit: f, items: w }], t) <= Gn && (r = $s(a, [{ unit: f, items: w, first: y }], r, t), w = [], y = !1);
        w.length && (s = [{ unit: f, items: w, first: y }]), l();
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
function co(e, t) {
  return Zn(e) || Zn(t) ? oo : _r;
}
function _a(e, t) {
  let a = t, r = 0;
  return e.forEach((s, l) => {
    a -= _r * (s.items.length - 1) + (Zn(s) ? ga * 2 : 0), l && (a -= co(e[l - 1], s));
    for (const o of s.items) r += io(o);
  }), r ? a / r : 1 / 0;
}
function $s(e, t, a, r) {
  const s = _a(t, r), l = s <= gu ? s : Gn, o = Math.round(l), c = t.some(Zn), i = c ? t.some((h) => Zn(h) && h.first) ? _u : ga : 0, d = [], f = [];
  let _ = 0;
  t.forEach((h, w) => {
    w && (_ += co(t[w - 1], h));
    const y = Math.round(_);
    if (Zn(h) && (_ += ga), h.items.forEach((g, m) => {
      m && (_ += _r);
      const S = Math.round(_);
      _ += io(g) * l, d.push({ index: g.index, twin: g.twin, x: S, y: i, w: Math.round(_) - S, h: o });
    }), Zn(h)) {
      _ += ga;
      const { g, size: m } = h.unit;
      f.push({ g, size: m, x: y, w: Math.round(_) - y, h: i + o + ga, label: h.first });
    }
  });
  const p = i + o + (c ? ga : 0);
  return e.push({ top: a, height: p, tiles: d, panels: f }), a + p + (c ? oo : _r);
}
function wu(e, t, a) {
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
function uo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) t.set(a.g, [...t.get(a.g) ?? [], a]);
  return t;
}
const tl = (e, t, a) => {
  const r = uo(t);
  return t.filter((s) => ts[e].has(s, r, a));
};
function fo(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, l = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, c = (a >> 18 & 31) / 31, i = a >> 23, d = (r >> 3 & 63) / 63, f = (r >> 9 & 63) / 63, _ = r >> 15, p = Math.max(3, _ ? i ? 5 : 7 : r & 7), h = Math.max(3, _ ? r & 7 : i ? 5 : 7);
    let w = i ? 6 : 5, y = 0;
    const g = (q, I, G) => {
      const V = [];
      for (let te = 0; te < I; te++)
        for (let de = te ? 0 : 1; de * I < q * (I - te); de++) {
          const pe = t[w + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          V.push((pe / 7.5 - 1) * G);
        }
      return V;
    }, m = g(p, h, c), S = g(3, 3, d * 1.25), F = g(3, 3, f * 1.25), P = p / h, L = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), X = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), ee = document.createElement("canvas");
    ee.width = L, ee.height = X;
    const ae = ee.getContext("2d"), D = ae.createImageData(L, X), C = [], z = [];
    for (let q = 0, I = 0; q < X; q++)
      for (let G = 0; G < L; G++, I += 4) {
        let V = s, te = l, de = o;
        for (let N = 0; N < p; N++) C[N] = Math.cos(Math.PI / L * (G + 0.5) * N);
        for (let N = 0; N < h; N++) z[N] = Math.cos(Math.PI / X * (q + 0.5) * N);
        for (let N = 0, re = 0; N < h; N++)
          for (let $ = N ? 0 : 1; $ * h < p * (h - N); $++, re++)
            V += m[re] * C[$] * z[N] * 2;
        for (let N = 0, re = 0; N < 3; N++)
          for (let $ = N ? 0 : 1; $ < 3 - N; $++, re++) {
            const le = C[$] * z[N] * 2;
            te += S[re] * le, de += F[re] * le;
          }
        const pe = V - 2 / 3 * te, fe = (3 * V - pe + de) / 2, ie = fe - de;
        D.data[I] = Math.max(0, Math.min(255, Math.round(255 * fe))), D.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * ie))), D.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * pe))), D.data[I + 3] = 255;
      }
    return ae.putImageData(D, 0, 0), ee.toDataURL();
  } catch {
    return null;
  }
}
var yu = /* @__PURE__ */ T("<span> </span>"), ku = /* @__PURE__ */ T('<span class="gone svelte-1q5l86f"> </span>'), xu = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Su(e, t) {
  Je(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    pr(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = xu();
  let s, l;
  var o = u(r), c = u(o), i = v(o, 2);
  Ue(i, 20, () => n(a), (h) => h, (h, w) => {
    var y = yu();
    let g;
    var m = u(y);
    O(
      (S) => {
        g = Ce(y, 1, "svelte-1q5l86f", null, g, S), M(m, w);
      },
      [
        () => ({ best: w === "Best", hint: w === pr(t.shot) })
      ]
    ), x(h, y);
  });
  var d = v(i, 2);
  {
    var f = (h) => {
      var w = ku(), y = u(w);
      O(() => M(y, t.shot.old ? "Turned down before" : "Discarded")), x(h, w);
    };
    Y(d, (h) => {
      t.kept || h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  O(
    (h, w) => {
      s = Ce(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Me(r, "data-shot", t.shot.s), l = vt(r, "", l, h), Me(o, "aria-label", t.shot.files[0]), Me(c, "src", w), Me(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), M(p, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${fo(t.shot.th)})` : null
      }),
      () => ao(t.shot)
    ]
  ), Q("contextmenu", r, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", o, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", _, function(...h) {
    t.onflip?.apply(this, h);
  }), x(e, r), Qe();
}
at(["contextmenu", "click"]);
const vo = "photos.theme", ho = "dark";
function po() {
  return document.documentElement.dataset.theme === "light" ? "light" : ho;
}
function Eu() {
  const e = localStorage.getItem(vo), t = e === "dark" || e === "light" ? e : ho;
  return document.documentElement.dataset.theme = t, t;
}
function go(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(vo, e), e;
}
var Mu = /* @__PURE__ */ Zl('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Tu = /* @__PURE__ */ Zl('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Au = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ns(e, t) {
  Je(t, !0);
  let a = /* @__PURE__ */ J(Ge(po()));
  const r = /* @__PURE__ */ B(() => n(a) === "dark" ? "White background" : "Black background");
  var s = Au(), l = u(s), o = u(l);
  {
    var c = (d) => {
      var f = Mu();
      x(d, f);
    }, i = (d) => {
      var f = Tu();
      x(d, f);
    };
    Y(o, (d) => {
      n(a) === "dark" ? d(c) : d(i, -1);
    });
  }
  O(() => {
    Me(s, "title", n(r)), Me(s, "aria-label", n(r));
  }), Q("click", s, () => b(a, go(n(a) === "dark" ? "light" : "dark"), !0)), x(e, s), Qe();
}
at(["click"]);
var Pu = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), Ru = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function _o(e, t) {
  Je(t, !0);
  let a = ne(t, "children", 3, void 0), r = ne(t, "wide", 3, !1), s = ne(t, "height", 15, 0);
  var l = Ru();
  let o;
  var c = u(l), i = u(c), d = u(i), f = v(i, 2), _ = u(f);
  {
    var p = (g) => {
      var m = An(), S = Ie(m);
      vs(S, a), x(g, m);
    }, h = (g) => {
      var m = Pu();
      x(g, m);
    };
    Y(_, (g) => {
      a() ? g(p) : g(h, -1);
    });
  }
  var w = v(f, 2), y = u(w);
  ns(y, {}), dn(c, (g) => fn?.(g)), Pa(() => Ua(c, "clientHeight", s)), O(() => o = Ce(l, 1, "topbar svelte-1i8pk67", null, o, { wide: r() })), Q("click", d, () => location.assign("/")), x(e, l), Qe();
}
at(["click"]);
var Cu = /* @__PURE__ */ T("<span> </span>"), ju = /* @__PURE__ */ T('<span class="tag hint svelte-nogjv9"> </span>'), Ou = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Nu = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Lu = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Iu = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), zu = /* @__PURE__ */ T('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Fu = /* @__PURE__ */ T('<link rel="preload" as="image"/>'), Du = /* @__PURE__ */ T('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function qu(e, t) {
  Je(t, !0);
  const a = /* @__PURE__ */ B(() => t.members[t.index]), r = /* @__PURE__ */ B(() => t.members.map((ce, ve) => ({ item: ce, at: ve })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ B(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  xt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var o = Du(), c = u(o), i = u(c), d = u(i), f = u(d), _ = v(d, 2), p = u(_), h = v(i, 2);
  {
    var w = (ce) => {
      var ve = Cu();
      let be;
      var Ae = u(ve);
      O(() => {
        be = Ce(ve, 1, "tag svelte-nogjv9", null, be, { best: t.best }), M(Ae, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), x(ce, ve);
    };
    Y(h, (ce) => {
      t.groupSize > 1 && ce(w);
    });
  }
  var y = v(h, 2);
  {
    var g = (ce) => {
      var ve = ju(), be = u(ve);
      O((Ae) => M(be, Ae), [() => pr(n(a))]), x(ce, ve);
    }, m = /* @__PURE__ */ B(() => pr(n(a)));
    Y(y, (ce) => {
      n(m) && ce(g);
    });
  }
  var S = v(y, 4), F = u(S), P = v(S, 2), L = v(c, 2);
  let X;
  var ee = u(L), ae = v(ee, 2);
  let D;
  var C = u(ae);
  yc(C, () => n(a).s, (ce) => {
    var ve = Ou();
    O((be) => Me(ve, "src", be), [() => Xs(n(a))]), x(ce, ve);
  });
  var z = v(C, 2);
  {
    var q = (ce) => {
      var ve = Nu();
      x(ce, ve);
    };
    Y(z, (ce) => {
      n(a).twin && ce(q);
    });
  }
  var I = v(ae, 2);
  {
    var G = (ce) => {
      var ve = Lu(), be = u(ve), Ae = v(be, 2), Le = u(Ae);
      O(
        (et) => {
          Me(be, "src", `/d/${n(a).twin.s ?? ""}.webp`), M(Le, `Already in your library${et ?? ""}`);
        },
        [
          () => n(a).twin.t ? `, ${Qr(n(a).twin.t.slice(0, 10))}` : ""
        ]
      ), x(ce, ve);
    };
    Y(I, (ce) => {
      n(a).twin && ce(G);
    });
  }
  var V = v(I, 2), te = v(L, 2), de = u(te);
  Ue(de, 21, () => n(r), ({ item: ce, at: ve }) => ce.s, (ce, ve) => {
    let be = () => n(ve).item, Ae = () => n(ve).at;
    var Le = Iu();
    let et;
    var Oe = u(Le);
    O(
      (xe) => {
        et = Ce(Le, 1, "small svelte-nogjv9", null, et, {
          now: Ae() === t.index,
          out: !t.kept[be().s],
          linked: Ae() > 0 && t.members[Ae() - 1].g === be().g
        }), Me(Le, "aria-label", be().files[0]), Me(Oe, "src", xe);
      },
      [() => ao(be())]
    ), Q("click", Le, () => t.ongo(Ae() - t.index)), x(ce, Le);
  }), bn(de, (ce) => b(l, ce), () => n(l));
  var pe = v(de, 2), fe = u(pe);
  let ie;
  var N = u(fe), re = v(fe, 2), $ = u(re), le = v($), ge = u(le), K = v(re, 2);
  {
    var ue = (ce) => {
      var ve = zu();
      Q("click", ve, function(...be) {
        t.onbest?.apply(this, be);
      }), x(ce, ve);
    };
    Y(K, (ce) => {
      t.groupSize > 1 && ce(ue);
    });
  }
  var Ee = v(te, 2);
  {
    var ye = (ce) => {
      var ve = Fu();
      O((be) => Me(ve, "href", be), [() => Xs(n(s))]), x(ce, ve);
    };
    Y(Ee, (ce) => {
      n(s) && ce(ye);
    });
  }
  O(
    (ce, ve, be, Ae) => {
      Me(o, "aria-label", n(a).files[0]), M(f, ce), M(p, `${ve ?? ""}${be ?? ""} · ${Ae ?? ""}`), M(F, `${t.index + 1} of ${t.members.length ?? ""}`), X = Ce(L, 1, "stage svelte-nogjv9", null, X, { pair: n(a).twin }), ee.disabled = t.index === 0, D = Ce(ae, 1, "svelte-nogjv9", null, D, { out: !t.kept[n(a).s] }), V.disabled = !n(s), ie = Ce(fe, 1, "state svelte-nogjv9", null, ie, { gone: !t.kept[n(a).s] }), M(N, t.kept[n(a).s] ? "Keeping" : "Discarded"), M($, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), M(ge, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Qr(ro(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Rt(n(a).bytes)
    ]
  ), Q("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", ee, () => t.ongo(-1)), Q("click", V, () => t.ongo(1)), Q("click", re, function(...ce) {
    t.onflip?.apply(this, ce);
  }), x(e, o), Qe();
}
at(["click"]);
var Bu = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hu = /* @__PURE__ */ T('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Ku = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Yu = /* @__PURE__ */ T('<div class="panel svelte-1bn1j5r"><!></div>'), Uu = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Wu = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), Gu = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Vu = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), Xu = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Ju = /* @__PURE__ */ T('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Qu = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Zu = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), $u = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ed = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl>'), td = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function nd(e, t) {
  Je(t, !0);
  let a = ne(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Ge({})), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), f = /* @__PURE__ */ J(0), _ = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), p = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ J([]), y = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ J(0), m = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(800), F = /* @__PURE__ */ J(56);
  const P = /* @__PURE__ */ B(() => uo(n(s))), L = /* @__PURE__ */ B(() => new Set([...n(P).values()].filter((k) => k.length > 1).map((k) => el(k).s))), X = /* @__PURE__ */ B(() => mu(n(d), n(g))), ee = /* @__PURE__ */ B(() => n(X).rows.filter((k) => k.top + k.height > n(m) - r && k.top < n(m) + n(S) + r)), ae = /* @__PURE__ */ B(() => {
    const k = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const R of n(s))
      n(l)[R.s] ? (k.keeping += 1, k.bytes += R.bytes, R.k === "video" && (k.videos += 1)) : R.old || (k.discarding += 1);
    return k;
  }), D = /* @__PURE__ */ B(() => Zr(n(ae).keeping - n(ae).videos, n(ae).videos)), C = /* @__PURE__ */ B(() => Object.keys(ts).map((k) => [k, tl(k, n(s), n(l)).length]));
  async function z() {
    try {
      b(s, (await Xt.shots()).shots), b(l, Object.fromEntries(n(s).map((k) => [k.s, k.keep])), !0), q(n(i)), b(o, !0);
    } catch (k) {
      b(c, k.message, !0);
    }
  }
  tn(z);
  function q(k) {
    b(i, k, !0), b(d, tl(k, n(s), n(l))), b(f, 0), b(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function G(k) {
    for (const [R, H] of k) n(l)[R] = H;
    I = I.then(async () => {
      try {
        for (const R of [!0, !1]) {
          const H = k.filter((oe) => oe[1] === R).map((oe) => oe[0]);
          H.length && await Xt.choose(R ? "keep" : "discard", H);
        }
        b(c, "");
      } catch (R) {
        await z(), b(c, `That was not saved. ${R.message}`);
      }
    });
  }
  function V(k) {
    const R = k.filter(([H, oe]) => n(l)[H.s] !== oe).map(([H, oe]) => [H.s, oe]);
    return R.length ? (b(w, [
      ...n(w),
      R.map(([H, oe]) => [H, !oe])
    ]), G(R), !0) : !1;
  }
  function te() {
    const k = n(w).at(-1);
    if (!k) return;
    b(w, n(w).slice(0, -1)), G(k);
    const R = n(d).findIndex((H) => H.s === k[0][0]);
    R >= 0 && ie(R);
  }
  const de = (k, R) => V(n(P).get(k).map((H) => [H, R]));
  function pe(k) {
    const R = el(n(P).get(k));
    V(n(P).get(k).map((H) => [H, H === R]));
  }
  function fe(k) {
    const R = [
      { label: "Open", run: () => b(p, !0) },
      {
        label: n(l)[k.s] ? "Discard" : "Keep",
        run: () => V([[k, !n(l)[k.s]]])
      }
    ];
    return n(P).get(k.g).length < 2 ? R : [
      ...R,
      {
        label: "Keep only the best alike",
        run: () => pe(k.g)
      },
      { label: "Keep all alike", run: () => de(k.g, !0) },
      { label: "Discard all alike", run: () => de(k.g, !1) }
    ];
  }
  async function ie(k) {
    b(f, Math.min(Math.max(k, 0), n(d).length - 1), !0), b(_, !0), await vr();
    const R = n(X).rows.find((oe) => oe.tiles?.some((_e) => _e.index === n(f)));
    if (!R) return;
    const H = n(F) + 30;
    R.top < scrollY ? scrollTo({ top: R.top - 12 }) : R.top + R.height + H > scrollY + innerHeight - 90 && scrollTo({ top: R.top + R.height + H - innerHeight + 90 });
  }
  function N(k) {
    if (n(h) || n(y) || !n(d).length || k.altKey || k.metaKey) return;
    const R = k.key.length === 1 ? k.key.toLowerCase() : k.key, H = n(d)[n(f)];
    if (k.ctrlKey) {
      if (R !== "z") return;
      te();
    } else if (R.startsWith("Arrow")) {
      if (n(p) && (R === "ArrowUp" || R === "ArrowDown")) return;
      !n(_) && !n(p) ? ie($()) : ie(wu(n(X).rows, n(f), R));
    } else if (R === "Enter" || R === " ") {
      if (k.target.closest?.("button, a") && !n(p)) return;
      b(p, !n(p)), b(_, !0);
    } else if (R === "Escape") b(p, !1);
    else if (R === "?") b(h, "keys");
    else if (R === "u") te();
    else if (R === "a") de(H.g, !0);
    else if (R === "b") pe(H.g);
    else if (R === "k") V([[H, !0]]);
    else if ((R === "x" || R === "Delete") && k.shiftKey) de(H.g, !1);
    else if (R === "x" || R === "Delete") {
      const oe = n(l)[H.s];
      V([[H, !oe]]), oe && n(p) && ie(n(f) + 1);
    } else return;
    k.preventDefault();
  }
  function re(k) {
    const R = k.filter((H) => n(d)[H].k === "video").length;
    return Zr(k.length - R, R);
  }
  function $() {
    return n(X).rows.find((R) => R.tiles?.some((H) => H.index !== void 0) && R.top >= scrollY)?.tiles.find((R) => R.index !== void 0).index ?? 0;
  }
  const le = (k) => {
    const R = n(P).get(k.g).some((H) => H.twin);
    return k.size === 1 ? "Like one you have" : `${k.size} alike${R ? ", and like one you have" : ""}`;
  };
  var ge = td();
  Ot("keydown", Dt, N);
  var K = Ie(ge);
  _o(K, {
    wide: !0,
    get height() {
      return n(F);
    },
    set height(k) {
      b(F, k, !0);
    },
    children: (k, R) => {
      var H = An(), oe = Ie(H);
      Ue(oe, 17, () => n(C), ([_e, Te]) => _e, (_e, Te) => {
        var He = /* @__PURE__ */ B(() => wa(n(Te), 2));
        let W = () => n(He)[0], se = () => n(He)[1];
        var me = An(), Pe = Ie(me);
        {
          var Ne = (Se) => {
            var je = Bu();
            let We;
            var wt = u(je), dt = v(wt), Xe = u(dt);
            O(
              ($e) => {
                We = Ce(je, 1, "menu", null, We, { on: n(i) === W() }), M(wt, `${ts[W()].label ?? ""} `), M(Xe, $e);
              },
              [() => Ke(se())]
            ), Q("click", je, () => q(W())), x(Se, je);
          };
          Y(Pe, (Se) => {
            (se() || W() === "all" || W() === n(i)) && Se(Ne);
          });
        }
        x(_e, me);
      }), x(k, H);
    },
    $$slots: { default: !0 }
  });
  var ue = v(K, 2);
  let Ee;
  var ye = u(ue);
  let ce;
  Ue(ye, 21, () => n(ee), (k) => k.top, (k, R) => {
    var H = An(), oe = Ie(H);
    {
      var _e = (He) => {
        var W = Wu();
        let se;
        var me = u(W);
        Ue(me, 17, () => n(R).panels, (Ne) => Ne.x, (Ne, Se) => {
          var je = Yu();
          let We;
          var wt = u(je);
          {
            var dt = (Xe) => {
              var $e = Ku(), pt = Ie($e), Wt = u(pt), gt = v(pt, 2);
              {
                var ft = (Lt) => {
                  var Un = Hu(), la = Ie(Un), On = v(la, 2), Nn = v(On, 2);
                  Q("click", la, () => pe(n(Se).g)), Q("click", On, () => de(n(Se).g, !0)), Q("click", Nn, () => de(n(Se).g, !1)), x(Lt, Un);
                };
                Y(gt, (Lt) => {
                  n(Se).size > 1 && Lt(ft);
                });
              }
              O((Lt) => M(Wt, Lt), [() => le(n(Se))]), x(Xe, $e);
            };
            Y(wt, (Xe) => {
              n(Se).label && Xe(dt);
            });
          }
          O(() => We = vt(je, "", We, {
            left: `${n(Se).x ?? ""}px`,
            width: `${n(Se).w ?? ""}px`,
            height: `${n(Se).h ?? ""}px`
          })), x(Ne, je);
        });
        var Pe = v(me, 2);
        Ue(Pe, 17, () => n(R).tiles, (Ne) => Ne.twin ? `twin ${Ne.x}` : n(d)[Ne.index].s, (Ne, Se) => {
          var je = An(), We = Ie(je);
          {
            var wt = (Xe) => {
              var $e = Uu();
              let pt;
              var Wt = u($e);
              O(() => {
                pt = vt($e, "", pt, {
                  left: `${n(Se).x ?? ""}px`,
                  top: `${n(Se).y ?? ""}px`,
                  width: `${n(Se).w ?? ""}px`,
                  height: `${n(Se).h ?? ""}px`
                }), Me(Wt, "src", `/t/${n(Se).twin.s ?? ""}.webp`);
              }), x(Xe, $e);
            }, dt = (Xe) => {
              const $e = /* @__PURE__ */ B(() => n(d)[n(Se).index]);
              {
                let pt = /* @__PURE__ */ B(() => n(L).has(n($e).s)), Wt = /* @__PURE__ */ B(() => n(_) && n(f) === n(Se).index);
                Su(Xe, {
                  get shot() {
                    return n($e);
                  },
                  get box() {
                    return n(Se);
                  },
                  get kept() {
                    return n(l)[n($e).s];
                  },
                  get best() {
                    return n(pt);
                  },
                  get focused() {
                    return n(Wt);
                  },
                  onopen: () => {
                    b(f, n(Se).index, !0), b(p, !0);
                  },
                  onflip: () => V([[n($e), !n(l)[n($e).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), b(f, n(Se).index, !0), b(y, { x: gt.clientX, y: gt.clientY, shot: n($e) });
                  }
                });
              }
            };
            Y(We, (Xe) => {
              n(Se).twin ? Xe(wt) : Xe(dt, -1);
            });
          }
          x(Ne, je);
        }), O(() => se = vt(W, "", se, {
          top: `${n(R).top ?? ""}px`,
          height: `${n(R).height ?? ""}px`
        })), x(He, W);
      }, Te = (He) => {
        var W = Gu();
        let se;
        var me = u(W), Pe = v(me), Ne = u(Pe);
        O(
          (Se, je) => {
            se = vt(W, "", se, { top: `${n(R).top ?? ""}px` }), M(me, `${Se ?? ""} `), M(Ne, je);
          },
          [
            () => Qr(n(R).day),
            () => re(n(R).indices)
          ]
        ), x(He, W);
      };
      Y(oe, (He) => {
        n(R).tiles ? He(_e) : He(Te, -1);
      });
    }
    x(k, H);
  });
  var ve = v(ye, 2);
  {
    var be = (k) => {
      var R = Vu(), H = u(R);
      O(() => M(H, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(k, R);
    };
    Y(ve, (k) => {
      n(o) && !n(d).length && k(be);
    });
  }
  var Ae = v(ue, 2), Le = u(Ae);
  {
    var et = (k) => {
      var R = Xu(), H = u(R);
      O(() => M(H, n(c) || a())), x(k, R);
    };
    Y(Le, (k) => {
      (n(c) || a()) && k(et);
    });
  }
  var Oe = v(Le, 2), xe = u(Oe), ke = v(u(xe)), De = u(ke), ze = v(ke, 4);
  let Ve;
  var it = u(ze), ht = v(xe, 2), bt = v(ht, 2), mt = v(bt, 2), rt = v(mt, 2), Ze = u(rt);
  dn(Oe, (k) => fn?.(k));
  var tt = v(Ae, 2);
  {
    var Ct = (k) => {
      {
        let R = /* @__PURE__ */ B(() => fe(n(y).shot));
        lo(k, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(R);
          },
          onclose: () => b(y, null)
        });
      }
    };
    Y(tt, (k) => {
      n(y) && k(Ct);
    });
  }
  var he = v(tt, 2);
  {
    var Re = (k) => {
      {
        let R = /* @__PURE__ */ B(() => n(L).has(n(d)[n(f)].s)), H = /* @__PURE__ */ B(() => n(P).get(n(d)[n(f)].g).length);
        qu(k, {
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
            return n(R);
          },
          get groupSize() {
            return n(H);
          },
          ongo: (oe) => ie(n(f) + oe),
          onflip: () => V([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => pe(n(d)[n(f)].g),
          onclose: () => b(p, !1)
        });
      }
    };
    Y(he, (k) => {
      n(p) && n(d)[n(f)] && k(Re);
    });
  }
  var Be = v(he, 2);
  {
    var A = (k) => {
      {
        let R = /* @__PURE__ */ B(() => n(D) ? `Add ${n(D)}?` : "Finish without adding any?"), H = /* @__PURE__ */ B(() => n(D) ? "Add to library" : "Finish");
        Lr(k, {
          get title() {
            return n(R);
          },
          get yes() {
            return n(H);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await I, t.onadd();
          },
          children: (oe, _e) => {
            var Te = Ju(), He = u(Te);
            {
              var W = (Se) => {
                var je = Tn();
                O((We) => M(je, `${We ?? ""} will be copied into the library.`), [() => Rt(n(ae).bytes)]), x(Se, je);
              };
              Y(He, (Se) => {
                n(D) && Se(W);
              });
            }
            var se = v(He, 2);
            {
              var me = (Se) => {
                var je = Tn();
                O((We) => M(je, `The ${We ?? ""} discarded will be remembered as turned down.`), [() => Ke(n(ae).discarding)]), x(Se, je);
              };
              Y(se, (Se) => {
                n(ae).discarding && Se(me);
              });
            }
            var Pe = v(se, 2), Ne = u(Pe);
            O(() => M(Ne, t.batch.source)), x(oe, Te);
          },
          $$slots: { default: !0 }
        });
      }
    }, j = (k) => {
      Lr(k, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (R, H) => {
          var oe = Qu();
          x(R, oe);
        },
        $$slots: { default: !0 }
      });
    }, U = (k) => {
      Lr(k, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (R, H) => {
          var oe = ed();
          Ue(
            oe,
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
            ([_e, Te]) => _e,
            (_e, Te) => {
              var He = /* @__PURE__ */ B(() => wa(Te, 2));
              let W = () => n(He)[0], se = () => n(He)[1];
              var me = $u(), Pe = Ie(me);
              Ue(Pe, 20, () => W().split(" "), (je) => je, (je, We) => {
                var wt = Zu(), dt = u(wt);
                O(() => M(dt, We)), x(je, wt);
              });
              var Ne = v(Pe, 2), Se = u(Ne);
              O(() => M(Se, se())), x(_e, me);
            }
          ), x(R, oe);
        },
        $$slots: { default: !0 }
      });
    };
    Y(Be, (k) => {
      n(h) === "add" ? k(A) : n(h) === "cancel" ? k(j, 1) : n(h) === "keys" && k(U, 2);
    });
  }
  O(
    (k, R) => {
      Ee = vt(ue, "", Ee, { "padding-top": `${n(F) + 30}px` }), ce = vt(ye, "", ce, { height: `${n(X).height ?? ""}px` }), M(De, k), Ve = Ce(ze, 1, "svelte-1bn1j5r", null, Ve, { some: n(ae).discarding }), M(it, R), ht.disabled = !n(w).length, rt.disabled = !n(o), M(Ze, n(D) ? `Add ${n(D)}` : "Finish");
    },
    [
      () => Ke(n(ae).keeping),
      () => Ke(n(ae).discarding)
    ]
  ), Dc("y", () => n(m), (k) => b(m, k, !0)), no("innerHeight", (k) => b(S, k, !0)), Ua(ye, "clientWidth", (k) => b(g, k)), Q("click", ht, te), Q("click", bt, () => b(h, "keys")), Q("click", mt, () => b(h, "cancel")), Q("click", rt, () => b(h, "add")), x(e, ge), Qe();
}
at(["click"]);
var ad = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), rd = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), sd = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), ld = /* @__PURE__ */ T(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function od(e, t) {
  Je(t, !0);
  let a = ne(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Ge([])), l = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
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
  async function f(L) {
    b(o, !0), await t.onscan(L), b(o, !1);
  }
  var _ = ld(), p = v(u(_), 4);
  Ue(
    p,
    17,
    () => n(s),
    (L) => L.path,
    (L, X) => {
      var ee = ad(), ae = v(u(ee), 2), D = u(ae), C = v(D), z = u(C), q = v(ae, 2), I = u(q);
      O(
        (G) => {
          ee.disabled = n(o), M(D, `${(n(X).label || "Card") ?? ""} `), M(z, n(X).path), M(I, `${G ?? ""} on it`);
        },
        [() => Rt(n(X).used)]
      ), Q("click", ee, () => f(n(X).path)), x(L, ee);
    },
    (L) => {
      var X = rd();
      x(L, X);
    }
  );
  var h = v(p, 2), w = u(h);
  Ni(w);
  var y = v(w, 2), g = u(y), m = v(y, 2), S = u(m), F = v(h, 2);
  {
    var P = (L) => {
      var X = sd(), ee = u(X);
      O(() => M(ee, n(c) || a())), x(L, X);
    };
    Y(F, (L) => {
      (n(c) || a()) && L(P);
    });
  }
  O(
    (L) => {
      y.disabled = n(l), M(g, n(l) ? "Choosing…" : "Browse…"), m.disabled = L, M(S, n(o) ? "Starting…" : "Look");
    },
    [() => !n(r).trim() || n(o)]
  ), Ot("submit", h, (L) => {
    L.preventDefault(), f(n(r));
  }), to(w, () => n(r), (L) => b(r, L)), Q("click", y, d), x(e, _), Qe();
}
at(["click"]);
var id = /* @__PURE__ */ T('<p class="source mono svelte-1p70u5a"> </p>'), cd = /* @__PURE__ */ T("<p>Cancelling…</p>"), ud = /* @__PURE__ */ T('<span class="figures svelte-1p70u5a"> </span>'), dd = /* @__PURE__ */ T('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), fd = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), vd = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), hd = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), pd = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), gd = /* @__PURE__ */ T('<button class="svelte-1p70u5a">Cancel this import</button>'), _d = /* @__PURE__ */ T('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), bd = /* @__PURE__ */ T('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), md = /* @__PURE__ */ T('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function wd(e, t) {
  Je(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ B(() => t.batch?.progress ?? null), c = /* @__PURE__ */ B(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ B(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (P) => n(i) ? Rt(P) : Ke(P), f = /* @__PURE__ */ B(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var _ = md(), p = u(_), h = u(p), w = u(h), y = v(h, 2);
  {
    var g = (P) => {
      var L = id(), X = u(L);
      O(() => M(X, t.batch.source)), x(P, L);
    };
    Y(y, (P) => {
      t.batch && P(g);
    });
  }
  var m = v(p, 2);
  {
    var S = (P) => {
      var L = cd();
      x(P, L);
    }, F = (P) => {
      var L = bd(), X = Ie(L);
      Ue(X, 22, () => n(l), (q) => q, (q, I, G) => {
        var V = fd(), te = Ie(V);
        let de;
        var pe = u(te), fe = u(pe), ie = v(pe, 2), N = u(ie), re = v(ie, 2);
        {
          var $ = (K) => {
            var ue = ud(), Ee = u(ue);
            O((ye, ce) => M(Ee, `${ye ?? ""} of ${ce ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), x(K, ue);
          };
          Y(re, (K) => {
            n(G) === n(c) && n(o).total && K($);
          });
        }
        var le = v(te, 2);
        {
          var ge = (K) => {
            var ue = dd(), Ee = Ie(ue);
            let ye;
            var ce = u(Ee);
            let ve;
            var be = v(Ee, 2), Ae = u(be);
            O(
              (Le) => {
                ye = Ce(Ee, 1, "track svelte-1p70u5a", null, ye, { unknown: n(f) === null }), ve = vt(ce, "", ve, { width: `${(n(f) ?? 0.3) * 100}%` }), M(Ae, `${Le ?? ""} `);
              },
              [() => Uc(n(o).left)]
            ), x(K, ue);
          };
          Y(le, (K) => {
            n(G) === n(c) && t.running && K(ge);
          });
        }
        O(() => {
          de = Ce(te, 1, "svelte-1p70u5a", null, de, { done: n(G) < n(c), now: n(G) === n(c) }), M(fe, n(G) < n(c) ? "✓" : ""), M(N, a[I]);
        }), x(q, V);
      });
      var ee = v(X, 2);
      {
        var ae = (q) => {
          var I = hd(), G = u(I), V = u(G), te = u(V), de = v(V), pe = u(de), fe = v(G, 2);
          Ue(fe, 17, () => r, ([ie, N]) => ie, (ie, N) => {
            var re = /* @__PURE__ */ B(() => wa(n(N), 2));
            let $ = () => n(re)[0], le = () => n(re)[1];
            var ge = An(), K = Ie(ge);
            {
              var ue = (Ee) => {
                var ye = vd(), ce = u(ye), ve = u(ce), be = v(ce), Ae = u(be);
                O(
                  (Le) => {
                    Ce(ye, 1, Rc($()), "svelte-1p70u5a"), M(ve, Le), M(Ae, le());
                  },
                  [() => Ke(t.batch.counts[$()] ?? 0)]
                ), x(Ee, ye);
              };
              Y(K, (Ee) => {
                (t.batch.counts[$()] || $() === "new") && Ee(ue);
              });
            }
            x(ie, ge);
          }), O(
            (ie, N) => {
              M(te, ie), M(pe, `found, ${N ?? ""}`);
            },
            [
              () => Ke(t.batch.files),
              () => Rt(t.batch.bytes)
            ]
          ), x(q, I);
        };
        Y(ee, (q) => {
          t.batch && !n(s) && t.batch.files && q(ae);
        });
      }
      var D = v(ee, 2);
      {
        var C = (q) => {
          var I = pd(), G = v(u(I), 2);
          Q("click", G, function(...V) {
            t.onstop?.apply(this, V);
          }), x(q, I);
        }, z = (q) => {
          var I = _d(), G = Ie(I), V = u(G), te = v(G, 2), de = u(te), pe = v(de, 2);
          {
            var fe = (ie) => {
              var N = gd();
              Q("click", N, function(...re) {
                t.oncancel?.apply(this, re);
              }), x(ie, N);
            };
            Y(pe, (ie) => {
              n(s) || ie(fe);
            });
          }
          O(() => M(V, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", de, function(...ie) {
            t.oncontinue?.apply(this, ie);
          }), x(q, I);
        };
        Y(D, (q) => {
          t.running ? q(C) : q(z, -1);
        });
      }
      x(P, L);
    };
    Y(m, (P) => {
      t.running === "drop" ? P(S) : P(F, -1);
    });
  }
  O(() => M(w, n(s) ? "Adding your photos" : "Looking for new photos")), x(e, _), Qe();
}
at(["click"]);
var yd = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), kd = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), xd = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Sd(e, t) {
  Je(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Ge(localStorage.getItem(s)));
  const o = /* @__PURE__ */ B(() => n(a)?.batch ?? null), c = /* @__PURE__ */ B(() => !n(o) || n(o).phase === "done" && n(l) === n(o).created_at ? "start" : n(o).phase);
  async function i() {
    try {
      b(a, await Xt.status(), !0), b(r, "");
    } catch (y) {
      b(r, y.message, !0);
    }
  }
  async function d(y) {
    try {
      await y(), await i();
    } catch (g) {
      await i(), b(r, g.message, !0);
    }
  }
  tn(() => {
    document.title = "Add photos";
    let y = 0;
    const g = async () => {
      (n(a) === null || n(a).running || !n(r)) && await i(), y = setTimeout(g, n(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(y);
  });
  function f() {
    b(l, n(o).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = An(), p = Ie(_);
  {
    var h = (y) => {
      {
        let g = /* @__PURE__ */ B(() => n(a).error || n(r));
        nd(y, {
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
    }, w = (y) => {
      var g = xd(), m = Ie(g);
      _o(m, {});
      var S = v(m, 2), F = u(S);
      {
        var P = (D) => {
          var C = yd(), z = u(C);
          O(() => M(z, n(r) || "Loading…")), x(D, C);
        }, L = (D) => {
          var C = kd();
          x(D, C);
        }, X = (D) => {
          {
            let C = /* @__PURE__ */ B(() => n(r) || n(a).error);
            od(D, {
              onscan: (z) => d(() => Xt.scan(z)),
              get error() {
                return n(C);
              }
            });
          }
        }, ee = (D) => {
          Zc(D, {
            get batch() {
              return n(o);
            },
            onread: f
          });
        }, ae = (D) => {
          {
            let C = /* @__PURE__ */ B(() => n(c) === "start" ? null : n(o)), z = /* @__PURE__ */ B(() => n(r) || n(a).error);
            wd(D, {
              get batch() {
                return n(C);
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
        Y(F, (D) => {
          n(a) === null ? D(P) : n(a).ready ? n(c) === "start" && n(a).running !== "scan" ? D(X, 2) : n(c) === "done" && !n(a).running ? D(ee, 3) : D(ae, -1) : D(L, 1);
        });
      }
      x(y, g);
    };
    Y(p, (y) => {
      n(c) === "review" && !n(a).running ? y(h) : y(w, -1);
    });
  }
  x(e, _), Qe();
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
function bo(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = e.slice(0, t), r = Ta.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function _s(e, t) {
  const a = t.toLowerCase();
  return e.some((r) => a === r || a.startsWith(r + "\\"));
}
function Ed(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Md(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function mo(e, t) {
  if (!t) return null;
  const a = e.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Md(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
var Td = /* @__PURE__ */ T('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Ad = /* @__PURE__ */ T('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Pd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7">…</div>'), Rd = /* @__PURE__ */ T('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Cd = /* @__PURE__ */ T('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), jd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7"> </div>'), Od = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Nd(e, t) {
  Je(t, !0);
  let a = ne(t, "counts", 3, null), r = ne(t, "files", 3, null), s = ne(t, "filesAt", 3, null), l = ne(t, "stale", 3, !1), o = ne(t, "candidate", 3, null), c = ne(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => a() && o() ? a().candidate_excluded_paths - a().excluded_paths : 0);
  var d = Od(), f = u(d);
  let _;
  var p = v(u(f), 2);
  {
    var h = (D) => {
      var C = Ad(), z = Ie(C), q = u(z), I = u(q), G = v(q, 2), V = u(G), te = v(G, 4), de = u(te), pe = v(te, 2), fe = u(pe), ie = v(z, 2);
      {
        var N = (re) => {
          var $ = Td(), le = v(u($), 2), ge = u(le), K = v(le, 2), ue = u(K), Ee = v(K, 4), ye = u(Ee), ce = v(Ee, 2), ve = u(ce), be = v(ce, 2), Ae = u(be);
          O(
            (Le, et, Oe, xe, ke) => {
              M(ge, `kept ${Le ?? ""}`), M(ue, et), M(ye, `excluded ${Oe ?? ""}`), M(ve, xe), M(Ae, `${n(i) >= 0 ? "+" : ""}${ke ?? ""} excluded`);
            },
            [
              () => Ke(a().candidate_kept_paths),
              () => Rt(a().candidate_kept_bytes),
              () => Ke(a().candidate_excluded_paths),
              () => Rt(a().candidate_excluded_bytes),
              () => Ke(n(i))
            ]
          ), x(re, $);
        };
        Y(ie, (re) => {
          o() && re(N);
        });
      }
      O(
        (re, $, le, ge) => {
          M(I, `kept ${re ?? ""}`), M(V, $), M(de, `excluded ${le ?? ""}`), M(fe, ge);
        },
        [
          () => Ke(a().kept_paths),
          () => Rt(a().kept_bytes),
          () => Ke(a().excluded_paths),
          () => Rt(a().excluded_bytes)
        ]
      ), x(D, C);
    }, w = (D) => {
      var C = Pd();
      x(D, C);
    };
    Y(p, (D) => {
      a() ? D(h) : D(w, -1);
    });
  }
  var y = v(f, 2);
  let g;
  var m = u(y), S = v(u(m), 3), F = u(S), P = v(S, 2);
  {
    var L = (D) => {
      var C = Rd();
      x(D, C);
    };
    Y(P, (D) => {
      l() && r() && r() !== "loading" && D(L);
    });
  }
  var X = v(m, 2);
  {
    var ee = (D) => {
      var C = Cd(), z = Ie(C);
      let q;
      var I = u(z), G = u(I), V = v(I, 2), te = u(V), de = v(V, 4), pe = u(de), fe = v(de, 2), ie = u(fe), N = v(z, 2), re = u(N);
      O(
        ($, le, ge, K) => {
          q = Ce(z, 1, "line svelte-1vgp6n7", null, q, { outdated: l() }), M(G, `kept ${$ ?? ""}`), M(te, le), M(pe, `excluded ${ge ?? ""}`), M(ie, K), M(re, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ke(r().kept_files),
          () => Rt(r().kept_bytes),
          () => Ke(r().excluded_files),
          () => Rt(r().excluded_bytes)
        ]
      ), x(D, C);
    }, ae = (D) => {
      var C = jd(), z = u(C);
      O(() => M(z, r() === "loading" ? "counting…" : "not counted yet")), x(D, C);
    };
    Y(X, (D) => {
      r() && r() !== "loading" ? D(ee) : D(ae, -1);
    });
  }
  O(() => {
    _ = Ce(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Ce(y, 1, "block svelte-1vgp6n7", null, g, { busy: r() === "loading" }), S.disabled = r() === "loading", M(F, r() === "loading" ? "counting…" : "recount");
  }), Q("click", S, function(...D) {
    t.onfiles?.apply(this, D);
  }), x(e, d), Qe();
}
at(["click"]);
let al = "";
var Ld = /* @__PURE__ */ T('<span class="badge"> </span>'), Id = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), zd = /* @__PURE__ */ T('<button class="link">Clear</button>'), Fd = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Dd = /* @__PURE__ */ T('<span class="n"> </span>'), qd = /* @__PURE__ */ T('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Bd = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), Hd = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Kd = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Yd(e, t) {
  Je(t, !0);
  let a = ne(t, "dimensions", 19, () => []), r = ne(t, "filters", 19, () => ({})), s = ne(t, "photos", 3, null), l = ne(t, "onfilter", 3, () => {
  }), o = ne(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ J(Ge(al)), d = /* @__PURE__ */ J("");
  const f = (C) => r()[C] ?? [], _ = /* @__PURE__ */ B(() => a().some((C) => f(C.name).length > 0)), p = /* @__PURE__ */ B(() => a().find((C) => C.name === n(i)) ?? a().find((C) => f(C.name).length > 0) ?? a()[0]), h = /* @__PURE__ */ B(() => n(d).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ B(() => (n(p)?.options ?? []).filter((C) => n(h).every((z) => C.label.toLowerCase().includes(z))));
  function y(C) {
    b(i, al = C, !0), b(d, "");
  }
  function g(C) {
    const z = f(n(p).name);
    l()(n(p).name, z.includes(C) ? z.filter((q) => q !== C) : [...z, C]);
  }
  var m = Kd(), S = Ie(m), F = u(S);
  Ue(F, 21, a, (C) => C.name, (C, z) => {
    const q = /* @__PURE__ */ B(() => f(n(z).name).length);
    var I = Id();
    let G;
    var V = u(I), te = u(V), de = v(V, 2);
    {
      var pe = (fe) => {
        var ie = Ld(), N = u(ie);
        O(() => M(N, n(q))), x(fe, ie);
      };
      Y(de, (fe) => {
        n(q) && fe(pe);
      });
    }
    O(() => {
      G = Ce(I, 1, "item kind svelte-19tg5h7", null, G, { here: n(z) === n(p) }), Me(I, "aria-selected", n(z) === n(p)), Me(I, "data-current", n(z) === n(p)), M(te, n(z).title);
    }), Q("click", I, () => y(n(z).name)), x(C, I);
  });
  var P = v(F, 2);
  {
    var L = (C) => {
      var z = Hd(), q = u(z), I = u(q), G = u(I), V = v(I, 2);
      {
        var te = (N) => {
          var re = zd();
          Q("click", re, () => l()(n(p).name, [])), x(N, re);
        }, de = /* @__PURE__ */ B(() => f(n(p).name).length);
        Y(V, (N) => {
          n(de) && N(te);
        });
      }
      var pe = v(q, 2);
      {
        var fe = (N) => {
          var re = Fd();
          O(() => Me(re, "aria-label", `Search ${n(p).title ?? ""}`)), to(re, () => n(d), ($) => b(d, $)), x(N, re);
        };
        Y(pe, (N) => {
          n(p).options.length > c && N(fe);
        });
      }
      var ie = v(pe, 2);
      Ue(
        ie,
        21,
        () => n(w),
        (N) => N.value,
        (N, re) => {
          const $ = /* @__PURE__ */ B(() => f(n(p).name).includes(n(re).value));
          var le = qd();
          let ge;
          var K = v(u(le), 2), ue = u(K), Ee = v(K, 2);
          {
            var ye = (ce) => {
              var ve = Dd(), be = u(ve);
              O((Ae) => M(be, Ae), [() => Ke(n(re).count)]), x(ce, ve);
            };
            Y(Ee, (ce) => {
              n(re).count !== null && ce(ye);
            });
          }
          O(() => {
            ge = Ce(le, 1, "item", null, ge, { on: n($) }), Me(le, "aria-checked", n($)), Me(le, "title", n(re).label), M(ue, n(re).label);
          }), Q("click", le, () => g(n(re).value)), x(N, le);
        },
        (N) => {
          var re = Bd(), $ = u(re);
          O(() => M($, n(d) ? "No match" : "Nothing here")), x(N, re);
        }
      ), O(() => {
        Me(z, "aria-label", n(p).title), M(G, n(p).title);
      }), x(C, z);
    };
    Y(P, (C) => {
      n(p) && C(L);
    });
  }
  var X = v(S, 2), ee = u(X), ae = u(ee), D = v(ee, 2);
  O(
    (C) => {
      M(ae, C), D.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${Ke(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", D, () => o()()), x(e, m), Qe();
}
at(["click"]);
var Ud = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ir(e, t) {
  Je(t, !0);
  let a = ne(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  tn(() => {
    const c = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Ud();
  let l;
  var o = u(s);
  vs(o, () => t.children), bn(s, (c) => b(r, c), () => n(r)), dn(s, (c) => fn?.(c)), O(() => {
    Me(s, "aria-label", t.label), l = vt(s, "", l, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    so?.apply(this, c);
  }), hr(1, s, () => gr, () => ({ duration: 180 })), hr(2, s, () => gr, () => ({ duration: 110 })), x(e, s), Qe();
}
at(["keydown"]);
const wo = "photos.stack", bs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], zr = { on: !0, look: bs[0].value, level: null };
function Wd(e) {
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
function Gd() {
  return Wd(localStorage.getItem(wo));
}
function rl({ on: e, look: t, level: a }) {
  const r = { on: e, look: t, level: a };
  return localStorage.setItem(wo, JSON.stringify(r)), r;
}
function Vd(e, t) {
  return e.level === null || t.some((a) => a.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Xd = /* @__PURE__ */ T('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Jd = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Qd = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Zd = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), $d = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), ef = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), tf = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function nf(e, t) {
  Je(t, !0);
  let a = ne(t, "offered", 3, null), r = ne(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(t, "none", 3, !1), l = ne(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ B(() => a()?.levels ?? []), c = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let i = /* @__PURE__ */ J(null);
  function d(F) {
    const P = { ...t.stacking, ...F };
    r().photos > 0 ? b(i, P, !0) : l()(P);
  }
  function f(F) {
    F !== n(c) && d({ level: F === a().default ? null : F });
  }
  var _ = tf(), p = u(_), h = v(u(p), 2);
  let w;
  var y = v(p, 2);
  {
    var g = (F) => {
      var P = $d(), L = Ie(P), X = v(u(L), 2);
      Ue(X, 21, () => bs, (z) => z.value, (z, q) => {
        var I = Xd();
        let G;
        var V = u(I), te = v(V);
        O(() => {
          G = Ce(I, 1, "look svelte-qfl0n1", null, G, { on: t.stacking.look === n(q).value }), Me(I, "aria-checked", t.stacking.look === n(q).value), Ce(V, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), M(te, ` ${n(q).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(q).value })), x(z, I);
      });
      var ee = v(L, 2);
      {
        var ae = (z) => {
          var q = Qd(), I = v(u(q), 2);
          Ue(I, 21, () => n(o), (G) => G.value, (G, V) => {
            var te = Jd();
            let de;
            var pe = u(te);
            O(() => {
              de = Ce(te, 1, "segment svelte-qfl0n1", null, de, { on: n(V).value === n(c) }), Me(te, "aria-checked", n(V).value === n(c)), M(pe, n(V).label);
            }), Q("click", te, () => f(n(V).value)), x(G, te);
          }), x(z, q);
        };
        Y(ee, (z) => {
          n(o).length && z(ae);
        });
      }
      var D = v(ee, 2);
      {
        var C = (z) => {
          var q = Zd();
          x(z, q);
        };
        Y(D, (z) => {
          s() && z(C);
        });
      }
      x(F, P);
    };
    Y(y, (F) => {
      t.stacking.on && F(g);
    });
  }
  var m = v(y, 2);
  {
    var S = (F) => {
      var P = ef(), L = u(P), X = u(L), ee = v(L, 2), ae = u(ee), D = v(ae, 2);
      O(
        (C) => M(X, `This clears your selection of ${C ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => Ke(r().photos)]
      ), Q("click", ae, () => b(i, null)), Q("click", D, () => {
        const C = n(i);
        b(i, null), l()(C);
      }), x(F, P);
    };
    Y(m, (F) => {
      n(i) && F(S);
    });
  }
  O(() => {
    Me(p, "aria-checked", t.stacking.on), w = Ce(h, 1, "switch svelte-qfl0n1", null, w, { on: t.stacking.on });
  }), Q("click", p, () => d({ on: !t.stacking.on })), x(e, _), Qe();
}
at(["click"]);
var ll = /* @__PURE__ */ T('<span class="badge"> </span>'), af = /* @__PURE__ */ T("Filters<!>", 1), rf = /* @__PURE__ */ T("Stacks<!>", 1), sf = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), lf = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), of = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), cf = /* @__PURE__ */ T('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), uf = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), df = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ff = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), vf = /* @__PURE__ */ T('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), hf = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), pf = /* @__PURE__ */ T('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), gf = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function _f(e, t) {
  Je(t, !0);
  const a = (he, Re = hn, Be) => {
    let A = /* @__PURE__ */ ss(() => Jo(Be?.(), !1));
    var j = sf();
    let U;
    var k = u(j);
    {
      var R = (_e) => {
        var Te = Tn();
        O(() => M(Te, n(de))), x(_e, Te);
      }, H = (_e) => {
        var Te = af(), He = v(Ie(Te));
        {
          var W = (se) => {
            var me = ll(), Pe = u(me);
            O(() => M(Pe, n(pe))), x(se, me);
          };
          Y(He, (se) => {
            n(pe) && se(W);
          });
        }
        x(_e, Te);
      }, oe = (_e) => {
        var Te = rf(), He = v(Ie(Te));
        {
          var W = (se) => {
            var me = ll(), Pe = u(me);
            O((Ne) => M(Pe, Ne), [() => Ke(d())]), x(se, me);
          };
          Y(He, (se) => {
            o().on && d() && se(W);
          });
        }
        x(_e, Te);
      };
      Y(k, (_e) => {
        Re() === "sort" ? _e(R) : Re() === "filters" ? _e(H, 1) : _e(oe, -1);
      });
    }
    O(() => {
      U = Ce(j, 1, "menu svelte-zne36e", null, U, { open: n(C) === Re(), on: n(A) }), Me(j, "aria-expanded", n(C) === Re());
    }), Q("click", j, (_e) => le(Re(), _e)), x(he, j);
  };
  let r = ne(t, "facets", 3, null), s = ne(t, "filters", 19, () => ({})), l = ne(t, "sort", 3, "newest"), o = ne(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ne(t, "total", 3, null), i = ne(t, "tiles", 3, null), d = ne(t, "stacked", 3, null), f = ne(t, "loading", 3, !1), _ = ne(t, "day", 3, null), p = ne(t, "selecting", 3, !1), h = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ne(t, "onfilter", 3, () => {
  }), y = ne(t, "onsort", 3, () => {
  }), g = ne(t, "onstack", 3, () => {
  }), m = ne(t, "onclear", 3, () => {
  }), S = ne(t, "onday", 3, () => {
  }), F = ne(t, "onleaveday", 3, () => {
  }), P = ne(t, "onselecting", 3, () => {
  }), L = ne(t, "onshare", 3, () => {
  }), X = ne(t, "ondeselect", 3, () => {
  }), ee = ne(t, "onstackthese", 3, null), ae = ne(t, "fixing", 3, !1), D = ne(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), z = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(0), I = /* @__PURE__ */ J(null);
  const G = /* @__PURE__ */ B(() => i() ?? c()), V = /* @__PURE__ */ B(() => (r()?.dimensions ?? []).filter((he) => he.options.length > 0 || s()[he.name]?.length)), te = /* @__PURE__ */ B(() => r()?.sorts ?? []), de = /* @__PURE__ */ B(() => n(te).find((he) => he.value === l())?.label ?? l()), pe = /* @__PURE__ */ B(() => Object.values(s()).reduce((he, Re) => he + Re.length, 0)), fe = /* @__PURE__ */ B(() => n(V).flatMap((he) => (s()[he.name] ?? []).map((Re) => ({
    dimension: he.name,
    value: Re,
    title: he.title,
    label: he.options.find((Be) => Be.value === Re)?.label ?? String(Re)
  }))));
  function ie(he) {
    w()(he.dimension, s()[he.dimension].filter((Re) => Re !== he.value));
  }
  const N = { sort: 216, filters: 540, stacks: 304 }, re = /* @__PURE__ */ B(() => Math.min(N[n(C)] ?? 0, n(q))), $ = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(q) - n(re))));
  function le(he, Re) {
    b(I, Re.currentTarget, !0), b(C, n(C) === he ? "" : he, !0);
  }
  function ge() {
    b(C, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function K(he) {
    he.key === "Escape" && n(C) && ge();
  }
  function ue(he) {
    n(C) && !he.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  function Ee(he) {
    n(C) && !he.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  xt(() => {
    _()?.day, b(C, "");
  }), tn(() => {
    const he = new ResizeObserver(([Re]) => {
      const Be = Math.round(Re.borderBoxSize?.[0]?.blockSize ?? Re.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Be + "px");
    });
    return he.observe(n(z)), () => {
      he.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ye = gf();
  Ot("keydown", Dt, K), Ot("pointerdown", Dt, ue), Ot("focusin", Dt, Ee);
  var ce = Ie(ye), ve = u(ce), be = u(ve);
  let Ae;
  var Le = u(be), et = u(Le), Oe = v(Le, 2), xe = u(Oe);
  dn(be, (he) => fn?.(he));
  var ke = v(ve, 2), De = u(ke);
  let ze;
  var Ve = u(De);
  {
    var it = (he) => {
      var Re = lf(), Be = Ie(Re), A = u(Be), j = v(Be, 2), U = u(j), k = v(U, 2), R = u(k), H = v(k, 2), oe = v(j, 2), _e = u(oe);
      a(_e, () => "stacks", () => o().on);
      var Te = v(_e, 2);
      ns(Te, {}), O(
        (He, W, se) => {
          Me(U, "title", He), U.disabled = !_().previous, M(R, W), Me(H, "title", se), H.disabled = !_().next;
        },
        [
          () => _().previous ? Ba(_().previous) : "No earlier photos",
          () => Ba(_().day),
          () => _().next ? Ba(_().next) : "No later photos"
        ]
      ), Q("click", A, () => F()()), Q("click", U, () => S()(_().previous)), Q("click", H, () => S()(_().next)), x(he, Re);
    }, ht = (he) => {
      var Re = uf(), Be = Ie(Re), A = u(Be);
      a(A, () => "sort");
      var j = v(A, 2);
      a(j, () => "filters", () => n(pe) > 0);
      var U = v(j, 2);
      a(U, () => "stacks", () => o().on);
      var k = v(U, 2);
      let R;
      var H = v(k, 2);
      {
        var oe = (se) => {
          var me = cf(), Pe = u(me);
          Ue(Pe, 17, () => n(fe), (Se) => Se.dimension + " " + Se.value, (Se, je) => {
            var We = of(), wt = u(We), dt = u(wt);
            O(() => {
              Me(We, "title", `${n(je).title ?? ""}: ${n(je).label ?? ""}`), Me(We, "aria-label", `Remove ${n(je).title ?? ""}: ${n(je).label ?? ""}`), M(dt, n(je).label);
            }), Q("click", We, () => ie(n(je))), x(Se, We);
          });
          var Ne = v(Pe, 2);
          Q("click", Ne, () => m()()), x(se, me);
        };
        Y(H, (se) => {
          n(fe).length && se(oe);
        });
      }
      var _e = v(Be, 2), Te = u(_e);
      ns(Te, {});
      var He = v(Te, 2), W = v(He, 2);
      O(() => {
        R = Ce(k, 1, "menu svelte-zne36e", null, R, { on: p() }), Me(k, "aria-checked", p());
      }), Q("click", k, () => P()(!p())), Q("click", He, () => location.assign("/add")), Q("click", W, () => D()()), x(he, Re);
    };
    Y(Ve, (he) => {
      _() ? he(it) : he(ht, -1);
    });
  }
  dn(De, (he) => fn?.(he));
  var bt = v(De, 2);
  {
    var mt = (he) => {
      Ir(he, {
        label: "Sort",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Re, Be) => {
          var A = ff();
          Ue(A, 21, () => n(te), (j) => j.value, (j, U) => {
            var k = df();
            let R;
            var H = u(k), oe = u(H);
            O(() => {
              R = Ce(k, 1, "item", null, R, { on: n(U).value === l() }), Me(k, "aria-checked", n(U).value === l()), Me(k, "data-current", n(U).value === l()), M(oe, n(U).label);
            }), Q("click", k, () => {
              y()(n(U).value), ge();
            }), x(j, k);
          }), x(Re, A);
        },
        $$slots: { default: !0 }
      });
    }, rt = (he) => {
      Ir(he, {
        label: "Filters",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Re, Be) => {
          Yd(Re, {
            get dimensions() {
              return n(V);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(G);
            },
            get onfilter() {
              return w();
            },
            get onclear() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Ze = (he) => {
      Ir(he, {
        label: "Stacks",
        get left() {
          return n($);
        },
        get width() {
          return n(re);
        },
        children: (Re, Be) => {
          {
            let A = /* @__PURE__ */ B(() => r()?.stacking), j = /* @__PURE__ */ B(() => !f() && c() !== null && c() === i());
            nf(Re, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(A);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(j);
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
    Y(bt, (he) => {
      n(C) === "sort" ? he(mt) : n(C) === "filters" ? he(rt, 1) : n(C) === "stacks" && he(Ze, 2);
    });
  }
  bn(ce, (he) => b(z, he), () => n(z));
  var tt = v(ce, 2);
  {
    var Ct = (he) => {
      var Re = pf(), Be = u(Re), A = u(Be);
      {
        var j = (W) => {
          var se = vf(), me = Ie(se), Pe = u(me), Ne = v(me, 2), Se = u(Ne);
          O(
            (je) => {
              M(Pe, je), M(Se, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => Ke(h().stacks)]
          ), x(W, se);
        };
        Y(A, (W) => {
          h().stacks && W(j);
        });
      }
      var U = v(A, 2), k = u(U), R = v(U, 2), H = u(R), oe = v(Be, 2);
      {
        var _e = (W) => {
          var se = hf();
          O(() => se.disabled = ae()), Q("click", se, () => ee()()), x(W, se);
        };
        Y(oe, (W) => {
          ee() && W(_e);
        });
      }
      var Te = v(oe, 2), He = v(Te, 2);
      dn(Re, (W) => fn?.(W)), O(
        (W) => {
          M(k, W), M(H, h().photos === 1 ? "photo" : "photos");
        },
        [() => Ke(h().photos)]
      ), Q("click", Te, () => L()()), Q("click", He, () => X()()), x(he, Re);
    };
    Y(tt, (he) => {
      h().photos && !_() && he(Ct);
    });
  }
  O(
    (he) => {
      Ae = Ce(be, 1, "glass lifts tally svelte-zne36e", null, Ae, { loading: f() }), Me(be, "aria-busy", f()), M(et, he), M(xe, n(G) === 1 ? "photo" : "photos"), ze = Ce(De, 1, "glass lifts bar svelte-zne36e", null, ze, { chipped: n(fe).length > 0 });
    },
    [() => n(G) === null ? "…" : Ke(n(G))]
  ), Ua(ke, "clientWidth", (he) => b(q, he)), x(e, ye), Qe();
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
function yo(e, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yr[e]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, l) => s + l, 0);
}
function Wa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Ef(e, t, a, r, s, l) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 0, f = 1 / 0;
    for (; c < e.length && (i += Wa(e[c]), d += Wa(e[c]) * yo(l, e[c]), c++, f = (a - rn * (c - o - 1) + d) / i, !(f <= Ha)); )
      ;
    if (f > Ha && !r) break;
    s(o, c, Math.round(f > xf ? Ha : f)), o = c;
  }
  return o;
}
function ko(e, t, a, r) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const c = yo(r, t[o]), i = Math.round(Wa(t[o]) * (e.height - c)), d = o === e.to - 1 && l + i > a * 0.8 ? a - l : i;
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
    const f = 1 - 2 * c * o / a, _ = (p) => ({ y: -p - r * (1 - f) / 2, s: f });
    return { rest: _(c), open: _(c + Sf * (d + 1) / t) };
  });
}
function ol(e, t, a, r, s) {
  const l = lr(e, r.top, r.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > r.bottom || i.top + i.height < r.top))
      for (const d of ko(i, t, a, s))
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
var Af = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt=""/>'), Pf = /* @__PURE__ */ T('<span class="is svelte-5g1i2z">Cover</span>'), Rf = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Cf = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), jf = /* @__PURE__ */ T('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Of = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nf = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), Lf = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function If(e, t) {
  Je(t, !0);
  let a = ne(t, "frames", 19, () => []), r = ne(t, "cover", 3, null), s = ne(t, "origin", 3, null), l = ne(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = ne(t, "caption", 3, async () => null), c = ne(t, "onsameday", 3, null), i = ne(t, "name", 3, null), d = ne(t, "onfix", 3, () => {
  }), f = ne(t, "fixing", 3, !1), _ = ne(t, "still", 3, !1), p = ne(t, "back", 3, !1), h = ne(t, "forward", 3, !1), w = ne(t, "onstep", 3, () => {
  }), y = ne(t, "onreveal", 3, () => {
  }), g = ne(t, "onclose", 3, () => {
  }), m = /* @__PURE__ */ J(Ge(document.documentElement.clientWidth)), S = /* @__PURE__ */ J(Ge(document.documentElement.clientHeight));
  const F = 84, P = 44, L = /* @__PURE__ */ B(() => n(m) < 640), X = /* @__PURE__ */ B(() => n(L) ? 64 : 28), ee = /* @__PURE__ */ B(() => n(L) ? 12 : 72), ae = /* @__PURE__ */ B(() => a().length === 1 ? "one photograph" : `${a().length} frames in this stack`), D = /* @__PURE__ */ B(() => a().findIndex((W) => W.id === r()));
  let C = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  const q = 4, I = 25, G = { x: 0, y: 0, w: 0, h: 0 }, V = /* @__PURE__ */ B(() => Math.max(0, n(m) - n(ee) * 2)), te = /* @__PURE__ */ B(() => Math.max(0, n(S) - n(X) - F)), de = /* @__PURE__ */ B(() => n(V) > 0 && n(te) > 0 ? N(a(), n(V), n(te)) : a().map(() => G));
  function pe(W, se, me) {
    const Pe = [];
    let Ne = 0, Se = 0;
    for (let je = 0; je < W.length; je++)
      Se += Wa(W[je]), Se * me + rn * (je - Ne) >= se && (Pe.push({ from: Ne, to: je + 1, sum: Se }), Ne = je + 1, Se = 0);
    return Ne < W.length && Pe.push({ from: Ne, to: W.length, sum: Se }), Pe;
  }
  function fe(W, se, me) {
    return W.map((Pe, Ne) => {
      const Se = (se - rn * (Pe.to - Pe.from - 1)) / Pe.sum;
      return Ne === W.length - 1 && Se > me ? me : Se;
    });
  }
  function ie(W, se, me) {
    return fe(W, se, me).reduce((Pe, Ne) => Pe + Ne, 0) + rn * (W.length - 1);
  }
  function N(W, se, me) {
    let Pe = q, Ne = Math.max(q, me);
    for (let dt = 0; dt < I; dt++) {
      const Xe = (Pe + Ne) / 2;
      ie(pe(W, se, Xe), se, Xe) <= me ? Pe = Xe : Ne = Xe;
    }
    const Se = pe(W, se, Pe), je = fe(Se, se, Pe), We = [];
    let wt = (me - (je.reduce((dt, Xe) => dt + Xe, 0) + rn * (Se.length - 1))) / 2;
    return Se.forEach((dt, Xe) => {
      const $e = je[Xe], pt = [];
      for (let ft = dt.from; ft < dt.to; ft++) pt.push(Wa(W[ft]) * $e);
      const Wt = pt.reduce((ft, Lt) => ft + Lt, 0) + rn * (pt.length - 1);
      let gt = (se - Wt) / 2;
      for (const ft of pt)
        We.push({
          x: Math.round(gt),
          y: Math.round(wt),
          w: Math.round(ft),
          h: Math.round($e)
        }), gt += ft + rn;
      wt += $e + rn;
    }), We;
  }
  function re(W, se) {
    const me = W.id === r() ? s() : l().get(W.id);
    if (!me || !se.w || !se.h) return null;
    const Pe = me.left + me.width / 2 - (n(ee) + se.x + se.w / 2), Ne = me.top - n(le) + me.height / 2 - (n(X) + se.y + se.h / 2);
    return `translate(${Pe}px, ${Ne}px) scale(${me.width / se.w}, ${me.height / se.h})`;
  }
  let $ = window.scrollY, le = /* @__PURE__ */ J(0);
  xt(() => {
    s(), $ = window.scrollY;
  });
  let ge = /* @__PURE__ */ J(null);
  xt(() => {
    const W = r();
    b(ge, null);
    const se = setTimeout(
      async () => {
        const me = await o()(W);
        W === r() && b(ge, me, !0);
      },
      90
    );
    return () => clearTimeout(se);
  });
  const K = 1600;
  let ue = /* @__PURE__ */ J(!1), Ee = 0;
  function ye() {
    b(ue, !1), clearTimeout(Ee), Ee = setTimeout(() => b(ue, !0), K);
  }
  const ce = 220;
  let ve = /* @__PURE__ */ J(!1), be = 0;
  function Ae() {
    n(ve) || (b(le, window.scrollY - $), b(ve, !0), be = setTimeout(g(), ce));
  }
  function Le(W, se = !1) {
    n(ve) || w()(W, se);
  }
  function et(W) {
    if (W.key === "Escape") {
      Ae();
      return;
    }
    W.key !== "ArrowLeft" && W.key !== "ArrowRight" || (W.preventDefault(), Le(W.key === "ArrowLeft" ? -1 : 1, W.repeat));
  }
  function Oe(W) {
    W.target.closest(".frame, .lane, .actions") || Ae();
  }
  function xe(W) {
    n(ve) || (y()(W), Ae());
  }
  tn(() => (n(C)?.focus(), ye(), () => {
    clearTimeout(Ee), clearTimeout(be);
  }));
  var ke = Lf();
  Ot("keydown", Dt, et), Ot("pointerdown", Dt, Oe), Ot("pointermove", Dt, ye);
  let De;
  vt(ke, "", {}, { "--leave": "220ms" });
  var ze = u(ke);
  let Ve;
  Ue(ze, 23, a, (W) => W.id, (W, se, me) => {
    var Pe = jf();
    let Ne, Se;
    var je = u(Pe), We = u(je);
    {
      var wt = (gt) => {
        var ft = Af();
        O(() => Me(ft, "src", `/t/${n(se).s ?? ""}.webp`)), x(gt, ft);
      }, dt = /* @__PURE__ */ B(() => n(me) === n(D) || l().has(n(se).id));
      Y(We, (gt) => {
        n(dt) && gt(wt);
      });
    }
    var Xe = v(We, 2);
    let $e;
    var pt = v(je, 2);
    {
      var Wt = (gt) => {
        var ft = Cf();
        let Lt;
        var Un = u(ft);
        {
          var la = (nn) => {
            var Ln = Pf();
            x(nn, Ln);
          }, On = (nn) => {
            var Ln = Rf();
            O(() => Ln.disabled = f()), Q("click", Ln, () => d()("cover", n(se))), x(nn, Ln);
          };
          Y(Un, (nn) => {
            n(me) === n(D) ? nn(la) : nn(On, -1);
          });
        }
        var Nn = v(Un, 2);
        O(() => {
          Lt = Ce(ft, 1, "tools svelte-5g1i2z", null, Lt, { small: n(de)[n(me)].w < 236 }), Nn.disabled = f();
        }), Q("click", Nn, () => d()("remove", n(se))), x(gt, ft);
      };
      Y(pt, (gt) => {
        a().length > 1 && i() && gt(Wt);
      });
    }
    O(
      (gt, ft, Lt) => {
        Ne = Ce(Pe, 1, "frame svelte-5g1i2z", null, Ne, gt), Se = vt(Pe, "", Se, ft), Me(Xe, "src", `/d/${n(se).s ?? ""}.webp`), $e = Ce(Xe, 1, "svelte-5g1i2z", null, $e, Lt);
      },
      [
        () => ({
          cover: n(me) === n(D),
          flies: n(me) === n(D) || l().has(n(se).id)
        }),
        () => ({
          left: `${n(de)[n(me)].x ?? ""}px`,
          top: `${n(de)[n(me)].y ?? ""}px`,
          width: `${n(de)[n(me)].w ?? ""}px`,
          height: `${n(de)[n(me)].h ?? ""}px`,
          "--flight": re(n(se), n(de)[n(me)])
        }),
        () => ({ loaded: n(z).has(n(se).id) })
      ]
    ), Q("click", je, () => xe(n(se))), Ot("load", Xe, () => b(z, new Set(n(z)).add(n(se).id), !0)), x(W, Pe);
  });
  var it = v(ze, 2);
  let ht;
  var bt = u(it), mt = u(bt), rt = v(bt, 2);
  {
    var Ze = (W) => {
      var se = Of(), me = v(u(se)), Pe = u(me);
      O(
        (Ne) => {
          se.disabled = !n(ge)?.day, M(Pe, Ne);
        },
        [() => n(ge)?.day ? Ke(n(ge).count) : ""]
      ), Q("click", se, () => c()(r())), x(W, se);
    };
    Y(rt, (W) => {
      c() && W(Ze);
    });
  }
  var tt = v(rt, 2), Ct = v(tt, 2);
  {
    var he = (W) => {
      var se = Nf(), me = u(se);
      O(() => {
        se.disabled = f(), M(me, a().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", se, () => d()("reset")), x(W, se);
    }, Re = /* @__PURE__ */ B(() => i() && (a().length > 1 || kf(i())));
    Y(Ct, (W) => {
      n(Re) && W(he);
    });
  }
  var Be = v(it, 2);
  let A, j;
  var U = u(Be);
  dn(U, (W) => fn?.(W));
  var k = v(Be, 2);
  let R, H;
  var oe = u(k);
  dn(oe, (W) => fn?.(W));
  var _e = v(k, 2);
  let Te;
  var He = u(_e);
  dn(He, (W) => fn?.(W)), bn(ke, (W) => b(C, W), () => n(C)), O(
    (W) => {
      De = Ce(ke, 1, "glass pane svelte-5g1i2z", null, De, {
        resting: n(ue),
        leaving: n(ve),
        still: _()
      }), Me(ke, "aria-label", n(ae)), Ve = vt(ze, "", Ve, { inset: `${n(X) ?? ""}px ${n(ee) ?? ""}px 84px` }), ht = Ce(it, 1, "glass actions svelte-5g1i2z", null, ht, { narrow: n(L) }), M(mt, W), A = Ce(Be, 1, "lane svelte-5g1i2z", null, A, { narrow: n(L) }), j = vt(Be, "", j, {
        width: "44px",
        left: `${(n(L) ? n(ee) : (n(ee) - P) / 2) ?? ""}px`
      }), U.disabled = !p(), R = Ce(k, 1, "lane svelte-5g1i2z", null, R, { narrow: n(L) }), H = vt(k, "", H, {
        width: "44px",
        right: `${(n(L) ? n(ee) : (n(ee) - P) / 2) ?? ""}px`
      }), oe.disabled = !h(), Te = vt(_e, "", Te, {
        width: "44px",
        right: `${(n(L) ? n(ee) : (n(ee) - P) / 2) ?? ""}px`
      });
    },
    [
      () => n(ge)?.day ? Ba(n(ge).day, n(L) ? "short" : "long") : ""
    ]
  ), Q("click", tt, () => xe(a()[Math.max(0, n(D))])), Q("click", U, () => Le(-1)), Q("click", oe, () => Le(1)), Q("click", He, Ae), Ua(ke, "clientWidth", (W) => b(m, W)), Ua(ke, "clientHeight", (W) => b(S, W)), x(e, ke), Qe();
}
at(["click"]);
var zf = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Ff = /* @__PURE__ */ T(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Df = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), qf = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Hf(e, t) {
  Je(t, !0);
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
  var o = Bf(), c = u(o), i = u(c), d = v(c, 2);
  {
    var f = (h) => {
      var w = zf(), y = u(w);
      O(() => M(y, n(s))), x(h, w);
    }, _ = (h) => {
      var w = An(), y = Ie(w);
      {
        var g = (S) => {
          var F = Ff(), P = v(u(F), 2);
          O(
            (L) => M(P, ` above are formats the header
        reader cannot measure (${L ?? ""}) or files with no
        extension.`),
            [() => n(a).formats.join(" ")]
          ), x(S, F);
        }, m = (S) => {
          var F = Df(), P = u(F), L = u(P), X = v(P, 2), ee = u(X);
          O(
            (ae) => {
              M(L, ae), M(ee, n(a).command);
            },
            [() => Ke(n(a).worklist)]
          ), x(S, F);
        };
        Y(y, (S) => {
          n(a).worklist === 0 ? S(g) : S(m, -1);
        });
      }
      x(h, w);
    }, p = (h) => {
      var w = qf(), y = u(w);
      O(() => M(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), x(h, w);
    };
    Y(d, (h) => {
      n(s) ? h(f) : n(a) ? h(_, 1) : h(p, -1);
    });
  }
  O(() => {
    c.disabled = n(r), M(i, n(r) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), x(e, o), Qe();
}
at(["click"]);
var Kf = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), Yf = /* @__PURE__ */ T('<pre class="svelte-1xjbga"> </pre>'), Uf = /* @__PURE__ */ T('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Wf = /* @__PURE__ */ T(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Gf = /* @__PURE__ */ T('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Vf = /* @__PURE__ */ T('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Xf = /* @__PURE__ */ T(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Jf = /* @__PURE__ */ T('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Qf = /* @__PURE__ */ T(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Zf(e, t) {
  Je(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ B(() => n(a)?.state === "running"), c = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const S = await ot.rebuildStatus();
      b(a, S, !0), b(s, null), S.state === "done" && S.started_at !== n(l) && (b(l, S.started_at, !0), t.oncomplete?.());
    } catch (S) {
      b(s, String(S), !0);
    }
  }
  tn(() => {
    i();
  }), xt(() => {
    if (!n(o)) return;
    const S = setInterval(i, 700);
    return () => clearInterval(S);
  });
  async function d() {
    b(r, !0), b(s, null);
    try {
      b(a, await ot.rebuild(), !0);
    } catch (S) {
      b(s, String(S), !0);
    }
  }
  function f(S) {
    S.key === "Escape" && b(r, !1);
  }
  var _ = Qf();
  Ot("keydown", Dt, f);
  var p = Ie(_), h = u(p), w = u(h), y = v(h, 2), g = v(p, 2);
  {
    var m = (S) => {
      var F = Jf(), P = Ie(F), L = v(P, 2), X = u(L), ee = v(u(X), 4), ae = u(ee), D = v(ee, 2), C = v(X, 2);
      {
        var z = (fe) => {
          var ie = Kf(), N = u(ie);
          O(() => M(N, n(s))), x(fe, ie);
        };
        Y(C, (fe) => {
          n(s) && fe(z);
        });
      }
      var q = v(C, 2);
      Ue(q, 17, () => n(a)?.steps ?? [], Sn, (fe, ie) => {
        var N = Uf();
        let re;
        var $ = u(N), le = u($), ge = u(le);
        {
          var K = (Oe) => {
            var xe = Tn("✓");
            x(Oe, xe);
          }, ue = (Oe) => {
            var xe = Tn("✕");
            x(Oe, xe);
          }, Ee = (Oe) => {
            var xe = Tn("·");
            x(Oe, xe);
          }, ye = (Oe) => {
            var xe = Tn(" ");
            x(Oe, xe);
          };
          Y(ge, (Oe) => {
            n(ie).state === "done" ? Oe(K) : n(ie).state === "failed" ? Oe(ue, 1) : n(ie).state === "running" ? Oe(Ee, 2) : Oe(ye, -1);
          });
        }
        var ce = v(le, 2), ve = u(ce), be = v(ce, 4), Ae = u(be), Le = v($, 2);
        {
          var et = (Oe) => {
            var xe = Yf(), ke = u(xe);
            O((De) => M(ke, De), [() => n(ie).log.join(`
`)]), x(Oe, xe);
          };
          Y(Le, (Oe) => {
            n(ie).log.length && Oe(et);
          });
        }
        O(() => {
          re = Ce(N, 1, "step svelte-1xjbga", null, re, {
            on: n(ie).state === "running",
            bad: n(ie).state === "failed"
          }), M(ve, n(ie).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), M(Ae, n(ie).seconds === null ? "" : n(ie).seconds + "s");
        }), x(fe, N);
      });
      var I = v(q, 2);
      {
        var G = (fe) => {
          var ie = Wf(), N = Ie(ie), re = u(N);
          O(() => M(re, n(a).error)), x(fe, ie);
        }, V = (fe) => {
          var ie = Gf();
          x(fe, ie);
        }, te = (fe) => {
          var ie = Vf();
          x(fe, ie);
        };
        Y(I, (fe) => {
          n(a)?.state === "failed" ? fe(G) : n(a)?.state === "done" ? fe(V, 1) : n(o) && fe(te, 2);
        });
      }
      var de = v(I, 2);
      {
        var pe = (fe) => {
          var ie = Xf(), N = v(u(ie), 6), re = u(N);
          O(() => M(re, `python -m photolib.restore_state ${n(c) ?? ""}`)), x(fe, ie);
        };
        Y(de, (fe) => {
          n(c) && fe(pe);
        });
      }
      O(() => M(ae, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", P, () => b(r, !1)), Q("click", D, () => b(r, !1)), x(S, F);
    };
    Y(g, (S) => {
      n(r) && S(m);
    });
  }
  O(() => {
    h.disabled = n(o), M(w, n(o) ? "applying…" : "Apply to grid"), y.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", h, d), Q("click", y, () => b(r, !0)), x(e, _), Qe();
}
at(["click"]);
var $f = /* @__PURE__ */ T('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), il = /* @__PURE__ */ T("<option> </option>"), ev = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), tv = /* @__PURE__ */ T('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), nv = /* @__PURE__ */ T('<div class="none muted svelte-bqi9ky"> </div>'), av = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><!></div>');
function rv(e, t) {
  Je(t, !0);
  let a = ne(t, "candidate", 3, null), r = ne(t, "saving", 3, !1);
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
  function d(y, g) {
    const m = { ...a(), [y]: g };
    if (y === "column") {
      const S = l[g] ?? ["="];
      S.includes(m.op) || (m.op = S[0]), m.value = o.has(g) ? 0 : "";
    }
    y === "op" && g === "is null" && (m.value = null), y === "value" && o.has(m.column) && (m.value = Number(g) || 0), t.onedit(m);
  }
  var f = av(), _ = u(f);
  {
    var p = (y) => {
      var g = $f(), m = u(g), S = u(m), F = v(m, 2), P = u(F);
      O(() => {
        M(S, `${t.screen.title ?? ""} does not save a rule.`), M(P, t.screen.blurb);
      }), x(y, g);
    }, h = (y) => {
      var g = tv(), m = Ie(g), S = u(m);
      Ue(S, 21, () => s, Sn, (N, re) => {
        var $ = il(), le = u($), ge = {};
        O(() => {
          M(le, n(re)), ge !== (ge = n(re)) && ($.value = ($.__value = n(re)) ?? "");
        }), x(N, $);
      });
      var F;
      tr(S);
      var P = v(S, 2);
      Ue(P, 21, () => n(c), Sn, (N, re) => {
        var $ = il(), le = u($), ge = {};
        O(() => {
          M(le, n(re)), ge !== (ge = n(re)) && ($.value = ($.__value = n(re)) ?? "");
        }), x(N, $);
      });
      var L;
      tr(P);
      var X = v(P, 2);
      {
        var ee = (N) => {
          var re = ev();
          O(() => pa(re, a().value ?? "")), Q("input", re, ($) => d("value", $.currentTarget.value)), x(N, re);
        };
        Y(X, (N) => {
          n(i) && N(ee);
        });
      }
      var ae = v(X, 2), D = u(ae);
      D.value = D.__value = "exclude";
      var C = v(D);
      C.value = C.__value = "include";
      var z;
      tr(ae);
      var q = v(ae, 2), I = u(q);
      I.value = I.__value = "end";
      var G = v(I);
      G.value = G.__value = "0";
      var V;
      tr(q);
      var te = v(q, 2), de = u(te), pe = v(te, 2), fe = v(m, 2), ie = u(fe);
      O(
        (N, re) => {
          F !== (F = a().column) && (S.value = (S.__value = a().column) ?? "", za(S, a().column)), L !== (L = a().op) && (P.value = (P.__value = a().op) ?? "", za(P, a().op)), z !== (z = a().decision ?? "exclude") && (ae.value = (ae.__value = a().decision ?? "exclude") ?? "", za(ae, a().decision ?? "exclude")), V !== (V = N) && (q.value = (q.__value = N) ?? "", za(q, N)), te.disabled = r(), M(de, r() ? "saving…" : "Confirm"), M(ie, `${re ?? ""} → ${a().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(a().at ?? "end"),
          () => Ed(a())
        ]
      ), Q("change", S, (N) => d("column", N.currentTarget.value)), Q("change", P, (N) => d("op", N.currentTarget.value)), Q("change", ae, (N) => d("decision", N.currentTarget.value)), Q("change", q, (N) => d("at", N.currentTarget.value)), Q("click", te, function(...N) {
        t.onconfirm?.apply(this, N);
      }), Q("click", pe, function(...N) {
        t.onclear?.apply(this, N);
      }), x(y, g);
    }, w = (y) => {
      var g = nv(), m = u(g);
      O(() => M(m, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), x(y, g);
    };
    Y(_, (y) => {
      t.screen.rule === !1 ? y(p) : a() ? y(h, 1) : y(w, -1);
    });
  }
  x(e, f), Qe();
}
at(["change", "input", "click"]);
var sv = /* @__PURE__ */ T('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), lv = /* @__PURE__ */ T('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ov = /* @__PURE__ */ T('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), iv = /* @__PURE__ */ T('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function cv(e, t) {
  Je(t, !0);
  let a = ne(t, "rules", 19, () => []), r = ne(t, "unmatched", 3, null), s = ne(t, "busy", 3, !1);
  var l = iv(), o = u(l), c = v(u(o)), i = u(c), d = v(o, 2);
  {
    var f = (w) => {
      var y = sv();
      x(w, y);
    };
    Y(d, (w) => {
      a().length === 0 && w(f);
    });
  }
  var _ = v(d, 2);
  Ue(_, 19, a, (w) => w.id, (w, y, g) => {
    var m = lv();
    let S;
    var F = u(m), P = u(F), L = u(P), X = v(P, 2), ee = u(X), ae = v(X, 2), D = u(ae), C = v(F, 2), z = u(C), q = u(z), I = v(z, 2), G = u(I), V = v(I, 4), te = v(V, 2), de = v(te, 2);
    O(
      (pe, fe) => {
        S = Ce(m, 1, "rule svelte-aof9c2", null, S, { exclude: n(y).decision === "exclude" }), M(L, n(g)), M(ee, n(y).predicate), M(D, n(y).decision), M(q, `${pe ?? ""} paths`), M(G, fe), V.disabled = s() || n(g) === 0, te.disabled = s() || n(g) === a().length - 1, de.disabled = s();
      },
      [
        () => Ke(n(y).paths),
        () => Rt(n(y).bytes)
      ]
    ), Q("click", V, () => t.onmove(n(y), n(g) - 1)), Q("click", te, () => t.onmove(n(y), n(g) + 1)), Q("click", de, () => t.ondelete(n(y))), x(w, m);
  });
  var p = v(_, 2);
  {
    var h = (w) => {
      var y = ov(), g = v(u(y), 2), m = u(g), S = u(m), F = v(m, 2), P = u(F);
      O(
        (L, X) => {
          M(S, `${L ?? ""} paths`), M(P, X);
        },
        [
          () => Ke(r().paths),
          () => Rt(r().bytes)
        ]
      ), x(w, y);
    };
    Y(p, (w) => {
      r() && w(h);
    });
  }
  O(() => M(i, `${a().length ?? ""} rules · top-down, first match wins`)), x(e, l), Qe();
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
function cl(e, t, a) {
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
  return `stack=${xo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function xo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function pv(e, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return hv(e) + `
` + a;
}
const ul = 2500, gv = 1, _v = 2, dl = 4, bv = 3e7, mv = 1.2, wv = 110, yv = 2200, kv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', xv = Math.max(...Object.values(yr).map((e) => e.steps.length)), kn = /* @__PURE__ */ new WeakMap();
function Sv(e) {
  return kn.get(e).photo.getBoundingClientRect();
}
function Ev(e) {
  const { cards: t } = kn.get(e), a = /* @__PURE__ */ new Map();
  for (const r of t)
    r.hidden || a.set(Number(r.dataset.id), r.getBoundingClientRect());
  return a;
}
function Mv(e, t, a) {
  const r = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = a.look ?? "plain", f = 0, _ = null, p = null, h = null, w = null, y = !1, g = !1, m = 0, S = 0, F = 0, P = a.onState || (() => {
  }), L = !0, X = 0, ee = !1;
  function ae(A) {
    m <= 0 || (i = Ef(r, i, m, A, (j, U, k) => {
      s.push({ top: f, height: k, from: j, to: U }), f += k + rn;
    }, d), C());
  }
  function D() {
    if (p === null || y || m <= 0 || i >= p) return 0;
    const A = s.length ? i / s.length : Math.max(1, m / Ha), j = s.length ? f / s.length : Ha + rn, U = Math.round((p - i) / A * j);
    return Math.max(0, Math.min(U, bv - f));
  }
  function C() {
    e.style.height = f + D() + "px", t.style.top = Math.max(0, f - 1) + "px";
  }
  function z() {
    return window.scrollY - e.offsetTop;
  }
  function q() {
    const A = o.pop();
    if (A) return A;
    const j = document.createElement("div");
    j.className = "tile", j.tabIndex = -1;
    const U = document.createElement("div");
    U.className = "tile-photo";
    const k = document.createElement("img");
    return k.decoding = "async", k.draggable = !1, k.addEventListener("load", () => j.classList.add("loaded")), k.addEventListener("error", () => j.classList.add("missing")), U.appendChild(k), j.appendChild(U), kn.set(j, { img: k, photo: U, cards: [], tally: null, asked: !1 }), a.extend && a.extend(j), j;
  }
  function I(A, j) {
    const U = kn.get(j);
    U.img.removeAttribute("src");
    for (const k of U.cards) k.firstChild.removeAttribute("src");
    U.asked = !1, j.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", j.remove(), l.delete(A), o.push(j);
  }
  function G(A) {
    const j = kn.get(A);
    for (let U = 0; U < xv; U++) {
      const k = document.createElement("div");
      k.className = "print";
      const R = document.createElement("img");
      R.decoding = "async", R.draggable = !1, R.fetchPriority = "low", R.addEventListener("load", () => k.classList.add("in")), k.appendChild(R), A.insertBefore(k, A.firstChild), k.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(k);
    }
    j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.innerHTML = kv + "<span></span>", j.photo.appendChild(j.tally);
  }
  function V(A, j, U, k) {
    const R = kn.get(A), H = d === "plain" ? [] : Mf(j, yr[d].steps.length);
    A.classList.toggle("stacked", H.length > 0), H.length && !R.cards.length && G(A);
    const oe = H.length ? Tf(d, H.length, U, k) : [];
    R.cards.forEach((_e, Te) => {
      _e.classList.remove("in"), _e.hidden = Te >= H.length, !_e.hidden && (_e.dataset.id = String(H[Te].id), _e.dataset.src = "/t/" + H[Te].s + ".webp", _e.style.setProperty("--rest", te(oe[Te].rest)), _e.style.setProperty("--open", te(oe[Te].open)));
    }), R.tally && (R.tally.hidden = !H.length, R.tally.lastChild.textContent = String(j.n));
  }
  const te = ({ y: A, s: j }) => `translateY(${A.toFixed(2)}px) scale(${j.toFixed(4)})`;
  let de = 0;
  function pe() {
    if (clearTimeout(de), de = 0, d === "plain" || !L) return;
    const A = window.innerHeight, j = z() - A / 2, U = lr(s, j, j + A * 2);
    if (U)
      for (let k = s[U[0]].from; k < s[U[1]].to; k++) {
        const R = kn.get(l.get(k));
        if (!(!R || R.asked)) {
          R.asked = !0;
          for (const H of R.cards) H.hidden || (H.firstChild.src = H.dataset.src);
        }
      }
  }
  let fe = 0, ie = 0;
  function N() {
    const A = performance.now(), j = Math.abs(window.scrollY - fe) / Math.max(1, A - ie);
    fe = X = window.scrollY, ie = A, j < mv ? pe() : (clearTimeout(de), de = setTimeout(pe, wv));
  }
  function re(A, j, U, k, R, H) {
    let oe = l.get(A);
    const _e = r[A];
    if (!oe) {
      oe = q(), oe.dataset.index = String(A);
      const Te = kn.get(oe).img;
      V(oe, _e, k, R), Te.fetchPriority = H ? "high" : "low", Te.src = "/t/" + _e.s + ".webp", c.push(A), a.fill && a.fill(oe, _e), e.appendChild(oe), l.set(A, oe);
    }
    oe.style.width = k + "px", oe.style.height = R + "px", oe.style.transform = "translate(" + j + "px," + U + "px)";
  }
  function $(A, j) {
    j.th && (j.url === void 0 && (j.url = a.thumbHash(j.th)), j.url && (kn.get(A).photo.style.backgroundImage = "url(" + j.url + ")"));
  }
  function le() {
    F = 0;
    for (const A of c) {
      const j = l.get(A);
      j && !j.classList.contains("loaded") && $(j, r[A]);
    }
    c.length = 0;
  }
  function ge(A, j) {
    for (const U of ko(A, r, m, d))
      re(U.index, U.x, A.top + U.dy, U.w, A.height - U.dy, j);
  }
  function K() {
    if (!L) return;
    const A = window.innerHeight, j = z(), U = lr(s, j - A * gv, j + A * (1 + _v));
    if (!U) return;
    const k = s[U[0]].from, R = s[U[1]].to;
    for (const [H, oe] of Array.from(l))
      (H < k || H >= R) && I(H, oe);
    for (let H = U[0]; H <= U[1]; H++) {
      const oe = s[H];
      ge(oe, oe.top < j + A && oe.top + oe.height > j);
    }
    c.length && !F && (F = requestAnimationFrame(le)), N();
  }
  function ue() {
    return m <= 0 || !L ? !1 : f - (z() + window.innerHeight) < ul;
  }
  let Ee = Promise.resolve();
  function ye() {
    return g || y || (g = !0, Ee = ve()), Ee;
  }
  function ce(A) {
    typeof A.stacks == "number" ? (p = A.stacks, h = typeof A.total == "number" ? A.total : null, w = A.stacked ?? null) : typeof A.total == "number" && (p = A.total);
  }
  async function ve() {
    const A = S;
    P({ loading: !0, count: r.length, exhausted: y, total: p, tiles: h, stacked: w });
    try {
      do {
        const j = await a.fetchPage(_);
        if (A !== S) return;
        for (const U of j.photos) r.push(U);
        _ = j.next, y = _ === null, ce(j), ae(y), K(), P({ loading: !0, count: r.length, exhausted: y, total: p, tiles: h, stacked: w });
      } while (!y && ue());
    } catch (j) {
      A === S && P({ error: String(j) });
    } finally {
      A === S && (g = !1, P({ loading: !1, count: r.length, exhausted: y, total: p, tiles: h, stacked: w }));
    }
  }
  let be = 0;
  function Ae() {
    L && (X = window.scrollY, !be && (be = requestAnimationFrame(() => {
      be = 0, K(), ke && bt(), ue() && ye();
    })));
  }
  function Le(A) {
    const j = lr(s, z(), z() + window.innerHeight), U = [];
    if (j)
      for (const H of s.slice(j[0], j[1] + 1))
        for (let oe = H.from; oe < H.to; oe++)
          U.push({ id: r[oe].id, at: oe, offset: H.top - z() });
    for (const [H, oe] of Array.from(l)) I(H, oe);
    s.length = 0, c.length = 0, i = 0, f = 0;
    let k = U[0];
    if (A) {
      A();
      const H = new Map(r.flatMap((_e, Te) => (_e.m ?? [_e]).map((He) => [He.id, Te]))), oe = U.filter((_e) => H.has(_e.id)).map((_e) => ({ ..._e, at: H.get(_e.id), by: Math.abs(H.get(_e.id) - _e.at) }));
      k = oe.reduce((_e, Te) => Te.by < _e.by ? Te : _e, oe[0]);
    }
    ae(y);
    const R = k && s.find((H) => H.to > k.at);
    R && window.scrollY > 0 && window.scrollTo(0, R.top + e.offsetTop - k.offset), K(), ue() && ye();
  }
  async function et() {
    const A = ++S;
    g = !0, P({ loading: !0 });
    const j = r.length, U = [];
    let k = null;
    try {
      do {
        const R = await a.fetchPage(k);
        if (A !== S) return;
        U.push(...R.photos), k = R.next, ce(R);
      } while (k !== null && U.length < j);
      g = !1, _ = k, y = k === null, Le(() => {
        r.length = 0;
        for (const R of U) r.push(R);
      });
    } catch (R) {
      A === S && P({ error: String(R) });
    } finally {
      A === S && (g = !1, P({ loading: !1, count: r.length, exhausted: y, total: p, tiles: h, stacked: w }));
    }
  }
  function Oe() {
    if (!L) return;
    const A = e.clientWidth;
    A === m || A <= 0 || (m = A, Le());
  }
  let xe = !1, ke = null, De = 0, ze = null, Ve = !1;
  function it(A, j) {
    const U = e.getBoundingClientRect();
    return { x: A - U.left, y: j - U.top };
  }
  function ht(A) {
    ze || (ze = document.createElement("div"), ze.className = "marquee", e.appendChild(ze)), ze.hidden = !1, ze.style.width = A.right - A.left + "px", ze.style.height = A.bottom - A.top + "px", ze.style.transform = "translate(" + A.left + "px," + A.top + "px)";
  }
  function bt() {
    if (!ke) return;
    const { x: A, y: j } = it(ke.cx, ke.cy);
    if (!ke.live) {
      if (Math.abs(A - ke.ax) < dl && Math.abs(j - ke.ay) < dl) return;
      ke.live = !0, a.sweepStart(ke.index === null ? null : r[ke.index], ke.index);
    }
    const U = {
      left: Math.min(ke.ax, A),
      right: Math.max(ke.ax, A),
      top: Math.min(ke.ay, j),
      bottom: Math.max(ke.ay, j)
    };
    ht(U), a.sweepMove(ol(s, r, m, U, d).map((k) => r[k]));
  }
  function mt(A) {
    if (Ve = !1, !xe || A.button !== 0 || A.shiftKey) return;
    const { x: j, y: U } = it(A.clientX, A.clientY), R = ol(s, r, m, { left: j, top: U, right: j, bottom: U }, d);
    ke = {
      ax: j,
      ay: U,
      cx: A.clientX,
      cy: A.clientY,
      index: R.length ? R[0] : null,
      live: !1
    }, window.addEventListener("pointermove", rt), window.addEventListener("pointerup", Ze), window.addEventListener("pointercancel", Ze);
  }
  function rt(A) {
    ke && (ke.cx = A.clientX, ke.cy = A.clientY, !De && (De = requestAnimationFrame(() => {
      De = 0, bt();
    })));
  }
  function Ze(A) {
    if (!ke) return;
    window.removeEventListener("pointermove", rt), window.removeEventListener("pointerup", Ze), window.removeEventListener("pointercancel", Ze), cancelAnimationFrame(De), De = 0, ke.cx = A.clientX, ke.cy = A.clientY, bt();
    const j = ke.live;
    ke = null, ze && (ze.hidden = !0), j && (Ve = !0, a.sweepEnd());
  }
  e.addEventListener("pointerdown", mt);
  function tt(A) {
    if (Ve) {
      Ve = !1;
      return;
    }
    const j = A.target.closest(".tile");
    if (!j || !e.contains(j)) return;
    const U = Number(j.dataset.index), k = r[U];
    k && a.activate && a.activate(k, A, j, U);
  }
  e.addEventListener("click", tt);
  function Ct(A) {
    const j = A.target.closest(".tile");
    if (!j || !a.menu) return;
    const U = Number(j.dataset.index);
    r[U] && a.menu(r[U], A, j, U);
  }
  e.addEventListener("contextmenu", Ct), window.addEventListener("scroll", Ae, { passive: !0 });
  let he = 0;
  const Re = new ResizeObserver(() => {
    clearTimeout(he), he = setTimeout(Oe, 100);
  });
  Re.observe(e);
  const Be = new IntersectionObserver(
    (A) => {
      L && A.some((j) => j.isIntersecting) && ye();
    },
    { rootMargin: "0px 0px " + ul + "px 0px" }
  );
  return Be.observe(t), m = e.clientWidth, ye(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      S++, g = !1;
      for (const [A, j] of Array.from(l)) I(A, j);
      r.length = 0, s.length = 0, c.length = 0, i = 0, f = 0, _ = null, p = null, h = null, w = null, y = !1, e.style.height = "0px", window.scrollTo(0, 0), ye();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(A) {
      const j = typeof A == "number" ? A : null;
      j !== p && (p = j, C(), P({ total: p }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (a.fill)
        for (const [A, j] of l) a.fill(j, r[A]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(A) {
      A !== d && (d = A, m = e.clientWidth, Le());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(A) {
      A !== L && (L = A, clearTimeout(de), A && (window.scrollTo(0, X), Oe(), K(), ee ? this.refresh() : ue() && ye()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ee = !L, ee ? Promise.resolve() : (Ee = et(), Ee);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(A) {
      return { item: r[A], tile: l.get(A) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(A) {
      const j = (k) => k.id === A || k.m?.some((R) => R.id === A);
      let U = 0;
      for (; ; ) {
        for (; U < r.length; U++) if (j(r[U])) return U;
        if (y) return -1;
        const k = r.length;
        if (await ye(), r.length === k) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(A) {
      const j = l.get(A);
      j && (j.classList.add("found"), setTimeout(() => j.classList.remove("found"), yv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(A) {
      for (; A >= i && !y; ) {
        const R = i;
        if (await ye(), i === R) break;
      }
      const j = s.find((R) => R.to > A);
      if (!j) return null;
      const U = Math.max(0, (window.innerHeight - j.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + j.top - U)), K();
      const k = l.get(A);
      return k ? { item: r[A], tile: k } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(A) {
      l.get(A)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(A) {
      xe = A;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(A, j) {
      return r.slice(Math.min(A, j), Math.max(A, j) + 1);
    },
    destroy() {
      S++, e.removeEventListener("click", tt), e.removeEventListener("contextmenu", Ct), clearTimeout(de), e.removeEventListener("pointerdown", mt), window.removeEventListener("pointermove", rt), window.removeEventListener("pointerup", Ze), window.removeEventListener("pointercancel", Ze), window.removeEventListener("scroll", Ae), Re.disconnect(), Be.disconnect(), clearTimeout(he), cancelAnimationFrame(F), cancelAnimationFrame(De), ze?.remove();
    }
  };
}
var Tv = /* @__PURE__ */ T('<main><div class="sentinel"></div></main>');
function fl(e, t) {
  Je(t, !0);
  let a = ne(t, "key", 3, ""), r = ne(t, "total", 3, null), s = ne(t, "triage", 3, !1), l = ne(t, "look", 3, "plain"), o = ne(t, "active", 3, !0), c = ne(t, "excludedDirs", 19, () => []), i = ne(t, "selecting", 3, !1), d = ne(t, "selectedKeys", 19, () => []), f = ne(t, "onActivate", 3, () => {
  }), _ = ne(t, "onMenu", 3, null), p = ne(t, "onOverride", 3, async () => null), h = ne(t, "onExcludeFolder", 3, () => {
  }), w = ne(t, "onState", 3, () => {
  }), y = ne(t, "onSweepStart", 3, () => {
  }), g = ne(t, "onSweepMove", 3, () => {
  }), m = ne(t, "onSweepEnd", 3, () => {
  }), S = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), P = null, L = "";
  const X = /* @__PURE__ */ B(() => new Set(d())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function ae(K) {
    const ue = K.toLowerCase().startsWith(Ta.toLowerCase()) ? K.slice(Ta.length + 1) : K;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function D(K) {
    const ue = document.createElement("div");
    ue.className = "tile-path", K.appendChild(ue);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", K.appendChild(Ee);
    const ye = document.createElement("button");
    ye.className = "dirchip", ye.type = "button", ye.textContent = "dir", K.appendChild(ye);
  }
  function C(K, ue) {
    const Ee = K.querySelector(".tile-path");
    Ee && (Ee.textContent = ue.p ? ae(ue.p) : "");
    const ye = K.querySelector(".dirchip");
    if (ye) {
      const ve = bo(ue.p ?? ""), be = ve !== "" && _s(c(), ve);
      ye.hidden = ve === "", ye.disabled = be, ye.dataset.state = be ? "exclude" : "none", ye.title = be ? `already excluded: ${ve}` : `exclude everything under ${ve}, subfolders included — one exclude rule at the end of the order`;
    }
    const ce = K.querySelector(".chip");
    ce && (ce.dataset.state = ue.o || "none", ce.textContent = ue.o === "exclude" ? "drop" : ue.o === "include" ? "keep" : "·", ce.title = ue.o === "exclude" ? "overridden: excluded — click to keep" : ue.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function z(K) {
    const ue = document.createElement("span");
    ue.className = "tick", K.appendChild(ue);
  }
  function q(K, ue) {
    K.dataset.selected = n(X).has(ms(ue)) ? "on" : "off";
  }
  tn(() => (P = Mv(n(S), n(F), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: fo,
    extend: s() ? D : z,
    fill: s() ? C : q,
    look: Ft(() => l()),
    menu: _() ? (K, ue, Ee, ye) => {
      ue.preventDefault(), _()(K, Ee, ye, ue.clientX, ue.clientY);
    } : null,
    onState: (K) => w()(K),
    sweepStart: (K, ue) => y()(K, ue),
    sweepMove: (K) => g()(K),
    sweepEnd: () => m()(),
    activate: async (K, ue, Ee, ye) => {
      if (ue.target.closest(".dirchip")) {
        h()(K);
        return;
      }
      if (!ue.target.closest(".chip")) {
        f()(K, Ee, ye, ue.shiftKey);
        return;
      }
      const ce = ee[K.o ?? "null"];
      K.o = await p()(K, ce), C(Ee, K);
    }
  }), L = a(), P.setSweeping(i()), P.setActive(o()), () => P?.destroy())), xt(() => {
    P?.setSweeping(i());
  }), xt(() => {
    const K = a(), ue = r(), Ee = o(), ye = l();
    P && (P.setActive(Ee), Ee && (P.setLook(ye), K !== L && (L = K, P.reset()), ue !== null && P.setTotal(ue)));
  });
  function I(K) {
    return P?.walkTo(K);
  }
  function G() {
    return P?.refresh();
  }
  function V(K) {
    return P?.at(K);
  }
  function te(K) {
    P?.focus(K);
  }
  async function de(K) {
    return await P?.indexOf(K) ?? -1;
  }
  function pe(K) {
    P?.flash(K);
  }
  function fe(K, ue) {
    return P?.itemsBetween(K, ue) ?? [];
  }
  let ie = "";
  xt(() => {
    const K = c().join(`
`);
    !P || K === ie || (ie = K, P.refill());
  });
  let N = null;
  xt(() => {
    const K = d();
    !P || K === N || (N = K, P.refill());
  });
  var re = {
    walkTo: I,
    refresh: G,
    tileAt: V,
    focusTile: te,
    indexOf: de,
    flash: pe,
    itemsBetween: fe
  }, $ = Tv();
  let le;
  var ge = u($);
  return bn(ge, (K) => b(F, K), () => n(F)), bn($, (K) => b(S, K), () => n(S)), O(() => {
    le = Ce($, 1, "canvas", null, le, { selecting: i(), framed: l() === "framed" }), Me($, "hidden", !o());
  }), x(e, $), Qe(re);
}
var Av = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Pv = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), Rv = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Cv = /* @__PURE__ */ T('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), jv = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), Ov = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nv = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Lv(e, t) {
  Je(t, !0);
  let a = ne(t, "rows", 19, () => []), r = ne(t, "rules", 19, () => []), s = ne(t, "root", 3, null), l = ne(t, "picked", 3, null), o = ne(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function i(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ B(() => new Map(a().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : mo(r(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var p = An(), h = Ie(p);
  {
    var w = (y) => {
      var g = Nv(), m = u(g), S = u(m), F = u(S);
      {
        var P = (C) => {
          var z = Av();
          x(C, z);
        };
        Y(F, (C) => {
          n(c) && C(P);
        });
      }
      var L = v(F), X = u(L), ee = v(L, 3);
      {
        var ae = (C) => {
          var z = Pv(), q = u(z);
          O(() => M(q, t.screen.heading[1])), x(C, z);
        };
        Y(ee, (C) => {
          t.screen.heading[1] && C(ae);
        });
      }
      var D = v(m);
      Ue(D, 23, a, (C) => C.key, (C, z, q) => {
        const I = /* @__PURE__ */ B(() => n(d).get(n(z).key));
        var G = Ov();
        let V;
        var te = u(G);
        {
          var de = (ve) => {
            const be = /* @__PURE__ */ B(() => o().has(n(z).key));
            var Ae = Rv(), Le = u(Ae);
            let et;
            var Oe = u(Le);
            O(
              (xe) => {
                et = Ce(Le, 1, "tick svelte-1v3p82v", null, et, { on: n(be) }), Me(Le, "aria-checked", n(be)), Me(Le, "aria-label", `select ${xe ?? ""}`), M(Oe, n(be) ? "✓" : "");
              },
              [() => i(n(z))]
            ), Q("click", Le, (xe) => {
              xe.stopPropagation(), t.oncheck(n(z), n(q), xe.shiftKey);
            }), x(ve, Ae);
          };
          Y(te, (ve) => {
            n(c) && ve(de);
          });
        }
        var pe = v(te), fe = u(pe);
        let ie;
        var N = u(fe), re = v(fe), $ = v(re);
        {
          var le = (ve) => {
            var be = Cv();
            x(ve, be);
          };
          Y($, (ve) => {
            n(z).scope === "whole inventory" && ve(le);
          });
        }
        var ge = v(pe), K = u(ge), ue = v(ge), Ee = u(ue), ye = v(ue);
        {
          var ce = (ve) => {
            var be = jv(), Ae = u(be);
            O(() => M(Ae, n(z).detail ?? "")), x(ve, be);
          };
          Y(ye, (ve) => {
            t.screen.heading[1] && ve(ce);
          });
        }
        O(
          (ve, be, Ae) => {
            V = Ce(G, 1, "svelte-1v3p82v", null, V, {
              picked: l() === n(z).key,
              clickable: t.screen.sheet !== !1
            }), ie = Ce(fe, 1, "mark svelte-1v3p82v", null, ie, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Me(fe, "title", _[n(I)] ?? ""), M(N, f[n(I)] ?? ""), M(re, `${ve ?? ""} `), M(K, be), M(Ee, Ae);
          },
          [
            () => i(n(z)),
            () => Ke(n(z).paths),
            () => Rt(n(z).bytes)
          ]
        ), Q("click", G, () => t.onpick(n(z))), x(C, G);
      }), O(() => M(X, t.screen.heading[0] ?? "")), x(y, g);
    };
    Y(h, (y) => {
      a().length && y(w);
    });
  }
  x(e, p), Qe();
}
at(["click"]);
var Iv = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"> </button>'), zv = /* @__PURE__ */ T('<span class="twisty leaf svelte-pucy57">·</span>'), Fv = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), Dv = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), qv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Bv = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Hv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Kv = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Yv = /* @__PURE__ */ T('<div class="tree svelte-pucy57"></div>');
function Uv(e, t) {
  Je(t, !0);
  let a = ne(t, "version", 3, 0), r = ne(t, "excludedDirs", 19, () => []), s = ne(t, "picked", 3, null), l = ne(t, "busy", 3, !1), o = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(i, new Set(n(i)).add(g), !0);
    const m = await t.onload(g), S = new Map(n(o)), F = new Set(n(d));
    m ? (S.set(g, m), F.delete(g)) : F.add(g), b(o, S, !0), b(d, F, !0), b(i, new Set([...n(i)].filter((P) => P !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      b(c, new Set([...n(c)].filter((m) => m !== g)), !0);
      return;
    }
    b(c, new Set(n(c)).add(g), !0), n(o).has(g) || f(g);
  }
  let p = -1;
  xt(() => {
    const g = a();
    if (g !== p) {
      p = g, n(c).has(t.root) || b(c, new Set(n(c)).add(t.root), !0);
      for (const m of n(c)) f(m);
    }
  });
  const h = /* @__PURE__ */ B(() => {
    const g = [], m = (L, X, ee, ae, D, C) => {
      const z = n(o).get(L), q = n(c).has(L);
      if (g.push({
        key: L,
        name: X,
        depth: ee,
        paths: ae,
        bytes: D,
        deeper: C,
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
          m(I.path, I.name, ee + 1, I.paths, I.bytes, I.deeper);
    }, S = n(o).get(t.root), F = S ? S.children.reduce((L, X) => L + X.paths, 0) + S.here.paths : 0, P = S ? S.children.reduce((L, X) => L + X.bytes, 0) + S.here.bytes : 0;
    return m(t.root, t.root, 0, F, P, !0), g;
  }), w = 8;
  var y = Yv();
  Ue(y, 21, () => n(h), (g) => g.key, (g, m) => {
    var S = Kv(), F = Ie(S);
    let P;
    var L = u(F);
    let X;
    var ee = v(L, 2);
    {
      var ae = ($) => {
        var le = Iv(), ge = u(le);
        O(() => {
          Me(le, "aria-expanded", n(m).expanded), Me(le, "aria-label", `${n(m).expanded ? "collapse" : "expand"} ${n(m).name ?? ""}`), Me(le, "title", n(m).expanded ? "collapse" : "expand"), M(ge, n(m).loading ? "·" : n(m).expanded ? "▾" : "▸");
        }), Q("click", le, () => _(n(m).key)), x($, le);
      }, D = ($) => {
        var le = zv();
        x($, le);
      };
      Y(ee, ($) => {
        n(m).deeper ? $(ae) : $(D, -1);
      });
    }
    var C = v(ee, 2);
    {
      var z = ($) => {
        var le = Fv(), ge = u(le);
        O(() => M(ge, n(m).key)), x($, le);
      }, q = ($) => {
        var le = Dv(), ge = u(le);
        O(() => {
          Me(le, "title", `Show every kept file under ${n(m).key ?? ""}`), M(ge, n(m).name);
        }), Q("click", le, () => t.onpick(n(m))), x($, le);
      };
      Y(C, ($) => {
        n(m).depth === 0 ? $(z) : $(q, -1);
      });
    }
    var I = v(C, 2), G = u(I), V = v(I, 2), te = u(V), de = v(V, 2), pe = v(F, 2);
    {
      var fe = ($) => {
        var le = qv();
        let ge;
        O((K) => ge = vt(le, "", ge, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), x($, le);
      }, ie = ($) => {
        var le = Bv();
        let ge;
        var K = u(le);
        O(
          (ue, Ee, ye) => {
            ge = vt(le, "", ge, ue), M(K, `${Ee ?? ""} directly here · ${ye ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
            }),
            () => Ke(n(m).here.paths),
            () => Rt(n(m).here.bytes)
          ]
        ), x($, le);
      };
      Y(pe, ($) => {
        n(m).expanded && n(m).failed ? $(fe) : n(m).expanded && n(m).here && n(m).here.paths > 0 && $(ie, 1);
      });
    }
    var N = v(pe, 2);
    {
      var re = ($) => {
        var le = Hv();
        let ge;
        O((K) => ge = vt(le, "", ge, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), x($, le);
      };
      Y(N, ($) => {
        n(m).truncated && $(re);
      });
    }
    O(
      ($, le, ge) => {
        P = Ce(F, 1, "row svelte-pucy57", null, P, {
          picked: s() === n(m).key,
          gone: n(m).excluded
        }), X = vt(L, "", X, $), M(G, le), M(te, ge), de.disabled = l() || n(m).excluded || n(m).depth === 0, Me(de, "title", n(m).depth === 0 ? "The library root is not excludable from here." : n(m).excluded ? "already excluded" : `Exclude everything under ${n(m).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(m).depth, w) * 11}px` }),
        () => Ke(n(m).paths),
        () => Rt(n(m).bytes)
      ]
    ), Q("click", de, () => t.onexclude(n(m))), x(g, S);
  }), x(e, y), Qe();
}
at(["click"]);
var Wv = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), Gv = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Vv = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Xv = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Jv = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Qv = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), Zv = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), $v = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function eh(e, t) {
  Je(t, !0);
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
  let c = /* @__PURE__ */ J(Ge(eu())), i = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), f = /* @__PURE__ */ J(Ge(po())), _ = /* @__PURE__ */ J(Ge(window.innerWidth));
  const p = (q) => n(f) === "light" ? q.light : q.dark, h = (q) => q in Xn ? Xn : Mn, w = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, y = /* @__PURE__ */ B(() => JSON.stringify(n(c), null, 2));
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
  function m(q) {
    b(c, jr(q), !0), localStorage.setItem(a, JSON.stringify(n(c))), b(d, !1);
  }
  function S(q) {
    g({ [q]: h(q)[q] });
  }
  function F() {
    b(f, go(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(y)), b(d, !0);
  }
  var L = $v();
  let X;
  var ee = u(L), ae = v(u(ee), 4), D = u(ae), C = v(ee, 2);
  {
    var z = (q) => {
      var I = Zv();
      {
        const Le = (Oe, xe = hn, ke = hn, De = hn) => {
          var ze = Wv();
          let Ve;
          O(() => {
            Ve = Ce(ze, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !ke() }), Me(ze, "aria-label", `Reset ${xe() ?? ""}`);
          }), Q("click", ze, function(...it) {
            De()?.apply(this, it);
          }), x(Oe, ze);
        };
        var G = v(u(I), 2);
        Ue(G, 17, () => r, Sn, (Oe, xe) => {
          var ke = Vv(), De = u(ke), ze = u(De), Ve = v(De, 2), it = u(Ve), ht = v(Ve, 2);
          Ue(ht, 17, () => n(xe).rows, Sn, (bt, mt) => {
            var rt = /* @__PURE__ */ B(() => wa(n(mt), 5));
            let Ze = () => n(rt)[0], tt = () => n(rt)[1], Ct = () => n(rt)[2], he = () => n(rt)[3], Re = () => n(rt)[4];
            const Be = /* @__PURE__ */ B(() => n(c)[Ze()] !== h(Ze())[Ze()]), A = /* @__PURE__ */ B(() => typeof he() == "function" ? he()(n(_)) : he());
            var j = Gv();
            let U;
            var k = u(j), R = u(k), H = v(k, 2), oe = v(H, 2), _e = v(oe, 2);
            Le(_e, tt, () => n(Be), () => () => S(Ze())), O(() => {
              U = Ce(j, 1, "row svelte-1hh0fwb", null, U, { moved: n(Be) }), M(R, tt()), Me(H, "min", Ct()), Me(H, "max", n(A)), Me(H, "step", Re()), Me(H, "aria-label", tt()), pa(H, n(c)[Ze()]), Me(oe, "min", Ct()), Me(oe, "max", n(A)), Me(oe, "step", Re()), Me(oe, "aria-label", `${tt() ?? ""} value`), pa(oe, n(c)[Ze()]);
            }), Q("input", H, (Te) => g({ [Ze()]: Number(Te.currentTarget.value) })), Q("input", oe, (Te) => g({ [Ze()]: Number(Te.currentTarget.value) })), x(bt, j);
          }), O(() => {
            M(ze, n(xe).title), M(it, n(xe).note);
          }), x(Oe, ke);
        });
        var V = v(G, 2), te = u(V), de = v(V, 2), pe = u(de), fe = v(de, 2);
        Ue(fe, 17, () => $c, Sn, (Oe, xe) => {
          const ke = /* @__PURE__ */ B(() => p(n(xe))), De = /* @__PURE__ */ B(() => n(c)[n(ke)]), ze = /* @__PURE__ */ B(() => n(xe).base[n(ke)]);
          var Ve = Jv(), it = u(Ve), ht = u(it), bt = v(ht), mt = u(bt), rt = v(it, 2), Ze = u(rt), tt = v(rt, 2);
          Ue(tt, 17, () => l, Sn, (Be, A) => {
            var j = /* @__PURE__ */ B(() => wa(n(A), 3));
            let U = () => n(j)[0], k = () => n(j)[1], R = () => n(j)[2];
            const H = /* @__PURE__ */ B(() => n(De)[U()] !== n(ze)[U()]);
            var oe = Xv();
            let _e;
            var Te = u(oe), He = u(Te), W = v(Te, 2), se = v(W, 2), me = v(se, 2);
            Le(me, k, () => n(H), () => () => g({
              [n(ke)]: { ...n(De), [U()]: n(ze)[U()] }
            })), O(() => {
              _e = Ce(oe, 1, "row svelte-1hh0fwb", null, _e, { moved: n(H) }), M(He, k()), Me(W, "max", R()), Me(W, "step", R() === 1 ? 0.01 : 1), Me(W, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""}`), pa(W, n(De)[U()]), Me(se, "max", R()), Me(se, "step", R() === 1 ? 0.01 : 1), Me(se, "aria-label", `${n(f) ?? ""} ${s[n(xe).dark].title ?? ""} ${k() ?? ""} value`), pa(se, n(De)[U()]);
            }), Q("input", W, (Pe) => g({
              [n(ke)]: {
                ...n(De),
                [U()]: Number(Pe.currentTarget.value)
              }
            })), Q("input", se, (Pe) => g({
              [n(ke)]: {
                ...n(De),
                [U()]: Number(Pe.currentTarget.value)
              }
            })), x(Be, oe);
          });
          var Ct = v(tt, 2);
          let he;
          var Re = u(Ct);
          O(
            (Be, A) => {
              M(ht, `${s[n(xe).dark].title ?? ""} `), M(mt, n(f)), M(Ze, s[n(xe).dark].note), he = vt(Ct, "", he, Be), M(Re, A);
            },
            [
              () => ({ background: w(n(De)) }),
              () => w(n(De))
            ]
          ), x(Oe, Ve);
        });
        var ie = v(fe, 2), N = v(u(ie), 4);
        let et;
        var re = u(N), $ = u(re), le = v(re, 2);
        Le(le, () => "Blur at the edge", () => n(c).blurEdge !== Xn.blurEdge, () => () => S("blurEdge"));
        var ge = v(ie, 2), K = v(u(ge), 4);
        Ue(K, 21, () => o, Sn, (Oe, xe) => {
          var ke = /* @__PURE__ */ B(() => wa(n(xe), 2));
          let De = () => n(ke)[0], ze = () => n(ke)[1];
          var Ve = Qv(), it = u(Ve), ht = u(it), bt = v(it);
          O(() => {
            M(ht, De()), M(bt, ` — ${ze() ?? ""}`);
          }), x(Oe, Ve);
        });
        var ue = v(ge, 2), Ee = v(u(ue), 4), ye = u(Ee), ce = v(ye, 2), ve = v(ce, 2), be = u(ve), Ae = v(Ee, 2);
        O(() => {
          M(te, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), M(pe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), et = Ce(N, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Xn.blurEdge }), Ic($, n(c).blurEdge), M(be, n(d) ? "Copied" : "Copy"), pa(Ae, n(y));
        }), Q("click", de, F), Q("change", $, (Oe) => g({ blurEdge: Oe.currentTarget.checked })), Q("click", ye, () => m(Mn)), Q("click", ce, () => m(Xn)), Q("click", ve, P);
      }
      x(q, I);
    };
    Y(C, (q) => {
      n(i) && q(z);
    });
  }
  O(() => {
    X = Ce(L, 1, "tuner svelte-1hh0fwb", null, X, { folded: !n(i) }), Me(ae, "title", n(i) ? "Fold away" : "Open"), M(D, n(i) ? "–" : "+");
  }), no("innerWidth", (q) => b(_, q, !0)), Q("click", ae, () => b(i, !n(i))), x(e, L), Qe();
}
at(["click", "input", "change"]);
function Fr(e, t, a, r) {
  const s = e + t;
  return s < 0 || s >= a && r ? null : s;
}
var th = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), nh = /* @__PURE__ */ T('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), ah = /* @__PURE__ */ T('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), rh = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">loading…</div>'), sh = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), lh = /* @__PURE__ */ T('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), oh = /* @__PURE__ */ T('<p class="blurb"> </p>'), ih = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), ch = /* @__PURE__ */ T('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), uh = /* @__PURE__ */ T('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), dh = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), fh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), vh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), hh = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), ph = /* @__PURE__ */ T("<div> </div>"), gh = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function _h(e, t) {
  Je(t, !0);
  const a = location.pathname === "/tune";
  let r = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ J(Ge([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Ge(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), m = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), F = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(0), L = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(Ge({})), ee = /* @__PURE__ */ J("newest"), ae = /* @__PURE__ */ J(Ge(Gd())), D = /* @__PURE__ */ J(null), C = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(Ge({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const G = /* @__PURE__ */ B(() => n(z) ? n(q) : n(C)), V = /* @__PURE__ */ B(() => n(z) ? n(I) : n(S));
  let te = /* @__PURE__ */ J(null), de = /* @__PURE__ */ J(!1), pe = /* @__PURE__ */ J(Ge([])), fe = /* @__PURE__ */ J(null), ie = null;
  const N = /* @__PURE__ */ B(() => nl[n(s)]), re = /* @__PURE__ */ B(() => n(N).table !== !1), $ = /* @__PURE__ */ B(() => n(re) || n(N).tree === !0), le = /* @__PURE__ */ B(() => n(N).sheet !== !1 && (n(i) !== null || !n($))), ge = /* @__PURE__ */ B(() => ({
    sort: n(ee),
    ...sl(n(ae)),
    ...Object.fromEntries(Object.entries(n(X)).filter(([, E]) => E.length > 0))
  })), K = /* @__PURE__ */ B(() => n(X).kind?.length ? { kind: n(X).kind } : {}), ue = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(z)?.day,
    ...sl(n(ae)),
    ...n(K)
  })), Ee = /* @__PURE__ */ B(() => n(ae).on ? n(ae).look : "plain"), ye = /* @__PURE__ */ B(() => n(pe).map((E) => E.key)), ce = /* @__PURE__ */ B(() => vv(n(pe))), ve = /* @__PURE__ */ B(() => xo(n(ae)));
  xt(() => {
    n(ve), Ft(() => {
      b(pe, [], !0);
    });
  }), xt(() => {
    n(ge), Ft(() => {
      b(fe, null);
    });
  });
  const be = /* @__PURE__ */ B(() => n(r) === "grid" ? `grid:${JSON.stringify(n(ge))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Ae = /* @__PURE__ */ B(() => n(N).rule === !1 || n(d).size === 0 ? [] : n(o).filter((E) => n(d).has(E.key)).map((E) => n(N).toRule(E, n(l))).filter((E) => E && mo(n(_)?.rules ?? [], E) !== "exclude")), Le = /* @__PURE__ */ B(() => (n(_)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), et = Hc();
  function Oe(E) {
    b(F, String(E), !0);
  }
  async function xe(E) {
    try {
      return b(F, null), await E();
    } catch (Z) {
      return Oe(Z), null;
    }
  }
  const ke = Kc(
    () => {
      b(y, !0), xe(async () => {
        const E = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: Z, value: we } = await et(() => ot.counts(n(i), E));
        Z || b(_, we, !0);
      }).finally(() => {
        b(y, !1);
      });
    },
    220
  );
  async function De() {
    b(p, "loading");
    const E = await xe(() => ot.files());
    b(p, E, !0), b(w, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ze(E = !1) {
    if (n(r) !== "triage" || !n(re)) {
      b(o, [], !0);
      return;
    }
    b(m, !0);
    const Z = n(N).name === "source_folder" && n(l) ? { root: n(l) } : {};
    E && (Z.live = "1");
    const we = await xe(() => ot.screen(n(N).name, Z));
    b(o, we?.rows ?? [], !0), b(m, !1);
  }
  let Ve = !1;
  xt(() => {
    n(s), n(r), Ft(() => {
      b(c, null), b(i, null), b(l, null), mt(), n(r) === "triage" && (ze(), ke.now(), Ve || (Ve = !0, De()));
    });
  }), xt(() => {
    n(l), Ft(() => {
      n(r) === "triage" && (mt(), ze());
    });
  }), tn(() => {
    xe(async () => {
      b(L, await ot.facets(), !0);
    });
  }), xt(() => {
    if (!n(L)) return;
    const E = n(L).stacking?.levels ?? [];
    Ft(() => {
      const Z = Vd(n(ae), E);
      Z !== n(ae) && b(ae, rl(Z), !0);
    });
  });
  function it(E, Z) {
    b(X, { ...n(X), [E]: Z }, !0);
  }
  function ht(E) {
    if (n(N).sheet !== !1) {
      if (n(N).drill && !n(l)) {
        b(c, E.key, !0), b(
          i,
          {
            ...n(N).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(l, E.key, !0);
        return;
      }
      b(c, E.key, !0), b(
        i,
        {
          ...n(N).toRule(E, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ke();
    }
  }
  function bt(E, Z, we) {
    const nt = new Set(n(d)), st = !nt.has(E.key), It = we && n(f) !== null ? n(o).findIndex((yt) => yt.key === n(f)) : -1, [_t, Mt] = It < 0 ? [Z, Z] : It < Z ? [It, Z] : [Z, It];
    for (let yt = _t; yt <= Mt; yt++)
      st ? nt.add(n(o)[yt].key) : nt.delete(n(o)[yt].key);
    b(d, nt, !0), b(f, E.key, !0);
  }
  function mt() {
    b(d, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function rt(E) {
    b(i, E, !0), b(
      c,
      null
      // it no longer corresponds to a row
    ), ke();
  }
  function Ze(E = !1) {
    b(i, null), b(c, null), E && b(l, null), ke.now();
  }
  async function tt() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Zi(P), await ze(), ke.now();
  }
  async function Ct() {
    if (!n(i)) return;
    b(g, !0);
    const E = n(i).at === "end" ? void 0 : 0, Z = await xe(() => ot.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      },
      E
    ));
    b(g, !1), Z && (b(i, null), b(c, null), await tt());
  }
  async function he() {
    const E = n(Ae);
    if (!E.length) {
      mt();
      return;
    }
    b(g, !0);
    for (const Z of E)
      if (!await xe(() => ot.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      }))) break;
    b(g, !1), mt(), b(i, null), b(c, null), await tt();
  }
  async function Re(E) {
    if (!E || _s(n(Le), E)) return;
    b(g, !0);
    const Z = await xe(() => ot.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(N).id} ${n(N).title}`
    }));
    b(g, !1), Z && await tt();
  }
  const Be = (E) => Re(bo(E.p ?? "")), A = (E) => Re(E.key);
  async function j(E) {
    b(g, !0), await xe(() => ot.deleteRule(E.id)), b(g, !1), await tt();
  }
  async function U(E, Z) {
    b(g, !0), await xe(() => ot.moveRule(E.id, Z)), b(g, !1), await tt();
  }
  async function k() {
    await xe(async () => {
      b(L, await ot.facets(), !0);
    });
  }
  async function R(E, Z) {
    const we = await xe(() => ot.override(E.s, Z));
    return we ? (b(w, !0), ke(), we.decision) : E.o ?? null;
  }
  async function H(E) {
    if (n(r) !== "grid") return ot.page(n(i), E);
    const Z = n(be), we = await ot.photos({ limit: 500, ...n(ge), ...E || {} });
    return n(pe).length && Z === n(be) && b(pe, uv(n(pe), we.photos.map(nr)), !0), we;
  }
  const oe = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function _e(E, Z, we, nt = !1) {
    if (n(r) === "grid") {
      if (n(de) && !n(z)) {
        if (nt && n(fe) !== null) {
          const st = n(C)?.itemsBetween(n(fe), we) ?? [];
          b(pe, cl(n(pe), st.map(nr), !He(E)), !0);
        } else
          b(pe, fv(n(pe), nr(E)), !0);
        b(fe, we, !0);
        return;
      }
      Te(E, Z, we);
      return;
    }
    xe(() => ot.revealOrigin(E.id));
  }
  function Te(E, Z, we) {
    b(
      D,
      {
        name: E.k ?? null,
        frames: oe(E),
        cover: E.id,
        origin: Z && Sv(Z),
        prints: Z ? Ev(Z) : /* @__PURE__ */ new Map(),
        at: we,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const He = (E) => n(pe).some((Z) => Z.key === ms(E));
  function W(E, Z) {
    ie = {
      from: n(pe),
      adding: E === null || !He(E)
    }, Z !== null && b(fe, Z, !0);
  }
  function se(E) {
    b(pe, cl(ie.from, E.map(nr), ie.adding), !0);
  }
  function me() {
    ie = null;
  }
  function Pe() {
    b(pe, [], !0), b(fe, null);
  }
  const Ne = /* @__PURE__ */ B(() => n(D) !== null && Fr(n(D).at, -1, n(V).count, n(V).exhausted) !== null), Se = /* @__PURE__ */ B(() => n(D) !== null && Fr(n(D).at, 1, n(V).count, n(V).exhausted) !== null), je = 120;
  let We = !1, wt = 0;
  async function dt(E, Z = !1) {
    const we = performance.now();
    if (!n(D) || We || Z && we - wt < je) return;
    const nt = Fr(n(D).at, E, n(V).count, n(V).exhausted);
    if (nt !== null) {
      wt = we, We = !0;
      try {
        const st = await n(G)?.walkTo(nt);
        if (!st || !n(D)) return;
        Te(st.item, st.tile, nt);
      } finally {
        We = !1;
      }
    }
  }
  async function Xe() {
    const E = n(D)?.at ?? null;
    b(D, null), await vr(), E !== null && n(G)?.focusTile(E);
  }
  function $e(E) {
    xe(() => ot.revealPhoto(E.id));
  }
  let pt = /* @__PURE__ */ J(!1);
  async function Wt(E) {
    if (n(pt)) return !1;
    b(pt, !0);
    try {
      return await xe(async () => (await ot.fixStack(E), !0)) ? (n(
        z
        // hidden, so it waits until it is shown
      ) && n(C)?.refresh(), await n(G)?.refresh(), !0) : !1;
    } finally {
      b(pt, !1);
    }
  }
  async function gt(E, Z) {
    const { frames: we, cover: nt, taken: st } = n(D), It = E === "cover" ? mf(we, Z) : E === "remove" ? wf(Z) : yf(we, st);
    if (!await Wt(It) || !n(D)) return;
    const _t = E === "remove" ? we.filter((Tt) => Tt.id !== Z.id) : we, Mt = E === "cover" ? Z : _t.find((Tt) => Tt.id === nt) ?? _t[0], yt = await n(G)?.indexOf(Mt.id) ?? -1;
    if (!n(D)) return;
    if (yt < 0) {
      b(D, null);
      return;
    }
    const { item: oa, tile: ia } = n(G).tileAt(yt);
    Te(oa, ia, yt), n(D).still = !0, n(D).taken = E === "remove" ? [...st, Z.s] : E === "reset" ? [] : st;
  }
  async function ft() {
    const [E] = n(pe)[0].ids;
    if (!await Wt(bf(n(pe)))) return;
    Pe();
    const Z = await n(C)?.indexOf(E) ?? -1;
    Z >= 0 && n(C).flash(Z);
  }
  function Lt(E, Z, we, nt, st) {
    b(te, { item: E, tile: Z, at: we, x: nt, y: st }, !0);
  }
  function Un({ item: E, tile: Z, at: we }) {
    return [
      { label: "Open", run: () => Te(E, Z, we) },
      ...n(z) ? [] : [{ label: "Same day", run: () => Ln(E.id, we) }],
      { label: "Show in folder", run: () => $e(E) }
    ];
  }
  const la = (E) => ot.day({ photo: E, ...n(K) }).catch(() => null), On = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Nn(E) {
    const Z = await xe(() => ot.day({ ...E, ...n(K) }));
    return Z && !Z.day && Oe("That photo has no date, so it is not in any day."), Z?.day ? Z : null;
  }
  let nn = null;
  async function Ln(E, Z) {
    const we = await Nn({ photo: E });
    !we || n(z) || (b(D, null), nn = Z, history.pushState({ photo: E, entered: !0 }, "", On(we.day)), b(z, { ...we, photo: E }, !0));
  }
  async function So(E) {
    const Z = await Nn({ day: E });
    !Z || !n(z) || (history.replaceState({ ...history.state, photo: null }, "", On(Z.day)), b(z, { ...Z, photo: null }, !0));
  }
  function Eo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", On(null)), ws();
  }
  async function ws() {
    b(D, null), b(te, null), n(z) && (b(z, null), await vr(), nn !== null && n(C)?.flash(nn), nn = null);
  }
  async function ys() {
    const E = new URLSearchParams(location.search).get("day"), Z = E ? await Nn({ day: E }) : null;
    if (!Z) {
      ws();
      return;
    }
    b(D, null), b(te, null), b(z, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  tn(ys), xt(() => {
    const E = n(z)?.photo, Z = n(q);
    !E || !Z || Ft(async () => {
      const we = await Z.indexOf(E);
      we < 0 || n(z)?.photo !== E || (await Z.walkTo(we), Z.flash(we));
    });
  });
  const Mo = (E) => ot.photos({ limit: 500, ...n(ue), ...E || {} });
  function To() {
    xe(() => navigator.clipboard.writeText(pv(
      {
        stacking: n(ae),
        sort: n(ee),
        filters: n(X)
      },
      n(pe)
    )));
  }
  var ks = gh();
  Ot("popstate", Dt, ys);
  var xs = Ie(ks);
  {
    var Ao = (E) => {
      {
        let Z = /* @__PURE__ */ B(() => n(ae).on && n(pe).length > 1 ? ft : null);
        _f(E, {
          get facets() {
            return n(L);
          },
          get filters() {
            return n(X);
          },
          get sort() {
            return n(ee);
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
            return n(z);
          },
          onday: So,
          onleaveday: Eo,
          get selecting() {
            return n(de);
          },
          get selectedTally() {
            return n(ce);
          },
          onfilter: it,
          onsort: (we) => b(ee, we, !0),
          onstack: (we) => b(ae, rl(we), !0),
          onclear: () => b(X, {}, !0),
          onselecting: (we) => {
            b(de, we, !0), we || Pe();
          },
          onshare: To,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(pt);
          },
          ondeselect: Pe,
          ontriage: () => b(r, "triage")
        });
      }
    };
    Y(xs, (E) => {
      n(r) === "grid" && E(Ao);
    });
  }
  var Ss = v(xs, 2);
  {
    var Po = (E) => {
      eh(E, {});
    };
    Y(Ss, (E) => {
      a && E(Po);
    });
  }
  var kr = v(Ss, 2);
  let Es;
  var Ms = u(kr);
  {
    var Ro = (E) => {
      var Z = lh(), we = u(Z), nt = u(we), st = v(we, 2);
      Ue(st, 21, () => nl, Sn, (Tt, an, In) => {
        var zn = th();
        let ca;
        var ua = u(zn), lt = u(ua), Bt = v(ua, 1, !0);
        O(() => {
          ca = Ce(zn, 1, "nav svelte-1n46o8q", null, ca, { on: In === n(s) }), M(lt, n(an).id), M(Bt, n(an).title);
        }), Q("click", zn, () => b(s, In, !0)), x(Tt, zn);
      });
      var It = v(st, 2);
      {
        var _t = (Tt) => {
          var an = sh(), In = Ie(an), zn = u(In);
          {
            var ca = (jt) => {
              var zt = nh(), da = Ie(zt), Ra = /* @__PURE__ */ B(() => Ze.bind(null, !0)), xr = v(da, 2), Sr = u(xr);
              O(() => M(Sr, `inside ${n(l) ?? ""}`)), Q("click", da, function(...Er) {
                n(Ra)?.apply(this, Er);
              }), x(jt, zt);
            }, ua = (jt) => {
              var zt = ah(), da = u(zt);
              O(() => M(da, n(N).relive)), Q("click", zt, () => ze(!0)), x(jt, zt);
            };
            Y(zn, (jt) => {
              n(N).drill && n(l) ? jt(ca) : n(N).relive && jt(ua, 1);
            });
          }
          var lt = v(In, 2);
          {
            var Bt = (jt) => {
              var zt = rh();
              x(jt, zt);
            };
            Y(lt, (jt) => {
              n(m) && jt(Bt);
            });
          }
          var Fn = v(lt, 2);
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
              onpick: ht,
              oncheck: bt
            });
          }
          x(Tt, an);
        };
        Y(It, (Tt) => {
          n(re) && Tt(_t);
        });
      }
      var Mt = v(It, 2);
      {
        var yt = (Tt) => {
          Uv(Tt, {
            get root() {
              return Ta;
            },
            get version() {
              return n(P);
            },
            get excludedDirs() {
              return n(Le);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(g);
            },
            onload: (an) => xe(() => ot.tree(an)),
            onpick: ht,
            onexclude: A
          });
        };
        Y(Mt, (Tt) => {
          n(N).tree && Tt(yt);
        });
      }
      var oa = v(Mt, 2);
      {
        let Tt = /* @__PURE__ */ B(() => n(_)?.rules ?? []), an = /* @__PURE__ */ B(() => n(_)?.unmatched ?? null);
        cv(oa, {
          get rules() {
            return n(Tt);
          },
          get unmatched() {
            return n(an);
          },
          get busy() {
            return n(g);
          },
          ondelete: j,
          onmove: U
        });
      }
      var ia = v(oa, 2);
      Zf(ia, { oncomplete: k }), Q("click", nt, () => b(r, "grid")), x(E, Z);
    };
    Y(Ms, (E) => {
      n(r) === "triage" && E(Ro);
    });
  }
  var Co = v(Ms, 2), Ts = u(Co);
  {
    var jo = (E) => {
      var Z = dh(), we = Ie(Z), nt = u(we), st = v(we, 2), It = u(st), _t = v(st, 2);
      {
        var Mt = (lt) => {
          var Bt = oh(), Fn = u(Bt);
          O(() => M(Fn, n(N).note)), x(lt, Bt);
        };
        Y(_t, (lt) => {
          n(N).note && lt(Mt);
        });
      }
      var yt = v(_t, 2);
      {
        var oa = (lt) => {
          Hf(lt, {
            get screen() {
              return n(N);
            }
          });
        };
        Y(yt, (lt) => {
          n(N).name === "dimensions" && lt(oa);
        });
      }
      var ia = v(yt, 2);
      Nd(ia, {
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
          return n(w);
        },
        get candidate() {
          return n(i);
        },
        get busy() {
          return n(y);
        },
        onfiles: De
      });
      var Tt = v(ia, 2);
      {
        var an = (lt) => {
          var Bt = ih(), Fn = u(Bt), jt = u(Fn), zt = v(Fn, 2), da = u(zt), Ra = v(zt, 2), xr = v(Ra, 2), Sr = u(xr);
          {
            var Er = (Dn) => {
              var fa = Tn("already excluded — nothing left to write");
              x(Dn, fa);
            }, Bo = (Dn) => {
              var fa = Tn();
              O((Ho) => M(fa, `one exclude rule each, at the end of the order${Ho ?? ""}`), [
                () => n(Ae).length < n(d).size ? ` · ${Ke(n(d).size - n(Ae).length)} already excluded, skipped` : ""
              ]), x(Dn, fa);
            };
            Y(Sr, (Dn) => {
              n(Ae).length ? Dn(Bo, -1) : Dn(Er);
            });
          }
          O(
            (Dn, fa) => {
              M(jt, `${Dn ?? ""} ticked`), zt.disabled = n(g) || !n(Ae).length, M(da, fa), Ra.disabled = n(g);
            },
            [
              () => Ke(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${Ke(n(Ae).length)}`
            ]
          ), Q("click", zt, he), Q("click", Ra, mt), x(lt, Bt);
        };
        Y(Tt, (lt) => {
          n(d).size && lt(an);
        });
      }
      var In = v(Tt, 2);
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
        onconfirm: Ct,
        onclear: Ze
      });
      var zn = v(In, 2);
      {
        var ca = (lt) => {
          var Bt = ch(), Fn = u(Bt);
          O((jt, zt) => M(Fn, `${jt ?? ""}${zt ?? ""} loaded${n(S).exhausted ? " · all of them" : ""}${n(S).loading ? " · loading…" : ""} `), [
            () => Ke(n(S).count),
            () => n(S).total ? " of " + Ke(n(S).total) : ""
          ]), x(lt, Bt);
        }, ua = (lt) => {
          var Bt = uh();
          x(lt, Bt);
        };
        Y(zn, (lt) => {
          n(le) ? lt(ca) : n(N).sheet === !1 && lt(ua, 1);
        });
      }
      O(() => {
        M(nt, `${n(N).id ?? ""} · ${n(N).title ?? ""}`), M(It, n(N).blurb);
      }), x(E, Z);
    };
    Y(Ts, (E) => {
      n(r) === "triage" && E(jo);
    });
  }
  var As = v(Ts, 2);
  {
    var Oo = (E) => {
      {
        let Z = /* @__PURE__ */ B(() => n(r) === "grid" ? null : n(_)?.page_paths ?? null), we = /* @__PURE__ */ B(() => n(r) === "triage"), nt = /* @__PURE__ */ B(() => n(r) === "grid" && n(de)), st = /* @__PURE__ */ B(() => n(r) === "grid" ? n(Ee) : "plain"), It = /* @__PURE__ */ B(() => !n(z)), _t = /* @__PURE__ */ B(() => n(r) === "grid" ? Lt : null);
        bn(
          fl(E, {
            get key() {
              return n(be);
            },
            fetchPage: H,
            get total() {
              return n(Z);
            },
            get triage() {
              return n(we);
            },
            get excludedDirs() {
              return n(Le);
            },
            get selecting() {
              return n(nt);
            },
            get selectedKeys() {
              return n(ye);
            },
            get look() {
              return n(st);
            },
            get active() {
              return n(It);
            },
            get onMenu() {
              return n(_t);
            },
            onActivate: _e,
            onOverride: R,
            onExcludeFolder: Be,
            onSweepStart: W,
            onSweepMove: se,
            onSweepEnd: me,
            onState: (Mt) => b(S, { ...n(S), ...Mt }, !0)
          }),
          (Mt) => b(C, Mt, !0),
          () => n(C)
        );
      }
    };
    Y(As, (E) => {
      (n(le) || n(r) === "grid") && E(Oo);
    });
  }
  var Ps = v(As, 2);
  {
    var No = (E) => {
      var Z = hh(), we = u(Z);
      {
        var nt = (_t) => {
          var Mt = fh(), yt = v(Ie(Mt), 2);
          Q("click", yt, () => b(X, {}, !0)), x(_t, Mt);
        }, st = /* @__PURE__ */ B(() => Object.values(n(X)).some((_t) => _t.length) && !n(z)), It = (_t) => {
          var Mt = vh(), yt = v(Ie(Mt), 2);
          Q("click", yt, () => location.assign("/add")), x(_t, Mt);
        };
        Y(we, (_t) => {
          n(st) ? _t(nt) : _t(It, -1);
        });
      }
      x(E, Z);
    };
    Y(Ps, (E) => {
      n(r) === "grid" && n(V).total === 0 && !n(V).loading && E(No);
    });
  }
  var Lo = v(Ps, 2);
  {
    var Io = (E) => {
      {
        let Z = /* @__PURE__ */ B(() => JSON.stringify(n(ue)));
        bn(
          fl(E, {
            get key() {
              return n(Z);
            },
            fetchPage: Mo,
            get look() {
              return n(Ee);
            },
            onMenu: Lt,
            onActivate: _e,
            onState: (we) => b(I, { ...n(I), ...we }, !0)
          }),
          (we) => b(q, we, !0),
          () => n(q)
        );
      }
    };
    Y(Lo, (E) => {
      n(z) && E(Io);
    });
  }
  var Rs = v(kr, 2);
  {
    var zo = (E) => {
      {
        let Z = /* @__PURE__ */ B(() => n(z) ? null : (we) => Ln(we, n(D).at));
        If(E, {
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
            return n(pt);
          },
          onfix: gt,
          caption: la,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(Ne);
          },
          get forward() {
            return n(Se);
          },
          onstep: dt,
          onreveal: $e,
          onclose: Xe
        });
      }
    };
    Y(Rs, (E) => {
      n(D) && E(zo);
    });
  }
  var Cs = v(Rs, 2);
  {
    var Fo = (E) => {
      {
        let Z = /* @__PURE__ */ B(() => Un(n(te)));
        lo(E, {
          get x() {
            return n(te).x;
          },
          get y() {
            return n(te).y;
          },
          get items() {
            return n(Z);
          },
          onclose: () => b(te, null)
        });
      }
    };
    Y(Cs, (E) => {
      n(te) && E(Fo);
    });
  }
  var Do = v(Cs, 2);
  {
    var qo = (E) => {
      var Z = ph();
      let we;
      var nt = u(Z);
      O(() => {
        we = Ce(Z, 1, "status", null, we, { bare: n(r) === "grid" }), M(nt, n(F));
      }), x(E, Z);
    };
    Y(Do, (E) => {
      n(F) && E(qo);
    });
  }
  O(() => Es = Ce(kr, 1, "shell", null, Es, { bare: n(r) === "grid" })), x(e, ks), Qe();
}
at(["click"]);
Eu();
gs();
_c(location.pathname === "/add" ? Sd : _h, { target: document.getElementById("app") });
