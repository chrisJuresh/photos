var ns = Array.isArray, Ko = Array.prototype.indexOf, sa = Array.prototype.includes, _a = Array.from, Yo = Object.defineProperty, pr = Object.getOwnPropertyDescriptor, Uo = Object.getOwnPropertyDescriptors, Wo = Object.prototype, Go = Array.prototype, vl = Object.getPrototypeOf, js = Object.isExtensible;
function Vo(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Xo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function hl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Jo(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function gr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const Tt = 2, br = 4, ba = 8, pl = 1 << 24, Xt = 16, Qt = 32, Rn = 64, Fa = 128, Jt = 512, wt = 1024, yt = 2048, on = 4096, Ft = 8192, Kt = 16384, nr = 32768, Da = 1 << 25, qn = 65536, la = 1 << 17, Qo = 1 << 18, Sr = 1 << 19, Zo = 1 << 20, vn = 1 << 25, er = 65536, oa = 1 << 21, _r = 1 << 22, Dn = 1 << 23, Jn = Symbol("$state"), $o = Symbol("legacy props"), ei = Symbol(""), gl = Symbol("attributes"), qa = Symbol("class"), Ba = Symbol("style"), Ha = Symbol("text"), ta = Symbol("form reset"), Yr = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ti = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function ni(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ri() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ai(e, t, r) {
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
const hi = 1, pi = 2, _l = 4, gi = 8, _i = 16, bi = 1, mi = 4, wi = 8, yi = 16, ki = 1, xi = 2, Si = 4, bl = 1, Ei = 2, bt = Symbol("uninitialized"), Mi = "http://www.w3.org/1999/xhtml";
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
let jt = null;
function mr(e) {
  jt = e;
}
function Qe(e, t = !1, r) {
  jt = {
    p: jt,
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
function Ze(e) {
  var t = (
    /** @type {ComponentContext} */
    jt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Fl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, jt = t.p, e ?? /** @type {T} */
  {};
}
function yl() {
  return !0;
}
let Gn = [];
function kl() {
  var e = Gn;
  Gn = [], Xo(e);
}
function an(e) {
  if (Gn.length === 0 && !zr) {
    var t = Gn;
    queueMicrotask(() => {
      t === Gn && kl();
    });
  }
  Gn.push(e);
}
function Ci() {
  for (; Gn.length > 0; )
    kl();
}
function xl(e) {
  var t = qe;
  if (t === null)
    return He.f |= Dn, e;
  if ((t.f & nr) === 0 && (t.f & br) === 0)
    throw e;
  Fn(e, t);
}
function Fn(e, t) {
  if (!(t !== null && (t.f & Kt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Fa) !== 0) {
        if ((t.f & nr) === 0)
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
const ji = -7169;
function dt(e, t) {
  e.f = e.f & ji | t;
}
function rs(e) {
  (e.f & Jt) !== 0 || e.deps === null ? dt(e, wt) : dt(e, on);
}
function Sl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Tt) === 0 || (t.f & er) === 0 || (t.f ^= er, Sl(
        /** @type {Derived} */
        t.deps
      ));
}
function El(e, t, r) {
  (e.f & yt) !== 0 ? t.add(e) : (e.f & on) !== 0 && r.add(e), Sl(e.deps), dt(e, wt);
}
let Jr = !1;
function Oi(e) {
  var t = Jr;
  try {
    return Jr = !1, [e(), Jr];
  } finally {
    Jr = t;
  }
}
function Ni(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, an(() => {
      document.activeElement === r && e.focus();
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
            t[ta]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ii(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Wr(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function mn(e) {
  var t = He, r = qe;
  Zt(null), _n(null);
  try {
    return e();
  } finally {
    Zt(t), _n(r);
  }
}
function zi(e, t, r, a = r) {
  e.addEventListener(t, () => mn(r));
  const s = (
    /** @type {any} */
    e[ta]
  );
  s ? e[ta] = () => {
    s(), a(!0);
  } : e[ta] = () => a(!0), Li();
}
function Fi(e) {
  let t = 0, r = tr(0), a;
  return () => {
    is() && (n(r), ma(() => (t === 0 && (a = It(() => e(() => Fr(r)))), t += 1, () => {
      an(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Fr(r));
      });
    })));
  };
}
var Di = qn | Sr;
function qi(e, t, r, a) {
  new Bi(e, t, r, a);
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
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #o;
  /** @type {Effect} */
  #a;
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
  #b = Fi(() => (this.#d = tr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#o = (l) => {
      var o = (
        /** @type {Effect} */
        qe
      );
      o.b = this, o.f |= Fa, a(l);
    }, this.parent = /** @type {Effect} */
    qe.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Gr(() => {
      this.#v();
    }, Di);
  }
  #_() {
    try {
      this.#l = Vt(() => this.#o(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    an(s), r && (this.#i = Vt(() => {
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
  #m(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Pi();
        return;
      }
      r = !0, a && vi(), this.#i !== null && Zn(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (o) {
        Fn(o, this.#a && this.#a.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Vt(() => t(this.#e)), an(() => {
      var r = this.#s = document.createDocumentFragment(), a = Pn();
      r.append(a), this.#l = this.#h(() => Vt(() => this.#o(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Zn(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#l = Vt(() => {
        this.#o(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        us(this.#l, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Vt(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Fe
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
    var r = qe, a = He, s = jt;
    _n(this.#a), Zt(this.#a), mr(this.#a.ctx);
    try {
      return Bn.ensure(), t();
    } catch (l) {
      return xl(l), null;
    } finally {
      _n(r), Zt(a), mr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Zn(this.#n, () => {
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
    this.#x(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, an(() => {
      this.#u = !1, this.#d && wr(this.#d, this.#p);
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
    this.#l && (Bt(this.#l), this.#l = null), this.#n && (Bt(this.#n), this.#n = null), this.#i && (Bt(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: l, invoke_onerror: o } = this.#m(s);
      o(), r && (this.#i = this.#h(() => {
        try {
          return Vt(() => {
            var c = (
              /** @type {Effect} */
              qe
            );
            c.b = this, c.f |= Fa, r(
              this.#e,
              () => s,
              () => l
            );
          });
        } catch (c) {
          return Fn(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    an(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (l) {
        Fn(l, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (l) => Fn(l, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Hi(e, t, r, a) {
  const s = qr;
  var l = e.filter((h) => !h.settled), o = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(o);
    return;
  }
  var c = (
    /** @type {Effect} */
    qe
  ), i = Ki(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function f(h) {
    if ((c.f & Kt) === 0) {
      i();
      try {
        a([...o, ...h]);
      } catch (m) {
        Fn(m, c);
      }
      ia();
    }
  }
  var _ = Ml();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function p() {
    Promise.all(r.map((h) => /* @__PURE__ */ Yi(h))).then(f).catch((h) => Fn(h, c)).finally(_);
  }
  d ? d.then(() => {
    i(), p(), ia();
  }) : p();
}
function Ki() {
  var e = (
    /** @type {Effect} */
    qe
  ), t = He, r = jt, a = (
    /** @type {Batch} */
    Fe
  );
  return function(l = !0) {
    _n(e), Zt(t), mr(r), l && (e.f & Kt) === 0 && (a?.activate(), a?.apply());
  };
}
function ia(e = !0) {
  _n(null), Zt(null), mr(null), e && Fe?.deactivate();
}
function Ml() {
  var e = (
    /** @type {Effect} */
    qe
  ), t = e.b, r = (
    /** @type {Batch} */
    Fe
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function qr(e) {
  var t = Tt | yt;
  return qe !== null && (qe.f |= Sr), {
    ctx: jt,
    deps: null,
    effects: null,
    equals: ml,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      bt
    ),
    wv: 0,
    parent: qe,
    ac: null
  };
}
const jr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Yi(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    qe
  );
  a === null && ri();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = tr(
    /** @type {V} */
    bt
  ), o = !He, c = /* @__PURE__ */ new Set();
  return lc(() => {
    var i = (
      /** @type {Effect} */
      qe
    ), d = hl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (h) => {
        h !== Yr && d.reject(h);
      }).finally(ia);
    } catch (h) {
      d.reject(h), ia();
    }
    var f = (
      /** @type {Batch} */
      Fe
    );
    if (o) {
      if ((i.f & nr) !== 0)
        var _ = Ml();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(i)?.reject(jr);
      else
        for (const h of c.values())
          h.reject(jr);
      c.add(d), f.async_deriveds.set(i, d);
    }
    const p = (h, m = void 0) => {
      _?.(), c.delete(d), m !== jr && (f.activate(), m ? (l.f |= Dn, wr(l, m)) : ((l.f & Dn) !== 0 && (l.f ^= Dn), wr(l, h)), f.deactivate());
    };
    d.promise.then(p, (h) => p(null, h || "unknown"));
  }), Wr(() => {
    for (const i of c)
      i.reject(jr);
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
  const t = /* @__PURE__ */ qr(e);
  return Kl(t), t;
}
// @__NO_SIDE_EFFECTS__
function as(e) {
  const t = /* @__PURE__ */ qr(e);
  return t.equals = wl, t;
}
function Ui(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Bt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function ss(e) {
  var t, r = qe, a = e.parent;
  if (!Cn && a !== null && e.v !== bt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Kt | Ft)) !== 0)
    return Ti(), e.v;
  _n(a);
  try {
    e.f &= ~er, Ui(e), t = Gl(e);
  } finally {
    _n(r);
  }
  return t;
}
function Tl(e) {
  var t = ss(e);
  if (!e.equals(t) && (e.wv = Ul(), (!Fe?.is_fork || e.deps === null) && (Fe !== null ? (Fe.capture(e, t, !0), Ka?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    dt(e, wt);
    return;
  }
  Cn || (sn !== null ? (is() || Fe?.is_fork) && sn.set(e, t) : rs(e));
}
function Wi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mn(() => {
        t.ac.abort(Yr), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), Br(t, 0), cs(t));
}
function Al(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && yr(t);
}
let Ea = null, cr = null, Fe = null, Ka = null, sn = null, Ya = null, zr = !1, Ma = !1, hr = null, na = null;
var Ns = 0;
let Gi = 1;
class Bn {
  id = Gi++;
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
  #o = /* @__PURE__ */ new Set();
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
    cr === null ? Ea = cr = this : (cr.#t = this, this.#r = cr), cr = this;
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
        dt(s, yt), r(s);
      for (s of a.m)
        dt(s, on), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Xi());
    for (const i of this.#c)
      this.#u.delete(i), dt(i, yt), this.schedule(i);
    for (const i of this.#u)
      dt(i, on), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = hr = [], a = [], s = na = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (d) {
        throw Cl(i), this.#b() || this.discard(), d;
      }
    if (Fe = null, s.length > 0) {
      var l = Bn.ensure();
      for (const i of s)
        l.schedule(i);
    }
    if (hr = null, na = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [i, d] of this.#f)
        Rl(i, d);
      s.length > 0 && /** @type {unknown} */
      Fe.#_();
      return;
    }
    const o = this.#m();
    if (o) {
      this.#v(a), this.#v(r), o.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#o) i(this);
    this.#o.clear(), Ka = this, Ls(a), Ls(r), Ka = null, this.#i?.resolve();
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
  #y(t, r, a) {
    t.f ^= wt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, o = (l & (Qt | Rn)) !== 0, c = o && (l & wt) !== 0, i = c || (l & Ft) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        o ? s.f ^= wt : (l & br) !== 0 ? r.push(s) : Vr(s) && ((l & Xt) !== 0 && this.#u.add(s), yr(s));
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
  #k(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const l = this.async_deriveds.get(a);
      l && s.promise.then(l.resolve).catch(l.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & Tt) !== 0 && (a.f & (yt | on)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & Tt) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var o = (
              /** @type {Effect} */
              c
            );
            l & (_r | Xt) && !this.async_deriveds.has(o) && (this.#u.delete(o), dt(o, yt), this.schedule(o));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), Fe = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      El(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== bt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Dn) === 0 && (this.current.set(t, [r, a]), sn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    Fe = this;
  }
  deactivate() {
    Fe = null, sn = null;
  }
  flush() {
    try {
      Ma = !0, Fe = this, this.#_();
    } finally {
      Ns = 0, Ya = null, hr = null, na = null, Ma = !1, Fe = null, sn = null, Qn.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(jr);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let _ = Ea; _ !== null; _ = _.#t) {
      var t = _.id < this.id, r = [];
      for (const [p, [h, m]] of this.current) {
        if (_.current.has(p)) {
          var a = (
            /** @type {[any, boolean]} */
            _.current.get(p)[0]
          );
          if (t && h !== a)
            _.current.set(p, [h, m]);
          else
            continue;
        }
        r.push(p);
      }
      if (t)
        for (const [p, h] of this.async_deriveds) {
          const m = _.async_deriveds.get(p);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [..._.current.keys()].filter(
        (p) => !/** @type {[any, boolean]} */
        _.current.get(p)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var l = s.filter((p) => !this.current.has(p));
        if (l.length === 0)
          t && _.discard();
        else if (r.length > 0) {
          if (t)
            for (const p of this.#g)
              _.unskip_effect(p, (h) => {
                (h.f & (Xt | _r)) !== 0 ? _.schedule(h) : _.#v([h]);
              });
          _.activate();
          var o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Pl(i, l, o, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([p, h]) => {
            const m = this.current.get(p);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([p]) => p);
          if (d.length > 0)
            for (const p of this.#p)
              (p.f & (Kt | Ft | la)) === 0 && ls(p, d, c) && ((p.f & (_r | Xt)) !== 0 ? (dt(p, yt), _.schedule(p)) : _.#c.add(p));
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
  increment(t, r) {
    if (this.#l += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#l -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, an(() => {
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
    this.#o.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= hl()).promise;
  }
  static ensure() {
    if (Fe === null) {
      const t = Fe = new Bn();
      !Ma && !zr && an(() => {
        t.#e || t.flush();
      });
    }
    return Fe;
  }
  apply() {
    {
      sn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ya = t, t.b?.is_pending && (t.f & (br | ba | pl)) !== 0 && (t.f & nr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (hr !== null && r === qe && (He === null || (He.f & Tt) === 0))
        return;
      if ((a & (Rn | Qt)) !== 0) {
        if ((a & wt) === 0)
          return;
        r.f ^= wt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Ea = r : t.#t = r, r === null ? cr = t : r.#r = t, this.linked = !1;
    }
  }
}
function Vi(e) {
  var t = zr;
  zr = !0;
  try {
    for (var r; ; ) {
      if (Ci(), Fe === null)
        return (
          /** @type {T} */
          r
        );
      Fe.flush();
    }
  } finally {
    zr = t;
  }
}
function Xi() {
  try {
    ii();
  } catch (e) {
    Fn(e, Ya);
  }
}
let yn = null;
function Ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Kt | Ft)) === 0 && Vr(a) && (yn = /* @__PURE__ */ new Set(), yr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ql(a), yn?.size > 0)) {
        Qn.clear();
        for (const s of yn) {
          if ((s.f & (Kt | Ft)) !== 0) continue;
          const l = [s];
          let o = s.parent;
          for (; o !== null; )
            yn.has(o) && (yn.delete(o), l.push(o)), o = o.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const i = l[c];
            (i.f & (Kt | Ft)) === 0 && yr(i);
          }
        }
        yn.clear();
      }
    }
    yn = null;
  }
}
function Pl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & Tt) !== 0 ? Pl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (_r | Xt)) !== 0 && (l & yt) === 0 && ls(s, t, a) && (dt(s, yt), os(
        /** @type {Effect} */
        s
      ));
    }
}
function ls(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (sa.call(t, s))
        return !0;
      if ((s.f & Tt) !== 0 && ls(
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
function os(e) {
  Fe.schedule(e);
}
function Rl(e, t) {
  if (!((e.f & Qt) !== 0 && (e.f & wt) !== 0)) {
    (e.f & yt) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), dt(e, wt);
    for (var r = e.first; r !== null; )
      Rl(r, t), r = r.next;
  }
}
function Cl(e) {
  dt(e, wt);
  for (var t = e.first; t !== null; )
    Cl(t), t = t.next;
}
let ca = /* @__PURE__ */ new Set();
const Qn = /* @__PURE__ */ new Map();
let jl = !1;
function tr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ml,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const r = tr(e);
  return Kl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t = !1, r = !0) {
  const a = tr(e);
  return t || (a.equals = wl), a;
}
function b(e, t, r = !1) {
  He !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (He.f & la) !== 0) && yl() && (He.f & (Tt | Xt | _r | la)) !== 0 && (hn === null || !hn.has(e)) && fi();
  let a = r ? Je(t) : t;
  return wr(e, a, na);
}
function wr(e, t, r = null) {
  if (!e.equals(t)) {
    Qn.set(e, Cn ? t : e.v);
    var a = Bn.ensure();
    if (a.capture(e, t), (e.f & Tt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & yt) !== 0 && ss(s), sn === null && rs(s);
    }
    e.wv = Ul(), Ol(e, yt, r), qe !== null && (qe.f & wt) !== 0 && (qe.f & (Qt | Rn)) === 0 && (Wt === null ? cc([e]) : Wt.push(e)), !a.is_fork && ca.size > 0 && !jl && Qi();
  }
  return t;
}
function Qi() {
  jl = !1;
  for (const e of ca) {
    (e.f & wt) !== 0 && dt(e, on);
    let t;
    try {
      t = Vr(e);
    } catch {
      t = !0;
    }
    t && yr(e);
  }
  ca.clear();
}
function Zi(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function Fr(e) {
  b(e, e.v + 1);
}
function Ol(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var o = a[l], c = o.f, i = (c & yt) === 0;
      if (i && dt(o, t), (c & la) !== 0)
        ca.add(
          /** @type {Effect} */
          o
        );
      else if ((c & Tt) !== 0) {
        var d = (
          /** @type {Derived} */
          o
        );
        sn?.delete(d), (c & er) === 0 && (c & Jt && (qe === null || (qe.f & oa) === 0) && (o.f |= er), Ol(d, on, r));
      } else if (i) {
        var f = (
          /** @type {Effect} */
          o
        );
        (c & Xt) !== 0 && yn !== null && yn.add(f), r !== null ? r.push(f) : os(f);
      }
    }
}
function Je(e) {
  if (typeof e != "object" || e === null || Jn in e)
    return e;
  const t = vl(e);
  if (t !== Wo && t !== Go)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ns(e), s = /* @__PURE__ */ J(0), l = $n, o = (c) => {
    if ($n === l)
      return c();
    var i = He, d = $n;
    Zt(null), Fs(l);
    var f = c();
    return Zt(i), Fs(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && ui();
        var f = r.get(i);
        return f === void 0 ? o(() => {
          var _ = /* @__PURE__ */ J(d.value);
          return r.set(i, _), _;
        }) : b(f, d.value, !0), !0;
      },
      deleteProperty(c, i) {
        var d = r.get(i);
        if (d === void 0) {
          if (i in c) {
            const f = o(() => /* @__PURE__ */ J(bt));
            r.set(i, f), Fr(s);
          }
        } else
          b(d, bt), Fr(s);
        return !0;
      },
      get(c, i, d) {
        if (i === Jn)
          return e;
        var f = r.get(i), _ = i in c;
        if (f === void 0 && (!_ || pr(c, i)?.writable) && (f = o(() => {
          var h = Je(_ ? c[i] : bt), m = /* @__PURE__ */ J(h);
          return m;
        }), r.set(i, f)), f !== void 0) {
          var p = n(f);
          return p === bt ? void 0 : p;
        }
        return Reflect.get(c, i, d);
      },
      getOwnPropertyDescriptor(c, i) {
        var d = Reflect.getOwnPropertyDescriptor(c, i);
        if (d && "value" in d) {
          var f = r.get(i);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = r.get(i), p = _?.v;
          if (_ !== void 0 && p !== bt)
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
        if (i === Jn)
          return !0;
        var d = r.get(i), f = d !== void 0 && d.v !== bt || Reflect.has(c, i);
        if (d !== void 0 || qe !== null && (!f || pr(c, i)?.writable)) {
          d === void 0 && (d = o(() => {
            var p = f ? Je(c[i]) : bt, h = /* @__PURE__ */ J(p);
            return h;
          }), r.set(i, d));
          var _ = n(d);
          if (_ === bt)
            return !1;
        }
        return f;
      },
      set(c, i, d, f) {
        var _ = r.get(i), p = i in c;
        if (a && i === "length")
          for (var h = d; h < /** @type {Source<number>} */
          _.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? b(m, bt) : h in c && (m = o(() => /* @__PURE__ */ J(bt)), r.set(h + "", m));
          }
        if (_ === void 0)
          (!p || pr(c, i)?.writable) && (_ = o(() => /* @__PURE__ */ J(void 0)), b(_, Je(d)), r.set(i, _));
        else {
          p = _.v !== bt;
          var k = o(() => Je(d));
          b(_, k);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(f, d), !p) {
          if (a && typeof i == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), T = Number(i);
            Number.isInteger(T) && T >= w.v && b(w, T + 1);
          }
          Fr(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((_) => {
          var p = r.get(_);
          return p === void 0 || p.v !== bt;
        });
        for (var [d, f] of r)
          f.v !== bt && !(d in c) && i.push(d);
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
    if (e !== null && typeof e == "object" && Jn in e)
      return e[Jn];
  } catch {
  }
  return e;
}
function $i(e, t) {
  return Object.is(Is(e), Is(t));
}
var zt, Nl, Ll, Il;
function ec() {
  if (zt === void 0) {
    zt = window, Nl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ll = pr(t, "firstChild").get, Il = pr(t, "nextSibling").get, js(e) && (e[qa] = void 0, e[gl] = null, e[Ba] = void 0, e.__e = void 0), js(r) && (r[Ha] = void 0);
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
function Ur(e) {
  return (
    /** @type {TemplateNode | null} */
    Il.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ xn(e);
}
function ze(e, t = !1) {
  {
    var r = /* @__PURE__ */ xn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ur(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ur(a);
  return a;
}
function tc(e) {
  e.textContent = "";
}
function zl() {
  return !1;
}
function nc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function rc(e) {
  qe === null && (He === null && oi(), li()), Cn && si();
}
function ac(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function jn(e, t) {
  var r = qe;
  r !== null && (r.f & Ft) !== 0 && (e |= Ft);
  var a = {
    ctx: jt,
    deps: null,
    nodes: null,
    f: e | yt | Jt,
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
  Fe?.register_created_effect(a);
  var s = a;
  if ((e & br) !== 0)
    hr !== null ? hr.push(a) : Bn.ensure().schedule(a);
  else if (t !== null) {
    try {
      yr(a);
    } catch (o) {
      throw Bt(a), o;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Sr) === 0 && (s = s.first, (e & Xt) !== 0 && (e & qn) !== 0 && s !== null && (s.f |= qn));
  }
  if (s !== null && (s.parent = r, r !== null && ac(s, r), He !== null && (He.f & Tt) !== 0 && (e & Rn) === 0)) {
    var l = (
      /** @type {Derived} */
      He
    );
    (l.effects ??= []).push(s);
  }
  return a;
}
function is() {
  return He !== null && !ln;
}
function Wr(e) {
  const t = jn(ba, null);
  return dt(t, wt), t.teardown = e, t;
}
function mt(e) {
  rc();
  var t = (
    /** @type {Effect} */
    qe.f
  ), r = !He && (t & Qt) !== 0 && jt !== null && !jt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      jt
    );
    (a.e ??= []).push(e);
  } else
    return Fl(e);
}
function Fl(e) {
  return jn(br | Zo, e);
}
function sc(e) {
  Bn.ensure();
  const t = jn(Rn | Sr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Zn(t, () => {
      Bt(t), a(void 0);
    }) : (Bt(t), a(void 0));
  });
}
function Er(e) {
  return jn(br, e);
}
function lc(e) {
  return jn(_r | Sr, e);
}
function ma(e, t = 0) {
  return jn(ba | t, e);
}
function L(e, t = [], r = [], a = []) {
  Hi(a, t, r, (s) => {
    jn(ba, () => {
      e(...s.map(n));
    });
  });
}
function Gr(e, t = 0) {
  var r = jn(Xt | t, e);
  return r;
}
function Vt(e) {
  return jn(Qt | Sr, e);
}
function Dl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Cn, a = He;
    zs(!0), Zt(null);
    try {
      t.call(null);
    } finally {
      zs(r), Zt(a);
    }
  }
}
function cs(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mn(() => {
      s.abort(Yr);
    });
    var a = r.next;
    (r.f & Rn) !== 0 ? r.parent = null : Bt(r, t), r = a;
  }
}
function oc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qt) === 0 && Bt(t), t = r;
  }
}
function Bt(e, t = !0) {
  var r = !1;
  (t || (e.f & Qo) !== 0) && e.nodes !== null && e.nodes.end !== null && (ic(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Da, cs(e, t && !r), Br(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  Dl(e), e.f ^= Da, e.f |= Kt;
  var s = e.parent;
  s !== null && s.first !== null && ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function ic(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ur(e);
    e.remove(), e = r;
  }
}
function ql(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Zn(e, t, r = !0) {
  var a = [];
  Bl(e, a, !0);
  var s = () => {
    r && Bt(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var o = () => --l || s();
    for (var c of a)
      c.out(o);
  } else
    s();
}
function Bl(e, t, r) {
  if ((e.f & Ft) === 0) {
    e.f ^= Ft;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & Rn) === 0) {
        var o = (s.f & qn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Qt) !== 0 && (e.f & Xt) !== 0;
        Bl(s, t, o ? r : !1);
      }
      s = l;
    }
  }
}
function ua(e) {
  Hl(e, !0);
}
function Hl(e, t) {
  if ((e.f & Ft) !== 0) {
    e.f ^= Ft, (e.f & wt) === 0 && (dt(e, yt), Bn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & qn) !== 0 || (r.f & Qt) !== 0;
      Hl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const o of l)
        (o.is_global || t) && o.in();
  }
}
function us(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ur(r);
      t.append(r), r = s;
    }
}
let ra = !1, Cn = !1;
function zs(e) {
  Cn = e;
}
let He = null, ln = !1;
function Zt(e) {
  He = e;
}
let qe = null;
function _n(e) {
  qe = e;
}
let hn = null;
function Kl(e) {
  He !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let qt = null, Ht = 0, Wt = null;
function cc(e) {
  Wt = e;
}
let Yl = 1, Vn = 0, $n = Vn;
function Fs(e) {
  $n = e;
}
function Ul() {
  return ++Yl;
}
function Vr(e) {
  var t = e.f;
  if ((t & yt) !== 0)
    return !0;
  if (t & Tt && (e.f &= ~er), (t & on) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (Vr(
        /** @type {Derived} */
        l
      ) && Tl(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Jt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && dt(e, wt);
  }
  return !1;
}
function Wl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & Tt) !== 0 ? Wl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (r ? dt(l, yt) : (l.f & wt) !== 0 && dt(l, on), os(
        /** @type {Effect} */
        l
      ));
    }
}
function Gl(e) {
  var t = qt, r = Ht, a = Wt, s = He, l = hn, o = jt, c = ln, i = $n, d = e.f;
  qt = /** @type {null | Value[]} */
  null, Ht = 0, Wt = null, He = (d & (Qt | Rn)) === 0 ? e : null, hn = null, mr(e.ctx), ln = !1, $n = ++Vn, e.ac !== null && (mn(() => {
    e.ac.abort(Yr);
  }), e.ac = null);
  try {
    e.f |= oa;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= nr;
    var p = e.deps, h = Fe?.is_fork;
    if (qt !== null) {
      var m;
      if (h || Br(e, Ht), p !== null && Ht > 0)
        for (p.length = Ht + qt.length, m = 0; m < qt.length; m++)
          p[Ht + m] = qt[m];
      else
        e.deps = p = qt;
      if (is() && (e.f & Jt) !== 0)
        for (m = Ht; m < p.length; m++)
          (p[m].reactions ??= []).push(e);
    } else !h && p !== null && Ht < p.length && (Br(e, Ht), p.length = Ht);
    if (yl() && Wt !== null && !ln && p !== null && (e.f & (Tt | on | yt)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Wt.length; m++)
        Wl(
          Wt[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Vn++, s.deps !== null)
        for (let k = 0; k < r; k += 1)
          s.deps[k].rv = Vn;
      if (t !== null)
        for (const k of t)
          k.rv = Vn;
      Wt !== null && (a === null ? a = Wt : a.push(.../** @type {Source[]} */
      Wt));
    }
    return (e.f & Dn) !== 0 && (e.f ^= Dn), _;
  } catch (k) {
    return xl(k);
  } finally {
    e.f ^= oa, qt = t, Ht = r, Wt = a, He = s, hn = l, mr(o), ln = c, $n = i;
  }
}
function uc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Ko.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Tt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (qt === null || !sa.call(qt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Jt) !== 0 && (l.f ^= Jt, l.f &= ~er), l.v !== bt && rs(l), l.ac !== null && mn(() => {
      l.ac.abort(Yr), l.ac = null, dt(l, yt);
    }), Wi(l), Br(l, 0);
  }
}
function Br(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      uc(e, r[a]);
}
function yr(e) {
  var t = e.f;
  if ((t & Kt) === 0) {
    dt(e, wt);
    var r = qe, a = ra;
    qe = e, ra = (t & (Qt | Rn)) === 0;
    try {
      (t & (Xt | pl)) !== 0 ? oc(e) : cs(e), Dl(e);
      var s = Gl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Yl;
      var l;
    } finally {
      ra = a, qe = r;
    }
  }
}
async function da() {
  await Promise.resolve(), Vi();
}
function n(e) {
  var t = e.f, r = (t & Tt) !== 0;
  if (He !== null && !ln) {
    var a = qe !== null && (qe.f & Kt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = He.deps;
      if ((He.f & oa) !== 0)
        e.rv < Vn && (e.rv = Vn, qt === null && s !== null && s[Ht] === e ? Ht++ : qt === null ? qt = [e] : qt.push(e));
      else {
        He.deps ??= [], sa.call(He.deps, e) || He.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [He] : sa.call(l, He) || l.push(He);
      }
    }
  }
  if (Cn && Qn.has(e))
    return Qn.get(e);
  if (r) {
    var o = (
      /** @type {Derived} */
      e
    );
    if (Cn) {
      var c = o.v;
      return ((o.f & wt) === 0 && o.reactions !== null || Xl(o)) && (c = ss(o)), Qn.set(o, c), c;
    }
    var i = (o.f & Jt) === 0 && !ln && He !== null && (ra || (He.f & Jt) !== 0), d = (o.f & nr) === 0;
    Vr(o) && (i && (o.f |= Jt), Tl(o)), i && !d && (Al(o), Vl(o));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Dn) !== 0)
    throw e.v;
  return e.v;
}
function Vl(e) {
  if (e.f |= Jt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Tt) !== 0 && (t.f & Jt) === 0 && (Al(
        /** @type {Derived} */
        t
      ), Vl(
        /** @type {Derived} */
        t
      ));
}
function Xl(e) {
  if (e.v === bt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Qn.has(t) || (t.f & Tt) !== 0 && Xl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function It(e) {
  var t = ln;
  try {
    return ln = !0, e();
  } finally {
    ln = t;
  }
}
const dc = ["touchstart", "touchmove"];
function fc(e) {
  return dc.includes(e);
}
const Or = Symbol("events"), Jl = /* @__PURE__ */ new Set(), Ua = /* @__PURE__ */ new Set();
function vc(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || Wa.call(t, l), !l.cancelBubble)
      return mn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? an(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Ct(e, t, r, a, s) {
  var l = { capture: a, passive: s }, o = vc(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Wr(() => {
    t.removeEventListener(e, o, l);
  });
}
function Q(e, t, r) {
  (t[Or] ??= {})[e] = r;
}
function at(e) {
  for (var t = 0; t < e.length; t++)
    Jl.add(e[t]);
  for (var r of Ua)
    r(e);
}
let Ds = null;
function Wa(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], l = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ds = e;
  var o = 0, c = Ds === e && e[Or];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Or] = t;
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
        return l || r;
      }
    });
    var f = He, _ = qe;
    Zt(null), _n(null);
    try {
      for (var p, h = []; l !== null && l !== t; ) {
        try {
          var m = l[Or]?.[a];
          m != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && m.call(l, e);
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
      e[Or] = t, delete e.currentTarget, Zt(f), _n(_);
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
function kr(e, t) {
  var r = (
    /** @type {Effect} */
    qe
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & bl) !== 0, a = (t & Ei) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ql(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ xn(s)));
    var o = (
      /** @type {TemplateNode} */
      a || Nl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xn(o)
      ), i = (
        /** @type {TemplateNode} */
        o.lastChild
      );
      kr(c, i);
    } else
      kr(o, o);
    return o;
  };
}
// @__NO_SIDE_EFFECTS__
function gc(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & bl) !== 0, l = `<${r}>${a ? e : "<!>" + e}</${r}>`, o;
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
      kr(f, _);
    } else
      kr(d, d);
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
    return kr(t, t), t;
  }
}
function An() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Pn();
  return e.append(t, r), kr(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ga = !0;
function E(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ha] ??= e.nodeValue) && (e[Ha] = r, e.nodeValue = `${r}`);
}
function _c(e, t) {
  return bc(e, t);
}
const Qr = /* @__PURE__ */ new Map();
function bc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: o = !0, transformError: c }) {
  ec();
  var i = void 0, d = sc(() => {
    var f = r ?? t.appendChild(Pn());
    qi(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        Qe({});
        var m = (
          /** @type {ComponentContext} */
          jt
        );
        l && (m.c = l), s && (a.$$events = s), Ga = o, i = e(h, a) || {}, Ga = !0, Ze();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), p = (h) => {
      for (var m = 0; m < h.length; m++) {
        var k = h[m];
        if (!_.has(k)) {
          _.add(k);
          var g = fc(k);
          for (const I of [t, document]) {
            var w = Qr.get(I);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Qr.set(I, w));
            var T = w.get(k);
            T === void 0 ? (I.addEventListener(k, Wa, { passive: g }), w.set(k, 1)) : w.set(k, T + 1);
          }
        }
      }
    };
    return p(_a(Jl)), Ua.add(p), () => {
      for (var h of _)
        for (const g of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            Qr.get(g)
          ), k = (
            /** @type {number} */
            m.get(h)
          );
          --k == 0 ? (g.removeEventListener(h, Wa), m.delete(h), m.size === 0 && Qr.delete(g)) : m.set(h, k);
        }
      Ua.delete(p), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return mc.set(i, d), i;
}
let mc = /* @__PURE__ */ new WeakMap();
class ds {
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
  #o = /* @__PURE__ */ new Set();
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
  #l = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        ua(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ua(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, o] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(o);
        c && (Bt(c.effect), this.#t.delete(o));
      }
      for (const [l, o] of this.#r) {
        if (l === r || this.#o.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            us(o, d), d.append(Pn()), this.#t.set(l, { effect: o, fragment: d });
          } else
            Bt(o);
          this.#o.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#o.add(l), Zn(o, c, !1)) : c();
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
      r.includes(a) || (Bt(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      Fe
    ), s = zl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), o = Pn();
        l.append(o), this.#t.set(t, {
          effect: Vt(() => r(o)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          Vt(() => r(this.anchor))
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
function K(e, t, r = !1) {
  var a = new ds(e), s = r ? qn : 0;
  function l(o, c) {
    a.ensure(o, c);
  }
  Gr(() => {
    var o = !1;
    t((c, i = 0) => {
      o = !0, l(i, c);
    }), o || l(-1, null);
  }, s);
}
const wc = Symbol("NaN");
function yc(e, t, r) {
  var a = new ds(e);
  Gr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    wc), a.ensure(s, r);
  });
}
function Sn(e, t) {
  return t;
}
function kc(e, t, r) {
  for (var a = [], s = t.length, l, o = t.length, c = 0; c < s; c++) {
    let _ = t[c];
    Zn(
      _,
      () => {
        if (l) {
          if (l.pending.delete(_), l.done.add(_), l.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Va(e, _a(l.done)), p.delete(l), p.size === 0 && (e.outrogroups = null);
          }
        } else
          o -= 1;
      },
      !1
    );
  }
  if (o === 0) {
    var i = a.length === 0 && r !== null;
    if (i) {
      var d = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      tc(f), f.append(d), e.items.clear();
    }
    Va(e, t, !i);
  } else
    l = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(l);
}
function Va(e, t, r = !0) {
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
      l.f |= vn;
      const o = document.createDocumentFragment();
      us(l, o);
    } else
      Bt(t[s], r);
  }
}
var qs;
function We(e, t, r, a, s, l = null) {
  var o = e, c = /* @__PURE__ */ new Map(), i = (t & _l) !== 0;
  if (i) {
    var d = (
      /** @type {Element} */
      e
    );
    o = d.appendChild(Pn());
  }
  var f = null, _ = /* @__PURE__ */ as(() => {
    var I = r();
    return (
      /** @type {V[]} */
      ns(I) ? I : I == null ? [] : _a(I)
    );
  }), p, h = /* @__PURE__ */ new Map(), m = !0;
  function k(I) {
    (T.effect.f & Kt) === 0 && (T.pending.delete(I), T.fallback = f, xc(T, p, o, t, a), f !== null && (p.length === 0 ? (f.f & vn) === 0 ? ua(f) : (f.f ^= vn, Nr(f, null, o)) : Zn(f, () => {
      f = null;
    })));
  }
  function g(I) {
    T.pending.delete(I);
  }
  var w = Gr(() => {
    p = /** @type {V[]} */
    n(_);
    for (var I = p.length, P = /* @__PURE__ */ new Set(), q = (
      /** @type {Batch} */
      Fe
    ), U = zl(), ne = 0; ne < I; ne += 1) {
      var ae = p[ne], C = a(ae, ne), j = m ? null : c.get(C);
      j ? (j.v && wr(j.v, ae), j.i && wr(j.i, ne), U && q.unskip_effect(j.e)) : (j = Sc(
        c,
        m ? o : qs ??= Pn(),
        ae,
        C,
        ne,
        s,
        t,
        r
      ), m || (j.e.f |= vn), c.set(C, j)), P.add(C);
    }
    if (I === 0 && l && !f && (m ? f = Vt(() => l(o)) : (f = Vt(() => l(qs ??= Pn())), f.f |= vn)), I > P.size && ai(), !m)
      if (h.set(q, P), U) {
        for (const [F, D] of c)
          P.has(F) || q.skip_effect(D.e);
        q.oncommit(k), q.ondiscard(g);
      } else
        k(q);
    n(_);
  }), T = { effect: w, items: c, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function Pr(e) {
  for (; e !== null && (e.f & Qt) === 0; )
    e = e.next;
  return e;
}
function xc(e, t, r, a, s) {
  var l = (a & gi) !== 0, o = t.length, c = e.items, i = Pr(e.effect.first), d, f = null, _, p = [], h = [], m, k, g, w;
  if (l)
    for (w = 0; w < o; w += 1)
      m = t[w], k = s(m, w), g = /** @type {EachItem} */
      c.get(k).e, (g.f & vn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < o; w += 1) {
    if (m = t[w], k = s(m, w), g = /** @type {EachItem} */
    c.get(k).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(g), j.done.delete(g);
    if ((g.f & Ft) !== 0 && (ua(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vn) !== 0)
      if (g.f ^= vn, g === i)
        Nr(g, null, r);
      else {
        var T = f ? f.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), zn(e, f, g), zn(e, g, T), Nr(g, T, r), f = g, p = [], h = [], i = Pr(f.next);
        continue;
      }
    if (g !== i) {
      if (d !== void 0 && d.has(g)) {
        if (p.length < h.length) {
          var I = h[0], P;
          f = I.prev;
          var q = p[0], U = p[p.length - 1];
          for (P = 0; P < p.length; P += 1)
            Nr(p[P], I, r);
          for (P = 0; P < h.length; P += 1)
            d.delete(h[P]);
          zn(e, q.prev, U.next), zn(e, f, q), zn(e, U, I), i = I, f = U, w -= 1, p = [], h = [];
        } else
          d.delete(g), Nr(g, i, r), zn(e, g.prev, g.next), zn(e, g, f === null ? e.effect.first : f.next), zn(e, f, g), f = g;
        continue;
      }
      for (p = [], h = []; i !== null && i !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(i), h.push(i), i = Pr(i.next);
      if (i === null)
        continue;
    }
    (g.f & vn) === 0 && p.push(g), f = g, i = Pr(g.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Va(e, _a(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || d !== void 0) {
    var ne = [];
    if (d !== void 0)
      for (g of d)
        (g.f & Ft) === 0 && ne.push(g);
    for (; i !== null; )
      (i.f & Ft) === 0 && i !== e.fallback && ne.push(i), i = Pr(i.next);
    var ae = ne.length;
    if (ae > 0) {
      var C = (a & _l) !== 0 && o === 0 ? r : null;
      if (l) {
        for (w = 0; w < ae; w += 1)
          ne[w].nodes?.a?.measure();
        for (w = 0; w < ae; w += 1)
          ne[w].nodes?.a?.fix();
      }
      kc(e, ne, C);
    }
  }
  l && an(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function Sc(e, t, r, a, s, l, o, c) {
  var i = (o & hi) !== 0 ? (o & _i) === 0 ? /* @__PURE__ */ Ji(r, !1, !1) : tr(r) : null, d = (o & pi) !== 0 ? tr(s) : null;
  return {
    v: i,
    i: d,
    e: Vt(() => (l(t, i ?? r, d ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Nr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, l = t && (t.f & vn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ur(a)
      );
      if (l.before(a), a === s)
        return;
      a = o;
    }
}
function zn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function fs(e, t, ...r) {
  var a = new ds(e);
  Gr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
  }, qn);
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
    promise: new Promise((r) => {
      En.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      En.tasks.delete(t);
    }
  };
}
function Zr(e, t) {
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
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Bs(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, l] = a.split(":");
    if (!s || l === void 0) break;
    const o = Tc(s.trim());
    t[o] = l.trim();
  }
  return t;
}
const Ac = (e) => e;
function fa(e, t, r, a) {
  var s = (e & ki) !== 0, l = (e & xi) !== 0, o = s && l, c = (e & Si) !== 0, i = o ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, p, h;
  function m() {
    return mn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var k = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || p?.abort(), p = Xa(
        t,
        m(),
        h,
        1,
        () => {
          Zr(t, "introstart");
        },
        () => {
          Zr(t, "introend"), p?.abort(), p = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(I) {
      if (!l) {
        I?.(), d = void 0;
        return;
      }
      t.inert = !0, h = Xa(
        t,
        m(),
        p,
        0,
        () => {
          Zr(t, "outrostart");
        },
        () => {
          Zr(t, "outroend"), I?.();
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
  if ((g.nodes.t ??= []).push(k), s && Ga) {
    var w = c;
    if (!w) {
      for (var T = (
        /** @type {Effect | null} */
        g.parent
      ); T && (T.f & qn) !== 0; )
        for (; (T = T.parent) && (T.f & Xt) === 0; )
          ;
      w = !T || (T.f & nr) !== 0;
    }
    w && Er(() => {
      It(() => k.in());
    });
  }
}
function Xa(e, t, r, a, s, l) {
  var o = a === 1;
  if (Vo(t)) {
    var c, i = !1;
    return an(() => {
      if (!i) {
        var w = t({ direction: o ? "in" : "out" });
        c = Xa(e, w, r, a, s, l);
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
    return s(), l(), {
      abort: fn,
      deactivate: fn,
      reset: fn,
      t: () => a
    };
  const { delay: d = 0, css: f, tick: _, easing: p = Ac } = t;
  var h = [];
  if (o && r === void 0 && (_ && _(0, 1), f)) {
    var m = Bs(f(0, 1));
    h.push(m, m);
  }
  var k = () => 1 - a, g = e.animate(h, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var T = a - w, I = (
      /** @type {number} */
      t.duration * Math.abs(T)
    ), P = [];
    if (I > 0) {
      var q = !1;
      if (f)
        for (var U = Math.ceil(I / 16.666666666666668), ne = 0; ne <= U; ne += 1) {
          var ae = w + T * p(ne / U), C = Bs(f(ae, 1 - ae));
          P.push(C), q ||= C.overflow === "hidden";
        }
      q && (e.style.overflow = "hidden"), k = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return w + T * p(j / I);
      }, _ && Mc(() => {
        if (g.playState !== "running") return !1;
        var j = k();
        return _(j, 1 - j), !0;
      });
    }
    g = e.animate(P, { duration: I, fill: "forwards" }), g.onfinish = () => {
      k = () => a, _?.(a, 1 - a), l();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = fn);
    },
    deactivate: () => {
      l = fn;
    },
    reset: () => {
      a === 0 && _?.(1, 0);
    },
    t: () => k()
  };
}
function pn(e, t, r) {
  Er(() => {
    var a = It(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function eo(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = eo(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Pc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = eo(e)) && (a && (a += " "), a += t);
  return a;
}
function Rc(e) {
  return typeof e == "object" ? Pc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function Cc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, o = 0; (o = a.indexOf(s, o)) >= 0; ) {
          var c = o + l;
          (o === 0 || Hs.includes(a[o - 1])) && (c === a.length || Hs.includes(a[c])) ? a = (o === 0 ? "" : a.substring(0, o)) + a.substring(c + 1) : o = c;
        }
  }
  return a === "" ? null : a;
}
function Ks(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var l = e[s];
    l != null && l !== "" && (a += " " + s + ": " + l + r);
  }
  return a;
}
function jc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ks(a)), s && (r += Ks(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Re(e, t, r, a, s, l) {
  var o = (
    /** @type {any} */
    e[qa]
  );
  if (o !== r || o === void 0) {
    var c = Cc(r, a, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[qa] = r;
  } else if (l && s !== l)
    for (var i in l) {
      var d = !!l[i];
      (s == null || d !== !!s[i]) && e.classList.toggle(i, d);
    }
  return l;
}
function Ta(e, t = {}, r, a) {
  for (var s in r) {
    var l = r[s];
    t[s] !== l && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function gt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ba]
  );
  if (s !== t) {
    var l = jc(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ba] = t;
  } else a && (Array.isArray(a) ? (Ta(e, r?.[0], a[0]), Ta(e, r?.[1], a[1], "important")) : Ta(e, r, a));
  return a;
}
function Lr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ns(t))
      return Ai();
    for (var a of e.options)
      a.selected = t.includes(Ys(a));
    return;
  }
  for (a of e.options) {
    var s = Ys(a);
    if ($i(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function $r(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Lr(e, e.__value);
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
  }), Wr(() => {
    t.disconnect();
  });
}
function Ys(e) {
  return "__value" in e ? e.__value : e.value;
}
const Oc = Symbol("is custom element"), Nc = Symbol("is html"), Lc = ti ? "progress" : "PROGRESS";
function dr(e, t) {
  var r = vs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Lc) || (e.value = t ?? "");
}
function Ic(e, t) {
  var r = vs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Se(e, t, r, a) {
  var s = vs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[ei] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && zc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function vs(e) {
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
  var t = e.getAttribute("is") || e.nodeName, r = Us.get(t);
  if (r) return r;
  Us.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = Uo(s);
    for (var o in a)
      a[o].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      o !== "innerHTML" && o !== "textContent" && o !== "innerText" && r.push(o);
    s = vl(s);
  }
  return r;
}
function to(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  zi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Aa(e) ? Pa(l) : l, r(l), Fe !== null && a.add(Fe), await da(), l !== (l = t())) {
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
  It(t) == null && e.value && (r(Aa(e) ? Pa(e.value) : e.value), Fe !== null && a.add(Fe)), ma(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Fe
      );
      if (a.has(l))
        return;
    }
    Aa(e) && s === Pa(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Aa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Pa(e) {
  return e === "" ? null : +e;
}
class hs {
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
    return a.add(r), this.#e.set(t, a), this.#o().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #o() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          hs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Fc = /* @__PURE__ */ new hs({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = Fc.observe(e, () => r(e[t]));
  Er(() => (It(() => r(e[t])), a));
}
function Ra(e, t) {
  return e === t || e?.[Jn] === t;
}
function bn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    jt.r
  ), l = (
    /** @type {Effect} */
    qe
  );
  return Er(() => {
    var o, c;
    return ma(() => {
      o = c, c = [], It(() => {
        Ra(r(...c), e) || (t(e, ...c), o && Ra(r(...o), e) && t(null, ...o));
      });
    }), () => {
      let i = l;
      for (; i !== s && i.parent !== null && i.parent.f & Da; )
        i = i.parent;
      const d = () => {
        c && Ra(r(...c), e) && t(null, ...c);
      }, f = i.teardown;
      i.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function Dc(e, t, r = t) {
  var a = e === "x", s = () => mn(() => {
    l = !0, clearTimeout(o), o = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, o, c = () => {
    l = !1;
  }, i = !0;
  ma(() => {
    var d = t();
    i ? i = !1 : !l && d != null && (l = !0, clearTimeout(o), scrollTo(window.scrollX, d), o = setTimeout(c, 100));
  }), Er(s), Wr(() => {
    removeEventListener("scroll", s);
  });
}
function no(e, t) {
  Ii(window, ["resize"], () => mn(() => t(window[e])));
}
function re(e, t, r, a) {
  var s = !0, l = (r & wi) !== 0, o = (r & yi) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => o && s ? (d ??= /* @__PURE__ */ qr(
    /** @type {() => V} */
    a
  ), n(d)) : (i && (i = !1, c = o ? It(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let _;
  if (l) {
    var p = Jn in e || $o in e;
    _ = pr(e, t)?.set ?? (p && t in e ? (P) => e[t] = P : void 0);
  }
  var h, m = !1;
  l ? [h, m] = Oi(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), _ && (ci(), _(h)));
  var k;
  if (k = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? f() : (i = !0, P);
  }, (r & mi) === 0)
    return k;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, q) {
        return arguments.length > 0 ? ((!q || g || m) && _(q ? k() : P), P) : k();
      })
    );
  }
  var w = !1, T = ((r & bi) !== 0 ? qr : as)(() => (w = !1, k()));
  l && n(T);
  var I = (
    /** @type {Effect} */
    qe
  );
  return (
    /** @type {() => V} */
    (function(P, q) {
      if (arguments.length > 0) {
        const U = q ? n(T) : l ? Je(P) : P;
        return b(T, U), w = !0, c !== void 0 && (c = U), P;
      }
      return Cn && w || (I.f & Kt) !== 0 ? T.v : n(T);
    })
  );
}
function $t(e) {
  jt === null && ni(), mt(() => {
    const t = It(e);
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
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const l of s) t.append(a, String(l));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function dn(e, t = {}) {
  const r = await fetch(e + Bc(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Kn(e, t) {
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
  photos: (e) => dn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => dn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => dn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => dn("/api/triage/counts", { ...Ws(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dn("/api/triage/files"),
  screen: (e, t = {}) => dn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => dn("/api/triage/page", { ...Ws(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => dn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Kn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Kn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Kn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Kn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Kn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Kn("/api/reveal", { id: e }),
  revealOrigin: (e) => Kn("/api/reveal", { origin: e }),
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
  rebuildStatus: () => dn("/api/triage/rebuild")
};
function Hc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Kc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Gs = ["B", "KB", "MB", "GB", "TB"];
function At(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Gs.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gs[r]}`;
}
function Be(e) {
  return (Number(e) || 0).toLocaleString();
}
function Dr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function wn(e, t) {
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
const Vs = 2e3, Gt = {
  status: () => wn(""),
  drives: () => wn("/drives"),
  shots: () => wn("/shots"),
  pick: () => wn("/pick", {}),
  scan: (e) => wn("/scan", e === void 0 ? {} : { source: e }),
  add: () => wn("/add", {}),
  stop: () => wn("/stop", {}),
  drop: () => wn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Vs)
      await wn("/choose", { [e]: t.slice(r, r + Vs) });
  }
}, ro = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Yc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, va = (e) => Yc[e.hint], ao = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ja = (e) => e ? Dr(e) : "No reliable date";
function Uc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Un = (e, t, r = t + "s") => `${Be(e)} ${e === 1 ? t : r}`, Qa = (e, t) => [e && Un(e, "photo"), t && Un(t, "video")].filter(Boolean).join(" and ");
var ur = /* @__PURE__ */ M('<li class="svelte-7wjaef"> </li>'), Wc = /* @__PURE__ */ M(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Gc = /* @__PURE__ */ M(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Vc = /* @__PURE__ */ M('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Xc = /* @__PURE__ */ M('<p class="why svelte-7wjaef"> </p>'), Jc = /* @__PURE__ */ M('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Qc = /* @__PURE__ */ M('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Zc(e, t) {
  Qe(t, !0);
  const r = /* @__PURE__ */ B(() => t.batch.summary), a = /* @__PURE__ */ B(() => Qa(n(r).photos, n(r).videos)), s = /* @__PURE__ */ B(() => Object.values(n(r).other).reduce((z, X) => z + X, 0)), l = /* @__PURE__ */ B(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var o = Qc(), c = u(o), i = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} copied into the library and checked`), [() => At(n(r).bytes)]), y(z, X);
    };
    K(f, (z) => {
      n(r).bytes && z(_);
    });
  }
  var p = v(f, 2);
  {
    var h = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} turned down, and remembered for next time`), [() => Be(n(r).discarded)]), y(z, X);
    };
    K(p, (z) => {
      n(r).discarded && z(h);
    });
  }
  var m = v(p, 2);
  {
    var k = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} already in the library`), [() => Un(n(r).library, "file was", "files were")]), y(z, X);
    };
    K(m, (z) => {
      n(r).library && z(k);
    });
  }
  var g = v(m, 2);
  {
    var w = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} you turned down before`), [() => Un(n(r).turned_down, "file", "files")]), y(z, X);
    };
    K(g, (z) => {
      n(r).turned_down && z(w);
    });
  }
  var T = v(g, 2);
  {
    var I = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} of another here`), [
        () => Un(n(r).repeats, "file was a repeat", "files were repeats")
      ]), y(z, X);
    };
    K(T, (z) => {
      n(r).repeats && z(I);
    });
  }
  var P = v(T, 2);
  {
    var q = (z) => {
      var X = ur(), G = u(X);
      L(($) => E(G, `${$ ?? ""} (${n(l) ?? ""})`), [
        () => Un(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), y(z, X);
    };
    K(P, (z) => {
      n(s) && z(q);
    });
  }
  var U = v(d, 2);
  {
    var ne = (z) => {
      var X = Wc(), G = v(u(X), 2), $ = u(G);
      L(() => E($, t.batch.source)), y(z, X);
    }, ae = (z) => {
      var X = Gc(), G = v(u(X), 2), $ = u(G);
      L(() => E($, t.batch.source)), y(z, X);
    }, C = (z) => {
      var X = Jc(), G = ze(X), $ = v(u(G)), he = v($), _e = u(he), pe = v(he), ce = v(G, 2), N = u(ce);
      We(N, 17, () => n(r).problems, (le) => le.name + le.why, (le, ge) => {
        var Y = Vc(), ue = u(Y), ye = u(ue), Ee = v(ue, 2), de = u(Ee);
        L(() => {
          E(ye, n(ge).name), E(de, n(ge).why);
        }), y(le, Y);
      });
      var se = v(N, 2);
      {
        var ee = (le) => {
          var ge = Xc(), Y = u(ge);
          L((ue) => E(Y, `and ${ue ?? ""} more`), [
            () => Be(n(r).problem_count - n(r).problems.length)
          ]), y(le, ge);
        };
        K(se, (le) => {
          n(r).problem_count > n(r).problems.length && le(ee);
        });
      }
      L(
        (le) => {
          E($, ` ${le ?? ""} in `), E(_e, t.batch.source), E(pe, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Un(n(r).problem_count, "file")]
      ), y(z, X);
    };
    K(U, (z) => {
      n(r).complete ? z(ne) : n(r).checked ? z(C, -1) : z(ae, 1);
    });
  }
  var j = v(U, 2), F = u(j), D = v(F, 2);
  L(() => E(i, n(a) ? `${n(a)} added` : "Nothing new was added")), Q("click", F, function(...z) {
    t.onread?.apply(this, z);
  }), Q("click", D, function(...z) {
    t.onread?.apply(this, z);
  }), y(e, o), Ze();
}
at(["click"]);
const Za = "http://www.w3.org/2000/svg", Wn = {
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
  ...Wn,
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
  { dark: "tint", light: "tintLight", base: Wn },
  { dark: "sheet", light: "sheetLight", base: Mn },
  { dark: "control", light: "controlLight", base: Mn },
  { dark: "ink", light: "inkLight", base: Mn },
  { dark: "tally", light: "tallyLight", base: Mn },
  { dark: "tallyInk", light: "tallyInkLight", base: Mn }
], $a = /* @__PURE__ */ new Set();
let rn = { ...Mn };
function eu() {
  return rn;
}
function Ca(e) {
  rn = ru(e), ps();
  for (const t of $a) t(rn);
  return rn;
}
function tu(e) {
  return $a.add(e), () => $a.delete(e);
}
function Ir(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function nu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Mt(Ir(e.r, t.r), 0, 255),
    g: Mt(Ir(e.g, t.g), 0, 255),
    b: Mt(Ir(e.b, t.b), 0, 255),
    a: Mt(Ir(e.a, t.a), 0, 1)
  };
}
function ru(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Mn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = nu(t[a], s) : r[a] = Ir(t[a], s);
  return r;
}
function Ut({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${ut(a, 3)})`;
}
function ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Js(e, t) {
  const r = 0.4 + Mt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Mt(t, 0, 100) / 100) };
}
function Qs(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Mt(t.glareOppositeFactor, 0, 100) / 100 : 1), l = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Mt(l ** (0.1 + Mt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const au = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function su(e, t, r) {
  const a = Mt(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, o = Math.min(r.shapeRadius, s, l), c = s - o, i = l - o, d = 8, f = [];
  for (let h = 0; h <= d; h++) {
    const m = h / d * (Math.PI / 2);
    f.push([o * Math.cos(m) ** (2 / a), o * Math.sin(m) ** (2 / a)]);
  }
  const _ = [], p = (h, m, k, g) => {
    let w = Math.atan2(h, -m);
    w < 0 && (w += Math.PI * 2);
    let T = Math.atan2(g, k);
    T < 0 && (T += Math.PI * 2);
    const I = ut(Qs(T, r), 3);
    _.push(`rgba(255, 255, 255, ${I}) ${ut(w / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -l, 0, 1);
  for (const [h, m, k] of au)
    for (let g = 0; g <= d; g++) {
      const [w, T] = f[k ? d - g : g];
      p(h * (c + w), m * (i + T), h * w ** (a - 1), -m * T ** (a - 1));
    }
  return _.push(`rgba(255, 255, 255, ${ut(Qs(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function ps() {
  const e = rn, t = document.documentElement.style, r = Js(e.refFresnelRange, e.refFresnelHardness), a = Js(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ut(e.tint)), t.setProperty("--glass-tint-light", Ut(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ut(e.sheet)), t.setProperty("--glass-tint-sheet-light", Ut(e.sheetLight)), t.setProperty("--glass-ctl-dark", Ut(e.control)), t.setProperty("--glass-ctl-light", Ut(e.controlLight)), t.setProperty("--glass-text-dark", Ut(e.ink)), t.setProperty("--glass-text-light", Ut(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Ut(e.tally)), t.setProperty("--glass-tint-tally-light", Ut(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Ut(e.tallyInk)), t.setProperty("--glass-text-tally-light", Ut(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${ut(e.shadowX)}px ${ut(-e.shadowY)}px ${ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(ut(Mt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(ut(Math.log2(Mt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${ut(Mt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${ut(a.blur)}px`);
}
function Mt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function lu(e, t, r, a, s, l) {
  const o = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(o, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(i, d) : (i ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(o, c), 0) + f - s;
}
function ou(e, t, r) {
  const a = e / 2, s = t / 2, l = Mt(r.shapeRoundness, 2, 7), o = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), d = (p, h) => lu(p - a, h - s, a, s, o, l), f = 256, _ = new Float32Array(f + 1);
  for (let p = 0; p <= f; p++) {
    const h = 1 - p / f, m = Math.asin(Mt(h * h, 0, 1)), k = Math.asin(Mt(Math.sin(m) / i, 0, 1));
    _[p] = Math.tan(m - k) * c;
  }
  return (p, h) => {
    const m = -d(p, h);
    if (m < 0 || m >= c) return null;
    const k = _[Math.round(m / c * f)];
    if (k === 0) return null;
    const g = 0.75, w = d(p + g, h) - d(p - g, h), T = d(p, h + g) - d(p, h - g), I = Math.hypot(w, T);
    if (I === 0) return null;
    const P = -k / I;
    return { dx: w * P, dy: T * P };
  };
}
function iu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), o = l.data, c = e * t, i = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let p = 0; p < t; p++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, p + 0.5);
      if (!m) continue;
      const k = p * e + h;
      i[k] = m.dx, d[k] = m.dy;
      const g = Math.hypot(m.dx, m.dy);
      g > f && (f = g);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let p = 0; p < c; p++) {
    const h = p * 4;
    o[h] = 128 + Mt(Math.round(i[p] * _), -127, 127), o[h + 1] = 128 + Mt(Math.round(d[p] * _), -127, 127), o[h + 2] = 128, o[h + 3] = 255;
  }
  return s.putImageData(l, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const ja = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Oa(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Rr = null, cu = 0;
function uu() {
  if (Rr) return Rr;
  const e = document.createElementNS(Za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Rr = document.createElementNS(Za, "defs"), e.appendChild(Rr), document.body.appendChild(e), Rr;
}
function gn(e) {
  const t = `glass-refract-${++cu}`, r = document.createElementNS(Za, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), uu().appendChild(r);
  let a = 0, s = 0, l = 0, o = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let i = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", rn.blurEdge ? "" : d), e.style.setProperty("--glass-post", rn.blurEdge ? d : "");
  }
  function _() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...rn, shapeRadius: Number.parseFloat(w) } : rn;
  }
  function p() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", su(a, s, _()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const w = _(), T = iu(a, s, ou(a, s, w)), I = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Oa(T.scale * (1 + I), ja[0], "r") + Oa(T.scale, ja[1], "g") + Oa(T.scale * (1 - I), ja[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), i = c.map((P) => rn[P]).join(" ");
  }
  function m() {
    o || (o = requestAnimationFrame(() => {
      o = 0, h();
    }));
  }
  const k = new ResizeObserver(([w]) => {
    const T = w.borderBoxSize?.[0], I = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    I.w === a && I.h === s || (a = I.w, s = I.h, p(), m());
  });
  k.observe(e);
  const g = tu(() => {
    p(), c.map((w) => rn[w]).join(" ") !== i ? m() : f();
  });
  return {
    destroy() {
      o && cancelAnimationFrame(o), g(), k.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const du = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function so(e) {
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
  const l = Cr(s), o = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [i, d] = du[e.key] ?? [];
    if (!i) return;
    const f = t.closest("[data-row]");
    if (f && i === "x") c = Cr(f)[Cr(f).indexOf(t) + d];
    else if (f) {
      const _ = Cr(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[o + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], p = _[_.indexOf(s) + d], h = p ? Cr(p) : [];
      c = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Cr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ha(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var fu = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), vu = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function lo(e, t) {
  Qe(t, !0);
  let r = re(t, "items", 19, () => []), a = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), o = /* @__PURE__ */ J(0);
  mt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(o, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), $t(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function c(f) {
    a()(), f.run();
  }
  var i = vu();
  Ct("pointerdown", zt, (f) => n(s) && !n(s).contains(f.target) && a()()), Ct("scroll", zt, () => a()()), Ct("blur", zt, () => a()()), Ct("keydown", zt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  We(i, 21, r, (f) => f.label, (f, _) => {
    var p = fu(), h = u(p), m = u(h);
    L(() => E(m, n(_).label)), Q("click", p, () => c(n(_))), y(f, p);
  }), bn(i, (f) => b(s, f), () => n(s)), pn(i, (f) => gn?.(f)), L(() => d = gt(i, "", d, { left: `${n(l) ?? ""}px`, top: `${n(o) ?? ""}px` })), Q("keydown", i, function(...f) {
    so?.apply(this, f);
  }), Q("contextmenu", i, (f) => f.preventDefault()), fa(1, i, () => ha, () => ({ duration: 140 })), fa(2, i, () => ha, () => ({ duration: 90 })), y(e, i), Ze();
}
at(["keydown", "contextmenu", "click"]);
var hu = /* @__PURE__ */ M('<button class="menu">Back</button>'), pu = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Na(e, t) {
  Qe(t, !0);
  let r = re(t, "back", 3, !0), a = /* @__PURE__ */ J(void 0);
  mt(() => n(a).showModal());
  var s = pu(), l = u(s), o = u(l), c = v(l, 2);
  fs(c, () => t.children);
  var i = v(c, 2), d = u(i);
  {
    var f = (h) => {
      var m = hu();
      Q("click", m, function(...k) {
        t.onno?.apply(this, k);
      }), y(h, m);
    };
    K(d, (h) => {
      r() && h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  pn(s, (h) => gn?.(h)), bn(s, (h) => b(a, h), () => n(a)), L(() => {
    E(o, t.title), E(p, t.yes);
  }), Ct("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", _, function(...h) {
    t.onyes?.apply(this, h);
  }), y(e, s), Ze();
}
at(["keydown", "click"]);
const Yn = 236, gu = 300, pa = 6, fr = 8, oo = 12, _u = 38, Zs = 58, io = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function bu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: ao(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function mu(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = $s(r, s, a, t)), s = [];
  }, o = bu(e);
  for (const c of new Set(o.map((i) => i.day))) {
    const i = o.filter((f) => f.day === c), d = i.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: c, top: a, height: Zs, indices: d }), a += Zs;
    for (const f of i) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (vr([_], t) < Yn * 0.8) {
        l();
        let m = [], k = !0;
        for (const g of f.items)
          m.push(g), vr([{ unit: f, items: m }], t) <= Yn && (a = $s(r, [{ unit: f, items: m, first: k }], a, t), m = [], k = !1);
        m.length && (s = [{ unit: f, items: m, first: k }]), l();
        continue;
      }
      const p = vr(s, t), h = vr([...s, _], t);
      s.length && h < Yn && Yn / h > p / Yn && l(), s.push(_), vr(s, t) <= Yn && l();
    }
    l();
  }
  return { rows: r, height: a };
}
const Xn = (e) => e.unit.items.length > 1;
function co(e, t) {
  return Xn(e) || Xn(t) ? oo : pa;
}
function vr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= pa * (s.items.length - 1) + (Xn(s) ? fr * 2 : 0), l && (r -= co(e[l - 1], s));
    for (const o of s.items) a += io(o);
  }), a ? r / a : 1 / 0;
}
function $s(e, t, r, a) {
  const s = vr(t, a), l = s <= gu ? s : Yn, o = Math.round(l), c = t.some(Xn), i = c ? t.some((h) => Xn(h) && h.first) ? _u : fr : 0, d = [], f = [];
  let _ = 0;
  t.forEach((h, m) => {
    m && (_ += co(t[m - 1], h));
    const k = Math.round(_);
    if (Xn(h) && (_ += fr), h.items.forEach((g, w) => {
      w && (_ += pa);
      const T = Math.round(_);
      _ += io(g) * l, d.push({ index: g.index, twin: g.twin, x: T, y: i, w: Math.round(_) - T, h: o });
    }), Xn(h)) {
      _ += fr;
      const { g, size: w } = h.unit;
      f.push({ g, size: w, x: k, w: Math.round(_) - k, h: i + o + fr, label: h.first });
    }
  });
  const p = i + o + (c ? fr : 0);
  return e.push({ top: r, height: p, tiles: d, panels: f }), r + p + (c ? oo : pa);
}
function wu(e, t, r) {
  const a = e.filter((i) => i.tiles).map((i) => i.tiles.filter((d) => d.index !== void 0)).filter((i) => i.length), s = a.findIndex((i) => i.some((d) => d.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const i = a.flat(), d = i.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return i[d]?.index ?? t;
  }
  const l = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const o = a[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return l.reduce(
    (i, d) => Math.abs(c(d) - c(o)) < Math.abs(c(i) - c(o)) ? d : i
  ).index;
}
function el(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const es = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function uo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const tl = (e, t, r) => {
  const a = uo(t);
  return t.filter((s) => es[e].has(s, a, r));
};
function fo(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, p = Math.max(3, _ ? i ? 5 : 7 : a & 7), h = Math.max(3, _ ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, k = 0;
    const g = (D, z, X) => {
      const G = [];
      for (let $ = 0; $ < z; $++)
        for (let he = $ ? 0 : 1; he * z < D * (z - $); he++) {
          const _e = t[m + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          G.push((_e / 7.5 - 1) * X);
        }
      return G;
    }, w = g(p, h, c), T = g(3, 3, d * 1.25), I = g(3, 3, f * 1.25), P = p / h, q = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), U = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), ne = document.createElement("canvas");
    ne.width = q, ne.height = U;
    const ae = ne.getContext("2d"), C = ae.createImageData(q, U), j = [], F = [];
    for (let D = 0, z = 0; D < U; D++)
      for (let X = 0; X < q; X++, z += 4) {
        let G = s, $ = l, he = o;
        for (let N = 0; N < p; N++) j[N] = Math.cos(Math.PI / q * (X + 0.5) * N);
        for (let N = 0; N < h; N++) F[N] = Math.cos(Math.PI / U * (D + 0.5) * N);
        for (let N = 0, se = 0; N < h; N++)
          for (let ee = N ? 0 : 1; ee * h < p * (h - N); ee++, se++)
            G += w[se] * j[ee] * F[N] * 2;
        for (let N = 0, se = 0; N < 3; N++)
          for (let ee = N ? 0 : 1; ee < 3 - N; ee++, se++) {
            const le = j[ee] * F[N] * 2;
            $ += T[se] * le, he += I[se] * le;
          }
        const _e = G - 2 / 3 * $, pe = (3 * G - _e + he) / 2, ce = pe - he;
        C.data[z] = Math.max(0, Math.min(255, Math.round(255 * pe))), C.data[z + 1] = Math.max(0, Math.min(255, Math.round(255 * ce))), C.data[z + 2] = Math.max(0, Math.min(255, Math.round(255 * _e))), C.data[z + 3] = 255;
      }
    return ae.putImageData(C, 0, 0), ne.toDataURL();
  } catch {
    return null;
  }
}
var yu = /* @__PURE__ */ M("<span> </span>"), ku = /* @__PURE__ */ M('<span class="gone svelte-1q5l86f"> </span>'), xu = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Su(e, t) {
  Qe(t, !0);
  const r = /* @__PURE__ */ B(() => [
    t.best && "Best",
    va(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = xu();
  let s, l;
  var o = u(a), c = u(o), i = v(o, 2);
  We(i, 20, () => n(r), (h) => h, (h, m) => {
    var k = yu();
    let g;
    var w = u(k);
    L(
      (T) => {
        g = Re(k, 1, "svelte-1q5l86f", null, g, T), E(w, m);
      },
      [
        () => ({ best: m === "Best", hint: m === va(t.shot) })
      ]
    ), y(h, k);
  });
  var d = v(i, 2);
  {
    var f = (h) => {
      var m = ku(), k = u(m);
      L(() => E(k, t.shot.old ? "Turned down before" : "Discarded")), y(h, m);
    };
    K(d, (h) => {
      t.kept || h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  L(
    (h, m) => {
      s = Re(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Se(a, "data-shot", t.shot.s), l = gt(a, "", l, h), Se(o, "aria-label", t.shot.files[0]), Se(c, "src", m), Se(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), E(p, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${fo(t.shot.th)})` : null
      }),
      () => ro(t.shot)
    ]
  ), Q("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", o, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", _, function(...h) {
    t.onflip?.apply(this, h);
  }), y(e, a), Ze();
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
var Mu = /* @__PURE__ */ Zl('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Tu = /* @__PURE__ */ Zl('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Au = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ts(e, t) {
  Qe(t, !0);
  let r = /* @__PURE__ */ J(Je(po()));
  const a = /* @__PURE__ */ B(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Au(), l = u(s), o = u(l);
  {
    var c = (d) => {
      var f = Mu();
      y(d, f);
    }, i = (d) => {
      var f = Tu();
      y(d, f);
    };
    K(o, (d) => {
      n(r) === "dark" ? d(c) : d(i, -1);
    });
  }
  L(() => {
    Se(s, "title", n(a)), Se(s, "aria-label", n(a));
  }), Q("click", s, () => b(r, go(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), Ze();
}
at(["click"]);
var Pu = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67">Add photos</h1>'), Ru = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function _o(e, t) {
  Qe(t, !0);
  let r = re(t, "children", 3, void 0), a = re(t, "wide", 3, !1), s = re(t, "height", 15, 0);
  var l = Ru();
  let o;
  var c = u(l), i = u(c), d = u(i), f = v(i, 2), _ = u(f);
  {
    var p = (g) => {
      var w = An(), T = ze(w);
      fs(T, r), y(g, w);
    }, h = (g) => {
      var w = Pu();
      y(g, w);
    };
    K(_, (g) => {
      r() ? g(p) : g(h, -1);
    });
  }
  var m = v(f, 2), k = u(m);
  ts(k, {}), pn(c, (g) => gn?.(g)), Er(() => Hr(c, "clientHeight", s)), L(() => o = Re(l, 1, "topbar svelte-1i8pk67", null, o, { wide: a() })), Q("click", d, () => location.assign("/")), y(e, l), Ze();
}
at(["click"]);
var Cu = /* @__PURE__ */ M("<span> </span>"), ju = /* @__PURE__ */ M('<span class="tag hint svelte-nogjv9"> </span>'), Ou = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Nu = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), Lu = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Iu = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), zu = /* @__PURE__ */ M('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Fu = /* @__PURE__ */ M('<link rel="preload" as="image"/>'), Du = /* @__PURE__ */ M('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function qu(e, t) {
  Qe(t, !0);
  const r = /* @__PURE__ */ B(() => t.members[t.index]), a = /* @__PURE__ */ B(() => t.members.map((de, fe) => ({ item: de, at: fe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ B(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  mt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var o = Du(), c = u(o), i = u(c), d = u(i), f = u(d), _ = v(d, 2), p = u(_), h = v(i, 2);
  {
    var m = (de) => {
      var fe = Cu();
      let xe;
      var Ae = u(fe);
      L(() => {
        xe = Re(fe, 1, "tag svelte-nogjv9", null, xe, { best: t.best }), E(Ae, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), y(de, fe);
    };
    K(h, (de) => {
      t.groupSize > 1 && de(m);
    });
  }
  var k = v(h, 2);
  {
    var g = (de) => {
      var fe = ju(), xe = u(fe);
      L((Ae) => E(xe, Ae), [() => va(n(r))]), y(de, fe);
    }, w = /* @__PURE__ */ B(() => va(n(r)));
    K(k, (de) => {
      n(w) && de(g);
    });
  }
  var T = v(k, 4), I = u(T), P = v(T, 2), q = v(c, 2);
  let U;
  var ne = u(q), ae = v(ne, 2);
  let C;
  var j = u(ae);
  yc(j, () => n(r).s, (de) => {
    var fe = Ou();
    L((xe) => Se(fe, "src", xe), [() => Xs(n(r))]), y(de, fe);
  });
  var F = v(j, 2);
  {
    var D = (de) => {
      var fe = Nu();
      y(de, fe);
    };
    K(F, (de) => {
      n(r).twin && de(D);
    });
  }
  var z = v(ae, 2);
  {
    var X = (de) => {
      var fe = Lu(), xe = u(fe), Ae = v(xe, 2), Le = u(Ae);
      L(
        (et) => {
          Se(xe, "src", `/d/${n(r).twin.s ?? ""}.webp`), E(Le, `Already in your library${et ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${Ja(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), y(de, fe);
    };
    K(z, (de) => {
      n(r).twin && de(X);
    });
  }
  var G = v(z, 2), $ = v(q, 2), he = u($);
  We(he, 21, () => n(a), ({ item: de, at: fe }) => de.s, (de, fe) => {
    let xe = () => n(fe).item, Ae = () => n(fe).at;
    var Le = Iu();
    let et;
    var je = u(Le);
    L(
      (ie) => {
        et = Re(Le, 1, "small svelte-nogjv9", null, et, {
          now: Ae() === t.index,
          out: !t.kept[xe().s],
          linked: Ae() > 0 && t.members[Ae() - 1].g === xe().g
        }), Se(Le, "aria-label", xe().files[0]), Se(je, "src", ie);
      },
      [() => ro(xe())]
    ), Q("click", Le, () => t.ongo(Ae() - t.index)), y(de, Le);
  }), bn(he, (de) => b(l, de), () => n(l));
  var _e = v(he, 2), pe = u(_e);
  let ce;
  var N = u(pe), se = v(pe, 2), ee = u(se), le = v(ee), ge = u(le), Y = v(se, 2);
  {
    var ue = (de) => {
      var fe = zu();
      Q("click", fe, function(...xe) {
        t.onbest?.apply(this, xe);
      }), y(de, fe);
    };
    K(Y, (de) => {
      t.groupSize > 1 && de(ue);
    });
  }
  var ye = v($, 2);
  {
    var Ee = (de) => {
      var fe = Fu();
      L((xe) => Se(fe, "href", xe), [() => Xs(n(s))]), y(de, fe);
    };
    K(ye, (de) => {
      n(s) && de(Ee);
    });
  }
  L(
    (de, fe, xe, Ae) => {
      Se(o, "aria-label", n(r).files[0]), E(f, de), E(p, `${fe ?? ""}${xe ?? ""} · ${Ae ?? ""}`), E(I, `${t.index + 1} of ${t.members.length ?? ""}`), U = Re(q, 1, "stage svelte-nogjv9", null, U, { pair: n(r).twin }), ne.disabled = t.index === 0, C = Re(ae, 1, "svelte-nogjv9", null, C, { out: !t.kept[n(r).s] }), G.disabled = !n(s), ce = Re(pe, 1, "state svelte-nogjv9", null, ce, { gone: !t.kept[n(r).s] }), E(N, t.kept[n(r).s] ? "Keeping" : "Discarded"), E(ee, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), E(ge, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => Ja(ao(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => At(n(r).bytes)
    ]
  ), Q("click", P, function(...de) {
    t.onclose?.apply(this, de);
  }), Q("click", ne, () => t.ongo(-1)), Q("click", G, () => t.ongo(1)), Q("click", se, function(...de) {
    t.onflip?.apply(this, de);
  }), y(e, o), Ze();
}
at(["click"]);
var Bu = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hu = /* @__PURE__ */ M('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Ku = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Yu = /* @__PURE__ */ M('<div class="panel svelte-1bn1j5r"><!></div>'), Uu = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Wu = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Gu = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Vu = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Xu = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Ju = /* @__PURE__ */ M('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Qu = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Zu = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), $u = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ed = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl>'), td = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function nd(e, t) {
  Qe(t, !0);
  let r = re(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Je({})), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), f = /* @__PURE__ */ J(0), _ = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), p = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ J([]), k = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ J(0), w = /* @__PURE__ */ J(0), T = /* @__PURE__ */ J(800), I = /* @__PURE__ */ J(56);
  const P = /* @__PURE__ */ B(() => uo(n(s))), q = /* @__PURE__ */ B(() => new Set([...n(P).values()].filter((x) => x.length > 1).map((x) => el(x).s))), U = /* @__PURE__ */ B(() => mu(n(d), n(g))), ne = /* @__PURE__ */ B(() => n(U).rows.filter((x) => x.top + x.height > n(w) - a && x.top < n(w) + n(T) + a)), ae = /* @__PURE__ */ B(() => {
    const x = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const R of n(s))
      n(l)[R.s] ? (x.keeping += 1, x.bytes += R.bytes, R.k === "video" && (x.videos += 1)) : R.old || (x.discarding += 1);
    return x;
  }), C = /* @__PURE__ */ B(() => Qa(n(ae).keeping - n(ae).videos, n(ae).videos)), j = /* @__PURE__ */ B(() => Object.keys(es).map((x) => [x, tl(x, n(s), n(l)).length]));
  async function F() {
    try {
      b(s, (await Gt.shots()).shots), b(l, Object.fromEntries(n(s).map((x) => [x.s, x.keep])), !0), D(n(i)), b(o, !0);
    } catch (x) {
      b(c, x.message, !0);
    }
  }
  $t(F);
  function D(x) {
    b(i, x, !0), b(d, tl(x, n(s), n(l))), b(f, 0), b(_, !1), scrollTo(0, 0);
  }
  let z = Promise.resolve();
  function X(x) {
    for (const [R, W] of x) n(l)[R] = W;
    z = z.then(async () => {
      try {
        for (const R of [!0, !1]) {
          const W = x.filter((oe) => oe[1] === R).map((oe) => oe[0]);
          W.length && await Gt.choose(R ? "keep" : "discard", W);
        }
        b(c, "");
      } catch (R) {
        await F(), b(c, `That was not saved. ${R.message}`);
      }
    });
  }
  function G(x) {
    const R = x.filter(([W, oe]) => n(l)[W.s] !== oe).map(([W, oe]) => [W.s, oe]);
    return R.length ? (b(m, [
      ...n(m),
      R.map(([W, oe]) => [W, !oe])
    ]), X(R), !0) : !1;
  }
  function $() {
    const x = n(m).at(-1);
    if (!x) return;
    b(m, n(m).slice(0, -1)), X(x);
    const R = n(d).findIndex((W) => W.s === x[0][0]);
    R >= 0 && ce(R);
  }
  const he = (x, R) => G(n(P).get(x).map((W) => [W, R]));
  function _e(x) {
    const R = el(n(P).get(x));
    G(n(P).get(x).map((W) => [W, W === R]));
  }
  function pe(x) {
    const R = [
      { label: "Open", run: () => b(p, !0) },
      {
        label: n(l)[x.s] ? "Discard" : "Keep",
        run: () => G([[x, !n(l)[x.s]]])
      }
    ];
    return n(P).get(x.g).length < 2 ? R : [
      ...R,
      {
        label: "Keep only the best alike",
        run: () => _e(x.g)
      },
      { label: "Keep all alike", run: () => he(x.g, !0) },
      { label: "Discard all alike", run: () => he(x.g, !1) }
    ];
  }
  async function ce(x) {
    b(f, Math.min(Math.max(x, 0), n(d).length - 1), !0), b(_, !0), await da();
    const R = n(U).rows.find((oe) => oe.tiles?.some((H) => H.index === n(f)));
    if (!R) return;
    const W = n(I) + 30;
    R.top < scrollY ? scrollTo({ top: R.top - 12 }) : R.top + R.height + W > scrollY + innerHeight - 90 && scrollTo({ top: R.top + R.height + W - innerHeight + 90 });
  }
  function N(x) {
    if (n(h) || n(k) || !n(d).length || x.altKey || x.metaKey) return;
    const R = x.key.length === 1 ? x.key.toLowerCase() : x.key, W = n(d)[n(f)];
    if (x.ctrlKey) {
      if (R !== "z") return;
      $();
    } else if (R.startsWith("Arrow")) {
      if (n(p) && (R === "ArrowUp" || R === "ArrowDown")) return;
      !n(_) && !n(p) ? ce(ee()) : ce(wu(n(U).rows, n(f), R));
    } else if (R === "Enter" || R === " ") {
      if (x.target.closest?.("button, a") && !n(p)) return;
      b(p, !n(p)), b(_, !0);
    } else if (R === "Escape") b(p, !1);
    else if (R === "?") b(h, "keys");
    else if (R === "u") $();
    else if (R === "a") he(W.g, !0);
    else if (R === "b") _e(W.g);
    else if (R === "k") G([[W, !0]]);
    else if ((R === "x" || R === "Delete") && x.shiftKey) he(W.g, !1);
    else if (R === "x" || R === "Delete") {
      const oe = n(l)[W.s];
      G([[W, !oe]]), oe && n(p) && ce(n(f) + 1);
    } else return;
    x.preventDefault();
  }
  function se(x) {
    const R = x.filter((W) => n(d)[W].k === "video").length;
    return Qa(x.length - R, R);
  }
  function ee() {
    return n(U).rows.find((R) => R.tiles?.some((W) => W.index !== void 0) && R.top >= scrollY)?.tiles.find((R) => R.index !== void 0).index ?? 0;
  }
  const le = (x) => {
    const R = n(P).get(x.g).some((W) => W.twin);
    return x.size === 1 ? "Like one you have" : `${x.size} alike${R ? ", and like one you have" : ""}`;
  };
  var ge = td();
  Ct("keydown", zt, N);
  var Y = ze(ge);
  _o(Y, {
    wide: !0,
    get height() {
      return n(I);
    },
    set height(x) {
      b(I, x, !0);
    },
    children: (x, R) => {
      var W = An(), oe = ze(W);
      We(oe, 17, () => n(j), ([H, ve]) => H, (H, ve) => {
        var me = /* @__PURE__ */ B(() => gr(n(ve), 2));
        let we = () => n(me)[0], Me = () => n(me)[1];
        var Oe = An(), De = ze(Oe);
        {
          var Ye = (Te) => {
            var Ne = Bu();
            let Ue;
            var vt = u(Ne), Pt = v(vt), xt = u(Pt);
            L(
              (Ge) => {
                Ue = Re(Ne, 1, "menu", null, Ue, { on: n(i) === we() }), E(vt, `${es[we()].label ?? ""} `), E(xt, Ge);
              },
              [() => Be(Me())]
            ), Q("click", Ne, () => D(we())), y(Te, Ne);
          };
          K(De, (Te) => {
            (Me() || we() === "all" || we() === n(i)) && Te(Ye);
          });
        }
        y(H, Oe);
      }), y(x, W);
    },
    $$slots: { default: !0 }
  });
  var ue = v(Y, 2);
  let ye;
  var Ee = u(ue);
  let de;
  We(Ee, 21, () => n(ne), (x) => x.top, (x, R) => {
    var W = An(), oe = ze(W);
    {
      var H = (me) => {
        var we = Wu();
        let Me;
        var Oe = u(we);
        We(Oe, 17, () => n(R).panels, (Ye) => Ye.x, (Ye, Te) => {
          var Ne = Yu();
          let Ue;
          var vt = u(Ne);
          {
            var Pt = (xt) => {
              var Ge = Ku(), Ve = ze(Ge), Ot = u(Ve), cn = v(Ve, 2);
              {
                var Mr = (un) => {
                  var Hn = Hu(), en = ze(Hn), Yt = v(en, 2), Tr = v(Yt, 2);
                  Q("click", en, () => _e(n(Te).g)), Q("click", Yt, () => he(n(Te).g, !0)), Q("click", Tr, () => he(n(Te).g, !1)), y(un, Hn);
                };
                K(cn, (un) => {
                  n(Te).size > 1 && un(Mr);
                });
              }
              L((un) => E(Ot, un), [() => le(n(Te))]), y(xt, Ge);
            };
            K(vt, (xt) => {
              n(Te).label && xt(Pt);
            });
          }
          L(() => Ue = gt(Ne, "", Ue, {
            left: `${n(Te).x ?? ""}px`,
            width: `${n(Te).w ?? ""}px`,
            height: `${n(Te).h ?? ""}px`
          })), y(Ye, Ne);
        });
        var De = v(Oe, 2);
        We(De, 17, () => n(R).tiles, (Ye) => Ye.twin ? `twin ${Ye.x}` : n(d)[Ye.index].s, (Ye, Te) => {
          var Ne = An(), Ue = ze(Ne);
          {
            var vt = (xt) => {
              var Ge = Uu();
              let Ve;
              var Ot = u(Ge);
              L(() => {
                Ve = gt(Ge, "", Ve, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), Se(Ot, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), y(xt, Ge);
            }, Pt = (xt) => {
              const Ge = /* @__PURE__ */ B(() => n(d)[n(Te).index]);
              {
                let Ve = /* @__PURE__ */ B(() => n(q).has(n(Ge).s)), Ot = /* @__PURE__ */ B(() => n(_) && n(f) === n(Te).index);
                Su(xt, {
                  get shot() {
                    return n(Ge);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(l)[n(Ge).s];
                  },
                  get best() {
                    return n(Ve);
                  },
                  get focused() {
                    return n(Ot);
                  },
                  onopen: () => {
                    b(f, n(Te).index, !0), b(p, !0);
                  },
                  onflip: () => G([[n(Ge), !n(l)[n(Ge).s]]]),
                  onmenu: (cn) => {
                    cn.preventDefault(), b(f, n(Te).index, !0), b(k, { x: cn.clientX, y: cn.clientY, shot: n(Ge) });
                  }
                });
              }
            };
            K(Ue, (xt) => {
              n(Te).twin ? xt(vt) : xt(Pt, -1);
            });
          }
          y(Ye, Ne);
        }), L(() => Me = gt(we, "", Me, {
          top: `${n(R).top ?? ""}px`,
          height: `${n(R).height ?? ""}px`
        })), y(me, we);
      }, ve = (me) => {
        var we = Gu();
        let Me;
        var Oe = u(we), De = v(Oe), Ye = u(De);
        L(
          (Te, Ne) => {
            Me = gt(we, "", Me, { top: `${n(R).top ?? ""}px` }), E(Oe, `${Te ?? ""} `), E(Ye, Ne);
          },
          [
            () => Ja(n(R).day),
            () => se(n(R).indices)
          ]
        ), y(me, we);
      };
      K(oe, (me) => {
        n(R).tiles ? me(H) : me(ve, -1);
      });
    }
    y(x, W);
  });
  var fe = v(Ee, 2);
  {
    var xe = (x) => {
      var R = Vu(), W = u(R);
      L(() => E(W, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(x, R);
    };
    K(fe, (x) => {
      n(o) && !n(d).length && x(xe);
    });
  }
  var Ae = v(ue, 2), Le = u(Ae);
  {
    var et = (x) => {
      var R = Xu(), W = u(R);
      L(() => E(W, n(c) || r())), y(x, R);
    };
    K(Le, (x) => {
      (n(c) || r()) && x(et);
    });
  }
  var je = v(Le, 2), ie = u(je), Ce = v(u(ie)), Ie = u(Ce), Xe = v(Ce, 4);
  let tt;
  var ft = u(Xe), it = v(ie, 2), kt = v(it, 2), ht = v(kt, 2), $e = v(ht, 2), ct = u($e);
  pn(je, (x) => gn?.(x));
  var nt = v(Ae, 2);
  {
    var be = (x) => {
      {
        let R = /* @__PURE__ */ B(() => pe(n(k).shot));
        lo(x, {
          get x() {
            return n(k).x;
          },
          get y() {
            return n(k).y;
          },
          get items() {
            return n(R);
          },
          onclose: () => b(k, null)
        });
      }
    };
    K(nt, (x) => {
      n(k) && x(be);
    });
  }
  var Pe = v(nt, 2);
  {
    var Ke = (x) => {
      {
        let R = /* @__PURE__ */ B(() => n(q).has(n(d)[n(f)].s)), W = /* @__PURE__ */ B(() => n(P).get(n(d)[n(f)].g).length);
        qu(x, {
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
            return n(W);
          },
          ongo: (oe) => ce(n(f) + oe),
          onflip: () => G([
            [
              n(d)[n(f)],
              !n(l)[n(d)[n(f)].s]
            ]
          ]),
          onbest: () => _e(n(d)[n(f)].g),
          onclose: () => b(p, !1)
        });
      }
    };
    K(Pe, (x) => {
      n(p) && n(d)[n(f)] && x(Ke);
    });
  }
  var A = v(Pe, 2);
  {
    var O = (x) => {
      {
        let R = /* @__PURE__ */ B(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), W = /* @__PURE__ */ B(() => n(C) ? "Add to library" : "Finish");
        Na(x, {
          get title() {
            return n(R);
          },
          get yes() {
            return n(W);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await z, t.onadd();
          },
          children: (oe, H) => {
            var ve = Ju(), me = u(ve);
            {
              var we = (Te) => {
                var Ne = Tn();
                L((Ue) => E(Ne, `${Ue ?? ""} will be copied into the library.`), [() => At(n(ae).bytes)]), y(Te, Ne);
              };
              K(me, (Te) => {
                n(C) && Te(we);
              });
            }
            var Me = v(me, 2);
            {
              var Oe = (Te) => {
                var Ne = Tn();
                L((Ue) => E(Ne, `The ${Ue ?? ""} discarded will be remembered as turned down.`), [() => Be(n(ae).discarding)]), y(Te, Ne);
              };
              K(Me, (Te) => {
                n(ae).discarding && Te(Oe);
              });
            }
            var De = v(Me, 2), Ye = u(De);
            L(() => E(Ye, t.batch.source)), y(oe, ve);
          },
          $$slots: { default: !0 }
        });
      }
    }, V = (x) => {
      Na(x, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (R, W) => {
          var oe = Qu();
          y(R, oe);
        },
        $$slots: { default: !0 }
      });
    }, te = (x) => {
      Na(x, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (R, W) => {
          var oe = ed();
          We(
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
            ([H, ve]) => H,
            (H, ve) => {
              var me = /* @__PURE__ */ B(() => gr(ve, 2));
              let we = () => n(me)[0], Me = () => n(me)[1];
              var Oe = $u(), De = ze(Oe);
              We(De, 20, () => we().split(" "), (Ne) => Ne, (Ne, Ue) => {
                var vt = Zu(), Pt = u(vt);
                L(() => E(Pt, Ue)), y(Ne, vt);
              });
              var Ye = v(De, 2), Te = u(Ye);
              L(() => E(Te, Me())), y(H, Oe);
            }
          ), y(R, oe);
        },
        $$slots: { default: !0 }
      });
    };
    K(A, (x) => {
      n(h) === "add" ? x(O) : n(h) === "cancel" ? x(V, 1) : n(h) === "keys" && x(te, 2);
    });
  }
  L(
    (x, R) => {
      ye = gt(ue, "", ye, { "padding-top": `${n(I) + 30}px` }), de = gt(Ee, "", de, { height: `${n(U).height ?? ""}px` }), E(Ie, x), tt = Re(Xe, 1, "svelte-1bn1j5r", null, tt, { some: n(ae).discarding }), E(ft, R), it.disabled = !n(m).length, $e.disabled = !n(o), E(ct, n(C) ? `Add ${n(C)}` : "Finish");
    },
    [
      () => Be(n(ae).keeping),
      () => Be(n(ae).discarding)
    ]
  ), Dc("y", () => n(w), (x) => b(w, x, !0)), no("innerHeight", (x) => b(T, x, !0)), Hr(Ee, "clientWidth", (x) => b(g, x)), Q("click", it, $), Q("click", kt, () => b(h, "keys")), Q("click", ht, () => b(h, "cancel")), Q("click", $e, () => b(h, "add")), y(e, ge), Ze();
}
at(["click"]);
var rd = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), ad = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), sd = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), ld = /* @__PURE__ */ M(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function od(e, t) {
  Qe(t, !0);
  let r = re(t, "error", 3, ""), a = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Je([])), l = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
  async function i() {
    b(s, (await Gt.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  $t(() => {
    i();
    const q = setInterval(i, 4e3);
    return () => clearInterval(q);
  });
  async function d() {
    b(l, !0), b(c, "");
    try {
      b(a, (await Gt.pick()).path ?? n(a), !0);
    } catch (q) {
      b(c, q.message, !0);
    } finally {
      b(l, !1);
    }
  }
  async function f(q) {
    b(o, !0), await t.onscan(q), b(o, !1);
  }
  var _ = ld(), p = v(u(_), 4);
  We(
    p,
    17,
    () => n(s),
    (q) => q.path,
    (q, U) => {
      var ne = rd(), ae = v(u(ne), 2), C = u(ae), j = v(C), F = u(j), D = v(ae, 2), z = u(D);
      L(
        (X) => {
          ne.disabled = n(o), E(C, `${(n(U).label || "Card") ?? ""} `), E(F, n(U).path), E(z, `${X ?? ""} on it`);
        },
        [() => At(n(U).used)]
      ), Q("click", ne, () => f(n(U).path)), y(q, ne);
    },
    (q) => {
      var U = ad();
      y(q, U);
    }
  );
  var h = v(p, 2), m = u(h);
  Ni(m);
  var k = v(m, 2), g = u(k), w = v(k, 2), T = u(w), I = v(h, 2);
  {
    var P = (q) => {
      var U = sd(), ne = u(U);
      L(() => E(ne, n(c) || r())), y(q, U);
    };
    K(I, (q) => {
      (n(c) || r()) && q(P);
    });
  }
  L(
    (q) => {
      k.disabled = n(l), E(g, n(l) ? "Choosing…" : "Browse…"), w.disabled = q, E(T, n(o) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(o)]
  ), Ct("submit", h, (q) => {
    q.preventDefault(), f(n(a));
  }), to(m, () => n(a), (q) => b(a, q)), Q("click", k, d), y(e, _), Ze();
}
at(["click"]);
var id = /* @__PURE__ */ M('<p class="source mono svelte-1p70u5a"> </p>'), cd = /* @__PURE__ */ M("<p>Cancelling…</p>"), ud = /* @__PURE__ */ M('<span class="figures svelte-1p70u5a"> </span>'), dd = /* @__PURE__ */ M('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), fd = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), vd = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), hd = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), pd = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), gd = /* @__PURE__ */ M('<button class="svelte-1p70u5a">Cancel this import</button>'), _d = /* @__PURE__ */ M('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), bd = /* @__PURE__ */ M('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), md = /* @__PURE__ */ M('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function wd(e, t) {
  Qe(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), o = /* @__PURE__ */ B(() => t.batch?.progress ?? null), c = /* @__PURE__ */ B(() => n(l).indexOf(n(o)?.step)), i = /* @__PURE__ */ B(() => n(o)?.step === "reading" || n(o)?.step === "copying"), d = (P) => n(i) ? At(P) : Be(P), f = /* @__PURE__ */ B(() => n(o)?.total ? Math.min(n(o).done / n(o).total, 1) : null);
  var _ = md(), p = u(_), h = u(p), m = u(h), k = v(h, 2);
  {
    var g = (P) => {
      var q = id(), U = u(q);
      L(() => E(U, t.batch.source)), y(P, q);
    };
    K(k, (P) => {
      t.batch && P(g);
    });
  }
  var w = v(p, 2);
  {
    var T = (P) => {
      var q = cd();
      y(P, q);
    }, I = (P) => {
      var q = bd(), U = ze(q);
      We(U, 22, () => n(l), (D) => D, (D, z, X) => {
        var G = fd(), $ = ze(G);
        let he;
        var _e = u($), pe = u(_e), ce = v(_e, 2), N = u(ce), se = v(ce, 2);
        {
          var ee = (Y) => {
            var ue = ud(), ye = u(ue);
            L((Ee, de) => E(ye, `${Ee ?? ""} of ${de ?? ""}`), [
              () => d(n(o).done),
              () => d(n(o).total)
            ]), y(Y, ue);
          };
          K(se, (Y) => {
            n(X) === n(c) && n(o).total && Y(ee);
          });
        }
        var le = v($, 2);
        {
          var ge = (Y) => {
            var ue = dd(), ye = ze(ue);
            let Ee;
            var de = u(ye);
            let fe;
            var xe = v(ye, 2), Ae = u(xe);
            L(
              (Le) => {
                Ee = Re(ye, 1, "track svelte-1p70u5a", null, Ee, { unknown: n(f) === null }), fe = gt(de, "", fe, { width: `${(n(f) ?? 0.3) * 100}%` }), E(Ae, `${Le ?? ""} `);
              },
              [() => Uc(n(o).left)]
            ), y(Y, ue);
          };
          K(le, (Y) => {
            n(X) === n(c) && t.running && Y(ge);
          });
        }
        L(() => {
          he = Re($, 1, "svelte-1p70u5a", null, he, { done: n(X) < n(c), now: n(X) === n(c) }), E(pe, n(X) < n(c) ? "✓" : ""), E(N, r[z]);
        }), y(D, G);
      });
      var ne = v(U, 2);
      {
        var ae = (D) => {
          var z = hd(), X = u(z), G = u(X), $ = u(G), he = v(G), _e = u(he), pe = v(X, 2);
          We(pe, 17, () => a, ([ce, N]) => ce, (ce, N) => {
            var se = /* @__PURE__ */ B(() => gr(n(N), 2));
            let ee = () => n(se)[0], le = () => n(se)[1];
            var ge = An(), Y = ze(ge);
            {
              var ue = (ye) => {
                var Ee = vd(), de = u(Ee), fe = u(de), xe = v(de), Ae = u(xe);
                L(
                  (Le) => {
                    Re(Ee, 1, Rc(ee()), "svelte-1p70u5a"), E(fe, Le), E(Ae, le());
                  },
                  [() => Be(t.batch.counts[ee()] ?? 0)]
                ), y(ye, Ee);
              };
              K(Y, (ye) => {
                (t.batch.counts[ee()] || ee() === "new") && ye(ue);
              });
            }
            y(ce, ge);
          }), L(
            (ce, N) => {
              E($, ce), E(_e, `found, ${N ?? ""}`);
            },
            [
              () => Be(t.batch.files),
              () => At(t.batch.bytes)
            ]
          ), y(D, z);
        };
        K(ne, (D) => {
          t.batch && !n(s) && t.batch.files && D(ae);
        });
      }
      var C = v(ne, 2);
      {
        var j = (D) => {
          var z = pd(), X = v(u(z), 2);
          Q("click", X, function(...G) {
            t.onstop?.apply(this, G);
          }), y(D, z);
        }, F = (D) => {
          var z = _d(), X = ze(z), G = u(X), $ = v(X, 2), he = u($), _e = v(he, 2);
          {
            var pe = (ce) => {
              var N = gd();
              Q("click", N, function(...se) {
                t.oncancel?.apply(this, se);
              }), y(ce, N);
            };
            K(_e, (ce) => {
              n(s) || ce(pe);
            });
          }
          L(() => E(G, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", he, function(...ce) {
            t.oncontinue?.apply(this, ce);
          }), y(D, z);
        };
        K(C, (D) => {
          t.running ? D(j) : D(F, -1);
        });
      }
      y(P, q);
    };
    K(w, (P) => {
      t.running === "drop" ? P(T) : P(I, -1);
    });
  }
  L(() => E(m, n(s) ? "Adding your photos" : "Looking for new photos")), y(e, _), Ze();
}
at(["click"]);
var yd = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), kd = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), xd = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Sd(e, t) {
  Qe(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Je(localStorage.getItem(s)));
  const o = /* @__PURE__ */ B(() => n(r)?.batch ?? null), c = /* @__PURE__ */ B(() => !n(o) || n(o).phase === "done" && n(l) === n(o).created_at ? "start" : n(o).phase);
  async function i() {
    try {
      b(r, await Gt.status(), !0), b(a, "");
    } catch (k) {
      b(a, k.message, !0);
    }
  }
  async function d(k) {
    try {
      await k(), await i();
    } catch (g) {
      await i(), b(a, g.message, !0);
    }
  }
  $t(() => {
    document.title = "Add photos";
    let k = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), k = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(k);
  });
  function f() {
    b(l, n(o).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = An(), p = ze(_);
  {
    var h = (k) => {
      {
        let g = /* @__PURE__ */ B(() => n(r).error || n(a));
        nd(k, {
          get batch() {
            return n(o);
          },
          onadd: () => d(Gt.add),
          oncancel: () => d(Gt.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, m = (k) => {
      var g = xd(), w = ze(g);
      _o(w, {});
      var T = v(w, 2), I = u(T);
      {
        var P = (C) => {
          var j = yd(), F = u(j);
          L(() => E(F, n(a) || "Loading…")), y(C, j);
        }, q = (C) => {
          var j = kd();
          y(C, j);
        }, U = (C) => {
          {
            let j = /* @__PURE__ */ B(() => n(a) || n(r).error);
            od(C, {
              onscan: (F) => d(() => Gt.scan(F)),
              get error() {
                return n(j);
              }
            });
          }
        }, ne = (C) => {
          Zc(C, {
            get batch() {
              return n(o);
            },
            onread: f
          });
        }, ae = (C) => {
          {
            let j = /* @__PURE__ */ B(() => n(c) === "start" ? null : n(o)), F = /* @__PURE__ */ B(() => n(a) || n(r).error);
            wd(C, {
              get batch() {
                return n(j);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => d(Gt.stop),
              oncontinue: () => d(() => n(c) === "adding" ? Gt.add() : Gt.scan()),
              oncancel: () => d(Gt.drop)
            });
          }
        };
        K(I, (C) => {
          n(r) === null ? C(P) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? C(U, 2) : n(c) === "done" && !n(r).running ? C(ne, 3) : C(ae, -1) : C(q, 1);
        });
      }
      y(k, g);
    };
    K(p, (k) => {
      n(c) === "review" && !n(r).running ? k(h) : k(m, -1);
    });
  }
  y(e, _), Ze();
}
const xr = "G:\\photos", nl = [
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
      value: t ? `${xr}\\${t}\\${e.key}` : `${xr}\\${e.key}`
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
  const r = e.slice(0, t), a = xr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function gs(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Ed(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Md(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function mo(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Md(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var Td = /* @__PURE__ */ M('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Ad = /* @__PURE__ */ M('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Pd = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7">…</div>'), Rd = /* @__PURE__ */ M('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Cd = /* @__PURE__ */ M('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), jd = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7"> </div>'), Od = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Nd(e, t) {
  Qe(t, !0);
  let r = re(t, "counts", 3, null), a = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), l = re(t, "stale", 3, !1), o = re(t, "candidate", 3, null), c = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() && o() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = Od(), f = u(d);
  let _;
  var p = v(u(f), 2);
  {
    var h = (C) => {
      var j = Ad(), F = ze(j), D = u(F), z = u(D), X = v(D, 2), G = u(X), $ = v(X, 4), he = u($), _e = v($, 2), pe = u(_e), ce = v(F, 2);
      {
        var N = (se) => {
          var ee = Td(), le = v(u(ee), 2), ge = u(le), Y = v(le, 2), ue = u(Y), ye = v(Y, 4), Ee = u(ye), de = v(ye, 2), fe = u(de), xe = v(de, 2), Ae = u(xe);
          L(
            (Le, et, je, ie, Ce) => {
              E(ge, `kept ${Le ?? ""}`), E(ue, et), E(Ee, `excluded ${je ?? ""}`), E(fe, ie), E(Ae, `${n(i) >= 0 ? "+" : ""}${Ce ?? ""} excluded`);
            },
            [
              () => Be(r().candidate_kept_paths),
              () => At(r().candidate_kept_bytes),
              () => Be(r().candidate_excluded_paths),
              () => At(r().candidate_excluded_bytes),
              () => Be(n(i))
            ]
          ), y(se, ee);
        };
        K(ce, (se) => {
          o() && se(N);
        });
      }
      L(
        (se, ee, le, ge) => {
          E(z, `kept ${se ?? ""}`), E(G, ee), E(he, `excluded ${le ?? ""}`), E(pe, ge);
        },
        [
          () => Be(r().kept_paths),
          () => At(r().kept_bytes),
          () => Be(r().excluded_paths),
          () => At(r().excluded_bytes)
        ]
      ), y(C, j);
    }, m = (C) => {
      var j = Pd();
      y(C, j);
    };
    K(p, (C) => {
      r() ? C(h) : C(m, -1);
    });
  }
  var k = v(f, 2);
  let g;
  var w = u(k), T = v(u(w), 3), I = u(T), P = v(T, 2);
  {
    var q = (C) => {
      var j = Rd();
      y(C, j);
    };
    K(P, (C) => {
      l() && a() && a() !== "loading" && C(q);
    });
  }
  var U = v(w, 2);
  {
    var ne = (C) => {
      var j = Cd(), F = ze(j);
      let D;
      var z = u(F), X = u(z), G = v(z, 2), $ = u(G), he = v(G, 4), _e = u(he), pe = v(he, 2), ce = u(pe), N = v(F, 2), se = u(N);
      L(
        (ee, le, ge, Y) => {
          D = Re(F, 1, "line svelte-1vgp6n7", null, D, { outdated: l() }), E(X, `kept ${ee ?? ""}`), E($, le), E(_e, `excluded ${ge ?? ""}`), E(ce, Y), E(se, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Be(a().kept_files),
          () => At(a().kept_bytes),
          () => Be(a().excluded_files),
          () => At(a().excluded_bytes)
        ]
      ), y(C, j);
    }, ae = (C) => {
      var j = jd(), F = u(j);
      L(() => E(F, a() === "loading" ? "counting…" : "not counted yet")), y(C, j);
    };
    K(U, (C) => {
      a() && a() !== "loading" ? C(ne) : C(ae, -1);
    });
  }
  L(() => {
    _ = Re(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Re(k, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), T.disabled = a() === "loading", E(I, a() === "loading" ? "counting…" : "recount");
  }), Q("click", T, function(...C) {
    t.onfiles?.apply(this, C);
  }), y(e, d), Ze();
}
at(["click"]);
let rl = "";
var Ld = /* @__PURE__ */ M('<span class="badge"> </span>'), Id = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), zd = /* @__PURE__ */ M('<button class="link">Clear</button>'), Fd = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Dd = /* @__PURE__ */ M('<span class="n"> </span>'), qd = /* @__PURE__ */ M('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Bd = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), Hd = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Kd = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Yd(e, t) {
  Qe(t, !0);
  let r = re(t, "dimensions", 19, () => []), a = re(t, "filters", 19, () => ({})), s = re(t, "photos", 3, null), l = re(t, "onfilter", 3, () => {
  }), o = re(t, "onclear", 3, () => {
  });
  const c = 12;
  let i = /* @__PURE__ */ J(Je(rl)), d = /* @__PURE__ */ J("");
  const f = (j) => a()[j] ?? [], _ = /* @__PURE__ */ B(() => r().some((j) => f(j.name).length > 0)), p = /* @__PURE__ */ B(() => r().find((j) => j.name === n(i)) ?? r().find((j) => f(j.name).length > 0) ?? r()[0]), h = /* @__PURE__ */ B(() => n(d).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ B(() => (n(p)?.options ?? []).filter((j) => n(h).every((F) => j.label.toLowerCase().includes(F))));
  function k(j) {
    b(i, rl = j, !0), b(d, "");
  }
  function g(j) {
    const F = f(n(p).name);
    l()(n(p).name, F.includes(j) ? F.filter((D) => D !== j) : [...F, j]);
  }
  var w = Kd(), T = ze(w), I = u(T);
  We(I, 21, r, (j) => j.name, (j, F) => {
    const D = /* @__PURE__ */ B(() => f(n(F).name).length);
    var z = Id();
    let X;
    var G = u(z), $ = u(G), he = v(G, 2);
    {
      var _e = (pe) => {
        var ce = Ld(), N = u(ce);
        L(() => E(N, n(D))), y(pe, ce);
      };
      K(he, (pe) => {
        n(D) && pe(_e);
      });
    }
    L(() => {
      X = Re(z, 1, "item kind svelte-19tg5h7", null, X, { here: n(F) === n(p) }), Se(z, "aria-selected", n(F) === n(p)), Se(z, "data-current", n(F) === n(p)), E($, n(F).title);
    }), Q("click", z, () => k(n(F).name)), y(j, z);
  });
  var P = v(I, 2);
  {
    var q = (j) => {
      var F = Hd(), D = u(F), z = u(D), X = u(z), G = v(z, 2);
      {
        var $ = (N) => {
          var se = zd();
          Q("click", se, () => l()(n(p).name, [])), y(N, se);
        }, he = /* @__PURE__ */ B(() => f(n(p).name).length);
        K(G, (N) => {
          n(he) && N($);
        });
      }
      var _e = v(D, 2);
      {
        var pe = (N) => {
          var se = Fd();
          L(() => Se(se, "aria-label", `Search ${n(p).title ?? ""}`)), to(se, () => n(d), (ee) => b(d, ee)), y(N, se);
        };
        K(_e, (N) => {
          n(p).options.length > c && N(pe);
        });
      }
      var ce = v(_e, 2);
      We(
        ce,
        21,
        () => n(m),
        (N) => N.value,
        (N, se) => {
          const ee = /* @__PURE__ */ B(() => f(n(p).name).includes(n(se).value));
          var le = qd();
          let ge;
          var Y = v(u(le), 2), ue = u(Y), ye = v(Y, 2);
          {
            var Ee = (de) => {
              var fe = Dd(), xe = u(fe);
              L((Ae) => E(xe, Ae), [() => Be(n(se).count)]), y(de, fe);
            };
            K(ye, (de) => {
              n(se).count !== null && de(Ee);
            });
          }
          L(() => {
            ge = Re(le, 1, "item", null, ge, { on: n(ee) }), Se(le, "aria-checked", n(ee)), Se(le, "title", n(se).label), E(ue, n(se).label);
          }), Q("click", le, () => g(n(se).value)), y(N, le);
        },
        (N) => {
          var se = Bd(), ee = u(se);
          L(() => E(ee, n(d) ? "No match" : "Nothing here")), y(N, se);
        }
      ), L(() => {
        Se(F, "aria-label", n(p).title), E(X, n(p).title);
      }), y(j, F);
    };
    K(P, (j) => {
      n(p) && j(q);
    });
  }
  var U = v(T, 2), ne = u(U), ae = u(ne), C = v(ne, 2);
  L(
    (j) => {
      E(ae, j), C.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${Be(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", C, () => o()()), y(e, w), Ze();
}
at(["click"]);
var Ud = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function La(e, t) {
  Qe(t, !0);
  let r = re(t, "left", 3, 0), a = /* @__PURE__ */ J(null);
  $t(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Ud();
  let l;
  var o = u(s);
  fs(o, () => t.children), bn(s, (c) => b(a, c), () => n(a)), pn(s, (c) => gn?.(c)), L(() => {
    Se(s, "aria-label", t.label), l = gt(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    so?.apply(this, c);
  }), fa(1, s, () => ha, () => ({ duration: 180 })), fa(2, s, () => ha, () => ({ duration: 110 })), y(e, s), Ze();
}
at(["keydown"]);
const wo = "photos.stack", _s = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ia = { on: !0, look: _s[0].value, level: null };
function Wd(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Ia };
  }
  return t === null || typeof t != "object" ? { ...Ia } : {
    on: t.on !== !1,
    look: _s.some((r) => r.value === t.look) ? t.look : Ia.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Gd() {
  return Wd(localStorage.getItem(wo));
}
function al({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(wo, JSON.stringify(a)), a;
}
function Vd(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Xd = /* @__PURE__ */ M('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Jd = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Qd = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Zd = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), $d = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), ef = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), tf = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function nf(e, t) {
  Qe(t, !0);
  let r = re(t, "offered", 3, null), a = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), l = re(t, "onstack", 3, () => {
  });
  const o = /* @__PURE__ */ B(() => r()?.levels ?? []), c = /* @__PURE__ */ B(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ J(null);
  function d(I) {
    const P = { ...t.stacking, ...I };
    a().stacks > 0 ? b(i, P, !0) : l()(P);
  }
  function f(I) {
    I !== n(c) && d({ level: I === r().default ? null : I });
  }
  var _ = tf(), p = u(_), h = v(u(p), 2);
  let m;
  var k = v(p, 2);
  {
    var g = (I) => {
      var P = $d(), q = ze(P), U = v(u(q), 2);
      We(U, 21, () => _s, (F) => F.value, (F, D) => {
        var z = Xd();
        let X;
        var G = u(z), $ = v(G);
        L(() => {
          X = Re(z, 1, "look svelte-qfl0n1", null, X, { on: t.stacking.look === n(D).value }), Se(z, "aria-checked", t.stacking.look === n(D).value), Re(G, 1, `mini ${n(D).value ?? ""}`, "svelte-qfl0n1"), E($, ` ${n(D).label ?? ""}`);
        }), Q("click", z, () => l()({ ...t.stacking, look: n(D).value })), y(F, z);
      });
      var ne = v(q, 2);
      {
        var ae = (F) => {
          var D = Qd(), z = v(u(D), 2);
          We(z, 21, () => n(o), (X) => X.value, (X, G) => {
            var $ = Jd();
            let he;
            var _e = u($);
            L(() => {
              he = Re($, 1, "segment svelte-qfl0n1", null, he, { on: n(G).value === n(c) }), Se($, "aria-checked", n(G).value === n(c)), E(_e, n(G).label);
            }), Q("click", $, () => f(n(G).value)), y(X, $);
          }), y(F, D);
        };
        K(ne, (F) => {
          n(o).length && F(ae);
        });
      }
      var C = v(ne, 2);
      {
        var j = (F) => {
          var D = Zd();
          y(F, D);
        };
        K(C, (F) => {
          s() && F(j);
        });
      }
      y(I, P);
    };
    K(k, (I) => {
      t.stacking.on && I(g);
    });
  }
  var w = v(k, 2);
  {
    var T = (I) => {
      var P = ef(), q = u(P), U = u(q), ne = v(q, 2), ae = u(ne), C = v(ae, 2);
      L(
        (j) => E(U, `This clears your selection of ${j ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Be(a().photos)]
      ), Q("click", ae, () => b(i, null)), Q("click", C, () => {
        const j = n(i);
        b(i, null), l()(j);
      }), y(I, P);
    };
    K(w, (I) => {
      n(i) && I(T);
    });
  }
  L(() => {
    Se(p, "aria-checked", t.stacking.on), m = Re(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), Q("click", p, () => d({ on: !t.stacking.on })), y(e, _), Ze();
}
at(["click"]);
var ll = /* @__PURE__ */ M('<span class="badge"> </span>'), rf = /* @__PURE__ */ M("Filters<!>", 1), af = /* @__PURE__ */ M("Stacks<!>", 1), sf = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), lf = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), of = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), cf = /* @__PURE__ */ M('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), uf = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), df = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ff = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), vf = /* @__PURE__ */ M('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), hf = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), pf = /* @__PURE__ */ M('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), gf = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function _f(e, t) {
  Qe(t, !0);
  const r = (be, Pe = fn, Ke) => {
    let A = /* @__PURE__ */ as(() => Jo(Ke?.(), !1));
    var O = sf();
    let V;
    var te = u(O);
    {
      var x = (oe) => {
        var H = Tn();
        L(() => E(H, n($))), y(oe, H);
      }, R = (oe) => {
        var H = rf(), ve = v(ze(H));
        {
          var me = (we) => {
            var Me = ll(), Oe = u(Me);
            L(() => E(Oe, n(he))), y(we, Me);
          };
          K(ve, (we) => {
            n(he) && we(me);
          });
        }
        y(oe, H);
      }, W = (oe) => {
        var H = af(), ve = v(ze(H));
        {
          var me = (we) => {
            var Me = ll(), Oe = u(Me);
            L((De) => E(Oe, De), [() => Be(c())]), y(we, Me);
          };
          K(ve, (we) => {
            o().on && c() !== null && we(me);
          });
        }
        y(oe, H);
      };
      K(te, (oe) => {
        Pe() === "sort" ? oe(x) : Pe() === "filters" ? oe(R, 1) : oe(W, -1);
      });
    }
    L(() => {
      V = Re(O, 1, "menu svelte-zne36e", null, V, { open: n(C) === Pe(), on: n(A) }), Se(O, "aria-expanded", n(C) === Pe());
    }), Q("click", O, (oe) => ee(Pe(), oe)), y(be, O);
  };
  let a = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), o = re(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = re(t, "total", 3, null), i = re(t, "tiles", 3, null), d = re(t, "loading", 3, !1), f = re(t, "day", 3, null), _ = re(t, "selecting", 3, !1), p = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), h = re(t, "onfilter", 3, () => {
  }), m = re(t, "onsort", 3, () => {
  }), k = re(t, "onstack", 3, () => {
  }), g = re(t, "onclear", 3, () => {
  }), w = re(t, "onday", 3, () => {
  }), T = re(t, "onleaveday", 3, () => {
  }), I = re(t, "onselecting", 3, () => {
  }), P = re(t, "onshare", 3, () => {
  }), q = re(t, "ondeselect", 3, () => {
  }), U = re(t, "onstackthese", 3, null), ne = re(t, "fixing", 3, !1), ae = re(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), j = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(0), D = /* @__PURE__ */ J(null);
  const z = /* @__PURE__ */ B(() => i() ?? c()), X = /* @__PURE__ */ B(() => (a()?.dimensions ?? []).filter((be) => be.options.length > 0 || s()[be.name]?.length)), G = /* @__PURE__ */ B(() => a()?.sorts ?? []), $ = /* @__PURE__ */ B(() => n(G).find((be) => be.value === l())?.label ?? l()), he = /* @__PURE__ */ B(() => Object.values(s()).reduce((be, Pe) => be + Pe.length, 0)), _e = /* @__PURE__ */ B(() => n(X).flatMap((be) => (s()[be.name] ?? []).map((Pe) => ({
    dimension: be.name,
    value: Pe,
    title: be.title,
    label: be.options.find((Ke) => Ke.value === Pe)?.label ?? String(Pe)
  }))));
  function pe(be) {
    h()(be.dimension, s()[be.dimension].filter((Pe) => Pe !== be.value));
  }
  const ce = { sort: 216, filters: 540, stacks: 304 }, N = /* @__PURE__ */ B(() => Math.min(ce[n(C)] ?? 0, n(F))), se = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(D)?.offsetLeft ?? 0) - 12, n(F) - n(N))));
  function ee(be, Pe) {
    b(D, Pe.currentTarget, !0), b(C, n(C) === be ? "" : be, !0);
  }
  function le() {
    b(C, ""), n(D)?.focus({ preventScroll: !0 });
  }
  function ge(be) {
    be.key === "Escape" && n(C) && le();
  }
  function Y(be) {
    n(C) && !be.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  function ue(be) {
    n(C) && !be.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  mt(() => {
    f()?.day, b(C, "");
  }), $t(() => {
    const be = new ResizeObserver(([Pe]) => {
      const Ke = Math.round(Pe.borderBoxSize?.[0]?.blockSize ?? Pe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ke + "px");
    });
    return be.observe(n(j)), () => {
      be.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ye = gf();
  Ct("keydown", zt, ge), Ct("pointerdown", zt, Y), Ct("focusin", zt, ue);
  var Ee = ze(ye), de = u(Ee), fe = u(de);
  let xe;
  var Ae = u(fe), Le = u(Ae), et = v(Ae, 2), je = u(et);
  pn(fe, (be) => gn?.(be));
  var ie = v(de, 2), Ce = u(ie);
  let Ie;
  var Xe = u(Ce);
  {
    var tt = (be) => {
      var Pe = lf(), Ke = ze(Pe), A = u(Ke), O = v(Ke, 2), V = u(O), te = v(V, 2), x = u(te), R = v(te, 2), W = v(O, 2), oe = u(W);
      r(oe, () => "stacks", () => o().on);
      var H = v(oe, 2);
      ts(H, {}), L(
        (ve, me, we) => {
          Se(V, "title", ve), V.disabled = !f().previous, E(x, me), Se(R, "title", we), R.disabled = !f().next;
        },
        [
          () => f().previous ? Dr(f().previous) : "No earlier photos",
          () => Dr(f().day),
          () => f().next ? Dr(f().next) : "No later photos"
        ]
      ), Q("click", A, () => T()()), Q("click", V, () => w()(f().previous)), Q("click", R, () => w()(f().next)), y(be, Pe);
    }, ft = (be) => {
      var Pe = uf(), Ke = ze(Pe), A = u(Ke);
      r(A, () => "sort");
      var O = v(A, 2);
      r(O, () => "filters", () => n(he) > 0);
      var V = v(O, 2);
      r(V, () => "stacks", () => o().on);
      var te = v(V, 2);
      let x;
      var R = v(te, 2);
      {
        var W = (we) => {
          var Me = cf(), Oe = u(Me);
          We(Oe, 17, () => n(_e), (Ye) => Ye.dimension + " " + Ye.value, (Ye, Te) => {
            var Ne = of(), Ue = u(Ne), vt = u(Ue);
            L(() => {
              Se(Ne, "title", `${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), Se(Ne, "aria-label", `Remove ${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), E(vt, n(Te).label);
            }), Q("click", Ne, () => pe(n(Te))), y(Ye, Ne);
          });
          var De = v(Oe, 2);
          Q("click", De, () => g()()), y(we, Me);
        };
        K(R, (we) => {
          n(_e).length && we(W);
        });
      }
      var oe = v(Ke, 2), H = u(oe);
      ts(H, {});
      var ve = v(H, 2), me = v(ve, 2);
      L(() => {
        x = Re(te, 1, "menu svelte-zne36e", null, x, { on: _() }), Se(te, "aria-checked", _());
      }), Q("click", te, () => I()(!_())), Q("click", ve, () => location.assign("/add")), Q("click", me, () => ae()()), y(be, Pe);
    };
    K(Xe, (be) => {
      f() ? be(tt) : be(ft, -1);
    });
  }
  pn(Ce, (be) => gn?.(be));
  var it = v(Ce, 2);
  {
    var kt = (be) => {
      La(be, {
        label: "Sort",
        get left() {
          return n(se);
        },
        get width() {
          return n(N);
        },
        children: (Pe, Ke) => {
          var A = ff();
          We(A, 21, () => n(G), (O) => O.value, (O, V) => {
            var te = df();
            let x;
            var R = u(te), W = u(R);
            L(() => {
              x = Re(te, 1, "item", null, x, { on: n(V).value === l() }), Se(te, "aria-checked", n(V).value === l()), Se(te, "data-current", n(V).value === l()), E(W, n(V).label);
            }), Q("click", te, () => {
              m()(n(V).value), le();
            }), y(O, te);
          }), y(Pe, A);
        },
        $$slots: { default: !0 }
      });
    }, ht = (be) => {
      La(be, {
        label: "Filters",
        get left() {
          return n(se);
        },
        get width() {
          return n(N);
        },
        children: (Pe, Ke) => {
          Yd(Pe, {
            get dimensions() {
              return n(X);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(z);
            },
            get onfilter() {
              return h();
            },
            get onclear() {
              return g();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, $e = (be) => {
      La(be, {
        label: "Stacks",
        get left() {
          return n(se);
        },
        get width() {
          return n(N);
        },
        children: (Pe, Ke) => {
          {
            let A = /* @__PURE__ */ B(() => a()?.stacking), O = /* @__PURE__ */ B(() => !d() && c() !== null && c() === i());
            nf(Pe, {
              get stacking() {
                return o();
              },
              get offered() {
                return n(A);
              },
              get selected() {
                return p();
              },
              get none() {
                return n(O);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    K(it, (be) => {
      n(C) === "sort" ? be(kt) : n(C) === "filters" ? be(ht, 1) : n(C) === "stacks" && be($e, 2);
    });
  }
  bn(Ee, (be) => b(j, be), () => n(j));
  var ct = v(Ee, 2);
  {
    var nt = (be) => {
      var Pe = pf(), Ke = u(Pe), A = u(Ke);
      {
        var O = (me) => {
          var we = vf(), Me = ze(we), Oe = u(Me), De = v(Me, 2), Ye = u(De);
          L(
            (Te) => {
              E(Oe, Te), E(Ye, p().stacks === 1 ? "stack" : "stacks");
            },
            [() => Be(p().stacks)]
          ), y(me, we);
        };
        K(A, (me) => {
          p().stacks !== p().photos && me(O);
        });
      }
      var V = v(A, 2), te = u(V), x = v(V, 2), R = u(x), W = v(Ke, 2);
      {
        var oe = (me) => {
          var we = hf();
          L(() => we.disabled = ne()), Q("click", we, () => U()()), y(me, we);
        };
        K(W, (me) => {
          U() && me(oe);
        });
      }
      var H = v(W, 2), ve = v(H, 2);
      pn(Pe, (me) => gn?.(me)), L(
        (me) => {
          E(te, me), E(R, p().photos === 1 ? "photo" : "photos");
        },
        [() => Be(p().photos)]
      ), Q("click", H, () => P()()), Q("click", ve, () => q()()), y(be, Pe);
    };
    K(ct, (be) => {
      p().stacks && !f() && be(nt);
    });
  }
  L(
    (be) => {
      xe = Re(fe, 1, "glass lifts tally svelte-zne36e", null, xe, { loading: d() }), Se(fe, "aria-busy", d()), E(Le, be), E(je, n(z) === 1 ? "photo" : "photos"), Ie = Re(Ce, 1, "glass lifts bar svelte-zne36e", null, Ie, { chipped: n(_e).length > 0 });
    },
    [() => n(z) === null ? "…" : Be(n(z))]
  ), Hr(ie, "clientWidth", (be) => b(F, be)), y(e, ye), Ze();
}
at(["click"]);
function bf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function mf(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function wf(e) {
  return { action: "remove", photos: [e.s] };
}
function yf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function kf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const nn = 4, ga = 220, xf = 340, wa = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Sf = 3;
function yo(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (wa[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, l) => s + l, 0);
}
function Kr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Ef(e, t, r, a, s, l) {
  let o = t;
  for (; o < e.length; ) {
    let c = o, i = 0, d = 0, f = 1 / 0;
    for (; c < e.length && (i += Kr(e[c]), d += Kr(e[c]) * yo(l, e[c]), c++, f = (r - nn * (c - o - 1) + d) / i, !(f <= ga)); )
      ;
    if (f > ga && !a) break;
    s(o, c, Math.round(Math.min(f, xf))), o = c;
  }
  return o;
}
function ko(e, t, r, a) {
  const s = [];
  let l = 0;
  for (let o = e.from; o < e.to; o++) {
    const c = o === e.to - 1, i = yo(a, t[o]), d = c ? r - l : Math.round(Kr(t[o]) * (e.height - i));
    s.push({ index: o, x: l, w: d, dy: i }), l += d + nn;
  }
  return s;
}
function Mf(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Tf(e, t, r, a) {
  const { steps: s, lean: l } = wa[e], o = Math.min(l, r * 0.1 / s.reduce((i, d) => i + d, 0));
  let c = 0;
  return s.slice(0, t).map((i, d) => {
    c += i;
    const f = 1 - 2 * c * o / r, _ = (p) => ({ y: -p - a * (1 - f) / 2, s: f });
    return { rest: _(c), open: _(c + Sf * (d + 1) / t) };
  });
}
function ol(e, t, r, a, s) {
  const l = aa(e, a.top, a.bottom);
  if (!l) return [];
  const o = [];
  for (let c = l[0]; c <= l[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const d of ko(i, t, r, s))
        i.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && o.push(d.index);
  }
  return o;
}
function aa(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const o = a + s >> 1;
    e[o].top + e[o].height < t ? a = o + 1 : s = o;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const o = a + s + 1 >> 1;
    e[o].top <= r ? a = o : s = o - 1;
  }
  return [l, Math.max(l, a)];
}
var Af = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt=""/>'), Pf = /* @__PURE__ */ M('<span class="is svelte-5g1i2z">Cover</span>'), Rf = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Cf = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), jf = /* @__PURE__ */ M('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Of = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nf = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Lf = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function If(e, t) {
  Qe(t, !0);
  let r = re(t, "frames", 19, () => []), a = re(t, "cover", 3, null), s = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), o = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), i = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), f = re(t, "fixing", 3, !1), _ = re(t, "still", 3, !1), p = re(t, "back", 3, !1), h = re(t, "forward", 3, !1), m = re(t, "onstep", 3, () => {
  }), k = re(t, "onreveal", 3, () => {
  }), g = re(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ J(Je(document.documentElement.clientWidth)), T = /* @__PURE__ */ J(Je(document.documentElement.clientHeight));
  const I = 28, P = 84, q = 44, U = /* @__PURE__ */ B(() => n(w) < 640), ne = /* @__PURE__ */ B(() => n(U) ? 12 : 72), ae = /* @__PURE__ */ B(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), C = /* @__PURE__ */ B(() => r().findIndex((H) => H.id === a()));
  let j = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  const D = 4, z = 25, X = { x: 0, y: 0, w: 0, h: 0 }, G = /* @__PURE__ */ B(() => Math.max(0, n(w) - n(ne) * 2)), $ = /* @__PURE__ */ B(() => Math.max(0, n(T) - I - P)), he = /* @__PURE__ */ B(() => n(G) > 0 && n($) > 0 ? N(r(), n(G), n($)) : r().map(() => X));
  function _e(H, ve, me) {
    const we = [];
    let Me = 0, Oe = 0;
    for (let De = 0; De < H.length; De++)
      Oe += Kr(H[De]), Oe * me + nn * (De - Me) >= ve && (we.push({ from: Me, to: De + 1, sum: Oe }), Me = De + 1, Oe = 0);
    return Me < H.length && we.push({ from: Me, to: H.length, sum: Oe }), we;
  }
  function pe(H, ve, me) {
    return H.map((we, Me) => {
      const Oe = (ve - nn * (we.to - we.from - 1)) / we.sum;
      return Me === H.length - 1 && Oe > me ? me : Oe;
    });
  }
  function ce(H, ve, me) {
    return pe(H, ve, me).reduce((we, Me) => we + Me, 0) + nn * (H.length - 1);
  }
  function N(H, ve, me) {
    let we = D, Me = Math.max(D, me);
    for (let Ne = 0; Ne < z; Ne++) {
      const Ue = (we + Me) / 2;
      ce(_e(H, ve, Ue), ve, Ue) <= me ? we = Ue : Me = Ue;
    }
    const Oe = _e(H, ve, we), De = pe(Oe, ve, we), Ye = [];
    let Te = (me - (De.reduce((Ne, Ue) => Ne + Ue, 0) + nn * (Oe.length - 1))) / 2;
    return Oe.forEach((Ne, Ue) => {
      const vt = De[Ue], Pt = [];
      for (let Ve = Ne.from; Ve < Ne.to; Ve++) Pt.push(Kr(H[Ve]) * vt);
      const xt = Pt.reduce((Ve, Ot) => Ve + Ot, 0) + nn * (Pt.length - 1);
      let Ge = (ve - xt) / 2;
      for (const Ve of Pt)
        Ye.push({
          x: Math.round(Ge),
          y: Math.round(Te),
          w: Math.round(Ve),
          h: Math.round(vt)
        }), Ge += Ve + nn;
      Te += vt + nn;
    }), Ye;
  }
  function se(H, ve) {
    const me = H.id === a() ? s() : l().get(H.id);
    if (!me || !ve.w || !ve.h) return null;
    const we = me.left + me.width / 2 - (n(ne) + ve.x + ve.w / 2), Me = me.top - n(le) + me.height / 2 - (I + ve.y + ve.h / 2);
    return `translate(${we}px, ${Me}px) scale(${me.width / ve.w}, ${me.height / ve.h})`;
  }
  let ee = window.scrollY, le = /* @__PURE__ */ J(0);
  mt(() => {
    s(), ee = window.scrollY;
  });
  let ge = /* @__PURE__ */ J(null);
  mt(() => {
    const H = a();
    b(ge, null);
    const ve = setTimeout(
      async () => {
        const me = await o()(H);
        H === a() && b(ge, me, !0);
      },
      90
    );
    return () => clearTimeout(ve);
  });
  const Y = 1600;
  let ue = /* @__PURE__ */ J(!1), ye = 0;
  function Ee() {
    b(ue, !1), clearTimeout(ye), ye = setTimeout(() => b(ue, !0), Y);
  }
  const de = 220;
  let fe = /* @__PURE__ */ J(!1), xe = 0;
  function Ae() {
    n(fe) || (b(le, window.scrollY - ee), b(fe, !0), xe = setTimeout(g(), de));
  }
  function Le(H, ve = !1) {
    n(fe) || m()(H, ve);
  }
  function et(H) {
    if (H.key === "Escape") {
      Ae();
      return;
    }
    H.key !== "ArrowLeft" && H.key !== "ArrowRight" || (H.preventDefault(), Le(H.key === "ArrowLeft" ? -1 : 1, H.repeat));
  }
  function je(H) {
    H.target.closest(".frame, .lane, .actions") || Ae();
  }
  function ie(H) {
    n(fe) || (k()(H), Ae());
  }
  $t(() => (n(j)?.focus(), Ee(), () => {
    clearTimeout(ye), clearTimeout(xe);
  }));
  var Ce = Lf();
  Ct("keydown", zt, et), Ct("pointerdown", zt, je), Ct("pointermove", zt, Ee);
  let Ie;
  gt(Ce, "", {}, { "--leave": "220ms" });
  var Xe = u(Ce);
  let tt;
  We(Xe, 23, r, (H) => H.id, (H, ve, me) => {
    var we = jf();
    let Me, Oe;
    var De = u(we), Ye = u(De);
    {
      var Te = (Ge) => {
        var Ve = Af();
        L(() => Se(Ve, "src", `/t/${n(ve).s ?? ""}.webp`)), y(Ge, Ve);
      }, Ne = /* @__PURE__ */ B(() => n(me) === n(C) || l().has(n(ve).id));
      K(Ye, (Ge) => {
        n(Ne) && Ge(Te);
      });
    }
    var Ue = v(Ye, 2);
    let vt;
    var Pt = v(De, 2);
    {
      var xt = (Ge) => {
        var Ve = Cf();
        let Ot;
        var cn = u(Ve);
        {
          var Mr = (en) => {
            var Yt = Pf();
            y(en, Yt);
          }, un = (en) => {
            var Yt = Rf();
            L(() => Yt.disabled = f()), Q("click", Yt, () => d()("cover", n(ve))), y(en, Yt);
          };
          K(cn, (en) => {
            n(me) === n(C) ? en(Mr) : en(un, -1);
          });
        }
        var Hn = v(cn, 2);
        L(() => {
          Ot = Re(Ve, 1, "tools svelte-5g1i2z", null, Ot, { small: n(he)[n(me)].w < 236 }), Hn.disabled = f();
        }), Q("click", Hn, () => d()("remove", n(ve))), y(Ge, Ve);
      };
      K(Pt, (Ge) => {
        r().length > 1 && i() && Ge(xt);
      });
    }
    L(
      (Ge, Ve, Ot) => {
        Me = Re(we, 1, "frame svelte-5g1i2z", null, Me, Ge), Oe = gt(we, "", Oe, Ve), Se(Ue, "src", `/d/${n(ve).s ?? ""}.webp`), vt = Re(Ue, 1, "svelte-5g1i2z", null, vt, Ot);
      },
      [
        () => ({
          cover: n(me) === n(C),
          flies: n(me) === n(C) || l().has(n(ve).id)
        }),
        () => ({
          left: `${n(he)[n(me)].x ?? ""}px`,
          top: `${n(he)[n(me)].y ?? ""}px`,
          width: `${n(he)[n(me)].w ?? ""}px`,
          height: `${n(he)[n(me)].h ?? ""}px`,
          "--flight": se(n(ve), n(he)[n(me)])
        }),
        () => ({ loaded: n(F).has(n(ve).id) })
      ]
    ), Q("click", De, () => ie(n(ve))), Ct("load", Ue, () => b(F, new Set(n(F)).add(n(ve).id), !0)), y(H, we);
  });
  var ft = v(Xe, 2);
  let it;
  var kt = u(ft), ht = u(kt), $e = v(kt, 2);
  {
    var ct = (H) => {
      var ve = Of(), me = v(u(ve)), we = u(me);
      L(
        (Me) => {
          ve.disabled = !n(ge)?.day, E(we, Me);
        },
        [() => n(ge)?.day ? Be(n(ge).count) : ""]
      ), Q("click", ve, () => c()(a())), y(H, ve);
    };
    K($e, (H) => {
      c() && H(ct);
    });
  }
  var nt = v($e, 2), be = v(nt, 2);
  {
    var Pe = (H) => {
      var ve = Nf(), me = u(ve);
      L(() => {
        ve.disabled = f(), E(me, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", ve, () => d()("reset")), y(H, ve);
    }, Ke = /* @__PURE__ */ B(() => i() && (r().length > 1 || kf(i())));
    K(be, (H) => {
      n(Ke) && H(Pe);
    });
  }
  var A = v(ft, 2);
  let O, V;
  var te = u(A);
  pn(te, (H) => gn?.(H));
  var x = v(A, 2);
  let R, W;
  var oe = u(x);
  pn(oe, (H) => gn?.(H)), bn(Ce, (H) => b(j, H), () => n(j)), L(
    (H) => {
      Ie = Re(Ce, 1, "glass pane svelte-5g1i2z", null, Ie, {
        resting: n(ue),
        leaving: n(fe),
        still: _()
      }), Se(Ce, "aria-label", n(ae)), tt = gt(Xe, "", tt, { inset: `28px ${n(ne) ?? ""}px 84px` }), it = Re(ft, 1, "glass actions svelte-5g1i2z", null, it, { narrow: n(U) }), E(ht, H), O = Re(A, 1, "lane svelte-5g1i2z", null, O, { narrow: n(U) }), V = gt(A, "", V, {
        width: "44px",
        left: `${(n(U) ? n(ne) : (n(ne) - q) / 2) ?? ""}px`
      }), te.disabled = !p(), R = Re(x, 1, "lane svelte-5g1i2z", null, R, { narrow: n(U) }), W = gt(x, "", W, {
        width: "44px",
        right: `${(n(U) ? n(ne) : (n(ne) - q) / 2) ?? ""}px`
      }), oe.disabled = !h();
    },
    [
      () => n(ge)?.day ? Dr(n(ge).day, n(U) ? "short" : "long") : ""
    ]
  ), Q("click", nt, () => ie(r()[Math.max(0, n(C))])), Q("click", te, () => Le(-1)), Q("click", oe, () => Le(1)), Hr(Ce, "clientWidth", (H) => b(w, H)), Hr(Ce, "clientHeight", (H) => b(T, H)), y(e, Ce), Ze();
}
at(["click"]);
var zf = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Ff = /* @__PURE__ */ M(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Df = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), qf = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Hf(e, t) {
  Qe(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    b(a, !0), b(s, null);
    try {
      b(r, await ot.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var o = Bf(), c = u(o), i = u(c), d = v(c, 2);
  {
    var f = (h) => {
      var m = zf(), k = u(m);
      L(() => E(k, n(s))), y(h, m);
    }, _ = (h) => {
      var m = An(), k = ze(m);
      {
        var g = (T) => {
          var I = Ff(), P = v(u(I), 2);
          L(
            (q) => E(P, ` above are formats the header
        reader cannot measure (${q ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), y(T, I);
        }, w = (T) => {
          var I = Df(), P = u(I), q = u(P), U = v(P, 2), ne = u(U);
          L(
            (ae) => {
              E(q, ae), E(ne, n(r).command);
            },
            [() => Be(n(r).worklist)]
          ), y(T, I);
        };
        K(k, (T) => {
          n(r).worklist === 0 ? T(g) : T(w, -1);
        });
      }
      y(h, m);
    }, p = (h) => {
      var m = qf(), k = u(m);
      L(() => E(k, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), y(h, m);
    };
    K(d, (h) => {
      n(s) ? h(f) : n(r) ? h(_, 1) : h(p, -1);
    });
  }
  L(() => {
    c.disabled = n(a), E(i, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), y(e, o), Ze();
}
at(["click"]);
var Kf = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), Yf = /* @__PURE__ */ M('<pre class="svelte-1xjbga"> </pre>'), Uf = /* @__PURE__ */ M('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Wf = /* @__PURE__ */ M(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Gf = /* @__PURE__ */ M('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Vf = /* @__PURE__ */ M('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Xf = /* @__PURE__ */ M(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), Jf = /* @__PURE__ */ M('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Qf = /* @__PURE__ */ M(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Zf(e, t) {
  Qe(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ B(() => n(r)?.state === "running"), c = /* @__PURE__ */ B(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function i() {
    try {
      const T = await ot.rebuildStatus();
      b(r, T, !0), b(s, null), T.state === "done" && T.started_at !== n(l) && (b(l, T.started_at, !0), t.oncomplete?.());
    } catch (T) {
      b(s, String(T), !0);
    }
  }
  $t(() => {
    i();
  }), mt(() => {
    if (!n(o)) return;
    const T = setInterval(i, 700);
    return () => clearInterval(T);
  });
  async function d() {
    b(a, !0), b(s, null);
    try {
      b(r, await ot.rebuild(), !0);
    } catch (T) {
      b(s, String(T), !0);
    }
  }
  function f(T) {
    T.key === "Escape" && b(a, !1);
  }
  var _ = Qf();
  Ct("keydown", zt, f);
  var p = ze(_), h = u(p), m = u(h), k = v(h, 2), g = v(p, 2);
  {
    var w = (T) => {
      var I = Jf(), P = ze(I), q = v(P, 2), U = u(q), ne = v(u(U), 4), ae = u(ne), C = v(ne, 2), j = v(U, 2);
      {
        var F = (pe) => {
          var ce = Kf(), N = u(ce);
          L(() => E(N, n(s))), y(pe, ce);
        };
        K(j, (pe) => {
          n(s) && pe(F);
        });
      }
      var D = v(j, 2);
      We(D, 17, () => n(r)?.steps ?? [], Sn, (pe, ce) => {
        var N = Uf();
        let se;
        var ee = u(N), le = u(ee), ge = u(le);
        {
          var Y = (je) => {
            var ie = Tn("✓");
            y(je, ie);
          }, ue = (je) => {
            var ie = Tn("✕");
            y(je, ie);
          }, ye = (je) => {
            var ie = Tn("·");
            y(je, ie);
          }, Ee = (je) => {
            var ie = Tn(" ");
            y(je, ie);
          };
          K(ge, (je) => {
            n(ce).state === "done" ? je(Y) : n(ce).state === "failed" ? je(ue, 1) : n(ce).state === "running" ? je(ye, 2) : je(Ee, -1);
          });
        }
        var de = v(le, 2), fe = u(de), xe = v(de, 4), Ae = u(xe), Le = v(ee, 2);
        {
          var et = (je) => {
            var ie = Yf(), Ce = u(ie);
            L((Ie) => E(Ce, Ie), [() => n(ce).log.join(`
`)]), y(je, ie);
          };
          K(Le, (je) => {
            n(ce).log.length && je(et);
          });
        }
        L(() => {
          se = Re(N, 1, "step svelte-1xjbga", null, se, {
            on: n(ce).state === "running",
            bad: n(ce).state === "failed"
          }), E(fe, n(ce).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), E(Ae, n(ce).seconds === null ? "" : n(ce).seconds + "s");
        }), y(pe, N);
      });
      var z = v(D, 2);
      {
        var X = (pe) => {
          var ce = Wf(), N = ze(ce), se = u(N);
          L(() => E(se, n(r).error)), y(pe, ce);
        }, G = (pe) => {
          var ce = Gf();
          y(pe, ce);
        }, $ = (pe) => {
          var ce = Vf();
          y(pe, ce);
        };
        K(z, (pe) => {
          n(r)?.state === "failed" ? pe(X) : n(r)?.state === "done" ? pe(G, 1) : n(o) && pe($, 2);
        });
      }
      var he = v(z, 2);
      {
        var _e = (pe) => {
          var ce = Xf(), N = v(u(ce), 6), se = u(N);
          L(() => E(se, `python -m photolib.restore_state ${n(c) ?? ""}`)), y(pe, ce);
        };
        K(he, (pe) => {
          n(c) && pe(_e);
        });
      }
      L(() => E(ae, `${n(r)?.seconds ?? 0 ?? ""}s`)), Q("click", P, () => b(a, !1)), Q("click", C, () => b(a, !1)), y(T, I);
    };
    K(g, (T) => {
      n(a) && T(w);
    });
  }
  L(() => {
    h.disabled = n(o), E(m, n(o) ? "applying…" : "Apply to grid"), k.disabled = !n(r) || n(r).state === "idle";
  }), Q("click", h, d), Q("click", k, () => b(a, !0)), y(e, _), Ze();
}
at(["click"]);
var $f = /* @__PURE__ */ M('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), il = /* @__PURE__ */ M("<option> </option>"), ev = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), tv = /* @__PURE__ */ M('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), nv = /* @__PURE__ */ M('<div class="none muted svelte-bqi9ky"> </div>'), rv = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><!></div>');
function av(e, t) {
  Qe(t, !0);
  let r = re(t, "candidate", 3, null), a = re(t, "saving", 3, !1);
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
  }, o = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ B(() => r() ? l[r().column] ?? ["="] : ["="]), i = /* @__PURE__ */ B(() => !!r() && r().op !== "is null");
  function d(k, g) {
    const w = { ...r(), [k]: g };
    if (k === "column") {
      const T = l[g] ?? ["="];
      T.includes(w.op) || (w.op = T[0]), w.value = o.has(g) ? 0 : "";
    }
    k === "op" && g === "is null" && (w.value = null), k === "value" && o.has(w.column) && (w.value = Number(g) || 0), t.onedit(w);
  }
  var f = rv(), _ = u(f);
  {
    var p = (k) => {
      var g = $f(), w = u(g), T = u(w), I = v(w, 2), P = u(I);
      L(() => {
        E(T, `${t.screen.title ?? ""} does not save a rule.`), E(P, t.screen.blurb);
      }), y(k, g);
    }, h = (k) => {
      var g = tv(), w = ze(g), T = u(w);
      We(T, 21, () => s, Sn, (N, se) => {
        var ee = il(), le = u(ee), ge = {};
        L(() => {
          E(le, n(se)), ge !== (ge = n(se)) && (ee.value = (ee.__value = n(se)) ?? "");
        }), y(N, ee);
      });
      var I;
      $r(T);
      var P = v(T, 2);
      We(P, 21, () => n(c), Sn, (N, se) => {
        var ee = il(), le = u(ee), ge = {};
        L(() => {
          E(le, n(se)), ge !== (ge = n(se)) && (ee.value = (ee.__value = n(se)) ?? "");
        }), y(N, ee);
      });
      var q;
      $r(P);
      var U = v(P, 2);
      {
        var ne = (N) => {
          var se = ev();
          L(() => dr(se, r().value ?? "")), Q("input", se, (ee) => d("value", ee.currentTarget.value)), y(N, se);
        };
        K(U, (N) => {
          n(i) && N(ne);
        });
      }
      var ae = v(U, 2), C = u(ae);
      C.value = C.__value = "exclude";
      var j = v(C);
      j.value = j.__value = "include";
      var F;
      $r(ae);
      var D = v(ae, 2), z = u(D);
      z.value = z.__value = "end";
      var X = v(z);
      X.value = X.__value = "0";
      var G;
      $r(D);
      var $ = v(D, 2), he = u($), _e = v($, 2), pe = v(w, 2), ce = u(pe);
      L(
        (N, se) => {
          I !== (I = r().column) && (T.value = (T.__value = r().column) ?? "", Lr(T, r().column)), q !== (q = r().op) && (P.value = (P.__value = r().op) ?? "", Lr(P, r().op)), F !== (F = r().decision ?? "exclude") && (ae.value = (ae.__value = r().decision ?? "exclude") ?? "", Lr(ae, r().decision ?? "exclude")), G !== (G = N) && (D.value = (D.__value = N) ?? "", Lr(D, N)), $.disabled = a(), E(he, a() ? "saving…" : "Confirm"), E(ce, `${se ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => Ed(r())
        ]
      ), Q("change", T, (N) => d("column", N.currentTarget.value)), Q("change", P, (N) => d("op", N.currentTarget.value)), Q("change", ae, (N) => d("decision", N.currentTarget.value)), Q("change", D, (N) => d("at", N.currentTarget.value)), Q("click", $, function(...N) {
        t.onconfirm?.apply(this, N);
      }), Q("click", _e, function(...N) {
        t.onclear?.apply(this, N);
      }), y(k, g);
    }, m = (k) => {
      var g = nv(), w = u(g);
      L(() => E(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), y(k, g);
    };
    K(_, (k) => {
      t.screen.rule === !1 ? k(p) : r() ? k(h, 1) : k(m, -1);
    });
  }
  y(e, f), Ze();
}
at(["change", "input", "click"]);
var sv = /* @__PURE__ */ M('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), lv = /* @__PURE__ */ M('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ov = /* @__PURE__ */ M('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), iv = /* @__PURE__ */ M('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function cv(e, t) {
  Qe(t, !0);
  let r = re(t, "rules", 19, () => []), a = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var l = iv(), o = u(l), c = v(u(o)), i = u(c), d = v(o, 2);
  {
    var f = (m) => {
      var k = sv();
      y(m, k);
    };
    K(d, (m) => {
      r().length === 0 && m(f);
    });
  }
  var _ = v(d, 2);
  We(_, 19, r, (m) => m.id, (m, k, g) => {
    var w = lv();
    let T;
    var I = u(w), P = u(I), q = u(P), U = v(P, 2), ne = u(U), ae = v(U, 2), C = u(ae), j = v(I, 2), F = u(j), D = u(F), z = v(F, 2), X = u(z), G = v(z, 4), $ = v(G, 2), he = v($, 2);
    L(
      (_e, pe) => {
        T = Re(w, 1, "rule svelte-aof9c2", null, T, { exclude: n(k).decision === "exclude" }), E(q, n(g)), E(ne, n(k).predicate), E(C, n(k).decision), E(D, `${_e ?? ""} paths`), E(X, pe), G.disabled = s() || n(g) === 0, $.disabled = s() || n(g) === r().length - 1, he.disabled = s();
      },
      [
        () => Be(n(k).paths),
        () => At(n(k).bytes)
      ]
    ), Q("click", G, () => t.onmove(n(k), n(g) - 1)), Q("click", $, () => t.onmove(n(k), n(g) + 1)), Q("click", he, () => t.ondelete(n(k))), y(m, w);
  });
  var p = v(_, 2);
  {
    var h = (m) => {
      var k = ov(), g = v(u(k), 2), w = u(g), T = u(w), I = v(w, 2), P = u(I);
      L(
        (q, U) => {
          E(T, `${q ?? ""} paths`), E(P, U);
        },
        [
          () => Be(a().paths),
          () => At(a().bytes)
        ]
      ), y(m, k);
    };
    K(p, (m) => {
      a() && m(h);
    });
  }
  L(() => E(i, `${r().length ?? ""} rules · top-down, first match wins`)), y(e, l), Ze();
}
at(["click"]);
function bs(e) {
  return e.k ?? e.s;
}
function ea(e) {
  const t = e.m ?? [e];
  return {
    key: bs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function uv(e, t) {
  const r = new Map(t.map((l) => [l.key, l]));
  let a = !1;
  const s = e.map((l) => {
    const o = r.get(l.key);
    return o === void 0 || dv(l.ids, o.ids) ? l : (a = !0, o);
  });
  return a ? s : e;
}
function dv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function fv(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function cl(e, t, r) {
  if (!r) {
    const s = new Set(t.map((l) => l.key));
    return e.filter((l) => !s.has(l.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function vv(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function hv(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${xo(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function xo(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function pv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return hv(e) + `
` + r;
}
const ul = 2500, gv = 1, _v = 2, dl = 4, bv = 3e7, mv = 1.2, wv = 110, yv = 2200, kv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', xv = Math.max(...Object.values(wa).map((e) => e.steps.length)), kn = /* @__PURE__ */ new WeakMap();
function Sv(e) {
  return kn.get(e).photo.getBoundingClientRect();
}
function Ev(e) {
  const { cards: t } = kn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Mv(e, t, r) {
  const a = [], s = [], l = /* @__PURE__ */ new Map(), o = [], c = [];
  let i = 0, d = r.look ?? "plain", f = 0, _ = null, p = null, h = null, m = !1, k = !1, g = 0, w = 0, T = 0, I = r.onState || (() => {
  }), P = !0, q = 0, U = !1;
  function ne(A) {
    g <= 0 || (i = Ef(a, i, g, A, (O, V, te) => {
      s.push({ top: f, height: te, from: O, to: V }), f += te + nn;
    }, d), C());
  }
  function ae() {
    if (p === null || m || g <= 0 || i >= p) return 0;
    const A = s.length ? i / s.length : Math.max(1, g / ga), O = s.length ? f / s.length : ga + nn, V = Math.round((p - i) / A * O);
    return Math.max(0, Math.min(V, bv - f));
  }
  function C() {
    e.style.height = f + ae() + "px", t.style.top = Math.max(0, f - 1) + "px";
  }
  function j() {
    return window.scrollY - e.offsetTop;
  }
  function F() {
    const A = o.pop();
    if (A) return A;
    const O = document.createElement("div");
    O.className = "tile", O.tabIndex = -1;
    const V = document.createElement("div");
    V.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => O.classList.add("loaded")), te.addEventListener("error", () => O.classList.add("missing")), V.appendChild(te), O.appendChild(V), kn.set(O, { img: te, photo: V, cards: [], tally: null, asked: !1 }), r.extend && r.extend(O), O;
  }
  function D(A, O) {
    const V = kn.get(O);
    V.img.removeAttribute("src");
    for (const te of V.cards) te.firstChild.removeAttribute("src");
    V.asked = !1, O.classList.remove("loaded", "missing", "error", "found"), V.photo.style.backgroundImage = "", O.remove(), l.delete(A), o.push(O);
  }
  function z(A) {
    const O = kn.get(A);
    for (let V = 0; V < xv; V++) {
      const te = document.createElement("div");
      te.className = "print";
      const x = document.createElement("img");
      x.decoding = "async", x.draggable = !1, x.fetchPriority = "low", x.addEventListener("load", () => te.classList.add("in")), te.appendChild(x), A.insertBefore(te, A.firstChild), te.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(te);
    }
    O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.innerHTML = kv + "<span></span>", O.photo.appendChild(O.tally);
  }
  function X(A, O, V, te) {
    const x = kn.get(A), R = d === "plain" ? [] : Mf(O, wa[d].steps.length);
    A.classList.toggle("stacked", R.length > 0), R.length && !x.cards.length && z(A);
    const W = R.length ? Tf(d, R.length, V, te) : [];
    x.cards.forEach((oe, H) => {
      oe.classList.remove("in"), oe.hidden = H >= R.length, !oe.hidden && (oe.dataset.id = String(R[H].id), oe.dataset.src = "/t/" + R[H].s + ".webp", oe.style.setProperty("--rest", G(W[H].rest)), oe.style.setProperty("--open", G(W[H].open)));
    }), x.tally && (x.tally.hidden = !R.length, x.tally.lastChild.textContent = String(O.n));
  }
  const G = ({ y: A, s: O }) => `translateY(${A.toFixed(2)}px) scale(${O.toFixed(4)})`;
  let $ = 0;
  function he() {
    if (clearTimeout($), $ = 0, d === "plain" || !P) return;
    const A = window.innerHeight, O = j() - A / 2, V = aa(s, O, O + A * 2);
    if (V)
      for (let te = s[V[0]].from; te < s[V[1]].to; te++) {
        const x = kn.get(l.get(te));
        if (!(!x || x.asked)) {
          x.asked = !0;
          for (const R of x.cards) R.hidden || (R.firstChild.src = R.dataset.src);
        }
      }
  }
  let _e = 0, pe = 0;
  function ce() {
    const A = performance.now(), O = Math.abs(window.scrollY - _e) / Math.max(1, A - pe);
    _e = q = window.scrollY, pe = A, O < mv ? he() : (clearTimeout($), $ = setTimeout(he, wv));
  }
  function N(A, O, V, te, x, R) {
    let W = l.get(A);
    const oe = a[A];
    if (!W) {
      W = F(), W.dataset.index = String(A);
      const H = kn.get(W).img;
      X(W, oe, te, x), H.fetchPriority = R ? "high" : "low", H.src = "/t/" + oe.s + ".webp", c.push(A), r.fill && r.fill(W, oe), e.appendChild(W), l.set(A, W);
    }
    W.style.width = te + "px", W.style.height = x + "px", W.style.transform = "translate(" + O + "px," + V + "px)";
  }
  function se(A, O) {
    O.th && (O.url === void 0 && (O.url = r.thumbHash(O.th)), O.url && (kn.get(A).photo.style.backgroundImage = "url(" + O.url + ")"));
  }
  function ee() {
    T = 0;
    for (const A of c) {
      const O = l.get(A);
      O && !O.classList.contains("loaded") && se(O, a[A]);
    }
    c.length = 0;
  }
  function le(A, O) {
    for (const V of ko(A, a, g, d))
      N(V.index, V.x, A.top + V.dy, V.w, A.height - V.dy, O);
  }
  function ge() {
    if (!P) return;
    const A = window.innerHeight, O = j(), V = aa(s, O - A * gv, O + A * (1 + _v));
    if (!V) return;
    const te = s[V[0]].from, x = s[V[1]].to;
    for (const [R, W] of Array.from(l))
      (R < te || R >= x) && D(R, W);
    for (let R = V[0]; R <= V[1]; R++) {
      const W = s[R];
      le(W, W.top < O + A && W.top + W.height > O);
    }
    c.length && !T && (T = requestAnimationFrame(ee)), ce();
  }
  function Y() {
    return g <= 0 || !P ? !1 : f - (j() + window.innerHeight) < ul;
  }
  let ue = Promise.resolve();
  function ye() {
    return k || m || (k = !0, ue = de()), ue;
  }
  function Ee(A) {
    typeof A.stacks == "number" ? (p = A.stacks, h = typeof A.total == "number" ? A.total : null) : typeof A.total == "number" && (p = A.total);
  }
  async function de() {
    const A = w;
    I({ loading: !0, count: a.length, exhausted: m, total: p, tiles: h });
    try {
      do {
        const O = await r.fetchPage(_);
        if (A !== w) return;
        for (const V of O.photos) a.push(V);
        _ = O.next, m = _ === null, Ee(O), ne(m), ge(), I({ loading: !0, count: a.length, exhausted: m, total: p, tiles: h });
      } while (!m && Y());
    } catch (O) {
      A === w && I({ error: String(O) });
    } finally {
      A === w && (k = !1, I({ loading: !1, count: a.length, exhausted: m, total: p, tiles: h }));
    }
  }
  let fe = 0;
  function xe() {
    P && (q = window.scrollY, !fe && (fe = requestAnimationFrame(() => {
      fe = 0, ge(), ie && it(), Y() && ye();
    })));
  }
  function Ae(A) {
    const O = aa(s, j(), j() + window.innerHeight), V = [];
    if (O)
      for (const R of s.slice(O[0], O[1] + 1))
        for (let W = R.from; W < R.to; W++)
          V.push({ id: a[W].id, at: W, offset: R.top - j() });
    for (const [R, W] of Array.from(l)) D(R, W);
    s.length = 0, c.length = 0, i = 0, f = 0;
    let te = V[0];
    if (A) {
      A();
      const R = new Map(a.flatMap((oe, H) => (oe.m ?? [oe]).map((ve) => [ve.id, H]))), W = V.filter((oe) => R.has(oe.id)).map((oe) => ({ ...oe, at: R.get(oe.id), by: Math.abs(R.get(oe.id) - oe.at) }));
      te = W.reduce((oe, H) => H.by < oe.by ? H : oe, W[0]);
    }
    ne(m);
    const x = te && s.find((R) => R.to > te.at);
    x && window.scrollY > 0 && window.scrollTo(0, x.top + e.offsetTop - te.offset), ge(), Y() && ye();
  }
  async function Le() {
    const A = ++w;
    k = !0, I({ loading: !0 });
    const O = a.length, V = [];
    let te = null;
    try {
      do {
        const x = await r.fetchPage(te);
        if (A !== w) return;
        V.push(...x.photos), te = x.next, Ee(x);
      } while (te !== null && V.length < O);
      k = !1, _ = te, m = te === null, Ae(() => {
        a.length = 0;
        for (const x of V) a.push(x);
      });
    } catch (x) {
      A === w && I({ error: String(x) });
    } finally {
      A === w && (k = !1, I({ loading: !1, count: a.length, exhausted: m, total: p, tiles: h }));
    }
  }
  function et() {
    if (!P) return;
    const A = e.clientWidth;
    A === g || A <= 0 || (g = A, Ae());
  }
  let je = !1, ie = null, Ce = 0, Ie = null, Xe = !1;
  function tt(A, O) {
    const V = e.getBoundingClientRect();
    return { x: A - V.left, y: O - V.top };
  }
  function ft(A) {
    Ie || (Ie = document.createElement("div"), Ie.className = "marquee", e.appendChild(Ie)), Ie.hidden = !1, Ie.style.width = A.right - A.left + "px", Ie.style.height = A.bottom - A.top + "px", Ie.style.transform = "translate(" + A.left + "px," + A.top + "px)";
  }
  function it() {
    if (!ie) return;
    const { x: A, y: O } = tt(ie.cx, ie.cy);
    if (!ie.live) {
      if (Math.abs(A - ie.ax) < dl && Math.abs(O - ie.ay) < dl) return;
      ie.live = !0, r.sweepStart(ie.index === null ? null : a[ie.index], ie.index);
    }
    const V = {
      left: Math.min(ie.ax, A),
      right: Math.max(ie.ax, A),
      top: Math.min(ie.ay, O),
      bottom: Math.max(ie.ay, O)
    };
    ft(V), r.sweepMove(ol(s, a, g, V, d).map((te) => a[te]));
  }
  function kt(A) {
    if (Xe = !1, !je || A.button !== 0 || A.shiftKey) return;
    const { x: O, y: V } = tt(A.clientX, A.clientY), x = ol(s, a, g, { left: O, top: V, right: O, bottom: V }, d);
    ie = {
      ax: O,
      ay: V,
      cx: A.clientX,
      cy: A.clientY,
      index: x.length ? x[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ht), window.addEventListener("pointerup", $e), window.addEventListener("pointercancel", $e);
  }
  function ht(A) {
    ie && (ie.cx = A.clientX, ie.cy = A.clientY, !Ce && (Ce = requestAnimationFrame(() => {
      Ce = 0, it();
    })));
  }
  function $e(A) {
    if (!ie) return;
    window.removeEventListener("pointermove", ht), window.removeEventListener("pointerup", $e), window.removeEventListener("pointercancel", $e), cancelAnimationFrame(Ce), Ce = 0, ie.cx = A.clientX, ie.cy = A.clientY, it();
    const O = ie.live;
    ie = null, Ie && (Ie.hidden = !0), O && (Xe = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", kt);
  function ct(A) {
    if (Xe) {
      Xe = !1;
      return;
    }
    const O = A.target.closest(".tile");
    if (!O || !e.contains(O)) return;
    const V = Number(O.dataset.index), te = a[V];
    te && r.activate && r.activate(te, A, O, V);
  }
  e.addEventListener("click", ct);
  function nt(A) {
    const O = A.target.closest(".tile");
    if (!O || !r.menu) return;
    const V = Number(O.dataset.index);
    a[V] && r.menu(a[V], A, O, V);
  }
  e.addEventListener("contextmenu", nt), window.addEventListener("scroll", xe, { passive: !0 });
  let be = 0;
  const Pe = new ResizeObserver(() => {
    clearTimeout(be), be = setTimeout(et, 100);
  });
  Pe.observe(e);
  const Ke = new IntersectionObserver(
    (A) => {
      P && A.some((O) => O.isIntersecting) && ye();
    },
    { rootMargin: "0px 0px " + ul + "px 0px" }
  );
  return Ke.observe(t), g = e.clientWidth, ye(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      w++, k = !1;
      for (const [A, O] of Array.from(l)) D(A, O);
      a.length = 0, s.length = 0, c.length = 0, i = 0, f = 0, _ = null, p = null, h = null, m = !1, e.style.height = "0px", window.scrollTo(0, 0), ye();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(A) {
      const O = typeof A == "number" ? A : null;
      O !== p && (p = O, C(), I({ total: p }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [A, O] of l) r.fill(O, a[A]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(A) {
      A !== d && (d = A, g = e.clientWidth, Ae());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(A) {
      A !== P && (P = A, clearTimeout($), A && (window.scrollTo(0, q), et(), ge(), U ? this.refresh() : Y() && ye()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return U = !P, U ? Promise.resolve() : (ue = Le(), ue);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(A) {
      return { item: a[A], tile: l.get(A) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(A) {
      const O = (te) => te.id === A || te.m?.some((x) => x.id === A);
      let V = 0;
      for (; ; ) {
        for (; V < a.length; V++) if (O(a[V])) return V;
        if (m) return -1;
        const te = a.length;
        if (await ye(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(A) {
      const O = l.get(A);
      O && (O.classList.add("found"), setTimeout(() => O.classList.remove("found"), yv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(A) {
      for (; A >= i && !m; ) {
        const x = i;
        if (await ye(), i === x) break;
      }
      const O = s.find((x) => x.to > A);
      if (!O) return null;
      const V = Math.max(0, (window.innerHeight - O.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + O.top - V)), ge();
      const te = l.get(A);
      return te ? { item: a[A], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(A) {
      l.get(A)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(A) {
      je = A;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(A, O) {
      return a.slice(Math.min(A, O), Math.max(A, O) + 1);
    },
    destroy() {
      w++, e.removeEventListener("click", ct), e.removeEventListener("contextmenu", nt), clearTimeout($), e.removeEventListener("pointerdown", kt), window.removeEventListener("pointermove", ht), window.removeEventListener("pointerup", $e), window.removeEventListener("pointercancel", $e), window.removeEventListener("scroll", xe), Pe.disconnect(), Ke.disconnect(), clearTimeout(be), cancelAnimationFrame(T), cancelAnimationFrame(Ce), Ie?.remove();
    }
  };
}
var Tv = /* @__PURE__ */ M('<main><div class="sentinel"></div></main>');
function fl(e, t) {
  Qe(t, !0);
  let r = re(t, "key", 3, ""), a = re(t, "total", 3, null), s = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), o = re(t, "active", 3, !0), c = re(t, "excludedDirs", 19, () => []), i = re(t, "selecting", 3, !1), d = re(t, "selectedKeys", 19, () => []), f = re(t, "onActivate", 3, () => {
  }), _ = re(t, "onMenu", 3, null), p = re(t, "onOverride", 3, async () => null), h = re(t, "onExcludeFolder", 3, () => {
  }), m = re(t, "onState", 3, () => {
  }), k = re(t, "onSweepStart", 3, () => {
  }), g = re(t, "onSweepMove", 3, () => {
  }), w = re(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), P = null, q = "";
  const U = /* @__PURE__ */ B(() => new Set(d())), ne = { null: "exclude", exclude: "include", include: "clear" };
  function ae(Y) {
    const ue = Y.toLowerCase().startsWith(xr.toLowerCase()) ? Y.slice(xr.length + 1) : Y;
    return ue.length > 64 ? "…" + ue.slice(-64) : ue;
  }
  function C(Y) {
    const ue = document.createElement("div");
    ue.className = "tile-path", Y.appendChild(ue);
    const ye = document.createElement("button");
    ye.className = "chip", ye.type = "button", Y.appendChild(ye);
    const Ee = document.createElement("button");
    Ee.className = "dirchip", Ee.type = "button", Ee.textContent = "dir", Y.appendChild(Ee);
  }
  function j(Y, ue) {
    const ye = Y.querySelector(".tile-path");
    ye && (ye.textContent = ue.p ? ae(ue.p) : "");
    const Ee = Y.querySelector(".dirchip");
    if (Ee) {
      const fe = bo(ue.p ?? ""), xe = fe !== "" && gs(c(), fe);
      Ee.hidden = fe === "", Ee.disabled = xe, Ee.dataset.state = xe ? "exclude" : "none", Ee.title = xe ? `already excluded: ${fe}` : `exclude everything under ${fe}, subfolders included — one exclude rule at the end of the order`;
    }
    const de = Y.querySelector(".chip");
    de && (de.dataset.state = ue.o || "none", de.textContent = ue.o === "exclude" ? "drop" : ue.o === "include" ? "keep" : "·", de.title = ue.o === "exclude" ? "overridden: excluded — click to keep" : ue.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function F(Y) {
    const ue = document.createElement("span");
    ue.className = "tick", Y.appendChild(ue);
  }
  function D(Y, ue) {
    Y.dataset.selected = n(U).has(bs(ue)) ? "on" : "off";
  }
  $t(() => (P = Mv(n(T), n(I), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: fo,
    extend: s() ? C : F,
    fill: s() ? j : D,
    look: It(() => l()),
    menu: _() ? (Y, ue, ye, Ee) => {
      ue.preventDefault(), _()(Y, ye, Ee, ue.clientX, ue.clientY);
    } : null,
    onState: (Y) => m()(Y),
    sweepStart: (Y, ue) => k()(Y, ue),
    sweepMove: (Y) => g()(Y),
    sweepEnd: () => w()(),
    activate: async (Y, ue, ye, Ee) => {
      if (ue.target.closest(".dirchip")) {
        h()(Y);
        return;
      }
      if (!ue.target.closest(".chip")) {
        f()(Y, ye, Ee, ue.shiftKey);
        return;
      }
      const de = ne[Y.o ?? "null"];
      Y.o = await p()(Y, de), j(ye, Y);
    }
  }), q = r(), P.setSweeping(i()), P.setActive(o()), () => P?.destroy())), mt(() => {
    P?.setSweeping(i());
  }), mt(() => {
    const Y = r(), ue = a(), ye = o(), Ee = l();
    P && (P.setActive(ye), ye && (P.setLook(Ee), Y !== q && (q = Y, P.reset()), ue !== null && P.setTotal(ue)));
  });
  function z(Y) {
    return P?.walkTo(Y);
  }
  function X() {
    return P?.refresh();
  }
  function G(Y) {
    return P?.at(Y);
  }
  function $(Y) {
    P?.focus(Y);
  }
  async function he(Y) {
    return await P?.indexOf(Y) ?? -1;
  }
  function _e(Y) {
    P?.flash(Y);
  }
  function pe(Y, ue) {
    return P?.itemsBetween(Y, ue) ?? [];
  }
  let ce = "";
  mt(() => {
    const Y = c().join(`
`);
    !P || Y === ce || (ce = Y, P.refill());
  });
  let N = null;
  mt(() => {
    const Y = d();
    !P || Y === N || (N = Y, P.refill());
  });
  var se = {
    walkTo: z,
    refresh: X,
    tileAt: G,
    focusTile: $,
    indexOf: he,
    flash: _e,
    itemsBetween: pe
  }, ee = Tv();
  let le;
  var ge = u(ee);
  return bn(ge, (Y) => b(I, Y), () => n(I)), bn(ee, (Y) => b(T, Y), () => n(T)), L(() => {
    le = Re(ee, 1, "canvas", null, le, { selecting: i(), framed: l() === "framed" }), Se(ee, "hidden", !o());
  }), y(e, ee), Ze(se);
}
var Av = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Pv = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Rv = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Cv = /* @__PURE__ */ M('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), jv = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Ov = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nv = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Lv(e, t) {
  Qe(t, !0);
  let r = re(t, "rows", 19, () => []), a = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), l = re(t, "picked", 3, null), o = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function i(k) {
    return t.screen.label ? t.screen.label(k) : k.key;
  }
  const d = /* @__PURE__ */ B(() => new Map(r().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : mo(a(), t.screen.toRule(k, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var p = An(), h = ze(p);
  {
    var m = (k) => {
      var g = Nv(), w = u(g), T = u(w), I = u(T);
      {
        var P = (j) => {
          var F = Av();
          y(j, F);
        };
        K(I, (j) => {
          n(c) && j(P);
        });
      }
      var q = v(I), U = u(q), ne = v(q, 3);
      {
        var ae = (j) => {
          var F = Pv(), D = u(F);
          L(() => E(D, t.screen.heading[1])), y(j, F);
        };
        K(ne, (j) => {
          t.screen.heading[1] && j(ae);
        });
      }
      var C = v(w);
      We(C, 23, r, (j) => j.key, (j, F, D) => {
        const z = /* @__PURE__ */ B(() => n(d).get(n(F).key));
        var X = Ov();
        let G;
        var $ = u(X);
        {
          var he = (fe) => {
            const xe = /* @__PURE__ */ B(() => o().has(n(F).key));
            var Ae = Rv(), Le = u(Ae);
            let et;
            var je = u(Le);
            L(
              (ie) => {
                et = Re(Le, 1, "tick svelte-1v3p82v", null, et, { on: n(xe) }), Se(Le, "aria-checked", n(xe)), Se(Le, "aria-label", `select ${ie ?? ""}`), E(je, n(xe) ? "✓" : "");
              },
              [() => i(n(F))]
            ), Q("click", Le, (ie) => {
              ie.stopPropagation(), t.oncheck(n(F), n(D), ie.shiftKey);
            }), y(fe, Ae);
          };
          K($, (fe) => {
            n(c) && fe(he);
          });
        }
        var _e = v($), pe = u(_e);
        let ce;
        var N = u(pe), se = v(pe), ee = v(se);
        {
          var le = (fe) => {
            var xe = Cv();
            y(fe, xe);
          };
          K(ee, (fe) => {
            n(F).scope === "whole inventory" && fe(le);
          });
        }
        var ge = v(_e), Y = u(ge), ue = v(ge), ye = u(ue), Ee = v(ue);
        {
          var de = (fe) => {
            var xe = jv(), Ae = u(xe);
            L(() => E(Ae, n(F).detail ?? "")), y(fe, xe);
          };
          K(Ee, (fe) => {
            t.screen.heading[1] && fe(de);
          });
        }
        L(
          (fe, xe, Ae) => {
            G = Re(X, 1, "svelte-1v3p82v", null, G, {
              picked: l() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), ce = Re(pe, 1, "mark svelte-1v3p82v", null, ce, {
              exclude: n(z) === "exclude",
              include: n(z) === "include"
            }), Se(pe, "title", _[n(z)] ?? ""), E(N, f[n(z)] ?? ""), E(se, `${fe ?? ""} `), E(Y, xe), E(ye, Ae);
          },
          [
            () => i(n(F)),
            () => Be(n(F).paths),
            () => At(n(F).bytes)
          ]
        ), Q("click", X, () => t.onpick(n(F))), y(j, X);
      }), L(() => E(U, t.screen.heading[0] ?? "")), y(k, g);
    };
    K(h, (k) => {
      r().length && k(m);
    });
  }
  y(e, p), Ze();
}
at(["click"]);
var Iv = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"> </button>'), zv = /* @__PURE__ */ M('<span class="twisty leaf svelte-pucy57">·</span>'), Fv = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Dv = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), qv = /* @__PURE__ */ M('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Bv = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Hv = /* @__PURE__ */ M('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Kv = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Yv = /* @__PURE__ */ M('<div class="tree svelte-pucy57"></div>');
function Uv(e, t) {
  Qe(t, !0);
  let r = re(t, "version", 3, 0), a = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), l = re(t, "busy", 3, !1), o = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(i, new Set(n(i)).add(g), !0);
    const w = await t.onload(g), T = new Map(n(o)), I = new Set(n(d));
    w ? (T.set(g, w), I.delete(g)) : I.add(g), b(o, T, !0), b(d, I, !0), b(i, new Set([...n(i)].filter((P) => P !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      b(c, new Set([...n(c)].filter((w) => w !== g)), !0);
      return;
    }
    b(c, new Set(n(c)).add(g), !0), n(o).has(g) || f(g);
  }
  let p = -1;
  mt(() => {
    const g = r();
    if (g !== p) {
      p = g, n(c).has(t.root) || b(c, new Set(n(c)).add(t.root), !0);
      for (const w of n(c)) f(w);
    }
  });
  const h = /* @__PURE__ */ B(() => {
    const g = [], w = (q, U, ne, ae, C, j) => {
      const F = n(o).get(q), D = n(c).has(q);
      if (g.push({
        key: q,
        name: U,
        depth: ne,
        paths: ae,
        bytes: C,
        deeper: j,
        expanded: D,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(i).has(q),
        failed: n(d).has(q),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: gs(a(), q)
      }), !(!D || !F))
        for (const z of F.children)
          w(z.path, z.name, ne + 1, z.paths, z.bytes, z.deeper);
    }, T = n(o).get(t.root), I = T ? T.children.reduce((q, U) => q + U.paths, 0) + T.here.paths : 0, P = T ? T.children.reduce((q, U) => q + U.bytes, 0) + T.here.bytes : 0;
    return w(t.root, t.root, 0, I, P, !0), g;
  }), m = 8;
  var k = Yv();
  We(k, 21, () => n(h), (g) => g.key, (g, w) => {
    var T = Kv(), I = ze(T);
    let P;
    var q = u(I);
    let U;
    var ne = v(q, 2);
    {
      var ae = (ee) => {
        var le = Iv(), ge = u(le);
        L(() => {
          Se(le, "aria-expanded", n(w).expanded), Se(le, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), Se(le, "title", n(w).expanded ? "collapse" : "expand"), E(ge, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), Q("click", le, () => _(n(w).key)), y(ee, le);
      }, C = (ee) => {
        var le = zv();
        y(ee, le);
      };
      K(ne, (ee) => {
        n(w).deeper ? ee(ae) : ee(C, -1);
      });
    }
    var j = v(ne, 2);
    {
      var F = (ee) => {
        var le = Fv(), ge = u(le);
        L(() => E(ge, n(w).key)), y(ee, le);
      }, D = (ee) => {
        var le = Dv(), ge = u(le);
        L(() => {
          Se(le, "title", `Show every kept file under ${n(w).key ?? ""}`), E(ge, n(w).name);
        }), Q("click", le, () => t.onpick(n(w))), y(ee, le);
      };
      K(j, (ee) => {
        n(w).depth === 0 ? ee(F) : ee(D, -1);
      });
    }
    var z = v(j, 2), X = u(z), G = v(z, 2), $ = u(G), he = v(G, 2), _e = v(I, 2);
    {
      var pe = (ee) => {
        var le = qv();
        let ge;
        L((Y) => ge = gt(le, "", ge, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(ee, le);
      }, ce = (ee) => {
        var le = Bv();
        let ge;
        var Y = u(le);
        L(
          (ue, ye, Ee) => {
            ge = gt(le, "", ge, ue), E(Y, `${ye ?? ""} directly here · ${Ee ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
            }),
            () => Be(n(w).here.paths),
            () => At(n(w).here.bytes)
          ]
        ), y(ee, le);
      };
      K(_e, (ee) => {
        n(w).expanded && n(w).failed ? ee(pe) : n(w).expanded && n(w).here && n(w).here.paths > 0 && ee(ce, 1);
      });
    }
    var N = v(_e, 2);
    {
      var se = (ee) => {
        var le = Hv();
        let ge;
        L((Y) => ge = gt(le, "", ge, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(ee, le);
      };
      K(N, (ee) => {
        n(w).truncated && ee(se);
      });
    }
    L(
      (ee, le, ge) => {
        P = Re(I, 1, "row svelte-pucy57", null, P, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), U = gt(q, "", U, ee), E(X, le), E($, ge), he.disabled = l() || n(w).excluded || n(w).depth === 0, Se(he, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, m) * 11}px` }),
        () => Be(n(w).paths),
        () => At(n(w).bytes)
      ]
    ), Q("click", he, () => t.onexclude(n(w))), y(g, T);
  }), y(e, k), Ze();
}
at(["click"]);
var Wv = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Gv = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Vv = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Xv = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Jv = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Qv = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Zv = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), $v = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function eh(e, t) {
  Qe(t, !0);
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
  let c = /* @__PURE__ */ J(Je(eu())), i = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), f = /* @__PURE__ */ J(Je(po())), _ = /* @__PURE__ */ J(Je(window.innerWidth));
  const p = (D) => n(f) === "light" ? D.light : D.dark, h = (D) => D in Wn ? Wn : Mn, m = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, k = /* @__PURE__ */ B(() => JSON.stringify(n(c), null, 2));
  $t(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        b(c, Ca(JSON.parse(D)), !0);
        return;
      } catch {
      }
    ps();
  });
  function g(D) {
    b(c, Ca({ ...n(c), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function w(D) {
    b(c, Ca(D), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function T(D) {
    g({ [D]: h(D)[D] });
  }
  function I() {
    b(f, go(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(k)), b(d, !0);
  }
  var q = $v();
  let U;
  var ne = u(q), ae = v(u(ne), 4), C = u(ae), j = v(ne, 2);
  {
    var F = (D) => {
      var z = Zv();
      {
        const Le = (je, ie = fn, Ce = fn, Ie = fn) => {
          var Xe = Wv();
          let tt;
          L(() => {
            tt = Re(Xe, 1, "undo svelte-1hh0fwb", null, tt, { idle: !Ce() }), Se(Xe, "aria-label", `Reset ${ie() ?? ""}`);
          }), Q("click", Xe, function(...ft) {
            Ie()?.apply(this, ft);
          }), y(je, Xe);
        };
        var X = v(u(z), 2);
        We(X, 17, () => a, Sn, (je, ie) => {
          var Ce = Vv(), Ie = u(Ce), Xe = u(Ie), tt = v(Ie, 2), ft = u(tt), it = v(tt, 2);
          We(it, 17, () => n(ie).rows, Sn, (kt, ht) => {
            var $e = /* @__PURE__ */ B(() => gr(n(ht), 5));
            let ct = () => n($e)[0], nt = () => n($e)[1], be = () => n($e)[2], Pe = () => n($e)[3], Ke = () => n($e)[4];
            const A = /* @__PURE__ */ B(() => n(c)[ct()] !== h(ct())[ct()]), O = /* @__PURE__ */ B(() => typeof Pe() == "function" ? Pe()(n(_)) : Pe());
            var V = Gv();
            let te;
            var x = u(V), R = u(x), W = v(x, 2), oe = v(W, 2), H = v(oe, 2);
            Le(H, nt, () => n(A), () => () => T(ct())), L(() => {
              te = Re(V, 1, "row svelte-1hh0fwb", null, te, { moved: n(A) }), E(R, nt()), Se(W, "min", be()), Se(W, "max", n(O)), Se(W, "step", Ke()), Se(W, "aria-label", nt()), dr(W, n(c)[ct()]), Se(oe, "min", be()), Se(oe, "max", n(O)), Se(oe, "step", Ke()), Se(oe, "aria-label", `${nt() ?? ""} value`), dr(oe, n(c)[ct()]);
            }), Q("input", W, (ve) => g({ [ct()]: Number(ve.currentTarget.value) })), Q("input", oe, (ve) => g({ [ct()]: Number(ve.currentTarget.value) })), y(kt, V);
          }), L(() => {
            E(Xe, n(ie).title), E(ft, n(ie).note);
          }), y(je, Ce);
        });
        var G = v(X, 2), $ = u(G), he = v(G, 2), _e = u(he), pe = v(he, 2);
        We(pe, 17, () => $c, Sn, (je, ie) => {
          const Ce = /* @__PURE__ */ B(() => p(n(ie))), Ie = /* @__PURE__ */ B(() => n(c)[n(Ce)]), Xe = /* @__PURE__ */ B(() => n(ie).base[n(Ce)]);
          var tt = Jv(), ft = u(tt), it = u(ft), kt = v(it), ht = u(kt), $e = v(ft, 2), ct = u($e), nt = v($e, 2);
          We(nt, 17, () => l, Sn, (A, O) => {
            var V = /* @__PURE__ */ B(() => gr(n(O), 3));
            let te = () => n(V)[0], x = () => n(V)[1], R = () => n(V)[2];
            const W = /* @__PURE__ */ B(() => n(Ie)[te()] !== n(Xe)[te()]);
            var oe = Xv();
            let H;
            var ve = u(oe), me = u(ve), we = v(ve, 2), Me = v(we, 2), Oe = v(Me, 2);
            Le(Oe, x, () => n(W), () => () => g({
              [n(Ce)]: { ...n(Ie), [te()]: n(Xe)[te()] }
            })), L(() => {
              H = Re(oe, 1, "row svelte-1hh0fwb", null, H, { moved: n(W) }), E(me, x()), Se(we, "max", R()), Se(we, "step", R() === 1 ? 0.01 : 1), Se(we, "aria-label", `${n(f) ?? ""} ${s[n(ie).dark].title ?? ""} ${x() ?? ""}`), dr(we, n(Ie)[te()]), Se(Me, "max", R()), Se(Me, "step", R() === 1 ? 0.01 : 1), Se(Me, "aria-label", `${n(f) ?? ""} ${s[n(ie).dark].title ?? ""} ${x() ?? ""} value`), dr(Me, n(Ie)[te()]);
            }), Q("input", we, (De) => g({
              [n(Ce)]: {
                ...n(Ie),
                [te()]: Number(De.currentTarget.value)
              }
            })), Q("input", Me, (De) => g({
              [n(Ce)]: {
                ...n(Ie),
                [te()]: Number(De.currentTarget.value)
              }
            })), y(A, oe);
          });
          var be = v(nt, 2);
          let Pe;
          var Ke = u(be);
          L(
            (A, O) => {
              E(it, `${s[n(ie).dark].title ?? ""} `), E(ht, n(f)), E(ct, s[n(ie).dark].note), Pe = gt(be, "", Pe, A), E(Ke, O);
            },
            [
              () => ({ background: m(n(Ie)) }),
              () => m(n(Ie))
            ]
          ), y(je, tt);
        });
        var ce = v(pe, 2), N = v(u(ce), 4);
        let et;
        var se = u(N), ee = u(se), le = v(se, 2);
        Le(le, () => "Blur at the edge", () => n(c).blurEdge !== Wn.blurEdge, () => () => T("blurEdge"));
        var ge = v(ce, 2), Y = v(u(ge), 4);
        We(Y, 21, () => o, Sn, (je, ie) => {
          var Ce = /* @__PURE__ */ B(() => gr(n(ie), 2));
          let Ie = () => n(Ce)[0], Xe = () => n(Ce)[1];
          var tt = Qv(), ft = u(tt), it = u(ft), kt = v(ft);
          L(() => {
            E(it, Ie()), E(kt, ` — ${Xe() ?? ""}`);
          }), y(je, tt);
        });
        var ue = v(ge, 2), ye = v(u(ue), 4), Ee = u(ye), de = v(Ee, 2), fe = v(de, 2), xe = u(fe), Ae = v(ye, 2);
        L(() => {
          E($, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), E(_e, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), et = Re(N, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Wn.blurEdge }), Ic(ee, n(c).blurEdge), E(xe, n(d) ? "Copied" : "Copy"), dr(Ae, n(k));
        }), Q("click", he, I), Q("change", ee, (je) => g({ blurEdge: je.currentTarget.checked })), Q("click", Ee, () => w(Mn)), Q("click", de, () => w(Wn)), Q("click", fe, P);
      }
      y(D, z);
    };
    K(j, (D) => {
      n(i) && D(F);
    });
  }
  L(() => {
    U = Re(q, 1, "tuner svelte-1hh0fwb", null, U, { folded: !n(i) }), Se(ae, "title", n(i) ? "Fold away" : "Open"), E(C, n(i) ? "–" : "+");
  }), no("innerWidth", (D) => b(_, D, !0)), Q("click", ae, () => b(i, !n(i))), y(e, q), Ze();
}
at(["click", "input", "change"]);
function za(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var th = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), nh = /* @__PURE__ */ M('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), rh = /* @__PURE__ */ M('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), ah = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">loading…</div>'), sh = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), lh = /* @__PURE__ */ M('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), oh = /* @__PURE__ */ M('<p class="blurb"> </p>'), ih = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), ch = /* @__PURE__ */ M('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), uh = /* @__PURE__ */ M('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), dh = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), fh = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), vh = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), hh = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), ph = /* @__PURE__ */ M("<div> </div>"), gh = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function _h(e, t) {
  Qe(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), o = /* @__PURE__ */ J(Je([])), c = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), T = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), I = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(0), q = /* @__PURE__ */ J(null), U = /* @__PURE__ */ J(Je({})), ne = /* @__PURE__ */ J("newest"), ae = /* @__PURE__ */ J(Je(Gd())), C = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const X = /* @__PURE__ */ B(() => n(F) ? n(D) : n(j)), G = /* @__PURE__ */ B(() => n(F) ? n(z) : n(T));
  let $ = /* @__PURE__ */ J(null), he = /* @__PURE__ */ J(!1), _e = /* @__PURE__ */ J(Je([])), pe = /* @__PURE__ */ J(null), ce = null;
  const N = /* @__PURE__ */ B(() => nl[n(s)]), se = /* @__PURE__ */ B(() => n(N).table !== !1), ee = /* @__PURE__ */ B(() => n(se) || n(N).tree === !0), le = /* @__PURE__ */ B(() => n(N).sheet !== !1 && (n(i) !== null || !n(ee))), ge = /* @__PURE__ */ B(() => ({
    sort: n(ne),
    ...sl(n(ae)),
    ...Object.fromEntries(Object.entries(n(U)).filter(([, S]) => S.length > 0))
  })), Y = /* @__PURE__ */ B(() => n(U).kind?.length ? { kind: n(U).kind } : {}), ue = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...sl(n(ae)),
    ...n(Y)
  })), ye = /* @__PURE__ */ B(() => n(ae).on ? n(ae).look : "plain"), Ee = /* @__PURE__ */ B(() => n(_e).map((S) => S.key)), de = /* @__PURE__ */ B(() => vv(n(_e))), fe = /* @__PURE__ */ B(() => xo(n(ae)));
  mt(() => {
    n(fe), It(() => {
      b(_e, [], !0);
    });
  }), mt(() => {
    n(ge), It(() => {
      b(pe, null);
    });
  });
  const xe = /* @__PURE__ */ B(() => n(a) === "grid" ? `grid:${JSON.stringify(n(ge))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), Ae = /* @__PURE__ */ B(() => n(N).rule === !1 || n(d).size === 0 ? [] : n(o).filter((S) => n(d).has(S.key)).map((S) => n(N).toRule(S, n(l))).filter((S) => S && mo(n(_)?.rules ?? [], S) !== "exclude")), Le = /* @__PURE__ */ B(() => (n(_)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), et = Hc();
  function je(S) {
    b(I, String(S), !0);
  }
  async function ie(S) {
    try {
      return b(I, null), await S();
    } catch (Z) {
      return je(Z), null;
    }
  }
  const Ce = Kc(
    () => {
      b(k, !0), ie(async () => {
        const S = n(i)?.at === "end" || n(i)?.at === void 0 ? void 0 : 0, { stale: Z, value: ke } = await et(() => ot.counts(n(i), S));
        Z || b(_, ke, !0);
      }).finally(() => {
        b(k, !1);
      });
    },
    220
  );
  async function Ie() {
    b(p, "loading");
    const S = await ie(() => ot.files());
    b(p, S, !0), b(m, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Xe(S = !1) {
    if (n(a) !== "triage" || !n(se)) {
      b(o, [], !0);
      return;
    }
    b(w, !0);
    const Z = n(N).name === "source_folder" && n(l) ? { root: n(l) } : {};
    S && (Z.live = "1");
    const ke = await ie(() => ot.screen(n(N).name, Z));
    b(o, ke?.rows ?? [], !0), b(w, !1);
  }
  let tt = !1;
  mt(() => {
    n(s), n(a), It(() => {
      b(c, null), b(i, null), b(l, null), ht(), n(a) === "triage" && (Xe(), Ce.now(), tt || (tt = !0, Ie()));
    });
  }), mt(() => {
    n(l), It(() => {
      n(a) === "triage" && (ht(), Xe());
    });
  }), $t(() => {
    ie(async () => {
      b(q, await ot.facets(), !0);
    });
  }), mt(() => {
    if (!n(q)) return;
    const S = n(q).stacking?.levels ?? [];
    It(() => {
      const Z = Vd(n(ae), S);
      Z !== n(ae) && b(ae, al(Z), !0);
    });
  });
  function ft(S, Z) {
    b(U, { ...n(U), [S]: Z }, !0);
  }
  function it(S) {
    if (n(N).sheet !== !1) {
      if (n(N).drill && !n(l)) {
        b(c, S.key, !0), b(
          i,
          {
            ...n(N).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(l, S.key, !0);
        return;
      }
      b(c, S.key, !0), b(
        i,
        {
          ...n(N).toRule(S, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ce();
    }
  }
  function kt(S, Z, ke) {
    const rt = new Set(n(d)), st = !rt.has(S.key), Nt = ke && n(f) !== null ? n(o).findIndex((_t) => _t.key === n(f)) : -1, [pt, St] = Nt < 0 ? [Z, Z] : Nt < Z ? [Nt, Z] : [Z, Nt];
    for (let _t = pt; _t <= St; _t++)
      st ? rt.add(n(o)[_t].key) : rt.delete(n(o)[_t].key);
    b(d, rt, !0), b(f, S.key, !0);
  }
  function ht() {
    b(d, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function $e(S) {
    b(i, S, !0), b(
      c,
      null
      // it no longer corresponds to a row
    ), Ce();
  }
  function ct(S = !1) {
    b(i, null), b(c, null), S && b(l, null), Ce.now();
  }
  async function nt() {
    b(
      m,
      !0
      // the distinct-content number now says so on its face
    ), Zi(P), await Xe(), Ce.now();
  }
  async function be() {
    if (!n(i)) return;
    b(g, !0);
    const S = n(i).at === "end" ? void 0 : 0, Z = await ie(() => ot.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      },
      S
    ));
    b(g, !1), Z && (b(i, null), b(c, null), await nt());
  }
  async function Pe() {
    const S = n(Ae);
    if (!S.length) {
      ht();
      return;
    }
    b(g, !0);
    for (const Z of S)
      if (!await ie(() => ot.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      }))) break;
    b(g, !1), ht(), b(i, null), b(c, null), await nt();
  }
  async function Ke(S) {
    if (!S || gs(n(Le), S)) return;
    b(g, !0);
    const Z = await ie(() => ot.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${n(N).id} ${n(N).title}`
    }));
    b(g, !1), Z && await nt();
  }
  const A = (S) => Ke(bo(S.p ?? "")), O = (S) => Ke(S.key);
  async function V(S) {
    b(g, !0), await ie(() => ot.deleteRule(S.id)), b(g, !1), await nt();
  }
  async function te(S, Z) {
    b(g, !0), await ie(() => ot.moveRule(S.id, Z)), b(g, !1), await nt();
  }
  async function x() {
    await ie(async () => {
      b(q, await ot.facets(), !0);
    });
  }
  async function R(S, Z) {
    const ke = await ie(() => ot.override(S.s, Z));
    return ke ? (b(m, !0), Ce(), ke.decision) : S.o ?? null;
  }
  async function W(S) {
    if (n(a) !== "grid") return ot.page(n(i), S);
    const Z = n(xe), ke = await ot.photos({ limit: 500, ...n(ge), ...S || {} });
    return n(_e).length && Z === n(xe) && b(_e, uv(n(_e), ke.photos.map(ea)), !0), ke;
  }
  const oe = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function H(S, Z, ke, rt = !1) {
    if (n(a) === "grid") {
      if (n(he) && !n(F)) {
        if (rt && n(pe) !== null) {
          const st = n(j)?.itemsBetween(n(pe), ke) ?? [];
          b(_e, cl(n(_e), st.map(ea), !me(S)), !0);
        } else
          b(_e, fv(n(_e), ea(S)), !0);
        b(pe, ke, !0);
        return;
      }
      ve(S, Z, ke);
      return;
    }
    ie(() => ot.revealOrigin(S.id));
  }
  function ve(S, Z, ke) {
    b(
      C,
      {
        name: S.k ?? null,
        frames: oe(S),
        cover: S.id,
        origin: Z && Sv(Z),
        prints: Z ? Ev(Z) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const me = (S) => n(_e).some((Z) => Z.key === bs(S));
  function we(S, Z) {
    ce = {
      from: n(_e),
      adding: S === null || !me(S)
    }, Z !== null && b(pe, Z, !0);
  }
  function Me(S) {
    b(_e, cl(ce.from, S.map(ea), ce.adding), !0);
  }
  function Oe() {
    ce = null;
  }
  function De() {
    b(_e, [], !0), b(pe, null);
  }
  const Ye = /* @__PURE__ */ B(() => n(C) !== null && za(n(C).at, -1, n(G).count, n(G).exhausted) !== null), Te = /* @__PURE__ */ B(() => n(C) !== null && za(n(C).at, 1, n(G).count, n(G).exhausted) !== null), Ne = 120;
  let Ue = !1, vt = 0;
  async function Pt(S, Z = !1) {
    const ke = performance.now();
    if (!n(C) || Ue || Z && ke - vt < Ne) return;
    const rt = za(n(C).at, S, n(G).count, n(G).exhausted);
    if (rt !== null) {
      vt = ke, Ue = !0;
      try {
        const st = await n(X)?.walkTo(rt);
        if (!st || !n(C)) return;
        ve(st.item, st.tile, rt);
      } finally {
        Ue = !1;
      }
    }
  }
  async function xt() {
    const S = n(C)?.at ?? null;
    b(C, null), await da(), S !== null && n(X)?.focusTile(S);
  }
  function Ge(S) {
    ie(() => ot.revealPhoto(S.id));
  }
  let Ve = /* @__PURE__ */ J(!1);
  async function Ot(S) {
    if (n(Ve)) return !1;
    b(Ve, !0);
    try {
      return await ie(async () => (await ot.fixStack(S), !0)) ? (n(
        F
        // hidden, so it waits until it is shown
      ) && n(j)?.refresh(), await n(X)?.refresh(), !0) : !1;
    } finally {
      b(Ve, !1);
    }
  }
  async function cn(S, Z) {
    const { frames: ke, cover: rt, taken: st } = n(C), Nt = S === "cover" ? mf(ke, Z) : S === "remove" ? wf(Z) : yf(ke, st);
    if (!await Ot(Nt) || !n(C)) return;
    const pt = S === "remove" ? ke.filter((Et) => Et.id !== Z.id) : ke, St = S === "cover" ? Z : pt.find((Et) => Et.id === rt) ?? pt[0], _t = await n(X)?.indexOf(St.id) ?? -1;
    if (!n(C)) return;
    if (_t < 0) {
      b(C, null);
      return;
    }
    const { item: rr, tile: ar } = n(X).tileAt(_t);
    ve(rr, ar, _t), n(C).still = !0, n(C).taken = S === "remove" ? [...st, Z.s] : S === "reset" ? [] : st;
  }
  async function Mr() {
    const [S] = n(_e)[0].ids;
    if (!await Ot(bf(n(_e)))) return;
    De();
    const Z = await n(j)?.indexOf(S) ?? -1;
    Z >= 0 && n(j).flash(Z);
  }
  function un(S, Z, ke, rt, st) {
    b($, { item: S, tile: Z, at: ke, x: rt, y: st }, !0);
  }
  function Hn({ item: S, tile: Z, at: ke }) {
    return [
      { label: "Open", run: () => ve(S, Z, ke) },
      ...n(F) ? [] : [{ label: "Same day", run: () => ms(S.id, ke) }],
      { label: "Show in folder", run: () => Ge(S) }
    ];
  }
  const en = (S) => ot.day({ photo: S, ...n(Y) }).catch(() => null), Yt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Tr(S) {
    const Z = await ie(() => ot.day({ ...S, ...n(Y) }));
    return Z && !Z.day && je("That photo has no date, so it is not in any day."), Z?.day ? Z : null;
  }
  let Xr = null;
  async function ms(S, Z) {
    const ke = await Tr({ photo: S });
    !ke || n(F) || (b(C, null), Xr = Z, history.pushState({ photo: S, entered: !0 }, "", Yt(ke.day)), b(F, { ...ke, photo: S }, !0));
  }
  async function So(S) {
    const Z = await Tr({ day: S });
    !Z || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", Yt(Z.day)), b(F, { ...Z, photo: null }, !0));
  }
  function Eo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yt(null)), ws();
  }
  async function ws() {
    b(C, null), b($, null), n(F) && (b(F, null), await da(), Xr !== null && n(j)?.flash(Xr), Xr = null);
  }
  async function ys() {
    const S = new URLSearchParams(location.search).get("day"), Z = S ? await Tr({ day: S }) : null;
    if (!Z) {
      ws();
      return;
    }
    b(C, null), b($, null), b(F, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  $t(ys), mt(() => {
    const S = n(F)?.photo, Z = n(D);
    !S || !Z || It(async () => {
      const ke = await Z.indexOf(S);
      ke < 0 || n(F)?.photo !== S || (await Z.walkTo(ke), Z.flash(ke));
    });
  });
  const Mo = (S) => ot.photos({ limit: 500, ...n(ue), ...S || {} });
  function To() {
    ie(() => navigator.clipboard.writeText(pv(
      {
        stacking: n(ae),
        sort: n(ne),
        filters: n(U)
      },
      n(_e)
    )));
  }
  var ks = gh();
  Ct("popstate", zt, ys);
  var xs = ze(ks);
  {
    var Ao = (S) => {
      {
        let Z = /* @__PURE__ */ B(() => n(ae).on && n(_e).length > 1 ? Mr : null);
        _f(S, {
          get facets() {
            return n(q);
          },
          get filters() {
            return n(U);
          },
          get sort() {
            return n(ne);
          },
          get stacking() {
            return n(ae);
          },
          get total() {
            return n(G).total;
          },
          get tiles() {
            return n(G).tiles;
          },
          get loading() {
            return n(G).loading;
          },
          get day() {
            return n(F);
          },
          onday: So,
          onleaveday: Eo,
          get selecting() {
            return n(he);
          },
          get selectedTally() {
            return n(de);
          },
          onfilter: ft,
          onsort: (ke) => b(ne, ke, !0),
          onstack: (ke) => b(ae, al(ke), !0),
          onclear: () => b(U, {}, !0),
          onselecting: (ke) => b(he, ke, !0),
          onshare: To,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(Ve);
          },
          ondeselect: De,
          ontriage: () => b(a, "triage")
        });
      }
    };
    K(xs, (S) => {
      n(a) === "grid" && S(Ao);
    });
  }
  var Ss = v(xs, 2);
  {
    var Po = (S) => {
      eh(S, {});
    };
    K(Ss, (S) => {
      r && S(Po);
    });
  }
  var ya = v(Ss, 2);
  let Es;
  var Ms = u(ya);
  {
    var Ro = (S) => {
      var Z = lh(), ke = u(Z), rt = u(ke), st = v(ke, 2);
      We(st, 21, () => nl, Sn, (Et, tn, On) => {
        var Nn = th();
        let sr;
        var lr = u(Nn), lt = u(lr), Dt = v(lr, 1, !0);
        L(() => {
          sr = Re(Nn, 1, "nav svelte-1n46o8q", null, sr, { on: On === n(s) }), E(lt, n(tn).id), E(Dt, n(tn).title);
        }), Q("click", Nn, () => b(s, On, !0)), y(Et, Nn);
      });
      var Nt = v(st, 2);
      {
        var pt = (Et) => {
          var tn = sh(), On = ze(tn), Nn = u(On);
          {
            var sr = (Rt) => {
              var Lt = nh(), or = ze(Lt), Ar = /* @__PURE__ */ B(() => ct.bind(null, !0)), ka = v(or, 2), xa = u(ka);
              L(() => E(xa, `inside ${n(l) ?? ""}`)), Q("click", or, function(...Sa) {
                n(Ar)?.apply(this, Sa);
              }), y(Rt, Lt);
            }, lr = (Rt) => {
              var Lt = rh(), or = u(Lt);
              L(() => E(or, n(N).relive)), Q("click", Lt, () => Xe(!0)), y(Rt, Lt);
            };
            K(Nn, (Rt) => {
              n(N).drill && n(l) ? Rt(sr) : n(N).relive && Rt(lr, 1);
            });
          }
          var lt = v(On, 2);
          {
            var Dt = (Rt) => {
              var Lt = ah();
              y(Rt, Lt);
            };
            K(lt, (Rt) => {
              n(w) && Rt(Dt);
            });
          }
          var Ln = v(lt, 2);
          {
            let Rt = /* @__PURE__ */ B(() => n(_)?.rules ?? []);
            Lv(Ln, {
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
                return n(Rt);
              },
              get picked() {
                return n(c);
              },
              onpick: it,
              oncheck: kt
            });
          }
          y(Et, tn);
        };
        K(Nt, (Et) => {
          n(se) && Et(pt);
        });
      }
      var St = v(Nt, 2);
      {
        var _t = (Et) => {
          Uv(Et, {
            get root() {
              return xr;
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
            onload: (tn) => ie(() => ot.tree(tn)),
            onpick: it,
            onexclude: O
          });
        };
        K(St, (Et) => {
          n(N).tree && Et(_t);
        });
      }
      var rr = v(St, 2);
      {
        let Et = /* @__PURE__ */ B(() => n(_)?.rules ?? []), tn = /* @__PURE__ */ B(() => n(_)?.unmatched ?? null);
        cv(rr, {
          get rules() {
            return n(Et);
          },
          get unmatched() {
            return n(tn);
          },
          get busy() {
            return n(g);
          },
          ondelete: V,
          onmove: te
        });
      }
      var ar = v(rr, 2);
      Zf(ar, { oncomplete: x }), Q("click", rt, () => b(a, "grid")), y(S, Z);
    };
    K(Ms, (S) => {
      n(a) === "triage" && S(Ro);
    });
  }
  var Co = v(Ms, 2), Ts = u(Co);
  {
    var jo = (S) => {
      var Z = dh(), ke = ze(Z), rt = u(ke), st = v(ke, 2), Nt = u(st), pt = v(st, 2);
      {
        var St = (lt) => {
          var Dt = oh(), Ln = u(Dt);
          L(() => E(Ln, n(N).note)), y(lt, Dt);
        };
        K(pt, (lt) => {
          n(N).note && lt(St);
        });
      }
      var _t = v(pt, 2);
      {
        var rr = (lt) => {
          Hf(lt, {
            get screen() {
              return n(N);
            }
          });
        };
        K(_t, (lt) => {
          n(N).name === "dimensions" && lt(rr);
        });
      }
      var ar = v(_t, 2);
      Nd(ar, {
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
          return n(m);
        },
        get candidate() {
          return n(i);
        },
        get busy() {
          return n(k);
        },
        onfiles: Ie
      });
      var Et = v(ar, 2);
      {
        var tn = (lt) => {
          var Dt = ih(), Ln = u(Dt), Rt = u(Ln), Lt = v(Ln, 2), or = u(Lt), Ar = v(Lt, 2), ka = v(Ar, 2), xa = u(ka);
          {
            var Sa = (In) => {
              var ir = Tn("already excluded — nothing left to write");
              y(In, ir);
            }, Bo = (In) => {
              var ir = Tn();
              L((Ho) => E(ir, `one exclude rule each, at the end of the order${Ho ?? ""}`), [
                () => n(Ae).length < n(d).size ? ` · ${Be(n(d).size - n(Ae).length)} already excluded, skipped` : ""
              ]), y(In, ir);
            };
            K(xa, (In) => {
              n(Ae).length ? In(Bo, -1) : In(Sa);
            });
          }
          L(
            (In, ir) => {
              E(Rt, `${In ?? ""} ticked`), Lt.disabled = n(g) || !n(Ae).length, E(or, ir), Ar.disabled = n(g);
            },
            [
              () => Be(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${Be(n(Ae).length)}`
            ]
          ), Q("click", Lt, Pe), Q("click", Ar, ht), y(lt, Dt);
        };
        K(Et, (lt) => {
          n(d).size && lt(tn);
        });
      }
      var On = v(Et, 2);
      av(On, {
        get candidate() {
          return n(i);
        },
        get screen() {
          return n(N);
        },
        get saving() {
          return n(g);
        },
        onedit: $e,
        onconfirm: be,
        onclear: ct
      });
      var Nn = v(On, 2);
      {
        var sr = (lt) => {
          var Dt = ch(), Ln = u(Dt);
          L((Rt, Lt) => E(Ln, `${Rt ?? ""}${Lt ?? ""} loaded${n(T).exhausted ? " · all of them" : ""}${n(T).loading ? " · loading…" : ""} `), [
            () => Be(n(T).count),
            () => n(T).total ? " of " + Be(n(T).total) : ""
          ]), y(lt, Dt);
        }, lr = (lt) => {
          var Dt = uh();
          y(lt, Dt);
        };
        K(Nn, (lt) => {
          n(le) ? lt(sr) : n(N).sheet === !1 && lt(lr, 1);
        });
      }
      L(() => {
        E(rt, `${n(N).id ?? ""} · ${n(N).title ?? ""}`), E(Nt, n(N).blurb);
      }), y(S, Z);
    };
    K(Ts, (S) => {
      n(a) === "triage" && S(jo);
    });
  }
  var As = v(Ts, 2);
  {
    var Oo = (S) => {
      {
        let Z = /* @__PURE__ */ B(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), ke = /* @__PURE__ */ B(() => n(a) === "triage"), rt = /* @__PURE__ */ B(() => n(a) === "grid" && n(he)), st = /* @__PURE__ */ B(() => n(a) === "grid" ? n(ye) : "plain"), Nt = /* @__PURE__ */ B(() => !n(F)), pt = /* @__PURE__ */ B(() => n(a) === "grid" ? un : null);
        bn(
          fl(S, {
            get key() {
              return n(xe);
            },
            fetchPage: W,
            get total() {
              return n(Z);
            },
            get triage() {
              return n(ke);
            },
            get excludedDirs() {
              return n(Le);
            },
            get selecting() {
              return n(rt);
            },
            get selectedKeys() {
              return n(Ee);
            },
            get look() {
              return n(st);
            },
            get active() {
              return n(Nt);
            },
            get onMenu() {
              return n(pt);
            },
            onActivate: H,
            onOverride: R,
            onExcludeFolder: A,
            onSweepStart: we,
            onSweepMove: Me,
            onSweepEnd: Oe,
            onState: (St) => b(T, { ...n(T), ...St }, !0)
          }),
          (St) => b(j, St, !0),
          () => n(j)
        );
      }
    };
    K(As, (S) => {
      (n(le) || n(a) === "grid") && S(Oo);
    });
  }
  var Ps = v(As, 2);
  {
    var No = (S) => {
      var Z = hh(), ke = u(Z);
      {
        var rt = (pt) => {
          var St = fh(), _t = v(ze(St), 2);
          Q("click", _t, () => b(U, {}, !0)), y(pt, St);
        }, st = /* @__PURE__ */ B(() => Object.values(n(U)).some((pt) => pt.length) && !n(F)), Nt = (pt) => {
          var St = vh(), _t = v(ze(St), 2);
          Q("click", _t, () => location.assign("/add")), y(pt, St);
        };
        K(ke, (pt) => {
          n(st) ? pt(rt) : pt(Nt, -1);
        });
      }
      y(S, Z);
    };
    K(Ps, (S) => {
      n(a) === "grid" && n(G).total === 0 && !n(G).loading && S(No);
    });
  }
  var Lo = v(Ps, 2);
  {
    var Io = (S) => {
      {
        let Z = /* @__PURE__ */ B(() => JSON.stringify(n(ue)));
        bn(
          fl(S, {
            get key() {
              return n(Z);
            },
            fetchPage: Mo,
            get look() {
              return n(ye);
            },
            onMenu: un,
            onActivate: H,
            onState: (ke) => b(z, { ...n(z), ...ke }, !0)
          }),
          (ke) => b(D, ke, !0),
          () => n(D)
        );
      }
    };
    K(Lo, (S) => {
      n(F) && S(Io);
    });
  }
  var Rs = v(ya, 2);
  {
    var zo = (S) => {
      {
        let Z = /* @__PURE__ */ B(() => n(F) ? null : (ke) => ms(ke, n(C).at));
        If(S, {
          get frames() {
            return n(C).frames;
          },
          get cover() {
            return n(C).cover;
          },
          get origin() {
            return n(C).origin;
          },
          get prints() {
            return n(C).prints;
          },
          get name() {
            return n(C).name;
          },
          get still() {
            return n(C).still;
          },
          get fixing() {
            return n(Ve);
          },
          onfix: cn,
          caption: en,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(Ye);
          },
          get forward() {
            return n(Te);
          },
          onstep: Pt,
          onreveal: Ge,
          onclose: xt
        });
      }
    };
    K(Rs, (S) => {
      n(C) && S(zo);
    });
  }
  var Cs = v(Rs, 2);
  {
    var Fo = (S) => {
      {
        let Z = /* @__PURE__ */ B(() => Hn(n($)));
        lo(S, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(Z);
          },
          onclose: () => b($, null)
        });
      }
    };
    K(Cs, (S) => {
      n($) && S(Fo);
    });
  }
  var Do = v(Cs, 2);
  {
    var qo = (S) => {
      var Z = ph();
      let ke;
      var rt = u(Z);
      L(() => {
        ke = Re(Z, 1, "status", null, ke, { bare: n(a) === "grid" }), E(rt, n(I));
      }), y(S, Z);
    };
    K(Do, (S) => {
      n(I) && S(qo);
    });
  }
  L(() => Es = Re(ya, 1, "shell", null, Es, { bare: n(a) === "grid" })), y(e, ks), Ze();
}
at(["click"]);
Eu();
ps();
_c(location.pathname === "/add" ? Sd : _h, { target: document.getElementById("app") });
